defmodule Keenmate.WebDaterangepickerTest do
  use ExUnit.Case, async: true

  defp events(socket), do: Phoenix.LiveView.Utils.get_push_events(socket)

  test "upstream_version/0 reports the bundled version" do
    assert Keenmate.WebDaterangepicker.upstream_version() == "2.0.0-rc06"
  end

  test "push_update/3 sends web_daterangepicker:update with a camelCased patch" do
    socket = %Phoenix.LiveView.Socket{}
    socket = Keenmate.WebDaterangepicker.push_update(socket, "checkout", min_date: "2026-04-30")

    assert [["web_daterangepicker:update", %{id: "checkout", patch: %{"minDate" => "2026-04-30"}}]] =
             events(socket)
  end

  test "push_update/3 only sends the keys you pass" do
    socket = %Phoenix.LiveView.Socket{}

    socket =
      Keenmate.WebDaterangepicker.push_update(socket, "stay",
        value: "2026-04-30",
        disabled_dates: ["2026-05-01"]
      )

    assert [["web_daterangepicker:update", %{patch: patch}]] = events(socket)
    assert patch == %{"value" => "2026-04-30", "disabledDates" => ["2026-05-01"]}
  end

  test "push_call/4 sends web_daterangepicker:call with method and args" do
    socket = %Phoenix.LiveView.Socket{}
    socket = Keenmate.WebDaterangepicker.push_call(socket, "cal", "refreshSummary")

    assert [["web_daterangepicker:call", %{id: "cal", method: "refreshSummary", args: []}]] =
             events(socket)
  end

  test "show_message/4 forwards content, type and auto_hide as positional args" do
    socket = %Phoenix.LiveView.Socket{}

    socket =
      Keenmate.WebDaterangepicker.show_message(socket, "cal", "<b>Saved</b>",
        type: "success",
        auto_hide: 3000
      )

    assert [["web_daterangepicker:call", %{method: "showMessage", args: ["<b>Saved</b>", "success", 3000]}]] =
             events(socket)
  end

  test "show_loader/3 stringifies the target" do
    socket = %Phoenix.LiveView.Socket{}
    socket = Keenmate.WebDaterangepicker.show_loader(socket, "cal", :summary)

    assert [["web_daterangepicker:call", %{method: "showLoader", args: ["summary"]}]] =
             events(socket)
  end

  test "hide_message/2 sends a no-arg call" do
    socket = %Phoenix.LiveView.Socket{}
    socket = Keenmate.WebDaterangepicker.hide_message(socket, "cal")

    assert [["web_daterangepicker:call", %{method: "hideMessage", args: []}]] = events(socket)
  end

  test "toggle_message/2 with no content sends toggleMessage with no args" do
    socket = Keenmate.WebDaterangepicker.toggle_message(%Phoenix.LiveView.Socket{}, "cal")

    assert [["web_daterangepicker:call", %{method: "toggleMessage", args: []}]] = events(socket)
  end

  test "toggle_message/4 forwards content and trims trailing nil opts" do
    socket =
      Keenmate.WebDaterangepicker.toggle_message(%Phoenix.LiveView.Socket{}, "cal", "<b>Hi</b>",
        type: "info"
      )

    assert [["web_daterangepicker:call", %{method: "toggleMessage", args: ["<b>Hi</b>", "info"]}]] =
             events(socket)
  end

  test "toggle_message/4 keeps a middle nil when a later arg is set (auto_hide only)" do
    socket =
      Keenmate.WebDaterangepicker.toggle_message(%Phoenix.LiveView.Socket{}, "cal", "Hi",
        auto_hide: 3000
      )

    assert [["web_daterangepicker:call", %{method: "toggleMessage", args: ["Hi", nil, 3000]}]] =
             events(socket)
  end

  test "lock/3 with no aspects locks everything (empty args)" do
    socket = Keenmate.WebDaterangepicker.lock(%Phoenix.LiveView.Socket{}, "cal")

    assert [["web_daterangepicker:call", %{method: "lock", args: []}]] = events(socket)
  end

  test "lock/3 with a single aspect sends it as a string arg" do
    socket = Keenmate.WebDaterangepicker.lock(%Phoenix.LiveView.Socket{}, "cal", :selection)

    assert [["web_daterangepicker:call", %{method: "lock", args: ["selection"]}]] = events(socket)
  end

  test "lock/3 with an aspect list sends the array as one arg" do
    socket =
      Keenmate.WebDaterangepicker.lock(%Phoenix.LiveView.Socket{}, "cal", [:selection, :actions])

    assert [["web_daterangepicker:call", %{method: "lock", args: [["selection", "actions"]]}]] =
             events(socket)
  end

  test "unlock/3 and toggle_lock/3 map to their upstream method names" do
    unlock = Keenmate.WebDaterangepicker.unlock(%Phoenix.LiveView.Socket{}, "cal")
    toggle = Keenmate.WebDaterangepicker.toggle_lock(%Phoenix.LiveView.Socket{}, "cal", :open)

    assert [["web_daterangepicker:call", %{method: "unlock", args: []}]] = events(unlock)
    assert [["web_daterangepicker:call", %{method: "toggleLock", args: ["open"]}]] = events(toggle)
  end
end
