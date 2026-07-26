defmodule TestAppWeb.Examples.CustomRenderingLive do
  use TestAppWeb, :live_view

  import Keenmate.WebDaterangepicker.Components
  import TestAppWeb.Examples.SharedComponents

  # Mirrors upstream `examples-custom-rendering.html`. The renderDayCallback /
  # renderDayContentCallback / getDateMetadataCallback wiring and the booking-system
  # live total live in priv/static/assets/demos.js as the `CustomRenderingDemo` hook.

  def mount(_params, _session, socket) do
    {:ok, assign(socket, page_title: "Custom Rendering — keen_web_daterangepicker")}
  end

  def render(assigns) do
    ~H"""
    <style>
      .event-dot { display: inline-block; width: 6px; height: 6px; background: #ef4444; border-radius: 50%; margin-left: 4px; vertical-align: middle; }
      .custom-day-content { display: flex; flex-direction: column; align-items: center; gap: 2px; }
      .day-label { font-size: 10px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.5px; }
      .price-tag { font-size: 10px; font-weight: 600; color: #059669; background: #d1fae5; padding: 1px 4px; border-radius: 3px; }
      .emoji-day { font-size: 18px; line-height: 1; }
    </style>

    <.example_page
      icon="✨"
      title="Custom Rendering"
      subtitle="Advanced customization with slots and render callbacks for dynamic day cell content"
    >
      <div id="custom-rendering-demo" phx-hook="CustomRenderingDemo">
        <div class="card">
          <h2>1. Per-Day Slots (Declarative HTML)</h2>
          <.tip>declarative — pass <code>&lt;div slot="day-YYYY-MM-DD"&gt;</code> children into the component</.tip>
          <p class="description">Use named slots like <code>slot="day-2025-01-15"</code> to customize specific dates with HTML. This is the simplest approach for marking special dates.</p>
          <div class="form-group">
            <label>Date Picker with Special Events</label>
            <.web_daterangepicker id="slots-example" date_format_mask="YYYY-MM-DD">
              <div slot="day-2025-01-15" class="custom-day-content">
                <strong>15</strong>
                <span class="event-dot"></span>
              </div>
              <div slot="day-2025-01-20" class="custom-day-content">
                <span class="emoji-day">🎉</span>
                <small>Holiday</small>
              </div>
              <div slot="day-2025-01-25" class="custom-day-content">
                <strong>25</strong>
                <span style="font-size: 10px; color: #dc2626;">⚠️ Due</span>
              </div>
            </.web_daterangepicker>
          </div>
          <pre><code>{cb(:slots)}</code></pre>
        </div>

        <div class="card">
          <h2>2. renderDayCallback (Full Replacement)</h2>
          <.tip>JS callback: <code>el.renderDayCallback = (data) => HTMLElement</code></.tip>
          <p class="description">Use <code>picker.renderDayCallback</code> to completely replace day cell content with custom logic. Perfect for dynamic data like prices, availability, or complex styling.</p>
          <div class="form-group">
            <label>Hotel Booking with Prices</label>
            <.web_daterangepicker id="callback-full" selection_mode="range" date_format_mask="YYYY-MM-DD" />
          </div>
          <pre><code>{cb(:full)}</code></pre>
        </div>

        <div class="card">
          <h2>3.renderDayContentCallback Callback (Augmentation)</h2>
          <.tip>JS callback: <code>el.renderDayContentCallback</code> — adds to the default cell</.tip>
          <p class="description">Use <code>picker.renderDayContentCallback</code> to ADD content to the default day cell rendering. The day number is rendered by the component, your callback adds extra elements.</p>
          <div class="form-group">
            <label>Calendar with Event Indicators</label>
            <.web_daterangepicker id="callback-augment" date_format_mask="YYYY-MM-DD" />
          </div>
          <pre><code>{cb(:augment)}</code></pre>
        </div>

        <div class="card">
          <h2>4. Dynamic Styling Based on State</h2>
          <.tip><code>getDateMetadataCallback</code> returns <code>dayClass</code> + <code>customStylesCallback</code> ships the CSS</.tip>
          <p class="description">Rainbow weekday visualization showing traffic intensity: Monday (light blue, lowest) → Friday (red, highest), weekends in pink/purple. Uses <code>customStylesCallback</code> to inject CSS into Shadow DOM, then <code>getDateMetadataCallback</code> returns <code>dayClass</code> to style the entire day cell wrapper.</p>
          <div class="form-group">
            <label>Traffic Intensity by Day of Week</label>
            <.web_daterangepicker id="callback-weekends" date_format_mask="YYYY-MM-DD" />
          </div>
          <pre><code>{cb(:weekends)}</code></pre>
        </div>

        <div class="card">
          <h2>5. Combining Slots and Callbacks</h2>
          <p class="description">Per-day slots take priority over callbacks. Use slots for specific dates, callbacks for patterns.</p>
          <div class="form-group">
            <label>General Pattern + Special Dates</label>
            <.web_daterangepicker id="callback-mixed" date_format_mask="YYYY-MM-DD">
              <div slot="day-2025-05-25" class="custom-day-content">
                <span class="emoji-day">🎖️</span>
                <small style="font-size: 9px;">Memorial</small>
              </div>
            </.web_daterangepicker>
          </div>
          <pre><code>{cb(:mixed)}</code></pre>
        </div>

        <div class="card">
          <h2>6. Real-World: Booking System</h2>
          <p class="description">Complete example showing availability, pricing, and booking state.</p>
          <div class="form-group">
            <label>Vacation Rental Booking</label>
            <.web_daterangepicker id="booking-system" selection_mode="range" date_format_mask="YYYY-MM-DD" />
          </div>
          <div id="booking-info" style="margin-top: 1rem; padding: 1rem; background: #f3f4f6; border-radius: 0.5rem; display: none;">
            <strong>Booking Details:</strong>
            <div id="booking-details"></div>
          </div>
          <pre><code>{cb(:booking)}</code></pre>
        </div>
      </div>

      <.live_component module={TestAppWeb.Examples.ServerEventsPanel} id="srv-custom-rendering" selection_mode="range" />
    </.example_page>
    """
  end

  defp cb(:slots),
    do: ~S"""
    <web-daterangepicker>
      <div slot="day-2025-01-15" class="custom-day-content">
        <strong>15</strong>
        <span class="event-dot"></span>
      </div>

      <div slot="day-2025-01-20" class="custom-day-content">
        <span class="emoji-day">🎉</span>
        <small>Holiday</small>
      </div>
    </web-daterangepicker>
    """

  defp cb(:full),
    do: ~S"""
    const picker = document.getElementById('callback-full');

    // Simulated price data
    const prices = {
      '2025-02-14': 299, // Valentine's Day premium
      '2025-02-15': 199,
      '2025-02-21': 149,
      '2025-02-22': 149
    };

    picker.renderDayCallback = (data) => {
      const price = prices[data.dateString];

      const container = document.createElement('div');
      container.className = 'custom-day-content';

      const dayNum = document.createElement('strong');
      dayNum.textContent = data.dayNumber;
      container.appendChild(dayNum);

      if (price) {
        const priceTag = document.createElement('span');
        priceTag.className = 'price-tag';
        priceTag.textContent = `$${price}`;
        container.appendChild(priceTag);
      }

      return container;
    };
    """

  defp cb(:augment),
    do: ~S"""
    const picker = document.getElementById('callback-augment');

    // Inject CSS for event-dot into Shadow DOM
    picker.customStylesCallback = () => `
      .event-dot {
        position: absolute;
        bottom: 2px;
        right: 2px;
        width: 6px;
        height: 6px;
        background: #3b82f6;
        border-radius: 50%;
      }
    `;

    // Simulated events
    const events = {
      '2025-03-05': true,
      '2025-03-12': true,
      '2025-03-19': true,
      '2025-03-26': true
    };

    picker.renderDayContentCallback = (data) => {
      if (events[data.dateString]) {
        const dot = document.createElement('span');
        dot.className = 'event-dot';
        return dot;
      }
      return null; // No extra content
    };
    """

  defp cb(:weekends),
    do: ~S"""
    const picker = document.getElementById('callback-weekends');

    picker.customStylesCallback = () => `
      .weekday-sun { background: linear-gradient(135deg, #e9d5ff 0%, #d8b4fe 100%); }
      .weekday-mon { background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); }
      .weekday-tue { background: linear-gradient(135deg, #bfdbfe 0%, #93c5fd 100%); }
      .weekday-wed { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); }
      .weekday-thu { background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%); }
      .weekday-fri { background: linear-gradient(135deg, #fca5a5 0%, #f87171 100%); }
      .weekday-sat { background: linear-gradient(135deg, #fbcfe8 0%, #f9a8d4 100%); }
    `;

    picker.getDateMetadataCallback = ({ date }) => {
      const dayOfWeek = date.getDay();
      const weekdayClasses = ['weekday-sun', 'weekday-mon', 'weekday-tue',
                              'weekday-wed', 'weekday-thu', 'weekday-fri', 'weekday-sat'];
      return { dayClass: weekdayClasses[dayOfWeek] };
    };
    """

  defp cb(:mixed),
    do: ~S"""
    const picker = document.getElementById('callback-mixed');

    const cloudyDates = ['2025-05-03', '2025-05-04', '2025-05-10', '2025-05-17', '2025-05-18'];

    // Callback applies to all weekends
    picker.renderDayContentCallback = (data) => {
      // This won't apply to May 25 (has slot)
      if (data.isWeekend) {
        if (cloudyDates.includes(data.dateString)) {
          return '☁️';
        }
        return '☀️';
      }
      return null;
    };
    """

  defp cb(:booking),
    do: ~S"""
    const picker = document.getElementById('booking-system');

    const bookingData = {
      '2025-06-07': { available: true, price: 180, booked: false },
      '2025-06-14': { available: true, price: 220, booked: false },
      '2025-06-21': { available: false, price: 0, booked: true }
    };

    const toLocalISO = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    // Disable booked dates
    picker.getDateMetadataCallback = ({ date }) => {
      const info = bookingData[toLocalISO(date)];
      if (info && info.booked) return { isDisabled: true };
      return null;
    };

    picker.renderDayCallback = (data) => {
      const info = bookingData[data.dateString];
      const container = document.createElement('div');
      // ... build day number + price/booked label ...
      return container;
    };

    // Calculate price on selection
    picker.addEventListener('date-select', (event) => {
      if (event.detail.dateRange) {
        // sum bookingData[...].price across the range
      }
    });
    """
end
