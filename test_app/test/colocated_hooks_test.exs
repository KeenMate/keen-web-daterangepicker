defmodule TestAppWeb.ColocatedHooksTest do
  @moduledoc """
  Guards the /examples/colocated-hooks demo: the LiveView 1.1+ *runtime* colocated hook
  (`<script :type={Phoenix.LiveView.ColocatedHook} name=".PriceBadges" runtime>`) must
  compile into the page — a resolved `phx-hook` name, the `data-phx-runtime-hook`
  registration script, and the callback body. This is what lets the callback JS live in
  the .ex with no demos.js and no bundler; if it silently stops emitting, this fails.
  """
  use ExUnit.Case, async: true

  import Phoenix.ConnTest
  import Phoenix.LiveViewTest

  @endpoint TestAppWeb.Endpoint
  @hook "TestAppWeb.Examples.ColocatedHooksLive.PriceBadges"

  setup do
    {:ok, conn: build_conn()}
  end

  test "the colocated hook name resolves and its runtime registration script is emitted", %{conn: conn} do
    {:ok, _view, html} = live(conn, "/examples/colocated-hooks")

    # phx-hook=".PriceBadges" is resolved to the module-qualified name at compile time
    assert html =~ ~s(phx-hook="#{@hook}")

    # runtime colocated hook -> an inline <script> that registers a window global
    assert html =~ ~s(data-phx-runtime-hook="#{@hook}")
    assert html =~ ~s|window["phx_hook_#{@hook}"]|

    # the actual callback body is colocated in the page (not fetched from demos.js)
    assert html =~ "getDateMetadataCallback"
    assert html =~ "customStylesCallback"
  end

  test "the picker keeps its own hook for events (composes with the colocated one)", %{conn: conn} do
    {:ok, _view, html} = live(conn, "/examples/colocated-hooks")

    # the <web-daterangepicker> still carries hook={true} for select/change forwarding,
    # while the colocated hook rides on the parent element (one phx-hook per element)
    assert html =~ ~s(phx-hook="KeenWebDaterangepickerHook")
    assert html =~ ~s(id="colocated-pricing")
  end
end
