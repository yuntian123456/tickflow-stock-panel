var af = { exports: {} }, li = {}, cf = { exports: {} }, J = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Al = Symbol.for("react.element"), dp = Symbol.for("react.portal"), hp = Symbol.for("react.fragment"), pp = Symbol.for("react.strict_mode"), mp = Symbol.for("react.profiler"), gp = Symbol.for("react.provider"), yp = Symbol.for("react.context"), vp = Symbol.for("react.forward_ref"), wp = Symbol.for("react.suspense"), xp = Symbol.for("react.memo"), Sp = Symbol.for("react.lazy"), Ma = Symbol.iterator;
function kp(e) {
  return e === null || typeof e != "object" ? null : (e = Ma && e[Ma] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ff = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, df = Object.assign, hf = {};
function Vr(e, t, n) {
  this.props = e, this.context = t, this.refs = hf, this.updater = n || ff;
}
Vr.prototype.isReactComponent = {};
Vr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Vr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function pf() {
}
pf.prototype = Vr.prototype;
function gu(e, t, n) {
  this.props = e, this.context = t, this.refs = hf, this.updater = n || ff;
}
var yu = gu.prototype = new pf();
yu.constructor = gu;
df(yu, Vr.prototype);
yu.isPureReactComponent = !0;
var Ea = Array.isArray, mf = Object.prototype.hasOwnProperty, vu = { current: null }, gf = { key: !0, ref: !0, __self: !0, __source: !0 };
function yf(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) mf.call(t, r) && !gf.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) l.children = n;
  else if (1 < s) {
    for (var u = Array(s), c = 0; c < s; c++) u[c] = arguments[c + 2];
    l.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) l[r] === void 0 && (l[r] = s[r]);
  return { $$typeof: Al, type: e, key: o, ref: i, props: l, _owner: vu.current };
}
function Mp(e, t) {
  return { $$typeof: Al, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function wu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Al;
}
function Ep(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var _a = /\/+/g;
function Mi(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Ep("" + e.key) : t.toString(36);
}
function xo(e, t, n, r, l) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else switch (o) {
    case "string":
    case "number":
      i = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case Al:
        case dp:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Mi(i, 0) : r, Ea(l) ? (n = "", e != null && (n = e.replace(_a, "$&/") + "/"), xo(l, t, n, "", function(c) {
    return c;
  })) : l != null && (wu(l) && (l = Mp(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(_a, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Ea(e)) for (var s = 0; s < e.length; s++) {
    o = e[s];
    var u = r + Mi(o, s);
    i += xo(o, t, n, u, l);
  }
  else if (u = kp(e), typeof u == "function") for (e = u.call(e), s = 0; !(o = e.next()).done; ) o = o.value, u = r + Mi(o, s++), i += xo(o, t, n, u, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Ql(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return xo(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function _p(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Oe = { current: null }, So = { transition: null }, Cp = { ReactCurrentDispatcher: Oe, ReactCurrentBatchConfig: So, ReactCurrentOwner: vu };
function vf() {
  throw Error("act(...) is not supported in production builds of React.");
}
J.Children = { map: Ql, forEach: function(e, t, n) {
  Ql(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Ql(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Ql(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!wu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
J.Component = Vr;
J.Fragment = hp;
J.Profiler = mp;
J.PureComponent = gu;
J.StrictMode = pp;
J.Suspense = wp;
J.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Cp;
J.act = vf;
J.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = df({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = vu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) mf.call(t, u) && !gf.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var c = 0; c < u; c++) s[c] = arguments[c + 2];
    r.children = s;
  }
  return { $$typeof: Al, type: e.type, key: l, ref: o, props: r, _owner: i };
};
J.createContext = function(e) {
  return e = { $$typeof: yp, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: gp, _context: e }, e.Consumer = e;
};
J.createElement = yf;
J.createFactory = function(e) {
  var t = yf.bind(null, e);
  return t.type = e, t;
};
J.createRef = function() {
  return { current: null };
};
J.forwardRef = function(e) {
  return { $$typeof: vp, render: e };
};
J.isValidElement = wu;
J.lazy = function(e) {
  return { $$typeof: Sp, _payload: { _status: -1, _result: e }, _init: _p };
};
J.memo = function(e, t) {
  return { $$typeof: xp, type: e, compare: t === void 0 ? null : t };
};
J.startTransition = function(e) {
  var t = So.transition;
  So.transition = {};
  try {
    e();
  } finally {
    So.transition = t;
  }
};
J.unstable_act = vf;
J.useCallback = function(e, t) {
  return Oe.current.useCallback(e, t);
};
J.useContext = function(e) {
  return Oe.current.useContext(e);
};
J.useDebugValue = function() {
};
J.useDeferredValue = function(e) {
  return Oe.current.useDeferredValue(e);
};
J.useEffect = function(e, t) {
  return Oe.current.useEffect(e, t);
};
J.useId = function() {
  return Oe.current.useId();
};
J.useImperativeHandle = function(e, t, n) {
  return Oe.current.useImperativeHandle(e, t, n);
};
J.useInsertionEffect = function(e, t) {
  return Oe.current.useInsertionEffect(e, t);
};
J.useLayoutEffect = function(e, t) {
  return Oe.current.useLayoutEffect(e, t);
};
J.useMemo = function(e, t) {
  return Oe.current.useMemo(e, t);
};
J.useReducer = function(e, t, n) {
  return Oe.current.useReducer(e, t, n);
};
J.useRef = function(e) {
  return Oe.current.useRef(e);
};
J.useState = function(e) {
  return Oe.current.useState(e);
};
J.useSyncExternalStore = function(e, t, n) {
  return Oe.current.useSyncExternalStore(e, t, n);
};
J.useTransition = function() {
  return Oe.current.useTransition();
};
J.version = "18.3.1";
cf.exports = J;
var M = cf.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rp = M, Tp = Symbol.for("react.element"), zp = Symbol.for("react.fragment"), Pp = Object.prototype.hasOwnProperty, Np = Rp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Lp = { key: !0, ref: !0, __self: !0, __source: !0 };
function wf(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) Pp.call(t, r) && !Lp.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Tp, type: e, key: o, ref: i, props: l, _owner: Np.current };
}
li.Fragment = zp;
li.jsx = wf;
li.jsxs = wf;
af.exports = li;
var E = af.exports, xf = { exports: {} }, nt = {}, Sf = { exports: {} }, kf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(P, D) {
    var W = P.length;
    P.push(D);
    e: for (; 0 < W; ) {
      var O = W - 1 >>> 1, q = P[O];
      if (0 < l(q, D)) P[O] = D, P[W] = q, W = O;
      else break e;
    }
  }
  function n(P) {
    return P.length === 0 ? null : P[0];
  }
  function r(P) {
    if (P.length === 0) return null;
    var D = P[0], W = P.pop();
    if (W !== D) {
      P[0] = W;
      e: for (var O = 0, q = P.length, te = q >>> 1; O < te; ) {
        var Me = 2 * (O + 1) - 1, lt = P[Me], He = Me + 1, dt = P[He];
        if (0 > l(lt, W)) He < q && 0 > l(dt, lt) ? (P[O] = dt, P[He] = W, O = He) : (P[O] = lt, P[Me] = W, O = Me);
        else if (He < q && 0 > l(dt, W)) P[O] = dt, P[He] = W, O = He;
        else break e;
      }
    }
    return D;
  }
  function l(P, D) {
    var W = P.sortIndex - D.sortIndex;
    return W !== 0 ? W : P.id - D.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var i = Date, s = i.now();
    e.unstable_now = function() {
      return i.now() - s;
    };
  }
  var u = [], c = [], h = 1, g = null, m = 3, y = !1, k = !1, p = !1, x = typeof setTimeout == "function" ? setTimeout : null, a = typeof clearTimeout == "function" ? clearTimeout : null, d = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function f(P) {
    for (var D = n(c); D !== null; ) {
      if (D.callback === null) r(c);
      else if (D.startTime <= P) r(c), D.sortIndex = D.expirationTime, t(u, D);
      else break;
      D = n(c);
    }
  }
  function S(P) {
    if (p = !1, f(P), !k) if (n(u) !== null) k = !0, Y(v);
    else {
      var D = n(c);
      D !== null && K(S, D.startTime - P);
    }
  }
  function v(P, D) {
    k = !1, p && (p = !1, a(w), w = -1), y = !0;
    var W = m;
    try {
      for (f(D), g = n(u); g !== null && (!(g.expirationTime > D) || P && !F()); ) {
        var O = g.callback;
        if (typeof O == "function") {
          g.callback = null, m = g.priorityLevel;
          var q = O(g.expirationTime <= D);
          D = e.unstable_now(), typeof q == "function" ? g.callback = q : g === n(u) && r(u), f(D);
        } else r(u);
        g = n(u);
      }
      if (g !== null) var te = !0;
      else {
        var Me = n(c);
        Me !== null && K(S, Me.startTime - D), te = !1;
      }
      return te;
    } finally {
      g = null, m = W, y = !1;
    }
  }
  var C = !1, R = null, w = -1, z = 5, T = -1;
  function F() {
    return !(e.unstable_now() - T < z);
  }
  function b() {
    if (R !== null) {
      var P = e.unstable_now();
      T = P;
      var D = !0;
      try {
        D = R(!0, P);
      } finally {
        D ? V() : (C = !1, R = null);
      }
    } else C = !1;
  }
  var V;
  if (typeof d == "function") V = function() {
    d(b);
  };
  else if (typeof MessageChannel < "u") {
    var B = new MessageChannel(), de = B.port2;
    B.port1.onmessage = b, V = function() {
      de.postMessage(null);
    };
  } else V = function() {
    x(b, 0);
  };
  function Y(P) {
    R = P, C || (C = !0, V());
  }
  function K(P, D) {
    w = x(function() {
      P(e.unstable_now());
    }, D);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(P) {
    P.callback = null;
  }, e.unstable_continueExecution = function() {
    k || y || (k = !0, Y(v));
  }, e.unstable_forceFrameRate = function(P) {
    0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : z = 0 < P ? Math.floor(1e3 / P) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(P) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var D = 3;
        break;
      default:
        D = m;
    }
    var W = m;
    m = D;
    try {
      return P();
    } finally {
      m = W;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(P, D) {
    switch (P) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        P = 3;
    }
    var W = m;
    m = P;
    try {
      return D();
    } finally {
      m = W;
    }
  }, e.unstable_scheduleCallback = function(P, D, W) {
    var O = e.unstable_now();
    switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? O + W : O) : W = O, P) {
      case 1:
        var q = -1;
        break;
      case 2:
        q = 250;
        break;
      case 5:
        q = 1073741823;
        break;
      case 4:
        q = 1e4;
        break;
      default:
        q = 5e3;
    }
    return q = W + q, P = { id: h++, callback: D, priorityLevel: P, startTime: W, expirationTime: q, sortIndex: -1 }, W > O ? (P.sortIndex = W, t(c, P), n(u) === null && P === n(c) && (p ? (a(w), w = -1) : p = !0, K(S, W - O))) : (P.sortIndex = q, t(u, P), k || y || (k = !0, Y(v))), P;
  }, e.unstable_shouldYield = F, e.unstable_wrapCallback = function(P) {
    var D = m;
    return function() {
      var W = m;
      m = D;
      try {
        return P.apply(this, arguments);
      } finally {
        m = W;
      }
    };
  };
})(kf);
Sf.exports = kf;
var Fp = Sf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ip = M, tt = Fp;
function N(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Mf = /* @__PURE__ */ new Set(), wl = {};
function lr(e, t) {
  Ar(e, t), Ar(e + "Capture", t);
}
function Ar(e, t) {
  for (wl[e] = t, e = 0; e < t.length; e++) Mf.add(t[e]);
}
var Jt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), gs = Object.prototype.hasOwnProperty, jp = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ca = {}, Ra = {};
function Ap(e) {
  return gs.call(Ra, e) ? !0 : gs.call(Ca, e) ? !1 : jp.test(e) ? Ra[e] = !0 : (Ca[e] = !0, !1);
}
function Dp(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Op(e, t, n, r) {
  if (t === null || typeof t > "u" || Dp(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function $e(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var Re = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  Re[e] = new $e(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  Re[t] = new $e(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  Re[e] = new $e(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  Re[e] = new $e(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  Re[e] = new $e(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  Re[e] = new $e(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  Re[e] = new $e(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  Re[e] = new $e(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  Re[e] = new $e(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var xu = /[\-:]([a-z])/g;
function Su(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    xu,
    Su
  );
  Re[t] = new $e(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(xu, Su);
  Re[t] = new $e(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(xu, Su);
  Re[t] = new $e(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Re[e] = new $e(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Re.xlinkHref = new $e("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Re[e] = new $e(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ku(e, t, n, r) {
  var l = Re.hasOwnProperty(t) ? Re[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Op(t, n, l, r) && (n = null), r || l === null ? Ap(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var nn = Ip.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Xl = Symbol.for("react.element"), vr = Symbol.for("react.portal"), wr = Symbol.for("react.fragment"), Mu = Symbol.for("react.strict_mode"), ys = Symbol.for("react.profiler"), Ef = Symbol.for("react.provider"), _f = Symbol.for("react.context"), Eu = Symbol.for("react.forward_ref"), vs = Symbol.for("react.suspense"), ws = Symbol.for("react.suspense_list"), _u = Symbol.for("react.memo"), cn = Symbol.for("react.lazy"), Cf = Symbol.for("react.offscreen"), Ta = Symbol.iterator;
function Zr(e) {
  return e === null || typeof e != "object" ? null : (e = Ta && e[Ta] || e["@@iterator"], typeof e == "function" ? e : null);
}
var fe = Object.assign, Ei;
function il(e) {
  if (Ei === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Ei = t && t[1] || "";
  }
  return `
` + Ei + e;
}
var _i = !1;
function Ci(e, t) {
  if (!e || _i) return "";
  _i = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (c) {
        var r = c;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (c) {
        r = c;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (var l = c.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, s = o.length - 1; 1 <= i && 0 <= s && l[i] !== o[s]; ) s--;
      for (; 1 <= i && 0 <= s; i--, s--) if (l[i] !== o[s]) {
        if (i !== 1 || s !== 1)
          do
            if (i--, s--, 0 > s || l[i] !== o[s]) {
              var u = `
` + l[i].replace(" at new ", " at ");
              return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
            }
          while (1 <= i && 0 <= s);
        break;
      }
    }
  } finally {
    _i = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? il(e) : "";
}
function $p(e) {
  switch (e.tag) {
    case 5:
      return il(e.type);
    case 16:
      return il("Lazy");
    case 13:
      return il("Suspense");
    case 19:
      return il("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Ci(e.type, !1), e;
    case 11:
      return e = Ci(e.type.render, !1), e;
    case 1:
      return e = Ci(e.type, !0), e;
    default:
      return "";
  }
}
function xs(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case wr:
      return "Fragment";
    case vr:
      return "Portal";
    case ys:
      return "Profiler";
    case Mu:
      return "StrictMode";
    case vs:
      return "Suspense";
    case ws:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case _f:
      return (e.displayName || "Context") + ".Consumer";
    case Ef:
      return (e._context.displayName || "Context") + ".Provider";
    case Eu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case _u:
      return t = e.displayName || null, t !== null ? t : xs(e.type) || "Memo";
    case cn:
      t = e._payload, e = e._init;
      try {
        return xs(e(t));
      } catch {
      }
  }
  return null;
}
function Hp(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return xs(t);
    case 8:
      return t === Mu ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Rn(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Rf(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Bp(e) {
  var t = Rf(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var l = n.get, o = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return l.call(this);
    }, set: function(i) {
      r = "" + i, o.call(this, i);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(i) {
      r = "" + i;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Kl(e) {
  e._valueTracker || (e._valueTracker = Bp(e));
}
function Tf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Rf(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Fo(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Ss(e, t) {
  var n = t.checked;
  return fe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function za(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Rn(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function zf(e, t) {
  t = t.checked, t != null && ku(e, "checked", t, !1);
}
function ks(e, t) {
  zf(e, t);
  var n = Rn(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Ms(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ms(e, t.type, Rn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Pa(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Ms(e, t, n) {
  (t !== "number" || Fo(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var sl = Array.isArray;
function Pr(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Rn(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Es(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(N(91));
  return fe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Na(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(N(92));
      if (sl(n)) {
        if (1 < n.length) throw Error(N(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Rn(n) };
}
function Pf(e, t) {
  var n = Rn(t.value), r = Rn(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function La(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Nf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function _s(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Nf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Gl, Lf = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Gl = Gl || document.createElement("div"), Gl.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Gl.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function xl(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var cl = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, Up = ["Webkit", "ms", "Moz", "O"];
Object.keys(cl).forEach(function(e) {
  Up.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), cl[t] = cl[e];
  });
});
function Ff(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || cl.hasOwnProperty(e) && cl[e] ? ("" + t).trim() : t + "px";
}
function If(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Ff(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var Wp = fe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Cs(e, t) {
  if (t) {
    if (Wp[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(N(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(N(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(N(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(N(62));
  }
}
function Rs(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Ts = null;
function Cu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var zs = null, Nr = null, Lr = null;
function Fa(e) {
  if (e = $l(e)) {
    if (typeof zs != "function") throw Error(N(280));
    var t = e.stateNode;
    t && (t = ai(t), zs(e.stateNode, e.type, t));
  }
}
function jf(e) {
  Nr ? Lr ? Lr.push(e) : Lr = [e] : Nr = e;
}
function Af() {
  if (Nr) {
    var e = Nr, t = Lr;
    if (Lr = Nr = null, Fa(e), t) for (e = 0; e < t.length; e++) Fa(t[e]);
  }
}
function Df(e, t) {
  return e(t);
}
function Of() {
}
var Ri = !1;
function $f(e, t, n) {
  if (Ri) return e(t, n);
  Ri = !0;
  try {
    return Df(e, t, n);
  } finally {
    Ri = !1, (Nr !== null || Lr !== null) && (Of(), Af());
  }
}
function Sl(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ai(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(N(231, t, typeof n));
  return n;
}
var Ps = !1;
if (Jt) try {
  var Jr = {};
  Object.defineProperty(Jr, "passive", { get: function() {
    Ps = !0;
  } }), window.addEventListener("test", Jr, Jr), window.removeEventListener("test", Jr, Jr);
} catch {
  Ps = !1;
}
function Vp(e, t, n, r, l, o, i, s, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (h) {
    this.onError(h);
  }
}
var fl = !1, Io = null, jo = !1, Ns = null, bp = { onError: function(e) {
  fl = !0, Io = e;
} };
function Yp(e, t, n, r, l, o, i, s, u) {
  fl = !1, Io = null, Vp.apply(bp, arguments);
}
function Qp(e, t, n, r, l, o, i, s, u) {
  if (Yp.apply(this, arguments), fl) {
    if (fl) {
      var c = Io;
      fl = !1, Io = null;
    } else throw Error(N(198));
    jo || (jo = !0, Ns = c);
  }
}
function or(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Hf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Ia(e) {
  if (or(e) !== e) throw Error(N(188));
}
function Xp(e) {
  var t = e.alternate;
  if (!t) {
    if (t = or(e), t === null) throw Error(N(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var o = l.alternate;
    if (o === null) {
      if (r = l.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === o.child) {
      for (o = l.child; o; ) {
        if (o === n) return Ia(l), e;
        if (o === r) return Ia(l), t;
        o = o.sibling;
      }
      throw Error(N(188));
    }
    if (n.return !== r.return) n = l, r = o;
    else {
      for (var i = !1, s = l.child; s; ) {
        if (s === n) {
          i = !0, n = l, r = o;
          break;
        }
        if (s === r) {
          i = !0, r = l, n = o;
          break;
        }
        s = s.sibling;
      }
      if (!i) {
        for (s = o.child; s; ) {
          if (s === n) {
            i = !0, n = o, r = l;
            break;
          }
          if (s === r) {
            i = !0, r = o, n = l;
            break;
          }
          s = s.sibling;
        }
        if (!i) throw Error(N(189));
      }
    }
    if (n.alternate !== r) throw Error(N(190));
  }
  if (n.tag !== 3) throw Error(N(188));
  return n.stateNode.current === n ? e : t;
}
function Bf(e) {
  return e = Xp(e), e !== null ? Uf(e) : null;
}
function Uf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Uf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Wf = tt.unstable_scheduleCallback, ja = tt.unstable_cancelCallback, Kp = tt.unstable_shouldYield, Gp = tt.unstable_requestPaint, me = tt.unstable_now, Zp = tt.unstable_getCurrentPriorityLevel, Ru = tt.unstable_ImmediatePriority, Vf = tt.unstable_UserBlockingPriority, Ao = tt.unstable_NormalPriority, Jp = tt.unstable_LowPriority, bf = tt.unstable_IdlePriority, oi = null, Nt = null;
function qp(e) {
  if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
    Nt.onCommitFiberRoot(oi, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var vt = Math.clz32 ? Math.clz32 : n0, e0 = Math.log, t0 = Math.LN2;
function n0(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (e0(e) / t0 | 0) | 0;
}
var Zl = 64, Jl = 4194304;
function ul(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Do(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~l;
    s !== 0 ? r = ul(s) : (o &= i, o !== 0 && (r = ul(o)));
  } else i = n & ~l, i !== 0 ? r = ul(i) : o !== 0 && (r = ul(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - vt(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function r0(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function l0(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - vt(o), s = 1 << i, u = l[i];
    u === -1 ? (!(s & n) || s & r) && (l[i] = r0(s, t)) : u <= t && (e.expiredLanes |= s), o &= ~s;
  }
}
function Ls(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Yf() {
  var e = Zl;
  return Zl <<= 1, !(Zl & 4194240) && (Zl = 64), e;
}
function Ti(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Dl(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - vt(t), e[t] = n;
}
function o0(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - vt(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Tu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - vt(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var re = 0;
function Qf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Xf, zu, Kf, Gf, Zf, Fs = !1, ql = [], vn = null, wn = null, xn = null, kl = /* @__PURE__ */ new Map(), Ml = /* @__PURE__ */ new Map(), hn = [], i0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Aa(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      vn = null;
      break;
    case "dragenter":
    case "dragleave":
      wn = null;
      break;
    case "mouseover":
    case "mouseout":
      xn = null;
      break;
    case "pointerover":
    case "pointerout":
      kl.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Ml.delete(t.pointerId);
  }
}
function qr(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = $l(t), t !== null && zu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function s0(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return vn = qr(vn, e, t, n, r, l), !0;
    case "dragenter":
      return wn = qr(wn, e, t, n, r, l), !0;
    case "mouseover":
      return xn = qr(xn, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return kl.set(o, qr(kl.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, Ml.set(o, qr(Ml.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Jf(e) {
  var t = Yn(e.target);
  if (t !== null) {
    var n = or(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Hf(n), t !== null) {
          e.blockedOn = t, Zf(e.priority, function() {
            Kf(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function ko(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Is(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Ts = r, n.target.dispatchEvent(r), Ts = null;
    } else return t = $l(n), t !== null && zu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Da(e, t, n) {
  ko(e) && n.delete(t);
}
function u0() {
  Fs = !1, vn !== null && ko(vn) && (vn = null), wn !== null && ko(wn) && (wn = null), xn !== null && ko(xn) && (xn = null), kl.forEach(Da), Ml.forEach(Da);
}
function el(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Fs || (Fs = !0, tt.unstable_scheduleCallback(tt.unstable_NormalPriority, u0)));
}
function El(e) {
  function t(l) {
    return el(l, e);
  }
  if (0 < ql.length) {
    el(ql[0], e);
    for (var n = 1; n < ql.length; n++) {
      var r = ql[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (vn !== null && el(vn, e), wn !== null && el(wn, e), xn !== null && el(xn, e), kl.forEach(t), Ml.forEach(t), n = 0; n < hn.length; n++) r = hn[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < hn.length && (n = hn[0], n.blockedOn === null); ) Jf(n), n.blockedOn === null && hn.shift();
}
var Fr = nn.ReactCurrentBatchConfig, Oo = !0;
function a0(e, t, n, r) {
  var l = re, o = Fr.transition;
  Fr.transition = null;
  try {
    re = 1, Pu(e, t, n, r);
  } finally {
    re = l, Fr.transition = o;
  }
}
function c0(e, t, n, r) {
  var l = re, o = Fr.transition;
  Fr.transition = null;
  try {
    re = 4, Pu(e, t, n, r);
  } finally {
    re = l, Fr.transition = o;
  }
}
function Pu(e, t, n, r) {
  if (Oo) {
    var l = Is(e, t, n, r);
    if (l === null) Oi(e, t, r, $o, n), Aa(e, r);
    else if (s0(l, e, t, n, r)) r.stopPropagation();
    else if (Aa(e, r), t & 4 && -1 < i0.indexOf(e)) {
      for (; l !== null; ) {
        var o = $l(l);
        if (o !== null && Xf(o), o = Is(e, t, n, r), o === null && Oi(e, t, r, $o, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Oi(e, t, r, null, n);
  }
}
var $o = null;
function Is(e, t, n, r) {
  if ($o = null, e = Cu(r), e = Yn(e), e !== null) if (t = or(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Hf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return $o = e, null;
}
function qf(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Zp()) {
        case Ru:
          return 1;
        case Vf:
          return 4;
        case Ao:
        case Jp:
          return 16;
        case bf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var gn = null, Nu = null, Mo = null;
function ed() {
  if (Mo) return Mo;
  var e, t = Nu, n = t.length, r, l = "value" in gn ? gn.value : gn.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return Mo = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Eo(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function eo() {
  return !0;
}
function Oa() {
  return !1;
}
function rt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? eo : Oa, this.isPropagationStopped = Oa, this;
  }
  return fe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = eo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = eo);
  }, persist: function() {
  }, isPersistent: eo }), t;
}
var br = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Lu = rt(br), Ol = fe({}, br, { view: 0, detail: 0 }), f0 = rt(Ol), zi, Pi, tl, ii = fe({}, Ol, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Fu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== tl && (tl && e.type === "mousemove" ? (zi = e.screenX - tl.screenX, Pi = e.screenY - tl.screenY) : Pi = zi = 0, tl = e), zi);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Pi;
} }), $a = rt(ii), d0 = fe({}, ii, { dataTransfer: 0 }), h0 = rt(d0), p0 = fe({}, Ol, { relatedTarget: 0 }), Ni = rt(p0), m0 = fe({}, br, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), g0 = rt(m0), y0 = fe({}, br, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), v0 = rt(y0), w0 = fe({}, br, { data: 0 }), Ha = rt(w0), x0 = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, S0 = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, k0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function M0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = k0[e]) ? !!t[e] : !1;
}
function Fu() {
  return M0;
}
var E0 = fe({}, Ol, { key: function(e) {
  if (e.key) {
    var t = x0[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Eo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? S0[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Fu, charCode: function(e) {
  return e.type === "keypress" ? Eo(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Eo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), _0 = rt(E0), C0 = fe({}, ii, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ba = rt(C0), R0 = fe({}, Ol, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Fu }), T0 = rt(R0), z0 = fe({}, br, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), P0 = rt(z0), N0 = fe({}, ii, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), L0 = rt(N0), F0 = [9, 13, 27, 32], Iu = Jt && "CompositionEvent" in window, dl = null;
Jt && "documentMode" in document && (dl = document.documentMode);
var I0 = Jt && "TextEvent" in window && !dl, td = Jt && (!Iu || dl && 8 < dl && 11 >= dl), Ua = " ", Wa = !1;
function nd(e, t) {
  switch (e) {
    case "keyup":
      return F0.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function rd(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var xr = !1;
function j0(e, t) {
  switch (e) {
    case "compositionend":
      return rd(t);
    case "keypress":
      return t.which !== 32 ? null : (Wa = !0, Ua);
    case "textInput":
      return e = t.data, e === Ua && Wa ? null : e;
    default:
      return null;
  }
}
function A0(e, t) {
  if (xr) return e === "compositionend" || !Iu && nd(e, t) ? (e = ed(), Mo = Nu = gn = null, xr = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return td && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var D0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Va(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!D0[e.type] : t === "textarea";
}
function ld(e, t, n, r) {
  jf(r), t = Ho(t, "onChange"), 0 < t.length && (n = new Lu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var hl = null, _l = null;
function O0(e) {
  md(e, 0);
}
function si(e) {
  var t = Mr(e);
  if (Tf(t)) return e;
}
function $0(e, t) {
  if (e === "change") return t;
}
var od = !1;
if (Jt) {
  var Li;
  if (Jt) {
    var Fi = "oninput" in document;
    if (!Fi) {
      var ba = document.createElement("div");
      ba.setAttribute("oninput", "return;"), Fi = typeof ba.oninput == "function";
    }
    Li = Fi;
  } else Li = !1;
  od = Li && (!document.documentMode || 9 < document.documentMode);
}
function Ya() {
  hl && (hl.detachEvent("onpropertychange", id), _l = hl = null);
}
function id(e) {
  if (e.propertyName === "value" && si(_l)) {
    var t = [];
    ld(t, _l, e, Cu(e)), $f(O0, t);
  }
}
function H0(e, t, n) {
  e === "focusin" ? (Ya(), hl = t, _l = n, hl.attachEvent("onpropertychange", id)) : e === "focusout" && Ya();
}
function B0(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return si(_l);
}
function U0(e, t) {
  if (e === "click") return si(t);
}
function W0(e, t) {
  if (e === "input" || e === "change") return si(t);
}
function V0(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var xt = typeof Object.is == "function" ? Object.is : V0;
function Cl(e, t) {
  if (xt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!gs.call(t, l) || !xt(e[l], t[l])) return !1;
  }
  return !0;
}
function Qa(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Xa(e, t) {
  var n = Qa(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Qa(n);
  }
}
function sd(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function ud() {
  for (var e = window, t = Fo(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Fo(e.document);
  }
  return t;
}
function ju(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function b0(e) {
  var t = ud(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && sd(n.ownerDocument.documentElement, n)) {
    if (r !== null && ju(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Xa(n, o);
        var i = Xa(
          n,
          r
        );
        l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Y0 = Jt && "documentMode" in document && 11 >= document.documentMode, Sr = null, js = null, pl = null, As = !1;
function Ka(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  As || Sr == null || Sr !== Fo(r) || (r = Sr, "selectionStart" in r && ju(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), pl && Cl(pl, r) || (pl = r, r = Ho(js, "onSelect"), 0 < r.length && (t = new Lu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Sr)));
}
function to(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var kr = { animationend: to("Animation", "AnimationEnd"), animationiteration: to("Animation", "AnimationIteration"), animationstart: to("Animation", "AnimationStart"), transitionend: to("Transition", "TransitionEnd") }, Ii = {}, ad = {};
Jt && (ad = document.createElement("div").style, "AnimationEvent" in window || (delete kr.animationend.animation, delete kr.animationiteration.animation, delete kr.animationstart.animation), "TransitionEvent" in window || delete kr.transitionend.transition);
function ui(e) {
  if (Ii[e]) return Ii[e];
  if (!kr[e]) return e;
  var t = kr[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in ad) return Ii[e] = t[n];
  return e;
}
var cd = ui("animationend"), fd = ui("animationiteration"), dd = ui("animationstart"), hd = ui("transitionend"), pd = /* @__PURE__ */ new Map(), Ga = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function zn(e, t) {
  pd.set(e, t), lr(t, [e]);
}
for (var ji = 0; ji < Ga.length; ji++) {
  var Ai = Ga[ji], Q0 = Ai.toLowerCase(), X0 = Ai[0].toUpperCase() + Ai.slice(1);
  zn(Q0, "on" + X0);
}
zn(cd, "onAnimationEnd");
zn(fd, "onAnimationIteration");
zn(dd, "onAnimationStart");
zn("dblclick", "onDoubleClick");
zn("focusin", "onFocus");
zn("focusout", "onBlur");
zn(hd, "onTransitionEnd");
Ar("onMouseEnter", ["mouseout", "mouseover"]);
Ar("onMouseLeave", ["mouseout", "mouseover"]);
Ar("onPointerEnter", ["pointerout", "pointerover"]);
Ar("onPointerLeave", ["pointerout", "pointerover"]);
lr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
lr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
lr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
lr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
lr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
lr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var al = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), K0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(al));
function Za(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Qp(r, t, void 0, e), e.currentTarget = null;
}
function md(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, c = s.currentTarget;
        if (s = s.listener, u !== o && l.isPropagationStopped()) break e;
        Za(l, s, c), o = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, c = s.currentTarget, s = s.listener, u !== o && l.isPropagationStopped()) break e;
        Za(l, s, c), o = u;
      }
    }
  }
  if (jo) throw e = Ns, jo = !1, Ns = null, e;
}
function ie(e, t) {
  var n = t[Bs];
  n === void 0 && (n = t[Bs] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (gd(t, e, 2, !1), n.add(r));
}
function Di(e, t, n) {
  var r = 0;
  t && (r |= 4), gd(n, e, r, t);
}
var no = "_reactListening" + Math.random().toString(36).slice(2);
function Rl(e) {
  if (!e[no]) {
    e[no] = !0, Mf.forEach(function(n) {
      n !== "selectionchange" && (K0.has(n) || Di(n, !1, e), Di(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[no] || (t[no] = !0, Di("selectionchange", !1, t));
  }
}
function gd(e, t, n, r) {
  switch (qf(t)) {
    case 1:
      var l = a0;
      break;
    case 4:
      l = c0;
      break;
    default:
      l = Pu;
  }
  n = l.bind(null, t, n, e), l = void 0, !Ps || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Oi(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var s = r.stateNode.containerInfo;
      if (s === l || s.nodeType === 8 && s.parentNode === l) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var u = i.tag;
        if ((u === 3 || u === 4) && (u = i.stateNode.containerInfo, u === l || u.nodeType === 8 && u.parentNode === l)) return;
        i = i.return;
      }
      for (; s !== null; ) {
        if (i = Yn(s), i === null) return;
        if (u = i.tag, u === 5 || u === 6) {
          r = o = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  $f(function() {
    var c = o, h = Cu(n), g = [];
    e: {
      var m = pd.get(e);
      if (m !== void 0) {
        var y = Lu, k = e;
        switch (e) {
          case "keypress":
            if (Eo(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = _0;
            break;
          case "focusin":
            k = "focus", y = Ni;
            break;
          case "focusout":
            k = "blur", y = Ni;
            break;
          case "beforeblur":
          case "afterblur":
            y = Ni;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = $a;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = h0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = T0;
            break;
          case cd:
          case fd:
          case dd:
            y = g0;
            break;
          case hd:
            y = P0;
            break;
          case "scroll":
            y = f0;
            break;
          case "wheel":
            y = L0;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = v0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Ba;
        }
        var p = (t & 4) !== 0, x = !p && e === "scroll", a = p ? m !== null ? m + "Capture" : null : m;
        p = [];
        for (var d = c, f; d !== null; ) {
          f = d;
          var S = f.stateNode;
          if (f.tag === 5 && S !== null && (f = S, a !== null && (S = Sl(d, a), S != null && p.push(Tl(d, S, f)))), x) break;
          d = d.return;
        }
        0 < p.length && (m = new y(m, k, null, n, h), g.push({ event: m, listeners: p }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", m && n !== Ts && (k = n.relatedTarget || n.fromElement) && (Yn(k) || k[qt])) break e;
        if ((y || m) && (m = h.window === h ? h : (m = h.ownerDocument) ? m.defaultView || m.parentWindow : window, y ? (k = n.relatedTarget || n.toElement, y = c, k = k ? Yn(k) : null, k !== null && (x = or(k), k !== x || k.tag !== 5 && k.tag !== 6) && (k = null)) : (y = null, k = c), y !== k)) {
          if (p = $a, S = "onMouseLeave", a = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (p = Ba, S = "onPointerLeave", a = "onPointerEnter", d = "pointer"), x = y == null ? m : Mr(y), f = k == null ? m : Mr(k), m = new p(S, d + "leave", y, n, h), m.target = x, m.relatedTarget = f, S = null, Yn(h) === c && (p = new p(a, d + "enter", k, n, h), p.target = f, p.relatedTarget = x, S = p), x = S, y && k) t: {
            for (p = y, a = k, d = 0, f = p; f; f = hr(f)) d++;
            for (f = 0, S = a; S; S = hr(S)) f++;
            for (; 0 < d - f; ) p = hr(p), d--;
            for (; 0 < f - d; ) a = hr(a), f--;
            for (; d--; ) {
              if (p === a || a !== null && p === a.alternate) break t;
              p = hr(p), a = hr(a);
            }
            p = null;
          }
          else p = null;
          y !== null && Ja(g, m, y, p, !1), k !== null && x !== null && Ja(g, x, k, p, !0);
        }
      }
      e: {
        if (m = c ? Mr(c) : window, y = m.nodeName && m.nodeName.toLowerCase(), y === "select" || y === "input" && m.type === "file") var v = $0;
        else if (Va(m)) if (od) v = W0;
        else {
          v = B0;
          var C = H0;
        }
        else (y = m.nodeName) && y.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (v = U0);
        if (v && (v = v(e, c))) {
          ld(g, v, n, h);
          break e;
        }
        C && C(e, m, c), e === "focusout" && (C = m._wrapperState) && C.controlled && m.type === "number" && Ms(m, "number", m.value);
      }
      switch (C = c ? Mr(c) : window, e) {
        case "focusin":
          (Va(C) || C.contentEditable === "true") && (Sr = C, js = c, pl = null);
          break;
        case "focusout":
          pl = js = Sr = null;
          break;
        case "mousedown":
          As = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          As = !1, Ka(g, n, h);
          break;
        case "selectionchange":
          if (Y0) break;
        case "keydown":
        case "keyup":
          Ka(g, n, h);
      }
      var R;
      if (Iu) e: {
        switch (e) {
          case "compositionstart":
            var w = "onCompositionStart";
            break e;
          case "compositionend":
            w = "onCompositionEnd";
            break e;
          case "compositionupdate":
            w = "onCompositionUpdate";
            break e;
        }
        w = void 0;
      }
      else xr ? nd(e, n) && (w = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (w = "onCompositionStart");
      w && (td && n.locale !== "ko" && (xr || w !== "onCompositionStart" ? w === "onCompositionEnd" && xr && (R = ed()) : (gn = h, Nu = "value" in gn ? gn.value : gn.textContent, xr = !0)), C = Ho(c, w), 0 < C.length && (w = new Ha(w, e, null, n, h), g.push({ event: w, listeners: C }), R ? w.data = R : (R = rd(n), R !== null && (w.data = R)))), (R = I0 ? j0(e, n) : A0(e, n)) && (c = Ho(c, "onBeforeInput"), 0 < c.length && (h = new Ha("onBeforeInput", "beforeinput", null, n, h), g.push({ event: h, listeners: c }), h.data = R));
    }
    md(g, t);
  });
}
function Tl(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ho(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = Sl(e, n), o != null && r.unshift(Tl(e, o, l)), o = Sl(e, t), o != null && r.push(Tl(e, o, l))), e = e.return;
  }
  return r;
}
function hr(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ja(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, c = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && c !== null && (s = c, l ? (u = Sl(n, o), u != null && i.unshift(Tl(n, u, s))) : l || (u = Sl(n, o), u != null && i.push(Tl(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var G0 = /\r\n?/g, Z0 = /\u0000|\uFFFD/g;
function qa(e) {
  return (typeof e == "string" ? e : "" + e).replace(G0, `
`).replace(Z0, "");
}
function ro(e, t, n) {
  if (t = qa(t), qa(e) !== t && n) throw Error(N(425));
}
function Bo() {
}
var Ds = null, Os = null;
function $s(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Hs = typeof setTimeout == "function" ? setTimeout : void 0, J0 = typeof clearTimeout == "function" ? clearTimeout : void 0, ec = typeof Promise == "function" ? Promise : void 0, q0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ec < "u" ? function(e) {
  return ec.resolve(null).then(e).catch(em);
} : Hs;
function em(e) {
  setTimeout(function() {
    throw e;
  });
}
function $i(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), El(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  El(t);
}
function Sn(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function tc(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Yr = Math.random().toString(36).slice(2), Rt = "__reactFiber$" + Yr, zl = "__reactProps$" + Yr, qt = "__reactContainer$" + Yr, Bs = "__reactEvents$" + Yr, tm = "__reactListeners$" + Yr, nm = "__reactHandles$" + Yr;
function Yn(e) {
  var t = e[Rt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[qt] || n[Rt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = tc(e); e !== null; ) {
        if (n = e[Rt]) return n;
        e = tc(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function $l(e) {
  return e = e[Rt] || e[qt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Mr(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(N(33));
}
function ai(e) {
  return e[zl] || null;
}
var Us = [], Er = -1;
function Pn(e) {
  return { current: e };
}
function se(e) {
  0 > Er || (e.current = Us[Er], Us[Er] = null, Er--);
}
function oe(e, t) {
  Er++, Us[Er] = e.current, e.current = t;
}
var Tn = {}, Fe = Pn(Tn), be = Pn(!1), Jn = Tn;
function Dr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Tn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Ye(e) {
  return e = e.childContextTypes, e != null;
}
function Uo() {
  se(be), se(Fe);
}
function nc(e, t, n) {
  if (Fe.current !== Tn) throw Error(N(168));
  oe(Fe, t), oe(be, n);
}
function yd(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(N(108, Hp(e) || "Unknown", l));
  return fe({}, n, r);
}
function Wo(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Tn, Jn = Fe.current, oe(Fe, e), oe(be, be.current), !0;
}
function rc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(N(169));
  n ? (e = yd(e, t, Jn), r.__reactInternalMemoizedMergedChildContext = e, se(be), se(Fe), oe(Fe, e)) : se(be), oe(be, n);
}
var bt = null, ci = !1, Hi = !1;
function vd(e) {
  bt === null ? bt = [e] : bt.push(e);
}
function rm(e) {
  ci = !0, vd(e);
}
function Nn() {
  if (!Hi && bt !== null) {
    Hi = !0;
    var e = 0, t = re;
    try {
      var n = bt;
      for (re = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      bt = null, ci = !1;
    } catch (l) {
      throw bt !== null && (bt = bt.slice(e + 1)), Wf(Ru, Nn), l;
    } finally {
      re = t, Hi = !1;
    }
  }
  return null;
}
var _r = [], Cr = 0, Vo = null, bo = 0, it = [], st = 0, qn = null, Xt = 1, Kt = "";
function Hn(e, t) {
  _r[Cr++] = bo, _r[Cr++] = Vo, Vo = e, bo = t;
}
function wd(e, t, n) {
  it[st++] = Xt, it[st++] = Kt, it[st++] = qn, qn = e;
  var r = Xt;
  e = Kt;
  var l = 32 - vt(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - vt(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Xt = 1 << 32 - vt(t) + l | n << l | r, Kt = o + e;
  } else Xt = 1 << o | n << l | r, Kt = e;
}
function Au(e) {
  e.return !== null && (Hn(e, 1), wd(e, 1, 0));
}
function Du(e) {
  for (; e === Vo; ) Vo = _r[--Cr], _r[Cr] = null, bo = _r[--Cr], _r[Cr] = null;
  for (; e === qn; ) qn = it[--st], it[st] = null, Kt = it[--st], it[st] = null, Xt = it[--st], it[st] = null;
}
var et = null, Je = null, ue = !1, yt = null;
function xd(e, t) {
  var n = ut(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function lc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, et = e, Je = Sn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, et = e, Je = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = qn !== null ? { id: Xt, overflow: Kt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = ut(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, et = e, Je = null, !0) : !1;
    default:
      return !1;
  }
}
function Ws(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Vs(e) {
  if (ue) {
    var t = Je;
    if (t) {
      var n = t;
      if (!lc(e, t)) {
        if (Ws(e)) throw Error(N(418));
        t = Sn(n.nextSibling);
        var r = et;
        t && lc(e, t) ? xd(r, n) : (e.flags = e.flags & -4097 | 2, ue = !1, et = e);
      }
    } else {
      if (Ws(e)) throw Error(N(418));
      e.flags = e.flags & -4097 | 2, ue = !1, et = e;
    }
  }
}
function oc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  et = e;
}
function lo(e) {
  if (e !== et) return !1;
  if (!ue) return oc(e), ue = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !$s(e.type, e.memoizedProps)), t && (t = Je)) {
    if (Ws(e)) throw Sd(), Error(N(418));
    for (; t; ) xd(e, t), t = Sn(t.nextSibling);
  }
  if (oc(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(N(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Je = Sn(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Je = null;
    }
  } else Je = et ? Sn(e.stateNode.nextSibling) : null;
  return !0;
}
function Sd() {
  for (var e = Je; e; ) e = Sn(e.nextSibling);
}
function Or() {
  Je = et = null, ue = !1;
}
function Ou(e) {
  yt === null ? yt = [e] : yt.push(e);
}
var lm = nn.ReactCurrentBatchConfig;
function nl(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(N(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(N(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var s = l.refs;
        i === null ? delete s[o] : s[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(N(284));
    if (!n._owner) throw Error(N(290, e));
  }
  return e;
}
function oo(e, t) {
  throw e = Object.prototype.toString.call(t), Error(N(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function ic(e) {
  var t = e._init;
  return t(e._payload);
}
function kd(e) {
  function t(a, d) {
    if (e) {
      var f = a.deletions;
      f === null ? (a.deletions = [d], a.flags |= 16) : f.push(d);
    }
  }
  function n(a, d) {
    if (!e) return null;
    for (; d !== null; ) t(a, d), d = d.sibling;
    return null;
  }
  function r(a, d) {
    for (a = /* @__PURE__ */ new Map(); d !== null; ) d.key !== null ? a.set(d.key, d) : a.set(d.index, d), d = d.sibling;
    return a;
  }
  function l(a, d) {
    return a = _n(a, d), a.index = 0, a.sibling = null, a;
  }
  function o(a, d, f) {
    return a.index = f, e ? (f = a.alternate, f !== null ? (f = f.index, f < d ? (a.flags |= 2, d) : f) : (a.flags |= 2, d)) : (a.flags |= 1048576, d);
  }
  function i(a) {
    return e && a.alternate === null && (a.flags |= 2), a;
  }
  function s(a, d, f, S) {
    return d === null || d.tag !== 6 ? (d = Qi(f, a.mode, S), d.return = a, d) : (d = l(d, f), d.return = a, d);
  }
  function u(a, d, f, S) {
    var v = f.type;
    return v === wr ? h(a, d, f.props.children, S, f.key) : d !== null && (d.elementType === v || typeof v == "object" && v !== null && v.$$typeof === cn && ic(v) === d.type) ? (S = l(d, f.props), S.ref = nl(a, d, f), S.return = a, S) : (S = No(f.type, f.key, f.props, null, a.mode, S), S.ref = nl(a, d, f), S.return = a, S);
  }
  function c(a, d, f, S) {
    return d === null || d.tag !== 4 || d.stateNode.containerInfo !== f.containerInfo || d.stateNode.implementation !== f.implementation ? (d = Xi(f, a.mode, S), d.return = a, d) : (d = l(d, f.children || []), d.return = a, d);
  }
  function h(a, d, f, S, v) {
    return d === null || d.tag !== 7 ? (d = Zn(f, a.mode, S, v), d.return = a, d) : (d = l(d, f), d.return = a, d);
  }
  function g(a, d, f) {
    if (typeof d == "string" && d !== "" || typeof d == "number") return d = Qi("" + d, a.mode, f), d.return = a, d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Xl:
          return f = No(d.type, d.key, d.props, null, a.mode, f), f.ref = nl(a, null, d), f.return = a, f;
        case vr:
          return d = Xi(d, a.mode, f), d.return = a, d;
        case cn:
          var S = d._init;
          return g(a, S(d._payload), f);
      }
      if (sl(d) || Zr(d)) return d = Zn(d, a.mode, f, null), d.return = a, d;
      oo(a, d);
    }
    return null;
  }
  function m(a, d, f, S) {
    var v = d !== null ? d.key : null;
    if (typeof f == "string" && f !== "" || typeof f == "number") return v !== null ? null : s(a, d, "" + f, S);
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Xl:
          return f.key === v ? u(a, d, f, S) : null;
        case vr:
          return f.key === v ? c(a, d, f, S) : null;
        case cn:
          return v = f._init, m(
            a,
            d,
            v(f._payload),
            S
          );
      }
      if (sl(f) || Zr(f)) return v !== null ? null : h(a, d, f, S, null);
      oo(a, f);
    }
    return null;
  }
  function y(a, d, f, S, v) {
    if (typeof S == "string" && S !== "" || typeof S == "number") return a = a.get(f) || null, s(d, a, "" + S, v);
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case Xl:
          return a = a.get(S.key === null ? f : S.key) || null, u(d, a, S, v);
        case vr:
          return a = a.get(S.key === null ? f : S.key) || null, c(d, a, S, v);
        case cn:
          var C = S._init;
          return y(a, d, f, C(S._payload), v);
      }
      if (sl(S) || Zr(S)) return a = a.get(f) || null, h(d, a, S, v, null);
      oo(d, S);
    }
    return null;
  }
  function k(a, d, f, S) {
    for (var v = null, C = null, R = d, w = d = 0, z = null; R !== null && w < f.length; w++) {
      R.index > w ? (z = R, R = null) : z = R.sibling;
      var T = m(a, R, f[w], S);
      if (T === null) {
        R === null && (R = z);
        break;
      }
      e && R && T.alternate === null && t(a, R), d = o(T, d, w), C === null ? v = T : C.sibling = T, C = T, R = z;
    }
    if (w === f.length) return n(a, R), ue && Hn(a, w), v;
    if (R === null) {
      for (; w < f.length; w++) R = g(a, f[w], S), R !== null && (d = o(R, d, w), C === null ? v = R : C.sibling = R, C = R);
      return ue && Hn(a, w), v;
    }
    for (R = r(a, R); w < f.length; w++) z = y(R, a, w, f[w], S), z !== null && (e && z.alternate !== null && R.delete(z.key === null ? w : z.key), d = o(z, d, w), C === null ? v = z : C.sibling = z, C = z);
    return e && R.forEach(function(F) {
      return t(a, F);
    }), ue && Hn(a, w), v;
  }
  function p(a, d, f, S) {
    var v = Zr(f);
    if (typeof v != "function") throw Error(N(150));
    if (f = v.call(f), f == null) throw Error(N(151));
    for (var C = v = null, R = d, w = d = 0, z = null, T = f.next(); R !== null && !T.done; w++, T = f.next()) {
      R.index > w ? (z = R, R = null) : z = R.sibling;
      var F = m(a, R, T.value, S);
      if (F === null) {
        R === null && (R = z);
        break;
      }
      e && R && F.alternate === null && t(a, R), d = o(F, d, w), C === null ? v = F : C.sibling = F, C = F, R = z;
    }
    if (T.done) return n(
      a,
      R
    ), ue && Hn(a, w), v;
    if (R === null) {
      for (; !T.done; w++, T = f.next()) T = g(a, T.value, S), T !== null && (d = o(T, d, w), C === null ? v = T : C.sibling = T, C = T);
      return ue && Hn(a, w), v;
    }
    for (R = r(a, R); !T.done; w++, T = f.next()) T = y(R, a, w, T.value, S), T !== null && (e && T.alternate !== null && R.delete(T.key === null ? w : T.key), d = o(T, d, w), C === null ? v = T : C.sibling = T, C = T);
    return e && R.forEach(function(b) {
      return t(a, b);
    }), ue && Hn(a, w), v;
  }
  function x(a, d, f, S) {
    if (typeof f == "object" && f !== null && f.type === wr && f.key === null && (f = f.props.children), typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Xl:
          e: {
            for (var v = f.key, C = d; C !== null; ) {
              if (C.key === v) {
                if (v = f.type, v === wr) {
                  if (C.tag === 7) {
                    n(a, C.sibling), d = l(C, f.props.children), d.return = a, a = d;
                    break e;
                  }
                } else if (C.elementType === v || typeof v == "object" && v !== null && v.$$typeof === cn && ic(v) === C.type) {
                  n(a, C.sibling), d = l(C, f.props), d.ref = nl(a, C, f), d.return = a, a = d;
                  break e;
                }
                n(a, C);
                break;
              } else t(a, C);
              C = C.sibling;
            }
            f.type === wr ? (d = Zn(f.props.children, a.mode, S, f.key), d.return = a, a = d) : (S = No(f.type, f.key, f.props, null, a.mode, S), S.ref = nl(a, d, f), S.return = a, a = S);
          }
          return i(a);
        case vr:
          e: {
            for (C = f.key; d !== null; ) {
              if (d.key === C) if (d.tag === 4 && d.stateNode.containerInfo === f.containerInfo && d.stateNode.implementation === f.implementation) {
                n(a, d.sibling), d = l(d, f.children || []), d.return = a, a = d;
                break e;
              } else {
                n(a, d);
                break;
              }
              else t(a, d);
              d = d.sibling;
            }
            d = Xi(f, a.mode, S), d.return = a, a = d;
          }
          return i(a);
        case cn:
          return C = f._init, x(a, d, C(f._payload), S);
      }
      if (sl(f)) return k(a, d, f, S);
      if (Zr(f)) return p(a, d, f, S);
      oo(a, f);
    }
    return typeof f == "string" && f !== "" || typeof f == "number" ? (f = "" + f, d !== null && d.tag === 6 ? (n(a, d.sibling), d = l(d, f), d.return = a, a = d) : (n(a, d), d = Qi(f, a.mode, S), d.return = a, a = d), i(a)) : n(a, d);
  }
  return x;
}
var $r = kd(!0), Md = kd(!1), Yo = Pn(null), Qo = null, Rr = null, $u = null;
function Hu() {
  $u = Rr = Qo = null;
}
function Bu(e) {
  var t = Yo.current;
  se(Yo), e._currentValue = t;
}
function bs(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Ir(e, t) {
  Qo = e, $u = Rr = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ve = !0), e.firstContext = null);
}
function ct(e) {
  var t = e._currentValue;
  if ($u !== e) if (e = { context: e, memoizedValue: t, next: null }, Rr === null) {
    if (Qo === null) throw Error(N(308));
    Rr = e, Qo.dependencies = { lanes: 0, firstContext: e };
  } else Rr = Rr.next = e;
  return t;
}
var Qn = null;
function Uu(e) {
  Qn === null ? Qn = [e] : Qn.push(e);
}
function Ed(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Uu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, en(e, r);
}
function en(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var fn = !1;
function Wu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function _d(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Zt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function kn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, ne & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, en(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Uu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, en(e, n);
}
function _o(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Tu(e, n);
  }
}
function sc(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var l = null, o = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        o === null ? l = o = i : o = o.next = i, n = n.next;
      } while (n !== null);
      o === null ? l = o = t : o = o.next = t;
    } else l = o = t;
    n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Xo(e, t, n, r) {
  var l = e.updateQueue;
  fn = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, s = l.shared.pending;
  if (s !== null) {
    l.shared.pending = null;
    var u = s, c = u.next;
    u.next = null, i === null ? o = c : i.next = c, i = u;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, s = h.lastBaseUpdate, s !== i && (s === null ? h.firstBaseUpdate = c : s.next = c, h.lastBaseUpdate = u));
  }
  if (o !== null) {
    var g = l.baseState;
    i = 0, h = c = u = null, s = o;
    do {
      var m = s.lane, y = s.eventTime;
      if ((r & m) === m) {
        h !== null && (h = h.next = {
          eventTime: y,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var k = e, p = s;
          switch (m = t, y = n, p.tag) {
            case 1:
              if (k = p.payload, typeof k == "function") {
                g = k.call(y, g, m);
                break e;
              }
              g = k;
              break e;
            case 3:
              k.flags = k.flags & -65537 | 128;
            case 0:
              if (k = p.payload, m = typeof k == "function" ? k.call(y, g, m) : k, m == null) break e;
              g = fe({}, g, m);
              break e;
            case 2:
              fn = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, m = l.effects, m === null ? l.effects = [s] : m.push(s));
      } else y = { eventTime: y, lane: m, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, h === null ? (c = h = y, u = g) : h = h.next = y, i |= m;
      if (s = s.next, s === null) {
        if (s = l.shared.pending, s === null) break;
        m = s, s = m.next, m.next = null, l.lastBaseUpdate = m, l.shared.pending = null;
      }
    } while (!0);
    if (h === null && (u = g), l.baseState = u, l.firstBaseUpdate = c, l.lastBaseUpdate = h, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    tr |= i, e.lanes = i, e.memoizedState = g;
  }
}
function uc(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(N(191, l));
      l.call(r);
    }
  }
}
var Hl = {}, Lt = Pn(Hl), Pl = Pn(Hl), Nl = Pn(Hl);
function Xn(e) {
  if (e === Hl) throw Error(N(174));
  return e;
}
function Vu(e, t) {
  switch (oe(Nl, t), oe(Pl, e), oe(Lt, Hl), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : _s(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = _s(t, e);
  }
  se(Lt), oe(Lt, t);
}
function Hr() {
  se(Lt), se(Pl), se(Nl);
}
function Cd(e) {
  Xn(Nl.current);
  var t = Xn(Lt.current), n = _s(t, e.type);
  t !== n && (oe(Pl, e), oe(Lt, n));
}
function bu(e) {
  Pl.current === e && (se(Lt), se(Pl));
}
var ae = Pn(0);
function Ko(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Bi = [];
function Yu() {
  for (var e = 0; e < Bi.length; e++) Bi[e]._workInProgressVersionPrimary = null;
  Bi.length = 0;
}
var Co = nn.ReactCurrentDispatcher, Ui = nn.ReactCurrentBatchConfig, er = 0, ce = null, we = null, Se = null, Go = !1, ml = !1, Ll = 0, om = 0;
function ze() {
  throw Error(N(321));
}
function Qu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!xt(e[n], t[n])) return !1;
  return !0;
}
function Xu(e, t, n, r, l, o) {
  if (er = o, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Co.current = e === null || e.memoizedState === null ? am : cm, e = n(r, l), ml) {
    o = 0;
    do {
      if (ml = !1, Ll = 0, 25 <= o) throw Error(N(301));
      o += 1, Se = we = null, t.updateQueue = null, Co.current = fm, e = n(r, l);
    } while (ml);
  }
  if (Co.current = Zo, t = we !== null && we.next !== null, er = 0, Se = we = ce = null, Go = !1, t) throw Error(N(300));
  return e;
}
function Ku() {
  var e = Ll !== 0;
  return Ll = 0, e;
}
function Ct() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Se === null ? ce.memoizedState = Se = e : Se = Se.next = e, Se;
}
function ft() {
  if (we === null) {
    var e = ce.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = we.next;
  var t = Se === null ? ce.memoizedState : Se.next;
  if (t !== null) Se = t, we = e;
  else {
    if (e === null) throw Error(N(310));
    we = e, e = { memoizedState: we.memoizedState, baseState: we.baseState, baseQueue: we.baseQueue, queue: we.queue, next: null }, Se === null ? ce.memoizedState = Se = e : Se = Se.next = e;
  }
  return Se;
}
function Fl(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Wi(e) {
  var t = ft(), n = t.queue;
  if (n === null) throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = we, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var s = i = null, u = null, c = o;
    do {
      var h = c.lane;
      if ((er & h) === h) u !== null && (u = u.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var g = {
          lane: h,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        u === null ? (s = u = g, i = r) : u = u.next = g, ce.lanes |= h, tr |= h;
      }
      c = c.next;
    } while (c !== null && c !== o);
    u === null ? i = r : u.next = s, xt(r, t.memoizedState) || (Ve = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, ce.lanes |= o, tr |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Vi(e) {
  var t = ft(), n = t.queue;
  if (n === null) throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    xt(o, t.memoizedState) || (Ve = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Rd() {
}
function Td(e, t) {
  var n = ce, r = ft(), l = t(), o = !xt(r.memoizedState, l);
  if (o && (r.memoizedState = l, Ve = !0), r = r.queue, Gu(Nd.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Se !== null && Se.memoizedState.tag & 1) {
    if (n.flags |= 2048, Il(9, Pd.bind(null, n, r, l, t), void 0, null), ke === null) throw Error(N(349));
    er & 30 || zd(n, t, l);
  }
  return l;
}
function zd(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Pd(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Ld(t) && Fd(e);
}
function Nd(e, t, n) {
  return n(function() {
    Ld(t) && Fd(e);
  });
}
function Ld(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !xt(e, n);
  } catch {
    return !0;
  }
}
function Fd(e) {
  var t = en(e, 1);
  t !== null && wt(t, e, 1, -1);
}
function ac(e) {
  var t = Ct();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Fl, lastRenderedState: e }, t.queue = e, e = e.dispatch = um.bind(null, ce, e), [t.memoizedState, e];
}
function Il(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Id() {
  return ft().memoizedState;
}
function Ro(e, t, n, r) {
  var l = Ct();
  ce.flags |= e, l.memoizedState = Il(1 | t, n, void 0, r === void 0 ? null : r);
}
function fi(e, t, n, r) {
  var l = ft();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (we !== null) {
    var i = we.memoizedState;
    if (o = i.destroy, r !== null && Qu(r, i.deps)) {
      l.memoizedState = Il(t, n, o, r);
      return;
    }
  }
  ce.flags |= e, l.memoizedState = Il(1 | t, n, o, r);
}
function cc(e, t) {
  return Ro(8390656, 8, e, t);
}
function Gu(e, t) {
  return fi(2048, 8, e, t);
}
function jd(e, t) {
  return fi(4, 2, e, t);
}
function Ad(e, t) {
  return fi(4, 4, e, t);
}
function Dd(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Od(e, t, n) {
  return n = n != null ? n.concat([e]) : null, fi(4, 4, Dd.bind(null, t, e), n);
}
function Zu() {
}
function $d(e, t) {
  var n = ft();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Qu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Hd(e, t) {
  var n = ft();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Qu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Bd(e, t, n) {
  return er & 21 ? (xt(n, t) || (n = Yf(), ce.lanes |= n, tr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ve = !0), e.memoizedState = n);
}
function im(e, t) {
  var n = re;
  re = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ui.transition;
  Ui.transition = {};
  try {
    e(!1), t();
  } finally {
    re = n, Ui.transition = r;
  }
}
function Ud() {
  return ft().memoizedState;
}
function sm(e, t, n) {
  var r = En(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Wd(e)) Vd(t, n);
  else if (n = Ed(e, t, n, r), n !== null) {
    var l = De();
    wt(n, e, r, l), bd(n, t, r);
  }
}
function um(e, t, n) {
  var r = En(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Wd(e)) Vd(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, s = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = s, xt(s, i)) {
        var u = t.interleaved;
        u === null ? (l.next = l, Uu(t)) : (l.next = u.next, u.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Ed(e, t, l, r), n !== null && (l = De(), wt(n, e, r, l), bd(n, t, r));
  }
}
function Wd(e) {
  var t = e.alternate;
  return e === ce || t !== null && t === ce;
}
function Vd(e, t) {
  ml = Go = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function bd(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Tu(e, n);
  }
}
var Zo = { readContext: ct, useCallback: ze, useContext: ze, useEffect: ze, useImperativeHandle: ze, useInsertionEffect: ze, useLayoutEffect: ze, useMemo: ze, useReducer: ze, useRef: ze, useState: ze, useDebugValue: ze, useDeferredValue: ze, useTransition: ze, useMutableSource: ze, useSyncExternalStore: ze, useId: ze, unstable_isNewReconciler: !1 }, am = { readContext: ct, useCallback: function(e, t) {
  return Ct().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ct, useEffect: cc, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Ro(
    4194308,
    4,
    Dd.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Ro(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Ro(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Ct();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Ct();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = sm.bind(null, ce, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Ct();
  return e = { current: e }, t.memoizedState = e;
}, useState: ac, useDebugValue: Zu, useDeferredValue: function(e) {
  return Ct().memoizedState = e;
}, useTransition: function() {
  var e = ac(!1), t = e[0];
  return e = im.bind(null, e[1]), Ct().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ce, l = Ct();
  if (ue) {
    if (n === void 0) throw Error(N(407));
    n = n();
  } else {
    if (n = t(), ke === null) throw Error(N(349));
    er & 30 || zd(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, cc(Nd.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Il(9, Pd.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = Ct(), t = ke.identifierPrefix;
  if (ue) {
    var n = Kt, r = Xt;
    n = (r & ~(1 << 32 - vt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ll++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = om++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, cm = {
  readContext: ct,
  useCallback: $d,
  useContext: ct,
  useEffect: Gu,
  useImperativeHandle: Od,
  useInsertionEffect: jd,
  useLayoutEffect: Ad,
  useMemo: Hd,
  useReducer: Wi,
  useRef: Id,
  useState: function() {
    return Wi(Fl);
  },
  useDebugValue: Zu,
  useDeferredValue: function(e) {
    var t = ft();
    return Bd(t, we.memoizedState, e);
  },
  useTransition: function() {
    var e = Wi(Fl)[0], t = ft().memoizedState;
    return [e, t];
  },
  useMutableSource: Rd,
  useSyncExternalStore: Td,
  useId: Ud,
  unstable_isNewReconciler: !1
}, fm = { readContext: ct, useCallback: $d, useContext: ct, useEffect: Gu, useImperativeHandle: Od, useInsertionEffect: jd, useLayoutEffect: Ad, useMemo: Hd, useReducer: Vi, useRef: Id, useState: function() {
  return Vi(Fl);
}, useDebugValue: Zu, useDeferredValue: function(e) {
  var t = ft();
  return we === null ? t.memoizedState = e : Bd(t, we.memoizedState, e);
}, useTransition: function() {
  var e = Vi(Fl)[0], t = ft().memoizedState;
  return [e, t];
}, useMutableSource: Rd, useSyncExternalStore: Td, useId: Ud, unstable_isNewReconciler: !1 };
function mt(e, t) {
  if (e && e.defaultProps) {
    t = fe({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ys(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : fe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var di = { isMounted: function(e) {
  return (e = e._reactInternals) ? or(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = De(), l = En(e), o = Zt(r, l);
  o.payload = t, n != null && (o.callback = n), t = kn(e, o, l), t !== null && (wt(t, e, l, r), _o(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = De(), l = En(e), o = Zt(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = kn(e, o, l), t !== null && (wt(t, e, l, r), _o(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = De(), r = En(e), l = Zt(n, r);
  l.tag = 2, t != null && (l.callback = t), t = kn(e, l, r), t !== null && (wt(t, e, r, n), _o(t, e, r));
} };
function fc(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Cl(n, r) || !Cl(l, o) : !0;
}
function Yd(e, t, n) {
  var r = !1, l = Tn, o = t.contextType;
  return typeof o == "object" && o !== null ? o = ct(o) : (l = Ye(t) ? Jn : Fe.current, r = t.contextTypes, o = (r = r != null) ? Dr(e, l) : Tn), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = di, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function dc(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && di.enqueueReplaceState(t, t.state, null);
}
function Qs(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Wu(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = ct(o) : (o = Ye(t) ? Jn : Fe.current, l.context = Dr(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ys(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && di.enqueueReplaceState(l, l.state, null), Xo(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Br(e, t) {
  try {
    var n = "", r = t;
    do
      n += $p(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function bi(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Xs(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var dm = typeof WeakMap == "function" ? WeakMap : Map;
function Qd(e, t, n) {
  n = Zt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    qo || (qo = !0, lu = r), Xs(e, t);
  }, n;
}
function Xd(e, t, n) {
  n = Zt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Xs(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Xs(e, t), typeof r != "function" && (Mn === null ? Mn = /* @__PURE__ */ new Set([this]) : Mn.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function hc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new dm();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Cm.bind(null, e, t, n), t.then(e, e));
}
function pc(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function mc(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Zt(-1, 1), t.tag = 2, kn(n, t, 1))), n.lanes |= 1), e);
}
var hm = nn.ReactCurrentOwner, Ve = !1;
function Ae(e, t, n, r) {
  t.child = e === null ? Md(t, null, n, r) : $r(t, e.child, n, r);
}
function gc(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return Ir(t, l), r = Xu(e, t, n, r, o, l), n = Ku(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, tn(e, t, l)) : (ue && n && Au(t), t.flags |= 1, Ae(e, t, r, l), t.child);
}
function yc(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !oa(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Kd(e, t, o, r, l)) : (e = No(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Cl, n(i, r) && e.ref === t.ref) return tn(e, t, l);
  }
  return t.flags |= 1, e = _n(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Kd(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Cl(o, r) && e.ref === t.ref) if (Ve = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Ve = !0);
    else return t.lanes = e.lanes, tn(e, t, l);
  }
  return Ks(e, t, n, r, l);
}
function Gd(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, oe(zr, Ze), Ze |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, oe(zr, Ze), Ze |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, oe(zr, Ze), Ze |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, oe(zr, Ze), Ze |= r;
  return Ae(e, t, l, n), t.child;
}
function Zd(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Ks(e, t, n, r, l) {
  var o = Ye(n) ? Jn : Fe.current;
  return o = Dr(t, o), Ir(t, l), n = Xu(e, t, n, r, o, l), r = Ku(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, tn(e, t, l)) : (ue && r && Au(t), t.flags |= 1, Ae(e, t, n, l), t.child);
}
function vc(e, t, n, r, l) {
  if (Ye(n)) {
    var o = !0;
    Wo(t);
  } else o = !1;
  if (Ir(t, l), t.stateNode === null) To(e, t), Yd(t, n, r), Qs(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = ct(c) : (c = Ye(n) ? Jn : Fe.current, c = Dr(t, c));
    var h = n.getDerivedStateFromProps, g = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== c) && dc(t, i, r, c), fn = !1;
    var m = t.memoizedState;
    i.state = m, Xo(t, r, i, l), u = t.memoizedState, s !== r || m !== u || be.current || fn ? (typeof h == "function" && (Ys(t, n, h, r), u = t.memoizedState), (s = fn || fc(t, n, s, r, m, u, c)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = c, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, _d(e, t), s = t.memoizedProps, c = t.type === t.elementType ? s : mt(t.type, s), i.props = c, g = t.pendingProps, m = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = ct(u) : (u = Ye(n) ? Jn : Fe.current, u = Dr(t, u));
    var y = n.getDerivedStateFromProps;
    (h = typeof y == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || m !== u) && dc(t, i, r, u), fn = !1, m = t.memoizedState, i.state = m, Xo(t, r, i, l);
    var k = t.memoizedState;
    s !== g || m !== k || be.current || fn ? (typeof y == "function" && (Ys(t, n, y, r), k = t.memoizedState), (c = fn || fc(t, n, c, r, m, k, u) || !1) ? (h || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, k, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, k, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = k), i.props = r, i.state = k, i.context = u, r = c) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Gs(e, t, n, r, o, l);
}
function Gs(e, t, n, r, l, o) {
  Zd(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && rc(t, n, !1), tn(e, t, o);
  r = t.stateNode, hm.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = $r(t, e.child, null, o), t.child = $r(t, null, s, o)) : Ae(e, t, s, o), t.memoizedState = r.state, l && rc(t, n, !0), t.child;
}
function Jd(e) {
  var t = e.stateNode;
  t.pendingContext ? nc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && nc(e, t.context, !1), Vu(e, t.containerInfo);
}
function wc(e, t, n, r, l) {
  return Or(), Ou(l), t.flags |= 256, Ae(e, t, n, r), t.child;
}
var Zs = { dehydrated: null, treeContext: null, retryLane: 0 };
function Js(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function qd(e, t, n) {
  var r = t.pendingProps, l = ae.current, o = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), oe(ae, l & 1), e === null)
    return Vs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = mi(i, r, 0, null), e = Zn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Js(n), t.memoizedState = Zs, e) : Ju(t, i));
  if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null)) return pm(e, t, i, r, s, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = _n(l, u), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = _n(s, o) : (o = Zn(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Js(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Zs, r;
  }
  return o = e.child, e = o.sibling, r = _n(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Ju(e, t) {
  return t = mi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function io(e, t, n, r) {
  return r !== null && Ou(r), $r(t, e.child, null, n), e = Ju(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function pm(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = bi(Error(N(422))), io(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = mi({ mode: "visible", children: r.children }, l, 0, null), o = Zn(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && $r(t, e.child, null, i), t.child.memoizedState = Js(i), t.memoizedState = Zs, o);
  if (!(t.mode & 1)) return io(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var s = r.dgst;
    return r = s, o = Error(N(419)), r = bi(o, r, void 0), io(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Ve || s) {
    if (r = ke, r !== null) {
      switch (i & -i) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, en(e, l), wt(r, e, l, -1));
    }
    return la(), r = bi(Error(N(421))), io(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Rm.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Je = Sn(l.nextSibling), et = t, ue = !0, yt = null, e !== null && (it[st++] = Xt, it[st++] = Kt, it[st++] = qn, Xt = e.id, Kt = e.overflow, qn = t), t = Ju(t, r.children), t.flags |= 4096, t);
}
function xc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), bs(e.return, t, n);
}
function Yi(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function eh(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (Ae(e, t, r.children, n), r = ae.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && xc(e, n, t);
      else if (e.tag === 19) xc(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (oe(ae, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Ko(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Yi(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Ko(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      Yi(t, !0, n, null, o);
      break;
    case "together":
      Yi(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function To(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function tn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), tr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(N(153));
  if (t.child !== null) {
    for (e = t.child, n = _n(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = _n(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function mm(e, t, n) {
  switch (t.tag) {
    case 3:
      Jd(t), Or();
      break;
    case 5:
      Cd(t);
      break;
    case 1:
      Ye(t.type) && Wo(t);
      break;
    case 4:
      Vu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      oe(Yo, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (oe(ae, ae.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? qd(e, t, n) : (oe(ae, ae.current & 1), e = tn(e, t, n), e !== null ? e.sibling : null);
      oe(ae, ae.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return eh(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), oe(ae, ae.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Gd(e, t, n);
  }
  return tn(e, t, n);
}
var th, qs, nh, rh;
th = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
qs = function() {
};
nh = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Xn(Lt.current);
    var o = null;
    switch (n) {
      case "input":
        l = Ss(e, l), r = Ss(e, r), o = [];
        break;
      case "select":
        l = fe({}, l, { value: void 0 }), r = fe({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = Es(e, l), r = Es(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Bo);
    }
    Cs(n, r);
    var i;
    n = null;
    for (c in l) if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null) if (c === "style") {
      var s = l[c];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (wl.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (s = l != null ? l[c] : void 0, r.hasOwnProperty(c) && u !== s && (u != null || s != null)) if (c === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = u;
      else c === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (o = o || []).push(c, u)) : c === "children" ? typeof u != "string" && typeof u != "number" || (o = o || []).push(c, "" + u) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (wl.hasOwnProperty(c) ? (u != null && c === "onScroll" && ie("scroll", e), o || s === u || (o = [])) : (o = o || []).push(c, u));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
rh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function rl(e, t) {
  if (!ue) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function Pe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function gm(e, t, n) {
  var r = t.pendingProps;
  switch (Du(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Pe(t), null;
    case 1:
      return Ye(t.type) && Uo(), Pe(t), null;
    case 3:
      return r = t.stateNode, Hr(), se(be), se(Fe), Yu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (lo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, yt !== null && (su(yt), yt = null))), qs(e, t), Pe(t), null;
    case 5:
      bu(t);
      var l = Xn(Nl.current);
      if (n = t.type, e !== null && t.stateNode != null) nh(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(N(166));
          return Pe(t), null;
        }
        if (e = Xn(Lt.current), lo(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[Rt] = t, r[zl] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              ie("cancel", r), ie("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              ie("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < al.length; l++) ie(al[l], r);
              break;
            case "source":
              ie("error", r);
              break;
            case "img":
            case "image":
            case "link":
              ie(
                "error",
                r
              ), ie("load", r);
              break;
            case "details":
              ie("toggle", r);
              break;
            case "input":
              za(r, o), ie("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, ie("invalid", r);
              break;
            case "textarea":
              Na(r, o), ie("invalid", r);
          }
          Cs(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var s = o[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && ro(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && ro(
              r.textContent,
              s,
              e
            ), l = ["children", "" + s]) : wl.hasOwnProperty(i) && s != null && i === "onScroll" && ie("scroll", r);
          }
          switch (n) {
            case "input":
              Kl(r), Pa(r, o, !0);
              break;
            case "textarea":
              Kl(r), La(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Bo);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Nf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Rt] = t, e[zl] = r, th(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Rs(n, r), n) {
              case "dialog":
                ie("cancel", e), ie("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                ie("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < al.length; l++) ie(al[l], e);
                l = r;
                break;
              case "source":
                ie("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                ie(
                  "error",
                  e
                ), ie("load", e), l = r;
                break;
              case "details":
                ie("toggle", e), l = r;
                break;
              case "input":
                za(e, r), l = Ss(e, r), ie("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = fe({}, r, { value: void 0 }), ie("invalid", e);
                break;
              case "textarea":
                Na(e, r), l = Es(e, r), ie("invalid", e);
                break;
              default:
                l = r;
            }
            Cs(n, l), s = l;
            for (o in s) if (s.hasOwnProperty(o)) {
              var u = s[o];
              o === "style" ? If(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && Lf(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && xl(e, u) : typeof u == "number" && xl(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (wl.hasOwnProperty(o) ? u != null && o === "onScroll" && ie("scroll", e) : u != null && ku(e, o, u, i));
            }
            switch (n) {
              case "input":
                Kl(e), Pa(e, r, !1);
                break;
              case "textarea":
                Kl(e), La(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Rn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Pr(e, !!r.multiple, o, !1) : r.defaultValue != null && Pr(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Bo);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return Pe(t), null;
    case 6:
      if (e && t.stateNode != null) rh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(N(166));
        if (n = Xn(Nl.current), Xn(Lt.current), lo(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Rt] = t, (o = r.nodeValue !== n) && (e = et, e !== null)) switch (e.tag) {
            case 3:
              ro(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && ro(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Rt] = t, t.stateNode = r;
      }
      return Pe(t), null;
    case 13:
      if (se(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (ue && Je !== null && t.mode & 1 && !(t.flags & 128)) Sd(), Or(), t.flags |= 98560, o = !1;
        else if (o = lo(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(N(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(N(317));
            o[Rt] = t;
          } else Or(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Pe(t), o = !1;
        } else yt !== null && (su(yt), yt = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ae.current & 1 ? xe === 0 && (xe = 3) : la())), t.updateQueue !== null && (t.flags |= 4), Pe(t), null);
    case 4:
      return Hr(), qs(e, t), e === null && Rl(t.stateNode.containerInfo), Pe(t), null;
    case 10:
      return Bu(t.type._context), Pe(t), null;
    case 17:
      return Ye(t.type) && Uo(), Pe(t), null;
    case 19:
      if (se(ae), o = t.memoizedState, o === null) return Pe(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) rl(o, !1);
      else {
        if (xe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Ko(e), i !== null) {
            for (t.flags |= 128, rl(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return oe(ae, ae.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && me() > Ur && (t.flags |= 128, r = !0, rl(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Ko(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), rl(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !ue) return Pe(t), null;
        } else 2 * me() - o.renderingStartTime > Ur && n !== 1073741824 && (t.flags |= 128, r = !0, rl(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = me(), t.sibling = null, n = ae.current, oe(ae, r ? n & 1 | 2 : n & 1), t) : (Pe(t), null);
    case 22:
    case 23:
      return ra(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Ze & 1073741824 && (Pe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Pe(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(N(156, t.tag));
}
function ym(e, t) {
  switch (Du(t), t.tag) {
    case 1:
      return Ye(t.type) && Uo(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Hr(), se(be), se(Fe), Yu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return bu(t), null;
    case 13:
      if (se(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(N(340));
        Or();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return se(ae), null;
    case 4:
      return Hr(), null;
    case 10:
      return Bu(t.type._context), null;
    case 22:
    case 23:
      return ra(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var so = !1, Ne = !1, vm = typeof WeakSet == "function" ? WeakSet : Set, $ = null;
function Tr(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    he(e, t, r);
  }
  else n.current = null;
}
function eu(e, t, n) {
  try {
    n();
  } catch (r) {
    he(e, t, r);
  }
}
var Sc = !1;
function wm(e, t) {
  if (Ds = Oo, e = ud(), ju(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var l = r.anchorOffset, o = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, o.nodeType;
        } catch {
          n = null;
          break e;
        }
        var i = 0, s = -1, u = -1, c = 0, h = 0, g = e, m = null;
        t: for (; ; ) {
          for (var y; g !== n || l !== 0 && g.nodeType !== 3 || (s = i + l), g !== o || r !== 0 && g.nodeType !== 3 || (u = i + r), g.nodeType === 3 && (i += g.nodeValue.length), (y = g.firstChild) !== null; )
            m = g, g = y;
          for (; ; ) {
            if (g === e) break t;
            if (m === n && ++c === l && (s = i), m === o && ++h === r && (u = i), (y = g.nextSibling) !== null) break;
            g = m, m = g.parentNode;
          }
          g = y;
        }
        n = s === -1 || u === -1 ? null : { start: s, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Os = { focusedElem: e, selectionRange: n }, Oo = !1, $ = t; $ !== null; ) if (t = $, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, $ = e;
  else for (; $ !== null; ) {
    t = $;
    try {
      var k = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (k !== null) {
            var p = k.memoizedProps, x = k.memoizedState, a = t.stateNode, d = a.getSnapshotBeforeUpdate(t.elementType === t.type ? p : mt(t.type, p), x);
            a.__reactInternalSnapshotBeforeUpdate = d;
          }
          break;
        case 3:
          var f = t.stateNode.containerInfo;
          f.nodeType === 1 ? f.textContent = "" : f.nodeType === 9 && f.documentElement && f.removeChild(f.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(N(163));
      }
    } catch (S) {
      he(t, t.return, S);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, $ = e;
      break;
    }
    $ = t.return;
  }
  return k = Sc, Sc = !1, k;
}
function gl(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && eu(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function hi(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function tu(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function lh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, lh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Rt], delete t[zl], delete t[Bs], delete t[tm], delete t[nm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function oh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function kc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || oh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function nu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Bo));
  else if (r !== 4 && (e = e.child, e !== null)) for (nu(e, t, n), e = e.sibling; e !== null; ) nu(e, t, n), e = e.sibling;
}
function ru(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (ru(e, t, n), e = e.sibling; e !== null; ) ru(e, t, n), e = e.sibling;
}
var _e = null, gt = !1;
function an(e, t, n) {
  for (n = n.child; n !== null; ) ih(e, t, n), n = n.sibling;
}
function ih(e, t, n) {
  if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
    Nt.onCommitFiberUnmount(oi, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Ne || Tr(n, t);
    case 6:
      var r = _e, l = gt;
      _e = null, an(e, t, n), _e = r, gt = l, _e !== null && (gt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _e.removeChild(n.stateNode));
      break;
    case 18:
      _e !== null && (gt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? $i(e.parentNode, n) : e.nodeType === 1 && $i(e, n), El(e)) : $i(_e, n.stateNode));
      break;
    case 4:
      r = _e, l = gt, _e = n.stateNode.containerInfo, gt = !0, an(e, t, n), _e = r, gt = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Ne && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && eu(n, t, i), l = l.next;
        } while (l !== r);
      }
      an(e, t, n);
      break;
    case 1:
      if (!Ne && (Tr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        he(n, t, s);
      }
      an(e, t, n);
      break;
    case 21:
      an(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Ne = (r = Ne) || n.memoizedState !== null, an(e, t, n), Ne = r) : an(e, t, n);
      break;
    default:
      an(e, t, n);
  }
}
function Mc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new vm()), t.forEach(function(r) {
      var l = Tm.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function pt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            _e = s.stateNode, gt = !1;
            break e;
          case 3:
            _e = s.stateNode.containerInfo, gt = !0;
            break e;
          case 4:
            _e = s.stateNode.containerInfo, gt = !0;
            break e;
        }
        s = s.return;
      }
      if (_e === null) throw Error(N(160));
      ih(o, i, l), _e = null, gt = !1;
      var u = l.alternate;
      u !== null && (u.return = null), l.return = null;
    } catch (c) {
      he(l, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) sh(t, e), t = t.sibling;
}
function sh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (pt(t, e), _t(e), r & 4) {
        try {
          gl(3, e, e.return), hi(3, e);
        } catch (p) {
          he(e, e.return, p);
        }
        try {
          gl(5, e, e.return);
        } catch (p) {
          he(e, e.return, p);
        }
      }
      break;
    case 1:
      pt(t, e), _t(e), r & 512 && n !== null && Tr(n, n.return);
      break;
    case 5:
      if (pt(t, e), _t(e), r & 512 && n !== null && Tr(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          xl(l, "");
        } catch (p) {
          he(e, e.return, p);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && o.type === "radio" && o.name != null && zf(l, o), Rs(s, i);
          var c = Rs(s, o);
          for (i = 0; i < u.length; i += 2) {
            var h = u[i], g = u[i + 1];
            h === "style" ? If(l, g) : h === "dangerouslySetInnerHTML" ? Lf(l, g) : h === "children" ? xl(l, g) : ku(l, h, g, c);
          }
          switch (s) {
            case "input":
              ks(l, o);
              break;
            case "textarea":
              Pf(l, o);
              break;
            case "select":
              var m = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var y = o.value;
              y != null ? Pr(l, !!o.multiple, y, !1) : m !== !!o.multiple && (o.defaultValue != null ? Pr(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Pr(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[zl] = o;
        } catch (p) {
          he(e, e.return, p);
        }
      }
      break;
    case 6:
      if (pt(t, e), _t(e), r & 4) {
        if (e.stateNode === null) throw Error(N(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (p) {
          he(e, e.return, p);
        }
      }
      break;
    case 3:
      if (pt(t, e), _t(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        El(t.containerInfo);
      } catch (p) {
        he(e, e.return, p);
      }
      break;
    case 4:
      pt(t, e), _t(e);
      break;
    case 13:
      pt(t, e), _t(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ta = me())), r & 4 && Mc(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ne = (c = Ne) || h, pt(t, e), Ne = c) : pt(t, e), _t(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !h && e.mode & 1) for ($ = e, h = e.child; h !== null; ) {
          for (g = $ = h; $ !== null; ) {
            switch (m = $, y = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                gl(4, m, m.return);
                break;
              case 1:
                Tr(m, m.return);
                var k = m.stateNode;
                if (typeof k.componentWillUnmount == "function") {
                  r = m, n = m.return;
                  try {
                    t = r, k.props = t.memoizedProps, k.state = t.memoizedState, k.componentWillUnmount();
                  } catch (p) {
                    he(r, n, p);
                  }
                }
                break;
              case 5:
                Tr(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  _c(g);
                  continue;
                }
            }
            y !== null ? (y.return = m, $ = y) : _c(g);
          }
          h = h.sibling;
        }
        e: for (h = null, g = e; ; ) {
          if (g.tag === 5) {
            if (h === null) {
              h = g;
              try {
                l = g.stateNode, c ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = Ff("display", i));
              } catch (p) {
                he(e, e.return, p);
              }
            }
          } else if (g.tag === 6) {
            if (h === null) try {
              g.stateNode.nodeValue = c ? "" : g.memoizedProps;
            } catch (p) {
              he(e, e.return, p);
            }
          } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
            g.child.return = g, g = g.child;
            continue;
          }
          if (g === e) break e;
          for (; g.sibling === null; ) {
            if (g.return === null || g.return === e) break e;
            h === g && (h = null), g = g.return;
          }
          h === g && (h = null), g.sibling.return = g.return, g = g.sibling;
        }
      }
      break;
    case 19:
      pt(t, e), _t(e), r & 4 && Mc(e);
      break;
    case 21:
      break;
    default:
      pt(
        t,
        e
      ), _t(e);
  }
}
function _t(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (oh(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(N(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (xl(l, ""), r.flags &= -33);
          var o = kc(e);
          ru(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = kc(e);
          nu(e, s, i);
          break;
        default:
          throw Error(N(161));
      }
    } catch (u) {
      he(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function xm(e, t, n) {
  $ = e, uh(e);
}
function uh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; $ !== null; ) {
    var l = $, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || so;
      if (!i) {
        var s = l.alternate, u = s !== null && s.memoizedState !== null || Ne;
        s = so;
        var c = Ne;
        if (so = i, (Ne = u) && !c) for ($ = l; $ !== null; ) i = $, u = i.child, i.tag === 22 && i.memoizedState !== null ? Cc(l) : u !== null ? (u.return = i, $ = u) : Cc(l);
        for (; o !== null; ) $ = o, uh(o), o = o.sibling;
        $ = l, so = s, Ne = c;
      }
      Ec(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, $ = o) : Ec(e);
  }
}
function Ec(e) {
  for (; $ !== null; ) {
    var t = $;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Ne || hi(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Ne) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : mt(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && uc(t, o, r);
            break;
          case 3:
            var i = t.updateQueue;
            if (i !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              uc(t, i, n);
            }
            break;
          case 5:
            var s = t.stateNode;
            if (n === null && t.flags & 4) {
              n = s;
              var u = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u.autoFocus && n.focus();
                  break;
                case "img":
                  u.src && (n.src = u.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var c = t.alternate;
              if (c !== null) {
                var h = c.memoizedState;
                if (h !== null) {
                  var g = h.dehydrated;
                  g !== null && El(g);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(N(163));
        }
        Ne || t.flags & 512 && tu(t);
      } catch (m) {
        he(t, t.return, m);
      }
    }
    if (t === e) {
      $ = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, $ = n;
      break;
    }
    $ = t.return;
  }
}
function _c(e) {
  for (; $ !== null; ) {
    var t = $;
    if (t === e) {
      $ = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, $ = n;
      break;
    }
    $ = t.return;
  }
}
function Cc(e) {
  for (; $ !== null; ) {
    var t = $;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            hi(4, t);
          } catch (u) {
            he(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              he(t, l, u);
            }
          }
          var o = t.return;
          try {
            tu(t);
          } catch (u) {
            he(t, o, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            tu(t);
          } catch (u) {
            he(t, i, u);
          }
      }
    } catch (u) {
      he(t, t.return, u);
    }
    if (t === e) {
      $ = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, $ = s;
      break;
    }
    $ = t.return;
  }
}
var Sm = Math.ceil, Jo = nn.ReactCurrentDispatcher, qu = nn.ReactCurrentOwner, at = nn.ReactCurrentBatchConfig, ne = 0, ke = null, ge = null, Ce = 0, Ze = 0, zr = Pn(0), xe = 0, jl = null, tr = 0, pi = 0, ea = 0, yl = null, We = null, ta = 0, Ur = 1 / 0, Vt = null, qo = !1, lu = null, Mn = null, uo = !1, yn = null, ei = 0, vl = 0, ou = null, zo = -1, Po = 0;
function De() {
  return ne & 6 ? me() : zo !== -1 ? zo : zo = me();
}
function En(e) {
  return e.mode & 1 ? ne & 2 && Ce !== 0 ? Ce & -Ce : lm.transition !== null ? (Po === 0 && (Po = Yf()), Po) : (e = re, e !== 0 || (e = window.event, e = e === void 0 ? 16 : qf(e.type)), e) : 1;
}
function wt(e, t, n, r) {
  if (50 < vl) throw vl = 0, ou = null, Error(N(185));
  Dl(e, n, r), (!(ne & 2) || e !== ke) && (e === ke && (!(ne & 2) && (pi |= n), xe === 4 && pn(e, Ce)), Qe(e, r), n === 1 && ne === 0 && !(t.mode & 1) && (Ur = me() + 500, ci && Nn()));
}
function Qe(e, t) {
  var n = e.callbackNode;
  l0(e, t);
  var r = Do(e, e === ke ? Ce : 0);
  if (r === 0) n !== null && ja(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && ja(n), t === 1) e.tag === 0 ? rm(Rc.bind(null, e)) : vd(Rc.bind(null, e)), q0(function() {
      !(ne & 6) && Nn();
    }), n = null;
    else {
      switch (Qf(r)) {
        case 1:
          n = Ru;
          break;
        case 4:
          n = Vf;
          break;
        case 16:
          n = Ao;
          break;
        case 536870912:
          n = bf;
          break;
        default:
          n = Ao;
      }
      n = gh(n, ah.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ah(e, t) {
  if (zo = -1, Po = 0, ne & 6) throw Error(N(327));
  var n = e.callbackNode;
  if (jr() && e.callbackNode !== n) return null;
  var r = Do(e, e === ke ? Ce : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = ti(e, r);
  else {
    t = r;
    var l = ne;
    ne |= 2;
    var o = fh();
    (ke !== e || Ce !== t) && (Vt = null, Ur = me() + 500, Gn(e, t));
    do
      try {
        Em();
        break;
      } catch (s) {
        ch(e, s);
      }
    while (!0);
    Hu(), Jo.current = o, ne = l, ge !== null ? t = 0 : (ke = null, Ce = 0, t = xe);
  }
  if (t !== 0) {
    if (t === 2 && (l = Ls(e), l !== 0 && (r = l, t = iu(e, l))), t === 1) throw n = jl, Gn(e, 0), pn(e, r), Qe(e, me()), n;
    if (t === 6) pn(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !km(l) && (t = ti(e, r), t === 2 && (o = Ls(e), o !== 0 && (r = o, t = iu(e, o))), t === 1)) throw n = jl, Gn(e, 0), pn(e, r), Qe(e, me()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(N(345));
        case 2:
          Bn(e, We, Vt);
          break;
        case 3:
          if (pn(e, r), (r & 130023424) === r && (t = ta + 500 - me(), 10 < t)) {
            if (Do(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              De(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Hs(Bn.bind(null, e, We, Vt), t);
            break;
          }
          Bn(e, We, Vt);
          break;
        case 4:
          if (pn(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - vt(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = me() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Sm(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Hs(Bn.bind(null, e, We, Vt), r);
            break;
          }
          Bn(e, We, Vt);
          break;
        case 5:
          Bn(e, We, Vt);
          break;
        default:
          throw Error(N(329));
      }
    }
  }
  return Qe(e, me()), e.callbackNode === n ? ah.bind(null, e) : null;
}
function iu(e, t) {
  var n = yl;
  return e.current.memoizedState.isDehydrated && (Gn(e, t).flags |= 256), e = ti(e, t), e !== 2 && (t = We, We = n, t !== null && su(t)), e;
}
function su(e) {
  We === null ? We = e : We.push.apply(We, e);
}
function km(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!xt(o(), l)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function pn(e, t) {
  for (t &= ~ea, t &= ~pi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - vt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Rc(e) {
  if (ne & 6) throw Error(N(327));
  jr();
  var t = Do(e, 0);
  if (!(t & 1)) return Qe(e, me()), null;
  var n = ti(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ls(e);
    r !== 0 && (t = r, n = iu(e, r));
  }
  if (n === 1) throw n = jl, Gn(e, 0), pn(e, t), Qe(e, me()), n;
  if (n === 6) throw Error(N(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Bn(e, We, Vt), Qe(e, me()), null;
}
function na(e, t) {
  var n = ne;
  ne |= 1;
  try {
    return e(t);
  } finally {
    ne = n, ne === 0 && (Ur = me() + 500, ci && Nn());
  }
}
function nr(e) {
  yn !== null && yn.tag === 0 && !(ne & 6) && jr();
  var t = ne;
  ne |= 1;
  var n = at.transition, r = re;
  try {
    if (at.transition = null, re = 1, e) return e();
  } finally {
    re = r, at.transition = n, ne = t, !(ne & 6) && Nn();
  }
}
function ra() {
  Ze = zr.current, se(zr);
}
function Gn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, J0(n)), ge !== null) for (n = ge.return; n !== null; ) {
    var r = n;
    switch (Du(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Uo();
        break;
      case 3:
        Hr(), se(be), se(Fe), Yu();
        break;
      case 5:
        bu(r);
        break;
      case 4:
        Hr();
        break;
      case 13:
        se(ae);
        break;
      case 19:
        se(ae);
        break;
      case 10:
        Bu(r.type._context);
        break;
      case 22:
      case 23:
        ra();
    }
    n = n.return;
  }
  if (ke = e, ge = e = _n(e.current, null), Ce = Ze = t, xe = 0, jl = null, ea = pi = tr = 0, We = yl = null, Qn !== null) {
    for (t = 0; t < Qn.length; t++) if (n = Qn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    Qn = null;
  }
  return e;
}
function ch(e, t) {
  do {
    var n = ge;
    try {
      if (Hu(), Co.current = Zo, Go) {
        for (var r = ce.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Go = !1;
      }
      if (er = 0, Se = we = ce = null, ml = !1, Ll = 0, qu.current = null, n === null || n.return === null) {
        xe = 1, jl = t, ge = null;
        break;
      }
      e: {
        var o = e, i = n.return, s = n, u = t;
        if (t = Ce, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var c = u, h = s, g = h.tag;
          if (!(h.mode & 1) && (g === 0 || g === 11 || g === 15)) {
            var m = h.alternate;
            m ? (h.updateQueue = m.updateQueue, h.memoizedState = m.memoizedState, h.lanes = m.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var y = pc(i);
          if (y !== null) {
            y.flags &= -257, mc(y, i, s, o, t), y.mode & 1 && hc(o, c, t), t = y, u = c;
            var k = t.updateQueue;
            if (k === null) {
              var p = /* @__PURE__ */ new Set();
              p.add(u), t.updateQueue = p;
            } else k.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              hc(o, c, t), la();
              break e;
            }
            u = Error(N(426));
          }
        } else if (ue && s.mode & 1) {
          var x = pc(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), mc(x, i, s, o, t), Ou(Br(u, s));
            break e;
          }
        }
        o = u = Br(u, s), xe !== 4 && (xe = 2), yl === null ? yl = [o] : yl.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var a = Qd(o, u, t);
              sc(o, a);
              break e;
            case 1:
              s = u;
              var d = o.type, f = o.stateNode;
              if (!(o.flags & 128) && (typeof d.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (Mn === null || !Mn.has(f)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var S = Xd(o, s, t);
                sc(o, S);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      hh(n);
    } catch (v) {
      t = v, ge === n && n !== null && (ge = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function fh() {
  var e = Jo.current;
  return Jo.current = Zo, e === null ? Zo : e;
}
function la() {
  (xe === 0 || xe === 3 || xe === 2) && (xe = 4), ke === null || !(tr & 268435455) && !(pi & 268435455) || pn(ke, Ce);
}
function ti(e, t) {
  var n = ne;
  ne |= 2;
  var r = fh();
  (ke !== e || Ce !== t) && (Vt = null, Gn(e, t));
  do
    try {
      Mm();
      break;
    } catch (l) {
      ch(e, l);
    }
  while (!0);
  if (Hu(), ne = n, Jo.current = r, ge !== null) throw Error(N(261));
  return ke = null, Ce = 0, xe;
}
function Mm() {
  for (; ge !== null; ) dh(ge);
}
function Em() {
  for (; ge !== null && !Kp(); ) dh(ge);
}
function dh(e) {
  var t = mh(e.alternate, e, Ze);
  e.memoizedProps = e.pendingProps, t === null ? hh(e) : ge = t, qu.current = null;
}
function hh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = ym(n, t), n !== null) {
        n.flags &= 32767, ge = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        xe = 6, ge = null;
        return;
      }
    } else if (n = gm(n, t, Ze), n !== null) {
      ge = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ge = t;
      return;
    }
    ge = t = e;
  } while (t !== null);
  xe === 0 && (xe = 5);
}
function Bn(e, t, n) {
  var r = re, l = at.transition;
  try {
    at.transition = null, re = 1, _m(e, t, n, r);
  } finally {
    at.transition = l, re = r;
  }
  return null;
}
function _m(e, t, n, r) {
  do
    jr();
  while (yn !== null);
  if (ne & 6) throw Error(N(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(N(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (o0(e, o), e === ke && (ge = ke = null, Ce = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || uo || (uo = !0, gh(Ao, function() {
    return jr(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = at.transition, at.transition = null;
    var i = re;
    re = 1;
    var s = ne;
    ne |= 4, qu.current = null, wm(e, n), sh(n, e), b0(Os), Oo = !!Ds, Os = Ds = null, e.current = n, xm(n), Gp(), ne = s, re = i, at.transition = o;
  } else e.current = n;
  if (uo && (uo = !1, yn = e, ei = l), o = e.pendingLanes, o === 0 && (Mn = null), qp(n.stateNode), Qe(e, me()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (qo) throw qo = !1, e = lu, lu = null, e;
  return ei & 1 && e.tag !== 0 && jr(), o = e.pendingLanes, o & 1 ? e === ou ? vl++ : (vl = 0, ou = e) : vl = 0, Nn(), null;
}
function jr() {
  if (yn !== null) {
    var e = Qf(ei), t = at.transition, n = re;
    try {
      if (at.transition = null, re = 16 > e ? 16 : e, yn === null) var r = !1;
      else {
        if (e = yn, yn = null, ei = 0, ne & 6) throw Error(N(331));
        var l = ne;
        for (ne |= 4, $ = e.current; $ !== null; ) {
          var o = $, i = o.child;
          if ($.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var c = s[u];
                for ($ = c; $ !== null; ) {
                  var h = $;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      gl(8, h, o);
                  }
                  var g = h.child;
                  if (g !== null) g.return = h, $ = g;
                  else for (; $ !== null; ) {
                    h = $;
                    var m = h.sibling, y = h.return;
                    if (lh(h), h === c) {
                      $ = null;
                      break;
                    }
                    if (m !== null) {
                      m.return = y, $ = m;
                      break;
                    }
                    $ = y;
                  }
                }
              }
              var k = o.alternate;
              if (k !== null) {
                var p = k.child;
                if (p !== null) {
                  k.child = null;
                  do {
                    var x = p.sibling;
                    p.sibling = null, p = x;
                  } while (p !== null);
                }
              }
              $ = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, $ = i;
          else e: for (; $ !== null; ) {
            if (o = $, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                gl(9, o, o.return);
            }
            var a = o.sibling;
            if (a !== null) {
              a.return = o.return, $ = a;
              break e;
            }
            $ = o.return;
          }
        }
        var d = e.current;
        for ($ = d; $ !== null; ) {
          i = $;
          var f = i.child;
          if (i.subtreeFlags & 2064 && f !== null) f.return = i, $ = f;
          else e: for (i = d; $ !== null; ) {
            if (s = $, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  hi(9, s);
              }
            } catch (v) {
              he(s, s.return, v);
            }
            if (s === i) {
              $ = null;
              break e;
            }
            var S = s.sibling;
            if (S !== null) {
              S.return = s.return, $ = S;
              break e;
            }
            $ = s.return;
          }
        }
        if (ne = l, Nn(), Nt && typeof Nt.onPostCommitFiberRoot == "function") try {
          Nt.onPostCommitFiberRoot(oi, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      re = n, at.transition = t;
    }
  }
  return !1;
}
function Tc(e, t, n) {
  t = Br(n, t), t = Qd(e, t, 1), e = kn(e, t, 1), t = De(), e !== null && (Dl(e, 1, t), Qe(e, t));
}
function he(e, t, n) {
  if (e.tag === 3) Tc(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Tc(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Mn === null || !Mn.has(r))) {
        e = Br(n, e), e = Xd(t, e, 1), t = kn(t, e, 1), e = De(), t !== null && (Dl(t, 1, e), Qe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Cm(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = De(), e.pingedLanes |= e.suspendedLanes & n, ke === e && (Ce & n) === n && (xe === 4 || xe === 3 && (Ce & 130023424) === Ce && 500 > me() - ta ? Gn(e, 0) : ea |= n), Qe(e, t);
}
function ph(e, t) {
  t === 0 && (e.mode & 1 ? (t = Jl, Jl <<= 1, !(Jl & 130023424) && (Jl = 4194304)) : t = 1);
  var n = De();
  e = en(e, t), e !== null && (Dl(e, t, n), Qe(e, n));
}
function Rm(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), ph(e, n);
}
function Tm(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(N(314));
  }
  r !== null && r.delete(t), ph(e, n);
}
var mh;
mh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || be.current) Ve = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ve = !1, mm(e, t, n);
    Ve = !!(e.flags & 131072);
  }
  else Ve = !1, ue && t.flags & 1048576 && wd(t, bo, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      To(e, t), e = t.pendingProps;
      var l = Dr(t, Fe.current);
      Ir(t, n), l = Xu(null, t, r, e, l, n);
      var o = Ku();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ye(r) ? (o = !0, Wo(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Wu(t), l.updater = di, t.stateNode = l, l._reactInternals = t, Qs(t, r, e, n), t = Gs(null, t, r, !0, o, n)) : (t.tag = 0, ue && o && Au(t), Ae(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (To(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Pm(r), e = mt(r, e), l) {
          case 0:
            t = Ks(null, t, r, e, n);
            break e;
          case 1:
            t = vc(null, t, r, e, n);
            break e;
          case 11:
            t = gc(null, t, r, e, n);
            break e;
          case 14:
            t = yc(null, t, r, mt(r.type, e), n);
            break e;
        }
        throw Error(N(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), Ks(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), vc(e, t, r, l, n);
    case 3:
      e: {
        if (Jd(t), e === null) throw Error(N(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, _d(e, t), Xo(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Br(Error(N(423)), t), t = wc(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Br(Error(N(424)), t), t = wc(e, t, r, n, l);
          break e;
        } else for (Je = Sn(t.stateNode.containerInfo.firstChild), et = t, ue = !0, yt = null, n = Md(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Or(), r === l) {
            t = tn(e, t, n);
            break e;
          }
          Ae(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Cd(t), e === null && Vs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, $s(r, l) ? i = null : o !== null && $s(r, o) && (t.flags |= 32), Zd(e, t), Ae(e, t, i, n), t.child;
    case 6:
      return e === null && Vs(t), null;
    case 13:
      return qd(e, t, n);
    case 4:
      return Vu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = $r(t, null, r, n) : Ae(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), gc(e, t, r, l, n);
    case 7:
      return Ae(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ae(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ae(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, oe(Yo, r._currentValue), r._currentValue = i, o !== null) if (xt(o.value, i)) {
          if (o.children === l.children && !be.current) {
            t = tn(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var s = o.dependencies;
          if (s !== null) {
            i = o.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (o.tag === 1) {
                  u = Zt(-1, n & -n), u.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var h = c.pending;
                    h === null ? u.next = u : (u.next = h.next, h.next = u), c.pending = u;
                  }
                }
                o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), bs(
                  o.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              u = u.next;
            }
          } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (i = o.return, i === null) throw Error(N(341));
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), bs(i, n, t), i = o.sibling;
          } else i = o.child;
          if (i !== null) i.return = o;
          else for (i = o; i !== null; ) {
            if (i === t) {
              i = null;
              break;
            }
            if (o = i.sibling, o !== null) {
              o.return = i.return, i = o;
              break;
            }
            i = i.return;
          }
          o = i;
        }
        Ae(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, Ir(t, n), l = ct(l), r = r(l), t.flags |= 1, Ae(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = mt(r, t.pendingProps), l = mt(r.type, l), yc(e, t, r, l, n);
    case 15:
      return Kd(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), To(e, t), t.tag = 1, Ye(r) ? (e = !0, Wo(t)) : e = !1, Ir(t, n), Yd(t, r, l), Qs(t, r, l, n), Gs(null, t, r, !0, e, n);
    case 19:
      return eh(e, t, n);
    case 22:
      return Gd(e, t, n);
  }
  throw Error(N(156, t.tag));
};
function gh(e, t) {
  return Wf(e, t);
}
function zm(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function ut(e, t, n, r) {
  return new zm(e, t, n, r);
}
function oa(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Pm(e) {
  if (typeof e == "function") return oa(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Eu) return 11;
    if (e === _u) return 14;
  }
  return 2;
}
function _n(e, t) {
  var n = e.alternate;
  return n === null ? (n = ut(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function No(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") oa(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case wr:
      return Zn(n.children, l, o, t);
    case Mu:
      i = 8, l |= 8;
      break;
    case ys:
      return e = ut(12, n, t, l | 2), e.elementType = ys, e.lanes = o, e;
    case vs:
      return e = ut(13, n, t, l), e.elementType = vs, e.lanes = o, e;
    case ws:
      return e = ut(19, n, t, l), e.elementType = ws, e.lanes = o, e;
    case Cf:
      return mi(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Ef:
          i = 10;
          break e;
        case _f:
          i = 9;
          break e;
        case Eu:
          i = 11;
          break e;
        case _u:
          i = 14;
          break e;
        case cn:
          i = 16, r = null;
          break e;
      }
      throw Error(N(130, e == null ? e : typeof e, ""));
  }
  return t = ut(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Zn(e, t, n, r) {
  return e = ut(7, e, r, t), e.lanes = n, e;
}
function mi(e, t, n, r) {
  return e = ut(22, e, r, t), e.elementType = Cf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Qi(e, t, n) {
  return e = ut(6, e, null, t), e.lanes = n, e;
}
function Xi(e, t, n) {
  return t = ut(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Nm(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ti(0), this.expirationTimes = Ti(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ti(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function ia(e, t, n, r, l, o, i, s, u) {
  return e = new Nm(e, t, n, s, u), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = ut(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Wu(o), e;
}
function Lm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: vr, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function yh(e) {
  if (!e) return Tn;
  e = e._reactInternals;
  e: {
    if (or(e) !== e || e.tag !== 1) throw Error(N(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ye(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(N(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ye(n)) return yd(e, n, t);
  }
  return t;
}
function vh(e, t, n, r, l, o, i, s, u) {
  return e = ia(n, r, !0, e, l, o, i, s, u), e.context = yh(null), n = e.current, r = De(), l = En(n), o = Zt(r, l), o.callback = t ?? null, kn(n, o, l), e.current.lanes = l, Dl(e, l, r), Qe(e, r), e;
}
function gi(e, t, n, r) {
  var l = t.current, o = De(), i = En(l);
  return n = yh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Zt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = kn(l, t, i), e !== null && (wt(e, l, i, o), _o(e, l, i)), i;
}
function ni(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function zc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function sa(e, t) {
  zc(e, t), (e = e.alternate) && zc(e, t);
}
function Fm() {
  return null;
}
var wh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function ua(e) {
  this._internalRoot = e;
}
yi.prototype.render = ua.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(N(409));
  gi(e, t, null, null);
};
yi.prototype.unmount = ua.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    nr(function() {
      gi(null, e, null, null);
    }), t[qt] = null;
  }
};
function yi(e) {
  this._internalRoot = e;
}
yi.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Gf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < hn.length && t !== 0 && t < hn[n].priority; n++) ;
    hn.splice(n, 0, e), n === 0 && Jf(e);
  }
};
function aa(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function vi(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Pc() {
}
function Im(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = ni(i);
        o.call(c);
      };
    }
    var i = vh(t, r, e, 0, null, !1, !1, "", Pc);
    return e._reactRootContainer = i, e[qt] = i.current, Rl(e.nodeType === 8 ? e.parentNode : e), nr(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var c = ni(u);
      s.call(c);
    };
  }
  var u = ia(e, 0, !1, null, null, !1, !1, "", Pc);
  return e._reactRootContainer = u, e[qt] = u.current, Rl(e.nodeType === 8 ? e.parentNode : e), nr(function() {
    gi(t, u, n, r);
  }), u;
}
function wi(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var s = l;
      l = function() {
        var u = ni(i);
        s.call(u);
      };
    }
    gi(t, i, e, l);
  } else i = Im(n, t, e, l, r);
  return ni(i);
}
Xf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = ul(t.pendingLanes);
        n !== 0 && (Tu(t, n | 1), Qe(t, me()), !(ne & 6) && (Ur = me() + 500, Nn()));
      }
      break;
    case 13:
      nr(function() {
        var r = en(e, 1);
        if (r !== null) {
          var l = De();
          wt(r, e, 1, l);
        }
      }), sa(e, 1);
  }
};
zu = function(e) {
  if (e.tag === 13) {
    var t = en(e, 134217728);
    if (t !== null) {
      var n = De();
      wt(t, e, 134217728, n);
    }
    sa(e, 134217728);
  }
};
Kf = function(e) {
  if (e.tag === 13) {
    var t = En(e), n = en(e, t);
    if (n !== null) {
      var r = De();
      wt(n, e, t, r);
    }
    sa(e, t);
  }
};
Gf = function() {
  return re;
};
Zf = function(e, t) {
  var n = re;
  try {
    return re = e, t();
  } finally {
    re = n;
  }
};
zs = function(e, t, n) {
  switch (t) {
    case "input":
      if (ks(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = ai(r);
            if (!l) throw Error(N(90));
            Tf(r), ks(r, l);
          }
        }
      }
      break;
    case "textarea":
      Pf(e, n);
      break;
    case "select":
      t = n.value, t != null && Pr(e, !!n.multiple, t, !1);
  }
};
Df = na;
Of = nr;
var jm = { usingClientEntryPoint: !1, Events: [$l, Mr, ai, jf, Af, na] }, ll = { findFiberByHostInstance: Yn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Am = { bundleType: ll.bundleType, version: ll.version, rendererPackageName: ll.rendererPackageName, rendererConfig: ll.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: nn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Bf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: ll.findFiberByHostInstance || Fm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ao = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ao.isDisabled && ao.supportsFiber) try {
    oi = ao.inject(Am), Nt = ao;
  } catch {
  }
}
nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jm;
nt.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!aa(t)) throw Error(N(200));
  return Lm(e, t, null, n);
};
nt.createRoot = function(e, t) {
  if (!aa(e)) throw Error(N(299));
  var n = !1, r = "", l = wh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ia(e, 1, !1, null, null, n, !1, r, l), e[qt] = t.current, Rl(e.nodeType === 8 ? e.parentNode : e), new ua(t);
};
nt.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(N(188)) : (e = Object.keys(e).join(","), Error(N(268, e)));
  return e = Bf(t), e = e === null ? null : e.stateNode, e;
};
nt.flushSync = function(e) {
  return nr(e);
};
nt.hydrate = function(e, t, n) {
  if (!vi(t)) throw Error(N(200));
  return wi(null, e, t, !0, n);
};
nt.hydrateRoot = function(e, t, n) {
  if (!aa(e)) throw Error(N(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = wh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = vh(t, null, e, 1, n ?? null, l, !1, o, i), e[qt] = t.current, Rl(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new yi(t);
};
nt.render = function(e, t, n) {
  if (!vi(t)) throw Error(N(200));
  return wi(null, e, t, !1, n);
};
nt.unmountComponentAtNode = function(e) {
  if (!vi(e)) throw Error(N(40));
  return e._reactRootContainer ? (nr(function() {
    wi(null, null, e, !1, function() {
      e._reactRootContainer = null, e[qt] = null;
    });
  }), !0) : !1;
};
nt.unstable_batchedUpdates = na;
nt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!vi(n)) throw Error(N(200));
  if (e == null || e._reactInternals === void 0) throw Error(N(38));
  return wi(e, t, n, !1, r);
};
nt.version = "18.3.1-next-f1338f8080-20240426";
function xh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xh);
    } catch (e) {
      console.error(e);
    }
}
xh(), xf.exports = nt;
var Dm = xf.exports, Sh, Nc = Dm;
Sh = Nc.createRoot, Nc.hydrateRoot;
function Om(e) {
  try {
    const t = localStorage.getItem(e);
    if (t === "dark" || t === "light") return t;
  } catch {
  }
  return "host";
}
function $m(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function Ki() {
  try {
    const e = document.documentElement;
    if (e.classList.contains("dark")) return !0;
    const t = getComputedStyle(e).colorScheme || "";
    return !!/dark/i.test(t);
  } catch {
    return !0;
  }
}
function Hm(e) {
  try {
    const t = new MutationObserver(e);
    return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }), () => t.disconnect();
  } catch {
    return () => {
    };
  }
}
function Bm(e) {
  return e === "host" ? "dark" : e === "dark" ? "light" : "host";
}
const Um = "invert(1) hue-rotate(180deg)";
function co(e) {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    return !e || e.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
const Gi = window.__TSP_EXT__;
function Wm(e) {
  const t = String(e.symbol || ""), n = typeof e.change_pct == "number" && Number.isFinite(e.change_pct) ? e.change_pct : null, r = typeof e.float_market_cap == "number" && e.float_market_cap > 0 ? e.float_market_cap : typeof e.market_cap == "number" && e.market_cap > 0 ? e.market_cap : null, l = typeof e.market_cap == "number" && e.market_cap > 0 ? e.market_cap : null;
  return {
    symbol: t,
    bare: t.split(".")[0] || t,
    name: String(e.name || t),
    pct: n == null ? null : n * 100,
    price: typeof e.close == "number" && Number.isFinite(e.close) ? e.close : 0,
    amount: typeof e.amount == "number" && Number.isFinite(e.amount) ? e.amount : 0,
    turnover: typeof e.turnover_rate == "number" && Number.isFinite(e.turnover_rate) ? e.turnover_rate : null,
    cap: r,
    capTotal: l,
    limitUps: typeof e.consecutive_limit_ups == "number" ? e.consecutive_limit_ups : 0,
    industry: null,
    industry1: null,
    industry2: null
  };
}
async function Lc(e) {
  const t = await e.marketSnapshot(), r = ((t == null ? void 0 : t.rows) || []).map(Wm).filter((l) => l.pct != null || l.amount > 0);
  return { asOf: (t == null ? void 0 : t.as_of) ?? null, stocks: r };
}
const Vm = /行业|industry|sector/i, bm = /概念|concept|theme/i, Ym = {
  industry: "ext_hy_ths",
  concept: "ext_gn_ths"
};
function Fc(e, t) {
  if (!Array.isArray(e)) return null;
  const n = t === "industry" ? Vm : bm, r = e.map((l) => {
    var i;
    const o = (i = l.fields) == null ? void 0 : i.find((s) => n.test(`${s.name} ${s.label}`));
    return o ? { id: l.id, field: o.name, label: l.label || l.id } : null;
  }).filter((l) => l != null);
  return r.length === 0 ? null : r.find((l) => l.id === Ym[t]) || r[0];
}
const Qm = /[、,，;；|/\s]+/;
async function Xm(e, t) {
  const n = /* @__PURE__ */ new Map(), r = await e.extDataRows(t.id, { limit: 2e4 }), l = (r == null ? void 0 : r.rows) || [];
  for (const o of l) {
    const i = o[t.field];
    if (i == null) continue;
    const s = String(i).split(Qm).map((u) => u.trim()).find(Boolean);
    if (s)
      for (const u of Km(o))
        n.set(u, s);
  }
  return n;
}
function Km(e) {
  const t = [];
  for (const n of ["symbol", "code", "股票代码", "代码"]) {
    const r = e[n];
    if (r == null) continue;
    const l = String(r).trim().toUpperCase();
    l && (t.push(l), l.includes(".") && t.push(l.split(".")[0]));
  }
  return t;
}
const Gm = /[-－—–]/;
function Zm(e, t, n) {
  return t ? e.map((r) => {
    const l = t.get(r.symbol) || t.get(r.bare) || null;
    let o = null, i = null;
    if (l) {
      const s = n === "industry" ? Gm.exec(l) : null;
      s && s.index > 0 ? (o = l.slice(0, s.index), i = l.slice(s.index + 1)) : (o = l, i = l);
    }
    return l === r.industry && o === r.industry1 && i === r.industry2 ? r : { ...r, industry: l, industry1: o, industry2: i };
  }) : e;
}
const Ic = 1e3, uu = /* @__PURE__ */ new Map();
async function Jm(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let r = 0; r < t.length; r += Ic) {
    const l = t.slice(r, r + Ic);
    try {
      const o = await e.instrumentNames(l), i = (o == null ? void 0 : o.names) || {};
      for (const [s, u] of Object.entries(i)) {
        const c = String(u || "").trim();
        c && (n.set(s, c), uu.set(s, c));
      }
    } catch {
    }
  }
  return n;
}
function qm(e) {
  return uu.size === 0 ? e : e.map((t) => {
    const n = uu.get(t.symbol);
    return n && n !== t.name ? { ...t, name: n } : t;
  });
}
function eg(e, t) {
  return e.map((n) => {
    const r = t.get(n.symbol);
    return r && r !== n.name ? { ...n, name: r } : n;
  });
}
async function jc(e) {
  try {
    return await e.overviewMarket() ?? null;
  } catch {
    return null;
  }
}
async function tg(e) {
  try {
    const [t, n] = await Promise.all([e.watchlistGroups(), e.watchlistList()]), r = (t == null ? void 0 : t.groups) || [], l = (n == null ? void 0 : n.symbols) || [], o = /* @__PURE__ */ new Map();
    for (const i of l) {
      const s = String(i.symbol || "").toUpperCase();
      if (!s) continue;
      const u = i.group_id || "__ungrouped__";
      let c = o.get(u);
      c || (c = /* @__PURE__ */ new Set(), o.set(u, c)), c.add(s);
    }
    return o.size === 0 ? null : { groups: r.filter((i) => o.has(i.id)), sets: o };
  } catch {
    return null;
  }
}
const Ac = 400;
async function ng(e, t, n, r, l) {
  const o = /* @__PURE__ */ new Map();
  let i = 0, s = 0, u = 0;
  const c = [];
  for (let m = 0; m < t.length; m += Ac) c.push(t.slice(m, m + Ac));
  let h = 0;
  const g = async () => {
    var m, y;
    for (; h < c.length; ) {
      if (l != null && l()) return;
      const k = c[h++];
      try {
        const p = await e.klineDailyBatch(k, n), x = (p == null ? void 0 : p.data) || {};
        for (const [a, d] of Object.entries(x)) {
          if (!Array.isArray(d) || d.length < 2) continue;
          d.length > s && (s = d.length);
          const f = Number((m = d[0]) == null ? void 0 : m.close), S = Number((y = d[d.length - 1]) == null ? void 0 : y.close);
          Number.isFinite(f) && Number.isFinite(S) && f > 0 && o.set(a, (S / f - 1) * 100);
        }
      } catch {
        i += 1;
      }
      u += k.length, r == null || r(u, t.length);
    }
  };
  return await Promise.all([g(), g(), g()]), l != null && l() ? { map: o, failedChunks: -1, observedBars: s } : { map: o, failedChunks: i, observedBars: s };
}
function pr(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 695 || n >= 775 && n <= 905;
}
function rg(e, t) {
  let n = null;
  try {
    n = new EventSource("/api/intraday/stream");
  } catch {
    return t(!1), { close: () => {
    } };
  }
  return n.onopen = () => t(!0), n.addEventListener("quotes_updated", () => {
    t(!0), e();
  }), n.onerror = () => {
    n && n.readyState === n.CLOSED && t(!1);
  }, {
    close: () => {
      n == null || n.close(), n = null;
    }
  };
}
function lg(e, t, n) {
  var o;
  if (t === "all") return !0;
  if (t.startsWith("wl:")) {
    const i = t.slice(3);
    if (!n) return !1;
    if (i === "__all__") {
      for (const s of n.sets.values())
        if (s.has(e)) return !0;
      return !1;
    }
    return ((o = n.sets.get(i)) == null ? void 0 : o.has(e)) ?? !1;
  }
  const r = e.split(".")[0] || e, l = r.slice(0, 3);
  switch (t) {
    case "sh":
      return r.startsWith("6");
    case "sz":
      return r.startsWith("0") || r.startsWith("3");
    case "main":
      return ["600", "601", "603", "605"].includes(l) || ["000", "001", "002", "003"].includes(l);
    case "gem":
      return ["300", "301", "302"].includes(l);
    case "star":
      return ["688", "689"].includes(l);
    case "bse":
      return r.startsWith("8") || r.startsWith("4") || r.startsWith("92");
    default:
      return !0;
  }
}
const og = [
  { key: "all", label: "全部A股" },
  { key: "sh", label: "沪市" },
  { key: "sz", label: "深市" },
  { key: "main", label: "沪深主板" },
  { key: "gem", label: "创业板" },
  { key: "star", label: "科创板" },
  { key: "bse", label: "北交所" }
];
function au(e) {
  let t = 0;
  for (const n of e) t += n.value;
  return t;
}
function ig(e) {
  return [...e].filter((t) => t.value > 0).sort((t, n) => n.value - t.value);
}
function sg(e) {
  if (e.length <= 1) return e.length;
  const t = au(e) / 2;
  let n = 0, r = 1, l = Number.POSITIVE_INFINITY;
  for (let o = 1; o < e.length; o += 1) {
    n += e[o - 1].value;
    const i = Math.abs(t - n);
    i < l && (l = i, r = o);
  }
  return r;
}
function ug(e, t) {
  if (e.width >= e.height) {
    const l = e.width * t;
    return {
      first: { x: e.x, y: e.y, width: l, height: e.height },
      second: {
        x: e.x + l,
        y: e.y,
        width: Math.max(0, e.width - l),
        height: e.height
      }
    };
  }
  const r = e.height * t;
  return {
    first: { x: e.x, y: e.y, width: e.width, height: r },
    second: {
      x: e.x,
      y: e.y + r,
      width: e.width,
      height: Math.max(0, e.height - r)
    }
  };
}
function Zi(e, t) {
  const n = Math.min(t / 2, e.width / 4, e.height / 4);
  return {
    ...e,
    x: e.x + n,
    y: e.y + n,
    width: e.width - n * 2,
    height: e.height - n * 2
  };
}
function fo(e, t, n, r, l, o = 0) {
  const i = ig(e);
  function s(u, c) {
    if (u.length === 0 || c.width <= 0 || c.height <= 0) return [];
    if (c.width <= 2 || c.height <= 2)
      return u.map(
        (a, d) => Zi(
          {
            item: a.item,
            x: c.x,
            y: c.y + c.height / u.length * d,
            width: c.width,
            height: c.height / u.length
          },
          o
        )
      );
    if (u.length === 1)
      return [
        Zi(
          { item: u[0].item, x: c.x, y: c.y, width: c.width, height: c.height },
          o
        )
      ];
    const h = sg(u), g = u.slice(0, h), m = u.slice(h);
    if (g.length === 0 || m.length === 0)
      return u.map(
        (a, d) => Zi(
          {
            item: a.item,
            x: c.x,
            y: c.y + c.height / u.length * d,
            width: c.width,
            height: c.height / u.length
          },
          o
        )
      );
    const y = au(u), k = au(g) / y, { first: p, second: x } = ug(c, k);
    return [...s(g, p), ...s(m, x)];
  }
  return s(i, { x: t, y: n, width: r, height: l });
}
function ag(e, t, n = "全部") {
  const r = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const o of e) {
    const i = o.industry1 || n, s = o.industry2 || i, u = o.industry || i;
    o._v = t(o);
    let c = r.get(i);
    c || (c = { name: i, subs: [], value: 0, nest: !1 }, r.set(i, c), l.set(i, /* @__PURE__ */ new Map())), c.value += o._v;
    const h = l.get(i);
    let g = h.get(u);
    g || (g = { name: s, full: u, stocks: [], value: 0 }, h.set(u, g), c.subs.push(g)), g.stocks.push(o), g.value += o._v;
  }
  for (const o of r.values())
    o.subs.sort((i, s) => s.value - i.value), o.nest = o.subs.length > 1;
  return [...r.values()].sort((o, i) => i.value - o.value);
}
const cu = [
  {
    id: "classic",
    name: "经典",
    stops: {
      flat: [72, 79, 92],
      positiveSoft: [140, 72, 76],
      positiveStrong: [255, 30, 34],
      negativeSoft: [40, 126, 76],
      negativeStrong: [26, 214, 66]
    }
  },
  {
    id: "soft",
    name: "柔和",
    stops: {
      flat: [78, 86, 98],
      positiveSoft: [148, 78, 82],
      positiveStrong: [234, 44, 48],
      negativeSoft: [48, 128, 92],
      negativeStrong: [36, 190, 154]
    }
  },
  {
    id: "muted",
    name: "低饱和",
    stops: {
      flat: [84, 90, 100],
      positiveSoft: [138, 96, 98],
      positiveStrong: [188, 92, 96],
      negativeSoft: [72, 118, 108],
      negativeStrong: [68, 148, 128]
    }
  },
  {
    id: "high-contrast",
    name: "高对比",
    stops: {
      flat: [64, 70, 82],
      positiveSoft: [160, 48, 52],
      positiveStrong: [255, 56, 48],
      negativeSoft: [24, 140, 96],
      negativeStrong: [16, 220, 140]
    }
  }
], Wr = 0.1;
function cg(e, t, n) {
  return [
    Math.round(e[0] + (t[0] - e[0]) * n),
    Math.round(e[1] + (t[1] - e[1]) * n),
    Math.round(e[2] + (t[2] - e[2]) * n)
  ];
}
function fg(e) {
  return `rgb(${e[0]}, ${e[1]}, ${e[2]})`;
}
function dg(e) {
  return cu.find((t) => t.id === e) || cu[0];
}
function kh(e, t, n) {
  const r = t ?? 0;
  if (Math.abs(r) < Wr) return e.stops.flat;
  const l = Math.min(1, Math.max(0, Math.abs(r) / 10)), o = Math.pow(l, 0.82), i = r > 0, s = n ? i : !i, u = s ? e.stops.positiveSoft : e.stops.negativeSoft, c = s ? e.stops.positiveStrong : e.stops.negativeStrong;
  return cg(u, c, o);
}
function Mh(e, t, n) {
  return fg(kh(e, t, n));
}
function hg(e, t) {
  return `linear-gradient(90deg, ${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((l) => {
    const o = (l + 4) / 8 * 100;
    return `${Mh(e, l, t)} ${o.toFixed(1)}%`;
  }).join(", ")})`;
}
let Dc = "", Ji = /* @__PURE__ */ new Map();
function pg(e, t) {
  const n = `${e.id}|${t ? 1 : 0}`;
  return n !== Dc && (Dc = n, Ji = /* @__PURE__ */ new Map()), (r) => {
    const l = r == null ? 0 : Math.round(r * 4);
    let o = Ji.get(l);
    return o === void 0 && (o = Mh(e, l / 4, t), Ji.set(l, o)), o;
  };
}
function Un(e, t) {
  return e == null || Math.abs(e) < Wr ? "rgba(148, 163, 184, 1)" : (t ? e > 0 : e < 0) ? "#f87171" : "#34d399";
}
function Oc(e) {
  let t = 0, n = 0, r = 0, l = 0;
  for (const o of e)
    o.pct != null && (o.pct > Wr ? t += 1 : o.pct < -Wr && (n += 1), r += o.pct * o._v, l += o._v);
  return { pct: l > 0 ? r / l : null, up: t, down: n };
}
function mg(e, t, n, r) {
  const l = [], o = [], i = [];
  if (t <= 0 || n <= 0 || e.length === 0)
    return { stockRects: l, boardRects: o, subRects: i };
  const s = fo(
    e.map((u) => ({ item: u, value: u.value })),
    0,
    0,
    t,
    n,
    r ? 6 : 3
  );
  for (const u of s) {
    const c = u.item, h = [];
    for (const d of c.subs) h.push(...d.stocks);
    const g = Oc(h);
    let m = u.width < 22 || u.height < 14 ? 0 : Math.max(6, Math.min(26, Math.round(Math.min(Math.max(u.height * 0.3, 6), 26)))), y = r ? u.width > 110 && u.height > 90 ? 3 : 2 : 0, k = u.x + y, p = u.y + m + y, x = Math.max(0, u.width - y * 2), a = Math.max(0, u.height - m - y * 2);
    if ((x <= 2 || a <= 2) && (y = 0, m > 0 && u.height - m > 2 ? (p = u.y + m, x = u.width, a = u.height - m) : (m = 0, p = u.y, x = u.width, a = u.height)), o.push({
      name: c.name,
      x: u.x,
      y: u.y,
      width: u.width,
      height: u.height,
      titleHeight: m,
      pct: g.pct,
      up: g.up,
      down: g.down,
      count: h.length,
      headerAlpha: c.nest ? 0.35 : 0.62
    }), !(x <= 2 || a <= 2))
      if (c.nest) {
        const d = fo(
          c.subs.map((f) => ({ item: f, value: f.value })),
          k,
          p,
          x,
          a,
          r ? u.width > 96 && u.height > 72 ? 2 : 1 : 0
        );
        for (const f of d) {
          const S = f.item, v = Oc(S.stocks);
          let C = f.width < 18 || f.height < 12 ? 0 : Math.max(6, Math.min(20, Math.round(Math.min(Math.max(f.height * 0.3, 6), 20)))), R = r ? f.width > 82 && f.height > 56 ? 2 : 1 : 0, w = f.x + R, z = f.y + C + R, T = Math.max(0, f.width - R * 2), F = Math.max(0, f.height - C - R * 2);
          if ((T <= 2 || F <= 2) && (R = 0, C > 0 && f.height - C > 2 ? (z = f.y + C, T = f.width, F = f.height - C) : (C = 0, z = f.y, T = f.width, F = f.height)), i.push({
            name: S.name,
            full: S.full,
            boardName: c.name,
            x: f.x,
            y: f.y,
            width: f.width,
            height: f.height,
            titleHeight: C,
            pct: v.pct,
            up: v.up,
            down: v.down,
            count: S.stocks.length
          }), T <= 2 || F <= 2) continue;
          const b = fo(
            S.stocks.map((V) => ({ item: V, value: V._v })),
            w,
            z,
            T,
            F,
            r ? f.width > 56 && f.height > 38 ? 1 : 0.5 : 0
          );
          for (const V of b)
            l.push({
              stock: V.item,
              boardName: c.name,
              subName: S.name,
              x: V.x,
              y: V.y,
              width: V.width,
              height: V.height
            });
        }
      } else {
        const d = fo(
          c.subs[0].stocks.map((f) => ({ item: f, value: f._v })),
          k,
          p,
          x,
          a,
          r ? 1.5 : 0
        );
        for (const f of d)
          l.push({
            stock: f.item,
            boardName: c.name,
            subName: null,
            x: f.x,
            y: f.y,
            width: f.width,
            height: f.height
          });
      }
  }
  return { stockRects: l, boardRects: o, subRects: i };
}
function Ft(e, t) {
  return `${e} ${t}px -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif`;
}
function qe(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
const ho = /* @__PURE__ */ new Map(), $c = 100, gg = 12e3;
function Le(e, t, n, r) {
  const l = n + " " + t;
  let o = ho.get(l);
  return o === void 0 && (e.font = Ft(n, $c), o = e.measureText(t).width / $c, ho.size >= gg && ho.clear(), ho.set(l, o)), o * r;
}
function bn(e, t, n, r, l) {
  if (!t) return "";
  if (Le(e, t, r, l) <= n) return t;
  let o = t;
  for (; o.length > 1; ) {
    o = o.slice(0, -1);
    const i = `${o}…`;
    if (Le(e, i, r, l) <= n) return i;
  }
  return "";
}
function Hc(e, t, n, r, l, o, i, s) {
  e.save(), e.beginPath(), e.rect(l, o, i, s), e.clip(), e.fillText(t, n, r), e.restore();
}
function Bc(e, t, n, r, l, o) {
  let i = r;
  for (; i > l && Le(e, t, n, i) > o; ) i -= 1;
  return i;
}
function Eh(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e12 ? `${(e / 1e12).toFixed(2)}万亿` : t >= 1e8 ? `${(e / 1e8).toFixed(t >= 1e10 ? 0 : 2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function fu(e) {
  return e == null || !Number.isFinite(e) || e <= 0 ? "—" : `${(e / 1e8).toFixed(0)}亿`;
}
function Qr(e, t = 2) {
  return e == null || !Number.isFinite(e) ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(t)}%`;
}
function _h(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 1e3 ? e.toFixed(1) : e.toFixed(2);
}
function yg(e) {
  const t = new Date(e), n = String(t.getHours()).padStart(2, "0"), r = String(t.getMinutes()).padStart(2, "0"), l = String(t.getSeconds()).padStart(2, "0");
  return `${n}:${r}:${l}`;
}
function po(e, t, n, r, l) {
  const o = Math.min(0, e - e * n), i = Math.min(0, t - t * n);
  return {
    x: qe(r, o, 0),
    y: qe(l, i, 0),
    scale: n
  };
}
const dn = "rgba(247, 250, 252, 0.96)", Ch = "rgba(0, 0, 0, 0.42)", Rh = { fill: "rgba(174, 205, 240, 0.94)", stroke: "rgba(255, 255, 255, 0.45)", shadow: "rgba(0, 0, 0, 0.4)" }, Th = { fill: "rgba(13, 17, 23, 0.74)", stroke: "rgba(247, 250, 252, 0.3)", shadow: "rgba(0, 0, 0, 0.45)" }, vg = { items: [], shadow: 0 }, zh = { pill: null, name: null, change: null, trend: null };
function Ph(e, t, n, r) {
  const l = t.stock, o = t.width * n, i = t.height * n, s = 1 / n, u = o > 110 ? 5 : o > 54 ? 3 : 2, c = i > 56 ? 4.5 : i > 26 ? 3 : 2, h = u * s, g = c * s, m = Math.max(0, t.width - h * 2), y = Math.max(0, t.height - h * 2);
  if (o < 16 || i < 8 || m <= 2 || y <= 2) return vg;
  const k = o >= 108 && i >= 58, p = o >= 28 && i >= 20, x = o >= 24 && i >= 10, a = r ? 800 : 700, d = t.x + t.width / 2, f = Qr(l.pct), S = [];
  if (k) {
    const v = Math.max(1, l.name.length), C = (o - u * 2) / v * 1.6, R = qe(Math.floor(Math.min(Math.min(o, i) * 0.26, C)), 12, 30) * s, w = Bc(e, l.name, a, R, Math.max(9 * s, R * 0.6), m), z = bn(e, l.name, m, a, w);
    let T = `${_h(l.price)}  ${f}`, F = Math.min(qe(Math.floor(Math.min(o, i) * 0.19), 11, 23) * s, w * 1.08);
    Le(e, T, 650, F) > m && (F = Bc(e, T, 650, F, 9 * s, m), T = bn(e, T, m, 650, F));
    const b = t.y + t.height / 2;
    S.push(
      { text: z, weight: a, size: w, x: d, y: b - F * 0.85, align: "center", fill: dn },
      { text: T, weight: 650, size: F, x: d, y: b + F * 0.9, align: "center", fill: dn }
    );
  } else if (p) {
    const v = Math.max(1, l.name.length), C = (o - u * 2) / v, R = qe(Math.floor(Math.min(i * 0.34, C)), 7, 17) * s, w = bn(e, l.name, m, a, R);
    if (i >= 34) {
      S.push({ text: w, weight: a, size: R, x: d, y: t.y + g + R * 0.7, align: "center", fill: dn });
      const z = Math.max(7 * s, Math.min(R * 0.82, m / 5.5));
      S.push({ text: bn(e, f, m, 650, z), weight: 650, size: z, x: d, y: t.y + t.height - g - z * 0.65, align: "center", fill: dn });
    } else
      S.push({ text: w, weight: a, size: R, x: d, y: t.y + t.height / 2, align: "center", fill: dn });
  } else if (x) {
    const v = Math.max(1, l.name.length), C = qe(Math.floor(Math.min(i * 0.62, (o - u * 2) / v)), 7, 13) * s;
    S.push({ text: bn(e, l.name, m, a, C), weight: a, size: C, x: d, y: t.y + t.height / 2, align: "center", fill: dn });
  }
  return { items: S, shadow: (i < 14 ? 0.45 : 1.2) * s };
}
function wg(e) {
  return e == null || Math.abs(e) < 0.1 ? "rgba(203, 213, 225, 0.95)" : e > 0 ? "#ff5c5c" : "#42e08c";
}
function Nh(e, t, n, r, l, o, i) {
  const s = `↑${t}`, u = "/", c = `↓${n}`, h = Le(e, s, o, i), g = Le(e, u, o, i), m = r - (h + g + Le(e, c, o, i));
  return [
    { text: s, weight: o, size: i, x: m, y: l, align: "left", fill: "rgba(252, 165, 165, 0.95)" },
    { text: u, weight: o, size: i, x: m + h, y: l, align: "left", fill: "rgba(148, 163, 184, 0.6)" },
    { text: c, weight: o, size: i, x: m + h + g, y: l, align: "left", fill: "rgba(134, 239, 172, 0.95)" }
  ];
}
function Lh(e, t, n) {
  if (t.width <= 20 || t.titleHeight <= 4) return zh;
  const r = 1 / n, l = qe(t.titleHeight - 1, 5, 19), o = qe(Math.round(l * 0.55), 4.5, 11.5), i = bn(e, t.name, Math.max(0, t.width * 0.62), 700, o);
  let s = null, u = null, c = 0;
  if (i) {
    c = Le(e, i, 700, o) + 11 * r;
    const k = t.x + 3, p = t.y + (t.titleHeight - l) / 2;
    s = { x: k, y: p, w: c, h: l, r: l / 2 }, u = { text: i, weight: 700, size: o, x: k + c / 2, y: p + l / 2 + 0.5 * r, align: "center", fill: "#17325a" };
  }
  let h = null, g = null;
  const m = t.width - c - (c ? 14 : 8) * r;
  if (m > 62) {
    const y = qe(Math.round(t.titleHeight * 0.5), 6.5, 12), k = t.y + t.titleHeight / 2, p = Qr(t.pct), x = Le(e, p, 650, y), a = Le(e, `${t.up}/${t.down}`, 650, y), d = 7 * r, f = t.x + t.width - 8 * r;
    h = { text: p, weight: 700, size: y, x: f, y: k, align: "right", fill: wg(t.pct) }, m > 140 * r && a + x + d < m * 0.6 && (g = Nh(e, t.up, t.down, f - x - d, k, 700, y));
  }
  return { pill: s, name: u, change: h, trend: g };
}
function Fh(e, t, n) {
  if (t.width <= 16 || t.titleHeight <= 4) return zh;
  const r = qe(t.titleHeight - 1, 5, 16), l = qe(Math.round(r * 0.55), 4.5, 12), o = bn(e, t.name, Math.max(0, t.width * 0.72), 700, l), i = t.x + 2, s = t.y + (t.titleHeight - r) / 2;
  let u = null, c = null, h = 0;
  o && (h = Le(e, o, 700, l) + 5, u = { x: i, y: s, w: h, h: r, r: Math.min(r / 2, 7) }, c = { text: o, weight: 700, size: l, x: i + h / 2, y: s + r / 2 + 0.4, align: "center", fill: "rgba(247, 250, 252, 0.97)" });
  let g = null, m = null;
  const y = t.width - h - (h ? 10 : 6);
  if (y > 58) {
    const k = qe(Math.round(t.titleHeight * 0.5), 6.5, 12), p = t.y + t.titleHeight / 2, x = Qr(t.pct), a = Le(e, x, 650, k), d = Le(e, `${t.up}/${t.down}`, 650, k), f = t.x + t.width - 5;
    g = { text: x, weight: 650, size: k, x: f, y: p, align: "right", fill: n }, y > 92 && d + a + 6 < y * 0.62 && (m = Nh(e, t.up, t.down, f - a - 6, p, 650, k));
  }
  return { pill: u, name: c, change: g, trend: m };
}
function xg(e, t, n, r) {
  e.save();
  const { items: l, shadow: o } = Ph(e, t, n, r);
  if (l.length > 0) {
    e.fillStyle = dn, e.shadowColor = Ch, e.shadowBlur = o, e.shadowOffsetY = 0.6 / n, e.textBaseline = "middle";
    for (const i of l)
      e.font = Ft(i.weight, i.size), e.textAlign = i.align, e.fillText(i.text, i.x, i.y);
  }
  e.restore();
}
function Sg(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l / 2);
  e.beginPath(), e.moveTo(t + i, n), e.arcTo(t + r, n, t + r, n + l, i), e.arcTo(t + r, n + l, t, n + l, i), e.arcTo(t, n + l, t, n, i), e.arcTo(t, n, t + r, n, i), e.closePath();
}
function Ih(e, t, n, r) {
  t.width <= 20 || t.titleHeight <= 5 || (e.fillStyle = "rgba(13, 17, 23, 0.6)", e.fillRect(t.x, t.y, t.width, t.titleHeight), e.fillStyle = r(t.pct).replace("rgb(", "rgba(").replace(")", `, ${n})`), e.fillRect(t.x, t.y, t.width, t.titleHeight));
}
function ca(e, t, n, r, l) {
  e.shadowColor = l > 0 ? n.shadow : "transparent", e.shadowBlur = l, Sg(e, t.x, t.y, t.w, t.h, t.r), e.fillStyle = n.fill, e.fill(), e.shadowColor = "transparent", e.strokeStyle = n.stroke, e.lineWidth = r, e.stroke();
}
function jh(e, t, n, r, l, o, i, s) {
  const { change: u, trend: c } = t;
  if (u && (e.textBaseline = "middle", e.textAlign = "right", e.font = Ft(u.weight, u.size), e.fillStyle = u.fill, e.shadowColor = "rgba(0, 0, 0, 0.55)", e.shadowBlur = n, e.shadowOffsetY = r, Hc(e, u.text, u.x, u.y, l, o, i, s), e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetY = 0, !!c)) {
    e.textAlign = "left";
    for (const h of c)
      e.font = Ft(h.weight, h.size), e.fillStyle = h.fill, Hc(e, h.text, h.x, h.y, l, o, i, s);
  }
}
function kg(e, t, n, r, l, o) {
  if (t.width <= 20 || t.titleHeight <= 4) return;
  const i = 1 / n;
  Ih(e, t, t.headerAlpha, l), o && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(t.x, t.y + t.titleHeight, t.width, 1));
  const s = Lh(e, t, n);
  s.pill && s.name && (e.save(), e.textAlign = "center", e.textBaseline = "middle", ca(e, s.pill, Rh, 0.8 * i, 3 * i), e.font = Ft(s.name.weight, s.name.size), e.fillStyle = s.name.fill, e.fillText(s.name.text, s.name.x, s.name.y), e.restore()), jh(e, s, 2 * i, 0.5 * i, t.x + 4 * i, t.y + 2 * i, Math.max(0, t.width - 8 * i), Math.max(0, t.titleHeight - 4 * i)), r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 * i, e.strokeRect(t.x + 0.75 * i, t.y + 0.75 * i, t.width - 1.5 * i, t.height - 1.5 * i), e.restore());
}
function Mg(e, t, n, r, l) {
  if (t.width <= 16 || t.titleHeight <= 4) return;
  const o = l(t.pct).replace("rgb(", "rgba(").replace(")", ", 0.5)");
  e.fillStyle = o, e.fillRect(t.x, t.y, t.width, t.titleHeight);
  const i = Fh(e, t, o);
  i.pill && i.name && (e.save(), e.textAlign = "center", e.textBaseline = "middle", ca(e, i.pill, Th, 0.7, 2), e.font = Ft(i.name.weight, i.name.size), e.fillStyle = i.name.fill, e.fillText(i.name.text, i.name.x, i.name.y), e.restore()), jh(e, i, 2, 0.5, t.x + 2, t.y + 1, t.width - 4, t.titleHeight), r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 / n, e.strokeRect(t.x + 0.75 / n, t.y + 0.75 / n, t.width - 1.5 / n, t.height - 1.5 / n), e.restore());
}
function Ah(e, t) {
  const { layout: n, view: r, cssWidth: l, cssHeight: o, theme: i, redUp: s, borders: u, hoverStock: c, hoverHeader: h, selectedSymbol: g } = t, m = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.setTransform(m, 0, 0, m, 0, 0);
  const y = e.createLinearGradient(0, 0, 0, o);
  y.addColorStop(0, "#171b22"), y.addColorStop(1, "#10141b"), e.fillStyle = y, e.fillRect(0, 0, l, o);
  const k = -r.x / r.scale - 2, p = -r.y / r.scale - 2, x = k + l / r.scale + 4, a = p + o / r.scale + 4, d = (v) => v.x + v.width >= k && v.x <= x && v.y + v.height >= p && v.y <= a, f = pg(i, s);
  e.save(), e.translate(r.x, r.y), e.scale(r.scale, r.scale), e.fillStyle = "#20252d";
  for (const v of n.boardRects)
    d(v) && e.fillRect(v.x - 3, v.y - 3, v.width + 6, v.height + 6);
  for (const v of n.subRects)
    d(v) && (e.fillStyle = "rgba(30, 38, 48, 0.6)", e.fillRect(v.x - 1, v.y - 1, v.width + 2, v.height + 2));
  const S = (c == null ? void 0 : c.stock.symbol) ?? null;
  for (const v of n.stockRects) {
    if (!d(v)) continue;
    const C = v.stock, R = g != null && C.symbol === g, w = S != null && C.symbol === S;
    if (e.fillStyle = f(C.pct), e.fillRect(v.x, v.y, v.width, v.height), R) {
      e.fillStyle = "rgba(255, 255, 255, 0.14)", e.fillRect(v.x, v.y, v.width, v.height);
      const z = Math.min(11 / r.scale, v.width * 0.28, v.height * 0.28);
      z >= 2 / r.scale && (e.fillStyle = "rgba(255, 255, 255, 0.92)", e.beginPath(), e.moveTo(v.x + v.width, v.y), e.lineTo(v.x + v.width - z, v.y), e.lineTo(v.x + v.width, v.y + z), e.closePath(), e.fill());
    } else w && (e.strokeStyle = "rgba(255, 255, 255, 0.75)", e.lineWidth = 1.2 / r.scale, e.strokeRect(v.x + 0.6 / r.scale, v.y + 0.6 / r.scale, v.width - 1.2 / r.scale, v.height - 1.2 / r.scale));
    xg(e, v, r.scale, R || w);
  }
  for (const v of n.subRects)
    !d(v) || v.titleHeight <= 0 || (Ih(e, v, 0.62, f), u && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(v.x, v.y + v.titleHeight, v.width, 1)), Mg(e, v, r.scale, (h == null ? void 0 : h.level) === 2 && h.name === v.full, f));
  for (const v of n.boardRects)
    !d(v) || v.titleHeight <= 0 || kg(e, v, r.scale, (h == null ? void 0 : h.level) === 1 && h.name === v.name, f, u);
  if (u) {
    e.strokeStyle = "rgba(148, 163, 184, 0.22)", e.lineWidth = 1 / r.scale;
    for (const v of n.subRects)
      !d(v) || v.width < 3 || v.height < 3 || e.strokeRect(v.x + 0.5 / r.scale, v.y + 0.5 / r.scale, v.width - 1 / r.scale, v.height - 1 / r.scale);
    e.strokeStyle = "rgba(148, 163, 184, 0.4)";
    for (const v of n.boardRects)
      !d(v) || v.width < 3 || v.height < 3 || e.strokeRect(v.x + 0.5 / r.scale, v.y + 0.5 / r.scale, v.width - 1 / r.scale, v.height - 1 / r.scale);
  }
  e.restore();
}
function Wn({ value: e, onChange: t, options: n, title: r }) {
  return /* @__PURE__ */ E.jsx("span", { title: r, style: { display: "inline-flex", alignItems: "center", gap: 2, padding: 2, borderRadius: 7, border: "1px solid rgba(148,163,184,0.35)", background: "rgba(10,14,20,0.6)" }, children: n.map((l) => {
    const o = e === l.key;
    return /* @__PURE__ */ E.jsx(
      "button",
      {
        onClick: () => t(l.key),
        style: {
          height: 24,
          padding: "0 10px",
          border: "none",
          borderRadius: 5,
          fontSize: 12,
          cursor: "pointer",
          // 选中: 强调色胶囊 + 加粗白字 + 辉光; 未选中: 暗底灰字, 对比明显
          background: o ? "var(--accent, #3b82f6)" : "rgba(148,163,184,0.08)",
          color: o ? "#ffffff" : "rgba(203,213,225,0.72)",
          fontWeight: o ? 700 : 500,
          boxShadow: o ? "0 0 10px rgba(59,130,246,0.45), inset 0 0 0 1px rgba(255,255,255,0.32)" : "none"
        },
        children: l.label
      },
      l.key
    );
  }) });
}
function Kn({ label: e, title: t, onClick: n }) {
  return /* @__PURE__ */ E.jsx(
    "button",
    {
      onClick: n,
      title: t,
      style: {
        width: 28,
        height: 28,
        borderRadius: 8,
        border: "1px solid rgba(148,163,184,0.35)",
        background: "rgba(20,24,33,0.9)",
        color: "#e2e8f0",
        fontSize: 14,
        cursor: "pointer",
        lineHeight: 1
      },
      children: e
    }
  );
}
function Dh({ stock: e, pctLabel: t, sizeLabel: n, redUp: r, extra: l }) {
  const o = n === "成交额" ? null : n;
  return /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
    /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }, children: [
      /* @__PURE__ */ E.jsx("b", { style: { fontSize: 13 }, children: e.name }),
      /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", color: "rgba(148,163,184,0.9)" }, children: e.symbol })
    ] }),
    /* @__PURE__ */ E.jsxs("div", { style: { color: "rgba(148,163,184,0.8)", fontSize: 11 }, children: [
      e.industry || "未分组",
      e.limitUps > 0 ? ` · ${e.limitUps}连板` : "",
      l || ""
    ] }),
    /* @__PURE__ */ E.jsx(ol, { label: "现价", value: _h(e.price) }),
    /* @__PURE__ */ E.jsx(ol, { label: t, value: Qr(e.pct), color: Un(e.pct, r) }),
    /* @__PURE__ */ E.jsx(ol, { label: "成交额", value: Eh(e.amount) }),
    /* @__PURE__ */ E.jsx(ol, { label: "换手", value: e.turnover != null ? `${e.turnover.toFixed(2)}%` : "—" }),
    o && /* @__PURE__ */ E.jsx(ol, { label: o, value: fu(o === "总市值" && e.capTotal || e.cap) }),
    /* @__PURE__ */ E.jsx("div", { style: { marginTop: 3, color: "rgba(148,163,184,0.55)", fontSize: 10.5 }, children: "双击打开雪球 · 单击选中" })
  ] });
}
function ol({ label: e, value: t, color: n }) {
  return /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 16 }, children: [
    /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.85)" }, children: e }),
    /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", color: n || "#e2e8f0" }, children: t })
  ] });
}
const Oh = {
  position: "absolute",
  pointerEvents: "none",
  zIndex: 20,
  minWidth: 190,
  padding: "9px 11px",
  borderRadius: 10,
  border: "1px solid rgba(148,163,184,0.35)",
  background: "rgba(10,14,20,0.92)",
  boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
  fontSize: 12,
  lineHeight: 1.7,
  color: "#e2e8f0"
};
function Eg(e) {
  return e === "total" || e === "amount" ? e : "float";
}
function _g(e) {
  return e === "amount" ? (t) => t.amount > 0 ? t.amount : 1 : e === "total" ? (t) => t.capTotal && t.capTotal > 0 ? t.capTotal : t.cap && t.cap > 0 ? t.cap : 1 : (t) => t.cap && t.cap > 0 ? t.cap : 1;
}
function qi(e) {
  return e === "amount" ? "成交额" : e === "total" ? "总市值" : "流通市值";
}
function Cg(e) {
  const t = [];
  for (const n of e) {
    const r = n.pct == null ? 0 : Math.abs(n.pct);
    r > 0 && t.push(r);
  }
  return t.length === 0 ? 5 : (t.sort((n, r) => n - r), Math.max(3, t[Math.min(t.length - 1, Math.floor(t.length * 0.95))]));
}
function Rg(e, t, n) {
  let r = 1 / 0, l = -1 / 0, o = 1 / 0, i = -1 / 0;
  for (const p of e.boardRects)
    r = Math.min(r, p.x), l = Math.max(l, p.x + p.width), o = Math.min(o, p.y), i = Math.max(i, p.y + p.height);
  l < r && (r = 0, o = 0, l = n.width || 1, i = n.height || 1);
  const s = (r + l) / 2, u = (o + i) / 2, c = Math.max(320, Math.max(l - r, i - o)), h = Math.max(30, c * 0.045), g = [], m = /* @__PURE__ */ new Map();
  for (const p of e.stockRects) {
    const x = p.stock.pct == null ? 0 : p.stock.pct;
    let a = x / Math.max(1e-3, t) * h;
    a = Math.max(-h * 1.7, Math.min(h * 1.7, a)), Math.abs(a) < 0.4 && (a = x < 0 ? -0.4 : 0.4);
    const d = {
      x: p.x - s,
      z: p.y - u,
      w: Math.max(0.6, p.width),
      d: Math.max(0.6, p.height),
      h: a,
      pct: x,
      stock: p.stock,
      rect: p
    };
    g.push(d), m.has(d.stock.symbol) || m.set(d.stock.symbol, d);
  }
  const y = e.boardRects.map((p) => ({
    x: p.x - s,
    z: p.y - u,
    w: p.width,
    d: p.height,
    th: p.titleHeight,
    pct: p.pct,
    alpha: p.headerAlpha,
    rect: p
  })), k = e.subRects.map((p) => ({
    x: p.x - s,
    z: p.y - u,
    w: p.width,
    d: p.height,
    th: p.titleHeight,
    pct: p.pct,
    rect: p
  }));
  return { boards: y, subs: k, buildings: g, bySymbol: m, world: c, hMax: h, origin: { x: s, y: u } };
}
const mo = {
  dark: {
    clear: [0.0627, 0.0784, 0.1059],
    // = 页面夜间底色 #10141b
    ground: [0.078, 0.094, 0.122],
    groundAlpha: 0.15,
    capAlpha: 0.4,
    deepTint: [0, 0, 0],
    curb: [0.043, 0.052, 0.07],
    light: [0.36, 0.5, 0.18],
    side: 0.85,
    fog: 0.9
  },
  light: {
    clear: [0.0196, 0.0196, 0.0196],
    // → #fafafa (页面白天底色 #050505 的反色)
    ground: [0.09, 0.075, 0.055],
    groundAlpha: 0.15,
    capAlpha: 0.4,
    deepTint: [1, 1, 1],
    curb: [0.14, 0.13, 0.11],
    light: [0.38, 0.5, 0.2],
    side: 1,
    fog: 0.3
  }
}, mr = [13 / 255, 17 / 255, 23 / 255], $h = 0.55, Tg = -0.02, zg = 1.1, Cn = 8, es = Cn * 4;
function Hh(e, t) {
  const n = /* @__PURE__ */ new Map();
  return (r) => {
    const l = Math.round(r * 4);
    let o = n.get(l);
    if (!o) {
      const i = kh(e, l / 4, t);
      o = [i[0] / 255, i[1] / 255, i[2] / 255], n.set(l, o);
    }
    return o;
  };
}
let ts = new Float32Array(0);
function Pg(e, t, n) {
  const r = e.buildings;
  ts.length < r.length * Cn && (ts = new Float32Array(r.length * Cn));
  const l = ts, o = Hh(t, n);
  let i = 0;
  for (let s = 0; s < 2; s++)
    for (let u = 0; u < r.length; u++) {
      const c = r[u];
      if (c.h < 0 != (s === 1)) continue;
      const h = o(c.pct);
      l[i] = c.x, l[i + 1] = c.z, l[i + 2] = c.x + c.w, l[i + 3] = c.z + c.d, l[i + 4] = h[0], l[i + 5] = h[1], l[i + 6] = h[2], l[i + 7] = c.h, i += Cn;
    }
  return l.subarray(0, i);
}
function Ng(e, t) {
  const n = new Float32Array(e.length * 4 * Cn);
  let r = 0;
  for (const l of e) {
    const o = Math.min(1.6, Math.max(0.5, Math.min(l.w, l.d) * 0.12)), i = l.x, s = l.x + l.w, u = l.z, c = l.z + l.d, h = [
      [i, u, s, u + o],
      [i, c - o, s, c],
      [i, u + o, i + o, c - o],
      [s - o, u + o, s, c - o]
    ];
    for (const g of h)
      n[r] = g[0], n[r + 1] = g[1], n[r + 2] = g[2], n[r + 3] = g[3], n[r + 4] = t[0], n[r + 5] = t[1], n[r + 6] = t[2], n[r + 7] = zg, r += Cn;
  }
  return n;
}
function Lg(e, t, n) {
  const r = Hh(t, n), l = new Float32Array((e.boards.length + e.subs.length) * Cn);
  let o = 0;
  const i = (s, u) => {
    const c = r(s.pct ?? 0);
    l[o++] = s.x + 0.4, l[o++] = s.z + 0.4, l[o++] = s.x + s.w - 0.4, l[o++] = s.z + s.th - 0.4, l[o++] = mr[0] + (c[0] - mr[0]) * u, l[o++] = mr[1] + (c[1] - mr[1]) * u, l[o++] = mr[2] + (c[2] - mr[2]) * u, l[o++] = 0;
  };
  for (const s of e.boards)
    s.th < 3 || s.w < 6 || i(s, Math.max(0.42, s.alpha));
  for (const s of e.subs)
    s.th < 5 || s.w < 14 || i(s, 0.5);
  return l.subarray(0, o);
}
function Fg(e, t, n, r, l) {
  let o, i, s, u;
  if (e.boards.length > 0) {
    o = 1 / 0, i = -1 / 0, s = 1 / 0, u = -1 / 0;
    for (const h of e.boards)
      o = Math.min(o, h.x), i = Math.max(i, h.x + h.w), s = Math.min(s, h.z), u = Math.max(u, h.z + h.d);
  } else {
    const h = Math.max(400, e.world * 0.5);
    o = -h, s = -h, i = h, u = h;
  }
  o -= 8, i += 8, s -= 8, u += 8;
  const c = l.ground;
  return {
    buildings: Pg(e, t, n),
    upCount: e.buildings.reduce((h, g) => h + (g.h >= 0 ? 1 : 0), 0),
    curbs: r ? Ng(e.boards, l.curb) : new Float32Array(0),
    titles: Lg(e, t, n),
    ground: new Float32Array([o, s, i, u, c[0], c[1], c[2], 0])
  };
}
const Ig = `
attribute vec3 aPos;
attribute vec3 aNor;
attribute vec4 aRect;
attribute vec4 aColH;
uniform mat4 uMVP;
uniform vec3 uEye;
uniform vec3 uLight;
uniform float uFogNear;
uniform float uFogFar;
uniform float uFogAmt;
uniform float uYScale;
uniform float uYBase;
uniform float uSide;
uniform float uDeep;
uniform vec3 uDeepTint;
varying vec3 vCol;
varying float vFog;
void main() {
  float h = aColH.w;
  // 上涨的楼立在水平面 (y = uYBase) 之上, 下跌的楼倒挂在水平面之下: aPos.y = 1 的一端始终贴着水平面
  float y = uYBase + h * (h < 0.0 ? 1.0 - aPos.y : aPos.y) * uYScale;
  vec3 p = vec3(mix(aRect.x, aRect.z, aPos.x + 0.5), y, mix(aRect.y, aRect.w, aPos.z + 0.5));
  vec3 n = aNor;
  float diff = max(dot(n, normalize(vec3(-0.45, 0.86, 0.35))), 0.0);
  float lit = uLight.x + uLight.y * diff + uLight.z * (0.5 + 0.5 * n.y);
  // 水平面之下越深越暗: 透过下跌楼的半透明盖子看得出倒挂的纵深
  vCol = mix(aColH.rgb * lit * mix(uSide, 1.0, step(0.5, abs(n.y))), uDeepTint, 0.75 * clamp(-y / uDeep, 0.0, 1.0));
  vFog = clamp((length(p - uEye) - uFogNear) / max(1.0, uFogFar - uFogNear), 0.0, 1.0) * uFogAmt;
  gl_Position = uMVP * vec4(p, 1.0);
}`, jg = `
precision mediump float;
varying vec3 vCol;
varying float vFog;
uniform vec3 uFogColor;
uniform float uAlpha;
void main() {
  gl_FragColor = vec4(mix(vCol, uFogColor, vFog), uAlpha);
}`, Bh = [
  [[0, 1, 0], [-0.5, 1, -0.5], [0.5, 1, -0.5], [0.5, 1, 0.5], [-0.5, 1, 0.5]],
  [[0, 0, -1], [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 1, -0.5], [-0.5, 1, -0.5]],
  [[0, 0, 1], [0.5, 0, 0.5], [-0.5, 0, 0.5], [-0.5, 1, 0.5], [0.5, 1, 0.5]],
  [[-1, 0, 0], [-0.5, 0, 0.5], [-0.5, 0, -0.5], [-0.5, 1, -0.5], [-0.5, 0, 0.5]],
  [[1, 0, 0], [0.5, 0, -0.5], [0.5, 0, 0.5], [0.5, 1, 0.5], [0.5, 1, -0.5]],
  [[0, -1, 0], [-0.5, 0, -0.5], [-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 0, -0.5]]
], Lo = Bh.length * 6, ns = 6, Vn = new Float32Array(Lo * 6);
{
  let e = 0;
  for (const [t, n, r, l, o] of Bh)
    for (const i of [n, r, l, n, l, o])
      Vn[e++] = i[0], Vn[e++] = i[1], Vn[e++] = i[2], Vn[e++] = t[0], Vn[e++] = t[1], Vn[e++] = t[2];
}
function Ag(e) {
  const t = (o, i) => {
    const s = e.createShader(o);
    return s ? (e.shaderSource(s, i), e.compileShader(s), e.getShaderParameter(s, e.COMPILE_STATUS) ? s : (e.deleteShader(s), null)) : null;
  }, n = t(e.VERTEX_SHADER, Ig), r = t(e.FRAGMENT_SHADER, jg), l = e.createProgram();
  return !n || !r || !l ? null : (e.attachShader(l, n), e.attachShader(l, r), e.linkProgram(l), e.deleteShader(n), e.deleteShader(r), e.getProgramParameter(l, e.LINK_STATUS) ? l : (e.deleteProgram(l), null));
}
function Dg(e) {
  let t = null;
  try {
    t = e.getContext("webgl", { antialias: !0, alpha: !1, depth: !0, powerPreference: "high-performance" });
  } catch {
    t = null;
  }
  if (!t) return null;
  const n = t.getExtension("ANGLE_instanced_arrays"), r = n ? Ag(t) : null, l = t.createBuffer();
  if (!n || !r || !l) return null;
  const o = t, i = {
    mvp: o.getUniformLocation(r, "uMVP"),
    eye: o.getUniformLocation(r, "uEye"),
    light: o.getUniformLocation(r, "uLight"),
    fogNear: o.getUniformLocation(r, "uFogNear"),
    fogFar: o.getUniformLocation(r, "uFogFar"),
    fogAmt: o.getUniformLocation(r, "uFogAmt"),
    fogColor: o.getUniformLocation(r, "uFogColor"),
    yScale: o.getUniformLocation(r, "uYScale"),
    yBase: o.getUniformLocation(r, "uYBase"),
    side: o.getUniformLocation(r, "uSide"),
    deep: o.getUniformLocation(r, "uDeep"),
    deepTint: o.getUniformLocation(r, "uDeepTint"),
    alpha: o.getUniformLocation(r, "uAlpha")
  }, s = {
    pos: o.getAttribLocation(r, "aPos"),
    nor: o.getAttribLocation(r, "aNor"),
    rect: o.getAttribLocation(r, "aRect"),
    col: o.getAttribLocation(r, "aColH")
  };
  o.bindBuffer(o.ARRAY_BUFFER, l), o.bufferData(o.ARRAY_BUFFER, Vn, o.STATIC_DRAW), o.enableVertexAttribArray(s.pos), o.vertexAttribPointer(s.pos, 3, o.FLOAT, !1, 24, 0), o.enableVertexAttribArray(s.nor), o.vertexAttribPointer(s.nor, 3, o.FLOAT, !1, 24, 12), n.vertexAttribDivisorANGLE(s.rect, 1), n.vertexAttribDivisorANGLE(s.col, 1), o.useProgram(r);
  const u = () => {
    const a = o.createBuffer();
    return a ? { buf: a, count: 0 } : null;
  }, c = (a, d) => {
    a && (o.bindBuffer(o.ARRAY_BUFFER, a.buf), o.bufferData(o.ARRAY_BUFFER, d, o.DYNAMIC_DRAW), a.count = d.length / Cn);
  }, h = (a, d) => {
    o.bindBuffer(o.ARRAY_BUFFER, a.buf);
    const f = d * es;
    o.enableVertexAttribArray(s.rect), o.vertexAttribPointer(s.rect, 4, o.FLOAT, !1, es, f), o.enableVertexAttribArray(s.col), o.vertexAttribPointer(s.col, 4, o.FLOAT, !1, es, f + 16);
  }, g = (a, d = 0, f = Lo, S = 0, v = a ? a.count - S : 0) => {
    !a || v <= 0 || (h(a, S), n.drawArraysInstancedANGLE(o.TRIANGLES, d, f, v));
  }, m = u(), y = u(), k = u(), p = u();
  let x = 0;
  return {
    setScene(a) {
      c(m, a.buildings), c(y, a.curbs), c(k, a.titles), c(p, a.ground), x = a.upCount;
    },
    draw(a) {
      o.viewport(0, 0, a.w, a.h), o.clearColor(a.clear[0], a.clear[1], a.clear[2], 1), o.clear(o.COLOR_BUFFER_BIT | o.DEPTH_BUFFER_BIT), o.enable(o.DEPTH_TEST), o.depthFunc(o.LEQUAL), o.disable(o.CULL_FACE), o.useProgram(r), o.uniformMatrix4fv(i.mvp, !1, a.mvp), o.uniform3fv(i.eye, a.eye), o.uniform3fv(i.light, a.light), o.uniform3fv(i.fogColor, a.clear), o.uniform1f(i.fogNear, a.fogNear), o.uniform1f(i.fogFar, a.fogFar), o.uniform1f(i.fogAmt, a.fogAmt), o.uniform1f(i.yScale, a.yScale), o.uniform1f(i.alpha, 1), o.uniform1f(i.yBase, 0), o.uniform1f(i.side, a.side), o.uniform1f(i.deep, a.deep), o.uniform3fv(i.deepTint, a.deepTint), g(m, 0, Lo, 0, x), g(m, ns, Lo - ns, x), g(y), o.uniform1f(i.yBase, $h), o.uniform1f(i.side, 1), g(k), o.enable(o.BLEND), o.blendFunc(o.SRC_ALPHA, o.ONE_MINUS_SRC_ALPHA), o.depthMask(!1), o.uniform1f(i.alpha, a.groundAlpha), o.uniform1f(i.yBase, Tg), g(p), o.uniform1f(i.alpha, a.capAlpha), o.uniform1f(i.yBase, 0), g(m, 0, ns, x), o.depthMask(!0), o.disable(o.BLEND);
    },
    dispose() {
      for (const a of [m, y, k, p]) a && o.deleteBuffer(a.buf);
      o.deleteBuffer(l), o.deleteProgram(r);
    }
  };
}
const xi = 0.72, Og = 0.09, Uh = Math.PI / 2, Wh = 1.2, Vh = 1.5, $g = 1.4, Hg = 1.5, fa = 1.44, bh = 1.53, Uc = 0.32, Wc = 3.2, Bg = 62e-4, Ug = 52e-4, Wg = 13e-4, Vg = 0.25, bg = 360, Yh = { yaw: -0.66, pitch: 0.76, dist: 1.55, tx: 0, tz: 0 }, Vc = { ...Yh };
function rr(e, t, n) {
  const r = Math.max(0, Math.min(1, (e - t) / Math.max(1e-6, n - t)));
  return r * r * (3 - 2 * r);
}
function ri(e) {
  return e.dist * (1 - 0.355 * rr(e.pitch, 1.3, Uh));
}
function du(e, t) {
  return [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
}
function hu(e) {
  const t = Math.hypot(e[0], e[1], e[2]) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}
function rs(e, t) {
  const n = e.h / 2 / Math.tan(xi / 2) * ri(t), r = t.yaw * (1 - rr(t.pitch, Wh, Vh)), l = Math.cos(t.pitch), o = Math.sin(t.pitch), i = Math.sin(r), s = Math.cos(r), u = [t.tx + n * l * i, n * o, t.tz + n * l * s], c = hu([t.tx - u[0], -u[1], t.tz - u[2]]), h = [s, 0, -i];
  return { eye: u, right: h, up: du(h, c), D: n };
}
function Yg(e, t, n, r, l) {
  const o = 1 / Math.tan(t / 2);
  return e.fill(0), e[0] = o / n, e[5] = o, e[10] = (l + r) / (r - l), e[11] = -1, e[14] = 2 * l * r / (r - l), e;
}
function bc(e, t, n, r, l, o, i) {
  const s = 1 / Math.max(1e-6, n - t), u = 1 / Math.max(1e-6, l - r), c = 1 / Math.max(1e-6, i - o);
  return e.fill(0), e[0] = 2 * s, e[5] = 2 * u, e[10] = -2 * c, e[12] = -(n + t) * s, e[13] = -(l + r) * u, e[14] = -(i + o) * c, e[15] = 1, e;
}
function Qg(e, t, n, r) {
  const l = hu([n[0] - t[0], n[1] - t[1], n[2] - t[2]]), o = hu(du(l, r)), i = du(o, l);
  return e[0] = o[0], e[1] = i[0], e[2] = -l[0], e[3] = 0, e[4] = o[1], e[5] = i[1], e[6] = -l[1], e[7] = 0, e[8] = o[2], e[9] = i[2], e[10] = -l[2], e[11] = 0, e[12] = -(o[0] * t[0] + o[1] * t[1] + o[2] * t[2]), e[13] = -(i[0] * t[0] + i[1] * t[1] + i[2] * t[2]), e[14] = l[0] * t[0] + l[1] * t[1] + l[2] * t[2], e[15] = 1, e;
}
function ls(e, t, n) {
  for (let r = 0; r < 4; r++)
    for (let l = 0; l < 4; l++)
      e[r * 4 + l] = t[l] * n[r * 4] + t[4 + l] * n[r * 4 + 1] + t[8 + l] * n[r * 4 + 2] + t[12 + l] * n[r * 4 + 3];
  return e;
}
function Xg(e, t) {
  const n = t[0], r = t[1], l = t[2], o = t[3], i = t[4], s = t[5], u = t[6], c = t[7], h = t[8], g = t[9], m = t[10], y = t[11], k = t[12], p = t[13], x = t[14], a = t[15], d = n * s - r * i, f = n * u - l * i, S = n * c - o * i, v = r * u - l * s, C = r * c - o * s, R = l * c - o * u, w = h * p - g * k, z = h * x - m * k, T = h * a - y * k, F = g * x - m * p, b = g * a - y * p, V = m * a - y * x;
  let B = d * V - f * b + S * F + v * T - C * z + R * w;
  return B ? (B = 1 / B, e[0] = (s * V - u * b + c * F) * B, e[1] = (l * b - r * V - o * F) * B, e[2] = (p * R - x * C + a * v) * B, e[3] = (m * C - g * R - y * v) * B, e[4] = (u * T - i * V - c * z) * B, e[5] = (n * V - l * T + o * z) * B, e[6] = (x * S - k * R - a * f) * B, e[7] = (h * R - m * S + y * f) * B, e[8] = (i * b - s * T + c * w) * B, e[9] = (r * T - n * b - o * w) * B, e[10] = (k * C - p * S + a * d) * B, e[11] = (g * S - h * C - y * d) * B, e[12] = (s * z - i * F - u * w) * B, e[13] = (n * F - r * z + l * w) * B, e[14] = (p * f - k * v - x * d) * B, e[15] = (h * v - g * f + m * d) * B, !0) : !1;
}
const Yc = new Float32Array(16), go = new Float32Array(16), os = new Float32Array(16), Qc = new Float32Array(16), gr = new Float32Array(16), is = new Float32Array(16);
function Xc(e, t, n, r) {
  const l = t.w / Math.max(1, t.h), o = [n.tx, 0, n.tz];
  Qg(go, e.eye, o, e.up);
  const i = rr(n.pitch, $g, Hg);
  if (i >= 1) {
    const h = t.h / 2 * ri(n), g = h * l;
    return ls(gr, bc(os, -g, g, -h, h, -e.D * 2, e.D * 4), go);
  }
  const s = Math.max(1, e.D * 0.02);
  if (Yg(Yc, xi, l, s, e.D * 4 + r * 4), ls(gr, Yc, go), i <= 0) return gr;
  const u = t.h / 2 * ri(n), c = u * l;
  bc(os, -c, c, -u, u, -e.D * 2, e.D * 4), ls(Qc, os, go);
  for (let h = 0; h < 16; h++) gr[h] = gr[h] * (1 - i) + Qc[h] * i;
  return gr;
}
let Tt = 0, zt = 0, Qh = 0;
function mn(e, t, n, r, l, o) {
  const i = e[3] * t + e[7] * n + e[11] * r + e[15];
  return i <= 1e-4 ? !1 : (Qh = i, Tt = ((e[0] * t + e[4] * n + e[8] * r + e[12]) / i * 0.5 + 0.5) * l, zt = (0.5 - (e[1] * t + e[5] * n + e[9] * r + e[13]) / i * 0.5) * o, !0);
}
function Kc(e, t, n, r, l) {
  const o = t / Math.max(1, l.w) * 2 - 1, i = 1 - n / Math.max(1, l.h) * 2, s = e[3] * o + e[7] * i + e[11] * r + e[15];
  return Math.abs(s) < 1e-9 ? null : [
    (e[0] * o + e[4] * i + e[8] * r + e[12]) / s,
    (e[1] * o + e[5] * i + e[9] * r + e[13]) / s,
    (e[2] * o + e[6] * i + e[10] * r + e[14]) / s
  ];
}
function Kg(e, t, n, r) {
  let l = -1, o = 1 / 0;
  const i = e.buildings;
  for (let s = 0; s < i.length; s++) {
    const u = i[s], c = Math.min(0, u.h * r) - 0.01, h = Math.max(0, u.h * r) + 0.01;
    let g = -1 / 0, m = 1 / 0;
    if (Math.abs(n[0]) < 1e-9) {
      if (t[0] < u.x || t[0] > u.x + u.w) continue;
    } else {
      let y = (u.x - t[0]) / n[0], k = (u.x + u.w - t[0]) / n[0];
      if (y > k) {
        const p = y;
        y = k, k = p;
      }
      if (y > g && (g = y), k < m && (m = k), g > m) continue;
    }
    if (Math.abs(n[2]) < 1e-9) {
      if (t[2] < u.z || t[2] > u.z + u.d) continue;
    } else {
      let y = (u.z - t[2]) / n[2], k = (u.z + u.d - t[2]) / n[2];
      if (y > k) {
        const p = y;
        y = k, k = p;
      }
      if (y > g && (g = y), k < m && (m = k), g > m) continue;
    }
    if (Math.abs(n[1]) < 1e-9) {
      if (t[1] < c || t[1] > h) continue;
    } else {
      let y = (c - t[1]) / n[1], k = (h - t[1]) / n[1];
      if (y > k) {
        const p = y;
        y = k, k = p;
      }
      if (y > g && (g = y), k < m && (m = k), g > m) continue;
    }
    m > 0 && g < o && (o = Math.max(g, 0), l = s);
  }
  return l;
}
function Gg(e, t, n, r, l) {
  if (!e) return;
  const { layout2d: o, cssSize: i, theme: s, redUp: u, borders: c, selectedSymbol: h } = n, g = rr(r.pitch, fa, bh);
  if (o.stockRects.length === 0 || g <= 2e-3) {
    e.style.display !== "none" && (e.style.display = "none"), e.width !== 1 && (e.width = 1, e.height = 1), t.current = "";
    return;
  }
  e.style.display = "block", e.style.opacity = g >= 0.998 ? "1" : String(g);
  const m = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), y = Math.max(1, Math.floor(i.w * m)), k = Math.max(1, Math.floor(i.h * m)), p = 1 / Math.max(0.2, ri(r)), x = i.w / 2 - (n.layout3d.origin.x + r.tx) * p, a = i.h / 2 - (n.layout3d.origin.y + r.tz) * p, d = `${x.toFixed(2)}|${a.toFixed(2)}|${p.toFixed(4)}|${h}|${l ? l.symbol : ""}|${s.id}|${u}|${c}|${y}|${k}`;
  if (d === t.current) return;
  t.current = d, (e.width !== y || e.height !== k) && (e.width = y, e.height = k, e.style.width = `${i.w}px`, e.style.height = `${i.h}px`);
  const f = e.getContext("2d");
  f && Ah(f, {
    layout: o,
    view: { x, y: a, scale: p },
    cssWidth: i.w,
    cssHeight: i.h,
    theme: s,
    redUp: u,
    borders: c,
    hoverStock: l ? { stock: l } : null,
    hoverHeader: null,
    selectedSymbol: h
  });
}
const Qt = 5, Gc = 800, Zg = 60, Jg = 320, qg = 150, ey = 11, ty = 1.6, ss = 240, us = 160, ny = 6, ry = 4, ly = 24, da = 3;
function oy(e) {
  return Math.max(1, Math.min(ry, ly / Math.max(1, e)));
}
function ha(e, t) {
  const n = new OffscreenCanvas(Math.max(1, e), Math.max(1, t));
  return [n, n.getContext("2d")];
}
function iy(e, t, n, r, l) {
  const o = t.items;
  let i = 1 / 0, s = -1 / 0, u = 1 / 0, c = -1 / 0;
  for (let p = 0; p < n; p++) {
    const x = o[p], a = Le(e, x.text, x.weight, x.size) / 2;
    i = Math.min(i, x.x - a), s = Math.max(s, x.x + a), u = Math.min(u, x.y - x.size * 0.6), c = Math.max(c, x.y + x.size * 0.6);
  }
  const h = da * l, [g, m] = ha(Math.ceil((s - i) * r) + h * 2, Math.ceil((c - u) * r) + h * 2), y = i - h / r, k = u - h / r;
  m.setTransform(r, 0, 0, r, -y * r, -k * r), m.textAlign = "center", m.textBaseline = "middle", m.fillStyle = dn, m.shadowColor = Ch, m.shadowBlur = t.shadow * l, m.shadowOffsetY = 0.6 * l;
  for (let p = 0; p < n; p++) {
    const x = o[p];
    m.font = Ft(x.weight, x.size), m.fillText(x.text, x.x, x.y);
  }
  return { cv: g, s: r, x0: y, y0: k, k: 1, n };
}
function sy(e, t, n, r, l, o, i, s, u) {
  const c = da * s, [h, g] = ha(Math.ceil(e.w * r * i) + c * 2, Math.ceil(e.h * r * i) + c * 2), m = l + (e.x - l) * r - c / i, y = o + (e.y - o) * r - c / i;
  return g.setTransform(r * i, 0, 0, r * i, c - r * i * e.x, c - r * i * e.y), g.textAlign = "center", g.textBaseline = "middle", ca(g, e, n ? Rh : Th, u, 0), g.font = Ft(t.weight, t.size), g.fillStyle = t.fill, g.fillText(t.text, t.x, t.y), { cv: h, s: i, x0: m, y0: y, k: r, n: 1 };
}
function uy(e, t, n, r, l) {
  const o = n ? t.change : null, i = t.trend;
  let s = 1 / 0, u = -1 / 0, c = 1 / 0, h = -1 / 0;
  if (o) {
    const x = Le(e, o.text, o.weight, o.size);
    s = o.x - x, u = o.x, c = o.y - o.size * 0.6, h = o.y + o.size * 0.6;
  }
  for (let x = 0; i && x < i.length; x++) {
    const a = i[x], d = Le(e, a.text, a.weight, a.size);
    s = Math.min(s, a.x), u = Math.max(u, a.x + d), c = Math.min(c, a.y - a.size * 0.6), h = Math.max(h, a.y + a.size * 0.6);
  }
  const g = da * l, [m, y] = ha(Math.ceil((u - s) * r) + g * 2, Math.ceil((h - c) * r) + g * 2), k = s - g / r, p = c - g / r;
  y.setTransform(r, 0, 0, r, -k * r, -p * r), y.textBaseline = "middle", o && (y.textAlign = o.align, y.font = Ft(o.weight, o.size), y.fillStyle = o.fill, y.shadowColor = "rgba(0, 0, 0, 0.55)", y.shadowBlur = 2 * l, y.shadowOffsetY = 0.5 * l, y.fillText(o.text, o.x, o.y), y.shadowColor = "transparent", y.shadowBlur = 0, y.shadowOffsetY = 0), y.textAlign = "left";
  for (let x = 0; i && x < i.length; x++) {
    const a = i[x];
    y.font = Ft(a.weight, a.size), y.fillStyle = a.fill, y.fillText(a.text, a.x, a.y);
  }
  return { cv: m, s: r, x0: k, y0: p, k: 1, n: (o ? 1 : 0) + (i ? i.length : 0) };
}
function as(e, t, n, r) {
  if (!e || e.n !== r || Math.abs(n / e.k - 1) >= 0.04) return !1;
  const l = t / e.s;
  return l < 1.08 && l > 0.88;
}
function cs(e, t, n, r) {
  const l = r / t.s;
  e.setTransform(l * n.ax, l * n.ay, l * n.zx, l * n.zy, r * (n.e + n.ax * t.x0 + n.zx * t.y0), r * (n.f + n.ay * t.x0 + n.zy * t.y0)), e.drawImage(t.cv, 0, 0);
}
const Zc = /* @__PURE__ */ new WeakMap(), ay = /* @__PURE__ */ new WeakMap(), cy = /* @__PURE__ */ new WeakMap(), fy = /* @__PURE__ */ new WeakMap(), dy = /* @__PURE__ */ new WeakMap(), Jc = /* @__PURE__ */ new WeakMap(), qc = /* @__PURE__ */ new WeakMap(), ef = /* @__PURE__ */ new WeakMap();
function fs(e, t, n, r, l, o, i) {
  const s = n - o.x, u = r - o.y;
  if (!mn(t, s, l, u, i.w, i.h)) return !1;
  const c = Tt, h = zt;
  if (!mn(t, s + 0.5, l, u, i.w, i.h)) return !1;
  const g = Tt, m = zt;
  if (!mn(t, s - 0.5, l, u, i.w, i.h)) return !1;
  const y = g - Tt, k = m - zt;
  if (!mn(t, s, l, u + 0.5, i.w, i.h)) return !1;
  const p = Tt, x = zt;
  if (!mn(t, s, l, u - 0.5, i.w, i.h)) return !1;
  const a = p - Tt, d = x - zt;
  return y * d - k * a <= 1e-9 ? !1 : (e.ax = y, e.ay = k, e.zx = a, e.zy = d, e.e = c - y * n - a * r, e.f = h - k * n - d * r, e.sx = Math.hypot(y, k), e.sy = Math.hypot(a, d), !0);
}
function hy(e, t) {
  return qe(ey / Math.max(0.01, e * t), 1, ty);
}
const py = {}, my = () => ({ ax: 0, ay: 0, zx: 0, zy: 0, e: 0, f: 0, sx: 0, sy: 0 }), Pt = [];
let Yt = 0;
function ds() {
  return Pt[Yt] ?? (Pt[Yt] = { kind: 2, prio: 0, cost: 0, plane: my(), k: 1, ax: 0, ay: 0, header: null, labels: null, key: py, n: 0 });
}
function tf(e) {
  let t = 0;
  for (let n = 0; n < Yt; n++) Pt[n].prio >= e && (t += Pt[n].cost);
  return t;
}
const gy = (e, t) => Pt[t].prio - Pt[e].prio, yr = [], nf = $h + 0.02;
function yy(e, t, n, r, l, o, i, s, u, c) {
  const h = l.origin, g = (d, f) => c ? Math.abs(d - f) >= ny : d !== f, m = t.h / 2 / Math.tan(xi / 2), y = 1 - rr(o.pitch, 1, fa), k = t.w + ss, p = t.h + us;
  Yt = 0;
  for (let d = 0; d < 2; d++) {
    const f = d === 0, S = f ? l.boards : l.subs;
    for (let v = 0; v < S.length; v++) {
      const C = S[v], R = C.rect, w = R.y + R.titleHeight / 2, z = R.x + R.width / 2, T = ds(), F = T.plane;
      if (!fs(F, r, z, w, nf, h, t)) continue;
      const b = F.ax * z + F.zx * w + F.e, V = F.ay * z + F.zy * w + F.f;
      if (b < -ss || b > k || V < -us || V > p) continue;
      const B = Math.round(F.sx * 25);
      let de;
      if (f) {
        let te = Jc.get(C);
        (!te || g(te.q, B)) && Jc.set(C, te = { q: B, v: Lh(e, R, F.sx) }), de = te.v;
      } else {
        let te = qc.get(C);
        (!te || g(te.q, B)) && qc.set(C, te = { q: B, v: Fh(e, R, "") }), de = te.v;
      }
      const { pill: Y, name: K, change: P, trend: D } = de;
      if (Y && K) {
        const te = f ? Math.min(1 + (hy(K.size, F.sx) - 1) * y, Math.max(1, (R.width - 6) / Y.w)) : 1;
        T.kind = f ? 0 : 3, T.prio = K.size * te * F.sy, T.cost = 3, T.k = te, T.ax = Y.x, T.ay = w, T.header = de, T.labels = null, T.key = C, T.n = 1, Yt++;
        const Me = D ? D[0].x : P ? P.x - P.size * 5 : 1 / 0;
        if (te > 1 && Y.x + Y.w * te + 4 > Me) continue;
      }
      if (f ? !P : !D) continue;
      const W = D ? (D[0].x + P.x) / 2 : P.x - P.size * 2, O = ds(), q = O.plane;
      fs(q, r, W, w, nf, h, t) && (O.kind = f ? 1 : 4, O.prio = (P ?? D[0]).size * q.sy, O.cost = (f ? 1.4 : 0) + (D ? 3 : 0), O.k = 1, O.ax = 0, O.ay = 0, O.header = de, O.labels = null, O.key = C, O.n = (f ? 1 : 0) + (D ? D.length : 0), Yt++);
    }
  }
  const x = l.buildings;
  for (let d = 0; d < x.length; d++) {
    const f = x[d], S = f.rect, v = S.x + S.width / 2, C = S.y + S.height / 2, R = Math.max(0, f.h * i);
    if (!mn(r, v - h.x, R, C - h.y, t.w, t.h) || Tt < -ss || Tt > k || zt < -us || zt > p || S.width * m / Qh < 14) continue;
    const w = ds(), z = w.plane;
    if (!fs(z, r, v, C, R, h, t)) continue;
    const T = Math.round(z.sx * 25);
    let F = ef.get(f);
    (!F || g(F.q, T)) && ef.set(f, F = { q: T, v: Ph(e, S, z.sx, !1) });
    const b = F.v;
    if (b.items.length === 0) continue;
    let V = 0;
    for (const B of b.items) {
      const de = B.size * z.sy;
      de > V && (V = de);
    }
    w.kind = 2, w.prio = V, w.cost = b.items.length * 1.4, w.k = 1, w.ax = 0, w.ay = 0, w.header = null, w.labels = b, w.key = f, w.n = b.items.length, Yt++;
  }
  let a = s.current;
  if (tf(a) > u) {
    yr.length = 0;
    for (let f = 0; f < Yt; f++) Pt[f].prio >= Qt && yr.push(f);
    yr.sort(gy);
    let d = 0;
    a = Qt;
    for (let f = 0; f < yr.length; f++)
      if (d += Pt[yr[f]].cost, d > u) {
        a = Pt[yr[f]].prio + 1e-3;
        break;
      }
  } else a > Qt && tf(Math.max(Qt, a - 0.5)) <= u * 0.9 && (a = Math.max(Qt, a - 0.5));
  s.current = a;
  for (let d = 0; d < Yt; d++) {
    const f = Pt[d];
    if (f.prio < a) continue;
    const S = f.plane, v = oy(f.prio * n), C = S.sx * n * v;
    if (f.kind === 2) {
      const R = f.labels;
      let w = 0;
      for (let T = 0; T < R.items.length; T++) R.items[T].size * S.sy >= a && w++;
      if (w === 0) continue;
      let z = Zc.get(f.key);
      as(z, C, 1, w) || (z = iy(e, R, w, C, v)), Zc.set(f.key, z), cs(e, z, S, n);
    } else if (f.kind === 1 || f.kind === 4) {
      const R = f.kind === 1 ? fy : dy;
      let w = R.get(f.key);
      as(w, C, 1, f.n) || (w = uy(e, f.header, f.kind === 1, C, v)), R.set(f.key, w), cs(e, w, S, n);
    } else {
      const R = f.kind === 0, w = R ? ay : cy;
      let z = w.get(f.key);
      as(z, C, f.k, 1) || (z = sy(f.header.pill, f.header.name, R, f.k, f.ax, f.ay, C, v, R ? 0.8 / S.sx : 0.7)), w.set(f.key, z), cs(e, z, S, n);
    }
  }
}
function vy(e, t, n, r, l, o) {
  const i = (s, u, c) => {
    const h = Math.max(0, s.h * r), g = Math.min(0, s.h * r), m = s.x + s.w, y = s.z + s.d, k = [[s.x, s.z], [m, s.z], [m, y], [s.x, y]], p = [], x = [];
    for (const [a, d] of k) {
      if (!mn(n, a, h, d, t.w, t.h)) return;
      if (p.push(Tt, zt), h > g) {
        if (!mn(n, a, g, d, t.w, t.h)) return;
        x.push(Tt, zt);
      }
    }
    e.strokeStyle = u, e.lineWidth = c, e.beginPath(), e.moveTo(p[0], p[1]);
    for (let a = 2; a < 8; a += 2) e.lineTo(p[a], p[a + 1]);
    e.closePath();
    for (let a = 0; a < x.length; a += 2)
      e.moveTo(p[a], p[a + 1]), e.lineTo(x[a], x[a + 1]);
    if (g < 0) {
      e.moveTo(x[0], x[1]);
      for (let a = 2; a < x.length; a += 2) e.lineTo(x[a], x[a + 1]);
      e.closePath();
    }
    e.stroke();
  };
  o && i(o, "rgba(255, 255, 255, 0.95)", 1.6), l && i(l, "rgba(246, 211, 109, 0.95)", 1.6);
}
const wy = 236, xy = 190, Sy = [{ key: "0.6", label: "0.6x" }, { key: "1", label: "1x" }, { key: "1.6", label: "1.6x" }];
function hs(e, t, n, r, l) {
  return e.width === r && e.height === l ? !1 : (e.width = r, e.height = l, e.style.width = t + "px", e.style.height = n + "px", !0);
}
const ky = {
  layout3d: null,
  layout2d: null,
  cssSize: { w: 0, h: 0 },
  theme: null,
  redUp: !0,
  borders: !0,
  selectedSymbol: null
};
function My(e) {
  const { layout: t, layout2d: n, cssSize: r, theme: l, redUp: o, borders: i, isDark: s, selectedSymbol: u, onSelect: c, onOpen: h, onFallback: g, sizeLabel: m, gradient: y } = e, k = M.useRef(null), p = M.useRef(null), x = M.useRef(null), a = M.useRef(null), d = M.useRef(null), f = M.useRef(null), S = M.useRef(null), v = M.useRef({ ...Vc }), C = M.useRef(null), R = M.useRef(null), w = M.useRef(null), z = M.useRef(null), T = M.useRef(null), F = M.useRef(null), b = M.useRef(0), V = M.useRef(""), B = M.useRef(Qt), de = M.useRef(!1), Y = M.useRef(-1), K = M.useRef(!1), P = M.useRef(Jg), D = M.useRef(0), W = M.useRef(16.7), O = M.useRef(0), q = M.useRef(0), te = M.useRef(0), [Me, lt] = M.useState(0), [He, dt] = M.useState(1), [Ln, ir] = M.useState(null), [It, Bl] = M.useState(!1), [rn, Fn] = M.useState(!1), St = M.useRef(null);
  St.current = { layout: t, layout2d: n, cssSize: r, theme: l, redUp: o, borders: i, isDark: s, selectedSymbol: u, hScale: He };
  const pe = M.useCallback((j = !0) => {
    const H = S.current, U = p.current, Z = x.current, le = a.current, X = St.current, ee = X.cssSize;
    if (!H || !U || !Z || !le || ee.w <= 0 || ee.h <= 0) return;
    const Te = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), Ee = Math.max(1, Math.floor(ee.w * Te)), Xe = Math.max(1, Math.floor(ee.h * Te));
    let ye = hs(U, ee.w, ee.h, Ee, Xe);
    ye = hs(Z, ee.w, ee.h, Ee, Xe) || ye, ye = hs(le, ee.w, ee.h, Ee, Xe) || ye, ye && (j = !0, de.current = !1);
    const Ke = v.current;
    Object.assign(Vc, Ke);
    const Ht = X.isDark ? mo.dark : mo.light, sn = rs(ee, Ke), Mt = Xc(sn, ee, Ke, X.layout.world), jn = rr(Ke.pitch, fa, bh), fr = Y.current, un = fr >= 0 ? X.layout.buildings[fr] : void 0, Kr = X.selectedSymbol != null ? X.layout.bySymbol.get(X.selectedSymbol) : void 0;
    if (j) {
      jn < 0.995 && H.draw({
        mvp: Mt,
        eye: sn.eye,
        clear: Ht.clear,
        light: Ht.light,
        side: Ht.side,
        fogNear: sn.D * 0.85,
        fogFar: sn.D * 2.2 + X.layout.world,
        fogAmt: Ht.fog,
        yScale: X.hScale,
        deep: X.layout.hMax * 1.7 * X.hScale,
        deepTint: Ht.deepTint,
        capAlpha: Ht.capAlpha,
        groundAlpha: Ht.groundAlpha,
        w: Ee,
        h: Xe
      });
      const ve = Z.getContext("2d");
      if (!ve) return;
      ve.imageSmoothingQuality = "high", ve.setTransform(1, 0, 0, 1, 0, 0), ve.clearRect(0, 0, Ee, Xe);
      const An = 1 - Math.min(1, jn * 2.5);
      An > 0.01 && (ve.globalAlpha = An, yy(ve, ee, Te, Mt, X.layout, Ke, X.hScale, B, K.current ? P.current : Gc, K.current), ve.globalAlpha = 1);
    }
    const dr = jn < 0.998 && (un !== void 0 || Kr !== void 0);
    if (dr || de.current) {
      const ve = le.getContext("2d");
      ve && (ve.setTransform(1, 0, 0, 1, 0, 0), ve.clearRect(0, 0, Ee, Xe), dr && (ve.setTransform(Te, 0, 0, Te, 0, 0), ve.globalAlpha = 1 - jn, vy(ve, ee, Mt, X.hScale, un, Kr), ve.globalAlpha = 1)), de.current = dr;
    }
    const ot = ky;
    ot.layout3d = X.layout, ot.layout2d = X.layout2d, ot.cssSize = ee, ot.theme = X.theme, ot.redUp = X.redUp, ot.borders = X.borders, ot.selectedSymbol = X.selectedSymbol, Gg(d.current, V, ot, Ke, (un == null ? void 0 : un.stock) ?? null);
  }, []), Be = M.useCallback(() => {
    window.clearTimeout(O.current), K.current && (K.current = !1, B.current = Qt, pe());
  }, [pe]), kt = M.useCallback(() => {
    K.current || (K.current = !0, B.current = Qt, D.current = 0), window.clearTimeout(O.current), O.current = window.setTimeout(Be, qg);
  }, [Be]), jt = M.useCallback((j) => {
    const H = D.current;
    if (D.current = j, !H || j - H > 250) return;
    const U = j - H;
    U < W.current && (W.current = U);
    const Z = U / W.current;
    Z > 1.75 ? P.current = Math.max(Zg, P.current * 0.55) : Z < 1.35 && (P.current = Math.min(Gc, P.current * 1.06 + 3));
  }, []), At = M.useCallback((j, H) => {
    const U = St.current;
    if (U.layout.buildings.length === 0 || U.cssSize.w <= 0 || U.cssSize.h <= 0) return -1;
    const Z = v.current, le = rs(U.cssSize, Z), X = Xc(le, U.cssSize, Z, U.layout.world);
    if (!Xg(is, X)) return -1;
    const ee = Kc(is, j, H, -1, U.cssSize), Te = Kc(is, j, H, 1, U.cssSize);
    return !ee || !Te ? -1 : Kg(U.layout, ee, [Te[0] - ee[0], Te[1] - ee[1], Te[2] - ee[2]], U.hScale);
  }, []), Dt = M.useCallback((j) => {
    var H;
    Y.current !== j && (Y.current = j, w.current = j >= 0 ? ((H = St.current.layout.buildings[j]) == null ? void 0 : H.stock.symbol) ?? null : null, pe(!1));
  }, [pe]), Ot = M.useCallback(() => {
    z.current !== null && (z.current = null, ir(null));
  }, []), sr = M.useCallback((j, H) => {
    const U = f.current;
    if (!U) return;
    const Z = St.current.cssSize, le = Math.round(Math.max(4, Math.min(j + 14, Z.w - wy))), X = Math.round(Math.max(4, Math.min(H + 14, Z.h - xy)));
    U.style.transform = `translate(${le}px, ${X}px)`;
  }, []), ur = M.useCallback((j, H) => {
    var X;
    const U = v.current, Z = St.current, le = (ee, Te) => {
      const Ee = rs(Z.cssSize, U), Xe = 2 * Ee.D * Math.tan(xi / 2) / Math.max(1, Z.cssSize.h), ye = Math.hypot(Ee.up[0], Ee.up[2]) || 1;
      U.tx -= (Ee.right[0] * ee + Ee.up[0] / ye * Te) * Xe, U.tz -= (Ee.right[2] * ee + Ee.up[2] / ye * Te) * Xe;
    };
    (X = C.current) != null && X.pan ? le(j, H) : (rr(U.pitch, Wh, Vh) >= 0.98 ? le(j, 0) : U.yaw -= j * Bg, U.pitch = Math.max(Og, Math.min(Uh, U.pitch + H * Ug))), kt(), Ot(), pe();
  }, [pe, Ot, kt]), ar = M.useCallback((j, H) => {
    const U = k.current;
    if (!U) return;
    const Z = U.getBoundingClientRect(), le = At(j - Z.left, H - Z.top);
    Dt(le);
    const X = le >= 0 ? St.current.layout.buildings[le] : null;
    if (!X) {
      Ot();
      return;
    }
    z.current !== X.stock.symbol && (z.current = X.stock.symbol, ir(X.stock)), sr(j - Z.left, H - Z.top);
  }, [Ot, At, sr, Dt]), Xr = M.useCallback((j) => {
    b.current = 0;
    const H = T.current, U = F.current;
    T.current = null, F.current = null, C.current ? H && (H.dx !== 0 || H.dy !== 0) && (ur(H.dx, H.dy), jt(j)) : U && ar(U.x, U.y);
  }, [ur, ar, jt]), ln = M.useCallback((j) => {
    te.current = 0;
    const H = q.current;
    if (q.current = 0, !H) return;
    const U = v.current;
    U.dist = Math.max(Uc, Math.min(Wc, U.dist * Math.exp(H * Wg))), kt(), pe(), jt(j);
  }, [pe, kt, jt]);
  M.useEffect(() => {
    const j = p.current;
    if (!j) return;
    const H = Dg(j);
    if (!H) {
      Fn(!0);
      return;
    }
    S.current = H;
    const U = (le) => {
      le.preventDefault(), S.current = null, Fn(!0);
    }, Z = () => {
      Fn(!1), lt((le) => le + 1);
    };
    return j.addEventListener("webglcontextlost", U), j.addEventListener("webglcontextrestored", Z), () => {
      j.removeEventListener("webglcontextlost", U), j.removeEventListener("webglcontextrestored", Z), S.current === H && (S.current = null), H.dispose();
    };
  }, [Me]), M.useEffect(() => {
    var j;
    (j = S.current) == null || j.setScene(Fg(t, l, o, i, s ? mo.dark : mo.light));
  }, [t, l, o, i, s, Me]), M.useEffect(() => {
    pe();
  }, [t, l, o, i, s, He, r.w, r.h, Me, pe]), M.useEffect(() => {
    const j = w.current;
    if (j == null) return;
    const H = t.bySymbol.get(j), U = H ? t.buildings.indexOf(H) : -1;
    Dt(U), H && z.current === j && ir(H.stock);
  }, [t, Dt]), M.useEffect(() => {
    pe(!1);
  }, [u, pe]), M.useEffect(() => {
    const j = p.current;
    if (!j) return;
    const H = (U) => {
      U.preventDefault(), q.current += U.deltaY * (U.deltaMode === 1 ? 33 : 1), te.current || (te.current = requestAnimationFrame(ln));
    };
    return j.addEventListener("wheel", H, { passive: !1 }), () => {
      j.removeEventListener("wheel", H), cancelAnimationFrame(te.current), te.current = 0;
    };
  }, [ln]), M.useEffect(() => {
    if (!It) return;
    let j = 0, H = 0;
    const U = (Z) => {
      H && (v.current.yaw += Math.min(0.05, (Z - H) / 1e3) * Vg), H = Z, kt(), pe(), jt(Z), j = requestAnimationFrame(U);
    };
    return j = requestAnimationFrame(U), () => {
      cancelAnimationFrame(j), Be();
    };
  }, [It, pe, kt, jt, Be]), M.useEffect(() => () => {
    cancelAnimationFrame(b.current), window.clearTimeout(O.current);
  }, []);
  const Si = (j) => {
    if (!(rn || j.button !== 0 && j.button !== 2)) {
      C.current = { x: j.clientX, y: j.clientY, pan: j.button === 2 || j.shiftKey, moved: !1 }, T.current = null, Ot();
      try {
        j.currentTarget.setPointerCapture(j.pointerId);
      } catch {
      }
    }
  }, In = (j) => {
    if (rn) return;
    const H = C.current;
    if (H) {
      const U = j.clientX - H.x, Z = j.clientY - H.y;
      H.x = j.clientX, H.y = j.clientY, Math.abs(U) + Math.abs(Z) > 1.5 && (H.moved = !0);
      const le = T.current;
      T.current = le ? { dx: le.dx + U, dy: le.dy + Z } : { dx: U, dy: Z };
    } else
      F.current = { x: j.clientX, y: j.clientY };
    b.current || (b.current = requestAnimationFrame(Xr));
  }, Ul = (j) => {
    const H = C.current;
    if (C.current = null, T.current = null, H && Be(), !H || H.moved || rn) return;
    const U = k.current;
    if (!U) return;
    const Z = U.getBoundingClientRect(), le = At(j.clientX - Z.left, j.clientY - Z.top);
    if (le < 0) {
      c(null);
      return;
    }
    const X = St.current.layout.buildings[le].stock.symbol, ee = Date.now();
    if (R.current && R.current.symbol === X && ee - R.current.t < bg) {
      R.current = null, h(X);
      return;
    }
    R.current = { symbol: X, t: ee }, Dt(le), c(X);
  }, $t = () => {
    C.current && Be(), C.current = null, T.current = null;
  }, cr = () => {
    F.current = null, Dt(-1), Ot();
  }, Ie = (j) => {
    const H = v.current;
    H.dist = Math.max(Uc, Math.min(Wc, H.dist / j)), pe();
  }, on = () => {
    v.current = { ...Yh }, B.current = Qt, dt(1), pe();
  };
  return /* @__PURE__ */ E.jsxs(
    "div",
    {
      ref: k,
      style: { position: "absolute", inset: 0, overflow: "hidden" },
      onPointerLeave: cr,
      children: [
        /* @__PURE__ */ E.jsx(
          "canvas",
          {
            ref: p,
            style: { display: "block", position: "absolute", left: 0, top: 0, cursor: rn ? "default" : "grab", touchAction: "none" },
            onPointerDown: Si,
            onPointerMove: In,
            onPointerUp: Ul,
            onPointerCancel: $t,
            onContextMenu: (j) => j.preventDefault()
          }
        ),
        /* @__PURE__ */ E.jsx("canvas", { ref: x, style: { display: "block", position: "absolute", left: 0, top: 0, pointerEvents: "none" } }),
        /* @__PURE__ */ E.jsx("canvas", { ref: a, style: { display: "block", position: "absolute", left: 0, top: 0, pointerEvents: "none" } }),
        /* @__PURE__ */ E.jsx("canvas", { ref: d, style: { display: "none", position: "absolute", left: 0, top: 0, pointerEvents: "none", opacity: 0 } }),
        rn && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", gap: 10, alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", fontSize: 12, textAlign: "center", padding: 20 }, children: [
          /* @__PURE__ */ E.jsx("div", { children: "当前环境不支持 WebGL，无法渲染三维视图" }),
          /* @__PURE__ */ E.jsx(
            "button",
            {
              onClick: g,
              style: { height: 26, padding: "0 12px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.4)", background: "rgba(148,163,184,0.1)", color: "#e2e8f0", fontSize: 12, cursor: "pointer" },
              children: "切回二维"
            }
          )
        ] }),
        /* @__PURE__ */ E.jsx("div", { ref: f, style: { ...Oh, left: 0, top: 0, display: Ln ? "block" : "none" }, children: Ln && /* @__PURE__ */ E.jsx(
          Dh,
          {
            stock: Ln,
            pctLabel: "涨跌幅",
            sizeLabel: m,
            redUp: o,
            extra: ` · 楼高 ${Qr(Ln.pct)}`
          }
        ) }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, top: 10, zIndex: 12, display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ E.jsx("span", { style: { fontSize: 11, color: "rgba(148,163,184,0.85)" }, children: "高度" }),
          /* @__PURE__ */ E.jsx(Wn, { value: String(He), onChange: (j) => dt(Number(j)), options: Sy, title: "楼高倍率" })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, bottom: 40, display: "flex", flexDirection: "column", gap: 6, zIndex: 10 }, children: [
          /* @__PURE__ */ E.jsx(Kn, { label: "＋", title: "放大", onClick: () => Ie(1.25) }),
          /* @__PURE__ */ E.jsx(Kn, { label: "－", title: "缩小", onClick: () => Ie(0.8) }),
          /* @__PURE__ */ E.jsx(Kn, { label: "⌂", title: "还原视图", onClick: on }),
          /* @__PURE__ */ E.jsx(Kn, { label: It ? "◼" : "⟳", title: It ? "停止旋转" : "自动旋转", onClick: () => Bl((j) => !j) })
        ] }),
        /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 12, bottom: 26, zIndex: 10, fontSize: 10.5, color: "rgba(148,163,184,0.7)", pointerEvents: "none" }, children: "左键旋转 · 滚轮缩放 · 右键平移 · 双击开雪球" }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", fontSize: 10.5, color: "rgba(148,163,184,0.85)", pointerEvents: "none" }, children: [
          /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "-4%" }),
          /* @__PURE__ */ E.jsx("span", { style: { flex: 1, height: 8, borderRadius: 4, background: y, opacity: 0.9 } }),
          /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "+4%" }),
          /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: 10 }, children: [
            "面积 = ",
            m,
            " · 高度 = 涨跌幅 · ",
            t.buildings.length,
            " 栋 · ",
            t.boards.length,
            " 板"
          ] })
        ] })
      ]
    }
  );
}
function Ey(e) {
  const t = () => {
    let c = e.parentElement;
    for (; c; ) {
      const h = getComputedStyle(c).overflowY;
      if (h === "auto" || h === "scroll") return c;
      c = c.parentElement;
    }
    return null;
  }, n = () => {
    const c = t(), h = c ? c.clientHeight : window.innerHeight;
    h > 0 && (e.style.height = `${h}px`, e.style.maxHeight = `${h}px`, e.style.minHeight = "0px");
  };
  n();
  const r = requestAnimationFrame(n), l = requestAnimationFrame(() => requestAnimationFrame(n)), o = t();
  let i = null, s = null;
  typeof ResizeObserver < "u" && (o && (i = new ResizeObserver(n), i.observe(o)), s = new ResizeObserver(n), s.observe(e));
  const u = () => n();
  return window.addEventListener("resize", u), () => {
    cancelAnimationFrame(r), cancelAnimationFrame(l), i == null || i.disconnect(), s == null || s.disconnect(), window.removeEventListener("resize", u);
  };
}
function _y(e) {
  let t = !1, n = null, r = 0, l = null;
  const o = [];
  let i = !1;
  const s = () => {
    let p = e.parentElement;
    for (; p; ) {
      const x = getComputedStyle(p).overflowY;
      if (x === "auto" || x === "scroll") return p;
      p = p.parentElement;
    }
    return null;
  }, u = () => {
    const p = window.innerWidth, x = window.innerHeight, a = s();
    if (!a) return { left: 0, top: 0, width: p, height: x };
    const d = a.getBoundingClientRect(), f = Math.max(d.left, 0), S = Math.max(d.top, 0), v = Math.min(d.right, p), C = Math.min(d.bottom, x);
    return v - f > 120 && C - S > 120 ? { left: f, top: S, width: v - f, height: C - S } : { left: 0, top: 0, width: p, height: x };
  }, c = (p) => parseFloat(p) || 0, h = () => {
    if (t || i) return;
    const p = u();
    e.style.left = `${p.left}px`, e.style.top = `${p.top}px`, e.style.width = `${p.width}px`, e.style.height = `${p.height}px`;
    for (let x = 0; x < 2; x++) {
      const a = e.getBoundingClientRect();
      if (a.width === 0 || a.height === 0) break;
      e.style.left = `${c(e.style.left) + p.left - a.left}px`, e.style.top = `${c(e.style.top) + p.top - a.top}px`, e.style.width = `${p.width * c(e.style.width) / a.width}px`, e.style.height = `${p.height * c(e.style.height) / a.height}px`;
    }
    m = `${Math.round(p.left)},${Math.round(p.top)},${Math.round(p.width)},${Math.round(p.height)}`;
  }, g = () => {
    if (t || i || e.offsetWidth === 0 || e.offsetHeight === 0) return;
    const p = u(), x = e.getBoundingClientRect();
    Math.abs(x.left - p.left) + Math.abs(x.top - p.top) + Math.abs(x.width - p.width) + Math.abs(x.height - p.height) > 6 && (i = !0, y(), e.style.position = "relative", e.style.left = "", e.style.top = "", e.style.width = "", e.style.height = "", e.style.maxHeight = "", n = Ey(e));
  };
  let m = "";
  const y = () => {
    t = !0, r && window.clearInterval(r), l == null || l.disconnect(), o.forEach((p) => cancelAnimationFrame(p)), window.removeEventListener("resize", h);
  };
  e.style.position = "fixed", e.style.margin = "0", e.style.minHeight = "0px", e.style.boxSizing = "border-box", e.style.zIndex = "1", h(), o.push(requestAnimationFrame(() => {
    h(), g();
  })), o.push(requestAnimationFrame(() => requestAnimationFrame(() => {
    h(), g();
  })));
  const k = s();
  return typeof ResizeObserver < "u" && k && (l = new ResizeObserver(() => h()), l.observe(k)), window.addEventListener("resize", h), r = window.setInterval(() => {
    if (t || i) return;
    const p = u();
    `${Math.round(p.left)},${Math.round(p.top)},${Math.round(p.width)},${Math.round(p.height)}` !== m && h();
  }, 600), () => {
    y(), n == null || n();
  };
}
const pa = "#ff5c5c", ma = "#42e08c", Xh = "#94a3b8", pu = "rgba(148, 163, 184, 0.12)", Gt = "rgba(148, 163, 184, 0.95)", Kh = [
  ["MA5", "#e8e8e8"],
  ["MA10", "#ffb74d"],
  ["MA20", "#ba68c8"],
  ["MA60", "#64b5f6"]
];
function mu(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e8 ? `${(e / 1e8).toFixed(2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function yo(e, t) {
  const n = [];
  let r = 0;
  for (let l = 0; l < e.length; l++)
    r += e[l], l >= t && (r -= e[l - t]), n.push(l >= t - 1 ? r / t : null);
  return n;
}
function Cy(e) {
  const t = e.split(".")[1];
  return t === "SH" ? "上海A股" : t === "BJ" ? "北京A股" : "深圳A股";
}
function Gh(e) {
  return e == null || Math.abs(e) < 1e-3 ? Xh : e > 0 ? pa : ma;
}
function Zh(e, t) {
  return t ? Gh((e - t) / t * 100) : Xh;
}
function Ry(e) {
  return e == null ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(2)}%`;
}
function ps(e) {
  return {
    width: 26,
    height: 24,
    borderRadius: 6,
    border: "1px solid rgba(148,163,184,0.3)",
    background: "rgba(148,163,184,0.08)",
    color: e ? "rgba(148,163,184,0.35)" : "#e2e8f0",
    fontSize: 13,
    cursor: e ? "default" : "pointer",
    lineHeight: 1,
    padding: 0
  };
}
function Ty(e) {
  return {
    height: 22,
    padding: "0 10px",
    borderRadius: 5,
    border: "none",
    fontSize: 11.5,
    cursor: "pointer",
    background: e ? "var(--accent, #3b82f6)" : "rgba(148,163,184,0.08)",
    color: e ? "#fff" : "rgba(203,213,225,0.72)",
    fontWeight: e ? 700 : 500
  };
}
function Jh(e) {
  const [t, n] = M.useState({ w: 0, h: 0 });
  return M.useEffect(() => {
    const r = e.current;
    if (!r) return;
    const l = new ResizeObserver((o) => {
      for (const i of o) n({ w: Math.floor(i.contentRect.width), h: Math.floor(i.contentRect.height) });
    });
    return l.observe(r), () => l.disconnect();
  }, [e]), t;
}
function qh(e, t, n) {
  const r = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.width = Math.floor(t * r), e.height = Math.floor(n * r), e.style.width = `${t}px`, e.style.height = `${n}px`;
  const l = e.getContext("2d");
  return l ? (l.setTransform(r, 0, 0, r, 0, 0), l.clearRect(0, 0, t, n), l) : null;
}
function ep(e, t, n) {
  const r = e + 14, l = r + t - 6;
  return { top: r, bottom: l, y: (i) => l - (t - 6) * (n > 0 ? Math.max(0, i) / n : 0) };
}
function zy({ api: e, stock: t, index: n, total: r, onPrev: l, onNext: o, onClose: i }) {
  const [s, u] = M.useState(null), [c, h] = M.useState(null), [g, m] = M.useState("half"), [y, k] = M.useState(null);
  M.useEffect(() => {
    let f = !1;
    const S = t.symbol;
    return u(null), k(null), (async () => {
      var v, C, R;
      try {
        const w = await e.klineDaily(S, 270);
        if (f) return;
        const z = ((w == null ? void 0 : w.rows) || []).map((V) => ({
          date: String(V.date),
          open: Number(V.open),
          high: Number(V.high),
          low: Number(V.low),
          close: Number(V.close),
          volume: Number(V.volume) || 0
        })).filter((V) => Number.isFinite(V.close) && V.close > 0);
        u(z), h({
          name: ((v = w == null ? void 0 : w.stock_info) == null ? void 0 : v.name) || (w == null ? void 0 : w.name) || void 0,
          totalShares: Number((C = w == null ? void 0 : w.stock_info) == null ? void 0 : C.total_shares) || void 0,
          floatShares: Number((R = w == null ? void 0 : w.stock_info) == null ? void 0 : R.float_shares) || void 0
        });
        const T = (V) => ((V == null ? void 0 : V.rows) || []).map((B) => ({
          datetime: String(B.datetime || B.time || ""),
          close: Number(B.close),
          volume: Number(B.volume) || 0
        })).filter((B) => Number.isFinite(B.close) && B.close > 0);
        let F = await e.klineMinute(S).catch(() => null), b = T(F);
        b.length === 0 && z.length > 0 && (F = await e.klineMinute(S, z[z.length - 1].date).catch(() => null), b = T(F)), f || k({ rows: b, prevClose: Number(F == null ? void 0 : F.prev_close) || null, date: (F == null ? void 0 : F.date) ?? null });
      } catch {
      }
    })(), () => {
      f = !0;
    };
  }, [e, t.symbol]), M.useEffect(() => {
    const f = (S) => {
      S.key === "Escape" ? i() : S.key === "ArrowLeft" ? l() : S.key === "ArrowRight" && o();
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, [i, l, o]);
  const p = g === "half" ? 130 : 250, x = M.useMemo(() => s ? s.slice(-p) : [], [s, p]), a = x[x.length - 1] || null, d = M.useMemo(() => {
    const f = x.map((S) => S.close);
    return [yo(f, 5), yo(f, 10), yo(f, 20), yo(f, 60)];
  }, [x]);
  return /* @__PURE__ */ E.jsx(
    "div",
    {
      onClick: i,
      style: { position: "fixed", inset: 0, zIndex: 30, background: "rgba(5,8,12,0.72)", display: "flex", alignItems: "center", justifyContent: "center" },
      children: /* @__PURE__ */ E.jsxs(
        "div",
        {
          onClick: (f) => f.stopPropagation(),
          style: {
            width: "min(1240px, 94vw)",
            height: "min(780px, 92vh)",
            borderRadius: 12,
            border: "1px solid rgba(148,163,184,0.35)",
            background: "#0d1117",
            boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden"
          },
          children: [
            /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderBottom: "1px solid rgba(148,163,184,0.15)", flexShrink: 0 }, children: [
              /* @__PURE__ */ E.jsx("button", { onClick: l, disabled: n <= 0, style: ps(n <= 0), title: "上一只 (←)", children: "←" }),
              /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.9)", fontFamily: "ui-monospace, monospace" }, children: [
                n + 1,
                " / ",
                r
              ] }),
              /* @__PURE__ */ E.jsx("button", { onClick: o, disabled: n >= r - 1, style: ps(n >= r - 1), title: "下一只 (→)", children: "→" }),
              /* @__PURE__ */ E.jsx("span", { style: { flex: 1 } }),
              /* @__PURE__ */ E.jsx("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.85)" }, children: Cy(t.symbol) }),
              /* @__PURE__ */ E.jsx("button", { onClick: i, style: { ...ps(!1), width: 26 }, title: "关闭 (Esc)", children: "✕" })
            ] }),
            /* @__PURE__ */ E.jsxs("div", { style: { padding: "8px 14px 4px", flexShrink: 0 }, children: [
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }, children: [
                /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgba(148,163,184,0.9)" }, children: t.symbol }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 15 }, children: (c == null ? void 0 : c.name) || t.name }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 16 }, children: t.price > 0 ? t.price.toFixed(2) : "—" }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 13, color: Gh(t.pct) }, children: Ry(t.pct) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", fontSize: 11.5, color: "rgba(148,163,184,0.95)", marginTop: 3 }, children: [
                t.cap != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "市值 ",
                  fu(t.cap)
                ] }),
                (c == null ? void 0 : c.floatShares) != null && c.floatShares > 0 && a && /* @__PURE__ */ E.jsxs("span", { children: [
                  "流通值 ",
                  fu(c.floatShares * a.close)
                ] }),
                (a == null ? void 0 : a.volume) != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "成交量 ",
                  mu(a.volume)
                ] }),
                t.turnover != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "换手 ",
                  t.turnover.toFixed(2),
                  "%"
                ] }),
                t.industry && /* @__PURE__ */ E.jsxs("span", { children: [
                  "所属行业 ",
                  /* @__PURE__ */ E.jsx("span", { style: { color: "#e2e8f0" }, children: t.industry })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, minHeight: 0, display: "flex", gap: 10, padding: "4px 14px 12px" }, children: [
              /* @__PURE__ */ E.jsxs("div", { style: { flex: 1.15, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0, paddingBottom: 4 }, children: [
                  [["half", "半年"], ["year", "一年"]].map(([f, S]) => /* @__PURE__ */ E.jsx("button", { onClick: () => m(f), style: Ty(g === f), children: S }, f)),
                  a && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: Gt, fontFamily: "ui-monospace, monospace" }, children: [
                    a.date,
                    " 开 ",
                    a.open.toFixed(2),
                    " 高 ",
                    a.high.toFixed(2),
                    " 低 ",
                    a.low.toFixed(2),
                    " 收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: a.close >= a.open ? pa : ma }, children: a.close.toFixed(2) })
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { display: "flex", gap: 10, fontSize: 10.5, fontFamily: "ui-monospace, monospace", flexShrink: 0, paddingBottom: 2 }, children: Kh.map(([f, S], v) => {
                  const C = d[v], R = C.length ? C[C.length - 1] : null;
                  return /* @__PURE__ */ E.jsxs("span", { style: { color: S }, children: [
                    f,
                    ": ",
                    R != null ? R.toFixed(2) : "—"
                  ] }, f);
                }) }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ E.jsx(Py, { rows: x, mas: d, visible: p }) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0, paddingBottom: 4 }, children: [
                  /* @__PURE__ */ E.jsx("span", { style: { fontSize: 11.5, color: "rgba(148,163,184,0.9)" }, children: y != null && y.date ? `${y.date} 分时 (前复权)` : "分时" }),
                  y && y.rows.length > 0 && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: Gt, fontFamily: "ui-monospace, monospace" }, children: [
                    "收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: Zh(y.rows[y.rows.length - 1].close, y.prevClose) }, children: y.rows[y.rows.length - 1].close.toFixed(2) }),
                    y.prevClose ? ` 计 ${mu(y.rows.reduce((f, S) => f + S.volume, 0))}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ E.jsx(Ny, { rows: (y == null ? void 0 : y.rows) || [], prevClose: (y == null ? void 0 : y.prevClose) ?? null, date: (y == null ? void 0 : y.date) ?? null }) })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function Py({ rows: e, mas: t, visible: n }) {
  const r = M.useRef(null), l = M.useRef(null), o = Jh(r), [i, s] = M.useState(null), u = M.useRef(null);
  M.useEffect(() => {
    s(null);
  }, [e, n]);
  const c = i ? Math.max(0, Math.min(e.length - 2, Math.round(i.s))) : Math.max(0, e.length - n), h = i ? Math.max(c + 2, Math.min(e.length, Math.round(i.e))) : e.length, g = e.slice(c, h);
  M.useEffect(() => {
    const p = l.current;
    if (!p) return;
    const x = (a) => {
      a.preventDefault(), s((d) => {
        const f = d ? d.s : Math.max(0, e.length - n), S = d ? d.e : e.length, v = S - f, C = p.getBoundingClientRect(), R = Math.max(0, Math.min(1, (a.clientX - C.left - 8) / Math.max(1, C.width - 62))), w = f + v * R, z = a.deltaY > 0 ? 1.3 : 0.77;
        let T = w - (w - f) * z, F = w + (S - w) * z;
        return T = Math.max(0, T), F = Math.min(e.length, F), F - T < 15 && (T = Math.max(0, w - 7.5), F = Math.min(e.length, T + 15)), F - T > e.length && (T = 0, F = e.length), { s: T, e: F };
      });
    };
    return p.addEventListener("wheel", x, { passive: !1 }), () => p.removeEventListener("wheel", x);
  }, [e, n]);
  const m = (p) => {
    var x, a;
    (a = (x = p.target).setPointerCapture) == null || a.call(x, p.pointerId), u.current = { x: p.clientX, s: c, e: h };
  }, y = (p) => {
    const x = u.current, a = l.current;
    if (!x || !a) return;
    const d = a.getBoundingClientRect(), f = Math.max(1, d.width - 62), S = x.e - x.s, v = (p.clientX - x.x) / f * S;
    let C = x.s - v, R = x.e - v;
    C < 0 && (R -= C, C = 0), R > e.length && (C -= R - e.length, R = e.length), s({ s: C, e: R });
  }, k = () => {
    u.current = null;
  };
  return /* @__PURE__ */ E.jsxs("div", { ref: r, style: { position: "relative", width: "100%", height: "100%" }, children: [
    /* @__PURE__ */ E.jsx(
      "canvas",
      {
        ref: l,
        onPointerDown: m,
        onPointerMove: y,
        onPointerUp: k,
        onPointerCancel: k,
        style: { display: "block", cursor: u.current ? "grabbing" : "crosshair" }
      }
    ),
    (() => {
      if (o.w < 60 || o.h < 60) return null;
      const p = l.current;
      if (!p) return null;
      const x = qh(p, o.w, o.h);
      if (!x) return null;
      const a = g;
      if (a.length < 2)
        return x.fillStyle = Gt, x.font = "12px sans-serif", x.textAlign = "center", x.fillText("暂无日K数据", o.w / 2, o.h / 2), null;
      const d = Math.max(46, o.h * 0.22), f = o.h - d - 14, S = 8, C = o.w - S - 54, R = C / a.length, w = Math.max(1, Math.min(9, R * 0.66));
      let z = 1 / 0, T = -1 / 0;
      for (const Y of a)
        z = Math.min(z, Y.low), T = Math.max(T, Y.high);
      for (let Y = 0; Y < 4; Y++)
        for (let K = c; K < h; K++) {
          const P = t[Y][K];
          P != null && (z = Math.min(z, P), T = Math.max(T, P));
        }
      const F = (T - z) * 0.06;
      z -= F, T += F;
      const b = (Y) => 6 + (f - 12) * (1 - (Y - z) / (T - z));
      let V = 0;
      for (const Y of a) V = Math.max(V, Y.volume || 0);
      const B = ep(f, d, V);
      x.strokeStyle = pu, x.fillStyle = Gt, x.font = "10px ui-monospace, monospace", x.textAlign = "left", x.lineWidth = 1;
      for (let Y = 0; Y <= 4; Y++) {
        const K = 6 + (f - 12) * Y / 4;
        x.beginPath(), x.moveTo(S, K), x.lineTo(S + C, K), x.stroke(), x.fillText((T - (T - z) * Y / 4).toFixed(2), S + C + 4, K + 3);
      }
      const de = Math.max(1, Math.ceil(a.length / 6));
      x.textAlign = "center";
      for (let Y = 0; Y < a.length; Y += de) {
        const K = S + R * (Y + 0.5);
        x.beginPath(), x.moveTo(K, 6), x.lineTo(K, f), x.strokeStyle = pu, x.stroke(), x.fillStyle = Gt, x.fillText(a[Y].date.slice(5), K, f + 10);
      }
      for (let Y = 0; Y < a.length; Y++) {
        const K = a[Y], P = S + R * (Y + 0.5), D = K.close >= K.open, W = D ? pa : ma;
        x.strokeStyle = W, x.fillStyle = W, x.beginPath(), x.moveTo(P, b(K.high)), x.lineTo(P, b(K.low)), x.stroke();
        const O = b(K.open), q = b(K.close), te = Math.min(O, q), Me = Math.max(1, Math.abs(q - O));
        x.fillRect(P - w / 2, te, w, Me), x.fillStyle = D ? "rgba(255,92,92,0.55)" : "rgba(66,224,140,0.55)";
        const lt = B.y(K.volume || 0);
        x.fillRect(P - w / 2, lt, w, B.bottom - lt);
      }
      return t.forEach((Y, K) => {
        x.strokeStyle = Kh[K][1], x.lineWidth = 1.2, x.beginPath();
        let P = !1;
        for (let D = 0; D < a.length; D++) {
          const W = Y[c + D];
          if (W == null) {
            P = !1;
            continue;
          }
          const O = S + R * (D + 0.5), q = b(W);
          P ? x.lineTo(O, q) : (x.moveTo(O, q), P = !0);
        }
        x.stroke();
      }), x.fillStyle = Gt, x.textAlign = "left", x.fillText(mu(V), S + C + 4, B.bottom - 2), null;
    })()
  ] });
}
function Ny({ rows: e, prevClose: t, date: n }) {
  const r = M.useRef(null), l = M.useRef(null), o = Jh(r);
  return M.useEffect(() => {
    var S, v, C, R;
    const i = l.current;
    if (!i || o.w < 60 || o.h < 60) return;
    const s = qh(i, o.w, o.h);
    if (!s) return;
    if (e.length < 2) {
      s.fillStyle = Gt, s.font = "12px sans-serif", s.textAlign = "center", s.fillText("暂无分时数据", o.w / 2, o.h / 2);
      return;
    }
    const u = t ?? e[0].close, c = Math.max(46, o.h * 0.22), h = o.h - c - 14, g = 8, y = o.w - g - 54, k = Math.max(...e.map((w) => Math.abs(w.close - u)), u * 0.015) * 1.15, p = (w) => 6 + (h - 12) * (1 - (w - (u - k)) / (2 * k));
    let x = 0;
    for (const w of e) x = Math.max(x, w.volume || 0);
    const a = ep(h, c, x), d = (w) => g + y * w / (e.length - 1);
    s.font = "10px ui-monospace, monospace", s.lineWidth = 1;
    for (let w = 0; w <= 4; w++) {
      const z = 6 + (h - 12) * w / 4, T = u + k - 2 * k * w / 4, F = u > 0 ? (T - u) / u * 100 : 0;
      s.strokeStyle = pu, s.beginPath(), s.moveTo(g, z), s.lineTo(g + y, z), s.stroke(), s.fillStyle = Zh(T, u), s.textAlign = "left", s.fillText(T.toFixed(2), g + y + 4, z + 3), s.fillStyle = Gt, s.textAlign = "right", s.fillText(`${F > 0 ? "+" : ""}${F.toFixed(2)}%`, g - 2, z + 3), s.textAlign = "left";
    }
    s.strokeStyle = "rgba(148,163,184,0.5)", s.setLineDash([4, 4]), s.beginPath(), s.moveTo(g, p(u)), s.lineTo(g + y, p(u)), s.stroke(), s.setLineDash([]);
    for (let w = 0; w < e.length; w++) {
      const z = w === 0 ? e[w].close >= u : e[w].close >= e[w - 1].close;
      s.fillStyle = z ? "rgba(255,92,92,0.6)" : "rgba(66,224,140,0.6)";
      const T = d(w), F = Math.max(1, y / e.length * 0.7), b = a.y(e[w].volume || 0);
      s.fillRect(T - F / 2, b, F, a.bottom - b);
    }
    s.strokeStyle = "#4ade80", s.lineWidth = 1.3, s.beginPath(), e.forEach((w, z) => {
      const T = d(z), F = p(w.close);
      z === 0 ? s.moveTo(T, F) : s.lineTo(T, F);
    }), s.stroke(), s.lineTo(g + y, p(u)), s.lineTo(g, p(u)), s.closePath(), s.fillStyle = "rgba(74, 222, 128, 0.08)", s.fill(), s.fillStyle = Gt, s.textAlign = "center";
    const f = [
      [0, "09:30"],
      [Math.floor(e.length * 0.25), ((S = e[Math.floor(e.length * 0.25)]) == null ? void 0 : S.datetime.slice(-5)) || ""],
      [Math.floor(e.length * 0.5), ((v = e[Math.floor(e.length * 0.5)]) == null ? void 0 : v.datetime.slice(-5)) || ""],
      [Math.floor(e.length * 0.75), ((C = e[Math.floor(e.length * 0.75)]) == null ? void 0 : C.datetime.slice(-5)) || ""],
      [e.length - 1, ((R = e[e.length - 1]) == null ? void 0 : R.datetime.slice(-5)) || ""]
    ];
    for (const [w, z] of f)
      s.fillText(z, g + y * w / (e.length - 1), h + 10);
  }, [e, t, o, n]), /* @__PURE__ */ E.jsx("div", { ref: r, style: { position: "relative", width: "100%", height: "100%" }, children: /* @__PURE__ */ E.jsx("canvas", { ref: l, style: { display: "block" } }) });
}
const tp = "tsp-heatmap.";
function Ly(e, t, n) {
  const r = Wt(e, t);
  return n.indexOf(r) >= 0 ? r : t;
}
function Wt(e, t) {
  try {
    const n = localStorage.getItem(tp + e);
    return n == null ? t : JSON.parse(n);
  } catch {
    return t;
  }
}
function Ut(e, t) {
  try {
    localStorage.setItem(tp + e, JSON.stringify(t));
  } catch {
  }
}
const vo = [
  { key: "today", label: "今日", days: 0 },
  { key: "d5", label: "5日", days: 6 },
  { key: "d10", label: "10日", days: 11 },
  { key: "d30", label: "30日", days: 31 },
  { key: "y1", label: "一年", days: 250 }
], ms = { industry: "行业", concept: "概念" }, rf = [
  { label: "全部", min: null, max: null },
  { label: "±3%", min: -3, max: 3 },
  { label: "±5%", min: -5, max: 5 },
  { label: "0~5%", min: 0, max: 5 },
  { label: "5~10%", min: 5, max: 10 },
  { label: "-5~0%", min: -5, max: 0 },
  { label: "-10~-5%", min: -10, max: -5 }
], lf = 1, of = 8;
function sf(e) {
  const [t, n] = e.split(".");
  return `https://xueqiu.com/S/${n === "SH" ? "SH" : n === "BJ" ? "BJ" : "SZ"}${t}`;
}
function Fy({ api: e }) {
  const [t, n] = M.useState(() => Om("heatmap.theme")), [r, l] = M.useState(() => Ki());
  M.useEffect(() => {
    if (t === "host")
      return l(Ki()), Hm(() => l(Ki()));
  }, [t]);
  const o = t === "host" ? r : t === "dark", [i, s] = M.useState(() => Wt("scope", "all")), [u, c] = M.useState(() => Wt("dimension", "industry")), [h, g] = M.useState(() => Ly("period", "today", vo.map((_) => _.key))), [m, y] = M.useState(() => Eg(Wt("sizeMode", "float"))), [k, p] = M.useState(() => Wt("colorMode", "red_up")), [x, a] = M.useState(() => Wt("themeId", "classic")), [d, f] = M.useState(() => Wt("borders", !0)), [S, v] = M.useState(() => Wt("autoRefresh", !0)), [C, R] = M.useState(() => Wt("viewMode", "2d") === "3d"), [w, z] = M.useState({ width: 0, height: 0 }), [T, F] = M.useState("all"), [b, V] = M.useState(0), [B, de] = M.useState(null);
  M.useEffect(() => void Ut("scope", i), [i]), M.useEffect(() => void Ut("dimension", u), [u]), M.useEffect(() => void Ut("period", h), [h]), M.useEffect(() => void Ut("sizeMode", m), [m]), M.useEffect(() => void Ut("colorMode", k), [k]), M.useEffect(() => void Ut("themeId", x), [x]), M.useEffect(() => void Ut("borders", d), [d]), M.useEffect(() => void Ut("autoRefresh", S), [S]), M.useEffect(() => void Ut("viewMode", C ? "3d" : "2d"), [C]);
  const [Y, K] = M.useState(null), [P, D] = M.useState([]), W = M.useRef(0), [O, q] = M.useState(null), [te, Me] = M.useState(null), [lt, He] = M.useState(!0), [dt, Ln] = M.useState(""), [ir, It] = M.useState(0), [Bl, rn] = M.useState(null), [Fn, St] = M.useState({}), [pe, Be] = M.useState(""), [kt, jt] = M.useState({}), [At, Dt] = M.useState({}), Ot = M.useRef(0), sr = M.useCallback(async () => {
    He(!0), Ln("");
    try {
      const [_, L, A] = await Promise.all([
        Lc(e),
        jc(e),
        tg(e)
      ]);
      q(L), Me(A), K(_.asOf), It(Date.now()), W.current = Date.now(), D(_.stocks), It(Date.now());
      const I = _.stocks.filter((Q) => !Q.name || Q.name === Q.symbol).map((Q) => Q.symbol);
      I.length > 0 && Jm(e, I).then((Q) => {
        Q.size > 0 && D((G) => eg(G, Q));
      });
    } catch (_) {
      Ln((_ == null ? void 0 : _.message) || String(_));
    } finally {
      He(!1);
    }
    try {
      const _ = await e.extDataList(), L = _ == null ? void 0 : _.items;
      jt({
        industry: Fc(L, "industry") ?? void 0,
        concept: Fc(L, "concept") ?? void 0
      });
    } catch {
      jt({});
    }
  }, [e]), [ur, ar] = M.useState("刷新"), Xr = M.useRef(!1), ln = M.useCallback(async () => {
    const _ = Date.now();
    if (!(_ - Ot.current < 2e3)) {
      Ot.current = _;
      try {
        const L = await Lc(e);
        K(L.asOf), It(Date.now()), W.current = Date.now(), D(qm(L.stocks)), It(_);
      } catch {
      }
    }
  }, [e]), Si = M.useCallback(async () => {
    if (Xr.current) return;
    Xr.current = !0, ar("刷新中…");
    const _ = Date.now();
    try {
      await ln();
    } finally {
      const L = Math.max(0, 600 - (Date.now() - _));
      window.setTimeout(() => {
        ar("✓ 已刷新 " + (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)), window.setTimeout(() => {
          Xr.current = !1, ar("刷新");
        }, 1500);
      }, L);
    }
  }, [ln]), In = rf[b], Ul = M.useMemo(
    () => Zm(P, At[u] || null, u),
    [P, At, u]
  ), $t = M.useMemo(
    () => Ul.filter((_) => lg(_.symbol, i, te)),
    [Ul, i, te]
  ), cr = h === "today" ? void 0 : Fn[`${h}:${i}`], Ie = M.useMemo(
    () => $t.flatMap((_) => {
      const L = h === "today" ? _.pct : (cr == null ? void 0 : cr.get(_.symbol)) ?? _.pct;
      return L == null ? [] : T === "up" && L <= Wr ? [] : T === "down" && L >= -Wr ? [] : In.min != null && L < In.min ? [] : In.max != null && L > In.max ? [] : B && (B.level === 1 ? (_.industry1 || null) !== B.name : _.industry !== B.name) ? [] : [L === _.pct ? _ : { ..._, pct: L }];
    }),
    [$t, h, cr, T, In, B]
  ), on = M.useMemo(() => {
    const _ = _g(m), L = ag(Ie, _), A = L.reduce((Ge, $n) => Ge + $n.value, 0);
    if (A <= 0 || w.width <= 0) return L;
    const I = 24 * 16 / (w.width * w.height);
    if (!L.some((Ge) => Ge.value / A < I)) return L;
    const Q = /* @__PURE__ */ new Set(), G = [];
    let Ue = 0;
    for (const Ge of L)
      if (!(Ge.value / A >= I))
        for (const $n of Ge.subs)
          for (const Bt of $n.stocks)
            Q.has(Bt.symbol) || (Q.add(Bt.symbol), G.push(Bt), Ue += Bt._v);
    const Et = {
      name: "其他",
      subs: [{ name: "其他", full: "其他", stocks: G, value: Ue }],
      value: Ue,
      nest: !1
    };
    return [...L.filter((Ge) => Ge.value / A >= I), Et];
  }, [Ie, m, w]), j = M.useMemo(() => on.reduce((_, L) => _ + L.subs.length, 0), [on]), H = M.useMemo(
    () => [...new Set($t.map((_) => _.industry).filter((_) => !!_))].sort(
      (_, L) => _.localeCompare(L, "zh-CN")
    ),
    [$t]
  ), U = M.useMemo(() => {
    const _ = [...og];
    if (te) {
      _.push({ key: "wl:__all__", label: "自选(全部)" });
      for (const L of te.groups) _.push({ key: `wl:${L.id}`, label: `自选·${L.name}` });
    }
    return _;
  }, [te]), Z = kt[u], le = At[u] != null;
  M.useEffect(() => {
    co(ee.current) || sr();
  }, [sr]), M.useEffect(() => {
    const _ = window.setInterval(() => {
      !co(ee.current) && pr() && jc(e).then(q);
    }, 3e4);
    return () => window.clearInterval(_);
  }, [e]), M.useEffect(() => {
    if (!S) {
      rn(null);
      return;
    }
    let _ = 0, L = 0, A = !1;
    const Q = rg(() => {
      L || (L = window.setTimeout(() => {
        L = 0, !(A || co(ee.current)) && (!pr() && W.current || ln());
      }, pr() ? 1200 : 3e5));
    }, (G) => {
      A || (rn(G), !G && !_ ? _ = window.setInterval(() => {
        !co(ee.current) && pr() && ln();
      }, 15e3) : G && _ && (window.clearInterval(_), _ = 0));
    });
    return () => {
      A = !0, Q.close(), L && window.clearTimeout(L), _ && window.clearInterval(_);
    };
  }, [S, ln]), M.useEffect(() => {
    if (At[u]) return;
    const _ = kt[u];
    if (!_) return;
    let L = !1;
    return Xm(e, _).then((A) => {
      L || Dt((I) => ({ ...I, [u]: A }));
    }).catch(() => {
      L || Dt((A) => ({ ...A, [u]: /* @__PURE__ */ new Map() }));
    }), () => {
      L = !0;
    };
  }, [e, u, At, kt]);
  const X = M.useMemo(() => $t.map((_) => _.symbol).join(","), [$t]);
  M.useEffect(() => {
    var I;
    if (h === "today" || Fn[`${h}:${i}`] || $t.length === 0) return;
    const _ = ((I = vo.find((Q) => Q.key === h)) == null ? void 0 : I.days) ?? 0;
    if (!_) return;
    const L = X ? X.split(",") : [];
    let A = !1;
    return Be("加载历史行情 0%"), ng(e, L, _, (Q, G) => {
      A || Be(`加载历史行情 ${Math.round(Q / Math.max(1, G) * 100)}%`);
    }, () => A).then(({ map: Q, failedChunks: G, observedBars: Ue }) => {
      if (!(A || G < 0)) {
        if (Q.size === 0 && G > 0) {
          Be("历史行情拉取失败, 将在下轮重试");
          return;
        }
        Q.size > 0 && St((Et) => ({ ...Et, [`${h}:${i}`]: Q })), G > 0 ? Be(`部分历史数据缺失 (${G} 批失败)`) : _ > 90 && Ue > 0 && Ue < 200 ? Be(`「一年」按近 ${Ue} 交易日计算(接口上限)`) : Be("");
      }
    }), () => {
      A = !0;
    };
  }, [e, h, Fn, i, X]);
  const ee = M.useRef(null), Te = M.useRef(null), Ee = M.useRef(null), Xe = M.useRef(null), [ye, Ke] = M.useState({ x: 0, y: 0, scale: 1 }), [Ht, sn] = M.useState(!1), [Mt, jn] = M.useState(null), [fr, un] = M.useState(null), [Kr, dr] = M.useState({ cx: 0, cy: 0 }), [ot, ve] = M.useState(null), [An, Wl] = M.useState(null), Vl = M.useRef({ stockRects: [], boardRects: [], subRects: [] }), Dn = M.useRef({ left: 0, top: 0 }), On = M.useMemo(() => mg(on, w.width, w.height, d), [on, w, d]);
  Vl.current = On;
  const ga = M.useMemo(
    () => C && On.stockRects.length > 0 ? Rg(On, Cg(Ie), w) : null,
    [C, On, Ie, w]
  ), [ya, np] = M.useState(1), [rp, lp] = M.useState(!1);
  M.useEffect(() => {
    var G;
    const _ = ee.current, L = Te.current;
    if (!_ || !L) return;
    const A = () => {
      L.style.zoom = "1", L.style.flexWrap = "nowrap";
      const Ue = getComputedStyle(L), Et = parseFloat(Ue.paddingLeft) + parseFloat(Ue.paddingRight), Ge = L.scrollWidth, $n = Math.max(50, _.clientWidth - Et);
      let Bt = 1;
      Ge > $n + 1 && Ge > 0 && (Bt = Math.max(0.7, ($n - 4) / Ge));
      const ka = Ge * Bt > $n + 1;
      L.style.zoom = String(Bt), L.style.flexWrap = ka ? "wrap" : "nowrap", np(Bt), lp(ka);
    };
    A();
    const I = new ResizeObserver(() => A());
    I.observe(_);
    const Q = new MutationObserver(() => A());
    return Q.observe(L, { childList: !0, subtree: !0, characterData: !0 }), (G = document.fonts) == null || G.ready.then(() => A()).catch(() => {
    }), () => {
      I.disconnect(), Q.disconnect();
    };
  }, []), M.useEffect(() => {
    const _ = Ee.current;
    if (!_) return;
    const L = new ResizeObserver((A) => {
      for (const Q of A) {
        const G = Q.contentRect;
        z({ width: Math.floor(G.width), height: Math.floor(G.height) });
      }
      const I = _.getBoundingClientRect();
      Dn.current = { left: I.left, top: I.top };
    });
    return L.observe(_), () => L.disconnect();
  }, []), M.useEffect(() => {
    Ke((_) => po(w.width, w.height, _.scale, _.x, _.y));
  }, [w]), M.useEffect(() => {
    Ke({ x: 0, y: 0, scale: 1 });
  }, [B, i, u]);
  const bl = dg(x), ht = k === "red_up";
  M.useEffect(() => {
    const _ = Xe.current;
    if (!_ || C || w.width <= 0 || w.height <= 0) return;
    const L = window.requestAnimationFrame(() => {
      const A = _.getContext("2d");
      if (!A) return;
      const I = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), Q = Math.floor(w.width * I), G = Math.floor(w.height * I);
      (_.width !== Q || _.height !== G) && (_.width = Q, _.height = G, _.style.width = `${w.width}px`, _.style.height = `${w.height}px`);
      try {
        Ah(A, {
          layout: On,
          view: ye,
          cssWidth: w.width,
          cssHeight: w.height,
          theme: bl,
          redUp: ht,
          borders: d,
          hoverStock: Mt,
          hoverHeader: fr,
          selectedSymbol: ot
        });
      } catch {
      }
    });
    return () => window.cancelAnimationFrame(L);
  }, [On, ye, w, bl, ht, d, Mt, fr, ot, C]);
  const va = M.useCallback(
    (_, L) => ({
      x: (_ - Dn.current.left - ye.x) / ye.scale,
      y: (L - Dn.current.top - ye.y) / ye.scale
    }),
    [ye]
  ), Yl = M.useCallback(
    (_, L) => {
      const A = va(_, L);
      for (const I of Vl.current.stockRects)
        if (A.x >= I.x && A.x <= I.x + I.width && A.y >= I.y && A.y <= I.y + I.height)
          return { stock: I, header: null, board: I.boardName, sub: I.subName };
      for (const I of Vl.current.subRects)
        if (I.titleHeight > 0 && A.x >= I.x && A.x <= I.x + I.width && A.y >= I.y && A.y <= I.y + I.titleHeight)
          return { stock: null, header: { level: 2, name: I.full }, board: I.boardName, sub: I.full };
      for (const I of Vl.current.boardRects)
        if (I.titleHeight > 0 && A.x >= I.x && A.x <= I.x + I.width && A.y >= I.y && A.y <= I.y + I.titleHeight)
          return { stock: null, header: { level: 1, name: I.name }, board: I.name, sub: null };
      return { stock: null, header: null, board: null, sub: null };
    },
    [va]
  ), Gr = M.useRef(null), ki = M.useRef(null), je = M.useRef(0);
  M.useEffect(() => () => {
    je.current && window.clearTimeout(je.current);
  }, []);
  const op = M.useCallback(
    (_) => {
      var L, A;
      _.button === 0 && (Gr.current = { sx: _.clientX, sy: _.clientY, vx: ye.x, vy: ye.y, moved: !1 }, sn(!0), (A = (L = _.target).setPointerCapture) == null || A.call(L, _.pointerId));
    },
    [ye]
  ), ip = M.useCallback(
    (_) => {
      const L = Gr.current;
      if (L) {
        const I = _.clientX - L.sx, Q = _.clientY - L.sy;
        Math.abs(I) + Math.abs(Q) > 3 && (L.moved = !0), Ke((G) => po(w.width, w.height, G.scale, L.vx + I, L.vy + Q));
        return;
      }
      const A = Yl(_.clientX, _.clientY);
      jn((I) => {
        var Q;
        return (I == null ? void 0 : I.stock.symbol) === ((Q = A.stock) == null ? void 0 : Q.stock.symbol) ? I : A.stock;
      }), un(
        (I) => I && A.header && I.level === A.header.level && I.name === A.header.name ? I : A.header
      ), dr({ cx: _.clientX - Dn.current.left, cy: _.clientY - Dn.current.top });
    },
    [Yl, w]
  ), sp = M.useCallback(
    (_) => {
      const L = Gr.current;
      if (Gr.current = null, sn(!1), L && L.moved) return;
      const A = Yl(_.clientX, _.clientY);
      if (A.header)
        je.current && (window.clearTimeout(je.current), je.current = 0), de(
          (I) => I && I.level === A.header.level && I.name === A.header.name ? null : A.header
        );
      else if (A.stock) {
        const I = A.stock.stock.symbol, Q = Date.now(), G = ki.current;
        if (G && G.symbol === I && Q - G.t < 350) {
          ki.current = null, je.current && (window.clearTimeout(je.current), je.current = 0), window.open(sf(I), "_blank", "noopener");
          return;
        }
        ki.current = { symbol: I, t: Q }, ve(I), je.current && window.clearTimeout(je.current), je.current = window.setTimeout(() => {
          je.current = 0, Wl(Ie.findIndex((Ue) => Ue.symbol === I));
        }, 330);
      } else A.board || (je.current && (window.clearTimeout(je.current), je.current = 0), ve(null));
    },
    [Yl, Ie]
  ), up = M.useCallback(() => {
    Gr.current = null, sn(!1);
  }, []), ap = M.useCallback(() => {
    jn(null), un(null), dr({ cx: 0, cy: 0 });
  }, []);
  M.useEffect(() => {
    const _ = Xe.current;
    if (!_) return;
    const L = (A) => {
      A.preventDefault();
      const I = A.clientX - Dn.current.left, Q = A.clientY - Dn.current.top;
      Ke((G) => {
        const Ue = Math.exp(-A.deltaY * 15e-4), Et = Math.max(lf, Math.min(of, G.scale * Ue));
        return Et === G.scale ? G : po(
          w.width,
          w.height,
          Et,
          I - (I - G.x) * Et / G.scale,
          Q - (Q - G.y) * Et / G.scale
        );
      });
    };
    return _.addEventListener("wheel", L, { passive: !1 }), () => _.removeEventListener("wheel", L);
  }, [w, C]);
  const cp = M.useCallback(() => Ke({ x: 0, y: 0, scale: 1 }), []), wa = M.useCallback((_) => {
    Ke((L) => {
      const A = Math.max(lf, Math.min(of, L.scale * _));
      if (A === L.scale) return L;
      const I = w.width / 2, Q = w.height / 2;
      return po(w.width, w.height, A, I - (I - L.x) * A / L.scale, Q - (Q - L.y) * A / L.scale);
    });
  }, [w]), fp = Ht ? "grabbing" : Mt || fr ? "pointer" : "grab", xa = (Mt == null ? void 0 : Mt.stock) || null, Sa = hg(bl, ht);
  return /* @__PURE__ */ E.jsxs("div", { ref: ee, style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: o ? "#10141b" : "#050505", color: "#e2e8f0", fontSize: 13, overflow: "hidden", filter: o ? void 0 : Um }, children: [
    /* @__PURE__ */ E.jsxs("div", { ref: Te, style: { display: "flex", flexWrap: rp ? "wrap" : "nowrap", alignItems: "center", gap: 6, padding: "8px 10px", borderBottom: "1px solid rgba(148,163,184,0.18)", background: "#141821", zoom: ya, whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ E.jsx(wo, { value: i, onChange: (_) => {
        s(_), de(null);
      }, options: U, title: "市场范围" }),
      /* @__PURE__ */ E.jsx(
        Wn,
        {
          value: u,
          onChange: (_) => {
            _ !== u && (c(_), de(null));
          },
          options: [{ key: "industry", label: "按行业" }, { key: "concept", label: "按概念" }]
        }
      ),
      /* @__PURE__ */ E.jsx(
        Wn,
        {
          value: C ? "3d" : "2d",
          onChange: (_) => R(_ === "3d"),
          options: [{ key: "2d", label: "二维" }, { key: "3d", label: "三维" }],
          title: "渲染模式: 二维 treemap / 三维城市视图"
        }
      ),
      /* @__PURE__ */ E.jsx(
        wo,
        {
          value: (B == null ? void 0 : B.level) === 2 ? B.name : "",
          onChange: (_) => de(_ ? { level: 2, name: _ } : null),
          options: [{ key: "", label: B ? "返回全部板块" : "聚焦板块…" }, ...H.map((_) => ({ key: _, label: _ }))],
          title: "板块下钻 (二级)"
        }
      ),
      /* @__PURE__ */ E.jsx(
        Wn,
        {
          value: h,
          onChange: (_) => {
            _ !== h && (g(_), Be(""));
          },
          options: vo.map((_) => ({ key: _.key, label: _.label }))
        }
      ),
      pe && /* @__PURE__ */ E.jsx("span", { style: { color: "#f6d36d", fontSize: 11, whiteSpace: "nowrap" }, children: pe }),
      /* @__PURE__ */ E.jsx(Wn, { value: m, onChange: (_) => y(_), options: [{ key: "float", label: "流通市值" }, { key: "total", label: "总市值" }, { key: "amount", label: "成交额" }], title: "面积口径" }),
      /* @__PURE__ */ E.jsx(Wn, { value: T, onChange: (_) => F(_), options: [{ key: "all", label: "全部" }, { key: "up", label: "上涨" }, { key: "down", label: "下跌" }] }),
      /* @__PURE__ */ E.jsx(wo, { value: String(b), onChange: (_) => V(Number(_)), options: rf.map((_, L) => ({ key: String(L), label: `涨跌 ${_.label}` })), title: "涨跌幅区间" }),
      /* @__PURE__ */ E.jsx(Wn, { value: k, onChange: (_) => p(_), options: [{ key: "red_up", label: "红涨绿跌" }, { key: "green_up", label: "绿涨红跌" }] }),
      /* @__PURE__ */ E.jsx(wo, { value: x, onChange: a, options: cu.map((_) => ({ key: _.id, label: `配色·${_.name}` })), title: "配色主题" }),
      /* @__PURE__ */ E.jsx(uf, { checked: d, onChange: f, label: "边框" }),
      /* @__PURE__ */ E.jsx(uf, { checked: S, onChange: v, label: "实时刷新" }),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => void Si(),
          disabled: ur !== "刷新",
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer", opacity: ur !== "刷新" ? 0.6 : 1 },
          title: "立即刷新快照",
          children: ur
        }
      ),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => {
            const _ = Bm(t);
            n(_), $m("heatmap.theme", _);
          },
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer" },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)",
          children: t === "host" ? "🖥 跟随面板" : o ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#e2e8f0" }, children: [
        pe && /* @__PURE__ */ E.jsx("span", { style: { color: "#f6d36d" }, children: pe }),
        !Z && /* @__PURE__ */ E.jsxs("span", { style: { color: "#f6d36d" }, children: [
          "未找到",
          ms[u],
          "数据(平铺展示)"
        ] }),
        Z && !le && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          ms[u],
          "加载中…"
        ] }),
        /* @__PURE__ */ E.jsx("span", { style: { fontSize: 10, lineHeight: 1.35 }, children: Y ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
          "数据日 ",
          Y,
          /* @__PURE__ */ E.jsx("br", {}),
          "更新 ",
          ir ? yg(ir) : "--",
          " · ",
          /* @__PURE__ */ E.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: pr() ? Bl === !1 ? "#f59e0b" : "#22c55e" : "#8b93a3", display: "inline-block" } }),
            pr() ? Bl === !1 ? "轮询" : "实时中" : "已收盘"
          ] })
        ] }) : "" })
      ] })
    ] }),
    (O == null ? void 0 : O.breadth) && /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, padding: "6px 12px", borderBottom: "1px solid rgba(148,163,184,0.14)", background: "#12161e", fontSize: 12, zoom: ya }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "上涨 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Un(1, ht) }, children: O.breadth.up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 平 ",
          O.breadth.flat,
          " / "
        ] }),
        "下跌 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Un(-1, ht) }, children: O.breadth.down })
      ] }),
      O.amount && /* @__PURE__ */ E.jsxs("span", { children: [
        "成交额 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: "#e2e8f0" }, children: Eh(O.amount.total) })
      ] }),
      O.limit && /* @__PURE__ */ E.jsxs("span", { children: [
        "涨停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Un(1, ht) }, children: O.limit.limit_up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 炸板 ",
          O.limit.broken,
          " / "
        ] }),
        "跌停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Un(-1, ht) }, children: O.limit.limit_down }),
        O.limit.max_boards > 0 && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " · 最高",
          O.limit.max_boards,
          "板"
        ] })
      ] }),
      O.emotion && /* @__PURE__ */ E.jsxs("span", { children: [
        "情绪 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Un(O.emotion.score - 50, ht) }, children: O.emotion.score }),
        " ",
        /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.8)" }, children: O.emotion.label })
      ] }),
      O.indices && O.indices.length > 0 && /* @__PURE__ */ E.jsx("span", { style: { display: "flex", gap: 10, flexWrap: "wrap" }, children: O.indices.map((_) => {
        const L = typeof _.change_pct == "number" ? _.change_pct : null;
        return /* @__PURE__ */ E.jsxs("span", { children: [
          _.name || _.symbol,
          " ",
          /* @__PURE__ */ E.jsx("b", { style: { color: Un(L, ht) }, children: L == null ? "—" : Qr(L) })
        ] }, _.symbol);
      }) })
    ] }),
    dt && /* @__PURE__ */ E.jsxs("div", { style: { margin: "10px 12px 0", padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(239,68,68,0.35)", background: "rgba(239,68,68,0.08)", color: "#fca5a5", display: "flex", gap: 10, alignItems: "center" }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "快照加载失败: ",
        dt
      ] }),
      /* @__PURE__ */ E.jsx("button", { onClick: () => void sr(), style: jy, children: "重试" })
    ] }),
    lt && P.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.8)" }, children: "加载全市场快照…" }),
    !lt && P.length === 0 && !dt && /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 8, alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", padding: 20, textAlign: "center" }, children: [
      /* @__PURE__ */ E.jsx("div", { children: "暂无市场快照数据" }),
      /* @__PURE__ */ E.jsx("div", { style: { fontSize: 12, opacity: 0.75 }, children: "请先在面板「数据」页完成一次日线同步; 或在「设置 → 数据源」启用行情源后重试。" })
    ] }),
    /* @__PURE__ */ E.jsxs(
      "div",
      {
        ref: Ee,
        style: { position: "relative", flex: 1, minHeight: 200, overflow: "hidden", paddingBottom: 26 },
        onPointerLeave: ap,
        children: [
          !C && /* @__PURE__ */ E.jsx(
            "canvas",
            {
              ref: Xe,
              style: { display: "block", width: "100%", height: "100%", cursor: fp, touchAction: "none" },
              onPointerDown: op,
              onPointerMove: ip,
              onPointerUp: sp,
              onPointerCancel: up
            }
          ),
          C && ga && /* @__PURE__ */ E.jsx(
            My,
            {
              layout: ga,
              layout2d: On,
              cssSize: { w: w.width, h: w.height },
              theme: bl,
              redUp: ht,
              borders: d,
              isDark: o,
              selectedSymbol: ot,
              onSelect: ve,
              onOpen: (_) => window.open(sf(_), "_blank", "noopener"),
              onFallback: () => R(!1),
              sizeLabel: qi(m),
              gradient: Sa
            }
          ),
          !C && xa && /* @__PURE__ */ E.jsx(
            "div",
            {
              style: {
                ...Oh,
                left: Math.min(Kr.cx + 14, Math.max(0, w.width - 230)),
                top: Math.min(Kr.cy + 14, Math.max(0, w.height - 160))
              },
              children: /* @__PURE__ */ E.jsx(
                Dh,
                {
                  stock: xa,
                  pctLabel: vo.find((_) => _.key === h).label,
                  sizeLabel: qi(m),
                  redUp: ht
                }
              )
            }
          ),
          !C && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, bottom: 40, display: "flex", flexDirection: "column", gap: 6, zIndex: 10 }, children: [
            /* @__PURE__ */ E.jsx(Kn, { label: "＋", title: "放大", onClick: () => wa(1.3) }),
            /* @__PURE__ */ E.jsx(Kn, { label: "－", title: "缩小", onClick: () => wa(1 / 1.3) }),
            /* @__PURE__ */ E.jsx(Kn, { label: "⌂", title: "重置视图", onClick: cp })
          ] }),
          B && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 12, top: 10, zIndex: 10, display: "flex", gap: 8, alignItems: "center" }, children: /* @__PURE__ */ E.jsxs(
            "button",
            {
              onClick: () => de(null),
              style: { height: 26, padding: "0 12px", borderRadius: 999, border: "1px solid rgba(246,211,109,0.5)", background: "rgba(246,211,109,0.12)", color: "#f6d36d", fontSize: 12, cursor: "pointer" },
              children: [
                "◀ ",
                B.name,
                " · 点击返回全部"
              ]
            }
          ) }),
          !lt && P.length > 0 && Ie.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.75)", fontSize: 13, pointerEvents: "none" }, children: "当前筛选条件下无个股" }),
          !C && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", fontSize: 10.5, color: "rgba(148,163,184,0.85)" }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "-4%" }),
            /* @__PURE__ */ E.jsx("span", { style: { flex: 1, height: 8, borderRadius: 4, background: Sa, opacity: 0.9 } }),
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "+4%" }),
            /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: 10 }, children: [
              ms[u],
              " · 面积 = ",
              qi(m),
              " · 板块标题: 加权涨幅 + ",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#fca5a5" }, children: "涨" }),
              "/",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#86efac" }, children: "跌" }),
              "家数 · ",
              Ie.length,
              " 只 · ",
              on.length,
              " 板",
              j > on.length ? ` / ${j} 子板块` : ""
            ] })
          ] })
        ]
      }
    ),
    An != null && Ie[An] && /* @__PURE__ */ E.jsx(
      zy,
      {
        api: e,
        stock: Ie[An],
        index: An,
        total: Ie.length,
        onPrev: () => Wl((_) => Math.max(0, (_ ?? 0) - 1)),
        onNext: () => Wl((_) => Math.min(Ie.length - 1, (_ ?? 0) + 1)),
        onClose: () => Wl(null)
      }
    )
  ] });
}
const Iy = {
  height: 26,
  padding: "0 6px",
  borderRadius: 6,
  border: "1px solid rgba(148,163,184,0.3)",
  background: "#1a2029",
  color: "#e2e8f0",
  fontSize: 12,
  maxWidth: 180
};
function wo({ value: e, onChange: t, options: n, title: r }) {
  return /* @__PURE__ */ E.jsx("select", { value: e, onChange: (l) => t(l.target.value), style: Iy, title: r, children: n.map((l) => /* @__PURE__ */ E.jsx("option", { value: l.key, children: l.label }, l.key)) });
}
function uf({ checked: e, onChange: t, label: n }) {
  return /* @__PURE__ */ E.jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, cursor: "pointer", color: "rgba(226,232,240,0.85)", userSelect: "none" }, children: [
    /* @__PURE__ */ E.jsx("input", { type: "checkbox", checked: e, onChange: (r) => t(r.target.checked), style: { accentColor: "var(--accent, #3b82f6)" } }),
    n
  ] });
}
const jy = {
  height: 24,
  padding: "0 12px",
  borderRadius: 6,
  border: "1px solid rgba(252,165,165,0.5)",
  background: "transparent",
  color: "#fca5a5",
  fontSize: 12,
  cursor: "pointer"
};
function Ay(e, t) {
  e.style.position = "relative";
  const n = _y(e), r = (t == null ? void 0 : t.api) ?? (Gi == null ? void 0 : Gi.api), l = Sh(e);
  return l.render(/* @__PURE__ */ E.jsx(Fy, { api: r })), () => {
    n(), l.unmount();
  };
}
const Dy = {
  id: "tickflow.heatmap",
  apiVersion: 1,
  routes: [
    {
      id: "heatmap",
      path: "/heatmap",
      mount: Ay
    }
  ],
  navigation: [
    { id: "heatmap", routeId: "heatmap", label: "热力图", icon: "Activity" }
  ]
};
export {
  Dy as default
};
