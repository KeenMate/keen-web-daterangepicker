defmodule TestAppWeb.Fixtures.SelectionLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components

  @impl true
  def mount(_params, _session, socket), do: {:ok, socket}

  @impl true
  def render(assigns) do
    ~H"""
    <h1>selection & mode</h1>
    <p>Targeted by <code>e2e/selection.spec.ts</code>.</p>

    <div class="fixture">
      <div class="fixture-label">single-select (default)</div>
      <.web_daterangepicker id="single" />
    </div>

    <div class="fixture">
      <div class="fixture-label">range mode (selection_mode="range") — two months</div>
      <.web_daterangepicker id="range" selection_mode="range" visible_months_count={2} />
    </div>

    <div class="fixture">
      <div class="fixture-label">value="2026-04-30" flows into the value attribute</div>
      <.web_daterangepicker id="initial" value="2026-04-30" />
    </div>

    <div class="fixture">
      <div class="fixture-label">disabled={true} → disabled="true"</div>
      <.web_daterangepicker id="disabled" disabled={true} />
    </div>
    """
  end
end
