defmodule TestAppWeb.Examples.BadgesTooltipsLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-badges-tooltips.html`. Every picker's specialDates,
  # getDateMetadataCallback, member mapping, and tooltip callbacks live in
  # priv/static/assets/demos.js as the `BadgesTooltipsDemo` phx-hook wrapping this page.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Badges & Tooltips — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .method-note { display: block; margin-top: 0.5rem; padding: 0.375rem 0.5rem; background: #f0f9ff; border-left: 3px solid #0ea5e9; border-radius: 0.25rem; font-size: 0.75rem; color: #0369a1; }
      .method-note code { background: #e0f2fe; padding: 0.125rem 0.25rem; border-radius: 0.125rem; font-weight: 600; }
      .comparison-table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
      .comparison-table th, .comparison-table td { padding: 0.75rem; text-align: left; border-bottom: 1px solid #e5e7eb; }
      .comparison-table th { background: #f9fafb; font-weight: 600; color: #374151; }
      .comparison-table code { white-space: nowrap; }
      .info-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
      .warning-box { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 1rem; margin: 1rem 0; border-radius: 0.25rem; }
    </style>

    <.example_page
      icon="🏷️"
      title="Badges & Tooltips"
      subtitle="Display badges and tooltips using static arrays, dynamic callbacks, or HTML tooltips"
    >
      <p class="description">
        Comprehensive guide to displaying badges, tooltips, and special date indicators using the date range picker component.
      </p>

      <div id="badges-demo" phx-hook="BadgesTooltipsDemo">
        <div class="card">
          <h2>Overview: Three Ways to Add Badges & Tooltips</h2>
          <p>The component provides multiple approaches to display badges and tooltips, each with different use cases and capabilities.</p>
          <table class="comparison-table">
            <thead>
              <tr><th>Method</th><th>Use Case</th><th>Supports HTML</th><th>Complexity</th></tr>
            </thead>
            <tbody>
              <tr><td><code>specialDates</code> array</td><td>Static dates known at initialization (holidays, events)</td><td>No (text only)</td><td>Simple</td></tr>
              <tr><td><code>getDateMetadataCallback</code></td><td>Dynamic data based on date calculations (pricing, availability)</td><td>No (text only)</td><td>Medium</td></tr>
              <tr><td><code>badgeTooltipCallback</code> / <code>dayTooltipCallback</code></td><td>Advanced HTML tooltips with rich formatting</td><td>Yes (HTML)</td><td>Advanced</td></tr>
            </tbody>
          </table>
          <div class="info-box">
            <strong>New in latest version:</strong> The <code>DateInfo</code> interface has been refactored for clarity:
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li><code>disabled</code> → <code>isDisabled</code></li>
              <li><code>label</code> → <code>badgeText</code></li>
              <li><code>tooltip</code> → <code>badgeTooltip</code> + <code>dayTooltip</code></li>
              <li><code>class</code> → <code>badgeClass</code> + <code>dayClass</code></li>
            </ul>
          </div>
        </div>

        <div class="card">
          <h2>Method 1: Static Special Dates Array</h2>
          <.tip><code>special_dates={"{[%{date:, badge_text:, badge_tooltip:, badge_class:}]}"}</code> (or set <code>el.specialDates</code>)</.tip>
          <p>The simplest approach: define an array of special dates with labels, tooltips, and CSS classes. Perfect for holidays, events, and other dates known at initialization time.</p>
          <h3>Basic Usage</h3>
          <div class="grid">
            <div class="form-group">
              <label>Holiday Calendar</label>
              <.web_daterangepicker id="holidays-demo" visible_months_count={2} placeholder="YYYY-MM-DD" />
              <small>Holidays marked with emojis and custom styling</small>
            </div>
            <div class="form-group">
              <label>Cottage Booking Example</label>
              <.web_daterangepicker id="cottage-demo" selection_mode="range" visible_months_count={2} placeholder="Select dates" />
              <small>Some dates are already booked (disabled)</small>
            </div>
          </div>
          <pre><code>{cb(:method1)}</code></pre>
        </div>

        <div class="card">
          <h2>Badge Implementation Methods</h2>
          <p>Four different technical approaches for displaying badges above dates. Choose the method that fits your use case.</p>
          <.tip>
            See the real code for these four pickers in
            <code>test_app/priv/static/assets/demos.js</code> — the
            <code>BadgesTooltipsDemo</code> phx-hook, blocks
            <code>set("method-static", …)</code>, <code>set("method-dynamic", …)</code>,
            <code>set("method-mapping", …)</code>, <code>set("method-tooltips", …)</code>.
            The snippet below is the same logic, extracted for reading.
          </.tip>
          <div class="grid">
            <div class="form-group">
              <label>1. Static Data</label>
              <.web_daterangepicker id="method-static" visible_months_count={1} placeholder="Select date" />
              <small><strong>Best for:</strong> Known dates defined at initialization (holidays, events)</small>
              <span class="method-note">Uses: <code>specialDates</code> array property</span>
            </div>
            <div class="form-group">
              <label>2. Dynamic Calculation</label>
              <.web_daterangepicker id="method-dynamic" visible_months_count={1} placeholder="Select date" />
              <small><strong>Best for:</strong> Computed values based on date properties (pricing, availability)</small>
              <span class="method-note">Uses: <code>getDateMetadataCallback</code></span>
            </div>
            <div class="form-group">
              <label>3. Custom Data Structure</label>
              <.web_daterangepicker id="method-mapping" visible_months_count={1} placeholder="Select date" />
              <small><strong>Best for:</strong> Integrating existing data without reshaping (legacy systems, APIs)</small>
              <span class="method-note">Uses: <code>badgeMemberMapping</code> with custom data</span>
            </div>
            <div class="form-group">
              <label>4. Rich Tooltips</label>
              <.web_daterangepicker id="method-tooltips" visible_months_count={1} placeholder="Select date" />
              <small><strong>Best for:</strong> Complex tooltip content with HTML formatting</small>
              <span class="method-note">Uses: <code>badgeTooltipCallback</code></span>
            </div>
          </div>
          <pre><code>{cb(:methods)}</code></pre>
        </div>

        <div class="card">
          <h2>Using Custom Property Names (Member Mapping)</h2>
          <.tip>map your keys: <code>date_member="displayDate"</code>, <code>badge_text_member="icon"</code>, …</.tip>
          <p>Already have your own data structure? No need to reshape your data! Use member mapping properties to tell the picker which properties contain the date, badge text, tooltips, etc.</p>
          <div class="form-group">
            <label>Custom Data Structure with Member Mapping</label>
            <.web_daterangepicker id="member-mapping-example" visible_months_count={2} placeholder="Select date" />
            <small>This example uses a custom data structure with properties like 'displayDate', 'icon', 'description', etc.</small>
          </div>
          <pre><code>{cb(:member_mapping)}</code></pre>
          <div class="info-box">
            <strong>Available Member Properties:</strong>
            <ul style="margin: 0.5rem 0 0 1.5rem; line-height: 1.8;">
              <li><code>dateMember</code> - Property containing the date (default: 'date')</li>
              <li><code>badgeTextMember</code> - Property containing badge text (default: 'badgeText')</li>
              <li><code>badgeClassMember</code> - Property containing badge CSS class (default: 'badgeClass')</li>
              <li><code>dayClassMember</code> - Property containing day CSS class (default: 'dayClass')</li>
              <li><code>badgeTooltipMember</code> - Property containing badge tooltip (default: 'badgeTooltip')</li>
              <li><code>dayTooltipMember</code> - Property containing day tooltip (default: 'dayTooltip')</li>
              <li><code>isDisabledMember</code> - Property containing disabled flag (default: 'isDisabled')</li>
            </ul>
          </div>
        </div>

        <div class="card">
          <h2>Method 2: Dynamic Metadata Callback</h2>
          <.tip>JS callback: <code>el.getDateMetadataCallback = (ctx) => {"{ ... }"}</code> · ctx.date is the day</.tip>
          <p>Use <code>getDateMetadataCallback</code> to generate badge and tooltip content dynamically based on date calculations, external data, or business logic. This is perfect for pricing calendars, availability systems, or computed values.</p>
          <div class="grid">
            <div class="form-group">
              <label>Dynamic Pricing Calendar</label>
              <.web_daterangepicker id="dynamic-pricing" visible_months_count={2} placeholder="Select dates" />
              <small>Prices calculated based on day of week and demand</small>
            </div>
            <div class="form-group">
              <label>Availability Indicator</label>
              <.web_daterangepicker id="dynamic-availability" visible_months_count={2} placeholder="Select dates" />
              <small>Shows remaining spots with color coding</small>
            </div>
          </div>
          <pre><code>{cb(:method2)}</code></pre>
          <div class="info-box">
            <strong>Return Value:</strong> The callback returns a <code>DateInfo</code> object with these properties:
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li><code>badgeText</code> - Text shown in badge row</li>
              <li><code>badgeClass</code> - CSS class for badge cell</li>
              <li><code>badgeTooltip</code> - Plain text tooltip for badge</li>
              <li><code>dayClass</code> - CSS class for entire day cell</li>
              <li><code>dayTooltip</code> - Plain text tooltip for day cell</li>
              <li><code>isDisabled</code> - Whether the date is disabled</li>
            </ul>
          </div>
        </div>

        <div class="card">
          <h2>Method 3: Advanced HTML Tooltips</h2>
          <.tip>JS callback: <code>el.dayTooltipCallback</code> / <code>el.badgeTooltipCallback</code> return HTML</.tip>
          <p>For rich, formatted tooltips with HTML content, use <code>badgeTooltipCallback</code> or <code>dayTooltipCallback</code>. These callbacks return HTML strings that are rendered with full formatting support.</p>
          <div class="grid">
            <div class="form-group">
              <label>Rich Booking Info Tooltips</label>
              <.web_daterangepicker id="html-tooltips-booking" visible_months_count={2} placeholder="Select dates" />
              <small>Hover over dates to see detailed booking information</small>
            </div>
            <div class="form-group">
              <label>Event Details Tooltips</label>
              <.web_daterangepicker id="html-tooltips-events" visible_months_count={2} placeholder="Select dates" />
              <small>HTML tooltips with event schedules and details</small>
            </div>
          </div>
          <pre><code>{cb(:method3)}</code></pre>
          <div class="warning-box">
            <strong>Security Note:</strong> Tooltip callbacks return HTML that is rendered with <code>innerHTML</code>. Always sanitize user-generated content to prevent XSS attacks. Only use trusted data in tooltips.
          </div>
        </div>

        <div class="card">
          <h2>Combining Multiple Methods</h2>
          <p>You can combine different methods for maximum flexibility. For example, use <code>specialDates</code> for static holidays and <code>getDateMetadataCallback</code> for dynamic pricing, with <code>dayTooltipCallback</code> for rich tooltips.</p>
          <div class="form-group">
            <label>Combined Example: Hotel Booking Calendar</label>
            <.web_daterangepicker id="combined-example" selection_mode="range" visible_months_count={2} placeholder="Select dates" />
            <small>Static holidays + dynamic pricing + HTML tooltips all working together</small>
          </div>
          <pre><code>{cb(:combined)}</code></pre>
          <div class="info-box">
            <strong>Priority:</strong> When multiple methods provide data for the same date:
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li><code>specialDates</code> is checked first</li>
              <li><code>getDateMetadataCallback</code> is checked if no special date found</li>
              <li><code>*TooltipCallback</code> functions override text tooltips from above methods</li>
            </ul>
          </div>
        </div>

        <div class="card">
          <h2>Consumer-Data Classifier Classes (built-in and custom)</h2>
          <p>The picker reads <code>dayClass</code> / <code>badgeClass</code> from your <code>specialDates</code> data and applies whatever string you hand it as a literal class on the day cell or badge cell. You drive the styling from data — the component itself never decides what a date "means".</p>
          <div class="info-box">
            <strong>Built-in conventions:</strong> the shipped CSS includes default styling for five common consumer-data class names so you get something polished without writing CSS:
            <ul style="margin: 0.5rem 0 0 1.5rem;">
              <li><code>dayClass: 'holiday'</code> — tints the whole day cell red (consumes <code>--drp-holiday-color</code>)</li>
              <li><code>dayClass: 'event'</code> — tints the whole day cell green (consumes <code>--drp-event-color</code>)</li>
              <li><code>badgeClass: 'badge-number'</code> — accent-colored numeric badge</li>
              <li><code>badgeClass: 'badge-count'</code> — red count badge</li>
              <li><code>badgeClass: 'badge-text'</code> — gray uppercase text badge</li>
            </ul>
            Any other string (e.g., <code>'salsa'</code>, <code>'rumba'</code>) is rendered as-is — you ship the matching CSS via <code>customStylesCallback</code>.
          </div>
          <h3>Demo 1 — Built-in <code>dayClass</code> tints</h3>
          <div class="grid">
            <div class="form-group">
              <label>Calendar with holidays + events (no custom CSS)</label>
              <.web_daterangepicker id="dayclass-builtin-demo" visible_months_count={2} placeholder="YYYY-MM-DD" />
              <small>Shipped <code>.drp__day.holiday</code> / <code>.drp__day.event</code> rules fire automatically.</small>
            </div>
          </div>
          <pre><code>{cb(:classifier1)}</code></pre>
          <h3>Demo 2 — Built-in <code>badgeClass</code> badge types</h3>
          <div class="grid">
            <div class="form-group">
              <label>Numbers, counts, and labels (no custom CSS)</label>
              <.web_daterangepicker id="badgeclass-builtin-demo" visible_months_count={2} placeholder="YYYY-MM-DD" />
              <small>Three shipped badge styles: <code>badge-number</code>, <code>badge-count</code>, <code>badge-text</code>.</small>
            </div>
          </div>
          <pre><code>{cb(:classifier2)}</code></pre>
          <h3>Demo 3 — Custom classifiers (your own vocabulary)</h3>
          <p>When you need domain-specific classes (a fitness studio's schedule, a venue's class types, etc.), use whatever strings make sense and ship the matching CSS via <code>customStylesCallback</code>.</p>
          <div class="grid">
            <div class="form-group">
              <label>Studio schedule</label>
              <.web_daterangepicker id="custom-classifier-demo" visible_months_count={2} placeholder="YYYY-MM-DD" />
              <small>Three custom <code>dayClass</code> values: <code>salsa</code>, <code>rumba</code>, <code>pilates</code>.</small>
            </div>
          </div>
          <pre><code>{cb(:classifier3)}</code></pre>
          <div class="info-box">
            <strong>Why <code>customStylesCallback</code> instead of a regular stylesheet?</strong>
            The picker lives inside a shadow DOM, so document-level CSS can't reach <code>.drp__day</code>. Either inject your styles via this callback, or theme via <code>--drp-*</code> CSS variables on the host element. See the <a href="/examples/theming">Theming examples</a> for the variable approach.
          </div>
        </div>

        <div class="card">
          <h2>Tooltip Best Practices</h2>
          <h3>When to Use Each Tooltip Type</h3>
          <table class="comparison-table">
            <thead>
              <tr><th>Tooltip Type</th><th>Best For</th><th>Example Content</th></tr>
            </thead>
            <tbody>
              <tr><td><code>badgeTooltip</code></td><td>Explaining what the badge means</td><td>"Price: $150", "5 spots remaining", "Holiday"</td></tr>
              <tr><td><code>dayTooltip</code></td><td>Additional date information</td><td>"Available", "Fully booked", "Weekend rate applies"</td></tr>
              <tr><td><code>badgeTooltipCallback</code></td><td>Rich badge explanations with HTML</td><td>Formatted price breakdowns, availability charts</td></tr>
              <tr><td><code>dayTooltipCallback</code></td><td>Detailed date information with HTML</td><td>Event schedules, booking details, weather forecasts</td></tr>
            </tbody>
          </table>
          <h3>Accessibility Tips</h3>
          <ul>
            <li>Keep tooltip text concise and informative</li>
            <li>Ensure sufficient color contrast in custom badge styles</li>
            <li>Don't rely solely on color to convey meaning (use icons/text too)</li>
            <li>Test tooltip readability on mobile devices</li>
          </ul>
          <h3>Performance Considerations</h3>
          <ul>
            <li>Callbacks are called for every visible day - keep logic fast</li>
            <li>Cache expensive calculations outside the callback</li>
            <li>Use <code>specialDates</code> array for static data (better performance)</li>
            <li>Avoid complex DOM manipulation in tooltip HTML</li>
          </ul>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-badges-tooltips" selection_mode="range" />
    </.example_page>
    """
  end

  # -- code-block contents (raw text; real chars so HEEx escaping renders them right) --
  defp cb(:method1),
    do: ~S"""
    // In HEEx this is the special_dates attr (declarative, needs hook={true}) — no JS.
    // Shown as JS here to mirror the vanilla demo; this page sets it in demos.js.

    const picker = document.getElementById('holidays-demo');
    picker.specialDates = [
      { date: '2025-12-25', badgeClass: 'holiday', badgeText: '🎄', badgeTooltip: 'Christmas Day' },
      { date: '2025-01-01', badgeClass: 'holiday', badgeText: '🎉', badgeTooltip: 'New Year\'s Day' },
      { date: '2025-07-04', badgeClass: 'holiday', badgeText: '🎆', badgeTooltip: 'Independence Day' }
    ];
    """

  defp cb(:methods),
    do: ~S"""
    // Client-side JS — goes in a phx-hook's mounted() (assets/js/app.js), NOT the LiveView.
    // Callbacks aren't wrapper attrs; this page wires them in priv/static/assets/demos.js.

    // Method 1: Static Array
    picker.specialDates = [
      { date: '2025-12-25', badgeText: '🎄', badgeTooltip: 'Christmas' }
    ];

    // Method 2: Dynamic Calculation with Custom Styles
    picker.customStylesCallback = () => {
      return `.price-high { background: #fee2e2; color: #991b1b; }
              .price-low { background: #d1fae5; color: #065f46; }`;
    };
    picker.getDateMetadataCallback = ({ date }) => {
      const price = (date.getDay() === 0 || date.getDay() === 6) ? 220 : 150;
      const priceClass = price >= 220 ? 'price-high' : 'price-low';
      return { badgeText: `$${price}`, badgeClass: `badge-number ${priceClass}` };
    };

    // Method 3: Member Mapping
    picker.dateMember = 'eventDate';
    picker.badgeTextMember = 'icon';
    picker.specialDates = [
      { id: 1, eventDate: '2025-12-25', icon: '🎄', label: 'Christmas' }
    ];

    // Method 4: HTML Tooltips
    picker.specialDates = [
      { date: '2025-12-25', badgeText: '🎄', badgeClass: 'holiday' }
    ];
    picker.badgeTooltipCallback = (data) => {
      return '<strong>Christmas Day</strong><br>🎁 Gift exchange<br>🍽️ Family dinner';
    };
    """

  defp cb(:member_mapping),
    do: ~S"""
    // In HEEx: the special_dates attr + the *_member attrs (date_member, badge_text_member, …),
    // all declarative (needs hook={true}). Shown as JS here to mirror the vanilla demo.

    // Your existing data structure (no need to reshape!)
    const myHolidays = [
      { id: 1, displayDate: '2025-12-25', icon: '🎄', description: 'Christmas - Office Closed', style: 'holiday', disabled: true },
      { id: 2, displayDate: '2025-12-31', icon: '🥳', description: 'New Year Eve - Office Closed', style: 'holiday', disabled: true },
      { id: 3, displayDate: '2025-07-04', icon: '🎆', description: 'Independence Day', style: 'event', disabled: true },
      { id: 4, displayDate: '2025-01-01', icon: '🎊', description: 'New Year Day - Office Closed', style: 'holiday', disabled: true },
      { id: 5, displayDate: '2025-02-14', icon: '💝', description: 'Valentine\'s Day', style: 'event', disabled: false },
      { id: 6, displayDate: '2025-11-27', icon: '🦃', description: 'Thanksgiving - Office Closed', style: 'holiday', disabled: true },
      { id: 7, displayDate: '2025-11-28', icon: '🛍️', description: 'Black Friday', style: 'event', disabled: false }
    ];

    const picker = document.getElementById('member-mapping-example');

    // Map your property names to picker fields
    picker.dateMember = 'displayDate';          // Which property contains the date
    picker.badgeTextMember = 'icon';            // Which property contains the badge text
    picker.badgeClassMember = 'style';          // Which property contains the CSS class
    picker.badgeTooltipMember = 'description';  // Which property contains the tooltip
    picker.isDisabledMember = 'disabled';       // Which property contains the disabled flag

    // Assign your data as-is!
    picker.specialDates = myHolidays;
    """

  defp cb(:method2),
    do: ~S"""
    // Client-side JS — goes in a phx-hook's mounted() (assets/js/app.js), NOT the LiveView.
    // Callbacks aren't wrapper attrs; this page wires them in priv/static/assets/demos.js.

    const picker = document.getElementById('dynamic-pricing');

    // Pricing data from API or database
    const priceData = {
      '2025-11-15': 180,
      '2025-11-16': 200,
      '2025-11-22': 250,
      '2025-11-23': 280
    };

    const toLocalISO = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    picker.getDateMetadataCallback = ({ date }) => {
      const dateStr = toLocalISO(date);
      const price = priceData[dateStr];

      if (price) {
        let badgeClass = 'badge-number';
        if (price > 250) badgeClass += ' price-high';
        else if (price > 200) badgeClass += ' price-medium';
        else badgeClass += ' price-low';

        return {
          badgeText: `$${price}`,
          badgeClass: badgeClass,
          badgeTooltip: `Price: $${price}/night`
        };
      }

      return null;
    };
    """

  defp cb(:method3),
    do: ~S"""
    // Client-side JS — goes in a phx-hook's mounted() (assets/js/app.js), NOT the LiveView.
    // Callbacks aren't wrapper attrs; this page wires them in priv/static/assets/demos.js.

    const picker = document.getElementById('html-tooltips-booking');

    const bookingInfo = {
      '2025-11-15': { price: 180, available: 5, rating: 4.5 },
      '2025-11-16': { price: 200, available: 2, rating: 4.8 },
      '2025-11-22': { price: 250, available: 1, rating: 4.9 }
    };

    const toLocalISO = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    picker.getDateMetadataCallback = ({ date }) => {
      const info = bookingInfo[toLocalISO(date)];
      if (info) return { badgeText: `$${info.price}`, badgeClass: 'badge-number' };
      return null;
    };

    // Add rich HTML tooltips via callback
    picker.dayTooltipCallback = (data) => {
      const info = bookingInfo[data.dateString];
      if (info) {
        return `
          <div style="padding: 0.5rem;">
            <strong style="display: block; margin-bottom: 0.5rem;">${data.dateString}</strong>
            <div style="font-size: 0.875rem;">
              <div>💰 Price: $${info.price}/night</div>
              <div>🏠 Available: ${info.available} rooms</div>
              <div>⭐ Rating: ${info.rating}/5.0</div>
            </div>
          </div>
        `;
      }
      return null;
    };
    """

  defp cb(:combined),
    do: ~S"""
    // Client-side JS — goes in a phx-hook's mounted() (assets/js/app.js), NOT the LiveView.
    // Callbacks aren't wrapper attrs; this page wires them in priv/static/assets/demos.js.

    const picker = document.getElementById('combined-example');

    // 1. Static holidays via specialDates
    picker.specialDates = [
      { date: '2025-12-25', badgeClass: 'holiday', badgeText: '🎄', badgeTooltip: 'Christmas Day' },
      { date: '2025-12-31', badgeClass: 'holiday', badgeText: '🥳', badgeTooltip: 'New Year\'s Eve' }
    ];

    // 2. Dynamic pricing via getDateMetadataCallback
    const priceData = { /* ... */ };
    const toLocalISO = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    picker.getDateMetadataCallback = ({ date }) => {
      const price = priceData[toLocalISO(date)];
      if (price) return { badgeText: `$${price}`, badgeClass: 'badge-number' };
      return null;
    };

    // 3. Rich tooltips via dayTooltipCallback
    picker.dayTooltipCallback = (data) => {
      const price = priceData[data.dateString];
      if (price) return `<strong>$${price}/night</strong><br>Click to book`;
      return null;
    };
    """

  defp cb(:classifier1),
    do: ~S"""
    // In HEEx this is the special_dates attr (declarative, needs hook={true}) — no JS.
    // Shown as JS here to mirror the vanilla demo; this page sets it in demos.js.

    const picker = document.getElementById('dayclass-builtin-demo');
    picker.specialDates = [
      { date: dayOffset(-7), dayClass: 'holiday', dayTooltip: 'Office closed' },
      { date: dayOffset(-3), dayClass: 'event',   dayTooltip: 'Team offsite' },
      { date: dayOffset(2),  dayClass: 'event',   dayTooltip: 'Product launch' },
      { date: dayOffset(7),  dayClass: 'holiday', dayTooltip: 'Public holiday' },
    ];
    """

  defp cb(:classifier2),
    do: ~S"""
    // In HEEx this is the special_dates attr (declarative, needs hook={true}) — no JS.
    // Shown as JS here to mirror the vanilla demo; this page sets it in demos.js.

    const picker = document.getElementById('badgeclass-builtin-demo');
    picker.specialDates = [
      { date: dayOffset(-5), badgeClass: 'badge-number', badgeText: '12',  badgeTooltip: 'Slot number' },
      { date: dayOffset(-2), badgeClass: 'badge-count',  badgeText: '3',   badgeTooltip: '3 alerts' },
      { date: dayOffset(1),  badgeClass: 'badge-text',   badgeText: 'NEW', badgeTooltip: 'New offering' },
      { date: dayOffset(4),  badgeClass: 'badge-number', badgeText: '7',   badgeTooltip: 'Capacity' },
      { date: dayOffset(8),  badgeClass: 'badge-count',  badgeText: '15',  badgeTooltip: '15 bookings' },
    ];
    """

  defp cb(:classifier3),
    do: ~S"""
    // Client-side JS — goes in a phx-hook's mounted() (assets/js/app.js), NOT the LiveView.
    // customStylesCallback / callbacks aren't wrapper attrs; this page wires them in priv/static/assets/demos.js.

    const picker = document.getElementById('custom-classifier-demo');

    // 1. Ship the CSS for your class names — injected into the picker's shadow DOM.
    picker.customStylesCallback = () => `
      .drp__day.salsa {
        background: color-mix(in srgb, #fb7185 18%, transparent);
        border-color: #fb7185;
      }
      .drp__day.rumba {
        background: color-mix(in srgb, #f59e0b 18%, transparent);
        border-color: #f59e0b;
      }
      .drp__day.pilates {
        background: color-mix(in srgb, #6366f1 18%, transparent);
        border-color: #6366f1;
      }
    `;

    // 2. Hand the picker your data with those class names.
    picker.specialDates = [
      { date: dayOffset(-6), dayClass: 'salsa',   dayTooltip: 'Salsa basics' },
      { date: dayOffset(-3), dayClass: 'rumba',   dayTooltip: 'Rumba intermediate' },
      { date: dayOffset(0),  dayClass: 'pilates', dayTooltip: 'Pilates flow' },
      { date: dayOffset(3),  dayClass: 'salsa',   dayTooltip: 'Salsa advanced' },
      { date: dayOffset(6),  dayClass: 'pilates', dayTooltip: 'Pilates flow' },
      { date: dayOffset(10), dayClass: 'rumba',   dayTooltip: 'Rumba show night' },
    ];
    """
end
