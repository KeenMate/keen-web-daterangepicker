defmodule TestAppWeb.Fixtures.LocalizationLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components

  # Mirrors upstream `test/locale.html` 1:1 (same element ids, same attributes), so the
  # upstream `e2e/locale.spec.ts` assertions hold against the wrapper-rendered elements.
  # Divergences from the raw HTML fixture, both because the wrapper prefers declarative attrs:
  #   * `numeric-months` uses month_names={~w(01 … 12)} instead of a <script> el.monthNames
  #   * `custom-strings` uses custom_strings + hook={true} (customStrings is property-only JSON)

  @impl true
  def mount(_params, _session, socket), do: {:ok, socket}

  @impl true
  def render(assigns) do
    ~H"""
    <h1>locale &amp; i18n</h1>
    <p>Targeted by <code>e2e/locale.spec.ts</code>.</p>

    <div class="fixture">
      <div class="fixture-label">explicit locale="de" — German month + weekday names</div>
      <.web_daterangepicker id="de" selection_mode="single" initial_date="2026-06-15" locale="de" />
    </div>

    <div class="fixture">
      <div class="fixture-label">custom_strings overrides only the Today button label</div>
      <.web_daterangepicker
        id="custom-strings"
        hook={true}
        selection_mode="single"
        initial_date="2026-06-15"
        custom_strings={%{today: "Jump"}}
      />
    </div>

    <div class="fixture">
      <div class="fixture-label">month_names override — uses numeric labels</div>
      <.web_daterangepicker
        id="numeric-months"
        selection_mode="single"
        initial_date="2026-06-15"
        month_names={~w(01 02 03 04 05 06 07 08 09 10 11 12)}
      />
    </div>

    <div class="fixture">
      <div class="fixture-label">week_start_day="0" — Sunday is first weekday column</div>
      <.web_daterangepicker id="sunday" selection_mode="single" initial_date="2026-06-15" week_start_day="0" />
    </div>

    <div class="fixture">
      <div class="fixture-label">week_start_day="1" — Monday is first weekday column</div>
      <.web_daterangepicker id="monday" selection_mode="single" initial_date="2026-06-15" week_start_day="1" />
    </div>

    <div class="fixture">
      <div class="fixture-label">month-names attribute (pipe-delimited Czech) — June → "Červen"</div>
      <.web_daterangepicker
        id="month-names-attr"
        selection_mode="single"
        initial_date="2026-06-15"
        month_names={~w(Leden Únor Březen Duben Květen Červen Červenec Srpen Září Říjen Listopad Prosinec)}
      />
    </div>

    <div class="fixture">
      <div class="fixture-label">weekday-names (Sunday-first Czech) + week_start_day="0" — first column "Ne"</div>
      <.web_daterangepicker
        id="weekday-names-attr"
        selection_mode="single"
        initial_date="2026-06-15"
        week_start_day="0"
        weekday_names={~w(Ne Po Út St Čt Pá So)}
      />
    </div>

    <div class="fixture">
      <div class="fixture-label">weekday-names (Sunday-first) + week_start_day="3" — Wednesday-first, first column "St"</div>
      <.web_daterangepicker
        id="weekday-names-wed"
        selection_mode="single"
        initial_date="2026-06-15"
        week_start_day="3"
        weekday_names={~w(Ne Po Út St Čt Pá So)}
      />
    </div>

    <div class="fixture">
      <div class="fixture-label">weekday-names with wrong segment count — ignored, falls back to locale (Su…)</div>
      <.web_daterangepicker
        id="weekday-names-bad"
        selection_mode="single"
        initial_date="2026-06-15"
        week_start_day="0"
        weekday_names={~w(Po Út St)}
      />
    </div>
    """
  end
end
