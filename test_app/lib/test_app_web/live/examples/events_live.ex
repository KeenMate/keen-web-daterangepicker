defmodule TestAppWeb.Examples.EventsLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-events.html`. All the beforeDateSelectCallback,
  # beforeMonthChangedCallback, getMonthHeaderCallback wiring and the per-picker event log
  # live in priv/static/assets/demos.js as the `EventsDemo` phx-hook wrapping this page.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Events & Callbacks — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .event-log { background: #1f2937; color: #f3f4f6; border-radius: 0.5rem; padding: 1rem; margin-top: 1rem; font-family: 'Courier New', monospace; font-size: 0.875rem; max-height: 300px; overflow-y: auto; }
      .event-log-item { padding: 0.5rem; border-bottom: 1px solid #374151; margin-bottom: 0.5rem; }
      .event-log-item:last-child { border-bottom: none; }
      .event-name { color: #34d399; font-weight: 600; }
      .event-time { color: #9ca3af; font-size: 0.75rem; }
      .event-data { color: #fbbf24; margin-top: 0.25rem; white-space: pre-wrap; }
      .info-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
      .warning-box { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
      .status-indicator { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 0.5rem; }
      .status-allowed { background: #10b981; }
      .status-blocked { background: #ef4444; }
      .status-adjusted { background: #f59e0b; }
    </style>

    <.example_page
      icon="⚡"
      title="Events & Callbacks"
      subtitle="Event system and beforeDateSelectCallback for validation and control of date selections"
    >
      <div id="events-demo" phx-hook="EventsDemo">
        <div class="card">
          <h2>Events Fired by the Component</h2>
          <.tip>the wrapper forwards these to LiveView as <code>web_daterangepicker:change</code> — see the floating panel</.tip>
          <p>The date picker fires two custom events when a date or range is selected:</p>
          <div class="info-box">
            <strong>Event Names:</strong>
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li><code>date-select</code> - Primary event for date selection</li>
              <li><code>change</code> - Alias event (fires simultaneously with date-select)</li>
            </ul>
            <p style="margin-top: 0.5rem;"><strong>Note:</strong> Both events bubble and are composed (cross Shadow DOM boundaries).</p>
          </div>
          <h3>Event Detail Structure</h3>
          <pre><code>{cb(:detail)}</code></pre>
          <h3>Listening to Events</h3>
          <div class="grid">
            <div class="form-group">
              <label>Single Mode Event Demo</label>
              <.web_daterangepicker id="event-single" />
              <div id="event-log-single" class="event-log"><div style="color: #9ca3af;">Select a date to see events...</div></div>
            </div>
            <div class="form-group">
              <label>Range Mode Event Demo</label>
              <.web_daterangepicker id="event-range" selection_mode="range" visible_months_count={2} />
              <div id="event-log-range" class="event-log"><div style="color: #9ca3af;">Select a range to see events...</div></div>
            </div>
          </div>
          <pre><code>{cb(:listen)}</code></pre>
        </div>

        <div class="card">
          <h2>beforeDateSelectCallback Callback - Validation & Control</h2>
          <p>The <code>beforeDateSelectCallback</code> callback is invoked BEFORE a selection is finalized. It allows you to validate, block, adjust, or clear selections based on your business logic.</p>
          <div class="info-box">
            <strong>Key Features:</strong>
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li>Works for both <strong>single</strong> and <strong>range</strong> modes</li>
              <li>Supports <strong>synchronous</strong> and <strong>asynchronous</strong> validation</li>
              <li>Can <strong>block</strong>, <strong>adjust</strong>, <strong>restore</strong>, or <strong>clear</strong> selections</li>
              <li>Shows loading overlay during async operations</li>
              <li>Called AFTER local validation (disabled dates, min/max) passes</li>
            </ul>
          </div>
          <h3>Return Value Actions</h3>
          <table style="width: 100%; border-collapse: collapse; margin: 1rem 0;">
            <thead>
              <tr style="background: #f3f4f6;">
                <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb;">Action</th>
                <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb;">Description</th>
                <th style="padding: 0.75rem; text-align: left; border: 1px solid #e5e7eb;">Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>'accept'</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Allow the selection as-is</td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Validation passed</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>'adjust'</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Modify the selected date(s)</td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Round to business days, snap to availability</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>'restore'</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Reject and revert to previous selection</td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Validation failed, keep previous state</td></tr>
              <tr><td style="padding: 0.75rem; border: 1px solid #e5e7eb;"><code>'clear'</code></td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Clear the selection entirely</td><td style="padding: 0.75rem; border: 1px solid #e5e7eb;">Hard reset on validation failure</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h2>Single Mode - beforeDateSelectCallback Examples</h2>
          <div class="grid">
            <div class="form-group">
              <label><span class="status-indicator status-blocked"></span>Block Weekends</label>
              <.web_daterangepicker id="single-block-weekends" />
              <small>Try selecting Saturday or Sunday</small>
              <div id="log-single-weekends" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
            <div class="form-group">
              <label><span class="status-indicator status-blocked"></span>Block Past Dates</label>
              <.web_daterangepicker id="single-block-past" />
              <small>Only future dates allowed</small>
              <div id="log-single-past" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
            <div class="form-group">
              <label><span class="status-indicator status-adjusted"></span>Adjust to Business Day</label>
              <.web_daterangepicker id="single-adjust-business" />
              <small>Weekends auto-adjust to Monday</small>
              <div id="log-single-adjust" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
            <div class="form-group">
              <label><span class="status-indicator status-allowed"></span>Async API Validation</label>
              <.web_daterangepicker id="single-async" />
              <small>Simulates API call (500ms delay)</small>
              <div id="log-single-async" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
          </div>
          <h3>Code Examples</h3>
          <pre><code>{cb(:single_code)}</code></pre>
        </div>

        <div class="card">
          <h2>Range Mode - beforeDateSelectCallback Examples</h2>
          <div class="grid">
            <div class="form-group">
              <label><span class="status-indicator status-blocked"></span>Minimum 2 Nights</label>
              <.web_daterangepicker id="range-min-nights" selection_mode="range" visible_months_count={2} />
              <small>Requires at least 2 nights</small>
              <div id="log-range-min" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
            <div class="form-group">
              <label><span class="status-indicator status-blocked"></span>Maximum 7 Nights (showInvalidRange)</label>
              <.web_daterangepicker id="range-max-nights" selection_mode="range" visible_months_count={2} />
              <small>Cannot exceed 7 nights. Uses <code>showInvalidRange: true</code> to keep invalid range visible with error styling.</small>
              <div id="log-range-max" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
            <div class="form-group">
              <label><span class="status-indicator status-adjusted"></span>Auto-Adjust to Checkout Day</label>
              <.web_daterangepicker id="range-adjust-checkout" selection_mode="range" visible_months_count={2} />
              <small>End date must be Sunday (checkout day)</small>
              <div id="log-range-adjust" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
            <div class="form-group">
              <label><span class="status-indicator status-allowed"></span>Check Availability (Custom Message)</label>
              <.web_daterangepicker id="range-async" selection_mode="range" visible_months_count={2} />
              <small>Select more than 5 nights to see custom HTML error with alternatives. Uses <code>showMessage(html)</code> for full control.</small>
              <div id="log-range-async" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Waiting for selection...</div></div>
            </div>
          </div>
          <h3>Code Examples</h3>
          <pre><code>{cb(:range_code)}</code></pre>
        </div>

        <div class="card">
          <h2>beforeMonthChangedCallback - Performance Optimization</h2>
          <p>The <code>beforeMonthChangedCallback</code> is called BEFORE month navigation occurs. Use it to bulk-load metadata for all visible dates in ONE API call instead of calling <code>getDateMetadataCallback</code> 35-42 times per month.</p>
          <div class="info-box" style="margin: 1rem 0;"><strong>Performance:</strong> 1 API call per month vs 35-42 calls with per-day callbacks</div>
          <div class="grid">
            <div class="form-group">
              <label>Hotel Pricing (Bulk Load)</label>
              <.web_daterangepicker id="month-bulk-pricing" selection_mode="range" visible_months_count={2} />
              <small>Navigate months to see bulk metadata loading in action. Check console for logs.</small>
              <div id="log-month-bulk" class="event-log" style="max-height: 200px;"><div style="color: #9ca3af;">Navigate to a month to see bulk loading...</div></div>
            </div>
            <div class="form-group">
              <label><span class="status-indicator status-blocked"></span>Block Future Months</label>
              <.web_daterangepicker id="month-block-future" selection_mode="single" />
              <small>Try navigating more than 2 months into the future - navigation will be blocked</small>
              <div id="log-month-block" class="event-log" style="max-height: 200px;"><div style="color: #9ca3af;">Try navigating to future months...</div></div>
            </div>
          </div>
          <div class="grid">
            <div class="form-group" style="grid-column: 1 / -1;">
              <label>Unified 3×2 Grid (Anchor: Index 2)</label>
              <.web_daterangepicker id="unified-grid-example" selection_mode="range" positioning_mode="inline" visible_months_count={6} month_layout="grid" grid_rows={2} grid_columns={3} is_unified_navigation_enabled={true} unified_navigation_anchor_index={2} is_unified_header_interactive={true} />
              <small>Anchor month at index 2 (top-right). Navigation loads all 6 months at once. Try navigating beyond ±3 months to see blocking.</small>
              <div id="log-unified-grid" class="event-log" style="max-height: 200px;"><div style="color: #9ca3af;">Navigate to see unified loading...</div></div>
            </div>
          </div>
        </div>

        <div class="card">
          <h2>Custom Month Headers</h2>
          <p>Customize the month header text (e.g., "January 2026") to display additional information like room availability, occupancy rates, or any business-specific data.</p>
          <div class="info-box">
            <strong>Two Approaches:</strong>
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li><code>getMonthHeaderCallback</code> - Callback to generate header on-the-fly</li>
              <li><code>monthHeaders</code> in <code>beforeMonthChangedCallback</code> result - Return headers with async-loaded data</li>
            </ul>
            <p style="margin-top: 0.5rem;"><strong>Priority:</strong> monthHeaders &gt; getMonthHeaderCallback &gt; default format</p>
          </div>
          <div class="grid">
            <div class="form-group">
              <label>Working Days in Headers</label>
              <.web_daterangepicker id="header-callback" selection_mode="range" visible_months_count={2} />
              <small>Headers show working day counts (excludes weekends &amp; holidays)</small>
              <div id="log-header-callback" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Headers will update as you navigate...</div></div>
            </div>
            <div class="form-group">
              <label>Headers from Async Data</label>
              <.web_daterangepicker id="header-async" selection_mode="range" visible_months_count={2} />
              <small>Headers loaded with pricing data</small>
              <div id="log-header-async" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Navigate to load headers with data...</div></div>
            </div>
          </div>
          <div class="grid">
            <div class="form-group">
              <label><span class="status-indicator status-blocked"></span>Block Navigation (3 months max)</label>
              <.web_daterangepicker id="header-block" selection_mode="range" visible_months_count={1} />
              <small>Cannot navigate more than 3 months ahead</small>
              <div id="log-header-block" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Try navigating past 3 months...</div></div>
            </div>
            <div class="form-group">
              <label>3-Month Grid with Occupancy</label>
              <.web_daterangepicker id="header-grid" selection_mode="range" visible_months_count={3} is_unified_navigation_enabled={true} />
              <small>Headers show occupancy rates with icons</small>
              <div id="log-header-grid" class="event-log" style="max-height: 150px;"><div style="color: #9ca3af;">Headers show occupancy percentage...</div></div>
            </div>
          </div>
          <h3>Code Examples</h3>
          <pre><code>{cb(:header_code)}</code></pre>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-events" selection_mode="range" />
    </.example_page>
    """
  end

  defp cb(:detail),
    do: ~S"""
    // Single mode
    { formattedValue: "2025-11-17", date: Date object }

    // Range mode
    {
      formattedValue: "2025-11-17 - 2025-11-24",
      dateRange: { start: Date, end: Date },
      enabledDates: [Date, ...],  // 'allow' mode
      disabledDates: [Date, ...], // 'allow' mode
      dateRanges: [DateRange, ...],  // 'split' mode
      dates: [Date, ...],            // 'split' or 'individual' mode
      getEnabledDateCount: () => number,
      getTotalDays: () => number
    }
    """

  defp cb(:listen),
    do: ~S"""
    const picker = document.getElementById('my-picker');

    picker.addEventListener('date-select', (event) => {
      console.log('Date selected:', event.detail);
      if (event.detail.date) {
        console.log('Selected date:', event.detail.date);      // single
      } else if (event.detail.dateRange) {
        console.log('Selected range:', event.detail.dateRange); // range
      }
    });
    """

  defp cb(:single_code),
    do: ~S"""
    // Block weekends
    picker.beforeDateSelectCallback = ({ date }) => {
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      return isWeekend
        ? { action: 'restore', message: 'Weekends not allowed' }
        : { action: 'accept' };
    };

    // Adjust to next business day
    picker.beforeDateSelectCallback = ({ date }) => {
      const day = date.getDay();
      if (day === 0) { // Sunday → Monday
        const adjusted = new Date(date); adjusted.setDate(date.getDate() + 1);
        return { action: 'adjust', adjustedDate: adjusted, message: 'Adjusted to Monday' };
      }
      return { action: 'accept' };
    };

    // Async API validation
    picker.beforeDateSelectCallback = async ({ date }) => {
      const { available } = await (await fetch('/api/check-date', {
        method: 'POST', body: JSON.stringify({ date: date.toISOString() })
      })).json();
      return available ? { action: 'accept' } : { action: 'restore', message: 'Date not available' };
    };
    """

  defp cb(:range_code),
    do: ~S"""
    // Minimum nights requirement
    picker.beforeDateSelectCallback = ({ range }) => {
      const nights = Math.floor((range.end - range.start) / (1000 * 60 * 60 * 24));
      return nights < 2
        ? { action: 'restore', message: 'Minimum 2 nights required' }
        : { action: 'accept' };
    };

    // Maximum nights with showInvalidRange
    picker.beforeDateSelectCallback = ({ range }) => {
      const nights = Math.floor((range.end - range.start) / (1000 * 60 * 60 * 24));
      if (nights > 7) {
        picker.showMessage('Maximum 7 nights allowed', 'error');
        return { action: 'restore', showInvalidRange: true };
      }
      return { action: 'accept' };
    };

    // Handle custom-action from showMessage() buttons
    picker.addEventListener('custom-action', (e) => {
      const { startDate, endDate } = e.detail.data;   // v2.0.0: data-* live under detail.data
      if (startDate && endDate) {
        picker.selectedRanges = [{ start: new Date(startDate), end: new Date(endDate) }];
        picker.hideMessage();
      }
    });
    """

  defp cb(:header_code),
    do: ~S"""
    // Approach 1: getMonthHeaderCallback
    picker.getMonthHeaderCallback = ({ month, monthName, year }) => {
      const rooms = roomAvailability[`${year}-${month.getMonth()}`] || 0;
      return `${monthName} ${year} (${rooms} rooms)`;
    };

    // Approach 2: monthHeaders from beforeMonthChangedCallback
    picker.beforeMonthChangedCallback = async ({ year, month }) => {
      const data = await fetchAvailability(year, month);
      const monthHeaders = new Map();
      const monthKey = `${year}-${String(month).padStart(2, '0')}`;
      monthHeaders.set(monthKey, `${monthName} ${year} (${data.totalRooms} rooms)`);
      return { action: 'accept', metadata: data.dateMetadata, monthHeaders };
    };
    """
end
