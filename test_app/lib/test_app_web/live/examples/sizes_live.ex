defmodule TestAppWeb.Examples.SizesLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-sizes.html`. The interactive --drp-rem slider lives in
  # priv/static/assets/demos.js as the `SizesDemo` phx-hook wrapping this page. Code blocks
  # are raw HTML (syntax-highlighted spans) so their CSS braces don't hit HEEx interpolation.

  @code_input ~S"""
  <span class="comment">/* Usage */</span>
  <span class="selector">&lt;web-daterangepicker</span> <span class="property">input-size</span>=<span class="value">"lg"</span><span class="selector">&gt;&lt;/web-daterangepicker&gt;</span>
  """

  @code_scaling ~S"""
  <span class="comment">/* Option 1: CSS class targeting the element */</span>
  <span class="selector">web-daterangepicker.scale-sm</span> {
    <span class="property">--drp-rem</span>: <span class="value">8px</span>;
  }

  <span class="comment">/* Option 2: Inline style */</span>
  <span class="selector">&lt;web-daterangepicker</span> <span class="property">style</span>=<span class="value">"--drp-rem: 8px"</span><span class="selector">&gt;</span>

  <span class="comment">/* Option 3: ID selector */</span>
  <span class="selector">#my-calendar</span> {
    <span class="property">--drp-rem</span>: <span class="value">15px</span>;
  }
  """

  @code_interactive ~S"""
  <span class="comment">/* The CSS variable being changed: */</span>
  <span class="selector">#interactive-demo</span> {
    <span class="property">--drp-rem</span>: <span class="value" id="codeRemValue">10px</span>;
  }
  """

  @code_spacing ~S"""
  <span class="comment">/* Target the element directly */</span>
  <span class="selector">web-daterangepicker.compact</span> {
    <span class="property">--drp-spacing-xs</span>: <span class="value">1px</span>;
    <span class="property">--drp-spacing-sm</span>: <span class="value">2px</span>;
    <span class="property">--drp-spacing-md</span>: <span class="value">4px</span>;
    <span class="property">--drp-spacing-lg</span>: <span class="value">6px</span>;
    <span class="property">--drp-spacing-xl</span>: <span class="value">8px</span>;
  }

  <span class="selector">web-daterangepicker.spacious</span> {
    <span class="property">--drp-spacing-xs</span>: <span class="value">6px</span>;
    <span class="property">--drp-spacing-sm</span>: <span class="value">10px</span>;
    <span class="property">--drp-spacing-md</span>: <span class="value">16px</span>;
    <span class="property">--drp-spacing-lg</span>: <span class="value">24px</span>;
    <span class="property">--drp-spacing-xl</span>: <span class="value">32px</span>;
  }
  """

  @code_fonts ~S"""
  <span class="comment">/* Custom font sizes */</span>
  <span class="selector">web-daterangepicker.large-fonts</span> {
    <span class="property">--drp-font-size-2xs</span>: <span class="value">12px</span>;
    <span class="property">--drp-font-size-xs</span>: <span class="value">14px</span>;
    <span class="property">--drp-font-size-sm</span>: <span class="value">16px</span>;
    <span class="property">--drp-font-size-base</span>: <span class="value">18px</span>;
    <span class="property">--drp-font-size-lg</span>: <span class="value">20px</span>;
    <span class="property">--drp-font-size-xl</span>: <span class="value">24px</span>;
  }
  """

  @code_combined ~S"""
  <span class="comment">/* Combine multiple classes */</span>
  <span class="selector">&lt;web-daterangepicker class=</span><span class="value">"scale-lg spacing-compact fonts-large"</span><span class="selector">&gt;</span>

  <span class="comment">/* Or use inline style for quick one-offs */</span>
  <span class="selector">&lt;web-daterangepicker</span> <span class="property">style</span>=<span class="value">"--drp-rem: 15px; --drp-spacing-xs: 2px;"</span><span class="selector">&gt;</span>
  """

  @code_responsive ~S"""
  <span class="comment">/* Responsive scaling with media queries */</span>
  <span class="selector">@media (max-width: 768px)</span> {
    <span class="selector">web-daterangepicker.responsive-calendar</span> {
      <span class="property">--drp-rem</span>: <span class="value">8px</span>;
    }
  }

  <span class="selector">@media (min-width: 769px) and (max-width: 1200px)</span> {
    <span class="selector">web-daterangepicker.responsive-calendar</span> {
      <span class="property">--drp-rem</span>: <span class="value">10px</span>;
    }
  }

  <span class="selector">@media (min-width: 1201px)</span> {
    <span class="selector">web-daterangepicker.responsive-calendar</span> {
      <span class="property">--drp-rem</span>: <span class="value">12px</span>;
    }
  }
  """

  @code_ref_base ~S"""
  <span class="property">--drp-rem</span>: <span class="value">10px</span>;  <span class="comment">/* Base unit - change this to scale everything */</span>
  """

  @code_ref_spacing ~S"""
  <span class="property">--drp-spacing-xs</span>: <span class="value">4px</span>;   <span class="comment">/* Extra small gaps */</span>
  <span class="property">--drp-spacing-sm</span>: <span class="value">8px</span>;   <span class="comment">/* Small gaps */</span>
  <span class="property">--drp-spacing-md</span>: <span class="value">16px</span>;  <span class="comment">/* Medium gaps */</span>
  <span class="property">--drp-spacing-lg</span>: <span class="value">24px</span>;  <span class="comment">/* Large gaps */</span>
  <span class="property">--drp-spacing-xl</span>: <span class="value">32px</span>;  <span class="comment">/* Extra large gaps */</span>
  """

  @code_ref_fonts ~S"""
  <span class="property">--drp-font-size-2xs</span>: <span class="value">10px</span>;   <span class="comment">/* Badges */</span>
  <span class="property">--drp-font-size-xs</span>: <span class="value">12px</span>;    <span class="comment">/* Small labels */</span>
  <span class="property">--drp-font-size-sm</span>: <span class="value">14px</span>;    <span class="comment">/* Day numbers */</span>
  <span class="property">--drp-font-size-base</span>: <span class="value">16px</span>;  <span class="comment">/* Header text */</span>
  <span class="property">--drp-font-size-lg</span>: <span class="value">18px</span>;    <span class="comment">/* Large text */</span>
  <span class="property">--drp-font-size-xl</span>: <span class="value">20px</span>;    <span class="comment">/* Unified header */</span>
  """

  @code_ref_input ~S"""
  <span class="comment">/* These are set automatically by input-size attribute */</span>
  <span class="property">--drp-input-size-xs-height</span>: <span class="value">31px</span>;
  <span class="property">--drp-input-size-sm-height</span>: <span class="value">33px</span>;
  <span class="property">--drp-input-size-md-height</span>: <span class="value">35px</span>;
  <span class="property">--drp-input-size-lg-height</span>: <span class="value">38px</span>;
  <span class="property">--drp-input-size-xl-height</span>: <span class="value">41px</span>;
  """

  def mount(_params, _session, socket) do
    {:ok,
     socket
     |> assign(:page_title, "Calendar Sizing — keen_web_daterangepicker")
     |> assign(:code_input, @code_input)
     |> assign(:code_scaling, @code_scaling)
     |> assign(:code_interactive, @code_interactive)
     |> assign(:code_spacing, @code_spacing)
     |> assign(:code_fonts, @code_fonts)
     |> assign(:code_combined, @code_combined)
     |> assign(:code_responsive, @code_responsive)
     |> assign(:code_ref_base, @code_ref_base)
     |> assign(:code_ref_spacing, @code_ref_spacing)
     |> assign(:code_ref_fonts, @code_ref_fonts)
     |> assign(:code_ref_input, @code_ref_input)}
  end

  def render(assigns) do
    ~H"""
    <style>
      .grid-wide { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 1.5rem; margin: 1rem 0; }
      .code { background: #1f2937; color: #e5e7eb; border-radius: 0.375rem; padding: 1rem; margin: 1rem 0; font-family: 'Monaco', 'Consolas', monospace; font-size: 0.8125rem; overflow-x: auto; white-space: pre; }
      .code .comment { color: #6b7280; }
      .code .property { color: #93c5fd; }
      .code .value { color: #86efac; }
      .code .selector { color: #fde047; }
      .info-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
      .warning-box { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
      .scale-xs { --drp-rem: 6px; }
      .scale-sm { --drp-rem: 8px; }
      .scale-md { --drp-rem: 10px; }
      .scale-lg { --drp-rem: 15px; }
      .scale-xl { --drp-rem: 20px; }
      .spacing-compact { --drp-spacing-xs: 1px; --drp-spacing-sm: 2px; --drp-spacing-md: 4px; --drp-spacing-lg: 6px; --drp-spacing-xl: 8px; }
      .spacing-spacious { --drp-spacing-xs: 6px; --drp-spacing-sm: 10px; --drp-spacing-md: 16px; --drp-spacing-lg: 24px; --drp-spacing-xl: 32px; }
      .fonts-small { --drp-font-size-2xs: 8px; --drp-font-size-xs: 9px; --drp-font-size-sm: 10px; --drp-font-size-base: 11px; --drp-font-size-lg: 12px; --drp-font-size-xl: 14px; }
      .fonts-large { --drp-font-size-2xs: 12px; --drp-font-size-xs: 14px; --drp-font-size-sm: 16px; --drp-font-size-base: 18px; --drp-font-size-lg: 20px; --drp-font-size-xl: 24px; }
      @media (max-width: 768px) { .responsive-calendar { --drp-rem: 8px; } }
      @media (min-width: 769px) and (max-width: 1200px) { .responsive-calendar { --drp-rem: 10px; } }
      @media (min-width: 1201px) { .responsive-calendar { --drp-rem: 12px; } }
      .demo-controls { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; padding: 1rem; background: #f3f4f6; border-radius: 0.375rem; }
      .demo-controls label { display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 0; }
      .demo-controls input[type="range"] { width: 150px; }
      .demo-controls output { font-family: monospace; background: #e5e7eb; padding: 0.125rem 0.5rem; border-radius: 0.25rem; font-size: 0.875rem; }
    </style>

    <.example_page
      icon="📏"
      title="Calendar Sizing"
      subtitle="Control calendar size with the unified density system for fonts, spacing, and cell dimensions"
    >
      <div id="sizes-demo" phx-hook="SizesDemo">
        <div class="info-box">
          <strong>How it works:</strong> The calendar uses <code>--drp-rem</code> (default: 10px) as a base unit.
          All spacing, fonts, and sizes derive from this. Change <code>--drp-rem</code> to scale everything proportionally,
          or override individual CSS variables for fine-grained control.
        </div>

        <div class="warning-box">
          <strong>Shadow DOM Note:</strong> CSS variables must be set directly on the <code>&lt;web-daterangepicker&gt;</code>
          element (via inline style or CSS selector), not on a wrapper div. This is because the component uses Shadow DOM.
        </div>

        <div class="card">
          <h2>Input Size Attribute</h2>
          <.tip><code>input_size="xs | sm | md | lg | xl"</code></.tip>
          <p>The <code>input-size</code> attribute controls input field size in floating mode. This is a built-in attribute.</p>
          <div class="grid">
            <div class="form-group">
              <label>Extra Small (xs) - 31px</label>
              <.web_daterangepicker input_size="xs" selection_mode="single" placeholder="YYYY-MM-DD" />
            </div>
            <div class="form-group">
              <label>Small (sm) - 33px</label>
              <.web_daterangepicker input_size="sm" selection_mode="single" placeholder="YYYY-MM-DD" />
            </div>
            <div class="form-group">
              <label>Medium (md) - 35px (default)</label>
              <.web_daterangepicker input_size="md" selection_mode="single" placeholder="YYYY-MM-DD" />
            </div>
            <div class="form-group">
              <label>Large (lg) - 38px</label>
              <.web_daterangepicker input_size="lg" selection_mode="single" placeholder="YYYY-MM-DD" />
            </div>
            <div class="form-group">
              <label>Extra Large (xl) - 41px</label>
              <.web_daterangepicker input_size="xl" selection_mode="single" placeholder="YYYY-MM-DD" />
            </div>
          </div>
          <div class="code">{raw(@code_input)}</div>
        </div>

        <div class="card">
          <h2>Global Scaling via --drp-rem</h2>
          <.tip>set a CSS var on the element: <code>class="scale-lg"</code> or <code>style="--drp-rem: 15px"</code></.tip>
          <p>Scale the entire calendar by setting <code>--drp-rem</code> directly on the element. Default is 10px.</p>
          <div class="form-group">
            <label>Extra Small (--drp-rem: 6px) - 60%</label>
            <.web_daterangepicker class="scale-xs" selection_mode="single" positioning_mode="inline" />
            <small>Perfect for dense dashboards</small>
          </div>
          <div class="form-group">
            <label>Small (--drp-rem: 8px) - 80%</label>
            <.web_daterangepicker class="scale-sm" selection_mode="single" positioning_mode="inline" />
            <small>Good for compact layouts</small>
          </div>
          <div class="form-group">
            <label>Medium (--drp-rem: 10px) - 100% (default)</label>
            <.web_daterangepicker class="scale-md" selection_mode="single" positioning_mode="inline" />
            <small>Standard size</small>
          </div>
          <div class="form-group">
            <label>Large (--drp-rem: 15px) - 150%</label>
            <.web_daterangepicker class="scale-lg" selection_mode="single" positioning_mode="inline" />
            <small>Spacious desktop layouts</small>
          </div>
          <div class="form-group">
            <label>Extra Large (--drp-rem: 20px) - 200%</label>
            <.web_daterangepicker class="scale-xl" selection_mode="single" positioning_mode="inline" />
            <small>Touch-friendly, accessibility, kiosks</small>
          </div>
          <div class="code">{raw(@code_scaling)}</div>
        </div>

        <div class="card">
          <h2>Time Picker — Scaling</h2>
          <.tip><code>picker_mode="time"</code> + a <code>scale-*</code> class</.tip>
          <p>
            The <code>picker-mode="time"</code> rolling lists derive their column width, item height, padding,
            and font size from <code>--drp-rem</code>. Change <code>--drp-rem</code> and the whole time picker scales.
          </p>
          <div class="grid-wide">
            <div class="form-group">
              <label>Extra Small (--drp-rem: 6px)</label>
              <.web_daterangepicker class="scale-xs" picker_mode="time" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Small (--drp-rem: 8px)</label>
              <.web_daterangepicker class="scale-sm" picker_mode="time" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Medium (--drp-rem: 10px, default)</label>
              <.web_daterangepicker class="scale-md" picker_mode="time" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Large (--drp-rem: 15px)</label>
              <.web_daterangepicker class="scale-lg" picker_mode="time" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Extra Large (--drp-rem: 20px)</label>
              <.web_daterangepicker class="scale-xl" picker_mode="time" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>12-hour with seconds @ Large</label>
              <.web_daterangepicker class="scale-lg" picker_mode="time" time_format_mask="hh:mm:ss a" positioning_mode="inline" />
              <small>4 columns (H, M, S, AM/PM) scale together</small>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Datetime Picker — Scaling</h2>
          <.tip><code>picker_mode="datetime"</code> — calendar + time rolls side by side</.tip>
          <p>
            <code>picker-mode="datetime"</code> places the calendar and the time rolls side by side. The popover floor
            scales with <code>--drp-rem</code> so the side-by-side layout holds at any scale.
          </p>
          <div class="form-group">
            <label>Small (--drp-rem: 8px)</label>
            <.web_daterangepicker class="scale-sm" picker_mode="datetime" positioning_mode="inline" />
          </div>
          <div class="form-group">
            <label>Medium (--drp-rem: 10px, default)</label>
            <.web_daterangepicker class="scale-md" picker_mode="datetime" positioning_mode="inline" />
          </div>
          <div class="form-group">
            <label>Large (--drp-rem: 15px)</label>
            <.web_daterangepicker class="scale-lg" picker_mode="datetime" positioning_mode="inline" />
          </div>
          <div class="form-group">
            <label>Spacious tokens + large fonts @ Medium</label>
            <.web_daterangepicker class="scale-md spacing-spacious fonts-large" picker_mode="datetime" positioning_mode="inline" />
            <small>Spacing and font overrides flow through to the time rolls too</small>
          </div>
        </div>

        <div class="card">
          <h2>Clock Picker — Scaling</h2>
          <.tip><code>time_display="clock"</code></.tip>
          <p>
            <code>time-display="clock"</code> uses a fixed-aspect dial. All clock metrics derive from
            <code>--drp-rem</code> via <code>calc()</code>, so the whole face scales proportionally.
          </p>
          <div class="grid-wide">
            <div class="form-group">
              <label>Small (--drp-rem: 8px) — h12</label>
              <.web_daterangepicker class="scale-sm" picker_mode="time" time_display="clock" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Medium (--drp-rem: 10px, default) — h24 dual ring</label>
              <.web_daterangepicker class="scale-md" picker_mode="time" time_display="clock" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Large (--drp-rem: 15px) — h24 dual ring</label>
              <.web_daterangepicker class="scale-lg" picker_mode="time" time_display="clock" positioning_mode="inline" />
            </div>
          </div>
          <div class="form-group">
            <label>Datetime + clock @ Large — h24</label>
            <.web_daterangepicker class="scale-lg" picker_mode="datetime" time_display="clock" positioning_mode="inline" />
            <small>Calendar + clock side by side, both scaled together</small>
          </div>
        </div>

        <div class="card">
          <h2>Wheel Picker — Scaling</h2>
          <.tip><code>time_display="wheel"</code></.tip>
          <p>
            <code>time-display="wheel"</code> is an iOS-style barrel of snap-scrolling columns. The center band
            height, item height, and fade gradients all derive from <code>--drp-rem</code>.
          </p>
          <div class="grid-wide">
            <div class="form-group">
              <label>Small (--drp-rem: 8px) — h12</label>
              <.web_daterangepicker class="scale-sm" picker_mode="time" time_display="wheel" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Medium (--drp-rem: 10px, default) — h24</label>
              <.web_daterangepicker class="scale-md" picker_mode="time" time_display="wheel" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Large (--drp-rem: 15px) — h24 with seconds</label>
              <.web_daterangepicker class="scale-lg" picker_mode="time" time_display="wheel" time_format_mask="HH:mm:ss" positioning_mode="inline" />
            </div>
          </div>
          <div class="form-group">
            <label>Datetime + wheel @ Medium — h24</label>
            <.web_daterangepicker class="scale-md" picker_mode="datetime" time_display="wheel" positioning_mode="inline" />
            <small>Calendar + wheel barrel side by side</small>
          </div>
        </div>

        <div class="card">
          <h2>Compact Picker — Scaling</h2>
          <.tip><code>time_display="compact"</code></.tip>
          <p>
            <code>time-display="compact"</code> is iOS 14+ pills. The pill size, padding, and AM/PM toggle scale
            with <code>--drp-rem</code> so the row stays proportionate to the surrounding input.
          </p>
          <div class="grid-wide">
            <div class="form-group">
              <label>Small (--drp-rem: 8px) — h12</label>
              <.web_daterangepicker class="scale-sm" picker_mode="time" time_display="compact" time_format_mask="hh:mm a" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Medium (--drp-rem: 10px, default) — h24</label>
              <.web_daterangepicker class="scale-md" picker_mode="time" time_display="compact" positioning_mode="inline" />
            </div>
            <div class="form-group">
              <label>Large (--drp-rem: 15px) — h24 with seconds</label>
              <.web_daterangepicker class="scale-lg" picker_mode="time" time_display="compact" time_format_mask="HH:mm:ss" positioning_mode="inline" />
            </div>
          </div>
          <div class="form-group">
            <label>Datetime + compact @ Large — h12</label>
            <.web_daterangepicker class="scale-lg" picker_mode="datetime" time_display="compact" hour_cycle="h12" positioning_mode="inline" />
            <small>Calendar + compact pills side by side</small>
          </div>
        </div>

        <div class="card">
          <h2>Interactive Scale Demo</h2>
          <.tip>the slider sets <code>style="--drp-rem: …"</code> on the element (see <code>demos.js</code>)</.tip>
          <p>Drag the slider to see live scaling:</p>
          <div class="demo-controls">
            <label>
              --drp-rem:
              <input type="range" id="remSlider" min="5" max="25" value="10" step="1" />
              <output id="remValue">10px</output>
            </label>
          </div>
          <.web_daterangepicker
            id="interactive-demo"
            style="--drp-rem: 10px;"
            selection_mode="range"
            positioning_mode="inline"
            visible_months_count={2}
          />
          <div class="code">{raw(@code_interactive)}</div>
        </div>

        <div class="card">
          <h2>Custom Spacing</h2>
          <.tip><code>class="spacing-compact"</code> / <code>"spacing-spacious"</code></.tip>
          <p>Override spacing variables for fine-grained control over gaps and padding:</p>
          <div class="grid-wide">
            <div class="form-group">
              <label>Compact Spacing</label>
              <.web_daterangepicker class="spacing-compact" selection_mode="single" positioning_mode="inline" />
              <small>Tighter gaps between elements</small>
            </div>
            <div class="form-group">
              <label>Spacious Layout</label>
              <.web_daterangepicker class="spacing-spacious" selection_mode="single" positioning_mode="inline" />
              <small>More breathing room</small>
            </div>
          </div>
          <div class="code">{raw(@code_spacing)}</div>
        </div>

        <div class="card">
          <h2>Custom Font Sizes</h2>
          <.tip><code>class="fonts-small"</code> / <code>"fonts-large"</code></.tip>
          <p>Override font size variables independently from the overall scale:</p>
          <div class="grid-wide">
            <div class="form-group">
              <label>Small Fonts</label>
              <.web_daterangepicker class="fonts-small" selection_mode="single" positioning_mode="inline" />
              <small>Smaller text for compact UIs</small>
            </div>
            <div class="form-group">
              <label>Large Fonts</label>
              <.web_daterangepicker class="fonts-large" selection_mode="single" positioning_mode="inline" />
              <small>Larger text for readability</small>
            </div>
          </div>
          <div class="code">{raw(@code_fonts)}</div>
        </div>

        <div class="card">
          <h2>Combined: Scale + Spacing + Fonts</h2>
          <.tip>stack classes: <code>class="scale-lg spacing-compact fonts-large"</code></.tip>
          <p>Mix and match different customizations using multiple classes:</p>
          <div class="form-group">
            <label>Large Scale + Compact Spacing + Large Fonts</label>
            <.web_daterangepicker class="scale-lg spacing-compact fonts-large" selection_mode="range" positioning_mode="inline" visible_months_count={2} />
            <small>Big cells but tight layout with readable text</small>
          </div>
          <div class="code">{raw(@code_combined)}</div>
        </div>

        <div class="card">
          <h2>Responsive Sizing</h2>
          <.tip>media queries on <code>web-daterangepicker.responsive-calendar</code></.tip>
          <p>Use media queries targeting the element to scale based on viewport:</p>
          <div class="form-group">
            <label>Responsive Calendar (resize browser to see effect)</label>
            <.web_daterangepicker class="responsive-calendar" selection_mode="range" positioning_mode="inline" visible_months_count={2} />
            <small>8px on mobile, 10px on tablet, 12px on desktop</small>
          </div>
          <div class="code">{raw(@code_responsive)}</div>
        </div>

        <div class="card">
          <h2>Scaled Grid Layouts</h2>
          <.tip><code>class="scale-xs"</code> + <code>month_layout="grid"</code></.tip>
          <p>Multi-month grids at different scales:</p>
          <div class="form-group">
            <label>6-Month Grid at 60% Scale</label>
            <.web_daterangepicker class="scale-xs" selection_mode="range" positioning_mode="inline" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} />
            <small>Dense dashboard view - perfect for year-at-a-glance</small>
          </div>
          <div class="form-group">
            <label>6-Month Grid at 100% Scale</label>
            <.web_daterangepicker class="scale-md" selection_mode="range" positioning_mode="inline" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} />
            <small>Normal size for standard displays</small>
          </div>
        </div>

        <div class="card">
          <h2>CSS Variables Reference</h2>
          <p>All available CSS variables for sizing. Set these on the <code>&lt;web-daterangepicker&gt;</code> element:</p>
          <h3>Base Unit</h3>
          <div class="code">{raw(@code_ref_base)}</div>
          <h3>Spacing Variables</h3>
          <div class="code">{raw(@code_ref_spacing)}</div>
          <h3>Font Size Variables</h3>
          <div class="code">{raw(@code_ref_fonts)}</div>
          <h3>Input Size Variables</h3>
          <div class="code">{raw(@code_ref_input)}</div>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-sizes" selection_mode="range" />
    </.example_page>
    """
  end
end
