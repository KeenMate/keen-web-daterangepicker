defmodule TestAppWeb.Fixtures.AttributesLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components

  @impl true
  def mount(_params, _session, socket), do: {:ok, socket}

  @impl true
  def render(assigns) do
    ~H"""
    <h1>snake_case → kebab-case attribute mapping</h1>
    <p>Targeted by <code>e2e/attributes.spec.ts</code>.</p>

    <div class="fixture">
      <div class="fixture-label">
        every snake_case attr below must appear kebab-cased on the rendered element
      </div>
      <.web_daterangepicker
        id="kebab-check"
        selection_mode="range"
        visible_months_count={2}
        date_format_mask="YYYY-MM-DD"
        display_format_mask="yyyy-mm-dd"
        calendar_open_trigger="focus"
        positioning_mode="floating"
        week_start_day="1"
        min_date="2026-01-01"
        max_date="2026-12-31"
        disabled_weekdays={[0, 6]}
        disabled_dates={["2026-12-25", "2026-01-01"]}
        disabled_dates_handling="block"
        auto_close="apply"
        input_size="lg"
        picker_mode="date"
        time_step={15}
        show_debug_info={true}
      />
    </div>

    <div class="fixture">
      <div class="fixture-label">booleans render as explicit "true"/"false" strings, never bare</div>
      <.web_daterangepicker id="bool-true" is_summary_shown={true} />
      <.web_daterangepicker id="bool-false" is_summary_shown={false} />
    </div>

    <div class="fixture">
      <div class="fixture-label">list-valued attrs collapse to comma strings</div>
      <.web_daterangepicker id="comma-check" disabled_weekdays={[0, 6]} />
    </div>
    """
  end
end
