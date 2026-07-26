defmodule TestAppWeb.ServerEventsPanelTest do
  @moduledoc """
  Proves the server round-trip panel actually exercises the keen_web_daterangepicker
  LiveView wrapper: a hook-forwarded `web_daterangepicker:*` event, routed to the
  ServerEventsPanel LiveComponent via `phx-target`, updates the server-rendered panel.
  """
  use ExUnit.Case, async: true

  import Phoenix.ConnTest
  import Phoenix.LiveViewTest

  @endpoint TestAppWeb.Endpoint

  setup do
    {:ok, conn: build_conn()}
  end

  test "the floating monitor renders on every example page", %{conn: conn} do
    for path <- ["/examples/basic", "/examples/sizes", "/examples/events", "/examples/logging"] do
      {:ok, _view, html} = live(conn, path)
      assert html =~ "🔌 Server round-trip"
      assert html =~ ~s(phx-hook="ServerMonitor")
    end
  end

  test "a forwarded select routes to the component and updates the monitor", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/examples/basic")

    panel = element(view, "#srv-basic-panel")

    # Simulate the ServerMonitor hook forwarding a pick from any picker.
    render_hook(panel, "web_daterangepicker:select", %{
      "id" => "prefilled-range",
      "value" => "2026-04-30 - 2026-05-04"
    })

    html = render(view)
    assert html =~ "saw <strong>1</strong> event"
    assert html =~ "2026-04-30 - 2026-05-04"
    assert html =~ "prefilled-range"
  end

  test "the monitor keeps its own counter across multiple picks", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/examples/basic")
    panel = element(view, "#srv-basic-panel")

    for v <- ["2026-01-01", "2026-02-02", "2026-03-03"] do
      render_hook(panel, "web_daterangepicker:select", %{"id" => "single", "value" => v})
    end

    html = render(view)
    assert html =~ "saw <strong>3</strong> event"
    assert html =~ "2026-03-03"
    assert html =~ "2026-01-01"
  end

  test "the Clear button resets the counter and log", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/examples/basic")
    panel = element(view, "#srv-basic-panel")

    render_hook(panel, "web_daterangepicker:select", %{"id" => "single", "value" => "2026-05-05"})
    assert render(view) =~ "saw <strong>1</strong> event"

    view
    |> element("#srv-basic button", "Clear")
    |> render_click()

    html = render(view)
    assert html =~ "saw <strong>0</strong> event"
    assert html =~ "(pick a date anywhere on this page)"
    refute html =~ "2026-05-05"
  end
end
