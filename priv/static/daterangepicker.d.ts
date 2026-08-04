/**
 * `<web-daterangepicker>` — the custom element, now built on
 * `@keenmate/web-components-core` (`BlissElement`).
 *
 * All the custom-element plumbing that used to live here by hand — the
 * `ATTRIBUTE_TABLE`, `observedAttributes`, `attributeChangedCallback`, the
 * `AttrParser` helpers, `DUAL_PATH_KEYS`, the microtask reinit batcher, and the
 * ~35 property/callback getters/setters — is now declared ONCE as a core input
 * table (`static inputs`) plus an event table (`static events`). Core owns
 * parsing, validation, reactivity coalescing, reflection, pre-upgrade lifting,
 * and the managed `on<Name>` handler properties. This file keeps only what is
 * genuinely daterangepicker-specific: the bridge from the merged `config` to the
 * real calendar engine (`DateRangePicker` in `date-picker.ts`), the input-element
 * shell, the mobile-modal matchMedia auto-engage, and the imperative API.
 *
 * Reactivity is declared per input via `on:`, derived from the engine's own
 * `updateOptions()` STRUCTURAL_KEYS:
 *   - `reinit`  — structural (selectionMode, positioningMode, layout, pickerMode…)
 *                 → rebuild the picker.
 *   - `update`  — everything the engine can patch in place → `updateOptions()`.
 * A mixed batch runs `reinit()` only (the rebuild absorbs the update keys).
 */
import { BlissElement, type InputDef } from '@keenmate/web-components-core';
import { DateRangePicker } from './date-picker';
import type { DateRange, LoaderTarget, LockAspect, SelectEventDetail, CustomActionEventDetail, SelectedTime, MonthDisplay } from './types';
type DrpEvents = {
    'date-select': SelectEventDetail;
    change: SelectEventDetail;
    'custom-action': CustomActionEventDetail;
};
export declare class WebDaterangepickerElement extends BlissElement<DrpEvents> {
    #private;
    static formAssociated: boolean;
    protected static inputs: readonly InputDef<unknown>[];
    protected static events: readonly [{
        readonly name: "date-select";
        readonly description: "A date/range/time was selected (or applied). `detail` carries the date(s)/range(s), the formatted value, and — depending on disabled-dates-handling — enabled/disabled/split breakdowns.";
    }, {
        readonly name: "change";
        readonly description: "Fires alongside `date-select` for form-style change wiring; same detail.";
    }, {
        readonly name: "custom-action";
        readonly description: "A custom action button was clicked. `detail.data` is the button’s data-* map; `detail.picker` is the picker instance.";
    }];
    onDateSelect: ((e: CustomEvent<SelectEventDetail>) => void) | null;
    onChange: ((e: CustomEvent<SelectEventDetail>) => void) | null;
    onCustomAction: ((e: CustomEvent<CustomActionEventDetail>) => void) | null;
    constructor();
    /** Structural change (or first connect): rebuild the picker. */
    protected reinit(): void;
    /** Cosmetic change: element-level side effects, then patch the picker in place. */
    protected update(partial: Record<string, unknown>): void;
    /** Activate: ensure the picker exists (a DOM move destroyed it in disconnect()). */
    protected connect(): void;
    /** Deactivate: tear the picker down (rebuilt on the next connect). */
    protected disconnect(): void;
    /** Form reset: clear the selection and the submitted value with the form. */
    formResetCallback(): void;
    /** Open the calendar (floating/modal modes). */
    show(): void;
    /** Close the calendar (floating/modal modes). */
    hide(): void;
    /** Toggle the calendar open/closed. */
    toggle(): void;
    /** Clear the current selection and reset the input. */
    clearSelection(): void;
    /** Show an inline message; `autoHide` (ms) dismisses it automatically. */
    showMessage(content: string, type?: 'error' | 'warning' | 'info' | 'success', autoHide?: number): void;
    /** Hide the current inline message. */
    hideMessage(): void;
    /** Toggle the inline message on/off. */
    toggleMessage(content?: string, type?: 'error' | 'warning' | 'info' | 'success', autoHide?: number): void;
    /** Write custom HTML into the summary block (pins until the next selection change). */
    showSummary(content: string): void;
    /** Drop any summary override and re-derive from selection state. */
    hideSummary(): void;
    /** Re-run summary derivation now (respects an active override). */
    refreshSummary(): void;
    /** Show a loader overlay. `target`: `calendar` (default) | `message` | `summary`. */
    showLoader(target?: LoaderTarget): void;
    /** Hide the loader for the given target (default `calendar`). */
    hideLoader(target?: LoaderTarget): void;
    /** Toggle the loader for the given target (default `calendar`). */
    toggleLoader(target?: LoaderTarget): void;
    /**
     * Freeze user interaction. No argument locks every aspect (full read-only lock);
     * pass an aspect or array to freeze only part (`'selection' | 'navigation' |
     * 'actions' | 'open'`). The programmatic API is unaffected.
     */
    lock(aspects?: LockAspect | LockAspect[]): void;
    /** Release the given aspect(s), or the whole lock when called with no argument. */
    unlock(aspects?: LockAspect | LockAspect[]): void;
    /** Toggle the given aspect(s), or the whole lock when called with no argument. */
    toggleLock(aspects?: LockAspect | LockAspect[]): void;
    /** True when the given aspect is currently locked. */
    isAspectLocked(aspect: LockAspect): boolean;
    /** The currently locked aspects (read-only snapshot). */
    get lockedAspects(): LockAspect[];
    /** The current text in the input (floating/modal modes); `''` when there is no input. */
    getInputValue(): string;
    /** Set the input text and reflect it to the `value` attribute. */
    setInputValue(value: string): void;
    /**
     * Set custom month names.
     * @deprecated Assign the `monthNames` property instead.
     */
    setMonthNames(monthNames: string[]): void;
    /** Align items within the rolling year/month selector (`flex-start` | `center` | `flex-end`). */
    setRollingItemAlignment(alignment: 'flex-start' | 'center' | 'flex-end'): void;
    /** Text value of the input. */
    get value(): string;
    set value(val: string);
    /**
     * Full read-only lock, reflected to the `readonly` attribute. Reads back `true`
     * only when every aspect is locked. For partial locks use `lock([...])`.
     */
    get readonly(): boolean;
    set readonly(value: boolean);
    /** Committed ranges (range mode). Assigning replaces the selection. */
    get selectedRanges(): DateRange[];
    set selectedRanges(ranges: DateRange[]);
    /** Committed dates (multiple mode). Assigning replaces the selection. */
    get selectedDates(): Date[];
    set selectedDates(dates: Date[]);
    /** Committed date (single mode). Assigning replaces the selection. */
    get selectedDate(): Date | null;
    set selectedDate(date: Date | null);
    /** Committed range start (read-only; set a range via `selectedRanges`). */
    get selectedStartDate(): Date | null;
    /** Committed range end (read-only; set a range via `selectedRanges`). */
    get selectedEndDate(): Date | null;
    /** Selected time (time/datetime modes). */
    get selectedTime(): SelectedTime | null;
    set selectedTime(time: SelectedTime | null);
    /** Composed date+time; the setter accepts a Date or ISO string and splits it. */
    get selectedDatetime(): Date | null;
    set selectedDatetime(value: Date | string | null);
    /** Descriptor for each visible month column (read-only). */
    get visibleMonths(): MonthDisplay[];
    /** Anchor date (first-of-month) for each visible column (read-only). */
    get visibleMonthDates(): Date[];
    /** The overall date span currently rendered across all columns (read-only). */
    get visibleDateRange(): {
        start: Date;
        end: Date;
    } | null;
    /** The picker's notion of "today", normalized to 00:00 local. */
    get today(): Date;
    /** Whether the calendar is currently open. Assigning opens/closes it. */
    get isOpen(): boolean;
    set isOpen(value: boolean);
    /**
     * The live `DateRangePicker` engine instance this element wraps (or `undefined`
     * before first connect / while detached). An escape hatch for advanced use —
     * the engine is also a public export — and the same white-box hook the old
     * `private picker` field exposed. Prefer the element's own methods/properties
     * where they exist.
     */
    get picker(): DateRangePicker | undefined;
}
export {};
