# Theming

The date-range picker is styled entirely through **CSS custom properties**.
Nothing about theming is specific to this Elixir wrapper — you set the same
variables you would with the raw web component — but this guide frames it for a
Phoenix app: where the CSS goes, and how the variables reach
`<.web_daterangepicker>`.

For the exhaustive list of every variable, see the upstream
[theming reference](https://github.com/keenmate/web-daterangepicker/blob/main/docs/theming.md)
and the interactive [KeenMate Theme Designer](https://theme-designer.keenmate.dev).

## The two-tier variable cascade

Every visible color, size, and effect is exposed as a `--drp-*` variable, and
**each `--drp-*` variable is defined as `var(--base-*, <fallback>)`**. For example,
straight from the bundled `daterangepicker.css`:

```css
--drp-accent-color:  var(--base-accent-color, #3b82f6);
--drp-text-primary:  var(--base-text-color-1, light-dark(#111827, #f5f5f5));
--drp-input-bg:      var(--base-input-bg, var(--drp-dropdown-bg, light-dark(#ffffff, #1a1a1a)));
--drp-border-color:  var(--base-border-color, light-dark(#e5e7eb, #3a3a3a));
```

That gives two layers you can theme at:

| Layer | Prefix | Who provides it | Effect |
|-------|--------|-----------------|--------|
| **Base / design tokens** | `--base-*` | You, or a design system that fills them in (pure-admin) | Shared across *all* KeenMate components at once |
| **Component tokens** | `--drp-*` | This component | Affects only the date-range picker |

The `--base-*` layer is the components' own cross-component token **contract** —
it predates pure-admin. It was introduced first simply because a shared base
layer was convenient; pure-admin came later and populates exactly these tokens,
which is why adopting pure-admin themes the picker "for free." You can provide
the `--base-*` values yourself (Scenario B) and get the same benefit without
pure-admin.

Because `--drp-*` falls back to a hardcoded default (with `light-dark()` for
automatic light/dark), the component **works out of the box with no variables
defined at all**. Define `--base-*` and it inherits your design system; override
`--drp-*` and you tweak just the picker.

> **Shadow DOM is not a barrier.** The component renders into a shadow root, but
> CSS custom properties inherit *through* the shadow boundary. A `--drp-accent-color`
> set on `:root`, on `web-daterangepicker`, or inline on the element all reach the
> internals. You never need `::part()` for color/size theming.

### Where the CSS lives in a Phoenix app

On a standard esbuild app, put theme rules in `assets/css/app.css` **after** the
component's stylesheet import:

```css
@import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.css";

:root {
  --base-accent-color: #7c3aed;   /* affects every KeenMate component */
}

web-daterangepicker {
  --drp-border-radius: 0.5rem;     /* affects only date-range pickers */
}
```

Per-instance, use the forwarded `class` and `style` attributes on the component:

```heex
<.web_daterangepicker id="stay" class="compact" style="--drp-rem: 8px;" selection_mode="range" />
```

(`class`, `style`, and any `data-*` attribute pass straight through to the
`<web-daterangepicker>` element — see
`Keenmate.WebDaterangepicker.Components.web_daterangepicker/1`.)

> The component injects its own styles into its Shadow DOM, so importing
> `daterangepicker.css` is only strictly required for `positioning_mode="inline"`
> (which renders in light DOM) and for overriding the theme variables at document
> level. Importing it is harmless and recommended.

---

## Scenario A — with pure-admin

pure-admin populates the `--base-*` token contract (colors, text scale, input
sizes, dark-mode surfaces) at `:root`. The components were already reading those
tokens — every `--drp-*` variable is `var(--base-*, …)` — so when pure-admin
supplies them, **the picker themes itself to match with zero component-specific
configuration** — same accent, same borders, same dark palette. It worked "for
free" precisely because the `--base-*` layer existed first and pure-admin filled
it in.

Load pure-admin's stylesheet, then the component's, then you're done:

```css
/* assets/css/app.css */
@import "pure-admin/dist/pure-admin.css";                                      /* defines --base-* */
@import "../../deps/keen_web_daterangepicker/priv/static/daterangepicker.css"; /* --drp-* read them */
```

One alignment knob worth setting: pure-admin scales from `html { font-size: 10px }`,
and the component's proportional unit is `--drp-rem` (default `10px`). Point it at
`rem` so the two scale together:

```css
web-daterangepicker { --drp-rem: 1rem; }
```

**Dark mode comes for free.** pure-admin toggles dark via a `data-bs-theme="dark"`
(or `data-theme="dark"`) attribute on an ancestor; the picker honors that same
signal (see [Dark mode](#dark-mode) below), so flipping pure-admin's theme flips
the picker too. You do not wire up anything.

---

## Scenario B — with other KeenMate components, without pure-admin

If you use several KeenMate components (multiselect, date-range picker, …) but
not pure-admin, define the `--base-*` layer **yourself, once**, as your single
source of truth. Every component reads it:

```css
/* assets/css/app.css — your design tokens */
:root {
  --base-accent-color:  #3b82f6;
  --base-main-bg:       light-dark(#ffffff, #1a1a1a);
  --base-hover-bg:      light-dark(#f3f4f6, #262626);
  --base-text-color-1:  light-dark(#111827, #f5f5f5);
  --base-border-color:  light-dark(#e5e7eb, #3a3a3a);
}
```

Change `--base-accent-color` once and the date-range picker (`--drp-accent-color`),
the multiselect (`--ms-accent-color`), and every other component update together.
The **Tier-1** names are aligned across components so the mapping is predictable:

| Purpose | Base token | daterangepicker | multiselect |
|---------|-----------|-----------------|-------------|
| Brand / accent | `--base-accent-color` | `--drp-accent-color` | `--ms-accent-color` |
| Background | `--base-main-bg` | `--drp-primary-bg` | `--ms-primary-bg` |
| Text | `--base-text-color-1` | `--drp-text-primary` | `--ms-text-color-1` |
| Border | `--base-border-color` | `--drp-border-color` | `--ms-border-color` |

This *is* the base-layer contract in its original form — a shared token set you
own. pure-admin is simply one ready-made provider of it; Scenario B is "bring
your own base layer" and predates the pure-admin option.

---

## Scenario C — standalone / just the date-range picker

No `--base-*` tokens, no other components. The component's built-in fallbacks —
each with `light-dark()` — already give a working light **and** dark theme, so
you can ship with nothing at all.

To restyle only the picker, override `--drp-*` directly. Scope it to the element
selector so it can't leak into other components:

```css
web-daterangepicker {
  --drp-accent-color:   #10b981;   /* emerald — selected range, today marker */
  --drp-border-radius:  0.5rem;
  --drp-input-bg:       #f8fafc;
}
```

…or to a single instance from HEEx:

```heex
<.web_daterangepicker
  id="stay"
  selection_mode="range"
  style="--drp-accent-color:#e11d48; --drp-border-radius:9999px;"
/>
```

Because these are `--drp-*` (not `--base-*`), nothing else on the page is affected.

---

## Sizing

`--drp-rem` is the proportional base unit (default `10px`); most sizes are
`calc(N * var(--drp-rem))`. Scale the whole component with one variable:

```css
web-daterangepicker.compact { --drp-rem: 8px;  }   /*  80% */
web-daterangepicker         { --drp-rem: 10px; }   /* 100% (default) */
web-daterangepicker.large   { --drp-rem: 12px; }   /* 120% */
```

```heex
<.web_daterangepicker id="c" class="compact" selection_mode="range" />
```

The five input-height variants (`input_size="xs".."xl"`) read
`--base-input-size-*-height`, so setting them at the base layer keeps input
heights consistent across all KeenMate components:

```css
:root { --base-input-size-md-height: 4.0; }   /* 40px at --drp-rem: 10px */
```

### Modal width tiers

In `positioning_mode="modal"` the overlay's outer width adapts to the viewport by
picking from four variables (breakpoints 480 / 768 / 1200, the same scale as the
Responsive Sizing demo's `--drp-rem`):

```css
web-daterangepicker {
  --drp-modal-width-xs: calc(100vw - 2 * 16px);  /* ≤ 480px  */
  --drp-modal-width-sm: calc(100vw - 2 * 16px);  /* 481–768  */
  --drp-modal-width-md: 900px;                    /* 769–1200 */
  --drp-modal-width-lg: 1100px;                   /* ≥ 1201   */
}
```

The breakpoints themselves are hardcoded in the component's `modal.css` (CSS media
queries can't read custom properties) — only the widths inside each rule are
variable-driven.

## Dark mode

The component honors **five** dark-mode signals — pick whichever your app already
uses; you don't wire up all of them:

| Signal | Set by | Example |
|--------|--------|---------|
| OS preference + page `color-scheme` | You | `html { color-scheme: light dark }` |
| Page `color-scheme: dark` | You | `body { color-scheme: dark }` |
| Framework `data-*` on an ancestor | Bootstrap, pure-admin | `<html data-bs-theme="dark">` / `<div data-theme="dark">` |
| Framework class on an ancestor | Tailwind, custom | `<html class="dark">` |
| Per-instance attribute on the host | You | `<.web_daterangepicker data-theme="dark" … />` |

Precedence (highest wins): per-instance → framework ancestor → page `color-scheme`.
To force one widget light on an otherwise-dark page, set `data-theme="light"` on it:

```heex
<.web_daterangepicker id="always-light" data-theme="light" selection_mode="range" />
```

## The unlayered-reset footgun

The component's internal CSS uses named cascade layers
(`@layer variables, component, overrides;`). A global reset like
`* { margin: 0; padding: 0 }` (Bootstrap reboot, Tailwind preflight) is
**unlayered**, so it beats every *layered* rule inside the component and can break
its spacing even though your variables resolved correctly. Wrap your reset in its
own layer so the component's defaults can win:

```css
@layer reset { * { margin: 0; padding: 0; box-sizing: border-box; } }
```

Variables-first theming (`--drp-*` / `--base-*`) covers ~95% of customization;
cascade layers are the escape hatch for the rest.
