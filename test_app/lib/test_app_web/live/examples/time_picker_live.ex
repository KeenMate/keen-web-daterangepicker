defmodule TestAppWeb.Examples.TimePickerLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-time-picker.html`. The per-picker output wiring lives in
  # priv/static/assets/demos.js as the `TimePickerDemo` phx-hook wrapping this page.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Time / Datetime Picker — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .out { margin-top: 0.5rem; padding: 0.5rem 0.75rem; background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 0.375rem; font-family: ui-monospace, Menlo, monospace; font-size: 0.875rem; color: #111827; min-height: 1.25rem; }
    </style>

    <.example_page
      icon="⏱️"
      title="Time / Datetime Picker (v1.14–1.15)"
      subtitle={~S|picker-mode="time" and picker-mode="datetime" with four time-display UIs: rolls (default), clock, wheel, compact.|}
    >
      <div id="time-picker-demo" phx-hook="TimePickerDemo">
        <.tip><code>picker_mode="time | datetime"</code> · <code>time_display="rolls | clock | wheel | compact"</code></.tip>

        <.tcard title="Time mode — defaults (HH:mm, 24h)" label="Pick a time" id="t1" picker_mode="time" placeholder="HH:mm" out="No selection yet" />
        <.tcard title="Time mode — 12-hour format with AM/PM" label="hh:mm a" id="t2" picker_mode="time" time_format_mask="hh:mm a" placeholder="hh:mm AM/PM" out="No selection yet" />
        <.tcard title="Time mode — 15-minute step" label={~S|time-step="15"|} id="t3" picker_mode="time" time_step={15} placeholder="HH:mm" out="No selection yet" />
        <.tcard title="Time mode — with seconds" label="HH:mm:ss" id="t4" picker_mode="time" time_format_mask="HH:mm:ss" placeholder="HH:mm:ss" out="No selection yet" />
        <.tcard title="Datetime mode — calendar + time side by side" label="YYYY-MM-DD HH:mm" id="d1" picker_mode="datetime" placeholder="YYYY-MM-DD HH:mm" out="No selection yet" />
        <.tcard title="Datetime mode — 12-hour with seconds" label="YYYY-MM-DD hh:mm:ss a" id="d2" picker_mode="datetime" time_format_mask="hh:mm:ss a" placeholder="date and time" out="No selection yet" />
        <.tcard title="Datetime + range — should fall back to date range (console warning)" label="This combo is not supported in v1.14 — expect a warning" id="d3" picker_mode="datetime" selection_mode="range" placeholder="should be a date range" out="Selection logged here. Check console for a single fallback warning." />
        <.tcard title="Datetime with initialDate — ISO datetime string" label={~S|initial-date="2026-05-23T14:30:00"|} id="d4" picker_mode="datetime" initial_date="2026-05-23T14:30:00" placeholder="should pre-fill date and time" out="Should display 2026-05-23 14:30 on first render" />

        <header style="margin-top: 3rem;">
          <h2>Clock face (v1.15) — <code>time-display="clock"</code></h2>
          <p class="subtitle">Material-style two-step face: pick the hour, the dial flips to minutes. Click the HH or MM digit in the header to jump back.</p>
        </header>

        <.tcard title="Clock — h12 with AM/PM" label={~S|time-display="clock" time-format-mask="hh:mm a"|} id="c1" picker_mode="time" time_display="clock" time_format_mask="hh:mm a" placeholder="hh:mm AM/PM" out="No selection yet" />
        <.tcard title="Clock — h24 dual ring (outer 1-12, inner 13-24)" label={~S|time-display="clock" (hour-cycle defaults to h24 with HH:mm)|} id="c2" picker_mode="time" time_display="clock" placeholder="HH:mm" out="Inner ring shows 13..24 with 24 at the top" />
        <.tcard title="Clock — 15-minute step (4 labels)" label={~S|time-display="clock" time-step="15"|} id="c3" picker_mode="time" time_display="clock" time_step={15} placeholder="HH:mm" out="Minute face shows :00 :15 :30 :45 only" />
        <.tcard title={~S|Clock — time-step="7" (non-divisor warning → falls back to 1)|} label={~S|time-display="clock" time-step="7" — check the console|} id="c4" picker_mode="time" time_display="clock" time_step={7} placeholder="HH:mm" out="60 % 7 !== 0 → console.warn fires; step becomes 1" />
        <.tcard title="Clock — datetime side-by-side" label={~S|picker-mode="datetime" time-display="clock" hour-cycle="h12"|} id="c5" picker_mode="datetime" time_display="clock" hour_cycle="h12" placeholder="YYYY-MM-DD hh:mm" out="Calendar + clock face in one popover" />

        <header style="margin-top: 3rem;">
          <h2>Wheel barrel (v1.15) — <code>time-display="wheel"</code></h2>
          <p class="subtitle">iOS UIPickerView aesthetic: snap-scrolling columns with a center selection band and top/bottom fade. Scroll a column or click any visible row to center it.</p>
        </header>

        <.tcard title="Wheel — defaults (HH:mm, 24h)" label={~S|time-display="wheel"|} id="w1" picker_mode="time" time_display="wheel" placeholder="HH:mm" out="No selection yet" />
        <.tcard title="Wheel — h12 with AM/PM" label={~S|time-display="wheel" time-format-mask="hh:mm a"|} id="w2" picker_mode="time" time_display="wheel" time_format_mask="hh:mm a" placeholder="hh:mm AM/PM" out="No selection yet" />
        <.tcard title="Wheel — with seconds (HH:mm:ss)" label={~S|time-display="wheel" time-format-mask="HH:mm:ss"|} id="w3" picker_mode="time" time_display="wheel" time_format_mask="HH:mm:ss" placeholder="HH:mm:ss" out="Wheel supports seconds (clock does not)" />
        <.tcard title="Wheel — 5-minute step" label={~S|time-display="wheel" time-step="5"|} id="w4" picker_mode="time" time_display="wheel" time_step={5} placeholder="HH:mm" out="Minute column shows :00 :05 :10 ... :55" />
        <.tcard title="Wheel — datetime side-by-side" label={~S|picker-mode="datetime" time-display="wheel"|} id="w5" picker_mode="datetime" time_display="wheel" placeholder="YYYY-MM-DD HH:mm" out="Calendar + wheel in one popover" />

        <header style="margin-top: 3rem;">
          <h2>Compact pills (v1.15) — <code>time-display="compact"</code></h2>
          <p class="subtitle">iOS 14+ aesthetic: tap a pill to type a value. Enter commits, Escape reverts, ↑/↓ nudge by step. Calmest of the four time UIs.</p>
        </header>

        <.tcard title="Compact — defaults (HH:mm, 24h)" label={~S|time-display="compact"|} id="p1" picker_mode="time" time_display="compact" placeholder="HH:mm" out="No selection yet — tap a pill and type" />
        <.tcard title="Compact — h12 with AM/PM" label={~S|time-display="compact" time-format-mask="hh:mm a"|} id="p2" picker_mode="time" time_display="compact" time_format_mask="hh:mm a" placeholder="hh:mm AM/PM" out="No selection yet" />
        <.tcard title="Compact — with seconds (HH:mm:ss)" label={~S|time-display="compact" time-format-mask="HH:mm:ss"|} id="p3" picker_mode="time" time_display="compact" time_format_mask="HH:mm:ss" placeholder="HH:mm:ss" out="Third pill appears for seconds" />
        <.tcard title="Compact — 15-minute step" label={~S|time-display="compact" time-step="15" — typed value snaps to nearest multiple|} id="p4" picker_mode="time" time_display="compact" time_step={15} placeholder="HH:mm" out="Type :22 → commits to :15; arrow keys jump by 15" />
        <.tcard title="Compact — datetime side-by-side" label={~S|picker-mode="datetime" time-display="compact" hour-cycle="h12"|} id="p5" picker_mode="datetime" time_display="compact" hour_cycle="h12" placeholder="YYYY-MM-DD hh:mm" out="Calendar + compact pills in one popover" />
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-time-picker" selection_mode="range" />
    </.example_page>
    """
  end

  # One time-picker demo card: title, label, the picker (attrs via :rest), and its output.
  attr :title, :string, required: true
  attr :label, :string, required: true
  attr :id, :string, required: true
  attr :out, :string, required: true

  attr :rest, :global,
    include:
      ~w(picker_mode time_display time_format_mask time_step hour_cycle selection_mode initial_date placeholder)

  defp tcard(assigns) do
    ~H"""
    <div class="card">
      <h2>{@title}</h2>
      <div class="form-group">
        <label>{@label}</label>
        <.web_daterangepicker id={@id} {@rest} />
        <div class="out" id={@id <> "-out"}>{@out}</div>
      </div>
    </div>
    """
  end
end
