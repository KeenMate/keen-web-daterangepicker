defmodule TestAppWeb.LocalizationTest do
  @moduledoc """
  Wrapper-layer mirror of upstream `e2e/locale.spec.ts`.

  The upstream Playwright suite opens each picker and reads the rendered calendar out of the
  shadow DOM — "Juni 2026", the "Ne" header, the Wednesday-first rotation. That rendering is
  the component's job and is covered upstream. The WRAPPER's job is to emit exactly the
  attributes that drive it, so this suite loads the same `/test/localization` fixture (same
  element ids as `test/locale.html`) and asserts each element carries the right `locale` /
  `week-start-day` / `month-names` / `weekday-names`. Same fixtures, same expectations, one
  layer down.
  """
  use ExUnit.Case, async: true

  import Phoenix.ConnTest
  import Phoenix.LiveViewTest

  @endpoint TestAppWeb.Endpoint

  setup do
    {:ok, conn: build_conn()}
  end

  # Scope assertions to a single fixture element (outerHTML), like the spec scopes to `#id`.
  defp el(view, id), do: view |> element("##{id}") |> render()

  # ===========================================================================
  # explicit locale
  # ===========================================================================

  test "locale=\"de\" is emitted on the element (drives German month/weekday names)", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    assert el(view, "de") =~ ~s(locale="de")
  end

  # ===========================================================================
  # custom_strings
  # ===========================================================================

  test "custom_strings ships as data-custom-strings JSON applied by the hook", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    html = el(view, "custom-strings")

    assert html =~ ~s(phx-hook="KeenWebDaterangepickerHook")
    assert html =~ "data-custom-strings"
    # {"today":"Jump"} — the button-label override (quotes get HTML-escaped in the attr)
    assert html =~ "Jump"
  end

  # ===========================================================================
  # month_names override (numeric)
  # ===========================================================================

  test "numeric month_names render as the pipe-delimited month-names attribute", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    assert el(view, "numeric-months") =~ ~s(month-names="01|02|03|04|05|06|07|08|09|10|11|12")
  end

  # ===========================================================================
  # week_start_day
  # ===========================================================================

  test "week_start_day=\"0\" emits week-start-day=\"0\" (Sunday-first)", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    assert el(view, "sunday") =~ ~s(week-start-day="0")
  end

  test "week_start_day=\"1\" emits week-start-day=\"1\" (Monday-first)", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    assert el(view, "monday") =~ ~s(week-start-day="1")
  end

  # ===========================================================================
  # month-names attribute (pipe-delimited)
  # ===========================================================================

  test "Czech month_names render calendar order with June ([5]) = Červen", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")

    assert el(view, "month-names-attr") =~
             ~s(month-names="Leden|Únor|Březen|Duben|Květen|Červen|Červenec|Srpen|Září|Říjen|Listopad|Prosinec")
  end

  # ===========================================================================
  # weekday-names attribute (Sunday-first, rotated by week_start_day for display only)
  # ===========================================================================

  test "weekday_names + week_start_day=\"0\": the Sunday-first list is emitted verbatim", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    html = el(view, "weekday-names-attr")

    assert html =~ ~s(weekday-names="Ne|Po|Út|St|Čt|Pá|So")
    assert html =~ ~s(week-start-day="0")
  end

  test "weekday_names is Sunday-indexed: the list is unchanged and week_start_day=\"3\" carries the rotation", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    html = el(view, "weekday-names-wed")

    # Same Sunday-first authoring — the component rotates the DISPLAY, we never re-order the list.
    assert html =~ ~s(weekday-names="Ne|Po|Út|St|Čt|Pá|So")
    assert html =~ ~s(week-start-day="3")
  end

  test "weekday_names with a wrong segment count is still emitted verbatim (upstream drops it)", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/test/localization")
    # The wrapper faithfully emits the 3-segment list; upstream validation ignores it at render
    # and falls back to locale names with a console.warn.
    assert el(view, "weekday-names-bad") =~ ~s(weekday-names="Po|Út|St")
  end

  # ===========================================================================
  # the rich example page renders and wires its server round-trip monitor
  # ===========================================================================

  test "the localization example page renders with the server round-trip monitor", %{conn: conn} do
    {:ok, _view, html} = live(conn, "/examples/localization")

    assert html =~ "Localization &amp; Custom Names"
    assert html =~ "🔌 Server round-trip"
    assert html =~ ~s(month-names="Leden|Únor|Březen)
  end

  test "the runtime push_update card sets month/weekday names as camelCased properties", %{conn: conn} do
    {:ok, view, _html} = live(conn, "/examples/localization")

    assert view |> element("button", "Set Polish names") |> render_click()

    assert_push_event(view, "web_daterangepicker:update", %{
      id: "js-names",
      patch: %{"monthNames" => ["Styczeń" | _], "weekdayNames" => ["Nd" | _]}
    })
  end
end
