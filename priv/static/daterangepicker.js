var Qa = Object.defineProperty;
var Nn = (e) => {
  throw TypeError(e);
};
var Za = (e, n, t) => n in e ? Qa(e, n, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[n] = t;
var M = (e, n, t) => Za(e, typeof n != "symbol" ? n + "" : n, t), Wt = (e, n, t) => n.has(e) || Nn("Cannot " + t);
var b = (e, n, t) => (Wt(e, n, "read from private field"), t ? t.call(e) : n.get(e)), B = (e, n, t) => n.has(e) ? Nn("Cannot add the same private member more than once") : n instanceof WeakSet ? n.add(e) : n.set(e, t), F = (e, n, t, a) => (Wt(e, n, "write to private field"), a ? a.call(e, t) : n.set(e, t), t), R = (e, n, t) => (Wt(e, n, "access private method"), t);
function te(e, n = {}) {
  const t = new Set(e), a = n.shouldNullOnInvalid ? null : n.default ?? null;
  return {
    values: e,
    fromAttribute(o) {
      return o === null ? n.default ?? a : t.has(o) ? o : a;
    },
    validate(o) {
      return typeof o == "string" && t.has(o);
    },
    toAttribute(o) {
      return o == null ? null : String(o);
    }
  };
}
function Je(e = {}) {
  const n = (a) => (e.min == null || a >= e.min) && (e.max == null || a <= e.max), t = e.default;
  return {
    fromAttribute(a) {
      if (a === null)
        return t;
      const o = Number.parseInt(a, 10);
      return Number.isNaN(o) || !n(o) ? t : o;
    },
    validate(a) {
      return typeof a == "number" && Number.isInteger(a) && n(a);
    },
    toAttribute(a) {
      return a == null ? null : String(a);
    }
  };
}
function Y(e = {}) {
  const n = e.isNullable === !0, t = e.default ?? (n ? null : ""), a = (o) => e.shouldTrim ? o.trim() : o;
  return {
    fromAttribute(o) {
      if (o === null)
        return t;
      const r = a(o);
      return !e.isEmptyAllowed && r === "" ? t : r;
    },
    validate(o) {
      return o === null ? n : typeof o == "string" && (e.isEmptyAllowed === !0 || o !== "");
    },
    toAttribute(o) {
      return o == null ? null : String(o);
    }
  };
}
const eo = /* @__PURE__ */ new Set(["", "true", "1", "yes", "on"]), to = /* @__PURE__ */ new Set(["false", "0", "no", "off"]);
function W(e = "presence") {
  const n = (t) => {
    const a = t.trim().toLowerCase();
    return eo.has(a) ? !0 : to.has(a) ? !1 : null;
  };
  return {
    fromAttribute(t) {
      switch (e) {
        case "presence":
          return t !== null;
        case "default-true":
          return t === null ? !0 : n(t) ?? !0;
        case "default-false":
          return t === null ? !1 : n(t) ?? !1;
        case "tristate":
          return t === null ? null : n(t);
      }
    },
    validate(t) {
      return e === "tristate" ? t === !0 || t === !1 || t === null : typeof t == "boolean";
    },
    toAttribute(t) {
      return e === "presence" ? t ? "" : null : t == null ? null : String(t);
    }
  };
}
function no(e = {}) {
  const n = e.default;
  return {
    fromAttribute(t) {
      if (t === null || t.trim() === "")
        return n;
      let a;
      try {
        a = JSON.parse(t);
      } catch {
        return n;
      }
      return e.validate && !e.validate(a) ? n : a;
    },
    validate: e.validate,
    toAttribute(t) {
      return t == null ? null : JSON.stringify(t);
    }
  };
}
function ao(e = {}) {
  const n = e.default ?? [], t = (a) => Array.isArray(a) && (!e.validateItem || a.every(e.validateItem));
  return {
    fromAttribute(a) {
      if (a === null || a.trim() === "")
        return n;
      let o;
      try {
        o = JSON.parse(a);
      } catch {
        return n;
      }
      return t(o) ? o : n;
    },
    validate: t,
    toAttribute(a) {
      return Array.isArray(a) ? JSON.stringify(a) : null;
    }
  };
}
function oo(e = {}) {
  const n = e.default, t = (a) => typeof a == "object" && a !== null && !Array.isArray(a) && (!e.validate || e.validate(a));
  return {
    fromAttribute(a) {
      if (a === null || a.trim() === "")
        return n;
      let o;
      try {
        o = JSON.parse(a);
      } catch {
        return n;
      }
      return t(o) ? o : n;
    },
    validate: t,
    toAttribute(a) {
      return a == null ? null : JSON.stringify(a);
    }
  };
}
function zt(e, n = {}) {
  return {
    fromAttribute(t) {
      return e(t);
    },
    validate: n.validate,
    toAttribute: n.toAttribute
  };
}
function ro() {
  return {
    validate(e) {
      return e == null || typeof e == "function";
    }
  };
}
function io(e, n, t) {
  const a = e.converter, o = a != null && a.fromAttribute ? a.fromAttribute(n, t, e.attribute ?? e.configKey) : n ?? e.default;
  return { configKey: e.configKey, field: e.field, value: o, on: e.on ?? "update" };
}
function so(e, n) {
  const t = e.converter;
  return t != null && t.validate && !t.validate(n) ? null : { configKey: e.configKey, field: e.field, value: n, on: e.on ?? "update" };
}
function lo() {
  const e = /* @__PURE__ */ new Set();
  let n = !1;
  const t = () => {
    n = !1;
    const a = [...e];
    e.clear();
    for (const o of a)
      o();
  };
  return {
    schedule(a) {
      e.add(a), n || (n = !0, queueMicrotask(t));
    },
    flush() {
      if (e.size === 0)
        return;
      n = !1;
      const a = [...e];
      e.clear();
      for (const o of a)
        o();
    },
    cancel() {
      e.clear(), n = !1;
    }
  };
}
const St = /* @__PURE__ */ new Map();
function co(e, n) {
  let t = St.get(e);
  t || St.set(e, t = /* @__PURE__ */ new Set()), t.add(n);
}
function uo(e, n) {
  var t;
  (t = St.get(e)) == null || t.delete(n);
}
function ho(e) {
  return Array.from(St.get(e) ?? []);
}
const la = /* @__PURE__ */ new Map();
function po(e, n) {
  la.set(e.toLowerCase(), n);
}
function go(e) {
  return la.get(e.toLowerCase());
}
function mo(e, n, t, a = {}) {
  return e.dispatchEvent(new CustomEvent(n, {
    detail: t,
    bubbles: a.bubbles ?? !0,
    composed: a.composed ?? !0,
    cancelable: a.cancelable ?? !1
  }));
}
function fo(e) {
  return e.split(/[-_]/).filter(Boolean).map((n) => n[0].toUpperCase() + n.slice(1)).join("");
}
function vo(e) {
  return `on${fo(e)}`;
}
function bo(e) {
  return e ? e.map((n) => {
    const t = typeof n == "string" ? { name: n } : n, a = t.property === !1 ? null : t.property ?? vo(t.name);
    return { name: t.name, property: a, bubbles: t.bubbles, composed: t.composed, cancelable: t.cancelable };
  }) : [];
}
const yo = typeof HTMLElement < "u" ? HTMLElement : class {
}, zn = /* @__PURE__ */ new WeakSet();
let _o = 0;
const wo = { trace() {
}, debug() {
}, info() {
}, warn() {
}, error() {
} }, Do = new Proxy({}, { get: () => wo });
var me, ut, He, ht, Ce, pt, $t, Ee, fe, Ie, Oe, Fe, Be, Ye, Nt, se, Ve, z, da, ca, ua, Z, ha, pa, Zt, en, Ze, tn, ga;
class Qt extends yo {
  constructor() {
    super();
    B(this, z);
    B(this, me, {});
    B(this, ut, /* @__PURE__ */ new Map());
    B(this, He, /* @__PURE__ */ new Map());
    B(this, ht, /* @__PURE__ */ new Map());
    /** Live handler currently bound via each managed `on<Name>` property, keyed by event name. */
    B(this, Ce, /* @__PURE__ */ new Map());
    B(this, pt, lo());
    B(this, $t, () => R(this, z, tn).call(this));
    B(this, Ee, null);
    B(this, fe, !1);
    B(this, Ie, []);
    B(this, Oe, !1);
    /**
     * configKeys that carried a value assigned BEFORE the element was upgraded
     * (`el.foo = …` before its class was defined). The browser fires the initial
     * `attributeChangedCallback`s AFTER the constructor, so without this an initial
     * attribute would clobber that lifted property. We let the pre-upgrade property
     * win over the *initial* attribute (the conventional lazy-property-upgrade
     * guarantee); post-connect attribute changes react normally. Cleared on first
     * connect.
     */
    B(this, Fe, null);
    B(this, Be, !1);
    B(this, Ye);
    B(this, Nt);
    B(this, se);
    B(this, Ve);
    const t = this.constructor, a = t.inputs ?? [], o = bo(t.events);
    R(this, z, ua).call(this, a, o);
    for (const r of a)
      b(this, ut).set(r.configKey, r), r.attribute && b(this, He).set(r.attribute, r);
    for (const r of o)
      b(this, ht).set(r.name, r);
    R(this, z, da).call(this, a), R(this, z, ha).call(this, a), R(this, z, pa).call(this, o);
  }
  static get observedAttributes() {
    return (this.inputs ?? []).filter((t) => t.attribute).map((t) => t.attribute);
  }
  // ── lifecycle ──────────────────────────────────────────────────────────
  attributeChangedCallback(t, a, o) {
    var s;
    if (b(this, Be))
      return;
    const r = b(this, He).get(t);
    if (!r || !b(this, Oe) && ((s = b(this, Fe)) != null && s.has(r.configKey)))
      return;
    let i;
    try {
      i = io(r, o, this);
    } catch (l) {
      R(this, z, Z).call(this, `converter for "${r.configKey}" threw parsing attribute ${t}="${o}"; using default`, l), i = R(this, z, ca).call(this, r);
    }
    R(this, z, en).call(this, i);
  }
  connectedCallback() {
    co(this.localName, this), b(this, Oe) || (F(this, Oe, !0), F(this, Fe, null), F(this, fe, !0)), R(this, z, Ze).call(this), this.connect();
  }
  disconnectedCallback() {
    uo(this.localName, this), this.disconnect();
  }
  // ── public batching API ─────────────────────────────────────────────────
  /** Apply many inputs (by `configKey` or attribute name) as ONE reinit/update. */
  setAttributes(t) {
    for (const [a, o] of Object.entries(t)) {
      const r = b(this, ut).get(a) ?? b(this, He).get(a);
      r && R(this, z, Zt).call(this, r, o);
    }
    R(this, z, Ze).call(this);
  }
  /** Run `fn` and coalesce every input change it makes into a single reinit/update. */
  batch(t) {
    t(), R(this, z, Ze).call(this);
  }
  /**
   * Apply any pending input writes **synchronously, now** — running the
   * resulting `reinit()`/`update()` before this call returns. No-op when nothing
   * is pending (or while detached, where changes are held until connect).
   *
   * This is the escape hatch for **imperative methods** that read or mutate live
   * state built from inputs. Loose property assignments coalesce on a microtask
   * (`el.options = …`), so a synchronous method called right after (e.g.
   * `el.setSelected(…)`) would otherwise run against pre-write state. Call
   * `this.flush()` at the top of such a method to preserve the intuitive
   * "set property, then call method" ordering without forcing consumers to
   * `await whenSettled()` between the two.
   */
  flush() {
    R(this, z, Ze).call(this);
  }
  /**
   * Resolves once the element is **settled** — i.e. every staged input change
   * has been applied and the resulting `reinit()`/`update()` has run. If nothing
   * is pending it resolves immediately (a microtask); otherwise it resolves at
   * the end of the next flush. This is the deterministic "await the pipeline"
   * signal for tests AND consumers — read rendered state right after it, instead
   * of guessing with a bare `await Promise.resolve()`.
   *
   * Note: loose property assignments coalesce on a microtask, so
   * `el.x = …; await el.whenSettled()` awaits that microtask. `setAttributes()`
   * and `batch()` flush synchronously, so after either the element is already
   * settled. While the element is **detached**, pending changes are held (the
   * flush no-ops until connected), so the promise resolves on the next connect's
   * flush — not before the change is actually applied.
   */
  whenSettled() {
    return !b(this, Ee) && !b(this, fe) ? Promise.resolve() : new Promise((t) => b(this, Ie).push(t));
  }
  // ── subclass surface ─────────────────────────────────────────────────────
  /** The current validated config. */
  get config() {
    return b(this, me);
  }
  /**
   * Instance-scoped loggers, one per category of the bundle this component
   * registered (via `registerComponent`'s `logging` option). Each line is
   * prefixed with a `tag#id` handle — the element's own `id` when set, else a
   * `tag#n` counter — and gated by the more verbose of the type-level category
   * level and this instance's own override, so a devtools overlay can make ONE
   * element loud while its type stays quiet (SPEC §12.3). Returns no-op loggers
   * when the tag has no attached bundle. Prefer this over the shared type-level
   * loggers inside a component.
   */
  get log() {
    if (b(this, Ve))
      return b(this, Ve);
    const t = go(this.localName);
    if (!t)
      return Do;
    const a = b(this, Nt) ?? F(this, Nt, `${this.localName}#${this.id || ++_o}`);
    return F(this, Ve, t.forInstance(a, () => b(this, se)));
  }
  /**
   * Turn on verbose logging for THIS element only (default `debug`), independent
   * of the type-level level. The seam a Ctrl-Alt-C overlay calls after the user
   * picks one instance. Pairs with {@link disableLogging}.
   */
  enableLogging(t = "debug") {
    F(this, se, t);
  }
  /** Clear this element's logging override (falls back to the type-level level). */
  disableLogging() {
    F(this, se, void 0);
  }
  /** Whether this element has an active logging override (not unset/`silent`). */
  get isLoggingEnabled() {
    return b(this, se) != null && b(this, se) !== "silent" && b(this, se) !== 5;
  }
  /**
   * Full rebuild: called when a batch changes any `on: 'reinit'` input, and on
   * first connect. Reads {@link config} (already fully merged) — it is not given
   * a partial, because any `on: 'update'` keys that changed in the same batch
   * are absorbed by the rebuild. Override in components that need it; no-op by
   * default so the input table stays opt-in.
   */
  reinit() {
  }
  /**
   * In-place patch: called with just the changed `on: 'update'` keys, when a
   * batch contains NO reinit-level change. Override to apply the named keys
   * without a teardown; no-op by default.
   */
  update(t) {
  }
  /**
   * Activate: called on EVERY connect, after any `reinit()`/`update()` for that
   * connect (including the first). Start live resources here — document/window
   * listeners, observers, floating-ui `autoUpdate`, timers. Pairs with
   * {@link disconnect} and can run many times (any DOM move re-fires it), so
   * keep it balanced/idempotent. No-op by default.
   */
  connect() {
  }
  /**
   * Deactivate: called on EVERY disconnect. Stop whatever {@link connect}
   * started. The shadow DOM persists across disconnect/reconnect, so do NOT
   * tear down structure here — only the live resources. No-op by default.
   */
  disconnect() {
  }
  // ── form association ──────────────────────────────────────────────────────
  /**
   * This element's {@link ElementInternals}, lazily attached on first access and
   * memoized. Available to form-associated components (`static formAssociated =
   * true`); returns `null` when `attachInternals` is unavailable (SSR, older
   * jsdom) or the element opts out. Because `attachInternals()` may be called at
   * most once per element, a subclass must NOT call it itself — read this getter
   * instead (e.g. `this.internals?.setFormValue(value)`).
   */
  get internals() {
    if (b(this, Ye))
      return b(this, Ye);
    if (typeof this.attachInternals != "function")
      return null;
    try {
      return F(this, Ye, this.attachInternals());
    } catch {
      return null;
    }
  }
  /**
   * The `<form>` this element is associated with, or `null`. A form-associated
   * custom element (`static formAssociated = true`) participates in its form, but
   * — unlike a native control — gets NO `.form` property for free: the browser
   * records the association only inside {@link ElementInternals}. This re-exposes
   * it so `el.form` and `event.target.form` resolve like a native input. Host
   * frameworks that route form changes by reading `target.form` (e.g. Phoenix
   * LiveView's `phx-change` delegation) depend on it. Unlike `closest('form')`,
   * `ElementInternals.form` honours shadow-DOM boundaries and `form=` association.
   */
  get form() {
    var t;
    return ((t = this.internals) == null ? void 0 : t.form) ?? null;
  }
  // ── events & callbacks (SPEC §12.5) ───────────────────────────────────────
  /**
   * Fire an outward notification: dispatch a typed `CustomEvent`. `name` and
   * `detail` are checked against the component's event map (`static events`),
   * and per-event dispatch overrides from the table are applied (defaulting to
   * the {@link dispatch} defaults: bubbles + composed). Returns `false` when a
   * cancelable event was `preventDefault()`-ed. The paired `on<Name>` property
   * (if declared) is a real listener, so it fires through the normal dispatch —
   * `emit` does not call it separately.
   */
  emit(t, a, o) {
    const r = b(this, ht).get(t);
    return mo(this, t, a, {
      bubbles: (o == null ? void 0 : o.bubbles) ?? (r == null ? void 0 : r.bubbles),
      composed: (o == null ? void 0 : o.composed) ?? (r == null ? void 0 : r.composed),
      cancelable: (o == null ? void 0 : o.cancelable) ?? (r == null ? void 0 : r.cancelable)
    });
  }
  /**
   * Typed `addEventListener` for a declared event: the handler receives a
   * `CustomEvent<detail>`. Returns an unsubscribe function. Complements the
   * managed `on<Name>` property with the same event object.
   */
  on(t, a, o) {
    const r = a;
    return this.addEventListener(t, r, o), () => this.removeEventListener(t, r, o);
  }
  /**
   * Invoke a `*Callback` input through the one unified protocol (SPEC §12.5):
   * unset → `opts.whenUnset`; the callback is called with a single `ctx`
   * argument and its result is normalized through `Promise.resolve` (so sync OR
   * async callbacks both work); a throw routes to `opts.onError` if given, else
   * re-throws (no silent swallow). The RESULT contract — the discriminated
   * `action`, adjustments, etc. — is the component's; core owns only the
   * plumbing. Correctness that used to drift across per-component hook wrappers
   * lives here once.
   */
  async runHook(t, a, o) {
    const r = b(this, me)[t];
    if (typeof r != "function")
      return o.whenUnset;
    try {
      return await Promise.resolve(r(a));
    } catch (i) {
      if (o.onError)
        return o.onError(i);
      throw i;
    }
  }
}
me = new WeakMap(), ut = new WeakMap(), He = new WeakMap(), ht = new WeakMap(), Ce = new WeakMap(), pt = new WeakMap(), $t = new WeakMap(), Ee = new WeakMap(), fe = new WeakMap(), Ie = new WeakMap(), Oe = new WeakMap(), Fe = new WeakMap(), Be = new WeakMap(), Ye = new WeakMap(), Nt = new WeakMap(), se = new WeakMap(), Ve = new WeakMap(), z = new WeakSet(), // ── internals ─────────────────────────────────────────────────────────────
da = function(t) {
  var a;
  for (const o of t) {
    let r = o.default;
    if ((a = o.converter) != null && a.fromAttribute)
      try {
        r = o.converter.fromAttribute(null, this, o.attribute ?? o.configKey);
      } catch (i) {
        R(this, z, Z).call(this, `converter for "${o.configKey}" threw computing its default; using \`default\``, i), r = o.default;
      }
    b(this, me)[o.configKey] = r, o.field && (this[o.field] = r);
  }
}, ca = function(t) {
  return { configKey: t.configKey, field: t.field, value: t.default, on: t.on ?? "update" };
}, /** Sanity-check the input + event tables once per class; warn (never throw) on mistakes. */
ua = function(t, a) {
  var l;
  const o = this.constructor;
  if (zn.has(o))
    return;
  zn.add(o);
  const r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const d of t)
    r.has(d.configKey) && R(this, z, Z).call(this, `invalid input table: duplicate configKey "${d.configKey}"`), r.add(d.configKey), d.attribute && (i.has(d.attribute) && R(this, z, Z).call(this, `invalid input table: duplicate attribute "${d.attribute}"`), i.add(d.attribute)), d.reflect && !d.attribute && R(this, z, Z).call(this, `invalid input table: "${d.configKey}" has reflect:true but no attribute to reflect to`), d.reflect && !((l = d.converter) != null && l.toAttribute) && R(this, z, Z).call(this, `invalid input table: "${d.configKey}" has reflect:true but its converter has no toAttribute`);
  const s = /* @__PURE__ */ new Set();
  for (const d of a)
    s.has(d.name) && R(this, z, Z).call(this, `invalid event table: duplicate event "${d.name}"`), s.add(d.name), /^[a-z][a-z0-9-]*$/.test(d.name) || R(this, z, Z).call(this, `invalid event table: event "${d.name}" should be lowercase kebab-case (e.g. "date-select")`), d.property && r.has(d.property) && R(this, z, Z).call(this, `invalid event table: event "${d.name}" property "${d.property}" collides with an input configKey`);
}, /**
 * Always-on console warning for input validation failures. Deliberately uses
 * `console.warn` directly — NOT the (future) categorized logger — so rejected
 * inputs surface even when logging is disabled.
 */
Z = function(t, ...a) {
  console.warn(`[BlissElement] <${this.localName ?? "unknown"}> ${t}`, ...a);
}, ha = function(t) {
  for (const a of t) {
    const o = a.configKey, r = Object.prototype.hasOwnProperty.call(this, o), i = r ? this[o] : void 0;
    r && delete this[o], Object.defineProperty(this, o, {
      configurable: !0,
      enumerable: !0,
      get: () => b(this, me)[o],
      set: (s) => R(this, z, Zt).call(this, a, s)
    }), r && ((b(this, Fe) ?? F(this, Fe, /* @__PURE__ */ new Set())).add(o), this[o] = i);
  }
}, /**
 * Install a managed `on<Name>` handler property per event. Assigning it
 * (de)registers a real listener for the event, so the property behaves like
 * `addEventListener(name, …)` and its handler receives the `CustomEvent`.
 */
pa = function(t) {
  for (const a of t) {
    const o = a.property;
    if (!o)
      continue;
    const r = a.name, i = Object.prototype.hasOwnProperty.call(this, o), s = i ? this[o] : void 0;
    i && delete this[o], Object.defineProperty(this, o, {
      configurable: !0,
      enumerable: !0,
      get: () => b(this, Ce).get(r) ?? null,
      set: (l) => {
        const d = b(this, Ce).get(r);
        if (d && this.removeEventListener(r, d), typeof l == "function") {
          const c = l;
          b(this, Ce).set(r, c), this.addEventListener(r, c);
        } else
          b(this, Ce).delete(r);
      }
    }), i && (this[o] = s);
  }
}, Zt = function(t, a) {
  var r;
  const o = so(t, a);
  if (!o) {
    R(this, z, Z).call(this, `rejected invalid value for property "${t.configKey}"; keeping previous value`, a);
    return;
  }
  if (R(this, z, en).call(this, o), t.reflect && t.attribute && ((r = t.converter) != null && r.toAttribute)) {
    const i = t.converter.toAttribute(o.value);
    F(this, Be, !0);
    try {
      i === null ? this.removeAttribute(t.attribute) : this.setAttribute(t.attribute, i);
    } finally {
      F(this, Be, !1);
    }
  }
}, en = function(t) {
  b(this, me)[t.configKey] = t.value, t.field && (this[t.field] = t.value), t.on !== "none" && (t.on === "reinit" && F(this, fe, !0), (b(this, Ee) ?? F(this, Ee, {}))[t.configKey] = t.value, b(this, pt).schedule(b(this, $t)));
}, /** Cancel any queued microtask and flush pending changes synchronously now. */
Ze = function() {
  b(this, pt).cancel(), R(this, z, tn).call(this);
}, tn = function() {
  if (!this.isConnected)
    return;
  const t = b(this, fe), a = b(this, Ee);
  F(this, fe, !1), F(this, Ee, null), t ? this.reinit() : a && Object.keys(a).length > 0 && this.update(a), R(this, z, ga).call(this);
}, /** Resolve everyone awaiting {@link whenSettled} for the flush that just ran. */
ga = function() {
  if (b(this, Ie).length === 0)
    return;
  const t = b(this, Ie);
  F(this, Ie, []);
  for (const a of t)
    a();
}, /** The opt-in input table. Subclasses set this to enable attribute/property reactivity. */
M(Qt, "inputs"), /**
 * The opt-in event table (SPEC §12.5). Each entry (a bare name, or an
 * {@link EventDef} for overrides) declares an outward notification that
 * {@link emit} can fire and installs a managed `on<Name>` handler property.
 */
M(Qt, "events");
function Pn(e, n, t) {
  typeof customElements > "u" || customElements.get(e) || customElements.define(e, n, t);
}
function xo(e) {
  return {
    enableLogging: (n) => e.enableLogging(n),
    disableLogging: () => e.disableLogging(),
    setLogLevel: (n) => e.setLogLevel(n),
    setCategoryLevel: (n, t) => e.setCategoryLevel(n, t),
    getCategories: () => [...e.LOGGING_CATEGORIES]
  };
}
function So(e, n, t) {
  const { config: a, logging: o, shouldAutoDefine: r = !0 } = t;
  o && po(e, o);
  const i = {
    version: () => a.version,
    config: a,
    ...o ? { logging: xo(o) } : {},
    register: () => Pn(e, n),
    getInstances: () => ho(e)
  };
  return typeof window < "u" && ((window.components ?? (window.components = {}))[e] = i), r && Pn(e, n), i;
}
const Hn = /* @__PURE__ */ new Map(), On = /* @__PURE__ */ new WeakMap();
let vt;
function Mo(e) {
  if (typeof CSSStyleSheet > "u" || !("adoptedStyleSheets" in e))
    return !1;
  if (vt === void 0)
    try {
      new CSSStyleSheet().replaceSync(""), vt = !0;
    } catch {
      vt = !1;
    }
  return vt;
}
function Co(e, ...n) {
  if (typeof document > "u")
    return;
  let t = On.get(e);
  t || On.set(e, t = /* @__PURE__ */ new Set());
  const a = n.filter((r) => r && !t.has(r));
  if (a.length === 0)
    return;
  for (const r of a)
    t.add(r);
  if (Mo(e)) {
    const r = a.map((i) => {
      let s = Hn.get(i);
      return s || (s = new CSSStyleSheet(), s.replaceSync(i), Hn.set(i, s)), s;
    });
    e.adoptedStyleSheets = [...e.adoptedStyleSheets, ...r];
    return;
  }
  const o = e.head ?? e;
  for (const r of a) {
    const i = document.createElement("style");
    i.textContent = r, o.appendChild(i);
  }
}
function Eo(e, n = {}) {
  const t = n.position ?? "last", a = e.head ?? e;
  let o = null;
  const r = () => typeof document > "u" ? null : (o || (o = document.createElement("style"), n.className && (o.className = n.className)), o.parentNode !== a && (t === "first" && a.firstChild ? a.insertBefore(o, a.firstChild) : a.appendChild(o)), o), i = () => {
    o == null || o.remove();
  };
  return {
    set(s) {
      if (!s) {
        i();
        return;
      }
      const l = r();
      l && (l.textContent = s);
    },
    clear: i,
    destroy() {
      o == null || o.remove(), o = null;
    }
  };
}
var Io = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, ma = { exports: {} };
(function(e) {
  (function(n, t) {
    e.exports ? e.exports = t() : n.log = t();
  })(Io, function() {
    var n = function() {
    }, t = "undefined", a = typeof window !== t && typeof window.navigator !== t && /Trident\/|MSIE /.test(window.navigator.userAgent), o = [
      "trace",
      "debug",
      "info",
      "warn",
      "error"
    ], r = {}, i = null;
    function s(m, f) {
      var v = m[f];
      if (typeof v.bind == "function")
        return v.bind(m);
      try {
        return Function.prototype.bind.call(v, m);
      } catch {
        return function() {
          return Function.prototype.apply.apply(v, [m, arguments]);
        };
      }
    }
    function l() {
      console.log && (console.log.apply ? console.log.apply(console, arguments) : Function.prototype.apply.apply(console.log, [console, arguments])), console.trace && console.trace();
    }
    function d(m) {
      return m === "debug" && (m = "log"), typeof console === t ? !1 : m === "trace" && a ? l : console[m] !== void 0 ? s(console, m) : console.log !== void 0 ? s(console, "log") : n;
    }
    function c() {
      for (var m = this.getLevel(), f = 0; f < o.length; f++) {
        var v = o[f];
        this[v] = f < m ? n : this.methodFactory(v, m, this.name);
      }
      if (this.log = this.debug, typeof console === t && m < this.levels.SILENT)
        return "No console available for logging";
    }
    function h(m) {
      return function() {
        typeof console !== t && (c.call(this), this[m].apply(this, arguments));
      };
    }
    function u(m, f, v) {
      return d(m) || h.apply(this, arguments);
    }
    function p(m, f) {
      var v = this, _, C, S, x = "loglevel";
      typeof m == "string" ? x += ":" + m : typeof m == "symbol" && (x = void 0);
      function w(E) {
        var L = (o[E] || "silent").toUpperCase();
        if (!(typeof window === t || !x)) {
          try {
            window.localStorage[x] = L;
            return;
          } catch {
          }
          try {
            window.document.cookie = encodeURIComponent(x) + "=" + L + ";";
          } catch {
          }
        }
      }
      function $() {
        var E;
        if (!(typeof window === t || !x)) {
          try {
            E = window.localStorage[x];
          } catch {
          }
          if (typeof E === t)
            try {
              var L = window.document.cookie, N = encodeURIComponent(x), P = L.indexOf(N + "=");
              P !== -1 && (E = /^([^;]+)/.exec(
                L.slice(P + N.length + 1)
              )[1]);
            } catch {
            }
          return v.levels[E] === void 0 && (E = void 0), E;
        }
      }
      function O() {
        if (!(typeof window === t || !x)) {
          try {
            window.localStorage.removeItem(x);
          } catch {
          }
          try {
            window.document.cookie = encodeURIComponent(x) + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
          } catch {
          }
        }
      }
      function y(E) {
        var L = E;
        if (typeof L == "string" && v.levels[L.toUpperCase()] !== void 0 && (L = v.levels[L.toUpperCase()]), typeof L == "number" && L >= 0 && L <= v.levels.SILENT)
          return L;
        throw new TypeError("log.setLevel() called with invalid level: " + E);
      }
      v.name = m, v.levels = {
        TRACE: 0,
        DEBUG: 1,
        INFO: 2,
        WARN: 3,
        ERROR: 4,
        SILENT: 5
      }, v.methodFactory = f || u, v.getLevel = function() {
        return S ?? C ?? _;
      }, v.setLevel = function(E, L) {
        return S = y(E), L !== !1 && w(S), c.call(v);
      }, v.setDefaultLevel = function(E) {
        C = y(E), $() || v.setLevel(E, !1);
      }, v.resetLevel = function() {
        S = null, O(), c.call(v);
      }, v.enableAll = function(E) {
        v.setLevel(v.levels.TRACE, E);
      }, v.disableAll = function(E) {
        v.setLevel(v.levels.SILENT, E);
      }, v.rebuild = function() {
        if (i !== v && (_ = y(i.getLevel())), c.call(v), i === v)
          for (var E in r)
            r[E].rebuild();
      }, _ = y(
        i ? i.getLevel() : "WARN"
      );
      var D = $();
      D != null && (S = y(D)), c.call(v);
    }
    i = new p(), i.getLogger = function(f) {
      if (typeof f != "symbol" && typeof f != "string" || f === "")
        throw new TypeError("You must supply a name when creating a logger.");
      var v = r[f];
      return v || (v = r[f] = new p(
        f,
        i.methodFactory
      )), v;
    };
    var g = typeof window !== t ? window.log : void 0;
    return i.noConflict = function() {
      return typeof window !== t && window.log === i && (window.log = g), i;
    }, i.getLoggers = function() {
      return r;
    }, i.default = i, i;
  });
})(ma);
var le = ma.exports;
const Ao = ["INIT", "DATA", "UI"], Lo = "debug", Fn = [
  "#4c8bf5",
  // blue
  "#2ea043",
  // green
  "#d29922",
  // amber
  "#a371f7",
  // purple
  "#db61a2",
  // pink
  "#e5534b",
  // red
  "#3fb0ac",
  // teal
  "#8a6d3b"
  // brown
], Bn = /* @__PURE__ */ new WeakSet();
function Ro(e, n, t) {
  if (Bn.has(e))
    return;
  Bn.add(e);
  const a = e.methodFactory, o = `color:${t};font-weight:bold`;
  e.methodFactory = (r, i, s) => {
    const l = a(r, i, s);
    return (...d) => l(`%c[${n}]`, o, ...d);
  }, e.setLevel(e.getLevel(), !1);
}
function To(e) {
  return typeof e == "number" ? e : le.levels[e.toUpperCase()] ?? le.levels.SILENT;
}
const $o = [
  ["trace", le.levels.TRACE, "debug"],
  ["debug", le.levels.DEBUG, "debug"],
  ["info", le.levels.INFO, "info"],
  ["warn", le.levels.WARN, "warn"],
  ["error", le.levels.ERROR, "error"]
];
function No(e, n, t) {
  const a = `color:${e.color};font-weight:bold`, o = "color:#888", r = {};
  for (const [i, s, l] of $o)
    r[i] = (...d) => {
      const c = t(), h = Math.min(e.logger.getLevel(), c == null ? le.levels.SILENT : To(c));
      if (s < h)
        return;
      (console[l] ?? console.log).bind(console)(`%c[${e.label}]%c ${n}`, a, o, ...d);
    };
  return r;
}
function zo(e, n = Ao) {
  const t = {}, a = {};
  n.forEach((r, i) => {
    const s = `${e}:${r}`, l = Fn[i % Fn.length], d = le.getLogger(s);
    Ro(d, s, l), t[r] = d, a[r] = { label: s, color: l, logger: d };
  });
  const o = (r) => {
    for (const i of n)
      t[i].setLevel(r, !1);
  };
  return {
    loggers: t,
    LOGGING_CATEGORIES: n,
    enableLogging(r = Lo) {
      o(r);
    },
    disableLogging() {
      o("silent");
    },
    setLogLevel(r) {
      o(r);
    },
    setCategoryLevel(r, i) {
      var s;
      (s = t[r]) == null || s.setLevel(i, !1);
    },
    forInstance(r, i) {
      const s = {};
      for (const l of n)
        s[l] = No(a[l], r, i);
      return s;
    }
  };
}
function Yn(e) {
  if (e !== "auto")
    return e;
  try {
    const a = new Intl.Locale(navigator.language);
    if ("weekInfo" in a && a.weekInfo && "firstDay" in a.weekInfo) {
      const o = a.weekInfo.firstDay;
      return o === 7 ? 0 : o;
    }
  } catch {
  }
  const n = navigator.language.toLowerCase();
  return [
    "en-us",
    "en-ca",
    // US, Canada
    "ja",
    "ja-jp",
    // Japan
    "he",
    "he-il",
    // Israel
    "ar-sa",
    "ar-ae",
    // Saudi Arabia, UAE
    "ko",
    "ko-kr"
    // South Korea
  ].some((a) => n.startsWith(a)) ? 0 : 1;
}
function Se(e, n = !1) {
  if (!e) return null;
  let t;
  if (typeof e == "string") {
    const a = /T\d{2}:\d{2}/.test(e);
    t = new Date(a ? e : e + "T00:00:00");
  } else
    t = new Date(e);
  return n || t.setHours(0, 0, 0, 0), isNaN(t.getTime()) ? null : t;
}
function tt(e) {
  const n = e.getFullYear(), t = String(e.getMonth() + 1).padStart(2, "0"), a = String(e.getDate()).padStart(2, "0");
  return `${n}-${t}-${a}`;
}
function Po(e, n, t, a, o) {
  const r = tt(e), i = e.getDay();
  return !!(n && e < n || t && e > t || o && o.includes(i) || a.has(r));
}
function Ho(e, n) {
  for (let t = 0; t < 12; t++) {
    const a = new Date(n, t + 1, 0).getDate();
    for (let o = 1; o <= a; o++) {
      const r = new Date(n, t, o);
      if (!e.isDateDisabled(r))
        return !0;
    }
  }
  return !1;
}
function Oo(e, n, t) {
  const a = new Date(e), o = new Date(n);
  a.setHours(0, 0, 0, 0), o.setHours(0, 0, 0, 0);
  const r = new Date(a);
  for (; r <= o; ) {
    if (t(r))
      return !0;
    r.setDate(r.getDate() + 1);
  }
  return !1;
}
function Fo(e, n, t) {
  const a = [], o = new Date(e), r = new Date(n);
  o.setHours(0, 0, 0, 0), r.setHours(0, 0, 0, 0);
  const i = new Date(o);
  for (; i <= r; )
    t(i) || a.push(new Date(i)), i.setDate(i.getDate() + 1);
  return a;
}
function Bo(e, n, t) {
  const a = [], o = new Date(e), r = new Date(n);
  o.setHours(0, 0, 0, 0), r.setHours(0, 0, 0, 0);
  const i = new Date(o);
  for (; i <= r; )
    t(i) && a.push(new Date(i)), i.setDate(i.getDate() + 1);
  return a;
}
function Yo(e, n, t) {
  const a = new Date(e), o = new Date(n);
  a.setHours(0, 0, 0, 0), o.setHours(0, 0, 0, 0);
  let r = new Date(a);
  const i = new Date(a);
  for (i.setDate(i.getDate() + 1); i <= o; ) {
    if (t(i))
      return r;
    r = new Date(i), i.setDate(i.getDate() + 1);
  }
  return o;
}
function Vo(e, n, t) {
  const a = [], o = new Date(e), r = new Date(n);
  o.setHours(0, 0, 0, 0), r.setHours(0, 0, 0, 0);
  let i = null;
  const s = new Date(o);
  for (; s <= r; ) {
    if (!t(s))
      i || (i = new Date(s));
    else if (i) {
      const l = new Date(s);
      l.setDate(l.getDate() - 1), a.push({ start: i, end: l }), i = null;
    }
    s.setDate(s.getDate() + 1);
  }
  return i && a.push({ start: i, end: new Date(r) }), a;
}
function nn(e) {
  return fa(e, /* @__PURE__ */ new Date());
}
function fa(e, n) {
  return !e || !n ? !1 : e.getFullYear() === n.getFullYear() && e.getMonth() === n.getMonth() && e.getDate() === n.getDate();
}
function Vn(e, n, t) {
  return !n || !t ? !1 : e > n && e < t;
}
const va = ["GENERAL", "RENDERING", "INTERACTION", "SELECTION", "NAVIGATION", "UI", "VALIDATION", "DRAG"], G = zo("DRP", va), H = G.loggers.GENERAL, st = G.loggers.RENDERING, nt = G.loggers.INTERACTION, Qe = G.loggers.SELECTION, A = G.loggers.NAVIGATION, we = G.loggers.UI, Ne = G.loggers.VALIDATION, ze = G.loggers.DRAG, Ko = va.map((e) => `DRP:${e}`);
function Kn() {
  G.enableLogging();
}
function qn() {
  G.disableLogging();
}
function rs(e) {
  G.setLogLevel(e);
}
function is(e, n = "debug") {
  const t = e.includes(":") ? e.split(":").pop() : e;
  G.setCategoryLevel(t, n);
}
function ss() {
  return [...Ko];
}
G.disableLogging();
const De = Math.min, ce = Math.max, Mt = Math.round, bt = Math.floor, ue = (e) => ({
  x: e,
  y: e
}), qo = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function ba(e, n, t) {
  return ce(e, De(n, t));
}
function ke(e, n) {
  return typeof e == "function" ? e(n) : e;
}
function Le(e) {
  return e.split("-")[0];
}
function Ge(e) {
  return e.split("-")[1];
}
function ya(e) {
  return e === "x" ? "y" : "x";
}
function xn(e) {
  return e === "y" ? "height" : "width";
}
function de(e) {
  const n = e[0];
  return n === "t" || n === "b" ? "y" : "x";
}
function Sn(e) {
  return ya(de(e));
}
function jo(e, n, t) {
  t === void 0 && (t = !1);
  const a = Ge(e), o = Sn(e), r = xn(o);
  let i = o === "x" ? a === (t ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return n.reference[r] > n.floating[r] && (i = Ct(i)), [i, Ct(i)];
}
function Uo(e) {
  const n = Ct(e);
  return [an(e), n, an(n)];
}
function an(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const jn = ["left", "right"], Un = ["right", "left"], Wo = ["top", "bottom"], ko = ["bottom", "top"];
function Go(e, n, t) {
  switch (e) {
    case "top":
    case "bottom":
      return t ? n ? Un : jn : n ? jn : Un;
    case "left":
    case "right":
      return n ? Wo : ko;
    default:
      return [];
  }
}
function Xo(e, n, t, a) {
  const o = Ge(e);
  let r = Go(Le(e), t === "start", a);
  return o && (r = r.map((i) => i + "-" + o), n && (r = r.concat(r.map(an)))), r;
}
function Ct(e) {
  const n = Le(e);
  return qo[n] + e.slice(n.length);
}
function Jo(e) {
  var n, t, a, o;
  return {
    top: (n = e.top) != null ? n : 0,
    right: (t = e.right) != null ? t : 0,
    bottom: (a = e.bottom) != null ? a : 0,
    left: (o = e.left) != null ? o : 0
  };
}
function _a(e) {
  return typeof e != "number" ? Jo(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Et(e) {
  const {
    x: n,
    y: t,
    width: a,
    height: o
  } = e;
  return {
    width: a,
    height: o,
    top: t,
    left: n,
    right: n + a,
    bottom: t + o,
    x: n,
    y: t
  };
}
function Wn(e, n, t) {
  let {
    reference: a,
    floating: o
  } = e;
  const r = de(n), i = Sn(n), s = xn(i), l = Le(n), d = r === "y", c = a.x + a.width / 2 - o.width / 2, h = a.y + a.height / 2 - o.height / 2, u = a[s] / 2 - o[s] / 2;
  let p;
  switch (l) {
    case "top":
      p = {
        x: c,
        y: a.y - o.height
      };
      break;
    case "bottom":
      p = {
        x: c,
        y: a.y + a.height
      };
      break;
    case "right":
      p = {
        x: a.x + a.width,
        y: h
      };
      break;
    case "left":
      p = {
        x: a.x - o.width,
        y: h
      };
      break;
    default:
      p = {
        x: a.x,
        y: a.y
      };
  }
  const g = Ge(n);
  return g && (p[i] += u * (g === "end" ? 1 : -1) * (t && d ? -1 : 1)), p;
}
async function Qo(e, n) {
  var t;
  n === void 0 && (n = {});
  const {
    x: a,
    y: o,
    platform: r,
    rects: i,
    elements: s,
    strategy: l
  } = e, {
    boundary: d = "clippingAncestors",
    rootBoundary: c = "viewport",
    elementContext: h = "floating",
    altBoundary: u = !1,
    padding: p = 0
  } = ke(n, e), g = _a(p), f = s[u ? h === "floating" ? "reference" : "floating" : h], v = Et(await r.getClippingRect({
    element: (t = await (r.isElement == null ? void 0 : r.isElement(f))) == null || t ? f : f.contextElement || await (r.getDocumentElement == null ? void 0 : r.getDocumentElement(s.floating)),
    boundary: d,
    rootBoundary: c,
    strategy: l
  })), _ = h === "floating" ? {
    x: a,
    y: o,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, C = await (r.getOffsetParent == null ? void 0 : r.getOffsetParent(s.floating)), S = await (r.isElement == null ? void 0 : r.isElement(C)) && await (r.getScale == null ? void 0 : r.getScale(C)) || {
    x: 1,
    y: 1
  }, x = Et(r.convertOffsetParentRelativeRectToViewportRelativeRect ? await r.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: _,
    offsetParent: C,
    strategy: l
  }) : _);
  return {
    top: (v.top - x.top + g.top) / S.y,
    bottom: (x.bottom - v.bottom + g.bottom) / S.y,
    left: (v.left - x.left + g.left) / S.x,
    right: (x.right - v.right + g.right) / S.x
  };
}
const Zo = 50, er = async (e, n, t) => {
  const {
    placement: a = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: i
  } = t, s = i.detectOverflow ? i : {
    ...i,
    detectOverflow: Qo
  }, l = await (i.isRTL == null ? void 0 : i.isRTL(n));
  let d = await i.getElementRects({
    reference: e,
    floating: n,
    strategy: o
  }), {
    x: c,
    y: h
  } = Wn(d, a, l), u = a, p = 0;
  const g = {};
  for (let m = 0; m < r.length; m++) {
    const f = r[m];
    if (!f)
      continue;
    const {
      name: v,
      fn: _
    } = f, {
      x: C,
      y: S,
      data: x,
      reset: w
    } = await _({
      x: c,
      y: h,
      initialPlacement: a,
      placement: u,
      strategy: o,
      middlewareData: g,
      rects: d,
      platform: s,
      elements: {
        reference: e,
        floating: n
      }
    });
    c = C ?? c, h = S ?? h, g[v] = {
      ...g[v],
      ...x
    }, w && p < Zo && (p++, typeof w == "object" && (w.placement && (u = w.placement), w.rects && (d = w.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: n,
      strategy: o
    }) : w.rects), {
      x: c,
      y: h
    } = Wn(d, u, l)), m = -1);
  }
  return {
    x: c,
    y: h,
    placement: u,
    strategy: o,
    middlewareData: g
  };
}, tr = (e) => ({
  name: "arrow",
  options: e,
  async fn(n) {
    const {
      x: t,
      y: a,
      placement: o,
      rects: r,
      platform: i,
      elements: s,
      middlewareData: l
    } = n, {
      element: d,
      padding: c = 0
    } = ke(e, n) || {};
    if (d == null)
      return {};
    const h = _a(c), u = {
      x: t,
      y: a
    }, p = Sn(o), g = xn(p), m = await i.getDimensions(d), f = p === "y", v = f ? "top" : "left", _ = f ? "bottom" : "right", C = f ? "clientHeight" : "clientWidth", S = r.reference[g] + r.reference[p] - u[p] - r.floating[g], x = u[p] - r.reference[p], w = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(d));
    let $ = w ? w[C] : 0;
    (!$ || !await (i.isElement == null ? void 0 : i.isElement(w))) && ($ = s.floating[C] || r.floating[g]);
    const O = S / 2 - x / 2, y = $ / 2 - m[g] / 2 - 1, D = De(h[v], y), E = De(h[_], y), L = $ - m[g] - E, N = $ / 2 - m[g] / 2 + O, P = ba(D, N, L), K = !l.arrow && Ge(o) != null && N !== P && r.reference[g] / 2 - (N < D ? D : E) - m[g] / 2 < 0, q = K ? N < D ? N - D : N - L : 0;
    return {
      [p]: u[p] + q,
      data: {
        [p]: P,
        centerOffset: N - P - q,
        ...K && {
          alignmentOffset: q
        }
      },
      reset: K
    };
  }
}), nr = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(n) {
      var t, a;
      const {
        placement: o,
        middlewareData: r,
        rects: i,
        initialPlacement: s,
        platform: l,
        elements: d
      } = n, {
        mainAxis: c = !0,
        crossAxis: h = !0,
        fallbackPlacements: u,
        fallbackStrategy: p = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: m = !0,
        ...f
      } = ke(e, n);
      if ((t = r.arrow) != null && t.alignmentOffset)
        return {};
      const v = Le(o), _ = de(s), C = Le(s) === s, S = await (l.isRTL == null ? void 0 : l.isRTL(d.floating)), x = u || (C || !m ? [Ct(s)] : Uo(s)), w = g !== "none";
      !u && w && x.push(...Xo(s, m, g, S));
      const $ = [s, ...x], O = await l.detectOverflow(n, f), y = [];
      let D = ((a = r.flip) == null ? void 0 : a.overflows) || [];
      if (c && y.push(O[v]), h) {
        const P = jo(o, i, S);
        y.push(O[P[0]], O[P[1]]);
      }
      if (D = [...D, {
        placement: o,
        overflows: y
      }], !y.every((P) => P <= 0)) {
        var E, L;
        const P = (((E = r.flip) == null ? void 0 : E.index) || 0) + 1, K = $[P];
        if (K && (!(h === "alignment" ? _ !== de(K) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        D.every((j) => de(j.placement) === _ ? j.overflows[0] > 0 : !0)))
          return {
            data: {
              index: P,
              overflows: D
            },
            reset: {
              placement: K
            }
          };
        let q = (L = D.filter((U) => U.overflows[0] <= 0).sort((U, j) => U.overflows[1] - j.overflows[1])[0]) == null ? void 0 : L.placement;
        if (!q)
          switch (p) {
            case "bestFit": {
              var N;
              const U = (N = D.filter((j) => {
                if (w) {
                  const X = de(j.placement);
                  return X === _ || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  X === "y";
                }
                return !0;
              }).map((j) => [j.placement, j.overflows.filter((X) => X > 0).reduce((X, Ut) => X + Ut, 0)]).sort((j, X) => j[1] - X[1])[0]) == null ? void 0 : N[0];
              U && (q = U);
              break;
            }
            case "initialPlacement":
              q = s;
              break;
          }
        if (o !== q)
          return {
            reset: {
              placement: q
            }
          };
      }
      return {};
    }
  };
}, ar = /* @__PURE__ */ new Set(["left", "top"]);
async function or(e, n) {
  const {
    placement: t,
    platform: a,
    elements: o
  } = e, r = await (a.isRTL == null ? void 0 : a.isRTL(o.floating)), i = Le(t), s = Ge(t), l = de(t) === "y", d = ar.has(i) ? -1 : 1, c = r && l ? -1 : 1, h = ke(n, e);
  let {
    mainAxis: u,
    crossAxis: p,
    alignmentAxis: g
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return s && typeof g == "number" && (p = s === "end" ? g * -1 : g), l ? {
    x: p * c,
    y: u * d
  } : {
    x: u * d,
    y: p * c
  };
}
const rr = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(n) {
      var t, a;
      const {
        x: o,
        y: r,
        placement: i,
        middlewareData: s
      } = n, l = await or(n, e);
      return i === ((t = s.offset) == null ? void 0 : t.placement) && (a = s.arrow) != null && a.alignmentOffset ? {} : {
        x: o + l.x,
        y: r + l.y,
        data: {
          ...l,
          placement: i
        }
      };
    }
  };
}, ir = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(n) {
      const {
        x: t,
        y: a,
        placement: o,
        platform: r
      } = n, {
        mainAxis: i = !0,
        crossAxis: s = !1,
        limiter: l = {
          fn: (_) => {
            let {
              x: C,
              y: S
            } = _;
            return {
              x: C,
              y: S
            };
          }
        },
        ...d
      } = ke(e, n), c = {
        x: t,
        y: a
      }, h = await r.detectOverflow(n, d), u = de(o), p = ya(u);
      let g = c[p], m = c[u];
      const f = (_, C) => ba(C + h[_ === "y" ? "top" : "left"], C, C - h[_ === "y" ? "bottom" : "right"]);
      i && (g = f(p, g)), s && (m = f(u, m));
      const v = l.fn({
        ...n,
        [p]: g,
        [u]: m
      });
      return {
        ...v,
        data: {
          x: v.x - t,
          y: v.y - a,
          enabled: {
            [p]: i,
            [u]: s
          }
        }
      };
    }
  };
}, sr = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(n) {
      const {
        placement: t,
        rects: a,
        platform: o,
        elements: r
      } = n, {
        apply: i = () => {
        },
        ...s
      } = ke(e, n), l = await o.detectOverflow(n, s), d = Le(t), c = Ge(t), h = de(t) === "y", {
        width: u,
        height: p
      } = a.floating;
      let g, m;
      d === "top" || d === "bottom" ? (g = d, m = c === (await (o.isRTL == null ? void 0 : o.isRTL(r.floating)) ? "start" : "end") ? "left" : "right") : (m = d, g = c === "end" ? "top" : "bottom");
      const f = p - l.top - l.bottom, v = u - l.left - l.right, _ = De(p - l[g], f), C = De(u - l[m], v), S = n.middlewareData.shift, x = !S;
      let w = _, $ = C;
      S != null && S.enabled.x && ($ = v), S != null && S.enabled.y && (w = f), x && !c && (h ? $ = u - 2 * ce(l.left, l.right) : w = p - 2 * ce(l.top, l.bottom)), await i({
        ...n,
        availableWidth: $,
        availableHeight: w
      });
      const O = await o.getDimensions(r.floating);
      return u !== O.width || p !== O.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Pt() {
  return typeof window < "u";
}
function Xe(e) {
  return wa(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function k(e) {
  var n;
  return (e == null || (n = e.ownerDocument) == null ? void 0 : n.defaultView) || window;
}
function ge(e) {
  var n;
  return (n = (wa(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : n.documentElement;
}
function wa(e) {
  return Pt() ? e instanceof Node || e instanceof k(e).Node : !1;
}
function oe(e) {
  return Pt() ? e instanceof Element || e instanceof k(e).Element : !1;
}
function xe(e) {
  return Pt() ? e instanceof HTMLElement || e instanceof k(e).HTMLElement : !1;
}
function kn(e) {
  return !Pt() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof k(e).ShadowRoot;
}
function Ht(e) {
  const {
    overflow: n,
    overflowX: t,
    overflowY: a,
    display: o
  } = re(e);
  return /auto|scroll|overlay|hidden|clip/.test(n + a + t) && o !== "inline" && o !== "contents";
}
function lr(e) {
  return /^(table|td|th)$/.test(Xe(e));
}
function Ot(e) {
  try {
    if (e.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return !1;
  }
}
const dr = /transform|translate|scale|rotate|perspective|filter/, cr = /paint|layout|strict|content/, Me = (e) => !!e && e !== "none";
let kt;
function Mn(e) {
  const n = oe(e) ? re(e) : e;
  return Me(n.transform) || Me(n.translate) || Me(n.scale) || Me(n.rotate) || Me(n.perspective) || !Cn() && (Me(n.backdropFilter) || Me(n.filter)) || dr.test(n.willChange || "") || cr.test(n.contain || "");
}
function ur(e) {
  let n = Re(e);
  for (; xe(n) && !lt(n); ) {
    if (Mn(n))
      return n;
    if (Ot(n))
      return null;
    n = Re(n);
  }
  return null;
}
function Cn() {
  return kt == null && (kt = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), kt;
}
function lt(e) {
  return /^(html|body|#document)$/.test(Xe(e));
}
function re(e) {
  return k(e).getComputedStyle(e);
}
function Ft(e) {
  return oe(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Re(e) {
  if (Xe(e) === "html")
    return e;
  const n = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    kn(e) && e.host || // Fallback.
    ge(e)
  );
  return kn(n) ? n.host : n;
}
function Da(e) {
  const n = Re(e);
  return lt(n) ? (e.ownerDocument || e).body : xe(n) && Ht(n) ? n : Da(n);
}
function dt(e, n, t) {
  var a;
  n === void 0 && (n = []), t === void 0 && (t = !0);
  const o = Da(e), r = o === ((a = e.ownerDocument) == null ? void 0 : a.body), i = k(o);
  if (r) {
    const s = on(i);
    return n.concat(i, i.visualViewport || [], Ht(o) ? o : [], s && t ? dt(s) : []);
  } else
    return n.concat(o, dt(o, [], t));
}
function on(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function xa(e) {
  const n = re(e);
  let t = parseFloat(n.width) || 0, a = parseFloat(n.height) || 0;
  const o = xe(e), r = o ? e.offsetWidth : t, i = o ? e.offsetHeight : a, s = Mt(t) !== r || Mt(a) !== i;
  return s && (t = r, a = i), {
    width: t,
    height: a,
    $: s
  };
}
function En(e) {
  return oe(e) ? e : e.contextElement;
}
function Pe(e) {
  const n = En(e);
  if (!xe(n))
    return ue(1);
  const t = n.getBoundingClientRect(), {
    width: a,
    height: o,
    $: r
  } = xa(n);
  let i = (r ? Mt(t.width) : t.width) / a, s = (r ? Mt(t.height) : t.height) / o;
  return (!i || !Number.isFinite(i)) && (i = 1), (!s || !Number.isFinite(s)) && (s = 1), {
    x: i,
    y: s
  };
}
const hr = /* @__PURE__ */ ue(0);
function Sa(e) {
  const n = k(e);
  return !Cn() || !n.visualViewport ? hr : {
    x: n.visualViewport.offsetLeft,
    y: n.visualViewport.offsetTop
  };
}
function pr(e, n, t) {
  return n === void 0 && (n = !1), !!t && n && t === k(e);
}
function Te(e, n, t, a) {
  n === void 0 && (n = !1), t === void 0 && (t = !1);
  const o = e.getBoundingClientRect(), r = En(e);
  let i = ue(1);
  n && (a ? oe(a) && (i = Pe(a)) : i = Pe(e));
  const s = pr(r, t, a) ? Sa(r) : ue(0);
  let l = (o.left + s.x) / i.x, d = (o.top + s.y) / i.y, c = o.width / i.x, h = o.height / i.y;
  if (r && a) {
    const u = k(r), p = oe(a) ? k(a) : a;
    let g = u, m = on(g);
    for (; m && p !== g; ) {
      const f = Pe(m), v = m.getBoundingClientRect(), _ = re(m), C = v.left + (m.clientLeft + parseFloat(_.paddingLeft)) * f.x, S = v.top + (m.clientTop + parseFloat(_.paddingTop)) * f.y;
      l *= f.x, d *= f.y, c *= f.x, h *= f.y, l += C, d += S, g = k(m), m = on(g);
    }
  }
  return Et({
    width: c,
    height: h,
    x: l,
    y: d
  });
}
function Bt(e, n) {
  const t = Ft(e).scrollLeft;
  return n ? n.left + t : Te(ge(e)).left + t;
}
function Ma(e, n) {
  const t = e.getBoundingClientRect(), a = t.left + n.scrollLeft - Bt(e, t), o = t.top + n.scrollTop;
  return {
    x: a,
    y: o
  };
}
function gr(e) {
  let {
    elements: n,
    rect: t,
    offsetParent: a,
    strategy: o
  } = e;
  const r = o === "fixed", i = ge(a), s = n ? Ot(n.floating) : !1;
  if (a === i || s && r)
    return t;
  let l = {
    scrollLeft: 0,
    scrollTop: 0
  }, d = ue(1);
  const c = ue(0), h = xe(a);
  if ((h || !r) && ((Xe(a) !== "body" || Ht(i)) && (l = Ft(a)), h)) {
    const p = Te(a);
    d = Pe(a), c.x = p.x + a.clientLeft, c.y = p.y + a.clientTop;
  }
  const u = i && !h && !r ? Ma(i, l) : ue(0);
  return {
    width: t.width * d.x,
    height: t.height * d.y,
    x: t.x * d.x - l.scrollLeft * d.x + c.x + u.x,
    y: t.y * d.y - l.scrollTop * d.y + c.y + u.y
  };
}
function mr(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function fr(e) {
  const n = Ft(e), t = e.ownerDocument.body, a = ce(e.scrollWidth, e.clientWidth, t.scrollWidth, t.clientWidth), o = ce(e.scrollHeight, e.clientHeight, t.scrollHeight, t.clientHeight);
  let r = -n.scrollLeft + Bt(e);
  const i = -n.scrollTop;
  return re(t).direction === "rtl" && (r += ce(e.clientWidth, t.clientWidth) - a), {
    width: a,
    height: o,
    x: r,
    y: i
  };
}
const vr = 25;
function br(e, n, t) {
  t === void 0 && (t = "viewport");
  const a = t === "layoutViewport", o = k(e), r = ge(e), i = o.visualViewport;
  let s = r.clientWidth, l = r.clientHeight, d = 0, c = 0;
  if (i) {
    const u = !Cn() || n === "fixed";
    a ? u || (d = -i.offsetLeft, c = -i.offsetTop) : (s = i.width, l = i.height, u && (d = i.offsetLeft, c = i.offsetTop));
  }
  if (Bt(r) <= 0) {
    const u = r.ownerDocument, p = u.body, g = getComputedStyle(p), m = u.compatMode === "CSS1Compat" && parseFloat(g.marginLeft) + parseFloat(g.marginRight) || 0, f = Math.abs(r.clientWidth - p.clientWidth - m), v = getComputedStyle(r).scrollbarGutter === "stable both-edges" ? f / 2 : f;
    v <= vr && (s -= v);
  }
  return {
    width: s,
    height: l,
    x: d,
    y: c
  };
}
function yr(e, n) {
  const t = Te(e, !0, n === "fixed"), a = t.top + e.clientTop, o = t.left + e.clientLeft, r = Pe(e), i = e.clientWidth * r.x, s = e.clientHeight * r.y, l = o * r.x, d = a * r.y;
  return {
    width: i,
    height: s,
    x: l,
    y: d
  };
}
function Gn(e, n, t) {
  let a;
  if (n === "viewport" || n === "layoutViewport")
    a = br(e, t, n);
  else if (n === "document")
    a = fr(ge(e));
  else if (oe(n))
    a = yr(n, t);
  else {
    const o = Sa(e);
    a = {
      x: n.x - o.x,
      y: n.y - o.y,
      width: n.width,
      height: n.height
    };
  }
  return Et(a);
}
function _r(e, n) {
  const t = n.get(e);
  if (t)
    return t;
  let a = dt(e, [], !1).filter((s) => oe(s) && Xe(s) !== "body"), o = null;
  const r = re(e).position === "fixed";
  let i = r ? Re(e) : e;
  for (; oe(i) && !lt(i); ) {
    const s = re(i), l = Mn(i), d = o ? o.position : r ? "fixed" : "";
    !l && (d === "fixed" || d === "absolute" && s.position === "static") ? a = a.filter((h) => h !== i) : o = s, i = Re(i);
  }
  return n.set(e, a), a;
}
function wr(e) {
  let {
    element: n,
    boundary: t,
    rootBoundary: a,
    strategy: o
  } = e;
  const i = [...t === "clippingAncestors" ? Ot(n) ? [] : _r(n, this._c) : [].concat(t), a], s = Gn(n, i[0], o);
  let l = s.top, d = s.right, c = s.bottom, h = s.left;
  for (let u = 1; u < i.length; u++) {
    const p = Gn(n, i[u], o);
    l = ce(p.top, l), d = De(p.right, d), c = De(p.bottom, c), h = ce(p.left, h);
  }
  return {
    width: d - h,
    height: c - l,
    x: h,
    y: l
  };
}
function Dr(e) {
  const {
    width: n,
    height: t
  } = xa(e);
  return {
    width: n,
    height: t
  };
}
function xr(e, n, t) {
  const a = xe(n), o = ge(n), r = t === "fixed", i = Te(e, !0, r, n);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const l = ue(0);
  if ((a || !r) && ((Xe(n) !== "body" || Ht(o)) && (s = Ft(n)), a)) {
    const u = Te(n, !0, r, n);
    l.x = u.x + n.clientLeft, l.y = u.y + n.clientTop;
  }
  !a && o && (l.x = Bt(o));
  const d = o && !a && !r ? Ma(o, s) : ue(0), c = i.left + s.scrollLeft - l.x - d.x, h = i.top + s.scrollTop - l.y - d.y;
  return {
    x: c,
    y: h,
    width: i.width,
    height: i.height
  };
}
function Gt(e) {
  return re(e).position === "static";
}
function Xn(e, n) {
  if (!xe(e) || re(e).position === "fixed")
    return null;
  if (n)
    return n(e);
  let t = e.offsetParent;
  return ge(e) === t && (t = t.ownerDocument.body), t;
}
function Ca(e, n) {
  const t = k(e);
  if (Ot(e))
    return t;
  if (!xe(e)) {
    let o = Re(e);
    for (; o && !lt(o); ) {
      if (oe(o) && !Gt(o))
        return o;
      o = Re(o);
    }
    return t;
  }
  let a = Xn(e, n);
  for (; a && lr(a) && Gt(a); )
    a = Xn(a, n);
  return a && lt(a) && Gt(a) && !Mn(a) ? t : a || ur(e) || t;
}
const Sr = async function(e) {
  const n = this.getOffsetParent || Ca, t = this.getDimensions, a = await t(e.floating);
  return {
    reference: xr(e.reference, await n(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: a.width,
      height: a.height
    }
  };
};
function Mr(e) {
  return re(e).direction === "rtl";
}
const Ea = {
  convertOffsetParentRelativeRectToViewportRelativeRect: gr,
  getDocumentElement: ge,
  getClippingRect: wr,
  getOffsetParent: Ca,
  getElementRects: Sr,
  getClientRects: mr,
  getDimensions: Dr,
  getScale: Pe,
  isElement: oe,
  isRTL: Mr
};
function Ia(e, n) {
  return e.x === n.x && e.y === n.y && e.width === n.width && e.height === n.height;
}
function Cr(e, n, t) {
  let a = null, o;
  const r = ge(e);
  function i() {
    var c;
    clearTimeout(o), (c = a) == null || c.disconnect(), a = null;
  }
  function s(c, h) {
    c === void 0 && (c = !1), h === void 0 && (h = 1), i();
    const u = e.getBoundingClientRect(), {
      left: p,
      top: g,
      width: m,
      height: f
    } = u;
    if (c || n(), !m || !f)
      return;
    const v = bt(g), _ = bt(r.clientWidth - (p + m)), C = bt(r.clientHeight - (g + f)), S = bt(p), w = {
      rootMargin: -v + "px " + -_ + "px " + -C + "px " + -S + "px",
      threshold: ce(0, De(1, h)) || 1
    };
    let $ = !0;
    function O(y) {
      const D = y[0].intersectionRatio;
      if (!Ia(u, e.getBoundingClientRect()))
        return s();
      if (D !== h) {
        if (!$)
          return s();
        D ? s(!1, D) : o = setTimeout(() => {
          s(!1, 1e-7);
        }, 1e3);
      }
      $ = !1;
    }
    try {
      a = new IntersectionObserver(O, {
        ...w,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      a = new IntersectionObserver(O, w);
    }
    a.observe(e);
  }
  const l = k(e), d = () => s(t);
  return l.addEventListener("resize", d), s(!0), () => {
    l.removeEventListener("resize", d), i();
  };
}
function Er(e, n, t, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: o = !0,
    ancestorResize: r = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: l = !1
  } = a, d = En(e), c = o || r ? [...d ? dt(d) : [], ...n ? dt(n) : []] : [];
  c.forEach((v) => {
    o && v.addEventListener("scroll", t), r && v.addEventListener("resize", t);
  });
  const h = d && s ? Cr(d, t, r) : null;
  let u = -1, p = null;
  i && (p = new ResizeObserver((v) => {
    let [_] = v;
    _ && _.target === d && p && n && (p.unobserve(n), cancelAnimationFrame(u), u = requestAnimationFrame(() => {
      var C;
      (C = p) == null || C.observe(n);
    })), t();
  }), d && !l && p.observe(d), n && p.observe(n));
  let g, m = l ? Te(e) : null;
  l && f();
  function f() {
    const v = Te(e);
    m && !Ia(m, v) && t(), m = v, g = requestAnimationFrame(f);
  }
  return t(), () => {
    var v;
    c.forEach((_) => {
      o && _.removeEventListener("scroll", t), r && _.removeEventListener("resize", t);
    }), h == null || h(), (v = p) == null || v.disconnect(), p = null, l && cancelAnimationFrame(g);
  };
}
const Ir = rr, Ar = ir, Lr = nr, Jn = sr, Rr = tr, Tr = (e, n, t) => {
  const a = /* @__PURE__ */ new Map(), o = t ?? {}, r = {
    ...Ea,
    ...o.platform,
    _c: a
  };
  return er(e, n, {
    ...o,
    platform: r
  });
};
function rn(e) {
  const n = e.parentNode ?? null;
  return n instanceof ShadowRoot ? n.host : n;
}
function $r(e) {
  if (e.transform !== "none" || e.perspective !== "none" || e.filter !== "none")
    return !0;
  const n = e.backdropFilter;
  return !!(n && n !== "none" || e.willChange && /\b(transform|filter|perspective)\b/.test(e.willChange));
}
function Qn(e) {
  let n = rn(e);
  for (; n && !(n === document.body || n === document.documentElement); ) {
    if (n instanceof Element && $r(getComputedStyle(n)))
      return n;
    n = rn(n);
  }
  return window;
}
function Nr(e, n, t) {
  let a = e;
  for (; a && !(a === document.body || a === document.documentElement); ) {
    if (a instanceof Element) {
      const o = a.getBoundingClientRect();
      if (Math.abs(o.x - n) < 2 && Math.abs(o.y - t) < 2)
        return a;
    }
    a = rn(a);
  }
  return null;
}
function zr(e) {
  const n = getComputedStyle(e), t = [];
  n.transform !== "none" && t.push(`transform: ${n.transform}`), n.perspective !== "none" && t.push(`perspective: ${n.perspective}`), n.filter !== "none" && t.push(`filter: ${n.filter}`);
  const a = n.backdropFilter;
  a && a !== "none" && t.push(`backdrop-filter: ${a}`), n.willChange && /\b(transform|filter|perspective)\b/.test(n.willChange) && t.push(`will-change: ${n.willChange}`), n.contain && /\b(paint|layout|strict|content)\b/.test(n.contain) && t.push(`contain: ${n.contain}`);
  const o = n.containerType;
  return o && o !== "normal" && t.push(`container-type: ${o}`), t.join("; ");
}
function Pr(e) {
  const n = e.id ? `#${e.id}` : "", t = typeof e.className == "string" && e.className ? "." + e.className.split(/\s+/).filter(Boolean).slice(0, 2).join(".") : "";
  return `<${e.tagName.toLowerCase()}${n}${t}>`;
}
function Hr(e) {
  const n = e.tolerance ?? 1.5;
  let t = 0, a = 0;
  if (e.offsetParent instanceof Element) {
    const l = e.offsetParent.getBoundingClientRect(), d = getComputedStyle(e.offsetParent);
    t = l.x + (parseFloat(d.borderLeftWidth) || 0), a = l.y + (parseFloat(d.borderTopWidth) || 0);
  }
  const o = e.panel.getBoundingClientRect(), r = o.x - (t + e.expectedX), i = o.y - (a + e.expectedY);
  if (Math.abs(r) < n && Math.abs(i) < n)
    return null;
  const s = Nr(e.reference, r, i);
  return {
    driftX: r,
    driftY: i,
    culprit: s,
    culpritDescription: s ? Pr(s) : "an ancestor element (could not auto-identify)",
    culpritCss: s ? zr(s) : ""
  };
}
function Or(e, n) {
  var o;
  const t = (o = e.closest) == null ? void 0 : o.call(e, "[data-theme]"), a = t == null ? void 0 : t.getAttribute("data-theme");
  a != null && n.setAttribute("data-theme", a);
}
const Fr = { top: "bottom", right: "left", bottom: "top", left: "right" };
function Br(e, n, t) {
  if (!t)
    return;
  const a = n.split("-")[0], o = Fr[a];
  e.style.left = t.x != null ? `${t.x}px` : "", e.style.top = t.y != null ? `${t.y}px` : "", e.style.right = "", e.style.bottom = "", e.style[o] = `-${e.offsetWidth / 2}px`;
}
function Zn(e, n) {
  const t = [Ir(e.offset ?? 4)];
  if (e.matchWidth) {
    const o = e.matchWidth;
    t.push(Jn({
      apply({ rects: r, elements: i }) {
        const s = `${r.reference.width}px`;
        o === "exact" ? i.floating.style.width = s : i.floating.style.minWidth = s;
      }
    }));
  }
  n && t.push(Lr({
    ...e.lockPlacement === !0 ? { fallbackStrategy: "initialPlacement" } : {},
    ...e.flipPadding != null ? { padding: e.flipPadding } : {}
  }));
  const a = e.shift ?? 8;
  if (a !== !1 && t.push(Ar({ padding: a })), e.maxHeight) {
    const o = typeof e.maxHeight == "object" ? e.maxHeight.padding : void 0;
    t.push(Jn({
      padding: o,
      apply({ availableHeight: r, elements: i }) {
        i.floating.style.maxHeight = `${Math.max(0, r)}px`;
      }
    }));
  }
  return e.arrow && t.push(Rr({ element: e.arrow.element, padding: e.arrow.padding })), t;
}
function In(e, n, t = {}) {
  const a = t.strategy ?? "fixed";
  t.inheritThemeFrom && Or(t.inheritThemeFrom, e), e.style.position = a, e.style.left = "0", e.style.top = "0";
  let o = t.placement ?? "bottom-start", r = t.flip ?? !0, i = Zn(t, r);
  const s = t.lockPlacement === "freeze";
  let l = !1;
  const d = !!t.fixedContainingBlock && !t.platform, c = t.platform ?? (d ? { ...Ea, getOffsetParent: () => Qn(e) } : void 0), h = () => {
    var p;
    (p = t.beforeCompute) == null || p.call(t), Tr(n, e, {
      placement: o,
      strategy: a,
      middleware: i,
      ...c ? { platform: c } : {}
    }).then(({ x: g, y: m, placement: f, middlewareData: v }) => {
      var _, C;
      if (e.style.left = `${g}px`, e.style.top = `${m}px`, t.arrow && Br(t.arrow.element, f, v.arrow), s && !l && (l = !0, o = f, r = !1, i = Zn(t, !1)), (_ = t.onPlaced) == null || _.call(t, f), (C = t.onComputed) == null || C.call(t, { x: g, y: m, placement: f }), t.onDrift && n instanceof Element) {
        const S = d ? Qn(e) : window, x = Hr({ panel: e, reference: n, expectedX: g, expectedY: m, offsetParent: S });
        x && t.onDrift(x);
      }
    });
  };
  let u;
  return t.autoUpdate ?? !0 ? u = Er(n, e, h, t.autoUpdateOptions) : h(), {
    update: h,
    destroy() {
      u == null || u(), u = void 0;
    }
  };
}
function Yr(e) {
  return typeof e == "number" ? { show: e, hide: e } : { show: (e == null ? void 0 : e.show) ?? 0, hide: (e == null ? void 0 : e.hide) ?? 0 };
}
function Vr(e) {
  const n = e.container ?? document.body, t = e.placement ?? "top", a = e.visibleClass ?? "is-visible", o = Yr(e.delay), r = document.createElement("div");
  r.setAttribute("role", "tooltip"), e.cssClass && (r.className = e.cssClass), typeof e.content == "string" ? r.textContent = e.content : r.append(e.content);
  let i, s = !1, l, d, c;
  const h = {
    getBoundingClientRect: () => c ?? e.trigger.getBoundingClientRect(),
    contextElement: e.trigger
  }, u = (_) => {
    c = new DOMRect(_.clientX, _.clientY, 0, 0), i == null || i.update();
  }, p = () => {
    l && clearTimeout(l), d && clearTimeout(d), l = d = void 0;
  }, g = () => {
    var C;
    if (p(), s)
      return;
    (C = e.onBeforeShow) == null || C.call(e), s = !0, n.append(r);
    const _ = e.followCursor ? h : e.trigger;
    i = In(r, _, {
      placement: t,
      strategy: e.strategy,
      offset: e.offset ?? 8,
      inheritThemeFrom: e.inheritThemeFrom ?? e.trigger
    }), e.followCursor && e.trigger.addEventListener("mousemove", u), r.classList.add(a);
  }, m = () => {
    p(), s && (s = !1, r.classList.remove(a), e.followCursor && e.trigger.removeEventListener("mousemove", u), i == null || i.destroy(), i = void 0, r.remove());
  }, f = () => {
    p(), o.show > 0 ? l = setTimeout(g, o.show) : g();
  }, v = () => {
    p(), o.hide > 0 ? d = setTimeout(m, o.hide) : m();
  };
  return e.trigger.addEventListener("mouseenter", f), e.trigger.addEventListener("mouseleave", v), e.trigger.addEventListener("focusin", f), e.trigger.addEventListener("focusout", v), {
    element: r,
    get isVisible() {
      return s;
    },
    show: g,
    hide: m,
    destroy() {
      e.trigger.removeEventListener("mouseenter", f), e.trigger.removeEventListener("mouseleave", v), e.trigger.removeEventListener("focusin", f), e.trigger.removeEventListener("focusout", v), m();
    }
  };
}
async function Aa(e, n) {
  if (!e.options.beforeDateSelectCallback)
    return { isValid: !0 };
  try {
    e.isValidating = !0, Ue(e);
    let t;
    if (n instanceof Date)
      t = { picker: e, mode: e.options.selectionMode, date: n };
    else {
      t = { picker: e, mode: e.options.selectionMode, range: n };
      const i = e.options.disabledDatesHandling;
      (i === "split" || i === "individual") && (t.enabledDates = e.getEnabledDatesInRange(n.start, n.end), i === "split" && (t.subRanges = e.splitRangeByDisabled(n.start, n.end)));
    }
    const a = await Promise.resolve(e.options.beforeDateSelectCallback(t));
    he(e), e.isValidating = !1;
    const r = !(n instanceof Date) && Array.isArray(a.adjustedRanges) && a.adjustedRanges.length > 0;
    switch (a.action) {
      case "accept":
        return pe(e), r ? { isValid: !0, adjustedRanges: a.adjustedRanges } : { isValid: !0 };
      case "adjust":
        return r ? (a.message && rt(e, a.message, "info"), { isValid: !0, adjustedRanges: a.adjustedRanges, message: a.message }) : n instanceof Date && a.adjustedDate ? (a.message && rt(e, a.message, "info"), { isValid: !0, adjustedDate: a.adjustedDate, message: a.message }) : typeof n == "object" && "start" in n && a.adjustedStartDate && a.adjustedEndDate ? (a.message && rt(e, a.message, "info"), {
          isValid: !0,
          adjustedStart: a.adjustedStartDate,
          adjustedEnd: a.adjustedEndDate,
          message: a.message
        }) : { isValid: !1, message: a.message || "Invalid adjustment" };
      case "restore":
        return a.showInvalidRange && typeof n == "object" && "start" in n ? {
          isValid: !1,
          message: a.message,
          showInvalidRange: !0,
          invalidStart: n.start,
          invalidEnd: n.end
        } : { isValid: !1, message: a.message };
      case "clear":
        return e.clearSelection(), { isValid: !1, message: a.message };
      default:
        return { isValid: !1, message: "Unknown validation action" };
    }
  } catch (t) {
    return he(e), e.isValidating = !1, H.error("beforeDateSelectCallback error:", t), { isValid: !1, message: "Validation error occurred" };
  }
}
function sn(e) {
  e.summaryOverride = null, e.renderCalendar(), e.updateSummary();
}
function ye(e, n) {
  e.input && !e.requiresApplyButton() && (e.input.value = n);
}
function ea(e, n) {
  var t;
  for (let a = 0; a < e._monthDates.length; a++) {
    const o = e._monthDates[a];
    if (n.getFullYear() !== o.getFullYear() || n.getMonth() !== o.getMonth())
      continue;
    e.activeMonthIndex = a;
    const r = e.calendar.querySelector(
      `.drp__days[data-month-index="${a}"]`
    );
    if (!r) return;
    const i = r.querySelectorAll(
      ".drp__day:not(.drp__day--other-month)"
    ), s = Array.from(i).findIndex((l) => {
      const d = l.dataset.date;
      if (!d) return !1;
      const [c, h, u] = d.split("-").map(Number), p = new Date(c, h - 1, u);
      return e.isSameDay(p, n);
    });
    if (s === -1) return;
    e.focusedDayIndex = s, i.forEach((l) => l.classList.remove("drp__day--focused")), (t = i[s]) == null || t.classList.add("drp__day--focused");
    return;
  }
}
function An(e, n, t, a) {
  return n.adjustedRanges && n.adjustedRanges.length > 0 ? (e._selectedRanges = n.adjustedRanges.map((o) => ({
    start: new Date(o.start),
    end: new Date(o.end)
  })), e._selectedStartDate = new Date(e._selectedRanges[0].start), e._selectedEndDate = new Date(e._selectedRanges[e._selectedRanges.length - 1].end)) : (e._selectedRanges = [], e._selectedStartDate = n.adjustedStart || t, e._selectedEndDate = n.adjustedEnd || a), e.invalidRangeStart = null, e.invalidRangeEnd = null, e._selectedRanges.length > 0 ? e.selectedRanges : { start: e._selectedStartDate, end: e._selectedEndDate };
}
function Yt(e) {
  return e._selectedRanges.length > 0 ? e._selectedRanges.map((n) => `${e.formatDate(n.start)} - ${e.formatDate(n.end)}`).join(", ") : `${e.formatDate(e._selectedStartDate)} - ${e.formatDate(e._selectedEndDate)}`;
}
function Kr(e) {
  const n = e.options.selectionMode;
  if (e.options.pickerMode === "time") {
    const t = e._selectedTime;
    return t && (t.hour !== null || t.minute !== null || t.second !== null) ? e.formatTime(t) : null;
  }
  if (n === "range" && e._selectedStartDate && e._selectedEndDate)
    return Yt(e);
  if (n === "single" && e._selectedDate)
    return e.formatDate(e._selectedDate);
  if (n === "multiple") {
    const t = e._selectedDates.length + e._selectedRanges.length;
    return t > 0 ? `${t} selection(s)` : "";
  }
  return null;
}
async function Ln(e, n, t) {
  if (Ne.debug(" validateRangeAsync called - mode:", e.options.disabledDatesHandling, "start:", n, "end:", t), e.options.disabledDatesHandling === "prevent") {
    if (Ne.debug(" Checking PREVENT mode"), e.hasDisabledDatesInRange(n, t))
      return Ne.debug(" PREVENT mode - range contains disabled dates"), { isValid: !1, message: "Range contains disabled dates" };
  } else if (e.options.disabledDatesHandling === "block" && (Ne.debug(" Checking BLOCK mode"), e.hasDisabledDatesInRange(n, t))) {
    Ne.debug(" BLOCK mode - range contains disabled dates, adjusting");
    const o = e.findLastEnabledBeforeGap(n, t);
    return Ne.debug(" BLOCK mode - adjusted end:", o), { isValid: !0, adjustedStart: n, adjustedEnd: o };
  }
  const a = await Aa(e, { start: n, end: t });
  return a.isValid ? a.adjustedRanges ? { isValid: !0, adjustedRanges: a.adjustedRanges, message: a.message } : a.adjustedStart || a.adjustedEnd ? {
    isValid: !0,
    adjustedStart: a.adjustedStart,
    adjustedEnd: a.adjustedEnd,
    message: a.message
  } : { isValid: !0 } : a.showInvalidRange ? {
    isValid: !1,
    message: a.message,
    showInvalidRange: !0,
    invalidStart: a.invalidStart,
    invalidEnd: a.invalidEnd
  } : { isValid: !1, message: a.message };
}
async function qr(e, n) {
  if (n.classList.contains("drp__day--disabled")) return;
  if (!n.dataset || !n.dataset.date) {
    H.warn("selectDay() - called with invalid element:", n);
    return;
  }
  const [t, a, o] = n.dataset.date.split("-").map(Number), r = new Date(t, a - 1, o);
  let i = null;
  n.classList.contains("drp__day--other-month");
  const s = n.closest(".drp__days");
  if (s && s instanceof HTMLElement) {
    e.activeMonthIndex = parseInt(s.dataset.monthIndex || "0") || 0, Qe.debug(`Col${e.activeMonthIndex} selectDay - activeMonthIndex:`, e.activeMonthIndex);
    const l = s.querySelectorAll(".drp__day:not(.drp__day--other-month)");
    e.focusedDayIndex = Array.from(l).indexOf(n), Qe.debug(`Col${e.activeMonthIndex} selectDay - set focusedDayIndex to:`, e.focusedDayIndex);
  }
  if (e.options.selectionMode === "single") {
    const l = await Aa(e, r);
    if (!l.isValid) {
      Qe.debug("Single mode selection prevented by beforeDateSelectCallback");
      return;
    }
    l.message || pe(e);
    const d = l.adjustedDate || r;
    l.adjustedDate && !e.isSameDay(r, d) && (i = d), e._selectedDate = d, ye(e, e.formatDate(d));
    const c = e.options.pickerMode === "datetime" ? e.selectedDatetime : d;
    e.requiresApplyButton() ? e.pendingSelection = c : e.options.onSelect && e.options.onSelect(c), e.options.positioningMode !== "inline" && e.shouldAutoClose() && e.hide();
  } else if (e.options.selectionMode === "multiple") {
    const l = `${r.getFullYear()}-${String(r.getMonth() + 1).padStart(2, "0")}-${String(r.getDate()).padStart(2, "0")}`, d = e._selectedDates.findIndex((h) => `${h.getFullYear()}-${String(h.getMonth() + 1).padStart(2, "0")}-${String(h.getDate()).padStart(2, "0")}` === l);
    d !== -1 ? e._selectedDates.splice(d, 1) : e._selectedDates.push(new Date(r));
    const c = e._selectedDates.length + e._selectedRanges.length;
    ye(e, c > 0 ? `${c} selection(s)` : ""), e._selectedRanges.length > 0 && e._selectedDates.length > 0 ? e.pendingSelection = [...e._selectedRanges, ...e._selectedDates] : e._selectedRanges.length > 0 ? e.pendingSelection = e._selectedRanges : e.pendingSelection = e._selectedDates;
  } else if (!e._selectedStartDate || e._selectedEndDate)
    e.invalidRangeStart = null, e.invalidRangeEnd = null, e._selectedRanges = [], e._selectedStartDate = r, e._selectedEndDate = null, ye(e, `${e.formatDate(e._selectedStartDate)} - ...`);
  else {
    let l = e._selectedStartDate, d = r;
    r < e._selectedStartDate && (d = e._selectedStartDate, l = r), Qe.debug(" selectDay - calling validateRangeAsync with:", l, d);
    const c = await Ln(e, l, d);
    if (Qe.debug(" selectDay - validation result:", c), !c.isValid) {
      c.message && H.warn("selectDay() - range validation failed:", c.message), c.showInvalidRange && c.invalidStart && c.invalidEnd && (e.invalidRangeStart = c.invalidStart, e.invalidRangeEnd = c.invalidEnd, e._selectedStartDate = null, e._selectedEndDate = null), sn(e);
      return;
    }
    const h = An(e, c, l, d);
    c.message || pe(e), ye(e, Yt(e)), e.requiresApplyButton() ? e.pendingSelection = h : e.options.onSelect && e.options.onSelect(h), e.options.positioningMode === "floating" && e.shouldAutoClose() && e.hide();
  }
  sn(e), i && ea(e, i), e.options.selectionMode === "range" && e._selectedEndDate && ea(e, e._selectedEndDate);
}
function jr(e) {
  if (e.options.pickerMode === "time") return;
  e._monthDates[e.activeMonthIndex] = /* @__PURE__ */ new Date();
  const n = /* @__PURE__ */ new Date();
  e._selectedDate = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  const t = e.options.pickerMode === "datetime" ? e.selectedDatetime : e._selectedDate;
  ye(e, e.formatDate(e._selectedDate)), e.requiresApplyButton() ? e.pendingSelection = t : e.options.onSelect && e.options.onSelect(t), e.renderCalendar(), e.options.positioningMode !== "inline" && e.shouldAutoClose() && e.hide();
}
function Ur(e) {
  e._selectedDate = null, e._selectedStartDate = null, e._selectedEndDate = null, e._selectedRanges = [], e._selectedDates = [], e.pendingSelection = null, e._selectedTime = null, e.dragPreviewStart = null, e.dragPreviewEnd = null, e.hoverPreviewEnd = null, e.invalidRangeStart = null, e.invalidRangeEnd = null, e.focusedDayIndex = null, pe(e), e.input && (e.input.value = ""), sn(e);
}
function Vt(e) {
  return e._selectedTime || (e._selectedTime = { hour: null, minute: null, second: null, ampm: null }), e._selectedTime;
}
function mt(e) {
  const n = e.options.pickerMode;
  let t;
  n === "time" ? t = e.formatTime(e._selectedTime) : n === "datetime" && e._selectedDate ? t = e.formatDate(e._selectedDate) : t = e.formatTime(e._selectedTime), ye(e, t);
  const a = e.selectedDatetime;
  e.requiresApplyButton() ? e.pendingSelection = a : e.options.onSelect && e.options.onSelect(a), e.renderCalendar();
}
function qe(e, n, t) {
  const a = Vt(e);
  let o = n;
  if (t) {
    const r = a.ampm === "pm" || a.ampm === null && (a.hour ?? 0) >= 12;
    n === 12 ? o = r ? 12 : 0 : o = r ? n + 12 : n, a.ampm = o >= 12 ? "pm" : "am";
  }
  a.hour = o, mt(e);
}
function Kt(e, n) {
  const t = Vt(e);
  t.minute = n, mt(e);
}
function Rn(e, n) {
  const t = Vt(e);
  t.second = n, mt(e);
}
function La(e, n) {
  const t = Vt(e);
  if (t.hour !== null) {
    const a = t.hour >= 12;
    n === "pm" && !a ? t.hour += 12 : n === "am" && a && (t.hour -= 12);
  }
  t.ampm = n, mt(e);
}
function Wr(e, n, t) {
  qe(e, n, t), e.clockStep = "minutes", e.renderCalendar();
}
function kr(e, n) {
  const t = e.options.timeStep || 1, a = Math.round(n / t) * t % 60;
  Kt(e, a);
}
function Gr(e, n) {
  e.clockStep = n, e.renderCalendar();
}
function Xr(e, n) {
  const t = n.closest(".drp__wheel-column");
  if (!t) return;
  const a = n.closest("[data-wheel-value]");
  if (!a) return;
  const o = t.dataset.wheelList, r = a.offsetHeight || 36, i = a.offsetTop - (t.clientHeight - r) / 2;
  e.wheelScrollLock = !0, t.scrollTo({ top: Math.max(0, i), behavior: "smooth" }), window.setTimeout(() => {
    e.wheelScrollLock = !1, o && Ra(e, t, o);
  }, 220);
}
function Ra(e, n, t) {
  var p;
  const a = Array.from(n.querySelectorAll("[data-wheel-value]"));
  if (a.length === 0) return;
  const o = a[0].offsetHeight || 36, r = a[0].offsetTop, i = n.scrollTop + n.clientHeight / 2, s = (i - r - o / 2) / o, l = Math.max(0, Math.min(a.length - 1, Math.round(s)));
  console.log("[wheel] commit", {
    listKey: t,
    scrollTop: n.scrollTop,
    clientHeight: n.clientHeight,
    firstItemTop: r,
    firstItemOffsetHeight: a[0].offsetHeight,
    itemH: o,
    itemCount: a.length,
    centerOffset: i,
    rawIdx: s.toFixed(4),
    idx: l,
    centeredValue: (p = a[l]) == null ? void 0 : p.dataset.wheelValue
  });
  const d = a[l].dataset.wheelValue;
  if (d === void 0) return;
  if (t === "ampm") {
    (d === "am" || d === "pm") && La(e, d);
    return;
  }
  const c = parseInt(d, 10);
  if (isNaN(c)) return;
  const h = e.options.hourCycle === "h12", u = e._selectedTime || { hour: null, minute: null, second: null };
  if (t === "hours")
    if (h) {
      if ((u.hour !== null ? e.toDisplayHour(u.hour) : -1) === c) return;
      qe(e, c, !0);
    } else {
      if (u.hour === c) return;
      qe(e, c, !1);
    }
  else if (t === "minutes") {
    if (u.minute === c) return;
    Kt(e, c);
  } else if (t === "seconds") {
    if (u.second === c) return;
    Rn(e, c);
  }
}
function Jr(e, n) {
  const t = n.dataset.compactField;
  if (!t || n.isContentEditable) return;
  const a = n.textContent || "";
  let o = !1;
  n.contentEditable = "true", n.focus();
  const r = document.createRange();
  r.selectNodeContents(n);
  const i = window.getSelection();
  i && (i.removeAllRanges(), i.addRange(r));
  const s = () => {
    n.contentEditable = "false", n.removeEventListener("blur", u), n.removeEventListener("keydown", p), n.removeEventListener("input", h);
  }, l = () => {
    const g = n.closest(".drp__compact-row");
    if (!g) return null;
    const m = Array.from(g.querySelectorAll("[data-compact-field]")), f = m.indexOf(n);
    return f >= 0 && f + 1 < m.length ? m[f + 1] : null;
  }, d = e.options.hourCycle === "h12", c = t === "hours" ? d ? 12 : 23 : 59, h = () => {
    const g = (n.textContent || "").replace(/\D/g, "");
    if (g.length === 0) return;
    const m = parseInt(g, 10);
    if (isNaN(m) || !(g.length >= 2 || g.length === 1 && m * 10 > c)) return;
    const v = l();
    v ? v.focus() : n.blur();
  }, u = () => {
    if (o) {
      s(), e.renderCalendar();
      return;
    }
    s();
    const m = (n.textContent || "").replace(/\D/g, "");
    if (m === "") {
      e.renderCalendar();
      return;
    }
    let f = parseInt(m, 10);
    if (isNaN(f)) {
      e.renderCalendar();
      return;
    }
    const v = e.options.timeStep || 1;
    t === "hours" ? d ? (f = Math.max(1, Math.min(12, f)), qe(e, f, !0)) : (f = Math.max(0, Math.min(23, f)), qe(e, f, !1)) : t === "minutes" ? (f = Math.max(0, Math.min(59, f)), f = Math.round(f / v) * v % 60, Kt(e, f)) : t === "seconds" && (f = Math.max(0, Math.min(59, f)), f = Math.round(f / v) * v % 60, Rn(e, f));
  }, p = (g) => {
    if (g.key === "Enter")
      g.preventDefault(), n.blur();
    else if (g.key === "Escape")
      g.preventDefault(), n.textContent = a, o = !0, n.blur();
    else {
      if (g.key === "Tab")
        return;
      if (g.key === "ArrowUp" || g.key === "ArrowDown") {
        g.preventDefault();
        const m = g.key === "ArrowUp" ? 1 : -1, f = t === "hours" ? 1 : e.options.timeStep || 1, _ = (parseInt((n.textContent || "").replace(/\D/g, ""), 10) || 0) + m * f;
        n.textContent = String(_);
        const C = document.createRange();
        C.selectNodeContents(n);
        const S = window.getSelection();
        S && (S.removeAllRanges(), S.addRange(C));
      } else if (g.key.length === 1) {
        if (!/^\d$/.test(g.key)) {
          g.preventDefault();
          return;
        }
        const m = window.getSelection(), f = !!(m && m.toString().length > 0 && m.anchorNode && n.contains(m.anchorNode)), v = (n.textContent || "").length;
        !f && v >= 2 && g.preventDefault();
      }
    }
  };
  n.addEventListener("blur", u), n.addEventListener("keydown", p), n.addEventListener("input", h);
}
function Qr(e) {
  const n = /* @__PURE__ */ new Date();
  e.options.pickerMode === "datetime" && (e._selectedDate = new Date(n.getFullYear(), n.getMonth(), n.getDate()), e._monthDates && e._monthDates.length > 0 && (e._monthDates[e.activeMonthIndex || 0] = new Date(n.getFullYear(), n.getMonth(), 1))), e._selectedTime = {
    hour: n.getHours(),
    minute: n.getMinutes(),
    second: n.getSeconds(),
    ampm: n.getHours() >= 12 ? "pm" : "am"
  }, mt(e);
}
function Zr(e) {
  if (e.summaryOverride = null, e.input) {
    const n = Kr(e);
    n !== null && (e.input.value = n);
  }
  e.pendingSelection && (e.options.onSelect && e.options.onSelect(e.pendingSelection), e.pendingSelection = null), e.options.selectionMode === "range" ? (e.committedStartDate = e._selectedStartDate, e.committedEndDate = e._selectedEndDate, e.committedRanges = e._selectedRanges.map((n) => ({
    start: new Date(n.start),
    end: new Date(n.end)
  }))) : e.options.selectionMode === "single" && (e.committedDate = e._selectedDate), e.options.pickerMode !== "date" && (e.committedTime = e._selectedTime ? { ...e._selectedTime } : null), e.options.positioningMode !== "inline" && e.hide();
}
function ei(e) {
  e.options.selectionMode === "range" && e.calendar.querySelectorAll(".drp__day:not(.drp__day--disabled)").forEach((t) => {
    t.addEventListener("mousedown", (a) => {
      if (e.isAspectLocked("selection")) return;
      const o = a, r = t, i = o.clientX, s = o.clientY, l = 5;
      let d = !1, c = !1;
      const h = r.classList.contains("drp__day--range-start"), u = r.classList.contains("drp__day--range-end");
      let p;
      h && e._selectedStartDate && e._selectedEndDate ? p = "start" : u && e._selectedStartDate && e._selectedEndDate ? p = "end" : p = "start";
      const g = (f) => {
        const v = Math.abs(f.clientX - i), _ = Math.abs(f.clientY - s);
        !d && (v > l || _ > l) && (d = !0), d && !c && (c = !0, Ta(e, o, p, r), document.removeEventListener("mousemove", g), document.removeEventListener("mouseup", m));
      }, m = () => {
        document.removeEventListener("mousemove", g), document.removeEventListener("mouseup", m);
      };
      document.addEventListener("mousemove", g), document.addEventListener("mouseup", m);
    });
  });
}
function Ta(e, n, t, a) {
  n.preventDefault(), n.stopPropagation(), e.isDragging = !0, e.draggingType = t, e.invalidRangeStart = null, e.invalidRangeEnd = null, e._selectedRanges = [];
  const o = a, r = o.dataset.date;
  let i = null;
  if (r) {
    const [s, l, d] = r.split("-").map(Number);
    i = new Date(s, l - 1, d);
  }
  !e._selectedStartDate && !e._selectedEndDate ? i && (e.originalStartDate = i, e.originalEndDate = null, e.draggingType = "end") : i && e._selectedStartDate && !e._selectedEndDate ? i.getTime() === e._selectedStartDate.getTime() ? (e.originalStartDate = new Date(e._selectedStartDate), e.originalEndDate = null) : (e._selectedStartDate = null, e._selectedEndDate = null, e.focusedDayIndex = null, e.calendar.querySelectorAll(".drp__day--range-start, .drp__day--range-end, .drp__day--selected, .drp__day--focused").forEach((l) => {
    l.classList.remove("drp__day--range-start", "drp__day--range-end", "drp__day--selected", "drp__day--focused");
  }), e.originalStartDate = i, e.originalEndDate = null, e.draggingType = "end") : (e._selectedStartDate && (e.originalStartDate = new Date(e._selectedStartDate)), e._selectedEndDate && (e.originalEndDate = new Date(e._selectedEndDate))), e.hoverPreviewEnd && (e.hoverPreviewEnd = null, e.updateHoverPreview()), o.classList.add("drp__day--dragging"), ze.debug(`Started dragging ${t} date`), e.onDragMoveBound = (s) => $a(e, s), e.onDragEndBound = async (s) => await Na(e), document.addEventListener("mousemove", e.onDragMoveBound), document.addEventListener("mouseup", e.onDragEndBound), document.body.style.cursor = "grabbing";
}
function $a(e, n) {
  if (!e.isDragging) return;
  let t = null;
  e.containerElement instanceof ShadowRoot && "elementsFromPoint" in e.containerElement ? t = e.containerElement.elementsFromPoint(n.clientX, n.clientY)[0] || null : t = document.elementFromPoint(n.clientX, n.clientY);
  const a = t == null ? void 0 : t.closest(".drp__nav--prev"), o = t == null ? void 0 : t.closest(".drp__nav--next");
  if (a || o) {
    if (!e.navInterval) {
      const u = (a || o).closest(".drp__month");
      if (u && u instanceof HTMLElement) {
        const p = parseInt(u.dataset.monthIndex || "0"), g = !!a;
        g ? e.prevMonth(p) : e.nextMonth(p), e.navInterval = window.setInterval(() => {
          g ? e.prevMonth(p) : e.nextMonth(p);
        }, 1e3);
      }
    }
    return;
  } else
    e.navInterval && (clearInterval(e.navInterval), e.navInterval = null);
  const r = t;
  if (!r || !r.classList.contains("drp__day")) return;
  const i = r.dataset.date;
  if (!i) return;
  const [s, l, d] = i.split("-").map(Number);
  let c = new Date(s, l - 1, d);
  if (r.classList.contains("drp__day--disabled")) {
    const h = e.draggingType === "start" ? e.originalEndDate && c > e.originalEndDate ? "backward" : "forward" : e.originalStartDate && c < e.originalStartDate ? "forward" : "backward";
    c = It(e, c, h);
  }
  if (e.draggingType === "start" && e.originalEndDate ? (e.dragPreviewStart = c, e.dragPreviewEnd = e.originalEndDate, e.dragPreviewStart > e.dragPreviewEnd && ([e.dragPreviewStart, e.dragPreviewEnd] = [e.dragPreviewEnd, e.dragPreviewStart], e.draggingType = "end")) : e.originalStartDate && (e.dragPreviewStart = e.originalStartDate, e.dragPreviewEnd = c, e.dragPreviewEnd < e.dragPreviewStart && ([e.dragPreviewStart, e.dragPreviewEnd] = [e.dragPreviewEnd, e.dragPreviewStart], e.draggingType = "start")), e.dragPreviewStart && e.dragPreviewEnd) {
    const h = e.options.disabledDatesHandling;
    if (ze.debug("onDragMove - mode:", h, "start:", e.dragPreviewStart, "end:", e.dragPreviewEnd), h === "prevent" && e.hasDisabledDatesInRange(e.dragPreviewStart, e.dragPreviewEnd)) {
      ze.debug("PREVENT mode - range contains disabled dates, blocking preview update");
      return;
    }
  }
  e.updateDragPreview();
}
async function Na(e, n) {
  if (!e.isDragging) return;
  ze.debug("Ended dragging, finalizing selection");
  let t = !1;
  if (e.dragPreviewStart && e.dragPreviewEnd) {
    let a = It(e, e.dragPreviewStart, "forward"), o = It(e, e.dragPreviewEnd, "backward");
    a > o && ([a, o] = [o, a]), ze.debug("onDragEnd - calling validateRangeAsync with:", a, o);
    const r = await Ln(e, a, o);
    if (ze.debug("onDragEnd - validation result:", r), !r.isValid)
      r.message && H.warn("onDragEnd() - drag validation failed:", r.message), r.showInvalidRange && r.invalidStart && r.invalidEnd && (e.invalidRangeStart = r.invalidStart, e.invalidRangeEnd = r.invalidEnd, e._selectedStartDate = null, e._selectedEndDate = null), t = !1;
    else {
      const i = An(e, r, a, o);
      t = !0, r.message || pe(e), ye(e, Yt(e)), e.requiresApplyButton() ? e.pendingSelection = i : e.options.onSelect && e.options.onSelect(i);
    }
  }
  if (e.isDragging = !1, e.draggingType = null, e.dragPreviewStart = null, e.dragPreviewEnd = null, e.calendar.querySelectorAll(".drp__day--dragging").forEach((a) => {
    a.classList.remove("drp__day--dragging");
  }), e.onDragMoveBound && document.removeEventListener("mousemove", e.onDragMoveBound), e.onDragEndBound && document.removeEventListener("mouseup", e.onDragEndBound), e.navInterval && (clearInterval(e.navInterval), e.navInterval = null), document.body.style.cursor = "", e.summaryOverride = null, e.renderCalendar(), e.updateSummary(), e._selectedEndDate) {
    const a = e._selectedEndDate;
    for (let o = 0; o < e._monthDates.length; o++) {
      const r = e._monthDates[o];
      if (a.getFullYear() === r.getFullYear() && a.getMonth() === r.getMonth()) {
        e.activeMonthIndex = o;
        const i = e.calendar.querySelector(`.drp__days[data-month-index="${o}"]`);
        if (i) {
          const s = i.querySelectorAll(".drp__day:not(.drp__day--other-month)"), l = Array.from(s).findIndex((d) => {
            const c = d.dataset.date;
            if (!c) return !1;
            const [h, u, p] = c.split("-").map(Number), g = new Date(h, u - 1, p);
            return e.isSameDay(g, a);
          });
          l !== -1 && (e.focusedDayIndex = l, s.forEach((d) => d.classList.remove("drp__day--focused")), s[l] && s[l].classList.add("drp__day--focused"));
        }
        break;
      }
    }
  }
  e.options.positioningMode !== "inline" && e.shouldAutoClose() && t && e.hide();
}
function It(e, n, t = "forward") {
  let o = new Date(n);
  if (o.setHours(0, 0, 0, 0), !e.isDateDisabled(o))
    return o;
  const r = t === "forward" ? 1 : -1;
  for (let s = 1; s <= 60; s++) {
    const l = new Date(n);
    if (l.setDate(l.getDate() + s * r), l.setHours(0, 0, 0, 0), !e.isDateDisabled(l))
      return l;
  }
  const i = -r;
  for (let s = 1; s <= 60; s++) {
    const l = new Date(n);
    if (l.setDate(l.getDate() + s * i), l.setHours(0, 0, 0, 0), !e.isDateDisabled(l))
      return l;
  }
  return n;
}
function ti(e, n) {
  const t = n.target, a = t.value, o = t.selectionStart || 0, r = e._previousInputValue || "", i = a.length < r.length, { separator: s } = e.formatInfo;
  if (e.options.selectionMode === "range") {
    const l = a.replace(new RegExp(`[^0-9${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\- ]`, "g"), ""), d = za(e, l);
    if (d !== a) {
      t.value = d;
      let c = o;
      if (i)
        c = o;
      else if (d.length > a.length)
        if (d.includes(" - ") && !a.includes(" - ")) {
          const h = d.indexOf(" - ");
          o >= h && o <= h + 3 ? c = h + 3 : c = o + (d.length - a.length);
        } else
          c = o + (d.length - a.length);
      t.setSelectionRange(c, c);
    }
  } else {
    const l = a.replace(new RegExp(`[^0-9${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}]`, "g"), ""), d = je(e, l);
    if (d !== a) {
      t.value = d;
      let c = o;
      if (i)
        c = o;
      else if (d.length > a.length && d[o] === s)
        c = o + 1;
      else if (d.length > a.length) {
        const h = (a.substring(0, o).match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length, p = (d.substring(0, o).match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length - h;
        c = o + p;
      }
      t.setSelectionRange(c, c);
    }
  }
  e._previousInputValue = t.value, qt(e);
}
function je(e, n) {
  var c, h, u;
  const { separator: t, parts: a, maxLength: o } = e.formatInfo, r = n.replace(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), ""), i = a.year ? a.year.length : 4, s = [
    { type: "year", pos: ((c = a.year) == null ? void 0 : c.index) ?? 0, length: i },
    { type: "month", pos: ((h = a.month) == null ? void 0 : h.index) ?? 1, length: 2 },
    { type: "day", pos: ((u = a.day) == null ? void 0 : u.index) ?? 2, length: 2 }
  ].sort((p, g) => p.pos - g.pos);
  let l = "", d = 0;
  for (let p = 0; p < s.length; p++) {
    const g = s[p], m = r.substring(d, d + g.length);
    if (!m) break;
    l += m, d += m.length, p < s.length - 1 && m.length === g.length && (l += t);
  }
  return l.substring(0, o);
}
function za(e, n) {
  const { maxLength: t } = e.formatInfo, a = " - ";
  let o = "", r = "", i = !1;
  const s = n.indexOf(a);
  s !== -1 ? (o = n.substring(0, s), r = n.substring(s + a.length), i = !0) : n.length > t ? (o = n.substring(0, t), r = n.substring(t).replace(/^[-\s]+/, ""), i = !0) : o = n;
  const l = je(e, o);
  if (l.length === t) {
    if (!i)
      return l + a;
    const d = je(e, r);
    return l + a + d;
  }
  return l;
}
function ni(e, n) {
  const { key: t, ctrlKey: a, metaKey: o } = n, { separator: r } = e.formatInfo;
  if (e.calendar.classList.contains("drp__picker--visible") && ["ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(t)) {
    n.preventDefault();
    return;
  }
  if (!([
    "Backspace",
    "Delete",
    "Tab",
    "Escape",
    "Enter",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End"
  ].includes(t) || a || o)) {
    if (t === r) {
      const s = n.target, l = s.selectionStart || 0, d = s.value;
      let c = 0;
      for (let u = l - 1; u >= 0; u--)
        if (d[u] === r || d[u] === " ") {
          c = u + 1;
          break;
        }
      const h = d.substring(c, l);
      if (/^\d$/.test(h)) {
        n.preventDefault();
        const u = d.substring(0, c) + "0" + h + r + d.substring(l);
        s.value = u;
        const p = c + 2 + r.length;
        s.setSelectionRange(p, p), e._previousInputValue = u, s.dispatchEvent(new Event("input", { bubbles: !0 }));
        return;
      }
    }
    e.options.selectionMode === "range" ? !/^\d$/.test(t) && t !== r && t !== " " && t !== "-" && n.preventDefault() : !/^\d$/.test(t) && t !== r && n.preventDefault();
  }
}
function ai(e, n) {
  var u;
  n.preventDefault();
  const t = ((u = n.clipboardData) == null ? void 0 : u.getData("text")) || "", { separator: a } = e.formatInfo, o = t.replace(new RegExp(`[^0-9${a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}]`, "g"), ""), r = je(e, o), i = n.target, s = i.selectionStart || 0, l = i.selectionEnd || 0, d = i.value, c = d.substring(0, s) + r + d.substring(l);
  i.value = je(e, c);
  const h = s + r.length;
  i.setSelectionRange(h, h), i.dispatchEvent(new Event("input", { bubbles: !0 })), qt(e);
}
function qt(e) {
  if (!e.input || e.options.pickerMode !== "date")
    return;
  const n = e.input.value;
  if (nt.debug("updateCalendarFromInput - value:", n), !n) {
    e.clearSelection(), e.renderCalendar();
    return;
  }
  const { separator: t, parts: a, maxLength: o } = e.formatInfo;
  if (nt.debug("Format info:", { separator: t, parts: a, maxLength: o }), e.options.selectionMode === "range") {
    let i = null, s = "";
    const l = n.indexOf(" - ");
    if (l !== -1 ? (i = n.substring(0, l), s = n.substring(l + 3)) : n.length > o && (i = n.substring(0, o), s = n.substring(o).replace(/^[-\s]+/, "")), i !== null) {
      nt.debug("Range parts - start:", i, "end:", s);
      const d = yt(e, i, "start");
      let c = !1;
      s ? c = yt(e, s, "end") : e._selectedEndDate = null, d && c && e._selectedStartDate && e._selectedEndDate && oi(e);
      return;
    }
  }
  const r = e.options.selectionMode === "range" ? "start" : "single";
  yt(e, n, r);
}
function yt(e, n, t = "single") {
  const { separator: a, parts: o, maxLength: r } = e.formatInfo, i = n.split(a);
  let s = null, l = null, d = null;
  if (i.forEach((c, h) => {
    if (c) {
      if (o.year && o.year.index === h) {
        const u = parseInt(c, 10);
        o.year.length === 4 && c.length === 4 ? s = u : o.year.length === 2 && c.length === 2 && (s = u < 100 ? u + 2e3 : u);
      } else if (o.month && o.month.index === h) {
        const u = parseInt(c, 10);
        c.length === 2 && u >= 1 && u <= 12 && (l = u);
      } else if (o.day && o.day.index === h) {
        const u = parseInt(c, 10);
        c.length === 2 && u >= 1 && u <= 31 && (d = u);
      }
    }
  }), nt.debug(`parseAndUpdateSingleDate(${t}) - year:`, s, "month:", l, "day:", d), s !== null || l !== null) {
    const c = s || (/* @__PURE__ */ new Date()).getFullYear(), h = l !== null ? l - 1 : (/* @__PURE__ */ new Date()).getMonth();
    if (e.options.selectionMode === "single") {
      e._monthDates = [];
      for (let u = 0; u < e.options.visibleMonthsCount; u++) {
        const p = new Date(c, h + u, 1);
        e._monthDates.push(p);
      }
    } else if (e.options.selectionMode === "range" && (t === "start" || !e._selectedStartDate)) {
      e._monthDates = [];
      for (let u = 0; u < e.options.visibleMonthsCount; u++)
        e._monthDates.push(new Date(c, h + u, 1));
    }
    e.renderCalendar();
  }
  if (s !== null && l !== null && d !== null) {
    const c = new Date(s, l - 1, d);
    if (c.getMonth() === l - 1)
      return e.summaryOverride = null, e._selectedRanges = [], t === "single" ? e._selectedDate = c : t === "start" ? e._selectedStartDate = c : t === "end" && (e._selectedEndDate = c), e.renderCalendar(), e.options.selectionMode === "range" && e.updateSummary(), nt.debug(`Set ${t} date:`, c), !0;
  }
  return !1;
}
async function oi(e) {
  if (e._committingTypedRange) return;
  e._committingTypedRange = !0;
  let n = e._selectedStartDate, t = e._selectedEndDate;
  n > t && ([n, t] = [t, n]);
  try {
    const a = await Ln(e, n, t);
    if (!a.isValid) {
      a.showInvalidRange && a.invalidStart && a.invalidEnd && (e.invalidRangeStart = a.invalidStart, e.invalidRangeEnd = a.invalidEnd, e._selectedStartDate = null, e._selectedEndDate = null), e._selectedRanges = [], e.renderCalendar(), e.updateSummary();
      return;
    }
    const o = An(e, a, n, t);
    a.message || pe(e), ye(e, Yt(e)), e.requiresApplyButton() ? e.pendingSelection = o : e.options.onSelect && e.options.onSelect(o), e.renderCalendar(), e.updateSummary();
  } finally {
    e._committingTypedRange = !1;
  }
}
function ri(e, n) {
  e.positioningDriftWarned || (e.positioningDriftWarned = !0, console.warn(
    `[@keenmate/web-daterangepicker] Calendar rendered ${n.driftX.toFixed(0)}px / ${n.driftY.toFixed(0)}px away from where the library positioned it. Most likely culprit: ${n.culpritDescription}` + (n.culpritCss ? ` (has ${n.culpritCss})` : "") + ".\nAn ancestor of <web-daterangepicker> establishes a fixed-positioning containing block that the library's heuristic doesn't recognize. Fix on your side: replace the property with `transform: translateZ(0)` on that ancestor, OR move the trigger out of that ancestor's subtree. If neither is acceptable, please file an issue at https://github.com/keenmate/web-daterangepicker/issues with the ancestor's computed CSS."
  ));
}
let at = null, ot = 0, ln = null;
function ii() {
  ot === 0 && (ln = document.body.style.overflow, document.body.style.overflow = "hidden"), ot++;
}
function si() {
  ot = Math.max(0, ot - 1), ot === 0 && (document.body.style.overflow = ln ?? "", ln = null);
}
function li(e) {
  if (e.modalBackdrop) return e.modalBackdrop;
  const n = document.createElement("div");
  return n.className = "drp__backdrop", n.addEventListener("click", () => {
    we.debug("Backdrop clicked - closing modal"), jt(e);
  }), e.containerElement.appendChild(n), e.modalBackdrop = n, n;
}
function Pa(e) {
  var t;
  if (e.options.positioningMode === "inline" || e.isAspectLocked("open") || e.calendar.classList.contains("drp__picker--visible") || (t = e.input) != null && t.disabled)
    return;
  we.debug("show() - adding visible class"), e.requiresApplyButton() && e.input && (e.originalInputValue = e.input.value, we.debug("show() - stored original input value:", e.originalInputValue)), e.options.pickerMode !== "date" && (e.timePickerOpenSnapshot = /* @__PURE__ */ new Date(), e.forceTimePickerScroll = !0, e.clockStep = "hours", e.forceWheelScroll = !0), qt(e), e.isFirstRender ? (e.renderCalendar(), e.isFirstRender = !1, Oa(e)) : e.options.pickerMode !== "date" && e.renderCalendar();
  const n = e.options.positioningMode === "modal";
  n && (li(e).classList.add("drp__backdrop--visible"), ii(), e.input && document.activeElement === e.input ? (e.modalRestoreFocus = !0, e.input.blur()) : e.modalRestoreFocus = !1, e.calendar.classList.add("drp__picker--modal")), e.calendar.classList.add("drp__picker--visible"), e.setCalendarActive(), we.debug("show() - calendar classes:", e.calendar.className), n ? requestAnimationFrame(() => {
    const a = e.calendar, o = getComputedStyle(a), r = a.getBoundingClientRect(), i = a.querySelector(".drp__months, .drp__months--grid"), s = i == null ? void 0 : i.getBoundingClientRect(), l = a.querySelectorAll(".drp__month"), d = Array.from(l).filter((c) => getComputedStyle(c).display !== "none");
    console.warn("[drp modal-debug] show() — modal sizing report", {
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      modalCssWidth: o.width,
      modalCssMaxWidth: o.maxWidth,
      modalCssMinWidth: o.minWidth,
      modalRectWidth: r.width,
      modalRectHeight: r.height,
      monthsContainerClass: i == null ? void 0 : i.className,
      monthsContainerWidth: s == null ? void 0 : s.width,
      monthsContainerCssWidth: i ? getComputedStyle(i).width : null,
      totalMonthEls: l.length,
      visibleMonthEls: d.length,
      firstMonthCssMinWidth: l[0] ? getComputedStyle(l[0]).minWidth : null,
      firstMonthRectWidth: l[0] ? l[0].getBoundingClientRect().width : null,
      containerQueryActive: a.matches(":is(.drp__picker--modal)") && r.width <= 600,
      mediaQueryTier: window.matchMedia("(max-width: 480px)").matches ? "xs" : window.matchMedia("(min-width: 481px) and (max-width: 640px)").matches ? "sm" : window.matchMedia("(min-width: 641px) and (max-width: 768px)").matches ? "md" : window.matchMedia("(min-width: 769px) and (max-width: 1024px)").matches ? "lg" : window.matchMedia("(min-width: 1025px)").matches ? "xl" : "?"
    });
  }) : (e.calendarAnchor = In(e.calendar, e.input, {
    placement: e.options.calendarPlacement || "bottom-start",
    strategy: "fixed",
    offset: 8,
    flipPadding: 8,
    shift: 8,
    // Cap the calendar to the viewport-available height (it scrolls its
    // months area internally); header/action bar stay pinned.
    maxHeight: { padding: 8 },
    // Narrow the containing-block heuristic to what browsers honour for
    // `position: fixed` (ignore contain/container-type — the pure-admin
    // `.pa-layout__main` case), resolved from the FLOATING element (the calendar).
    fixedContainingBlock: !0,
    // The calendar's OWN size changes must not re-trigger a reposition
    // (resize→reposition→re-hover loop); reposition only on scroll/ancestor moves.
    autoUpdateOptions: { elementResize: !1 },
    // One-shot drift warning if an unrecognized ancestor CB still shifts the panel.
    onDrift: (a) => ri(e, a)
  }), at = () => jt(e), window.addEventListener("resize", at));
}
function jt(e) {
  if (e.options.positioningMode === "inline" || !e.calendar.classList.contains("drp__picker--visible"))
    return;
  const n = e.options.positioningMode === "modal";
  e.calendarAnchor && (e.calendarAnchor.destroy(), e.calendarAnchor = null), at && (window.removeEventListener("resize", at), at = null), n && (e.modalBackdrop && e.modalBackdrop.classList.remove("drp__backdrop--visible"), si(), e.calendar.classList.remove("drp__picker--modal"), e.modalRestoreFocus && e.input && e.input.focus(), e.modalRestoreFocus = !1), e.calendar.classList.remove("drp__picker--visible"), e.isCalendarActive = !1, e.hoverPreviewEnd = null, e.requiresApplyButton() && e.pendingSelection && e.input && (we.debug("hide() - restoring original input value:", e.originalInputValue), e.originalInputValue !== null && (e.input.value = e.originalInputValue), e.options.selectionMode === "range" ? (e._selectedStartDate = e.committedStartDate, e._selectedEndDate = e.committedEndDate, e._selectedRanges = (e.committedRanges || []).map((t) => ({
    start: new Date(t.start),
    end: new Date(t.end)
  }))) : e.options.selectionMode === "single" && (e._selectedDate = e.committedDate), e.options.pickerMode !== "date" && (e._selectedTime = e.committedTime ? { ...e.committedTime } : null), we.debug("hide() - reverted selection state")), e.pendingSelection = null, e.timePickerOpenSnapshot = null;
  for (let t = 0; t < e.rollingSelectorOpenByColumn.length; t++)
    e.rollingSelectorOpenByColumn[t] = !1;
  e.isFirstRender || e.renderCalendar(), e.calendar.style.maxHeight = "", e.calendar.style.overflowY = "";
}
function di(e) {
  e.calendar.classList.contains("drp__picker--visible") ? jt(e) : Pa(e);
}
function ci(e) {
  var n;
  e.input && e.options.positioningMode !== "modal" && ((n = e.calendarAnchor) == null || n.update());
}
function ui(e, n, t) {
  var a;
  !e.tooltip || !e.tooltipArrow || (e.currentTooltipTarget = n, e.tooltip.innerHTML = t, e.tooltip.appendChild(e.tooltipArrow), e.tooltip.classList.add("drp__tooltip--visible"), (a = e.tooltipAnchor) == null || a.destroy(), e.tooltipAnchor = In(e.tooltip, n, {
    placement: "top",
    strategy: "fixed",
    offset: 6,
    shift: 5,
    arrow: { element: e.tooltipArrow },
    fixedContainingBlock: !0,
    autoUpdate: !1
  }));
}
function hi(e) {
  var n;
  e.tooltip && ((n = e.tooltipAnchor) == null || n.destroy(), e.tooltipAnchor = void 0, e.tooltip.classList.remove("drp__tooltip--visible"), e.currentTooltipTarget = void 0);
}
function pi(e, n) {
  var t, a;
  switch (n) {
    case "message":
      return ((t = e.messageElement) == null ? void 0 : t.querySelector(".drp__message-text")) || e.messageElement || null;
    case "summary":
      return e.summaryElement || ((a = e.calendar) == null ? void 0 : a.querySelector(".drp__summary")) || null;
    case "calendar":
    default:
      return e.calendar || null;
  }
}
function Ha(e) {
  var n;
  return e.summaryElement || ((n = e.calendar) == null ? void 0 : n.querySelector(".drp__summary")) || null;
}
function Ue(e, n = "calendar") {
  var o;
  if (e.loaders || (e.loaders = {}), e.loaders[n]) return;
  const t = pi(e, n);
  if (!t) {
    we.warn(`showLoader() - mount for target '${n}' not found`);
    return;
  }
  if (n === "calendar") {
    const r = document.createElement("div");
    r.className = "drp__loader-overlay", r.innerHTML = '<div class="drp__loader"></div>', t.appendChild(r), e.loaders[n] = r;
    return;
  }
  const a = document.createElement("span");
  a.className = "drp__inline-loader", n === "message" && e.messageElement ? e.messageElement.classList.add("drp__message--loading", "drp__message--visible") : n === "summary" && ((o = Ha(e)) == null || o.classList.add("drp__summary--loading", "drp__summary--visible")), t.appendChild(a), e.loaders[n] = a;
}
function he(e, n = "calendar") {
  var t;
  !e.loaders || !e.loaders[n] || (e.loaders[n].remove(), e.loaders[n] = void 0, n === "message" && e.messageElement ? e.messageElement.classList.remove("drp__message--loading") : n === "summary" && ((t = Ha(e)) == null || t.classList.remove("drp__summary--loading")));
}
function gi(e, n = "calendar") {
  var t;
  (t = e.loaders) != null && t[n] ? he(e, n) : Ue(e, n);
}
function rt(e, n, t, a) {
  if (!e.messageElement) {
    we.warn("showMessage() - messageElement is null/undefined");
    return;
  }
  e.messageAutoHideTimeout && (clearTimeout(e.messageAutoHideTimeout), e.messageAutoHideTimeout = void 0), e.messageElement.classList.remove(
    "drp__message--error",
    "drp__message--warning",
    "drp__message--info",
    "drp__message--success",
    "drp__message--custom"
  );
  const o = e.messageElement.querySelector(".drp__message-text");
  o && (o.innerHTML = n), t ? e.messageElement.classList.add(`drp__message--${t}`) : e.messageElement.classList.add("drp__message--custom"), e.messageElement.classList.add("drp__message--visible"), a && a > 0 && (e.messageAutoHideTimeout = setTimeout(() => {
    pe(e);
  }, a));
}
function pe(e) {
  e.messageElement && (e.messageAutoHideTimeout && (clearTimeout(e.messageAutoHideTimeout), e.messageAutoHideTimeout = void 0), e.messageElement.classList.remove("drp__message--visible"));
}
function mi(e, n = "", t, a) {
  var o;
  (o = e.messageElement) != null && o.classList.contains("drp__message--visible") ? pe(e) : rt(e, n, t, a);
}
function fi(e, n) {
  e.summaryOverride = n, Rt(e);
}
function vi(e) {
  e.summaryOverride = null, Rt(e);
}
function _e(e, n, t) {
  for (let a = 1; a <= 31; a++) {
    const o = new Date(n, t, a);
    if (o.getMonth() === t && !e.isDateDisabled(o))
      return !0;
  }
  return !1;
}
async function Oa(e) {
  var n, t, a, o;
  if (e.options.beforeMonthChangedCallback) {
    if (e.isMonthChanging) {
      A.debug("handleInitialMonthLoad() - already changing month, skipping");
      return;
    }
    try {
      if (e.isMonthChanging = !0, e.options.isUnifiedNavigationEnabled) {
        const r = e.options.unifiedNavigationAnchorIndex ?? 0, i = e._monthDates[r], s = i.getFullYear(), l = i.getMonth();
        let d = 1 / 0, c = 1 / 0, h = -1 / 0, u = -1 / 0;
        for (let D = 0; D < e._monthDates.length; D++) {
          const E = e._monthDates[D], L = E.getFullYear(), N = E.getMonth();
          (L < d || L === d && N < c) && (d = L, c = N), (L > h || L === h && N > u) && (h = L, u = N);
        }
        const m = (new Date(d, c, 1).getDay() - e.weekStartDay + 7) % 7, f = new Date(d, c, 1 - m), v = new Date(h, u + 1, 0).getDate(), C = new Date(h, u, v).getDay(), S = (e.weekStartDay + 6 - C) % 7, x = new Date(h, u, v + S), w = {
          picker: e,
          year: s,
          month: l,
          monthIndex: r,
          firstVisibleDate: f,
          lastVisibleDate: x
        };
        A.debug(`handleInitialMonthLoad() [UNIFIED] - calling callback for ${s}-${l + 1}, range: ${f.toISOString().split("T")[0]} to ${x.toISOString().split("T")[0]}`);
        const $ = e.options.beforeMonthChangedCallback(w), O = $ instanceof Promise;
        O && Ue(e);
        const y = await Promise.resolve($);
        O && he(e), A.debug(`handleInitialMonthLoad() [UNIFIED] - callback completed, metadata items: ${((n = y.metadata) == null ? void 0 : n.size) || 0}, monthHeaders: ${((t = y.monthHeaders) == null ? void 0 : t.size) || 0}`), y.metadata && (e.bulkMetadataCache = y.metadata, A.debug(`handleInitialMonthLoad() [UNIFIED] - bulk metadata cache updated with ${y.metadata.size} entries`)), y.monthHeaders && (e.monthHeadersCache = y.monthHeaders, A.debug(`handleInitialMonthLoad() [UNIFIED] - month headers cache updated with ${y.monthHeaders.size} entries`)), (y.metadata || y.monthHeaders) && e.renderCalendar();
      } else {
        A.debug(`handleInitialMonthLoad() [NON-UNIFIED] - calling callback for ${e._monthDates.length} months`);
        const r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
        let s = !1;
        for (let l = 0; l < e._monthDates.length; l++) {
          const d = e._monthDates[l], c = d.getFullYear(), h = d.getMonth(), g = (new Date(c, h, 1).getDay() - e.weekStartDay + 7) % 7, m = new Date(c, h, 1 - g), f = new Date(m);
          f.setDate(m.getDate() + 41);
          const v = {
            picker: e,
            year: c,
            month: h,
            monthIndex: l,
            firstVisibleDate: m,
            lastVisibleDate: f
          };
          A.debug(`handleInitialMonthLoad() [NON-UNIFIED] Col${l} - calling callback for ${c}-${h + 1}, range: ${m.toISOString().split("T")[0]} to ${f.toISOString().split("T")[0]}`);
          const _ = e.options.beforeMonthChangedCallback(v);
          _ instanceof Promise && !s && (s = !0, Ue(e));
          const S = await Promise.resolve(_);
          A.debug(`handleInitialMonthLoad() [NON-UNIFIED] Col${l} - callback completed, metadata items: ${((a = S.metadata) == null ? void 0 : a.size) || 0}, monthHeaders: ${((o = S.monthHeaders) == null ? void 0 : o.size) || 0}`), S.metadata && S.metadata.forEach((x, w) => {
            r.set(w, x);
          }), S.monthHeaders && S.monthHeaders.forEach((x, w) => {
            i.set(w, x);
          });
        }
        s && he(e), r.size > 0 && (e.bulkMetadataCache = r, A.debug(`handleInitialMonthLoad() [NON-UNIFIED] - combined metadata cache updated with ${r.size} entries`)), i.size > 0 && (e.monthHeadersCache = i, A.debug(`handleInitialMonthLoad() [NON-UNIFIED] - combined month headers cache updated with ${i.size} entries`)), (r.size > 0 || i.size > 0) && e.renderCalendar();
      }
    } catch (r) {
      he(e), A.debug("handleInitialMonthLoad() - error in callback:", r), console.error("[DateRangePicker] Error in beforeMonthChangedCallback (initial load):", r);
    } finally {
      e.isMonthChanging = !1;
    }
  }
}
async function $e(e, n, t, a) {
  var o, r;
  if (!e.options.beforeMonthChangedCallback)
    return !0;
  if (e.isMonthChanging)
    return A.debug("handleBeforeMonthChange() - already changing month, ignoring"), !1;
  try {
    e.isMonthChanging = !0;
    let i, s;
    if (e.options.isUnifiedNavigationEnabled) {
      let u = 1 / 0, p = 1 / 0, g = -1 / 0, m = -1 / 0;
      for (let $ = 0; $ < e._monthDates.length; $++) {
        const O = e._monthDates[$], y = O.getFullYear(), D = O.getMonth();
        (y < u || y === u && D < p) && (u = y, p = D), (y > g || y === g && D > m) && (g = y, m = D);
      }
      const _ = (new Date(u, p, 1).getDay() - e.weekStartDay + 7) % 7;
      i = new Date(u, p, 1 - _);
      const C = new Date(g, m + 1, 0).getDate(), x = new Date(g, m, C).getDay(), w = (e.weekStartDay + 6 - x) % 7;
      s = new Date(g, m, C + w);
    } else {
      const g = (new Date(n, t, 1).getDay() - e.weekStartDay + 7) % 7;
      i = new Date(n, t, 1 - g), s = new Date(i), s.setDate(i.getDate() + 41);
    }
    const l = {
      picker: e,
      year: n,
      month: t,
      monthIndex: a,
      firstVisibleDate: i,
      lastVisibleDate: s
    };
    A.debug(`handleBeforeMonthChange() - calling callback for ${n}-${t + 1}, range: ${i.toISOString().split("T")[0]} to ${s.toISOString().split("T")[0]}`);
    const d = e.options.beforeMonthChangedCallback(l), c = d instanceof Promise;
    c && Ue(e);
    const h = await Promise.resolve(d);
    return c && he(e), h.action === "block" ? (A.debug(`handleBeforeMonthChange() - navigation blocked: ${h.message || "no reason provided"}`), h.message && console.warn(`[DateRangePicker] Month navigation blocked: ${h.message}`), !1) : (A.debug(`handleBeforeMonthChange() - navigation accepted, metadata items: ${((o = h.metadata) == null ? void 0 : o.size) || 0}, monthHeaders: ${((r = h.monthHeaders) == null ? void 0 : r.size) || 0}`), h.metadata ? e.bulkMetadataCache ? (h.metadata.forEach((u, p) => {
      e.bulkMetadataCache.set(p, u);
    }), A.debug(`handleBeforeMonthChange() - merged ${h.metadata.size} entries into cache (total: ${e.bulkMetadataCache.size})`)) : (e.bulkMetadataCache = h.metadata, A.debug(`handleBeforeMonthChange() - bulk metadata cache created with ${h.metadata.size} entries`)) : e.bulkMetadataCache = null, h.monthHeaders && (e.monthHeadersCache ? (h.monthHeaders.forEach((u, p) => {
      e.monthHeadersCache.set(p, u);
    }), A.debug(`handleBeforeMonthChange() - merged ${h.monthHeaders.size} entries into headers cache (total: ${e.monthHeadersCache.size})`)) : (e.monthHeadersCache = h.monthHeaders, A.debug(`handleBeforeMonthChange() - month headers cache created with ${h.monthHeaders.size} entries`))), !0);
  } catch (i) {
    return he(e), A.debug("handleBeforeMonthChange() - error in callback:", i), console.error("[DateRangePicker] Error in beforeMonthChangedCallback:", i), !1;
  } finally {
    e.isMonthChanging = !1;
  }
}
function bi(e, n) {
  e.isAspectLocked("navigation") || (e.rollingSelectorOpenByColumn[n] = !e.rollingSelectorOpenByColumn[n], e.renderCalendar());
}
async function yi(e, n, t) {
  if (e.isAspectLocked("navigation")) return;
  const a = e._monthDates[t].getMonth();
  if (!await $e(e, n, a, t)) {
    A.debug(`selectYear() Col${t} - navigation blocked by callback`);
    return;
  }
  const r = e._monthDates[t].getFullYear();
  e._monthDates[t].setFullYear(n), A.debug(`selectYear() Col${t} - changed from ${r} to ${n}`), We(e, t), e.rollingSelectorOpenByColumn[t] = !1, e.renderCalendar();
}
async function _i(e, n, t) {
  if (e.isAspectLocked("navigation")) return;
  const a = e._monthDates[t].getFullYear();
  if (!await $e(e, a, n, t)) {
    A.debug(`selectMonth() Col${t} - navigation blocked by callback`);
    return;
  }
  const r = e._monthDates[t].getMonth();
  e._monthDates[t].setMonth(n), A.debug(`selectMonth() Col${t} - changed from ${r + 1} to ${n + 1}`), We(e, t), e.rollingSelectorOpenByColumn[t] = !1, e.renderCalendar();
}
function We(e, n) {
  const t = e._monthDates[n];
  if (n < e._monthDates.length - 1) {
    const a = e._monthDates[n + 1];
    if (At(t, a)) {
      A.debug(`checkAndResolveCollisions() Col${n} - collision with Col${n + 1}, shifting forward`);
      const o = new Date(t.getFullYear(), t.getMonth() + 1, 1);
      e._monthDates[n + 1] = o, We(e, n + 1);
    }
  }
  if (n > 0) {
    const a = e._monthDates[n - 1];
    if (At(a, t)) {
      A.debug(`checkAndResolveCollisions() Col${n} - collision with Col${n - 1}, shifting backward`);
      const o = new Date(t.getFullYear(), t.getMonth() - 1, 1);
      e._monthDates[n - 1] = o, We(e, n - 1);
    }
  }
}
function At(e, n) {
  const t = e.getFullYear(), a = e.getMonth(), o = n.getFullYear(), r = n.getMonth();
  return t > o || t === o && a >= r;
}
async function Tn(e, n, t) {
  if (e.isAspectLocked("navigation")) return;
  const a = isNaN(n) ? e.activeMonthIndex : n, o = t > 0 ? "nextMonth" : "prevMonth";
  e.rollingSelectorOpenByColumn[a] && (e.rollingSelectorOpenByColumn[a] = !1);
  const r = e._monthDates[a], i = new Date(r.getFullYear(), r.getMonth() + t, 1);
  if (!_e(e, i.getFullYear(), i.getMonth())) {
    A.debug(`${o}() Col${a} - navigation blocked: target month has no enabled days`);
    return;
  }
  if (!await $e(e, i.getFullYear(), i.getMonth(), a)) {
    A.debug(`${o}() Col${a} - navigation blocked by callback`);
    return;
  }
  e._monthDates[a] = i, A.debug(`${o}() Col${a} - changed from ${r.getFullYear()}-${r.getMonth() + 1} to ${i.getFullYear()}-${i.getMonth() + 1}`);
  const l = a + t;
  if (t > 0 ? l < e._monthDates.length : l >= 0) {
    const c = e._monthDates[l];
    (t > 0 ? At(i, c) : At(c, i)) && (A.debug(`${o}() Col${a} - collision detected with Col${l}, shifting`), await Tn(e, l, t));
  }
  e.renderCalendar();
}
const _t = (e, n) => Tn(e, n, -1), wt = (e, n) => Tn(e, n, 1);
function et(e, n, t, a, o) {
  let r = n, i = 0;
  const s = 60;
  for (; i < s; ) {
    if (r >= 0 && r < a.length) {
      const d = a[r].dataset.date;
      if (d) {
        const [c, h, u] = d.split("-").map(Number), p = new Date(c, h - 1, u);
        if (!e.isDateDisabled(p))
          return { index: r, monthChanged: !1 };
      }
    }
    if (r += t, i++, r < 0 || r >= a.length)
      return { index: null, monthChanged: !0, direction: t > 0 ? "next" : "prev" };
  }
  return { index: null, monthChanged: !1 };
}
function wi(e, n) {
  var i, s, l, d;
  A.debug(`moveFocus(${n}) Col${e.activeMonthIndex} - focusedDayIndex:`, e.focusedDayIndex);
  const t = e.calendar.querySelector(`.drp__days[data-month-index="${e.activeMonthIndex}"]`);
  if (!t) {
    A.debug(`moveFocus() Col${e.activeMonthIndex} - ERROR: daysContainer not found!`);
    return;
  }
  const a = t.querySelectorAll(".drp__day:not(.drp__day--other-month)");
  if (A.debug(`moveFocus() Col${e.activeMonthIndex} - found ${a.length} days in column`), a.length === 0) return;
  if (e.focusedDayIndex === null) {
    const c = Array.from(a).findIndex((h) => h.classList.contains("drp__day--today"));
    e.focusedDayIndex = c !== -1 ? c : 0, A.debug(`moveFocus() Col${e.activeMonthIndex} - initialized focusedDayIndex to ${e.focusedDayIndex} (today or first day), will move by offset ${n}`);
  }
  (i = a[e.focusedDayIndex]) == null || i.classList.remove("drp__day--focused");
  const o = e.focusedDayIndex + n;
  if (o < 0) {
    const c = e.activeMonthIndex;
    if (n === -1)
      A.debug(`moveFocus() Col${c} - edge navigation LEFT: going to last enabled day of prev month`), _t(e, e.activeMonthIndex), setTimeout(() => {
        var g, m;
        const h = e.calendar.querySelector(`.drp__month[data-month-index="${c}"] .drp__days`);
        if (!h) return;
        const u = h.querySelectorAll(".drp__day:not(.drp__day--other-month)"), p = et(e, u.length - 1, -1, u);
        p.index !== null && (e.focusedDayIndex = p.index, (g = u[e.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = u[e.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
      }, 0);
    else {
      const u = a[e.focusedDayIndex].dataset.date;
      if (u) {
        const [p, g, m] = u.split("-").map(Number), v = new Date(p, g - 1, m).getDay();
        A.debug(`moveFocus() Col${c} - edge navigation UP: current day ${m} is weekday ${v}, going to prev month`), _t(e, e.activeMonthIndex), setTimeout(() => {
          var w, $;
          const _ = e.calendar.querySelector(`.drp__month[data-month-index="${c}"] .drp__days`);
          if (!_) return;
          const C = _.querySelectorAll(".drp__day:not(.drp__day--other-month)"), x = C[C.length - 1].dataset.date;
          if (x) {
            const [O, y, D] = x.split("-").map(Number), L = new Date(O, y - 1, D).getDay(), N = (L - v + 7) % 7;
            e.focusedDayIndex = C.length - 1 - N, A.debug(`moveFocus() Col${c} - last day weekday ${L}, target ${v}, focusing on day ${e.focusedDayIndex + 1}`), (w = C[e.focusedDayIndex]) == null || w.classList.add("drp__day--focused"), ($ = C[e.focusedDayIndex]) == null || $.scrollIntoView({ block: "nearest" });
          }
        }, 0);
      }
    }
    return;
  } else if (o >= a.length) {
    const c = e.activeMonthIndex;
    if (n === 1)
      A.debug(`moveFocus() Col${c} - edge navigation RIGHT: going to first enabled day of next month`), wt(e, e.activeMonthIndex), setTimeout(() => {
        var g, m;
        const h = e.calendar.querySelector(`.drp__month[data-month-index="${c}"] .drp__days`);
        if (!h) return;
        const u = h.querySelectorAll(".drp__day:not(.drp__day--other-month)"), p = et(e, 0, 1, u);
        p.index !== null && (e.focusedDayIndex = p.index, (g = u[e.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = u[e.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
      }, 0);
    else {
      const u = a[e.focusedDayIndex].dataset.date;
      if (u) {
        const [p, g, m] = u.split("-").map(Number), v = new Date(p, g - 1, m).getDay();
        A.debug(`moveFocus() Col${c} - edge navigation DOWN: current day ${m} is weekday ${v}, going to next month`), wt(e, e.activeMonthIndex), setTimeout(() => {
          var w, $;
          const _ = e.calendar.querySelector(`.drp__month[data-month-index="${c}"] .drp__days`);
          if (!_) return;
          const C = _.querySelectorAll(".drp__day:not(.drp__day--other-month)"), x = C[0].dataset.date;
          if (x) {
            const [O, y, D] = x.split("-").map(Number), L = new Date(O, y - 1, D).getDay(), N = (v - L + 7) % 7;
            e.focusedDayIndex = N, A.debug(`moveFocus() Col${c} - first day weekday ${L}, target ${v}, focusing on day ${e.focusedDayIndex + 1}`), (w = C[e.focusedDayIndex]) == null || w.classList.add("drp__day--focused"), ($ = C[e.focusedDayIndex]) == null || $.scrollIntoView({ block: "nearest" });
          }
        }, 0);
      }
    }
    return;
  }
  const r = et(e, o, n, a, e.activeMonthIndex);
  if (r.monthChanged) {
    const c = e.activeMonthIndex;
    r.direction === "next" ? wt(e, e.activeMonthIndex) : _t(e, e.activeMonthIndex), setTimeout(() => {
      var g, m;
      const h = e.calendar.querySelector(`.drp__month[data-month-index="${c}"] .drp__days`);
      if (!h) return;
      const u = h.querySelectorAll(".drp__day:not(.drp__day--other-month)"), p = et(
        e,
        r.direction === "next" ? 0 : u.length - 1,
        n,
        u
      );
      p.index !== null && (e.focusedDayIndex = p.index, (g = u[e.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = u[e.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
    }, 0);
    return;
  }
  r.index !== null ? (e.focusedDayIndex = r.index, (s = a[e.focusedDayIndex]) == null || s.classList.add("drp__day--focused"), (l = a[e.focusedDayIndex]) == null || l.scrollIntoView({ block: "nearest" })) : (A.debug("moveFocus() - no enabled day found in search range"), (d = a[e.focusedDayIndex]) == null || d.classList.add("drp__day--focused"));
}
async function Di(e) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const n = e.options.unifiedNavigationAnchorIndex ?? 0, t = e._monthDates[n], a = new Date(t.getFullYear(), t.getMonth() + 1, 1);
  if (A.debug(`unifiedNextMonth() - anchor index: ${n}, current: ${t.getFullYear()}-${t.getMonth() + 1}, new: ${a.getFullYear()}-${a.getMonth() + 1}`), !_e(e, a.getFullYear(), a.getMonth())) {
    A.debug("unifiedNextMonth() - navigation blocked: target month has no enabled days");
    return;
  }
  if (await $e(e, a.getFullYear(), a.getMonth(), n)) {
    for (let r = 0; r < e._monthDates.length; r++) {
      const i = r - n;
      e._monthDates[r] = new Date(a.getFullYear(), a.getMonth() + i, 1);
    }
    e.renderCalendar();
  }
}
async function xi(e) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const n = e.options.unifiedNavigationAnchorIndex ?? 0, t = e._monthDates[n], a = new Date(t.getFullYear(), t.getMonth() - 1, 1);
  if (A.debug(`unifiedPrevMonth() - anchor index: ${n}, current: ${t.getFullYear()}-${t.getMonth() + 1}, new: ${a.getFullYear()}-${a.getMonth() + 1}`), !_e(e, a.getFullYear(), a.getMonth())) {
    A.debug("unifiedPrevMonth() - navigation blocked: target month has no enabled days");
    return;
  }
  if (await $e(e, a.getFullYear(), a.getMonth(), n)) {
    for (let r = 0; r < e._monthDates.length; r++) {
      const i = r - n;
      e._monthDates[r] = new Date(a.getFullYear(), a.getMonth() + i, 1);
    }
    e.renderCalendar();
  }
}
async function Si(e, n) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const t = e.options.unifiedNavigationAnchorIndex ?? 0, a = e._monthDates[t].getFullYear();
  if (A.debug(`setUnifiedMonth(${n}) - anchor index: ${t}, year: ${a}`), !!await $e(e, a, n, t)) {
    for (let r = 0; r < e._monthDates.length; r++) {
      const i = r - t;
      e._monthDates[r] = new Date(a, n + i, 1);
    }
    e.isUnifiedRollingSelectorOpen = !1, e.renderCalendar();
  }
}
function Mi(e) {
  e.isAspectLocked("navigation") || e.options.isUnifiedNavigationEnabled && (e.isUnifiedRollingSelectorOpen = !e.isUnifiedRollingSelectorOpen, A.debug(`toggleUnifiedRollingSelector() - now ${e.isUnifiedRollingSelectorOpen ? "visible" : "hidden"}`), e.renderCalendar());
}
async function Ci(e, n) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const t = e.options.unifiedNavigationAnchorIndex ?? 0, a = e._monthDates[t].getMonth();
  if (A.debug(`setUnifiedYear(${n}) - anchor index: ${t}, month: ${a}`), !!await $e(e, n, a, t)) {
    for (let r = 0; r < e._monthDates.length; r++) {
      const i = r - t;
      e._monthDates[r] = new Date(n, a + i, 1);
    }
    e.isUnifiedRollingSelectorOpen = !1, e.renderCalendar();
  }
}
function Fa(e, n, t) {
  if (!e) {
    if (t != null && t.normalizedMinDate || t != null && t.normalizedMaxDate) {
      const a = t.normalizedMinDate ? t.normalizedMinDate.getFullYear() : n - 1, o = t.normalizedMaxDate ? t.normalizedMaxDate.getFullYear() : n + 1;
      return { min: a, max: o };
    }
    return { min: n - 1, max: n + 1 };
  }
  if (e.includes("-")) {
    const [a, o] = e.split("-");
    return { min: parseInt(a, 10), max: parseInt(o, 10) };
  } else {
    const a = parseInt(e, 10);
    return { min: a, max: a };
  }
}
function Ba(e) {
  if (!e)
    return { min: 1, max: 12 };
  const [n, t] = e.split("-");
  return { min: parseInt(n, 10), max: parseInt(t, 10) };
}
function Ei(e) {
  if (st.debug("[DatePicker 18] renderCalendar called, rollingSelectorOpenByColumn:", e.rollingSelectorOpenByColumn, `activeCol: ${e.activeMonthIndex}`), st.debug("[DatePicker 18] monthDates array:", e._monthDates.map((n, t) => `Col${t}: ${n.getFullYear()}-${n.getMonth() + 1}`).join(", ")), e.options.isUnifiedNavigationEnabled && e.isUnifiedRollingSelectorOpen && Ai(e), (e.options.pickerMode === "time" || e.options.pickerMode === "datetime") && (e.options.timeDisplay === "clock" ? Ri(e) : e.options.timeDisplay === "wheel" ? Ti(e) : e.options.timeDisplay === "compact" ? $i(e) : Li(e)), e.options.pickerMode !== "time")
    for (let n = 0; n < e.options.visibleMonthsCount; n++)
      e.rollingSelectorOpenByColumn[n] ? qa(e, n) : Ya(e, n);
  if (e.focusedDayIndex !== null) {
    const n = e.calendar.querySelector(`.drp__days[data-month-index="${e.activeMonthIndex}"]`);
    if (n) {
      const t = n.querySelectorAll(".drp__day:not(.drp__day--other-month)");
      t[e.focusedDayIndex] && t[e.focusedDayIndex].classList.add("drp__day--focused");
    }
  }
  e.options.selectionMode === "range" && !e.isDragging && e.initDragListeners(), e.actionsContainer && e.renderButtons(e.actionsContainer);
}
function Ya(e, n) {
  var C;
  st.debug(`[DatePicker Col${n} 19] renderNormalView called for month`, n);
  const t = e.calendar.querySelector(`.drp__month[data-month-index="${n}"]`);
  if (!t) return;
  const a = t.querySelector(".drp__rolling-selector");
  a == null || a.classList.remove("drp__rolling-selector--visible");
  const o = e._monthDates[n], r = o.getFullYear(), i = o.getMonth(), s = e.monthNames[i], l = t.querySelector(".drp__month-year");
  if (l) {
    const S = `${r}-${String(i + 1).padStart(2, "0")}`;
    let x;
    (C = e.monthHeadersCache) != null && C.has(S) ? x = e.monthHeadersCache.get(S) : e.options.getMonthHeaderCallback ? x = e.options.getMonthHeaderCallback({
      picker: e,
      month: o,
      monthIndex: n,
      monthName: s,
      year: r
    }) : x = `${s} ${r}`, l.textContent = x;
  }
  if (e.options.isUnifiedNavigationEnabled && n === 0 && e.unifiedRangeDisplay) {
    e.unifiedRollingSelector && !e.isUnifiedRollingSelectorOpen && e.unifiedRollingSelector.classList.remove("drp__unified-rolling-selector--visible");
    const S = e._monthDates[0], x = e._monthDates[e._monthDates.length - 1], w = e.options.unifiedNavigationAnchorIndex ?? 0, $ = e._monthDates[w];
    if (e.options.getUnifiedHeaderCallback) {
      const y = e.options.getUnifiedHeaderCallback({
        picker: e,
        firstMonth: S,
        lastMonth: x,
        anchorMonth: $,
        monthNames: e.monthNames
      });
      e.unifiedRangeDisplay.textContent = y;
    } else {
      const y = e.monthNames[S.getMonth()], D = e.monthNames[x.getMonth()], E = S.getFullYear(), L = x.getFullYear();
      E === L ? e.unifiedRangeDisplay.textContent = `${y} ${E} - ${D} ${L}` : e.unifiedRangeDisplay.textContent = `${y} ${E} - ${D} ${L}`;
    }
    const O = e.unifiedHeader;
    if (O) {
      const y = S.getMonth() === 0 ? S.getFullYear() - 1 : S.getFullYear(), D = S.getMonth() === 0 ? 11 : S.getMonth() - 1, E = O.querySelector(".drp__nav--prev");
      E && (_e(e, y, D) ? (E.removeAttribute("disabled"), E.classList.remove("drp__nav--disabled")) : (E.setAttribute("disabled", "true"), E.classList.add("drp__nav--disabled")));
      const L = x.getMonth() === 11 ? x.getFullYear() + 1 : x.getFullYear(), N = x.getMonth() === 11 ? 0 : x.getMonth() + 1, P = O.querySelector(".drp__nav--next");
      P && (_e(e, L, N) ? (P.removeAttribute("disabled"), P.classList.remove("drp__nav--disabled")) : (P.setAttribute("disabled", "true"), P.classList.add("drp__nav--disabled")));
    }
  }
  const d = o.getFullYear(), c = o.getMonth(), h = c === 0 ? 11 : c - 1, u = c === 0 ? d - 1 : d, p = t.querySelector(".drp__nav--prev");
  p && (_e(e, u, h) ? (p.removeAttribute("disabled"), p.classList.remove("drp__nav--disabled")) : (p.setAttribute("disabled", "true"), p.classList.add("drp__nav--disabled")));
  const g = c === 11 ? 0 : c + 1, m = c === 11 ? d + 1 : d, f = t.querySelector(".drp__nav--next");
  f && (_e(e, m, g) ? (f.removeAttribute("disabled"), f.classList.remove("drp__nav--disabled")) : (f.setAttribute("disabled", "true"), f.classList.add("drp__nav--disabled")));
  const v = t.querySelector(".drp__weekdays"), _ = [
    ...e.weekdayNames.slice(e.weekStartDay),
    ...e.weekdayNames.slice(0, e.weekStartDay)
  ];
  v && (v.innerHTML = _.map((S) => `<div class="drp__weekday">${S}</div>`).join("")), Va(e, n, o);
}
function Va(e, n, t) {
  st.debug(`[DatePicker Col${n} 20] renderDays called for month`, n);
  const a = e.calendar.querySelector(`.drp__month[data-month-index="${n}"]`);
  if (!a) return;
  const o = a.querySelector(".drp__days"), r = t.getFullYear(), i = t.getMonth();
  st.debug(`[DatePicker Col${n} 21] Rendering days for:`, r, i + 1);
  const l = (new Date(r, i, 1).getDay() - e.weekStartDay + 7) % 7, d = new Date(r, i + 1, 0).getDate(), c = new Date(r, i, 0).getDate(), h = new Date(r, i - 1, 1), u = h.getFullYear(), p = h.getMonth(), g = new Date(r, i + 1, 1), m = g.getFullYear(), f = g.getMonth(), v = [];
  for (let w = l - 1; w >= 0; w--) {
    const $ = c - w, O = new Date(u, p, $);
    v.push({
      date: O,
      year: u,
      month: p,
      day: $,
      isOtherMonth: !0
    });
  }
  for (let w = 1; w <= d; w++) {
    const $ = new Date(r, i, w);
    v.push({
      date: $,
      year: r,
      month: i,
      day: w,
      isOtherMonth: !1
    });
  }
  const C = 42 - (l + d);
  for (let w = 1; w <= C; w++) {
    const $ = new Date(m, f, w);
    v.push({
      date: $,
      year: m,
      month: f,
      day: w,
      isOtherMonth: !0
    });
  }
  const S = [];
  for (let w = 0; w < v.length; w += 7)
    S.push(v.slice(w, w + 7));
  let x = "";
  for (const w of S) {
    const $ = w.map((y) => {
      const D = e.getDayMetadata(y.date);
      let E = (D == null ? void 0 : D.badgeTooltip) || "";
      if (e.options.badgeTooltipCallback && (D != null && D.badgeText)) {
        const N = {
          date: y.date,
          dateString: tt(y.date),
          dayNumber: y.day,
          isDisabled: e.isDateDisabled(y.date),
          isSelected: !1,
          // Will be set below
          isStartDate: !1,
          isEndDate: !1,
          isInRange: !1,
          isToday: nn(y.date),
          isWeekend: y.date.getDay() === 0 || y.date.getDay() === 6,
          monthIndex: n,
          element: null,
          // Not available during string rendering
          picker: e
        }, P = e.options.badgeTooltipCallback(N);
        P !== null && (E = P);
      }
      return {
        text: (D == null ? void 0 : D.badgeText) || "",
        tooltip: E,
        class: (D == null ? void 0 : D.badgeClass) || ""
      };
    });
    if ($.some((y) => y.text)) {
      x += '<div class="drp__badge-row">';
      for (const y of $)
        if (y.text) {
          const D = y.tooltip ? ` data-tooltip="${y.tooltip.replace(/"/g, "&quot;")}"` : "", E = y.class ? ` ${y.class}` : "";
          x += `<div class="drp__badge-cell${E}"${D}>${y.text}</div>`;
        } else
          x += '<div class="drp__badge-cell"></div>';
      x += "</div>";
    }
    x += '<div class="drp__date-row">';
    for (const y of w) {
      const D = ["drp__day"];
      y.isOtherMonth && D.push("drp__day--other-month");
      const E = y.date.getDay();
      (E === 0 || E === 6) && D.push("drp__day--weekend");
      const L = e.getDayMetadata(y.date), N = L && L.isDisabled !== void 0 ? L.isDisabled : e.isDateDisabled(y.date);
      N && D.push("drp__day--disabled"), L && L.dayClass && D.push(L.dayClass), e.isToday(y.date) && D.push("drp__day--today");
      let P = !1;
      e.options.selectionMode === "single" ? P = e.isSameDay(y.date, e._selectedDate) : e.options.selectionMode === "multiple" && (P = e._selectedDates.some((ee) => e.isSameDay(y.date, ee))), P && D.push("drp__day--selected");
      let K = !1, q = !1, U = !1;
      if (e.options.selectionMode === "range") {
        if (K = e.isRangeStart(y.date), q = e.isRangeEnd(y.date), U = e.isInCommittedRange(y.date), K && D.push("drp__day--range-start"), q && D.push("drp__day--range-end"), U && (!N || e.options.shouldHighlightDisabledInRange) && D.push("drp__day--in-range"), e.invalidRangeStart && e.invalidRangeEnd) {
          const ee = e.isSameDay(y.date, e.invalidRangeStart), ft = e.isSameDay(y.date, e.invalidRangeEnd), Ja = y.date > e.invalidRangeStart && y.date < e.invalidRangeEnd;
          ee && D.push("drp__day--invalid-range-start"), ft && D.push("drp__day--invalid-range-end"), Ja && D.push("drp__day--invalid-range");
        }
      } else if (e.options.selectionMode === "multiple")
        for (const ee of e._selectedRanges)
          e.isSameDay(y.date, ee.start) && (K = !0, D.push("drp__day--range-start")), e.isSameDay(y.date, ee.end) && (q = !0, D.push("drp__day--range-end")), y.date > ee.start && y.date < ee.end && (U = !0, (!N || e.options.shouldHighlightDisabledInRange) && D.push("drp__day--in-range"));
      const j = `${y.year}-${String(y.month + 1).padStart(2, "0")}-${String(y.day).padStart(2, "0")}`;
      let X = (L == null ? void 0 : L.dayTooltip) || "";
      if (e.options.dayTooltipCallback) {
        const ee = {
          date: y.date,
          dateString: j,
          dayNumber: y.day,
          isDisabled: N,
          isSelected: P,
          isStartDate: K,
          isEndDate: q,
          isInRange: U,
          isToday: e.isToday(y.date),
          isWeekend: y.date.getDay() === 0 || y.date.getDay() === 6,
          monthIndex: n,
          element: null,
          // Not available during string rendering
          picker: e
        }, ft = e.options.dayTooltipCallback(ee);
        ft !== null && (X = ft);
      }
      const Ut = X ? ` data-tooltip="${X.replace(/"/g, "&quot;")}"` : "";
      x += `<div class="${D.join(" ")}" data-date="${j}" data-day-number="${y.day}" data-weekday="${E}"${Ut}>`, x += `<slot name="day-${j}">${y.day}</slot>`, x += "</div>";
    }
    x += "</div>";
  }
  o && (o.innerHTML = x, Ii(e, n, o));
}
function Ii(e, n, t) {
  if (!e.options.renderDayCallback && !e.options.renderDayContentCallback)
    return;
  t.querySelectorAll(".drp__day").forEach((o) => {
    const r = o, i = r.getAttribute("data-date"), s = parseInt(r.getAttribute("data-day-number") || "0", 10);
    if (!i) return;
    const [l, d, c] = i.split("-"), h = new Date(parseInt(l), parseInt(d) - 1, parseInt(c)), u = r.querySelector(`slot[name="day-${i}"]`);
    if (u && u.assignedNodes().length > 0)
      return;
    const g = e.isDateDisabled(h), m = e.isToday(h), f = h.getDay() === 0 || h.getDay() === 6, v = e.options.selectionMode === "single" && e.isSameDay(h, e._selectedDate), _ = e.options.selectionMode === "range" && e.isRangeStart(h), C = e.options.selectionMode === "range" && e.isRangeEnd(h), S = e.options.selectionMode === "range" && e.isInCommittedRange(h), x = {
      date: h,
      dateString: i,
      dayNumber: s,
      isDisabled: g,
      isSelected: v || _ || C,
      isStartDate: _,
      isEndDate: C,
      isInRange: S,
      isToday: m,
      isWeekend: f,
      monthIndex: n,
      element: r,
      picker: e
    };
    if (e.options.renderDayCallback)
      try {
        const w = e.options.renderDayCallback(x);
        w != null && (typeof w == "string" ? u && (u.innerHTML = w) : w instanceof HTMLElement && u && (u.innerHTML = "", u.appendChild(w)));
      } catch (w) {
        console.error("[DatePicker] Error in renderDayCallback:", w);
      }
    else if (e.options.renderDayContentCallback)
      try {
        const w = e.options.renderDayContentCallback(x);
        w != null && (typeof w == "string" ? u && (u.innerHTML += w) : w instanceof HTMLElement && u && u.appendChild(w));
      } catch (w) {
        console.error("[DatePicker] Error in renderDayContentCallback:", w);
      }
  });
}
function ta(e) {
  let n = "";
  for (const t of e.items) {
    const a = t.value === e.currentValue ? "drp__rolling-item--selected" : "", o = t.enabled ? "" : "drp__rolling-item--disabled";
    n += `<div class="drp__rolling-item ${a} ${o}" ${e.valueAttr}="${t.value}" ${e.extraAttrs}><span class="drp__rolling-item-text">${t.label}</span></div>`;
  }
  return n;
}
function Ka(e, n, t) {
  if (!n) return;
  const a = [];
  for (let s = t.yearRange.min; s <= t.yearRange.max; s++)
    a.push({ value: s, label: s, enabled: Ho(e, s) });
  const o = [];
  for (let s = t.monthRange.min - 1; s <= t.monthRange.max - 1; s++)
    o.push({ value: s, label: e.monthNames[s], enabled: _e(e, t.currentYear, s) });
  const r = n.querySelector('[data-list="years"]');
  r && (r.innerHTML = ta({
    items: a,
    currentValue: t.currentYear,
    valueAttr: "data-year",
    extraAttrs: t.extraAttrs
  }));
  const i = n.querySelector('[data-list="months"]');
  i && (i.innerHTML = ta({
    items: o,
    currentValue: t.currentMonth,
    valueAttr: "data-month",
    extraAttrs: t.extraAttrs
  }));
}
function qa(e, n) {
  const t = e.calendar.querySelector(`.drp__month[data-month-index="${n}"]`);
  if (!t) return;
  const a = t.querySelector(".drp__rolling-selector");
  a == null || a.classList.add("drp__rolling-selector--visible");
  const o = e._monthDates[n];
  Ka(e, a, {
    yearRange: Fa(e.options.rollingYearRange, o.getFullYear(), e),
    monthRange: Ba(e.options.rollingMonthRange),
    currentYear: o.getFullYear(),
    currentMonth: o.getMonth(),
    extraAttrs: `data-month-index="${n}"`
  });
}
function Ai(e) {
  if (!e.options.isUnifiedNavigationEnabled || !e.unifiedRollingSelector) return;
  e.unifiedRollingSelector.classList.add("drp__unified-rolling-selector--visible");
  const n = e.options.unifiedNavigationAnchorIndex ?? 0, t = e._monthDates[n];
  Ka(e, e.unifiedRollingSelector, {
    yearRange: e.getAvailableYearRange(),
    monthRange: e.getAvailableMonthRange(),
    currentYear: t.getFullYear(),
    currentMonth: t.getMonth(),
    extraAttrs: 'data-unified="true"'
  });
}
function Li(e) {
  const n = e.calendar.querySelector(".drp__time-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, second: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), o = t.hour !== null ? t.hour : a.getHours(), r = t.minute !== null ? t.minute : a.getMinutes(), i = t.second !== null ? t.second : a.getSeconds(), s = e.options.timeStep || 1, l = e.options.hourCycle === "h12", d = !!e.forceTimePickerScroll;
  e.forceTimePickerScroll = !1;
  const c = (g, m, f, v) => {
    let _ = "";
    for (const C of g) {
      const S = f !== null && C === f ? "drp__rolling-item--selected" : "", x = C === m ? 'data-time-focus="true"' : "", w = String(C).padStart(2, "0");
      _ += `<div class="drp__rolling-item ${S}" ${v}="${C}" ${x}><span class="drp__rolling-item-text">${w}</span></div>`;
    }
    return _;
  }, h = (g) => {
    g && requestAnimationFrame(() => {
      const m = g.querySelector('[data-time-focus="true"]');
      if (!m) return;
      const f = g, v = f.getBoundingClientRect(), C = m.getBoundingClientRect().top - v.top + f.scrollTop, S = C + m.offsetHeight;
      if (!d && C >= f.scrollTop && S <= f.scrollTop + f.clientHeight)
        return;
      const x = C - (f.clientHeight - m.offsetHeight) / 2;
      f.scrollTo({ top: Math.max(0, x), behavior: "auto" });
    });
  }, u = n.querySelector('[data-time-list="hours"]');
  if (u) {
    if (l) {
      const g = [];
      for (let v = 1; v <= 12; v++) g.push(v);
      const m = e.toDisplayHour(o), f = t.hour !== null ? e.toDisplayHour(t.hour) : null;
      u.innerHTML = c(g, m, f, "data-hour12");
    } else {
      const g = [];
      for (let f = 0; f < 24; f++) g.push(f);
      const m = t.hour;
      u.innerHTML = c(g, o, m, "data-hour");
    }
    h(u);
  }
  const p = n.querySelector('[data-time-list="minutes"]');
  if (p) {
    const g = [];
    for (let v = 0; v < 60; v += s) g.push(v);
    const m = Math.floor(r / s) * s, f = t.minute !== null ? Math.floor(t.minute / s) * s : null;
    p.innerHTML = c(g, m, f, "data-minute"), h(p);
  }
  if (e.options.isSecondsShown) {
    const g = n.querySelector('[data-time-list="seconds"]');
    if (g) {
      const m = [];
      for (let _ = 0; _ < 60; _ += s) m.push(_);
      const f = Math.floor(i / s) * s, v = t.second !== null ? Math.floor(t.second / s) * s : null;
      g.innerHTML = c(m, f, v, "data-second"), h(g);
    }
  }
  if (l) {
    const g = n.querySelector('[data-time-list="ampm"]');
    if (g) {
      const m = t.ampm === "am" ? "drp__rolling-item--selected" : "", f = t.ampm === "pm" ? "drp__rolling-item--selected" : "";
      g.innerHTML = `
                <div class="drp__rolling-item ${m}" data-ampm="am"><span class="drp__rolling-item-text">${e.localeStrings.am}</span></div>
                <div class="drp__rolling-item ${f}" data-ampm="pm"><span class="drp__rolling-item-text">${e.localeStrings.pm}</span></div>
            `;
    }
  }
}
function Ri(e) {
  const n = e.calendar.querySelector(".drp__clock-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), o = t.hour !== null ? t.hour : a.getHours(), r = t.minute !== null ? t.minute : a.getMinutes(), i = e.options.hourCycle === "h12", s = e.options.timeStep || 1, l = e.clockStep || "hours", d = n.querySelector(".drp__clock-header");
  if (d) {
    const h = i ? e.toDisplayHour(o) : o, u = String(h).padStart(2, "0"), p = String(r).padStart(2, "0"), g = l === "hours" ? "drp__clock-header-digit--active" : "", m = l === "minutes" ? "drp__clock-header-digit--active" : "";
    let f = "";
    i && (f = `<span class="drp__clock-header-ampm">${(t.ampm ?? (o >= 12 ? "pm" : "am")) === "pm" ? e.localeStrings.pm : e.localeStrings.am}</span>`), d.innerHTML = `
            <button type="button" class="drp__clock-header-digit ${g}" data-clock-step="hours">${u}</button>
            <span class="drp__clock-header-sep">:</span>
            <button type="button" class="drp__clock-header-digit ${m}" data-clock-step="minutes">${p}</button>
            ${f}
        `;
  }
  const c = n.querySelector(".drp__clock-face");
  if (c) {
    const h = getComputedStyle(c), u = parseFloat(h.width) || 280, p = document.createElement("div");
    p.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;height:0", c.appendChild(p);
    const g = (y, D) => {
      p.style.width = `var(${y})`;
      const E = p.offsetWidth;
      return E > 0 ? E : u * D;
    }, m = g("--drp-clock-radius-outer", 11 / 28), f = g("--drp-clock-radius-inner", 7.5 / 28), v = g("--drp-clock-radius-minute", 11 / 28);
    p.remove();
    const _ = m / u * 100, C = f / u * 100, S = v / u * 100, x = (y, D) => {
      const E = D * Math.PI / 180;
      return {
        left: 50 + y * Math.cos(E),
        top: 50 + y * Math.sin(E)
      };
    };
    let w = "";
    if (l === "hours") {
      const y = o;
      for (let D = 1; D <= 12; D++) {
        const E = D * 30 - 90, L = x(_, E);
        let N = !1;
        i ? N = e.toDisplayHour(y) === D : N = y === D;
        const P = N ? "drp__clock-number--selected" : "", K = i ? `data-clock-hour12="${D}"` : `data-clock-hour="${D}"`;
        w += `<button type="button" class="drp__clock-number ${P}" ${K} style="left:${L.left}%;top:${L.top}%">${D}</button>`;
      }
      if (!i)
        for (let D = 13; D <= 24; D++) {
          const L = (D === 24 ? 12 : D - 12) * 30 - 90, N = x(C, L), P = D === 24 ? 0 : D;
          w += `<button type="button" class="drp__clock-number drp__clock-number--inner ${y === P ? "drp__clock-number--selected" : ""}" data-clock-hour="${P}" style="left:${N.left}%;top:${N.top}%">${D}</button>`;
        }
    } else {
      const y = s >= 5 ? s : 5, D = 60 / y, E = Math.round(r / y) * y % 60;
      for (let L = 0; L < D; L++) {
        const N = L * y, P = L * (360 / D) - 90, K = x(S, P), U = E === N ? "drp__clock-number--selected" : "", j = String(N).padStart(2, "0");
        w += `<button type="button" class="drp__clock-number ${U}" data-clock-minute="${N}" style="left:${K.left}%;top:${K.top}%">${j}</button>`;
      }
    }
    let $ = 0, O = "drp__clock-hand--outer";
    l === "hours" ? i ? $ = e.toDisplayHour(o) % 12 * 30 : o === 0 || o > 12 ? ($ = (o === 0 ? 12 : o - 12) % 12 * 30, O = "drp__clock-hand--inner") : $ = o % 12 * 30 : ($ = r * 6, O = "drp__clock-hand--minute"), w += `<div class="drp__clock-hand ${O}" style="transform:rotate(${$}deg)"></div>`, c.innerHTML = w, c.dataset.clockMode = l;
  }
  if (i) {
    const h = n.querySelector(".drp__clock-ampm");
    if (h) {
      const u = t.ampm ?? (o >= 12 ? "pm" : "am"), p = u === "am" ? "drp__clock-ampm-button--selected" : "", g = u === "pm" ? "drp__clock-ampm-button--selected" : "";
      h.innerHTML = `
                <button type="button" class="drp__clock-ampm-button ${p}" data-clock-ampm="am">${e.localeStrings.am}</button>
                <button type="button" class="drp__clock-ampm-button ${g}" data-clock-ampm="pm">${e.localeStrings.pm}</button>
            `;
    }
  }
}
function Ti(e) {
  const n = e.calendar.querySelector(".drp__wheel-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, second: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), o = t.hour !== null ? t.hour : a.getHours(), r = t.minute !== null ? t.minute : a.getMinutes(), i = t.second !== null ? t.second : a.getSeconds(), s = t.ampm ?? (o >= 12 ? "pm" : "am"), l = e.options.timeStep || 1, d = e.options.hourCycle === "h12", c = !!e.forceWheelScroll;
  e.forceWheelScroll = !1;
  const h = (p, g) => {
    if (p._wheelWired) return;
    p._wheelWired = !0;
    let m = null;
    p.addEventListener("scroll", () => {
      e.wheelScrollLock || (m !== null && window.clearTimeout(m), m = window.setTimeout(() => {
        m = null, e.commitWheelScroll(p, g);
      }, 120));
    }, { passive: !0 });
  }, u = (p, g, m) => {
    const f = n.querySelector(`[data-wheel-list="${p}"]`);
    if (!f) return;
    let v = "";
    for (const _ of g) {
      const C = _.selected ? " drp__wheel-item--selected" : "", S = _.value === m ? ' data-wheel-focus="true"' : "";
      v += `<div class="drp__wheel-item${C}" data-wheel-value="${_.value}"${S}>${_.label}</div>`;
    }
    f.innerHTML = v, h(f, p), requestAnimationFrame(() => {
      const _ = f.querySelector('[data-wheel-focus="true"]');
      if (!_) return;
      const C = _.offsetHeight || 36, S = _.offsetTop - (f.clientHeight - C) / 2, x = Math.max(0, S), w = !c && Math.abs(f.scrollTop - x) < 2;
      console.log("[wheel] render-center", {
        listKey: p,
        focusValue: m,
        focusedOffsetTop: _.offsetTop,
        focusedOffsetHeight: _.offsetHeight,
        itemH: C,
        clientHeight: f.clientHeight,
        target: S,
        desired: x,
        currentScrollTop: f.scrollTop,
        forceScroll: c,
        skip: w
      }), !w && (e.wheelScrollLock = !0, f.scrollTo({ top: x, behavior: "auto" }), window.setTimeout(() => {
        e.wheelScrollLock = !1;
      }, 50));
    });
  };
  if (d) {
    const p = [], g = e.toDisplayHour(o), m = t.hour !== null ? e.toDisplayHour(t.hour) : null;
    for (let f = 1; f <= 12; f++)
      p.push({
        value: String(f),
        label: String(f).padStart(2, "0"),
        selected: m !== null && m === f
      });
    u("hours", p, String(g));
  } else {
    const p = [];
    for (let g = 0; g < 24; g++)
      p.push({
        value: String(g),
        label: String(g).padStart(2, "0"),
        selected: t.hour !== null && t.hour === g
      });
    u("hours", p, String(o));
  }
  {
    const p = [], g = Math.floor(r / l) * l, m = t.minute !== null ? Math.floor(t.minute / l) * l : null;
    for (let f = 0; f < 60; f += l)
      p.push({
        value: String(f),
        label: String(f).padStart(2, "0"),
        selected: m !== null && m === f
      });
    u("minutes", p, String(g));
  }
  if (e.options.isSecondsShown) {
    const p = [], g = Math.floor(i / l) * l, m = t.second !== null ? Math.floor(t.second / l) * l : null;
    for (let f = 0; f < 60; f += l)
      p.push({
        value: String(f),
        label: String(f).padStart(2, "0"),
        selected: m !== null && m === f
      });
    u("seconds", p, String(g));
  }
  if (d) {
    const p = [
      { value: "am", label: e.localeStrings.am, selected: t.ampm === "am" },
      { value: "pm", label: e.localeStrings.pm, selected: t.ampm === "pm" }
    ];
    u("ampm", p, s);
  }
}
function $i(e) {
  const n = e.calendar.querySelector(".drp__compact-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, second: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), o = t.hour !== null ? t.hour : a.getHours(), r = t.minute !== null ? t.minute : a.getMinutes(), i = t.second !== null ? t.second : a.getSeconds(), s = e.options.hourCycle === "h12", l = (c, h, u) => {
    const p = n.querySelector(`[data-compact-field="${c}"]`);
    if (!p || p.isContentEditable) return;
    const g = String(h).padStart(2, "0");
    p.textContent !== g && (p.textContent = g), p.classList.toggle("drp__compact-pill--committed", u);
  }, d = s ? e.toDisplayHour(o) : o;
  if (l("hours", d, t.hour !== null), l("minutes", r, t.minute !== null), e.options.isSecondsShown && l("seconds", i, t.second !== null), s) {
    const c = t.ampm ?? (o >= 12 ? "pm" : "am");
    n.querySelectorAll("[data-compact-ampm]").forEach((u) => {
      const p = u, g = p.dataset.compactAmpm === c;
      p.classList.toggle("drp__compact-ampm-button--selected", g);
    });
  }
}
function Lt(e, n) {
  var a;
  const t = (a = e.loaders) == null ? void 0 : a.summary;
  t && (n.classList.remove("drp__summary--hidden"), n.classList.add("drp__summary--loading", "drp__summary--visible"), t.parentNode !== n && n.appendChild(t));
}
function Rt(e) {
  if (e.options.selectionMode !== "range") return;
  const n = e.summaryElement || e.calendar.querySelector(".drp__summary");
  if (n) {
    if (e.summaryOverride != null) {
      n.className = "drp__summary drp__summary--visible", n.innerHTML = e.summaryOverride, Lt(e, n);
      return;
    }
    if (e._selectedStartDate && e._selectedEndDate) {
      let t, a, o, r, i;
      if (e._selectedRanges.length > 0)
        i = e.selectedRanges, a = i.reduce(
          (l, d) => l.concat(e.getEnabledDatesInRange(d.start, d.end)),
          []
        ), r = a, t = a.length;
      else if (e.options.disabledDatesHandling === "individual" || e.options.disabledDatesHandling === "split")
        a = e.getEnabledDatesInRange(
          e._selectedStartDate,
          e._selectedEndDate
        ), t = a.length, r = a, e.options.disabledDatesHandling === "split" && (i = e.splitRangeByDisabled(
          e._selectedStartDate,
          e._selectedEndDate
        ));
      else if (e.options.disabledDatesHandling === "allow") {
        a = e.getEnabledDatesInRange(
          e._selectedStartDate,
          e._selectedEndDate
        ), o = e.getDisabledDatesInRange(
          e._selectedStartDate,
          e._selectedEndDate
        );
        const l = 1e3 * 60 * 60 * 24, d = e._selectedEndDate.getTime() - e._selectedStartDate.getTime();
        t = Math.floor(d / l) + 1;
      } else {
        const d = e._selectedEndDate.getTime() - e._selectedStartDate.getTime();
        t = Math.floor(d / 864e5) + 1;
      }
      const s = t > 0 ? t - 1 : 0;
      if (n.className = "drp__summary drp__summary--visible", e.options.formatSummaryCallback) {
        const l = {
          picker: e,
          days: t,
          nights: s,
          startDate: e._selectedStartDate,
          endDate: e._selectedEndDate,
          selectionMode: e.options.selectionMode,
          disabledDatesHandling: e.options.disabledDatesHandling,
          localeStrings: e.localeStrings,
          isPreview: !1
        };
        a && (l.enabledDates = a), o && (l.disabledDates = o), r && (l.dates = r), i && (l.dateRanges = i), n.innerHTML = e.options.formatSummaryCallback(l);
      } else
        n.innerHTML = `
                <span class="drp__summary-count">${t} ${t === 1 ? e.localeStrings.day : e.localeStrings.days}</span>
                <span>, </span>
                <span class="drp__summary-count">${s} ${s === 1 ? e.localeStrings.night : e.localeStrings.nights}</span>
            `;
    } else
      n.className = "drp__summary drp__summary--hidden", n.innerHTML = "";
    Lt(e, n);
  }
}
function ja(e) {
  if (e.options.selectionMode !== "range") return;
  const n = e.summaryElement || e.calendar.querySelector(".drp__summary");
  if (n) {
    if (e.summaryOverride != null) {
      n.className = "drp__summary drp__summary--visible", n.innerHTML = e.summaryOverride, Lt(e, n);
      return;
    }
    if (e.dragPreviewStart && e.dragPreviewEnd) {
      let t, a, o, r, i;
      if (e.options.disabledDatesHandling === "individual" || e.options.disabledDatesHandling === "split")
        a = e.getEnabledDatesInRange(
          e.dragPreviewStart,
          e.dragPreviewEnd
        ), t = a.length, r = a, e.options.disabledDatesHandling === "split" && (i = e.splitRangeByDisabled(
          e.dragPreviewStart,
          e.dragPreviewEnd
        ));
      else if (e.options.disabledDatesHandling === "allow") {
        a = e.getEnabledDatesInRange(
          e.dragPreviewStart,
          e.dragPreviewEnd
        ), o = e.getDisabledDatesInRange(
          e.dragPreviewStart,
          e.dragPreviewEnd
        );
        const l = 1e3 * 60 * 60 * 24, d = e.dragPreviewEnd.getTime() - e.dragPreviewStart.getTime();
        t = Math.floor(d / l) + 1;
      } else {
        const d = e.dragPreviewEnd.getTime() - e.dragPreviewStart.getTime();
        t = Math.floor(d / 864e5) + 1;
      }
      const s = t > 0 ? t - 1 : 0;
      if (n.className = "drp__summary drp__summary--visible", e.options.formatSummaryCallback) {
        const l = {
          picker: e,
          days: t,
          nights: s,
          startDate: e.dragPreviewStart,
          endDate: e.dragPreviewEnd,
          selectionMode: e.options.selectionMode,
          disabledDatesHandling: e.options.disabledDatesHandling,
          localeStrings: e.localeStrings,
          isPreview: !0
        };
        a && (l.enabledDates = a), o && (l.disabledDates = o), r && (l.dates = r), i && (l.dateRanges = i), n.innerHTML = e.options.formatSummaryCallback(l);
      } else
        n.innerHTML = `
                <span style="opacity: 0.7;">${e.localeStrings.preview}: </span>
                <span class="drp__summary-count">${t} ${t === 1 ? e.localeStrings.day : e.localeStrings.days}</span>
                <span>, </span>
                <span class="drp__summary-count">${s} ${s === 1 ? e.localeStrings.night : e.localeStrings.nights}</span>
            `;
    }
    Lt(e, n);
  }
}
function Ni(e) {
  if (e.calendar.querySelectorAll(
    ".drp__day--hover-preview, .drp__day--hover-preview-invalid"
  ).forEach((l) => {
    l.classList.remove(
      "drp__day--hover-preview",
      "drp__day--hover-preview-invalid"
    );
  }), !e._selectedStartDate || e._selectedEndDate || !e.hoverPreviewEnd || e.isDragging) return;
  let n = e._selectedStartDate, t = e.hoverPreviewEnd;
  t < n && ([n, t] = [t, n]);
  const a = e.options.disabledDatesHandling;
  let o = "drp__day--hover-preview", r = !1;
  if (a === "prevent" && e.hasDisabledDatesInRange(n, t))
    o = "drp__day--hover-preview-invalid";
  else if (a === "block" && e.hasDisabledDatesInRange(n, t)) {
    if (t = e.findLastEnabledBeforeGap(n, t), t < n) return;
  } else a === "split" && (r = !0);
  const i = e._selectedStartDate.getTime();
  e.calendar.querySelectorAll(".drp__day").forEach((l) => {
    const d = l.dataset.date;
    if (!d) return;
    const [c, h, u] = d.split("-").map(Number), p = new Date(c, h - 1, u);
    if (p >= n && p <= t) {
      if (p.getTime() === i || r && l.classList.contains("drp__day--disabled")) return;
      l.classList.add(o);
    }
  });
}
function zi(e) {
  if (e.calendar.querySelectorAll(".drp__day--drag-preview, .drp__day--drag-invalid").forEach((o) => {
    o.classList.remove("drp__day--drag-preview", "drp__day--drag-invalid");
  }), !e.dragPreviewStart || !e.dragPreviewEnd) return;
  const t = e.options.disabledDatesHandling === "block" && e.hasDisabledDatesInRange(e.dragPreviewStart, e.dragPreviewEnd);
  e.calendar.querySelectorAll(".drp__day").forEach((o) => {
    const r = o.dataset.date;
    if (!r) return;
    const [i, s, l] = r.split("-").map(Number), d = new Date(i, s - 1, l);
    d >= e.dragPreviewStart && d <= e.dragPreviewEnd && (o.classList.add("drp__day--drag-preview"), t && o.classList.add("drp__day--drag-invalid"));
  }), ja(e);
}
const Tt = ["selection", "navigation", "actions", "open"];
function Ua(e) {
  return e === void 0 ? Tt.slice() : Array.isArray(e) ? e : [e];
}
function Xt(e, n) {
  for (const t of Ua(n)) e._lockedAspects.add(t);
  $n(e);
}
function Jt(e, n) {
  for (const t of Ua(n)) e._lockedAspects.delete(t);
  $n(e);
}
function Pi(e, n) {
  return e._lockedAspects.has(n);
}
function $n(e) {
  const n = e.calendar;
  if (n && n.classList) {
    for (const t of Tt)
      n.classList.toggle(`drp__picker--locked-${t}`, e._lockedAspects.has(t));
    n.classList.toggle("drp__picker--locked", e._lockedAspects.size > 0);
  }
  e.input && (e.input.readOnly = e._lockedAspects.has("selection"));
}
const dn = {
  en: {
    today: "Today",
    clear: "Clear",
    apply: "Apply",
    preview: "Preview",
    day: "day",
    days: "days",
    night: "night",
    nights: "nights",
    time: "Time",
    now: "Now",
    am: "AM",
    pm: "PM",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds"
  },
  de: {
    today: "Heute",
    clear: "Löschen",
    apply: "Anwenden",
    preview: "Vorschau",
    day: "Tag",
    days: "Tage",
    night: "Nacht",
    nights: "Nächte",
    time: "Zeit",
    now: "Jetzt",
    am: "AM",
    pm: "PM",
    hours: "Stunden",
    minutes: "Minuten",
    seconds: "Sekunden"
  },
  fr: {
    today: "Aujourd'hui",
    clear: "Effacer",
    apply: "Appliquer",
    preview: "Aperçu",
    day: "jour",
    days: "jours",
    night: "nuit",
    nights: "nuits",
    time: "Heure",
    now: "Maintenant",
    am: "AM",
    pm: "PM",
    hours: "Heures",
    minutes: "Minutes",
    seconds: "Secondes"
  },
  es: {
    today: "Hoy",
    clear: "Limpiar",
    apply: "Aplicar",
    preview: "Vista previa",
    day: "día",
    days: "días",
    night: "noche",
    nights: "noches",
    time: "Hora",
    now: "Ahora",
    am: "AM",
    pm: "PM",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos"
  }
};
function ct(e) {
  if (e !== "auto")
    return e;
  if (typeof navigator < "u" && navigator.language) {
    const n = navigator.language.split("-")[0].toLowerCase();
    return dn[n] ? n : "en";
  }
  return "en";
}
function na(e, n) {
  const t = ct(e), a = dn[t] || dn.en;
  return n ? { ...a, ...n } : a;
}
function aa(e) {
  const n = ct(e);
  try {
    const t = new Intl.DateTimeFormat(n, { weekday: "short" }), a = [];
    for (let o = 0; o < 7; o++) {
      const r = new Date(2017, 0, o + 1);
      a.push(t.format(r));
    }
    return a;
  } catch (t) {
    return H.warn("getWeekdayNames() - Intl.DateTimeFormat failed, using English weekdays", t), ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  }
}
function oa(e) {
  const n = ct(e);
  try {
    const t = new Intl.DateTimeFormat(n, { month: "long" }), a = [];
    for (let o = 0; o < 12; o++) {
      const r = new Date(2017, o, 1);
      a.push(t.format(r));
    }
    return a;
  } catch (t) {
    return H.warn("getMonthNames() - Intl.DateTimeFormat failed, using English months", t), [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ];
  }
}
function Hi() {
  const e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  let t = null, a = !1, o = !1;
  const r = () => {
    e.forEach((s) => s());
  }, i = () => {
    n.forEach((s) => s());
  };
  return {
    subscribe(s, l) {
      const d = s === "window" ? e : n;
      return d.add(l), {
        unsubscribe: () => {
          d.delete(l);
        }
      };
    },
    init(s) {
      a || (window.addEventListener("scroll", r, { capture: !0, passive: !0 }), a = !0), s && !o && (t = s, s.addEventListener("scroll", i, { passive: !0 }), o = !0);
    },
    destroy() {
      a && (window.removeEventListener("scroll", r, !0), a = !1), t && o && (t.removeEventListener("scroll", i), o = !1), t = null, e.clear(), n.clear();
    }
  };
}
function Oi() {
  const e = {
    outsideClick: /* @__PURE__ */ new Set(),
    calendarClick: /* @__PURE__ */ new Set()
  };
  let n = null, t = null, a = null, o = !1, r = !1;
  const i = (c, h) => {
    for (const u of e[c])
      if (u(h) === !0)
        return !0;
    return !1;
  }, s = (c) => {
    r = !0;
    const h = c, u = h.composedPath(), p = u[0] || h.target;
    i("calendarClick", {
      target: p,
      event: h,
      path: u
    });
  }, l = () => {
    setTimeout(() => {
      r && (r = !1);
    }, 10);
  }, d = (c) => {
    var _;
    if (!n) return;
    if (r) {
      r = !1;
      return;
    }
    const h = c, u = h.composedPath ? h.composedPath() : [], p = u[0] || h.target, g = u.includes(n), m = t && u.includes(t), f = a && u.includes(a), v = (_ = p.closest) == null ? void 0 : _.call(p, "[data-calendar-button]");
    !g && !m && !f && !v && i("outsideClick", {
      target: p,
      event: h,
      path: u
    });
  };
  return {
    subscribe(c, h) {
      return e[c].add(h), {
        unsubscribe: () => {
          e[c].delete(h);
        }
      };
    },
    init(c, h, u) {
      n = c, t = h || null, a = u || null, c.addEventListener("mousedown", s), c.addEventListener("mouseup", l), o || (document.addEventListener("click", d, !0), o = !0);
    },
    updateReferences(c, h) {
      t = c || null, a = h || null;
    },
    destroy() {
      n && (n.removeEventListener("mousedown", s), n.removeEventListener("mouseup", l)), o && (document.removeEventListener("click", d, !0), o = !1), n = null, t = null, a = null, r = !1, Object.values(e).forEach((c) => c.clear());
    }
  };
}
const Wa = '@layer variables,component,overrides;@layer variables{:host{display:block}:host,:root{--drp-rem: 10px;--drp-font-family: var(--base-font-family, inherit);font-family:var(--drp-font-family);--drp-spacing-xs: calc(.4 * var(--drp-rem));--drp-spacing-sm: calc(.8 * var(--drp-rem));--drp-spacing-md: calc(1.6 * var(--drp-rem));--drp-spacing-lg: calc(2.4 * var(--drp-rem));--drp-spacing-xl: calc(3.2 * var(--drp-rem));--drp-font-size-2xs: calc(var(--base-font-size-2xs, 1) * var(--drp-rem));--drp-font-size-xs: calc(var(--base-font-size-xs, 1.2) * var(--drp-rem));--drp-font-size-sm: calc(var(--base-font-size-sm, 1.4) * var(--drp-rem));--drp-font-size-base: calc(var(--base-font-size-base, 1.6) * var(--drp-rem));--drp-font-size-lg: calc(var(--base-font-size-lg, 1.8) * var(--drp-rem));--drp-font-size-xl: calc(var(--base-font-size-xl, 2) * var(--drp-rem));--drp-font-size-2xl: calc(var(--base-font-size-2xl, 2.4) * var(--drp-rem));--drp-font-weight-normal: var(--base-font-weight-normal, 400);--drp-font-weight-medium: var(--base-font-weight-medium, 500);--drp-font-weight-semibold: var(--base-font-weight-semibold, 600);--drp-line-height-tight: var(--base-line-height-tight, 1.25);--drp-line-height-normal: var(--base-line-height-normal, 1.5);--drp-line-height-relaxed: var(--base-line-height-relaxed, 1.75);--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, light-dark(#ffffff, #1a1a1a)));--drp-border-color: var(--base-border-color, light-dark(#e5e7eb, #3a3a3a));--drp-border: var(--base-border, var(--drp-border-width-base) solid var(--drp-border-color));--drp-primary-bg: var(--base-hover-bg, color-mix(in srgb, var(--drp-text-primary) 8%, var(--base-main-bg, light-dark(#ffffff, #1a1a1a))));--drp-primary-bg-hover: var(--base-active-bg, color-mix(in srgb, var(--drp-text-primary) 14%, var(--base-main-bg, light-dark(#ffffff, #1a1a1a))));--drp-accent-color: var(--base-accent-color, #3b82f6);--drp-accent-color-hover: var(--base-accent-color-hover, #2563eb);--drp-text-primary: var(--base-text-color-1, light-dark(#111827, #f5f5f5));--drp-text-secondary: var(--base-text-color-3, light-dark(#6b7280, #a3a3a3));--drp-text-color-on-accent: var(--base-text-color-on-accent, #ffffff);--drp-button-accent-text-color: var(--drp-text-color-on-accent);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, light-dark(#111827, #f5f5f5)));--drp-tooltip-text-color: var(--base-tooltip-text-color, light-dark(#ffffff, #1a1a1a));--drp-loader-overlay-bg: light-dark(rgba(255, 255, 255, .8), rgba(26, 26, 26, .8));--drp-loader-size: 40px;--drp-loader-inline-size: 1em;--drp-loader-border-width: 4px;--drp-loader-color: var(--drp-border-color);--drp-loader-accent: var(--drp-accent-color);--drp-border-width-base: 1px;--drp-border-radius-sm: calc(var(--base-border-radius-sm, .4) * var(--drp-rem));--drp-border-radius-md: calc(var(--base-border-radius-md, .6) * var(--drp-rem));--drp-border-radius-lg: calc(var(--base-border-radius-lg, .8) * var(--drp-rem));--drp-border-radius: var(--drp-border-radius-md);--drp-shadow-xl: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--drp-transition-fast: .15s;--drp-easing-snappy: cubic-bezier(.4, 0, .2, 1);--drp-z-index-dropdown: 9500;--drp-z-index-modal-backdrop: 9700;--drp-z-index-modal: 9800;--drp-z-index-tooltip: 9999;--drp-modal-gap: 16px;--drp-modal-backdrop-bg: rgba(0, 0, 0, .45);--drp-modal-transition: .15s ease-out;--drp-modal-width-xs: calc(100vw - 2 * var(--drp-modal-gap));--drp-modal-width-sm: calc(100vw - 2 * var(--drp-modal-gap));--drp-modal-width-md: 900px;--drp-modal-width-lg: 1100px;--drp-input-padding-h: calc(1.2 * var(--drp-rem));--drp-grid-columns: 3;--drp-grid-rows: 2;--drp-opacity-disabled: .6;--drp-opacity-other-month: .5;--drp-opacity-hover: .8;--drp-opacity-dragging: .7;--drp-opacity-locked: var(--drp-opacity-disabled, .6);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, light-dark(#ffffff, #1a1a1a)));--drp-input-color: var(--base-input-color, var(--drp-text-primary));--drp-input-border: var(--base-input-border, var(--drp-border));--drp-input-border-hover: var(--base-input-border-hover, var(--drp-border-width-base) solid var(--drp-accent-color));--drp-input-border-focus: var(--base-input-border-focus, var(--drp-border-width-base) solid var(--drp-accent-color));--drp-input-placeholder-color: var(--base-input-placeholder-color, var(--drp-text-secondary));--drp-input-bg-disabled: var(--base-input-bg-disabled, var(--drp-primary-bg));--drp-input-focus-shadow-color: rgba(59, 130, 246, .1);--drp-input-focus-shadow-size: 3px;--drp-input-icon-opacity: .6;--drp-input-size-xs-font: var(--drp-font-size-xs);--drp-input-size-xs-padding-v: var(--drp-spacing-xs);--drp-input-size-xs-padding-h: calc(.8 * var(--drp-rem));--drp-input-size-xs-height: calc(var(--base-input-size-xs-height, 3.1) * var(--drp-rem));--drp-input-size-xs-icon-size: .75em;--drp-input-size-sm-font: calc(1.3 * var(--drp-rem));--drp-input-size-sm-padding-v: calc(.5 * var(--drp-rem));--drp-input-size-sm-padding-h: var(--drp-spacing-sm);--drp-input-size-sm-height: calc(var(--base-input-size-sm-height, 3.3) * var(--drp-rem));--drp-input-size-sm-icon-size: .875em;--drp-input-size-md-font: calc(1.4 * var(--drp-rem));--drp-input-size-md-padding-v: var(--drp-spacing-sm);--drp-input-size-md-padding-h: calc(1.2 * var(--drp-rem));--drp-input-size-md-height: calc(var(--base-input-size-md-height, 3.5) * var(--drp-rem));--drp-input-size-md-icon-size: 1em;--drp-input-size-lg-font: calc(1.6 * var(--drp-rem));--drp-input-size-lg-padding-v: calc(1 * var(--drp-rem));--drp-input-size-lg-padding-h: calc(1.4 * var(--drp-rem));--drp-input-size-lg-height: calc(var(--base-input-size-lg-height, 3.8) * var(--drp-rem));--drp-input-size-lg-icon-size: 1.125em;--drp-input-size-xl-font: calc(1.8 * var(--drp-rem));--drp-input-size-xl-padding-v: calc(1.2 * var(--drp-rem));--drp-input-size-xl-padding-h: calc(1.6 * var(--drp-rem));--drp-input-size-xl-height: calc(var(--base-input-size-xl-height, 4.1) * var(--drp-rem));--drp-input-size-xl-icon-size: 1.25em;--drp-header-text-color: var(--drp-text-primary);--drp-header-bg-hover: var(--drp-primary-bg);--drp-header-bg-active: var(--drp-primary-bg-hover);--drp-nav-text-color: var(--drp-text-primary);--drp-nav-border-color: var(--drp-border-color);--drp-nav-border: var(--drp-border-width-base) solid var(--drp-nav-border-color);--drp-nav-bg-hover: var(--drp-primary-bg);--drp-nav-bg-active: var(--drp-primary-bg-hover);--drp-nav-border-hover: var(--drp-accent-color);--drp-nav-border-hover-full: var(--drp-border-width-base) solid var(--drp-nav-border-hover);--drp-nav-size: calc(3.2 * var(--drp-rem));--drp-time-picker-gap: var(--drp-spacing-sm);--drp-time-picker-padding: 0;--drp-time-picker-roll-min-width: calc(6 * var(--drp-rem));--drp-time-picker-roll-min-height: calc(18 * var(--drp-rem));--drp-time-picker-label-color: var(--drp-text-secondary);--drp-time-picker-label-font-size: var(--drp-font-size-sm);--drp-time-picker-label-font-weight: var(--drp-font-weight-semibold);--drp-time-picker-main-gap: var(--drp-spacing-lg);--drp-datetime-min-width: calc(56 * var(--drp-rem));--drp-clock-size: calc(28 * var(--drp-rem));--drp-clock-face-bg: var(--drp-rolling-bg);--drp-clock-radius-outer: 39.2857%;--drp-clock-radius-inner: 26.7857%;--drp-clock-radius-minute: 39.2857%;--drp-clock-number-size: 12.8571%;--drp-clock-number-size-inner: 10.7143%;--drp-clock-number-font-size: var(--drp-font-size-sm);--drp-clock-number-color: var(--drp-text-primary);--drp-clock-number-bg-hover: light-dark( color-mix(in srgb, var(--drp-accent-color) calc(var(--drp-day-hover-preview-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-accent-color) calc(var(--drp-day-hover-preview-bg-opacity-dark) * 100%), transparent) );--drp-clock-number-rim-color: var(--drp-accent-color);--drp-clock-number-rim-width: 2px;--drp-clock-hand-color: var(--drp-accent-color);--drp-clock-hand-width: 2px;--drp-clock-hand-pivot-size: calc(.8 * var(--drp-rem));--drp-clock-header-digit-font-size: var(--drp-font-size-2xl);--drp-clock-header-digit-color: var(--drp-text-secondary);--drp-clock-header-digit-color-active: var(--drp-accent-color);--drp-clock-header-sep-color: var(--drp-text-secondary);--drp-clock-ampm-color: var(--drp-text-secondary);--drp-clock-ampm-color-selected: var(--drp-text-color-on-accent);--drp-clock-ampm-bg-selected: var(--drp-accent-color);--drp-wheel-bg: var(--drp-rolling-bg);--drp-wheel-band-bg: color-mix(in srgb, var(--drp-accent-color) 8%, transparent);--drp-wheel-item-height: calc(3.6 * var(--drp-rem));--drp-wheel-item-font-size: var(--drp-font-size-lg);--drp-wheel-item-color: var(--drp-text-secondary);--drp-wheel-item-color-hover: var(--drp-text-primary);--drp-wheel-item-color-selected: var(--drp-accent-color);--drp-wheel-column-gap: var(--drp-spacing-xs);--drp-wheel-column-min-width: calc(5 * var(--drp-rem));--drp-wheel-ampm-min-width: calc(6 * var(--drp-rem));--drp-wheel-min-height: calc(18 * var(--drp-rem));--drp-wheel-fade-height: calc(var(--drp-wheel-item-height) * 1.8);--drp-wheel-header-height: calc(var(--drp-time-picker-label-font-size) * 1.4 + var(--drp-spacing-xs) * 2);--drp-compact-pill-bg: color-mix(in srgb, var(--drp-accent-color) 12%, transparent);--drp-compact-pill-bg-hover: color-mix(in srgb, var(--drp-accent-color) 20%, transparent);--drp-compact-pill-color: var(--drp-accent-color);--drp-compact-pill-color-uncommitted: var(--drp-text-secondary);--drp-compact-pill-font-size: var(--drp-font-size-2xl);--drp-compact-pill-padding-v: var(--drp-spacing-xs);--drp-compact-pill-padding-h: var(--drp-spacing-md);--drp-compact-pill-focus-ring: var(--drp-accent-color);--drp-compact-sep-color: var(--drp-text-secondary);--drp-compact-ampm-bg: transparent;--drp-compact-ampm-bg-selected: var(--drp-accent-color);--drp-compact-ampm-color: var(--drp-text-secondary);--drp-compact-ampm-color-selected: var(--drp-text-color-on-accent);--drp-rolling-bg: var(--drp-primary-bg);--drp-rolling-border-color: var(--drp-border-color);--drp-rolling-border: var(--drp-border-width-base) solid var(--drp-rolling-border-color);--drp-rolling-scrollbar-width: 6px;--drp-rolling-scrollbar-thumb: var(--drp-border-color);--drp-rolling-scrollbar-thumb-hover: var(--drp-accent-color);--drp-rolling-item-bg-hover: var(--drp-primary-bg);--drp-rolling-item-color: var(--drp-text-primary);--drp-rolling-item-bg-selected: var(--drp-accent-color);--drp-rolling-item-color-selected: var(--drp-text-color-on-accent);--drp-rolling-item-bg-selected-hover: var(--drp-accent-color-hover);--drp-rolling-item-justify-content: center;--drp-rolling-item-min-height: calc(3.2 * var(--drp-rem));--drp-rolling-item-padding-v: var(--drp-spacing-xs);--drp-rolling-item-padding-h: var(--drp-spacing-md);--drp-rolling-item-font-size: var(--drp-font-size-sm);--drp-rolling-item-font-weight-selected: var(--drp-font-weight-semibold);--drp-weekday-color: var(--drp-text-secondary);--drp-day-text-color: var(--drp-text-primary);--drp-day-bg-hover: var(--drp-primary-bg);--drp-day-border-hover: var(--drp-accent-color);--drp-day-today-border: var(--drp-accent-color);--drp-day-selected-bg: var(--drp-accent-color);--drp-day-selected-color: var(--drp-text-color-on-accent);--drp-day-selected-bg-hover: var(--drp-accent-color-hover);--drp-day-selected-color-hover: var(--drp-day-selected-color);--drp-day-focused-outline: var(--drp-accent-color);--drp-day-disabled-color: var(--drp-text-secondary);--drp-day-disabled-bg: var(--base-disabled-bg, transparent);--drp-day-other-month-color: var(--drp-text-secondary);--drp-day-range-bg: var(--drp-accent-color);--drp-day-range-bg-hover: var(--drp-accent-color-hover);--drp-day-range-color: var(--drp-text-color-on-accent);--drp-day-range-color-hover: var(--drp-day-range-color);--drp-day-border-width: 2px;--drp-day-border-color: transparent;--drp-day-border: var(--drp-day-border-width) solid var(--drp-day-border-color);--drp-day-focused-outline-width: 2px;--drp-day-focused-outline-offset: 2px;--drp-day-in-range-bg-opacity: .15;--drp-day-in-range-bg-opacity-dark: .28;--drp-day-in-range-hover-bg-opacity: .25;--drp-day-in-range-hover-bg-opacity-dark: .4;--drp-day-drag-preview-bg-opacity: .3;--drp-day-drag-preview-bg-opacity-dark: .45;--drp-day-drag-preview-edge-bg-opacity: .6;--drp-day-drag-preview-edge-bg-opacity-dark: .75;--drp-day-hover-preview-bg-opacity: .18;--drp-day-hover-preview-bg-opacity-dark: .32;--drp-day-hover-preview-invalid-bg-opacity: .18;--drp-day-hover-preview-invalid-bg-opacity-dark: .32;--drp-day-in-range-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-bg-opacity-dark) * 100%), transparent) );--drp-day-in-range-bg-hover-color: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-hover-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-hover-bg-opacity-dark) * 100%), transparent) );--drp-day-drag-preview-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-bg-opacity-dark) * 100%), transparent) );--drp-day-drag-preview-edge-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-edge-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-edge-bg-opacity-dark) * 100%), transparent) );--drp-day-hover-preview-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-hover-preview-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-hover-preview-bg-opacity-dark) * 100%), transparent) );--drp-day-hover-preview-invalid-bg: light-dark( color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-hover-preview-invalid-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-hover-preview-invalid-bg-opacity-dark) * 100%), transparent) );--drp-day-invalid-range-bg: var(--drp-message-error-border);--drp-day-invalid-range-color: var(--drp-text-color-on-accent);--drp-day-disabled-pattern-opacity: .1;--drp-day-dragging-scale: 1.1;--drp-day-drag-preview-border-style: dashed;--drp-day-drag-border: var(--drp-day-border-width) var(--drp-day-drag-preview-border-style) var(--drp-day-range-bg);--drp-day-drag-invalid-bg: #ef4444;--drp-day-drag-invalid-bg-opacity: .2;--drp-day-drag-invalid-bg-opacity-dark: .32;--drp-day-drag-invalid-bg-mix: light-dark( color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-drag-invalid-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-drag-invalid-bg-opacity-dark) * 100%), transparent) );--drp-holiday-color: #ef4444;--drp-holiday-bg-opacity: .1;--drp-holiday-hover-bg-opacity: .2;--drp-event-color: #10b981;--drp-event-bg-opacity: .1;--drp-event-hover-bg-opacity: .2;--drp-summary-text-color: var(--drp-text-secondary);--drp-summary-border-color: var(--drp-border-color);--drp-summary-border: var(--drp-border-width-base) solid var(--drp-summary-border-color);--drp-summary-count-color: var(--drp-accent-color);--drp-button-border-color: var(--drp-border-color);--drp-button-border: var(--drp-border-width-base) solid var(--drp-button-border-color);--drp-button-bg: transparent;--drp-button-bg-hover: var(--drp-primary-bg);--drp-button-color: var(--drp-text-primary);--drp-button-border-hover: var(--drp-accent-color);--drp-button-border-hover-full: var(--drp-border-width-base) solid var(--drp-button-border-hover);--drp-button-today-color: var(--drp-accent-color);--drp-button-clear-color: var(--drp-text-secondary);--drp-button-cancel-color: var(--drp-text-secondary);--drp-button-apply-bg: var(--drp-accent-color);--drp-button-apply-color: var(--drp-button-accent-text-color);--drp-button-apply-border: var(--drp-accent-color);--drp-button-apply-bg-hover: var(--drp-accent-color-hover);--drp-badge-font-size: var(--drp-font-size-2xs);--drp-badge-padding-v: 1px;--drp-badge-padding-h: 2px;--drp-badge-border-radius: 2px;--drp-badge-max-height: var(--drp-font-size-base);--drp-badge-row-height: var(--drp-badge-max-height);--drp-badge-number-bg: var(--drp-accent-color);--drp-badge-number-color: var(--drp-text-color-on-accent);--drp-badge-count-bg: #ef4444;--drp-badge-count-color: #ffffff;--drp-badge-text-bg: var(--drp-text-secondary);--drp-badge-text-color: #ffffff;--drp-unified-range-text-color: var(--drp-text-primary);--drp-unified-range-bg-hover: var(--drp-primary-bg);--drp-unified-range-bg-active: var(--drp-primary-bg-hover);--drp-unified-month-color: var(--drp-text-secondary);--drp-unified-rolling-disabled-color: var(--drp-text-secondary);--drp-tooltip-line-height: 1.4;--drp-tooltip-max-width: 200px;--drp-tooltip-arrow-size: 8px;--drp-message-error-bg: light-dark(#fef2f2, #3f1a1a);--drp-message-error-color: light-dark(#991b1b, #fecaca);--drp-message-error-border: light-dark(#fecaca, #7f2a2a);--drp-message-warning-bg: light-dark(#fffbeb, #3a2a10);--drp-message-warning-color: light-dark(#92400e, #fde68a);--drp-message-warning-border: light-dark(#fde68a, #7a5a1a);--drp-message-info-bg: light-dark(#eff6ff, #1e3a5f);--drp-message-info-color: light-dark(#1e40af, #bfdbfe);--drp-message-info-border: light-dark(#bfdbfe, #2a4a7a);--drp-message-success-bg: light-dark(#f0fdf4, #1a3a25);--drp-message-success-color: light-dark(#166534, #bbf7d0);--drp-message-success-border: light-dark(#bbf7d0, #2a5a3a);--drp-month-min-width: 280px;--drp-month-min-width-inline: 250px;--drp-calendar-max-width: calc(100vw - 2rem) }}@layer component{web-daterangepicker:not(:defined){display:inline-block;min-height:calc(3.5 * var(--drp-rem, 10px));color:transparent!important;background:transparent}.drp__picker{position:fixed;z-index:var(--drp-z-index-dropdown);font-family:var(--drp-font-family);background:var(--drp-dropdown-bg);border:var(--drp-border);border-radius:var(--drp-border-radius-lg);box-shadow:var(--drp-shadow-xl);padding:var(--drp-spacing-md);min-width:var(--drp-month-min-width);max-width:var(--drp-calendar-max-width);box-sizing:border-box;-webkit-user-select:none;user-select:none}.drp__picker:not(.drp__picker--inline){display:flex;flex-direction:column;overflow:hidden}.drp__picker:not(.drp__picker--inline)>.drp__months,.drp__picker:not(.drp__picker--inline)>.drp__months--grid{flex:1 1 auto;min-height:0;overflow-y:auto;padding-inline:4px}.drp__picker:not(.drp__picker--inline)>.drp__unified-header,.drp__picker:not(.drp__picker--inline)>.drp__summary,.drp__picker:not(.drp__picker--inline)>.drp__actions{flex-shrink:0}.drp__picker:not(.drp__picker--inline) .drp__month .drp__header{position:sticky;top:0;background:var(--drp-dropdown-bg);z-index:11}.drp__picker:not(.drp__picker--visible){display:none}.drp__picker--inline{position:relative!important;display:block!important;z-index:auto;min-width:0;max-width:100%;width:fit-content;box-sizing:border-box}.drp__months{display:flex;gap:var(--drp-spacing-lg)}.drp__picker--inline .drp__months{flex-wrap:wrap}.drp__months--grid{display:grid;grid-template-columns:repeat(var(--drp-grid-columns, 3),minmax(0,1fr));grid-template-rows:repeat(var(--drp-grid-rows, 2),auto);gap:var(--drp-spacing-lg);width:100%}@media (max-width: 1200px){.drp__months--grid{grid-template-columns:repeat(min(var(--drp-grid-columns, 3),3),minmax(0,1fr))}}@media (max-width: 768px){.drp__months--grid{grid-template-columns:repeat(min(var(--drp-grid-columns, 3),2),minmax(0,1fr))}}@media (max-width: 480px){.drp__months--grid{grid-template-columns:minmax(0,1fr)}}.drp__month{flex:1;min-width:var(--drp-month-min-width);display:flex;flex-direction:column}.drp__picker--inline .drp__month{min-width:var(--drp-month-min-width-inline)}.drp__months--grid .drp__month{min-width:0;width:100%}.drp__calendar-container{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}}@layer component{.drp__input{width:100%;font-family:var(--drp-font-family);font-size:var(--drp-input-size-md-font);line-height:var(--drp-line-height-normal);color:var(--drp-input-color);background-color:var(--drp-input-bg);border:var(--drp-input-border);border-radius:var(--drp-border-radius);padding:var(--drp-input-size-md-padding-v) var(--drp-input-size-md-padding-h);padding-right:calc(var(--drp-input-size-md-padding-h) * 2.5);height:var(--drp-input-size-md-height);box-sizing:border-box;transition:border-color var(--drp-transition-fast) var(--drp-easing-snappy),box-shadow var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__input::placeholder{color:var(--drp-input-placeholder-color);opacity:.6}.drp__input:hover:not(:disabled){border:var(--drp-input-border-hover)}.drp__input:focus{outline:none;border:var(--drp-input-border-focus);box-shadow:0 0 0 var(--drp-input-focus-shadow-size) var(--drp-input-focus-shadow-color)}.drp__input:disabled{opacity:var(--drp-opacity-disabled);cursor:not-allowed;background-color:var(--drp-input-bg-disabled)}.drp__input.drp__input--xs{font-size:var(--drp-input-size-xs-font);padding:var(--drp-input-size-xs-padding-v) var(--drp-input-size-xs-padding-h);padding-right:calc(var(--drp-input-size-xs-padding-h) * 2.5);height:var(--drp-input-size-xs-height)}.drp__input.drp__input--sm{font-size:var(--drp-input-size-sm-font);padding:var(--drp-input-size-sm-padding-v) var(--drp-input-size-sm-padding-h);padding-right:calc(var(--drp-input-size-sm-padding-h) * 2.5);height:var(--drp-input-size-sm-height)}.drp__input.drp__input--lg{font-size:var(--drp-input-size-lg-font);padding:var(--drp-input-size-lg-padding-v) var(--drp-input-size-lg-padding-h);padding-right:calc(var(--drp-input-size-lg-padding-h) * 2.5);height:var(--drp-input-size-lg-height)}.drp__input.drp__input--xl{font-size:var(--drp-input-size-xl-font);padding:var(--drp-input-size-xl-padding-v) var(--drp-input-size-xl-padding-h);padding-right:calc(var(--drp-input-size-xl-padding-h) * 2.5);height:var(--drp-input-size-xl-height)}.drp__input{position:relative;cursor:pointer;display:inline-block;width:100%}.drp__input:after{content:"📅";position:absolute;right:var(--drp-input-size-md-padding-h);top:50%;transform:translateY(-50%);pointer-events:none;opacity:var(--drp-input-icon-opacity);font-size:var(--drp-input-size-md-icon-size)}.drp__input.drp__input--xs:after{right:var(--drp-input-size-xs-padding-h);font-size:var(--drp-input-size-xs-icon-size)}.drp__input.drp__input--sm:after{right:var(--drp-input-size-sm-padding-h);font-size:var(--drp-input-size-sm-icon-size)}.drp__input.drp__input--lg:after{right:var(--drp-input-size-lg-padding-h);font-size:var(--drp-input-size-lg-icon-size)}.drp__input.drp__input--xl:after{right:var(--drp-input-size-xl-padding-h);font-size:var(--drp-input-size-xl-icon-size)}}@layer component{.drp__tooltip{position:fixed;z-index:var(--drp-z-index-tooltip);background-color:var(--drp-tooltip-bg);color:var(--drp-tooltip-text-color);padding:var(--drp-spacing-xs) var(--drp-spacing-sm);border-radius:var(--drp-border-radius-sm);font-size:var(--drp-font-size-xs);line-height:var(--drp-tooltip-line-height);max-width:var(--drp-tooltip-max-width);word-wrap:break-word;pointer-events:none;opacity:0;transition:opacity var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__tooltip--visible{opacity:1}.drp__tooltip-arrow{position:absolute;background-color:var(--drp-tooltip-bg);width:var(--drp-tooltip-arrow-size);height:var(--drp-tooltip-arrow-size);transform:rotate(45deg)}}@layer component{.drp__picker--transitions-enabled .drp__badge-cell{transition:transform var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__picker--transitions-enabled .drp__nav,.drp__picker--transitions-enabled .drp__action-btn{transition:background-color var(--drp-transition-fast) var(--drp-easing-snappy),border-color var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__picker--transitions-enabled .drp__month-year,.drp__picker--transitions-enabled .drp__rolling-item{transition:background-color var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__picker--inline{position:static;display:block;box-shadow:none}.drp__picker--locked-selection .drp__days,.drp__picker--locked-selection .drp__time-picker,.drp__picker--locked-selection .drp__clock-picker,.drp__picker--locked-selection .drp__wheel-picker,.drp__picker--locked-selection .drp__compact-picker{opacity:var(--drp-opacity-locked);cursor:default}.drp__picker--locked-navigation .drp__nav,.drp__picker--locked-navigation .drp__month-year,.drp__picker--locked-navigation .drp__rolling-selector,.drp__picker--locked-actions .drp__button{opacity:var(--drp-opacity-locked);pointer-events:none;cursor:default}}@layer component{@keyframes drp-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}}@layer component{.drp__badge-row{display:grid;grid-template-columns:repeat(7,1fr);gap:var(--drp-spacing-xs);max-height:var(--drp-badge-row-height);min-height:var(--drp-badge-row-height)}.drp__badge-cell{display:flex;align-items:center;justify-content:center;font-size:var(--drp-font-size-2xs);padding:var(--drp-badge-padding-v) var(--drp-badge-padding-h);border-radius:var(--drp-badge-border-radius);cursor:pointer;max-height:var(--drp-badge-row-height)}.drp__badge-cell:empty{visibility:hidden}.drp__badge-cell:hover:not(:empty){transform:scale(1.05)}.drp__badge-cell.badge-number{background-color:var(--drp-badge-number-bg);color:var(--drp-badge-number-color);font-size:calc(1.12 * var(--drp-rem));font-weight:600}.drp__badge-cell.badge-count{background-color:var(--drp-badge-count-bg);color:var(--drp-badge-count-color);font-size:calc(1.12 * var(--drp-rem));font-weight:700}.drp__badge-cell.badge-text{background-color:var(--drp-badge-text-bg);color:var(--drp-badge-text-color);font-size:calc(1.04 * var(--drp-rem));font-weight:700;text-transform:uppercase}}@layer component{.drp__weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--drp-spacing-xs);margin-bottom:var(--drp-spacing-sm)}.drp__weekday{text-align:center;font-size:var(--drp-font-size-xs);font-weight:var(--drp-font-weight-semibold);color:var(--drp-weekday-color);padding:var(--drp-spacing-xs);text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.drp__days{display:flex;flex-direction:column;gap:var(--drp-spacing-xs);margin-bottom:var(--drp-spacing-md)}.drp__date-row{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--drp-spacing-xs)}.drp__day{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:var(--drp-font-size-sm);color:var(--drp-day-text-color);border-radius:var(--drp-border-radius-sm);cursor:pointer;border:var(--drp-day-border);position:relative}.drp__day:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-bg-hover);border-color:var(--drp-day-border-hover)}.drp__day--today{border-color:var(--drp-day-today-border);font-weight:var(--drp-font-weight-semibold)}.drp__day--selected{background-color:var(--drp-day-selected-bg);color:var(--drp-day-selected-color);font-weight:var(--drp-font-weight-semibold)}.drp__day--selected:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-selected-bg-hover);color:var(--drp-day-selected-color-hover)}.drp__day--focused{outline:var(--drp-day-focused-outline-width) solid var(--drp-day-focused-outline);outline-offset:var(--drp-day-focused-outline-offset)}.drp__day--disabled{color:var(--drp-day-disabled-color);opacity:var(--drp-opacity-disabled);cursor:not-allowed;position:relative;background-color:var(--drp-day-disabled-bg)}.drp__day--disabled:before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background-image:repeating-linear-gradient(45deg,rgba(0,0,0,var(--drp-day-disabled-pattern-opacity)) 0px,rgba(0,0,0,var(--drp-day-disabled-pattern-opacity)) 1px,transparent 1px,transparent 6px);border-radius:var(--drp-border-radius-sm);pointer-events:none}.drp__day--disabled:hover{background-color:transparent;border-color:transparent}.drp__day--disabled.drp__day--in-range{background-color:var(--drp-day-in-range-bg)}.drp__day--other-month{color:var(--drp-day-other-month-color);opacity:var(--drp-opacity-other-month)}.drp__day--other-month.drp__day--range-start,.drp__day--other-month.drp__day--range-end,.drp__day--other-month.drp__day--in-range,.drp__day--other-month.drp__day--drag-preview,.drp__day--other-month.drp__day--hover-preview,.drp__day--other-month.drp__day--hover-preview-invalid,.drp__day--other-month.drp__day--invalid-range,.drp__day--other-month.drp__day--invalid-range-start,.drp__day--other-month.drp__day--invalid-range-end{opacity:1}.drp__day--range-start,.drp__day--range-end{background-color:var(--drp-day-range-bg);color:var(--drp-day-range-color);font-weight:var(--drp-font-weight-semibold);cursor:grab;-webkit-user-select:none;user-select:none}.drp__day--range-start:hover:not(.drp__day--disabled):not(.drp__day--other-month),.drp__day--range-end:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-range-bg-hover);color:var(--drp-day-range-color-hover)}.drp__day--range-start:active,.drp__day--range-end:active{cursor:grabbing}.drp__day--in-range{background-color:var(--drp-day-in-range-bg)}.drp__day--in-range:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-in-range-bg-hover-color)}.drp__day--dragging{cursor:grabbing!important;opacity:var(--drp-opacity-dragging);transform:scale(var(--drp-day-dragging-scale));transition:transform var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__day--drag-preview{background-color:var(--drp-day-drag-preview-bg);border:var(--drp-day-drag-border)}.drp__day--drag-preview.drp__day--range-start,.drp__day--drag-preview.drp__day--range-end{background-color:var(--drp-day-drag-preview-edge-bg);color:var(--drp-day-range-color)}.drp__day--drag-invalid{background-color:var(--drp-day-drag-invalid-bg-mix)!important;border-color:var(--drp-day-drag-invalid-bg)!important;border-style:dashed!important}.drp__day--hover-preview{background-color:var(--drp-day-hover-preview-bg)}.drp__day--hover-preview-invalid{background-color:var(--drp-day-hover-preview-invalid-bg)}.drp__day--invalid-range{background-color:color-mix(in srgb,var(--drp-message-error-border) 20%,transparent)}.drp__day--invalid-range-start,.drp__day--invalid-range-end{background-color:var(--drp-day-invalid-range-bg);color:var(--drp-day-invalid-range-color);font-weight:var(--drp-font-weight-semibold)}.drp__day.holiday{background-color:color-mix(in srgb,var(--drp-holiday-color) calc(var(--drp-holiday-bg-opacity) * 100%),transparent)}.drp__day.holiday:hover:not(.drp__day--disabled){background-color:color-mix(in srgb,var(--drp-holiday-color) calc(var(--drp-holiday-hover-bg-opacity) * 100%),transparent)}.drp__day.event{background-color:color-mix(in srgb,var(--drp-event-color) calc(var(--drp-event-bg-opacity) * 100%),transparent)}.drp__day.event:hover:not(.drp__day--disabled){background-color:color-mix(in srgb,var(--drp-event-color) calc(var(--drp-event-hover-bg-opacity) * 100%),transparent)}.drp__rolling-item--disabled{color:var(--drp-unified-rolling-disabled-color);opacity:.4;cursor:not-allowed;pointer-events:none;text-decoration:line-through}.drp__rolling-item--disabled:hover{background-color:transparent}}@layer component{.drp__clock-picker{display:flex;flex-direction:column;align-items:center;gap:var(--drp-spacing-md);padding:var(--drp-time-picker-padding);flex:1 1 auto;min-height:0}.drp__picker--time:not(.drp__picker--inline)>.drp__clock-picker{padding-inline:4px}.drp__clock-header{display:flex;align-items:baseline;gap:var(--drp-spacing-xs);font-variant-numeric:tabular-nums}.drp__clock-header-digit{font-size:var(--drp-clock-header-digit-font-size);font-weight:var(--drp-font-weight-semibold);color:var(--drp-clock-header-digit-color);background:transparent;border:none;padding:0 var(--drp-spacing-xs);cursor:pointer;line-height:1;border-bottom:2px solid transparent;transition:color .12s ease,border-color .12s ease}.drp__clock-header-digit:hover{color:var(--drp-clock-header-digit-color-active)}.drp__clock-header-digit--active{color:var(--drp-clock-header-digit-color-active);border-bottom-color:var(--drp-clock-header-digit-color-active)}.drp__clock-header-sep{font-size:var(--drp-clock-header-digit-font-size);font-weight:var(--drp-font-weight-semibold);color:var(--drp-clock-header-sep-color);line-height:1}.drp__clock-header-ampm{margin-left:var(--drp-spacing-xs);font-size:var(--drp-font-size-base);font-weight:var(--drp-font-weight-semibold);color:var(--drp-clock-header-digit-color-active);text-transform:uppercase;letter-spacing:.04em;line-height:1}.drp__clock-face{position:relative;width:min(var(--drp-clock-size),100%);aspect-ratio:1;flex:0 0 auto}.drp__clock-face:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:50%;background:var(--drp-clock-face-bg)}.drp__clock-number{position:absolute;width:var(--drp-clock-number-size);height:var(--drp-clock-number-size);margin:0;padding:0;border:none;border-radius:50%;background:transparent;color:var(--drp-clock-number-color);font-size:var(--drp-clock-number-font-size);font-weight:var(--drp-font-weight-medium);font-variant-numeric:tabular-nums;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2;transform:translate(-50%,-50%);transition:background-color .12s ease,color .12s ease}.drp__clock-number--inner{width:var(--drp-clock-number-size-inner);height:var(--drp-clock-number-size-inner);font-size:calc(var(--drp-clock-number-font-size) * .85)}.drp__clock-number:hover{background:var(--drp-clock-number-bg-hover)}.drp__clock-number--selected{box-shadow:inset 0 0 0 var(--drp-clock-number-rim-width) var(--drp-clock-number-rim-color)}.drp__clock-hand{position:absolute;left:50%;bottom:50%;width:var(--drp-clock-hand-width);height:var(--drp-clock-radius-outer);margin-left:calc(var(--drp-clock-hand-width) / -2);background:var(--drp-clock-hand-color);transform-origin:50% 100%;z-index:1;pointer-events:none}.drp__clock-hand--outer{height:calc(var(--drp-clock-radius-outer) - var(--drp-clock-number-size) / 2)}.drp__clock-hand--inner{height:calc(var(--drp-clock-radius-inner) - var(--drp-clock-number-size-inner) / 2)}.drp__clock-hand--minute{height:calc(var(--drp-clock-radius-minute) - var(--drp-clock-number-size) / 2)}.drp__clock-face:after{content:"";position:absolute;left:50%;top:50%;width:var(--drp-clock-hand-pivot-size);height:var(--drp-clock-hand-pivot-size);margin:calc(var(--drp-clock-hand-pivot-size) / -2);border-radius:50%;background:var(--drp-clock-hand-color);z-index:3}.drp__clock-ampm{display:flex;gap:var(--drp-spacing-xs)}.drp__clock-ampm-button{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);border:var(--drp-rolling-border);border-radius:var(--drp-border-radius-lg);background:transparent;color:var(--drp-clock-ampm-color);font-size:var(--drp-rolling-item-font-size);font-weight:var(--drp-font-weight-medium);cursor:pointer;min-width:calc(5 * var(--drp-rem));transition:background-color .12s ease,color .12s ease}.drp__clock-ampm-button:hover{background:var(--drp-rolling-item-bg-hover)}.drp__clock-ampm-button--selected,.drp__clock-ampm-button--selected:hover{background:var(--drp-clock-ampm-bg-selected);color:var(--drp-clock-ampm-color-selected)}}@layer component{.drp__compact-picker{display:flex;flex-direction:column;gap:var(--drp-spacing-sm);padding:var(--drp-time-picker-padding);flex:0 0 auto;align-items:center;justify-content:center}.drp__picker--time:not(.drp__picker--inline)>.drp__compact-picker{padding-inline:4px;padding-block:var(--drp-spacing-md)}.drp__compact-picker .drp__time-label{align-self:center}.drp__compact-row{display:inline-flex;align-items:center;gap:var(--drp-spacing-xs);flex-wrap:wrap;justify-content:center}.drp__compact-pill{display:inline-flex;align-items:center;justify-content:center;min-width:2.4em;min-height:1.2em;line-height:1.2;padding:var(--drp-compact-pill-padding-v) var(--drp-compact-pill-padding-h);background:var(--drp-compact-pill-bg);color:var(--drp-compact-pill-color);border:none;border-radius:var(--drp-border-radius);font:inherit;font-size:var(--drp-compact-pill-font-size);font-weight:var(--drp-font-weight-semibold);font-variant-numeric:tabular-nums;text-align:center;cursor:pointer;transition:background-color .12s ease,color .12s ease}.drp__compact-pill[contenteditable=true]:empty:before{content:"  ";visibility:hidden}.drp__compact-pill:hover{background:var(--drp-compact-pill-bg-hover)}.drp__compact-pill:focus{outline:2px solid var(--drp-compact-pill-focus-ring);outline-offset:2px}.drp__compact-pill[contenteditable=true]{background:var(--drp-primary-bg);box-shadow:inset 0 0 0 2px var(--drp-compact-pill-focus-ring);outline:none;caret-color:var(--drp-accent-color)}.drp__compact-pill:not(.drp__compact-pill--committed){color:var(--drp-compact-pill-color-uncommitted);font-weight:var(--drp-font-weight-medium)}.drp__compact-sep{color:var(--drp-compact-sep-color);font-size:var(--drp-compact-pill-font-size);font-weight:var(--drp-font-weight-semibold);line-height:1;-webkit-user-select:none;user-select:none}.drp__compact-ampm{display:inline-flex;margin-left:var(--drp-spacing-sm);border-radius:var(--drp-border-radius);overflow:hidden;border:var(--drp-border-width-base) solid var(--drp-compact-ampm-bg-selected)}.drp__compact-ampm-button{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);background:var(--drp-compact-ampm-bg);color:var(--drp-compact-ampm-color);border:none;cursor:pointer;font:inherit;font-size:var(--drp-rolling-item-font-size);font-weight:var(--drp-font-weight-medium);text-transform:uppercase;letter-spacing:.04em;transition:background-color .12s ease,color .12s ease}.drp__compact-ampm-button:hover{background:var(--drp-compact-pill-bg);color:var(--drp-compact-pill-color)}.drp__compact-ampm-button--selected,.drp__compact-ampm-button--selected:hover{background:var(--drp-compact-ampm-bg-selected);color:var(--drp-compact-ampm-color-selected)}}@layer component{.drp__header{display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--drp-spacing-md);gap:var(--drp-spacing-sm)}.drp__header--static{justify-content:center}.drp__header--static .drp__month-year{cursor:default}.drp__header--static .drp__month-year:hover{background-color:transparent}.drp__month-year{flex:1;text-align:center;font-weight:var(--drp-font-weight-semibold);font-size:var(--drp-font-size-base);color:var(--drp-header-text-color);padding:var(--drp-spacing-sm) var(--drp-spacing-md);border-radius:var(--drp-border-radius);cursor:pointer}.drp__month-year:hover{background-color:var(--drp-header-bg-hover)}.drp__month-year:active{background-color:var(--drp-header-bg-active)}.drp__nav{width:var(--drp-nav-size);height:var(--drp-nav-size);display:flex;align-items:center;justify-content:center;border:var(--drp-nav-border);border-radius:var(--drp-border-radius);background:transparent;cursor:pointer;font-size:var(--drp-font-size-lg);color:var(--drp-nav-text-color)}.drp__nav:hover{background-color:var(--drp-nav-bg-hover);border:var(--drp-nav-border-hover-full)}.drp__nav:active{background-color:var(--drp-nav-bg-active)}.drp__nav--disabled,.drp__nav[disabled]{opacity:var(--drp-opacity-disabled);cursor:not-allowed;pointer-events:none}.drp__nav--disabled:hover,.drp__nav[disabled]:hover{background-color:transparent;border:var(--drp-nav-border)}.drp__nav--prev:before{content:"‹"}.drp__nav--next:before{content:"›"}.drp__rolling-selector{position:absolute;top:0;right:0;bottom:0;left:0;display:none;z-index:10;gap:var(--drp-spacing-xs);background:var(--drp-dropdown-bg)}.drp__rolling-selector.drp__rolling-selector--visible{display:flex}.drp__rolling-selector.drp__rolling-selector--visible~.drp__weekdays,.drp__rolling-selector.drp__rolling-selector--visible~.drp__days{visibility:hidden}.drp__rolling-list{flex:1;min-width:0;height:100%;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;border:var(--drp-rolling-border);border-radius:var(--drp-border-radius-lg);display:flex;flex-direction:column;scroll-behavior:smooth}.drp__rolling-list::-webkit-scrollbar{width:var(--drp-rolling-scrollbar-width)}.drp__rolling-list::-webkit-scrollbar-track{background:var(--drp-rolling-bg)}.drp__rolling-list::-webkit-scrollbar-thumb{background:var(--drp-rolling-scrollbar-thumb);border-radius:3px}.drp__rolling-list::-webkit-scrollbar-thumb:hover{background:var(--drp-rolling-scrollbar-thumb-hover)}.drp__rolling-item{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);cursor:pointer;font-size:var(--drp-rolling-item-font-size);color:var(--drp-rolling-item-color);min-height:var(--drp-rolling-item-min-height);flex-shrink:0;display:flex;align-items:center;justify-content:var(--drp-rolling-item-justify-content)}.drp__rolling-item:hover{background-color:var(--drp-rolling-item-bg-hover)}.drp__rolling-item--selected{background-color:var(--drp-rolling-item-bg-selected);color:var(--drp-rolling-item-color-selected);font-weight:var(--drp-rolling-item-font-weight-selected)}.drp__rolling-item--selected:hover{background-color:var(--drp-rolling-item-bg-selected-hover)}.drp__rolling-item-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;min-width:0}.drp__unified-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--drp-spacing-lg);gap:var(--drp-spacing-sm);padding:0 var(--drp-spacing-sm)}.drp__unified-range{flex:1;text-align:center;font-weight:var(--drp-font-weight-semibold);font-size:var(--drp-font-size-lg);color:var(--drp-unified-range-text-color);padding:var(--drp-spacing-sm) var(--drp-spacing-md);border-radius:var(--drp-border-radius);cursor:pointer}.drp__unified-range:hover{background-color:var(--drp-unified-range-bg-hover)}.drp__unified-range:active{background-color:var(--drp-unified-range-bg-active)}.drp__unified-range--static{cursor:default!important}.drp__unified-range--static:hover,.drp__unified-range--static:active{background-color:transparent}.drp__unified-rolling-selector{position:absolute;top:calc(var(--drp-spacing-lg) + var(--drp-spacing-lg) * 2);left:50%;transform:translate(-50%);width:min(90%,450px);height:350px;max-height:350px;display:none;z-index:100;background:var(--drp-dropdown-bg);gap:var(--drp-spacing-xs)}.drp__unified-rolling-selector--visible{display:flex}.drp__unified-rolling-selector .drp__rolling-list{flex:1;min-width:0;height:100%;overflow-y:auto;border:var(--drp-rolling-border);border-radius:var(--drp-border-radius-lg);display:flex;flex-direction:column;scroll-behavior:smooth}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar{width:var(--drp-rolling-scrollbar-width)}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar-track{background:var(--drp-rolling-bg)}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar-thumb{background:var(--drp-rolling-scrollbar-thumb);border-radius:3px}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar-thumb:hover{background:var(--drp-rolling-scrollbar-thumb-hover)}.drp__unified-rolling-selector .drp__rolling-item{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);cursor:pointer;font-size:var(--drp-rolling-item-font-size);min-height:var(--drp-rolling-item-min-height);flex-shrink:0;display:flex;align-items:center;justify-content:var(--drp-rolling-item-justify-content)}.drp__unified-rolling-selector .drp__rolling-item:hover{background-color:var(--drp-rolling-item-bg-hover)}.drp__unified-rolling-selector .drp__rolling-item--selected{background-color:var(--drp-rolling-item-bg-selected);color:var(--drp-rolling-item-color-selected);font-weight:var(--drp-rolling-item-font-weight-selected)}.drp__unified-rolling-selector .drp__rolling-item--selected:hover{background-color:var(--drp-rolling-item-bg-selected-hover)}.drp__unified-rolling-selector .drp__rolling-item--disabled{color:var(--drp-unified-rolling-disabled-color);opacity:.4;cursor:not-allowed}.drp__unified-rolling-selector .drp__rolling-item-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;min-width:0}.drp__picker--unified-nav .drp__month .drp__header .drp__nav{display:none}.drp__picker--unified-nav .drp__month .drp__header .drp__month-year{cursor:default;font-size:var(--drp-font-size-base);font-weight:var(--drp-font-weight-normal);color:var(--drp-unified-month-color)}.drp__picker--unified-nav .drp__month .drp__header .drp__month-year:hover{background-color:transparent}.drp__picker--unified-nav .drp__month .drp__rolling-selector{display:none!important}}@layer component{.drp__loader-overlay{position:absolute;top:0;left:0;right:0;bottom:0;background-color:var(--drp-loader-overlay-bg);display:flex;align-items:center;justify-content:center;z-index:var(--drp-z-index-dropdown);border-radius:var(--drp-border-radius-lg)}.drp__loader{width:var(--drp-loader-size);height:var(--drp-loader-size);border:var(--drp-loader-border-width) solid var(--drp-loader-color);border-top-color:var(--drp-loader-accent);border-radius:50%;animation:drp-spin .8s linear infinite}.drp__inline-loader{width:var(--drp-loader-inline-size);height:var(--drp-loader-inline-size);border:2px solid var(--drp-loader-color);border-top-color:var(--drp-loader-accent);border-radius:50%;animation:drp-spin .8s linear infinite}.drp__message--loading,.drp__summary--loading{position:relative}.drp__summary--loading>:not(.drp__inline-loader){visibility:hidden}.drp__message--loading .drp__message-text{visibility:hidden}.drp__summary--loading .drp__inline-loader,.drp__message--loading .drp__inline-loader{visibility:visible;position:absolute;top:0;right:0;bottom:0;left:0;margin:auto}.drp__summary--loading .drp__inline-loader{top:var(--drp-spacing-sm)}}@layer component{.drp__message{display:none;align-items:center;gap:var(--drp-spacing-sm);padding:var(--drp-spacing-sm) var(--drp-spacing-md);margin:0;margin-bottom:var(--drp-spacing-sm);border-radius:var(--drp-border-radius);font-size:var(--drp-font-size-sm);line-height:var(--drp-line-height-normal)}.drp__message--visible{display:flex}.drp__message-text{flex:1}.drp__message-close{flex-shrink:0;display:flex;align-items:center;justify-content:center;width:calc(2 * var(--drp-rem));height:calc(2 * var(--drp-rem));padding:0;border:none;background:transparent;font-size:var(--drp-font-size-lg);line-height:1;cursor:pointer;opacity:.6;transition:opacity var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__message-close:hover{opacity:1}.drp__message--error{background-color:var(--drp-message-error-bg);color:var(--drp-message-error-color);border:1px solid var(--drp-message-error-border)}.drp__message--error .drp__message-close{color:var(--drp-message-error-color)}.drp__message--warning{background-color:var(--drp-message-warning-bg);color:var(--drp-message-warning-color);border:1px solid var(--drp-message-warning-border)}.drp__message--warning .drp__message-close{color:var(--drp-message-warning-color)}.drp__message--info{background-color:var(--drp-message-info-bg);color:var(--drp-message-info-color);border:1px solid var(--drp-message-info-border)}.drp__message--info .drp__message-close{color:var(--drp-message-info-color)}.drp__message--success{background-color:var(--drp-message-success-bg);color:var(--drp-message-success-color);border:1px solid var(--drp-message-success-border)}.drp__message--success .drp__message-close{color:var(--drp-message-success-color)}.drp__message--custom{background:transparent;border:none;padding:0;margin:0;margin-bottom:var(--drp-spacing-sm)}.drp__message--custom .drp__message-close{display:none}}@layer component{.drp__picker--modal{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);max-width:calc(100vw - 2 * var(--drp-modal-gap));max-height:calc(100vh - 2 * var(--drp-modal-gap));width:auto;z-index:var(--drp-z-index-modal);container-type:inline-size;container-name:drp-modal}.drp__picker--modal .drp__months--grid{width:auto;grid-template-columns:repeat(var(--drp-grid-columns, 3),minmax(var(--drp-month-min-width, 280px),1fr))}@media (max-width: 480px){.drp__picker--modal{width:var(--drp-modal-width-xs)}}@media (min-width: 481px) and (max-width: 768px){.drp__picker--modal{width:var(--drp-modal-width-sm)}}@media (min-width: 769px) and (max-width: 1200px){.drp__picker--modal{width:var(--drp-modal-width-md)}}@media (min-width: 1201px){.drp__picker--modal{width:var(--drp-modal-width-lg)}}@container drp-modal (max-width: 600px){.drp__picker--modal .drp__month{min-width:0;width:100%}.drp__picker--modal .drp__month:nth-child(n+2){display:none}.drp__picker--modal .drp__months--grid{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto!important}}@container drp-modal (min-width: 601px) and (max-width: 900px){.drp__picker--modal .drp__months:not(.drp__months--grid)>.drp__month:nth-child(n+3){display:none}.drp__picker--modal .drp__months--grid{grid-template-columns:repeat(2,minmax(var(--drp-month-min-width, 280px),1fr))!important;grid-template-rows:auto!important}}@container drp-modal (min-width: 901px) and (max-width: 1200px){.drp__picker--modal .drp__months:not(.drp__months--grid)>.drp__month:nth-child(n+4){display:none}.drp__picker--modal .drp__months--grid{grid-template-columns:repeat(min(var(--drp-grid-columns, 3),3),minmax(var(--drp-month-min-width, 280px),1fr))!important;grid-template-rows:auto!important}}.drp__backdrop{position:fixed;top:0;right:0;bottom:0;left:0;background:var(--drp-modal-backdrop-bg);z-index:var(--drp-z-index-modal-backdrop);opacity:0;pointer-events:none;transition:opacity var(--drp-modal-transition)}.drp__backdrop--visible{opacity:1;pointer-events:auto}.drp__picker--modal.drp__picker--transitions-enabled{transition:opacity var(--drp-modal-transition)}.drp__picker--modal.drp__picker--transitions-enabled:not(.drp__picker--visible){opacity:0}}@layer component{.drp__summary{text-align:center;padding:var(--drp-spacing-sm) 0 0;margin:0;margin-bottom:var(--drp-spacing-sm);border-top:var(--drp-summary-border);font-size:var(--drp-font-size-sm);color:var(--drp-summary-text-color);-webkit-user-select:text;user-select:text}.drp__summary--visible{display:block;margin-top:var(--drp-spacing-sm)}.drp__summary--hidden{display:none}.drp__summary-count{font-weight:var(--drp-font-weight-semibold);color:var(--drp-summary-count-color);font-size:var(--drp-font-size-base)}.drp__actions{display:flex;flex-wrap:wrap;gap:var(--drp-spacing-sm);justify-content:space-between;padding-top:var(--drp-spacing-sm)}.drp__picker:has(.drp__summary--visible) .drp__actions{border-top:var(--drp-summary-border)}.drp__button{flex:1;padding:var(--drp-spacing-sm) var(--drp-spacing-md);border:var(--drp-button-border);border-radius:var(--drp-border-radius);background:var(--drp-button-bg);color:var(--drp-button-color);cursor:pointer;font-family:inherit;font-size:var(--drp-font-size-sm);font-weight:var(--drp-font-weight-medium)}.drp__button:hover{background-color:var(--drp-button-bg-hover);border:var(--drp-button-border-hover-full)}.drp__button:disabled,.drp__button[disabled]{opacity:var(--drp-opacity-disabled);cursor:not-allowed;pointer-events:none}.drp__button:disabled:hover,.drp__button[disabled]:hover{background-color:var(--drp-button-bg);border:var(--drp-button-border)}.drp__button--today{color:var(--drp-button-today-color)}.drp__button--clear{color:var(--drp-button-clear-color)}.drp__button--apply{background-color:var(--drp-button-apply-bg);color:var(--drp-button-apply-color);border-color:var(--drp-button-apply-border)}.drp__button--apply:hover{background-color:var(--drp-button-apply-bg-hover)}.drp__button--cancel{color:var(--drp-button-cancel-color)}}@layer component{.drp__picker--datetime:not(.drp__picker--inline){min-width:var(--drp-datetime-min-width)}.drp__main{display:flex;flex-direction:row;gap:var(--drp-time-picker-main-gap);flex:1 1 auto;min-height:0;min-width:0;overflow:hidden}.drp__main>.drp__months,.drp__main>.drp__months--grid{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;padding-inline:4px}@media (max-width: 600px){.drp__picker--datetime:not(.drp__picker--inline){min-width:0}.drp__main{flex-direction:column;overflow-x:hidden;overflow-y:auto}.drp__main>.drp__months,.drp__main>.drp__months--grid{overflow-y:visible}}.drp__time-picker{display:flex;flex-direction:column;gap:var(--drp-spacing-sm);padding:var(--drp-time-picker-padding);flex:1 1 auto;min-height:0}.drp__picker--time:not(.drp__picker--inline)>.drp__time-picker{padding-inline:4px}.drp__time-label{font-size:var(--drp-time-picker-label-font-size);font-weight:var(--drp-time-picker-label-font-weight);color:var(--drp-time-picker-label-color);text-transform:uppercase;letter-spacing:.05em}.drp__time-rolls{display:flex;flex-direction:row;align-items:stretch;gap:var(--drp-time-picker-gap);flex:1 1 auto;min-height:0}.drp__time-column{display:flex;flex-direction:column;gap:var(--drp-spacing-xs);flex:1 1 0;min-width:var(--drp-time-picker-roll-min-width);min-height:0}.drp__time-column:has(.drp__time-roll--ampm){flex:0 0 auto}.drp__time-column-header{font-size:var(--drp-time-picker-label-font-size);font-weight:var(--drp-time-picker-label-font-weight);color:var(--drp-time-picker-label-color);text-transform:uppercase;letter-spacing:.04em;text-align:center}.drp__time-roll{flex:1 1 0;min-height:var(--drp-time-picker-roll-min-height)}.drp__time-roll--ampm{max-height:none;min-height:calc(8 * var(--drp-rem));min-width:calc(6 * var(--drp-rem));flex:0 0 auto}.drp__time-roll .drp__rolling-item-text{text-align:center}}@layer component{.drp__wheel-picker{display:flex;flex-direction:column;gap:var(--drp-spacing-sm);padding:var(--drp-time-picker-padding);flex:1 1 auto;min-height:0}.drp__picker--time:not(.drp__picker--inline)>.drp__wheel-picker{padding-inline:4px}.drp__wheel-rolls{position:relative;display:flex;flex-direction:row;align-items:stretch;justify-content:center;gap:var(--drp-wheel-column-gap);flex:1 1 auto;min-height:var(--drp-wheel-min-height);background:var(--drp-wheel-bg);border-radius:var(--drp-border-radius);overflow:hidden}.drp__wheel-rolls:before,.drp__wheel-rolls:after{content:"";position:absolute;left:0;right:0;height:var(--drp-wheel-fade-height);pointer-events:none;z-index:2}.drp__wheel-rolls:before{top:0;background:linear-gradient(to bottom,var(--drp-wheel-bg) 20%,color-mix(in srgb,var(--drp-wheel-bg) 60%,transparent) 70%,transparent)}.drp__wheel-rolls:after{bottom:0;background:linear-gradient(to top,var(--drp-wheel-bg) 20%,color-mix(in srgb,var(--drp-wheel-bg) 60%,transparent) 70%,transparent)}.drp__wheel-band{position:absolute;left:var(--drp-spacing-xs);right:var(--drp-spacing-xs);top:calc(50% + (var(--drp-wheel-header-height) + var(--drp-spacing-xs)) / 2);transform:translateY(-50%);height:var(--drp-wheel-item-height);background:var(--drp-wheel-band-bg);border-radius:var(--drp-border-radius-sm);pointer-events:none;z-index:1}.drp__wheel-column-wrapper{display:flex;flex-direction:column;align-items:stretch;gap:var(--drp-spacing-xs);flex:1 1 0;min-width:var(--drp-wheel-column-min-width)}.drp__wheel-column-header{font-size:var(--drp-time-picker-label-font-size);font-weight:var(--drp-time-picker-label-font-weight);color:var(--drp-time-picker-label-color);text-transform:uppercase;letter-spacing:.04em;text-align:center;position:relative;z-index:3;background:var(--drp-wheel-bg);height:var(--drp-wheel-header-height);display:flex;align-items:center;justify-content:center}.drp__wheel-column{flex:1 1 0;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;-ms-overflow-style:none;text-align:center;position:relative;z-index:3;padding-block:calc((var(--drp-wheel-min-height) - var(--drp-wheel-item-height)) / 2);scroll-behavior:smooth}.drp__wheel-column::-webkit-scrollbar{display:none}.drp__wheel-item{height:var(--drp-wheel-item-height);line-height:var(--drp-wheel-item-height);scroll-snap-align:center;font-size:var(--drp-wheel-item-font-size);font-variant-numeric:tabular-nums;color:var(--drp-wheel-item-color);cursor:pointer;-webkit-user-select:none;user-select:none;transition:color .12s ease}.drp__wheel-item:hover{color:var(--drp-wheel-item-color-hover)}.drp__wheel-item--selected{color:var(--drp-wheel-item-color-selected);font-weight:var(--drp-font-weight-semibold)}.drp__wheel-column--ampm{min-width:var(--drp-wheel-ampm-min-width)}.drp__wheel-column-wrapper:has(.drp__wheel-column--ampm){flex:0 0 auto}}@layer overrides{:host-context([data-theme="dark"]),:host-context([data-bs-theme="dark"]),:host-context(.dark){--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, #1a1a1a));--drp-border-color: var(--base-border-color, #3a3a3a);--drp-text-primary: var(--base-text-color-1, #f5f5f5);--drp-text-secondary: var(--base-text-color-3, #a3a3a3);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, #f5f5f5));--drp-tooltip-text-color: var(--base-tooltip-text-color, #1a1a1a);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, #1a1a1a))}:host([data-theme="dark"]),:host([data-bs-theme="dark"]){--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, #1a1a1a));--drp-border-color: var(--base-border-color, #3a3a3a);--drp-text-primary: var(--base-text-color-1, #f5f5f5);--drp-text-secondary: var(--base-text-color-3, #a3a3a3);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, #f5f5f5));--drp-tooltip-text-color: var(--base-tooltip-text-color, #1a1a1a);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, #1a1a1a))}:host-context([data-theme="light"]),:host-context([data-bs-theme="light"]),:host-context(.light),:host([data-theme="light"]),:host([data-bs-theme="light"]){--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, #ffffff));--drp-border-color: var(--base-border-color, #e5e7eb);--drp-text-primary: var(--base-text-color-1, #111827);--drp-text-secondary: var(--base-text-color-3, #6b7280);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, #111827));--drp-tooltip-text-color: var(--base-tooltip-text-color, #ffffff);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, #ffffff))}}', ie = class ie {
  constructor(n, t = {}) {
    M(this, "input");
    M(this, "options");
    M(this, "formatInfo");
    /** Parsed time format mask, only populated when pickerMode is 'time' or 'datetime'. */
    M(this, "timeFormatOptions");
    M(this, "_previousInputValue");
    /** Month anchor (first-of-month) per visible column — the single source of
     *  truth for what's displayed. Public read views: visibleMonths /
     *  visibleMonthDates / visibleDateRange. */
    M(this, "_monthDates");
    // Raw selection storage — private. Public read/write goes through the
    // reactive accessors below (selectedDate / selectedDates / selectedRanges /
    // selectedStartDate / selectedEndDate / selectedTime / selectedDatetime).
    M(this, "_selectedDate");
    M(this, "_selectedStartDate");
    M(this, "_selectedEndDate");
    M(this, "_selectedRanges");
    M(this, "_selectedDates");
    M(this, "pendingSelection");
    // Stores uncommitted selection when Apply button is required
    // Time picker state for pickerMode 'time' / 'datetime'. Each field is
    // independently nullable so we can highlight only the rolls the user has
    // explicitly committed (clicking only the hour shouldn't visually claim
    // minutes/seconds as selected just because they default to 00).
    M(this, "_selectedTime", null);
    // Wall-clock snapshot captured when the picker opens (time/datetime modes).
    // renderTimePicker uses this as the focus fallback for fields the user hasn't
    // committed, so real-time-seconds advance doesn't pull the rolls along.
    M(this, "timePickerOpenSnapshot", null);
    // Set by show() to tell the next renderTimePicker to force-scroll each roll
    // to center, bypassing the "already visible" optimization. Needed on reopen
    // because the rolls keep their stale scroll position from the previous open.
    M(this, "forceTimePickerScroll", !1);
    // Clock picker (timeDisplay: clock) — which step of the two-step Material
    // flow is showing. Reset to 'hours' on show(); advances to 'minutes' when
    // the user picks an hour; clicking the HH or MM digit in the header jumps
    // back to that step.
    M(this, "clockStep", "hours");
    // Wheel picker (timeDisplay: wheel) — same role as forceTimePickerScroll, but
    // for the iOS-style barrel columns. Set true by show() so each column re-centers
    // its focus value on every open even if scrollTop is preserved.
    M(this, "forceWheelScroll", !1);
    // Set true while a wheel column is being programmatically scrolled (renderer
    // or click router calling scrollTo). The scroll listener checks this so an
    // animated scroll-to-center doesn't keep re-committing on every interim frame.
    M(this, "wheelScrollLock", !1);
    // State for deferred commit when Apply button is required
    M(this, "originalInputValue", null);
    // Stores input value when calendar opens (for restore on close without Apply)
    M(this, "committedDate", null);
    // Last committed single date
    M(this, "committedStartDate", null);
    // Last committed range start
    M(this, "committedEndDate", null);
    // Last committed range end
    M(this, "committedRanges", []);
    // Last committed multi-range result (range mode); empty for a plain single range
    M(this, "committedTime", null);
    // Last committed time parts (time/datetime modes)
    M(this, "focusedDayIndex");
    M(this, "activeMonthIndex");
    M(this, "rollingSelectorOpenByColumn");
    M(this, "draggingType");
    M(this, "isDragging");
    M(this, "dragStartDate");
    M(this, "originalStartDate");
    M(this, "originalEndDate");
    M(this, "dragPreviewStart");
    M(this, "dragPreviewEnd");
    M(this, "hoverPreviewEnd");
    M(this, "invalidRangeStart");
    M(this, "invalidRangeEnd");
    M(this, "autoScrollInterval");
    M(this, "navInterval");
    M(this, "calendar");
    M(this, "containerElement");
    M(this, "onDragMoveBound");
    M(this, "onDragEndBound");
    M(this, "isFirstRender", !0);
    M(this, "calendarContentHeight");
    // Store calendar height for rolling selector
    M(this, "calendarContentWidth");
    // Store calendar width for rolling selector
    M(this, "isCalendarActive", !1);
    // Track if this calendar is the keyboard-active one
    M(this, "onAnotherPickerActivated", (n) => {
      var t;
      n.detail !== this && (this.isCalendarActive = !1, (t = this.calendar) != null && t.classList.contains("drp__picker--visible") && this.hide());
    });
    // Scoped read-only lock state. Empty = fully interactive. See date-picker-lock.ts.
    M(this, "_lockedAspects", /* @__PURE__ */ new Set());
    // Async validation state
    M(this, "isValidating", !1);
    // Active loaders keyed by target ('calendar' | 'message' | 'summary'); single instance per target.
    M(this, "loaders", {});
    // Month change callback state
    M(this, "isMonthChanging", !1);
    M(this, "bulkMetadataCache", null);
    M(this, "monthHeadersCache", null);
    // Unified navigation state
    M(this, "unifiedHeader");
    M(this, "unifiedRangeDisplay");
    M(this, "unifiedRollingSelector");
    M(this, "isUnifiedRollingSelectorOpen", !1);
    // Floating UI tooltips
    M(this, "tooltip");
    M(this, "tooltipArrow");
    M(this, "currentTooltipTarget");
    // Message area
    M(this, "messageElement");
    M(this, "messageAutoHideTimeout");
    // Summary area
    M(this, "summaryElement");
    // Imperative override written by showSummary(); persists until the next selection change.
    M(this, "summaryOverride", null);
    // Action button tooltips
    M(this, "actionButtonTooltipInstances", []);
    M(this, "actionsContainer", null);
    // Event managers (Pub/Sub pattern)
    M(this, "scrollEvents");
    M(this, "clickEvents");
    M(this, "scrollSubscriptions", []);
    M(this, "clickSubscriptions", []);
    // Week start and date restrictions
    M(this, "weekStartDay", 0);
    // 0 = Sunday, 1 = Monday, etc.
    M(this, "normalizedMinDate", null);
    M(this, "normalizedMaxDate", null);
    M(this, "normalizedDisabledDates", /* @__PURE__ */ new Set());
    // Store as 'YYYY-MM-DD' strings
    M(this, "normalizedSpecialDates", /* @__PURE__ */ new Map());
    // Store as 'YYYY-MM-DD' -> DecoratedDate
    // Internationalization
    M(this, "locale", "en");
    M(this, "localeStrings");
    M(this, "weekdayNames", []);
    M(this, "monthNames", []);
    this.input = n, this.containerElement = t.container || document.body, this.options = {
      selectionMode: t.selectionMode || "single",
      calendarPlacement: t.calendarPlacement || (t.monthLayout === "grid" ? "bottom" : "bottom-start"),
      visibleMonthsCount: t.visibleMonthsCount || (t.selectionMode === "range" ? 2 : 1),
      dateFormatMask: t.dateFormatMask || "YYYY-MM-DD",
      calendarOpenTrigger: t.calendarOpenTrigger || "focus",
      onSelect: t.onSelect || void 0,
      container: this.containerElement,
      positioningMode: t.positioningMode || "floating",
      monthLayout: t.monthLayout || "horizontal",
      gridRows: t.gridRows,
      gridColumns: t.gridColumns,
      isUnifiedNavigationEnabled: t.isUnifiedNavigationEnabled || !1,
      unifiedNavigationAnchorIndex: t.unifiedNavigationAnchorIndex ?? 0,
      isUnifiedHeaderInteractive: t.isUnifiedHeaderInteractive || !1,
      getUnifiedHeaderCallback: t.getUnifiedHeaderCallback,
      getMonthHeaderCallback: t.getMonthHeaderCallback,
      weekStartDay: t.weekStartDay !== void 0 ? t.weekStartDay : "auto",
      minDate: t.minDate,
      maxDate: t.maxDate,
      initialDate: t.initialDate,
      disabledDates: t.disabledDates,
      disabledWeekdays: t.disabledWeekdays,
      specialDates: t.specialDates,
      getDateMetadataCallback: t.getDateMetadataCallback,
      disabledDatesHandling: t.disabledDatesHandling || "allow",
      shouldHighlightDisabledInRange: t.shouldHighlightDisabledInRange !== void 0 ? t.shouldHighlightDisabledInRange : !0,
      locale: t.locale || "auto",
      displayFormatMask: t.displayFormatMask,
      customStrings: t.customStrings,
      monthNames: t.monthNames,
      weekdayNames: t.weekdayNames,
      formatSummaryCallback: t.formatSummaryCallback,
      beforeDateSelectCallback: t.beforeDateSelectCallback,
      beforeMonthChangedCallback: t.beforeMonthChangedCallback,
      showDebugInfo: t.showDebugInfo || !1,
      rollingYearRange: t.rollingYearRange,
      rollingMonthRange: t.rollingMonthRange,
      customStylesCallback: t.customStylesCallback,
      renderDayCallback: t.renderDayCallback,
      renderDayContentCallback: t.renderDayContentCallback,
      badgeTooltipCallback: t.badgeTooltipCallback,
      dayTooltipCallback: t.dayTooltipCallback,
      dateMember: t.dateMember,
      badgeTextMember: t.badgeTextMember,
      badgeClassMember: t.badgeClassMember,
      dayClassMember: t.dayClassMember,
      badgeTooltipMember: t.badgeTooltipMember,
      dayTooltipMember: t.dayTooltipMember,
      isDisabledMember: t.isDisabledMember,
      autoClose: t.autoClose || "selection",
      shouldCloseOnScroll: t.shouldCloseOnScroll !== void 0 ? t.shouldCloseOnScroll : !0,
      actionButtons: t.actionButtons,
      isTodayButtonShown: t.isTodayButtonShown !== void 0 ? t.isTodayButtonShown : !0,
      isClearButtonShown: t.isClearButtonShown !== void 0 ? t.isClearButtonShown : !0,
      isApplyButtonShown: t.isApplyButtonShown !== void 0 ? t.isApplyButtonShown : t.selectionMode === "range" || t.selectionMode === "multiple",
      isSummaryShown: t.isSummaryShown !== void 0 ? t.isSummaryShown : !0,
      pickerMode: t.pickerMode || "date",
      timeFormatMask: t.timeFormatMask || "HH:mm",
      displayTimeFormatMask: t.displayTimeFormatMask,
      timeStep: t.timeStep && t.timeStep > 0 ? t.timeStep : 1,
      hourCycle: t.hourCycle,
      isSecondsShown: t.isSecondsShown,
      isNowButtonShown: t.isNowButtonShown !== void 0 ? t.isNowButtonShown : !0,
      timeDisplay: t.timeDisplay || "rolls"
    }, this.options.pickerMode !== "date" && (this.options.selectionMode === "range" || this.options.selectionMode === "multiple") && (console.warn(`[web-daterangepicker] pickerMode="${this.options.pickerMode}" does not support selectionMode="${this.options.selectionMode}" yet. Falling back to "single".`), this.options.selectionMode = "single", this.options.visibleMonthsCount = 1, this.options.isApplyButtonShown = t.isApplyButtonShown !== void 0 ? t.isApplyButtonShown : !0), this.options.pickerMode === "datetime" && this.options.monthLayout === "grid" && (console.warn('[web-daterangepicker] pickerMode="datetime" is incompatible with monthLayout="grid". Falling back to "horizontal".'), this.options.monthLayout = "horizontal");
    const a = this.options.timeDisplay === "clock" && (this.options.pickerMode === "time" || this.options.pickerMode === "datetime");
    if (a && this.options.timeStep && 60 % this.options.timeStep !== 0 && (console.warn(`[web-daterangepicker] timeDisplay="clock" requires (60 % timeStep === 0). Got timeStep=${this.options.timeStep}. Falling back to 1.`), this.options.timeStep = 1), a && this.options.isSecondsShown && (console.warn('[web-daterangepicker] timeDisplay="clock" does not support isSecondsShown; seconds will always be 00. Set timeDisplay="rolls" to pick seconds.'), this.options.isSecondsShown = !1), this.options.pickerMode !== "date" && t.autoClose === void 0 && (this.options.autoClose = "apply"), this.options.pickerMode !== "date" && t.isApplyButtonShown === void 0 && (this.options.isApplyButtonShown = !0), this.options.showDebugInfo ? Kn() : qn(), this.options.isUnifiedNavigationEnabled && this.options.unifiedNavigationAnchorIndex !== void 0) {
      const r = this.options.visibleMonthsCount - 1;
      (this.options.unifiedNavigationAnchorIndex < 0 || this.options.unifiedNavigationAnchorIndex > r) && (console.warn(`unifiedNavigationAnchorIndex (${this.options.unifiedNavigationAnchorIndex}) out of bounds. Using 0.`), this.options.unifiedNavigationAnchorIndex = 0);
    }
    this.weekStartDay = Yn(this.options.weekStartDay), H.debug("Week starts on day:", this.weekStartDay), H.debug("disabledDatesHandling:", this.options.disabledDatesHandling), this.locale = ct(this.options.locale), this.localeStrings = na(this.locale, this.options.customStrings), this.weekdayNames = this.options.weekdayNames || aa(this.locale), this.monthNames = this.options.monthNames || oa(this.locale), H.debug("Locale:", this.locale, "Weekdays:", this.weekdayNames, "Months:", this.monthNames), this.initializeDateRestrictions(), this.formatInfo = this.parseFormat(this.options.dateFormatMask), H.debug("Format info:", this.formatInfo), this.timeFormatOptions = this.parseTimeFormat(this.options.timeFormatMask), this.options.hourCycle === void 0 && (this.options.hourCycle = this.timeFormatOptions.is12Hour ? "h12" : "h24"), this.options.isSecondsShown === void 0 && (this.options.isSecondsShown = this.timeFormatOptions.hasSeconds), this._previousInputValue = "";
    let o;
    if (this.options.initialDate) {
      const r = this.options.pickerMode === "time" || this.options.pickerMode === "datetime";
      o = Se(this.options.initialDate, r) || /* @__PURE__ */ new Date(), H.debug(`Using initialDate: ${o.toISOString()}`);
    } else if (this.options.rollingYearRange || this.options.rollingMonthRange) {
      const r = this.getAvailableYearRange(), i = this.getAvailableMonthRange(), s = r.min, l = i.min - 1;
      o = new Date(s, l, 1), H.debug(`Using first allowed year/month as initial: ${o.toISOString()}`);
    } else this.normalizedMinDate && this.normalizedMinDate > /* @__PURE__ */ new Date() ? (o = new Date(this.normalizedMinDate), H.debug(`Using minDate as initial: ${o.toISOString()}`)) : this.normalizedMaxDate && this.normalizedMaxDate < /* @__PURE__ */ new Date() ? (o = new Date(this.normalizedMaxDate), H.debug(`Using maxDate as initial: ${o.toISOString()}`)) : (o = /* @__PURE__ */ new Date(), H.debug(`Using current date as initial: ${o.toISOString()}`));
    this._monthDates = [];
    for (let r = 0; r < this.options.visibleMonthsCount; r++) {
      const i = new Date(o.getFullYear(), o.getMonth() + r, 1);
      this._monthDates.push(i), H.debug(`_monthDates[${r}] = ${i.getFullYear()}-${i.getMonth() + 1}`);
    }
    if (this._selectedDate = null, this._selectedStartDate = null, this._selectedEndDate = null, this._selectedRanges = [], this._selectedDates = [], this.pendingSelection = null, this.focusedDayIndex = null, this.activeMonthIndex = 0, this.options.pickerMode !== "date" && this.options.initialDate) {
      const r = Se(this.options.initialDate, !0);
      if (r) {
        const i = new Date(r.getFullYear(), r.getMonth(), r.getDate());
        this._selectedDate = i, this.committedDate = i;
        const s = r.getHours();
        this._selectedTime = {
          hour: s,
          minute: r.getMinutes(),
          second: r.getSeconds(),
          ampm: s >= 12 ? "pm" : "am"
        }, this.committedTime = { ...this._selectedTime };
      }
    }
    this.rollingSelectorOpenByColumn = [];
    for (let r = 0; r < this.options.visibleMonthsCount; r++)
      this.rollingSelectorOpenByColumn.push(!1);
    this.draggingType = null, this.isDragging = !1, this.dragStartDate = null, this.originalStartDate = null, this.originalEndDate = null, this.dragPreviewStart = null, this.dragPreviewEnd = null, this.hoverPreviewEnd = null, this.invalidRangeStart = null, this.invalidRangeEnd = null, this.autoScrollInterval = null, this.scrollEvents = Hi(), this.clickEvents = Oi(), this.init();
  }
  init() {
    H.debug("Init called"), this.createCalendar(), this.scrollEvents.init(), this.clickEvents.init(this.calendar, this.input), this.setupEventSubscriptions(), document.addEventListener(ie.ACTIVE_EVENT, this.onAnotherPickerActivated), this.input && (this.attachInputListeners(), this.input.value && (H.debug("Parsing pre-filled value:", this.input.value), this.updateCalendarFromInput())), this.options.positioningMode === "inline" && (this.renderCalendar(), this.calendar.classList.add("drp__picker--visible", "drp__picker--inline"), this.isFirstRender = !1, Oa(this)), H.debug("Init complete");
  }
  /**
   * Set up event subscriptions using the pub/sub event managers
   */
  setupEventSubscriptions() {
    const n = this.scrollEvents.subscribe("window", () => {
      var o;
      if (this.options.positioningMode === "floating" && this.isOpen) {
        if (this.options.shouldCloseOnScroll === !1 || this.options.pickerMode === "time" || this.options.pickerMode === "datetime")
          return;
        if (this.requiresApplyButton()) {
          H.debug("Window scroll detected - NOT closing (Apply button required)");
          return;
        }
        if ((o = this.messageElement) != null && o.classList.contains("drp__message--visible")) {
          H.debug("Window scroll detected - NOT closing (message visible)");
          return;
        }
        H.debug("Window scroll detected - closing calendar"), this.hide();
      }
    });
    this.scrollSubscriptions.push(n);
    const t = this.clickEvents.subscribe("outsideClick", (o) => {
      if (H.debug("Outside click detected", o.target), this.options.positioningMode !== "modal")
        if (this.options.positioningMode === "floating")
          this.hide();
        else {
          let r = !1;
          for (let i = 0; i < this.rollingSelectorOpenByColumn.length; i++)
            this.rollingSelectorOpenByColumn[i] && (this.rollingSelectorOpenByColumn[i] = !1, r = !0);
          this.isUnifiedRollingSelectorOpen && (this.isUnifiedRollingSelectorOpen = !1, r = !0), r && this.renderCalendar();
        }
    });
    this.clickSubscriptions.push(t);
    const a = this.clickEvents.subscribe("calendarClick", () => {
      this.setCalendarActive();
    });
    this.clickSubscriptions.push(a);
  }
  /**
   * Initialize and normalize date restrictions
   *
   * Rebuilds `normalizedMinDate`, `normalizedMaxDate`, `normalizedDisabledDates`,
   * and `normalizedSpecialDates` from the current `this.options`. Safe to call
   * repeatedly — clears prior normalized state first so removed entries vanish.
   */
  initializeDateRestrictions() {
    if (this.normalizedMinDate = this.options.minDate ? Se(this.options.minDate) : void 0, this.normalizedMaxDate = this.options.maxDate ? Se(this.options.maxDate) : void 0, this.normalizedDisabledDates.clear(), this.options.disabledDates && this.options.disabledDates.length > 0 && this.options.disabledDates.forEach((n) => {
      const t = Se(n);
      t && this.normalizedDisabledDates.add(tt(t));
    }), this.normalizedSpecialDates.clear(), this.options.specialDates && this.options.specialDates.length > 0) {
      const n = this.options.dateMember || "date";
      this.options.specialDates.forEach((t) => {
        const a = Se(t[n]);
        a ? this.normalizedSpecialDates.set(tt(a), t) : H.warn("[Special Dates] Failed to normalize date:", t[n]);
      });
    }
  }
  /**
   * Apply a partial options update in place.
   *
   * Refreshes derived state (locale strings, format info, normalized date sets,
   * etc.) for any options that were changed, then re-renders the calendar.
   * Selection / focus / scroll / drag state survives.
   *
   * Returns `true` when the update was fully applied. Returns `false` for
   * genuinely structural changes (column count, positioning mode, layout —
   * things that change the DOM topology) so the caller can fall back to a
   * full destroy + reinit.
   */
  updateOptions(n) {
    const t = [
      "positioningMode",
      "selectionMode",
      "visibleMonthsCount",
      "monthLayout",
      "gridRows",
      "gridColumns",
      "isUnifiedNavigationEnabled",
      "unifiedNavigationAnchorIndex",
      "calendarOpenTrigger",
      "isSummaryShown",
      "pickerMode",
      "isSecondsShown",
      "hourCycle"
    ], a = (r) => Object.prototype.hasOwnProperty.call(n, r), o = (r) => a(r) && n[r] !== this.options[r];
    if (t.some(o))
      return !1;
    for (const r of Object.keys(n))
      this.options[r] = n[r];
    return a("weekStartDay") && (this.weekStartDay = Yn(this.options.weekStartDay)), (a("locale") || a("customStrings") || a("monthNames") || a("weekdayNames")) && (this.locale = ct(this.options.locale), this.localeStrings = na(this.locale, this.options.customStrings), this.weekdayNames = this.options.weekdayNames || aa(this.locale), this.monthNames = this.options.monthNames || oa(this.locale)), a("dateFormatMask") && (this.formatInfo = this.parseFormat(this.options.dateFormatMask)), (a("minDate") || a("maxDate") || a("disabledDates") || a("specialDates") || a("dateMember")) && this.initializeDateRestrictions(), a("showDebugInfo") && (this.options.showDebugInfo ? Kn() : qn()), this.renderCalendar(), !0;
  }
  /**
   * Get effective year range considering all constraints
   * Returns the year range that should be enforced for date validation and navigation
   * Considers: rollingYearRange option, minDate/maxDate, or defaults to today ± 1
   */
  getAvailableYearRange() {
    const n = (/* @__PURE__ */ new Date()).getFullYear();
    return Fa(this.options.rollingYearRange, n, this);
  }
  /**
   * Get effective month range considering all constraints
   * Returns the month range that should be enforced for date validation and navigation
   * Considers: rollingMonthRange option, or defaults to all months (1-12)
   */
  getAvailableMonthRange() {
    return Ba(this.options.rollingMonthRange);
  }
  // =========================================================================
  // DISPLAYED — read-only views of what's currently on screen. All derive from
  // the single source of truth `_monthDates` (one anchor per visible column),
  // so they can never drift out of sync. Change what's shown via navigation,
  // not by assigning to these.
  // =========================================================================
  /** Build the rich per-column descriptor for a month anchor (first-of-month). */
  buildMonthDisplay(n) {
    const t = n.getFullYear(), a = n.getMonth(), o = new Date(t, a, 1), r = new Date(t, a + 1, 0), i = (o.getDay() - this.weekStartDay + 7) % 7, s = new Date(t, a, 1 - i), l = new Date(s);
    return l.setDate(s.getDate() + 41), { month: a, year: t, firstDate: o, lastDate: r, gridStart: s, gridEnd: l };
  }
  /** One descriptor per visible month column, in display order (ascending, may have gaps). */
  get visibleMonths() {
    return this._monthDates.map((n) => this.buildMonthDisplay(n));
  }
  /** First-of-month Date per visible column — convenience mirror of visibleMonths. */
  get visibleMonthDates() {
    return this._monthDates.map((n) => new Date(n));
  }
  /**
   * Outer envelope of the visible grid: first cell of the first column to the
   * last cell of the last column. Columns are strictly ascending, so start ≤ end
   * always holds — but they may be non-contiguous, so this can include gap
   * months that aren't on screen. Iterate `visibleMonths` for gap-honest work.
   */
  get visibleDateRange() {
    const n = this.visibleMonths;
    return { start: n[0].gridStart, end: n[n.length - 1].gridEnd };
  }
  /** The picker's notion of "today", normalized to 00:00 local. */
  get today() {
    const n = /* @__PURE__ */ new Date();
    return n.setHours(0, 0, 0, 0), n;
  }
  /**
   * Render action buttons based on configuration
   * Implements priority system matching web-multiselect:
   * - Visibility: isVisibleCallback → isVisible → true (default visible)
   * - Disabled: isDisabledCallback → isDisabled → false (default enabled)
   * - Text: getTextCallback → text (required)
   * - CSS: getClassCallback → cssClass → ''
   * - Tooltip: getTooltipCallback → tooltip → undefined
   */
  renderButtons(n) {
    this.destroyAllActionButtonTooltips(), n.innerHTML = "", this.actionsContainer = n, (this.options.actionButtons || this.getDefaultButtons()).forEach((a) => {
      const o = { picker: this, action: a.action, button: a };
      if (a.isVisibleCallback !== void 0) {
        if (!a.isVisibleCallback(o))
          return;
      } else if (a.isVisible !== void 0 && !a.isVisible)
        return;
      const r = document.createElement("button");
      r.className = `drp__button drp__button--${a.action}`;
      const i = a.getClassCallback ? a.getClassCallback(o) : a.cssClass;
      i && (Array.isArray(i) ? r.classList.add(...i) : r.classList.add(i));
      const s = a.getTextCallback ? a.getTextCallback(o) : a.text;
      r.innerHTML = s, (a.isDisabledCallback ? a.isDisabledCallback(o) : a.isDisabled ?? !1) && (r.disabled = !0), r.dataset.action = a.action, a.onClick && (r._customOnClick = a.onClick, r._buttonConfig = a), n.appendChild(r);
    }), this.attachActionButtonTooltips();
  }
  /**
   * Get default buttons based on options
   */
  getDefaultButtons() {
    const n = [];
    return this.options.isTodayButtonShown && this.options.pickerMode !== "time" && n.push({
      action: "today",
      text: this.localeStrings.today
    }), this.options.isNowButtonShown && this.options.pickerMode !== "date" && n.push({
      action: "now",
      text: this.localeStrings.now
    }), this.options.isClearButtonShown && n.push({
      action: "clear",
      text: this.localeStrings.clear
    }), this.options.isApplyButtonShown && n.push({
      action: "apply",
      text: this.localeStrings.apply
    }), n;
  }
  /**
   * Attach Floating UI tooltips to action buttons.
   * Each tooltip is a self-contained Tooltip instance owning its element,
   * hover delays, and autoUpdate cleanup. `destroyAllActionButtonTooltips`
   * disposes them all.
   */
  attachActionButtonTooltips() {
    if (!this.actionsContainer) return;
    const n = this.options.actionButtons || this.getDefaultButtons(), t = this.options.container || document.body;
    this.actionsContainer.querySelectorAll(".drp__button").forEach((o, r) => {
      const i = o, s = i.dataset.action;
      if (!s) return;
      const l = n.find((c) => c.action === s);
      if (!l) return;
      const d = l.getTooltipCallback ? l.getTooltipCallback({ picker: this, action: l.action, button: l }) : l.tooltip;
      d && (i.dataset.tooltipId = `action-${r}`, this.actionButtonTooltipInstances.push(Vr({
        trigger: i,
        content: d,
        container: t,
        delay: { show: 300, hide: 100 },
        cssClass: "drp__tooltip",
        visibleClass: "drp__tooltip--visible"
      })));
    });
  }
  destroyAllActionButtonTooltips() {
    this.actionButtonTooltipInstances.forEach((n) => n.destroy()), this.actionButtonTooltipInstances = [];
  }
  parseMonthRange(n) {
    const [t, a] = n.split("-");
    return { min: parseInt(t, 10), max: parseInt(a, 10) };
  }
  /**
   * Check if a date should be disabled
   */
  isDateDisabled(n) {
    const t = this.getAvailableYearRange(), a = n.getFullYear();
    if (a < t.min || a > t.max)
      return !0;
    const o = this.getAvailableMonthRange(), r = n.getMonth() + 1;
    return r < o.min || r > o.max ? !0 : Po(
      n,
      this.normalizedMinDate,
      this.normalizedMaxDate,
      this.normalizedDisabledDates,
      this.options.disabledWeekdays
    );
  }
  /**
   * Get additional info for a date (special styling, labels, etc.)
   * Priority: bulkMetadataCache > callback > specialDates
   */
  getDayMetadata(n) {
    const t = tt(n);
    if (this.bulkMetadataCache && this.bulkMetadataCache.has(t)) {
      const a = this.bulkMetadataCache.get(t);
      return {
        ...a,
        isDisabled: a.isDisabled !== void 0 ? a.isDisabled : this.isDateDisabled(n)
      };
    }
    if (this.options.getDateMetadataCallback) {
      const a = this.options.getDateMetadataCallback({
        picker: this,
        date: n,
        dateString: t,
        dayNumber: n.getDate(),
        isDisabled: this.isDateDisabled(n),
        isToday: nn(n),
        isWeekend: n.getDay() === 0 || n.getDay() === 6
      });
      if (a)
        return {
          ...a,
          isDisabled: a.isDisabled !== void 0 ? a.isDisabled : this.isDateDisabled(n)
        };
    }
    if (this.normalizedSpecialDates.has(t)) {
      const a = this.normalizedSpecialDates.get(t), o = this.options.badgeTextMember || "badgeText", r = this.options.badgeClassMember || "badgeClass", i = this.options.dayClassMember || "dayClass", s = this.options.badgeTooltipMember || "badgeTooltip", l = this.options.dayTooltipMember || "dayTooltip", d = this.options.isDisabledMember || "isDisabled";
      return {
        isDisabled: a[d] !== void 0 ? a[d] : this.isDateDisabled(n),
        badgeClass: a[r],
        dayClass: a[i],
        badgeText: a[o],
        badgeTooltip: a[s],
        dayTooltip: a[l]
      };
    }
    return null;
  }
  /**
   * Check if there are any disabled dates in a range
   */
  hasDisabledDatesInRange(n, t) {
    return Oo(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * Get all enabled dates in a range
   */
  getEnabledDatesInRange(n, t) {
    return Fo(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * Get all disabled dates in a range
   */
  getDisabledDatesInRange(n, t) {
    return Bo(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * For 'block' mode: Find the last enabled date before hitting a disabled date
   */
  findLastEnabledBeforeGap(n, t) {
    return Yo(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * For 'split' mode: Split a range into multiple ranges separated by disabled dates
   */
  splitRangeByDisabled(n, t) {
    return Vo(n, t, (a) => this.isDateDisabled(a));
  }
  isToday(n) {
    return nn(n);
  }
  isSameDay(n, t) {
    return fa(n, t);
  }
  isInRange(n) {
    return Vn(n, this._selectedStartDate, this._selectedEndDate);
  }
  /**
   * Range-mode day decoration, multi-range aware. When a callback (or the
   * `selectedRanges` setter) has committed N independent ranges, these read
   * from `_selectedRanges`; otherwise they fall back to the single
   * `_selectedStartDate`.._selectedEndDate` envelope. Used by both rendering
   * paths so a single-range and a multi-range selection decorate identically.
   */
  isRangeStart(n) {
    return this._selectedRanges.length > 0 ? this._selectedRanges.some((t) => this.isSameDay(n, t.start)) : this.isSameDay(n, this._selectedStartDate);
  }
  isRangeEnd(n) {
    return this._selectedRanges.length > 0 ? this._selectedRanges.some((t) => this.isSameDay(n, t.end)) : this.isSameDay(n, this._selectedEndDate);
  }
  isInCommittedRange(n) {
    return this._selectedRanges.length > 0 ? this._selectedRanges.some((t) => n > t.start && n < t.end) : Vn(n, this._selectedStartDate, this._selectedEndDate);
  }
  /**
   * Determine if events/callbacks should be deferred until Apply button click
   * @returns true if Apply button is required and events should be deferred
   */
  requiresApplyButton() {
    return this.options.autoClose === "apply";
  }
  /**
   * Determine if calendar should auto-close after selection
   * @returns true if calendar should auto-close
   */
  shouldAutoClose() {
    return this.options.selectionMode === "multiple" ? !1 : this.options.autoClose === "selection";
  }
  createCalendar() {
    if (H.debug("Creating calendar"), this.calendar = document.createElement("div"), this.calendar.className = "drp__picker", this.options.isUnifiedNavigationEnabled && this.calendar.classList.add("drp__picker--unified-nav"), (this.options.pickerMode === "time" || this.options.pickerMode === "datetime") && this.calendar.classList.add(`drp__picker--${this.options.pickerMode}`), this.options.isUnifiedNavigationEnabled) {
      this.unifiedHeader = document.createElement("div"), this.unifiedHeader.className = "drp__unified-header";
      const r = this.options.isUnifiedHeaderInteractive ? "" : " drp__unified-range--static", i = this.options.isUnifiedHeaderInteractive ? ' data-action="toggle-unified-rolling"' : "";
      this.unifiedHeader.innerHTML = `
                <button class="drp__nav drp__nav--prev" data-action="unified-prev"></button>
                <div class="drp__unified-range${r}"${i}></div>
                <button class="drp__nav drp__nav--next" data-action="unified-next"></button>
            `, this.unifiedRollingSelector = document.createElement("div"), this.unifiedRollingSelector.className = "drp__unified-rolling-selector", this.unifiedRollingSelector.innerHTML = `
                <div class="drp__rolling-list" data-list="years" data-unified="true"></div>
                <div class="drp__rolling-list" data-list="months" data-unified="true"></div>
            `, this.calendar.appendChild(this.unifiedHeader), this.calendar.appendChild(this.unifiedRollingSelector), this.unifiedRangeDisplay = this.unifiedHeader.querySelector(".drp__unified-range");
    }
    const n = document.createElement("div");
    this.options.monthLayout === "grid" ? (n.className = "drp__months drp__months--grid", this.options.gridRows && n.style.setProperty("--drp-grid-rows", String(this.options.gridRows)), this.options.gridColumns && n.style.setProperty("--drp-grid-columns", String(this.options.gridColumns))) : n.className = "drp__months drp__months--horizontal";
    const t = this.options.pickerMode === "time";
    for (let r = 0; !t && r < this.options.visibleMonthsCount; r++) {
      const i = document.createElement("div");
      i.className = "drp__month", i.dataset.monthIndex = String(r);
      const s = this.options.isUnifiedNavigationEnabled ? `<div class="drp__header drp__header--static">
                    <div class="drp__month-year"></div>
                </div>` : `<div class="drp__header">
                    <button class="drp__nav drp__nav--prev" data-action="prev" data-month-index="${r}"></button>
                    <div class="drp__month-year" data-action="toggle-rolling" data-month-index="${r}"></div>
                    <button class="drp__nav drp__nav--next" data-action="next" data-month-index="${r}"></button>
                </div>`;
      i.innerHTML = `
                ${s}
                <div class="drp__calendar-container">
                    <div class="drp__rolling-selector" data-month-index="${r}">
                        <div class="drp__rolling-list" data-list="years" data-month-index="${r}"></div>
                        <div class="drp__rolling-list" data-list="months" data-month-index="${r}"></div>
                    </div>
                    <div class="drp__weekdays"></div>
                    <div class="drp__days" data-month-index="${r}"></div>
                </div>
            `, n.appendChild(i);
    }
    let a = null;
    if (this.options.pickerMode === "time" || this.options.pickerMode === "datetime") {
      a = document.createElement("div");
      const r = this.options.hourCycle === "h12", i = !!this.options.isSecondsShown;
      if (this.options.timeDisplay === "clock")
        a.className = "drp__clock-picker", a.innerHTML = `
                    <div class="drp__clock-header"></div>
                    <div class="drp__clock-face"></div>
                    ${r ? '<div class="drp__clock-ampm"></div>' : ""}
                `;
      else if (this.options.timeDisplay === "wheel") {
        a.className = "drp__wheel-picker";
        const s = (l, d, c = "") => `
                    <div class="drp__wheel-column-wrapper">
                        <div class="drp__wheel-column-header">${d}</div>
                        <div class="drp__wheel-column ${c}" data-wheel-list="${l}"></div>
                    </div>
                `;
        a.innerHTML = `
                    <div class="drp__time-label">${this.localeStrings.time}</div>
                    <div class="drp__wheel-rolls">
                        <div class="drp__wheel-band" aria-hidden="true"></div>
                        ${s("hours", this.localeStrings.hours)}
                        ${s("minutes", this.localeStrings.minutes)}
                        ${i ? s("seconds", this.localeStrings.seconds) : ""}
                        ${r ? s("ampm", `${this.localeStrings.am}/${this.localeStrings.pm}`, "drp__wheel-column--ampm") : ""}
                    </div>
                `;
      } else if (this.options.timeDisplay === "compact") {
        a.className = "drp__compact-picker";
        const s = '<span class="drp__compact-sep">:</span>';
        a.innerHTML = `
                    <div class="drp__time-label">${this.localeStrings.time}</div>
                    <div class="drp__compact-row">
                        <button type="button" class="drp__compact-pill" data-compact-field="hours">--</button>
                        ${s}
                        <button type="button" class="drp__compact-pill" data-compact-field="minutes">--</button>
                        ${i ? s + '<button type="button" class="drp__compact-pill" data-compact-field="seconds">--</button>' : ""}
                        ${r ? `
                            <div class="drp__compact-ampm">
                                <button type="button" class="drp__compact-ampm-button" data-compact-ampm="am">${this.localeStrings.am}</button>
                                <button type="button" class="drp__compact-ampm-button" data-compact-ampm="pm">${this.localeStrings.pm}</button>
                            </div>
                        ` : ""}
                    </div>
                `;
      } else {
        a.className = "drp__time-picker";
        const s = (l, d, c = "") => `
                    <div class="drp__time-column">
                        <div class="drp__time-column-header">${d}</div>
                        <div class="drp__rolling-list drp__time-roll ${c}" data-time-list="${l}"></div>
                    </div>
                `;
        a.innerHTML = `
                    <div class="drp__time-label">${this.localeStrings.time}</div>
                    <div class="drp__time-rolls">
                        ${s("hours", this.localeStrings.hours)}
                        ${s("minutes", this.localeStrings.minutes)}
                        ${i ? s("seconds", this.localeStrings.seconds) : ""}
                        ${r ? s("ampm", `${this.localeStrings.am}/${this.localeStrings.pm}`, "drp__time-roll--ampm") : ""}
                    </div>
                `;
      }
    }
    if (this.options.pickerMode === "datetime") {
      const r = document.createElement("div");
      r.className = "drp__main", r.appendChild(n), r.appendChild(a), this.calendar.appendChild(r);
    } else this.options.pickerMode === "time" ? this.calendar.appendChild(a) : this.calendar.appendChild(n);
    if (this.messageElement = document.createElement("div"), this.messageElement.className = "drp__message", this.messageElement.innerHTML = `
            <span class="drp__message-text"></span>
            <button class="drp__message-close" data-action="close-message">&times;</button>
        `, this.calendar.appendChild(this.messageElement), this.options.selectionMode === "range" && this.options.isSummaryShown !== !1) {
      const r = document.createElement("div");
      r.className = "drp__summary drp__summary--hidden", this.calendar.appendChild(r), this.summaryElement = r;
    }
    const o = document.createElement("div");
    o.className = "drp__actions", this.renderButtons(o), o.children.length > 0 && this.calendar.appendChild(o), this.containerElement.appendChild(this.calendar), H.debug("Calendar appended to container:", this.calendar), this.tooltip = document.createElement("div"), this.tooltip.className = "drp__tooltip", this.tooltipArrow = document.createElement("div"), this.tooltipArrow.className = "drp__tooltip-arrow", this.tooltip.appendChild(this.tooltipArrow), this.containerElement.appendChild(this.tooltip), this.attachCalendarListeners(), this.rollingSelectorOpenByColumn = new Array(this.options.visibleMonthsCount).fill(!1), $n(this);
  }
  attachInputListeners() {
    if (!this.input) return;
    H.debug("Attaching input listeners");
    const n = this.options.calendarOpenTrigger || "focus";
    n === "focus" ? (this.input.addEventListener("focus", () => {
      H.debug("Input focused - opening calendar"), this.show();
    }), this.input.addEventListener("pointerdown", () => {
      H.debug("Input pointerdown - ensuring calendar open"), this.show();
    }), this.input.addEventListener("mousedown", () => {
      H.debug("Input mousedown - ensuring calendar open"), this.show();
    }), this.input.addEventListener("click", () => {
      H.debug("Input click - ensuring calendar open"), this.show();
    })) : n === "typing" && this.input.addEventListener("input", (t) => {
      !this.calendar.classList.contains("drp__picker--visible") && this.input && this.input.value.length > 0 && (H.debug("User started typing - opening calendar"), this.show());
    }), this.input.addEventListener("input", (t) => this.handleInputMask(t)), this.input.addEventListener("keydown", (t) => this.handleKeydown(t)), this.input.addEventListener("paste", (t) => this.handlePaste(t));
  }
  attachCalendarListeners() {
    this.calendar.addEventListener("focusin", (n) => {
      const t = n.target;
      t && t.matches && t.matches("[data-compact-field]") && (t.isContentEditable || this.beginCompactEdit(t));
    }), this.calendar.addEventListener("click", async (n) => {
      const t = n.target;
      n.stopPropagation();
      const a = t.dataset.action, o = t.dataset.monthIndex, r = o ? parseInt(o) : 0, i = t.closest('[data-action="custom"]');
      if (i) {
        if (this.isAspectLocked("actions")) return;
        const u = {};
        for (const [g, m] of Object.entries(i.dataset))
          g !== "action" && (u[g] = m);
        this.fireCustomActionEvent(u);
        const p = i._customOnClick;
        if (p) {
          const g = i._buttonConfig || { action: "custom", text: "" };
          await Promise.resolve(p({
            picker: this,
            action: g.action,
            button: g,
            data: u
          }));
        }
        return;
      }
      if (a === "prev" || a === "next" || a === "unified-prev" || a === "unified-next") {
        const u = t;
        if (u.disabled || u.classList.contains("drp__nav--disabled"))
          return;
      }
      const s = ["prev", "next", "unified-prev", "unified-next", "toggle-rolling", "toggle-unified-rolling"], l = ["today", "now", "clear"], d = !!t.closest("[data-hour],[data-hour12],[data-minute],[data-second],[data-ampm],[data-clock-hour],[data-clock-hour12],[data-clock-minute],[data-clock-step],[data-clock-ampm],[data-wheel-value],[data-compact-field],[data-compact-ampm]"), c = !!t.closest(".drp__day:not(.drp__day--disabled)"), h = !!t.closest("[data-year],[data-month]");
      if (!(this.isAspectLocked("navigation") && (a && s.includes(a) || h)) && !(this.isAspectLocked("selection") && (a && l.includes(a) || d || c)) && !(this.isAspectLocked("actions") && a === "apply")) {
        if (a === "prev") this.prevMonth(r);
        else if (a === "next") this.nextMonth(r);
        else if (a === "unified-prev") this.unifiedPrevMonth();
        else if (a === "unified-next") this.unifiedNextMonth();
        else if (a === "toggle-rolling") this.toggleRollingSelector(r);
        else if (a === "toggle-unified-rolling") this.toggleUnifiedRollingSelector();
        else if (a === "today") this.selectToday();
        else if (a === "now") this.selectNow();
        else if (a === "clear") this.clearSelection();
        else if (a === "apply") this.apply();
        else if (a === "close-message") this.hideMessage();
        else if (t.closest("[data-hour], [data-hour12]")) {
          const u = t.closest("[data-hour], [data-hour12]");
          u.dataset.hour !== void 0 ? this.selectHour(parseInt(u.dataset.hour, 10), !1) : u.dataset.hour12 !== void 0 && this.selectHour(parseInt(u.dataset.hour12, 10), !0);
        } else if (t.closest("[data-minute]")) {
          const u = t.closest("[data-minute]");
          u.dataset.minute !== void 0 && this.selectMinute(parseInt(u.dataset.minute, 10));
        } else if (t.closest("[data-second]")) {
          const u = t.closest("[data-second]");
          u.dataset.second !== void 0 && this.selectSecond(parseInt(u.dataset.second, 10));
        } else if (t.closest("[data-ampm]")) {
          const u = t.closest("[data-ampm]");
          (u.dataset.ampm === "am" || u.dataset.ampm === "pm") && this.selectAmpm(u.dataset.ampm);
        } else if (t.closest("[data-clock-hour], [data-clock-hour12]")) {
          const u = t.closest("[data-clock-hour], [data-clock-hour12]");
          u.dataset.clockHour !== void 0 ? this.selectClockHour(parseInt(u.dataset.clockHour, 10), !1) : u.dataset.clockHour12 !== void 0 && this.selectClockHour(parseInt(u.dataset.clockHour12, 10), !0);
        } else if (t.closest("[data-clock-minute]")) {
          const u = t.closest("[data-clock-minute]");
          u.dataset.clockMinute !== void 0 && this.selectClockMinute(parseInt(u.dataset.clockMinute, 10));
        } else if (t.closest("[data-clock-step]")) {
          const p = t.closest("[data-clock-step]").dataset.clockStep;
          (p === "hours" || p === "minutes") && this.setClockStep(p);
        } else if (t.closest("[data-clock-ampm]")) {
          const u = t.closest("[data-clock-ampm]");
          (u.dataset.clockAmpm === "am" || u.dataset.clockAmpm === "pm") && this.selectAmpm(u.dataset.clockAmpm);
        } else if (t.closest("[data-wheel-value]")) {
          const u = t.closest("[data-wheel-value]");
          this.scrollWheelItemToCenter(u);
        } else if (t.closest("[data-compact-field]")) {
          const u = t.closest("[data-compact-field]");
          this.beginCompactEdit(u);
        } else if (t.closest("[data-compact-ampm]")) {
          const u = t.closest("[data-compact-ampm]");
          (u.dataset.compactAmpm === "am" || u.dataset.compactAmpm === "pm") && this.selectAmpm(u.dataset.compactAmpm);
        } else if (t.closest(".drp__day:not(.drp__day--disabled)"))
          await this.selectDay(t.closest(".drp__day"));
        else if (t.closest("[data-year]")) {
          const u = t.closest("[data-year]");
          if (u.classList.contains("drp__rolling-item--disabled"))
            return;
          const p = u.dataset.year;
          if (u.dataset.unified === "true")
            p && this.setUnifiedYear(parseInt(p));
          else {
            const g = u.dataset.monthIndex;
            p && g && this.selectYear(parseInt(p), parseInt(g));
          }
        } else if (t.closest("[data-month]")) {
          const u = t.closest("[data-month]");
          if (u.classList.contains("drp__rolling-item--disabled"))
            return;
          const p = u.dataset.month;
          if (u.dataset.unified === "true")
            p && this.setUnifiedMonth(parseInt(p));
          else {
            const g = u.dataset.monthIndex;
            p && g && this.selectMonth(parseInt(p), parseInt(g));
          }
        } else if (!t.closest(".drp__rolling-selector") && !t.closest(".drp__unified-rolling-selector")) {
          let u = !1;
          for (let p = 0; p < this.rollingSelectorOpenByColumn.length; p++)
            this.rollingSelectorOpenByColumn[p] && (this.rollingSelectorOpenByColumn[p] = !1, u = !0);
          this.isUnifiedRollingSelectorOpen && (this.isUnifiedRollingSelectorOpen = !1, u = !0), u && this.renderCalendar();
        }
      }
    }), this.calendar.addEventListener("mouseenter", (n) => {
      const t = n.target, a = t.closest(".drp__day"), o = t.closest(".drp__badge-cell"), r = a || o;
      if (r && r instanceof HTMLElement) {
        const i = r.dataset.tooltip;
        i && this.showTooltip(r, i);
      }
    }, !0), this.calendar.addEventListener("mouseleave", (n) => {
      const t = n.target, a = t.closest(".drp__day"), o = t.closest(".drp__badge-cell"), r = a || o;
      r && this.currentTooltipTarget === r && this.hideTooltip();
    }, !0), this.calendar.addEventListener("mouseover", (n) => {
      if (this.options.selectionMode !== "range" || !this._selectedStartDate || this._selectedEndDate || this.isDragging) return;
      const a = n.target.closest(".drp__day");
      if (!a) return;
      const o = a.dataset.date;
      if (!o) return;
      const [r, i, s] = o.split("-").map(Number), l = new Date(r, i - 1, s);
      this.hoverPreviewEnd = l, this.updateHoverPreview();
    }), this.calendar.addEventListener("mouseleave", () => {
      this.hoverPreviewEnd && (this.hoverPreviewEnd = null, this.updateHoverPreview());
    }), this.calendar.addEventListener("focusin", () => {
      this.setCalendarActive();
    }), document.addEventListener("keydown", (n) => {
      var a, o, r, i;
      if (!this.calendar.classList.contains("drp__picker--visible") || !this.isCalendarActive || (H.debug("Keydown", n.key, "Ctrl:", n.ctrlKey, "Meta:", n.metaKey, "Shift:", n.shiftKey, "Alt:", n.altKey), this.options.pickerMode === "time" && n.key !== "Escape"))
        return;
      if ((n.key === "PageUp" || n.key === "PageDown" || n.key === "t" || n.key === "T" || (n.ctrlKey || n.metaKey) && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(n.key)) && this.isAspectLocked("navigation")) {
        n.preventDefault();
        return;
      }
      if (n.key === "Escape")
        this.hide(), n.preventDefault();
      else if (n.key === "ArrowUp")
        this.moveFocus(-7), n.preventDefault();
      else if (n.key === "ArrowDown")
        this.moveFocus(7), n.preventDefault();
      else if (n.key === "ArrowLeft") {
        if (n.ctrlKey || n.metaKey) {
          A.debug("Ctrl+Left: Navigate to previous month");
          const s = this.focusedDayIndex;
          this.prevMonth(this.activeMonthIndex), setTimeout(() => {
            var c, h;
            const l = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), d = l == null ? void 0 : l.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            d && (this.focusedDayIndex = Math.min(s !== null ? s : 0, d.length - 1), (c = d[this.focusedDayIndex]) == null || c.classList.add("drp__day--focused"), (h = d[this.focusedDayIndex]) == null || h.scrollIntoView({ block: "nearest" }));
          }, 0);
        } else
          this.moveFocus(-1);
        n.preventDefault();
      } else if (n.key === "ArrowRight") {
        if (n.ctrlKey || n.metaKey) {
          A.debug("Ctrl+Right: Navigate to next month");
          const s = this.focusedDayIndex;
          this.nextMonth(this.activeMonthIndex), setTimeout(() => {
            var c, h;
            const l = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), d = l == null ? void 0 : l.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            d && (this.focusedDayIndex = Math.min(s !== null ? s : 0, d.length - 1), (c = d[this.focusedDayIndex]) == null || c.classList.add("drp__day--focused"), (h = d[this.focusedDayIndex]) == null || h.scrollIntoView({ block: "nearest" }));
          }, 0);
        } else
          this.moveFocus(1);
        n.preventDefault();
      } else if (n.key === "Enter") {
        if (this.focusedDayIndex !== null) {
          const s = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), l = s == null ? void 0 : s.querySelectorAll(".drp__day:not(.drp__day--other-month)"), d = l == null ? void 0 : l[this.focusedDayIndex];
          d && d.click();
        } else
          this.hide();
        n.preventDefault();
      } else if (n.key === "Tab") {
        if (this.options.visibleMonthsCount > 1) {
          const s = n.shiftKey ? -1 : 1, l = this.activeMonthIndex + s;
          if (l >= 0 && l < this._monthDates.length) {
            A.debug(`Tab: switching from Col${this.activeMonthIndex} to Col${l}`);
            const d = this.focusedDayIndex ?? 0;
            this.activeMonthIndex = l;
            const c = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`);
            if (c) {
              const h = c.querySelectorAll(".drp__day:not(.drp__day--other-month)");
              this.focusedDayIndex = Math.min(d, h.length - 1), A.debug(`Col${this.activeMonthIndex} Tab: set focusedDayIndex to ${this.focusedDayIndex}`);
            }
            this.renderCalendar();
          }
          n.preventDefault();
        }
      } else if (n.key === "t" || n.key === "T")
        this._monthDates[this.activeMonthIndex] = /* @__PURE__ */ new Date(), We(this, this.activeMonthIndex), this.renderCalendar(), setTimeout(() => {
          const s = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), l = s == null ? void 0 : s.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          if (l) {
            const d = Array.from(l).findIndex((c) => c.classList.contains("drp__day--today"));
            d !== -1 && (this.focusedDayIndex = d, l[d].classList.add("drp__day--focused"), l[d].scrollIntoView({ block: "nearest" }));
          }
        }, 0), n.preventDefault();
      else if (n.key === "PageUp") {
        const s = this.focusedDayIndex;
        this.prevMonth(this.activeMonthIndex), setTimeout(() => {
          var c, h;
          const l = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), d = l == null ? void 0 : l.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          d && (this.focusedDayIndex = Math.min(s !== null ? s : 0, d.length - 1), (c = d[this.focusedDayIndex]) == null || c.classList.add("drp__day--focused"), (h = d[this.focusedDayIndex]) == null || h.scrollIntoView({ block: "nearest" }));
        }, 0), n.preventDefault();
      } else if (n.key === "PageDown") {
        const s = this.focusedDayIndex;
        this.nextMonth(this.activeMonthIndex), setTimeout(() => {
          var c, h;
          const l = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), d = l == null ? void 0 : l.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          d && (this.focusedDayIndex = Math.min(s !== null ? s : 0, d.length - 1), (c = d[this.focusedDayIndex]) == null || c.classList.add("drp__day--focused"), (h = d[this.focusedDayIndex]) == null || h.scrollIntoView({ block: "nearest" }));
        }, 0), n.preventDefault();
      } else if (n.key === "Home") {
        A.debug("Home key pressed, Ctrl:", n.ctrlKey, "Meta:", n.metaKey);
        const s = this._monthDates[this.activeMonthIndex].getFullYear(), l = this._monthDates[this.activeMonthIndex].getMonth();
        if (n.ctrlKey || n.metaKey) {
          A.debug("Ctrl+Home: Navigate to year start");
          const d = this.getAvailableYearRange(), c = this.getAvailableMonthRange(), h = l === 0, u = this.focusedDayIndex === 0;
          let p = s, g = Math.max(0, c.min - 1);
          h && u && (p = s - 1), p < d.min && (A.debug("Ctrl+Home: Target year below min, clamping to", d.min), p = d.min);
          const m = new Date(p, g, 1), f = this._monthDates[this.activeMonthIndex];
          (m.getFullYear() !== f.getFullYear() || m.getMonth() !== f.getMonth() || this.focusedDayIndex !== 0) && (A.debug("Going to", g + 1, "/", p), this._monthDates[this.activeMonthIndex] = m, this.renderCalendar(), setTimeout(() => {
            var C, S;
            const v = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), _ = v == null ? void 0 : v.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            _ && (this.focusedDayIndex = 0, (C = _[0]) == null || C.classList.add("drp__day--focused"), (S = _[0]) == null || S.scrollIntoView({ block: "nearest" }));
          }, 0));
        } else if (A.debug("Home: Navigate to first day (cycles to previous month if already there)"), this.focusedDayIndex === 0)
          A.debug("Already on first day, going to previous month"), this.prevMonth(this.activeMonthIndex), setTimeout(() => {
            var u, p;
            const c = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), h = c == null ? void 0 : c.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            h && (this.focusedDayIndex = 0, this.calendar.querySelectorAll(".drp__day--focused").forEach((g) => g.classList.remove("drp__day--focused")), (u = h[0]) == null || u.classList.add("drp__day--focused"), (p = h[0]) == null || p.scrollIntoView({ block: "nearest" }));
          }, 0);
        else {
          this.focusedDayIndex = 0;
          const c = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), h = c == null ? void 0 : c.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          h && (this.calendar.querySelectorAll(".drp__day--focused").forEach((u) => u.classList.remove("drp__day--focused")), (a = h[0]) == null || a.classList.add("drp__day--focused"), (o = h[0]) == null || o.scrollIntoView({ block: "nearest" }));
        }
        n.preventDefault();
      } else if (n.key === "End") {
        A.debug("End key pressed, Ctrl:", n.ctrlKey, "Meta:", n.metaKey);
        const s = this._monthDates[this.activeMonthIndex].getFullYear(), l = this._monthDates[this.activeMonthIndex].getMonth();
        if (n.ctrlKey || n.metaKey) {
          A.debug("Ctrl+End: Navigate to year end");
          const d = this.getAvailableYearRange(), c = this.getAvailableMonthRange(), h = l === 11, u = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), p = u == null ? void 0 : u.querySelectorAll(".drp__day:not(.drp__day--other-month)"), g = p && this.focusedDayIndex === p.length - 1;
          let m = s, f = Math.min(11, c.max - 1);
          h && g && (m = s + 1), m > d.max && (A.debug("Ctrl+End: Target year above max, clamping to", d.max), m = d.max);
          const v = new Date(m, f + 1, 0).getDate(), _ = new Date(m, f, v), C = this._monthDates[this.activeMonthIndex];
          (_.getFullYear() !== C.getFullYear() || _.getMonth() !== C.getMonth() || !g) && (A.debug("Going to", f + 1, "/", m), this._monthDates[this.activeMonthIndex] = _, this.renderCalendar(), setTimeout(() => {
            var w, $;
            const S = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), x = S == null ? void 0 : S.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            x && (this.focusedDayIndex = x.length - 1, (w = x[this.focusedDayIndex]) == null || w.classList.add("drp__day--focused"), ($ = x[this.focusedDayIndex]) == null || $.scrollIntoView({ block: "nearest" }));
          }, 0));
        } else {
          A.debug("End: Navigate to last day (cycles to next month if already there)");
          const d = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), c = d == null ? void 0 : d.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          if (!c) return;
          this.focusedDayIndex === c.length - 1 ? (A.debug("Already on last day, going to next month"), this.nextMonth(this.activeMonthIndex), setTimeout(() => {
            var g, m;
            const u = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), p = u == null ? void 0 : u.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            p && (this.focusedDayIndex = p.length - 1, this.calendar.querySelectorAll(".drp__day--focused").forEach((f) => f.classList.remove("drp__day--focused")), (g = p[this.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = p[this.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
          }, 0)) : (this.focusedDayIndex = c.length - 1, this.calendar.querySelectorAll(".drp__day--focused").forEach((u) => u.classList.remove("drp__day--focused")), (r = c[this.focusedDayIndex]) == null || r.classList.add("drp__day--focused"), (i = c[this.focusedDayIndex]) == null || i.scrollIntoView({ block: "nearest" }));
        }
        n.preventDefault();
      }
    });
  }
  /**
   * Parse a time format mask into a TimeFormatOptions. Tokens: HH/H (24h hours),
   * hh/h (12h hours), mm/m, ss/s, a (am/pm). Separators between fields are
   * preserved literally (typically `:`). The `a` token, when present, switches
   * 12-hour mode on regardless of the hour token used.
   */
  parseTimeFormat(n) {
    const t = {};
    let a = ":";
    n.includes(":") ? a = ":" : n.includes(".") && (a = ".");
    const o = n.trim();
    let r = !1;
    const i = o.match(/HH|hh|H(?!H)|h(?!h)/);
    if (i) {
      const c = i[0].length;
      t.hours = { index: 0, length: c }, r = i[0] === "h" || i[0] === "hh";
    }
    const s = o.match(/mm|m(?!m)/);
    s && (t.minutes = { index: 1, length: s[0].length });
    let l = !1;
    const d = o.match(/ss|s(?!s)/);
    return d && (t.seconds = { index: 2, length: d[0].length }, l = !0), /\ba\b/.test(o) && (t.ampm = { index: 3 }, r = !0), { format: n, separator: a, parts: t, is12Hour: r, hasSeconds: l };
  }
  // Helper methods
  parseFormat(n) {
    const t = {};
    let a = "";
    return n.includes("-") ? a = "-" : n.includes("/") ? a = "/" : n.includes(".") && (a = "."), n.split(a).forEach((r, i) => {
      r === "YYYY" || r === "YY" ? t.year = { index: i, length: r.length } : r === "MM" || r === "M" ? t.month = { index: i, length: 2 } : (r === "DD" || r === "D") && (t.day = { index: i, length: 2 });
    }), {
      format: n,
      separator: a,
      parts: t,
      maxLength: n.length
    };
  }
  formatDate(n) {
    if (!n) return "";
    const t = n.getFullYear(), a = String(n.getMonth() + 1).padStart(2, "0"), o = String(n.getDate()).padStart(2, "0"), { separator: r, parts: i } = this.formatInfo, s = [];
    for (let d = 0; d < 3; d++)
      i.year && i.year.index === d ? s.push(i.year.length === 2 ? String(t).slice(-2) : t) : i.month && i.month.index === d ? s.push(a) : i.day && i.day.index === d && s.push(o);
    const l = s.join(r);
    return this.options.pickerMode === "time" ? this.formatTime(this._selectedTime) : this.options.pickerMode === "datetime" ? `${l} ${this.formatTime(this._selectedTime)}` : l;
  }
  /**
   * Format `selectedTime` parts using `timeFormatOptions`. Null fields render as 00
   * (or 12 for the hours roll in h12 mode, since the hour token is 1-12 there).
   * Only used when pickerMode is 'time' or 'datetime'.
   */
  formatTime(n) {
    const t = this.timeFormatOptions, a = (n == null ? void 0 : n.hour) ?? 0, o = (n == null ? void 0 : n.minute) ?? 0, r = (n == null ? void 0 : n.second) ?? 0, i = (l, d) => String(l).padStart(d, "0");
    let s = t.format;
    if (t.parts.hours) {
      const l = t.parts.hours.length, d = t.is12Hour ? this.toDisplayHour(a) : a;
      s = s.replace(l === 2 ? /HH|hh/ : /H|h/, i(d, l));
    }
    if (t.parts.minutes) {
      const l = t.parts.minutes.length;
      s = s.replace(l === 2 ? /mm/ : /m/, i(o, l));
    }
    if (t.parts.seconds) {
      const l = t.parts.seconds.length;
      s = s.replace(l === 2 ? /ss/ : /s/, i(r, l));
    }
    if (t.parts.ampm) {
      const l = a >= 12 ? this.localeStrings.pm : this.localeStrings.am;
      s = s.replace(/a/, l);
    }
    return s;
  }
  /** Convert 0-23 hour to 1-12 display hour (12-hour clock). */
  toDisplayHour(n) {
    const t = n % 12;
    return t === 0 ? 12 : t;
  }
  // Reactive getters/setters for programmatic control
  /**
   * Get calendar open state (floating mode only)
   */
  get isOpen() {
    return this.calendar.classList.contains("drp__picker--visible");
  }
  /**
   * Set calendar open state (floating/modal modes only)
   */
  set isOpen(n) {
    if (this.options.positioningMode === "inline") {
      console.warn("isOpen property does not apply to inline mode");
      return;
    }
    n ? this.show() : this.hide();
  }
  /**
   * Get/set selected ranges (for multiple mode or programmatic multi-range selection)
   */
  get selectedRanges() {
    return [...this._selectedRanges];
  }
  set selectedRanges(n) {
    if (this.summaryOverride = null, this._selectedRanges = n.map((t) => ({
      start: new Date(t.start),
      end: new Date(t.end)
    })), this.invalidRangeStart = null, this.invalidRangeEnd = null, this.focusedDayIndex = null, this.options.selectionMode === "range" && this._selectedRanges.length > 0) {
      const t = this._selectedRanges[0], a = this._selectedRanges[this._selectedRanges.length - 1];
      this._selectedStartDate = new Date(t.start), this._selectedEndDate = new Date(a.end), this.input && !this.requiresApplyButton() && (this.input.value = this._selectedRanges.length > 1 ? this._selectedRanges.map((o) => `${this.formatDate(o.start)} - ${this.formatDate(o.end)}`).join(", ") : `${this.formatDate(this._selectedStartDate)} - ${this.formatDate(this._selectedEndDate)}`);
    } else this.input && !this.requiresApplyButton() && (this.input.value = "");
    this.renderCalendar(), this.updateSummary();
  }
  /**
   * Get/set selected individual dates (for multiple mode)
   */
  get selectedDates() {
    return this._selectedDates.map((n) => new Date(n));
  }
  set selectedDates(n) {
    this.summaryOverride = null, this._selectedDates = n.map((t) => new Date(t)), this.renderCalendar(), this.updateSummary();
  }
  /**
   * Get/set single selected date (single mode)
   */
  get selectedDate() {
    return this._selectedDate ? new Date(this._selectedDate) : null;
  }
  set selectedDate(n) {
    this.summaryOverride = null, this._selectedDate = n ? new Date(n) : null, this.input && n ? this.input.value = this.formatDate(n) : this.input && (this.input.value = ""), this.renderCalendar(), this.updateSummary();
  }
  /** True while a selection is staged but not yet committed (Apply-button mode). */
  get hasPendingSelection() {
    return this.pendingSelection != null;
  }
  /** Committed range start (read-only; set a range via `selectedRanges`). */
  get selectedStartDate() {
    return this._selectedStartDate ? new Date(this._selectedStartDate) : null;
  }
  /** Committed range end (read-only; set a range via `selectedRanges`). */
  get selectedEndDate() {
    return this._selectedEndDate ? new Date(this._selectedEndDate) : null;
  }
  /** Committed time parts (time / datetime modes). */
  get selectedTime() {
    return this._selectedTime ? { ...this._selectedTime } : null;
  }
  set selectedTime(n) {
    if (this.summaryOverride = null, this._selectedTime = n ? { ...n } : null, this.input) {
      const t = this.selectedDatetime;
      this.input.value = t ? this.formatDate(t) : "";
    }
    this.renderCalendar(), this.updateSummary();
  }
  /**
   * Composed date+time value, derived from `selectedDate` (Y/M/D) and
   * `selectedTime` (H/M/S). Returns null in date mode (use `selectedDate`
   * instead) and in datetime mode when no date has been committed yet.
   *
   * In `time` mode the date portion is anchored to today.
   */
  get selectedDatetime() {
    const n = this.options.pickerMode;
    if (n === "date") return this._selectedDate ? new Date(this._selectedDate) : null;
    const t = this._selectedTime, a = (t == null ? void 0 : t.hour) ?? 0, o = (t == null ? void 0 : t.minute) ?? 0, r = (t == null ? void 0 : t.second) ?? 0;
    if (n === "time") {
      const s = /* @__PURE__ */ new Date();
      return s.setHours(a, o, r, 0), s;
    }
    if (!this._selectedDate) return null;
    const i = new Date(this._selectedDate);
    return i.setHours(a, o, r, 0), i;
  }
  /**
   * Set the composed value from a full datetime (Date or ISO string) — the shape
   * you get back from an API/DB. Splits internally: the Y/M/D drives `_selectedDate`
   * (ignored in `time` mode), the H/M/S drives `_selectedTime` (ignored in `date`
   * mode). Pass null to clear both.
   */
  set selectedDatetime(n) {
    if (this.summaryOverride = null, n === null)
      this._selectedDate = null, this._selectedTime = null;
    else {
      const t = Se(n, !0);
      if (t) {
        const a = this.options.pickerMode;
        if (a !== "time" && (this._selectedDate = new Date(t.getFullYear(), t.getMonth(), t.getDate())), a !== "date") {
          const o = t.getHours();
          this._selectedTime = {
            hour: o,
            minute: t.getMinutes(),
            second: t.getSeconds(),
            ampm: o >= 12 ? "pm" : "am"
          };
        }
      }
    }
    if (this.input) {
      const t = this.selectedDatetime;
      this.input.value = t ? this.formatDate(t) : "";
    }
    this.renderCalendar(), this.updateSummary();
  }
  /**
   * Fire a custom-action event with the provided data attributes
   */
  fireCustomActionEvent(n) {
    const t = { data: n, picker: this };
    this.calendar.dispatchEvent(new CustomEvent("custom-action", {
      detail: t,
      bubbles: !0,
      composed: !0
      // Cross shadow DOM boundary
    }));
  }
  /**
   * Mark this picker as the keyboard-active one. Broadcasts to other pickers
   * on the page so they deactivate — only one picker responds to arrow keys
   * at a time, even though the keydown listener lives on `document`.
   */
  setCalendarActive() {
    this.isCalendarActive || (this.isCalendarActive = !0, document.dispatchEvent(new CustomEvent(ie.ACTIVE_EVENT, { detail: this })));
  }
  destroy() {
    this.scrollSubscriptions.forEach((n) => n.unsubscribe()), this.scrollSubscriptions = [], this.clickSubscriptions.forEach((n) => n.unsubscribe()), this.clickSubscriptions = [], this.scrollEvents.destroy(), this.clickEvents.destroy(), document.removeEventListener(ie.ACTIVE_EVENT, this.onAnotherPickerActivated), this.destroyAllActionButtonTooltips(), this.calendar.remove(), this.tooltip && this.tooltip.remove(), this.modalBackdrop && (this.modalBackdrop.remove(), this.modalBackdrop = null);
  }
  // UI methods - wrappers for pure functions
  show() {
    return Pa(this);
  }
  hide() {
    return jt(this);
  }
  toggle() {
    return di(this);
  }
  position() {
    return ci(this);
  }
  showTooltip(n, t) {
    return ui(this, n, t);
  }
  hideTooltip() {
    return hi(this);
  }
  showMessage(n, t, a) {
    return rt(this, n, t, a);
  }
  hideMessage() {
    return pe(this);
  }
  toggleMessage(n, t, a) {
    return mi(this, n, t, a);
  }
  showSummary(n) {
    return fi(this, n);
  }
  hideSummary() {
    return vi(this);
  }
  refreshSummary() {
    return Rt(this);
  }
  showLoader(n) {
    return Ue(this, n);
  }
  hideLoader(n) {
    return he(this, n);
  }
  toggleLoader(n) {
    return gi(this, n);
  }
  // Lock methods - scoped read-only. lock()/unlock() with no arg act on every aspect.
  lock(n) {
    return Xt(this, n);
  }
  unlock(n) {
    return Jt(this, n);
  }
  toggleLock(n) {
    return (n === void 0 ? Tt : Array.isArray(n) ? n : [n]).some((o) => this._lockedAspects.has(o)) ? Jt(this, n) : Xt(this, n);
  }
  isAspectLocked(n) {
    return Pi(this, n);
  }
  /** The currently locked aspects (read-only snapshot). */
  get lockedAspects() {
    return Array.from(this._lockedAspects);
  }
  /** Full-lock convenience: `true` when every aspect is locked; setting it locks/unlocks all. */
  get readonly() {
    return Tt.every((n) => this._lockedAspects.has(n));
  }
  set readonly(n) {
    n ? Xt(this) : Jt(this);
  }
  // Rendering methods - wrappers for pure functions
  renderCalendar() {
    return Ei(this);
  }
  renderNormalView(n) {
    return Ya(this, n);
  }
  renderDays(n, t) {
    return Va(this, n, t);
  }
  renderRollingSelector(n) {
    return qa(this, n);
  }
  updateSummary() {
    return Rt(this);
  }
  updateSummaryWithPreview() {
    return ja(this);
  }
  updateDragPreview() {
    return zi(this);
  }
  updateHoverPreview() {
    return Ni(this);
  }
  // Navigation methods - wrappers for pure functions
  toggleRollingSelector(n) {
    return bi(this, n);
  }
  selectYear(n, t) {
    return yi(this, n, t);
  }
  selectMonth(n, t) {
    return _i(this, n, t);
  }
  checkAndResolveCollisions(n) {
    return We(this, n);
  }
  prevMonth(n) {
    return _t(this, n);
  }
  nextMonth(n) {
    return wt(this, n);
  }
  // Unified navigation methods
  unifiedPrevMonth() {
    return xi(this);
  }
  unifiedNextMonth() {
    return Di(this);
  }
  toggleUnifiedRollingSelector() {
    return Mi(this);
  }
  setUnifiedMonth(n) {
    return Si(this, n);
  }
  setUnifiedYear(n) {
    return Ci(this, n);
  }
  findNextEnabledDayIndex(n, t, a, o) {
    return et(this, n, t, a);
  }
  moveFocus(n) {
    return wi(this, n);
  }
  // Selection methods - wrappers for pure functions
  async selectDay(n) {
    return await qr(this, n);
  }
  selectToday() {
    return jr(this);
  }
  clearSelection() {
    return Ur(this);
  }
  apply() {
    return Zr(this);
  }
  selectHour(n, t) {
    return qe(this, n, t);
  }
  selectMinute(n) {
    return Kt(this, n);
  }
  selectSecond(n) {
    return Rn(this, n);
  }
  selectAmpm(n) {
    return La(this, n);
  }
  selectClockHour(n, t) {
    return Wr(this, n, t);
  }
  selectClockMinute(n) {
    return kr(this, n);
  }
  setClockStep(n) {
    return Gr(this, n);
  }
  scrollWheelItemToCenter(n) {
    return Xr(this, n);
  }
  commitWheelScroll(n, t) {
    return Ra(this, n, t);
  }
  beginCompactEdit(n) {
    return Jr(this, n);
  }
  selectNow() {
    return Qr(this);
  }
  // Interaction methods - wrappers for pure functions
  initDragListeners() {
    return ei(this);
  }
  handleStartDrag(n, t, a) {
    return Ta(this, n, t, a);
  }
  handleDragMove(n) {
    return $a(this, n);
  }
  async onDragEnd(n) {
    return await Na(this);
  }
  findNearestEnabledDate(n, t = "forward") {
    return It(this, n, t);
  }
  handleInputMask(n) {
    return ti(this, n);
  }
  applyMask(n) {
    return je(this, n);
  }
  applyRangeMask(n) {
    return za(this, n);
  }
  handleKeydown(n) {
    return ni(this, n);
  }
  handlePaste(n) {
    return ai(this, n);
  }
  updateCalendarFromInput() {
    return qt(this);
  }
  parseAndUpdateSingleDate(n, t = "single") {
    return yt(this, n, t);
  }
  /**
   * Inject global styles for the date picker
   *
   * This is a helper method for when you're using the DateRangePicker class directly
   * (not the web component). The web component automatically injects styles into its
   * Shadow DOM, but the base class expects global CSS to be loaded.
   *
   * Call this once before creating any DateRangePicker instances if you want to
   * inject styles programmatically instead of importing the CSS file.
   *
   * @param force - Force re-injection even if styles were already injected
   *
   * @example
   * ```typescript
   * import { DateRangePicker } from '@keenmate/web-daterangepicker';
   *
   * // Inject styles once
   * DateRangePicker.injectGlobalStyles();
   *
   * // Then create pickers
   * const picker = new DateRangePicker(inputElement, options);
   * ```
   */
  static injectGlobalStyles(n = !1) {
    if (ie.stylesInjected && !n) {
      H.debug("Styles already injected, skipping");
      return;
    }
    const t = document.createElement("style");
    t.setAttribute("data-source", "web-daterangepicker"), t.textContent = Wa, document.head.appendChild(t), ie.stylesInjected = !0, H.info("Global styles injected successfully");
  }
  /**
   * Check if styles appear to be loaded
   *
   * This is a helper method that attempts to detect if date picker styles are loaded
   * by checking if the CSS custom property --drp-accent-color is defined.
   *
   * Note: This is a best-effort check and may not be 100% accurate.
   *
   * @returns true if styles appear to be loaded, false otherwise
   */
  static areStylesLoaded() {
    const n = document.createElement("div");
    n.className = "drp__picker", n.style.display = "none", document.body.appendChild(n);
    const a = window.getComputedStyle(n).getPropertyValue("--drp-accent-color");
    return document.body.removeChild(n), a !== "";
  }
};
// Static flag to track if styles have been injected
M(ie, "stylesInjected", !1), M(ie, "ACTIVE_EVENT", "drp-picker-activated");
let cn = ie;
function Fi() {
  const e = (n) => n === "auto" || typeof n == "number" && Number.isInteger(n) && n >= 0 && n <= 6;
  return zt(
    (n) => {
      if (n === null || n === "") return;
      if (n === "auto") return "auto";
      const t = Number.parseInt(n, 10);
      return !Number.isNaN(t) && t >= 0 && t <= 6 ? t : void 0;
    },
    { validate: (n) => n === void 0 || e(n), toAttribute: (n) => n == null ? null : String(n) }
  );
}
function Bi() {
  const e = (n) => Array.isArray(n) && n.every((t) => typeof t == "number" && Number.isInteger(t) && t >= 0 && t <= 6);
  return zt(
    (n) => {
      if (!n) return;
      const t = n.split(",").map((a) => Number.parseInt(a.trim(), 10)).filter((a) => !Number.isNaN(a) && a >= 0 && a <= 6);
      return t.length ? t : void 0;
    },
    { validate: (n) => n === void 0 || e(n), toAttribute: (n) => Array.isArray(n) ? n.join(",") : null }
  );
}
function Yi() {
  return zt(
    (e) => {
      if (!e) return;
      const n = e.split(",").map((t) => t.trim()).filter(Boolean);
      return n.length ? n : void 0;
    },
    // Property path: any array (of Date or string) is accepted as-is.
    { validate: (e) => e === void 0 || Array.isArray(e) }
  );
}
function ra(e) {
  const n = (t) => Array.isArray(t) && t.length === e && t.every((a) => typeof a == "string" && a !== "");
  return zt(
    (t) => {
      if (!t) return;
      const a = t.split("|").map((o) => o.trim());
      if (a.length !== e) {
        console.warn(`[web-daterangepicker] list ignored: expected exactly ${e} pipe-delimited segments, got ${a.length}. Falling back to locale names.`);
        return;
      }
      if (!a.every(Boolean)) {
        console.warn("[web-daterangepicker] list ignored: one or more segments are empty. Falling back to locale names.");
        return;
      }
      return a;
    },
    { validate: (t) => t === void 0 || n(t), toAttribute: (t) => Array.isArray(t) ? t.join("|") : null }
  );
}
const ae = (e) => String(e).padStart(2, "0");
function Q(e) {
  return `${e.getFullYear()}-${ae(e.getMonth() + 1)}-${ae(e.getDate())}`;
}
function Vi(e, n) {
  const t = `${ae(e.hour ?? 0)}:${ae(e.minute ?? 0)}`;
  return n ? `${t}:${ae(e.second ?? 0)}` : t;
}
function Ki(e, n) {
  const t = n ? `${ae(e.getHours())}:${ae(e.getMinutes())}:${ae(e.getSeconds())}` : `${ae(e.getHours())}:${ae(e.getMinutes())}`;
  return `${Q(e)}T${t}`;
}
function qi(e) {
  return typeof e == "string" ? e : `${e.start}/${e.end}`;
}
function ji(e, n, t) {
  if (t) return [t(e)];
  const { items: a, selectionMode: o } = e;
  return n === "array" ? a.flatMap(
    (r) => typeof r == "string" ? [r] : [r.start, r.end]
  ) : n === "json" ? o === "multiple" ? [JSON.stringify(a)] : [JSON.stringify(a[0] ?? null)] : [a.map(qi).join(",")];
}
const Ui = ["single", "range", "multiple"], Wi = ["focus", "typing", "manual"], ki = ["horizontal", "grid"], Gi = ["inline", "floating", "modal"], Xi = ["allow", "prevent", "block", "split", "individual"], Ji = ["never", "selection", "apply"], Qi = ["date", "time", "datetime"], Zi = ["h12", "h24"], es = ["rolls", "clock", "wheel", "compact"], ts = ["iso", "json", "array"], J = () => ro(), ns = [
  // ── Structural (→ reinit): a change here rebuilds the picker ──────────────
  { configKey: "selectionMode", attribute: "selection-mode", converter: te(Ui, { default: "single" }), on: "reinit", description: "Selection behavior: `single` day, `range`, or `multiple` days/ranges." },
  { configKey: "positioningMode", attribute: "positioning-mode", converter: te(Gi, { default: "floating" }), on: "reinit", description: "How the calendar is presented: `inline` (always visible, no input), `floating` (popover anchored to an input), or `modal`." },
  { configKey: "calendarOpenTrigger", attribute: "calendar-open-trigger", converter: te(Wi, { default: "focus" }), on: "reinit", description: "What opens the floating calendar: `focus`, `typing`, or `manual` (only `show()`)." },
  { configKey: "visibleMonthsCount", attribute: "visible-months-count", converter: Je({ min: 1 }), on: "reinit", description: "Number of month columns shown side-by-side." },
  { configKey: "monthLayout", attribute: "month-layout", converter: te(ki), on: "reinit", description: "Multi-month arrangement: a horizontal row or a `grid` (see grid-rows/grid-columns)." },
  { configKey: "gridRows", attribute: "grid-rows", converter: Je({ min: 1 }), on: "reinit", description: "Rows in the month grid when month-layout is `grid`." },
  { configKey: "gridColumns", attribute: "grid-columns", converter: Je({ min: 1 }), on: "reinit", description: "Columns in the month grid when month-layout is `grid`." },
  { configKey: "isUnifiedNavigationEnabled", attribute: "is-unified-navigation-enabled", converter: W("presence"), on: "reinit", description: "In grid layouts, drive the whole grid from one anchor month instead of per-column navigation." },
  { configKey: "unifiedNavigationAnchorIndex", attribute: "unified-navigation-anchor-index", converter: Je(), on: "reinit", description: "Which month index anchors unified navigation." },
  { configKey: "pickerMode", attribute: "picker-mode", converter: te(Qi, { default: "date" }), on: "reinit", description: "Whether the control picks a `date`, a `time`, or a `datetime`." },
  { configKey: "isSecondsShown", attribute: "is-seconds-shown", converter: W("tristate"), on: "reinit", description: "Show a seconds field in time/datetime mode." },
  { configKey: "hourCycle", attribute: "hour-cycle", converter: te(Zi), on: "reinit", description: "12- or 24-hour clock for time/datetime mode." },
  { configKey: "isSummaryShown", attribute: "is-summary-shown", converter: W("tristate"), on: "reinit", description: "Show the range summary (day/night counts) block." },
  // ── In-place (→ update): the engine patches these without a rebuild ───────
  { configKey: "dateFormatMask", attribute: "date-format-mask", converter: Y({ default: "YYYY-MM-DD" }), on: "update", description: "Parse/format mask for dates (YYYY/YY, MM/M, DD/D with any separators)." },
  { configKey: "displayFormatMask", attribute: "display-format-mask", converter: Y({ isNullable: !0 }), on: "update", description: "Localized format hint shown as the input placeholder (when no explicit `placeholder`)." },
  { configKey: "isUnifiedHeaderInteractive", attribute: "is-unified-header-interactive", converter: W("presence"), on: "update", description: "Make the unified grid header clickable (opens the rolling selector)." },
  { configKey: "calendarPlacement", attribute: "calendar-placement", converter: Y({ isNullable: !0 }), on: "update", description: "Floating-UI placement for the popover (default `bottom-start`)." },
  { configKey: "weekStartDay", attribute: "week-start-day", converter: Fi(), on: "update", type: "'auto' | 0 | 1 | 2 | 3 | 4 | 5 | 6", description: "First column of the week: `auto` (locale) or a weekday index 0 (Sunday)–6 (Saturday)." },
  { configKey: "minDate", attribute: "min-date", converter: Y({ isNullable: !0 }), on: "update", description: "Earliest selectable date (ISO string)." },
  { configKey: "maxDate", attribute: "max-date", converter: Y({ isNullable: !0 }), on: "update", description: "Latest selectable date (ISO string)." },
  { configKey: "initialDate", attribute: "initial-date", converter: Y({ isNullable: !0 }), on: "update", description: "Month/date the calendar opens on when nothing is selected (ISO string)." },
  { configKey: "disabledWeekdays", attribute: "disabled-weekdays", converter: Bi(), on: "update", type: "number[]", description: "CSV of weekday indices (0=Sunday…6=Saturday) that cannot be selected." },
  { configKey: "disabledDates", attribute: "disabled-dates", converter: Yi(), on: "update", type: "Array<Date | string>", description: "Specific dates that cannot be selected. Attribute: CSV of ISO strings; property: array of Date or string." },
  { configKey: "disabledDatesHandling", attribute: "disabled-dates-handling", converter: te(Xi), on: "update", description: "Strategy for ranges that span disabled dates: `allow`, `prevent`, `block`, `split`, or `individual`." },
  { configKey: "shouldHighlightDisabledInRange", attribute: "should-highlight-disabled-in-range", converter: W("tristate"), on: "update", description: "Visually mark disabled dates that fall inside a selected range." },
  { configKey: "locale", attribute: "locale", converter: Y({ default: "auto" }), on: "update", description: "BCP-47 locale, or `auto` to detect from the browser." },
  { configKey: "monthNames", attribute: "month-names", converter: ra(12), on: "update", type: "string[]", description: "Override month names. Attribute: 12 pipe-delimited names, index 0=January; property: `string[]`." },
  { configKey: "weekdayNames", attribute: "weekday-names", converter: ra(7), on: "update", type: "string[]", description: "Override weekday names. Attribute: 7 pipe-delimited names, index 0=Sunday; property: `string[]`." },
  { configKey: "rollingYearRange", attribute: "rolling-year-range", converter: Y({ isNullable: !0 }), on: "update", description: "Constrains the rolling year selector (e.g. `-5:+5` or absolute years)." },
  { configKey: "rollingMonthRange", attribute: "rolling-month-range", converter: Y({ isNullable: !0 }), on: "update", description: "Constrains the rolling month selector." },
  { configKey: "autoClose", attribute: "auto-close", converter: te(Ji), on: "update", description: "When the floating calendar closes automatically: `never`, on `selection`, or on `apply`." },
  { configKey: "shouldCloseOnScroll", attribute: "should-close-on-scroll", converter: W("tristate"), on: "update", description: "Close the floating calendar when the page scrolls." },
  { configKey: "isTodayButtonShown", attribute: "is-today-button-shown", converter: W("tristate"), on: "update", description: "Show the “Today” action button." },
  { configKey: "isClearButtonShown", attribute: "is-clear-button-shown", converter: W("tristate"), on: "update", description: "Show the “Clear” action button." },
  { configKey: "isApplyButtonShown", attribute: "is-apply-button-shown", converter: W("tristate"), on: "update", description: "Show the “Apply” action button (defers events until clicked)." },
  { configKey: "timeFormatMask", attribute: "time-format-mask", converter: Y({ default: "HH:mm" }), on: "update", description: "Parse/format mask for times (HH/mm/ss)." },
  { configKey: "displayTimeFormatMask", attribute: "display-time-format-mask", converter: Y({ isNullable: !0 }), on: "update", description: "Localized display mask for the time portion." },
  { configKey: "timeStep", attribute: "time-step", converter: Je({ min: 1 }), on: "update", description: "Minute step for the time picker." },
  { configKey: "isNowButtonShown", attribute: "is-now-button-shown", converter: W("tristate"), on: "update", description: "Show the “Now” button in time/datetime mode." },
  { configKey: "timeDisplay", attribute: "time-display", converter: te(es, { default: "rolls" }), on: "update", description: "Time-picker UI: `rolls`, `clock`, `wheel`, or `compact`." },
  // ── Member mappings for the specialDates array (→ update) ─────────────────
  { configKey: "dateMember", attribute: "date-member", converter: Y({ isNullable: !0 }), on: "update", description: "Property name on a decorated-date object holding its date." },
  { configKey: "badgeTextMember", attribute: "badge-text-member", converter: Y({ isNullable: !0 }), on: "update", description: "Property name holding a day badge’s text." },
  { configKey: "badgeClassMember", attribute: "badge-class-member", converter: Y({ isNullable: !0 }), on: "update", description: "Property name holding a day badge’s CSS class." },
  { configKey: "dayClassMember", attribute: "day-class-member", converter: Y({ isNullable: !0 }), on: "update", description: "Property name holding a day cell’s CSS class." },
  { configKey: "badgeTooltipMember", attribute: "badge-tooltip-member", converter: Y({ isNullable: !0 }), on: "update", description: "Property name holding a badge tooltip string." },
  { configKey: "dayTooltipMember", attribute: "day-tooltip-member", converter: Y({ isNullable: !0 }), on: "update", description: "Property name holding a day tooltip string." },
  { configKey: "isDisabledMember", attribute: "is-disabled-member", converter: Y({ isNullable: !0 }), on: "update", description: "Property name flagging a decorated date as disabled." },
  // ── Form integration (NON-picker; light-DOM hidden input[s], like web-multiselect) ──
  { configKey: "formFieldName", attribute: "name", converter: Y({ isNullable: !0 }), on: "update", description: 'HTML form field name. When set, the control submits its selection as a light-DOM hidden `<input>` (`name[]` inputs for `value-format="array"`). Also read by core for `el.form` / `form.reset()`.' },
  { configKey: "valueFormat", attribute: "value-format", converter: te(ts, { default: "iso" }), on: "update", description: "Serialization of the submitted value (stable ISO-8601, independent of the display masks):\n- `iso` (default) — one field; a single date/time as-is, a range as `start/end`, multiple joined by `,`.\n- `json` — one field; `JSON.stringify` of the selection (scalar/object for single/range, array for multiple).\n- `array` — multiple `name[]` fields, one per date; a range contributes `start` and `end`." },
  { configKey: "getValueFormatCallback", converter: J(), on: "update", type: "(selection: FormValueSelection) => string", description: "Custom serialization of the submitted value; receives the normalized ISO selection snapshot and returns the single hidden-input value. Overrides `value-format`. Property-only." },
  // ── Element-level attributes (NON-picker; handled by this element) ────────
  { configKey: "inputValue", attribute: "value", converter: Y({ isNullable: !0, isEmptyAllowed: !0 }), on: "update", description: "Text value of the control (the formatted selection). Reflected to the live input in floating/modal modes and to the hidden form-value input in inline mode; read/write via the `value` property." },
  { configKey: "placeholder", attribute: "placeholder", converter: Y({ isNullable: !0 }), on: "update", description: "Input placeholder (falls back to display-format-mask)." },
  { configKey: "disabled", attribute: "disabled", converter: W("presence"), reflect: !0, on: "update", description: "Disable the input." },
  { configKey: "isReadonly", attribute: "readonly", converter: W("presence"), on: "update", description: "Full read-only lock (freezes every interaction aspect). Read/write via the `readonly` property, or use `lock()` for partial locks." },
  { configKey: "inputSize", attribute: "input-size", converter: Y({ default: "md" }), on: "update", description: "Input size scale: `xs` | `sm` | `md` | `lg` | `xl` (floating/modal only)." },
  { configKey: "enableTransitions", attribute: "enable-transitions", converter: W("presence"), reflect: !0, on: "update", description: "Opt into calendar open/close CSS transitions." },
  { configKey: "mobileModalBreakpoint", attribute: "mobile-modal-breakpoint", converter: Y({ isNullable: !0 }), on: "update", description: "Viewport width below which a floating picker auto-switches to modal (e.g. `640px`)." },
  { configKey: "mobileModalMinHeight", attribute: "mobile-modal-min-height", converter: Y({ isNullable: !0 }), on: "update", description: "Viewport height below which a floating picker auto-switches to modal (e.g. `500px`)." },
  { configKey: "showDebugInfo", attribute: "show-debug-info", converter: W("presence"), on: "update", description: "Enable the picker’s debug logging." },
  // ── Complex property data (property-only) ─────────────────────────────────
  { configKey: "specialDates", converter: ao(), on: "update", type: "DecoratedDate[]", description: "Array of decorated-date objects (badges, tooltips, per-day classes). Property-only." },
  { configKey: "actionButtons", converter: no({ validate: (e) => Array.isArray(e) }), on: "update", type: "ActionButton[]", description: "Custom footer action buttons. Property-only; when unset the built-in buttons apply." },
  { configKey: "customStrings", converter: oo(), on: "update", type: "Partial<LocaleStrings>", description: "Per-instance locale string overrides. Property-only." },
  // ── Callbacks (property-only; cosmetic/data → update) ─────────────────────
  { configKey: "getDateMetadataCallback", converter: J(), on: "update", type: "(ctx: DayContext) => DayMetadata | null", description: "Compute per-day metadata (badges, classes, disabled) dynamically." },
  { configKey: "badgeTooltipCallback", converter: J(), on: "update", type: "(ctx: DayContext) => string | null", description: "Tooltip text for a day badge." },
  { configKey: "dayTooltipCallback", converter: J(), on: "update", type: "(ctx: DayContext) => string | null", description: "Tooltip text for a day cell." },
  { configKey: "renderDayCallback", converter: J(), on: "update", type: "(ctx: DayContext) => HTMLElement | string | null", description: "Fully custom-render a day cell." },
  { configKey: "renderDayContentCallback", converter: J(), on: "update", type: "(ctx: DayContext) => HTMLElement | string | null", description: "Custom-render the content inside a day cell." },
  { configKey: "formatSummaryCallback", converter: J(), on: "update", type: "(ctx: SummaryContext) => string", description: "Render the range summary text." },
  { configKey: "getUnifiedHeaderCallback", converter: J(), on: "update", type: "(ctx: UnifiedHeaderContext) => string", description: "Render the unified grid header label." },
  { configKey: "getMonthHeaderCallback", converter: J(), on: "update", type: "(ctx: MonthHeaderContext) => string", description: "Render a per-column month header label." },
  { configKey: "customStylesCallback", converter: J(), on: "update", type: "() => string", description: "Return a CSS string injected into the component via a replaceable style slot (§12.8)." },
  // ── Callbacks: before-hooks (behavior-shaping → update) ───────────────────
  { configKey: "beforeDateSelectCallback", converter: J(), on: "update", type: "(ctx: SelectionContext) => BeforeSelectResult | Promise<BeforeSelectResult>", description: "Runs before a day is selected; can veto or adjust the selection." },
  { configKey: "beforeMonthChangedCallback", converter: J(), on: "update", type: "(ctx: MonthChangeContext) => BeforeMonthChangeResult | Promise<BeforeMonthChangeResult>", description: "Runs before month navigation; can veto the change." }
], as = [
  { name: "date-select", description: "A date/range/time was selected (or applied). `detail` carries the date(s)/range(s), the formatted value, and — depending on disabled-dates-handling — enabled/disabled/split breakdowns." },
  { name: "change", description: "Fires alongside `date-select` for form-style change wiring; same detail." },
  { name: "custom-action", description: "A custom action button was clicked. `detail.data` is the button’s data-* map; `detail.picker` is the picker instance." }
], ia = /* @__PURE__ */ new Set([
  "inputValue",
  "placeholder",
  "disabled",
  "isReadonly",
  "inputSize",
  "enableTransitions",
  "mobileModalBreakpoint",
  "mobileModalMinHeight",
  "customStylesCallback",
  "formFieldName",
  "valueFormat",
  "getValueFormatCallback"
]);
function sa(e) {
  return e === "floating" || e === "modal";
}
var ne, I, V, gt, Ke, ve, be, Ae, T, un, hn, ka, Ga, Xa, pn, gn, Dt, xt, mn, fn, vn, bn, yn, _n, wn, Dn;
class it extends Qt {
  constructor() {
    super();
    B(this, T);
    B(this, ne);
    B(this, I);
    B(this, V);
    B(this, gt, null);
    // Light-DOM hidden <input>(s) that carry the selection into form submission
    // (web-multiselect's model). Children of the host, so they sit inside the
    // <form> and submit under `name`; the host itself never calls setFormValue.
    B(this, Ke, []);
    // mobile-modal auto-engage: matchMedia listeners that flip positioning-mode
    // between the configured value and 'modal' as the viewport crosses a threshold.
    B(this, ve, []);
    B(this, be, null);
    B(this, Ae, null);
    F(this, ne, this.attachShadow({ mode: "open" })), Co(b(this, ne), Wa), F(this, gt, Eo(b(this, ne), { className: "drp-custom-styles" }));
  }
  // ── core lifecycle hooks ──────────────────────────────────────────────────
  /** Structural change (or first connect): rebuild the picker. */
  reinit() {
    this.isConnected && R(this, T, un).call(this);
  }
  /** Cosmetic change: element-level side effects, then patch the picker in place. */
  update(t) {
    "inputValue" in t && (b(this, V) && (b(this, V).value = t.inputValue ?? ""), R(this, T, xt).call(this)), ("formFieldName" in t || "valueFormat" in t || "getValueFormatCallback" in t) && R(this, T, xt).call(this), "placeholder" in t && R(this, T, fn).call(this), "disabled" in t && b(this, V) && (b(this, V).disabled = !!t.disabled), "isReadonly" in t && b(this, I) && (t.isReadonly ? b(this, I).lock() : b(this, I).unlock()), "inputSize" in t && R(this, T, bn).call(this), "enableTransitions" in t && R(this, T, yn).call(this), "displayFormatMask" in t && R(this, T, fn).call(this), "customStylesCallback" in t && R(this, T, _n).call(this), ("mobileModalBreakpoint" in t || "mobileModalMinHeight" in t) && b(this, I) && R(this, T, wn).call(this);
    const a = {};
    for (const [o, r] of Object.entries(t))
      ia.has(o) || (a[o] = r === null ? void 0 : r);
    b(this, I) && Object.keys(a).length > 0 && (b(this, I).updateOptions(a) || R(this, T, un).call(this));
  }
  /** Activate: ensure the picker exists (a DOM move destroyed it in disconnect()). */
  connect() {
    b(this, I) || R(this, T, hn).call(this), R(this, T, wn).call(this);
  }
  /** Deactivate: tear the picker down (rebuilt on the next connect). */
  disconnect() {
    var t;
    R(this, T, Dn).call(this), (t = b(this, I)) == null || t.destroy(), F(this, I, void 0);
  }
  /** Form reset: clear the selection and the submitted value with the form. */
  formResetCallback() {
    var t;
    (t = b(this, I)) == null || t.clearSelection(), b(this, V) && (b(this, V).value = ""), R(this, T, Dt).call(this);
  }
  // ── imperative API (flush pending writes, then delegate to the picker) ─────
  /** Open the calendar (floating/modal modes). */
  show() {
    var t;
    this.flush(), (t = b(this, I)) == null || t.show();
  }
  /** Close the calendar (floating/modal modes). */
  hide() {
    var t;
    this.flush(), (t = b(this, I)) == null || t.hide();
  }
  /** Toggle the calendar open/closed. */
  toggle() {
    var t;
    this.flush(), (t = b(this, I)) == null || t.toggle();
  }
  /** Clear the current selection and reset the input. */
  clearSelection() {
    var t;
    this.flush(), (t = b(this, I)) == null || t.clearSelection();
  }
  /** Show an inline message; `autoHide` (ms) dismisses it automatically. */
  showMessage(t, a, o) {
    var r;
    this.flush(), (r = b(this, I)) == null || r.showMessage(t, a, o);
  }
  /** Hide the current inline message. */
  hideMessage() {
    var t;
    this.flush(), (t = b(this, I)) == null || t.hideMessage();
  }
  /** Toggle the inline message on/off. */
  toggleMessage(t, a, o) {
    var r;
    this.flush(), (r = b(this, I)) == null || r.toggleMessage(t, a, o);
  }
  /** Write custom HTML into the summary block (pins until the next selection change). */
  showSummary(t) {
    var a;
    this.flush(), (a = b(this, I)) == null || a.showSummary(t);
  }
  /** Drop any summary override and re-derive from selection state. */
  hideSummary() {
    var t;
    this.flush(), (t = b(this, I)) == null || t.hideSummary();
  }
  /** Re-run summary derivation now (respects an active override). */
  refreshSummary() {
    var t;
    this.flush(), (t = b(this, I)) == null || t.refreshSummary();
  }
  /** Show a loader overlay. `target`: `calendar` (default) | `message` | `summary`. */
  showLoader(t) {
    var a;
    this.flush(), (a = b(this, I)) == null || a.showLoader(t);
  }
  /** Hide the loader for the given target (default `calendar`). */
  hideLoader(t) {
    var a;
    this.flush(), (a = b(this, I)) == null || a.hideLoader(t);
  }
  /** Toggle the loader for the given target (default `calendar`). */
  toggleLoader(t) {
    var a;
    this.flush(), (a = b(this, I)) == null || a.toggleLoader(t);
  }
  /**
   * Freeze user interaction. No argument locks every aspect (full read-only lock);
   * pass an aspect or array to freeze only part (`'selection' | 'navigation' |
   * 'actions' | 'open'`). The programmatic API is unaffected.
   */
  lock(t) {
    var a;
    this.flush(), (a = b(this, I)) == null || a.lock(t);
  }
  /** Release the given aspect(s), or the whole lock when called with no argument. */
  unlock(t) {
    var a;
    this.flush(), (a = b(this, I)) == null || a.unlock(t);
  }
  /** Toggle the given aspect(s), or the whole lock when called with no argument. */
  toggleLock(t) {
    var a;
    this.flush(), (a = b(this, I)) == null || a.toggleLock(t);
  }
  /** True when the given aspect is currently locked. */
  isAspectLocked(t) {
    var a;
    return this.flush(), ((a = b(this, I)) == null ? void 0 : a.isAspectLocked(t)) ?? !1;
  }
  /** The currently locked aspects (read-only snapshot). */
  get lockedAspects() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.lockedAspects) ?? [];
  }
  /** The current text in the input (floating/modal modes); `''` when there is no input. */
  getInputValue() {
    var t;
    return ((t = b(this, V)) == null ? void 0 : t.value) || "";
  }
  /** Set the input text and reflect it to the `value` attribute. */
  setInputValue(t) {
    b(this, V) && (b(this, V).value = t), this.setAttribute("value", t);
  }
  /**
   * Set custom month names.
   * @deprecated Assign the `monthNames` property instead.
   */
  setMonthNames(t) {
    this.monthNames = t;
  }
  /** Align items within the rolling year/month selector (`flex-start` | `center` | `flex-end`). */
  setRollingItemAlignment(t) {
    const a = b(this, ne).querySelector(".drp__picker");
    a == null || a.style.setProperty("--drp-rolling-item-justify-content", t);
  }
  // ── live-state accessors (read the picker/input, not the config) ──────────
  /** Text value of the input. */
  get value() {
    return this.getInputValue();
  }
  set value(t) {
    this.setInputValue(t);
  }
  /**
   * Full read-only lock, reflected to the `readonly` attribute. Reads back `true`
   * only when every aspect is locked. For partial locks use `lock([...])`.
   */
  get readonly() {
    return b(this, I) ? b(this, I).readonly : this.hasAttribute("readonly");
  }
  set readonly(t) {
    t ? this.setAttribute("readonly", "") : this.removeAttribute("readonly");
  }
  /** Committed ranges (range mode). Assigning replaces the selection. */
  get selectedRanges() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.selectedRanges) || [];
  }
  set selectedRanges(t) {
    this.flush(), b(this, I) && (b(this, I).selectedRanges = t);
  }
  /** Committed dates (multiple mode). Assigning replaces the selection. */
  get selectedDates() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.selectedDates) || [];
  }
  set selectedDates(t) {
    this.flush(), b(this, I) && (b(this, I).selectedDates = t);
  }
  /** Committed date (single mode). Assigning replaces the selection. */
  get selectedDate() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.selectedDate) || null;
  }
  set selectedDate(t) {
    this.flush(), b(this, I) && (b(this, I).selectedDate = t);
  }
  /** Committed range start (read-only; set a range via `selectedRanges`). */
  get selectedStartDate() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.selectedStartDate) || null;
  }
  /** Committed range end (read-only; set a range via `selectedRanges`). */
  get selectedEndDate() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.selectedEndDate) || null;
  }
  /** Selected time (time/datetime modes). */
  get selectedTime() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.selectedTime) || null;
  }
  set selectedTime(t) {
    this.flush(), b(this, I) && (b(this, I).selectedTime = t);
  }
  /** Composed date+time; the setter accepts a Date or ISO string and splits it. */
  get selectedDatetime() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.selectedDatetime) || null;
  }
  set selectedDatetime(t) {
    this.flush(), b(this, I) && (b(this, I).selectedDatetime = t);
  }
  // Displayed state (read-only; change what's shown via navigation, not assignment).
  /** Descriptor for each visible month column (read-only). */
  get visibleMonths() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.visibleMonths) || [];
  }
  /** Anchor date (first-of-month) for each visible column (read-only). */
  get visibleMonthDates() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.visibleMonthDates) || [];
  }
  /** The overall date span currently rendered across all columns (read-only). */
  get visibleDateRange() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.visibleDateRange) || null;
  }
  /** The picker's notion of "today", normalized to 00:00 local. */
  get today() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.today) || /* @__PURE__ */ new Date();
  }
  /** Whether the calendar is currently open. Assigning opens/closes it. */
  get isOpen() {
    var t;
    return this.flush(), ((t = b(this, I)) == null ? void 0 : t.isOpen) || !1;
  }
  set isOpen(t) {
    this.flush(), b(this, I) && (b(this, I).isOpen = t);
  }
  /**
   * The live `DateRangePicker` engine instance this element wraps (or `undefined`
   * before first connect / while detached). An escape hatch for advanced use —
   * the engine is also a public export — and the same white-box hook the old
   * `private picker` field exposed. Prefer the element's own methods/properties
   * where they exist.
   */
  get picker() {
    return this.flush(), b(this, I);
  }
}
ne = new WeakMap(), I = new WeakMap(), V = new WeakMap(), gt = new WeakMap(), Ke = new WeakMap(), ve = new WeakMap(), be = new WeakMap(), Ae = new WeakMap(), T = new WeakSet(), // ── picker lifecycle ──────────────────────────────────────────────────────
un = function() {
  var t;
  (t = b(this, I)) == null || t.destroy(), F(this, I, void 0), R(this, T, hn).call(this);
}, hn = function() {
  const t = this.config.positioningMode ?? "floating", a = !sa(t);
  b(this, V) && b(this, V).type === "hidden" !== a && (b(this, V).remove(), F(this, V, void 0)), R(this, T, ka).call(this);
  const o = R(this, T, Ga).call(this);
  F(this, I, new cn(b(this, V) ?? null, o)), this.config.isReadonly && b(this, I).lock(), R(this, T, xt).call(this), R(this, T, _n).call(this), setTimeout(() => R(this, T, yn).call(this), 0);
}, ka = function() {
  if (b(this, V)) return;
  const t = this.config.positioningMode ?? "floating", a = !sa(t), o = document.createElement("input");
  a ? o.type = "hidden" : (o.type = "text", o.classList.add("drp__input"), R(this, T, vn).call(this, o));
  const r = this.config.inputValue;
  r && (o.value = r), this.config.disabled && !a && (o.disabled = !0), b(this, ne).appendChild(o), F(this, V, o), a || R(this, T, bn).call(this);
}, /**
 * Build the picker config from the merged `this.config`, minus the keys the
 * picker doesn't own, plus the runtime wiring (onSelect bridge + container).
 */
Ga = function() {
  const t = { ...this.config };
  for (const a of ia) delete t[a];
  for (const a of Object.keys(t))
    t[a] === null && delete t[a];
  return t.onSelect = (a) => R(this, T, Xa).call(this, a), t.container = b(this, ne), t;
}, // ── event bridge ──────────────────────────────────────────────────────────
Xa = function(t) {
  var i;
  const a = {
    date: t instanceof Date ? t : void 0,
    dateRange: t instanceof Date || Array.isArray(t) ? void 0 : t,
    formattedValue: ((i = b(this, V)) == null ? void 0 : i.value) || ""
  }, o = b(this, I);
  if (!o) {
    R(this, T, pn).call(this, a);
    return;
  }
  if (o.requiresApplyButton() && o.hasPendingSelection) return;
  const r = o.options.disabledDatesHandling;
  if (!(t instanceof Date) && !Array.isArray(t) && "start" in t && "end" in t) {
    const s = t.start, l = t.end;
    switch (r) {
      case "allow":
        a.enabledDates = o.getEnabledDatesInRange(s, l), a.disabledDates = o.getDisabledDatesInRange(s, l), a.getEnabledDateCount = () => a.enabledDates.length, a.getTotalDays = () => Math.floor((l.getTime() - s.getTime()) / 864e5) + 1;
        break;
      case "split":
        a.dateRanges = o.splitRangeByDisabled(s, l), a.dates = o.getEnabledDatesInRange(s, l), a.dateRanges.length > 0 && (a.formattedValue = a.dateRanges.map((d) => `${o.formatDate(d.start)} - ${o.formatDate(d.end)}`).join(", "));
        break;
      case "individual":
        a.dates = o.getEnabledDatesInRange(s, l), a.dateRange = null, a.dates.length > 0 && (a.formattedValue = a.dates.map((d) => o.formatDate(d)).join(", "));
        break;
      case "block":
        a.dates = o.getEnabledDatesInRange(s, l);
        break;
    }
  } else if (Array.isArray(t) && t.length > 0 && typeof t[0] == "object" && "start" in t[0]) {
    const s = t;
    a.dateRanges = s, a.formattedValue = s.map((l) => `${o.formatDate(l.start)} - ${o.formatDate(l.end)}`).join(", ");
  }
  R(this, T, pn).call(this, a);
}, /**
 * Refresh the hidden form input(s) from the just-committed selection, then fire
 * the outward `date-select` + `change` pair. The hidden input(s) are what make
 * the control submit under its `name` (see #updateFormValue) — carrying a stable
 * ISO value, not the display-formatted string in `detail.formattedValue`.
 */
pn = function(t) {
  R(this, T, Dt).call(this, t), this.emit("date-select", t), this.emit("change", t);
}, // ── form integration (light-DOM hidden inputs, web-multiselect's model) ─────
/**
 * Snapshot the current selection as stable, mask-independent ISO strings — the
 * single source of truth for the submitted value.
 *
 * When called from a just-fired selection, `detail` carries the
 * disabled-dates-handling breakdown that DOESN'T live in picker state: a range
 * split across disabled days (`split` → `detail.dateRanges`) or reduced to its
 * enabled days (`individual`/`block` → `detail.dates`). Prefer those so the form
 * submits the real sub-ranges/dates, not the whole envelope. Otherwise (reset,
 * rebuild, programmatic change) read the picker's committed state directly.
 */
gn = function(t) {
  var l, d;
  const a = this.config.selectionMode ?? "single", o = this.config.pickerMode ?? "date", r = !!this.config.isSecondsShown, i = b(this, I), s = [];
  if ((l = t == null ? void 0 : t.dateRanges) != null && l.length) {
    for (const c of t.dateRanges) s.push({ start: Q(c.start), end: Q(c.end) });
    return { selectionMode: a, pickerMode: o, items: s };
  }
  if ((d = t == null ? void 0 : t.dates) != null && d.length) {
    for (const c of t.dates) s.push(Q(c));
    return { selectionMode: a, pickerMode: o, items: s };
  }
  if (i)
    if (o === "time") {
      const c = i.selectedTime;
      c && (c.hour != null || c.minute != null) && s.push(Vi(c, r));
    } else if (a === "single") {
      const c = o === "datetime" ? i.selectedDatetime : i.selectedDate;
      c && s.push(o === "datetime" ? Ki(c, r) : Q(c));
    } else if (a === "range") {
      const c = i.selectedRanges;
      if (c.length > 0)
        for (const h of c) s.push({ start: Q(h.start), end: Q(h.end) });
      else {
        const h = i.selectedStartDate, u = i.selectedEndDate;
        h && u && s.push({ start: Q(h), end: Q(u) });
      }
    } else {
      const c = i.selectedRanges;
      if (c.length > 0)
        for (const h of c) s.push({ start: Q(h.start), end: Q(h.end) });
      else
        for (const h of i.selectedDates) s.push(Q(h));
    }
  return { selectionMode: a, pickerMode: o, items: s };
}, /** Re-render the hidden form input(s) from the current selection. */
Dt = function(t) {
  const a = this.config.valueFormat ?? "iso", o = this.config.getValueFormatCallback, r = ji(R(this, T, gn).call(this, t), a, o);
  R(this, T, mn).call(this, a, r);
}, /**
 * Refresh the hidden form input(s). A programmatic string `value` set while
 * nothing is selected has no structured selection to serialize, so it submits
 * verbatim as a single field; otherwise the picker's selection is the source.
 */
xt = function() {
  const t = this.config.inputValue;
  if (t && R(this, T, gn).call(this).items.length === 0) {
    R(this, T, mn).call(this, "iso", [t]);
    return;
  }
  R(this, T, Dt).call(this);
}, /**
 * Replace the light-DOM hidden `<input>`(s) that carry the value into form
 * submission. Children of the host so they sit inside the `<form>`. `array`
 * format emits one `name[]` input per value; the others emit a single `name`
 * input (empty string when nothing is selected). No `name` → no participation.
 */
mn = function(t, a) {
  for (const i of b(this, Ke)) i.remove();
  F(this, Ke, []);
  const o = this.config.formFieldName;
  if (!o) return;
  const r = t === "array" ? `${o}[]` : o;
  for (const i of a) {
    const s = document.createElement("input");
    s.type = "hidden", s.name = r, s.value = i, this.appendChild(s), b(this, Ke).push(s);
  }
}, // ── element-level styling helpers ─────────────────────────────────────────
fn = function() {
  b(this, V) && R(this, T, vn).call(this, b(this, V));
}, vn = function(t) {
  const a = this.config.placeholder ?? this.config.displayFormatMask;
  t.placeholder = a ?? "";
}, bn = function() {
  const t = b(this, V);
  if (!t) return;
  t.classList.remove("drp__input--xs", "drp__input--sm", "drp__input--lg", "drp__input--xl");
  const a = this.config.inputSize || "md";
  a !== "md" && t.classList.add(`drp__input--${a}`);
}, yn = function() {
  const t = b(this, ne).querySelector(".drp__picker");
  t && t.classList.toggle("drp__picker--transitions-enabled", !!this.config.enableTransitions);
}, _n = function() {
  const t = b(this, gt);
  if (!t) return;
  const a = this.config.customStylesCallback;
  if (typeof a != "function") {
    t.clear();
    return;
  }
  try {
    t.set(a());
  } catch (o) {
    console.warn("[web-daterangepicker] customStylesCallback threw", o), t.clear();
  }
}, // ── mobile-modal auto-engage ──────────────────────────────────────────────
/**
 * Set up matchMedia listeners that auto-switch positioning-mode to 'modal'
 * when ANY configured viewport threshold matches, and back to the configured
 * mode when none do. Only engages when the configured mode is 'floating'.
 */
wn = function() {
  R(this, T, Dn).call(this);
  const t = this.config.mobileModalBreakpoint, a = this.config.mobileModalMinHeight;
  if (!t && !a) return;
  const o = b(this, Ae) ?? (this.config.positioningMode || "floating");
  if (o !== "floating") return;
  F(this, Ae, o);
  const r = (l) => /^\d+$/.test(l) ? `${l}px` : l, i = [];
  if (t && i.push(`(max-width: ${r(t)})`), a && i.push(`(max-height: ${r(a)})`), typeof window > "u" || typeof window.matchMedia != "function") return;
  F(this, ve, i.map((l) => window.matchMedia(l)));
  const s = () => {
    const d = b(this, ve).some((c) => c.matches) ? "modal" : b(this, Ae) || "floating";
    this.getAttribute("positioning-mode") !== d && this.setAttribute("positioning-mode", d);
  };
  s(), F(this, be, s), b(this, ve).forEach((l) => l.addEventListener("change", b(this, be)));
}, Dn = function() {
  b(this, be) && b(this, ve).forEach((t) => t.removeEventListener("change", b(this, be))), F(this, ve, []), F(this, be, null), F(this, Ae, null);
}, // Participate in forms. Submission goes through light-DOM hidden <input>(s)
// (see #updateFormValue) — the same model as web-multiselect — carrying a
// stable ISO value under `name`, independent of the display masks. Form
// association (this flag) is kept ONLY so `form.reset()` reaches
// formResetCallback and core's BlissElement can expose `el.form` /
// `event.target.form` (the hook host frameworks like Phoenix LiveView read for
// change delegation). The host itself never calls setFormValue, so it adds no
// second entry under `name`.
M(it, "formAssociated", !0), M(it, "inputs", ns), M(it, "events", as);
typeof customElements < "u" && !customElements.get("web-daterangepicker") && customElements.define("web-daterangepicker", it);
So("web-daterangepicker", it, {
  config: {
    name: "@keenmate/web-daterangepicker",
    version: "2.0.0-rc06",
    author: "Keenmate",
    license: "MIT",
    repository: "git+https://github.com/keenmate/web-daterangepicker.git",
    homepage: "https://web-daterangepicker.keenmate.dev"
  },
  logging: G
});
export {
  cn as DateRangePicker,
  Ko as LOGGING_CATEGORIES,
  it as WebDaterangepickerElement,
  qn as disableLogging,
  ze as dragLogger,
  H as drpLogger,
  Kn as enableLogging,
  ss as getCategories,
  nt as interactionLogger,
  A as navigationLogger,
  st as renderingLogger,
  Qe as selectionLogger,
  is as setCategoryLevel,
  rs as setLogLevel,
  we as uiLogger,
  Ne as validationLogger
};
