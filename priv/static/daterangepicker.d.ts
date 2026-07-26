import type { DateRange, DecoratedDate, DayMetadata, DayContext, BeforeSelectResult, ActionButton, LocaleStrings, SelectionContext, MonthChangeContext, BeforeMonthChangeResult, SummaryContext, UnifiedHeaderContext, MonthHeaderContext, LoaderTarget, LockAspect, SelectedTime, MonthDisplay } from './types';
export declare class WebDaterangepickerElement extends HTMLElement {
    private picker?;
    private inputElement?;
    private shadow;
    private _specialDates?;
    private _disabledDates?;
    private _getDateMetadataCallback?;
    private _badgeTooltipCallback?;
    private _dayTooltipCallback?;
    private _customStylesCallback?;
    private _renderDayCallback?;
    private _renderDayContentCallback?;
    private _beforeDateSelectCallback?;
    private _beforeMonthChangedCallback?;
    private _formatSummaryCallback?;
    private _getUnifiedHeaderCallback?;
    private _getMonthHeaderCallback?;
    private _dateMember?;
    private _badgeTextMember?;
    private _badgeClassMember?;
    private _dayClassMember?;
    private _badgeTooltipMember?;
    private _dayTooltipMember?;
    private _isDisabledMember?;
    private _actionButtons?;
    private _customStrings?;
    private _monthNames?;
    private _weekdayNames?;
    private _pendingReinit;
    private _mobileModalMqls;
    private _mobileModalListener;
    private _configuredPositioningMode;
    static get observedAttributes(): string[];
    constructor();
    private applyTransitionStyles;
    private applyInputSizeStyles;
    connectedCallback(): void;
    /**
     * Standard Custom Elements upgrade fix: if a consumer assigned to a
     * property setter (e.g. `el.actionButtons = [...]`) before the element
     * class was registered, that assignment created an own-property that now
     * shadows the class accessor. Re-running the assignment through the
     * accessor — after deleting the own-property — routes it through the
     * setter, populating the private backing field that `initializePicker`
     * is about to read.
     */
    private _liftPreUpgradeProperties;
    disconnectedCallback(): void;
    /**
     * Set up matchMedia listeners that auto-switch positioning-mode to 'modal'
     * when ANY configured viewport threshold matches, and back to the configured
     * mode when none do.
     *
     * Activated by:
     *   `mobile-modal-breakpoint`  — viewport width below this engages modal
     *                                (e.g., "640px" → `(max-width: 640px)`).
     *   `mobile-modal-min-height`  — viewport height below this engages modal
     *                                (e.g., "500px" → `(max-height: 500px)`).
     *
     * Either attribute alone works; both together OR their results.
     * Only auto-switches when the configured mode is 'floating' — pickers with
     * `inline` or already-`modal` configurations are left alone.
     */
    private setupMobileModalListener;
    private teardownMobileModalListener;
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    private render;
    private initializePicker;
    /**
     * Apply a single-key option change in place. Falls back to a deferred full
     * reinit only for genuinely structural changes (visibleMonthsCount,
     * positioningMode, etc. — caught by `updateOptions` returning false).
     *
     * The microtask defer batches consecutive sets of multiple unrelated keys
     * into one rebuild when a structural change does occur.
     */
    private applyOptionUpdate;
    /**
     * Schedule a deferred re-initialization of the picker.
     * Used as the fallback when a structural change makes a surgical update
     * impossible. Microtask-batched so back-to-back assignments rebuild once.
     */
    private scheduleReinit;
    private handleDateSelect;
    show(): void;
    hide(): void;
    toggle(): void;
    clearSelection(): void;
    showMessage(content: string, type?: 'error' | 'warning' | 'info' | 'success', autoHide?: number): void;
    hideMessage(): void;
    toggleMessage(content?: string, type?: 'error' | 'warning' | 'info' | 'success', autoHide?: number): void;
    /**
     * Write custom HTML into the summary block. Pins the content until the next selection
     * change (survives hover preview), mirroring showMessage(). Use for async-derived summaries.
     */
    showSummary(content: string): void;
    /** Drop any summary override and re-derive the summary from current selection state. */
    hideSummary(): void;
    /** Re-run summary derivation now (e.g. after async data arrived). Respects an active override. */
    refreshSummary(): void;
    /** Show a loader spinner. target: 'calendar' (default, full overlay) | 'message' | 'summary' (in-block). */
    showLoader(target?: LoaderTarget): void;
    /** Hide the loader for the given target (default 'calendar'). */
    hideLoader(target?: LoaderTarget): void;
    /** Toggle the loader for the given target (default 'calendar'). */
    toggleLoader(target?: LoaderTarget): void;
    /**
     * Freeze user interaction. With no argument, locks every aspect (a full read-only
     * lock — e.g. after a server confirmation). Pass an aspect or aspect array to freeze
     * only part of it, e.g. `lock(['selection', 'actions'])` to lock the range and buttons
     * while leaving month navigation (`<` / `>`) live. Aspects: 'selection' | 'navigation'
     * | 'actions' | 'open'. The programmatic API is not affected — only the end user is.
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
    getInputValue(): string;
    setInputValue(value: string): void;
    /** @deprecated Use the `monthNames` property setter instead. */
    setMonthNames(monthNames: string[]): void;
    setRollingItemAlignment(alignment: 'flex-start' | 'center' | 'flex-end'): void;
    get selectionMode(): 'single' | 'range';
    set selectionMode(value: 'single' | 'range');
    get dateFormatMask(): string;
    set dateFormatMask(value: string);
    get value(): string;
    set value(val: string);
    get disabled(): boolean;
    set disabled(value: boolean);
    /**
     * Full read-only lock, reflected to the `readonly` attribute. `true` locks every
     * aspect; `false` releases the whole lock. For partial locks (e.g. keep `<` / `>`
     * live) use `lock(['selection', 'actions'])` instead. Reads back `true` only when
     * every aspect is locked.
     */
    get readonly(): boolean;
    set readonly(value: boolean);
    get weekStartDay(): 'auto' | 0 | 1 | 2 | 3 | 4 | 5 | 6;
    set weekStartDay(value: 'auto' | 0 | 1 | 2 | 3 | 4 | 5 | 6);
    get minDate(): string | undefined;
    set minDate(value: string | undefined);
    get maxDate(): string | undefined;
    set maxDate(value: string | undefined);
    get disabledWeekdays(): number[] | undefined;
    set disabledWeekdays(value: number[] | undefined);
    get enableTransitions(): boolean;
    set enableTransitions(value: boolean);
    get inputSize(): string;
    set inputSize(value: string);
    get pickerMode(): 'date' | 'time' | 'datetime';
    set pickerMode(value: 'date' | 'time' | 'datetime');
    get timeFormatMask(): string;
    set timeFormatMask(value: string);
    get displayTimeFormatMask(): string | undefined;
    set displayTimeFormatMask(value: string | undefined);
    get timeStep(): number;
    set timeStep(value: number);
    get hourCycle(): 'h12' | 'h24' | undefined;
    set hourCycle(value: 'h12' | 'h24' | undefined);
    get isSecondsShown(): boolean | undefined;
    set isSecondsShown(value: boolean | undefined);
    get isNowButtonShown(): boolean | undefined;
    set isNowButtonShown(value: boolean | undefined);
    get timeDisplay(): 'rolls' | 'clock' | 'wheel' | 'compact';
    set timeDisplay(value: 'rolls' | 'clock' | 'wheel' | 'compact');
    get specialDates(): DecoratedDate[] | undefined;
    set specialDates(value: DecoratedDate[] | undefined);
    get disabledDates(): (Date | string)[] | undefined;
    set disabledDates(value: (Date | string)[] | undefined);
    get getDateMetadataCallback(): ((ctx: DayContext) => DayMetadata | null) | undefined;
    set getDateMetadataCallback(value: ((ctx: DayContext) => DayMetadata | null) | undefined);
    get badgeTooltipCallback(): ((data: DayContext) => string | null) | undefined;
    set badgeTooltipCallback(value: ((data: DayContext) => string | null) | undefined);
    get dayTooltipCallback(): ((data: DayContext) => string | null) | undefined;
    set dayTooltipCallback(value: ((data: DayContext) => string | null) | undefined);
    get customStylesCallback(): (() => string) | undefined;
    set customStylesCallback(value: (() => string) | undefined);
    get renderDayCallback(): ((data: DayContext) => HTMLElement | string | null) | undefined;
    set renderDayCallback(value: ((data: DayContext) => HTMLElement | string | null) | undefined);
    get renderDayContentCallback(): ((data: DayContext) => HTMLElement | string | null) | undefined;
    set renderDayContentCallback(value: ((data: DayContext) => HTMLElement | string | null) | undefined);
    get beforeDateSelectCallback(): ((ctx: SelectionContext) => Promise<BeforeSelectResult> | BeforeSelectResult) | undefined;
    set beforeDateSelectCallback(value: ((ctx: SelectionContext) => Promise<BeforeSelectResult> | BeforeSelectResult) | undefined);
    get beforeMonthChangedCallback(): ((context: MonthChangeContext) => Promise<BeforeMonthChangeResult> | BeforeMonthChangeResult) | undefined;
    set beforeMonthChangedCallback(value: ((context: MonthChangeContext) => Promise<BeforeMonthChangeResult> | BeforeMonthChangeResult) | undefined);
    get formatSummaryCallback(): ((data: SummaryContext) => string) | undefined;
    set formatSummaryCallback(value: ((data: SummaryContext) => string) | undefined);
    get getUnifiedHeaderCallback(): ((data: UnifiedHeaderContext) => string) | undefined;
    set getUnifiedHeaderCallback(value: ((data: UnifiedHeaderContext) => string) | undefined);
    get getMonthHeaderCallback(): ((data: MonthHeaderContext) => string) | undefined;
    set getMonthHeaderCallback(value: ((data: MonthHeaderContext) => string) | undefined);
    get dateMember(): string | undefined;
    set dateMember(value: string | undefined);
    get badgeTextMember(): string | undefined;
    set badgeTextMember(value: string | undefined);
    get badgeClassMember(): string | undefined;
    set badgeClassMember(value: string | undefined);
    get dayClassMember(): string | undefined;
    set dayClassMember(value: string | undefined);
    get badgeTooltipMember(): string | undefined;
    set badgeTooltipMember(value: string | undefined);
    get dayTooltipMember(): string | undefined;
    set dayTooltipMember(value: string | undefined);
    get isDisabledMember(): string | undefined;
    set isDisabledMember(value: string | undefined);
    get actionButtons(): ActionButton[] | undefined;
    set actionButtons(value: ActionButton[] | undefined);
    get customStrings(): Partial<LocaleStrings> | undefined;
    set customStrings(value: Partial<LocaleStrings> | undefined);
    get monthNames(): string[] | undefined;
    set monthNames(value: string[] | undefined);
    get weekdayNames(): string[] | undefined;
    set weekdayNames(value: string[] | undefined);
    get selectedRanges(): DateRange[];
    set selectedRanges(ranges: DateRange[]);
    get selectedDates(): Date[];
    set selectedDates(dates: Date[]);
    get selectedDate(): Date | null;
    set selectedDate(date: Date | null);
    /** Committed range start (read-only; set a range via `selectedRanges`). */
    get selectedStartDate(): Date | null;
    /** Committed range end (read-only; set a range via `selectedRanges`). */
    get selectedEndDate(): Date | null;
    get selectedTime(): SelectedTime | null;
    set selectedTime(time: SelectedTime | null);
    /** Composed date+time; the setter accepts a Date or ISO string and splits it. */
    get selectedDatetime(): Date | null;
    set selectedDatetime(value: Date | string | null);
    get visibleMonths(): MonthDisplay[];
    get visibleMonthDates(): Date[];
    get visibleDateRange(): {
        start: Date;
        end: Date;
    } | null;
    /** The picker's notion of "today", normalized to 00:00 local. */
    get today(): Date;
    get isOpen(): boolean;
    set isOpen(value: boolean);
}
