defmodule TestAppWeb.Examples.BaseVariablesLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-base-variables.html`. The typography control panel (sets
  # --base-* vars on :root), the "current values" readout, the font loader, and the two
  # pickers' specialDates/custom styles all live in priv/static/assets/demos.js as the
  # `BaseVariablesDemo` phx-hook wrapping this page.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Base Variables — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .controls { display: block !important; background: white; border-radius: 0.5rem; padding: 1.5rem; margin-bottom: 2rem; box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1); align-items: initial; }
      .controls-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
      .controls-header h2 { margin: 0; font-size: 1.25rem; border: none; padding: 0; }
      button.reset-btn { background: #e53e3e !important; color: white !important; border: none; padding: 0.5rem 1rem; border-radius: 0.375rem; cursor: pointer; font-size: 0.875rem; font-family: inherit; }
      button.reset-btn:hover { background: #c53030 !important; }
      .control-section { margin-bottom: 1.5rem; }
      .control-section:last-child { margin-bottom: 0; }
      .control-section h3 { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: #6b7280; margin: 0 0 0.75rem 0; border-bottom: 1px solid #e5e7eb; padding-bottom: 0.5rem; }
      .section-desc { font-size: 0.75rem; color: #6b7280; margin: 0 0 0.75rem 0; line-height: 1.4; }
      .section-desc strong { color: #374151; }
      .control-row { display: flex; flex-wrap: wrap; gap: 1rem; align-items: flex-end; }
      .control-group { display: flex; flex-direction: column; gap: 0.25rem; }
      .control-group label { font-size: 0.75rem; color: #374151; font-weight: 500; margin-bottom: 0.25rem; }
      .control-group input { padding: 0.5rem; border: 1px solid #d1d5db; border-radius: 0.375rem; font-size: 0.875rem; }
      .control-group input[type="text"] { width: 250px; }
      .control-group input[type="number"] { width: 80px; }
      .font-link-input { width: 500px !important; }
      button.load-font-btn { padding: 0.5rem 1rem; border: 1px solid #d1d5db; border-radius: 0.375rem; cursor: pointer; background: white !important; color: #374151 !important; font-family: inherit; }
      button.load-font-btn:hover { background: #f3f4f6 !important; border-color: #9ca3af; }
      .demos { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem; }
      .demo-card { background: white; border-radius: 0.5rem; padding: 1.5rem; box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1); }
      .demo-card h3 { margin: 0 0 1rem 0; color: #111827; font-size: 1rem; border: none; padding: 0; }
      .demo-card p { color: #6b7280; font-size: 0.875rem; margin: 0 0 1rem 0; }
      .inline-picker-wrapper { border: 1px solid #e5e7eb; border-radius: 0.375rem; padding: 1rem; background: #f9fafb; }
      .current-values { background: #1f2937; color: #a5d6a7; border-radius: 0.5rem; padding: 1rem; margin-top: 2rem; font-family: 'Courier New', Consolas, Monaco, monospace; font-size: 0.75rem; line-height: 1.6; white-space: pre-wrap; max-height: 300px; overflow-y: auto; }
      .current-values-header { color: #93c5fd; font-weight: bold; margin-bottom: 0.5rem; }
    </style>

    <.example_page
      icon="🎨"
      title="Base Variables"
      subtitle="Theme-designer typography variables for fonts, sizes, weights, and line heights"
    >
      <div id="base-variables-demo" phx-hook="BaseVariablesDemo">
        <.tip>controls set <code>--base-*</code> vars on <code>:root</code> — they cascade into every KeenMate component</.tip>

        <div class="controls">
          <div class="controls-header">
            <h2>Typography Controls</h2>
            <button class="reset-btn" id="resetBtn">Reset All</button>
          </div>

          <div class="control-section">
            <h3>Font Link (Google Fonts, etc.)</h3>
            <div class="control-row">
              <div class="control-group">
                <label for="fontLink">Paste &lt;link&gt; tag or URL</label>
                <input type="text" id="fontLink" class="font-link-input" placeholder="e.g., https://fonts.googleapis.com/css2?family=Lexend..." />
              </div>
              <button id="loadFontBtn" class="load-font-btn">Load Font</button>
            </div>
          </div>

          <div class="control-section">
            <h3>Font Family</h3>
            <div class="control-row">
              <div class="control-group">
                <label for="fontFamily">--base-font-family</label>
                <input type="text" id="fontFamily" placeholder="e.g., 'Lexend', sans-serif" />
              </div>
            </div>
          </div>

          <div class="control-section">
            <h3>Font Sizes (multipliers)</h3>
            <p class="section-desc">
              <strong>2xs:</strong> badges &bull;
              <strong>xs:</strong> weekday headers, tooltips &bull;
              <strong>sm:</strong> day numbers, summary text &bull;
              <strong>base:</strong> month/year labels, input text &bull;
              <strong>lg:</strong> navigation arrows
            </p>
            <div class="control-row">
              <div class="control-group">
                <label for="fontSize2xs">2xs</label>
                <input type="number" id="fontSize2xs" value="1" step="0.1" />
              </div>
              <div class="control-group">
                <label for="fontSizeXs">xs</label>
                <input type="number" id="fontSizeXs" value="1.2" step="0.1" />
              </div>
              <div class="control-group">
                <label for="fontSizeSm">sm</label>
                <input type="number" id="fontSizeSm" value="1.4" step="0.1" />
              </div>
              <div class="control-group">
                <label for="fontSizeBase">base</label>
                <input type="number" id="fontSizeBase" value="1.6" step="0.1" />
              </div>
              <div class="control-group">
                <label for="fontSizeLg">lg</label>
                <input type="number" id="fontSizeLg" value="1.8" step="0.1" />
              </div>
              <div class="control-group">
                <label for="fontSizeXl">xl</label>
                <input type="number" id="fontSizeXl" value="2" step="0.1" />
              </div>
              <div class="control-group">
                <label for="fontSize2xl">2xl</label>
                <input type="number" id="fontSize2xl" value="2.4" step="0.1" />
              </div>
            </div>
          </div>

          <div class="control-section">
            <h3>Font Weights</h3>
            <div class="control-row">
              <div class="control-group">
                <label for="fontWeightNormal">normal</label>
                <input type="number" id="fontWeightNormal" value="400" step="100" min="100" max="900" />
              </div>
              <div class="control-group">
                <label for="fontWeightMedium">medium</label>
                <input type="number" id="fontWeightMedium" value="500" step="100" min="100" max="900" />
              </div>
              <div class="control-group">
                <label for="fontWeightSemibold">semibold</label>
                <input type="number" id="fontWeightSemibold" value="600" step="100" min="100" max="900" />
              </div>
            </div>
          </div>

          <div class="control-section">
            <h3>Line Heights</h3>
            <div class="control-row">
              <div class="control-group">
                <label for="lineHeightTight">tight</label>
                <input type="number" id="lineHeightTight" value="1.25" step="0.05" min="1" max="3" />
              </div>
              <div class="control-group">
                <label for="lineHeightNormal">normal</label>
                <input type="number" id="lineHeightNormal" value="1.5" step="0.05" min="1" max="3" />
              </div>
              <div class="control-group">
                <label for="lineHeightRelaxed">relaxed</label>
                <input type="number" id="lineHeightRelaxed" value="1.75" step="0.05" min="1" max="3" />
              </div>
            </div>
          </div>
        </div>

        <div class="demos">
          <div class="demo-card">
            <h3>Floating Mode (Range)</h3>
            <p>Click the input to open the calendar popup. Tests input styling + calendar typography.</p>
            <.web_daterangepicker
              id="floatingPicker"
              selection_mode="range"
              placeholder="Select date range..."
              date_format_mask="YYYY-MM-DD"
            />
          </div>

          <div class="demo-card">
            <h3>Inline Calendar Mode (Range)</h3>
            <p>Standalone calendar with range selection. Tests calendar typography directly.</p>
            <div class="inline-picker-wrapper">
              <.web_daterangepicker
                id="inlinePicker"
                selection_mode="range"
                positioning_mode="inline"
                date_format_mask="YYYY-MM-DD"
              />
            </div>
          </div>
        </div>

        <div class="current-values">
          <div class="current-values-header">/* Current --base-* CSS Variables */</div>
          <div id="currentValues">{":root {\n  /* No overrides set - using component defaults */\n}"}</div>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-base-variables" selection_mode="range" />
    </.example_page>
    """
  end
end
