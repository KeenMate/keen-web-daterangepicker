// Page-demo hooks for the example gallery.
//
// Each example page mirrors an upstream `examples-*.html`. Those upstream pages
// carry an inline <script> that wires per-element JS behaviour (dynamic dates,
// formatSummaryCallback, specialDates, showMessage, output panels, …). LiveView
// discourages inline <script>, so the equivalent logic lives here as a phx-hook
// attached to a page wrapper `<div id="..." phx-hook="XxxDemo">`. The hook's
// mounted() reproduces the upstream script verbatim, scoped by element id.
//
// These hooks are additive to KeenWebDaterangepickerHook — a demo page attaches
// the page hook to its wrapper; the pickers themselves stay plain
// `<.web_daterangepicker>` elements (phx-update="ignore", no server hook).

import { DateRangePicker } from "keen_web_daterangepicker";

// ---- shared date helpers (mirror upstream examples-basic.html) -------------
const _today = new Date();
_today.setHours(0, 0, 0, 0);

const toLocalISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dayOffset = (days) => {
  const d = new Date(_today);
  d.setDate(d.getDate() + days);
  return toLocalISO(d);
};
const dateAt = (days) => {
  const d = new Date(_today);
  d.setDate(d.getDate() + days);
  return d;
};
const whenDefined = (fn) =>
  customElements.whenDefined("web-daterangepicker").then(fn);

// Resolve a display value from a date-select/change detail. Popup pickers fill
// detail.formattedValue; inline pickers have no input so it's empty upstream — derive it
// from the typed date fields instead (local YYYY-MM-DD, never toISOString()). Mirrors the
// wrapper hook's valueFromDetail so the monitor panel matches what the server receives.
const valueFromDetail = (detail) => {
  if (!detail) return "";
  if (detail.formattedValue) return detail.formattedValue;
  const iso = (d) => (d instanceof Date && !isNaN(d.getTime()) ? toLocalISO(d) : "");
  if (Array.isArray(detail.dateRanges) && detail.dateRanges.length) {
    return detail.dateRanges.map((r) => `${iso(r.start)} - ${iso(r.end)}`).join(", ");
  }
  if (Array.isArray(detail.dates) && detail.dates.length) {
    return detail.dates.map(iso).filter(Boolean).join(", ");
  }
  if (detail.dateRange && detail.dateRange.start) {
    return `${iso(detail.dateRange.start)} - ${iso(detail.dateRange.end)}`;
  }
  if (detail.date) return iso(detail.date);
  return "";
};

// ---------------------------------------------------------------------------
// BasicDemo — mirrors examples-basic.html's inline script.
// ---------------------------------------------------------------------------
const BasicDemo = {
  mounted() {
    // Delegate the toggle (📅) and API buttons via data attributes rather than
    // inline onclick, so no inline JS is needed.
    this.el.addEventListener("click", (ev) => {
      const toggleBtn = ev.target.closest("[data-toggle-target]");
      if (toggleBtn) {
        document.getElementById(toggleBtn.dataset.toggleTarget)?.toggle();
        return;
      }
      const apiBtn = ev.target.closest("[data-api-action]");
      if (apiBtn) {
        const el = document.getElementById(apiBtn.dataset.apiTarget);
        if (!el) return;
        switch (apiBtn.dataset.apiAction) {
          case "show": el.show(); break;
          case "hide": el.hide(); break;
          case "toggle": el.toggle(); break;
          case "clear": el.clearSelection(); break;
          case "get": alert(el.getInputValue()); break;
        }
      }
    });

    whenDefined(() => {
      // Pre-filled values, month/year limits, and disabled-dates are all set declaratively
      // on the server in BasicLive — no client-side attribute wiring is needed here.
      document.querySelectorAll("web-daterangepicker").forEach((picker) => {
        picker.addEventListener("date-select", (e) => console.log("Date selected:", e.detail));
      });

      // Detected week start day
      const weekStartSpan = document.getElementById("detected-week-start");
      if (weekStartSpan) {
        try {
          const locale = new Intl.Locale(navigator.language);
          if ("weekInfo" in locale && locale.weekInfo && "firstDay" in locale.weekInfo) {
            const firstDay = locale.weekInfo.firstDay;
            const dayName = firstDay === 7
              ? "Sunday"
              : ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][firstDay - 1];
            weekStartSpan.textContent = dayName;
          } else {
            weekStartSpan.textContent = "Monday (default)";
          }
        } catch (_) {
          weekStartSpan.textContent = "Monday (default)";
        }
      }

      // Range selection modes over disabled dates
      const modeAllow = document.getElementById("mode-allow");
      modeAllow?.addEventListener("date-select", (e) => {
        const output = document.getElementById("mode-allow-output");
        if (output && e.detail.enabledDates && e.detail.disabledDates) {
          output.innerHTML = `
            <strong>Enabled:</strong> ${e.detail.enabledDates.length} days<br>
            <strong>Disabled:</strong> ${e.detail.disabledDates.length} days<br>
            <strong>Total:</strong> ${e.detail.getTotalDays()} days`;
        }
      });

      const modeBlock = document.getElementById("mode-block");
      modeBlock?.addEventListener("date-select", (e) => {
        const output = document.getElementById("mode-block-output");
        if (output && e.detail.dates) {
          output.innerHTML = `
            <strong>Selected:</strong> ${e.detail.dates.length} enabled days<br>
            <strong>Range:</strong> ${e.detail.formattedValue}`;
        }
      });

      const modeSplit = document.getElementById("mode-split");
      if (modeSplit) {
        modeSplit.formatSummaryCallback = (data) => {
          if (data.dateRanges && data.dateRanges.length > 1) {
            const totalDaysInRange = Math.floor((data.endDate - data.startDate) / (1000 * 60 * 60 * 24)) + 1;
            const disabledCount = totalDaysInRange - data.days;
            const prefix = data.isPreview ? `<span style="opacity: 0.7;">${data.localeStrings.preview}: </span>` : "";
            return `${prefix}
              <div style="font-size: 0.9em;">
                <div><strong>${data.dateRanges.length}</strong> separate periods</div>
                <div style="opacity: 0.7; font-size: 0.85em;">${data.days} ${data.localeStrings.days} total (${disabledCount} disabled)</div>
              </div>`;
          } else if (data.dateRanges && data.dateRanges.length === 1) {
            return `${data.days} ${data.localeStrings.days}, ${data.nights} ${data.localeStrings.nights}`;
          }
          return "";
        };
        modeSplit.addEventListener("date-select", (e) => {
          const output = document.getElementById("mode-split-output");
          if (output && e.detail.dateRanges && e.detail.dateRanges.length > 0) {
            let rangeDetails = "";
            e.detail.dateRanges.forEach((range, index) => {
              const startStr = range.start.toLocaleDateString("en-US", { month: "short", day: "numeric" });
              const endStr = range.end.toLocaleDateString("en-US", { month: "short", day: "numeric" });
              const msPerDay = 1000 * 60 * 60 * 24;
              const dayCount = Math.floor((range.end.getTime() - range.start.getTime()) / msPerDay) + 1;
              rangeDetails += `<div>Range ${index + 1}: ${startStr} - ${endStr} (${dayCount} day${dayCount !== 1 ? "s" : ""})</div>`;
            });
            const firstRange = e.detail.dateRanges[0];
            const lastRange = e.detail.dateRanges[e.detail.dateRanges.length - 1];
            const msPerDay = 1000 * 60 * 60 * 24;
            const totalSpanDays = Math.floor((lastRange.end.getTime() - firstRange.start.getTime()) / msPerDay) + 1;
            const disabledDays = totalSpanDays - e.detail.dates.length;
            output.innerHTML = `
              <strong>Summary:</strong>
              <div style="margin-left: 16px; margin-top: 4px;">
                ${rangeDetails}
                <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #e5e7eb;">
                  <strong>Total:</strong> ${e.detail.dates.length} enabled day${e.detail.dates.length !== 1 ? "s" : ""}, ${disabledDays} disabled day${disabledDays !== 1 ? "s" : ""} excluded
                </div>
              </div>`;
          }
        });
      }

      const modeIndividual = document.getElementById("mode-individual");
      if (modeIndividual) {
        modeIndividual.formatSummaryCallback = (data) => {
          if (data.dates && data.dates.length > 0) {
            const totalDaysInRange = Math.floor((data.endDate - data.startDate) / (1000 * 60 * 60 * 24)) + 1;
            const disabledCount = totalDaysInRange - data.days;
            const prefix = data.isPreview ? `<span style="opacity: 0.7;">${data.localeStrings.preview}: </span>` : "";
            return `${prefix}
              <div style="font-size: 0.9em;">
                <div><strong>${data.dates.length}</strong> individual dates</div>
                <div style="opacity: 0.7; font-size: 0.85em;">${disabledCount} disabled day${disabledCount !== 1 ? "s" : ""} excluded</div>
              </div>`;
          }
          return "";
        };
        modeIndividual.addEventListener("date-select", (e) => {
          const output = document.getElementById("mode-individual-output");
          if (output && e.detail.dates) {
            output.innerHTML = `
              <strong>Individual dates:</strong> ${e.detail.dates.length}<br>
              <strong>First 5:</strong> ${e.detail.dates.slice(0, 5).map((d) => d.toLocaleDateString()).join(", ")}${e.detail.dates.length > 5 ? "..." : ""}`;
          }
        });
      }

      // Inline calendars
      const nightsBetween = (r) => Math.floor((r.end - r.start) / (1000 * 60 * 60 * 24));

      document.getElementById("inline-single")?.addEventListener("date-select", (e) => {
        const output = document.getElementById("inline-single-output");
        if (output && e.detail.date) output.innerHTML = `<strong>Selected:</strong> ${e.detail.date.toLocaleDateString()}`;
      });

      const wireCheckInOut = (id) =>
        document.getElementById(id)?.addEventListener("date-select", (e) => {
          const output = document.getElementById(`${id}-output`);
          if (output && e.detail.dateRange) {
            output.innerHTML = `
              <strong>Check-in:</strong> ${e.detail.dateRange.start.toLocaleDateString()}<br>
              <strong>Check-out:</strong> ${e.detail.dateRange.end.toLocaleDateString()}<br>
              <strong>Nights:</strong> ${nightsBetween(e.detail.dateRange)}`;
          }
        });
      wireCheckInOut("inline-range");
      wireCheckInOut("inline-unified-grid");
      wireCheckInOut("inline-unified-horizontal");
      wireCheckInOut("inline-unified-interactive");
      wireCheckInOut("inline-unified-custom-range");

      document.getElementById("inline-disabled")?.addEventListener("date-select", (e) => {
        const output = document.getElementById("inline-disabled-output");
        if (output && e.detail.dates) {
          output.innerHTML = `<strong>Business days:</strong> ${e.detail.dates.length}<br><strong>Range:</strong> ${e.detail.formattedValue}`;
        }
      });

      const inlineHolidays = document.getElementById("inline-holidays");
      if (inlineHolidays) {
        inlineHolidays.specialDates = [
          { date: dayOffset(-2), class: "holiday", label: "🎂", tooltip: "Birthday" },
          { date: dayOffset(0), class: "holiday", label: "⭐", tooltip: "Today" },
          { date: dayOffset(5), class: "holiday", label: "🎉", tooltip: "Celebration" },
          { date: dayOffset(12), class: "holiday", label: "🎤", tooltip: "Karaoke Night" }
        ];
        inlineHolidays.addEventListener("date-select", (e) => {
          const output = document.getElementById("inline-holidays-output");
          if (output && e.detail.date) output.innerHTML = `<strong>Selected:</strong> ${e.detail.date.toLocaleDateString()}`;
        });
      }

      // Inline smart messages
      const inlineMessages = document.getElementById("inline-messages");
      if (inlineMessages) {
        const toDateKey = (d) =>
          `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        const formatShort = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

        inlineMessages.addEventListener("date-select", (e) => {
          const output = document.getElementById("inline-messages-output");
          if (!e.detail.dateRange) return;
          const range = e.detail.dateRange;
          const startDay = range.start.getDay();
          const endDay = range.end.getDay();
          const nights = nightsBetween(range);
          if (output) {
            output.innerHTML = `
              <strong>Selected:</strong> ${range.start.toLocaleDateString()} - ${range.end.toLocaleDateString()}<br>
              <strong>Nights:</strong> ${nights}`;
          }
          const includesWeekend =
            startDay === 5 || startDay === 6 || startDay === 0 ||
            endDay === 5 || endDay === 6 || endDay === 0 || nights >= 5;
          if (includesWeekend) {
            const suggestedStart = new Date(range.start);
            const daysToMonday = (8 - suggestedStart.getDay()) % 7 || 7;
            suggestedStart.setDate(suggestedStart.getDate() + daysToMonday);
            const suggestedEnd = new Date(suggestedStart);
            suggestedEnd.setDate(suggestedEnd.getDate() + Math.min(nights, 3));
            inlineMessages.showMessage(`
              <div style="background: #fef3c7; border: 1px solid #fcd34d; border-radius: 6px; padding: 12px;">
                <div style="color: #92400e; font-weight: 600; margin-bottom: 8px;">📊 Weekend dates have higher demand</div>
                <div style="color: #78350f; font-size: 0.875rem; margin-bottom: 10px;">Consider Mon-Wed for 15-20% lower prices and less traffic.</div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button data-action="custom" data-start-date="${toDateKey(suggestedStart)}" data-end-date="${toDateKey(suggestedEnd)}" data-reason="better-price"
                          style="background: #dcfce7; border: 1px solid #86efac; color: #166534; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                    Try ${formatShort(suggestedStart)} - ${formatShort(suggestedEnd)}
                  </button>
                  <button data-action="close-message"
                          style="background: #f3f4f6; border: 1px solid #d1d5db; color: #374151; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">
                    Keep my dates
                  </button>
                </div>
              </div>`);
          } else {
            inlineMessages.hideMessage();
          }
        });

        inlineMessages.addEventListener("custom-action", (e) => {
          const { startDate, endDate, reason } = e.detail.data;   // v2.0.0: data-* live under detail.data
          const output = document.getElementById("inline-messages-output");
          if (startDate && endDate) {
            inlineMessages.selectedRanges = [{ start: new Date(startDate), end: new Date(endDate) }];
            inlineMessages.hideMessage();
            if (output) output.innerHTML = `<strong>Applied suggestion:</strong> ${reason === "better-price" ? "Better pricing dates" : "Alternative dates"}`;
          }
        });
      }

      // Week-snapping selection via adjustedRanges (v2.0.0 multi-range):
      //   count selected work days (Mon–Fri) per week → >=2 selects the whole week, <2 drops it.
      const weekSnap = document.getElementById("week-snap");
      if (weekSnap) {
        const MS_DAY = 1000 * 60 * 60 * 24;
        const atMidnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
        const mondayOf = (d) => {
          const x = atMidnight(d);
          const dow = x.getDay();
          x.setDate(x.getDate() + (dow === 0 ? -6 : 1 - dow));
          return x;
        };
        const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
        const isWorkday = (d) => d.getDay() >= 1 && d.getDay() <= 5;

        weekSnap.beforeDateSelectCallback = (ctx) => {
          if (!ctx.range) return { action: "accept" };
          const start = atMidnight(ctx.range.start);
          const end = atMidnight(ctx.range.end);
          const weeks = [];
          for (let mon = mondayOf(start); mon <= end; mon = addDays(mon, 7)) {
            const sun = addDays(mon, 6);
            let workDaysSelected = 0;
            for (let i = 0; i < 5; i++) {
              const day = addDays(mon, i);
              if (isWorkday(day) && day >= start && day <= end) workDaysSelected++;
            }
            if (workDaysSelected >= 2) weeks.push({ start: new Date(mon), end: sun });
          }
          if (weeks.length === 0) {
            return { action: "clear", message: "Fewer than 2 work days in every week — nothing selected" };
          }
          return {
            action: "adjust",
            message: `${weeks.length} full week${weeks.length !== 1 ? "s" : ""} selected`,
            adjustedRanges: weeks
          };
        };
        weekSnap.addEventListener("date-select", () => {
          const output = document.getElementById("week-snap-output");
          if (!output) return;
          const ranges = weekSnap.selectedRanges;
          if (!ranges.length) { output.innerHTML = "<em>0 days selected</em>"; return; }
          const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
          const totalDays = ranges.reduce((n, r) => n + Math.floor((r.end - r.start) / MS_DAY) + 1, 0);
          output.innerHTML =
            `<strong>${ranges.length} week${ranges.length !== 1 ? "s" : ""} selected</strong> (${totalDays} days):<br>` +
            ranges.map((r, i) => `Week ${i + 1}: ${fmt(r.start)} – ${fmt(r.end)}`).join("<br>");
        });
      }

      // Inline async price — showLoader('summary') → showSummary(), abortable by re-selection.
      const inlineAsyncPrice = document.getElementById("inline-async-price");
      if (inlineAsyncPrice) {
        let priceController = null;
        const fetchPrice = (start, end, signal) => new Promise((resolve, reject) => {
          const nights = Math.max(1, Math.round((end - start) / 86400000));
          const timer = setTimeout(() => resolve({ total: nights * 79, currency: "€", nights }), 900);
          signal.addEventListener("abort", () => {
            clearTimeout(timer);
            reject(new DOMException("Aborted", "AbortError"));
          });
        });
        inlineAsyncPrice.addEventListener("date-select", (e) => {
          if (!e.detail.dateRange) return;
          const { start, end } = e.detail.dateRange;
          if (priceController) priceController.abort();
          priceController = new AbortController();
          inlineAsyncPrice.showLoader("summary");
          fetchPrice(start, end, priceController.signal)
            .then((price) => {
              inlineAsyncPrice.hideLoader("summary");
              inlineAsyncPrice.showSummary(
                `<span class="drp__summary-count">${price.currency}${price.total}</span>` +
                `<span>, </span>` +
                `<span class="drp__summary-count">${price.nights} ${price.nights === 1 ? "night" : "nights"}</span>`
              );
              const output = document.getElementById("inline-async-price-output");
              if (output) output.innerHTML = `<strong>Priced:</strong> ${price.currency}${price.total}`;
            })
            .catch((err) => {
              if (err.name === "AbortError") return;
              inlineAsyncPrice.hideLoader("summary");
              inlineAsyncPrice.showSummary('<span style="color:#b91c1c;">Couldn\'t load price</span>');
            });
        });
      }

      // Unified header callbacks (center anchor)
      const setAnchorHeader = (id) => {
        const el = document.getElementById(id);
        if (el) el.getUnifiedHeaderCallback = ({ anchorMonth, monthNames }) =>
          `${monthNames[anchorMonth.getMonth()]} ${anchorMonth.getFullYear()}`;
      };
      setAnchorHeader("inline-unified-center");
      setAnchorHeader("inline-unified-custom-header");
      wireCheckInOut("inline-unified-center");
      wireCheckInOut("inline-unified-custom-header");

      // Custom summary formatting
      const summaryPricing = document.getElementById("summary-pricing");
      if (summaryPricing) {
        summaryPricing.formatSummaryCallback = (data) => {
          const total = data.nights * 150;
          const prefix = data.isPreview ? `<span style="opacity: 0.7;">${data.localeStrings.preview}: </span>` : "";
          return `${prefix}
            <div style="display: flex; justify-content: space-between; width: 100%; gap: 1rem;">
              <span>${data.nights} ${data.nights === 1 ? data.localeStrings.night : data.localeStrings.nights}</span>
              <span style="font-weight: bold; color: #10b981;">$${total}</span>
            </div>`;
        };
      }

      const summaryWeekdays = document.getElementById("summary-weekdays");
      if (summaryWeekdays) {
        summaryWeekdays.formatSummaryCallback = (data) => {
          if (data.enabledDates && data.disabledDates) {
            const prefix = data.isPreview ? `<span style="opacity: 0.7;">${data.localeStrings.preview}: </span>` : "";
            return `${prefix}
              <div style="font-size: 0.9em;">
                <div><strong>${data.enabledDates.length}</strong> weekdays</div>
                <div style="opacity: 0.7; font-size: 0.85em;">${data.disabledDates.length} weekends (excluded)</div>
              </div>`;
          }
          return `${data.days} ${data.localeStrings.days}`;
        };
      }

      const summarySplit = document.getElementById("summary-split");
      if (summarySplit) {
        summarySplit.formatSummaryCallback = (data) => {
          if (data.dateRanges && data.dateRanges.length > 1) {
            const prefix = data.isPreview ? `<span style="opacity: 0.7;">${data.localeStrings.preview}: </span>` : "";
            return `${prefix}
              <div style="font-size: 0.9em;">
                <div><strong>${data.dateRanges.length}</strong> separate periods</div>
                <div style="opacity: 0.7; font-size: 0.85em;">${data.days} ${data.localeStrings.days} total</div>
              </div>`;
          }
          return `${data.days} ${data.localeStrings.days}, ${data.nights} ${data.localeStrings.nights}`;
        };
      }

      const summaryNights = document.getElementById("summary-nights");
      if (summaryNights) {
        summaryNights.formatSummaryCallback = (data) => {
          const prefix = data.isPreview ? `<span style="opacity: 0.7;">${data.localeStrings.preview}: </span>` : "";
          return `${prefix}
            <strong style="font-size: 1.1em; color: #3b82f6;">${data.nights}</strong>
            <span> ${data.nights === 1 ? data.localeStrings.night : data.localeStrings.nights}</span>`;
        };
      }
    });
  }
};

// ---------------------------------------------------------------------------
// ServerMonitor — powers the floating "server round-trip" panel on every page.
// Listens for date-select / custom-action on EVERY <web-daterangepicker> and
// forwards each to the ServerEventsPanel LiveComponent (via phx-target on this.el),
// so picking a date anywhere makes the server-rendered counter tick up.
// ---------------------------------------------------------------------------
const ServerMonitor = {
  mounted() {
    this._forward = (kind) => (e) => {
      const el = e.target;
      if (!el || el.tagName !== "WEB-DATERANGEPICKER") return;
      // Inline pickers have no input, so detail.formattedValue is empty upstream — derive
      // the value from the typed date fields (same fallback the wrapper hook uses).
      const value = valueFromDetail(e.detail);
      this.pushEventTo(this.el, "web_daterangepicker:" + kind, { id: el.id || "(unnamed)", value });
    };
    this._onSelect = this._forward("select");
    // custom-action carries no formattedValue; forward the button's data-* map (detail.data) instead.
    this._onCustom = (e) => {
      const el = e.target;
      if (!el || el.tagName !== "WEB-DATERANGEPICKER") return;
      const data = (e.detail && e.detail.data) || {};
      this.pushEventTo(this.el, "web_daterangepicker:custom_action", { id: el.id || "(unnamed)", data });
    };

    this._attach = () => {
      document.querySelectorAll("web-daterangepicker").forEach((el) => {
        // idempotent — addEventListener dedupes identical (type, fn) pairs
        el.addEventListener("date-select", this._onSelect);
        el.addEventListener("custom-action", this._onCustom);
      });
    };

    // Attach now and again once the element is upgraded (covers both orders).
    this._attach();
    customElements.whenDefined("web-daterangepicker").then(this._attach);
  },

  destroyed() {
    document.querySelectorAll("web-daterangepicker").forEach((el) => {
      el.removeEventListener("date-select", this._onSelect);
      el.removeEventListener("custom-action", this._onCustom);
    });
  }
};

// ---------------------------------------------------------------------------
// SizesDemo — mirrors examples-sizes.html's interactive --drp-rem slider.
// ---------------------------------------------------------------------------
const SizesDemo = {
  mounted() {
    const slider = document.getElementById("remSlider");
    const output = document.getElementById("remValue");
    const codeValue = document.getElementById("codeRemValue");
    const demoElement = document.getElementById("interactive-demo");
    if (slider && output && demoElement) {
      slider.addEventListener("input", (e) => {
        const value = e.target.value + "px";
        output.textContent = value;
        if (codeValue) codeValue.textContent = value;
        // Set directly on the element (important for shadow DOM!)
        demoElement.style.setProperty("--drp-rem", value);
      });
    }
  }
};

// ---------------------------------------------------------------------------
// ThemingDemo — mirrors examples-theming.html's inline module script: the shared
// rich demo (specialDates, dynamic price badges, rich tooltips) applied to every
// [data-rich-demo] picker, the Test-9 classifier data, and the dynamic switcher.
// ---------------------------------------------------------------------------
const ThemingDemo = {
  mounted() {
    whenDefined(() => {
      // Curated mix: events stay clickable; holidays are disabled.
      const SPECIAL_DATES = [
        { date: dayOffset(-7), badgeText: "🎂", badgeClass: "event", badgeTooltip: "Birthday" },
        { date: dayOffset(-3), badgeText: "☕", badgeClass: "event", badgeTooltip: "Coffee meeting" },
        { date: dayOffset(2), badgeText: "🎉", badgeClass: "event", badgeTooltip: "Team celebration" },
        { date: dayOffset(5), badgeText: "🎄", badgeClass: "holiday", badgeTooltip: "Public holiday (office closed)", isDisabled: true },
        { date: dayOffset(11), badgeText: "🎤", badgeClass: "event", badgeTooltip: "Karaoke night" },
        { date: dayOffset(17), badgeText: "🥳", badgeClass: "holiday", badgeTooltip: "Company off-day", isDisabled: true },
        { date: dayOffset(23), badgeText: "🎬", badgeClass: "event", badgeTooltip: "Movie screening" }
      ];
      const SPECIAL_KEYS = new Set(SPECIAL_DATES.map((d) => d.date));

      const RICH_TOOLTIPS = {
        [dayOffset(-7)]: "<strong>Birthday 🎂</strong><br>🎁 Bring cake<br>📍 Kitchen<br>👥 Whole team",
        [dayOffset(-3)]: "<strong>Coffee Meeting ☕</strong><br>⏰ 10:00 – 11:00 AM<br>📍 Stairwell Café<br>👥 With marketing",
        [dayOffset(2)]: "<strong>Team Celebration 🎉</strong><br>⏰ 4:00 – 6:00 PM<br>📍 Rooftop<br>🍕 Pizza & drinks",
        [dayOffset(11)]: "<strong>Karaoke Night 🎤</strong><br>⏰ 7:00 PM onwards<br>📍 Sound Garden<br>🎶 BYO playlist",
        [dayOffset(23)]: "<strong>Movie Screening 🎬</strong><br>⏰ 8:00 PM<br>📍 Auditorium B<br>🍿 Snacks provided"
      };

      const richDemoStyles = () => `
        .drp__badge-cell.event { background-color: color-mix(in srgb, #3b82f6 28%, transparent) !important; color: var(--drp-text-primary, currentColor) !important; font-weight: 600; }
        .drp__badge-cell.holiday { background-color: color-mix(in srgb, #ef4444 28%, transparent) !important; color: var(--drp-text-primary, currentColor) !important; font-weight: 600; }
        .drp__badge-cell.price-high { background-color: color-mix(in srgb, #ef4444 22%, transparent) !important; color: var(--drp-text-primary, currentColor) !important; font-size: 0.65rem; font-weight: 600; }
        .drp__badge-cell.price-mid { background-color: color-mix(in srgb, #f59e0b 26%, transparent) !important; color: var(--drp-text-primary, currentColor) !important; font-size: 0.65rem; font-weight: 600; }
        .drp__badge-cell.price-low { background-color: color-mix(in srgb, #10b981 22%, transparent) !important; color: var(--drp-text-primary, currentColor) !important; font-size: 0.65rem; font-weight: 600; }
      `;

      const setupRichDemo = (picker) => {
        if (picker.getAttribute("selection-mode") === "range") {
          picker.setAttribute("auto-close", "apply");
        }
        picker.customStylesCallback = richDemoStyles;
        picker.specialDates = SPECIAL_DATES;
        picker.getDateMetadataCallback = ({ date }) => {
          const iso = toLocalISO(date);
          if (SPECIAL_KEYS.has(iso)) return null;
          const dow = date.getDay();
          const isWeekend = dow === 0 || dow === 6;
          const price = isWeekend ? 220 : 150;
          const cls = price >= 220 ? "price-high" : price >= 180 ? "price-mid" : "price-low";
          return {
            badgeText: `$${price}`,
            badgeClass: cls,
            badgeTooltip: `${isWeekend ? "Weekend" : "Weekday"} rate: $${price}/night`
          };
        };
        picker.dayTooltipCallback = (data) => RICH_TOOLTIPS[data.dateString] || null;
      };

      document.querySelectorAll("web-daterangepicker[data-rich-demo]").forEach(setupRichDemo);

      // Test 9: classifier retheming — same data, three pickers, different host vars.
      const CLASSIFIER_SPECIAL_DATES = [
        { date: dayOffset(-7), dayClass: "holiday", badgeClass: "badge-text", badgeText: "OFF", badgeTooltip: "Office closed" },
        { date: dayOffset(-3), dayClass: "event", badgeClass: "badge-number", badgeText: "12", badgeTooltip: "Slot 12" },
        { date: dayOffset(2), dayClass: "event", badgeClass: "badge-count", badgeText: "3", badgeTooltip: "3 attendees" },
        { date: dayOffset(7), dayClass: "holiday", badgeClass: "badge-text", badgeText: "OFF", badgeTooltip: "Public holiday" },
        { date: dayOffset(11), dayClass: "event", badgeClass: "badge-number", badgeText: "7", badgeTooltip: "Slot 7" }
      ];
      ["classifier-default", "classifier-corporate", "classifier-festival"].forEach((id) => {
        const picker = document.getElementById(id);
        if (picker) picker.specialDates = CLASSIFIER_SPECIAL_DATES;
      });

      // Dynamic theme switcher — buttons carry data-theme (no inline onclick).
      this.el.addEventListener("click", (ev) => {
        const btn = ev.target.closest("[data-theme]");
        if (!btn) return;
        const picker = document.getElementById("dynamic-picker");
        if (!picker) return;
        picker.className = btn.dataset.theme;
        setupRichDemo(picker);
      });
    });
  }
};

// ---------------------------------------------------------------------------
// BaseVariablesDemo — mirrors examples-base-variables.html: the typography control
// panel that sets --base-* CSS vars on :root, the "current values" readout, the font
// loader, and specialDates + custom badge styles on the two demo pickers.
// ---------------------------------------------------------------------------
const BaseVariablesDemo = {
  mounted() {
    const variableMap = {
      fontFamily: "--base-font-family",
      fontSize2xs: "--base-font-size-2xs",
      fontSizeXs: "--base-font-size-xs",
      fontSizeSm: "--base-font-size-sm",
      fontSizeBase: "--base-font-size-base",
      fontSizeLg: "--base-font-size-lg",
      fontSizeXl: "--base-font-size-xl",
      fontSize2xl: "--base-font-size-2xl",
      fontWeightNormal: "--base-font-weight-normal",
      fontWeightMedium: "--base-font-weight-medium",
      fontWeightSemibold: "--base-font-weight-semibold",
      lineHeightTight: "--base-line-height-tight",
      lineHeightNormal: "--base-line-height-normal",
      lineHeightRelaxed: "--base-line-height-relaxed"
    };
    const currentValues = {};

    const updateDisplay = () => {
      const display = document.getElementById("currentValues");
      if (!display) return;
      const keys = Object.keys(currentValues);
      if (keys.length === 0) {
        display.textContent = ":root {\n  /* No overrides set - using component defaults */\n}";
      } else {
        const lines = keys.map((k) => `  ${k}: ${currentValues[k]};`).join("\n");
        display.textContent = `:root {\n${lines}\n}`;
      }
    };

    const updateVariable = (inputId, value) => {
      const varName = variableMap[inputId];
      if (!varName) return;
      if (value === "" || value === null || value === undefined) {
        document.documentElement.style.removeProperty(varName);
        delete currentValues[varName];
      } else {
        document.documentElement.style.setProperty(varName, value);
        currentValues[varName] = value;
      }
      updateDisplay();
    };

    const resetAll = () => {
      Object.keys(variableMap).forEach((inputId) => {
        const input = document.getElementById(inputId);
        if (input) input.value = "";
        document.documentElement.style.removeProperty(variableMap[inputId]);
      });
      Object.keys(currentValues).forEach((k) => delete currentValues[k]);
      updateDisplay();
    };

    Object.keys(variableMap).forEach((inputId) => {
      const input = document.getElementById(inputId);
      if (input) input.addEventListener("input", (e) => updateVariable(inputId, e.target.value));
    });

    document.getElementById("resetBtn")?.addEventListener("click", resetAll);

    document.getElementById("loadFontBtn")?.addEventListener("click", () => {
      const input = document.getElementById("fontLink");
      let value = input.value.trim();
      if (!value) return;
      const hrefMatch = value.match(/href=["']([^"']+)["']/);
      if (hrefMatch) value = hrefMatch[1];
      document.getElementById("customFontLink")?.remove();
      const link = document.createElement("link");
      link.id = "customFontLink";
      link.rel = "stylesheet";
      link.href = value;
      document.head.appendChild(link);
      const familyMatch = value.match(/family=([^:&]+)/);
      if (familyMatch) {
        const fontName = decodeURIComponent(familyMatch[1].replace(/\+/g, " "));
        const fontFamilyInput = document.getElementById("fontFamily");
        fontFamilyInput.value = `'${fontName}', sans-serif`;
        updateVariable("fontFamily", fontFamilyInput.value);
      }
    });

    // Apply initial (default multiplier) values on load.
    Object.keys(variableMap).forEach((inputId) => {
      const input = document.getElementById(inputId);
      if (input && input.value) updateVariable(inputId, input.value);
    });

    // specialDates + custom badge styles on both pickers.
    const today = new Date();
    const specialDates = [
      { date: new Date(today.getFullYear(), today.getMonth(), 10), badgeText: "3", badgeClass: "drp-badge--info" },
      { date: new Date(today.getFullYear(), today.getMonth(), 15), badgeText: "!", badgeClass: "drp-badge--warning" },
      { date: new Date(today.getFullYear(), today.getMonth(), 20), badgeText: "5", badgeClass: "drp-badge--success" },
      { date: new Date(today.getFullYear(), today.getMonth(), 25), badgeText: "2", badgeClass: "drp-badge--danger" },
      { date: new Date(today.getFullYear(), today.getMonth() + 1, 5), badgeText: "1", badgeClass: "drp-badge--info" }
    ];
    const customStyles = () => `
      .drp-badge--info { background-color: #3b82f6; color: white; }
      .drp-badge--warning { background-color: #f59e0b; color: white; }
      .drp-badge--success { background-color: #22c55e; color: white; }
      .drp-badge--danger { background-color: #ef4444; color: white; }
    `;
    whenDefined(() => {
      for (const id of ["floatingPicker", "inlinePicker"]) {
        const picker = document.getElementById(id);
        if (picker) {
          picker.specialDates = specialDates;
          picker.customStylesCallback = customStyles;
        }
      }
    });
  }
};

// ---------------------------------------------------------------------------
// BadgesTooltipsDemo — mirrors examples-badges-tooltips.html: specialDates, dynamic
// getDateMetadataCallback badges, member mapping, and rich HTML tooltip callbacks
// across 15 pickers.
// ---------------------------------------------------------------------------
const BadgesTooltipsDemo = {
  mounted() {
    const holidayEventCss = () => `
      .drp__badge-cell.holiday { background-color: rgba(239, 68, 68, 0.3) !important; color: #991b1b !important; border: 1px solid #f87171 !important; font-weight: 600; }
      .drp__badge-cell.event { background-color: rgba(59, 130, 246, 0.3) !important; color: #1e40af !important; border: 1px solid #60a5fa !important; font-weight: 600; }
    `;
    const priceTierCss = () => `
      .price-high, .drp__badge-cell.price-high { background-color: #fee2e2 !important; color: #991b1b !important; border: 1px solid #f87171 !important; font-weight: 600; }
      .price-medium, .drp__badge-cell.price-medium { background-color: #fef3c7 !important; color: #92400e !important; border: 1px solid #fbbf24 !important; font-weight: 600; }
      .price-low, .drp__badge-cell.price-low { background-color: #d1fae5 !important; color: #065f46 !important; border: 1px solid #34d399 !important; font-weight: 600; }
    `;
    const set = (id, fn) => {
      const el = document.getElementById(id);
      if (el) fn(el);
    };

    whenDefined(() => {
      // ---- Method 1: static specialDates ----
      set("holidays-demo", (el) => {
        el.customStylesCallback = holidayEventCss;
        el.specialDates = [
          { date: dayOffset(-14), badgeClass: "event", badgeText: "🎂", badgeTooltip: "Birthday" },
          { date: dayOffset(-10), badgeClass: "holiday", badgeText: "🎵", badgeTooltip: "Concert" },
          { date: dayOffset(-5), badgeClass: "event", badgeText: "🥳", badgeTooltip: "Party" },
          { date: dayOffset(-2), badgeClass: "holiday", badgeText: "🎉", badgeTooltip: "Celebration" },
          { date: dayOffset(0), badgeClass: "holiday", badgeText: "⭐", badgeTooltip: "Today" },
          { date: dayOffset(3), badgeClass: "event", badgeText: "☕", badgeTooltip: "Coffee Meeting" },
          { date: dayOffset(7), badgeClass: "event", badgeText: "🎤", badgeTooltip: "Karaoke Night" },
          { date: dayOffset(12), badgeClass: "holiday", badgeText: "🍕", badgeTooltip: "Pizza Night" },
          { date: dayOffset(18), badgeClass: "event", badgeText: "🎬", badgeTooltip: "Movie Night" }
        ];
      });

      set("cottage-demo", (el) => {
        el.customStylesCallback = () => `
          .drp__badge-cell.booked { background-color: rgba(107, 114, 128, 0.3) !important; color: #374151 !important; border: 1px solid #9ca3af !important; font-weight: 600; }
        `;
        const bookedRanges = [
          { start: dateAt(-18), end: dateAt(-12) },
          { start: dateAt(-4), end: dateAt(2) },
          { start: dateAt(15), end: dateAt(22) }
        ];
        el.getDateMetadataCallback = ({ date }) => {
          const checkDate = new Date(date);
          checkDate.setHours(0, 0, 0, 0);
          for (const range of bookedRanges) {
            const s = new Date(range.start), e = new Date(range.end);
            s.setHours(0, 0, 0, 0);
            e.setHours(0, 0, 0, 0);
            if (checkDate >= s && checkDate <= e) {
              return { isDisabled: true, badgeClass: "booked", badgeText: "🔒", badgeTooltip: "Already booked", dayTooltip: "This date is not available" };
            }
          }
          return null;
        };
      });

      // ---- Badge Implementation Methods ----
      set("method-static", (el) => {
        el.specialDates = [
          { date: dayOffset(-3), badgeText: "🎂", badgeTooltip: "Birthday" },
          { date: dayOffset(2), badgeText: "🥳", badgeTooltip: "Party" },
          { date: dayOffset(9), badgeText: "🎤", badgeTooltip: "Karaoke" },
          { date: dayOffset(15), badgeText: "🎬", badgeTooltip: "Movie Night" }
        ];
      });

      set("method-dynamic", (el) => {
        el.customStylesCallback = priceTierCss;
        el.getDateMetadataCallback = ({ date }) => {
          const dow = date.getDay();
          const dateNum = date.getDate();
          let price = dow === 0 || dow === 6 ? 220 : 150;
          if (dateNum % 7 === 0) price += 30;
          let badgeClass = "badge-number";
          if (price >= 220) badgeClass += " price-high";
          else if (price >= 180) badgeClass += " price-medium";
          else badgeClass += " price-low";
          return { badgeText: `$${price}`, badgeClass, badgeTooltip: `Nightly rate: $${price}` };
        };
      });

      set("method-mapping", (el) => {
        el.customStylesCallback = holidayEventCss;
        const eventsData = [
          { id: 1, eventDate: dayOffset(-3), icon: "🎄", label: "Office Party", category: "holiday", unavailable: true },
          { id: 2, eventDate: dayOffset(0), icon: "🥳", label: "Today", category: "holiday", unavailable: true },
          { id: 3, eventDate: dayOffset(4), icon: "📅", label: "Team Meeting", category: "event" },
          { id: 4, eventDate: dayOffset(9), icon: "🏖️", label: "Company Retreat", category: "event", unavailable: true },
          { id: 5, eventDate: dayOffset(14), icon: "🎂", label: "Birthday Party", category: "event" }
        ];
        el.dateMember = "eventDate";
        el.badgeTextMember = "icon";
        el.badgeTooltipMember = "label";
        el.badgeClassMember = "category";
        el.isDisabledMember = "unavailable";
        el.specialDates = eventsData;
      });

      set("method-tooltips", (el) => {
        el.customStylesCallback = holidayEventCss;
        const meetingDate = dayOffset(2), partyDate = dayOffset(7), reviewDate = dayOffset(12), holidayA = dayOffset(18), holidayB = dayOffset(24);
        el.specialDates = [
          { date: meetingDate, badgeText: "📅", badgeClass: "event", badgeTooltip: "Team Meeting" },
          { date: partyDate, badgeText: "🎉", badgeClass: "event", badgeTooltip: "Company Party" },
          { date: reviewDate, badgeText: "💼", badgeClass: "event", badgeTooltip: "Q4 Review" },
          { date: holidayA, badgeText: "🎄", badgeClass: "holiday", badgeTooltip: "Office Closed" },
          { date: holidayB, badgeText: "🥳", badgeClass: "holiday", badgeTooltip: "Office Closed" }
        ];
        const richTooltips = {
          [meetingDate]: "<strong>Team Meeting</strong><br>⏰ 2:00 PM - 3:30 PM<br>📍 Conference Room A<br>👥 All hands required",
          [partyDate]: "<strong>Company Party</strong><br>🎊 Annual celebration<br>⏰ 7:00 PM onwards<br>📍 Main Hall",
          [reviewDate]: "<strong>Q4 Review</strong><br>📊 Quarterly results<br>⏰ 10:00 AM - 12:00 PM<br>💻 Virtual meeting",
          [holidayA]: "<strong>Office Closed</strong><br>🎁 Holiday party at 3pm<br>🍽️ Catered lunch",
          [holidayB]: "<strong>Office Closed</strong><br>🎉 End-of-year celebration<br>🎆 Fireworks at midnight"
        };
        el.badgeTooltipCallback = (data) => richTooltips[data.dateString] || `<strong>${data.dateString}</strong>`;
      });

      // ---- Member Mapping example ----
      set("member-mapping-example", (el) => {
        el.customStylesCallback = holidayEventCss;
        const myHolidays = [
          { id: 1, displayDate: dayOffset(-7), icon: "🎄", description: "Office Closed", style: "holiday", disabled: true },
          { id: 2, displayDate: dayOffset(-3), icon: "🥳", description: "Team Party", style: "holiday", disabled: true },
          { id: 3, displayDate: dayOffset(2), icon: "🎆", description: "Launch Day", style: "event", disabled: true },
          { id: 4, displayDate: dayOffset(5), icon: "🎊", description: "Office Closed", style: "holiday", disabled: true },
          { id: 5, displayDate: dayOffset(8), icon: "💝", description: "Anniversary", style: "event", disabled: false },
          { id: 6, displayDate: dayOffset(13), icon: "🦃", description: "Office Closed", style: "holiday", disabled: true },
          { id: 7, displayDate: dayOffset(16), icon: "🛍️", description: "Sale Day", style: "event", disabled: false }
        ];
        el.dateMember = "displayDate";
        el.badgeTextMember = "icon";
        el.badgeClassMember = "style";
        el.badgeTooltipMember = "description";
        el.isDisabledMember = "disabled";
        el.specialDates = myHolidays;
      });

      // ---- Method 2: dynamic metadata ----
      set("dynamic-pricing", (el) => {
        el.customStylesCallback = priceTierCss;
        el.getDateMetadataCallback = ({ date }) => {
          const dow = date.getDay();
          const dateNum = date.getDate();
          let basePrice = dow === 0 || dow === 6 ? 200 : 150;
          if (dateNum % 7 === 0) basePrice += 50;
          let badgeClass = "badge-number";
          if (basePrice >= 220) badgeClass += " price-high";
          else if (basePrice >= 180) badgeClass += " price-medium";
          else badgeClass += " price-low";
          return { badgeText: `$${basePrice}`, badgeClass, badgeTooltip: `Nightly rate: $${basePrice}` };
        };
      });

      set("dynamic-availability", (el) => {
        el.customStylesCallback = () => `
          .drp__badge-cell.low-availability { background-color: rgba(239, 68, 68, 0.3) !important; color: #991b1b !important; border: 1px solid #f87171 !important; font-weight: 600; }
          .drp__badge-cell.medium-availability { background-color: rgba(251, 191, 36, 0.3) !important; color: #92400e !important; border: 1px solid #fbbf24 !important; font-weight: 600; }
          .drp__day-wrapper.low-availability-day { background-color: rgba(254, 226, 226, 0.5) !important; border-color: #fca5a5 !important; }
        `;
        el.getDateMetadataCallback = ({ date }) => {
          const available = (date.getDate() % 5) + 1;
          let badgeClass = "badge-count", dayClass = "";
          if (available <= 2) { badgeClass += " low-availability"; dayClass = "low-availability-day"; }
          else if (available <= 3) { badgeClass += " medium-availability"; }
          return { badgeText: `${available}`, badgeClass, badgeTooltip: `${available} rooms available`, dayClass };
        };
      });

      // ---- Method 3: HTML tooltips ----
      set("html-tooltips-booking", (el) => {
        const bookingInfo = {
          [dayOffset(2)]: { price: 180, available: 5, rating: 4.5 },
          [dayOffset(3)]: { price: 200, available: 2, rating: 4.8 },
          [dayOffset(9)]: { price: 250, available: 1, rating: 4.9 },
          [dayOffset(10)]: { price: 280, available: 3, rating: 4.7 },
          [dayOffset(16)]: { price: 350, available: 1, rating: 5.0 },
          [dayOffset(17)]: { price: 400, available: 0, rating: 5.0 }
        };
        el.getDateMetadataCallback = ({ date }) => {
          const info = bookingInfo[toLocalISO(date)];
          return info ? { badgeText: `$${info.price}`, badgeClass: "badge-number", isDisabled: info.available === 0 } : null;
        };
        el.dayTooltipCallback = (data) => {
          const info = bookingInfo[data.dateString];
          if (!info) return null;
          const stars = "⭐".repeat(Math.floor(info.rating));
          return `
            <div style="padding: 0.5rem; min-width: 200px;">
              <strong style="display: block; margin-bottom: 0.5rem; font-size: 1rem;">${data.dateString}</strong>
              <div style="font-size: 0.875rem; line-height: 1.6;">
                <div style="margin-bottom: 0.25rem;">💰 <strong>$${info.price}</strong>/night</div>
                <div style="margin-bottom: 0.25rem;">🏠 ${info.available > 0 ? info.available + " rooms" : "Fully booked"}</div>
                <div>${stars} ${info.rating}/5.0</div>
              </div>
            </div>`;
        };
      });

      set("html-tooltips-events", (el) => {
        const eventInfo = {
          [dayOffset(2)]: { title: "Product Launch", time: "10:00 AM - 2:00 PM", location: "Main Hall", attendees: 150 },
          [dayOffset(9)]: { title: "Team Building Workshop", time: "9:00 AM - 5:00 PM", location: "Conference Room A", attendees: 45 },
          [dayOffset(18)]: { title: "Holiday Party", time: "6:00 PM - 11:00 PM", location: "Grand Ballroom", attendees: 300 }
        };
        el.getDateMetadataCallback = ({ date }) =>
          eventInfo[toLocalISO(date)] ? { badgeText: "📅", badgeClass: "badge-emoji" } : null;
        el.dayTooltipCallback = (data) => {
          const ev = eventInfo[data.dateString];
          if (!ev) return null;
          return `
            <div style="padding: 0.75rem; min-width: 250px;">
              <div style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem; color: #3b82f6;">${ev.title}</div>
              <div style="font-size: 0.875rem; line-height: 1.8;">
                <div>🕐 ${ev.time}</div>
                <div>📍 ${ev.location}</div>
                <div>👥 ${ev.attendees} attendees</div>
              </div>
            </div>`;
        };
      });

      // ---- Combined ----
      set("combined-example", (el) => {
        el.customStylesCallback = () => `
          .drp__badge-cell.holiday { background-color: rgba(239, 68, 68, 0.3) !important; color: #991b1b !important; border: 1px solid #f87171 !important; font-weight: 600; }
          .drp__badge-cell.price-high { background-color: #fee2e2 !important; color: #991b1b !important; border: 1px solid #f87171 !important; font-weight: 600; }
          .drp__badge-cell.price-medium { background-color: #fef3c7 !important; color: #92400e !important; border: 1px solid #fbbf24 !important; font-weight: 600; }
        `;
        el.specialDates = [
          { date: dayOffset(20), badgeClass: "holiday", badgeText: "🎄", badgeTooltip: "Hotel Closed" },
          { date: dayOffset(26), badgeClass: "holiday", badgeText: "🥳", badgeTooltip: "Anniversary Special" }
        ];
        const priceData = {
          [dayOffset(2)]: 180, [dayOffset(3)]: 200, [dayOffset(9)]: 250, [dayOffset(10)]: 280,
          [dayOffset(15)]: 300, [dayOffset(16)]: 320, [dayOffset(17)]: 340, [dayOffset(18)]: 360, [dayOffset(19)]: 400
        };
        el.getDateMetadataCallback = ({ date }) => {
          const price = priceData[toLocalISO(date)];
          if (!price) return null;
          let badgeClass = "badge-number";
          if (price > 300) badgeClass += " price-high";
          else if (price > 200) badgeClass += " price-medium";
          return { badgeText: `$${price}`, badgeClass };
        };
        el.dayTooltipCallback = (data) => {
          const price = priceData[data.dateString];
          if (!price) return null;
          const discount = price > 300 ? 0 : price > 200 ? 10 : 20;
          return `
            <div style="padding: 0.5rem;">
              <div style="font-weight: 600; margin-bottom: 0.5rem;">${data.dateString}</div>
              <div style="font-size: 0.875rem;">
                <div>Standard Rate: <strong>$${price}</strong>/night</div>
                ${discount > 0 ? `<div style="color: #10b981;">Early Bird: ${discount}% off!</div>` : ""}
                <div style="margin-top: 0.5rem; color: #6b7280;">Click to select this date</div>
              </div>
            </div>`;
        };
      });

      // ---- Classifier convention demos ----
      set("dayclass-builtin-demo", (el) => {
        el.specialDates = [
          { date: dayOffset(-7), dayClass: "holiday", dayTooltip: "Office closed" },
          { date: dayOffset(-3), dayClass: "event", dayTooltip: "Team offsite" },
          { date: dayOffset(2), dayClass: "event", dayTooltip: "Product launch" },
          { date: dayOffset(7), dayClass: "holiday", dayTooltip: "Public holiday" }
        ];
      });

      set("badgeclass-builtin-demo", (el) => {
        el.specialDates = [
          { date: dayOffset(-5), badgeClass: "badge-number", badgeText: "12", badgeTooltip: "Slot number" },
          { date: dayOffset(-2), badgeClass: "badge-count", badgeText: "3", badgeTooltip: "3 alerts" },
          { date: dayOffset(1), badgeClass: "badge-text", badgeText: "NEW", badgeTooltip: "New offering" },
          { date: dayOffset(4), badgeClass: "badge-number", badgeText: "7", badgeTooltip: "Capacity" },
          { date: dayOffset(8), badgeClass: "badge-count", badgeText: "15", badgeTooltip: "15 bookings" }
        ];
      });

      set("custom-classifier-demo", (el) => {
        el.customStylesCallback = () => `
          .drp__day.salsa { background: color-mix(in srgb, #fb7185 18%, transparent); border-color: #fb7185; }
          .drp__day.rumba { background: color-mix(in srgb, #f59e0b 18%, transparent); border-color: #f59e0b; }
          .drp__day.pilates { background: color-mix(in srgb, #6366f1 18%, transparent); border-color: #6366f1; }
        `;
        el.specialDates = [
          { date: dayOffset(-6), dayClass: "salsa", dayTooltip: "Salsa basics" },
          { date: dayOffset(-3), dayClass: "rumba", dayTooltip: "Rumba intermediate" },
          { date: dayOffset(0), dayClass: "pilates", dayTooltip: "Pilates flow" },
          { date: dayOffset(3), dayClass: "salsa", dayTooltip: "Salsa advanced" },
          { date: dayOffset(6), dayClass: "pilates", dayTooltip: "Pilates flow" },
          { date: dayOffset(10), dayClass: "rumba", dayTooltip: "Rumba show night" }
        ];
      });
    });
  }
};

// ---------------------------------------------------------------------------
// CustomRenderingDemo — mirrors examples-custom-rendering.html: renderDayCallback,
// renderDayContentCallback, per-day slots, and a booking-system with a live total.
// ---------------------------------------------------------------------------
const CustomRenderingDemo = {
  mounted() {
    const monthFirstISO = () => {
      const d = new Date(_today.getFullYear(), _today.getMonth(), 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
    };
    const monthLastISO = () => {
      const d = new Date(_today.getFullYear(), _today.getMonth() + 1, 0);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const set = (id, fn) => {
      const el = document.getElementById(id);
      if (el) fn(el);
    };

    whenDefined(() => {
      // Constrain every demo picker to the current month so demos never go stale.
      for (const id of ["slots-example", "callback-full", "callback-augment", "callback-weekends", "callback-mixed", "booking-system"]) {
        const el = document.getElementById(id);
        if (el) {
          el.setAttribute("min-date", monthFirstISO());
          el.setAttribute("max-date", monthLastISO());
        }
      }

      set("callback-full", (el) => {
        const prices = { [dayOffset(0)]: 299, [dayOffset(1)]: 199, [dayOffset(2)]: 179, [dayOffset(7)]: 149, [dayOffset(8)]: 149, [dayOffset(14)]: 169 };
        el.customStylesCallback = () => `
          .custom-day-content { display: flex; flex-direction: column; align-items: center; gap: 2px; }
          .price-tag { font-size: 10px; font-weight: 600; color: #059669; background: #d1fae5; padding: 1px 4px; border-radius: 3px; }
        `;
        el.renderDayCallback = (data) => {
          const price = prices[data.dateString];
          const container = document.createElement("div");
          container.className = "custom-day-content";
          const dayNum = document.createElement("strong");
          dayNum.textContent = data.dayNumber;
          container.appendChild(dayNum);
          if (price) {
            const priceTag = document.createElement("span");
            priceTag.className = "price-tag";
            priceTag.textContent = `$${price}`;
            container.appendChild(priceTag);
          }
          return container;
        };
      });

      set("callback-augment", (el) => {
        el.customStylesCallback = () => `
          .event-dot { position: absolute; bottom: 2px; right: 2px; width: 6px; height: 6px; background: #3b82f6; border-radius: 50%; }
        `;
        const events = { [dayOffset(-7)]: true, [dayOffset(0)]: true, [dayOffset(7)]: true, [dayOffset(14)]: true };
        el.renderDayContentCallback = (data) => {
          if (events[data.dateString]) {
            const dot = document.createElement("span");
            dot.className = "event-dot";
            return dot;
          }
          return null;
        };
      });

      set("callback-weekends", (el) => {
        el.customStylesCallback = () => `
          .weekday-sun { background: linear-gradient(135deg, #e9d5ff 0%, #d8b4fe 100%); }
          .weekday-mon { background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); }
          .weekday-tue { background: linear-gradient(135deg, #bfdbfe 0%, #93c5fd 100%); }
          .weekday-wed { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); }
          .weekday-thu { background: linear-gradient(135deg, #fed7aa 0%, #fdba74 100%); }
          .weekday-fri { background: linear-gradient(135deg, #fca5a5 0%, #f87171 100%); }
          .weekday-sat { background: linear-gradient(135deg, #fbcfe8 0%, #f9a8d4 100%); }
          .weekday-sun, .weekday-mon, .weekday-tue, .weekday-wed, .weekday-thu, .weekday-fri, .weekday-sat { font-weight: 600; }
        `;
        el.getDateMetadataCallback = ({ date }) => {
          const classes = ["weekday-sun", "weekday-mon", "weekday-tue", "weekday-wed", "weekday-thu", "weekday-fri", "weekday-sat"];
          return { dayClass: classes[date.getDay()] };
        };
      });

      set("callback-mixed", (el) => {
        const cloudyDates = [dayOffset(-12), dayOffset(-11), dayOffset(-5), dayOffset(2), dayOffset(3)];
        el.renderDayContentCallback = (data) => {
          if (data.isWeekend) return cloudyDates.includes(data.dateString) ? "☁️" : "☀️";
          return null;
        };
      });

      set("booking-system", (el) => {
        const bookingData = {
          [dayOffset(2)]: { available: true, price: 180, booked: false },
          [dayOffset(3)]: { available: true, price: 180, booked: false },
          [dayOffset(9)]: { available: true, price: 220, booked: false },
          [dayOffset(10)]: { available: true, price: 220, booked: false },
          [dayOffset(16)]: { available: false, price: 0, booked: true },
          [dayOffset(17)]: { available: false, price: 0, booked: true },
          [dayOffset(23)]: { available: true, price: 190, booked: false },
          [dayOffset(24)]: { available: true, price: 190, booked: false }
        };
        el.getDateMetadataCallback = ({ date }) => {
          const info = bookingData[toLocalISO(date)];
          return info && info.booked ? { isDisabled: true } : null;
        };
        el.renderDayCallback = (data) => {
          const info = bookingData[data.dateString];
          const container = document.createElement("div");
          container.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:2px";
          const dayNum = document.createElement("strong");
          dayNum.textContent = data.dayNumber;
          container.appendChild(dayNum);
          if (info) {
            const label = document.createElement("span");
            label.style.fontSize = "10px";
            label.style.fontWeight = "600";
            if (info.booked) { label.textContent = "Booked"; label.style.color = "#dc2626"; }
            else if (info.available) { label.textContent = `$${info.price}`; label.style.color = "#059669"; }
            container.appendChild(label);
          }
          return container;
        };
        el.addEventListener("date-select", (event) => {
          const info = document.getElementById("booking-info");
          const details = document.getElementById("booking-details");
          if (!event.detail.dateRange) return;
          const { start, end } = event.detail.dateRange;
          let totalPrice = 0, availableDays = 0;
          const current = new Date(start);
          while (current <= end) {
            const dayInfo = bookingData[toLocalISO(current)];
            if (dayInfo && dayInfo.available) { totalPrice += dayInfo.price; availableDays++; }
            current.setDate(current.getDate() + 1);
          }
          info.style.display = "block";
          details.innerHTML = `
            <div>Check-in: ${start.toLocaleDateString()}</div>
            <div>Check-out: ${end.toLocaleDateString()}</div>
            <div>Available nights: ${availableDays}</div>
            <div style="margin-top: 0.5rem; font-size: 1.25rem; color: #059669;"><strong>Total: $${totalPrice}</strong></div>`;
        });
      });
    });
  }
};

// ---------------------------------------------------------------------------
// ApiMethodsDemo — mirrors examples-api-methods.html: buttons driving show/hide/
// toggle, get/set value, clearSelection, selectedDate/Ranges, isOpen, and the
// underlying picker instance. Copy buttons are delegated (no inline onclick).
// ---------------------------------------------------------------------------
const ApiMethodsDemo = {
  mounted() {
    const $ = (id) => document.getElementById(id);
    const on = (id, fn) => $(id)?.addEventListener("click", fn);

    // Copy-code buttons (delegated).
    this.el.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-button");
      if (!btn) return;
      const pre = btn.nextElementSibling;
      navigator.clipboard?.writeText(pre.textContent);
      const orig = btn.textContent;
      btn.textContent = "Copied!";
      btn.style.background = "#28a745";
      setTimeout(() => { btn.textContent = orig; btn.style.background = ""; }, 2000);
    });

    whenDefined(() => {
      // Section 1
      const picker1 = $("picker-1"), output1 = $("output-1"), state1 = $("state-1");
      on("btn-show", () => picker1.show());
      on("btn-hide", () => picker1.hide());
      on("btn-toggle", () => picker1.toggle());
      picker1?.addEventListener("calendar-open", () => {
        state1.textContent = "open";
        output1.innerHTML = 'Calendar state: <strong style="color: #28a745;">open</strong>';
      });
      picker1?.addEventListener("calendar-close", () => {
        state1.textContent = "closed";
        output1.innerHTML = 'Calendar state: <strong style="color: #6c757d;">closed</strong>';
      });

      // Section 2
      const picker2a = $("picker-2a"), picker2b = $("picker-2b"), output2 = $("output-2");
      on("btn-get-single", () => {
        const v = picker2a.getInputValue();
        output2.innerHTML = `Single value: <strong>${v || "(empty)"}</strong>`;
      });
      on("btn-set-single", () => {
        const v = dayOffset(7);
        picker2a.setInputValue(v);
        output2.innerHTML = `Set single value to: <strong>${v}</strong>`;
      });
      on("btn-get-range", () => {
        const v = picker2b.getInputValue();
        output2.innerHTML = `Range value: <strong>${v || "(empty)"}</strong>`;
      });
      on("btn-set-range", () => {
        const toUS = (iso) => { const [y, m, d] = iso.split("-"); return `${m}/${d}/${y}`; };
        const v = `${toUS(dayOffset(0))} - ${toUS(dayOffset(14))}`;
        picker2b.setInputValue(v);
        output2.innerHTML = `Set range value to: <strong>${v}</strong>`;
      });

      // Section 3
      const picker3a = $("picker-3a"), picker3b = $("picker-3b"), output3 = $("output-3");
      on("btn-clear-single", () => { picker3a.clearSelection(); output3.innerHTML = "Cleared single picker"; });
      on("btn-clear-range", () => { picker3b.clearSelection(); output3.innerHTML = "Cleared range picker"; });
      on("btn-clear-both", () => { picker3a.clearSelection(); picker3b.clearSelection(); output3.innerHTML = "Cleared both pickers"; });

      // Section 4
      const picker4a = $("picker-4a"), picker4b = $("picker-4b"), output4 = $("output-4");
      on("btn-get-date", () => {
        const d = picker4a.selectedDate;
        output4.innerHTML = d ? `Selected date: <strong>${d.toLocaleDateString()}</strong>` : "No date selected";
      });
      on("btn-set-today", () => {
        picker4a.selectedDate = new Date();
        output4.innerHTML = `Set to today: <strong>${new Date().toLocaleDateString()}</strong>`;
      });
      on("btn-get-ranges", () => {
        const ranges = picker4b.selectedRanges;
        if (ranges.length > 0) {
          const { start, end } = ranges[0];
          output4.innerHTML = `Selected range: <strong>${start.toLocaleDateString()} - ${end.toLocaleDateString()}</strong>`;
        } else output4.innerHTML = "No range selected";
      });
      on("btn-set-this-week", () => {
        const today = new Date();
        const dow = today.getDay();
        const start = new Date(today); start.setDate(today.getDate() - dow);
        const end = new Date(today); end.setDate(today.getDate() + (6 - dow));
        picker4b.selectedRanges = [{ start, end }];
        output4.innerHTML = `Set to this week: <strong>${start.toLocaleDateString()} - ${end.toLocaleDateString()}</strong>`;
      });

      // Section 5
      const picker5 = $("picker-5"), output5 = $("output-5"), state5 = $("state-5");
      const updateState5 = () => {
        const isOpen = picker5.isOpen;
        state5.textContent = isOpen ? "open" : "closed";
        state5.style.color = isOpen ? "#28a745" : "#6c757d";
        state5.style.fontWeight = "bold";
      };
      on("btn-check-state", () => {
        updateState5();
        output5.innerHTML = `Calendar state: <strong style="color: ${picker5.isOpen ? "#28a745" : "#6c757d"};">${picker5.isOpen ? "open" : "closed"}</strong>`;
      });
      on("btn-toggle-5", () => picker5.toggle());
      picker5?.addEventListener("calendar-open", updateState5);
      picker5?.addEventListener("calendar-close", updateState5);

      // Section 6
      const picker6 = $("picker-6"), output6 = $("output-6");
      on("btn-get-instance", () => {
        const inst = picker6.picker;
        output6.innerHTML = inst
          ? `<div>Picker instance found:</div><div>• Mode: <strong>${inst.options.selectionMode}</strong></div><div>• Months to show: <strong>${inst.options.visibleMonthsCount}</strong></div><div>• Auto-close: <strong>${inst.options.autoClose}</strong></div>`
          : '<strong style="color: #dc3545;">Picker not initialized</strong>';
      });
      on("btn-get-internal-state", () => {
        const inst = picker6.picker;
        if (inst) {
          const hasStart = inst.selectedStartDate !== null, hasEnd = inst.selectedEndDate !== null;
          output6.innerHTML = `<div>Internal state:</div><div>• Start date: <strong>${hasStart ? inst.selectedStartDate.toLocaleDateString() : "null"}</strong></div><div>• End date: <strong>${hasEnd ? inst.selectedEndDate.toLocaleDateString() : "null"}</strong></div><div>• Format: <strong>${inst.formatInfo.mask}</strong></div>`;
        } else output6.innerHTML = '<strong style="color: #dc3545;">Picker not initialized</strong>';
      });
    });
  }
};

// ---------------------------------------------------------------------------
// JavascriptInstantiationDemo — mirrors examples-javascript-instantiation.html:
// the standalone DateRangePicker CLASS attached to plain <input> elements (not the
// web component). Global CSS (daterangepicker.css) is already loaded by the layout.
// ---------------------------------------------------------------------------
const JavascriptInstantiationDemo = {
  mounted() {
    const $ = (id) => document.getElementById(id);
    const out = (id, text) => { const el = $(id); if (el) el.textContent = text; };

    // Copy buttons (delegated).
    this.el.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-button");
      if (!btn) return;
      navigator.clipboard?.writeText(btn.nextElementSibling.textContent);
      const orig = btn.textContent;
      btn.textContent = "Copied!";
      btn.style.background = "#10b981";
      setTimeout(() => { btn.textContent = orig; btn.style.background = "#374151"; }, 2000);
    });

    // Example 1
    const input1 = $("input-1");
    if (input1) new DateRangePicker(input1, {
      selectionMode: "single", dateFormatMask: "YYYY-MM-DD",
      onSelect: () => out("output-1", `Selected: ${input1.value}`)
    });

    // Example 2
    if ($("input-2")) new DateRangePicker($("input-2"), {
      selectionMode: "range", visibleMonthsCount: 2, monthLayout: "horizontal", dateFormatMask: "YYYY-MM-DD",
      onSelect: (detail) => {
        const { start, end } = detail;
        const nights = Math.floor((end - start) / (1000 * 60 * 60 * 24));
        $("output-2").innerHTML = `Start: ${start.toLocaleDateString()}<br>End: ${end.toLocaleDateString()}<br>Nights: ${nights}`;
      }
    });

    // Example 3 — restrictions
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    const input3 = $("input-3");
    if (input3) new DateRangePicker(input3, {
      selectionMode: "single", dateFormatMask: "YYYY-MM-DD",
      minDate: firstDay, maxDate: lastDay, disabledWeekdays: [0, 6],
      onSelect: () => out("output-3", `Selected business day: ${input3.value}`)
    });

    // Example 4 — formats
    const input4a = $("input-4a");
    if (input4a) new DateRangePicker(input4a, {
      selectionMode: "single", dateFormatMask: "DD.MM.YYYY",
      onSelect: () => out("output-4a", `Selected: ${input4a.value}`)
    });
    const input4b = $("input-4b");
    if (input4b) new DateRangePicker(input4b, {
      selectionMode: "single", dateFormatMask: "MM/DD/YYYY",
      onSelect: () => out("output-4b", `Selected: ${input4b.value}`)
    });

    // Example 5 — inline (null input + container)
    if ($("inline-container")) new DateRangePicker(null, {
      selectionMode: "single", positioningMode: "inline", container: $("inline-container"),
      onSelect: (date) => out("output-5", `Selected: ${date.toLocaleDateString()}`)
    });

    // Example 6 — grid
    const input6 = $("input-6");
    if (input6) new DateRangePicker(input6, {
      selectionMode: "single", visibleMonthsCount: 6, monthLayout: "grid", gridRows: 2, gridColumns: 3, dateFormatMask: "YYYY-MM-DD",
      onSelect: () => out("output-6", `Selected: ${input6.value}`)
    });

    // Example 7 — dynamic creation
    let pickerCount = 0;
    $("add-picker-btn")?.addEventListener("click", () => {
      pickerCount++;
      const container = document.createElement("div");
      container.style.marginBottom = "1rem";
      const label = document.createElement("label");
      label.textContent = `Date Picker #${pickerCount}`;
      label.style.cssText = "display:block;margin-bottom:0.5rem;font-weight:600";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "demo-input";
      input.placeholder = "YYYY-MM-DD";
      const output = document.createElement("div");
      output.className = "output-box";
      output.textContent = "No date selected";
      container.append(label, input, output);
      $("dynamic-pickers").appendChild(container);
      new DateRangePicker(input, {
        selectionMode: "single", dateFormatMask: "YYYY-MM-DD",
        onSelect: () => { output.textContent = `Selected: ${input.value}`; }
      });
    });
  }
};

// ---------------------------------------------------------------------------
// LoggingDemo — mirrors examples-logging.html: console instructions + per-picker
// date-select logging. (The drag-debug value is set declaratively on the server.)
// ---------------------------------------------------------------------------
const LoggingDemo = {
  mounted() {
    whenDefined(() => {
      console.log("🐛 Debug & Logging Examples Loaded");
      console.log("📋 Instructions: keep this console open (F12), interact with the pickers, watch the categorized logs.");
      console.log("💡 Each picker on this page has show-debug-info enabled.");
      document.querySelectorAll("web-daterangepicker").forEach((picker, index) => {
        picker.addEventListener("date-select", (e) => {
          console.log(`%c[DEMO] Picker ${index + 1} selected:`, "color: #10b981; font-weight: bold", e.detail);
        });
      });
    });
  }
};

// ---------------------------------------------------------------------------
// EventsDemo — mirrors examples-events.html: date-select logging plus
// beforeDateSelectCallback (block/adjust/async), beforeMonthChangedCallback
// (bulk load / block), and getMonthHeaderCallback across ~17 pickers.
// ---------------------------------------------------------------------------
const EventsDemo = {
  mounted() {
    const $ = (id) => document.getElementById(id);
    const set = (id, fn) => { const el = $(id); if (el) fn(el); };
    const nights = (r) => Math.floor((r.end - r.start) / (1000 * 60 * 60 * 24));
    const formatDateKey = (d) => toLocalISO(d);

    const logEvent = (logId, eventName, data, status = "info") => {
      const log = $(logId);
      if (!log) return;
      const time = new Date().toLocaleTimeString();
      const colors = { info: "#3b82f6", success: "#10b981", warning: "#f59e0b", error: "#ef4444" };
      log.innerHTML = `<div class="event-log-item"><div><span class="event-time">${time}</span> <span class="event-name" style="color: ${colors[status]}">${eventName}</span></div><div class="event-data">${JSON.stringify(data, null, 2)}</div></div>` + log.innerHTML;
    };

    whenDefined(() => {
      // Event listening
      set("event-single", (el) => el.addEventListener("date-select", (e) =>
        logEvent("event-log-single", "date-select", { formattedValue: e.detail.formattedValue, date: e.detail.date.toISOString() }, "success")));
      set("event-range", (el) => el.addEventListener("date-select", (e) =>
        logEvent("event-log-range", "date-select", { formattedValue: e.detail.formattedValue, dateRange: { start: e.detail.dateRange.start.toISOString(), end: e.detail.dateRange.end.toISOString() } }, "success")));

      // Single mode — beforeDateSelectCallback
      set("single-block-weekends", (el) => el.beforeDateSelectCallback = ({ date }) => {
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
        logEvent("log-single-weekends", isWeekend ? "BLOCKED" : "ALLOWED", { date: toLocalISO(date), day: dayName }, isWeekend ? "error" : "success");
        return isWeekend ? { action: "restore", message: "Weekends not allowed" } : { action: "accept" };
      });
      set("single-block-past", (el) => el.beforeDateSelectCallback = ({ date }) => {
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const isPast = date < today;
        logEvent("log-single-past", isPast ? "BLOCKED (past date)" : "ALLOWED", { date: toLocalISO(date) }, isPast ? "error" : "success");
        return isPast ? { action: "restore", message: "Past dates not allowed" } : { action: "accept" };
      });
      set("single-adjust-business", (el) => el.beforeDateSelectCallback = ({ date }) => {
        const day = date.getDay();
        let adjusted = null, message = "";
        if (day === 0) { adjusted = new Date(date); adjusted.setDate(date.getDate() + 1); message = "Adjusted Sunday to Monday"; }
        else if (day === 6) { adjusted = new Date(date); adjusted.setDate(date.getDate() + 2); message = "Adjusted Saturday to Monday"; }
        logEvent("log-single-adjust", adjusted ? "ADJUSTED" : "ACCEPTED", { original: toLocalISO(date), adjusted: adjusted ? toLocalISO(adjusted) : null, message }, adjusted ? "warning" : "success");
        return adjusted ? { action: "adjust", adjustedDate: adjusted, message } : { action: "accept" };
      });
      set("single-async", (el) => el.beforeDateSelectCallback = async ({ date }) => {
        logEvent("log-single-async", "Validating...", { date: toLocalISO(date) }, "info");
        await new Promise((r) => setTimeout(r, 500));
        const isBlocked = date.getDate() % 5 === 0;
        logEvent("log-single-async", isBlocked ? "API: BLOCKED" : "API: ALLOWED", { date: toLocalISO(date) }, isBlocked ? "error" : "success");
        return isBlocked ? { action: "restore", message: "Date unavailable per API" } : { action: "accept" };
      });

      // Range mode — beforeDateSelectCallback
      set("range-min-nights", (el) => el.beforeDateSelectCallback = ({ range }) => {
        const n = nights(range), valid = n >= 2;
        logEvent("log-range-min", valid ? "ALLOWED" : "BLOCKED (min 2 nights)", { start: toLocalISO(range.start), end: toLocalISO(range.end), nights: n }, valid ? "success" : "error");
        return valid ? { action: "accept" } : { action: "restore", message: "Minimum 2 nights required" };
      });
      set("range-max-nights", (el) => el.beforeDateSelectCallback = ({ range }) => {
        const n = nights(range), valid = n <= 7;
        logEvent("log-range-max", valid ? "ALLOWED" : "BLOCKED (max 7 nights)", { start: toLocalISO(range.start), end: toLocalISO(range.end), nights: n }, valid ? "success" : "error");
        if (!valid) { el.showMessage("Maximum 7 nights allowed", "error"); return { action: "restore", showInvalidRange: true }; }
        return { action: "accept" };
      });
      set("range-adjust-checkout", (el) => el.beforeDateSelectCallback = ({ range }) => {
        const endDay = range.end.getDay();
        if (endDay !== 0) {
          const adjusted = new Date(range.end);
          adjusted.setDate(range.end.getDate() + (7 - endDay));
          logEvent("log-range-adjust", "ADJUSTED to Sunday", { start: toLocalISO(range.start), originalEnd: toLocalISO(range.end), adjustedEnd: toLocalISO(adjusted) }, "warning");
          return { action: "adjust", adjustedStartDate: range.start, adjustedEndDate: adjusted, message: "Adjusted to Sunday checkout" };
        }
        logEvent("log-range-adjust", "ACCEPTED (already Sunday)", { start: toLocalISO(range.start), end: toLocalISO(range.end) }, "success");
        return { action: "accept" };
      });
      set("range-async", (el) => {
        el.beforeDateSelectCallback = async ({ range }) => {
          logEvent("log-range-async", "Checking availability...", { start: toLocalISO(range.start), end: toLocalISO(range.end) }, "info");
          await new Promise((r) => setTimeout(r, 800));
          const n = nights(range), avail = n <= 5;
          logEvent("log-range-async", avail ? "API: AVAILABLE" : "API: NOT AVAILABLE", { start: toLocalISO(range.start), end: toLocalISO(range.end), nights: n }, avail ? "success" : "error");
          if (!avail) {
            const a1s = new Date(range.start), a1e = new Date(range.start); a1e.setDate(a1e.getDate() + 3);
            const a2s = new Date(range.start); a2s.setDate(a2s.getDate() + 7);
            const a2e = new Date(a2s); a2e.setDate(a2e.getDate() + 4);
            const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
            el.showMessage(`
              <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 6px; padding: 12px;">
                <div style="color: #991b1b; font-weight: 600; margin-bottom: 8px;">⚠️ Selected dates not available</div>
                <div style="color: #7f1d1d; font-size: 0.875rem; margin-bottom: 10px;">Maximum 5 nights per booking. You requested ${n} nights.</div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button data-action="custom" data-start-date="${formatDateKey(a1s)}" data-end-date="${formatDateKey(a1e)}" data-nights="3" style="background: #dcfce7; border: 1px solid #86efac; color: #166534; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">${fmt(a1s)} - ${fmt(a1e)} (3 nights)</button>
                  <button data-action="custom" data-start-date="${formatDateKey(a2s)}" data-end-date="${formatDateKey(a2e)}" data-nights="4" style="background: #dcfce7; border: 1px solid #86efac; color: #166534; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 0.8rem;">${fmt(a2s)} - ${fmt(a2e)} (4 nights)</button>
                </div>
              </div>`);
            return { action: "restore", showInvalidRange: true };
          }
          return { action: "accept" };
        };
        el.addEventListener("custom-action", (e) => {
          const { startDate, endDate, nights: nn } = e.detail.data;   // v2.0.0: data-* live under detail.data
          logEvent("log-range-async", "CUSTOM-ACTION", { startDate, endDate, nights: nn }, "info");
          if (startDate && endDate) { el.selectedRanges = [{ start: new Date(startDate), end: new Date(endDate) }]; el.hideMessage(); }
        });
      });

      // beforeMonthChangedCallback — bulk metadata
      const availSoldCss = () => `
        .drp__badge-cell.available { background-color: rgba(34, 197, 94, 0.3); color: #166534; font-weight: 600; }
        .drp__badge-cell.sold-out { background-color: rgba(239, 68, 68, 0.3); color: #991b1b; font-weight: 600; }
      `;
      set("month-bulk-pricing", (el) => {
        el.customStylesCallback = availSoldCss;
        el.beforeMonthChangedCallback = async ({ year, month, firstVisibleDate, lastVisibleDate }) => {
          const monthName = new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
          logEvent("log-month-bulk", `📅 Loading ${monthName}...`, { range: `${toLocalISO(firstVisibleDate)} to ${toLocalISO(lastVisibleDate)}` }, "info");
          await new Promise((r) => setTimeout(r, 600));
          const metadata = new Map();
          let cur = new Date(firstVisibleDate);
          while (cur <= lastVisibleDate) {
            const isWeekend = cur.getDay() === 0 || cur.getDay() === 6;
            const price = (isWeekend ? 250 : 150) + Math.floor(Math.random() * 50);
            const available = Math.random() > 0.1;
            metadata.set(toLocalISO(cur), { badgeText: available ? `$${price}` : "✕", badgeClass: available ? "available" : "sold-out", dayTooltip: available ? `$${price}/night - Available` : "Sold out", isDisabled: !available });
            cur.setDate(cur.getDate() + 1);
          }
          logEvent("log-month-bulk", `✅ Loaded ${metadata.size} dates`, { month: monthName }, "success");
          return { action: "accept", metadata };
        };
      });
      set("month-block-future", (el) => el.beforeMonthChangedCallback = async ({ year, month }) => {
        const today = new Date();
        const fromNow = (year - today.getFullYear()) * 12 + (month - today.getMonth());
        const monthName = new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
        logEvent("log-month-block", `Checking ${monthName} (${fromNow} months from now)...`, {}, "info");
        await new Promise((r) => setTimeout(r, 300));
        if (fromNow > 2) {
          logEvent("log-month-block", `🚫 BLOCKED: ${monthName}`, { reason: "Cannot navigate more than 2 months into the future" }, "error");
          return { action: "block", message: "Cannot navigate more than 2 months into the future" };
        }
        logEvent("log-month-block", `✅ ALLOWED: ${monthName}`, { monthsFromNow: fromNow }, "success");
        return { action: "accept" };
      });
      set("unified-grid-example", (el) => {
        el.customStylesCallback = availSoldCss;
        el.beforeMonthChangedCallback = async ({ year, month, monthIndex, firstVisibleDate, lastVisibleDate }) => {
          const anchorName = new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
          logEvent("log-unified-grid", `📅 Loading unified grid (anchor: ${anchorName})...`, { range: `${toLocalISO(firstVisibleDate)} to ${toLocalISO(lastVisibleDate)}`, anchorIndex: monthIndex }, "info");
          const today = new Date();
          const fromNow = (year - today.getFullYear()) * 12 + (month - today.getMonth());
          if (fromNow < -3 || fromNow > 3) {
            logEvent("log-unified-grid", `🚫 BLOCKED: ${anchorName}`, { reason: "Cannot navigate beyond ±3 months from today", monthsFromNow: fromNow }, "error");
            return { action: "block", message: "Navigation limited to ±3 months from current date" };
          }
          await new Promise((r) => setTimeout(r, 700));
          const metadata = new Map();
          let cur = new Date(firstVisibleDate);
          while (cur <= lastVisibleDate) {
            const isWeekend = cur.getDay() === 0 || cur.getDay() === 6;
            const price = (isWeekend ? 280 : 180) + Math.floor(Math.random() * 70);
            const available = Math.random() > 0.15;
            metadata.set(toLocalISO(cur), { badgeText: available ? `$${price}` : "✕", badgeClass: available ? "available" : "sold-out", dayTooltip: available ? `$${price}/night` : "Unavailable", isDisabled: !available });
            cur.setDate(cur.getDate() + 1);
          }
          logEvent("log-unified-grid", `✅ Loaded ${metadata.size} dates`, { anchorMonth: anchorName }, "success");
          return { action: "accept", metadata };
        };
      });

      // Custom month headers
      const specialDays = (() => {
        const s = new Set(), today = new Date();
        for (let offset = -3; offset <= 6; offset++) {
          const t = new Date(today.getFullYear(), today.getMonth() + offset, 1);
          const y = t.getFullYear(), m = t.getMonth();
          s.add(formatDateKey(new Date(y, m, 15)));
          const lastDay = new Date(y, m + 1, 0);
          while (lastDay.getDay() !== 5) lastDay.setDate(lastDay.getDate() - 1);
          s.add(formatDateKey(lastDay));
          const firstDay = new Date(y, m, 1);
          while (firstDay.getDay() !== 1) firstDay.setDate(firstDay.getDate() + 1);
          s.add(formatDateKey(firstDay));
        }
        return s;
      })();
      const getWorkingDays = (year, month) => {
        const days = new Date(year, month + 1, 0).getDate();
        let wd = 0;
        for (let day = 1; day <= days; day++) {
          const date = new Date(year, month, day), dow = date.getDay();
          if (dow >= 1 && dow <= 5 && !specialDays.has(formatDateKey(date))) wd++;
        }
        return wd;
      };
      set("header-callback", (el) => {
        el.customStylesCallback = () => `.drp__day.working-day { background-color: rgba(34, 197, 94, 0.15); } .drp__day.special-day { background-color: rgba(251, 191, 36, 0.25); }`;
        el.getMonthHeaderCallback = ({ month, year }) => {
          const monthNum = month.getMonth();
          const wd = getWorkingDays(year, monthNum);
          const monthStr = String(monthNum + 1).padStart(2, "0");
          logEvent("log-header-callback", `Header: ${monthStr}/${year}`, { workingDays: wd }, "success");
          return `${monthStr}/${year} ${wd}WD`;
        };
        el.beforeMonthChangedCallback = ({ firstVisibleDate, lastVisibleDate }) => {
          const metadata = new Map();
          const cur = new Date(firstVisibleDate), end = new Date(lastVisibleDate);
          while (cur <= end) {
            const dateStr = formatDateKey(cur), dow = cur.getDay();
            const isWeekday = dow >= 1 && dow <= 5, isSpecial = specialDays.has(dateStr);
            if (isWeekday && !isSpecial) metadata.set(dateStr, { dayClass: "working-day" });
            else if (isSpecial) metadata.set(dateStr, { dayClass: "special-day", dayTooltip: "Non-working day" });
            cur.setDate(cur.getDate() + 1);
          }
          return { action: "accept", metadata };
        };
      });
      set("header-async", (el) => {
        el.customStylesCallback = () => `
          .drp__badge-cell.rooms-high { background-color: rgba(34, 197, 94, 0.3); color: #166534; }
          .drp__badge-cell.rooms-low { background-color: rgba(251, 191, 36, 0.3); color: #92400e; }
          .drp__badge-cell.rooms-none { background-color: rgba(239, 68, 68, 0.2); color: #991b1b; }`;
        el.beforeMonthChangedCallback = async ({ year, month, firstVisibleDate, lastVisibleDate }) => {
          const mn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          logEvent("log-header-async", `Loading ${mn[month]} ${year}...`, {}, "info");
          await new Promise((r) => setTimeout(r, 400));
          const metadata = new Map(), monthHeaders = new Map();
          let totalRooms = 0;
          const cur = new Date(firstVisibleDate);
          while (cur <= lastVisibleDate) {
            const rooms = Math.floor(Math.random() * 20);
            totalRooms += rooms;
            metadata.set(toLocalISO(cur), { badgeText: rooms > 0 ? `${rooms}` : "✕", badgeClass: rooms >= 10 ? "rooms-high" : rooms > 0 ? "rooms-low" : "rooms-none", dayTooltip: `${rooms} rooms available` });
            cur.setDate(cur.getDate() + 1);
          }
          const monthKey = `${year}-${String(month).padStart(2, "0")}`;
          monthHeaders.set(monthKey, `${mn[month]} ${year} (${totalRooms} total)`);
          logEvent("log-header-async", "Loaded", { header: monthHeaders.get(monthKey) }, "success");
          return { action: "accept", metadata, monthHeaders };
        };
      });
      set("header-block", (el) => {
        const today = new Date();
        const maxMonth = new Date(today.getFullYear(), today.getMonth() + 3, 1);
        el.beforeMonthChangedCallback = ({ year, month }) => {
          const target = new Date(year, month, 1);
          const mn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          if (target > maxMonth) {
            logEvent("log-header-block", `BLOCKED: ${mn[month]} ${year}`, { reason: "Too far ahead" }, "error");
            return { action: "block", message: "Cannot view more than 3 months ahead" };
          }
          logEvent("log-header-block", `Allowed: ${mn[month]} ${year}`, {}, "success");
          return { action: "accept" };
        };
      });
      set("header-grid", (el) => {
        el.getMonthHeaderCallback = ({ month, monthName, year }) => {
          const occupancy = Math.floor(50 + Math.random() * 50);
          const status = occupancy >= 90 ? "🔥" : occupancy >= 70 ? "📈" : "📉";
          logEvent("log-header-grid", `${monthName} ${year}`, { occupancy: `${occupancy}%` }, "success");
          return `${monthName} ${year} ${status} ${occupancy}%`;
        };
      });
    });
  }
};

// ---------------------------------------------------------------------------
// ButtonsDemo — mirrors examples-buttons.html: actionButtons (presets, dynamic
// visibility/disabled/text/class/tooltip callbacks, icons), multiple mode output,
// and external programmatic controls.
// ---------------------------------------------------------------------------
const ButtonsDemo = {
  mounted() {
    const $ = (id) => document.getElementById(id);
    const set = (id, fn) => { const el = $(id); if (el) fn(el); };
    const setRange = (start, end) => { const el = $("external-picker"); if (el) el.selectedRanges = [{ start, end }]; };
    // v2.0.0: selectedStartDate/EndDate are read-only; set the range via the settable selectedRanges (re-renders + syncs).
    const applyPreset = (p, start, end) => { p.selectedRanges = [{ start, end }]; };

    // Delegated buttons: modal open, clear, external presets.
    this.el.addEventListener("click", (e) => {
      const open = e.target.closest("[data-open]");
      if (open) { const el = $(open.dataset.open); if (el) el.isOpen = true; return; }
      const clear = e.target.closest("[data-clear]");
      if (clear) { const el = $(clear.dataset.clear); if (el && el.picker) el.picker.clearSelection(); return; }
      const ext = e.target.closest("[data-ext]");
      if (ext) {
        const now = new Date();
        switch (ext.dataset.ext) {
          case "today": setRange(new Date(), new Date()); break;
          case "yesterday": { const y = new Date(); y.setDate(y.getDate() - 1); setRange(y, y); break; }
          case "lastweek": { const s = new Date(); s.setDate(now.getDate() - 6); setRange(s, new Date()); break; }
          case "thismonth": setRange(new Date(now.getFullYear(), now.getMonth(), 1), new Date(now.getFullYear(), now.getMonth() + 1, 0)); break;
          case "lastmonth": setRange(new Date(now.getFullYear(), now.getMonth() - 1, 1), new Date(now.getFullYear(), now.getMonth(), 0)); break;
          case "quarter": { const q = Math.floor(now.getMonth() / 3); setRange(new Date(now.getFullYear(), q * 3, 1), new Date(now.getFullYear(), q * 3 + 3, 0)); break; }
          case "clear": { const el = $("external-picker"); if (el && el.picker) el.picker.clearSelection(); break; }
        }
      }
    });

    const applyReadyCss = () => `
      .apply-ready { background: #10b981 !important; color: white !important; font-weight: 600 !important; }
      .apply-waiting { background: #d1d5db !important; color: #6b7280 !important; }
      .danger { background: #ef4444 !important; color: white !important; }
    `;

    whenDefined(() => {
      // 3. Preset buttons
      set("preset-picker", (el) => el.actionButtons = [
        { action: "custom", text: "Last Week", onClick: ({ picker: p }) => {
          const today = new Date(), dow = today.getDay();
          const lastMonday = new Date(today); lastMonday.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1) - 7);
          const lastSunday = new Date(lastMonday); lastSunday.setDate(lastMonday.getDate() + 6);
          p.focusedDayIndex = null; applyPreset(p, lastMonday, lastSunday);
        } },
        { action: "custom", text: "Next Week", onClick: ({ picker: p }) => {
          const today = new Date(), dow = today.getDay();
          const nextMonday = new Date(today); nextMonday.setDate(today.getDate() + (dow === 0 ? 1 : 8 - dow));
          const nextSunday = new Date(nextMonday); nextSunday.setDate(nextMonday.getDate() + 6);
          p.focusedDayIndex = null; applyPreset(p, nextMonday, nextSunday);
        } },
        { action: "custom", text: "Next Month", onClick: ({ picker: p }) => {
          const today = new Date();
          p.focusedDayIndex = null;
          applyPreset(p, new Date(today.getFullYear(), today.getMonth() + 1, 1), new Date(today.getFullYear(), today.getMonth() + 2, 0));
        } },
        { action: "clear", text: "Clear" },
        { action: "apply", text: "Apply" }
      ]);

      // 4. Multiple mode output
      set("multi-picker", (el) => {
        const out = $("multi-output");
        const update = () => {
          const dates = el.selectedDates, ranges = el.selectedRanges;
          if (dates.length === 0 && ranges.length === 0) { out.textContent = "No selections yet"; return; }
          let s = "";
          if (dates.length > 0) s += `Selected Dates: ${dates.map((d) => d.toLocaleDateString()).join(", ")}\n`;
          if (ranges.length > 0) s += `Selected Ranges: ${ranges.map((r) => `${r.start.toLocaleDateString()} - ${r.end.toLocaleDateString()}`).join(", ")}`;
          out.textContent = s;
        };
        el.addEventListener("date-select", update);
        el.addEventListener("change", update);
      });

      // 5. External picker output
      set("external-picker", (el) => {
        const out = $("external-output");
        const update = () => {
          if (!el.picker) return;
          const start = el.picker.selectedStartDate, end = el.picker.selectedEndDate;
          if (start && end) {
            const days = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1;
            out.textContent = `Selected: ${start.toLocaleDateString()} - ${end.toLocaleDateString()} (${days} days)`;
          } else if (start) out.textContent = `Start: ${start.toLocaleDateString()} (select end date)`;
          else out.textContent = "No selection";
        };
        el.addEventListener("date-select", update);
        el.addEventListener("change", update);
      });

      // 6. Conditional visibility
      set("conditional-picker", (el) => el.actionButtons = [
        { action: "today", text: "Today" },
        { action: "clear", text: "Clear" },
        { action: "apply", text: "Apply", isVisibleCallback: ({ picker: p }) => p.selectedStartDate && p.selectedEndDate }
      ]);

      // 7. Dynamic disabled
      set("disabled-picker", (el) => el.actionButtons = [
        { action: "today", text: "Today" },
        { action: "clear", text: "Clear", isDisabledCallback: ({ picker: p }) => !p.selectedStartDate && !p.selectedEndDate },
        { action: "apply", text: "Apply", isDisabledCallback: ({ picker: p }) => !p.selectedStartDate || !p.selectedEndDate }
      ]);

      // 8. Dynamic text
      set("text-picker", (el) => el.actionButtons = [
        { action: "today", text: "Today" },
        { action: "clear", text: "Clear", getTextCallback: ({ picker: p }) => (!p.selectedStartDate ? "Clear" : "Clear Selection") },
        { action: "apply", text: "Apply", getTextCallback: ({ picker: p }) => {
          if (!p.selectedStartDate || !p.selectedEndDate) return "Apply";
          const days = Math.floor((p.selectedEndDate - p.selectedStartDate) / (1000 * 60 * 60 * 24)) + 1;
          return `Apply (${days} day${days !== 1 ? "s" : ""})`;
        } }
      ]);

      // 9. Dynamic css
      set("css-picker", (el) => {
        el.actionButtons = [
          { action: "today", text: "Today" },
          { action: "clear", text: "Clear", cssClass: "clear-button", getClassCallback: ({ picker: p }) => {
            const c = ["clear-button"]; if (p.selectedStartDate || p.selectedEndDate) c.push("danger"); return c;
          } },
          { action: "apply", text: "Apply", getClassCallback: ({ picker: p }) => (p.selectedStartDate && p.selectedEndDate ? "apply-ready" : "apply-waiting") }
        ];
        el.customStylesCallback = applyReadyCss;
      });

      // 10. Dynamic tooltips
      set("tooltip-picker", (el) => el.actionButtons = [
        { action: "today", text: "Today", tooltip: "Jump to today", getTooltipCallback: () => `Set to ${new Date().toLocaleDateString()}` },
        { action: "clear", text: "Clear", tooltip: "Clear selection", getTooltipCallback: ({ picker: p }) => (!p.selectedStartDate && !p.selectedEndDate ? "No selection to clear" : "Clear the current date range") },
        { action: "apply", text: "Apply", getTooltipCallback: ({ picker: p }) => {
          if (!p.selectedStartDate || !p.selectedEndDate) return "Select both start and end dates";
          const days = Math.floor((p.selectedEndDate - p.selectedStartDate) / (1000 * 60 * 60 * 24)) + 1;
          return `Apply ${days}-day range`;
        } }
      ]);

      // 11. Combined priority
      set("priority-picker", (el) => {
        el.actionButtons = [
          { action: "today", text: "Today" },
          { action: "clear", text: "Clear All", cssClass: "base-clear", tooltip: "Static tooltip", isVisible: true, isDisabled: false,
            isVisibleCallback: ({ picker: p }) => p.selectedStartDate || p.selectedEndDate,
            isDisabledCallback: ({ picker: p }) => !p.selectedStartDate && !p.selectedEndDate,
            getTextCallback: ({ picker: p }) => (p.selectedStartDate || p.selectedEndDate ? "Clear Selection" : "Clear All"),
            getClassCallback: ({ picker: p }) => (p.selectedStartDate || p.selectedEndDate ? "danger" : "base-clear"),
            getTooltipCallback: ({ picker: p }) => (!p.selectedStartDate && !p.selectedEndDate ? "Nothing to clear" : "Remove current selection") },
          { action: "apply", text: "Apply",
            getTextCallback: ({ picker: p }) => {
              if (!p.selectedStartDate || !p.selectedEndDate) return "Apply";
              const days = Math.floor((p.selectedEndDate - p.selectedStartDate) / (1000 * 60 * 60 * 24)) + 1;
              return `Confirm ${days} Days`;
            },
            getClassCallback: ({ picker: p }) => (p.selectedStartDate && p.selectedEndDate ? "apply-ready" : "apply-waiting"),
            getTooltipCallback: ({ picker: p }) => (!p.selectedStartDate || !p.selectedEndDate ? "Complete the date range first" : "Confirm and close calendar"),
            isDisabledCallback: ({ picker: p }) => !p.selectedStartDate || !p.selectedEndDate }
        ];
        el.customStylesCallback = applyReadyCss;
      });

      // 12. Advanced custom actions
      set("advanced-picker", (el) => {
        el.actionButtons = [
          { action: "custom", text: "Last Business Week", tooltip: "Select Monday-Friday of last week", onClick: ({ picker: p }) => {
            const today = new Date(), dow = today.getDay();
            const lastMonday = new Date(today); lastMonday.setDate(today.getDate() - (dow === 0 ? 6 : dow + 6));
            const lastFriday = new Date(lastMonday); lastFriday.setDate(lastMonday.getDate() + 4);
            applyPreset(p, lastMonday, lastFriday);
          } },
          { action: "custom", text: "This Quarter", tooltip: "Select current fiscal quarter", onClick: ({ picker: p }) => {
            const now = new Date(), q = Math.floor(now.getMonth() / 3);
            applyPreset(p, new Date(now.getFullYear(), q * 3, 1), new Date(now.getFullYear(), q * 3 + 3, 0));
          } },
          { action: "custom", text: "Year to Date", tooltip: "From Jan 1 to today", onClick: ({ picker: p }) => {
            const today = new Date(); applyPreset(p, new Date(today.getFullYear(), 0, 1), today);
          } },
          { action: "custom", text: "Rolling 90 Days", cssClass: "rolling-period", onClick: ({ picker: p }) => {
            const end = new Date(), start = new Date(); start.setDate(end.getDate() - 89);
            applyPreset(p, start, end);
          } },
          { action: "clear", text: "Clear" },
          { action: "apply", text: "Apply" }
        ];
        el.customStylesCallback = () => `.rolling-period { background: #8b5cf6 !important; color: white !important; }`;
      });

      // 13. Icons
      set("icon-picker", (el) => {
        el.actionButtons = [
          { action: "today", text: '<i class="fa-solid fa-calendar-day"></i> Today', tooltip: "Jump to today" },
          { action: "clear", text: '<i class="fa-solid fa-circle-xmark"></i> Clear', cssClass: "danger-icon" },
          { action: "apply", text: '<i class="fa-solid fa-circle-check"></i> Apply', cssClass: "success-icon" }
        ];
        el.customStylesCallback = () => `
          @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css');
          .drp__action { display: inline-flex; align-items: center; gap: 0.375rem; }
          .success-icon { background: #10b981 !important; color: white !important; }
          .danger-icon { background: #ef4444 !important; color: white !important; }
        `;
      });
    });
  }
};

// ---------------------------------------------------------------------------
// ResponsiveDemo — mirrors examples-responsive.html: the "Open modal" buttons.
// ---------------------------------------------------------------------------
const ResponsiveDemo = {
  mounted() {
    this.el.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open]");
      if (btn) { const el = document.getElementById(btn.dataset.open); if (el) el.isOpen = true; }
    });
  }
};

// ---------------------------------------------------------------------------
// TimePickerDemo — mirrors examples-time-picker.html: wires each picker's output.
// ---------------------------------------------------------------------------
const TimePickerDemo = {
  mounted() {
    whenDefined(() => {
      const ids = ["t1", "t2", "t3", "t4", "d1", "d2", "d3", "d4", "c1", "c2", "c3", "c4", "c5", "w1", "w2", "w3", "w4", "w5", "p1", "p2", "p3", "p4", "p5"];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        const out = document.getElementById(`${id}-out`);
        if (el && out) el.addEventListener("date-select", (e) => {
          out.textContent = `value: ${el.value}  |  detail.date: ${e.detail.date}`;
        });
      });
    });
  }
};

export default {
  BasicDemo, ServerMonitor, SizesDemo, ThemingDemo, BaseVariablesDemo, BadgesTooltipsDemo, CustomRenderingDemo, ApiMethodsDemo, JavascriptInstantiationDemo, LoggingDemo, EventsDemo, ButtonsDemo, ResponsiveDemo, TimePickerDemo
};
