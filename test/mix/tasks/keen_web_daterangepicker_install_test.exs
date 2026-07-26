defmodule Mix.Tasks.KeenWebDaterangepicker.InstallTest do
  use ExUnit.Case, async: true

  alias Mix.Tasks.KeenWebDaterangepicker.Install

  describe "patch_app_js/1 — imports" do
    test "adds both imports after the existing import block" do
      src = """
      import "phoenix_html"
      import {Socket} from "phoenix"
      import {LiveSocket} from "phoenix_live_view"

      let liveSocket = new LiveSocket("/live", Socket, {params: {_csrf_token: token}})
      """

      {:patched, out} = Install.patch_app_js(src)

      assert out =~
               ~s(import KeenWebDaterangepickerHook from "../../deps/keen_web_daterangepicker/priv/static/keen_web_daterangepicker_hook.js")

      assert out =~ ~s(import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.js")

      assert String.split(out, "\n") |> Enum.find_index(&(&1 =~ "phoenix_live_view")) <
               String.split(out, "\n") |> Enum.find_index(&(&1 =~ "daterangepicker.js"))
    end

    test "prepends imports when the file has none" do
      {:patched, out} =
        Install.patch_app_js("let liveSocket = new LiveSocket(\"/live\", Socket, {})\n")

      assert String.starts_with?(out, "import KeenWebDaterangepickerHook")
    end
  end

  describe "patch_app_js/1 — hook registration" do
    test "adds a hooks key to a default Phoenix LiveSocket" do
      src = """
      import {Socket} from "phoenix"
      let liveSocket = new LiveSocket("/live", Socket, {
        longPollFallbackMs: 2500,
        params: {_csrf_token: csrfToken}
      })
      """

      {:patched, out} = Install.patch_app_js(src)
      assert out =~ ~r/hooks:\s*\{KeenWebDaterangepickerHook\}/
    end

    test "merges into an existing object-literal hooks" do
      src = """
      import {Socket} from "phoenix"
      let liveSocket = new LiveSocket("/live", Socket, {
        hooks: {MyHook, OtherHook},
        params: {_csrf_token: csrfToken}
      })
      """

      {:patched, out} = Install.patch_app_js(src)
      assert out =~ "hooks: {KeenWebDaterangepickerHook, MyHook, OtherHook}"
    end

    test "flags :partial when hooks is a non-literal reference" do
      src = """
      import {Socket} from "phoenix"
      import Hooks from "./hooks"
      let liveSocket = new LiveSocket("/live", Socket, {hooks: Hooks, params: {}})
      """

      {:partial, out} = Install.patch_app_js(src)
      assert out =~ "daterangepicker.js"
      refute out =~ "hooks: {KeenWebDaterangepickerHook"
    end

    test "flags :partial when there is no LiveSocket at all" do
      {:partial, _out} = Install.patch_app_js("console.log('no socket here')\n")
    end
  end

  describe "idempotency" do
    test "a fully wired app.js reports :present and is unchanged" do
      src = """
      import KeenWebDaterangepickerHook from "../../deps/keen_web_daterangepicker/priv/static/keen_web_daterangepicker_hook.js"
      import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.js"
      let liveSocket = new LiveSocket("/live", Socket, {
        hooks: {KeenWebDaterangepickerHook},
        params: {_csrf_token: csrfToken}
      })
      """

      assert {:present, ^src} = Install.patch_app_js(src)
    end

    test "re-running the patch is stable (patch twice == patch once)" do
      src = """
      import {Socket} from "phoenix"
      let liveSocket = new LiveSocket("/live", Socket, {params: {}})
      """

      {_, once} = Install.patch_app_js(src)
      assert {:present, ^once} = Install.patch_app_js(once)
    end
  end

  describe "patch_app_css/1" do
    test "adds the stylesheet import after existing @imports" do
      src = ~s(@import "tailwindcss";\n\nbody { margin: 0; }\n)
      {:patched, out} = Install.patch_app_css(src)

      assert out =~ ~s(@import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.css";)
      lines = String.split(out, "\n")

      assert Enum.find_index(lines, &(&1 =~ "tailwindcss")) <
               Enum.find_index(lines, &(&1 =~ "daterangepicker.css"))
    end

    test "prepends when there is no @import" do
      {:patched, out} = Install.patch_app_css("body { margin: 0; }\n")
      assert String.starts_with?(out, ~s(@import "../../deps/keen_web_daterangepicker))
    end

    test "is idempotent" do
      src = ~s(@import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.css";\n)
      assert {:present, ^src} = Install.patch_app_css(src)
    end
  end
end
