var Pn = Object.defineProperty;
var Hn = (e, n, t) => n in e ? Pn(e, n, { enumerable: !0, configurable: !0, writable: !0, value: t }) : e[n] = t;
var v = (e, n, t) => Hn(e, typeof n != "symbol" ? n + "" : n, t);
function Ot(e) {
  if (e !== "auto")
    return e;
  try {
    const a = new Intl.Locale(navigator.language);
    if ("weekInfo" in a && a.weekInfo && "firstDay" in a.weekInfo) {
      const r = a.weekInfo.firstDay;
      return r === 7 ? 0 : r;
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
function se(e, n = !1) {
  if (!e) return null;
  let t;
  if (typeof e == "string") {
    const a = /T\d{2}:\d{2}/.test(e);
    t = new Date(a ? e : e + "T00:00:00");
  } else
    t = new Date(e);
  return n || t.setHours(0, 0, 0, 0), isNaN(t.getTime()) ? null : t;
}
function Ce(e) {
  const n = e.getFullYear(), t = String(e.getMonth() + 1).padStart(2, "0"), a = String(e.getDate()).padStart(2, "0");
  return `${n}-${t}-${a}`;
}
function On(e, n, t, a, r) {
  const o = Ce(e), i = e.getDay();
  return !!(n && e < n || t && e > t || r && r.includes(i) || a.has(o));
}
function Fn(e, n) {
  for (let t = 0; t < 12; t++) {
    const a = new Date(n, t + 1, 0).getDate();
    for (let r = 1; r <= a; r++) {
      const o = new Date(n, t, r);
      if (!e.isDateDisabled(o))
        return !0;
    }
  }
  return !1;
}
function Bn(e, n, t) {
  const a = new Date(e), r = new Date(n);
  a.setHours(0, 0, 0, 0), r.setHours(0, 0, 0, 0);
  const o = new Date(a);
  for (; o <= r; ) {
    if (t(o))
      return !0;
    o.setDate(o.getDate() + 1);
  }
  return !1;
}
function Yn(e, n, t) {
  const a = [], r = new Date(e), o = new Date(n);
  r.setHours(0, 0, 0, 0), o.setHours(0, 0, 0, 0);
  const i = new Date(r);
  for (; i <= o; )
    t(i) || a.push(new Date(i)), i.setDate(i.getDate() + 1);
  return a;
}
function Un(e, n, t) {
  const a = [], r = new Date(e), o = new Date(n);
  r.setHours(0, 0, 0, 0), o.setHours(0, 0, 0, 0);
  const i = new Date(r);
  for (; i <= o; )
    t(i) && a.push(new Date(i)), i.setDate(i.getDate() + 1);
  return a;
}
function qn(e, n, t) {
  const a = new Date(e), r = new Date(n);
  a.setHours(0, 0, 0, 0), r.setHours(0, 0, 0, 0);
  let o = new Date(a);
  const i = new Date(a);
  for (i.setDate(i.getDate() + 1); i <= r; ) {
    if (t(i))
      return o;
    o = new Date(i), i.setDate(i.getDate() + 1);
  }
  return r;
}
function Vn(e, n, t) {
  const a = [], r = new Date(e), o = new Date(n);
  r.setHours(0, 0, 0, 0), o.setHours(0, 0, 0, 0);
  let i = null;
  const s = new Date(r);
  for (; s <= o; ) {
    if (!t(s))
      i || (i = new Date(s));
    else if (i) {
      const d = new Date(s);
      d.setDate(d.getDate() - 1), a.push({ start: i, end: d }), i = null;
    }
    s.setDate(s.getDate() + 1);
  }
  return i && a.push({ start: i, end: new Date(o) }), a;
}
function ct(e) {
  return en(e, /* @__PURE__ */ new Date());
}
function en(e, n) {
  return !e || !n ? !1 : e.getFullYear() === n.getFullYear() && e.getMonth() === n.getMonth() && e.getDate() === n.getDate();
}
function Ft(e, n, t) {
  return !n || !t ? !1 : e > n && e < t;
}
var jn = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Wn(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var tn = { exports: {} };
(function(e) {
  (function(n, t) {
    e.exports ? e.exports = t() : n.log = t();
  })(jn, function() {
    var n = function() {
    }, t = "undefined", a = typeof window !== t && typeof window.navigator !== t && /Trident\/|MSIE /.test(window.navigator.userAgent), r = [
      "trace",
      "debug",
      "info",
      "warn",
      "error"
    ], o = {}, i = null;
    function s(m, f) {
      var b = m[f];
      if (typeof b.bind == "function")
        return b.bind(m);
      try {
        return Function.prototype.bind.call(b, m);
      } catch {
        return function() {
          return Function.prototype.apply.apply(b, [m, arguments]);
        };
      }
    }
    function d() {
      console.log && (console.log.apply ? console.log.apply(console, arguments) : Function.prototype.apply.apply(console.log, [console, arguments])), console.trace && console.trace();
    }
    function c(m) {
      return m === "debug" && (m = "log"), typeof console === t ? !1 : m === "trace" && a ? d : console[m] !== void 0 ? s(console, m) : console.log !== void 0 ? s(console, "log") : n;
    }
    function l() {
      for (var m = this.getLevel(), f = 0; f < r.length; f++) {
        var b = r[f];
        this[b] = f < m ? n : this.methodFactory(b, m, this.name);
      }
      if (this.log = this.debug, typeof console === t && m < this.levels.SILENT)
        return "No console available for logging";
    }
    function u(m) {
      return function() {
        typeof console !== t && (l.call(this), this[m].apply(this, arguments));
      };
    }
    function p(m, f, b) {
      return c(m) || u.apply(this, arguments);
    }
    function h(m, f) {
      var b = this, w, M, S, _ = "loglevel";
      typeof m == "string" ? _ += ":" + m : typeof m == "symbol" && (_ = void 0);
      function x(C) {
        var E = (r[C] || "silent").toUpperCase();
        if (!(typeof window === t || !_)) {
          try {
            window.localStorage[_] = E;
            return;
          } catch {
          }
          try {
            window.document.cookie = encodeURIComponent(_) + "=" + E + ";";
          } catch {
          }
        }
      }
      function I() {
        var C;
        if (!(typeof window === t || !_)) {
          try {
            C = window.localStorage[_];
          } catch {
          }
          if (typeof C === t)
            try {
              var E = window.document.cookie, T = encodeURIComponent(_), R = E.indexOf(T + "=");
              R !== -1 && (C = /^([^;]+)/.exec(
                E.slice(R + T.length + 1)
              )[1]);
            } catch {
            }
          return b.levels[C] === void 0 && (C = void 0), C;
        }
      }
      function L() {
        if (!(typeof window === t || !_)) {
          try {
            window.localStorage.removeItem(_);
          } catch {
          }
          try {
            window.document.cookie = encodeURIComponent(_) + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
          } catch {
          }
        }
      }
      function y(C) {
        var E = C;
        if (typeof E == "string" && b.levels[E.toUpperCase()] !== void 0 && (E = b.levels[E.toUpperCase()]), typeof E == "number" && E >= 0 && E <= b.levels.SILENT)
          return E;
        throw new TypeError("log.setLevel() called with invalid level: " + C);
      }
      b.name = m, b.levels = {
        TRACE: 0,
        DEBUG: 1,
        INFO: 2,
        WARN: 3,
        ERROR: 4,
        SILENT: 5
      }, b.methodFactory = f || p, b.getLevel = function() {
        return S ?? M ?? w;
      }, b.setLevel = function(C, E) {
        return S = y(C), E !== !1 && x(S), l.call(b);
      }, b.setDefaultLevel = function(C) {
        M = y(C), I() || b.setLevel(C, !1);
      }, b.resetLevel = function() {
        S = null, L(), l.call(b);
      }, b.enableAll = function(C) {
        b.setLevel(b.levels.TRACE, C);
      }, b.disableAll = function(C) {
        b.setLevel(b.levels.SILENT, C);
      }, b.rebuild = function() {
        if (i !== b && (w = y(i.getLevel())), l.call(b), i === b)
          for (var C in o)
            o[C].rebuild();
      }, w = y(
        i ? i.getLevel() : "WARN"
      );
      var D = I();
      D != null && (S = y(D)), l.call(b);
    }
    i = new h(), i.getLogger = function(f) {
      if (typeof f != "symbol" && typeof f != "string" || f === "")
        throw new TypeError("You must supply a name when creating a logger.");
      var b = o[f];
      return b || (b = o[f] = new h(
        f,
        i.methodFactory
      )), b;
    };
    var g = typeof window !== t ? window.log : void 0;
    return i.noConflict = function() {
      return typeof window !== t && window.log === i && (window.log = g), i;
    }, i.getLoggers = function() {
      return o;
    }, i.default = i, i;
  });
})(tn);
var Kn = tn.exports;
const Y = /* @__PURE__ */ Wn(Kn), Gn = [
  "DRP",
  "DRP:RENDERING",
  "DRP:INTERACTION",
  "DRP:SELECTION",
  "DRP:NAVIGATION",
  "DRP:UI",
  "DRP:VALIDATION",
  "DRP:DRAG"
], Xn = {
  trace: "#6b7280",
  // Gray
  debug: "#0ea5e9",
  // Blue
  info: "#10b981",
  // Green
  warn: "#f59e0b",
  // Orange
  error: "#ef4444"
  // Red
}, Jn = Y.methodFactory, Qn = (e, n, t) => {
  const a = Jn.call(Y, e, n, t);
  return (...r) => {
    const o = Xn[e] || "#6b7280", s = `%c[${(/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
      hour12: !1,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      fractionalSecondDigits: 3
    })}] [${e.toUpperCase()}] ${t ? `[${t}]` : ""}`;
    a(s, `color: ${o}`, ...r);
  };
}, nn = [];
function ie(e) {
  const n = Y.getLogger(e);
  return n.methodFactory = Qn, n.setLevel("silent"), nn.push(n), n;
}
const $ = ie("DRP"), fe = ie("DRP:RENDERING"), ge = ie("DRP:INTERACTION"), he = ie("DRP:SELECTION"), A = ie("DRP:NAVIGATION"), j = ie("DRP:UI"), le = ie("DRP:VALIDATION"), ce = ie("DRP:DRAG");
Y.setLevel("silent");
const Dt = (e) => {
  Y.setLevel(e), nn.forEach((n) => n.setLevel(e));
}, pt = () => {
  Dt("debug");
}, ut = () => {
  Dt("silent");
}, Zn = (e, n = "debug") => {
  const a = {
    DRP: $,
    "DRP:RENDERING": fe,
    "DRP:INTERACTION": ge,
    "DRP:SELECTION": he,
    "DRP:NAVIGATION": A,
    "DRP:UI": j,
    "DRP:VALIDATION": le,
    "DRP:DRAG": ce
  }[e];
  a && a.setLevel(n);
}, ea = () => [...Gn], ae = Math.min, O = Math.max, Be = Math.round, ke = Math.floor, W = (e) => ({
  x: e,
  y: e
}), ta = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
}, na = {
  start: "end",
  end: "start"
};
function ht(e, n, t) {
  return O(e, ae(n, t));
}
function De(e, n) {
  return typeof e == "function" ? e(n) : e;
}
function re(e) {
  return e.split("-")[0];
}
function xe(e) {
  return e.split("-")[1];
}
function an(e) {
  return e === "x" ? "y" : "x";
}
function xt(e) {
  return e === "y" ? "height" : "width";
}
const aa = /* @__PURE__ */ new Set(["top", "bottom"]);
function Q(e) {
  return aa.has(re(e)) ? "y" : "x";
}
function St(e) {
  return an(Q(e));
}
function ra(e, n, t) {
  t === void 0 && (t = !1);
  const a = xe(e), r = St(e), o = xt(r);
  let i = r === "x" ? a === (t ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return n.reference[o] > n.floating[o] && (i = Ye(i)), [i, Ye(i)];
}
function oa(e) {
  const n = Ye(e);
  return [gt(e), n, gt(n)];
}
function gt(e) {
  return e.replace(/start|end/g, (n) => na[n]);
}
const Bt = ["left", "right"], Yt = ["right", "left"], ia = ["top", "bottom"], sa = ["bottom", "top"];
function da(e, n, t) {
  switch (e) {
    case "top":
    case "bottom":
      return t ? n ? Yt : Bt : n ? Bt : Yt;
    case "left":
    case "right":
      return n ? ia : sa;
    default:
      return [];
  }
}
function la(e, n, t, a) {
  const r = xe(e);
  let o = da(re(e), t === "start", a);
  return r && (o = o.map((i) => i + "-" + r), n && (o = o.concat(o.map(gt)))), o;
}
function Ye(e) {
  return e.replace(/left|right|bottom|top/g, (n) => ta[n]);
}
function ca(e) {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    ...e
  };
}
function rn(e) {
  return typeof e != "number" ? ca(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Ue(e) {
  const {
    x: n,
    y: t,
    width: a,
    height: r
  } = e;
  return {
    width: a,
    height: r,
    top: t,
    left: n,
    right: n + a,
    bottom: t + r,
    x: n,
    y: t
  };
}
function Ut(e, n, t) {
  let {
    reference: a,
    floating: r
  } = e;
  const o = Q(n), i = St(n), s = xt(i), d = re(n), c = o === "y", l = a.x + a.width / 2 - r.width / 2, u = a.y + a.height / 2 - r.height / 2, p = a[s] / 2 - r[s] / 2;
  let h;
  switch (d) {
    case "top":
      h = {
        x: l,
        y: a.y - r.height
      };
      break;
    case "bottom":
      h = {
        x: l,
        y: a.y + a.height
      };
      break;
    case "right":
      h = {
        x: a.x + a.width,
        y: u
      };
      break;
    case "left":
      h = {
        x: a.x - r.width,
        y: u
      };
      break;
    default:
      h = {
        x: a.x,
        y: a.y
      };
  }
  switch (xe(n)) {
    case "start":
      h[i] -= p * (t && c ? -1 : 1);
      break;
    case "end":
      h[i] += p * (t && c ? -1 : 1);
      break;
  }
  return h;
}
const pa = async (e, n, t) => {
  const {
    placement: a = "bottom",
    strategy: r = "absolute",
    middleware: o = [],
    platform: i
  } = t, s = o.filter(Boolean), d = await (i.isRTL == null ? void 0 : i.isRTL(n));
  let c = await i.getElementRects({
    reference: e,
    floating: n,
    strategy: r
  }), {
    x: l,
    y: u
  } = Ut(c, a, d), p = a, h = {}, g = 0;
  for (let m = 0; m < s.length; m++) {
    const {
      name: f,
      fn: b
    } = s[m], {
      x: w,
      y: M,
      data: S,
      reset: _
    } = await b({
      x: l,
      y: u,
      initialPlacement: a,
      placement: p,
      strategy: r,
      middlewareData: h,
      rects: c,
      platform: i,
      elements: {
        reference: e,
        floating: n
      }
    });
    l = w ?? l, u = M ?? u, h = {
      ...h,
      [f]: {
        ...h[f],
        ...S
      }
    }, _ && g <= 50 && (g++, typeof _ == "object" && (_.placement && (p = _.placement), _.rects && (c = _.rects === !0 ? await i.getElementRects({
      reference: e,
      floating: n,
      strategy: r
    }) : _.rects), {
      x: l,
      y: u
    } = Ut(c, p, d)), m = -1);
  }
  return {
    x: l,
    y: u,
    placement: p,
    strategy: r,
    middlewareData: h
  };
};
async function Mt(e, n) {
  var t;
  n === void 0 && (n = {});
  const {
    x: a,
    y: r,
    platform: o,
    rects: i,
    elements: s,
    strategy: d
  } = e, {
    boundary: c = "clippingAncestors",
    rootBoundary: l = "viewport",
    elementContext: u = "floating",
    altBoundary: p = !1,
    padding: h = 0
  } = De(n, e), g = rn(h), f = s[p ? u === "floating" ? "reference" : "floating" : u], b = Ue(await o.getClippingRect({
    element: (t = await (o.isElement == null ? void 0 : o.isElement(f))) == null || t ? f : f.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(s.floating)),
    boundary: c,
    rootBoundary: l,
    strategy: d
  })), w = u === "floating" ? {
    x: a,
    y: r,
    width: i.floating.width,
    height: i.floating.height
  } : i.reference, M = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(s.floating)), S = await (o.isElement == null ? void 0 : o.isElement(M)) ? await (o.getScale == null ? void 0 : o.getScale(M)) || {
    x: 1,
    y: 1
  } : {
    x: 1,
    y: 1
  }, _ = Ue(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: s,
    rect: w,
    offsetParent: M,
    strategy: d
  }) : w);
  return {
    top: (b.top - _.top + g.top) / S.y,
    bottom: (_.bottom - b.bottom + g.bottom) / S.y,
    left: (b.left - _.left + g.left) / S.x,
    right: (_.right - b.right + g.right) / S.x
  };
}
const ua = (e) => ({
  name: "arrow",
  options: e,
  async fn(n) {
    const {
      x: t,
      y: a,
      placement: r,
      rects: o,
      platform: i,
      elements: s,
      middlewareData: d
    } = n, {
      element: c,
      padding: l = 0
    } = De(e, n) || {};
    if (c == null)
      return {};
    const u = rn(l), p = {
      x: t,
      y: a
    }, h = St(r), g = xt(h), m = await i.getDimensions(c), f = h === "y", b = f ? "top" : "left", w = f ? "bottom" : "right", M = f ? "clientHeight" : "clientWidth", S = o.reference[g] + o.reference[h] - p[h] - o.floating[g], _ = p[h] - o.reference[h], x = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(c));
    let I = x ? x[M] : 0;
    (!I || !await (i.isElement == null ? void 0 : i.isElement(x))) && (I = s.floating[M] || o.floating[g]);
    const L = S / 2 - _ / 2, y = I / 2 - m[g] / 2 - 1, D = ae(u[b], y), C = ae(u[w], y), E = D, T = I - m[g] - C, R = I / 2 - m[g] / 2 + L, z = ht(E, R, T), N = !d.arrow && xe(r) != null && R !== z && o.reference[g] / 2 - (R < E ? D : C) - m[g] / 2 < 0, k = N ? R < E ? R - E : R - T : 0;
    return {
      [h]: p[h] + k,
      data: {
        [h]: z,
        centerOffset: R - z - k,
        ...N && {
          alignmentOffset: k
        }
      },
      reset: N
    };
  }
}), ha = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(n) {
      var t, a;
      const {
        placement: r,
        middlewareData: o,
        rects: i,
        initialPlacement: s,
        platform: d,
        elements: c
      } = n, {
        mainAxis: l = !0,
        crossAxis: u = !0,
        fallbackPlacements: p,
        fallbackStrategy: h = "bestFit",
        fallbackAxisSideDirection: g = "none",
        flipAlignment: m = !0,
        ...f
      } = De(e, n);
      if ((t = o.arrow) != null && t.alignmentOffset)
        return {};
      const b = re(r), w = Q(s), M = re(s) === s, S = await (d.isRTL == null ? void 0 : d.isRTL(c.floating)), _ = p || (M || !m ? [Ye(s)] : oa(s)), x = g !== "none";
      !p && x && _.push(...la(s, m, g, S));
      const I = [s, ..._], L = await Mt(n, f), y = [];
      let D = ((a = o.flip) == null ? void 0 : a.overflows) || [];
      if (l && y.push(L[b]), u) {
        const R = ra(r, i, S);
        y.push(L[R[0]], L[R[1]]);
      }
      if (D = [...D, {
        placement: r,
        overflows: y
      }], !y.every((R) => R <= 0)) {
        var C, E;
        const R = (((C = o.flip) == null ? void 0 : C.index) || 0) + 1, z = I[R];
        if (z && (!(u === "alignment" ? w !== Q(z) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        D.every((P) => Q(P.placement) === w ? P.overflows[0] > 0 : !0)))
          return {
            data: {
              index: R,
              overflows: D
            },
            reset: {
              placement: z
            }
          };
        let N = (E = D.filter((k) => k.overflows[0] <= 0).sort((k, P) => k.overflows[1] - P.overflows[1])[0]) == null ? void 0 : E.placement;
        if (!N)
          switch (h) {
            case "bestFit": {
              var T;
              const k = (T = D.filter((P) => {
                if (x) {
                  const B = Q(P.placement);
                  return B === w || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  B === "y";
                }
                return !0;
              }).map((P) => [P.placement, P.overflows.filter((B) => B > 0).reduce((B, rt) => B + rt, 0)]).sort((P, B) => P[1] - B[1])[0]) == null ? void 0 : T[0];
              k && (N = k);
              break;
            }
            case "initialPlacement":
              N = s;
              break;
          }
        if (r !== N)
          return {
            reset: {
              placement: N
            }
          };
      }
      return {};
    }
  };
}, ga = /* @__PURE__ */ new Set(["left", "top"]);
async function ma(e, n) {
  const {
    placement: t,
    platform: a,
    elements: r
  } = e, o = await (a.isRTL == null ? void 0 : a.isRTL(r.floating)), i = re(t), s = xe(t), d = Q(t) === "y", c = ga.has(i) ? -1 : 1, l = o && d ? -1 : 1, u = De(n, e);
  let {
    mainAxis: p,
    crossAxis: h,
    alignmentAxis: g
  } = typeof u == "number" ? {
    mainAxis: u,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: u.mainAxis || 0,
    crossAxis: u.crossAxis || 0,
    alignmentAxis: u.alignmentAxis
  };
  return s && typeof g == "number" && (h = s === "end" ? g * -1 : g), d ? {
    x: h * l,
    y: p * c
  } : {
    x: p * c,
    y: h * l
  };
}
const fa = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(n) {
      var t, a;
      const {
        x: r,
        y: o,
        placement: i,
        middlewareData: s
      } = n, d = await ma(n, e);
      return i === ((t = s.offset) == null ? void 0 : t.placement) && (a = s.arrow) != null && a.alignmentOffset ? {} : {
        x: r + d.x,
        y: o + d.y,
        data: {
          ...d,
          placement: i
        }
      };
    }
  };
}, ba = function(e) {
  return e === void 0 && (e = {}), {
    name: "shift",
    options: e,
    async fn(n) {
      const {
        x: t,
        y: a,
        placement: r
      } = n, {
        mainAxis: o = !0,
        crossAxis: i = !1,
        limiter: s = {
          fn: (f) => {
            let {
              x: b,
              y: w
            } = f;
            return {
              x: b,
              y: w
            };
          }
        },
        ...d
      } = De(e, n), c = {
        x: t,
        y: a
      }, l = await Mt(n, d), u = Q(re(r)), p = an(u);
      let h = c[p], g = c[u];
      if (o) {
        const f = p === "y" ? "top" : "left", b = p === "y" ? "bottom" : "right", w = h + l[f], M = h - l[b];
        h = ht(w, h, M);
      }
      if (i) {
        const f = u === "y" ? "top" : "left", b = u === "y" ? "bottom" : "right", w = g + l[f], M = g - l[b];
        g = ht(w, g, M);
      }
      const m = s.fn({
        ...n,
        [p]: h,
        [u]: g
      });
      return {
        ...m,
        data: {
          x: m.x - t,
          y: m.y - a,
          enabled: {
            [p]: o,
            [u]: i
          }
        }
      };
    }
  };
}, va = function(e) {
  return e === void 0 && (e = {}), {
    name: "size",
    options: e,
    async fn(n) {
      var t, a;
      const {
        placement: r,
        rects: o,
        platform: i,
        elements: s
      } = n, {
        apply: d = () => {
        },
        ...c
      } = De(e, n), l = await Mt(n, c), u = re(r), p = xe(r), h = Q(r) === "y", {
        width: g,
        height: m
      } = o.floating;
      let f, b;
      u === "top" || u === "bottom" ? (f = u, b = p === (await (i.isRTL == null ? void 0 : i.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (b = u, f = p === "end" ? "top" : "bottom");
      const w = m - l.top - l.bottom, M = g - l.left - l.right, S = ae(m - l[f], w), _ = ae(g - l[b], M), x = !n.middlewareData.shift;
      let I = S, L = _;
      if ((t = n.middlewareData.shift) != null && t.enabled.x && (L = M), (a = n.middlewareData.shift) != null && a.enabled.y && (I = w), x && !p) {
        const D = O(l.left, 0), C = O(l.right, 0), E = O(l.top, 0), T = O(l.bottom, 0);
        h ? L = g - 2 * (D !== 0 || C !== 0 ? D + C : O(l.left, l.right)) : I = m - 2 * (E !== 0 || T !== 0 ? E + T : O(l.top, l.bottom));
      }
      await d({
        ...n,
        availableWidth: L,
        availableHeight: I
      });
      const y = await i.getDimensions(s.floating);
      return g !== y.width || m !== y.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ge() {
  return typeof window < "u";
}
function Se(e) {
  return on(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function F(e) {
  var n;
  return (e == null || (n = e.ownerDocument) == null ? void 0 : n.defaultView) || window;
}
function G(e) {
  var n;
  return (n = (on(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : n.documentElement;
}
function on(e) {
  return Ge() ? e instanceof Node || e instanceof F(e).Node : !1;
}
function U(e) {
  return Ge() ? e instanceof Element || e instanceof F(e).Element : !1;
}
function K(e) {
  return Ge() ? e instanceof HTMLElement || e instanceof F(e).HTMLElement : !1;
}
function qt(e) {
  return !Ge() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof F(e).ShadowRoot;
}
const ya = /* @__PURE__ */ new Set(["inline", "contents"]);
function Le(e) {
  const {
    overflow: n,
    overflowX: t,
    overflowY: a,
    display: r
  } = q(e);
  return /auto|scroll|overlay|hidden|clip/.test(n + a + t) && !ya.has(r);
}
const _a = /* @__PURE__ */ new Set(["table", "td", "th"]);
function wa(e) {
  return _a.has(Se(e));
}
const Da = [":popover-open", ":modal"];
function Xe(e) {
  return Da.some((n) => {
    try {
      return e.matches(n);
    } catch {
      return !1;
    }
  });
}
const xa = ["transform", "translate", "scale", "rotate", "perspective"], Sa = ["transform", "translate", "scale", "rotate", "perspective", "filter"], Ma = ["paint", "layout", "strict", "content"];
function Ct(e) {
  const n = Et(), t = U(e) ? q(e) : e;
  return xa.some((a) => t[a] ? t[a] !== "none" : !1) || (t.containerType ? t.containerType !== "normal" : !1) || !n && (t.backdropFilter ? t.backdropFilter !== "none" : !1) || !n && (t.filter ? t.filter !== "none" : !1) || Sa.some((a) => (t.willChange || "").includes(a)) || Ma.some((a) => (t.contain || "").includes(a));
}
function Ca(e) {
  let n = oe(e);
  for (; K(n) && !be(n); ) {
    if (Ct(n))
      return n;
    if (Xe(n))
      return null;
    n = oe(n);
  }
  return null;
}
function Et() {
  return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none");
}
const Ea = /* @__PURE__ */ new Set(["html", "body", "#document"]);
function be(e) {
  return Ea.has(Se(e));
}
function q(e) {
  return F(e).getComputedStyle(e);
}
function Je(e) {
  return U(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function oe(e) {
  if (Se(e) === "html")
    return e;
  const n = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    qt(e) && e.host || // Fallback.
    G(e)
  );
  return qt(n) ? n.host : n;
}
function sn(e) {
  const n = oe(e);
  return be(n) ? e.ownerDocument ? e.ownerDocument.body : e.body : K(n) && Le(n) ? n : sn(n);
}
function Te(e, n, t) {
  var a;
  n === void 0 && (n = []), t === void 0 && (t = !0);
  const r = sn(e), o = r === ((a = e.ownerDocument) == null ? void 0 : a.body), i = F(r);
  if (o) {
    const s = mt(i);
    return n.concat(i, i.visualViewport || [], Le(r) ? r : [], s && t ? Te(s) : []);
  }
  return n.concat(r, Te(r, [], t));
}
function mt(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function dn(e) {
  const n = q(e);
  let t = parseFloat(n.width) || 0, a = parseFloat(n.height) || 0;
  const r = K(e), o = r ? e.offsetWidth : t, i = r ? e.offsetHeight : a, s = Be(t) !== o || Be(a) !== i;
  return s && (t = o, a = i), {
    width: t,
    height: a,
    $: s
  };
}
function At(e) {
  return U(e) ? e : e.contextElement;
}
function me(e) {
  const n = At(e);
  if (!K(n))
    return W(1);
  const t = n.getBoundingClientRect(), {
    width: a,
    height: r,
    $: o
  } = dn(n);
  let i = (o ? Be(t.width) : t.width) / a, s = (o ? Be(t.height) : t.height) / r;
  return (!i || !Number.isFinite(i)) && (i = 1), (!s || !Number.isFinite(s)) && (s = 1), {
    x: i,
    y: s
  };
}
const Aa = /* @__PURE__ */ W(0);
function ln(e) {
  const n = F(e);
  return !Et() || !n.visualViewport ? Aa : {
    x: n.visualViewport.offsetLeft,
    y: n.visualViewport.offsetTop
  };
}
function Ia(e, n, t) {
  return n === void 0 && (n = !1), !t || n && t !== F(e) ? !1 : n;
}
function pe(e, n, t, a) {
  n === void 0 && (n = !1), t === void 0 && (t = !1);
  const r = e.getBoundingClientRect(), o = At(e);
  let i = W(1);
  n && (a ? U(a) && (i = me(a)) : i = me(e));
  const s = Ia(o, t, a) ? ln(o) : W(0);
  let d = (r.left + s.x) / i.x, c = (r.top + s.y) / i.y, l = r.width / i.x, u = r.height / i.y;
  if (o) {
    const p = F(o), h = a && U(a) ? F(a) : a;
    let g = p, m = mt(g);
    for (; m && a && h !== g; ) {
      const f = me(m), b = m.getBoundingClientRect(), w = q(m), M = b.left + (m.clientLeft + parseFloat(w.paddingLeft)) * f.x, S = b.top + (m.clientTop + parseFloat(w.paddingTop)) * f.y;
      d *= f.x, c *= f.y, l *= f.x, u *= f.y, d += M, c += S, g = F(m), m = mt(g);
    }
  }
  return Ue({
    width: l,
    height: u,
    x: d,
    y: c
  });
}
function Qe(e, n) {
  const t = Je(e).scrollLeft;
  return n ? n.left + t : pe(G(e)).left + t;
}
function cn(e, n) {
  const t = e.getBoundingClientRect(), a = t.left + n.scrollLeft - Qe(e, t), r = t.top + n.scrollTop;
  return {
    x: a,
    y: r
  };
}
function Ta(e) {
  let {
    elements: n,
    rect: t,
    offsetParent: a,
    strategy: r
  } = e;
  const o = r === "fixed", i = G(a), s = n ? Xe(n.floating) : !1;
  if (a === i || s && o)
    return t;
  let d = {
    scrollLeft: 0,
    scrollTop: 0
  }, c = W(1);
  const l = W(0), u = K(a);
  if ((u || !u && !o) && ((Se(a) !== "body" || Le(i)) && (d = Je(a)), K(a))) {
    const h = pe(a);
    c = me(a), l.x = h.x + a.clientLeft, l.y = h.y + a.clientTop;
  }
  const p = i && !u && !o ? cn(i, d) : W(0);
  return {
    width: t.width * c.x,
    height: t.height * c.y,
    x: t.x * c.x - d.scrollLeft * c.x + l.x + p.x,
    y: t.y * c.y - d.scrollTop * c.y + l.y + p.y
  };
}
function Ra(e) {
  return Array.from(e.getClientRects());
}
function La(e) {
  const n = G(e), t = Je(e), a = e.ownerDocument.body, r = O(n.scrollWidth, n.clientWidth, a.scrollWidth, a.clientWidth), o = O(n.scrollHeight, n.clientHeight, a.scrollHeight, a.clientHeight);
  let i = -t.scrollLeft + Qe(e);
  const s = -t.scrollTop;
  return q(a).direction === "rtl" && (i += O(n.clientWidth, a.clientWidth) - r), {
    width: r,
    height: o,
    x: i,
    y: s
  };
}
const Vt = 25;
function $a(e, n) {
  const t = F(e), a = G(e), r = t.visualViewport;
  let o = a.clientWidth, i = a.clientHeight, s = 0, d = 0;
  if (r) {
    o = r.width, i = r.height;
    const l = Et();
    (!l || l && n === "fixed") && (s = r.offsetLeft, d = r.offsetTop);
  }
  const c = Qe(a);
  if (c <= 0) {
    const l = a.ownerDocument, u = l.body, p = getComputedStyle(u), h = l.compatMode === "CSS1Compat" && parseFloat(p.marginLeft) + parseFloat(p.marginRight) || 0, g = Math.abs(a.clientWidth - u.clientWidth - h);
    g <= Vt && (o -= g);
  } else c <= Vt && (o += c);
  return {
    width: o,
    height: i,
    x: s,
    y: d
  };
}
const za = /* @__PURE__ */ new Set(["absolute", "fixed"]);
function ka(e, n) {
  const t = pe(e, !0, n === "fixed"), a = t.top + e.clientTop, r = t.left + e.clientLeft, o = K(e) ? me(e) : W(1), i = e.clientWidth * o.x, s = e.clientHeight * o.y, d = r * o.x, c = a * o.y;
  return {
    width: i,
    height: s,
    x: d,
    y: c
  };
}
function jt(e, n, t) {
  let a;
  if (n === "viewport")
    a = $a(e, t);
  else if (n === "document")
    a = La(G(e));
  else if (U(n))
    a = ka(n, t);
  else {
    const r = ln(e);
    a = {
      x: n.x - r.x,
      y: n.y - r.y,
      width: n.width,
      height: n.height
    };
  }
  return Ue(a);
}
function pn(e, n) {
  const t = oe(e);
  return t === n || !U(t) || be(t) ? !1 : q(t).position === "fixed" || pn(t, n);
}
function Na(e, n) {
  const t = n.get(e);
  if (t)
    return t;
  let a = Te(e, [], !1).filter((s) => U(s) && Se(s) !== "body"), r = null;
  const o = q(e).position === "fixed";
  let i = o ? oe(e) : e;
  for (; U(i) && !be(i); ) {
    const s = q(i), d = Ct(i);
    !d && s.position === "fixed" && (r = null), (o ? !d && !r : !d && s.position === "static" && !!r && za.has(r.position) || Le(i) && !d && pn(e, i)) ? a = a.filter((l) => l !== i) : r = s, i = oe(i);
  }
  return n.set(e, a), a;
}
function Pa(e) {
  let {
    element: n,
    boundary: t,
    rootBoundary: a,
    strategy: r
  } = e;
  const i = [...t === "clippingAncestors" ? Xe(n) ? [] : Na(n, this._c) : [].concat(t), a], s = i[0], d = i.reduce((c, l) => {
    const u = jt(n, l, r);
    return c.top = O(u.top, c.top), c.right = ae(u.right, c.right), c.bottom = ae(u.bottom, c.bottom), c.left = O(u.left, c.left), c;
  }, jt(n, s, r));
  return {
    width: d.right - d.left,
    height: d.bottom - d.top,
    x: d.left,
    y: d.top
  };
}
function Ha(e) {
  const {
    width: n,
    height: t
  } = dn(e);
  return {
    width: n,
    height: t
  };
}
function Oa(e, n, t) {
  const a = K(n), r = G(n), o = t === "fixed", i = pe(e, !0, o, n);
  let s = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const d = W(0);
  function c() {
    d.x = Qe(r);
  }
  if (a || !a && !o)
    if ((Se(n) !== "body" || Le(r)) && (s = Je(n)), a) {
      const h = pe(n, !0, o, n);
      d.x = h.x + n.clientLeft, d.y = h.y + n.clientTop;
    } else r && c();
  o && !a && r && c();
  const l = r && !a && !o ? cn(r, s) : W(0), u = i.left + s.scrollLeft - d.x - l.x, p = i.top + s.scrollTop - d.y - l.y;
  return {
    x: u,
    y: p,
    width: i.width,
    height: i.height
  };
}
function ot(e) {
  return q(e).position === "static";
}
function Wt(e, n) {
  if (!K(e) || q(e).position === "fixed")
    return null;
  if (n)
    return n(e);
  let t = e.offsetParent;
  return G(e) === t && (t = t.ownerDocument.body), t;
}
function un(e, n) {
  const t = F(e);
  if (Xe(e))
    return t;
  if (!K(e)) {
    let r = oe(e);
    for (; r && !be(r); ) {
      if (U(r) && !ot(r))
        return r;
      r = oe(r);
    }
    return t;
  }
  let a = Wt(e, n);
  for (; a && wa(a) && ot(a); )
    a = Wt(a, n);
  return a && be(a) && ot(a) && !Ct(a) ? t : a || Ca(e) || t;
}
const Fa = async function(e) {
  const n = this.getOffsetParent || un, t = this.getDimensions, a = await t(e.floating);
  return {
    reference: Oa(e.reference, await n(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: a.width,
      height: a.height
    }
  };
};
function Ba(e) {
  return q(e).direction === "rtl";
}
const It = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Ta,
  getDocumentElement: G,
  getClippingRect: Pa,
  getOffsetParent: un,
  getElementRects: Fa,
  getClientRects: Ra,
  getDimensions: Ha,
  getScale: me,
  isElement: U,
  isRTL: Ba
};
function hn(e, n) {
  return e.x === n.x && e.y === n.y && e.width === n.width && e.height === n.height;
}
function Ya(e, n) {
  let t = null, a;
  const r = G(e);
  function o() {
    var s;
    clearTimeout(a), (s = t) == null || s.disconnect(), t = null;
  }
  function i(s, d) {
    s === void 0 && (s = !1), d === void 0 && (d = 1), o();
    const c = e.getBoundingClientRect(), {
      left: l,
      top: u,
      width: p,
      height: h
    } = c;
    if (s || n(), !p || !h)
      return;
    const g = ke(u), m = ke(r.clientWidth - (l + p)), f = ke(r.clientHeight - (u + h)), b = ke(l), M = {
      rootMargin: -g + "px " + -m + "px " + -f + "px " + -b + "px",
      threshold: O(0, ae(1, d)) || 1
    };
    let S = !0;
    function _(x) {
      const I = x[0].intersectionRatio;
      if (I !== d) {
        if (!S)
          return i();
        I ? i(!1, I) : a = setTimeout(() => {
          i(!1, 1e-7);
        }, 1e3);
      }
      I === 1 && !hn(c, e.getBoundingClientRect()) && i(), S = !1;
    }
    try {
      t = new IntersectionObserver(_, {
        ...M,
        // Handle <iframe>s
        root: r.ownerDocument
      });
    } catch {
      t = new IntersectionObserver(_, M);
    }
    t.observe(e);
  }
  return i(!0), o;
}
function gn(e, n, t, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: r = !0,
    ancestorResize: o = !0,
    elementResize: i = typeof ResizeObserver == "function",
    layoutShift: s = typeof IntersectionObserver == "function",
    animationFrame: d = !1
  } = a, c = At(e), l = r || o ? [...c ? Te(c) : [], ...Te(n)] : [];
  l.forEach((b) => {
    r && b.addEventListener("scroll", t, {
      passive: !0
    }), o && b.addEventListener("resize", t);
  });
  const u = c && s ? Ya(c, t) : null;
  let p = -1, h = null;
  i && (h = new ResizeObserver((b) => {
    let [w] = b;
    w && w.target === c && h && (h.unobserve(n), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
      var M;
      (M = h) == null || M.observe(n);
    })), t();
  }), c && !d && h.observe(c), h.observe(n));
  let g, m = d ? pe(e) : null;
  d && f();
  function f() {
    const b = pe(e);
    m && !hn(m, b) && t(), m = b, g = requestAnimationFrame(f);
  }
  return t(), () => {
    var b;
    l.forEach((w) => {
      r && w.removeEventListener("scroll", t), o && w.removeEventListener("resize", t);
    }), u == null || u(), (b = h) == null || b.disconnect(), h = null, d && cancelAnimationFrame(g);
  };
}
const Tt = fa, Rt = ba, Lt = ha, Ua = va, qa = ua, $t = (e, n, t) => {
  const a = /* @__PURE__ */ new Map(), r = {
    platform: It,
    ...t
  }, o = {
    ...r.platform,
    _c: a
  };
  return pa(e, n, {
    ...r,
    platform: o
  });
};
async function mn(e, n) {
  if (!e.options.beforeDateSelectCallback)
    return { isValid: !0 };
  try {
    e.isValidating = !0, _e(e);
    let t;
    if (n instanceof Date)
      t = { picker: e, mode: e.options.selectionMode, date: n };
    else {
      t = { picker: e, mode: e.options.selectionMode, range: n };
      const i = e.options.disabledDatesHandling;
      (i === "split" || i === "individual") && (t.enabledDates = e.getEnabledDatesInRange(n.start, n.end), i === "split" && (t.subRanges = e.splitRangeByDisabled(n.start, n.end)));
    }
    const a = await Promise.resolve(e.options.beforeDateSelectCallback(t));
    Z(e), e.isValidating = !1;
    const o = !(n instanceof Date) && Array.isArray(a.adjustedRanges) && a.adjustedRanges.length > 0;
    switch (a.action) {
      case "accept":
        return ee(e), o ? { isValid: !0, adjustedRanges: a.adjustedRanges } : { isValid: !0 };
      case "adjust":
        return o ? (a.message && Ie(e, a.message, "info"), { isValid: !0, adjustedRanges: a.adjustedRanges, message: a.message }) : n instanceof Date && a.adjustedDate ? (a.message && Ie(e, a.message, "info"), { isValid: !0, adjustedDate: a.adjustedDate, message: a.message }) : typeof n == "object" && "start" in n && a.adjustedStartDate && a.adjustedEndDate ? (a.message && Ie(e, a.message, "info"), {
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
    return Z(e), e.isValidating = !1, Y.error("beforeDateSelectCallback error:", t), { isValid: !1, message: "Validation error occurred" };
  }
}
function ft(e) {
  e.summaryOverride = null, e.renderCalendar(), e.updateSummary();
}
function te(e, n) {
  e.input && !e.requiresApplyButton() && (e.input.value = n);
}
function Kt(e, n) {
  var t;
  for (let a = 0; a < e._monthDates.length; a++) {
    const r = e._monthDates[a];
    if (n.getFullYear() !== r.getFullYear() || n.getMonth() !== r.getMonth())
      continue;
    e.activeMonthIndex = a;
    const o = e.calendar.querySelector(
      `.drp__days[data-month-index="${a}"]`
    );
    if (!o) return;
    const i = o.querySelectorAll(
      ".drp__day:not(.drp__day--other-month)"
    ), s = Array.from(i).findIndex((d) => {
      const c = d.dataset.date;
      if (!c) return !1;
      const [l, u, p] = c.split("-").map(Number), h = new Date(l, u - 1, p);
      return e.isSameDay(h, n);
    });
    if (s === -1) return;
    e.focusedDayIndex = s, i.forEach((d) => d.classList.remove("drp__day--focused")), (t = i[s]) == null || t.classList.add("drp__day--focused");
    return;
  }
}
function zt(e, n, t, a) {
  return n.adjustedRanges && n.adjustedRanges.length > 0 ? (e._selectedRanges = n.adjustedRanges.map((r) => ({
    start: new Date(r.start),
    end: new Date(r.end)
  })), e._selectedStartDate = new Date(e._selectedRanges[0].start), e._selectedEndDate = new Date(e._selectedRanges[e._selectedRanges.length - 1].end)) : (e._selectedRanges = [], e._selectedStartDate = n.adjustedStart || t, e._selectedEndDate = n.adjustedEnd || a), e.invalidRangeStart = null, e.invalidRangeEnd = null, e._selectedRanges.length > 0 ? e.selectedRanges : { start: e._selectedStartDate, end: e._selectedEndDate };
}
function Ze(e) {
  return e._selectedRanges.length > 0 ? e._selectedRanges.map((n) => `${e.formatDate(n.start)} - ${e.formatDate(n.end)}`).join(", ") : `${e.formatDate(e._selectedStartDate)} - ${e.formatDate(e._selectedEndDate)}`;
}
function Va(e) {
  const n = e.options.selectionMode;
  if (e.options.pickerMode === "time") {
    const t = e._selectedTime;
    return t && (t.hour !== null || t.minute !== null || t.second !== null) ? e.formatTime(t) : null;
  }
  if (n === "range" && e._selectedStartDate && e._selectedEndDate)
    return Ze(e);
  if (n === "single" && e._selectedDate)
    return e.formatDate(e._selectedDate);
  if (n === "multiple") {
    const t = e._selectedDates.length + e._selectedRanges.length;
    return t > 0 ? `${t} selection(s)` : "";
  }
  return null;
}
async function kt(e, n, t) {
  if (le.debug(" validateRangeAsync called - mode:", e.options.disabledDatesHandling, "start:", n, "end:", t), e.options.disabledDatesHandling === "prevent") {
    if (le.debug(" Checking PREVENT mode"), e.hasDisabledDatesInRange(n, t))
      return le.debug(" PREVENT mode - range contains disabled dates"), { isValid: !1, message: "Range contains disabled dates" };
  } else if (e.options.disabledDatesHandling === "block" && (le.debug(" Checking BLOCK mode"), e.hasDisabledDatesInRange(n, t))) {
    le.debug(" BLOCK mode - range contains disabled dates, adjusting");
    const r = e.findLastEnabledBeforeGap(n, t);
    return le.debug(" BLOCK mode - adjusted end:", r), { isValid: !0, adjustedStart: n, adjustedEnd: r };
  }
  const a = await mn(e, { start: n, end: t });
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
async function ja(e, n) {
  if (n.classList.contains("drp__day--disabled")) return;
  if (!n.dataset || !n.dataset.date) {
    Y.warn("selectDay() - called with invalid element:", n);
    return;
  }
  const [t, a, r] = n.dataset.date.split("-").map(Number), o = new Date(t, a - 1, r);
  let i = null;
  n.classList.contains("drp__day--other-month");
  const s = n.closest(".drp__days");
  if (s && s instanceof HTMLElement) {
    e.activeMonthIndex = parseInt(s.dataset.monthIndex || "0") || 0, he.debug(`Col${e.activeMonthIndex} selectDay - activeMonthIndex:`, e.activeMonthIndex);
    const d = s.querySelectorAll(".drp__day:not(.drp__day--other-month)");
    e.focusedDayIndex = Array.from(d).indexOf(n), he.debug(`Col${e.activeMonthIndex} selectDay - set focusedDayIndex to:`, e.focusedDayIndex);
  }
  if (e.options.selectionMode === "single") {
    const d = await mn(e, o);
    if (!d.isValid) {
      he.debug("Single mode selection prevented by beforeDateSelectCallback");
      return;
    }
    d.message || ee(e);
    const c = d.adjustedDate || o;
    d.adjustedDate && !e.isSameDay(o, c) && (i = c), e._selectedDate = c, te(e, e.formatDate(c));
    const l = e.options.pickerMode === "datetime" ? e.selectedDatetime : c;
    e.requiresApplyButton() ? e.pendingSelection = l : e.options.onSelect && e.options.onSelect(l), e.options.positioningMode !== "inline" && e.shouldAutoClose() && e.hide();
  } else if (e.options.selectionMode === "multiple") {
    const d = `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`, c = e._selectedDates.findIndex((u) => `${u.getFullYear()}-${String(u.getMonth() + 1).padStart(2, "0")}-${String(u.getDate()).padStart(2, "0")}` === d);
    c !== -1 ? e._selectedDates.splice(c, 1) : e._selectedDates.push(new Date(o));
    const l = e._selectedDates.length + e._selectedRanges.length;
    te(e, l > 0 ? `${l} selection(s)` : ""), e._selectedRanges.length > 0 && e._selectedDates.length > 0 ? e.pendingSelection = [...e._selectedRanges, ...e._selectedDates] : e._selectedRanges.length > 0 ? e.pendingSelection = e._selectedRanges : e.pendingSelection = e._selectedDates;
  } else if (!e._selectedStartDate || e._selectedEndDate)
    e.invalidRangeStart = null, e.invalidRangeEnd = null, e._selectedRanges = [], e._selectedStartDate = o, e._selectedEndDate = null, te(e, `${e.formatDate(e._selectedStartDate)} - ...`);
  else {
    let d = e._selectedStartDate, c = o;
    o < e._selectedStartDate && (c = e._selectedStartDate, d = o), he.debug(" selectDay - calling validateRangeAsync with:", d, c);
    const l = await kt(e, d, c);
    if (he.debug(" selectDay - validation result:", l), !l.isValid) {
      l.message && Y.warn("selectDay() - range validation failed:", l.message), l.showInvalidRange && l.invalidStart && l.invalidEnd && (e.invalidRangeStart = l.invalidStart, e.invalidRangeEnd = l.invalidEnd, e._selectedStartDate = null, e._selectedEndDate = null), ft(e);
      return;
    }
    const u = zt(e, l, d, c);
    l.message || ee(e), te(e, Ze(e)), e.requiresApplyButton() ? e.pendingSelection = u : e.options.onSelect && e.options.onSelect(u), e.options.positioningMode === "floating" && e.shouldAutoClose() && e.hide();
  }
  ft(e), i && Kt(e, i), e.options.selectionMode === "range" && e._selectedEndDate && Kt(e, e._selectedEndDate);
}
function Wa(e) {
  if (e.options.pickerMode === "time") return;
  e._monthDates[e.activeMonthIndex] = /* @__PURE__ */ new Date();
  const n = /* @__PURE__ */ new Date();
  e._selectedDate = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  const t = e.options.pickerMode === "datetime" ? e.selectedDatetime : e._selectedDate;
  te(e, e.formatDate(e._selectedDate)), e.requiresApplyButton() ? e.pendingSelection = t : e.options.onSelect && e.options.onSelect(t), e.renderCalendar(), e.options.positioningMode !== "inline" && e.shouldAutoClose() && e.hide();
}
function Ka(e) {
  e._selectedDate = null, e._selectedStartDate = null, e._selectedEndDate = null, e._selectedRanges = [], e._selectedDates = [], e.pendingSelection = null, e._selectedTime = null, e.dragPreviewStart = null, e.dragPreviewEnd = null, e.hoverPreviewEnd = null, e.invalidRangeStart = null, e.invalidRangeEnd = null, e.focusedDayIndex = null, ee(e), e.input && (e.input.value = ""), ft(e);
}
function et(e) {
  return e._selectedTime || (e._selectedTime = { hour: null, minute: null, second: null, ampm: null }), e._selectedTime;
}
function $e(e) {
  const n = e.options.pickerMode;
  let t;
  n === "time" ? t = e.formatTime(e._selectedTime) : n === "datetime" && e._selectedDate ? t = e.formatDate(e._selectedDate) : t = e.formatTime(e._selectedTime), te(e, t);
  const a = e.selectedDatetime;
  e.requiresApplyButton() ? e.pendingSelection = a : e.options.onSelect && e.options.onSelect(a), e.renderCalendar();
}
function ve(e, n, t) {
  const a = et(e);
  let r = n;
  if (t) {
    const o = a.ampm === "pm" || a.ampm === null && (a.hour ?? 0) >= 12;
    n === 12 ? r = o ? 12 : 0 : r = o ? n + 12 : n, a.ampm = r >= 12 ? "pm" : "am";
  }
  a.hour = r, $e(e);
}
function tt(e, n) {
  const t = et(e);
  t.minute = n, $e(e);
}
function Nt(e, n) {
  const t = et(e);
  t.second = n, $e(e);
}
function fn(e, n) {
  const t = et(e);
  if (t.hour !== null) {
    const a = t.hour >= 12;
    n === "pm" && !a ? t.hour += 12 : n === "am" && a && (t.hour -= 12);
  }
  t.ampm = n, $e(e);
}
function Ga(e, n, t) {
  ve(e, n, t), e.clockStep = "minutes", e.renderCalendar();
}
function Xa(e, n) {
  const t = e.options.timeStep || 1, a = Math.round(n / t) * t % 60;
  tt(e, a);
}
function Ja(e, n) {
  e.clockStep = n, e.renderCalendar();
}
function Qa(e, n) {
  const t = n.closest(".drp__wheel-column");
  if (!t) return;
  const a = n.closest("[data-wheel-value]");
  if (!a) return;
  const r = t.dataset.wheelList, o = a.offsetHeight || 36, i = a.offsetTop - (t.clientHeight - o) / 2;
  e.wheelScrollLock = !0, t.scrollTo({ top: Math.max(0, i), behavior: "smooth" }), window.setTimeout(() => {
    e.wheelScrollLock = !1, r && bn(e, t, r);
  }, 220);
}
function bn(e, n, t) {
  var h;
  const a = Array.from(n.querySelectorAll("[data-wheel-value]"));
  if (a.length === 0) return;
  const r = a[0].offsetHeight || 36, o = a[0].offsetTop, i = n.scrollTop + n.clientHeight / 2, s = (i - o - r / 2) / r, d = Math.max(0, Math.min(a.length - 1, Math.round(s)));
  console.log("[wheel] commit", {
    listKey: t,
    scrollTop: n.scrollTop,
    clientHeight: n.clientHeight,
    firstItemTop: o,
    firstItemOffsetHeight: a[0].offsetHeight,
    itemH: r,
    itemCount: a.length,
    centerOffset: i,
    rawIdx: s.toFixed(4),
    idx: d,
    centeredValue: (h = a[d]) == null ? void 0 : h.dataset.wheelValue
  });
  const c = a[d].dataset.wheelValue;
  if (c === void 0) return;
  if (t === "ampm") {
    (c === "am" || c === "pm") && fn(e, c);
    return;
  }
  const l = parseInt(c, 10);
  if (isNaN(l)) return;
  const u = e.options.hourCycle === "h12", p = e._selectedTime || { hour: null, minute: null, second: null };
  if (t === "hours")
    if (u) {
      if ((p.hour !== null ? e.toDisplayHour(p.hour) : -1) === l) return;
      ve(e, l, !0);
    } else {
      if (p.hour === l) return;
      ve(e, l, !1);
    }
  else if (t === "minutes") {
    if (p.minute === l) return;
    tt(e, l);
  } else if (t === "seconds") {
    if (p.second === l) return;
    Nt(e, l);
  }
}
function Za(e, n) {
  const t = n.dataset.compactField;
  if (!t || n.isContentEditable) return;
  const a = n.textContent || "";
  let r = !1;
  n.contentEditable = "true", n.focus();
  const o = document.createRange();
  o.selectNodeContents(n);
  const i = window.getSelection();
  i && (i.removeAllRanges(), i.addRange(o));
  const s = () => {
    n.contentEditable = "false", n.removeEventListener("blur", p), n.removeEventListener("keydown", h), n.removeEventListener("input", u);
  }, d = () => {
    const g = n.closest(".drp__compact-row");
    if (!g) return null;
    const m = Array.from(g.querySelectorAll("[data-compact-field]")), f = m.indexOf(n);
    return f >= 0 && f + 1 < m.length ? m[f + 1] : null;
  }, c = e.options.hourCycle === "h12", l = t === "hours" ? c ? 12 : 23 : 59, u = () => {
    const g = (n.textContent || "").replace(/\D/g, "");
    if (g.length === 0) return;
    const m = parseInt(g, 10);
    if (isNaN(m) || !(g.length >= 2 || g.length === 1 && m * 10 > l)) return;
    const b = d();
    b ? b.focus() : n.blur();
  }, p = () => {
    if (r) {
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
    const b = e.options.timeStep || 1;
    t === "hours" ? c ? (f = Math.max(1, Math.min(12, f)), ve(e, f, !0)) : (f = Math.max(0, Math.min(23, f)), ve(e, f, !1)) : t === "minutes" ? (f = Math.max(0, Math.min(59, f)), f = Math.round(f / b) * b % 60, tt(e, f)) : t === "seconds" && (f = Math.max(0, Math.min(59, f)), f = Math.round(f / b) * b % 60, Nt(e, f));
  }, h = (g) => {
    if (g.key === "Enter")
      g.preventDefault(), n.blur();
    else if (g.key === "Escape")
      g.preventDefault(), n.textContent = a, r = !0, n.blur();
    else {
      if (g.key === "Tab")
        return;
      if (g.key === "ArrowUp" || g.key === "ArrowDown") {
        g.preventDefault();
        const m = g.key === "ArrowUp" ? 1 : -1, f = t === "hours" ? 1 : e.options.timeStep || 1, w = (parseInt((n.textContent || "").replace(/\D/g, ""), 10) || 0) + m * f;
        n.textContent = String(w);
        const M = document.createRange();
        M.selectNodeContents(n);
        const S = window.getSelection();
        S && (S.removeAllRanges(), S.addRange(M));
      } else if (g.key.length === 1) {
        if (!/^\d$/.test(g.key)) {
          g.preventDefault();
          return;
        }
        const m = window.getSelection(), f = !!(m && m.toString().length > 0 && m.anchorNode && n.contains(m.anchorNode)), b = (n.textContent || "").length;
        !f && b >= 2 && g.preventDefault();
      }
    }
  };
  n.addEventListener("blur", p), n.addEventListener("keydown", h), n.addEventListener("input", u);
}
function er(e) {
  const n = /* @__PURE__ */ new Date();
  e.options.pickerMode === "datetime" && (e._selectedDate = new Date(n.getFullYear(), n.getMonth(), n.getDate()), e._monthDates && e._monthDates.length > 0 && (e._monthDates[e.activeMonthIndex || 0] = new Date(n.getFullYear(), n.getMonth(), 1))), e._selectedTime = {
    hour: n.getHours(),
    minute: n.getMinutes(),
    second: n.getSeconds(),
    ampm: n.getHours() >= 12 ? "pm" : "am"
  }, $e(e);
}
function tr(e) {
  if (e.summaryOverride = null, e.input) {
    const n = Va(e);
    n !== null && (e.input.value = n);
  }
  e.pendingSelection && (e.options.onSelect && e.options.onSelect(e.pendingSelection), e.pendingSelection = null), e.options.selectionMode === "range" ? (e.committedStartDate = e._selectedStartDate, e.committedEndDate = e._selectedEndDate, e.committedRanges = e._selectedRanges.map((n) => ({
    start: new Date(n.start),
    end: new Date(n.end)
  }))) : e.options.selectionMode === "single" && (e.committedDate = e._selectedDate), e.options.pickerMode !== "date" && (e.committedTime = e._selectedTime ? { ...e._selectedTime } : null), e.options.positioningMode !== "inline" && e.hide();
}
function nr(e) {
  e.options.selectionMode === "range" && e.calendar.querySelectorAll(".drp__day:not(.drp__day--disabled)").forEach((t) => {
    t.addEventListener("mousedown", (a) => {
      if (e.isAspectLocked("selection")) return;
      const r = a, o = t, i = r.clientX, s = r.clientY, d = 5;
      let c = !1, l = !1;
      const u = o.classList.contains("drp__day--range-start"), p = o.classList.contains("drp__day--range-end");
      let h;
      u && e._selectedStartDate && e._selectedEndDate ? h = "start" : p && e._selectedStartDate && e._selectedEndDate ? h = "end" : h = "start";
      const g = (f) => {
        const b = Math.abs(f.clientX - i), w = Math.abs(f.clientY - s);
        !c && (b > d || w > d) && (c = !0), c && !l && (l = !0, vn(e, r, h, o), document.removeEventListener("mousemove", g), document.removeEventListener("mouseup", m));
      }, m = () => {
        document.removeEventListener("mousemove", g), document.removeEventListener("mouseup", m);
      };
      document.addEventListener("mousemove", g), document.addEventListener("mouseup", m);
    });
  });
}
function vn(e, n, t, a) {
  n.preventDefault(), n.stopPropagation(), e.isDragging = !0, e.draggingType = t, e.invalidRangeStart = null, e.invalidRangeEnd = null, e._selectedRanges = [];
  const r = a, o = r.dataset.date;
  let i = null;
  if (o) {
    const [s, d, c] = o.split("-").map(Number);
    i = new Date(s, d - 1, c);
  }
  !e._selectedStartDate && !e._selectedEndDate ? i && (e.originalStartDate = i, e.originalEndDate = null, e.draggingType = "end") : i && e._selectedStartDate && !e._selectedEndDate ? i.getTime() === e._selectedStartDate.getTime() ? (e.originalStartDate = new Date(e._selectedStartDate), e.originalEndDate = null) : (e._selectedStartDate = null, e._selectedEndDate = null, e.focusedDayIndex = null, e.calendar.querySelectorAll(".drp__day--range-start, .drp__day--range-end, .drp__day--selected, .drp__day--focused").forEach((d) => {
    d.classList.remove("drp__day--range-start", "drp__day--range-end", "drp__day--selected", "drp__day--focused");
  }), e.originalStartDate = i, e.originalEndDate = null, e.draggingType = "end") : (e._selectedStartDate && (e.originalStartDate = new Date(e._selectedStartDate)), e._selectedEndDate && (e.originalEndDate = new Date(e._selectedEndDate))), e.hoverPreviewEnd && (e.hoverPreviewEnd = null, e.updateHoverPreview()), r.classList.add("drp__day--dragging"), ce.debug(`Started dragging ${t} date`), e.onDragMoveBound = (s) => yn(e, s), e.onDragEndBound = async (s) => await _n(e), document.addEventListener("mousemove", e.onDragMoveBound), document.addEventListener("mouseup", e.onDragEndBound), document.body.style.cursor = "grabbing";
}
function yn(e, n) {
  if (!e.isDragging) return;
  let t = null;
  e.containerElement instanceof ShadowRoot && "elementsFromPoint" in e.containerElement ? t = e.containerElement.elementsFromPoint(n.clientX, n.clientY)[0] || null : t = document.elementFromPoint(n.clientX, n.clientY);
  const a = t == null ? void 0 : t.closest(".drp__nav--prev"), r = t == null ? void 0 : t.closest(".drp__nav--next");
  if (a || r) {
    if (!e.navInterval) {
      const p = (a || r).closest(".drp__month");
      if (p && p instanceof HTMLElement) {
        const h = parseInt(p.dataset.monthIndex || "0"), g = !!a;
        g ? e.prevMonth(h) : e.nextMonth(h), e.navInterval = window.setInterval(() => {
          g ? e.prevMonth(h) : e.nextMonth(h);
        }, 1e3);
      }
    }
    return;
  } else
    e.navInterval && (clearInterval(e.navInterval), e.navInterval = null);
  const o = t;
  if (!o || !o.classList.contains("drp__day")) return;
  const i = o.dataset.date;
  if (!i) return;
  const [s, d, c] = i.split("-").map(Number);
  let l = new Date(s, d - 1, c);
  if (o.classList.contains("drp__day--disabled")) {
    const u = e.draggingType === "start" ? e.originalEndDate && l > e.originalEndDate ? "backward" : "forward" : e.originalStartDate && l < e.originalStartDate ? "forward" : "backward";
    l = qe(e, l, u);
  }
  if (e.draggingType === "start" && e.originalEndDate ? (e.dragPreviewStart = l, e.dragPreviewEnd = e.originalEndDate, e.dragPreviewStart > e.dragPreviewEnd && ([e.dragPreviewStart, e.dragPreviewEnd] = [e.dragPreviewEnd, e.dragPreviewStart], e.draggingType = "end")) : e.originalStartDate && (e.dragPreviewStart = e.originalStartDate, e.dragPreviewEnd = l, e.dragPreviewEnd < e.dragPreviewStart && ([e.dragPreviewStart, e.dragPreviewEnd] = [e.dragPreviewEnd, e.dragPreviewStart], e.draggingType = "start")), e.dragPreviewStart && e.dragPreviewEnd) {
    const u = e.options.disabledDatesHandling;
    if (ce.debug("onDragMove - mode:", u, "start:", e.dragPreviewStart, "end:", e.dragPreviewEnd), u === "prevent" && e.hasDisabledDatesInRange(e.dragPreviewStart, e.dragPreviewEnd)) {
      ce.debug("PREVENT mode - range contains disabled dates, blocking preview update");
      return;
    }
  }
  e.updateDragPreview();
}
async function _n(e, n) {
  if (!e.isDragging) return;
  ce.debug("Ended dragging, finalizing selection");
  let t = !1;
  if (e.dragPreviewStart && e.dragPreviewEnd) {
    let a = qe(e, e.dragPreviewStart, "forward"), r = qe(e, e.dragPreviewEnd, "backward");
    a > r && ([a, r] = [r, a]), ce.debug("onDragEnd - calling validateRangeAsync with:", a, r);
    const o = await kt(e, a, r);
    if (ce.debug("onDragEnd - validation result:", o), !o.isValid)
      o.message && Y.warn("onDragEnd() - drag validation failed:", o.message), o.showInvalidRange && o.invalidStart && o.invalidEnd && (e.invalidRangeStart = o.invalidStart, e.invalidRangeEnd = o.invalidEnd, e._selectedStartDate = null, e._selectedEndDate = null), t = !1;
    else {
      const i = zt(e, o, a, r);
      t = !0, o.message || ee(e), te(e, Ze(e)), e.requiresApplyButton() ? e.pendingSelection = i : e.options.onSelect && e.options.onSelect(i);
    }
  }
  if (e.isDragging = !1, e.draggingType = null, e.dragPreviewStart = null, e.dragPreviewEnd = null, e.calendar.querySelectorAll(".drp__day--dragging").forEach((a) => {
    a.classList.remove("drp__day--dragging");
  }), e.onDragMoveBound && document.removeEventListener("mousemove", e.onDragMoveBound), e.onDragEndBound && document.removeEventListener("mouseup", e.onDragEndBound), e.navInterval && (clearInterval(e.navInterval), e.navInterval = null), document.body.style.cursor = "", e.summaryOverride = null, e.renderCalendar(), e.updateSummary(), e._selectedEndDate) {
    const a = e._selectedEndDate;
    for (let r = 0; r < e._monthDates.length; r++) {
      const o = e._monthDates[r];
      if (a.getFullYear() === o.getFullYear() && a.getMonth() === o.getMonth()) {
        e.activeMonthIndex = r;
        const i = e.calendar.querySelector(`.drp__days[data-month-index="${r}"]`);
        if (i) {
          const s = i.querySelectorAll(".drp__day:not(.drp__day--other-month)"), d = Array.from(s).findIndex((c) => {
            const l = c.dataset.date;
            if (!l) return !1;
            const [u, p, h] = l.split("-").map(Number), g = new Date(u, p - 1, h);
            return e.isSameDay(g, a);
          });
          d !== -1 && (e.focusedDayIndex = d, s.forEach((c) => c.classList.remove("drp__day--focused")), s[d] && s[d].classList.add("drp__day--focused"));
        }
        break;
      }
    }
  }
  e.options.positioningMode !== "inline" && e.shouldAutoClose() && t && e.hide();
}
function qe(e, n, t = "forward") {
  let r = new Date(n);
  if (r.setHours(0, 0, 0, 0), !e.isDateDisabled(r))
    return r;
  const o = t === "forward" ? 1 : -1;
  for (let s = 1; s <= 60; s++) {
    const d = new Date(n);
    if (d.setDate(d.getDate() + s * o), d.setHours(0, 0, 0, 0), !e.isDateDisabled(d))
      return d;
  }
  const i = -o;
  for (let s = 1; s <= 60; s++) {
    const d = new Date(n);
    if (d.setDate(d.getDate() + s * i), d.setHours(0, 0, 0, 0), !e.isDateDisabled(d))
      return d;
  }
  return n;
}
function ar(e, n) {
  const t = n.target, a = t.value, r = t.selectionStart || 0, o = e._previousInputValue || "", i = a.length < o.length, { separator: s } = e.formatInfo;
  if (e.options.selectionMode === "range") {
    const d = a.replace(new RegExp(`[^0-9${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\- ]`, "g"), ""), c = wn(e, d);
    if (c !== a) {
      t.value = c;
      let l = r;
      if (i)
        l = r;
      else if (c.length > a.length)
        if (c.includes(" - ") && !a.includes(" - ")) {
          const u = c.indexOf(" - ");
          r >= u && r <= u + 3 ? l = u + 3 : l = r + (c.length - a.length);
        } else
          l = r + (c.length - a.length);
      t.setSelectionRange(l, l);
    }
  } else {
    const d = a.replace(new RegExp(`[^0-9${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}]`, "g"), ""), c = ye(e, d);
    if (c !== a) {
      t.value = c;
      let l = r;
      if (i)
        l = r;
      else if (c.length > a.length && c[r] === s)
        l = r + 1;
      else if (c.length > a.length) {
        const u = (a.substring(0, r).match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length, h = (c.substring(0, r).match(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) || []).length - u;
        l = r + h;
      }
      t.setSelectionRange(l, l);
    }
  }
  e._previousInputValue = t.value, nt(e);
}
function ye(e, n) {
  var l, u, p;
  const { separator: t, parts: a, maxLength: r } = e.formatInfo, o = n.replace(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), ""), i = a.year ? a.year.length : 4, s = [
    { type: "year", pos: ((l = a.year) == null ? void 0 : l.index) ?? 0, length: i },
    { type: "month", pos: ((u = a.month) == null ? void 0 : u.index) ?? 1, length: 2 },
    { type: "day", pos: ((p = a.day) == null ? void 0 : p.index) ?? 2, length: 2 }
  ].sort((h, g) => h.pos - g.pos);
  let d = "", c = 0;
  for (let h = 0; h < s.length; h++) {
    const g = s[h], m = o.substring(c, c + g.length);
    if (!m) break;
    d += m, c += m.length, h < s.length - 1 && m.length === g.length && (d += t);
  }
  return d.substring(0, r);
}
function wn(e, n) {
  const { maxLength: t } = e.formatInfo, a = " - ";
  let r = "", o = "", i = !1;
  const s = n.indexOf(a);
  s !== -1 ? (r = n.substring(0, s), o = n.substring(s + a.length), i = !0) : n.length > t ? (r = n.substring(0, t), o = n.substring(t).replace(/^[-\s]+/, ""), i = !0) : r = n;
  const d = ye(e, r);
  if (d.length === t) {
    if (!i)
      return d + a;
    const c = ye(e, o);
    return d + a + c;
  }
  return d;
}
function rr(e, n) {
  const { key: t, ctrlKey: a, metaKey: r } = n, { separator: o } = e.formatInfo;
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
  ].includes(t) || a || r)) {
    if (t === o) {
      const s = n.target, d = s.selectionStart || 0, c = s.value;
      let l = 0;
      for (let p = d - 1; p >= 0; p--)
        if (c[p] === o || c[p] === " ") {
          l = p + 1;
          break;
        }
      const u = c.substring(l, d);
      if (/^\d$/.test(u)) {
        n.preventDefault();
        const p = c.substring(0, l) + "0" + u + o + c.substring(d);
        s.value = p;
        const h = l + 2 + o.length;
        s.setSelectionRange(h, h), e._previousInputValue = p, s.dispatchEvent(new Event("input", { bubbles: !0 }));
        return;
      }
    }
    e.options.selectionMode === "range" ? !/^\d$/.test(t) && t !== o && t !== " " && t !== "-" && n.preventDefault() : !/^\d$/.test(t) && t !== o && n.preventDefault();
  }
}
function or(e, n) {
  var p;
  n.preventDefault();
  const t = ((p = n.clipboardData) == null ? void 0 : p.getData("text")) || "", { separator: a } = e.formatInfo, r = t.replace(new RegExp(`[^0-9${a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}]`, "g"), ""), o = ye(e, r), i = n.target, s = i.selectionStart || 0, d = i.selectionEnd || 0, c = i.value, l = c.substring(0, s) + o + c.substring(d);
  i.value = ye(e, l);
  const u = s + o.length;
  i.setSelectionRange(u, u), i.dispatchEvent(new Event("input", { bubbles: !0 })), nt(e);
}
function nt(e) {
  if (!e.input || e.options.pickerMode !== "date")
    return;
  const n = e.input.value;
  if (ge.debug("updateCalendarFromInput - value:", n), !n) {
    e.clearSelection(), e.renderCalendar();
    return;
  }
  const { separator: t, parts: a, maxLength: r } = e.formatInfo;
  if (ge.debug("Format info:", { separator: t, parts: a, maxLength: r }), e.options.selectionMode === "range") {
    let i = null, s = "";
    const d = n.indexOf(" - ");
    if (d !== -1 ? (i = n.substring(0, d), s = n.substring(d + 3)) : n.length > r && (i = n.substring(0, r), s = n.substring(r).replace(/^[-\s]+/, "")), i !== null) {
      ge.debug("Range parts - start:", i, "end:", s);
      const c = Pe(e, i, "start");
      let l = !1;
      s ? l = Pe(e, s, "end") : e._selectedEndDate = null, c && l && e._selectedStartDate && e._selectedEndDate && ir(e);
      return;
    }
  }
  const o = e.options.selectionMode === "range" ? "start" : "single";
  Pe(e, n, o);
}
function Pe(e, n, t = "single") {
  const { separator: a, parts: r, maxLength: o } = e.formatInfo, i = n.split(a);
  let s = null, d = null, c = null;
  if (i.forEach((l, u) => {
    if (l) {
      if (r.year && r.year.index === u) {
        const p = parseInt(l, 10);
        r.year.length === 4 && l.length === 4 ? s = p : r.year.length === 2 && l.length === 2 && (s = p < 100 ? p + 2e3 : p);
      } else if (r.month && r.month.index === u) {
        const p = parseInt(l, 10);
        l.length === 2 && p >= 1 && p <= 12 && (d = p);
      } else if (r.day && r.day.index === u) {
        const p = parseInt(l, 10);
        l.length === 2 && p >= 1 && p <= 31 && (c = p);
      }
    }
  }), ge.debug(`parseAndUpdateSingleDate(${t}) - year:`, s, "month:", d, "day:", c), s !== null || d !== null) {
    const l = s || (/* @__PURE__ */ new Date()).getFullYear(), u = d !== null ? d - 1 : (/* @__PURE__ */ new Date()).getMonth();
    if (e.options.selectionMode === "single") {
      e._monthDates = [];
      for (let p = 0; p < e.options.visibleMonthsCount; p++) {
        const h = new Date(l, u + p, 1);
        e._monthDates.push(h);
      }
    } else if (e.options.selectionMode === "range" && (t === "start" || !e._selectedStartDate)) {
      e._monthDates = [];
      for (let p = 0; p < e.options.visibleMonthsCount; p++)
        e._monthDates.push(new Date(l, u + p, 1));
    }
    e.renderCalendar();
  }
  if (s !== null && d !== null && c !== null) {
    const l = new Date(s, d - 1, c);
    if (l.getMonth() === d - 1)
      return e.summaryOverride = null, e._selectedRanges = [], t === "single" ? e._selectedDate = l : t === "start" ? e._selectedStartDate = l : t === "end" && (e._selectedEndDate = l), e.renderCalendar(), e.options.selectionMode === "range" && e.updateSummary(), ge.debug(`Set ${t} date:`, l), !0;
  }
  return !1;
}
async function ir(e) {
  if (e._committingTypedRange) return;
  e._committingTypedRange = !0;
  let n = e._selectedStartDate, t = e._selectedEndDate;
  n > t && ([n, t] = [t, n]);
  try {
    const a = await kt(e, n, t);
    if (!a.isValid) {
      a.showInvalidRange && a.invalidStart && a.invalidEnd && (e.invalidRangeStart = a.invalidStart, e.invalidRangeEnd = a.invalidEnd, e._selectedStartDate = null, e._selectedEndDate = null), e._selectedRanges = [], e.renderCalendar(), e.updateSummary();
      return;
    }
    const r = zt(e, a, n, t);
    a.message || ee(e), te(e, Ze(e)), e.requiresApplyButton() ? e.pendingSelection = r : e.options.onSelect && e.options.onSelect(r), e.renderCalendar(), e.updateSummary();
  } finally {
    e._committingTypedRange = !1;
  }
}
function Dn(e) {
  let n = e;
  for (; n && !(n === document.body || n === document.documentElement); ) {
    if (n instanceof Element) {
      const a = getComputedStyle(n);
      if (a.transform !== "none" || a.perspective !== "none" || a.filter !== "none") return n;
      const r = a.backdropFilter;
      if (r && r !== "none" || a.willChange && /\b(transform|filter|perspective)\b/.test(a.willChange)) return n;
    }
    const t = n.parentNode;
    n = t instanceof ShadowRoot ? t.host : t;
  }
  return window;
}
function sr(e, n, t) {
  let a = e;
  for (; a && !(a === document.body || a === document.documentElement); ) {
    if (a instanceof Element) {
      const o = a.getBoundingClientRect();
      if (Math.abs(o.x - n) < 2 && Math.abs(o.y - t) < 2) return a;
    }
    const r = a.parentNode;
    a = r instanceof ShadowRoot ? r.host : r;
  }
  return null;
}
function dr(e) {
  const n = getComputedStyle(e), t = [];
  n.transform !== "none" && t.push(`transform: ${n.transform}`), n.perspective !== "none" && t.push(`perspective: ${n.perspective}`), n.filter !== "none" && t.push(`filter: ${n.filter}`);
  const a = n.backdropFilter;
  return a && a !== "none" && t.push(`backdrop-filter: ${a}`), n.willChange && /\b(transform|filter|perspective)\b/.test(n.willChange) && t.push(`will-change: ${n.willChange}`), n.contain && /\b(paint|layout|strict|content)\b/.test(n.contain) && t.push(`contain: ${n.contain}`), n.containerType && n.containerType !== "normal" && t.push(`container-type: ${n.containerType}`), t.join("; ");
}
function lr(e, n, t, a) {
  if (e.positioningDriftWarned) return;
  const r = n.getBoundingClientRect(), o = r.x - t, i = r.y - a;
  if (Math.abs(o) < 1 && Math.abs(i) < 1) return;
  e.positioningDriftWarned = !0;
  const s = sr(e.input, o, i), d = s ? `<${s.tagName.toLowerCase()}${s.id ? "#" + s.id : ""}${typeof s.className == "string" && s.className ? "." + s.className.split(/\s+/).filter(Boolean).slice(0, 2).join(".") : ""}>` : "an ancestor element (could not auto-identify)", c = s ? dr(s) : "";
  console.warn(
    `[@keenmate/web-daterangepicker] Calendar rendered ${o.toFixed(0)}px / ${i.toFixed(0)}px away from where the library positioned it. Most likely culprit: ${d}` + (c ? ` (has ${c})` : "") + ".\nAn ancestor of <web-daterangepicker> establishes a fixed-positioning containing block that the library's heuristic doesn't recognize. Fix on your side: replace the property with `transform: translateZ(0)` on that ancestor, OR move the trigger out of that ancestor's subtree. If neither is acceptable, please file an issue at https://github.com/keenmate/web-daterangepicker/issues with the ancestor's computed CSS."
  );
}
let He = null, Ee = null, Ae = 0, bt = null;
function cr() {
  Ae === 0 && (bt = document.body.style.overflow, document.body.style.overflow = "hidden"), Ae++;
}
function pr() {
  Ae = Math.max(0, Ae - 1), Ae === 0 && (document.body.style.overflow = bt ?? "", bt = null);
}
function ur(e) {
  if (e.modalBackdrop) return e.modalBackdrop;
  const n = document.createElement("div");
  return n.className = "drp__backdrop", n.addEventListener("click", () => {
    j.debug("Backdrop clicked - closing modal"), at(e);
  }), e.containerElement.appendChild(n), e.modalBackdrop = n, n;
}
function xn(e) {
  var t;
  if (e.options.positioningMode === "inline" || e.isAspectLocked("open") || e.calendar.classList.contains("drp__picker--visible") || (t = e.input) != null && t.disabled)
    return;
  j.debug("show() - adding visible class"), e.requiresApplyButton() && e.input && (e.originalInputValue = e.input.value, j.debug("show() - stored original input value:", e.originalInputValue)), e.options.pickerMode !== "date" && (e.timePickerOpenSnapshot = /* @__PURE__ */ new Date(), e.forceTimePickerScroll = !0, e.clockStep = "hours", e.forceWheelScroll = !0), nt(e), e.isFirstRender ? (e.renderCalendar(), e.isFirstRender = !1, Mn(e)) : e.options.pickerMode !== "date" && e.renderCalendar();
  const n = e.options.positioningMode === "modal";
  n && (ur(e).classList.add("drp__backdrop--visible"), cr(), e.input && document.activeElement === e.input ? (e.modalRestoreFocus = !0, e.input.blur()) : e.modalRestoreFocus = !1, e.calendar.classList.add("drp__picker--modal")), e.calendar.classList.add("drp__picker--visible"), e.setCalendarActive(), j.debug("show() - calendar classes:", e.calendar.className), n ? requestAnimationFrame(() => {
    const a = e.calendar, r = getComputedStyle(a), o = a.getBoundingClientRect(), i = a.querySelector(".drp__months, .drp__months--grid"), s = i == null ? void 0 : i.getBoundingClientRect(), d = a.querySelectorAll(".drp__month"), c = Array.from(d).filter((l) => getComputedStyle(l).display !== "none");
    console.warn("[drp modal-debug] show() — modal sizing report", {
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      modalCssWidth: r.width,
      modalCssMaxWidth: r.maxWidth,
      modalCssMinWidth: r.minWidth,
      modalRectWidth: o.width,
      modalRectHeight: o.height,
      monthsContainerClass: i == null ? void 0 : i.className,
      monthsContainerWidth: s == null ? void 0 : s.width,
      monthsContainerCssWidth: i ? getComputedStyle(i).width : null,
      totalMonthEls: d.length,
      visibleMonthEls: c.length,
      firstMonthCssMinWidth: d[0] ? getComputedStyle(d[0]).minWidth : null,
      firstMonthRectWidth: d[0] ? d[0].getBoundingClientRect().width : null,
      containerQueryActive: a.matches(":is(.drp__picker--modal)") && o.width <= 600,
      mediaQueryTier: window.matchMedia("(max-width: 480px)").matches ? "xs" : window.matchMedia("(min-width: 481px) and (max-width: 640px)").matches ? "sm" : window.matchMedia("(min-width: 641px) and (max-width: 768px)").matches ? "md" : window.matchMedia("(min-width: 769px) and (max-width: 1024px)").matches ? "lg" : window.matchMedia("(min-width: 1025px)").matches ? "xl" : "?"
    });
  }) : (vt(e), He = gn(e.input, e.calendar, () => {
    vt(e);
  }, { elementResize: !1 }), Ee = () => at(e), window.addEventListener("resize", Ee));
}
function at(e) {
  if (e.options.positioningMode === "inline" || !e.calendar.classList.contains("drp__picker--visible"))
    return;
  const n = e.options.positioningMode === "modal";
  He && (He(), He = null), Ee && (window.removeEventListener("resize", Ee), Ee = null), n && (e.modalBackdrop && e.modalBackdrop.classList.remove("drp__backdrop--visible"), pr(), e.calendar.classList.remove("drp__picker--modal"), e.modalRestoreFocus && e.input && e.input.focus(), e.modalRestoreFocus = !1), e.calendar.classList.remove("drp__picker--visible"), e.isCalendarActive = !1, e.hoverPreviewEnd = null, e.requiresApplyButton() && e.pendingSelection && e.input && (j.debug("hide() - restoring original input value:", e.originalInputValue), e.originalInputValue !== null && (e.input.value = e.originalInputValue), e.options.selectionMode === "range" ? (e._selectedStartDate = e.committedStartDate, e._selectedEndDate = e.committedEndDate, e._selectedRanges = (e.committedRanges || []).map((t) => ({
    start: new Date(t.start),
    end: new Date(t.end)
  }))) : e.options.selectionMode === "single" && (e._selectedDate = e.committedDate), e.options.pickerMode !== "date" && (e._selectedTime = e.committedTime ? { ...e.committedTime } : null), j.debug("hide() - reverted selection state")), e.pendingSelection = null, e.timePickerOpenSnapshot = null;
  for (let t = 0; t < e.rollingSelectorOpenByColumn.length; t++)
    e.rollingSelectorOpenByColumn[t] = !1;
  e.isFirstRender || e.renderCalendar(), e.calendar.style.maxHeight = "", e.calendar.style.overflowY = "";
}
function hr(e) {
  e.calendar.classList.contains("drp__picker--visible") ? at(e) : xn(e);
}
async function vt(e) {
  if (!e.input || e.options.positioningMode === "modal")
    return;
  const n = {
    ...It,
    getOffsetParent: () => Dn(e.input)
  }, t = await $t(e.input, e.calendar, {
    placement: e.options.calendarPlacement || "bottom-start",
    strategy: "fixed",
    platform: n,
    middleware: [
      Tt(8),
      Lt({ padding: 8 }),
      Rt({ padding: 8 }),
      // Cap calendar height to whatever the viewport allows on the chosen side.
      // Scrolling is handled by the inner months container via the flex-column
      // layout in `base.css` — the calendar itself uses `overflow: hidden` so
      // header and action bar stay pinned while the months area scrolls.
      Ua({
        padding: 8,
        apply({ availableHeight: a, elements: r }) {
          r.floating.style.maxHeight = `${Math.max(0, a)}px`;
        }
      })
    ]
  });
  j.debug("position() - x:", t.x, "y:", t.y, "placement:", t.placement), e.calendar.style.left = `${t.x}px`, e.calendar.style.top = `${t.y}px`, lr(e, e.calendar, t.x, t.y);
}
async function gr(e, n, t) {
  if (!e.tooltip || !e.tooltipArrow) return;
  e.currentTooltipTarget = n, e.tooltip.innerHTML = t, e.tooltip.appendChild(e.tooltipArrow), e.tooltip.classList.add("drp__tooltip--visible");
  const a = {
    ...It,
    getOffsetParent: () => Dn(n)
  }, { x: r, y: o, placement: i, middlewareData: s } = await $t(n, e.tooltip, {
    placement: "top",
    strategy: "fixed",
    platform: a,
    middleware: [
      Tt(6),
      Lt(),
      Rt({ padding: 5 }),
      qa({ element: e.tooltipArrow })
    ]
  });
  if (Object.assign(e.tooltip.style, {
    left: `${r}px`,
    top: `${o}px`
  }), s.arrow) {
    const { x: d, y: c } = s.arrow, l = {
      top: "bottom",
      right: "left",
      bottom: "top",
      left: "right"
    }[i.split("-")[0]];
    Object.assign(e.tooltipArrow.style, {
      left: d != null ? `${d}px` : "",
      top: c != null ? `${c}px` : "",
      right: "",
      bottom: "",
      [l]: "-4px"
    });
  }
}
function mr(e) {
  e.tooltip && (e.tooltip.classList.remove("drp__tooltip--visible"), e.currentTooltipTarget = void 0);
}
function fr(e, n) {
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
function Sn(e) {
  var n;
  return e.summaryElement || ((n = e.calendar) == null ? void 0 : n.querySelector(".drp__summary")) || null;
}
function _e(e, n = "calendar") {
  var r;
  if (e.loaders || (e.loaders = {}), e.loaders[n]) return;
  const t = fr(e, n);
  if (!t) {
    j.warn(`showLoader() - mount for target '${n}' not found`);
    return;
  }
  if (n === "calendar") {
    const o = document.createElement("div");
    o.className = "drp__loader-overlay", o.innerHTML = '<div class="drp__loader"></div>', t.appendChild(o), e.loaders[n] = o;
    return;
  }
  const a = document.createElement("span");
  a.className = "drp__inline-loader", n === "message" && e.messageElement ? e.messageElement.classList.add("drp__message--loading", "drp__message--visible") : n === "summary" && ((r = Sn(e)) == null || r.classList.add("drp__summary--loading", "drp__summary--visible")), t.appendChild(a), e.loaders[n] = a;
}
function Z(e, n = "calendar") {
  var t;
  !e.loaders || !e.loaders[n] || (e.loaders[n].remove(), e.loaders[n] = void 0, n === "message" && e.messageElement ? e.messageElement.classList.remove("drp__message--loading") : n === "summary" && ((t = Sn(e)) == null || t.classList.remove("drp__summary--loading")));
}
function br(e, n = "calendar") {
  var t;
  (t = e.loaders) != null && t[n] ? Z(e, n) : _e(e, n);
}
function Ie(e, n, t, a) {
  if (!e.messageElement) {
    j.warn("showMessage() - messageElement is null/undefined");
    return;
  }
  e.messageAutoHideTimeout && (clearTimeout(e.messageAutoHideTimeout), e.messageAutoHideTimeout = void 0), e.messageElement.classList.remove(
    "drp__message--error",
    "drp__message--warning",
    "drp__message--info",
    "drp__message--success",
    "drp__message--custom"
  );
  const r = e.messageElement.querySelector(".drp__message-text");
  r && (r.innerHTML = n), t ? e.messageElement.classList.add(`drp__message--${t}`) : e.messageElement.classList.add("drp__message--custom"), e.messageElement.classList.add("drp__message--visible"), a && a > 0 && (e.messageAutoHideTimeout = setTimeout(() => {
    ee(e);
  }, a));
}
function ee(e) {
  e.messageElement && (e.messageAutoHideTimeout && (clearTimeout(e.messageAutoHideTimeout), e.messageAutoHideTimeout = void 0), e.messageElement.classList.remove("drp__message--visible"));
}
function vr(e, n = "", t, a) {
  var r;
  (r = e.messageElement) != null && r.classList.contains("drp__message--visible") ? ee(e) : Ie(e, n, t, a);
}
function yr(e, n) {
  e.summaryOverride = n, We(e);
}
function _r(e) {
  e.summaryOverride = null, We(e);
}
function ne(e, n, t) {
  for (let a = 1; a <= 31; a++) {
    const r = new Date(n, t, a);
    if (r.getMonth() === t && !e.isDateDisabled(r))
      return !0;
  }
  return !1;
}
async function Mn(e) {
  var n, t, a, r;
  if (e.options.beforeMonthChangedCallback) {
    if (e.isMonthChanging) {
      A.debug("handleInitialMonthLoad() - already changing month, skipping");
      return;
    }
    try {
      if (e.isMonthChanging = !0, e.options.isUnifiedNavigationEnabled) {
        const o = e.options.unifiedNavigationAnchorIndex ?? 0, i = e._monthDates[o], s = i.getFullYear(), d = i.getMonth();
        let c = 1 / 0, l = 1 / 0, u = -1 / 0, p = -1 / 0;
        for (let D = 0; D < e._monthDates.length; D++) {
          const C = e._monthDates[D], E = C.getFullYear(), T = C.getMonth();
          (E < c || E === c && T < l) && (c = E, l = T), (E > u || E === u && T > p) && (u = E, p = T);
        }
        const m = (new Date(c, l, 1).getDay() - e.weekStartDay + 7) % 7, f = new Date(c, l, 1 - m), b = new Date(u, p + 1, 0).getDate(), M = new Date(u, p, b).getDay(), S = (e.weekStartDay + 6 - M) % 7, _ = new Date(u, p, b + S), x = {
          picker: e,
          year: s,
          month: d,
          monthIndex: o,
          firstVisibleDate: f,
          lastVisibleDate: _
        };
        A.debug(`handleInitialMonthLoad() [UNIFIED] - calling callback for ${s}-${d + 1}, range: ${f.toISOString().split("T")[0]} to ${_.toISOString().split("T")[0]}`);
        const I = e.options.beforeMonthChangedCallback(x), L = I instanceof Promise;
        L && _e(e);
        const y = await Promise.resolve(I);
        L && Z(e), A.debug(`handleInitialMonthLoad() [UNIFIED] - callback completed, metadata items: ${((n = y.metadata) == null ? void 0 : n.size) || 0}, monthHeaders: ${((t = y.monthHeaders) == null ? void 0 : t.size) || 0}`), y.metadata && (e.bulkMetadataCache = y.metadata, A.debug(`handleInitialMonthLoad() [UNIFIED] - bulk metadata cache updated with ${y.metadata.size} entries`)), y.monthHeaders && (e.monthHeadersCache = y.monthHeaders, A.debug(`handleInitialMonthLoad() [UNIFIED] - month headers cache updated with ${y.monthHeaders.size} entries`)), (y.metadata || y.monthHeaders) && e.renderCalendar();
      } else {
        A.debug(`handleInitialMonthLoad() [NON-UNIFIED] - calling callback for ${e._monthDates.length} months`);
        const o = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
        let s = !1;
        for (let d = 0; d < e._monthDates.length; d++) {
          const c = e._monthDates[d], l = c.getFullYear(), u = c.getMonth(), g = (new Date(l, u, 1).getDay() - e.weekStartDay + 7) % 7, m = new Date(l, u, 1 - g), f = new Date(m);
          f.setDate(m.getDate() + 41);
          const b = {
            picker: e,
            year: l,
            month: u,
            monthIndex: d,
            firstVisibleDate: m,
            lastVisibleDate: f
          };
          A.debug(`handleInitialMonthLoad() [NON-UNIFIED] Col${d} - calling callback for ${l}-${u + 1}, range: ${m.toISOString().split("T")[0]} to ${f.toISOString().split("T")[0]}`);
          const w = e.options.beforeMonthChangedCallback(b);
          w instanceof Promise && !s && (s = !0, _e(e));
          const S = await Promise.resolve(w);
          A.debug(`handleInitialMonthLoad() [NON-UNIFIED] Col${d} - callback completed, metadata items: ${((a = S.metadata) == null ? void 0 : a.size) || 0}, monthHeaders: ${((r = S.monthHeaders) == null ? void 0 : r.size) || 0}`), S.metadata && S.metadata.forEach((_, x) => {
            o.set(x, _);
          }), S.monthHeaders && S.monthHeaders.forEach((_, x) => {
            i.set(x, _);
          });
        }
        s && Z(e), o.size > 0 && (e.bulkMetadataCache = o, A.debug(`handleInitialMonthLoad() [NON-UNIFIED] - combined metadata cache updated with ${o.size} entries`)), i.size > 0 && (e.monthHeadersCache = i, A.debug(`handleInitialMonthLoad() [NON-UNIFIED] - combined month headers cache updated with ${i.size} entries`)), (o.size > 0 || i.size > 0) && e.renderCalendar();
      }
    } catch (o) {
      Z(e), A.debug("handleInitialMonthLoad() - error in callback:", o), console.error("[DateRangePicker] Error in beforeMonthChangedCallback (initial load):", o);
    } finally {
      e.isMonthChanging = !1;
    }
  }
}
async function ue(e, n, t, a) {
  var r, o;
  if (!e.options.beforeMonthChangedCallback)
    return !0;
  if (e.isMonthChanging)
    return A.debug("handleBeforeMonthChange() - already changing month, ignoring"), !1;
  try {
    e.isMonthChanging = !0;
    let i, s;
    if (e.options.isUnifiedNavigationEnabled) {
      let p = 1 / 0, h = 1 / 0, g = -1 / 0, m = -1 / 0;
      for (let I = 0; I < e._monthDates.length; I++) {
        const L = e._monthDates[I], y = L.getFullYear(), D = L.getMonth();
        (y < p || y === p && D < h) && (p = y, h = D), (y > g || y === g && D > m) && (g = y, m = D);
      }
      const w = (new Date(p, h, 1).getDay() - e.weekStartDay + 7) % 7;
      i = new Date(p, h, 1 - w);
      const M = new Date(g, m + 1, 0).getDate(), _ = new Date(g, m, M).getDay(), x = (e.weekStartDay + 6 - _) % 7;
      s = new Date(g, m, M + x);
    } else {
      const g = (new Date(n, t, 1).getDay() - e.weekStartDay + 7) % 7;
      i = new Date(n, t, 1 - g), s = new Date(i), s.setDate(i.getDate() + 41);
    }
    const d = {
      picker: e,
      year: n,
      month: t,
      monthIndex: a,
      firstVisibleDate: i,
      lastVisibleDate: s
    };
    A.debug(`handleBeforeMonthChange() - calling callback for ${n}-${t + 1}, range: ${i.toISOString().split("T")[0]} to ${s.toISOString().split("T")[0]}`);
    const c = e.options.beforeMonthChangedCallback(d), l = c instanceof Promise;
    l && _e(e);
    const u = await Promise.resolve(c);
    return l && Z(e), u.action === "block" ? (A.debug(`handleBeforeMonthChange() - navigation blocked: ${u.message || "no reason provided"}`), u.message && console.warn(`[DateRangePicker] Month navigation blocked: ${u.message}`), !1) : (A.debug(`handleBeforeMonthChange() - navigation accepted, metadata items: ${((r = u.metadata) == null ? void 0 : r.size) || 0}, monthHeaders: ${((o = u.monthHeaders) == null ? void 0 : o.size) || 0}`), u.metadata ? e.bulkMetadataCache ? (u.metadata.forEach((p, h) => {
      e.bulkMetadataCache.set(h, p);
    }), A.debug(`handleBeforeMonthChange() - merged ${u.metadata.size} entries into cache (total: ${e.bulkMetadataCache.size})`)) : (e.bulkMetadataCache = u.metadata, A.debug(`handleBeforeMonthChange() - bulk metadata cache created with ${u.metadata.size} entries`)) : e.bulkMetadataCache = null, u.monthHeaders && (e.monthHeadersCache ? (u.monthHeaders.forEach((p, h) => {
      e.monthHeadersCache.set(h, p);
    }), A.debug(`handleBeforeMonthChange() - merged ${u.monthHeaders.size} entries into headers cache (total: ${e.monthHeadersCache.size})`)) : (e.monthHeadersCache = u.monthHeaders, A.debug(`handleBeforeMonthChange() - month headers cache created with ${u.monthHeaders.size} entries`))), !0);
  } catch (i) {
    return Z(e), A.debug("handleBeforeMonthChange() - error in callback:", i), console.error("[DateRangePicker] Error in beforeMonthChangedCallback:", i), !1;
  } finally {
    e.isMonthChanging = !1;
  }
}
function wr(e, n) {
  e.isAspectLocked("navigation") || (e.rollingSelectorOpenByColumn[n] = !e.rollingSelectorOpenByColumn[n], e.renderCalendar());
}
async function Dr(e, n, t) {
  if (e.isAspectLocked("navigation")) return;
  const a = e._monthDates[t].getMonth();
  if (!await ue(e, n, a, t)) {
    A.debug(`selectYear() Col${t} - navigation blocked by callback`);
    return;
  }
  const o = e._monthDates[t].getFullYear();
  e._monthDates[t].setFullYear(n), A.debug(`selectYear() Col${t} - changed from ${o} to ${n}`), we(e, t), e.rollingSelectorOpenByColumn[t] = !1, e.renderCalendar();
}
async function xr(e, n, t) {
  if (e.isAspectLocked("navigation")) return;
  const a = e._monthDates[t].getFullYear();
  if (!await ue(e, a, n, t)) {
    A.debug(`selectMonth() Col${t} - navigation blocked by callback`);
    return;
  }
  const o = e._monthDates[t].getMonth();
  e._monthDates[t].setMonth(n), A.debug(`selectMonth() Col${t} - changed from ${o + 1} to ${n + 1}`), we(e, t), e.rollingSelectorOpenByColumn[t] = !1, e.renderCalendar();
}
function we(e, n) {
  const t = e._monthDates[n];
  if (n < e._monthDates.length - 1) {
    const a = e._monthDates[n + 1];
    if (Ve(t, a)) {
      A.debug(`checkAndResolveCollisions() Col${n} - collision with Col${n + 1}, shifting forward`);
      const r = new Date(t.getFullYear(), t.getMonth() + 1, 1);
      e._monthDates[n + 1] = r, we(e, n + 1);
    }
  }
  if (n > 0) {
    const a = e._monthDates[n - 1];
    if (Ve(a, t)) {
      A.debug(`checkAndResolveCollisions() Col${n} - collision with Col${n - 1}, shifting backward`);
      const r = new Date(t.getFullYear(), t.getMonth() - 1, 1);
      e._monthDates[n - 1] = r, we(e, n - 1);
    }
  }
}
function Ve(e, n) {
  const t = e.getFullYear(), a = e.getMonth(), r = n.getFullYear(), o = n.getMonth();
  return t > r || t === r && a >= o;
}
async function Pt(e, n, t) {
  if (e.isAspectLocked("navigation")) return;
  const a = isNaN(n) ? e.activeMonthIndex : n, r = t > 0 ? "nextMonth" : "prevMonth";
  e.rollingSelectorOpenByColumn[a] && (e.rollingSelectorOpenByColumn[a] = !1);
  const o = e._monthDates[a], i = new Date(o.getFullYear(), o.getMonth() + t, 1);
  if (!ne(e, i.getFullYear(), i.getMonth())) {
    A.debug(`${r}() Col${a} - navigation blocked: target month has no enabled days`);
    return;
  }
  if (!await ue(e, i.getFullYear(), i.getMonth(), a)) {
    A.debug(`${r}() Col${a} - navigation blocked by callback`);
    return;
  }
  e._monthDates[a] = i, A.debug(`${r}() Col${a} - changed from ${o.getFullYear()}-${o.getMonth() + 1} to ${i.getFullYear()}-${i.getMonth() + 1}`);
  const d = a + t;
  if (t > 0 ? d < e._monthDates.length : d >= 0) {
    const l = e._monthDates[d];
    (t > 0 ? Ve(i, l) : Ve(l, i)) && (A.debug(`${r}() Col${a} - collision detected with Col${d}, shifting`), await Pt(e, d, t));
  }
  e.renderCalendar();
}
const Oe = (e, n) => Pt(e, n, -1), Fe = (e, n) => Pt(e, n, 1);
function Me(e, n, t, a, r) {
  let o = n, i = 0;
  const s = 60;
  for (; i < s; ) {
    if (o >= 0 && o < a.length) {
      const c = a[o].dataset.date;
      if (c) {
        const [l, u, p] = c.split("-").map(Number), h = new Date(l, u - 1, p);
        if (!e.isDateDisabled(h))
          return { index: o, monthChanged: !1 };
      }
    }
    if (o += t, i++, o < 0 || o >= a.length)
      return { index: null, monthChanged: !0, direction: t > 0 ? "next" : "prev" };
  }
  return { index: null, monthChanged: !1 };
}
function Sr(e, n) {
  var i, s, d, c;
  A.debug(`moveFocus(${n}) Col${e.activeMonthIndex} - focusedDayIndex:`, e.focusedDayIndex);
  const t = e.calendar.querySelector(`.drp__days[data-month-index="${e.activeMonthIndex}"]`);
  if (!t) {
    A.debug(`moveFocus() Col${e.activeMonthIndex} - ERROR: daysContainer not found!`);
    return;
  }
  const a = t.querySelectorAll(".drp__day:not(.drp__day--other-month)");
  if (A.debug(`moveFocus() Col${e.activeMonthIndex} - found ${a.length} days in column`), a.length === 0) return;
  if (e.focusedDayIndex === null) {
    const l = Array.from(a).findIndex((u) => u.classList.contains("drp__day--today"));
    e.focusedDayIndex = l !== -1 ? l : 0, A.debug(`moveFocus() Col${e.activeMonthIndex} - initialized focusedDayIndex to ${e.focusedDayIndex} (today or first day), will move by offset ${n}`);
  }
  (i = a[e.focusedDayIndex]) == null || i.classList.remove("drp__day--focused");
  const r = e.focusedDayIndex + n;
  if (r < 0) {
    const l = e.activeMonthIndex;
    if (n === -1)
      A.debug(`moveFocus() Col${l} - edge navigation LEFT: going to last enabled day of prev month`), Oe(e, e.activeMonthIndex), setTimeout(() => {
        var g, m;
        const u = e.calendar.querySelector(`.drp__month[data-month-index="${l}"] .drp__days`);
        if (!u) return;
        const p = u.querySelectorAll(".drp__day:not(.drp__day--other-month)"), h = Me(e, p.length - 1, -1, p);
        h.index !== null && (e.focusedDayIndex = h.index, (g = p[e.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = p[e.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
      }, 0);
    else {
      const p = a[e.focusedDayIndex].dataset.date;
      if (p) {
        const [h, g, m] = p.split("-").map(Number), b = new Date(h, g - 1, m).getDay();
        A.debug(`moveFocus() Col${l} - edge navigation UP: current day ${m} is weekday ${b}, going to prev month`), Oe(e, e.activeMonthIndex), setTimeout(() => {
          var x, I;
          const w = e.calendar.querySelector(`.drp__month[data-month-index="${l}"] .drp__days`);
          if (!w) return;
          const M = w.querySelectorAll(".drp__day:not(.drp__day--other-month)"), _ = M[M.length - 1].dataset.date;
          if (_) {
            const [L, y, D] = _.split("-").map(Number), E = new Date(L, y - 1, D).getDay(), T = (E - b + 7) % 7;
            e.focusedDayIndex = M.length - 1 - T, A.debug(`moveFocus() Col${l} - last day weekday ${E}, target ${b}, focusing on day ${e.focusedDayIndex + 1}`), (x = M[e.focusedDayIndex]) == null || x.classList.add("drp__day--focused"), (I = M[e.focusedDayIndex]) == null || I.scrollIntoView({ block: "nearest" });
          }
        }, 0);
      }
    }
    return;
  } else if (r >= a.length) {
    const l = e.activeMonthIndex;
    if (n === 1)
      A.debug(`moveFocus() Col${l} - edge navigation RIGHT: going to first enabled day of next month`), Fe(e, e.activeMonthIndex), setTimeout(() => {
        var g, m;
        const u = e.calendar.querySelector(`.drp__month[data-month-index="${l}"] .drp__days`);
        if (!u) return;
        const p = u.querySelectorAll(".drp__day:not(.drp__day--other-month)"), h = Me(e, 0, 1, p);
        h.index !== null && (e.focusedDayIndex = h.index, (g = p[e.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = p[e.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
      }, 0);
    else {
      const p = a[e.focusedDayIndex].dataset.date;
      if (p) {
        const [h, g, m] = p.split("-").map(Number), b = new Date(h, g - 1, m).getDay();
        A.debug(`moveFocus() Col${l} - edge navigation DOWN: current day ${m} is weekday ${b}, going to next month`), Fe(e, e.activeMonthIndex), setTimeout(() => {
          var x, I;
          const w = e.calendar.querySelector(`.drp__month[data-month-index="${l}"] .drp__days`);
          if (!w) return;
          const M = w.querySelectorAll(".drp__day:not(.drp__day--other-month)"), _ = M[0].dataset.date;
          if (_) {
            const [L, y, D] = _.split("-").map(Number), E = new Date(L, y - 1, D).getDay(), T = (b - E + 7) % 7;
            e.focusedDayIndex = T, A.debug(`moveFocus() Col${l} - first day weekday ${E}, target ${b}, focusing on day ${e.focusedDayIndex + 1}`), (x = M[e.focusedDayIndex]) == null || x.classList.add("drp__day--focused"), (I = M[e.focusedDayIndex]) == null || I.scrollIntoView({ block: "nearest" });
          }
        }, 0);
      }
    }
    return;
  }
  const o = Me(e, r, n, a, e.activeMonthIndex);
  if (o.monthChanged) {
    const l = e.activeMonthIndex;
    o.direction === "next" ? Fe(e, e.activeMonthIndex) : Oe(e, e.activeMonthIndex), setTimeout(() => {
      var g, m;
      const u = e.calendar.querySelector(`.drp__month[data-month-index="${l}"] .drp__days`);
      if (!u) return;
      const p = u.querySelectorAll(".drp__day:not(.drp__day--other-month)"), h = Me(
        e,
        o.direction === "next" ? 0 : p.length - 1,
        n,
        p
      );
      h.index !== null && (e.focusedDayIndex = h.index, (g = p[e.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = p[e.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
    }, 0);
    return;
  }
  o.index !== null ? (e.focusedDayIndex = o.index, (s = a[e.focusedDayIndex]) == null || s.classList.add("drp__day--focused"), (d = a[e.focusedDayIndex]) == null || d.scrollIntoView({ block: "nearest" })) : (A.debug("moveFocus() - no enabled day found in search range"), (c = a[e.focusedDayIndex]) == null || c.classList.add("drp__day--focused"));
}
async function Mr(e) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const n = e.options.unifiedNavigationAnchorIndex ?? 0, t = e._monthDates[n], a = new Date(t.getFullYear(), t.getMonth() + 1, 1);
  if (A.debug(`unifiedNextMonth() - anchor index: ${n}, current: ${t.getFullYear()}-${t.getMonth() + 1}, new: ${a.getFullYear()}-${a.getMonth() + 1}`), !ne(e, a.getFullYear(), a.getMonth())) {
    A.debug("unifiedNextMonth() - navigation blocked: target month has no enabled days");
    return;
  }
  if (await ue(e, a.getFullYear(), a.getMonth(), n)) {
    for (let o = 0; o < e._monthDates.length; o++) {
      const i = o - n;
      e._monthDates[o] = new Date(a.getFullYear(), a.getMonth() + i, 1);
    }
    e.renderCalendar();
  }
}
async function Cr(e) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const n = e.options.unifiedNavigationAnchorIndex ?? 0, t = e._monthDates[n], a = new Date(t.getFullYear(), t.getMonth() - 1, 1);
  if (A.debug(`unifiedPrevMonth() - anchor index: ${n}, current: ${t.getFullYear()}-${t.getMonth() + 1}, new: ${a.getFullYear()}-${a.getMonth() + 1}`), !ne(e, a.getFullYear(), a.getMonth())) {
    A.debug("unifiedPrevMonth() - navigation blocked: target month has no enabled days");
    return;
  }
  if (await ue(e, a.getFullYear(), a.getMonth(), n)) {
    for (let o = 0; o < e._monthDates.length; o++) {
      const i = o - n;
      e._monthDates[o] = new Date(a.getFullYear(), a.getMonth() + i, 1);
    }
    e.renderCalendar();
  }
}
async function Er(e, n) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const t = e.options.unifiedNavigationAnchorIndex ?? 0, a = e._monthDates[t].getFullYear();
  if (A.debug(`setUnifiedMonth(${n}) - anchor index: ${t}, year: ${a}`), !!await ue(e, a, n, t)) {
    for (let o = 0; o < e._monthDates.length; o++) {
      const i = o - t;
      e._monthDates[o] = new Date(a, n + i, 1);
    }
    e.isUnifiedRollingSelectorOpen = !1, e.renderCalendar();
  }
}
function Ar(e) {
  e.isAspectLocked("navigation") || e.options.isUnifiedNavigationEnabled && (e.isUnifiedRollingSelectorOpen = !e.isUnifiedRollingSelectorOpen, A.debug(`toggleUnifiedRollingSelector() - now ${e.isUnifiedRollingSelectorOpen ? "visible" : "hidden"}`), e.renderCalendar());
}
async function Ir(e, n) {
  if (e.isAspectLocked("navigation") || !e.options.isUnifiedNavigationEnabled) return;
  const t = e.options.unifiedNavigationAnchorIndex ?? 0, a = e._monthDates[t].getMonth();
  if (A.debug(`setUnifiedYear(${n}) - anchor index: ${t}, month: ${a}`), !!await ue(e, n, a, t)) {
    for (let o = 0; o < e._monthDates.length; o++) {
      const i = o - t;
      e._monthDates[o] = new Date(n, a + i, 1);
    }
    e.isUnifiedRollingSelectorOpen = !1, e.renderCalendar();
  }
}
function Cn(e, n, t) {
  if (!e) {
    if (t != null && t.normalizedMinDate || t != null && t.normalizedMaxDate) {
      const a = t.normalizedMinDate ? t.normalizedMinDate.getFullYear() : n - 1, r = t.normalizedMaxDate ? t.normalizedMaxDate.getFullYear() : n + 1;
      return { min: a, max: r };
    }
    return { min: n - 1, max: n + 1 };
  }
  if (e.includes("-")) {
    const [a, r] = e.split("-");
    return { min: parseInt(a, 10), max: parseInt(r, 10) };
  } else {
    const a = parseInt(e, 10);
    return { min: a, max: a };
  }
}
function En(e) {
  if (!e)
    return { min: 1, max: 12 };
  const [n, t] = e.split("-");
  return { min: parseInt(n, 10), max: parseInt(t, 10) };
}
function Tr(e) {
  if (fe.debug("[DatePicker 18] renderCalendar called, rollingSelectorOpenByColumn:", e.rollingSelectorOpenByColumn, `activeCol: ${e.activeMonthIndex}`), fe.debug("[DatePicker 18] monthDates array:", e._monthDates.map((n, t) => `Col${t}: ${n.getFullYear()}-${n.getMonth() + 1}`).join(", ")), e.options.isUnifiedNavigationEnabled && e.isUnifiedRollingSelectorOpen && Lr(e), (e.options.pickerMode === "time" || e.options.pickerMode === "datetime") && (e.options.timeDisplay === "clock" ? zr(e) : e.options.timeDisplay === "wheel" ? kr(e) : e.options.timeDisplay === "compact" ? Nr(e) : $r(e)), e.options.pickerMode !== "time")
    for (let n = 0; n < e.options.visibleMonthsCount; n++)
      e.rollingSelectorOpenByColumn[n] ? Rn(e, n) : An(e, n);
  if (e.focusedDayIndex !== null) {
    const n = e.calendar.querySelector(`.drp__days[data-month-index="${e.activeMonthIndex}"]`);
    if (n) {
      const t = n.querySelectorAll(".drp__day:not(.drp__day--other-month)");
      t[e.focusedDayIndex] && t[e.focusedDayIndex].classList.add("drp__day--focused");
    }
  }
  e.options.selectionMode === "range" && !e.isDragging && e.initDragListeners(), e.actionsContainer && e.renderButtons(e.actionsContainer);
}
function An(e, n) {
  var M;
  fe.debug(`[DatePicker Col${n} 19] renderNormalView called for month`, n);
  const t = e.calendar.querySelector(`.drp__month[data-month-index="${n}"]`);
  if (!t) return;
  const a = t.querySelector(".drp__rolling-selector");
  a == null || a.classList.remove("drp__rolling-selector--visible");
  const r = e._monthDates[n], o = r.getFullYear(), i = r.getMonth(), s = e.monthNames[i], d = t.querySelector(".drp__month-year");
  if (d) {
    const S = `${o}-${String(i + 1).padStart(2, "0")}`;
    let _;
    (M = e.monthHeadersCache) != null && M.has(S) ? _ = e.monthHeadersCache.get(S) : e.options.getMonthHeaderCallback ? _ = e.options.getMonthHeaderCallback({
      picker: e,
      month: r,
      monthIndex: n,
      monthName: s,
      year: o
    }) : _ = `${s} ${o}`, d.textContent = _;
  }
  if (e.options.isUnifiedNavigationEnabled && n === 0 && e.unifiedRangeDisplay) {
    e.unifiedRollingSelector && !e.isUnifiedRollingSelectorOpen && e.unifiedRollingSelector.classList.remove("drp__unified-rolling-selector--visible");
    const S = e._monthDates[0], _ = e._monthDates[e._monthDates.length - 1], x = e.options.unifiedNavigationAnchorIndex ?? 0, I = e._monthDates[x];
    if (e.options.getUnifiedHeaderCallback) {
      const y = e.options.getUnifiedHeaderCallback({
        picker: e,
        firstMonth: S,
        lastMonth: _,
        anchorMonth: I,
        monthNames: e.monthNames
      });
      e.unifiedRangeDisplay.textContent = y;
    } else {
      const y = e.monthNames[S.getMonth()], D = e.monthNames[_.getMonth()], C = S.getFullYear(), E = _.getFullYear();
      C === E ? e.unifiedRangeDisplay.textContent = `${y} ${C} - ${D} ${E}` : e.unifiedRangeDisplay.textContent = `${y} ${C} - ${D} ${E}`;
    }
    const L = e.unifiedHeader;
    if (L) {
      const y = S.getMonth() === 0 ? S.getFullYear() - 1 : S.getFullYear(), D = S.getMonth() === 0 ? 11 : S.getMonth() - 1, C = L.querySelector(".drp__nav--prev");
      C && (ne(e, y, D) ? (C.removeAttribute("disabled"), C.classList.remove("drp__nav--disabled")) : (C.setAttribute("disabled", "true"), C.classList.add("drp__nav--disabled")));
      const E = _.getMonth() === 11 ? _.getFullYear() + 1 : _.getFullYear(), T = _.getMonth() === 11 ? 0 : _.getMonth() + 1, R = L.querySelector(".drp__nav--next");
      R && (ne(e, E, T) ? (R.removeAttribute("disabled"), R.classList.remove("drp__nav--disabled")) : (R.setAttribute("disabled", "true"), R.classList.add("drp__nav--disabled")));
    }
  }
  const c = r.getFullYear(), l = r.getMonth(), u = l === 0 ? 11 : l - 1, p = l === 0 ? c - 1 : c, h = t.querySelector(".drp__nav--prev");
  h && (ne(e, p, u) ? (h.removeAttribute("disabled"), h.classList.remove("drp__nav--disabled")) : (h.setAttribute("disabled", "true"), h.classList.add("drp__nav--disabled")));
  const g = l === 11 ? 0 : l + 1, m = l === 11 ? c + 1 : c, f = t.querySelector(".drp__nav--next");
  f && (ne(e, m, g) ? (f.removeAttribute("disabled"), f.classList.remove("drp__nav--disabled")) : (f.setAttribute("disabled", "true"), f.classList.add("drp__nav--disabled")));
  const b = t.querySelector(".drp__weekdays"), w = [
    ...e.weekdayNames.slice(e.weekStartDay),
    ...e.weekdayNames.slice(0, e.weekStartDay)
  ];
  b && (b.innerHTML = w.map((S) => `<div class="drp__weekday">${S}</div>`).join("")), In(e, n, r);
}
function In(e, n, t) {
  fe.debug(`[DatePicker Col${n} 20] renderDays called for month`, n);
  const a = e.calendar.querySelector(`.drp__month[data-month-index="${n}"]`);
  if (!a) return;
  const r = a.querySelector(".drp__days"), o = t.getFullYear(), i = t.getMonth();
  fe.debug(`[DatePicker Col${n} 21] Rendering days for:`, o, i + 1);
  const d = (new Date(o, i, 1).getDay() - e.weekStartDay + 7) % 7, c = new Date(o, i + 1, 0).getDate(), l = new Date(o, i, 0).getDate(), u = new Date(o, i - 1, 1), p = u.getFullYear(), h = u.getMonth(), g = new Date(o, i + 1, 1), m = g.getFullYear(), f = g.getMonth(), b = [];
  for (let x = d - 1; x >= 0; x--) {
    const I = l - x, L = new Date(p, h, I);
    b.push({
      date: L,
      year: p,
      month: h,
      day: I,
      isOtherMonth: !0
    });
  }
  for (let x = 1; x <= c; x++) {
    const I = new Date(o, i, x);
    b.push({
      date: I,
      year: o,
      month: i,
      day: x,
      isOtherMonth: !1
    });
  }
  const M = 42 - (d + c);
  for (let x = 1; x <= M; x++) {
    const I = new Date(m, f, x);
    b.push({
      date: I,
      year: m,
      month: f,
      day: x,
      isOtherMonth: !0
    });
  }
  const S = [];
  for (let x = 0; x < b.length; x += 7)
    S.push(b.slice(x, x + 7));
  let _ = "";
  for (const x of S) {
    const I = x.map((y) => {
      const D = e.getDayMetadata(y.date);
      let C = (D == null ? void 0 : D.badgeTooltip) || "";
      if (e.options.badgeTooltipCallback && (D != null && D.badgeText)) {
        const T = {
          date: y.date,
          dateString: Ce(y.date),
          dayNumber: y.day,
          isDisabled: e.isDateDisabled(y.date),
          isSelected: !1,
          // Will be set below
          isStartDate: !1,
          isEndDate: !1,
          isInRange: !1,
          isToday: ct(y.date),
          isWeekend: y.date.getDay() === 0 || y.date.getDay() === 6,
          monthIndex: n,
          element: null,
          // Not available during string rendering
          picker: e
        }, R = e.options.badgeTooltipCallback(T);
        R !== null && (C = R);
      }
      return {
        text: (D == null ? void 0 : D.badgeText) || "",
        tooltip: C,
        class: (D == null ? void 0 : D.badgeClass) || ""
      };
    });
    if (I.some((y) => y.text)) {
      _ += '<div class="drp__badge-row">';
      for (const y of I)
        if (y.text) {
          const D = y.tooltip ? ` data-tooltip="${y.tooltip.replace(/"/g, "&quot;")}"` : "", C = y.class ? ` ${y.class}` : "";
          _ += `<div class="drp__badge-cell${C}"${D}>${y.text}</div>`;
        } else
          _ += '<div class="drp__badge-cell"></div>';
      _ += "</div>";
    }
    _ += '<div class="drp__date-row">';
    for (const y of x) {
      const D = ["drp__day"];
      y.isOtherMonth && D.push("drp__day--other-month");
      const C = y.date.getDay();
      (C === 0 || C === 6) && D.push("drp__day--weekend");
      const E = e.getDayMetadata(y.date), T = E && E.isDisabled !== void 0 ? E.isDisabled : e.isDateDisabled(y.date);
      T && D.push("drp__day--disabled"), E && E.dayClass && D.push(E.dayClass), e.isToday(y.date) && D.push("drp__day--today");
      let R = !1;
      e.options.selectionMode === "single" ? R = e.isSameDay(y.date, e._selectedDate) : e.options.selectionMode === "multiple" && (R = e._selectedDates.some((V) => e.isSameDay(y.date, V))), R && D.push("drp__day--selected");
      let z = !1, N = !1, k = !1;
      if (e.options.selectionMode === "range") {
        if (z = e.isRangeStart(y.date), N = e.isRangeEnd(y.date), k = e.isInCommittedRange(y.date), z && D.push("drp__day--range-start"), N && D.push("drp__day--range-end"), k && (!T || e.options.shouldHighlightDisabledInRange) && D.push("drp__day--in-range"), e.invalidRangeStart && e.invalidRangeEnd) {
          const V = e.isSameDay(y.date, e.invalidRangeStart), ze = e.isSameDay(y.date, e.invalidRangeEnd), Nn = y.date > e.invalidRangeStart && y.date < e.invalidRangeEnd;
          V && D.push("drp__day--invalid-range-start"), ze && D.push("drp__day--invalid-range-end"), Nn && D.push("drp__day--invalid-range");
        }
      } else if (e.options.selectionMode === "multiple")
        for (const V of e._selectedRanges)
          e.isSameDay(y.date, V.start) && (z = !0, D.push("drp__day--range-start")), e.isSameDay(y.date, V.end) && (N = !0, D.push("drp__day--range-end")), y.date > V.start && y.date < V.end && (k = !0, (!T || e.options.shouldHighlightDisabledInRange) && D.push("drp__day--in-range"));
      const P = `${y.year}-${String(y.month + 1).padStart(2, "0")}-${String(y.day).padStart(2, "0")}`;
      let B = (E == null ? void 0 : E.dayTooltip) || "";
      if (e.options.dayTooltipCallback) {
        const V = {
          date: y.date,
          dateString: P,
          dayNumber: y.day,
          isDisabled: T,
          isSelected: R,
          isStartDate: z,
          isEndDate: N,
          isInRange: k,
          isToday: e.isToday(y.date),
          isWeekend: y.date.getDay() === 0 || y.date.getDay() === 6,
          monthIndex: n,
          element: null,
          // Not available during string rendering
          picker: e
        }, ze = e.options.dayTooltipCallback(V);
        ze !== null && (B = ze);
      }
      const rt = B ? ` data-tooltip="${B.replace(/"/g, "&quot;")}"` : "";
      _ += `<div class="${D.join(" ")}" data-date="${P}" data-day-number="${y.day}" data-weekday="${C}"${rt}>`, _ += `<slot name="day-${P}">${y.day}</slot>`, _ += "</div>";
    }
    _ += "</div>";
  }
  r && (r.innerHTML = _, Rr(e, n, r));
}
function Rr(e, n, t) {
  if (!e.options.renderDayCallback && !e.options.renderDayContentCallback)
    return;
  t.querySelectorAll(".drp__day").forEach((r) => {
    const o = r, i = o.getAttribute("data-date"), s = parseInt(o.getAttribute("data-day-number") || "0", 10);
    if (!i) return;
    const [d, c, l] = i.split("-"), u = new Date(parseInt(d), parseInt(c) - 1, parseInt(l)), p = o.querySelector(`slot[name="day-${i}"]`);
    if (p && p.assignedNodes().length > 0)
      return;
    const g = e.isDateDisabled(u), m = e.isToday(u), f = u.getDay() === 0 || u.getDay() === 6, b = e.options.selectionMode === "single" && e.isSameDay(u, e._selectedDate), w = e.options.selectionMode === "range" && e.isRangeStart(u), M = e.options.selectionMode === "range" && e.isRangeEnd(u), S = e.options.selectionMode === "range" && e.isInCommittedRange(u), _ = {
      date: u,
      dateString: i,
      dayNumber: s,
      isDisabled: g,
      isSelected: b || w || M,
      isStartDate: w,
      isEndDate: M,
      isInRange: S,
      isToday: m,
      isWeekend: f,
      monthIndex: n,
      element: o,
      picker: e
    };
    if (e.options.renderDayCallback)
      try {
        const x = e.options.renderDayCallback(_);
        x != null && (typeof x == "string" ? p && (p.innerHTML = x) : x instanceof HTMLElement && p && (p.innerHTML = "", p.appendChild(x)));
      } catch (x) {
        console.error("[DatePicker] Error in renderDayCallback:", x);
      }
    else if (e.options.renderDayContentCallback)
      try {
        const x = e.options.renderDayContentCallback(_);
        x != null && (typeof x == "string" ? p && (p.innerHTML += x) : x instanceof HTMLElement && p && p.appendChild(x));
      } catch (x) {
        console.error("[DatePicker] Error in renderDayContentCallback:", x);
      }
  });
}
function Gt(e) {
  let n = "";
  for (const t of e.items) {
    const a = t.value === e.currentValue ? "drp__rolling-item--selected" : "", r = t.enabled ? "" : "drp__rolling-item--disabled";
    n += `<div class="drp__rolling-item ${a} ${r}" ${e.valueAttr}="${t.value}" ${e.extraAttrs}><span class="drp__rolling-item-text">${t.label}</span></div>`;
  }
  return n;
}
function Tn(e, n, t) {
  if (!n) return;
  const a = [];
  for (let s = t.yearRange.min; s <= t.yearRange.max; s++)
    a.push({ value: s, label: s, enabled: Fn(e, s) });
  const r = [];
  for (let s = t.monthRange.min - 1; s <= t.monthRange.max - 1; s++)
    r.push({ value: s, label: e.monthNames[s], enabled: ne(e, t.currentYear, s) });
  const o = n.querySelector('[data-list="years"]');
  o && (o.innerHTML = Gt({
    items: a,
    currentValue: t.currentYear,
    valueAttr: "data-year",
    extraAttrs: t.extraAttrs
  }));
  const i = n.querySelector('[data-list="months"]');
  i && (i.innerHTML = Gt({
    items: r,
    currentValue: t.currentMonth,
    valueAttr: "data-month",
    extraAttrs: t.extraAttrs
  }));
}
function Rn(e, n) {
  const t = e.calendar.querySelector(`.drp__month[data-month-index="${n}"]`);
  if (!t) return;
  const a = t.querySelector(".drp__rolling-selector");
  a == null || a.classList.add("drp__rolling-selector--visible");
  const r = e._monthDates[n];
  Tn(e, a, {
    yearRange: Cn(e.options.rollingYearRange, r.getFullYear(), e),
    monthRange: En(e.options.rollingMonthRange),
    currentYear: r.getFullYear(),
    currentMonth: r.getMonth(),
    extraAttrs: `data-month-index="${n}"`
  });
}
function Lr(e) {
  if (!e.options.isUnifiedNavigationEnabled || !e.unifiedRollingSelector) return;
  e.unifiedRollingSelector.classList.add("drp__unified-rolling-selector--visible");
  const n = e.options.unifiedNavigationAnchorIndex ?? 0, t = e._monthDates[n];
  Tn(e, e.unifiedRollingSelector, {
    yearRange: e.getAvailableYearRange(),
    monthRange: e.getAvailableMonthRange(),
    currentYear: t.getFullYear(),
    currentMonth: t.getMonth(),
    extraAttrs: 'data-unified="true"'
  });
}
function $r(e) {
  const n = e.calendar.querySelector(".drp__time-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, second: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), r = t.hour !== null ? t.hour : a.getHours(), o = t.minute !== null ? t.minute : a.getMinutes(), i = t.second !== null ? t.second : a.getSeconds(), s = e.options.timeStep || 1, d = e.options.hourCycle === "h12", c = !!e.forceTimePickerScroll;
  e.forceTimePickerScroll = !1;
  const l = (g, m, f, b) => {
    let w = "";
    for (const M of g) {
      const S = f !== null && M === f ? "drp__rolling-item--selected" : "", _ = M === m ? 'data-time-focus="true"' : "", x = String(M).padStart(2, "0");
      w += `<div class="drp__rolling-item ${S}" ${b}="${M}" ${_}><span class="drp__rolling-item-text">${x}</span></div>`;
    }
    return w;
  }, u = (g) => {
    g && requestAnimationFrame(() => {
      const m = g.querySelector('[data-time-focus="true"]');
      if (!m) return;
      const f = g, b = f.getBoundingClientRect(), M = m.getBoundingClientRect().top - b.top + f.scrollTop, S = M + m.offsetHeight;
      if (!c && M >= f.scrollTop && S <= f.scrollTop + f.clientHeight)
        return;
      const _ = M - (f.clientHeight - m.offsetHeight) / 2;
      f.scrollTo({ top: Math.max(0, _), behavior: "auto" });
    });
  }, p = n.querySelector('[data-time-list="hours"]');
  if (p) {
    if (d) {
      const g = [];
      for (let b = 1; b <= 12; b++) g.push(b);
      const m = e.toDisplayHour(r), f = t.hour !== null ? e.toDisplayHour(t.hour) : null;
      p.innerHTML = l(g, m, f, "data-hour12");
    } else {
      const g = [];
      for (let f = 0; f < 24; f++) g.push(f);
      const m = t.hour;
      p.innerHTML = l(g, r, m, "data-hour");
    }
    u(p);
  }
  const h = n.querySelector('[data-time-list="minutes"]');
  if (h) {
    const g = [];
    for (let b = 0; b < 60; b += s) g.push(b);
    const m = Math.floor(o / s) * s, f = t.minute !== null ? Math.floor(t.minute / s) * s : null;
    h.innerHTML = l(g, m, f, "data-minute"), u(h);
  }
  if (e.options.isSecondsShown) {
    const g = n.querySelector('[data-time-list="seconds"]');
    if (g) {
      const m = [];
      for (let w = 0; w < 60; w += s) m.push(w);
      const f = Math.floor(i / s) * s, b = t.second !== null ? Math.floor(t.second / s) * s : null;
      g.innerHTML = l(m, f, b, "data-second"), u(g);
    }
  }
  if (d) {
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
function zr(e) {
  const n = e.calendar.querySelector(".drp__clock-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), r = t.hour !== null ? t.hour : a.getHours(), o = t.minute !== null ? t.minute : a.getMinutes(), i = e.options.hourCycle === "h12", s = e.options.timeStep || 1, d = e.clockStep || "hours", c = n.querySelector(".drp__clock-header");
  if (c) {
    const u = i ? e.toDisplayHour(r) : r, p = String(u).padStart(2, "0"), h = String(o).padStart(2, "0"), g = d === "hours" ? "drp__clock-header-digit--active" : "", m = d === "minutes" ? "drp__clock-header-digit--active" : "";
    let f = "";
    i && (f = `<span class="drp__clock-header-ampm">${(t.ampm ?? (r >= 12 ? "pm" : "am")) === "pm" ? e.localeStrings.pm : e.localeStrings.am}</span>`), c.innerHTML = `
            <button type="button" class="drp__clock-header-digit ${g}" data-clock-step="hours">${p}</button>
            <span class="drp__clock-header-sep">:</span>
            <button type="button" class="drp__clock-header-digit ${m}" data-clock-step="minutes">${h}</button>
            ${f}
        `;
  }
  const l = n.querySelector(".drp__clock-face");
  if (l) {
    const u = getComputedStyle(l), p = parseFloat(u.width) || 280, h = document.createElement("div");
    h.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;height:0", l.appendChild(h);
    const g = (y, D) => {
      h.style.width = `var(${y})`;
      const C = h.offsetWidth;
      return C > 0 ? C : p * D;
    }, m = g("--drp-clock-radius-outer", 11 / 28), f = g("--drp-clock-radius-inner", 7.5 / 28), b = g("--drp-clock-radius-minute", 11 / 28);
    h.remove();
    const w = m / p * 100, M = f / p * 100, S = b / p * 100, _ = (y, D) => {
      const C = D * Math.PI / 180;
      return {
        left: 50 + y * Math.cos(C),
        top: 50 + y * Math.sin(C)
      };
    };
    let x = "";
    if (d === "hours") {
      const y = r;
      for (let D = 1; D <= 12; D++) {
        const C = D * 30 - 90, E = _(w, C);
        let T = !1;
        i ? T = e.toDisplayHour(y) === D : T = y === D;
        const R = T ? "drp__clock-number--selected" : "", z = i ? `data-clock-hour12="${D}"` : `data-clock-hour="${D}"`;
        x += `<button type="button" class="drp__clock-number ${R}" ${z} style="left:${E.left}%;top:${E.top}%">${D}</button>`;
      }
      if (!i)
        for (let D = 13; D <= 24; D++) {
          const E = (D === 24 ? 12 : D - 12) * 30 - 90, T = _(M, E), R = D === 24 ? 0 : D;
          x += `<button type="button" class="drp__clock-number drp__clock-number--inner ${y === R ? "drp__clock-number--selected" : ""}" data-clock-hour="${R}" style="left:${T.left}%;top:${T.top}%">${D}</button>`;
        }
    } else {
      const y = s >= 5 ? s : 5, D = 60 / y, C = Math.round(o / y) * y % 60;
      for (let E = 0; E < D; E++) {
        const T = E * y, R = E * (360 / D) - 90, z = _(S, R), k = C === T ? "drp__clock-number--selected" : "", P = String(T).padStart(2, "0");
        x += `<button type="button" class="drp__clock-number ${k}" data-clock-minute="${T}" style="left:${z.left}%;top:${z.top}%">${P}</button>`;
      }
    }
    let I = 0, L = "drp__clock-hand--outer";
    d === "hours" ? i ? I = e.toDisplayHour(r) % 12 * 30 : r === 0 || r > 12 ? (I = (r === 0 ? 12 : r - 12) % 12 * 30, L = "drp__clock-hand--inner") : I = r % 12 * 30 : (I = o * 6, L = "drp__clock-hand--minute"), x += `<div class="drp__clock-hand ${L}" style="transform:rotate(${I}deg)"></div>`, l.innerHTML = x, l.dataset.clockMode = d;
  }
  if (i) {
    const u = n.querySelector(".drp__clock-ampm");
    if (u) {
      const p = t.ampm ?? (r >= 12 ? "pm" : "am"), h = p === "am" ? "drp__clock-ampm-button--selected" : "", g = p === "pm" ? "drp__clock-ampm-button--selected" : "";
      u.innerHTML = `
                <button type="button" class="drp__clock-ampm-button ${h}" data-clock-ampm="am">${e.localeStrings.am}</button>
                <button type="button" class="drp__clock-ampm-button ${g}" data-clock-ampm="pm">${e.localeStrings.pm}</button>
            `;
    }
  }
}
function kr(e) {
  const n = e.calendar.querySelector(".drp__wheel-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, second: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), r = t.hour !== null ? t.hour : a.getHours(), o = t.minute !== null ? t.minute : a.getMinutes(), i = t.second !== null ? t.second : a.getSeconds(), s = t.ampm ?? (r >= 12 ? "pm" : "am"), d = e.options.timeStep || 1, c = e.options.hourCycle === "h12", l = !!e.forceWheelScroll;
  e.forceWheelScroll = !1;
  const u = (h, g) => {
    if (h._wheelWired) return;
    h._wheelWired = !0;
    let m = null;
    h.addEventListener("scroll", () => {
      e.wheelScrollLock || (m !== null && window.clearTimeout(m), m = window.setTimeout(() => {
        m = null, e.commitWheelScroll(h, g);
      }, 120));
    }, { passive: !0 });
  }, p = (h, g, m) => {
    const f = n.querySelector(`[data-wheel-list="${h}"]`);
    if (!f) return;
    let b = "";
    for (const w of g) {
      const M = w.selected ? " drp__wheel-item--selected" : "", S = w.value === m ? ' data-wheel-focus="true"' : "";
      b += `<div class="drp__wheel-item${M}" data-wheel-value="${w.value}"${S}>${w.label}</div>`;
    }
    f.innerHTML = b, u(f, h), requestAnimationFrame(() => {
      const w = f.querySelector('[data-wheel-focus="true"]');
      if (!w) return;
      const M = w.offsetHeight || 36, S = w.offsetTop - (f.clientHeight - M) / 2, _ = Math.max(0, S), x = !l && Math.abs(f.scrollTop - _) < 2;
      console.log("[wheel] render-center", {
        listKey: h,
        focusValue: m,
        focusedOffsetTop: w.offsetTop,
        focusedOffsetHeight: w.offsetHeight,
        itemH: M,
        clientHeight: f.clientHeight,
        target: S,
        desired: _,
        currentScrollTop: f.scrollTop,
        forceScroll: l,
        skip: x
      }), !x && (e.wheelScrollLock = !0, f.scrollTo({ top: _, behavior: "auto" }), window.setTimeout(() => {
        e.wheelScrollLock = !1;
      }, 50));
    });
  };
  if (c) {
    const h = [], g = e.toDisplayHour(r), m = t.hour !== null ? e.toDisplayHour(t.hour) : null;
    for (let f = 1; f <= 12; f++)
      h.push({
        value: String(f),
        label: String(f).padStart(2, "0"),
        selected: m !== null && m === f
      });
    p("hours", h, String(g));
  } else {
    const h = [];
    for (let g = 0; g < 24; g++)
      h.push({
        value: String(g),
        label: String(g).padStart(2, "0"),
        selected: t.hour !== null && t.hour === g
      });
    p("hours", h, String(r));
  }
  {
    const h = [], g = Math.floor(o / d) * d, m = t.minute !== null ? Math.floor(t.minute / d) * d : null;
    for (let f = 0; f < 60; f += d)
      h.push({
        value: String(f),
        label: String(f).padStart(2, "0"),
        selected: m !== null && m === f
      });
    p("minutes", h, String(g));
  }
  if (e.options.isSecondsShown) {
    const h = [], g = Math.floor(i / d) * d, m = t.second !== null ? Math.floor(t.second / d) * d : null;
    for (let f = 0; f < 60; f += d)
      h.push({
        value: String(f),
        label: String(f).padStart(2, "0"),
        selected: m !== null && m === f
      });
    p("seconds", h, String(g));
  }
  if (c) {
    const h = [
      { value: "am", label: e.localeStrings.am, selected: t.ampm === "am" },
      { value: "pm", label: e.localeStrings.pm, selected: t.ampm === "pm" }
    ];
    p("ampm", h, s);
  }
}
function Nr(e) {
  const n = e.calendar.querySelector(".drp__compact-picker");
  if (!n) return;
  const t = e._selectedTime || { hour: null, minute: null, second: null, ampm: null }, a = e.timePickerOpenSnapshot || /* @__PURE__ */ new Date(), r = t.hour !== null ? t.hour : a.getHours(), o = t.minute !== null ? t.minute : a.getMinutes(), i = t.second !== null ? t.second : a.getSeconds(), s = e.options.hourCycle === "h12", d = (l, u, p) => {
    const h = n.querySelector(`[data-compact-field="${l}"]`);
    if (!h || h.isContentEditable) return;
    const g = String(u).padStart(2, "0");
    h.textContent !== g && (h.textContent = g), h.classList.toggle("drp__compact-pill--committed", p);
  }, c = s ? e.toDisplayHour(r) : r;
  if (d("hours", c, t.hour !== null), d("minutes", o, t.minute !== null), e.options.isSecondsShown && d("seconds", i, t.second !== null), s) {
    const l = t.ampm ?? (r >= 12 ? "pm" : "am");
    n.querySelectorAll("[data-compact-ampm]").forEach((p) => {
      const h = p, g = h.dataset.compactAmpm === l;
      h.classList.toggle("drp__compact-ampm-button--selected", g);
    });
  }
}
function je(e, n) {
  var a;
  const t = (a = e.loaders) == null ? void 0 : a.summary;
  t && (n.classList.remove("drp__summary--hidden"), n.classList.add("drp__summary--loading", "drp__summary--visible"), t.parentNode !== n && n.appendChild(t));
}
function We(e) {
  if (e.options.selectionMode !== "range") return;
  const n = e.summaryElement || e.calendar.querySelector(".drp__summary");
  if (n) {
    if (e.summaryOverride != null) {
      n.className = "drp__summary drp__summary--visible", n.innerHTML = e.summaryOverride, je(e, n);
      return;
    }
    if (e._selectedStartDate && e._selectedEndDate) {
      let t, a, r, o, i;
      if (e._selectedRanges.length > 0)
        i = e.selectedRanges, a = i.reduce(
          (d, c) => d.concat(e.getEnabledDatesInRange(c.start, c.end)),
          []
        ), o = a, t = a.length;
      else if (e.options.disabledDatesHandling === "individual" || e.options.disabledDatesHandling === "split")
        a = e.getEnabledDatesInRange(
          e._selectedStartDate,
          e._selectedEndDate
        ), t = a.length, o = a, e.options.disabledDatesHandling === "split" && (i = e.splitRangeByDisabled(
          e._selectedStartDate,
          e._selectedEndDate
        ));
      else if (e.options.disabledDatesHandling === "allow") {
        a = e.getEnabledDatesInRange(
          e._selectedStartDate,
          e._selectedEndDate
        ), r = e.getDisabledDatesInRange(
          e._selectedStartDate,
          e._selectedEndDate
        );
        const d = 1e3 * 60 * 60 * 24, c = e._selectedEndDate.getTime() - e._selectedStartDate.getTime();
        t = Math.floor(c / d) + 1;
      } else {
        const c = e._selectedEndDate.getTime() - e._selectedStartDate.getTime();
        t = Math.floor(c / 864e5) + 1;
      }
      const s = t > 0 ? t - 1 : 0;
      if (n.className = "drp__summary drp__summary--visible", e.options.formatSummaryCallback) {
        const d = {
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
        a && (d.enabledDates = a), r && (d.disabledDates = r), o && (d.dates = o), i && (d.dateRanges = i), n.innerHTML = e.options.formatSummaryCallback(d);
      } else
        n.innerHTML = `
                <span class="drp__summary-count">${t} ${t === 1 ? e.localeStrings.day : e.localeStrings.days}</span>
                <span>, </span>
                <span class="drp__summary-count">${s} ${s === 1 ? e.localeStrings.night : e.localeStrings.nights}</span>
            `;
    } else
      n.className = "drp__summary drp__summary--hidden", n.innerHTML = "";
    je(e, n);
  }
}
function Ln(e) {
  if (e.options.selectionMode !== "range") return;
  const n = e.summaryElement || e.calendar.querySelector(".drp__summary");
  if (n) {
    if (e.summaryOverride != null) {
      n.className = "drp__summary drp__summary--visible", n.innerHTML = e.summaryOverride, je(e, n);
      return;
    }
    if (e.dragPreviewStart && e.dragPreviewEnd) {
      let t, a, r, o, i;
      if (e.options.disabledDatesHandling === "individual" || e.options.disabledDatesHandling === "split")
        a = e.getEnabledDatesInRange(
          e.dragPreviewStart,
          e.dragPreviewEnd
        ), t = a.length, o = a, e.options.disabledDatesHandling === "split" && (i = e.splitRangeByDisabled(
          e.dragPreviewStart,
          e.dragPreviewEnd
        ));
      else if (e.options.disabledDatesHandling === "allow") {
        a = e.getEnabledDatesInRange(
          e.dragPreviewStart,
          e.dragPreviewEnd
        ), r = e.getDisabledDatesInRange(
          e.dragPreviewStart,
          e.dragPreviewEnd
        );
        const d = 1e3 * 60 * 60 * 24, c = e.dragPreviewEnd.getTime() - e.dragPreviewStart.getTime();
        t = Math.floor(c / d) + 1;
      } else {
        const c = e.dragPreviewEnd.getTime() - e.dragPreviewStart.getTime();
        t = Math.floor(c / 864e5) + 1;
      }
      const s = t > 0 ? t - 1 : 0;
      if (n.className = "drp__summary drp__summary--visible", e.options.formatSummaryCallback) {
        const d = {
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
        a && (d.enabledDates = a), r && (d.disabledDates = r), o && (d.dates = o), i && (d.dateRanges = i), n.innerHTML = e.options.formatSummaryCallback(d);
      } else
        n.innerHTML = `
                <span style="opacity: 0.7;">${e.localeStrings.preview}: </span>
                <span class="drp__summary-count">${t} ${t === 1 ? e.localeStrings.day : e.localeStrings.days}</span>
                <span>, </span>
                <span class="drp__summary-count">${s} ${s === 1 ? e.localeStrings.night : e.localeStrings.nights}</span>
            `;
    }
    je(e, n);
  }
}
function Pr(e) {
  if (e.calendar.querySelectorAll(
    ".drp__day--hover-preview, .drp__day--hover-preview-invalid"
  ).forEach((d) => {
    d.classList.remove(
      "drp__day--hover-preview",
      "drp__day--hover-preview-invalid"
    );
  }), !e._selectedStartDate || e._selectedEndDate || !e.hoverPreviewEnd || e.isDragging) return;
  let n = e._selectedStartDate, t = e.hoverPreviewEnd;
  t < n && ([n, t] = [t, n]);
  const a = e.options.disabledDatesHandling;
  let r = "drp__day--hover-preview", o = !1;
  if (a === "prevent" && e.hasDisabledDatesInRange(n, t))
    r = "drp__day--hover-preview-invalid";
  else if (a === "block" && e.hasDisabledDatesInRange(n, t)) {
    if (t = e.findLastEnabledBeforeGap(n, t), t < n) return;
  } else a === "split" && (o = !0);
  const i = e._selectedStartDate.getTime();
  e.calendar.querySelectorAll(".drp__day").forEach((d) => {
    const c = d.dataset.date;
    if (!c) return;
    const [l, u, p] = c.split("-").map(Number), h = new Date(l, u - 1, p);
    if (h >= n && h <= t) {
      if (h.getTime() === i || o && d.classList.contains("drp__day--disabled")) return;
      d.classList.add(r);
    }
  });
}
function Hr(e) {
  if (e.calendar.querySelectorAll(".drp__day--drag-preview, .drp__day--drag-invalid").forEach((r) => {
    r.classList.remove("drp__day--drag-preview", "drp__day--drag-invalid");
  }), !e.dragPreviewStart || !e.dragPreviewEnd) return;
  const t = e.options.disabledDatesHandling === "block" && e.hasDisabledDatesInRange(e.dragPreviewStart, e.dragPreviewEnd);
  e.calendar.querySelectorAll(".drp__day").forEach((r) => {
    const o = r.dataset.date;
    if (!o) return;
    const [i, s, d] = o.split("-").map(Number), c = new Date(i, s - 1, d);
    c >= e.dragPreviewStart && c <= e.dragPreviewEnd && (r.classList.add("drp__day--drag-preview"), t && r.classList.add("drp__day--drag-invalid"));
  }), Ln(e);
}
const Ke = ["selection", "navigation", "actions", "open"];
function $n(e) {
  return e === void 0 ? Ke.slice() : Array.isArray(e) ? e : [e];
}
function it(e, n) {
  for (const t of $n(n)) e._lockedAspects.add(t);
  Ht(e);
}
function st(e, n) {
  for (const t of $n(n)) e._lockedAspects.delete(t);
  Ht(e);
}
function Or(e, n) {
  return e._lockedAspects.has(n);
}
function Ht(e) {
  const n = e.calendar;
  if (n && n.classList) {
    for (const t of Ke)
      n.classList.toggle(`drp__picker--locked-${t}`, e._lockedAspects.has(t));
    n.classList.toggle("drp__picker--locked", e._lockedAspects.size > 0);
  }
  e.input && (e.input.readOnly = e._lockedAspects.has("selection"));
}
const yt = {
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
function Re(e) {
  if (e !== "auto")
    return e;
  if (typeof navigator < "u" && navigator.language) {
    const n = navigator.language.split("-")[0].toLowerCase();
    return yt[n] ? n : "en";
  }
  return "en";
}
function Xt(e, n) {
  const t = Re(e), a = yt[t] || yt.en;
  return n ? { ...a, ...n } : a;
}
function Jt(e) {
  const n = Re(e);
  try {
    const t = new Intl.DateTimeFormat(n, { weekday: "short" }), a = [];
    for (let r = 0; r < 7; r++) {
      const o = new Date(2017, 0, r + 1);
      a.push(t.format(o));
    }
    return a;
  } catch (t) {
    return Y.warn("getWeekdayNames() - Intl.DateTimeFormat failed, using English weekdays", t), ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  }
}
function Qt(e) {
  const n = Re(e);
  try {
    const t = new Intl.DateTimeFormat(n, { month: "long" }), a = [];
    for (let r = 0; r < 12; r++) {
      const o = new Date(2017, r, 1);
      a.push(t.format(o));
    }
    return a;
  } catch (t) {
    return Y.warn("getMonthNames() - Intl.DateTimeFormat failed, using English months", t), [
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
class Fr {
  constructor(n, t, a = {}) {
    v(this, "element");
    v(this, "target");
    v(this, "opts");
    v(this, "showTimer");
    v(this, "hideTimer");
    v(this, "autoUpdateCleanup");
    v(this, "onEnter", () => this.scheduleShow());
    v(this, "onLeave", () => this.scheduleHide());
    this.target = n, this.opts = {
      container: a.container ?? document.body,
      showDelay: a.showDelay ?? 300,
      hideDelay: a.hideDelay ?? 100,
      placement: a.placement ?? "top",
      offsetDistance: a.offsetDistance ?? 8,
      className: a.className ?? "drp__tooltip",
      visibleClassName: a.visibleClassName ?? "drp__tooltip--visible"
    }, this.element = document.createElement("div"), this.element.className = this.opts.className, this.element.textContent = t, this.opts.container.appendChild(this.element), n.addEventListener("mouseenter", this.onEnter), n.addEventListener("mouseleave", this.onLeave);
  }
  setText(n) {
    this.element.textContent = n;
  }
  scheduleShow() {
    this.hideTimer !== void 0 && (clearTimeout(this.hideTimer), this.hideTimer = void 0), this.showTimer = window.setTimeout(() => this.show(), this.opts.showDelay);
  }
  scheduleHide() {
    this.showTimer !== void 0 && (clearTimeout(this.showTimer), this.showTimer = void 0), this.hideTimer = window.setTimeout(() => this.hide(), this.opts.hideDelay);
  }
  show() {
    var n;
    this.element.classList.add(this.opts.visibleClassName), (n = this.autoUpdateCleanup) == null || n.call(this), this.autoUpdateCleanup = gn(this.target, this.element, () => {
      $t(this.target, this.element, {
        placement: this.opts.placement,
        strategy: "fixed",
        middleware: [
          Tt(this.opts.offsetDistance),
          Lt(),
          Rt({ padding: 8 })
        ]
      }).then(({ x: t, y: a }) => {
        Object.assign(this.element.style, {
          left: `${t}px`,
          top: `${a}px`
        });
      });
    });
  }
  hide() {
    var n;
    this.element.classList.remove(this.opts.visibleClassName), (n = this.autoUpdateCleanup) == null || n.call(this), this.autoUpdateCleanup = void 0;
  }
  destroy() {
    var n;
    this.showTimer !== void 0 && clearTimeout(this.showTimer), this.hideTimer !== void 0 && clearTimeout(this.hideTimer), (n = this.autoUpdateCleanup) == null || n.call(this), this.target.removeEventListener("mouseenter", this.onEnter), this.target.removeEventListener("mouseleave", this.onLeave), this.element.remove();
  }
}
function Br() {
  const e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
  let t = null, a = !1, r = !1;
  const o = () => {
    e.forEach((s) => s());
  }, i = () => {
    n.forEach((s) => s());
  };
  return {
    subscribe(s, d) {
      const c = s === "window" ? e : n;
      return c.add(d), {
        unsubscribe: () => {
          c.delete(d);
        }
      };
    },
    init(s) {
      a || (window.addEventListener("scroll", o, { capture: !0, passive: !0 }), a = !0), s && !r && (t = s, s.addEventListener("scroll", i, { passive: !0 }), r = !0);
    },
    destroy() {
      a && (window.removeEventListener("scroll", o, !0), a = !1), t && r && (t.removeEventListener("scroll", i), r = !1), t = null, e.clear(), n.clear();
    }
  };
}
function Yr() {
  const e = {
    outsideClick: /* @__PURE__ */ new Set(),
    calendarClick: /* @__PURE__ */ new Set()
  };
  let n = null, t = null, a = null, r = !1, o = !1;
  const i = (l, u) => {
    for (const p of e[l])
      if (p(u) === !0)
        return !0;
    return !1;
  }, s = (l) => {
    o = !0;
    const u = l, p = u.composedPath(), h = p[0] || u.target;
    i("calendarClick", {
      target: h,
      event: u,
      path: p
    });
  }, d = () => {
    setTimeout(() => {
      o && (o = !1);
    }, 10);
  }, c = (l) => {
    var w;
    if (!n) return;
    if (o) {
      o = !1;
      return;
    }
    const u = l, p = u.composedPath ? u.composedPath() : [], h = p[0] || u.target, g = p.includes(n), m = t && p.includes(t), f = a && p.includes(a), b = (w = h.closest) == null ? void 0 : w.call(h, "[data-calendar-button]");
    !g && !m && !f && !b && i("outsideClick", {
      target: h,
      event: u,
      path: p
    });
  };
  return {
    subscribe(l, u) {
      return e[l].add(u), {
        unsubscribe: () => {
          e[l].delete(u);
        }
      };
    },
    init(l, u, p) {
      n = l, t = u || null, a = p || null, l.addEventListener("mousedown", s), l.addEventListener("mouseup", d), r || (document.addEventListener("click", c, !0), r = !0);
    },
    updateReferences(l, u) {
      t = l || null, a = u || null;
    },
    destroy() {
      n && (n.removeEventListener("mousedown", s), n.removeEventListener("mouseup", d)), r && (document.removeEventListener("click", c, !0), r = !1), n = null, t = null, a = null, o = !1, Object.values(e).forEach((l) => l.clear());
    }
  };
}
const zn = '@layer variables,component,overrides;@layer variables{:host{display:block}:host,:root{--drp-rem: 10px;--drp-font-family: var(--base-font-family, inherit);font-family:var(--drp-font-family);--drp-spacing-xs: calc(.4 * var(--drp-rem));--drp-spacing-sm: calc(.8 * var(--drp-rem));--drp-spacing-md: calc(1.6 * var(--drp-rem));--drp-spacing-lg: calc(2.4 * var(--drp-rem));--drp-spacing-xl: calc(3.2 * var(--drp-rem));--drp-font-size-2xs: calc(var(--base-font-size-2xs, 1) * var(--drp-rem));--drp-font-size-xs: calc(var(--base-font-size-xs, 1.2) * var(--drp-rem));--drp-font-size-sm: calc(var(--base-font-size-sm, 1.4) * var(--drp-rem));--drp-font-size-base: calc(var(--base-font-size-base, 1.6) * var(--drp-rem));--drp-font-size-lg: calc(var(--base-font-size-lg, 1.8) * var(--drp-rem));--drp-font-size-xl: calc(var(--base-font-size-xl, 2) * var(--drp-rem));--drp-font-size-2xl: calc(var(--base-font-size-2xl, 2.4) * var(--drp-rem));--drp-font-weight-normal: var(--base-font-weight-normal, 400);--drp-font-weight-medium: var(--base-font-weight-medium, 500);--drp-font-weight-semibold: var(--base-font-weight-semibold, 600);--drp-line-height-tight: var(--base-line-height-tight, 1.25);--drp-line-height-normal: var(--base-line-height-normal, 1.5);--drp-line-height-relaxed: var(--base-line-height-relaxed, 1.75);--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, light-dark(#ffffff, #1a1a1a)));--drp-border-color: var(--base-border-color, light-dark(#e5e7eb, #3a3a3a));--drp-border: var(--base-border, var(--drp-border-width-base) solid var(--drp-border-color));--drp-primary-bg: var(--base-hover-bg, color-mix(in srgb, var(--drp-text-primary) 8%, var(--base-main-bg, light-dark(#ffffff, #1a1a1a))));--drp-primary-bg-hover: var(--base-active-bg, color-mix(in srgb, var(--drp-text-primary) 14%, var(--base-main-bg, light-dark(#ffffff, #1a1a1a))));--drp-accent-color: var(--base-accent-color, #3b82f6);--drp-accent-color-hover: var(--base-accent-color-hover, #2563eb);--drp-text-primary: var(--base-text-color-1, light-dark(#111827, #f5f5f5));--drp-text-secondary: var(--base-text-color-3, light-dark(#6b7280, #a3a3a3));--drp-text-color-on-accent: var(--base-text-color-on-accent, #ffffff);--drp-button-accent-text-color: var(--drp-text-color-on-accent);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, light-dark(#111827, #f5f5f5)));--drp-tooltip-text-color: var(--base-tooltip-text-color, light-dark(#ffffff, #1a1a1a));--drp-loader-overlay-bg: light-dark(rgba(255, 255, 255, .8), rgba(26, 26, 26, .8));--drp-loader-size: 40px;--drp-loader-inline-size: 1em;--drp-loader-border-width: 4px;--drp-loader-color: var(--drp-border-color);--drp-loader-accent: var(--drp-accent-color);--drp-border-width-base: 1px;--drp-border-radius-sm: calc(var(--base-border-radius-sm, .4) * var(--drp-rem));--drp-border-radius-md: calc(var(--base-border-radius-md, .6) * var(--drp-rem));--drp-border-radius-lg: calc(var(--base-border-radius-lg, .8) * var(--drp-rem));--drp-border-radius: var(--drp-border-radius-md);--drp-shadow-xl: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--drp-transition-fast: .15s;--drp-easing-snappy: cubic-bezier(.4, 0, .2, 1);--drp-z-index-dropdown: 9500;--drp-z-index-modal-backdrop: 9700;--drp-z-index-modal: 9800;--drp-z-index-tooltip: 9999;--drp-modal-gap: 16px;--drp-modal-backdrop-bg: rgba(0, 0, 0, .45);--drp-modal-transition: .15s ease-out;--drp-modal-width-xs: calc(100vw - 2 * var(--drp-modal-gap));--drp-modal-width-sm: calc(100vw - 2 * var(--drp-modal-gap));--drp-modal-width-md: 900px;--drp-modal-width-lg: 1100px;--drp-input-padding-h: calc(1.2 * var(--drp-rem));--drp-grid-columns: 3;--drp-grid-rows: 2;--drp-opacity-disabled: .6;--drp-opacity-other-month: .5;--drp-opacity-hover: .8;--drp-opacity-dragging: .7;--drp-opacity-locked: var(--drp-opacity-disabled, .6);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, light-dark(#ffffff, #1a1a1a)));--drp-input-color: var(--base-input-color, var(--drp-text-primary));--drp-input-border: var(--base-input-border, var(--drp-border));--drp-input-border-hover: var(--base-input-border-hover, var(--drp-border-width-base) solid var(--drp-accent-color));--drp-input-border-focus: var(--base-input-border-focus, var(--drp-border-width-base) solid var(--drp-accent-color));--drp-input-placeholder-color: var(--base-input-placeholder-color, var(--drp-text-secondary));--drp-input-bg-disabled: var(--base-input-bg-disabled, var(--drp-primary-bg));--drp-input-focus-shadow-color: rgba(59, 130, 246, .1);--drp-input-focus-shadow-size: 3px;--drp-input-icon-opacity: .6;--drp-input-size-xs-font: var(--drp-font-size-xs);--drp-input-size-xs-padding-v: var(--drp-spacing-xs);--drp-input-size-xs-padding-h: calc(.8 * var(--drp-rem));--drp-input-size-xs-height: calc(var(--base-input-size-xs-height, 3.1) * var(--drp-rem));--drp-input-size-xs-icon-size: .75em;--drp-input-size-sm-font: calc(1.3 * var(--drp-rem));--drp-input-size-sm-padding-v: calc(.5 * var(--drp-rem));--drp-input-size-sm-padding-h: var(--drp-spacing-sm);--drp-input-size-sm-height: calc(var(--base-input-size-sm-height, 3.3) * var(--drp-rem));--drp-input-size-sm-icon-size: .875em;--drp-input-size-md-font: calc(1.4 * var(--drp-rem));--drp-input-size-md-padding-v: var(--drp-spacing-sm);--drp-input-size-md-padding-h: calc(1.2 * var(--drp-rem));--drp-input-size-md-height: calc(var(--base-input-size-md-height, 3.5) * var(--drp-rem));--drp-input-size-md-icon-size: 1em;--drp-input-size-lg-font: calc(1.6 * var(--drp-rem));--drp-input-size-lg-padding-v: calc(1 * var(--drp-rem));--drp-input-size-lg-padding-h: calc(1.4 * var(--drp-rem));--drp-input-size-lg-height: calc(var(--base-input-size-lg-height, 3.8) * var(--drp-rem));--drp-input-size-lg-icon-size: 1.125em;--drp-input-size-xl-font: calc(1.8 * var(--drp-rem));--drp-input-size-xl-padding-v: calc(1.2 * var(--drp-rem));--drp-input-size-xl-padding-h: calc(1.6 * var(--drp-rem));--drp-input-size-xl-height: calc(var(--base-input-size-xl-height, 4.1) * var(--drp-rem));--drp-input-size-xl-icon-size: 1.25em;--drp-header-text-color: var(--drp-text-primary);--drp-header-bg-hover: var(--drp-primary-bg);--drp-header-bg-active: var(--drp-primary-bg-hover);--drp-nav-text-color: var(--drp-text-primary);--drp-nav-border-color: var(--drp-border-color);--drp-nav-border: var(--drp-border-width-base) solid var(--drp-nav-border-color);--drp-nav-bg-hover: var(--drp-primary-bg);--drp-nav-bg-active: var(--drp-primary-bg-hover);--drp-nav-border-hover: var(--drp-accent-color);--drp-nav-border-hover-full: var(--drp-border-width-base) solid var(--drp-nav-border-hover);--drp-nav-size: calc(3.2 * var(--drp-rem));--drp-time-picker-gap: var(--drp-spacing-sm);--drp-time-picker-padding: 0;--drp-time-picker-roll-min-width: calc(6 * var(--drp-rem));--drp-time-picker-roll-min-height: calc(18 * var(--drp-rem));--drp-time-picker-label-color: var(--drp-text-secondary);--drp-time-picker-label-font-size: var(--drp-font-size-sm);--drp-time-picker-label-font-weight: var(--drp-font-weight-semibold);--drp-time-picker-main-gap: var(--drp-spacing-lg);--drp-datetime-min-width: calc(56 * var(--drp-rem));--drp-clock-size: calc(28 * var(--drp-rem));--drp-clock-face-bg: var(--drp-rolling-bg);--drp-clock-radius-outer: 39.2857%;--drp-clock-radius-inner: 26.7857%;--drp-clock-radius-minute: 39.2857%;--drp-clock-number-size: 12.8571%;--drp-clock-number-size-inner: 10.7143%;--drp-clock-number-font-size: var(--drp-font-size-sm);--drp-clock-number-color: var(--drp-text-primary);--drp-clock-number-bg-hover: light-dark( color-mix(in srgb, var(--drp-accent-color) calc(var(--drp-day-hover-preview-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-accent-color) calc(var(--drp-day-hover-preview-bg-opacity-dark) * 100%), transparent) );--drp-clock-number-rim-color: var(--drp-accent-color);--drp-clock-number-rim-width: 2px;--drp-clock-hand-color: var(--drp-accent-color);--drp-clock-hand-width: 2px;--drp-clock-hand-pivot-size: calc(.8 * var(--drp-rem));--drp-clock-header-digit-font-size: var(--drp-font-size-2xl);--drp-clock-header-digit-color: var(--drp-text-secondary);--drp-clock-header-digit-color-active: var(--drp-accent-color);--drp-clock-header-sep-color: var(--drp-text-secondary);--drp-clock-ampm-color: var(--drp-text-secondary);--drp-clock-ampm-color-selected: var(--drp-text-color-on-accent);--drp-clock-ampm-bg-selected: var(--drp-accent-color);--drp-wheel-bg: var(--drp-rolling-bg);--drp-wheel-band-bg: color-mix(in srgb, var(--drp-accent-color) 8%, transparent);--drp-wheel-item-height: calc(3.6 * var(--drp-rem));--drp-wheel-item-font-size: var(--drp-font-size-lg);--drp-wheel-item-color: var(--drp-text-secondary);--drp-wheel-item-color-hover: var(--drp-text-primary);--drp-wheel-item-color-selected: var(--drp-accent-color);--drp-wheel-column-gap: var(--drp-spacing-xs);--drp-wheel-column-min-width: calc(5 * var(--drp-rem));--drp-wheel-ampm-min-width: calc(6 * var(--drp-rem));--drp-wheel-min-height: calc(18 * var(--drp-rem));--drp-wheel-fade-height: calc(var(--drp-wheel-item-height) * 1.8);--drp-wheel-header-height: calc(var(--drp-time-picker-label-font-size) * 1.4 + var(--drp-spacing-xs) * 2);--drp-compact-pill-bg: color-mix(in srgb, var(--drp-accent-color) 12%, transparent);--drp-compact-pill-bg-hover: color-mix(in srgb, var(--drp-accent-color) 20%, transparent);--drp-compact-pill-color: var(--drp-accent-color);--drp-compact-pill-color-uncommitted: var(--drp-text-secondary);--drp-compact-pill-font-size: var(--drp-font-size-2xl);--drp-compact-pill-padding-v: var(--drp-spacing-xs);--drp-compact-pill-padding-h: var(--drp-spacing-md);--drp-compact-pill-focus-ring: var(--drp-accent-color);--drp-compact-sep-color: var(--drp-text-secondary);--drp-compact-ampm-bg: transparent;--drp-compact-ampm-bg-selected: var(--drp-accent-color);--drp-compact-ampm-color: var(--drp-text-secondary);--drp-compact-ampm-color-selected: var(--drp-text-color-on-accent);--drp-rolling-bg: var(--drp-primary-bg);--drp-rolling-border-color: var(--drp-border-color);--drp-rolling-border: var(--drp-border-width-base) solid var(--drp-rolling-border-color);--drp-rolling-scrollbar-width: 6px;--drp-rolling-scrollbar-thumb: var(--drp-border-color);--drp-rolling-scrollbar-thumb-hover: var(--drp-accent-color);--drp-rolling-item-bg-hover: var(--drp-primary-bg);--drp-rolling-item-color: var(--drp-text-primary);--drp-rolling-item-bg-selected: var(--drp-accent-color);--drp-rolling-item-color-selected: var(--drp-text-color-on-accent);--drp-rolling-item-bg-selected-hover: var(--drp-accent-color-hover);--drp-rolling-item-justify-content: center;--drp-rolling-item-min-height: calc(3.2 * var(--drp-rem));--drp-rolling-item-padding-v: var(--drp-spacing-xs);--drp-rolling-item-padding-h: var(--drp-spacing-md);--drp-rolling-item-font-size: var(--drp-font-size-sm);--drp-rolling-item-font-weight-selected: var(--drp-font-weight-semibold);--drp-weekday-color: var(--drp-text-secondary);--drp-day-text-color: var(--drp-text-primary);--drp-day-bg-hover: var(--drp-primary-bg);--drp-day-border-hover: var(--drp-accent-color);--drp-day-today-border: var(--drp-accent-color);--drp-day-selected-bg: var(--drp-accent-color);--drp-day-selected-color: var(--drp-text-color-on-accent);--drp-day-selected-bg-hover: var(--drp-accent-color-hover);--drp-day-selected-color-hover: var(--drp-day-selected-color);--drp-day-focused-outline: var(--drp-accent-color);--drp-day-disabled-color: var(--drp-text-secondary);--drp-day-disabled-bg: var(--base-disabled-bg, transparent);--drp-day-other-month-color: var(--drp-text-secondary);--drp-day-range-bg: var(--drp-accent-color);--drp-day-range-bg-hover: var(--drp-accent-color-hover);--drp-day-range-color: var(--drp-text-color-on-accent);--drp-day-range-color-hover: var(--drp-day-range-color);--drp-day-border-width: 2px;--drp-day-border-color: transparent;--drp-day-border: var(--drp-day-border-width) solid var(--drp-day-border-color);--drp-day-focused-outline-width: 2px;--drp-day-focused-outline-offset: 2px;--drp-day-in-range-bg-opacity: .15;--drp-day-in-range-bg-opacity-dark: .28;--drp-day-in-range-hover-bg-opacity: .25;--drp-day-in-range-hover-bg-opacity-dark: .4;--drp-day-drag-preview-bg-opacity: .3;--drp-day-drag-preview-bg-opacity-dark: .45;--drp-day-drag-preview-edge-bg-opacity: .6;--drp-day-drag-preview-edge-bg-opacity-dark: .75;--drp-day-hover-preview-bg-opacity: .18;--drp-day-hover-preview-bg-opacity-dark: .32;--drp-day-hover-preview-invalid-bg-opacity: .18;--drp-day-hover-preview-invalid-bg-opacity-dark: .32;--drp-day-in-range-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-bg-opacity-dark) * 100%), transparent) );--drp-day-in-range-bg-hover-color: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-hover-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-in-range-hover-bg-opacity-dark) * 100%), transparent) );--drp-day-drag-preview-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-bg-opacity-dark) * 100%), transparent) );--drp-day-drag-preview-edge-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-edge-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-drag-preview-edge-bg-opacity-dark) * 100%), transparent) );--drp-day-hover-preview-bg: light-dark( color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-hover-preview-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-range-bg) calc(var(--drp-day-hover-preview-bg-opacity-dark) * 100%), transparent) );--drp-day-hover-preview-invalid-bg: light-dark( color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-hover-preview-invalid-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-hover-preview-invalid-bg-opacity-dark) * 100%), transparent) );--drp-day-invalid-range-bg: var(--drp-message-error-border);--drp-day-invalid-range-color: var(--drp-text-color-on-accent);--drp-day-disabled-pattern-opacity: .1;--drp-day-dragging-scale: 1.1;--drp-day-drag-preview-border-style: dashed;--drp-day-drag-border: var(--drp-day-border-width) var(--drp-day-drag-preview-border-style) var(--drp-day-range-bg);--drp-day-drag-invalid-bg: #ef4444;--drp-day-drag-invalid-bg-opacity: .2;--drp-day-drag-invalid-bg-opacity-dark: .32;--drp-day-drag-invalid-bg-mix: light-dark( color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-drag-invalid-bg-opacity) * 100%), transparent), color-mix(in srgb, var(--drp-day-drag-invalid-bg) calc(var(--drp-day-drag-invalid-bg-opacity-dark) * 100%), transparent) );--drp-holiday-color: #ef4444;--drp-holiday-bg-opacity: .1;--drp-holiday-hover-bg-opacity: .2;--drp-event-color: #10b981;--drp-event-bg-opacity: .1;--drp-event-hover-bg-opacity: .2;--drp-summary-text-color: var(--drp-text-secondary);--drp-summary-border-color: var(--drp-border-color);--drp-summary-border: var(--drp-border-width-base) solid var(--drp-summary-border-color);--drp-summary-count-color: var(--drp-accent-color);--drp-button-border-color: var(--drp-border-color);--drp-button-border: var(--drp-border-width-base) solid var(--drp-button-border-color);--drp-button-bg: transparent;--drp-button-bg-hover: var(--drp-primary-bg);--drp-button-color: var(--drp-text-primary);--drp-button-border-hover: var(--drp-accent-color);--drp-button-border-hover-full: var(--drp-border-width-base) solid var(--drp-button-border-hover);--drp-button-today-color: var(--drp-accent-color);--drp-button-clear-color: var(--drp-text-secondary);--drp-button-cancel-color: var(--drp-text-secondary);--drp-button-apply-bg: var(--drp-accent-color);--drp-button-apply-color: var(--drp-button-accent-text-color);--drp-button-apply-border: var(--drp-accent-color);--drp-button-apply-bg-hover: var(--drp-accent-color-hover);--drp-badge-font-size: var(--drp-font-size-2xs);--drp-badge-padding-v: 1px;--drp-badge-padding-h: 2px;--drp-badge-border-radius: 2px;--drp-badge-max-height: var(--drp-font-size-base);--drp-badge-row-height: var(--drp-badge-max-height);--drp-badge-number-bg: var(--drp-accent-color);--drp-badge-number-color: var(--drp-text-color-on-accent);--drp-badge-count-bg: #ef4444;--drp-badge-count-color: #ffffff;--drp-badge-text-bg: var(--drp-text-secondary);--drp-badge-text-color: #ffffff;--drp-unified-range-text-color: var(--drp-text-primary);--drp-unified-range-bg-hover: var(--drp-primary-bg);--drp-unified-range-bg-active: var(--drp-primary-bg-hover);--drp-unified-month-color: var(--drp-text-secondary);--drp-unified-rolling-disabled-color: var(--drp-text-secondary);--drp-tooltip-line-height: 1.4;--drp-tooltip-max-width: 200px;--drp-tooltip-arrow-size: 8px;--drp-message-error-bg: light-dark(#fef2f2, #3f1a1a);--drp-message-error-color: light-dark(#991b1b, #fecaca);--drp-message-error-border: light-dark(#fecaca, #7f2a2a);--drp-message-warning-bg: light-dark(#fffbeb, #3a2a10);--drp-message-warning-color: light-dark(#92400e, #fde68a);--drp-message-warning-border: light-dark(#fde68a, #7a5a1a);--drp-message-info-bg: light-dark(#eff6ff, #1e3a5f);--drp-message-info-color: light-dark(#1e40af, #bfdbfe);--drp-message-info-border: light-dark(#bfdbfe, #2a4a7a);--drp-message-success-bg: light-dark(#f0fdf4, #1a3a25);--drp-message-success-color: light-dark(#166534, #bbf7d0);--drp-message-success-border: light-dark(#bbf7d0, #2a5a3a);--drp-month-min-width: 280px;--drp-month-min-width-inline: 250px;--drp-calendar-max-width: calc(100vw - 2rem) }}@layer component{web-daterangepicker:not(:defined){display:inline-block;min-height:calc(3.5 * var(--drp-rem, 10px));color:transparent!important;background:transparent}.drp__picker{position:fixed;z-index:var(--drp-z-index-dropdown);font-family:var(--drp-font-family);background:var(--drp-dropdown-bg);border:var(--drp-border);border-radius:var(--drp-border-radius-lg);box-shadow:var(--drp-shadow-xl);padding:var(--drp-spacing-md);min-width:var(--drp-month-min-width);max-width:var(--drp-calendar-max-width);box-sizing:border-box;-webkit-user-select:none;user-select:none}.drp__picker:not(.drp__picker--inline){display:flex;flex-direction:column;overflow:hidden}.drp__picker:not(.drp__picker--inline)>.drp__months,.drp__picker:not(.drp__picker--inline)>.drp__months--grid{flex:1 1 auto;min-height:0;overflow-y:auto;padding-inline:4px}.drp__picker:not(.drp__picker--inline)>.drp__unified-header,.drp__picker:not(.drp__picker--inline)>.drp__summary,.drp__picker:not(.drp__picker--inline)>.drp__actions{flex-shrink:0}.drp__picker:not(.drp__picker--inline) .drp__month .drp__header{position:sticky;top:0;background:var(--drp-dropdown-bg);z-index:2}.drp__picker:not(.drp__picker--visible){display:none}.drp__picker--inline{position:relative!important;display:block!important;z-index:auto;min-width:0;max-width:100%;width:fit-content;box-sizing:border-box}.drp__months{display:flex;gap:var(--drp-spacing-lg)}.drp__picker--inline .drp__months{flex-wrap:wrap}.drp__months--grid{display:grid;grid-template-columns:repeat(var(--drp-grid-columns, 3),minmax(0,1fr));grid-template-rows:repeat(var(--drp-grid-rows, 2),auto);gap:var(--drp-spacing-lg);width:100%}@media (max-width: 1200px){.drp__months--grid{grid-template-columns:repeat(min(var(--drp-grid-columns, 3),3),minmax(0,1fr))}}@media (max-width: 768px){.drp__months--grid{grid-template-columns:repeat(min(var(--drp-grid-columns, 3),2),minmax(0,1fr))}}@media (max-width: 480px){.drp__months--grid{grid-template-columns:minmax(0,1fr)}}.drp__month{flex:1;min-width:var(--drp-month-min-width);display:flex;flex-direction:column}.drp__picker--inline .drp__month{min-width:var(--drp-month-min-width-inline)}.drp__months--grid .drp__month{min-width:0;width:100%}.drp__calendar-container{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}}@layer component{.drp__input{width:100%;font-family:var(--drp-font-family);font-size:var(--drp-input-size-md-font);line-height:var(--drp-line-height-normal);color:var(--drp-input-color);background-color:var(--drp-input-bg);border:var(--drp-input-border);border-radius:var(--drp-border-radius);padding:var(--drp-input-size-md-padding-v) var(--drp-input-size-md-padding-h);padding-right:calc(var(--drp-input-size-md-padding-h) * 2.5);height:var(--drp-input-size-md-height);box-sizing:border-box;transition:border-color var(--drp-transition-fast) var(--drp-easing-snappy),box-shadow var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__input::placeholder{color:var(--drp-input-placeholder-color);opacity:.6}.drp__input:hover:not(:disabled){border:var(--drp-input-border-hover)}.drp__input:focus{outline:none;border:var(--drp-input-border-focus);box-shadow:0 0 0 var(--drp-input-focus-shadow-size) var(--drp-input-focus-shadow-color)}.drp__input:disabled{opacity:var(--drp-opacity-disabled);cursor:not-allowed;background-color:var(--drp-input-bg-disabled)}.drp__input.drp__input--xs{font-size:var(--drp-input-size-xs-font);padding:var(--drp-input-size-xs-padding-v) var(--drp-input-size-xs-padding-h);padding-right:calc(var(--drp-input-size-xs-padding-h) * 2.5);height:var(--drp-input-size-xs-height)}.drp__input.drp__input--sm{font-size:var(--drp-input-size-sm-font);padding:var(--drp-input-size-sm-padding-v) var(--drp-input-size-sm-padding-h);padding-right:calc(var(--drp-input-size-sm-padding-h) * 2.5);height:var(--drp-input-size-sm-height)}.drp__input.drp__input--lg{font-size:var(--drp-input-size-lg-font);padding:var(--drp-input-size-lg-padding-v) var(--drp-input-size-lg-padding-h);padding-right:calc(var(--drp-input-size-lg-padding-h) * 2.5);height:var(--drp-input-size-lg-height)}.drp__input.drp__input--xl{font-size:var(--drp-input-size-xl-font);padding:var(--drp-input-size-xl-padding-v) var(--drp-input-size-xl-padding-h);padding-right:calc(var(--drp-input-size-xl-padding-h) * 2.5);height:var(--drp-input-size-xl-height)}.drp__input{position:relative;cursor:pointer;display:inline-block;width:100%}.drp__input:after{content:"📅";position:absolute;right:var(--drp-input-size-md-padding-h);top:50%;transform:translateY(-50%);pointer-events:none;opacity:var(--drp-input-icon-opacity);font-size:var(--drp-input-size-md-icon-size)}.drp__input.drp__input--xs:after{right:var(--drp-input-size-xs-padding-h);font-size:var(--drp-input-size-xs-icon-size)}.drp__input.drp__input--sm:after{right:var(--drp-input-size-sm-padding-h);font-size:var(--drp-input-size-sm-icon-size)}.drp__input.drp__input--lg:after{right:var(--drp-input-size-lg-padding-h);font-size:var(--drp-input-size-lg-icon-size)}.drp__input.drp__input--xl:after{right:var(--drp-input-size-xl-padding-h);font-size:var(--drp-input-size-xl-icon-size)}}@layer component{.drp__tooltip{position:fixed;z-index:var(--drp-z-index-tooltip);background-color:var(--drp-tooltip-bg);color:var(--drp-tooltip-text-color);padding:var(--drp-spacing-xs) var(--drp-spacing-sm);border-radius:var(--drp-border-radius-sm);font-size:var(--drp-font-size-xs);line-height:var(--drp-tooltip-line-height);max-width:var(--drp-tooltip-max-width);word-wrap:break-word;pointer-events:none;opacity:0;transition:opacity var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__tooltip--visible{opacity:1}.drp__tooltip-arrow{position:absolute;background-color:var(--drp-tooltip-bg);width:var(--drp-tooltip-arrow-size);height:var(--drp-tooltip-arrow-size);transform:rotate(45deg)}}@layer component{.drp__picker--transitions-enabled .drp__badge-cell{transition:transform var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__picker--transitions-enabled .drp__nav,.drp__picker--transitions-enabled .drp__action-btn{transition:background-color var(--drp-transition-fast) var(--drp-easing-snappy),border-color var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__picker--transitions-enabled .drp__month-year,.drp__picker--transitions-enabled .drp__rolling-item{transition:background-color var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__picker--inline{position:static;display:block;box-shadow:none}.drp__picker--locked-selection .drp__days,.drp__picker--locked-selection .drp__time-picker,.drp__picker--locked-selection .drp__clock-picker,.drp__picker--locked-selection .drp__wheel-picker,.drp__picker--locked-selection .drp__compact-picker{opacity:var(--drp-opacity-locked);cursor:default}.drp__picker--locked-navigation .drp__nav,.drp__picker--locked-navigation .drp__month-year,.drp__picker--locked-navigation .drp__rolling-selector,.drp__picker--locked-actions .drp__button{opacity:var(--drp-opacity-locked);pointer-events:none;cursor:default}}@layer component{@keyframes drp-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}}@layer component{.drp__badge-row{display:grid;grid-template-columns:repeat(7,1fr);gap:var(--drp-spacing-xs);max-height:var(--drp-badge-row-height);min-height:var(--drp-badge-row-height)}.drp__badge-cell{display:flex;align-items:center;justify-content:center;font-size:var(--drp-font-size-2xs);padding:var(--drp-badge-padding-v) var(--drp-badge-padding-h);border-radius:var(--drp-badge-border-radius);cursor:pointer;max-height:var(--drp-badge-row-height)}.drp__badge-cell:empty{visibility:hidden}.drp__badge-cell:hover:not(:empty){transform:scale(1.05)}.drp__badge-cell.badge-number{background-color:var(--drp-badge-number-bg);color:var(--drp-badge-number-color);font-size:calc(1.12 * var(--drp-rem));font-weight:600}.drp__badge-cell.badge-count{background-color:var(--drp-badge-count-bg);color:var(--drp-badge-count-color);font-size:calc(1.12 * var(--drp-rem));font-weight:700}.drp__badge-cell.badge-text{background-color:var(--drp-badge-text-bg);color:var(--drp-badge-text-color);font-size:calc(1.04 * var(--drp-rem));font-weight:700;text-transform:uppercase}}@layer component{.drp__weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--drp-spacing-xs);margin-bottom:var(--drp-spacing-sm)}.drp__weekday{text-align:center;font-size:var(--drp-font-size-xs);font-weight:var(--drp-font-weight-semibold);color:var(--drp-weekday-color);padding:var(--drp-spacing-xs);text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.drp__days{display:flex;flex-direction:column;gap:var(--drp-spacing-xs);margin-bottom:var(--drp-spacing-md)}.drp__date-row{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--drp-spacing-xs)}.drp__day{aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:var(--drp-font-size-sm);color:var(--drp-day-text-color);border-radius:var(--drp-border-radius-sm);cursor:pointer;border:var(--drp-day-border);position:relative}.drp__day:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-bg-hover);border-color:var(--drp-day-border-hover)}.drp__day--today{border-color:var(--drp-day-today-border);font-weight:var(--drp-font-weight-semibold)}.drp__day--selected{background-color:var(--drp-day-selected-bg);color:var(--drp-day-selected-color);font-weight:var(--drp-font-weight-semibold)}.drp__day--selected:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-selected-bg-hover);color:var(--drp-day-selected-color-hover)}.drp__day--focused{outline:var(--drp-day-focused-outline-width) solid var(--drp-day-focused-outline);outline-offset:var(--drp-day-focused-outline-offset)}.drp__day--disabled{color:var(--drp-day-disabled-color);opacity:var(--drp-opacity-disabled);cursor:not-allowed;position:relative;background-color:var(--drp-day-disabled-bg)}.drp__day--disabled:before{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background-image:repeating-linear-gradient(45deg,rgba(0,0,0,var(--drp-day-disabled-pattern-opacity)) 0px,rgba(0,0,0,var(--drp-day-disabled-pattern-opacity)) 1px,transparent 1px,transparent 6px);border-radius:var(--drp-border-radius-sm);pointer-events:none}.drp__day--disabled:hover{background-color:transparent;border-color:transparent}.drp__day--disabled.drp__day--in-range{background-color:var(--drp-day-in-range-bg)}.drp__day--other-month{color:var(--drp-day-other-month-color);opacity:var(--drp-opacity-other-month)}.drp__day--other-month.drp__day--range-start,.drp__day--other-month.drp__day--range-end,.drp__day--other-month.drp__day--in-range,.drp__day--other-month.drp__day--drag-preview,.drp__day--other-month.drp__day--hover-preview,.drp__day--other-month.drp__day--hover-preview-invalid,.drp__day--other-month.drp__day--invalid-range,.drp__day--other-month.drp__day--invalid-range-start,.drp__day--other-month.drp__day--invalid-range-end{opacity:1}.drp__day--range-start,.drp__day--range-end{background-color:var(--drp-day-range-bg);color:var(--drp-day-range-color);font-weight:var(--drp-font-weight-semibold);cursor:grab;-webkit-user-select:none;user-select:none}.drp__day--range-start:hover:not(.drp__day--disabled):not(.drp__day--other-month),.drp__day--range-end:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-range-bg-hover);color:var(--drp-day-range-color-hover)}.drp__day--range-start:active,.drp__day--range-end:active{cursor:grabbing}.drp__day--in-range{background-color:var(--drp-day-in-range-bg)}.drp__day--in-range:hover:not(.drp__day--disabled):not(.drp__day--other-month){background-color:var(--drp-day-in-range-bg-hover-color)}.drp__day--dragging{cursor:grabbing!important;opacity:var(--drp-opacity-dragging);transform:scale(var(--drp-day-dragging-scale));transition:transform var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__day--drag-preview{background-color:var(--drp-day-drag-preview-bg);border:var(--drp-day-drag-border)}.drp__day--drag-preview.drp__day--range-start,.drp__day--drag-preview.drp__day--range-end{background-color:var(--drp-day-drag-preview-edge-bg);color:var(--drp-day-range-color)}.drp__day--drag-invalid{background-color:var(--drp-day-drag-invalid-bg-mix)!important;border-color:var(--drp-day-drag-invalid-bg)!important;border-style:dashed!important}.drp__day--hover-preview{background-color:var(--drp-day-hover-preview-bg)}.drp__day--hover-preview-invalid{background-color:var(--drp-day-hover-preview-invalid-bg)}.drp__day--invalid-range{background-color:color-mix(in srgb,var(--drp-message-error-border) 20%,transparent)}.drp__day--invalid-range-start,.drp__day--invalid-range-end{background-color:var(--drp-day-invalid-range-bg);color:var(--drp-day-invalid-range-color);font-weight:var(--drp-font-weight-semibold)}.drp__day.holiday{background-color:color-mix(in srgb,var(--drp-holiday-color) calc(var(--drp-holiday-bg-opacity) * 100%),transparent)}.drp__day.holiday:hover:not(.drp__day--disabled){background-color:color-mix(in srgb,var(--drp-holiday-color) calc(var(--drp-holiday-hover-bg-opacity) * 100%),transparent)}.drp__day.event{background-color:color-mix(in srgb,var(--drp-event-color) calc(var(--drp-event-bg-opacity) * 100%),transparent)}.drp__day.event:hover:not(.drp__day--disabled){background-color:color-mix(in srgb,var(--drp-event-color) calc(var(--drp-event-hover-bg-opacity) * 100%),transparent)}.drp__rolling-item--disabled{color:var(--drp-unified-rolling-disabled-color);opacity:.4;cursor:not-allowed;pointer-events:none;text-decoration:line-through}.drp__rolling-item--disabled:hover{background-color:transparent}}@layer component{.drp__clock-picker{display:flex;flex-direction:column;align-items:center;gap:var(--drp-spacing-md);padding:var(--drp-time-picker-padding);flex:1 1 auto;min-height:0}.drp__picker--time:not(.drp__picker--inline)>.drp__clock-picker{padding-inline:4px}.drp__clock-header{display:flex;align-items:baseline;gap:var(--drp-spacing-xs);font-variant-numeric:tabular-nums}.drp__clock-header-digit{font-size:var(--drp-clock-header-digit-font-size);font-weight:var(--drp-font-weight-semibold);color:var(--drp-clock-header-digit-color);background:transparent;border:none;padding:0 var(--drp-spacing-xs);cursor:pointer;line-height:1;border-bottom:2px solid transparent;transition:color .12s ease,border-color .12s ease}.drp__clock-header-digit:hover{color:var(--drp-clock-header-digit-color-active)}.drp__clock-header-digit--active{color:var(--drp-clock-header-digit-color-active);border-bottom-color:var(--drp-clock-header-digit-color-active)}.drp__clock-header-sep{font-size:var(--drp-clock-header-digit-font-size);font-weight:var(--drp-font-weight-semibold);color:var(--drp-clock-header-sep-color);line-height:1}.drp__clock-header-ampm{margin-left:var(--drp-spacing-xs);font-size:var(--drp-font-size-base);font-weight:var(--drp-font-weight-semibold);color:var(--drp-clock-header-digit-color-active);text-transform:uppercase;letter-spacing:.04em;line-height:1}.drp__clock-face{position:relative;width:min(var(--drp-clock-size),100%);aspect-ratio:1;flex:0 0 auto}.drp__clock-face:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:50%;background:var(--drp-clock-face-bg)}.drp__clock-number{position:absolute;width:var(--drp-clock-number-size);height:var(--drp-clock-number-size);margin:0;padding:0;border:none;border-radius:50%;background:transparent;color:var(--drp-clock-number-color);font-size:var(--drp-clock-number-font-size);font-weight:var(--drp-font-weight-medium);font-variant-numeric:tabular-nums;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2;transform:translate(-50%,-50%);transition:background-color .12s ease,color .12s ease}.drp__clock-number--inner{width:var(--drp-clock-number-size-inner);height:var(--drp-clock-number-size-inner);font-size:calc(var(--drp-clock-number-font-size) * .85)}.drp__clock-number:hover{background:var(--drp-clock-number-bg-hover)}.drp__clock-number--selected{box-shadow:inset 0 0 0 var(--drp-clock-number-rim-width) var(--drp-clock-number-rim-color)}.drp__clock-hand{position:absolute;left:50%;bottom:50%;width:var(--drp-clock-hand-width);height:var(--drp-clock-radius-outer);margin-left:calc(var(--drp-clock-hand-width) / -2);background:var(--drp-clock-hand-color);transform-origin:50% 100%;z-index:1;pointer-events:none}.drp__clock-hand--outer{height:calc(var(--drp-clock-radius-outer) - var(--drp-clock-number-size) / 2)}.drp__clock-hand--inner{height:calc(var(--drp-clock-radius-inner) - var(--drp-clock-number-size-inner) / 2)}.drp__clock-hand--minute{height:calc(var(--drp-clock-radius-minute) - var(--drp-clock-number-size) / 2)}.drp__clock-face:after{content:"";position:absolute;left:50%;top:50%;width:var(--drp-clock-hand-pivot-size);height:var(--drp-clock-hand-pivot-size);margin:calc(var(--drp-clock-hand-pivot-size) / -2);border-radius:50%;background:var(--drp-clock-hand-color);z-index:3}.drp__clock-ampm{display:flex;gap:var(--drp-spacing-xs)}.drp__clock-ampm-button{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);border:var(--drp-rolling-border);border-radius:var(--drp-border-radius-lg);background:transparent;color:var(--drp-clock-ampm-color);font-size:var(--drp-rolling-item-font-size);font-weight:var(--drp-font-weight-medium);cursor:pointer;min-width:calc(5 * var(--drp-rem));transition:background-color .12s ease,color .12s ease}.drp__clock-ampm-button:hover{background:var(--drp-rolling-item-bg-hover)}.drp__clock-ampm-button--selected,.drp__clock-ampm-button--selected:hover{background:var(--drp-clock-ampm-bg-selected);color:var(--drp-clock-ampm-color-selected)}}@layer component{.drp__compact-picker{display:flex;flex-direction:column;gap:var(--drp-spacing-sm);padding:var(--drp-time-picker-padding);flex:0 0 auto;align-items:center;justify-content:center}.drp__picker--time:not(.drp__picker--inline)>.drp__compact-picker{padding-inline:4px;padding-block:var(--drp-spacing-md)}.drp__compact-picker .drp__time-label{align-self:center}.drp__compact-row{display:inline-flex;align-items:center;gap:var(--drp-spacing-xs);flex-wrap:wrap;justify-content:center}.drp__compact-pill{display:inline-flex;align-items:center;justify-content:center;min-width:2.4em;min-height:1.2em;line-height:1.2;padding:var(--drp-compact-pill-padding-v) var(--drp-compact-pill-padding-h);background:var(--drp-compact-pill-bg);color:var(--drp-compact-pill-color);border:none;border-radius:var(--drp-border-radius);font:inherit;font-size:var(--drp-compact-pill-font-size);font-weight:var(--drp-font-weight-semibold);font-variant-numeric:tabular-nums;text-align:center;cursor:pointer;transition:background-color .12s ease,color .12s ease}.drp__compact-pill[contenteditable=true]:empty:before{content:"  ";visibility:hidden}.drp__compact-pill:hover{background:var(--drp-compact-pill-bg-hover)}.drp__compact-pill:focus{outline:2px solid var(--drp-compact-pill-focus-ring);outline-offset:2px}.drp__compact-pill[contenteditable=true]{background:var(--drp-primary-bg);box-shadow:inset 0 0 0 2px var(--drp-compact-pill-focus-ring);outline:none;caret-color:var(--drp-accent-color)}.drp__compact-pill:not(.drp__compact-pill--committed){color:var(--drp-compact-pill-color-uncommitted);font-weight:var(--drp-font-weight-medium)}.drp__compact-sep{color:var(--drp-compact-sep-color);font-size:var(--drp-compact-pill-font-size);font-weight:var(--drp-font-weight-semibold);line-height:1;-webkit-user-select:none;user-select:none}.drp__compact-ampm{display:inline-flex;margin-left:var(--drp-spacing-sm);border-radius:var(--drp-border-radius);overflow:hidden;border:var(--drp-border-width-base) solid var(--drp-compact-ampm-bg-selected)}.drp__compact-ampm-button{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);background:var(--drp-compact-ampm-bg);color:var(--drp-compact-ampm-color);border:none;cursor:pointer;font:inherit;font-size:var(--drp-rolling-item-font-size);font-weight:var(--drp-font-weight-medium);text-transform:uppercase;letter-spacing:.04em;transition:background-color .12s ease,color .12s ease}.drp__compact-ampm-button:hover{background:var(--drp-compact-pill-bg);color:var(--drp-compact-pill-color)}.drp__compact-ampm-button--selected,.drp__compact-ampm-button--selected:hover{background:var(--drp-compact-ampm-bg-selected);color:var(--drp-compact-ampm-color-selected)}}@layer component{.drp__header{display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--drp-spacing-md);gap:var(--drp-spacing-sm)}.drp__header--static{justify-content:center}.drp__header--static .drp__month-year{cursor:default}.drp__header--static .drp__month-year:hover{background-color:transparent}.drp__month-year{flex:1;text-align:center;font-weight:var(--drp-font-weight-semibold);font-size:var(--drp-font-size-base);color:var(--drp-header-text-color);padding:var(--drp-spacing-sm) var(--drp-spacing-md);border-radius:var(--drp-border-radius);cursor:pointer}.drp__month-year:hover{background-color:var(--drp-header-bg-hover)}.drp__month-year:active{background-color:var(--drp-header-bg-active)}.drp__nav{width:var(--drp-nav-size);height:var(--drp-nav-size);display:flex;align-items:center;justify-content:center;border:var(--drp-nav-border);border-radius:var(--drp-border-radius);background:transparent;cursor:pointer;font-size:var(--drp-font-size-lg);color:var(--drp-nav-text-color)}.drp__nav:hover{background-color:var(--drp-nav-bg-hover);border:var(--drp-nav-border-hover-full)}.drp__nav:active{background-color:var(--drp-nav-bg-active)}.drp__nav--disabled,.drp__nav[disabled]{opacity:var(--drp-opacity-disabled);cursor:not-allowed;pointer-events:none}.drp__nav--disabled:hover,.drp__nav[disabled]:hover{background-color:transparent;border:var(--drp-nav-border)}.drp__nav--prev:before{content:"‹"}.drp__nav--next:before{content:"›"}.drp__rolling-selector{position:absolute;top:0;right:0;bottom:0;left:0;display:none;z-index:10;gap:var(--drp-spacing-xs)}.drp__rolling-selector.drp__rolling-selector--visible{display:flex}.drp__rolling-selector.drp__rolling-selector--visible~.drp__weekdays,.drp__rolling-selector.drp__rolling-selector--visible~.drp__days{visibility:hidden}.drp__rolling-list{flex:1;min-width:0;height:100%;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;border:var(--drp-rolling-border);border-radius:var(--drp-border-radius-lg);display:flex;flex-direction:column;scroll-behavior:smooth}.drp__rolling-list::-webkit-scrollbar{width:var(--drp-rolling-scrollbar-width)}.drp__rolling-list::-webkit-scrollbar-track{background:var(--drp-rolling-bg)}.drp__rolling-list::-webkit-scrollbar-thumb{background:var(--drp-rolling-scrollbar-thumb);border-radius:3px}.drp__rolling-list::-webkit-scrollbar-thumb:hover{background:var(--drp-rolling-scrollbar-thumb-hover)}.drp__rolling-item{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);cursor:pointer;font-size:var(--drp-rolling-item-font-size);color:var(--drp-rolling-item-color);min-height:var(--drp-rolling-item-min-height);flex-shrink:0;display:flex;align-items:center;justify-content:var(--drp-rolling-item-justify-content)}.drp__rolling-item:hover{background-color:var(--drp-rolling-item-bg-hover)}.drp__rolling-item--selected{background-color:var(--drp-rolling-item-bg-selected);color:var(--drp-rolling-item-color-selected);font-weight:var(--drp-rolling-item-font-weight-selected)}.drp__rolling-item--selected:hover{background-color:var(--drp-rolling-item-bg-selected-hover)}.drp__rolling-item-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;min-width:0}.drp__unified-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--drp-spacing-lg);gap:var(--drp-spacing-sm);padding:0 var(--drp-spacing-sm)}.drp__unified-range{flex:1;text-align:center;font-weight:var(--drp-font-weight-semibold);font-size:var(--drp-font-size-lg);color:var(--drp-unified-range-text-color);padding:var(--drp-spacing-sm) var(--drp-spacing-md);border-radius:var(--drp-border-radius);cursor:pointer}.drp__unified-range:hover{background-color:var(--drp-unified-range-bg-hover)}.drp__unified-range:active{background-color:var(--drp-unified-range-bg-active)}.drp__unified-range--static{cursor:default!important}.drp__unified-range--static:hover,.drp__unified-range--static:active{background-color:transparent}.drp__unified-rolling-selector{position:absolute;top:calc(var(--drp-spacing-lg) + var(--drp-spacing-lg) * 2);left:50%;transform:translate(-50%);width:min(90%,450px);height:350px;max-height:350px;display:none;z-index:100;background:var(--drp-dropdown-bg);gap:var(--drp-spacing-xs)}.drp__unified-rolling-selector--visible{display:flex}.drp__unified-rolling-selector .drp__rolling-list{flex:1;min-width:0;height:100%;overflow-y:auto;border:var(--drp-rolling-border);border-radius:var(--drp-border-radius-lg);display:flex;flex-direction:column;scroll-behavior:smooth}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar{width:var(--drp-rolling-scrollbar-width)}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar-track{background:var(--drp-rolling-bg)}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar-thumb{background:var(--drp-rolling-scrollbar-thumb);border-radius:3px}.drp__unified-rolling-selector .drp__rolling-list::-webkit-scrollbar-thumb:hover{background:var(--drp-rolling-scrollbar-thumb-hover)}.drp__unified-rolling-selector .drp__rolling-item{padding:var(--drp-rolling-item-padding-v) var(--drp-rolling-item-padding-h);cursor:pointer;font-size:var(--drp-rolling-item-font-size);min-height:var(--drp-rolling-item-min-height);flex-shrink:0;display:flex;align-items:center;justify-content:var(--drp-rolling-item-justify-content)}.drp__unified-rolling-selector .drp__rolling-item:hover{background-color:var(--drp-rolling-item-bg-hover)}.drp__unified-rolling-selector .drp__rolling-item--selected{background-color:var(--drp-rolling-item-bg-selected);color:var(--drp-rolling-item-color-selected);font-weight:var(--drp-rolling-item-font-weight-selected)}.drp__unified-rolling-selector .drp__rolling-item--selected:hover{background-color:var(--drp-rolling-item-bg-selected-hover)}.drp__unified-rolling-selector .drp__rolling-item--disabled{color:var(--drp-unified-rolling-disabled-color);opacity:.4;cursor:not-allowed}.drp__unified-rolling-selector .drp__rolling-item-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:100%;min-width:0}.drp__picker--unified-nav .drp__month .drp__header .drp__nav{display:none}.drp__picker--unified-nav .drp__month .drp__header .drp__month-year{cursor:default;font-size:var(--drp-font-size-base);font-weight:var(--drp-font-weight-normal);color:var(--drp-unified-month-color)}.drp__picker--unified-nav .drp__month .drp__header .drp__month-year:hover{background-color:transparent}.drp__picker--unified-nav .drp__month .drp__rolling-selector{display:none!important}}@layer component{.drp__loader-overlay{position:absolute;top:0;left:0;right:0;bottom:0;background-color:var(--drp-loader-overlay-bg);display:flex;align-items:center;justify-content:center;z-index:var(--drp-z-index-dropdown);border-radius:var(--drp-border-radius-lg)}.drp__loader{width:var(--drp-loader-size);height:var(--drp-loader-size);border:var(--drp-loader-border-width) solid var(--drp-loader-color);border-top-color:var(--drp-loader-accent);border-radius:50%;animation:drp-spin .8s linear infinite}.drp__inline-loader{width:var(--drp-loader-inline-size);height:var(--drp-loader-inline-size);border:2px solid var(--drp-loader-color);border-top-color:var(--drp-loader-accent);border-radius:50%;animation:drp-spin .8s linear infinite}.drp__message--loading,.drp__summary--loading{position:relative}.drp__summary--loading>:not(.drp__inline-loader){visibility:hidden}.drp__message--loading .drp__message-text{visibility:hidden}.drp__summary--loading .drp__inline-loader,.drp__message--loading .drp__inline-loader{visibility:visible;position:absolute;top:0;right:0;bottom:0;left:0;margin:auto}.drp__summary--loading .drp__inline-loader{top:var(--drp-spacing-sm)}}@layer component{.drp__message{display:none;align-items:center;gap:var(--drp-spacing-sm);padding:var(--drp-spacing-sm) var(--drp-spacing-md);margin:0;margin-bottom:var(--drp-spacing-sm);border-radius:var(--drp-border-radius);font-size:var(--drp-font-size-sm);line-height:var(--drp-line-height-normal)}.drp__message--visible{display:flex}.drp__message-text{flex:1}.drp__message-close{flex-shrink:0;display:flex;align-items:center;justify-content:center;width:calc(2 * var(--drp-rem));height:calc(2 * var(--drp-rem));padding:0;border:none;background:transparent;font-size:var(--drp-font-size-lg);line-height:1;cursor:pointer;opacity:.6;transition:opacity var(--drp-transition-fast) var(--drp-easing-snappy)}.drp__message-close:hover{opacity:1}.drp__message--error{background-color:var(--drp-message-error-bg);color:var(--drp-message-error-color);border:1px solid var(--drp-message-error-border)}.drp__message--error .drp__message-close{color:var(--drp-message-error-color)}.drp__message--warning{background-color:var(--drp-message-warning-bg);color:var(--drp-message-warning-color);border:1px solid var(--drp-message-warning-border)}.drp__message--warning .drp__message-close{color:var(--drp-message-warning-color)}.drp__message--info{background-color:var(--drp-message-info-bg);color:var(--drp-message-info-color);border:1px solid var(--drp-message-info-border)}.drp__message--info .drp__message-close{color:var(--drp-message-info-color)}.drp__message--success{background-color:var(--drp-message-success-bg);color:var(--drp-message-success-color);border:1px solid var(--drp-message-success-border)}.drp__message--success .drp__message-close{color:var(--drp-message-success-color)}.drp__message--custom{background:transparent;border:none;padding:0;margin:0;margin-bottom:var(--drp-spacing-sm)}.drp__message--custom .drp__message-close{display:none}}@layer component{.drp__picker--modal{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);max-width:calc(100vw - 2 * var(--drp-modal-gap));max-height:calc(100vh - 2 * var(--drp-modal-gap));width:auto;z-index:var(--drp-z-index-modal);container-type:inline-size;container-name:drp-modal}.drp__picker--modal .drp__months--grid{width:auto;grid-template-columns:repeat(var(--drp-grid-columns, 3),minmax(var(--drp-month-min-width, 280px),1fr))}@media (max-width: 480px){.drp__picker--modal{width:var(--drp-modal-width-xs)}}@media (min-width: 481px) and (max-width: 768px){.drp__picker--modal{width:var(--drp-modal-width-sm)}}@media (min-width: 769px) and (max-width: 1200px){.drp__picker--modal{width:var(--drp-modal-width-md)}}@media (min-width: 1201px){.drp__picker--modal{width:var(--drp-modal-width-lg)}}@container drp-modal (max-width: 600px){.drp__picker--modal .drp__month{min-width:0;width:100%}.drp__picker--modal .drp__month:nth-child(n+2){display:none}.drp__picker--modal .drp__months--grid{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto!important}}@container drp-modal (min-width: 601px) and (max-width: 900px){.drp__picker--modal .drp__months:not(.drp__months--grid)>.drp__month:nth-child(n+3){display:none}.drp__picker--modal .drp__months--grid{grid-template-columns:repeat(2,minmax(var(--drp-month-min-width, 280px),1fr))!important;grid-template-rows:auto!important}}@container drp-modal (min-width: 901px) and (max-width: 1200px){.drp__picker--modal .drp__months:not(.drp__months--grid)>.drp__month:nth-child(n+4){display:none}.drp__picker--modal .drp__months--grid{grid-template-columns:repeat(min(var(--drp-grid-columns, 3),3),minmax(var(--drp-month-min-width, 280px),1fr))!important;grid-template-rows:auto!important}}.drp__backdrop{position:fixed;top:0;right:0;bottom:0;left:0;background:var(--drp-modal-backdrop-bg);z-index:var(--drp-z-index-modal-backdrop);opacity:0;pointer-events:none;transition:opacity var(--drp-modal-transition)}.drp__backdrop--visible{opacity:1;pointer-events:auto}.drp__picker--modal.drp__picker--transitions-enabled{transition:opacity var(--drp-modal-transition)}.drp__picker--modal.drp__picker--transitions-enabled:not(.drp__picker--visible){opacity:0}}@layer component{.drp__summary{text-align:center;padding:var(--drp-spacing-sm) 0 0;margin:0;margin-bottom:var(--drp-spacing-sm);border-top:var(--drp-summary-border);font-size:var(--drp-font-size-sm);color:var(--drp-summary-text-color)}.drp__summary--visible{display:block;margin-top:var(--drp-spacing-sm)}.drp__summary--hidden{display:none}.drp__summary-count{font-weight:var(--drp-font-weight-semibold);color:var(--drp-summary-count-color);font-size:var(--drp-font-size-base)}.drp__actions{display:flex;flex-wrap:wrap;gap:var(--drp-spacing-sm);justify-content:space-between;padding-top:var(--drp-spacing-sm)}.drp__picker:has(.drp__summary--visible) .drp__actions{border-top:var(--drp-summary-border)}.drp__button{flex:1;padding:var(--drp-spacing-sm) var(--drp-spacing-md);border:var(--drp-button-border);border-radius:var(--drp-border-radius);background:var(--drp-button-bg);color:var(--drp-button-color);cursor:pointer;font-family:inherit;font-size:var(--drp-font-size-sm);font-weight:var(--drp-font-weight-medium)}.drp__button:hover{background-color:var(--drp-button-bg-hover);border:var(--drp-button-border-hover-full)}.drp__button:disabled,.drp__button[disabled]{opacity:var(--drp-opacity-disabled);cursor:not-allowed;pointer-events:none}.drp__button:disabled:hover,.drp__button[disabled]:hover{background-color:var(--drp-button-bg);border:var(--drp-button-border)}.drp__button--today{color:var(--drp-button-today-color)}.drp__button--clear{color:var(--drp-button-clear-color)}.drp__button--apply{background-color:var(--drp-button-apply-bg);color:var(--drp-button-apply-color);border-color:var(--drp-button-apply-border)}.drp__button--apply:hover{background-color:var(--drp-button-apply-bg-hover)}.drp__button--cancel{color:var(--drp-button-cancel-color)}}@layer component{.drp__picker--datetime:not(.drp__picker--inline){min-width:var(--drp-datetime-min-width)}.drp__main{display:flex;flex-direction:row;gap:var(--drp-time-picker-main-gap);flex:1 1 auto;min-height:0;min-width:0;overflow:hidden}.drp__main>.drp__months,.drp__main>.drp__months--grid{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;padding-inline:4px}@media (max-width: 600px){.drp__picker--datetime:not(.drp__picker--inline){min-width:0}.drp__main{flex-direction:column;overflow-x:hidden;overflow-y:auto}.drp__main>.drp__months,.drp__main>.drp__months--grid{overflow-y:visible}}.drp__time-picker{display:flex;flex-direction:column;gap:var(--drp-spacing-sm);padding:var(--drp-time-picker-padding);flex:1 1 auto;min-height:0}.drp__picker--time:not(.drp__picker--inline)>.drp__time-picker{padding-inline:4px}.drp__time-label{font-size:var(--drp-time-picker-label-font-size);font-weight:var(--drp-time-picker-label-font-weight);color:var(--drp-time-picker-label-color);text-transform:uppercase;letter-spacing:.05em}.drp__time-rolls{display:flex;flex-direction:row;align-items:stretch;gap:var(--drp-time-picker-gap);flex:1 1 auto;min-height:0}.drp__time-column{display:flex;flex-direction:column;gap:var(--drp-spacing-xs);flex:1 1 0;min-width:var(--drp-time-picker-roll-min-width);min-height:0}.drp__time-column:has(.drp__time-roll--ampm){flex:0 0 auto}.drp__time-column-header{font-size:var(--drp-time-picker-label-font-size);font-weight:var(--drp-time-picker-label-font-weight);color:var(--drp-time-picker-label-color);text-transform:uppercase;letter-spacing:.04em;text-align:center}.drp__time-roll{flex:1 1 0;min-height:var(--drp-time-picker-roll-min-height)}.drp__time-roll--ampm{max-height:none;min-height:calc(8 * var(--drp-rem));min-width:calc(6 * var(--drp-rem));flex:0 0 auto}.drp__time-roll .drp__rolling-item-text{text-align:center}}@layer component{.drp__wheel-picker{display:flex;flex-direction:column;gap:var(--drp-spacing-sm);padding:var(--drp-time-picker-padding);flex:1 1 auto;min-height:0}.drp__picker--time:not(.drp__picker--inline)>.drp__wheel-picker{padding-inline:4px}.drp__wheel-rolls{position:relative;display:flex;flex-direction:row;align-items:stretch;justify-content:center;gap:var(--drp-wheel-column-gap);flex:1 1 auto;min-height:var(--drp-wheel-min-height);background:var(--drp-wheel-bg);border-radius:var(--drp-border-radius);overflow:hidden}.drp__wheel-rolls:before,.drp__wheel-rolls:after{content:"";position:absolute;left:0;right:0;height:var(--drp-wheel-fade-height);pointer-events:none;z-index:2}.drp__wheel-rolls:before{top:0;background:linear-gradient(to bottom,var(--drp-wheel-bg) 20%,color-mix(in srgb,var(--drp-wheel-bg) 60%,transparent) 70%,transparent)}.drp__wheel-rolls:after{bottom:0;background:linear-gradient(to top,var(--drp-wheel-bg) 20%,color-mix(in srgb,var(--drp-wheel-bg) 60%,transparent) 70%,transparent)}.drp__wheel-band{position:absolute;left:var(--drp-spacing-xs);right:var(--drp-spacing-xs);top:calc(50% + (var(--drp-wheel-header-height) + var(--drp-spacing-xs)) / 2);transform:translateY(-50%);height:var(--drp-wheel-item-height);background:var(--drp-wheel-band-bg);border-radius:var(--drp-border-radius-sm);pointer-events:none;z-index:1}.drp__wheel-column-wrapper{display:flex;flex-direction:column;align-items:stretch;gap:var(--drp-spacing-xs);flex:1 1 0;min-width:var(--drp-wheel-column-min-width)}.drp__wheel-column-header{font-size:var(--drp-time-picker-label-font-size);font-weight:var(--drp-time-picker-label-font-weight);color:var(--drp-time-picker-label-color);text-transform:uppercase;letter-spacing:.04em;text-align:center;position:relative;z-index:3;background:var(--drp-wheel-bg);height:var(--drp-wheel-header-height);display:flex;align-items:center;justify-content:center}.drp__wheel-column{flex:1 1 0;min-height:0;overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;-ms-overflow-style:none;text-align:center;position:relative;z-index:3;padding-block:calc((var(--drp-wheel-min-height) - var(--drp-wheel-item-height)) / 2);scroll-behavior:smooth}.drp__wheel-column::-webkit-scrollbar{display:none}.drp__wheel-item{height:var(--drp-wheel-item-height);line-height:var(--drp-wheel-item-height);scroll-snap-align:center;font-size:var(--drp-wheel-item-font-size);font-variant-numeric:tabular-nums;color:var(--drp-wheel-item-color);cursor:pointer;-webkit-user-select:none;user-select:none;transition:color .12s ease}.drp__wheel-item:hover{color:var(--drp-wheel-item-color-hover)}.drp__wheel-item--selected{color:var(--drp-wheel-item-color-selected);font-weight:var(--drp-font-weight-semibold)}.drp__wheel-column--ampm{min-width:var(--drp-wheel-ampm-min-width)}.drp__wheel-column-wrapper:has(.drp__wheel-column--ampm){flex:0 0 auto}}@layer overrides{:host-context([data-theme="dark"]),:host-context([data-bs-theme="dark"]),:host-context(.dark){--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, #1a1a1a));--drp-border-color: var(--base-border-color, #3a3a3a);--drp-text-primary: var(--base-text-color-1, #f5f5f5);--drp-text-secondary: var(--base-text-color-3, #a3a3a3);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, #f5f5f5));--drp-tooltip-text-color: var(--base-tooltip-text-color, #1a1a1a);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, #1a1a1a))}:host([data-theme="dark"]),:host([data-bs-theme="dark"]){--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, #1a1a1a));--drp-border-color: var(--base-border-color, #3a3a3a);--drp-text-primary: var(--base-text-color-1, #f5f5f5);--drp-text-secondary: var(--base-text-color-3, #a3a3a3);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, #f5f5f5));--drp-tooltip-text-color: var(--base-tooltip-text-color, #1a1a1a);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, #1a1a1a))}:host-context([data-theme="light"]),:host-context([data-bs-theme="light"]),:host-context(.light),:host([data-theme="light"]),:host([data-bs-theme="light"]){--drp-dropdown-bg: var(--base-dropdown-bg, var(--base-elevated-bg, #ffffff));--drp-border-color: var(--base-border-color, #e5e7eb);--drp-text-primary: var(--base-text-color-1, #111827);--drp-text-secondary: var(--base-text-color-3, #6b7280);--drp-tooltip-bg: var(--base-tooltip-bg, var(--base-inverse-bg, #111827));--drp-tooltip-text-color: var(--base-tooltip-text-color, #ffffff);--drp-input-bg: var(--base-input-bg, var(--drp-dropdown-bg, #ffffff))}}', J = class J {
  constructor(n, t = {}) {
    v(this, "input");
    v(this, "options");
    v(this, "formatInfo");
    /** Parsed time format mask, only populated when pickerMode is 'time' or 'datetime'. */
    v(this, "timeFormatOptions");
    v(this, "_previousInputValue");
    /** Month anchor (first-of-month) per visible column — the single source of
     *  truth for what's displayed. Public read views: visibleMonths /
     *  visibleMonthDates / visibleDateRange. */
    v(this, "_monthDates");
    // Raw selection storage — private. Public read/write goes through the
    // reactive accessors below (selectedDate / selectedDates / selectedRanges /
    // selectedStartDate / selectedEndDate / selectedTime / selectedDatetime).
    v(this, "_selectedDate");
    v(this, "_selectedStartDate");
    v(this, "_selectedEndDate");
    v(this, "_selectedRanges");
    v(this, "_selectedDates");
    v(this, "pendingSelection");
    // Stores uncommitted selection when Apply button is required
    // Time picker state for pickerMode 'time' / 'datetime'. Each field is
    // independently nullable so we can highlight only the rolls the user has
    // explicitly committed (clicking only the hour shouldn't visually claim
    // minutes/seconds as selected just because they default to 00).
    v(this, "_selectedTime", null);
    // Wall-clock snapshot captured when the picker opens (time/datetime modes).
    // renderTimePicker uses this as the focus fallback for fields the user hasn't
    // committed, so real-time-seconds advance doesn't pull the rolls along.
    v(this, "timePickerOpenSnapshot", null);
    // Set by show() to tell the next renderTimePicker to force-scroll each roll
    // to center, bypassing the "already visible" optimization. Needed on reopen
    // because the rolls keep their stale scroll position from the previous open.
    v(this, "forceTimePickerScroll", !1);
    // Clock picker (timeDisplay: clock) — which step of the two-step Material
    // flow is showing. Reset to 'hours' on show(); advances to 'minutes' when
    // the user picks an hour; clicking the HH or MM digit in the header jumps
    // back to that step.
    v(this, "clockStep", "hours");
    // Wheel picker (timeDisplay: wheel) — same role as forceTimePickerScroll, but
    // for the iOS-style barrel columns. Set true by show() so each column re-centers
    // its focus value on every open even if scrollTop is preserved.
    v(this, "forceWheelScroll", !1);
    // Set true while a wheel column is being programmatically scrolled (renderer
    // or click router calling scrollTo). The scroll listener checks this so an
    // animated scroll-to-center doesn't keep re-committing on every interim frame.
    v(this, "wheelScrollLock", !1);
    // State for deferred commit when Apply button is required
    v(this, "originalInputValue", null);
    // Stores input value when calendar opens (for restore on close without Apply)
    v(this, "committedDate", null);
    // Last committed single date
    v(this, "committedStartDate", null);
    // Last committed range start
    v(this, "committedEndDate", null);
    // Last committed range end
    v(this, "committedRanges", []);
    // Last committed multi-range result (range mode); empty for a plain single range
    v(this, "committedTime", null);
    // Last committed time parts (time/datetime modes)
    v(this, "focusedDayIndex");
    v(this, "activeMonthIndex");
    v(this, "rollingSelectorOpenByColumn");
    v(this, "draggingType");
    v(this, "isDragging");
    v(this, "dragStartDate");
    v(this, "originalStartDate");
    v(this, "originalEndDate");
    v(this, "dragPreviewStart");
    v(this, "dragPreviewEnd");
    v(this, "hoverPreviewEnd");
    v(this, "invalidRangeStart");
    v(this, "invalidRangeEnd");
    v(this, "autoScrollInterval");
    v(this, "navInterval");
    v(this, "calendar");
    v(this, "containerElement");
    v(this, "onDragMoveBound");
    v(this, "onDragEndBound");
    v(this, "isFirstRender", !0);
    v(this, "calendarContentHeight");
    // Store calendar height for rolling selector
    v(this, "calendarContentWidth");
    // Store calendar width for rolling selector
    v(this, "isCalendarActive", !1);
    // Track if this calendar is the keyboard-active one
    v(this, "onAnotherPickerActivated", (n) => {
      var t;
      n.detail !== this && (this.isCalendarActive = !1, (t = this.calendar) != null && t.classList.contains("drp__picker--visible") && this.hide());
    });
    // Scoped read-only lock state. Empty = fully interactive. See date-picker-lock.ts.
    v(this, "_lockedAspects", /* @__PURE__ */ new Set());
    // Async validation state
    v(this, "isValidating", !1);
    // Active loaders keyed by target ('calendar' | 'message' | 'summary'); single instance per target.
    v(this, "loaders", {});
    // Month change callback state
    v(this, "isMonthChanging", !1);
    v(this, "bulkMetadataCache", null);
    v(this, "monthHeadersCache", null);
    // Unified navigation state
    v(this, "unifiedHeader");
    v(this, "unifiedRangeDisplay");
    v(this, "unifiedRollingSelector");
    v(this, "isUnifiedRollingSelectorOpen", !1);
    // Floating UI tooltips
    v(this, "tooltip");
    v(this, "tooltipArrow");
    v(this, "currentTooltipTarget");
    // Message area
    v(this, "messageElement");
    v(this, "messageAutoHideTimeout");
    // Summary area
    v(this, "summaryElement");
    // Imperative override written by showSummary(); persists until the next selection change.
    v(this, "summaryOverride", null);
    // Action button tooltips
    v(this, "actionButtonTooltipInstances", []);
    v(this, "actionsContainer", null);
    // Event managers (Pub/Sub pattern)
    v(this, "scrollEvents");
    v(this, "clickEvents");
    v(this, "scrollSubscriptions", []);
    v(this, "clickSubscriptions", []);
    // Week start and date restrictions
    v(this, "weekStartDay", 0);
    // 0 = Sunday, 1 = Monday, etc.
    v(this, "normalizedMinDate", null);
    v(this, "normalizedMaxDate", null);
    v(this, "normalizedDisabledDates", /* @__PURE__ */ new Set());
    // Store as 'YYYY-MM-DD' strings
    v(this, "normalizedSpecialDates", /* @__PURE__ */ new Map());
    // Store as 'YYYY-MM-DD' -> DecoratedDate
    // Internationalization
    v(this, "locale", "en");
    v(this, "localeStrings");
    v(this, "weekdayNames", []);
    v(this, "monthNames", []);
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
    if (a && this.options.timeStep && 60 % this.options.timeStep !== 0 && (console.warn(`[web-daterangepicker] timeDisplay="clock" requires (60 % timeStep === 0). Got timeStep=${this.options.timeStep}. Falling back to 1.`), this.options.timeStep = 1), a && this.options.isSecondsShown && (console.warn('[web-daterangepicker] timeDisplay="clock" does not support isSecondsShown; seconds will always be 00. Set timeDisplay="rolls" to pick seconds.'), this.options.isSecondsShown = !1), this.options.pickerMode !== "date" && t.autoClose === void 0 && (this.options.autoClose = "apply"), this.options.pickerMode !== "date" && t.isApplyButtonShown === void 0 && (this.options.isApplyButtonShown = !0), this.options.showDebugInfo ? pt() : ut(), this.options.isUnifiedNavigationEnabled && this.options.unifiedNavigationAnchorIndex !== void 0) {
      const o = this.options.visibleMonthsCount - 1;
      (this.options.unifiedNavigationAnchorIndex < 0 || this.options.unifiedNavigationAnchorIndex > o) && (console.warn(`unifiedNavigationAnchorIndex (${this.options.unifiedNavigationAnchorIndex}) out of bounds. Using 0.`), this.options.unifiedNavigationAnchorIndex = 0);
    }
    this.weekStartDay = Ot(this.options.weekStartDay), $.debug("Week starts on day:", this.weekStartDay), $.debug("disabledDatesHandling:", this.options.disabledDatesHandling), this.locale = Re(this.options.locale), this.localeStrings = Xt(this.locale, this.options.customStrings), this.weekdayNames = this.options.weekdayNames || Jt(this.locale), this.monthNames = this.options.monthNames || Qt(this.locale), $.debug("Locale:", this.locale, "Weekdays:", this.weekdayNames, "Months:", this.monthNames), this.initializeDateRestrictions(), this.formatInfo = this.parseFormat(this.options.dateFormatMask), $.debug("Format info:", this.formatInfo), this.timeFormatOptions = this.parseTimeFormat(this.options.timeFormatMask), this.options.hourCycle === void 0 && (this.options.hourCycle = this.timeFormatOptions.is12Hour ? "h12" : "h24"), this.options.isSecondsShown === void 0 && (this.options.isSecondsShown = this.timeFormatOptions.hasSeconds), this._previousInputValue = "";
    let r;
    if (this.options.initialDate) {
      const o = this.options.pickerMode === "time" || this.options.pickerMode === "datetime";
      r = se(this.options.initialDate, o) || /* @__PURE__ */ new Date(), $.debug(`Using initialDate: ${r.toISOString()}`);
    } else if (this.options.rollingYearRange || this.options.rollingMonthRange) {
      const o = this.getAvailableYearRange(), i = this.getAvailableMonthRange(), s = o.min, d = i.min - 1;
      r = new Date(s, d, 1), $.debug(`Using first allowed year/month as initial: ${r.toISOString()}`);
    } else this.normalizedMinDate && this.normalizedMinDate > /* @__PURE__ */ new Date() ? (r = new Date(this.normalizedMinDate), $.debug(`Using minDate as initial: ${r.toISOString()}`)) : this.normalizedMaxDate && this.normalizedMaxDate < /* @__PURE__ */ new Date() ? (r = new Date(this.normalizedMaxDate), $.debug(`Using maxDate as initial: ${r.toISOString()}`)) : (r = /* @__PURE__ */ new Date(), $.debug(`Using current date as initial: ${r.toISOString()}`));
    this._monthDates = [];
    for (let o = 0; o < this.options.visibleMonthsCount; o++) {
      const i = new Date(r.getFullYear(), r.getMonth() + o, 1);
      this._monthDates.push(i), $.debug(`_monthDates[${o}] = ${i.getFullYear()}-${i.getMonth() + 1}`);
    }
    if (this._selectedDate = null, this._selectedStartDate = null, this._selectedEndDate = null, this._selectedRanges = [], this._selectedDates = [], this.pendingSelection = null, this.focusedDayIndex = null, this.activeMonthIndex = 0, this.options.pickerMode !== "date" && this.options.initialDate) {
      const o = se(this.options.initialDate, !0);
      if (o) {
        const i = new Date(o.getFullYear(), o.getMonth(), o.getDate());
        this._selectedDate = i, this.committedDate = i;
        const s = o.getHours();
        this._selectedTime = {
          hour: s,
          minute: o.getMinutes(),
          second: o.getSeconds(),
          ampm: s >= 12 ? "pm" : "am"
        }, this.committedTime = { ...this._selectedTime };
      }
    }
    this.rollingSelectorOpenByColumn = [];
    for (let o = 0; o < this.options.visibleMonthsCount; o++)
      this.rollingSelectorOpenByColumn.push(!1);
    this.draggingType = null, this.isDragging = !1, this.dragStartDate = null, this.originalStartDate = null, this.originalEndDate = null, this.dragPreviewStart = null, this.dragPreviewEnd = null, this.hoverPreviewEnd = null, this.invalidRangeStart = null, this.invalidRangeEnd = null, this.autoScrollInterval = null, this.scrollEvents = Br(), this.clickEvents = Yr(), this.init();
  }
  init() {
    $.debug("Init called"), this.createCalendar(), this.scrollEvents.init(), this.clickEvents.init(this.calendar, this.input), this.setupEventSubscriptions(), document.addEventListener(J.ACTIVE_EVENT, this.onAnotherPickerActivated), this.input && (this.attachInputListeners(), this.input.value && ($.debug("Parsing pre-filled value:", this.input.value), this.updateCalendarFromInput())), this.options.positioningMode === "inline" && (this.renderCalendar(), this.calendar.classList.add("drp__picker--visible", "drp__picker--inline"), this.isFirstRender = !1, Mn(this)), $.debug("Init complete");
  }
  /**
   * Set up event subscriptions using the pub/sub event managers
   */
  setupEventSubscriptions() {
    const n = this.scrollEvents.subscribe("window", () => {
      var r;
      if (this.options.positioningMode === "floating" && this.isOpen) {
        if (this.options.shouldCloseOnScroll === !1 || this.options.pickerMode === "time" || this.options.pickerMode === "datetime")
          return;
        if (this.requiresApplyButton()) {
          $.debug("Window scroll detected - NOT closing (Apply button required)");
          return;
        }
        if ((r = this.messageElement) != null && r.classList.contains("drp__message--visible")) {
          $.debug("Window scroll detected - NOT closing (message visible)");
          return;
        }
        $.debug("Window scroll detected - closing calendar"), this.hide();
      }
    });
    this.scrollSubscriptions.push(n);
    const t = this.clickEvents.subscribe("outsideClick", (r) => {
      if ($.debug("Outside click detected", r.target), this.options.positioningMode !== "modal")
        if (this.options.positioningMode === "floating")
          this.hide();
        else {
          let o = !1;
          for (let i = 0; i < this.rollingSelectorOpenByColumn.length; i++)
            this.rollingSelectorOpenByColumn[i] && (this.rollingSelectorOpenByColumn[i] = !1, o = !0);
          this.isUnifiedRollingSelectorOpen && (this.isUnifiedRollingSelectorOpen = !1, o = !0), o && this.renderCalendar();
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
    if (this.normalizedMinDate = this.options.minDate ? se(this.options.minDate) : void 0, this.normalizedMaxDate = this.options.maxDate ? se(this.options.maxDate) : void 0, this.normalizedDisabledDates.clear(), this.options.disabledDates && this.options.disabledDates.length > 0 && this.options.disabledDates.forEach((n) => {
      const t = se(n);
      t && this.normalizedDisabledDates.add(Ce(t));
    }), this.normalizedSpecialDates.clear(), this.options.specialDates && this.options.specialDates.length > 0) {
      const n = this.options.dateMember || "date";
      this.options.specialDates.forEach((t) => {
        const a = se(t[n]);
        a ? this.normalizedSpecialDates.set(Ce(a), t) : $.warn("[Special Dates] Failed to normalize date:", t[n]);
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
    ], a = (o) => Object.prototype.hasOwnProperty.call(n, o), r = (o) => a(o) && n[o] !== this.options[o];
    if (t.some(r))
      return !1;
    for (const o of Object.keys(n))
      this.options[o] = n[o];
    return a("weekStartDay") && (this.weekStartDay = Ot(this.options.weekStartDay)), (a("locale") || a("customStrings") || a("monthNames") || a("weekdayNames")) && (this.locale = Re(this.options.locale), this.localeStrings = Xt(this.locale, this.options.customStrings), this.weekdayNames = this.options.weekdayNames || Jt(this.locale), this.monthNames = this.options.monthNames || Qt(this.locale)), a("dateFormatMask") && (this.formatInfo = this.parseFormat(this.options.dateFormatMask)), (a("minDate") || a("maxDate") || a("disabledDates") || a("specialDates") || a("dateMember")) && this.initializeDateRestrictions(), a("showDebugInfo") && (this.options.showDebugInfo ? pt() : ut()), this.renderCalendar(), !0;
  }
  /**
   * Get effective year range considering all constraints
   * Returns the year range that should be enforced for date validation and navigation
   * Considers: rollingYearRange option, minDate/maxDate, or defaults to today ± 1
   */
  getAvailableYearRange() {
    const n = (/* @__PURE__ */ new Date()).getFullYear();
    return Cn(this.options.rollingYearRange, n, this);
  }
  /**
   * Get effective month range considering all constraints
   * Returns the month range that should be enforced for date validation and navigation
   * Considers: rollingMonthRange option, or defaults to all months (1-12)
   */
  getAvailableMonthRange() {
    return En(this.options.rollingMonthRange);
  }
  // =========================================================================
  // DISPLAYED — read-only views of what's currently on screen. All derive from
  // the single source of truth `_monthDates` (one anchor per visible column),
  // so they can never drift out of sync. Change what's shown via navigation,
  // not by assigning to these.
  // =========================================================================
  /** Build the rich per-column descriptor for a month anchor (first-of-month). */
  buildMonthDisplay(n) {
    const t = n.getFullYear(), a = n.getMonth(), r = new Date(t, a, 1), o = new Date(t, a + 1, 0), i = (r.getDay() - this.weekStartDay + 7) % 7, s = new Date(t, a, 1 - i), d = new Date(s);
    return d.setDate(s.getDate() + 41), { month: a, year: t, firstDate: r, lastDate: o, gridStart: s, gridEnd: d };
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
      const r = { picker: this, action: a.action, button: a };
      if (a.isVisibleCallback !== void 0) {
        if (!a.isVisibleCallback(r))
          return;
      } else if (a.isVisible !== void 0 && !a.isVisible)
        return;
      const o = document.createElement("button");
      o.className = `drp__button drp__button--${a.action}`;
      const i = a.getClassCallback ? a.getClassCallback(r) : a.cssClass;
      i && (Array.isArray(i) ? o.classList.add(...i) : o.classList.add(i));
      const s = a.getTextCallback ? a.getTextCallback(r) : a.text;
      o.innerHTML = s, (a.isDisabledCallback ? a.isDisabledCallback(r) : a.isDisabled ?? !1) && (o.disabled = !0), o.dataset.action = a.action, a.onClick && (o._customOnClick = a.onClick, o._buttonConfig = a), n.appendChild(o);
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
    this.actionsContainer.querySelectorAll(".drp__button").forEach((r, o) => {
      const i = r, s = i.dataset.action;
      if (!s) return;
      const d = n.find((l) => l.action === s);
      if (!d) return;
      const c = d.getTooltipCallback ? d.getTooltipCallback({ picker: this, action: d.action, button: d }) : d.tooltip;
      c && (i.dataset.tooltipId = `action-${o}`, this.actionButtonTooltipInstances.push(new Fr(i, c, { container: t })));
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
    const r = this.getAvailableMonthRange(), o = n.getMonth() + 1;
    return o < r.min || o > r.max ? !0 : On(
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
    const t = Ce(n);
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
        isToday: ct(n),
        isWeekend: n.getDay() === 0 || n.getDay() === 6
      });
      if (a)
        return {
          ...a,
          isDisabled: a.isDisabled !== void 0 ? a.isDisabled : this.isDateDisabled(n)
        };
    }
    if (this.normalizedSpecialDates.has(t)) {
      const a = this.normalizedSpecialDates.get(t), r = this.options.badgeTextMember || "badgeText", o = this.options.badgeClassMember || "badgeClass", i = this.options.dayClassMember || "dayClass", s = this.options.badgeTooltipMember || "badgeTooltip", d = this.options.dayTooltipMember || "dayTooltip", c = this.options.isDisabledMember || "isDisabled";
      return {
        isDisabled: a[c] !== void 0 ? a[c] : this.isDateDisabled(n),
        badgeClass: a[o],
        dayClass: a[i],
        badgeText: a[r],
        badgeTooltip: a[s],
        dayTooltip: a[d]
      };
    }
    return null;
  }
  /**
   * Check if there are any disabled dates in a range
   */
  hasDisabledDatesInRange(n, t) {
    return Bn(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * Get all enabled dates in a range
   */
  getEnabledDatesInRange(n, t) {
    return Yn(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * Get all disabled dates in a range
   */
  getDisabledDatesInRange(n, t) {
    return Un(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * For 'block' mode: Find the last enabled date before hitting a disabled date
   */
  findLastEnabledBeforeGap(n, t) {
    return qn(n, t, (a) => this.isDateDisabled(a));
  }
  /**
   * For 'split' mode: Split a range into multiple ranges separated by disabled dates
   */
  splitRangeByDisabled(n, t) {
    return Vn(n, t, (a) => this.isDateDisabled(a));
  }
  isToday(n) {
    return ct(n);
  }
  isSameDay(n, t) {
    return en(n, t);
  }
  isInRange(n) {
    return Ft(n, this._selectedStartDate, this._selectedEndDate);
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
    return this._selectedRanges.length > 0 ? this._selectedRanges.some((t) => n > t.start && n < t.end) : Ft(n, this._selectedStartDate, this._selectedEndDate);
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
    if ($.debug("Creating calendar"), this.calendar = document.createElement("div"), this.calendar.className = "drp__picker", this.options.isUnifiedNavigationEnabled && this.calendar.classList.add("drp__picker--unified-nav"), (this.options.pickerMode === "time" || this.options.pickerMode === "datetime") && this.calendar.classList.add(`drp__picker--${this.options.pickerMode}`), this.options.isUnifiedNavigationEnabled) {
      this.unifiedHeader = document.createElement("div"), this.unifiedHeader.className = "drp__unified-header";
      const o = this.options.isUnifiedHeaderInteractive ? "" : " drp__unified-range--static", i = this.options.isUnifiedHeaderInteractive ? ' data-action="toggle-unified-rolling"' : "";
      this.unifiedHeader.innerHTML = `
                <button class="drp__nav drp__nav--prev" data-action="unified-prev"></button>
                <div class="drp__unified-range${o}"${i}></div>
                <button class="drp__nav drp__nav--next" data-action="unified-next"></button>
            `, this.unifiedRollingSelector = document.createElement("div"), this.unifiedRollingSelector.className = "drp__unified-rolling-selector", this.unifiedRollingSelector.innerHTML = `
                <div class="drp__rolling-list" data-list="years" data-unified="true"></div>
                <div class="drp__rolling-list" data-list="months" data-unified="true"></div>
            `, this.calendar.appendChild(this.unifiedHeader), this.calendar.appendChild(this.unifiedRollingSelector), this.unifiedRangeDisplay = this.unifiedHeader.querySelector(".drp__unified-range");
    }
    const n = document.createElement("div");
    this.options.monthLayout === "grid" ? (n.className = "drp__months drp__months--grid", this.options.gridRows && n.style.setProperty("--drp-grid-rows", String(this.options.gridRows)), this.options.gridColumns && n.style.setProperty("--drp-grid-columns", String(this.options.gridColumns))) : n.className = "drp__months drp__months--horizontal";
    const t = this.options.pickerMode === "time";
    for (let o = 0; !t && o < this.options.visibleMonthsCount; o++) {
      const i = document.createElement("div");
      i.className = "drp__month", i.dataset.monthIndex = String(o);
      const s = this.options.isUnifiedNavigationEnabled ? `<div class="drp__header drp__header--static">
                    <div class="drp__month-year"></div>
                </div>` : `<div class="drp__header">
                    <button class="drp__nav drp__nav--prev" data-action="prev" data-month-index="${o}"></button>
                    <div class="drp__month-year" data-action="toggle-rolling" data-month-index="${o}"></div>
                    <button class="drp__nav drp__nav--next" data-action="next" data-month-index="${o}"></button>
                </div>`;
      i.innerHTML = `
                ${s}
                <div class="drp__calendar-container">
                    <div class="drp__rolling-selector" data-month-index="${o}">
                        <div class="drp__rolling-list" data-list="years" data-month-index="${o}"></div>
                        <div class="drp__rolling-list" data-list="months" data-month-index="${o}"></div>
                    </div>
                    <div class="drp__weekdays"></div>
                    <div class="drp__days" data-month-index="${o}"></div>
                </div>
            `, n.appendChild(i);
    }
    let a = null;
    if (this.options.pickerMode === "time" || this.options.pickerMode === "datetime") {
      a = document.createElement("div");
      const o = this.options.hourCycle === "h12", i = !!this.options.isSecondsShown;
      if (this.options.timeDisplay === "clock")
        a.className = "drp__clock-picker", a.innerHTML = `
                    <div class="drp__clock-header"></div>
                    <div class="drp__clock-face"></div>
                    ${o ? '<div class="drp__clock-ampm"></div>' : ""}
                `;
      else if (this.options.timeDisplay === "wheel") {
        a.className = "drp__wheel-picker";
        const s = (d, c, l = "") => `
                    <div class="drp__wheel-column-wrapper">
                        <div class="drp__wheel-column-header">${c}</div>
                        <div class="drp__wheel-column ${l}" data-wheel-list="${d}"></div>
                    </div>
                `;
        a.innerHTML = `
                    <div class="drp__time-label">${this.localeStrings.time}</div>
                    <div class="drp__wheel-rolls">
                        <div class="drp__wheel-band" aria-hidden="true"></div>
                        ${s("hours", this.localeStrings.hours)}
                        ${s("minutes", this.localeStrings.minutes)}
                        ${i ? s("seconds", this.localeStrings.seconds) : ""}
                        ${o ? s("ampm", `${this.localeStrings.am}/${this.localeStrings.pm}`, "drp__wheel-column--ampm") : ""}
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
                        ${o ? `
                            <div class="drp__compact-ampm">
                                <button type="button" class="drp__compact-ampm-button" data-compact-ampm="am">${this.localeStrings.am}</button>
                                <button type="button" class="drp__compact-ampm-button" data-compact-ampm="pm">${this.localeStrings.pm}</button>
                            </div>
                        ` : ""}
                    </div>
                `;
      } else {
        a.className = "drp__time-picker";
        const s = (d, c, l = "") => `
                    <div class="drp__time-column">
                        <div class="drp__time-column-header">${c}</div>
                        <div class="drp__rolling-list drp__time-roll ${l}" data-time-list="${d}"></div>
                    </div>
                `;
        a.innerHTML = `
                    <div class="drp__time-label">${this.localeStrings.time}</div>
                    <div class="drp__time-rolls">
                        ${s("hours", this.localeStrings.hours)}
                        ${s("minutes", this.localeStrings.minutes)}
                        ${i ? s("seconds", this.localeStrings.seconds) : ""}
                        ${o ? s("ampm", `${this.localeStrings.am}/${this.localeStrings.pm}`, "drp__time-roll--ampm") : ""}
                    </div>
                `;
      }
    }
    if (this.options.pickerMode === "datetime") {
      const o = document.createElement("div");
      o.className = "drp__main", o.appendChild(n), o.appendChild(a), this.calendar.appendChild(o);
    } else this.options.pickerMode === "time" ? this.calendar.appendChild(a) : this.calendar.appendChild(n);
    if (this.messageElement = document.createElement("div"), this.messageElement.className = "drp__message", this.messageElement.innerHTML = `
            <span class="drp__message-text"></span>
            <button class="drp__message-close" data-action="close-message">&times;</button>
        `, this.calendar.appendChild(this.messageElement), this.options.selectionMode === "range" && this.options.isSummaryShown !== !1) {
      const o = document.createElement("div");
      o.className = "drp__summary drp__summary--hidden", this.calendar.appendChild(o), this.summaryElement = o;
    }
    const r = document.createElement("div");
    r.className = "drp__actions", this.renderButtons(r), r.children.length > 0 && this.calendar.appendChild(r), this.containerElement.appendChild(this.calendar), $.debug("Calendar appended to container:", this.calendar), this.tooltip = document.createElement("div"), this.tooltip.className = "drp__tooltip", this.tooltipArrow = document.createElement("div"), this.tooltipArrow.className = "drp__tooltip-arrow", this.tooltip.appendChild(this.tooltipArrow), this.containerElement.appendChild(this.tooltip), this.attachCalendarListeners(), this.rollingSelectorOpenByColumn = new Array(this.options.visibleMonthsCount).fill(!1), Ht(this);
  }
  attachInputListeners() {
    if (!this.input) return;
    $.debug("Attaching input listeners");
    const n = this.options.calendarOpenTrigger || "focus";
    n === "focus" ? (this.input.addEventListener("focus", () => {
      $.debug("Input focused - opening calendar"), this.show();
    }), this.input.addEventListener("pointerdown", () => {
      $.debug("Input pointerdown - ensuring calendar open"), this.show();
    }), this.input.addEventListener("mousedown", () => {
      $.debug("Input mousedown - ensuring calendar open"), this.show();
    }), this.input.addEventListener("click", () => {
      $.debug("Input click - ensuring calendar open"), this.show();
    })) : n === "typing" && this.input.addEventListener("input", (t) => {
      !this.calendar.classList.contains("drp__picker--visible") && this.input && this.input.value.length > 0 && ($.debug("User started typing - opening calendar"), this.show());
    }), this.input.addEventListener("input", (t) => this.handleInputMask(t)), this.input.addEventListener("keydown", (t) => this.handleKeydown(t)), this.input.addEventListener("paste", (t) => this.handlePaste(t));
  }
  attachCalendarListeners() {
    this.calendar.addEventListener("focusin", (n) => {
      const t = n.target;
      t && t.matches && t.matches("[data-compact-field]") && (t.isContentEditable || this.beginCompactEdit(t));
    }), this.calendar.addEventListener("click", async (n) => {
      const t = n.target;
      n.stopPropagation();
      const a = t.dataset.action, r = t.dataset.monthIndex, o = r ? parseInt(r) : 0, i = t.closest('[data-action="custom"]');
      if (i) {
        if (this.isAspectLocked("actions")) return;
        const p = {};
        for (const [g, m] of Object.entries(i.dataset))
          g !== "action" && (p[g] = m);
        this.fireCustomActionEvent(p);
        const h = i._customOnClick;
        if (h) {
          const g = i._buttonConfig || { action: "custom", text: "" };
          await Promise.resolve(h({
            picker: this,
            action: g.action,
            button: g,
            data: p
          }));
        }
        return;
      }
      if (a === "prev" || a === "next" || a === "unified-prev" || a === "unified-next") {
        const p = t;
        if (p.disabled || p.classList.contains("drp__nav--disabled"))
          return;
      }
      const s = ["prev", "next", "unified-prev", "unified-next", "toggle-rolling", "toggle-unified-rolling"], d = ["today", "now", "clear"], c = !!t.closest("[data-hour],[data-hour12],[data-minute],[data-second],[data-ampm],[data-clock-hour],[data-clock-hour12],[data-clock-minute],[data-clock-step],[data-clock-ampm],[data-wheel-value],[data-compact-field],[data-compact-ampm]"), l = !!t.closest(".drp__day:not(.drp__day--disabled)"), u = !!t.closest("[data-year],[data-month]");
      if (!(this.isAspectLocked("navigation") && (a && s.includes(a) || u)) && !(this.isAspectLocked("selection") && (a && d.includes(a) || c || l)) && !(this.isAspectLocked("actions") && a === "apply")) {
        if (a === "prev") this.prevMonth(o);
        else if (a === "next") this.nextMonth(o);
        else if (a === "unified-prev") this.unifiedPrevMonth();
        else if (a === "unified-next") this.unifiedNextMonth();
        else if (a === "toggle-rolling") this.toggleRollingSelector(o);
        else if (a === "toggle-unified-rolling") this.toggleUnifiedRollingSelector();
        else if (a === "today") this.selectToday();
        else if (a === "now") this.selectNow();
        else if (a === "clear") this.clearSelection();
        else if (a === "apply") this.apply();
        else if (a === "close-message") this.hideMessage();
        else if (t.closest("[data-hour], [data-hour12]")) {
          const p = t.closest("[data-hour], [data-hour12]");
          p.dataset.hour !== void 0 ? this.selectHour(parseInt(p.dataset.hour, 10), !1) : p.dataset.hour12 !== void 0 && this.selectHour(parseInt(p.dataset.hour12, 10), !0);
        } else if (t.closest("[data-minute]")) {
          const p = t.closest("[data-minute]");
          p.dataset.minute !== void 0 && this.selectMinute(parseInt(p.dataset.minute, 10));
        } else if (t.closest("[data-second]")) {
          const p = t.closest("[data-second]");
          p.dataset.second !== void 0 && this.selectSecond(parseInt(p.dataset.second, 10));
        } else if (t.closest("[data-ampm]")) {
          const p = t.closest("[data-ampm]");
          (p.dataset.ampm === "am" || p.dataset.ampm === "pm") && this.selectAmpm(p.dataset.ampm);
        } else if (t.closest("[data-clock-hour], [data-clock-hour12]")) {
          const p = t.closest("[data-clock-hour], [data-clock-hour12]");
          p.dataset.clockHour !== void 0 ? this.selectClockHour(parseInt(p.dataset.clockHour, 10), !1) : p.dataset.clockHour12 !== void 0 && this.selectClockHour(parseInt(p.dataset.clockHour12, 10), !0);
        } else if (t.closest("[data-clock-minute]")) {
          const p = t.closest("[data-clock-minute]");
          p.dataset.clockMinute !== void 0 && this.selectClockMinute(parseInt(p.dataset.clockMinute, 10));
        } else if (t.closest("[data-clock-step]")) {
          const h = t.closest("[data-clock-step]").dataset.clockStep;
          (h === "hours" || h === "minutes") && this.setClockStep(h);
        } else if (t.closest("[data-clock-ampm]")) {
          const p = t.closest("[data-clock-ampm]");
          (p.dataset.clockAmpm === "am" || p.dataset.clockAmpm === "pm") && this.selectAmpm(p.dataset.clockAmpm);
        } else if (t.closest("[data-wheel-value]")) {
          const p = t.closest("[data-wheel-value]");
          this.scrollWheelItemToCenter(p);
        } else if (t.closest("[data-compact-field]")) {
          const p = t.closest("[data-compact-field]");
          this.beginCompactEdit(p);
        } else if (t.closest("[data-compact-ampm]")) {
          const p = t.closest("[data-compact-ampm]");
          (p.dataset.compactAmpm === "am" || p.dataset.compactAmpm === "pm") && this.selectAmpm(p.dataset.compactAmpm);
        } else if (t.closest(".drp__day:not(.drp__day--disabled)"))
          await this.selectDay(t.closest(".drp__day"));
        else if (t.closest("[data-year]")) {
          const p = t.closest("[data-year]");
          if (p.classList.contains("drp__rolling-item--disabled"))
            return;
          const h = p.dataset.year;
          if (p.dataset.unified === "true")
            h && this.setUnifiedYear(parseInt(h));
          else {
            const g = p.dataset.monthIndex;
            h && g && this.selectYear(parseInt(h), parseInt(g));
          }
        } else if (t.closest("[data-month]")) {
          const p = t.closest("[data-month]");
          if (p.classList.contains("drp__rolling-item--disabled"))
            return;
          const h = p.dataset.month;
          if (p.dataset.unified === "true")
            h && this.setUnifiedMonth(parseInt(h));
          else {
            const g = p.dataset.monthIndex;
            h && g && this.selectMonth(parseInt(h), parseInt(g));
          }
        } else if (!t.closest(".drp__rolling-selector") && !t.closest(".drp__unified-rolling-selector")) {
          let p = !1;
          for (let h = 0; h < this.rollingSelectorOpenByColumn.length; h++)
            this.rollingSelectorOpenByColumn[h] && (this.rollingSelectorOpenByColumn[h] = !1, p = !0);
          this.isUnifiedRollingSelectorOpen && (this.isUnifiedRollingSelectorOpen = !1, p = !0), p && this.renderCalendar();
        }
      }
    }), this.calendar.addEventListener("mouseenter", (n) => {
      const t = n.target, a = t.closest(".drp__day"), r = t.closest(".drp__badge-cell"), o = a || r;
      if (o && o instanceof HTMLElement) {
        const i = o.dataset.tooltip;
        i && this.showTooltip(o, i);
      }
    }, !0), this.calendar.addEventListener("mouseleave", (n) => {
      const t = n.target, a = t.closest(".drp__day"), r = t.closest(".drp__badge-cell"), o = a || r;
      o && this.currentTooltipTarget === o && this.hideTooltip();
    }, !0), this.calendar.addEventListener("mouseover", (n) => {
      if (this.options.selectionMode !== "range" || !this._selectedStartDate || this._selectedEndDate || this.isDragging) return;
      const a = n.target.closest(".drp__day");
      if (!a) return;
      const r = a.dataset.date;
      if (!r) return;
      const [o, i, s] = r.split("-").map(Number), d = new Date(o, i - 1, s);
      this.hoverPreviewEnd = d, this.updateHoverPreview();
    }), this.calendar.addEventListener("mouseleave", () => {
      this.hoverPreviewEnd && (this.hoverPreviewEnd = null, this.updateHoverPreview());
    }), this.calendar.addEventListener("focusin", () => {
      this.setCalendarActive();
    }), document.addEventListener("keydown", (n) => {
      var a, r, o, i;
      if (!this.calendar.classList.contains("drp__picker--visible") || !this.isCalendarActive || ($.debug("Keydown", n.key, "Ctrl:", n.ctrlKey, "Meta:", n.metaKey, "Shift:", n.shiftKey, "Alt:", n.altKey), this.options.pickerMode === "time" && n.key !== "Escape"))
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
            var l, u;
            const d = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), c = d == null ? void 0 : d.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            c && (this.focusedDayIndex = Math.min(s !== null ? s : 0, c.length - 1), (l = c[this.focusedDayIndex]) == null || l.classList.add("drp__day--focused"), (u = c[this.focusedDayIndex]) == null || u.scrollIntoView({ block: "nearest" }));
          }, 0);
        } else
          this.moveFocus(-1);
        n.preventDefault();
      } else if (n.key === "ArrowRight") {
        if (n.ctrlKey || n.metaKey) {
          A.debug("Ctrl+Right: Navigate to next month");
          const s = this.focusedDayIndex;
          this.nextMonth(this.activeMonthIndex), setTimeout(() => {
            var l, u;
            const d = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), c = d == null ? void 0 : d.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            c && (this.focusedDayIndex = Math.min(s !== null ? s : 0, c.length - 1), (l = c[this.focusedDayIndex]) == null || l.classList.add("drp__day--focused"), (u = c[this.focusedDayIndex]) == null || u.scrollIntoView({ block: "nearest" }));
          }, 0);
        } else
          this.moveFocus(1);
        n.preventDefault();
      } else if (n.key === "Enter") {
        if (this.focusedDayIndex !== null) {
          const s = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), d = s == null ? void 0 : s.querySelectorAll(".drp__day:not(.drp__day--other-month)"), c = d == null ? void 0 : d[this.focusedDayIndex];
          c && c.click();
        } else
          this.hide();
        n.preventDefault();
      } else if (n.key === "Tab") {
        if (this.options.visibleMonthsCount > 1) {
          const s = n.shiftKey ? -1 : 1, d = this.activeMonthIndex + s;
          if (d >= 0 && d < this._monthDates.length) {
            A.debug(`Tab: switching from Col${this.activeMonthIndex} to Col${d}`);
            const c = this.focusedDayIndex ?? 0;
            this.activeMonthIndex = d;
            const l = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`);
            if (l) {
              const u = l.querySelectorAll(".drp__day:not(.drp__day--other-month)");
              this.focusedDayIndex = Math.min(c, u.length - 1), A.debug(`Col${this.activeMonthIndex} Tab: set focusedDayIndex to ${this.focusedDayIndex}`);
            }
            this.renderCalendar();
          }
          n.preventDefault();
        }
      } else if (n.key === "t" || n.key === "T")
        this._monthDates[this.activeMonthIndex] = /* @__PURE__ */ new Date(), we(this, this.activeMonthIndex), this.renderCalendar(), setTimeout(() => {
          const s = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), d = s == null ? void 0 : s.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          if (d) {
            const c = Array.from(d).findIndex((l) => l.classList.contains("drp__day--today"));
            c !== -1 && (this.focusedDayIndex = c, d[c].classList.add("drp__day--focused"), d[c].scrollIntoView({ block: "nearest" }));
          }
        }, 0), n.preventDefault();
      else if (n.key === "PageUp") {
        const s = this.focusedDayIndex;
        this.prevMonth(this.activeMonthIndex), setTimeout(() => {
          var l, u;
          const d = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), c = d == null ? void 0 : d.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          c && (this.focusedDayIndex = Math.min(s !== null ? s : 0, c.length - 1), (l = c[this.focusedDayIndex]) == null || l.classList.add("drp__day--focused"), (u = c[this.focusedDayIndex]) == null || u.scrollIntoView({ block: "nearest" }));
        }, 0), n.preventDefault();
      } else if (n.key === "PageDown") {
        const s = this.focusedDayIndex;
        this.nextMonth(this.activeMonthIndex), setTimeout(() => {
          var l, u;
          const d = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), c = d == null ? void 0 : d.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          c && (this.focusedDayIndex = Math.min(s !== null ? s : 0, c.length - 1), (l = c[this.focusedDayIndex]) == null || l.classList.add("drp__day--focused"), (u = c[this.focusedDayIndex]) == null || u.scrollIntoView({ block: "nearest" }));
        }, 0), n.preventDefault();
      } else if (n.key === "Home") {
        A.debug("Home key pressed, Ctrl:", n.ctrlKey, "Meta:", n.metaKey);
        const s = this._monthDates[this.activeMonthIndex].getFullYear(), d = this._monthDates[this.activeMonthIndex].getMonth();
        if (n.ctrlKey || n.metaKey) {
          A.debug("Ctrl+Home: Navigate to year start");
          const c = this.getAvailableYearRange(), l = this.getAvailableMonthRange(), u = d === 0, p = this.focusedDayIndex === 0;
          let h = s, g = Math.max(0, l.min - 1);
          u && p && (h = s - 1), h < c.min && (A.debug("Ctrl+Home: Target year below min, clamping to", c.min), h = c.min);
          const m = new Date(h, g, 1), f = this._monthDates[this.activeMonthIndex];
          (m.getFullYear() !== f.getFullYear() || m.getMonth() !== f.getMonth() || this.focusedDayIndex !== 0) && (A.debug("Going to", g + 1, "/", h), this._monthDates[this.activeMonthIndex] = m, this.renderCalendar(), setTimeout(() => {
            var M, S;
            const b = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), w = b == null ? void 0 : b.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            w && (this.focusedDayIndex = 0, (M = w[0]) == null || M.classList.add("drp__day--focused"), (S = w[0]) == null || S.scrollIntoView({ block: "nearest" }));
          }, 0));
        } else if (A.debug("Home: Navigate to first day (cycles to previous month if already there)"), this.focusedDayIndex === 0)
          A.debug("Already on first day, going to previous month"), this.prevMonth(this.activeMonthIndex), setTimeout(() => {
            var p, h;
            const l = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), u = l == null ? void 0 : l.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            u && (this.focusedDayIndex = 0, this.calendar.querySelectorAll(".drp__day--focused").forEach((g) => g.classList.remove("drp__day--focused")), (p = u[0]) == null || p.classList.add("drp__day--focused"), (h = u[0]) == null || h.scrollIntoView({ block: "nearest" }));
          }, 0);
        else {
          this.focusedDayIndex = 0;
          const l = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), u = l == null ? void 0 : l.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          u && (this.calendar.querySelectorAll(".drp__day--focused").forEach((p) => p.classList.remove("drp__day--focused")), (a = u[0]) == null || a.classList.add("drp__day--focused"), (r = u[0]) == null || r.scrollIntoView({ block: "nearest" }));
        }
        n.preventDefault();
      } else if (n.key === "End") {
        A.debug("End key pressed, Ctrl:", n.ctrlKey, "Meta:", n.metaKey);
        const s = this._monthDates[this.activeMonthIndex].getFullYear(), d = this._monthDates[this.activeMonthIndex].getMonth();
        if (n.ctrlKey || n.metaKey) {
          A.debug("Ctrl+End: Navigate to year end");
          const c = this.getAvailableYearRange(), l = this.getAvailableMonthRange(), u = d === 11, p = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), h = p == null ? void 0 : p.querySelectorAll(".drp__day:not(.drp__day--other-month)"), g = h && this.focusedDayIndex === h.length - 1;
          let m = s, f = Math.min(11, l.max - 1);
          u && g && (m = s + 1), m > c.max && (A.debug("Ctrl+End: Target year above max, clamping to", c.max), m = c.max);
          const b = new Date(m, f + 1, 0).getDate(), w = new Date(m, f, b), M = this._monthDates[this.activeMonthIndex];
          (w.getFullYear() !== M.getFullYear() || w.getMonth() !== M.getMonth() || !g) && (A.debug("Going to", f + 1, "/", m), this._monthDates[this.activeMonthIndex] = w, this.renderCalendar(), setTimeout(() => {
            var x, I;
            const S = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), _ = S == null ? void 0 : S.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            _ && (this.focusedDayIndex = _.length - 1, (x = _[this.focusedDayIndex]) == null || x.classList.add("drp__day--focused"), (I = _[this.focusedDayIndex]) == null || I.scrollIntoView({ block: "nearest" }));
          }, 0));
        } else {
          A.debug("End: Navigate to last day (cycles to next month if already there)");
          const c = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), l = c == null ? void 0 : c.querySelectorAll(".drp__day:not(.drp__day--other-month)");
          if (!l) return;
          this.focusedDayIndex === l.length - 1 ? (A.debug("Already on last day, going to next month"), this.nextMonth(this.activeMonthIndex), setTimeout(() => {
            var g, m;
            const p = this.calendar.querySelector(`.drp__days[data-month-index="${this.activeMonthIndex}"]`), h = p == null ? void 0 : p.querySelectorAll(".drp__day:not(.drp__day--other-month)");
            h && (this.focusedDayIndex = h.length - 1, this.calendar.querySelectorAll(".drp__day--focused").forEach((f) => f.classList.remove("drp__day--focused")), (g = h[this.focusedDayIndex]) == null || g.classList.add("drp__day--focused"), (m = h[this.focusedDayIndex]) == null || m.scrollIntoView({ block: "nearest" }));
          }, 0)) : (this.focusedDayIndex = l.length - 1, this.calendar.querySelectorAll(".drp__day--focused").forEach((p) => p.classList.remove("drp__day--focused")), (o = l[this.focusedDayIndex]) == null || o.classList.add("drp__day--focused"), (i = l[this.focusedDayIndex]) == null || i.scrollIntoView({ block: "nearest" }));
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
    const r = n.trim();
    let o = !1;
    const i = r.match(/HH|hh|H(?!H)|h(?!h)/);
    if (i) {
      const l = i[0].length;
      t.hours = { index: 0, length: l }, o = i[0] === "h" || i[0] === "hh";
    }
    const s = r.match(/mm|m(?!m)/);
    s && (t.minutes = { index: 1, length: s[0].length });
    let d = !1;
    const c = r.match(/ss|s(?!s)/);
    return c && (t.seconds = { index: 2, length: c[0].length }, d = !0), /\ba\b/.test(r) && (t.ampm = { index: 3 }, o = !0), { format: n, separator: a, parts: t, is12Hour: o, hasSeconds: d };
  }
  // Helper methods
  parseFormat(n) {
    const t = {};
    let a = "";
    return n.includes("-") ? a = "-" : n.includes("/") ? a = "/" : n.includes(".") && (a = "."), n.split(a).forEach((o, i) => {
      o === "YYYY" || o === "YY" ? t.year = { index: i, length: o.length } : o === "MM" || o === "M" ? t.month = { index: i, length: 2 } : (o === "DD" || o === "D") && (t.day = { index: i, length: 2 });
    }), {
      format: n,
      separator: a,
      parts: t,
      maxLength: n.length
    };
  }
  formatDate(n) {
    if (!n) return "";
    const t = n.getFullYear(), a = String(n.getMonth() + 1).padStart(2, "0"), r = String(n.getDate()).padStart(2, "0"), { separator: o, parts: i } = this.formatInfo, s = [];
    for (let c = 0; c < 3; c++)
      i.year && i.year.index === c ? s.push(i.year.length === 2 ? String(t).slice(-2) : t) : i.month && i.month.index === c ? s.push(a) : i.day && i.day.index === c && s.push(r);
    const d = s.join(o);
    return this.options.pickerMode === "time" ? this.formatTime(this._selectedTime) : this.options.pickerMode === "datetime" ? `${d} ${this.formatTime(this._selectedTime)}` : d;
  }
  /**
   * Format `selectedTime` parts using `timeFormatOptions`. Null fields render as 00
   * (or 12 for the hours roll in h12 mode, since the hour token is 1-12 there).
   * Only used when pickerMode is 'time' or 'datetime'.
   */
  formatTime(n) {
    const t = this.timeFormatOptions, a = (n == null ? void 0 : n.hour) ?? 0, r = (n == null ? void 0 : n.minute) ?? 0, o = (n == null ? void 0 : n.second) ?? 0, i = (d, c) => String(d).padStart(c, "0");
    let s = t.format;
    if (t.parts.hours) {
      const d = t.parts.hours.length, c = t.is12Hour ? this.toDisplayHour(a) : a;
      s = s.replace(d === 2 ? /HH|hh/ : /H|h/, i(c, d));
    }
    if (t.parts.minutes) {
      const d = t.parts.minutes.length;
      s = s.replace(d === 2 ? /mm/ : /m/, i(r, d));
    }
    if (t.parts.seconds) {
      const d = t.parts.seconds.length;
      s = s.replace(d === 2 ? /ss/ : /s/, i(o, d));
    }
    if (t.parts.ampm) {
      const d = a >= 12 ? this.localeStrings.pm : this.localeStrings.am;
      s = s.replace(/a/, d);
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
      this._selectedStartDate = new Date(t.start), this._selectedEndDate = new Date(a.end), this.input && !this.requiresApplyButton() && (this.input.value = this._selectedRanges.length > 1 ? this._selectedRanges.map((r) => `${this.formatDate(r.start)} - ${this.formatDate(r.end)}`).join(", ") : `${this.formatDate(this._selectedStartDate)} - ${this.formatDate(this._selectedEndDate)}`);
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
    const t = this._selectedTime, a = (t == null ? void 0 : t.hour) ?? 0, r = (t == null ? void 0 : t.minute) ?? 0, o = (t == null ? void 0 : t.second) ?? 0;
    if (n === "time") {
      const s = /* @__PURE__ */ new Date();
      return s.setHours(a, r, o, 0), s;
    }
    if (!this._selectedDate) return null;
    const i = new Date(this._selectedDate);
    return i.setHours(a, r, o, 0), i;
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
      const t = se(n, !0);
      if (t) {
        const a = this.options.pickerMode;
        if (a !== "time" && (this._selectedDate = new Date(t.getFullYear(), t.getMonth(), t.getDate())), a !== "date") {
          const r = t.getHours();
          this._selectedTime = {
            hour: r,
            minute: t.getMinutes(),
            second: t.getSeconds(),
            ampm: r >= 12 ? "pm" : "am"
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
    this.isCalendarActive || (this.isCalendarActive = !0, document.dispatchEvent(new CustomEvent(J.ACTIVE_EVENT, { detail: this })));
  }
  destroy() {
    this.scrollSubscriptions.forEach((n) => n.unsubscribe()), this.scrollSubscriptions = [], this.clickSubscriptions.forEach((n) => n.unsubscribe()), this.clickSubscriptions = [], this.scrollEvents.destroy(), this.clickEvents.destroy(), document.removeEventListener(J.ACTIVE_EVENT, this.onAnotherPickerActivated), this.destroyAllActionButtonTooltips(), this.calendar.remove(), this.tooltip && this.tooltip.remove(), this.modalBackdrop && (this.modalBackdrop.remove(), this.modalBackdrop = null);
  }
  // UI methods - wrappers for pure functions
  show() {
    return xn(this);
  }
  hide() {
    return at(this);
  }
  toggle() {
    return hr(this);
  }
  position() {
    return vt(this);
  }
  showTooltip(n, t) {
    return gr(this, n, t);
  }
  hideTooltip() {
    return mr(this);
  }
  showMessage(n, t, a) {
    return Ie(this, n, t, a);
  }
  hideMessage() {
    return ee(this);
  }
  toggleMessage(n, t, a) {
    return vr(this, n, t, a);
  }
  showSummary(n) {
    return yr(this, n);
  }
  hideSummary() {
    return _r(this);
  }
  refreshSummary() {
    return We(this);
  }
  showLoader(n) {
    return _e(this, n);
  }
  hideLoader(n) {
    return Z(this, n);
  }
  toggleLoader(n) {
    return br(this, n);
  }
  // Lock methods - scoped read-only. lock()/unlock() with no arg act on every aspect.
  lock(n) {
    return it(this, n);
  }
  unlock(n) {
    return st(this, n);
  }
  toggleLock(n) {
    return (n === void 0 ? Ke : Array.isArray(n) ? n : [n]).some((r) => this._lockedAspects.has(r)) ? st(this, n) : it(this, n);
  }
  isAspectLocked(n) {
    return Or(this, n);
  }
  /** The currently locked aspects (read-only snapshot). */
  get lockedAspects() {
    return Array.from(this._lockedAspects);
  }
  /** Full-lock convenience: `true` when every aspect is locked; setting it locks/unlocks all. */
  get readonly() {
    return Ke.every((n) => this._lockedAspects.has(n));
  }
  set readonly(n) {
    n ? it(this) : st(this);
  }
  // Rendering methods - wrappers for pure functions
  renderCalendar() {
    return Tr(this);
  }
  renderNormalView(n) {
    return An(this, n);
  }
  renderDays(n, t) {
    return In(this, n, t);
  }
  renderRollingSelector(n) {
    return Rn(this, n);
  }
  updateSummary() {
    return We(this);
  }
  updateSummaryWithPreview() {
    return Ln(this);
  }
  updateDragPreview() {
    return Hr(this);
  }
  updateHoverPreview() {
    return Pr(this);
  }
  // Navigation methods - wrappers for pure functions
  toggleRollingSelector(n) {
    return wr(this, n);
  }
  selectYear(n, t) {
    return Dr(this, n, t);
  }
  selectMonth(n, t) {
    return xr(this, n, t);
  }
  checkAndResolveCollisions(n) {
    return we(this, n);
  }
  prevMonth(n) {
    return Oe(this, n);
  }
  nextMonth(n) {
    return Fe(this, n);
  }
  // Unified navigation methods
  unifiedPrevMonth() {
    return Cr(this);
  }
  unifiedNextMonth() {
    return Mr(this);
  }
  toggleUnifiedRollingSelector() {
    return Ar(this);
  }
  setUnifiedMonth(n) {
    return Er(this, n);
  }
  setUnifiedYear(n) {
    return Ir(this, n);
  }
  findNextEnabledDayIndex(n, t, a, r) {
    return Me(this, n, t, a);
  }
  moveFocus(n) {
    return Sr(this, n);
  }
  // Selection methods - wrappers for pure functions
  async selectDay(n) {
    return await ja(this, n);
  }
  selectToday() {
    return Wa(this);
  }
  clearSelection() {
    return Ka(this);
  }
  apply() {
    return tr(this);
  }
  selectHour(n, t) {
    return ve(this, n, t);
  }
  selectMinute(n) {
    return tt(this, n);
  }
  selectSecond(n) {
    return Nt(this, n);
  }
  selectAmpm(n) {
    return fn(this, n);
  }
  selectClockHour(n, t) {
    return Ga(this, n, t);
  }
  selectClockMinute(n) {
    return Xa(this, n);
  }
  setClockStep(n) {
    return Ja(this, n);
  }
  scrollWheelItemToCenter(n) {
    return Qa(this, n);
  }
  commitWheelScroll(n, t) {
    return bn(this, n, t);
  }
  beginCompactEdit(n) {
    return Za(this, n);
  }
  selectNow() {
    return er(this);
  }
  // Interaction methods - wrappers for pure functions
  initDragListeners() {
    return nr(this);
  }
  handleStartDrag(n, t, a) {
    return vn(this, n, t, a);
  }
  handleDragMove(n) {
    return yn(this, n);
  }
  async onDragEnd(n) {
    return await _n(this);
  }
  findNearestEnabledDate(n, t = "forward") {
    return qe(this, n, t);
  }
  handleInputMask(n) {
    return ar(this, n);
  }
  applyMask(n) {
    return ye(this, n);
  }
  applyRangeMask(n) {
    return wn(this, n);
  }
  handleKeydown(n) {
    return rr(this, n);
  }
  handlePaste(n) {
    return or(this, n);
  }
  updateCalendarFromInput() {
    return nt(this);
  }
  parseAndUpdateSingleDate(n, t = "single") {
    return Pe(this, n, t);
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
    if (J.stylesInjected && !n) {
      $.debug("Styles already injected, skipping");
      return;
    }
    const t = document.createElement("style");
    t.setAttribute("data-source", "web-daterangepicker"), t.textContent = zn, document.head.appendChild(t), J.stylesInjected = !0, $.info("Global styles injected successfully");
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
v(J, "stylesInjected", !1), v(J, "ACTIVE_EVENT", "drp-picker-activated");
let _t = J;
const H = (e, n) => e.getAttribute(n) || void 0, Ne = (e, n) => {
  const t = parseInt(e.getAttribute(n) || "0");
  return Number.isFinite(t) && t > 0 ? t : void 0;
}, Ur = (e, n) => {
  const t = e.getAttribute(n);
  if (t == null) return;
  const a = parseInt(t);
  return Number.isFinite(a) ? a : void 0;
}, dt = (e, n) => e.hasAttribute(n), de = (e, n) => e.hasAttribute(n) ? e.getAttribute(n) === "true" : void 0, qr = (e, n) => e.hasAttribute(n) ? e.getAttribute(n) !== "false" : void 0, X = (e) => (n, t) => {
  const a = n.getAttribute(t);
  return a && e.includes(a) ? a : void 0;
}, lt = (e) => (n, t) => n.getAttribute(t) || e, Vr = (e, n) => {
  const t = e.getAttribute(n);
  if (!t) return;
  const a = t.split(",").map((r) => parseInt(r.trim())).filter((r) => !isNaN(r) && r >= 0 && r <= 6);
  return a.length ? a : void 0;
}, jr = (e, n) => {
  const t = e.getAttribute(n);
  if (!t) return;
  const a = t.split(",").map((r) => r.trim()).filter(Boolean);
  return a.length ? a : void 0;
}, Zt = (e) => (n, t) => {
  const a = n.getAttribute(t);
  if (!a) return;
  const r = a.split("|").map((o) => o.trim());
  if (r.length !== e) {
    console.warn(`[web-daterangepicker] "${t}" ignored: expected exactly ${e} pipe-delimited segments, got ${r.length}. Falling back to locale names.`);
    return;
  }
  if (!r.every(Boolean)) {
    console.warn(`[web-daterangepicker] "${t}" ignored: one or more segments are empty. Falling back to locale names.`);
    return;
  }
  return r;
}, Wr = (e, n) => {
  const t = e.getAttribute(n);
  if (!t) return;
  if (t === "auto") return "auto";
  const a = parseInt(t);
  return !isNaN(a) && a >= 0 && a <= 6 ? a : void 0;
}, Kr = ["single", "range", "multiple"], Gr = ["focus", "typing", "manual"], Xr = ["horizontal", "grid"], Jr = ["inline", "floating", "modal"], Qr = ["allow", "prevent", "block", "split", "individual"], Zr = ["never", "selection", "apply"], eo = ["date", "time", "datetime"], to = ["h12", "h24"], no = ["rolls", "clock", "wheel", "compact"], wt = [
  { attr: "selection-mode", key: "selectionMode", parser: X(Kr) },
  { attr: "date-format-mask", key: "dateFormatMask", parser: lt("YYYY-MM-DD") },
  { attr: "visible-months-count", key: "visibleMonthsCount", parser: Ne },
  { attr: "calendar-open-trigger", key: "calendarOpenTrigger", parser: X(Gr) },
  { attr: "month-layout", key: "monthLayout", parser: X(Xr) },
  { attr: "grid-rows", key: "gridRows", parser: Ne },
  { attr: "grid-columns", key: "gridColumns", parser: Ne },
  { attr: "is-unified-navigation-enabled", key: "isUnifiedNavigationEnabled", parser: dt },
  { attr: "unified-navigation-anchor-index", key: "unifiedNavigationAnchorIndex", parser: Ur },
  { attr: "is-unified-header-interactive", key: "isUnifiedHeaderInteractive", parser: dt },
  { attr: "calendar-placement", key: "calendarPlacement", parser: H },
  { attr: "positioning-mode", key: "positioningMode", parser: X(Jr) },
  { attr: "week-start-day", key: "weekStartDay", parser: Wr },
  { attr: "min-date", key: "minDate", parser: H },
  { attr: "max-date", key: "maxDate", parser: H },
  { attr: "initial-date", key: "initialDate", parser: H },
  { attr: "disabled-weekdays", key: "disabledWeekdays", parser: Vr },
  { attr: "disabled-dates", key: "disabledDates", parser: jr },
  { attr: "date-member", key: "dateMember", parser: H },
  { attr: "badge-text-member", key: "badgeTextMember", parser: H },
  { attr: "badge-class-member", key: "badgeClassMember", parser: H },
  { attr: "day-class-member", key: "dayClassMember", parser: H },
  { attr: "badge-tooltip-member", key: "badgeTooltipMember", parser: H },
  { attr: "day-tooltip-member", key: "dayTooltipMember", parser: H },
  { attr: "is-disabled-member", key: "isDisabledMember", parser: H },
  { attr: "disabled-dates-handling", key: "disabledDatesHandling", parser: X(Qr) },
  { attr: "should-highlight-disabled-in-range", key: "shouldHighlightDisabledInRange", parser: de },
  { attr: "locale", key: "locale", parser: lt("auto") },
  { attr: "month-names", key: "monthNames", parser: Zt(12) },
  { attr: "weekday-names", key: "weekdayNames", parser: Zt(7) },
  { attr: "display-format-mask", key: "displayFormatMask", parser: H },
  { attr: "show-debug-info", key: "showDebugInfo", parser: dt },
  { attr: "rolling-year-range", key: "rollingYearRange", parser: H },
  { attr: "rolling-month-range", key: "rollingMonthRange", parser: H },
  { attr: "auto-close", key: "autoClose", parser: X(Zr) },
  { attr: "should-close-on-scroll", key: "shouldCloseOnScroll", parser: qr },
  { attr: "is-today-button-shown", key: "isTodayButtonShown", parser: de },
  { attr: "is-clear-button-shown", key: "isClearButtonShown", parser: de },
  { attr: "is-apply-button-shown", key: "isApplyButtonShown", parser: de },
  { attr: "is-summary-shown", key: "isSummaryShown", parser: de },
  { attr: "picker-mode", key: "pickerMode", parser: X(eo) },
  { attr: "time-format-mask", key: "timeFormatMask", parser: lt("HH:mm") },
  { attr: "display-time-format-mask", key: "displayTimeFormatMask", parser: H },
  { attr: "time-step", key: "timeStep", parser: Ne },
  { attr: "hour-cycle", key: "hourCycle", parser: X(to) },
  { attr: "is-seconds-shown", key: "isSecondsShown", parser: de },
  { attr: "is-now-button-shown", key: "isNowButtonShown", parser: de },
  { attr: "time-display", key: "timeDisplay", parser: X(no) }
], ao = ["value", "placeholder", "disabled", "readonly", "enable-transitions", "input-size", "mobile-modal-breakpoint", "mobile-modal-min-height"], ro = /* @__PURE__ */ new Set([
  "disabledDates",
  "dateMember",
  "badgeTextMember",
  "badgeClassMember",
  "dayClassMember",
  "badgeTooltipMember",
  "dayTooltipMember",
  "isDisabledMember",
  "monthNames",
  "weekdayNames"
]);
function oo(e) {
  const n = {};
  for (const t of wt) {
    const a = t.parser(e, t.attr);
    a !== void 0 && (n[t.key] = a);
  }
  return n;
}
class kn extends HTMLElement {
  constructor() {
    super();
    v(this, "picker");
    v(this, "inputElement");
    v(this, "shadow");
    // Properties for complex data (not attributes)
    v(this, "_specialDates");
    v(this, "_disabledDates");
    v(this, "_getDateMetadataCallback");
    v(this, "_badgeTooltipCallback");
    v(this, "_dayTooltipCallback");
    v(this, "_customStylesCallback");
    v(this, "_renderDayCallback");
    v(this, "_renderDayContentCallback");
    v(this, "_beforeDateSelectCallback");
    v(this, "_beforeMonthChangedCallback");
    v(this, "_formatSummaryCallback");
    v(this, "_getUnifiedHeaderCallback");
    v(this, "_getMonthHeaderCallback");
    // Member mapping properties for specialDates array
    v(this, "_dateMember");
    v(this, "_badgeTextMember");
    v(this, "_badgeClassMember");
    v(this, "_dayClassMember");
    v(this, "_badgeTooltipMember");
    v(this, "_dayTooltipMember");
    v(this, "_isDisabledMember");
    // Action button configuration
    v(this, "_actionButtons");
    // Localization overrides (no HTML attribute — content is too structured for
    // a string attribute; held on the element like the other complex options).
    v(this, "_customStrings");
    v(this, "_monthNames");
    v(this, "_weekdayNames");
    // Deferred re-initialization flag
    v(this, "_pendingReinit", !1);
    // Auto-engage state: matchMedia listeners that flip positioning-mode between
    // the user-configured value and 'modal' as the viewport crosses any threshold.
    // Set up via the `mobile-modal-breakpoint` (width) and `mobile-modal-min-height`
    // (height) attributes — modal engages if ANY listener matches.
    v(this, "_mobileModalMqls", []);
    v(this, "_mobileModalListener", null);
    v(this, "_configuredPositioningMode", null);
    this.shadow = this.attachShadow({ mode: "open" });
  }
  static get observedAttributes() {
    return [
      ...wt.map((t) => t.attr),
      ...ao
    ];
  }
  applyTransitionStyles() {
    const t = this.shadow.querySelector(".drp__picker");
    if (!t) return;
    this.hasAttribute("enable-transitions") ? t.classList.add("drp__picker--transitions-enabled") : t.classList.remove("drp__picker--transitions-enabled");
  }
  applyInputSizeStyles() {
    if (!this.inputElement) return;
    const t = this.getAttribute("input-size");
    this.inputElement.classList.remove("drp__input--xs", "drp__input--sm", "drp__input--lg", "drp__input--xl"), this.inputElement.classList.remove("drp__input--xs", "drp__input--sm", "drp__input--lg", "drp__input--xl"), t && t !== "md" && (this.inputElement.classList.add(`drp__input--${t}`), this.inputElement.classList.add(`drp__input--${t}`));
  }
  connectedCallback() {
    this._liftPreUpgradeProperties(), this.render(), this.initializePicker(), this.setupMobileModalListener();
  }
  /**
   * Standard Custom Elements upgrade fix: if a consumer assigned to a
   * property setter (e.g. `el.actionButtons = [...]`) before the element
   * class was registered, that assignment created an own-property that now
   * shadows the class accessor. Re-running the assignment through the
   * accessor — after deleting the own-property — routes it through the
   * setter, populating the private backing field that `initializePicker`
   * is about to read.
   */
  _liftPreUpgradeProperties() {
    const t = /* @__PURE__ */ new Set();
    for (let a = Object.getPrototypeOf(this); a && a !== HTMLElement.prototype; a = Object.getPrototypeOf(a))
      for (const r of Object.getOwnPropertyNames(a)) {
        if (t.has(r)) continue;
        t.add(r);
        const o = Object.getOwnPropertyDescriptor(a, r);
        if (o != null && o.set && Object.prototype.hasOwnProperty.call(this, r)) {
          const i = this[r];
          delete this[r], this[r] = i;
        }
      }
  }
  disconnectedCallback() {
    this.teardownMobileModalListener(), this.picker && this.picker.destroy();
  }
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
  setupMobileModalListener() {
    this.teardownMobileModalListener();
    const t = this.getAttribute("mobile-modal-breakpoint"), a = this.getAttribute("mobile-modal-min-height");
    if (!t && !a) return;
    const r = this.getAttribute("positioning-mode") || "floating";
    if (r !== "floating") return;
    this._configuredPositioningMode = r;
    const o = (d) => /^\d+$/.test(d) ? `${d}px` : d, i = [];
    t && i.push(`(max-width: ${o(t)})`), a && i.push(`(max-height: ${o(a)})`), this._mobileModalMqls = i.map((d) => window.matchMedia(d));
    const s = () => {
      const c = this._mobileModalMqls.some((l) => l.matches) ? "modal" : this._configuredPositioningMode || "floating";
      this.getAttribute("positioning-mode") !== c && this.setAttribute("positioning-mode", c);
    };
    s(), this._mobileModalListener = () => s(), this._mobileModalMqls.forEach((d) => {
      d.addEventListener("change", this._mobileModalListener);
    });
  }
  teardownMobileModalListener() {
    this._mobileModalListener && this._mobileModalMqls.forEach((t) => {
      t.removeEventListener("change", this._mobileModalListener);
    }), this._mobileModalMqls = [], this._mobileModalListener = null, this._configuredPositioningMode = null;
  }
  attributeChangedCallback(t, a, r) {
    if (a === r) return;
    if (t === "enable-transitions") return this.applyTransitionStyles();
    if (t === "input-size") return this.applyInputSizeStyles();
    if (t === "mobile-modal-breakpoint" || t === "mobile-modal-min-height") {
      this.picker && this.setupMobileModalListener();
      return;
    }
    if (t === "value" && this.inputElement && r !== null) {
      this.inputElement.value = r;
      return;
    }
    if (t === "placeholder" && this.inputElement && r !== null) {
      this.inputElement.placeholder = r;
      return;
    }
    if (t === "display-format-mask" && this.inputElement && !this.hasAttribute("placeholder") && (this.inputElement.placeholder = r ?? ""), t === "disabled" && this.inputElement) {
      this.inputElement.disabled = r !== null;
      return;
    }
    if (t === "readonly") {
      this.picker && (r !== null ? this.picker.lock() : this.picker.unlock());
      return;
    }
    if (!this.picker) return;
    const o = wt.find((i) => i.attr === t);
    if (o) {
      if (ro.has(o.key) && this[o.key] !== void 0) return;
      const i = o.parser(this, o.attr);
      if (this.picker.updateOptions({ [o.key]: i })) return;
    }
    this.picker.destroy(), this.initializePicker();
  }
  render() {
    const t = document.createElement("style");
    t.textContent = zn, this.shadow.appendChild(t);
    const a = this.getAttribute("positioning-mode") || "floating";
    if (a === "floating" || a === "modal") {
      this.inputElement = document.createElement("input"), this.inputElement.type = "text", this.inputElement.classList.add("drp__input", "drp__input");
      const r = this.getAttribute("placeholder") ?? this.getAttribute("display-format-mask");
      r && (this.inputElement.placeholder = r);
      const o = this.getAttribute("value");
      o && (this.inputElement.value = o), this.hasAttribute("disabled") && (this.inputElement.disabled = !0), this.shadow.appendChild(this.inputElement), this.applyInputSizeStyles();
    }
  }
  initializePicker() {
    const t = this.getAttribute("positioning-mode") || "floating";
    if ((t === "floating" || t === "modal") && !this.inputElement) return;
    const a = oo(this), r = {
      ...a,
      // Defaults that aren't attribute-derived or that always need a value
      selectionMode: this.getAttribute("selection-mode") || "single",
      calendarOpenTrigger: this.getAttribute("calendar-open-trigger") || "focus",
      positioningMode: t,
      onSelect: (i) => this.handleDateSelect(i),
      container: this.shadow,
      // Append calendar to shadow root
      // Complex data — held on the element, not attributes.
      // Dual-path keys (disabledDates + the *Member family) are also
      // attribute-parseable; the property wins if set (consistent with
      // whenDefined-set complex data being the canonical escape hatch).
      disabledDates: this._disabledDates ?? a.disabledDates,
      specialDates: this._specialDates,
      getDateMetadataCallback: this._getDateMetadataCallback,
      badgeTooltipCallback: this._badgeTooltipCallback,
      dayTooltipCallback: this._dayTooltipCallback,
      dateMember: this._dateMember ?? a.dateMember,
      badgeTextMember: this._badgeTextMember ?? a.badgeTextMember,
      badgeClassMember: this._badgeClassMember ?? a.badgeClassMember,
      dayClassMember: this._dayClassMember ?? a.dayClassMember,
      badgeTooltipMember: this._badgeTooltipMember ?? a.badgeTooltipMember,
      dayTooltipMember: this._dayTooltipMember ?? a.dayTooltipMember,
      isDisabledMember: this._isDisabledMember ?? a.isDisabledMember,
      customStylesCallback: this._customStylesCallback,
      renderDayCallback: this._renderDayCallback,
      renderDayContentCallback: this._renderDayContentCallback,
      beforeDateSelectCallback: this._beforeDateSelectCallback,
      beforeMonthChangedCallback: this._beforeMonthChangedCallback,
      formatSummaryCallback: this._formatSummaryCallback,
      getUnifiedHeaderCallback: this._getUnifiedHeaderCallback,
      getMonthHeaderCallback: this._getMonthHeaderCallback,
      actionButtons: this._actionButtons,
      customStrings: this._customStrings,
      monthNames: this._monthNames ?? a.monthNames,
      weekdayNames: this._weekdayNames ?? a.weekdayNames
    }, o = t === "inline" ? null : this.inputElement;
    if (this.picker = new _t(o, r), this.hasAttribute("readonly") && this.picker.lock(), this._customStylesCallback) {
      const i = this._customStylesCallback();
      if (i) {
        const s = document.createElement("style");
        s.className = "drp-custom-styles", s.textContent = i, this.shadow.appendChild(s);
      }
    }
    setTimeout(() => this.applyTransitionStyles(), 0);
  }
  /**
   * Apply a single-key option change in place. Falls back to a deferred full
   * reinit only for genuinely structural changes (visibleMonthsCount,
   * positioningMode, etc. — caught by `updateOptions` returning false).
   *
   * The microtask defer batches consecutive sets of multiple unrelated keys
   * into one rebuild when a structural change does occur.
   */
  applyOptionUpdate(t, a) {
    if (!this.picker) return;
    this.picker.updateOptions({ [t]: a }) || this.scheduleReinit();
  }
  /**
   * Schedule a deferred re-initialization of the picker.
   * Used as the fallback when a structural change makes a surgical update
   * impossible. Microtask-batched so back-to-back assignments rebuild once.
   */
  scheduleReinit() {
    this._pendingReinit || (this._pendingReinit = !0, queueMicrotask(() => {
      this._pendingReinit = !1, this.picker && (this.picker.destroy(), this.initializePicker());
    }));
  }
  handleDateSelect(t) {
    var o;
    const a = {
      date: t instanceof Date ? t : void 0,
      dateRange: t instanceof Date || Array.isArray(t) ? void 0 : t,
      formattedValue: ((o = this.inputElement) == null ? void 0 : o.value) || ""
    };
    if (!this.picker) {
      this.dispatchEvent(new CustomEvent("date-select", { detail: a, bubbles: !0, composed: !0 })), this.dispatchEvent(new CustomEvent("change", { detail: a, bubbles: !0, composed: !0 }));
      return;
    }
    if (this.picker.requiresApplyButton() && this.picker.hasPendingSelection)
      return;
    const r = this.picker.options.disabledDatesHandling;
    if (!(t instanceof Date) && !Array.isArray(t) && "start" in t && "end" in t) {
      const i = t.start, s = t.end;
      switch (r) {
        case "allow":
          a.enabledDates = this.picker.getEnabledDatesInRange(i, s), a.disabledDates = this.picker.getDisabledDatesInRange(i, s), a.getEnabledDateCount = () => a.enabledDates.length, a.getTotalDays = () => Math.floor((s.getTime() - i.getTime()) / 864e5) + 1;
          break;
        case "split":
          a.dateRanges = this.picker.splitRangeByDisabled(i, s), a.dates = this.picker.getEnabledDatesInRange(i, s), a.dateRanges.length > 0 && (a.formattedValue = a.dateRanges.map((d) => `${this.picker.formatDate(d.start)} - ${this.picker.formatDate(d.end)}`).join(", "));
          break;
        case "individual":
          a.dates = this.picker.getEnabledDatesInRange(i, s), a.dateRange = null, a.dates.length > 0 && (a.formattedValue = a.dates.map((d) => this.picker.formatDate(d)).join(", "));
          break;
        case "block":
          a.dates = this.picker.getEnabledDatesInRange(i, s);
          break;
      }
    } else if (Array.isArray(t) && t.length > 0 && typeof t[0] == "object" && "start" in t[0]) {
      const i = t;
      a.dateRanges = i, a.formattedValue = i.map((s) => `${this.picker.formatDate(s.start)} - ${this.picker.formatDate(s.end)}`).join(", ");
    }
    this.dispatchEvent(new CustomEvent("date-select", {
      detail: a,
      bubbles: !0,
      composed: !0
    })), this.dispatchEvent(new CustomEvent("change", {
      detail: a,
      bubbles: !0,
      composed: !0
    }));
  }
  // Public API methods
  show() {
    if (!this.picker) {
      console.warn("[web-daterangepicker] show() called but picker not initialized yet");
      return;
    }
    this.picker.show();
  }
  hide() {
    if (!this.picker) {
      console.warn("[web-daterangepicker] hide() called but picker not initialized yet");
      return;
    }
    this.picker.hide();
  }
  toggle() {
    if (!this.picker) {
      console.warn("[web-daterangepicker] toggle() called but picker not initialized yet");
      return;
    }
    this.picker.toggle();
  }
  clearSelection() {
    if (!this.picker) {
      console.warn("[web-daterangepicker] clearSelection() called but picker not initialized yet");
      return;
    }
    this.picker.clearSelection();
  }
  showMessage(t, a, r) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] showMessage() called but picker not initialized yet");
      return;
    }
    this.picker.showMessage(t, a, r);
  }
  hideMessage() {
    if (!this.picker) {
      console.warn("[web-daterangepicker] hideMessage() called but picker not initialized yet");
      return;
    }
    this.picker.hideMessage();
  }
  toggleMessage(t, a, r) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] toggleMessage() called but picker not initialized yet");
      return;
    }
    this.picker.toggleMessage(t, a, r);
  }
  /**
   * Write custom HTML into the summary block. Pins the content until the next selection
   * change (survives hover preview), mirroring showMessage(). Use for async-derived summaries.
   */
  showSummary(t) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] showSummary() called but picker not initialized yet");
      return;
    }
    this.picker.showSummary(t);
  }
  /** Drop any summary override and re-derive the summary from current selection state. */
  hideSummary() {
    if (!this.picker) {
      console.warn("[web-daterangepicker] hideSummary() called but picker not initialized yet");
      return;
    }
    this.picker.hideSummary();
  }
  /** Re-run summary derivation now (e.g. after async data arrived). Respects an active override. */
  refreshSummary() {
    if (!this.picker) {
      console.warn("[web-daterangepicker] refreshSummary() called but picker not initialized yet");
      return;
    }
    this.picker.refreshSummary();
  }
  /** Show a loader spinner. target: 'calendar' (default, full overlay) | 'message' | 'summary' (in-block). */
  showLoader(t) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] showLoader() called but picker not initialized yet");
      return;
    }
    this.picker.showLoader(t);
  }
  /** Hide the loader for the given target (default 'calendar'). */
  hideLoader(t) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] hideLoader() called but picker not initialized yet");
      return;
    }
    this.picker.hideLoader(t);
  }
  /** Toggle the loader for the given target (default 'calendar'). */
  toggleLoader(t) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] toggleLoader() called but picker not initialized yet");
      return;
    }
    this.picker.toggleLoader(t);
  }
  /**
   * Freeze user interaction. With no argument, locks every aspect (a full read-only
   * lock — e.g. after a server confirmation). Pass an aspect or aspect array to freeze
   * only part of it, e.g. `lock(['selection', 'actions'])` to lock the range and buttons
   * while leaving month navigation (`<` / `>`) live. Aspects: 'selection' | 'navigation'
   * | 'actions' | 'open'. The programmatic API is not affected — only the end user is.
   */
  lock(t) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] lock() called but picker not initialized yet");
      return;
    }
    this.picker.lock(t);
  }
  /** Release the given aspect(s), or the whole lock when called with no argument. */
  unlock(t) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] unlock() called but picker not initialized yet");
      return;
    }
    this.picker.unlock(t);
  }
  /** Toggle the given aspect(s), or the whole lock when called with no argument. */
  toggleLock(t) {
    if (!this.picker) {
      console.warn("[web-daterangepicker] toggleLock() called but picker not initialized yet");
      return;
    }
    this.picker.toggleLock(t);
  }
  /** True when the given aspect is currently locked. */
  isAspectLocked(t) {
    var a;
    return ((a = this.picker) == null ? void 0 : a.isAspectLocked(t)) ?? !1;
  }
  /** The currently locked aspects (read-only snapshot). */
  get lockedAspects() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.lockedAspects) ?? [];
  }
  getInputValue() {
    var t;
    return ((t = this.inputElement) == null ? void 0 : t.value) || "";
  }
  setInputValue(t) {
    this.inputElement && (this.inputElement.value = t), this.setAttribute("value", t);
  }
  /** @deprecated Use the `monthNames` property setter instead. */
  setMonthNames(t) {
    this.monthNames = t;
  }
  setRollingItemAlignment(t) {
    const a = this.shadow.querySelector(".drp__picker");
    a && a.style.setProperty("--drp-rolling-item-justify-content", t);
  }
  // Property accessors
  get selectionMode() {
    return this.getAttribute("selection-mode") || "single";
  }
  set selectionMode(t) {
    this.setAttribute("selection-mode", t);
  }
  get dateFormatMask() {
    return this.getAttribute("date-format-mask") || "YYYY-MM-DD";
  }
  set dateFormatMask(t) {
    this.setAttribute("date-format-mask", t);
  }
  get value() {
    return this.getInputValue();
  }
  set value(t) {
    this.setInputValue(t);
  }
  get disabled() {
    return this.hasAttribute("disabled");
  }
  set disabled(t) {
    t ? this.setAttribute("disabled", "") : this.removeAttribute("disabled");
  }
  /**
   * Full read-only lock, reflected to the `readonly` attribute. `true` locks every
   * aspect; `false` releases the whole lock. For partial locks (e.g. keep `<` / `>`
   * live) use `lock(['selection', 'actions'])` instead. Reads back `true` only when
   * every aspect is locked.
   */
  get readonly() {
    return this.picker ? this.picker.readonly : this.hasAttribute("readonly");
  }
  set readonly(t) {
    t ? this.setAttribute("readonly", "") : this.removeAttribute("readonly");
  }
  // Week start day property
  get weekStartDay() {
    const t = this.getAttribute("week-start-day");
    if (t === "auto") return "auto";
    const a = parseInt(t || "");
    return !isNaN(a) && a >= 0 && a <= 6 ? a : "auto";
  }
  set weekStartDay(t) {
    this.setAttribute("week-start-day", t.toString());
  }
  // Min/Max date properties
  get minDate() {
    return this.getAttribute("min-date") || void 0;
  }
  set minDate(t) {
    t ? this.setAttribute("min-date", t) : this.removeAttribute("min-date");
  }
  get maxDate() {
    return this.getAttribute("max-date") || void 0;
  }
  set maxDate(t) {
    t ? this.setAttribute("max-date", t) : this.removeAttribute("max-date");
  }
  // Disabled weekdays property
  get disabledWeekdays() {
    const t = this.getAttribute("disabled-weekdays");
    if (t)
      return t.split(",").map((a) => parseInt(a.trim())).filter((a) => !isNaN(a) && a >= 0 && a <= 6);
  }
  set disabledWeekdays(t) {
    t && t.length > 0 ? this.setAttribute("disabled-weekdays", t.join(",")) : this.removeAttribute("disabled-weekdays");
  }
  // Transition property
  get enableTransitions() {
    return this.hasAttribute("enable-transitions");
  }
  set enableTransitions(t) {
    t ? this.setAttribute("enable-transitions", "") : this.removeAttribute("enable-transitions");
  }
  get inputSize() {
    return this.getAttribute("input-size") || "md";
  }
  set inputSize(t) {
    this.setAttribute("input-size", t);
  }
  // Picker mode (date / time / datetime)
  get pickerMode() {
    const t = this.getAttribute("picker-mode");
    return t === "time" || t === "datetime" ? t : "date";
  }
  set pickerMode(t) {
    this.setAttribute("picker-mode", t);
  }
  get timeFormatMask() {
    return this.getAttribute("time-format-mask") || "HH:mm";
  }
  set timeFormatMask(t) {
    this.setAttribute("time-format-mask", t);
  }
  get displayTimeFormatMask() {
    return this.getAttribute("display-time-format-mask") || void 0;
  }
  set displayTimeFormatMask(t) {
    t ? this.setAttribute("display-time-format-mask", t) : this.removeAttribute("display-time-format-mask");
  }
  get timeStep() {
    const t = parseInt(this.getAttribute("time-step") || "1", 10);
    return Number.isFinite(t) && t > 0 ? t : 1;
  }
  set timeStep(t) {
    this.setAttribute("time-step", String(t));
  }
  get hourCycle() {
    const t = this.getAttribute("hour-cycle");
    return t === "h12" || t === "h24" ? t : void 0;
  }
  set hourCycle(t) {
    t ? this.setAttribute("hour-cycle", t) : this.removeAttribute("hour-cycle");
  }
  get isSecondsShown() {
    if (this.hasAttribute("is-seconds-shown"))
      return this.getAttribute("is-seconds-shown") === "true";
  }
  set isSecondsShown(t) {
    t === void 0 ? this.removeAttribute("is-seconds-shown") : this.setAttribute("is-seconds-shown", t ? "true" : "false");
  }
  get isNowButtonShown() {
    if (this.hasAttribute("is-now-button-shown"))
      return this.getAttribute("is-now-button-shown") === "true";
  }
  set isNowButtonShown(t) {
    t === void 0 ? this.removeAttribute("is-now-button-shown") : this.setAttribute("is-now-button-shown", t ? "true" : "false");
  }
  get timeDisplay() {
    return this.getAttribute("time-display") || "rolls";
  }
  set timeDisplay(t) {
    this.setAttribute("time-display", t);
  }
  // Complex data properties (not attributes)
  get specialDates() {
    return this._specialDates;
  }
  set specialDates(t) {
    this._specialDates = t, this.applyOptionUpdate("specialDates", t);
  }
  get disabledDates() {
    return this._disabledDates;
  }
  set disabledDates(t) {
    this._disabledDates = t, this.applyOptionUpdate("disabledDates", t);
  }
  get getDateMetadataCallback() {
    return this._getDateMetadataCallback;
  }
  set getDateMetadataCallback(t) {
    this._getDateMetadataCallback = t, this.applyOptionUpdate("getDateMetadataCallback", t);
  }
  get badgeTooltipCallback() {
    return this._badgeTooltipCallback;
  }
  set badgeTooltipCallback(t) {
    this._badgeTooltipCallback = t, this.applyOptionUpdate("badgeTooltipCallback", t);
  }
  get dayTooltipCallback() {
    return this._dayTooltipCallback;
  }
  set dayTooltipCallback(t) {
    this._dayTooltipCallback = t, this.applyOptionUpdate("dayTooltipCallback", t);
  }
  // Custom rendering properties
  get customStylesCallback() {
    return this._customStylesCallback;
  }
  set customStylesCallback(t) {
    this._customStylesCallback = t, this.scheduleReinit();
  }
  get renderDayCallback() {
    return this._renderDayCallback;
  }
  set renderDayCallback(t) {
    this._renderDayCallback = t, this.applyOptionUpdate("renderDayCallback", t);
  }
  get renderDayContentCallback() {
    return this._renderDayContentCallback;
  }
  set renderDayContentCallback(t) {
    this._renderDayContentCallback = t, this.applyOptionUpdate("renderDayContentCallback", t);
  }
  get beforeDateSelectCallback() {
    return this._beforeDateSelectCallback;
  }
  set beforeDateSelectCallback(t) {
    this._beforeDateSelectCallback = t, this.applyOptionUpdate("beforeDateSelectCallback", t);
  }
  get beforeMonthChangedCallback() {
    return this._beforeMonthChangedCallback;
  }
  set beforeMonthChangedCallback(t) {
    this._beforeMonthChangedCallback = t, this.applyOptionUpdate("beforeMonthChangedCallback", t);
  }
  get formatSummaryCallback() {
    return this._formatSummaryCallback;
  }
  set formatSummaryCallback(t) {
    this._formatSummaryCallback = t, this.applyOptionUpdate("formatSummaryCallback", t);
  }
  get getUnifiedHeaderCallback() {
    return this._getUnifiedHeaderCallback;
  }
  set getUnifiedHeaderCallback(t) {
    this._getUnifiedHeaderCallback = t, this.applyOptionUpdate("getUnifiedHeaderCallback", t);
  }
  get getMonthHeaderCallback() {
    return this._getMonthHeaderCallback;
  }
  set getMonthHeaderCallback(t) {
    this._getMonthHeaderCallback = t, this.applyOptionUpdate("getMonthHeaderCallback", t);
  }
  // Member mapping getters/setters
  get dateMember() {
    return this._dateMember;
  }
  set dateMember(t) {
    this._dateMember = t, this.applyOptionUpdate("dateMember", t);
  }
  get badgeTextMember() {
    return this._badgeTextMember;
  }
  set badgeTextMember(t) {
    this._badgeTextMember = t, this.applyOptionUpdate("badgeTextMember", t);
  }
  get badgeClassMember() {
    return this._badgeClassMember;
  }
  set badgeClassMember(t) {
    this._badgeClassMember = t, this.applyOptionUpdate("badgeClassMember", t);
  }
  get dayClassMember() {
    return this._dayClassMember;
  }
  set dayClassMember(t) {
    this._dayClassMember = t, this.applyOptionUpdate("dayClassMember", t);
  }
  get badgeTooltipMember() {
    return this._badgeTooltipMember;
  }
  set badgeTooltipMember(t) {
    this._badgeTooltipMember = t, this.applyOptionUpdate("badgeTooltipMember", t);
  }
  get dayTooltipMember() {
    return this._dayTooltipMember;
  }
  set dayTooltipMember(t) {
    this._dayTooltipMember = t, this.applyOptionUpdate("dayTooltipMember", t);
  }
  get isDisabledMember() {
    return this._isDisabledMember;
  }
  set isDisabledMember(t) {
    this._isDisabledMember = t, this.applyOptionUpdate("isDisabledMember", t);
  }
  // Action button configuration
  get actionButtons() {
    return this._actionButtons;
  }
  set actionButtons(t) {
    this._actionButtons = t, this.applyOptionUpdate("actionButtons", t);
  }
  // Localization overrides
  get customStrings() {
    return this._customStrings;
  }
  set customStrings(t) {
    this._customStrings = t, this.applyOptionUpdate("customStrings", t);
  }
  get monthNames() {
    return this._monthNames;
  }
  set monthNames(t) {
    this._monthNames = t, this.applyOptionUpdate("monthNames", t);
  }
  get weekdayNames() {
    return this._weekdayNames;
  }
  set weekdayNames(t) {
    this._weekdayNames = t, this.applyOptionUpdate("weekdayNames", t);
  }
  // Reactive selection properties (forward to picker)
  get selectedRanges() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.selectedRanges) || [];
  }
  set selectedRanges(t) {
    this.picker && (this.picker.selectedRanges = t);
  }
  get selectedDates() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.selectedDates) || [];
  }
  set selectedDates(t) {
    this.picker && (this.picker.selectedDates = t);
  }
  get selectedDate() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.selectedDate) || null;
  }
  set selectedDate(t) {
    this.picker && (this.picker.selectedDate = t);
  }
  /** Committed range start (read-only; set a range via `selectedRanges`). */
  get selectedStartDate() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.selectedStartDate) || null;
  }
  /** Committed range end (read-only; set a range via `selectedRanges`). */
  get selectedEndDate() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.selectedEndDate) || null;
  }
  get selectedTime() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.selectedTime) || null;
  }
  set selectedTime(t) {
    this.picker && (this.picker.selectedTime = t);
  }
  /** Composed date+time; the setter accepts a Date or ISO string and splits it. */
  get selectedDatetime() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.selectedDatetime) || null;
  }
  set selectedDatetime(t) {
    this.picker && (this.picker.selectedDatetime = t);
  }
  // Displayed state (read-only; change what's shown via navigation, not assignment)
  get visibleMonths() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.visibleMonths) || [];
  }
  get visibleMonthDates() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.visibleMonthDates) || [];
  }
  get visibleDateRange() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.visibleDateRange) || null;
  }
  /** The picker's notion of "today", normalized to 00:00 local. */
  get today() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.today) || /* @__PURE__ */ new Date();
  }
  get isOpen() {
    var t;
    return ((t = this.picker) == null ? void 0 : t.isOpen) || !1;
  }
  set isOpen(t) {
    this.picker && (this.picker.isOpen = t);
  }
}
customElements.get("web-daterangepicker") || customElements.define("web-daterangepicker", kn);
function io() {
  return Array.from(document.querySelectorAll("web-daterangepicker"));
}
typeof window < "u" && (window.components = window.components || {}, window.components["web-daterangepicker"] = {
  version: () => "2.0.0-rc03",
  config: {
    name: "@keenmate/web-daterangepicker",
    version: "2.0.0-rc03",
    author: "Keenmate",
    license: "MIT",
    repository: "git+https://github.com/keenmate/web-daterangepicker.git",
    homepage: "https://web-daterangepicker.keenmate.dev"
  },
  register: () => {
    typeof customElements < "u" && !customElements.get("web-daterangepicker") && customElements.define("web-daterangepicker", kn);
  },
  getInstances: () => io(),
  logging: {
    enableLogging: pt,
    disableLogging: ut,
    setLogLevel: Dt,
    setCategoryLevel: Zn,
    getCategories: ea
  }
}, window.components["web-daterangepicker"].register());
export {
  _t as DateRangePicker,
  kn as WebDaterangepickerElement
};
