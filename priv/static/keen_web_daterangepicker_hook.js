// Phoenix LiveView hook for <web-daterangepicker>.
//
// Wire up once in your app.js:
//
//   import KeenWebDaterangepickerHook from "../../deps/keen_web_daterangepicker/priv/static/keen_web_daterangepicker_hook.js";
//   import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.js";
//   import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.css";
//
//   let liveSocket = new LiveSocket("/live", Socket, {
//     hooks: { KeenWebDaterangepickerHook }
//   });
//
// Then in HEEx:
//
//   <.web_daterangepicker id="stay" hook="KeenWebDaterangepickerHook" selection_mode="range" />
//
// The hook forwards three events to the server:
//   - "web_daterangepicker:select"        payload: { id, value }
//   - "web_daterangepicker:change"        payload: { id, value }
//   - "web_daterangepicker:custom_action" payload: { id, data }
//
// where `data` is the clicked custom action button's `data-*` attribute map (the same
// object upstream puts on the `custom-action` event's `detail.data` since v2.0.0).
//
// where `value` is the upstream `detail.formattedValue` — a "YYYY-MM-DD" calendar-date
// string (a range string in range mode). INLINE pickers have no input element, so upstream
// leaves `formattedValue` empty; the hook then derives the value from the event's typed date
// fields (see valueFromDetail). Calendar dates are transmitted as strings, never ISO
// timestamps, so they don't shift a day across timezones.
//
// FORM INTEGRATION. When the wrapper renders a hidden <input> (whenever :name/:field is
// set), the hook mirrors the picked value into it and dispatches a native "input" event so
// the parent form's phx-change / phx-submit see the selection like any other input.
//
// The hook also LISTENS for one server→client event so consumers can mutate element state
// from the LV process. This is necessary because the wrapper renders phx-update="ignore" on
// the element (to keep morphdom away from the picker's shadow children), which also blocks
// LV from propagating attribute changes. To set the value, restrictions, or metadata from
// the server, push (or use Keenmate.WebDaterangepicker.push_update/3):
//
//   push_event(socket, "web_daterangepicker:update", %{id: "stay", patch: %{minDate: "2026-04-30"}})
//
// Payload shape:  { id, patch }
//   - id    DOM id of the target element; events with a non-matching id are ignored
//   - patch object of camelCase property names → values, assigned onto the element
//            (e.g. { value, minDate, maxDate, disabledDates, specialDates, disabled })
//
// It also LISTENS for "web_daterangepicker:call" to invoke an imperative element method
// (the v2.0.0 feedback API — showMessage / showSummary / showLoader, …):
//
//   push_event(socket, "web_daterangepicker:call", %{id: "cal", method: "showMessage", args: ["Saved", "success"]})
//
// Payload shape:  { id, method, args }  — args is a list applied as the method arguments.

const KeenWebDaterangepickerHook = {
  mounted() {
    this._hidden = document.querySelector(
      `input[data-drp-hidden-for="${cssEscape(this.el.id)}"]`
    );

    // Property-only inputs upstream (specialDates, customStrings) are shipped by the wrapper
    // as JSON data attributes. Apply each once the element is upgraded. (monthNames /
    // weekdayNames are NOT here — since upstream rc03 they're native pipe-delimited
    // month-names / weekday-names attributes rendered straight on the element.)
    const dataProps = [
      ["specialDates", this.el.dataset.specialDates],
      ["customStrings", this.el.dataset.customStrings]
    ];
    if (dataProps.some(([, raw]) => raw)) {
      customElements.whenDefined("web-daterangepicker").then(() => {
        for (const [prop, raw] of dataProps) {
          if (!raw) continue;
          try {
            this.el[prop] = JSON.parse(raw);
          } catch (_) {
            /* malformed JSON — leave the picker untouched */
          }
        }
      });
    }

    this._handlers = {
      select: (event) => this._forwardValue("web_daterangepicker:select", event),
      change: (event) => this._onChange(event),
      customAction: (event) => this._onCustomAction(event)
    };

    this.el.addEventListener("date-select", this._handlers.select);
    this.el.addEventListener("change", this._handlers.change);
    this.el.addEventListener("custom-action", this._handlers.customAction);

    this.handleEvent("web_daterangepicker:update", (payload) => {
      if (!payload || payload.id !== this.el.id) return;
      const patch = payload.patch || {};
      customElements.whenDefined("web-daterangepicker").then(() => {
        for (const [key, value] of Object.entries(patch)) {
          try {
            if (key in this.el) {
              // has a property setter (customStrings, monthNames, weekStartDay,
              // dateFormatMask, value, disabled, …) — set the property
              this.el[key] = value;
            } else if (value == null) {
              this.el.removeAttribute(camelToKebab(key));
            } else {
              // attribute-only input (e.g. locale, display-format-mask) — set the
              // kebab-case attribute so attributeChangedCallback re-localizes it
              this.el.setAttribute(camelToKebab(key), value);
            }
          } catch (_) {
            /* unknown/unsettable key — skip it */
          }
        }
        if ("value" in patch) this._syncHidden(patch.value);
      });
    });

    // Call an imperative element method from the server (the feedback API added in
    // upstream v2.0.0: showMessage/showSummary/showLoader and friends).
    //   push_event(socket, "web_daterangepicker:call", %{id: "cal", method: "showLoader", args: ["summary"]})
    this.handleEvent("web_daterangepicker:call", (payload) => {
      if (!payload || payload.id !== this.el.id) return;
      const method = payload.method;
      const args = Array.isArray(payload.args) ? payload.args : [];
      customElements.whenDefined("web-daterangepicker").then(() => {
        const fn = this.el[method];
        if (typeof fn !== "function") return;
        try {
          fn.apply(this.el, args);
        } catch (_) {
          /* bad method/args — skip */
        }
      });
    });
  },

  destroyed() {
    if (!this._handlers) return;
    this.el.removeEventListener("date-select", this._handlers.select);
    this.el.removeEventListener("change", this._handlers.change);
    this.el.removeEventListener("custom-action", this._handlers.customAction);
  },

  _onChange(event) {
    const value = valueFromDetail(event.detail);
    this._syncHidden(value);
    this.pushEventTo(this.el, "web_daterangepicker:change", { id: this.el.id, value });
  },

  _forwardValue(name, event) {
    const value = valueFromDetail(event.detail);
    this.pushEventTo(this.el, name, { id: this.el.id, value });
  },

  _onCustomAction(event) {
    // Since upstream v2.0.0 the detail is { data: Record<string,string>, picker }. Forward
    // only `data` — `picker` is a live DOM element and can't be serialized over the wire.
    const data = (event.detail && event.detail.data) || {};
    this.pushEventTo(this.el, "web_daterangepicker:custom_action", { id: this.el.id, data });
  },

  // Mirror the value into the form hidden input and let phx-change/phx-submit see it.
  _syncHidden(value) {
    if (!this._hidden) return;
    this._hidden.value = value == null ? "" : value;
    this._hidden.dispatchEvent(new Event("input", { bubbles: true }));
  }
};

// Resolve the value to forward from a date-select / change event detail.
//
// Popup pickers mirror their input into `detail.formattedValue` (in the picker's display
// mask). INLINE pickers have no input element, so upstream leaves `formattedValue` empty
// (see web-component.ts handleDateSelect) — the selection lives only in the typed
// `detail.date` / `dateRange` / `dateRanges` / `dates` fields. Fall back to those so a
// hooked inline picker still forwards a meaningful "YYYY-MM-DD" (or range) string instead
// of "". Local date parts only — never toISOString(), which shifts a day across timezones.
function valueFromDetail(detail) {
  if (!detail) return "";
  if (detail.formattedValue) return detail.formattedValue;

  if (Array.isArray(detail.dateRanges) && detail.dateRanges.length) {
    return detail.dateRanges.map((r) => `${isoDate(r.start)} - ${isoDate(r.end)}`).join(", ");
  }
  if (Array.isArray(detail.dates) && detail.dates.length) {
    return detail.dates.map(isoDate).filter(Boolean).join(", ");
  }
  if (detail.dateRange && detail.dateRange.start) {
    return `${isoDate(detail.dateRange.start)} - ${isoDate(detail.dateRange.end)}`;
  }
  if (detail.date) return isoDate(detail.date);
  return "";
}

// A Date -> "YYYY-MM-DD" using LOCAL components (calendar date, timezone-safe).
function isoDate(d) {
  if (!(d instanceof Date) || isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Minimal CSS.escape fallback for older runtimes — ids in this project are simple, but a
// bad character in a query selector throws, so guard the small set that matters.
function cssEscape(value) {
  if (window.CSS && typeof window.CSS.escape === "function") return window.CSS.escape(value);
  return String(value).replace(/["\\\]]/g, "\\$&");
}

function camelToKebab(key) {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

export default KeenWebDaterangepickerHook;
