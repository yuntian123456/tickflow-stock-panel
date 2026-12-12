var Vc = { exports: {} }, Wo = {}, Yc = { exports: {} }, Z = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xl = Symbol.for("react.element"), Xh = Symbol.for("react.portal"), Kh = Symbol.for("react.fragment"), Gh = Symbol.for("react.strict_mode"), Zh = Symbol.for("react.profiler"), Jh = Symbol.for("react.provider"), qh = Symbol.for("react.context"), ep = Symbol.for("react.forward_ref"), tp = Symbol.for("react.suspense"), np = Symbol.for("react.memo"), rp = Symbol.for("react.lazy"), aa = Symbol.iterator;
function lp(e) {
  return e === null || typeof e != "object" ? null : (e = aa && e[aa] || e["@@iterator"], typeof e == "function" ? e : null);
}
var bc = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Qc = Object.assign, Xc = {};
function kr(e, t, n) {
  this.props = e, this.context = t, this.refs = Xc, this.updater = n || bc;
}
kr.prototype.isReactComponent = {};
kr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
kr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Kc() {
}
Kc.prototype = kr.prototype;
function eu(e, t, n) {
  this.props = e, this.context = t, this.refs = Xc, this.updater = n || bc;
}
var tu = eu.prototype = new Kc();
tu.constructor = eu;
Qc(tu, kr.prototype);
tu.isPureReactComponent = !0;
var ca = Array.isArray, Gc = Object.prototype.hasOwnProperty, nu = { current: null }, Zc = { key: !0, ref: !0, __self: !0, __source: !0 };
function Jc(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) Gc.call(t, r) && !Zc.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) l.children = n;
  else if (1 < s) {
    for (var u = Array(s), a = 0; a < s; a++) u[a] = arguments[a + 2];
    l.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) l[r] === void 0 && (l[r] = s[r]);
  return { $$typeof: xl, type: e, key: o, ref: i, props: l, _owner: nu.current };
}
function op(e, t) {
  return { $$typeof: xl, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function ru(e) {
  return typeof e == "object" && e !== null && e.$$typeof === xl;
}
function ip(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var fa = /\/+/g;
function hi(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? ip("" + e.key) : t.toString(36);
}
function oo(e, t, n, r, l) {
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
        case xl:
        case Xh:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + hi(i, 0) : r, ca(l) ? (n = "", e != null && (n = e.replace(fa, "$&/") + "/"), oo(l, t, n, "", function(a) {
    return a;
  })) : l != null && (ru(l) && (l = op(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(fa, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", ca(e)) for (var s = 0; s < e.length; s++) {
    o = e[s];
    var u = r + hi(o, s);
    i += oo(o, t, n, u, l);
  }
  else if (u = lp(e), typeof u == "function") for (e = u.call(e), s = 0; !(o = e.next()).done; ) o = o.value, u = r + hi(o, s++), i += oo(o, t, n, u, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function jl(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return oo(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function sp(e) {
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
var Oe = { current: null }, io = { transition: null }, up = { ReactCurrentDispatcher: Oe, ReactCurrentBatchConfig: io, ReactCurrentOwner: nu };
function qc() {
  throw Error("act(...) is not supported in production builds of React.");
}
Z.Children = { map: jl, forEach: function(e, t, n) {
  jl(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return jl(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return jl(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!ru(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
Z.Component = kr;
Z.Fragment = Kh;
Z.Profiler = Zh;
Z.PureComponent = eu;
Z.StrictMode = Gh;
Z.Suspense = tp;
Z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = up;
Z.act = qc;
Z.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Qc({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = nu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) Gc.call(t, u) && !Zc.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var a = 0; a < u; a++) s[a] = arguments[a + 2];
    r.children = s;
  }
  return { $$typeof: xl, type: e.type, key: l, ref: o, props: r, _owner: i };
};
Z.createContext = function(e) {
  return e = { $$typeof: qh, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Jh, _context: e }, e.Consumer = e;
};
Z.createElement = Jc;
Z.createFactory = function(e) {
  var t = Jc.bind(null, e);
  return t.type = e, t;
};
Z.createRef = function() {
  return { current: null };
};
Z.forwardRef = function(e) {
  return { $$typeof: ep, render: e };
};
Z.isValidElement = ru;
Z.lazy = function(e) {
  return { $$typeof: rp, _payload: { _status: -1, _result: e }, _init: sp };
};
Z.memo = function(e, t) {
  return { $$typeof: np, type: e, compare: t === void 0 ? null : t };
};
Z.startTransition = function(e) {
  var t = io.transition;
  io.transition = {};
  try {
    e();
  } finally {
    io.transition = t;
  }
};
Z.unstable_act = qc;
Z.useCallback = function(e, t) {
  return Oe.current.useCallback(e, t);
};
Z.useContext = function(e) {
  return Oe.current.useContext(e);
};
Z.useDebugValue = function() {
};
Z.useDeferredValue = function(e) {
  return Oe.current.useDeferredValue(e);
};
Z.useEffect = function(e, t) {
  return Oe.current.useEffect(e, t);
};
Z.useId = function() {
  return Oe.current.useId();
};
Z.useImperativeHandle = function(e, t, n) {
  return Oe.current.useImperativeHandle(e, t, n);
};
Z.useInsertionEffect = function(e, t) {
  return Oe.current.useInsertionEffect(e, t);
};
Z.useLayoutEffect = function(e, t) {
  return Oe.current.useLayoutEffect(e, t);
};
Z.useMemo = function(e, t) {
  return Oe.current.useMemo(e, t);
};
Z.useReducer = function(e, t, n) {
  return Oe.current.useReducer(e, t, n);
};
Z.useRef = function(e) {
  return Oe.current.useRef(e);
};
Z.useState = function(e) {
  return Oe.current.useState(e);
};
Z.useSyncExternalStore = function(e, t, n) {
  return Oe.current.useSyncExternalStore(e, t, n);
};
Z.useTransition = function() {
  return Oe.current.useTransition();
};
Z.version = "18.3.1";
Yc.exports = Z;
var _ = Yc.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ap = _, cp = Symbol.for("react.element"), fp = Symbol.for("react.fragment"), dp = Object.prototype.hasOwnProperty, hp = ap.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, pp = { key: !0, ref: !0, __self: !0, __source: !0 };
function ef(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) dp.call(t, r) && !pp.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: cp, type: e, key: o, ref: i, props: l, _owner: hp.current };
}
Wo.Fragment = fp;
Wo.jsx = ef;
Wo.jsxs = ef;
Vc.exports = Wo;
var E = Vc.exports, tf = { exports: {} }, nt = {}, nf = { exports: {} }, rf = {};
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
  function t(L, O) {
    var U = L.length;
    L.push(O);
    e: for (; 0 < U; ) {
      var H = U - 1 >>> 1, ee = L[H];
      if (0 < l(ee, O)) L[H] = O, L[U] = ee, U = H;
      else break e;
    }
  }
  function n(L) {
    return L.length === 0 ? null : L[0];
  }
  function r(L) {
    if (L.length === 0) return null;
    var O = L[0], U = L.pop();
    if (U !== O) {
      L[0] = U;
      e: for (var H = 0, ee = L.length, xe = ee >>> 1; H < xe; ) {
        var Fe = 2 * (H + 1) - 1, Xe = L[Fe], Ke = Fe + 1, Se = L[Ke];
        if (0 > l(Xe, U)) Ke < ee && 0 > l(Se, Xe) ? (L[H] = Se, L[Ke] = U, H = Ke) : (L[H] = Xe, L[Fe] = U, H = Fe);
        else if (Ke < ee && 0 > l(Se, U)) L[H] = Se, L[Ke] = U, H = Ke;
        else break e;
      }
    }
    return O;
  }
  function l(L, O) {
    var U = L.sortIndex - O.sortIndex;
    return U !== 0 ? U : L.id - O.id;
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
  var u = [], a = [], h = 1, g = null, p = 3, x = !1, k = !1, m = !1, y = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function f(L) {
    for (var O = n(a); O !== null; ) {
      if (O.callback === null) r(a);
      else if (O.startTime <= L) r(a), O.sortIndex = O.expirationTime, t(u, O);
      else break;
      O = n(a);
    }
  }
  function v(L) {
    if (m = !1, f(L), !k) if (n(u) !== null) k = !0, K(w);
    else {
      var O = n(a);
      O !== null && q(v, O.startTime - L);
    }
  }
  function w(L, O) {
    k = !1, m && (m = !1, d(S), S = -1), x = !0;
    var U = p;
    try {
      for (f(O), g = n(u); g !== null && (!(g.expirationTime > O) || L && !I()); ) {
        var H = g.callback;
        if (typeof H == "function") {
          g.callback = null, p = g.priorityLevel;
          var ee = H(g.expirationTime <= O);
          O = e.unstable_now(), typeof ee == "function" ? g.callback = ee : g === n(u) && r(u), f(O);
        } else r(u);
        g = n(u);
      }
      if (g !== null) var xe = !0;
      else {
        var Fe = n(a);
        Fe !== null && q(v, Fe.startTime - O), xe = !1;
      }
      return xe;
    } finally {
      g = null, p = U, x = !1;
    }
  }
  var C = !1, R = null, S = -1, N = 5, z = -1;
  function I() {
    return !(e.unstable_now() - z < N);
  }
  function V() {
    if (R !== null) {
      var L = e.unstable_now();
      z = L;
      var O = !0;
      try {
        O = R(!0, L);
      } finally {
        O ? Y() : (C = !1, R = null);
      }
    } else C = !1;
  }
  var Y;
  if (typeof c == "function") Y = function() {
    c(V);
  };
  else if (typeof MessageChannel < "u") {
    var $ = new MessageChannel(), we = $.port2;
    $.port1.onmessage = V, Y = function() {
      we.postMessage(null);
    };
  } else Y = function() {
    y(V, 0);
  };
  function K(L) {
    R = L, C || (C = !0, Y());
  }
  function q(L, O) {
    S = y(function() {
      L(e.unstable_now());
    }, O);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
    L.callback = null;
  }, e.unstable_continueExecution = function() {
    k || x || (k = !0, K(w));
  }, e.unstable_forceFrameRate = function(L) {
    0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : N = 0 < L ? Math.floor(1e3 / L) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(L) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var O = 3;
        break;
      default:
        O = p;
    }
    var U = p;
    p = O;
    try {
      return L();
    } finally {
      p = U;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(L, O) {
    switch (L) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        L = 3;
    }
    var U = p;
    p = L;
    try {
      return O();
    } finally {
      p = U;
    }
  }, e.unstable_scheduleCallback = function(L, O, U) {
    var H = e.unstable_now();
    switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? H + U : H) : U = H, L) {
      case 1:
        var ee = -1;
        break;
      case 2:
        ee = 250;
        break;
      case 5:
        ee = 1073741823;
        break;
      case 4:
        ee = 1e4;
        break;
      default:
        ee = 5e3;
    }
    return ee = U + ee, L = { id: h++, callback: O, priorityLevel: L, startTime: U, expirationTime: ee, sortIndex: -1 }, U > H ? (L.sortIndex = U, t(a, L), n(u) === null && L === n(a) && (m ? (d(S), S = -1) : m = !0, q(v, U - H))) : (L.sortIndex = ee, t(u, L), k || x || (k = !0, K(w))), L;
  }, e.unstable_shouldYield = I, e.unstable_wrapCallback = function(L) {
    var O = p;
    return function() {
      var U = p;
      p = O;
      try {
        return L.apply(this, arguments);
      } finally {
        p = U;
      }
    };
  };
})(rf);
nf.exports = rf;
var mp = nf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var gp = _, tt = mp;
function T(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var lf = /* @__PURE__ */ new Set(), rl = {};
function $n(e, t) {
  pr(e, t), pr(e + "Capture", t);
}
function pr(e, t) {
  for (rl[e] = t, e = 0; e < t.length; e++) lf.add(t[e]);
}
var Ot = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), es = Object.prototype.hasOwnProperty, yp = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, da = {}, ha = {};
function vp(e) {
  return es.call(ha, e) ? !0 : es.call(da, e) ? !1 : yp.test(e) ? ha[e] = !0 : (da[e] = !0, !1);
}
function wp(e, t, n, r) {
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
function xp(e, t, n, r) {
  if (t === null || typeof t > "u" || wp(e, t, n, r)) return !0;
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
var ze = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ze[e] = new $e(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ze[t] = new $e(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ze[e] = new $e(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ze[e] = new $e(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ze[e] = new $e(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ze[e] = new $e(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ze[e] = new $e(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ze[e] = new $e(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ze[e] = new $e(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var lu = /[\-:]([a-z])/g;
function ou(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    lu,
    ou
  );
  ze[t] = new $e(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(lu, ou);
  ze[t] = new $e(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(lu, ou);
  ze[t] = new $e(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ze[e] = new $e(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ze.xlinkHref = new $e("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ze[e] = new $e(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function iu(e, t, n, r) {
  var l = ze.hasOwnProperty(t) ? ze[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (xp(t, n, l, r) && (n = null), r || l === null ? vp(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Ut = gp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Fl = Symbol.for("react.element"), Gn = Symbol.for("react.portal"), Zn = Symbol.for("react.fragment"), su = Symbol.for("react.strict_mode"), ts = Symbol.for("react.profiler"), of = Symbol.for("react.provider"), sf = Symbol.for("react.context"), uu = Symbol.for("react.forward_ref"), ns = Symbol.for("react.suspense"), rs = Symbol.for("react.suspense_list"), au = Symbol.for("react.memo"), Yt = Symbol.for("react.lazy"), uf = Symbol.for("react.offscreen"), pa = Symbol.iterator;
function Ir(e) {
  return e === null || typeof e != "object" ? null : (e = pa && e[pa] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ce = Object.assign, pi;
function Vr(e) {
  if (pi === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    pi = t && t[1] || "";
  }
  return `
` + pi + e;
}
var mi = !1;
function gi(e, t) {
  if (!e || mi) return "";
  mi = !0;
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
      } catch (a) {
        var r = a;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (a) {
        r = a;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (var l = a.stack.split(`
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
    mi = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Vr(e) : "";
}
function Sp(e) {
  switch (e.tag) {
    case 5:
      return Vr(e.type);
    case 16:
      return Vr("Lazy");
    case 13:
      return Vr("Suspense");
    case 19:
      return Vr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = gi(e.type, !1), e;
    case 11:
      return e = gi(e.type.render, !1), e;
    case 1:
      return e = gi(e.type, !0), e;
    default:
      return "";
  }
}
function ls(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Zn:
      return "Fragment";
    case Gn:
      return "Portal";
    case ts:
      return "Profiler";
    case su:
      return "StrictMode";
    case ns:
      return "Suspense";
    case rs:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case sf:
      return (e.displayName || "Context") + ".Consumer";
    case of:
      return (e._context.displayName || "Context") + ".Provider";
    case uu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case au:
      return t = e.displayName || null, t !== null ? t : ls(e.type) || "Memo";
    case Yt:
      t = e._payload, e = e._init;
      try {
        return ls(e(t));
      } catch {
      }
  }
  return null;
}
function kp(e) {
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
      return ls(t);
    case 8:
      return t === su ? "StrictMode" : "Mode";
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
function un(e) {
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
function af(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Ep(e) {
  var t = af(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Il(e) {
  e._valueTracker || (e._valueTracker = Ep(e));
}
function cf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = af(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function vo(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function os(e, t) {
  var n = t.checked;
  return ce({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function ma(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = un(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function ff(e, t) {
  t = t.checked, t != null && iu(e, "checked", t, !1);
}
function is(e, t) {
  ff(e, t);
  var n = un(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? ss(e, t.type, n) : t.hasOwnProperty("defaultValue") && ss(e, t.type, un(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function ga(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function ss(e, t, n) {
  (t !== "number" || vo(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Yr = Array.isArray;
function ur(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + un(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function us(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(T(91));
  return ce({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function ya(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(T(92));
      if (Yr(n)) {
        if (1 < n.length) throw Error(T(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: un(n) };
}
function df(e, t) {
  var n = un(t.value), r = un(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function va(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function hf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function as(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? hf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Al, pf = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Al = Al || document.createElement("div"), Al.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Al.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function ll(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Xr = {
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
}, Mp = ["Webkit", "ms", "Moz", "O"];
Object.keys(Xr).forEach(function(e) {
  Mp.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Xr[t] = Xr[e];
  });
});
function mf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Xr.hasOwnProperty(e) && Xr[e] ? ("" + t).trim() : t + "px";
}
function gf(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = mf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var _p = ce({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function cs(e, t) {
  if (t) {
    if (_p[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(T(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(T(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(T(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(T(62));
  }
}
function fs(e, t) {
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
var ds = null;
function cu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var hs = null, ar = null, cr = null;
function wa(e) {
  if (e = El(e)) {
    if (typeof hs != "function") throw Error(T(280));
    var t = e.stateNode;
    t && (t = Xo(t), hs(e.stateNode, e.type, t));
  }
}
function yf(e) {
  ar ? cr ? cr.push(e) : cr = [e] : ar = e;
}
function vf() {
  if (ar) {
    var e = ar, t = cr;
    if (cr = ar = null, wa(e), t) for (e = 0; e < t.length; e++) wa(t[e]);
  }
}
function wf(e, t) {
  return e(t);
}
function xf() {
}
var yi = !1;
function Sf(e, t, n) {
  if (yi) return e(t, n);
  yi = !0;
  try {
    return wf(e, t, n);
  } finally {
    yi = !1, (ar !== null || cr !== null) && (xf(), vf());
  }
}
function ol(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Xo(n);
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
  if (n && typeof n != "function") throw Error(T(231, t, typeof n));
  return n;
}
var ps = !1;
if (Ot) try {
  var Ar = {};
  Object.defineProperty(Ar, "passive", { get: function() {
    ps = !0;
  } }), window.addEventListener("test", Ar, Ar), window.removeEventListener("test", Ar, Ar);
} catch {
  ps = !1;
}
function Cp(e, t, n, r, l, o, i, s, u) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (h) {
    this.onError(h);
  }
}
var Kr = !1, wo = null, xo = !1, ms = null, Rp = { onError: function(e) {
  Kr = !0, wo = e;
} };
function zp(e, t, n, r, l, o, i, s, u) {
  Kr = !1, wo = null, Cp.apply(Rp, arguments);
}
function Tp(e, t, n, r, l, o, i, s, u) {
  if (zp.apply(this, arguments), Kr) {
    if (Kr) {
      var a = wo;
      Kr = !1, wo = null;
    } else throw Error(T(198));
    xo || (xo = !0, ms = a);
  }
}
function Hn(e) {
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
function kf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function xa(e) {
  if (Hn(e) !== e) throw Error(T(188));
}
function Pp(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Hn(e), t === null) throw Error(T(188));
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
        if (o === n) return xa(l), e;
        if (o === r) return xa(l), t;
        o = o.sibling;
      }
      throw Error(T(188));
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
        if (!i) throw Error(T(189));
      }
    }
    if (n.alternate !== r) throw Error(T(190));
  }
  if (n.tag !== 3) throw Error(T(188));
  return n.stateNode.current === n ? e : t;
}
function Ef(e) {
  return e = Pp(e), e !== null ? Mf(e) : null;
}
function Mf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Mf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var _f = tt.unstable_scheduleCallback, Sa = tt.unstable_cancelCallback, Np = tt.unstable_shouldYield, Lp = tt.unstable_requestPaint, pe = tt.unstable_now, jp = tt.unstable_getCurrentPriorityLevel, fu = tt.unstable_ImmediatePriority, Cf = tt.unstable_UserBlockingPriority, So = tt.unstable_NormalPriority, Fp = tt.unstable_LowPriority, Rf = tt.unstable_IdlePriority, Vo = null, Et = null;
function Ip(e) {
  if (Et && typeof Et.onCommitFiberRoot == "function") try {
    Et.onCommitFiberRoot(Vo, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var mt = Math.clz32 ? Math.clz32 : Op, Ap = Math.log, Dp = Math.LN2;
function Op(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Ap(e) / Dp | 0) | 0;
}
var Dl = 64, Ol = 4194304;
function br(e) {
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
function ko(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~l;
    s !== 0 ? r = br(s) : (o &= i, o !== 0 && (r = br(o)));
  } else i = n & ~l, i !== 0 ? r = br(i) : o !== 0 && (r = br(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - mt(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function $p(e, t) {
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
function Hp(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - mt(o), s = 1 << i, u = l[i];
    u === -1 ? (!(s & n) || s & r) && (l[i] = $p(s, t)) : u <= t && (e.expiredLanes |= s), o &= ~s;
  }
}
function gs(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function zf() {
  var e = Dl;
  return Dl <<= 1, !(Dl & 4194240) && (Dl = 64), e;
}
function vi(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Sl(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - mt(t), e[t] = n;
}
function Bp(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - mt(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function du(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - mt(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var te = 0;
function Tf(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Pf, hu, Nf, Lf, jf, ys = !1, $l = [], qt = null, en = null, tn = null, il = /* @__PURE__ */ new Map(), sl = /* @__PURE__ */ new Map(), Xt = [], Up = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function ka(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      qt = null;
      break;
    case "dragenter":
    case "dragleave":
      en = null;
      break;
    case "mouseover":
    case "mouseout":
      tn = null;
      break;
    case "pointerover":
    case "pointerout":
      il.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      sl.delete(t.pointerId);
  }
}
function Dr(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = El(t), t !== null && hu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function Wp(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return qt = Dr(qt, e, t, n, r, l), !0;
    case "dragenter":
      return en = Dr(en, e, t, n, r, l), !0;
    case "mouseover":
      return tn = Dr(tn, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return il.set(o, Dr(il.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, sl.set(o, Dr(sl.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Ff(e) {
  var t = Rn(e.target);
  if (t !== null) {
    var n = Hn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = kf(n), t !== null) {
          e.blockedOn = t, jf(e.priority, function() {
            Nf(n);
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
function so(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = vs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ds = r, n.target.dispatchEvent(r), ds = null;
    } else return t = El(n), t !== null && hu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Ea(e, t, n) {
  so(e) && n.delete(t);
}
function Vp() {
  ys = !1, qt !== null && so(qt) && (qt = null), en !== null && so(en) && (en = null), tn !== null && so(tn) && (tn = null), il.forEach(Ea), sl.forEach(Ea);
}
function Or(e, t) {
  e.blockedOn === t && (e.blockedOn = null, ys || (ys = !0, tt.unstable_scheduleCallback(tt.unstable_NormalPriority, Vp)));
}
function ul(e) {
  function t(l) {
    return Or(l, e);
  }
  if (0 < $l.length) {
    Or($l[0], e);
    for (var n = 1; n < $l.length; n++) {
      var r = $l[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (qt !== null && Or(qt, e), en !== null && Or(en, e), tn !== null && Or(tn, e), il.forEach(t), sl.forEach(t), n = 0; n < Xt.length; n++) r = Xt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Xt.length && (n = Xt[0], n.blockedOn === null); ) Ff(n), n.blockedOn === null && Xt.shift();
}
var fr = Ut.ReactCurrentBatchConfig, Eo = !0;
function Yp(e, t, n, r) {
  var l = te, o = fr.transition;
  fr.transition = null;
  try {
    te = 1, pu(e, t, n, r);
  } finally {
    te = l, fr.transition = o;
  }
}
function bp(e, t, n, r) {
  var l = te, o = fr.transition;
  fr.transition = null;
  try {
    te = 4, pu(e, t, n, r);
  } finally {
    te = l, fr.transition = o;
  }
}
function pu(e, t, n, r) {
  if (Eo) {
    var l = vs(e, t, n, r);
    if (l === null) zi(e, t, r, Mo, n), ka(e, r);
    else if (Wp(l, e, t, n, r)) r.stopPropagation();
    else if (ka(e, r), t & 4 && -1 < Up.indexOf(e)) {
      for (; l !== null; ) {
        var o = El(l);
        if (o !== null && Pf(o), o = vs(e, t, n, r), o === null && zi(e, t, r, Mo, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else zi(e, t, r, null, n);
  }
}
var Mo = null;
function vs(e, t, n, r) {
  if (Mo = null, e = cu(r), e = Rn(e), e !== null) if (t = Hn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = kf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Mo = e, null;
}
function If(e) {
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
      switch (jp()) {
        case fu:
          return 1;
        case Cf:
          return 4;
        case So:
        case Fp:
          return 16;
        case Rf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Zt = null, mu = null, uo = null;
function Af() {
  if (uo) return uo;
  var e, t = mu, n = t.length, r, l = "value" in Zt ? Zt.value : Zt.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return uo = l.slice(e, 1 < r ? 1 - r : void 0);
}
function ao(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Hl() {
  return !0;
}
function Ma() {
  return !1;
}
function rt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Hl : Ma, this.isPropagationStopped = Ma, this;
  }
  return ce(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Hl);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Hl);
  }, persist: function() {
  }, isPersistent: Hl }), t;
}
var Er = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, gu = rt(Er), kl = ce({}, Er, { view: 0, detail: 0 }), Qp = rt(kl), wi, xi, $r, Yo = ce({}, kl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: yu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (wi = e.screenX - $r.screenX, xi = e.screenY - $r.screenY) : xi = wi = 0, $r = e), wi);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : xi;
} }), _a = rt(Yo), Xp = ce({}, Yo, { dataTransfer: 0 }), Kp = rt(Xp), Gp = ce({}, kl, { relatedTarget: 0 }), Si = rt(Gp), Zp = ce({}, Er, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Jp = rt(Zp), qp = ce({}, Er, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), e0 = rt(qp), t0 = ce({}, Er, { data: 0 }), Ca = rt(t0), n0 = {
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
}, r0 = {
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
}, l0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function o0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = l0[e]) ? !!t[e] : !1;
}
function yu() {
  return o0;
}
var i0 = ce({}, kl, { key: function(e) {
  if (e.key) {
    var t = n0[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = ao(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? r0[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: yu, charCode: function(e) {
  return e.type === "keypress" ? ao(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? ao(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), s0 = rt(i0), u0 = ce({}, Yo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ra = rt(u0), a0 = ce({}, kl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: yu }), c0 = rt(a0), f0 = ce({}, Er, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), d0 = rt(f0), h0 = ce({}, Yo, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), p0 = rt(h0), m0 = [9, 13, 27, 32], vu = Ot && "CompositionEvent" in window, Gr = null;
Ot && "documentMode" in document && (Gr = document.documentMode);
var g0 = Ot && "TextEvent" in window && !Gr, Df = Ot && (!vu || Gr && 8 < Gr && 11 >= Gr), za = " ", Ta = !1;
function Of(e, t) {
  switch (e) {
    case "keyup":
      return m0.indexOf(t.keyCode) !== -1;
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
function $f(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Jn = !1;
function y0(e, t) {
  switch (e) {
    case "compositionend":
      return $f(t);
    case "keypress":
      return t.which !== 32 ? null : (Ta = !0, za);
    case "textInput":
      return e = t.data, e === za && Ta ? null : e;
    default:
      return null;
  }
}
function v0(e, t) {
  if (Jn) return e === "compositionend" || !vu && Of(e, t) ? (e = Af(), uo = mu = Zt = null, Jn = !1, e) : null;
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
      return Df && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var w0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Pa(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!w0[e.type] : t === "textarea";
}
function Hf(e, t, n, r) {
  yf(r), t = _o(t, "onChange"), 0 < t.length && (n = new gu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Zr = null, al = null;
function x0(e) {
  Zf(e, 0);
}
function bo(e) {
  var t = tr(e);
  if (cf(t)) return e;
}
function S0(e, t) {
  if (e === "change") return t;
}
var Bf = !1;
if (Ot) {
  var ki;
  if (Ot) {
    var Ei = "oninput" in document;
    if (!Ei) {
      var Na = document.createElement("div");
      Na.setAttribute("oninput", "return;"), Ei = typeof Na.oninput == "function";
    }
    ki = Ei;
  } else ki = !1;
  Bf = ki && (!document.documentMode || 9 < document.documentMode);
}
function La() {
  Zr && (Zr.detachEvent("onpropertychange", Uf), al = Zr = null);
}
function Uf(e) {
  if (e.propertyName === "value" && bo(al)) {
    var t = [];
    Hf(t, al, e, cu(e)), Sf(x0, t);
  }
}
function k0(e, t, n) {
  e === "focusin" ? (La(), Zr = t, al = n, Zr.attachEvent("onpropertychange", Uf)) : e === "focusout" && La();
}
function E0(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return bo(al);
}
function M0(e, t) {
  if (e === "click") return bo(t);
}
function _0(e, t) {
  if (e === "input" || e === "change") return bo(t);
}
function C0(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var yt = typeof Object.is == "function" ? Object.is : C0;
function cl(e, t) {
  if (yt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!es.call(t, l) || !yt(e[l], t[l])) return !1;
  }
  return !0;
}
function ja(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Fa(e, t) {
  var n = ja(e);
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
    n = ja(n);
  }
}
function Wf(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Wf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Vf() {
  for (var e = window, t = vo(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = vo(e.document);
  }
  return t;
}
function wu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function R0(e) {
  var t = Vf(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Wf(n.ownerDocument.documentElement, n)) {
    if (r !== null && wu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Fa(n, o);
        var i = Fa(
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
var z0 = Ot && "documentMode" in document && 11 >= document.documentMode, qn = null, ws = null, Jr = null, xs = !1;
function Ia(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  xs || qn == null || qn !== vo(r) || (r = qn, "selectionStart" in r && wu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Jr && cl(Jr, r) || (Jr = r, r = _o(ws, "onSelect"), 0 < r.length && (t = new gu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = qn)));
}
function Bl(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var er = { animationend: Bl("Animation", "AnimationEnd"), animationiteration: Bl("Animation", "AnimationIteration"), animationstart: Bl("Animation", "AnimationStart"), transitionend: Bl("Transition", "TransitionEnd") }, Mi = {}, Yf = {};
Ot && (Yf = document.createElement("div").style, "AnimationEvent" in window || (delete er.animationend.animation, delete er.animationiteration.animation, delete er.animationstart.animation), "TransitionEvent" in window || delete er.transitionend.transition);
function Qo(e) {
  if (Mi[e]) return Mi[e];
  if (!er[e]) return e;
  var t = er[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Yf) return Mi[e] = t[n];
  return e;
}
var bf = Qo("animationend"), Qf = Qo("animationiteration"), Xf = Qo("animationstart"), Kf = Qo("transitionend"), Gf = /* @__PURE__ */ new Map(), Aa = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function cn(e, t) {
  Gf.set(e, t), $n(t, [e]);
}
for (var _i = 0; _i < Aa.length; _i++) {
  var Ci = Aa[_i], T0 = Ci.toLowerCase(), P0 = Ci[0].toUpperCase() + Ci.slice(1);
  cn(T0, "on" + P0);
}
cn(bf, "onAnimationEnd");
cn(Qf, "onAnimationIteration");
cn(Xf, "onAnimationStart");
cn("dblclick", "onDoubleClick");
cn("focusin", "onFocus");
cn("focusout", "onBlur");
cn(Kf, "onTransitionEnd");
pr("onMouseEnter", ["mouseout", "mouseover"]);
pr("onMouseLeave", ["mouseout", "mouseover"]);
pr("onPointerEnter", ["pointerout", "pointerover"]);
pr("onPointerLeave", ["pointerout", "pointerover"]);
$n("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
$n("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
$n("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
$n("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
$n("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
$n("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Qr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), N0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(Qr));
function Da(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Tp(r, t, void 0, e), e.currentTarget = null;
}
function Zf(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, a = s.currentTarget;
        if (s = s.listener, u !== o && l.isPropagationStopped()) break e;
        Da(l, s, a), o = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, a = s.currentTarget, s = s.listener, u !== o && l.isPropagationStopped()) break e;
        Da(l, s, a), o = u;
      }
    }
  }
  if (xo) throw e = ms, xo = !1, ms = null, e;
}
function oe(e, t) {
  var n = t[_s];
  n === void 0 && (n = t[_s] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Jf(t, e, 2, !1), n.add(r));
}
function Ri(e, t, n) {
  var r = 0;
  t && (r |= 4), Jf(n, e, r, t);
}
var Ul = "_reactListening" + Math.random().toString(36).slice(2);
function fl(e) {
  if (!e[Ul]) {
    e[Ul] = !0, lf.forEach(function(n) {
      n !== "selectionchange" && (N0.has(n) || Ri(n, !1, e), Ri(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Ul] || (t[Ul] = !0, Ri("selectionchange", !1, t));
  }
}
function Jf(e, t, n, r) {
  switch (If(t)) {
    case 1:
      var l = Yp;
      break;
    case 4:
      l = bp;
      break;
    default:
      l = pu;
  }
  n = l.bind(null, t, n, e), l = void 0, !ps || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function zi(e, t, n, r, l) {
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
        if (i = Rn(s), i === null) return;
        if (u = i.tag, u === 5 || u === 6) {
          r = o = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  Sf(function() {
    var a = o, h = cu(n), g = [];
    e: {
      var p = Gf.get(e);
      if (p !== void 0) {
        var x = gu, k = e;
        switch (e) {
          case "keypress":
            if (ao(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = s0;
            break;
          case "focusin":
            k = "focus", x = Si;
            break;
          case "focusout":
            k = "blur", x = Si;
            break;
          case "beforeblur":
          case "afterblur":
            x = Si;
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
            x = _a;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = Kp;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = c0;
            break;
          case bf:
          case Qf:
          case Xf:
            x = Jp;
            break;
          case Kf:
            x = d0;
            break;
          case "scroll":
            x = Qp;
            break;
          case "wheel":
            x = p0;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = e0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = Ra;
        }
        var m = (t & 4) !== 0, y = !m && e === "scroll", d = m ? p !== null ? p + "Capture" : null : p;
        m = [];
        for (var c = a, f; c !== null; ) {
          f = c;
          var v = f.stateNode;
          if (f.tag === 5 && v !== null && (f = v, d !== null && (v = ol(c, d), v != null && m.push(dl(c, v, f)))), y) break;
          c = c.return;
        }
        0 < m.length && (p = new x(p, k, null, n, h), g.push({ event: p, listeners: m }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", p && n !== ds && (k = n.relatedTarget || n.fromElement) && (Rn(k) || k[$t])) break e;
        if ((x || p) && (p = h.window === h ? h : (p = h.ownerDocument) ? p.defaultView || p.parentWindow : window, x ? (k = n.relatedTarget || n.toElement, x = a, k = k ? Rn(k) : null, k !== null && (y = Hn(k), k !== y || k.tag !== 5 && k.tag !== 6) && (k = null)) : (x = null, k = a), x !== k)) {
          if (m = _a, v = "onMouseLeave", d = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (m = Ra, v = "onPointerLeave", d = "onPointerEnter", c = "pointer"), y = x == null ? p : tr(x), f = k == null ? p : tr(k), p = new m(v, c + "leave", x, n, h), p.target = y, p.relatedTarget = f, v = null, Rn(h) === a && (m = new m(d, c + "enter", k, n, h), m.target = f, m.relatedTarget = y, v = m), y = v, x && k) t: {
            for (m = x, d = k, c = 0, f = m; f; f = bn(f)) c++;
            for (f = 0, v = d; v; v = bn(v)) f++;
            for (; 0 < c - f; ) m = bn(m), c--;
            for (; 0 < f - c; ) d = bn(d), f--;
            for (; c--; ) {
              if (m === d || d !== null && m === d.alternate) break t;
              m = bn(m), d = bn(d);
            }
            m = null;
          }
          else m = null;
          x !== null && Oa(g, p, x, m, !1), k !== null && y !== null && Oa(g, y, k, m, !0);
        }
      }
      e: {
        if (p = a ? tr(a) : window, x = p.nodeName && p.nodeName.toLowerCase(), x === "select" || x === "input" && p.type === "file") var w = S0;
        else if (Pa(p)) if (Bf) w = _0;
        else {
          w = E0;
          var C = k0;
        }
        else (x = p.nodeName) && x.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (w = M0);
        if (w && (w = w(e, a))) {
          Hf(g, w, n, h);
          break e;
        }
        C && C(e, p, a), e === "focusout" && (C = p._wrapperState) && C.controlled && p.type === "number" && ss(p, "number", p.value);
      }
      switch (C = a ? tr(a) : window, e) {
        case "focusin":
          (Pa(C) || C.contentEditable === "true") && (qn = C, ws = a, Jr = null);
          break;
        case "focusout":
          Jr = ws = qn = null;
          break;
        case "mousedown":
          xs = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          xs = !1, Ia(g, n, h);
          break;
        case "selectionchange":
          if (z0) break;
        case "keydown":
        case "keyup":
          Ia(g, n, h);
      }
      var R;
      if (vu) e: {
        switch (e) {
          case "compositionstart":
            var S = "onCompositionStart";
            break e;
          case "compositionend":
            S = "onCompositionEnd";
            break e;
          case "compositionupdate":
            S = "onCompositionUpdate";
            break e;
        }
        S = void 0;
      }
      else Jn ? Of(e, n) && (S = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (S = "onCompositionStart");
      S && (Df && n.locale !== "ko" && (Jn || S !== "onCompositionStart" ? S === "onCompositionEnd" && Jn && (R = Af()) : (Zt = h, mu = "value" in Zt ? Zt.value : Zt.textContent, Jn = !0)), C = _o(a, S), 0 < C.length && (S = new Ca(S, e, null, n, h), g.push({ event: S, listeners: C }), R ? S.data = R : (R = $f(n), R !== null && (S.data = R)))), (R = g0 ? y0(e, n) : v0(e, n)) && (a = _o(a, "onBeforeInput"), 0 < a.length && (h = new Ca("onBeforeInput", "beforeinput", null, n, h), g.push({ event: h, listeners: a }), h.data = R));
    }
    Zf(g, t);
  });
}
function dl(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function _o(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = ol(e, n), o != null && r.unshift(dl(e, o, l)), o = ol(e, t), o != null && r.push(dl(e, o, l))), e = e.return;
  }
  return r;
}
function bn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Oa(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, a = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && a !== null && (s = a, l ? (u = ol(n, o), u != null && i.unshift(dl(n, u, s))) : l || (u = ol(n, o), u != null && i.push(dl(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var L0 = /\r\n?/g, j0 = /\u0000|\uFFFD/g;
function $a(e) {
  return (typeof e == "string" ? e : "" + e).replace(L0, `
`).replace(j0, "");
}
function Wl(e, t, n) {
  if (t = $a(t), $a(e) !== t && n) throw Error(T(425));
}
function Co() {
}
var Ss = null, ks = null;
function Es(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ms = typeof setTimeout == "function" ? setTimeout : void 0, F0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Ha = typeof Promise == "function" ? Promise : void 0, I0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ha < "u" ? function(e) {
  return Ha.resolve(null).then(e).catch(A0);
} : Ms;
function A0(e) {
  setTimeout(function() {
    throw e;
  });
}
function Ti(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), ul(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  ul(t);
}
function nn(e) {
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
function Ba(e) {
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
var Mr = Math.random().toString(36).slice(2), kt = "__reactFiber$" + Mr, hl = "__reactProps$" + Mr, $t = "__reactContainer$" + Mr, _s = "__reactEvents$" + Mr, D0 = "__reactListeners$" + Mr, O0 = "__reactHandles$" + Mr;
function Rn(e) {
  var t = e[kt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[$t] || n[kt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ba(e); e !== null; ) {
        if (n = e[kt]) return n;
        e = Ba(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function El(e) {
  return e = e[kt] || e[$t], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function tr(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(T(33));
}
function Xo(e) {
  return e[hl] || null;
}
var Cs = [], nr = -1;
function fn(e) {
  return { current: e };
}
function ie(e) {
  0 > nr || (e.current = Cs[nr], Cs[nr] = null, nr--);
}
function le(e, t) {
  nr++, Cs[nr] = e.current, e.current = t;
}
var an = {}, je = fn(an), Ye = fn(!1), jn = an;
function mr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return an;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function be(e) {
  return e = e.childContextTypes, e != null;
}
function Ro() {
  ie(Ye), ie(je);
}
function Ua(e, t, n) {
  if (je.current !== an) throw Error(T(168));
  le(je, t), le(Ye, n);
}
function qf(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(T(108, kp(e) || "Unknown", l));
  return ce({}, n, r);
}
function zo(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || an, jn = je.current, le(je, e), le(Ye, Ye.current), !0;
}
function Wa(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(T(169));
  n ? (e = qf(e, t, jn), r.__reactInternalMemoizedMergedChildContext = e, ie(Ye), ie(je), le(je, e)) : ie(Ye), le(Ye, n);
}
var Pt = null, Ko = !1, Pi = !1;
function ed(e) {
  Pt === null ? Pt = [e] : Pt.push(e);
}
function $0(e) {
  Ko = !0, ed(e);
}
function dn() {
  if (!Pi && Pt !== null) {
    Pi = !0;
    var e = 0, t = te;
    try {
      var n = Pt;
      for (te = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Pt = null, Ko = !1;
    } catch (l) {
      throw Pt !== null && (Pt = Pt.slice(e + 1)), _f(fu, dn), l;
    } finally {
      te = t, Pi = !1;
    }
  }
  return null;
}
var rr = [], lr = 0, To = null, Po = 0, lt = [], ot = 0, Fn = null, jt = 1, Ft = "";
function xn(e, t) {
  rr[lr++] = Po, rr[lr++] = To, To = e, Po = t;
}
function td(e, t, n) {
  lt[ot++] = jt, lt[ot++] = Ft, lt[ot++] = Fn, Fn = e;
  var r = jt;
  e = Ft;
  var l = 32 - mt(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - mt(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, jt = 1 << 32 - mt(t) + l | n << l | r, Ft = o + e;
  } else jt = 1 << o | n << l | r, Ft = e;
}
function xu(e) {
  e.return !== null && (xn(e, 1), td(e, 1, 0));
}
function Su(e) {
  for (; e === To; ) To = rr[--lr], rr[lr] = null, Po = rr[--lr], rr[lr] = null;
  for (; e === Fn; ) Fn = lt[--ot], lt[ot] = null, Ft = lt[--ot], lt[ot] = null, jt = lt[--ot], lt[ot] = null;
}
var et = null, Je = null, se = !1, pt = null;
function nd(e, t) {
  var n = it(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Va(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, et = e, Je = nn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, et = e, Je = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Fn !== null ? { id: jt, overflow: Ft } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = it(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, et = e, Je = null, !0) : !1;
    default:
      return !1;
  }
}
function Rs(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function zs(e) {
  if (se) {
    var t = Je;
    if (t) {
      var n = t;
      if (!Va(e, t)) {
        if (Rs(e)) throw Error(T(418));
        t = nn(n.nextSibling);
        var r = et;
        t && Va(e, t) ? nd(r, n) : (e.flags = e.flags & -4097 | 2, se = !1, et = e);
      }
    } else {
      if (Rs(e)) throw Error(T(418));
      e.flags = e.flags & -4097 | 2, se = !1, et = e;
    }
  }
}
function Ya(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  et = e;
}
function Vl(e) {
  if (e !== et) return !1;
  if (!se) return Ya(e), se = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Es(e.type, e.memoizedProps)), t && (t = Je)) {
    if (Rs(e)) throw rd(), Error(T(418));
    for (; t; ) nd(e, t), t = nn(t.nextSibling);
  }
  if (Ya(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(T(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Je = nn(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Je = null;
    }
  } else Je = et ? nn(e.stateNode.nextSibling) : null;
  return !0;
}
function rd() {
  for (var e = Je; e; ) e = nn(e.nextSibling);
}
function gr() {
  Je = et = null, se = !1;
}
function ku(e) {
  pt === null ? pt = [e] : pt.push(e);
}
var H0 = Ut.ReactCurrentBatchConfig;
function Hr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(T(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(T(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var s = l.refs;
        i === null ? delete s[o] : s[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(T(284));
    if (!n._owner) throw Error(T(290, e));
  }
  return e;
}
function Yl(e, t) {
  throw e = Object.prototype.toString.call(t), Error(T(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function ba(e) {
  var t = e._init;
  return t(e._payload);
}
function ld(e) {
  function t(d, c) {
    if (e) {
      var f = d.deletions;
      f === null ? (d.deletions = [c], d.flags |= 16) : f.push(c);
    }
  }
  function n(d, c) {
    if (!e) return null;
    for (; c !== null; ) t(d, c), c = c.sibling;
    return null;
  }
  function r(d, c) {
    for (d = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? d.set(c.key, c) : d.set(c.index, c), c = c.sibling;
    return d;
  }
  function l(d, c) {
    return d = sn(d, c), d.index = 0, d.sibling = null, d;
  }
  function o(d, c, f) {
    return d.index = f, e ? (f = d.alternate, f !== null ? (f = f.index, f < c ? (d.flags |= 2, c) : f) : (d.flags |= 2, c)) : (d.flags |= 1048576, c);
  }
  function i(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function s(d, c, f, v) {
    return c === null || c.tag !== 6 ? (c = Di(f, d.mode, v), c.return = d, c) : (c = l(c, f), c.return = d, c);
  }
  function u(d, c, f, v) {
    var w = f.type;
    return w === Zn ? h(d, c, f.props.children, v, f.key) : c !== null && (c.elementType === w || typeof w == "object" && w !== null && w.$$typeof === Yt && ba(w) === c.type) ? (v = l(c, f.props), v.ref = Hr(d, c, f), v.return = d, v) : (v = yo(f.type, f.key, f.props, null, d.mode, v), v.ref = Hr(d, c, f), v.return = d, v);
  }
  function a(d, c, f, v) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== f.containerInfo || c.stateNode.implementation !== f.implementation ? (c = Oi(f, d.mode, v), c.return = d, c) : (c = l(c, f.children || []), c.return = d, c);
  }
  function h(d, c, f, v, w) {
    return c === null || c.tag !== 7 ? (c = Ln(f, d.mode, v, w), c.return = d, c) : (c = l(c, f), c.return = d, c);
  }
  function g(d, c, f) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = Di("" + c, d.mode, f), c.return = d, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case Fl:
          return f = yo(c.type, c.key, c.props, null, d.mode, f), f.ref = Hr(d, null, c), f.return = d, f;
        case Gn:
          return c = Oi(c, d.mode, f), c.return = d, c;
        case Yt:
          var v = c._init;
          return g(d, v(c._payload), f);
      }
      if (Yr(c) || Ir(c)) return c = Ln(c, d.mode, f, null), c.return = d, c;
      Yl(d, c);
    }
    return null;
  }
  function p(d, c, f, v) {
    var w = c !== null ? c.key : null;
    if (typeof f == "string" && f !== "" || typeof f == "number") return w !== null ? null : s(d, c, "" + f, v);
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Fl:
          return f.key === w ? u(d, c, f, v) : null;
        case Gn:
          return f.key === w ? a(d, c, f, v) : null;
        case Yt:
          return w = f._init, p(
            d,
            c,
            w(f._payload),
            v
          );
      }
      if (Yr(f) || Ir(f)) return w !== null ? null : h(d, c, f, v, null);
      Yl(d, f);
    }
    return null;
  }
  function x(d, c, f, v, w) {
    if (typeof v == "string" && v !== "" || typeof v == "number") return d = d.get(f) || null, s(c, d, "" + v, w);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case Fl:
          return d = d.get(v.key === null ? f : v.key) || null, u(c, d, v, w);
        case Gn:
          return d = d.get(v.key === null ? f : v.key) || null, a(c, d, v, w);
        case Yt:
          var C = v._init;
          return x(d, c, f, C(v._payload), w);
      }
      if (Yr(v) || Ir(v)) return d = d.get(f) || null, h(c, d, v, w, null);
      Yl(c, v);
    }
    return null;
  }
  function k(d, c, f, v) {
    for (var w = null, C = null, R = c, S = c = 0, N = null; R !== null && S < f.length; S++) {
      R.index > S ? (N = R, R = null) : N = R.sibling;
      var z = p(d, R, f[S], v);
      if (z === null) {
        R === null && (R = N);
        break;
      }
      e && R && z.alternate === null && t(d, R), c = o(z, c, S), C === null ? w = z : C.sibling = z, C = z, R = N;
    }
    if (S === f.length) return n(d, R), se && xn(d, S), w;
    if (R === null) {
      for (; S < f.length; S++) R = g(d, f[S], v), R !== null && (c = o(R, c, S), C === null ? w = R : C.sibling = R, C = R);
      return se && xn(d, S), w;
    }
    for (R = r(d, R); S < f.length; S++) N = x(R, d, S, f[S], v), N !== null && (e && N.alternate !== null && R.delete(N.key === null ? S : N.key), c = o(N, c, S), C === null ? w = N : C.sibling = N, C = N);
    return e && R.forEach(function(I) {
      return t(d, I);
    }), se && xn(d, S), w;
  }
  function m(d, c, f, v) {
    var w = Ir(f);
    if (typeof w != "function") throw Error(T(150));
    if (f = w.call(f), f == null) throw Error(T(151));
    for (var C = w = null, R = c, S = c = 0, N = null, z = f.next(); R !== null && !z.done; S++, z = f.next()) {
      R.index > S ? (N = R, R = null) : N = R.sibling;
      var I = p(d, R, z.value, v);
      if (I === null) {
        R === null && (R = N);
        break;
      }
      e && R && I.alternate === null && t(d, R), c = o(I, c, S), C === null ? w = I : C.sibling = I, C = I, R = N;
    }
    if (z.done) return n(
      d,
      R
    ), se && xn(d, S), w;
    if (R === null) {
      for (; !z.done; S++, z = f.next()) z = g(d, z.value, v), z !== null && (c = o(z, c, S), C === null ? w = z : C.sibling = z, C = z);
      return se && xn(d, S), w;
    }
    for (R = r(d, R); !z.done; S++, z = f.next()) z = x(R, d, S, z.value, v), z !== null && (e && z.alternate !== null && R.delete(z.key === null ? S : z.key), c = o(z, c, S), C === null ? w = z : C.sibling = z, C = z);
    return e && R.forEach(function(V) {
      return t(d, V);
    }), se && xn(d, S), w;
  }
  function y(d, c, f, v) {
    if (typeof f == "object" && f !== null && f.type === Zn && f.key === null && (f = f.props.children), typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Fl:
          e: {
            for (var w = f.key, C = c; C !== null; ) {
              if (C.key === w) {
                if (w = f.type, w === Zn) {
                  if (C.tag === 7) {
                    n(d, C.sibling), c = l(C, f.props.children), c.return = d, d = c;
                    break e;
                  }
                } else if (C.elementType === w || typeof w == "object" && w !== null && w.$$typeof === Yt && ba(w) === C.type) {
                  n(d, C.sibling), c = l(C, f.props), c.ref = Hr(d, C, f), c.return = d, d = c;
                  break e;
                }
                n(d, C);
                break;
              } else t(d, C);
              C = C.sibling;
            }
            f.type === Zn ? (c = Ln(f.props.children, d.mode, v, f.key), c.return = d, d = c) : (v = yo(f.type, f.key, f.props, null, d.mode, v), v.ref = Hr(d, c, f), v.return = d, d = v);
          }
          return i(d);
        case Gn:
          e: {
            for (C = f.key; c !== null; ) {
              if (c.key === C) if (c.tag === 4 && c.stateNode.containerInfo === f.containerInfo && c.stateNode.implementation === f.implementation) {
                n(d, c.sibling), c = l(c, f.children || []), c.return = d, d = c;
                break e;
              } else {
                n(d, c);
                break;
              }
              else t(d, c);
              c = c.sibling;
            }
            c = Oi(f, d.mode, v), c.return = d, d = c;
          }
          return i(d);
        case Yt:
          return C = f._init, y(d, c, C(f._payload), v);
      }
      if (Yr(f)) return k(d, c, f, v);
      if (Ir(f)) return m(d, c, f, v);
      Yl(d, f);
    }
    return typeof f == "string" && f !== "" || typeof f == "number" ? (f = "" + f, c !== null && c.tag === 6 ? (n(d, c.sibling), c = l(c, f), c.return = d, d = c) : (n(d, c), c = Di(f, d.mode, v), c.return = d, d = c), i(d)) : n(d, c);
  }
  return y;
}
var yr = ld(!0), od = ld(!1), No = fn(null), Lo = null, or = null, Eu = null;
function Mu() {
  Eu = or = Lo = null;
}
function _u(e) {
  var t = No.current;
  ie(No), e._currentValue = t;
}
function Ts(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function dr(e, t) {
  Lo = e, Eu = or = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ve = !0), e.firstContext = null);
}
function ut(e) {
  var t = e._currentValue;
  if (Eu !== e) if (e = { context: e, memoizedValue: t, next: null }, or === null) {
    if (Lo === null) throw Error(T(308));
    or = e, Lo.dependencies = { lanes: 0, firstContext: e };
  } else or = or.next = e;
  return t;
}
var zn = null;
function Cu(e) {
  zn === null ? zn = [e] : zn.push(e);
}
function id(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Cu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ht(e, r);
}
function Ht(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var bt = !1;
function Ru(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function sd(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Dt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function rn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, J & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ht(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Cu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ht(e, n);
}
function co(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, du(e, n);
  }
}
function Qa(e, t) {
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
function jo(e, t, n, r) {
  var l = e.updateQueue;
  bt = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, s = l.shared.pending;
  if (s !== null) {
    l.shared.pending = null;
    var u = s, a = u.next;
    u.next = null, i === null ? o = a : i.next = a, i = u;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, s = h.lastBaseUpdate, s !== i && (s === null ? h.firstBaseUpdate = a : s.next = a, h.lastBaseUpdate = u));
  }
  if (o !== null) {
    var g = l.baseState;
    i = 0, h = a = u = null, s = o;
    do {
      var p = s.lane, x = s.eventTime;
      if ((r & p) === p) {
        h !== null && (h = h.next = {
          eventTime: x,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var k = e, m = s;
          switch (p = t, x = n, m.tag) {
            case 1:
              if (k = m.payload, typeof k == "function") {
                g = k.call(x, g, p);
                break e;
              }
              g = k;
              break e;
            case 3:
              k.flags = k.flags & -65537 | 128;
            case 0:
              if (k = m.payload, p = typeof k == "function" ? k.call(x, g, p) : k, p == null) break e;
              g = ce({}, g, p);
              break e;
            case 2:
              bt = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [s] : p.push(s));
      } else x = { eventTime: x, lane: p, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, h === null ? (a = h = x, u = g) : h = h.next = x, i |= p;
      if (s = s.next, s === null) {
        if (s = l.shared.pending, s === null) break;
        p = s, s = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (!0);
    if (h === null && (u = g), l.baseState = u, l.firstBaseUpdate = a, l.lastBaseUpdate = h, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    An |= i, e.lanes = i, e.memoizedState = g;
  }
}
function Xa(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(T(191, l));
      l.call(r);
    }
  }
}
var Ml = {}, Mt = fn(Ml), pl = fn(Ml), ml = fn(Ml);
function Tn(e) {
  if (e === Ml) throw Error(T(174));
  return e;
}
function zu(e, t) {
  switch (le(ml, t), le(pl, e), le(Mt, Ml), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : as(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = as(t, e);
  }
  ie(Mt), le(Mt, t);
}
function vr() {
  ie(Mt), ie(pl), ie(ml);
}
function ud(e) {
  Tn(ml.current);
  var t = Tn(Mt.current), n = as(t, e.type);
  t !== n && (le(pl, e), le(Mt, n));
}
function Tu(e) {
  pl.current === e && (ie(Mt), ie(pl));
}
var ue = fn(0);
function Fo(e) {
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
var Ni = [];
function Pu() {
  for (var e = 0; e < Ni.length; e++) Ni[e]._workInProgressVersionPrimary = null;
  Ni.length = 0;
}
var fo = Ut.ReactCurrentDispatcher, Li = Ut.ReactCurrentBatchConfig, In = 0, ae = null, ye = null, Me = null, Io = !1, qr = !1, gl = 0, B0 = 0;
function Pe() {
  throw Error(T(321));
}
function Nu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!yt(e[n], t[n])) return !1;
  return !0;
}
function Lu(e, t, n, r, l, o) {
  if (In = o, ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fo.current = e === null || e.memoizedState === null ? Y0 : b0, e = n(r, l), qr) {
    o = 0;
    do {
      if (qr = !1, gl = 0, 25 <= o) throw Error(T(301));
      o += 1, Me = ye = null, t.updateQueue = null, fo.current = Q0, e = n(r, l);
    } while (qr);
  }
  if (fo.current = Ao, t = ye !== null && ye.next !== null, In = 0, Me = ye = ae = null, Io = !1, t) throw Error(T(300));
  return e;
}
function ju() {
  var e = gl !== 0;
  return gl = 0, e;
}
function St() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Me === null ? ae.memoizedState = Me = e : Me = Me.next = e, Me;
}
function at() {
  if (ye === null) {
    var e = ae.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ye.next;
  var t = Me === null ? ae.memoizedState : Me.next;
  if (t !== null) Me = t, ye = e;
  else {
    if (e === null) throw Error(T(310));
    ye = e, e = { memoizedState: ye.memoizedState, baseState: ye.baseState, baseQueue: ye.baseQueue, queue: ye.queue, next: null }, Me === null ? ae.memoizedState = Me = e : Me = Me.next = e;
  }
  return Me;
}
function yl(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ji(e) {
  var t = at(), n = t.queue;
  if (n === null) throw Error(T(311));
  n.lastRenderedReducer = e;
  var r = ye, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var s = i = null, u = null, a = o;
    do {
      var h = a.lane;
      if ((In & h) === h) u !== null && (u = u.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var g = {
          lane: h,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        u === null ? (s = u = g, i = r) : u = u.next = g, ae.lanes |= h, An |= h;
      }
      a = a.next;
    } while (a !== null && a !== o);
    u === null ? i = r : u.next = s, yt(r, t.memoizedState) || (Ve = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, ae.lanes |= o, An |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Fi(e) {
  var t = at(), n = t.queue;
  if (n === null) throw Error(T(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    yt(o, t.memoizedState) || (Ve = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function ad() {
}
function cd(e, t) {
  var n = ae, r = at(), l = t(), o = !yt(r.memoizedState, l);
  if (o && (r.memoizedState = l, Ve = !0), r = r.queue, Fu(hd.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Me !== null && Me.memoizedState.tag & 1) {
    if (n.flags |= 2048, vl(9, dd.bind(null, n, r, l, t), void 0, null), _e === null) throw Error(T(349));
    In & 30 || fd(n, t, l);
  }
  return l;
}
function fd(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ae.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function dd(e, t, n, r) {
  t.value = n, t.getSnapshot = r, pd(t) && md(e);
}
function hd(e, t, n) {
  return n(function() {
    pd(t) && md(e);
  });
}
function pd(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !yt(e, n);
  } catch {
    return !0;
  }
}
function md(e) {
  var t = Ht(e, 1);
  t !== null && gt(t, e, 1, -1);
}
function Ka(e) {
  var t = St();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: yl, lastRenderedState: e }, t.queue = e, e = e.dispatch = V0.bind(null, ae, e), [t.memoizedState, e];
}
function vl(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ae.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function gd() {
  return at().memoizedState;
}
function ho(e, t, n, r) {
  var l = St();
  ae.flags |= e, l.memoizedState = vl(1 | t, n, void 0, r === void 0 ? null : r);
}
function Go(e, t, n, r) {
  var l = at();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (ye !== null) {
    var i = ye.memoizedState;
    if (o = i.destroy, r !== null && Nu(r, i.deps)) {
      l.memoizedState = vl(t, n, o, r);
      return;
    }
  }
  ae.flags |= e, l.memoizedState = vl(1 | t, n, o, r);
}
function Ga(e, t) {
  return ho(8390656, 8, e, t);
}
function Fu(e, t) {
  return Go(2048, 8, e, t);
}
function yd(e, t) {
  return Go(4, 2, e, t);
}
function vd(e, t) {
  return Go(4, 4, e, t);
}
function wd(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function xd(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Go(4, 4, wd.bind(null, t, e), n);
}
function Iu() {
}
function Sd(e, t) {
  var n = at();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Nu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function kd(e, t) {
  var n = at();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Nu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Ed(e, t, n) {
  return In & 21 ? (yt(n, t) || (n = zf(), ae.lanes |= n, An |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ve = !0), e.memoizedState = n);
}
function U0(e, t) {
  var n = te;
  te = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Li.transition;
  Li.transition = {};
  try {
    e(!1), t();
  } finally {
    te = n, Li.transition = r;
  }
}
function Md() {
  return at().memoizedState;
}
function W0(e, t, n) {
  var r = on(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, _d(e)) Cd(t, n);
  else if (n = id(e, t, n, r), n !== null) {
    var l = De();
    gt(n, e, r, l), Rd(n, t, r);
  }
}
function V0(e, t, n) {
  var r = on(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (_d(e)) Cd(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, s = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = s, yt(s, i)) {
        var u = t.interleaved;
        u === null ? (l.next = l, Cu(t)) : (l.next = u.next, u.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = id(e, t, l, r), n !== null && (l = De(), gt(n, e, r, l), Rd(n, t, r));
  }
}
function _d(e) {
  var t = e.alternate;
  return e === ae || t !== null && t === ae;
}
function Cd(e, t) {
  qr = Io = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Rd(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, du(e, n);
  }
}
var Ao = { readContext: ut, useCallback: Pe, useContext: Pe, useEffect: Pe, useImperativeHandle: Pe, useInsertionEffect: Pe, useLayoutEffect: Pe, useMemo: Pe, useReducer: Pe, useRef: Pe, useState: Pe, useDebugValue: Pe, useDeferredValue: Pe, useTransition: Pe, useMutableSource: Pe, useSyncExternalStore: Pe, useId: Pe, unstable_isNewReconciler: !1 }, Y0 = { readContext: ut, useCallback: function(e, t) {
  return St().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ut, useEffect: Ga, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ho(
    4194308,
    4,
    wd.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return ho(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return ho(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = St();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = St();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = W0.bind(null, ae, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = St();
  return e = { current: e }, t.memoizedState = e;
}, useState: Ka, useDebugValue: Iu, useDeferredValue: function(e) {
  return St().memoizedState = e;
}, useTransition: function() {
  var e = Ka(!1), t = e[0];
  return e = U0.bind(null, e[1]), St().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ae, l = St();
  if (se) {
    if (n === void 0) throw Error(T(407));
    n = n();
  } else {
    if (n = t(), _e === null) throw Error(T(349));
    In & 30 || fd(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Ga(hd.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, vl(9, dd.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = St(), t = _e.identifierPrefix;
  if (se) {
    var n = Ft, r = jt;
    n = (r & ~(1 << 32 - mt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = gl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = B0++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, b0 = {
  readContext: ut,
  useCallback: Sd,
  useContext: ut,
  useEffect: Fu,
  useImperativeHandle: xd,
  useInsertionEffect: yd,
  useLayoutEffect: vd,
  useMemo: kd,
  useReducer: ji,
  useRef: gd,
  useState: function() {
    return ji(yl);
  },
  useDebugValue: Iu,
  useDeferredValue: function(e) {
    var t = at();
    return Ed(t, ye.memoizedState, e);
  },
  useTransition: function() {
    var e = ji(yl)[0], t = at().memoizedState;
    return [e, t];
  },
  useMutableSource: ad,
  useSyncExternalStore: cd,
  useId: Md,
  unstable_isNewReconciler: !1
}, Q0 = { readContext: ut, useCallback: Sd, useContext: ut, useEffect: Fu, useImperativeHandle: xd, useInsertionEffect: yd, useLayoutEffect: vd, useMemo: kd, useReducer: Fi, useRef: gd, useState: function() {
  return Fi(yl);
}, useDebugValue: Iu, useDeferredValue: function(e) {
  var t = at();
  return ye === null ? t.memoizedState = e : Ed(t, ye.memoizedState, e);
}, useTransition: function() {
  var e = Fi(yl)[0], t = at().memoizedState;
  return [e, t];
}, useMutableSource: ad, useSyncExternalStore: cd, useId: Md, unstable_isNewReconciler: !1 };
function dt(e, t) {
  if (e && e.defaultProps) {
    t = ce({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ps(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : ce({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Zo = { isMounted: function(e) {
  return (e = e._reactInternals) ? Hn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = De(), l = on(e), o = Dt(r, l);
  o.payload = t, n != null && (o.callback = n), t = rn(e, o, l), t !== null && (gt(t, e, l, r), co(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = De(), l = on(e), o = Dt(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = rn(e, o, l), t !== null && (gt(t, e, l, r), co(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = De(), r = on(e), l = Dt(n, r);
  l.tag = 2, t != null && (l.callback = t), t = rn(e, l, r), t !== null && (gt(t, e, r, n), co(t, e, r));
} };
function Za(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !cl(n, r) || !cl(l, o) : !0;
}
function zd(e, t, n) {
  var r = !1, l = an, o = t.contextType;
  return typeof o == "object" && o !== null ? o = ut(o) : (l = be(t) ? jn : je.current, r = t.contextTypes, o = (r = r != null) ? mr(e, l) : an), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Zo, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Ja(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Zo.enqueueReplaceState(t, t.state, null);
}
function Ns(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Ru(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = ut(o) : (o = be(t) ? jn : je.current, l.context = mr(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ps(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Zo.enqueueReplaceState(l, l.state, null), jo(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function wr(e, t) {
  try {
    var n = "", r = t;
    do
      n += Sp(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Ii(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ls(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var X0 = typeof WeakMap == "function" ? WeakMap : Map;
function Td(e, t, n) {
  n = Dt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Oo || (Oo = !0, Us = r), Ls(e, t);
  }, n;
}
function Pd(e, t, n) {
  n = Dt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Ls(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Ls(e, t), typeof r != "function" && (ln === null ? ln = /* @__PURE__ */ new Set([this]) : ln.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function qa(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new X0();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = um.bind(null, e, t, n), t.then(e, e));
}
function ec(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function tc(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Dt(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e);
}
var K0 = Ut.ReactCurrentOwner, Ve = !1;
function Ae(e, t, n, r) {
  t.child = e === null ? od(t, null, n, r) : yr(t, e.child, n, r);
}
function nc(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return dr(t, l), r = Lu(e, t, n, r, o, l), n = ju(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Bt(e, t, l)) : (se && n && xu(t), t.flags |= 1, Ae(e, t, r, l), t.child);
}
function rc(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Wu(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Nd(e, t, o, r, l)) : (e = yo(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : cl, n(i, r) && e.ref === t.ref) return Bt(e, t, l);
  }
  return t.flags |= 1, e = sn(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Nd(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (cl(o, r) && e.ref === t.ref) if (Ve = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Ve = !0);
    else return t.lanes = e.lanes, Bt(e, t, l);
  }
  return js(e, t, n, r, l);
}
function Ld(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, le(sr, Ze), Ze |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, le(sr, Ze), Ze |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, le(sr, Ze), Ze |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, le(sr, Ze), Ze |= r;
  return Ae(e, t, l, n), t.child;
}
function jd(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function js(e, t, n, r, l) {
  var o = be(n) ? jn : je.current;
  return o = mr(t, o), dr(t, l), n = Lu(e, t, n, r, o, l), r = ju(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Bt(e, t, l)) : (se && r && xu(t), t.flags |= 1, Ae(e, t, n, l), t.child);
}
function lc(e, t, n, r, l) {
  if (be(n)) {
    var o = !0;
    zo(t);
  } else o = !1;
  if (dr(t, l), t.stateNode === null) po(e, t), zd(t, n, r), Ns(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = ut(a) : (a = be(n) ? jn : je.current, a = mr(t, a));
    var h = n.getDerivedStateFromProps, g = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== a) && Ja(t, i, r, a), bt = !1;
    var p = t.memoizedState;
    i.state = p, jo(t, r, i, l), u = t.memoizedState, s !== r || p !== u || Ye.current || bt ? (typeof h == "function" && (Ps(t, n, h, r), u = t.memoizedState), (s = bt || Za(t, n, s, r, p, u, a)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = a, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, sd(e, t), s = t.memoizedProps, a = t.type === t.elementType ? s : dt(t.type, s), i.props = a, g = t.pendingProps, p = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = ut(u) : (u = be(n) ? jn : je.current, u = mr(t, u));
    var x = n.getDerivedStateFromProps;
    (h = typeof x == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || p !== u) && Ja(t, i, r, u), bt = !1, p = t.memoizedState, i.state = p, jo(t, r, i, l);
    var k = t.memoizedState;
    s !== g || p !== k || Ye.current || bt ? (typeof x == "function" && (Ps(t, n, x, r), k = t.memoizedState), (a = bt || Za(t, n, a, r, p, k, u) || !1) ? (h || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, k, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, k, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = k), i.props = r, i.state = k, i.context = u, r = a) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Fs(e, t, n, r, o, l);
}
function Fs(e, t, n, r, l, o) {
  jd(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && Wa(t, n, !1), Bt(e, t, o);
  r = t.stateNode, K0.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = yr(t, e.child, null, o), t.child = yr(t, null, s, o)) : Ae(e, t, s, o), t.memoizedState = r.state, l && Wa(t, n, !0), t.child;
}
function Fd(e) {
  var t = e.stateNode;
  t.pendingContext ? Ua(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ua(e, t.context, !1), zu(e, t.containerInfo);
}
function oc(e, t, n, r, l) {
  return gr(), ku(l), t.flags |= 256, Ae(e, t, n, r), t.child;
}
var Is = { dehydrated: null, treeContext: null, retryLane: 0 };
function As(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Id(e, t, n) {
  var r = t.pendingProps, l = ue.current, o = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), le(ue, l & 1), e === null)
    return zs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = ei(i, r, 0, null), e = Ln(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = As(n), t.memoizedState = Is, e) : Au(t, i));
  if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null)) return G0(e, t, i, r, s, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = sn(l, u), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = sn(s, o) : (o = Ln(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? As(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Is, r;
  }
  return o = e.child, e = o.sibling, r = sn(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Au(e, t) {
  return t = ei({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function bl(e, t, n, r) {
  return r !== null && ku(r), yr(t, e.child, null, n), e = Au(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function G0(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Ii(Error(T(422))), bl(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = ei({ mode: "visible", children: r.children }, l, 0, null), o = Ln(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && yr(t, e.child, null, i), t.child.memoizedState = As(i), t.memoizedState = Is, o);
  if (!(t.mode & 1)) return bl(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var s = r.dgst;
    return r = s, o = Error(T(419)), r = Ii(o, r, void 0), bl(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Ve || s) {
    if (r = _e, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Ht(e, l), gt(r, e, l, -1));
    }
    return Uu(), r = Ii(Error(T(421))), bl(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = am.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Je = nn(l.nextSibling), et = t, se = !0, pt = null, e !== null && (lt[ot++] = jt, lt[ot++] = Ft, lt[ot++] = Fn, jt = e.id, Ft = e.overflow, Fn = t), t = Au(t, r.children), t.flags |= 4096, t);
}
function ic(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Ts(e.return, t, n);
}
function Ai(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function Ad(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (Ae(e, t, r.children, n), r = ue.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && ic(e, n, t);
      else if (e.tag === 19) ic(e, n, t);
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
  if (le(ue, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Fo(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Ai(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Fo(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      Ai(t, !0, n, null, o);
      break;
    case "together":
      Ai(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function po(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Bt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), An |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(T(153));
  if (t.child !== null) {
    for (e = t.child, n = sn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = sn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Z0(e, t, n) {
  switch (t.tag) {
    case 3:
      Fd(t), gr();
      break;
    case 5:
      ud(t);
      break;
    case 1:
      be(t.type) && zo(t);
      break;
    case 4:
      zu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      le(No, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (le(ue, ue.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Id(e, t, n) : (le(ue, ue.current & 1), e = Bt(e, t, n), e !== null ? e.sibling : null);
      le(ue, ue.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Ad(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), le(ue, ue.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Ld(e, t, n);
  }
  return Bt(e, t, n);
}
var Dd, Ds, Od, $d;
Dd = function(e, t) {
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
Ds = function() {
};
Od = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Tn(Mt.current);
    var o = null;
    switch (n) {
      case "input":
        l = os(e, l), r = os(e, r), o = [];
        break;
      case "select":
        l = ce({}, l, { value: void 0 }), r = ce({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = us(e, l), r = us(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Co);
    }
    cs(n, r);
    var i;
    n = null;
    for (a in l) if (!r.hasOwnProperty(a) && l.hasOwnProperty(a) && l[a] != null) if (a === "style") {
      var s = l[a];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (rl.hasOwnProperty(a) ? o || (o = []) : (o = o || []).push(a, null));
    for (a in r) {
      var u = r[a];
      if (s = l != null ? l[a] : void 0, r.hasOwnProperty(a) && u !== s && (u != null || s != null)) if (a === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (o || (o = []), o.push(
        a,
        n
      )), n = u;
      else a === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (o = o || []).push(a, u)) : a === "children" ? typeof u != "string" && typeof u != "number" || (o = o || []).push(a, "" + u) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (rl.hasOwnProperty(a) ? (u != null && a === "onScroll" && oe("scroll", e), o || s === u || (o = [])) : (o = o || []).push(a, u));
    }
    n && (o = o || []).push("style", n);
    var a = o;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
$d = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Br(e, t) {
  if (!se) switch (e.tailMode) {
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
function Ne(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function J0(e, t, n) {
  var r = t.pendingProps;
  switch (Su(t), t.tag) {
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
      return Ne(t), null;
    case 1:
      return be(t.type) && Ro(), Ne(t), null;
    case 3:
      return r = t.stateNode, vr(), ie(Ye), ie(je), Pu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Vl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, pt !== null && (Ys(pt), pt = null))), Ds(e, t), Ne(t), null;
    case 5:
      Tu(t);
      var l = Tn(ml.current);
      if (n = t.type, e !== null && t.stateNode != null) Od(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(T(166));
          return Ne(t), null;
        }
        if (e = Tn(Mt.current), Vl(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[kt] = t, r[hl] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              oe("cancel", r), oe("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              oe("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Qr.length; l++) oe(Qr[l], r);
              break;
            case "source":
              oe("error", r);
              break;
            case "img":
            case "image":
            case "link":
              oe(
                "error",
                r
              ), oe("load", r);
              break;
            case "details":
              oe("toggle", r);
              break;
            case "input":
              ma(r, o), oe("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, oe("invalid", r);
              break;
            case "textarea":
              ya(r, o), oe("invalid", r);
          }
          cs(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var s = o[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && Wl(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && Wl(
              r.textContent,
              s,
              e
            ), l = ["children", "" + s]) : rl.hasOwnProperty(i) && s != null && i === "onScroll" && oe("scroll", r);
          }
          switch (n) {
            case "input":
              Il(r), ga(r, o, !0);
              break;
            case "textarea":
              Il(r), va(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Co);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = hf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[kt] = t, e[hl] = r, Dd(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = fs(n, r), n) {
              case "dialog":
                oe("cancel", e), oe("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                oe("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < Qr.length; l++) oe(Qr[l], e);
                l = r;
                break;
              case "source":
                oe("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                oe(
                  "error",
                  e
                ), oe("load", e), l = r;
                break;
              case "details":
                oe("toggle", e), l = r;
                break;
              case "input":
                ma(e, r), l = os(e, r), oe("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = ce({}, r, { value: void 0 }), oe("invalid", e);
                break;
              case "textarea":
                ya(e, r), l = us(e, r), oe("invalid", e);
                break;
              default:
                l = r;
            }
            cs(n, l), s = l;
            for (o in s) if (s.hasOwnProperty(o)) {
              var u = s[o];
              o === "style" ? gf(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && pf(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && ll(e, u) : typeof u == "number" && ll(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (rl.hasOwnProperty(o) ? u != null && o === "onScroll" && oe("scroll", e) : u != null && iu(e, o, u, i));
            }
            switch (n) {
              case "input":
                Il(e), ga(e, r, !1);
                break;
              case "textarea":
                Il(e), va(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + un(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? ur(e, !!r.multiple, o, !1) : r.defaultValue != null && ur(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Co);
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
      return Ne(t), null;
    case 6:
      if (e && t.stateNode != null) $d(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(T(166));
        if (n = Tn(ml.current), Tn(Mt.current), Vl(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[kt] = t, (o = r.nodeValue !== n) && (e = et, e !== null)) switch (e.tag) {
            case 3:
              Wl(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Wl(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[kt] = t, t.stateNode = r;
      }
      return Ne(t), null;
    case 13:
      if (ie(ue), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (se && Je !== null && t.mode & 1 && !(t.flags & 128)) rd(), gr(), t.flags |= 98560, o = !1;
        else if (o = Vl(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(T(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(T(317));
            o[kt] = t;
          } else gr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Ne(t), o = !1;
        } else pt !== null && (Ys(pt), pt = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ue.current & 1 ? ve === 0 && (ve = 3) : Uu())), t.updateQueue !== null && (t.flags |= 4), Ne(t), null);
    case 4:
      return vr(), Ds(e, t), e === null && fl(t.stateNode.containerInfo), Ne(t), null;
    case 10:
      return _u(t.type._context), Ne(t), null;
    case 17:
      return be(t.type) && Ro(), Ne(t), null;
    case 19:
      if (ie(ue), o = t.memoizedState, o === null) return Ne(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Br(o, !1);
      else {
        if (ve !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Fo(e), i !== null) {
            for (t.flags |= 128, Br(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return le(ue, ue.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && pe() > xr && (t.flags |= 128, r = !0, Br(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Fo(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Br(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !se) return Ne(t), null;
        } else 2 * pe() - o.renderingStartTime > xr && n !== 1073741824 && (t.flags |= 128, r = !0, Br(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = pe(), t.sibling = null, n = ue.current, le(ue, r ? n & 1 | 2 : n & 1), t) : (Ne(t), null);
    case 22:
    case 23:
      return Bu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Ze & 1073741824 && (Ne(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ne(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(T(156, t.tag));
}
function q0(e, t) {
  switch (Su(t), t.tag) {
    case 1:
      return be(t.type) && Ro(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return vr(), ie(Ye), ie(je), Pu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Tu(t), null;
    case 13:
      if (ie(ue), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(T(340));
        gr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return ie(ue), null;
    case 4:
      return vr(), null;
    case 10:
      return _u(t.type._context), null;
    case 22:
    case 23:
      return Bu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Ql = !1, Le = !1, em = typeof WeakSet == "function" ? WeakSet : Set, D = null;
function ir(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    fe(e, t, r);
  }
  else n.current = null;
}
function Os(e, t, n) {
  try {
    n();
  } catch (r) {
    fe(e, t, r);
  }
}
var sc = !1;
function tm(e, t) {
  if (Ss = Eo, e = Vf(), wu(e)) {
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
        var i = 0, s = -1, u = -1, a = 0, h = 0, g = e, p = null;
        t: for (; ; ) {
          for (var x; g !== n || l !== 0 && g.nodeType !== 3 || (s = i + l), g !== o || r !== 0 && g.nodeType !== 3 || (u = i + r), g.nodeType === 3 && (i += g.nodeValue.length), (x = g.firstChild) !== null; )
            p = g, g = x;
          for (; ; ) {
            if (g === e) break t;
            if (p === n && ++a === l && (s = i), p === o && ++h === r && (u = i), (x = g.nextSibling) !== null) break;
            g = p, p = g.parentNode;
          }
          g = x;
        }
        n = s === -1 || u === -1 ? null : { start: s, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (ks = { focusedElem: e, selectionRange: n }, Eo = !1, D = t; D !== null; ) if (t = D, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, D = e;
  else for (; D !== null; ) {
    t = D;
    try {
      var k = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (k !== null) {
            var m = k.memoizedProps, y = k.memoizedState, d = t.stateNode, c = d.getSnapshotBeforeUpdate(t.elementType === t.type ? m : dt(t.type, m), y);
            d.__reactInternalSnapshotBeforeUpdate = c;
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
          throw Error(T(163));
      }
    } catch (v) {
      fe(t, t.return, v);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, D = e;
      break;
    }
    D = t.return;
  }
  return k = sc, sc = !1, k;
}
function el(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Os(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Jo(e, t) {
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
function $s(e) {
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
function Hd(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Hd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[kt], delete t[hl], delete t[_s], delete t[D0], delete t[O0])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Bd(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function uc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Bd(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Hs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Co));
  else if (r !== 4 && (e = e.child, e !== null)) for (Hs(e, t, n), e = e.sibling; e !== null; ) Hs(e, t, n), e = e.sibling;
}
function Bs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Bs(e, t, n), e = e.sibling; e !== null; ) Bs(e, t, n), e = e.sibling;
}
var Ce = null, ht = !1;
function Vt(e, t, n) {
  for (n = n.child; n !== null; ) Ud(e, t, n), n = n.sibling;
}
function Ud(e, t, n) {
  if (Et && typeof Et.onCommitFiberUnmount == "function") try {
    Et.onCommitFiberUnmount(Vo, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Le || ir(n, t);
    case 6:
      var r = Ce, l = ht;
      Ce = null, Vt(e, t, n), Ce = r, ht = l, Ce !== null && (ht ? (e = Ce, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ce.removeChild(n.stateNode));
      break;
    case 18:
      Ce !== null && (ht ? (e = Ce, n = n.stateNode, e.nodeType === 8 ? Ti(e.parentNode, n) : e.nodeType === 1 && Ti(e, n), ul(e)) : Ti(Ce, n.stateNode));
      break;
    case 4:
      r = Ce, l = ht, Ce = n.stateNode.containerInfo, ht = !0, Vt(e, t, n), Ce = r, ht = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Le && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Os(n, t, i), l = l.next;
        } while (l !== r);
      }
      Vt(e, t, n);
      break;
    case 1:
      if (!Le && (ir(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        fe(n, t, s);
      }
      Vt(e, t, n);
      break;
    case 21:
      Vt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Le = (r = Le) || n.memoizedState !== null, Vt(e, t, n), Le = r) : Vt(e, t, n);
      break;
    default:
      Vt(e, t, n);
  }
}
function ac(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new em()), t.forEach(function(r) {
      var l = cm.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function ft(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            Ce = s.stateNode, ht = !1;
            break e;
          case 3:
            Ce = s.stateNode.containerInfo, ht = !0;
            break e;
          case 4:
            Ce = s.stateNode.containerInfo, ht = !0;
            break e;
        }
        s = s.return;
      }
      if (Ce === null) throw Error(T(160));
      Ud(o, i, l), Ce = null, ht = !1;
      var u = l.alternate;
      u !== null && (u.return = null), l.return = null;
    } catch (a) {
      fe(l, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Wd(t, e), t = t.sibling;
}
function Wd(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ft(t, e), xt(e), r & 4) {
        try {
          el(3, e, e.return), Jo(3, e);
        } catch (m) {
          fe(e, e.return, m);
        }
        try {
          el(5, e, e.return);
        } catch (m) {
          fe(e, e.return, m);
        }
      }
      break;
    case 1:
      ft(t, e), xt(e), r & 512 && n !== null && ir(n, n.return);
      break;
    case 5:
      if (ft(t, e), xt(e), r & 512 && n !== null && ir(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          ll(l, "");
        } catch (m) {
          fe(e, e.return, m);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && o.type === "radio" && o.name != null && ff(l, o), fs(s, i);
          var a = fs(s, o);
          for (i = 0; i < u.length; i += 2) {
            var h = u[i], g = u[i + 1];
            h === "style" ? gf(l, g) : h === "dangerouslySetInnerHTML" ? pf(l, g) : h === "children" ? ll(l, g) : iu(l, h, g, a);
          }
          switch (s) {
            case "input":
              is(l, o);
              break;
            case "textarea":
              df(l, o);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var x = o.value;
              x != null ? ur(l, !!o.multiple, x, !1) : p !== !!o.multiple && (o.defaultValue != null ? ur(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : ur(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[hl] = o;
        } catch (m) {
          fe(e, e.return, m);
        }
      }
      break;
    case 6:
      if (ft(t, e), xt(e), r & 4) {
        if (e.stateNode === null) throw Error(T(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (m) {
          fe(e, e.return, m);
        }
      }
      break;
    case 3:
      if (ft(t, e), xt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        ul(t.containerInfo);
      } catch (m) {
        fe(e, e.return, m);
      }
      break;
    case 4:
      ft(t, e), xt(e);
      break;
    case 13:
      ft(t, e), xt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || ($u = pe())), r & 4 && ac(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (Le = (a = Le) || h, ft(t, e), Le = a) : ft(t, e), xt(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !h && e.mode & 1) for (D = e, h = e.child; h !== null; ) {
          for (g = D = h; D !== null; ) {
            switch (p = D, x = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                el(4, p, p.return);
                break;
              case 1:
                ir(p, p.return);
                var k = p.stateNode;
                if (typeof k.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, k.props = t.memoizedProps, k.state = t.memoizedState, k.componentWillUnmount();
                  } catch (m) {
                    fe(r, n, m);
                  }
                }
                break;
              case 5:
                ir(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  fc(g);
                  continue;
                }
            }
            x !== null ? (x.return = p, D = x) : fc(g);
          }
          h = h.sibling;
        }
        e: for (h = null, g = e; ; ) {
          if (g.tag === 5) {
            if (h === null) {
              h = g;
              try {
                l = g.stateNode, a ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = mf("display", i));
              } catch (m) {
                fe(e, e.return, m);
              }
            }
          } else if (g.tag === 6) {
            if (h === null) try {
              g.stateNode.nodeValue = a ? "" : g.memoizedProps;
            } catch (m) {
              fe(e, e.return, m);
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
      ft(t, e), xt(e), r & 4 && ac(e);
      break;
    case 21:
      break;
    default:
      ft(
        t,
        e
      ), xt(e);
  }
}
function xt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Bd(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(T(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (ll(l, ""), r.flags &= -33);
          var o = uc(e);
          Bs(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = uc(e);
          Hs(e, s, i);
          break;
        default:
          throw Error(T(161));
      }
    } catch (u) {
      fe(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function nm(e, t, n) {
  D = e, Vd(e);
}
function Vd(e, t, n) {
  for (var r = (e.mode & 1) !== 0; D !== null; ) {
    var l = D, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || Ql;
      if (!i) {
        var s = l.alternate, u = s !== null && s.memoizedState !== null || Le;
        s = Ql;
        var a = Le;
        if (Ql = i, (Le = u) && !a) for (D = l; D !== null; ) i = D, u = i.child, i.tag === 22 && i.memoizedState !== null ? dc(l) : u !== null ? (u.return = i, D = u) : dc(l);
        for (; o !== null; ) D = o, Vd(o), o = o.sibling;
        D = l, Ql = s, Le = a;
      }
      cc(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, D = o) : cc(e);
  }
}
function cc(e) {
  for (; D !== null; ) {
    var t = D;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Le || Jo(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Le) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : dt(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && Xa(t, o, r);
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
              Xa(t, i, n);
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
              var a = t.alternate;
              if (a !== null) {
                var h = a.memoizedState;
                if (h !== null) {
                  var g = h.dehydrated;
                  g !== null && ul(g);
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
            throw Error(T(163));
        }
        Le || t.flags & 512 && $s(t);
      } catch (p) {
        fe(t, t.return, p);
      }
    }
    if (t === e) {
      D = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, D = n;
      break;
    }
    D = t.return;
  }
}
function fc(e) {
  for (; D !== null; ) {
    var t = D;
    if (t === e) {
      D = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, D = n;
      break;
    }
    D = t.return;
  }
}
function dc(e) {
  for (; D !== null; ) {
    var t = D;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Jo(4, t);
          } catch (u) {
            fe(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              fe(t, l, u);
            }
          }
          var o = t.return;
          try {
            $s(t);
          } catch (u) {
            fe(t, o, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            $s(t);
          } catch (u) {
            fe(t, i, u);
          }
      }
    } catch (u) {
      fe(t, t.return, u);
    }
    if (t === e) {
      D = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, D = s;
      break;
    }
    D = t.return;
  }
}
var rm = Math.ceil, Do = Ut.ReactCurrentDispatcher, Du = Ut.ReactCurrentOwner, st = Ut.ReactCurrentBatchConfig, J = 0, _e = null, ge = null, Re = 0, Ze = 0, sr = fn(0), ve = 0, wl = null, An = 0, qo = 0, Ou = 0, tl = null, We = null, $u = 0, xr = 1 / 0, Tt = null, Oo = !1, Us = null, ln = null, Xl = !1, Jt = null, $o = 0, nl = 0, Ws = null, mo = -1, go = 0;
function De() {
  return J & 6 ? pe() : mo !== -1 ? mo : mo = pe();
}
function on(e) {
  return e.mode & 1 ? J & 2 && Re !== 0 ? Re & -Re : H0.transition !== null ? (go === 0 && (go = zf()), go) : (e = te, e !== 0 || (e = window.event, e = e === void 0 ? 16 : If(e.type)), e) : 1;
}
function gt(e, t, n, r) {
  if (50 < nl) throw nl = 0, Ws = null, Error(T(185));
  Sl(e, n, r), (!(J & 2) || e !== _e) && (e === _e && (!(J & 2) && (qo |= n), ve === 4 && Kt(e, Re)), Qe(e, r), n === 1 && J === 0 && !(t.mode & 1) && (xr = pe() + 500, Ko && dn()));
}
function Qe(e, t) {
  var n = e.callbackNode;
  Hp(e, t);
  var r = ko(e, e === _e ? Re : 0);
  if (r === 0) n !== null && Sa(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Sa(n), t === 1) e.tag === 0 ? $0(hc.bind(null, e)) : ed(hc.bind(null, e)), I0(function() {
      !(J & 6) && dn();
    }), n = null;
    else {
      switch (Tf(r)) {
        case 1:
          n = fu;
          break;
        case 4:
          n = Cf;
          break;
        case 16:
          n = So;
          break;
        case 536870912:
          n = Rf;
          break;
        default:
          n = So;
      }
      n = Jd(n, Yd.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Yd(e, t) {
  if (mo = -1, go = 0, J & 6) throw Error(T(327));
  var n = e.callbackNode;
  if (hr() && e.callbackNode !== n) return null;
  var r = ko(e, e === _e ? Re : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ho(e, r);
  else {
    t = r;
    var l = J;
    J |= 2;
    var o = Qd();
    (_e !== e || Re !== t) && (Tt = null, xr = pe() + 500, Nn(e, t));
    do
      try {
        im();
        break;
      } catch (s) {
        bd(e, s);
      }
    while (!0);
    Mu(), Do.current = o, J = l, ge !== null ? t = 0 : (_e = null, Re = 0, t = ve);
  }
  if (t !== 0) {
    if (t === 2 && (l = gs(e), l !== 0 && (r = l, t = Vs(e, l))), t === 1) throw n = wl, Nn(e, 0), Kt(e, r), Qe(e, pe()), n;
    if (t === 6) Kt(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !lm(l) && (t = Ho(e, r), t === 2 && (o = gs(e), o !== 0 && (r = o, t = Vs(e, o))), t === 1)) throw n = wl, Nn(e, 0), Kt(e, r), Qe(e, pe()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(T(345));
        case 2:
          Sn(e, We, Tt);
          break;
        case 3:
          if (Kt(e, r), (r & 130023424) === r && (t = $u + 500 - pe(), 10 < t)) {
            if (ko(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              De(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Ms(Sn.bind(null, e, We, Tt), t);
            break;
          }
          Sn(e, We, Tt);
          break;
        case 4:
          if (Kt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - mt(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = pe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * rm(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ms(Sn.bind(null, e, We, Tt), r);
            break;
          }
          Sn(e, We, Tt);
          break;
        case 5:
          Sn(e, We, Tt);
          break;
        default:
          throw Error(T(329));
      }
    }
  }
  return Qe(e, pe()), e.callbackNode === n ? Yd.bind(null, e) : null;
}
function Vs(e, t) {
  var n = tl;
  return e.current.memoizedState.isDehydrated && (Nn(e, t).flags |= 256), e = Ho(e, t), e !== 2 && (t = We, We = n, t !== null && Ys(t)), e;
}
function Ys(e) {
  We === null ? We = e : We.push.apply(We, e);
}
function lm(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!yt(o(), l)) return !1;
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
function Kt(e, t) {
  for (t &= ~Ou, t &= ~qo, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - mt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function hc(e) {
  if (J & 6) throw Error(T(327));
  hr();
  var t = ko(e, 0);
  if (!(t & 1)) return Qe(e, pe()), null;
  var n = Ho(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = gs(e);
    r !== 0 && (t = r, n = Vs(e, r));
  }
  if (n === 1) throw n = wl, Nn(e, 0), Kt(e, t), Qe(e, pe()), n;
  if (n === 6) throw Error(T(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Sn(e, We, Tt), Qe(e, pe()), null;
}
function Hu(e, t) {
  var n = J;
  J |= 1;
  try {
    return e(t);
  } finally {
    J = n, J === 0 && (xr = pe() + 500, Ko && dn());
  }
}
function Dn(e) {
  Jt !== null && Jt.tag === 0 && !(J & 6) && hr();
  var t = J;
  J |= 1;
  var n = st.transition, r = te;
  try {
    if (st.transition = null, te = 1, e) return e();
  } finally {
    te = r, st.transition = n, J = t, !(J & 6) && dn();
  }
}
function Bu() {
  Ze = sr.current, ie(sr);
}
function Nn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, F0(n)), ge !== null) for (n = ge.return; n !== null; ) {
    var r = n;
    switch (Su(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Ro();
        break;
      case 3:
        vr(), ie(Ye), ie(je), Pu();
        break;
      case 5:
        Tu(r);
        break;
      case 4:
        vr();
        break;
      case 13:
        ie(ue);
        break;
      case 19:
        ie(ue);
        break;
      case 10:
        _u(r.type._context);
        break;
      case 22:
      case 23:
        Bu();
    }
    n = n.return;
  }
  if (_e = e, ge = e = sn(e.current, null), Re = Ze = t, ve = 0, wl = null, Ou = qo = An = 0, We = tl = null, zn !== null) {
    for (t = 0; t < zn.length; t++) if (n = zn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    zn = null;
  }
  return e;
}
function bd(e, t) {
  do {
    var n = ge;
    try {
      if (Mu(), fo.current = Ao, Io) {
        for (var r = ae.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Io = !1;
      }
      if (In = 0, Me = ye = ae = null, qr = !1, gl = 0, Du.current = null, n === null || n.return === null) {
        ve = 1, wl = t, ge = null;
        break;
      }
      e: {
        var o = e, i = n.return, s = n, u = t;
        if (t = Re, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var a = u, h = s, g = h.tag;
          if (!(h.mode & 1) && (g === 0 || g === 11 || g === 15)) {
            var p = h.alternate;
            p ? (h.updateQueue = p.updateQueue, h.memoizedState = p.memoizedState, h.lanes = p.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var x = ec(i);
          if (x !== null) {
            x.flags &= -257, tc(x, i, s, o, t), x.mode & 1 && qa(o, a, t), t = x, u = a;
            var k = t.updateQueue;
            if (k === null) {
              var m = /* @__PURE__ */ new Set();
              m.add(u), t.updateQueue = m;
            } else k.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              qa(o, a, t), Uu();
              break e;
            }
            u = Error(T(426));
          }
        } else if (se && s.mode & 1) {
          var y = ec(i);
          if (y !== null) {
            !(y.flags & 65536) && (y.flags |= 256), tc(y, i, s, o, t), ku(wr(u, s));
            break e;
          }
        }
        o = u = wr(u, s), ve !== 4 && (ve = 2), tl === null ? tl = [o] : tl.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var d = Td(o, u, t);
              Qa(o, d);
              break e;
            case 1:
              s = u;
              var c = o.type, f = o.stateNode;
              if (!(o.flags & 128) && (typeof c.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (ln === null || !ln.has(f)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var v = Pd(o, s, t);
                Qa(o, v);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Kd(n);
    } catch (w) {
      t = w, ge === n && n !== null && (ge = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Qd() {
  var e = Do.current;
  return Do.current = Ao, e === null ? Ao : e;
}
function Uu() {
  (ve === 0 || ve === 3 || ve === 2) && (ve = 4), _e === null || !(An & 268435455) && !(qo & 268435455) || Kt(_e, Re);
}
function Ho(e, t) {
  var n = J;
  J |= 2;
  var r = Qd();
  (_e !== e || Re !== t) && (Tt = null, Nn(e, t));
  do
    try {
      om();
      break;
    } catch (l) {
      bd(e, l);
    }
  while (!0);
  if (Mu(), J = n, Do.current = r, ge !== null) throw Error(T(261));
  return _e = null, Re = 0, ve;
}
function om() {
  for (; ge !== null; ) Xd(ge);
}
function im() {
  for (; ge !== null && !Np(); ) Xd(ge);
}
function Xd(e) {
  var t = Zd(e.alternate, e, Ze);
  e.memoizedProps = e.pendingProps, t === null ? Kd(e) : ge = t, Du.current = null;
}
function Kd(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = q0(n, t), n !== null) {
        n.flags &= 32767, ge = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        ve = 6, ge = null;
        return;
      }
    } else if (n = J0(n, t, Ze), n !== null) {
      ge = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ge = t;
      return;
    }
    ge = t = e;
  } while (t !== null);
  ve === 0 && (ve = 5);
}
function Sn(e, t, n) {
  var r = te, l = st.transition;
  try {
    st.transition = null, te = 1, sm(e, t, n, r);
  } finally {
    st.transition = l, te = r;
  }
  return null;
}
function sm(e, t, n, r) {
  do
    hr();
  while (Jt !== null);
  if (J & 6) throw Error(T(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(T(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Bp(e, o), e === _e && (ge = _e = null, Re = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Xl || (Xl = !0, Jd(So, function() {
    return hr(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = st.transition, st.transition = null;
    var i = te;
    te = 1;
    var s = J;
    J |= 4, Du.current = null, tm(e, n), Wd(n, e), R0(ks), Eo = !!Ss, ks = Ss = null, e.current = n, nm(n), Lp(), J = s, te = i, st.transition = o;
  } else e.current = n;
  if (Xl && (Xl = !1, Jt = e, $o = l), o = e.pendingLanes, o === 0 && (ln = null), Ip(n.stateNode), Qe(e, pe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Oo) throw Oo = !1, e = Us, Us = null, e;
  return $o & 1 && e.tag !== 0 && hr(), o = e.pendingLanes, o & 1 ? e === Ws ? nl++ : (nl = 0, Ws = e) : nl = 0, dn(), null;
}
function hr() {
  if (Jt !== null) {
    var e = Tf($o), t = st.transition, n = te;
    try {
      if (st.transition = null, te = 16 > e ? 16 : e, Jt === null) var r = !1;
      else {
        if (e = Jt, Jt = null, $o = 0, J & 6) throw Error(T(331));
        var l = J;
        for (J |= 4, D = e.current; D !== null; ) {
          var o = D, i = o.child;
          if (D.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var a = s[u];
                for (D = a; D !== null; ) {
                  var h = D;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      el(8, h, o);
                  }
                  var g = h.child;
                  if (g !== null) g.return = h, D = g;
                  else for (; D !== null; ) {
                    h = D;
                    var p = h.sibling, x = h.return;
                    if (Hd(h), h === a) {
                      D = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = x, D = p;
                      break;
                    }
                    D = x;
                  }
                }
              }
              var k = o.alternate;
              if (k !== null) {
                var m = k.child;
                if (m !== null) {
                  k.child = null;
                  do {
                    var y = m.sibling;
                    m.sibling = null, m = y;
                  } while (m !== null);
                }
              }
              D = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, D = i;
          else e: for (; D !== null; ) {
            if (o = D, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                el(9, o, o.return);
            }
            var d = o.sibling;
            if (d !== null) {
              d.return = o.return, D = d;
              break e;
            }
            D = o.return;
          }
        }
        var c = e.current;
        for (D = c; D !== null; ) {
          i = D;
          var f = i.child;
          if (i.subtreeFlags & 2064 && f !== null) f.return = i, D = f;
          else e: for (i = c; D !== null; ) {
            if (s = D, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Jo(9, s);
              }
            } catch (w) {
              fe(s, s.return, w);
            }
            if (s === i) {
              D = null;
              break e;
            }
            var v = s.sibling;
            if (v !== null) {
              v.return = s.return, D = v;
              break e;
            }
            D = s.return;
          }
        }
        if (J = l, dn(), Et && typeof Et.onPostCommitFiberRoot == "function") try {
          Et.onPostCommitFiberRoot(Vo, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      te = n, st.transition = t;
    }
  }
  return !1;
}
function pc(e, t, n) {
  t = wr(n, t), t = Td(e, t, 1), e = rn(e, t, 1), t = De(), e !== null && (Sl(e, 1, t), Qe(e, t));
}
function fe(e, t, n) {
  if (e.tag === 3) pc(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      pc(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ln === null || !ln.has(r))) {
        e = wr(n, e), e = Pd(t, e, 1), t = rn(t, e, 1), e = De(), t !== null && (Sl(t, 1, e), Qe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function um(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = De(), e.pingedLanes |= e.suspendedLanes & n, _e === e && (Re & n) === n && (ve === 4 || ve === 3 && (Re & 130023424) === Re && 500 > pe() - $u ? Nn(e, 0) : Ou |= n), Qe(e, t);
}
function Gd(e, t) {
  t === 0 && (e.mode & 1 ? (t = Ol, Ol <<= 1, !(Ol & 130023424) && (Ol = 4194304)) : t = 1);
  var n = De();
  e = Ht(e, t), e !== null && (Sl(e, t, n), Qe(e, n));
}
function am(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Gd(e, n);
}
function cm(e, t) {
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
      throw Error(T(314));
  }
  r !== null && r.delete(t), Gd(e, n);
}
var Zd;
Zd = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ye.current) Ve = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ve = !1, Z0(e, t, n);
    Ve = !!(e.flags & 131072);
  }
  else Ve = !1, se && t.flags & 1048576 && td(t, Po, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      po(e, t), e = t.pendingProps;
      var l = mr(t, je.current);
      dr(t, n), l = Lu(null, t, r, e, l, n);
      var o = ju();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, be(r) ? (o = !0, zo(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ru(t), l.updater = Zo, t.stateNode = l, l._reactInternals = t, Ns(t, r, e, n), t = Fs(null, t, r, !0, o, n)) : (t.tag = 0, se && o && xu(t), Ae(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (po(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = dm(r), e = dt(r, e), l) {
          case 0:
            t = js(null, t, r, e, n);
            break e;
          case 1:
            t = lc(null, t, r, e, n);
            break e;
          case 11:
            t = nc(null, t, r, e, n);
            break e;
          case 14:
            t = rc(null, t, r, dt(r.type, e), n);
            break e;
        }
        throw Error(T(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), js(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), lc(e, t, r, l, n);
    case 3:
      e: {
        if (Fd(t), e === null) throw Error(T(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, sd(e, t), jo(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = wr(Error(T(423)), t), t = oc(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = wr(Error(T(424)), t), t = oc(e, t, r, n, l);
          break e;
        } else for (Je = nn(t.stateNode.containerInfo.firstChild), et = t, se = !0, pt = null, n = od(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (gr(), r === l) {
            t = Bt(e, t, n);
            break e;
          }
          Ae(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return ud(t), e === null && zs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Es(r, l) ? i = null : o !== null && Es(r, o) && (t.flags |= 32), jd(e, t), Ae(e, t, i, n), t.child;
    case 6:
      return e === null && zs(t), null;
    case 13:
      return Id(e, t, n);
    case 4:
      return zu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = yr(t, null, r, n) : Ae(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), nc(e, t, r, l, n);
    case 7:
      return Ae(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ae(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ae(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, le(No, r._currentValue), r._currentValue = i, o !== null) if (yt(o.value, i)) {
          if (o.children === l.children && !Ye.current) {
            t = Bt(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var s = o.dependencies;
          if (s !== null) {
            i = o.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (o.tag === 1) {
                  u = Dt(-1, n & -n), u.tag = 2;
                  var a = o.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var h = a.pending;
                    h === null ? u.next = u : (u.next = h.next, h.next = u), a.pending = u;
                  }
                }
                o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), Ts(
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
            if (i = o.return, i === null) throw Error(T(341));
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Ts(i, n, t), i = o.sibling;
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
      return l = t.type, r = t.pendingProps.children, dr(t, n), l = ut(l), r = r(l), t.flags |= 1, Ae(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = dt(r, t.pendingProps), l = dt(r.type, l), rc(e, t, r, l, n);
    case 15:
      return Nd(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), po(e, t), t.tag = 1, be(r) ? (e = !0, zo(t)) : e = !1, dr(t, n), zd(t, r, l), Ns(t, r, l, n), Fs(null, t, r, !0, e, n);
    case 19:
      return Ad(e, t, n);
    case 22:
      return Ld(e, t, n);
  }
  throw Error(T(156, t.tag));
};
function Jd(e, t) {
  return _f(e, t);
}
function fm(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function it(e, t, n, r) {
  return new fm(e, t, n, r);
}
function Wu(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function dm(e) {
  if (typeof e == "function") return Wu(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === uu) return 11;
    if (e === au) return 14;
  }
  return 2;
}
function sn(e, t) {
  var n = e.alternate;
  return n === null ? (n = it(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function yo(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") Wu(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case Zn:
      return Ln(n.children, l, o, t);
    case su:
      i = 8, l |= 8;
      break;
    case ts:
      return e = it(12, n, t, l | 2), e.elementType = ts, e.lanes = o, e;
    case ns:
      return e = it(13, n, t, l), e.elementType = ns, e.lanes = o, e;
    case rs:
      return e = it(19, n, t, l), e.elementType = rs, e.lanes = o, e;
    case uf:
      return ei(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case of:
          i = 10;
          break e;
        case sf:
          i = 9;
          break e;
        case uu:
          i = 11;
          break e;
        case au:
          i = 14;
          break e;
        case Yt:
          i = 16, r = null;
          break e;
      }
      throw Error(T(130, e == null ? e : typeof e, ""));
  }
  return t = it(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Ln(e, t, n, r) {
  return e = it(7, e, r, t), e.lanes = n, e;
}
function ei(e, t, n, r) {
  return e = it(22, e, r, t), e.elementType = uf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Di(e, t, n) {
  return e = it(6, e, null, t), e.lanes = n, e;
}
function Oi(e, t, n) {
  return t = it(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function hm(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = vi(0), this.expirationTimes = vi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = vi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function Vu(e, t, n, r, l, o, i, s, u) {
  return e = new hm(e, t, n, s, u), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = it(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ru(o), e;
}
function pm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Gn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function qd(e) {
  if (!e) return an;
  e = e._reactInternals;
  e: {
    if (Hn(e) !== e || e.tag !== 1) throw Error(T(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (be(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(T(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (be(n)) return qf(e, n, t);
  }
  return t;
}
function eh(e, t, n, r, l, o, i, s, u) {
  return e = Vu(n, r, !0, e, l, o, i, s, u), e.context = qd(null), n = e.current, r = De(), l = on(n), o = Dt(r, l), o.callback = t ?? null, rn(n, o, l), e.current.lanes = l, Sl(e, l, r), Qe(e, r), e;
}
function ti(e, t, n, r) {
  var l = t.current, o = De(), i = on(l);
  return n = qd(n), t.context === null ? t.context = n : t.pendingContext = n, t = Dt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(l, t, i), e !== null && (gt(e, l, i, o), co(e, l, i)), i;
}
function Bo(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function mc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Yu(e, t) {
  mc(e, t), (e = e.alternate) && mc(e, t);
}
function mm() {
  return null;
}
var th = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function bu(e) {
  this._internalRoot = e;
}
ni.prototype.render = bu.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(T(409));
  ti(e, t, null, null);
};
ni.prototype.unmount = bu.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Dn(function() {
      ti(null, e, null, null);
    }), t[$t] = null;
  }
};
function ni(e) {
  this._internalRoot = e;
}
ni.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Lf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Xt.length && t !== 0 && t < Xt[n].priority; n++) ;
    Xt.splice(n, 0, e), n === 0 && Ff(e);
  }
};
function Qu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ri(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function gc() {
}
function gm(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var a = Bo(i);
        o.call(a);
      };
    }
    var i = eh(t, r, e, 0, null, !1, !1, "", gc);
    return e._reactRootContainer = i, e[$t] = i.current, fl(e.nodeType === 8 ? e.parentNode : e), Dn(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var a = Bo(u);
      s.call(a);
    };
  }
  var u = Vu(e, 0, !1, null, null, !1, !1, "", gc);
  return e._reactRootContainer = u, e[$t] = u.current, fl(e.nodeType === 8 ? e.parentNode : e), Dn(function() {
    ti(t, u, n, r);
  }), u;
}
function li(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var s = l;
      l = function() {
        var u = Bo(i);
        s.call(u);
      };
    }
    ti(t, i, e, l);
  } else i = gm(n, t, e, l, r);
  return Bo(i);
}
Pf = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = br(t.pendingLanes);
        n !== 0 && (du(t, n | 1), Qe(t, pe()), !(J & 6) && (xr = pe() + 500, dn()));
      }
      break;
    case 13:
      Dn(function() {
        var r = Ht(e, 1);
        if (r !== null) {
          var l = De();
          gt(r, e, 1, l);
        }
      }), Yu(e, 1);
  }
};
hu = function(e) {
  if (e.tag === 13) {
    var t = Ht(e, 134217728);
    if (t !== null) {
      var n = De();
      gt(t, e, 134217728, n);
    }
    Yu(e, 134217728);
  }
};
Nf = function(e) {
  if (e.tag === 13) {
    var t = on(e), n = Ht(e, t);
    if (n !== null) {
      var r = De();
      gt(n, e, t, r);
    }
    Yu(e, t);
  }
};
Lf = function() {
  return te;
};
jf = function(e, t) {
  var n = te;
  try {
    return te = e, t();
  } finally {
    te = n;
  }
};
hs = function(e, t, n) {
  switch (t) {
    case "input":
      if (is(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Xo(r);
            if (!l) throw Error(T(90));
            cf(r), is(r, l);
          }
        }
      }
      break;
    case "textarea":
      df(e, n);
      break;
    case "select":
      t = n.value, t != null && ur(e, !!n.multiple, t, !1);
  }
};
wf = Hu;
xf = Dn;
var ym = { usingClientEntryPoint: !1, Events: [El, tr, Xo, yf, vf, Hu] }, Ur = { findFiberByHostInstance: Rn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, vm = { bundleType: Ur.bundleType, version: Ur.version, rendererPackageName: Ur.rendererPackageName, rendererConfig: Ur.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Ut.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Ef(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Ur.findFiberByHostInstance || mm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Kl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Kl.isDisabled && Kl.supportsFiber) try {
    Vo = Kl.inject(vm), Et = Kl;
  } catch {
  }
}
nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ym;
nt.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Qu(t)) throw Error(T(200));
  return pm(e, t, null, n);
};
nt.createRoot = function(e, t) {
  if (!Qu(e)) throw Error(T(299));
  var n = !1, r = "", l = th;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Vu(e, 1, !1, null, null, n, !1, r, l), e[$t] = t.current, fl(e.nodeType === 8 ? e.parentNode : e), new bu(t);
};
nt.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(T(188)) : (e = Object.keys(e).join(","), Error(T(268, e)));
  return e = Ef(t), e = e === null ? null : e.stateNode, e;
};
nt.flushSync = function(e) {
  return Dn(e);
};
nt.hydrate = function(e, t, n) {
  if (!ri(t)) throw Error(T(200));
  return li(null, e, t, !0, n);
};
nt.hydrateRoot = function(e, t, n) {
  if (!Qu(e)) throw Error(T(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = th;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = eh(t, null, e, 1, n ?? null, l, !1, o, i), e[$t] = t.current, fl(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new ni(t);
};
nt.render = function(e, t, n) {
  if (!ri(t)) throw Error(T(200));
  return li(null, e, t, !1, n);
};
nt.unmountComponentAtNode = function(e) {
  if (!ri(e)) throw Error(T(40));
  return e._reactRootContainer ? (Dn(function() {
    li(null, null, e, !1, function() {
      e._reactRootContainer = null, e[$t] = null;
    });
  }), !0) : !1;
};
nt.unstable_batchedUpdates = Hu;
nt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ri(n)) throw Error(T(200));
  if (e == null || e._reactInternals === void 0) throw Error(T(38));
  return li(e, t, n, !1, r);
};
nt.version = "18.3.1-next-f1338f8080-20240426";
function nh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nh);
    } catch (e) {
      console.error(e);
    }
}
nh(), tf.exports = nt;
var wm = tf.exports, rh, yc = wm;
rh = yc.createRoot, yc.hydrateRoot;
function xm(e) {
  try {
    const t = localStorage.getItem(e);
    if (t === "dark" || t === "light") return t;
  } catch {
  }
  return "host";
}
function Sm(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function $i() {
  try {
    const e = document.documentElement;
    if (e.classList.contains("dark")) return !0;
    const t = getComputedStyle(e).colorScheme || "";
    return !!/dark/i.test(t);
  } catch {
    return !0;
  }
}
function km(e) {
  try {
    const t = new MutationObserver(e);
    return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }), () => t.disconnect();
  } catch {
    return () => {
    };
  }
}
function Em(e) {
  return e === "host" ? "dark" : e === "dark" ? "light" : "host";
}
const Mm = "invert(1) hue-rotate(180deg)";
function Gl(e) {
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
const Hi = window.__TSP_EXT__;
function _m(e) {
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
async function vc(e) {
  const t = await e.marketSnapshot(), r = ((t == null ? void 0 : t.rows) || []).map(_m).filter((l) => l.pct != null || l.amount > 0);
  return { asOf: (t == null ? void 0 : t.as_of) ?? null, stocks: r };
}
const Cm = /行业|industry|sector/i, Rm = /概念|concept|theme/i, zm = {
  industry: "ext_hy_ths",
  concept: "ext_gn_ths"
};
function wc(e, t) {
  if (!Array.isArray(e)) return null;
  const n = t === "industry" ? Cm : Rm, r = e.map((l) => {
    var i;
    const o = (i = l.fields) == null ? void 0 : i.find((s) => n.test(`${s.name} ${s.label}`));
    return o ? { id: l.id, field: o.name, label: l.label || l.id } : null;
  }).filter((l) => l != null);
  return r.length === 0 ? null : r.find((l) => l.id === zm[t]) || r[0];
}
const Tm = /[、,，;；|/\s]+/;
async function Pm(e, t) {
  const n = /* @__PURE__ */ new Map(), r = await e.extDataRows(t.id, { limit: 2e4 }), l = (r == null ? void 0 : r.rows) || [];
  for (const o of l) {
    const i = o[t.field];
    if (i == null) continue;
    const s = String(i).split(Tm).map((u) => u.trim()).find(Boolean);
    if (s)
      for (const u of Nm(o))
        n.set(u, s);
  }
  return n;
}
function Nm(e) {
  const t = [];
  for (const n of ["symbol", "code", "股票代码", "代码"]) {
    const r = e[n];
    if (r == null) continue;
    const l = String(r).trim().toUpperCase();
    l && (t.push(l), l.includes(".") && t.push(l.split(".")[0]));
  }
  return t;
}
const Lm = /[-－—–]/;
function jm(e, t, n) {
  return t ? e.map((r) => {
    const l = t.get(r.symbol) || t.get(r.bare) || null;
    let o = null, i = null;
    if (l) {
      const s = n === "industry" ? Lm.exec(l) : null;
      s && s.index > 0 ? (o = l.slice(0, s.index), i = l.slice(s.index + 1)) : (o = l, i = l);
    }
    return l === r.industry && o === r.industry1 && i === r.industry2 ? r : { ...r, industry: l, industry1: o, industry2: i };
  }) : e;
}
const xc = 1e3, bs = /* @__PURE__ */ new Map();
async function Fm(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let r = 0; r < t.length; r += xc) {
    const l = t.slice(r, r + xc);
    try {
      const o = await e.instrumentNames(l), i = (o == null ? void 0 : o.names) || {};
      for (const [s, u] of Object.entries(i)) {
        const a = String(u || "").trim();
        a && (n.set(s, a), bs.set(s, a));
      }
    } catch {
    }
  }
  return n;
}
function Im(e) {
  return bs.size === 0 ? e : e.map((t) => {
    const n = bs.get(t.symbol);
    return n && n !== t.name ? { ...t, name: n } : t;
  });
}
function Am(e, t) {
  return e.map((n) => {
    const r = t.get(n.symbol);
    return r && r !== n.name ? { ...n, name: r } : n;
  });
}
async function Sc(e) {
  try {
    return await e.overviewMarket() ?? null;
  } catch {
    return null;
  }
}
async function Dm(e) {
  try {
    const [t, n] = await Promise.all([e.watchlistGroups(), e.watchlistList()]), r = (t == null ? void 0 : t.groups) || [], l = (n == null ? void 0 : n.symbols) || [], o = /* @__PURE__ */ new Map();
    for (const i of l) {
      const s = String(i.symbol || "").toUpperCase();
      if (!s) continue;
      const u = i.group_id || "__ungrouped__";
      let a = o.get(u);
      a || (a = /* @__PURE__ */ new Set(), o.set(u, a)), a.add(s);
    }
    return o.size === 0 ? null : { groups: r.filter((i) => o.has(i.id)), sets: o };
  } catch {
    return null;
  }
}
const kc = 400;
async function Om(e, t, n, r, l) {
  const o = /* @__PURE__ */ new Map();
  let i = 0, s = 0, u = 0;
  const a = [];
  for (let p = 0; p < t.length; p += kc) a.push(t.slice(p, p + kc));
  let h = 0;
  const g = async () => {
    var p, x;
    for (; h < a.length; ) {
      if (l != null && l()) return;
      const k = a[h++];
      try {
        const m = await e.klineDailyBatch(k, n), y = (m == null ? void 0 : m.data) || {};
        for (const [d, c] of Object.entries(y)) {
          if (!Array.isArray(c) || c.length < 2) continue;
          c.length > s && (s = c.length);
          const f = Number((p = c[0]) == null ? void 0 : p.close), v = Number((x = c[c.length - 1]) == null ? void 0 : x.close);
          Number.isFinite(f) && Number.isFinite(v) && f > 0 && o.set(d, (v / f - 1) * 100);
        }
      } catch {
        i += 1;
      }
      u += k.length, r == null || r(u, t.length);
    }
  };
  return await Promise.all([g(), g(), g()]), l != null && l() ? { map: o, failedChunks: -1, observedBars: s } : { map: o, failedChunks: i, observedBars: s };
}
function Qn(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 695 || n >= 775 && n <= 905;
}
function $m(e, t) {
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
function Hm(e, t, n) {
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
const Bm = [
  { key: "all", label: "全部A股" },
  { key: "sh", label: "沪市" },
  { key: "sz", label: "深市" },
  { key: "main", label: "沪深主板" },
  { key: "gem", label: "创业板" },
  { key: "star", label: "科创板" },
  { key: "bse", label: "北交所" }
];
function Qs(e) {
  let t = 0;
  for (const n of e) t += n.value;
  return t;
}
function Um(e) {
  return [...e].filter((t) => t.value > 0).sort((t, n) => n.value - t.value);
}
function Wm(e) {
  if (e.length <= 1) return e.length;
  const t = Qs(e) / 2;
  let n = 0, r = 1, l = Number.POSITIVE_INFINITY;
  for (let o = 1; o < e.length; o += 1) {
    n += e[o - 1].value;
    const i = Math.abs(t - n);
    i < l && (l = i, r = o);
  }
  return r;
}
function Vm(e, t) {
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
function Bi(e, t) {
  const n = Math.min(t / 2, e.width / 4, e.height / 4);
  return {
    ...e,
    x: e.x + n,
    y: e.y + n,
    width: e.width - n * 2,
    height: e.height - n * 2
  };
}
function Zl(e, t, n, r, l, o = 0) {
  const i = Um(e);
  function s(u, a) {
    if (u.length === 0 || a.width <= 0 || a.height <= 0) return [];
    if (a.width <= 2 || a.height <= 2)
      return u.map(
        (d, c) => Bi(
          {
            item: d.item,
            x: a.x,
            y: a.y + a.height / u.length * c,
            width: a.width,
            height: a.height / u.length
          },
          o
        )
      );
    if (u.length === 1)
      return [
        Bi(
          { item: u[0].item, x: a.x, y: a.y, width: a.width, height: a.height },
          o
        )
      ];
    const h = Wm(u), g = u.slice(0, h), p = u.slice(h);
    if (g.length === 0 || p.length === 0)
      return u.map(
        (d, c) => Bi(
          {
            item: d.item,
            x: a.x,
            y: a.y + a.height / u.length * c,
            width: a.width,
            height: a.height / u.length
          },
          o
        )
      );
    const x = Qs(u), k = Qs(g) / x, { first: m, second: y } = Vm(a, k);
    return [...s(g, m), ...s(p, y)];
  }
  return s(i, { x: t, y: n, width: r, height: l });
}
function Ym(e, t, n = "全部") {
  const r = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const o of e) {
    const i = o.industry1 || n, s = o.industry2 || i, u = o.industry || i;
    o._v = t(o);
    let a = r.get(i);
    a || (a = { name: i, subs: [], value: 0, nest: !1 }, r.set(i, a), l.set(i, /* @__PURE__ */ new Map())), a.value += o._v;
    const h = l.get(i);
    let g = h.get(u);
    g || (g = { name: s, full: u, stocks: [], value: 0 }, h.set(u, g), a.subs.push(g)), g.stocks.push(o), g.value += o._v;
  }
  for (const o of r.values())
    o.subs.sort((i, s) => s.value - i.value), o.nest = o.subs.length > 1;
  return [...r.values()].sort((o, i) => i.value - o.value);
}
const Xs = [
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
], Sr = 0.1;
function bm(e, t, n) {
  return [
    Math.round(e[0] + (t[0] - e[0]) * n),
    Math.round(e[1] + (t[1] - e[1]) * n),
    Math.round(e[2] + (t[2] - e[2]) * n)
  ];
}
function Qm(e) {
  return `rgb(${e[0]}, ${e[1]}, ${e[2]})`;
}
function Xm(e) {
  return Xs.find((t) => t.id === e) || Xs[0];
}
function lh(e, t, n) {
  const r = t ?? 0;
  if (Math.abs(r) < Sr) return e.stops.flat;
  const l = Math.min(1, Math.max(0, Math.abs(r) / 10)), o = Math.pow(l, 0.82), i = r > 0, s = n ? i : !i, u = s ? e.stops.positiveSoft : e.stops.negativeSoft, a = s ? e.stops.positiveStrong : e.stops.negativeStrong;
  return bm(u, a, o);
}
function oh(e, t, n) {
  return Qm(lh(e, t, n));
}
function Km(e, t) {
  return `linear-gradient(90deg, ${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((l) => {
    const o = (l + 4) / 8 * 100;
    return `${oh(e, l, t)} ${o.toFixed(1)}%`;
  }).join(", ")})`;
}
let Ec = "", Ui = /* @__PURE__ */ new Map();
function Gm(e, t) {
  const n = `${e.id}|${t ? 1 : 0}`;
  return n !== Ec && (Ec = n, Ui = /* @__PURE__ */ new Map()), (r) => {
    const l = r == null ? 0 : Math.round(r * 4);
    let o = Ui.get(l);
    return o === void 0 && (o = oh(e, l / 4, t), Ui.set(l, o)), o;
  };
}
function kn(e, t) {
  return e == null || Math.abs(e) < Sr ? "rgba(148, 163, 184, 1)" : (t ? e > 0 : e < 0) ? "#f87171" : "#34d399";
}
function Mc(e) {
  let t = 0, n = 0, r = 0, l = 0;
  for (const o of e)
    o.pct != null && (o.pct > Sr ? t += 1 : o.pct < -Sr && (n += 1), r += o.pct * o._v, l += o._v);
  return { pct: l > 0 ? r / l : null, up: t, down: n };
}
function Zm(e, t, n, r) {
  const l = [], o = [], i = [];
  if (t <= 0 || n <= 0 || e.length === 0)
    return { stockRects: l, boardRects: o, subRects: i };
  const s = Zl(
    e.map((u) => ({ item: u, value: u.value })),
    0,
    0,
    t,
    n,
    r ? 6 : 3
  );
  for (const u of s) {
    const a = u.item, h = [];
    for (const c of a.subs) h.push(...c.stocks);
    const g = Mc(h);
    let p = u.width < 22 || u.height < 14 ? 0 : Math.max(6, Math.min(26, Math.round(Math.min(Math.max(u.height * 0.3, 6), 26)))), x = r ? u.width > 110 && u.height > 90 ? 3 : 2 : 0, k = u.x + x, m = u.y + p + x, y = Math.max(0, u.width - x * 2), d = Math.max(0, u.height - p - x * 2);
    if ((y <= 2 || d <= 2) && (x = 0, p > 0 && u.height - p > 2 ? (m = u.y + p, y = u.width, d = u.height - p) : (p = 0, m = u.y, y = u.width, d = u.height)), o.push({
      name: a.name,
      x: u.x,
      y: u.y,
      width: u.width,
      height: u.height,
      titleHeight: p,
      pct: g.pct,
      up: g.up,
      down: g.down,
      count: h.length,
      headerAlpha: a.nest ? 0.35 : 0.62
    }), !(y <= 2 || d <= 2))
      if (a.nest) {
        const c = Zl(
          a.subs.map((f) => ({ item: f, value: f.value })),
          k,
          m,
          y,
          d,
          r ? u.width > 96 && u.height > 72 ? 2 : 1 : 0
        );
        for (const f of c) {
          const v = f.item, w = Mc(v.stocks);
          let C = f.width < 18 || f.height < 12 ? 0 : Math.max(6, Math.min(20, Math.round(Math.min(Math.max(f.height * 0.3, 6), 20)))), R = r ? f.width > 82 && f.height > 56 ? 2 : 1 : 0, S = f.x + R, N = f.y + C + R, z = Math.max(0, f.width - R * 2), I = Math.max(0, f.height - C - R * 2);
          if ((z <= 2 || I <= 2) && (R = 0, C > 0 && f.height - C > 2 ? (N = f.y + C, z = f.width, I = f.height - C) : (C = 0, N = f.y, z = f.width, I = f.height)), i.push({
            name: v.name,
            full: v.full,
            boardName: a.name,
            x: f.x,
            y: f.y,
            width: f.width,
            height: f.height,
            titleHeight: C,
            pct: w.pct,
            up: w.up,
            down: w.down,
            count: v.stocks.length
          }), z <= 2 || I <= 2) continue;
          const V = Zl(
            v.stocks.map((Y) => ({ item: Y, value: Y._v })),
            S,
            N,
            z,
            I,
            r ? f.width > 56 && f.height > 38 ? 1 : 0.5 : 0
          );
          for (const Y of V)
            l.push({
              stock: Y.item,
              boardName: a.name,
              subName: v.name,
              x: Y.x,
              y: Y.y,
              width: Y.width,
              height: Y.height
            });
        }
      } else {
        const c = Zl(
          a.subs[0].stocks.map((f) => ({ item: f, value: f._v })),
          k,
          m,
          y,
          d,
          r ? 1.5 : 0
        );
        for (const f of c)
          l.push({
            stock: f.item,
            boardName: a.name,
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
function me(e, t) {
  return `${e} ${t}px -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif`;
}
function qe(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function _n(e, t, n) {
  if (!t) return "";
  if (e.measureText(t).width <= n) return t;
  let r = t;
  for (; r.length > 1; ) {
    r = r.slice(0, -1);
    const l = `${r}…`;
    if (e.measureText(l).width <= n) return l;
  }
  return "";
}
function _c(e, t, n, r, l, o, i, s) {
  e.save(), e.beginPath(), e.rect(l, o, i, s), e.clip(), e.fillText(t, n, r), e.restore();
}
function Cc(e, t, n, r, l, o) {
  let i = r;
  for (; i > l && (e.font = me(n, i), !(e.measureText(t).width <= o)); )
    i -= 1;
  return i;
}
function ih(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e12 ? `${(e / 1e12).toFixed(2)}万亿` : t >= 1e8 ? `${(e / 1e8).toFixed(t >= 1e10 ? 0 : 2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function Ks(e) {
  return e == null || !Number.isFinite(e) || e <= 0 ? "—" : `${(e / 1e8).toFixed(0)}亿`;
}
function _r(e, t = 2) {
  return e == null || !Number.isFinite(e) ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(t)}%`;
}
function sh(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 1e3 ? e.toFixed(1) : e.toFixed(2);
}
function Jm(e) {
  const t = new Date(e), n = String(t.getHours()).padStart(2, "0"), r = String(t.getMinutes()).padStart(2, "0"), l = String(t.getSeconds()).padStart(2, "0");
  return `${n}:${r}:${l}`;
}
function Jl(e, t, n, r, l) {
  const o = Math.min(0, e - e * n), i = Math.min(0, t - t * n);
  return {
    x: qe(r, o, 0),
    y: qe(l, i, 0),
    scale: n
  };
}
const Qt = "rgba(247, 250, 252, 0.96)", uh = "rgba(0, 0, 0, 0.42)", ah = { fill: "rgba(174, 205, 240, 0.94)", stroke: "rgba(255, 255, 255, 0.45)", shadow: "rgba(0, 0, 0, 0.4)" }, ch = { fill: "rgba(13, 17, 23, 0.74)", stroke: "rgba(247, 250, 252, 0.3)", shadow: "rgba(0, 0, 0, 0.45)" }, qm = { items: [], shadow: 0 }, fh = { pill: null, name: null, change: null, trend: null };
function dh(e, t, n, r) {
  const l = t.stock, o = t.width * n, i = t.height * n, s = 1 / n, u = o > 110 ? 5 : o > 54 ? 3 : 2, a = i > 56 ? 4.5 : i > 26 ? 3 : 2, h = u * s, g = a * s, p = Math.max(0, t.width - h * 2), x = Math.max(0, t.height - h * 2);
  if (o < 16 || i < 8 || p <= 2 || x <= 2) return qm;
  const k = o >= 108 && i >= 58, m = o >= 28 && i >= 20, y = o >= 24 && i >= 10, d = r ? 800 : 700, c = t.x + t.width / 2, f = _r(l.pct), v = [];
  if (k) {
    const w = Math.max(1, l.name.length), C = (o - u * 2) / w * 1.6, R = qe(Math.floor(Math.min(Math.min(o, i) * 0.26, C)), 12, 30) * s, S = Cc(e, l.name, d, R, Math.max(9 * s, R * 0.6), p);
    e.font = me(d, S);
    const N = _n(e, l.name, p);
    let z = `${sh(l.price)}  ${f}`, I = Math.min(qe(Math.floor(Math.min(o, i) * 0.19), 11, 23) * s, S * 1.08);
    e.font = me(650, I), e.measureText(z).width > p && (I = Cc(e, z, 650, I, 9 * s, p), e.font = me(650, I), z = _n(e, z, p));
    const V = t.y + t.height / 2;
    v.push(
      { text: N, weight: d, size: S, x: c, y: V - I * 0.85, align: "center", fill: Qt },
      { text: z, weight: 650, size: I, x: c, y: V + I * 0.9, align: "center", fill: Qt }
    );
  } else if (m) {
    const w = Math.max(1, l.name.length), C = (o - u * 2) / w, R = qe(Math.floor(Math.min(i * 0.34, C)), 7, 17) * s;
    e.font = me(d, R);
    const S = _n(e, l.name, p);
    if (i >= 34) {
      v.push({ text: S, weight: d, size: R, x: c, y: t.y + g + R * 0.7, align: "center", fill: Qt });
      const N = Math.max(7 * s, Math.min(R * 0.82, p / 5.5));
      e.font = me(650, N), v.push({ text: _n(e, f, p), weight: 650, size: N, x: c, y: t.y + t.height - g - N * 0.65, align: "center", fill: Qt });
    } else
      v.push({ text: S, weight: d, size: R, x: c, y: t.y + t.height / 2, align: "center", fill: Qt });
  } else if (y) {
    const w = Math.max(1, l.name.length), C = qe(Math.floor(Math.min(i * 0.62, (o - u * 2) / w)), 7, 13) * s;
    e.font = me(d, C), v.push({ text: _n(e, l.name, p), weight: d, size: C, x: c, y: t.y + t.height / 2, align: "center", fill: Qt });
  }
  return { items: v, shadow: (i < 14 ? 0.45 : 1.2) * s };
}
function eg(e) {
  return e == null || Math.abs(e) < 0.1 ? "rgba(203, 213, 225, 0.95)" : e > 0 ? "#ff5c5c" : "#42e08c";
}
function hh(e, t, n, r, l, o, i) {
  const s = `↑${t}`, u = "/", a = `↓${n}`;
  e.font = me(o, i);
  const h = e.measureText(s).width, g = e.measureText(u).width, p = r - (h + g + e.measureText(a).width);
  return [
    { text: s, weight: o, size: i, x: p, y: l, align: "left", fill: "rgba(252, 165, 165, 0.95)" },
    { text: u, weight: o, size: i, x: p + h, y: l, align: "left", fill: "rgba(148, 163, 184, 0.6)" },
    { text: a, weight: o, size: i, x: p + h + g, y: l, align: "left", fill: "rgba(134, 239, 172, 0.95)" }
  ];
}
function ph(e, t, n) {
  if (t.width <= 20 || t.titleHeight <= 4) return fh;
  const r = 1 / n, l = qe(t.titleHeight - 1, 5, 19), o = qe(Math.round(l * 0.55), 4.5, 11.5);
  e.font = me(700, o);
  const i = _n(e, t.name, Math.max(0, t.width * 0.62));
  let s = null, u = null, a = 0;
  if (i) {
    a = e.measureText(i).width + 11 * r;
    const k = t.x + 3, m = t.y + (t.titleHeight - l) / 2;
    s = { x: k, y: m, w: a, h: l, r: l / 2 }, u = { text: i, weight: 700, size: o, x: k + a / 2, y: m + l / 2 + 0.5 * r, align: "center", fill: "#17325a" };
  }
  let h = null, g = null;
  const p = t.width - a - (a ? 14 : 8) * r;
  if (p > 62) {
    const x = qe(Math.round(t.titleHeight * 0.5), 6.5, 12), k = t.y + t.titleHeight / 2, m = _r(t.pct);
    e.font = me(650, x);
    const y = e.measureText(m).width, d = e.measureText(`${t.up}/${t.down}`).width, c = 7 * r, f = t.x + t.width - 8 * r;
    h = { text: m, weight: 700, size: x, x: f, y: k, align: "right", fill: eg(t.pct) }, p > 140 * r && d + y + c < p * 0.6 && (g = hh(e, t.up, t.down, f - y - c, k, 700, x));
  }
  return { pill: s, name: u, change: h, trend: g };
}
function mh(e, t, n) {
  if (t.width <= 16 || t.titleHeight <= 4) return fh;
  const r = qe(t.titleHeight - 1, 5, 16), l = qe(Math.round(r * 0.55), 4.5, 12);
  e.font = me(700, l);
  const o = _n(e, t.name, Math.max(0, t.width * 0.72)), i = t.x + 2, s = t.y + (t.titleHeight - r) / 2;
  let u = null, a = null, h = 0;
  o && (h = e.measureText(o).width + 5, u = { x: i, y: s, w: h, h: r, r: Math.min(r / 2, 7) }, a = { text: o, weight: 700, size: l, x: i + h / 2, y: s + r / 2 + 0.4, align: "center", fill: "rgba(247, 250, 252, 0.97)" });
  let g = null, p = null;
  const x = t.width - h - (h ? 10 : 6);
  if (x > 58) {
    const k = qe(Math.round(t.titleHeight * 0.5), 6.5, 12), m = t.y + t.titleHeight / 2, y = _r(t.pct);
    e.font = me(650, k);
    const d = e.measureText(y).width, c = e.measureText(`${t.up}/${t.down}`).width, f = t.x + t.width - 5;
    g = { text: y, weight: 650, size: k, x: f, y: m, align: "right", fill: n }, x > 92 && c + d + 6 < x * 0.62 && (p = hh(e, t.up, t.down, f - d - 6, m, 650, k));
  }
  return { pill: u, name: a, change: g, trend: p };
}
function tg(e, t, n, r) {
  e.save();
  const { items: l, shadow: o } = dh(e, t, n, r);
  if (l.length > 0) {
    e.fillStyle = Qt, e.shadowColor = uh, e.shadowBlur = o, e.shadowOffsetY = 0.6 / n, e.textBaseline = "middle";
    for (const i of l)
      e.font = me(i.weight, i.size), e.textAlign = i.align, e.fillText(i.text, i.x, i.y);
  }
  e.restore();
}
function ng(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l / 2);
  e.beginPath(), e.moveTo(t + i, n), e.arcTo(t + r, n, t + r, n + l, i), e.arcTo(t + r, n + l, t, n + l, i), e.arcTo(t, n + l, t, n, i), e.arcTo(t, n, t + r, n, i), e.closePath();
}
function gh(e, t, n, r) {
  t.width <= 20 || t.titleHeight <= 5 || (e.fillStyle = "rgba(13, 17, 23, 0.6)", e.fillRect(t.x, t.y, t.width, t.titleHeight), e.fillStyle = r(t.pct).replace("rgb(", "rgba(").replace(")", `, ${n})`), e.fillRect(t.x, t.y, t.width, t.titleHeight));
}
function Xu(e, t, n, r, l) {
  e.shadowColor = l > 0 ? n.shadow : "transparent", e.shadowBlur = l, ng(e, t.x, t.y, t.w, t.h, t.r), e.fillStyle = n.fill, e.fill(), e.shadowColor = "transparent", e.strokeStyle = n.stroke, e.lineWidth = r, e.stroke();
}
function yh(e, t, n, r, l, o, i, s) {
  const { change: u, trend: a } = t;
  if (u && (e.textBaseline = "middle", e.textAlign = "right", e.font = me(u.weight, u.size), e.fillStyle = u.fill, e.shadowColor = "rgba(0, 0, 0, 0.55)", e.shadowBlur = n, e.shadowOffsetY = r, _c(e, u.text, u.x, u.y, l, o, i, s), e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetY = 0, !!a)) {
    e.textAlign = "left";
    for (const h of a)
      e.font = me(h.weight, h.size), e.fillStyle = h.fill, _c(e, h.text, h.x, h.y, l, o, i, s);
  }
}
function rg(e, t, n, r, l, o) {
  if (t.width <= 20 || t.titleHeight <= 4) return;
  const i = 1 / n;
  gh(e, t, t.headerAlpha, l), o && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(t.x, t.y + t.titleHeight, t.width, 1));
  const s = ph(e, t, n);
  s.pill && s.name && (e.save(), e.textAlign = "center", e.textBaseline = "middle", Xu(e, s.pill, ah, 0.8 * i, 3 * i), e.font = me(s.name.weight, s.name.size), e.fillStyle = s.name.fill, e.fillText(s.name.text, s.name.x, s.name.y), e.restore()), yh(e, s, 2 * i, 0.5 * i, t.x + 4 * i, t.y + 2 * i, Math.max(0, t.width - 8 * i), Math.max(0, t.titleHeight - 4 * i)), r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 * i, e.strokeRect(t.x + 0.75 * i, t.y + 0.75 * i, t.width - 1.5 * i, t.height - 1.5 * i), e.restore());
}
function lg(e, t, n, r, l) {
  if (t.width <= 16 || t.titleHeight <= 4) return;
  const o = l(t.pct).replace("rgb(", "rgba(").replace(")", ", 0.5)");
  e.fillStyle = o, e.fillRect(t.x, t.y, t.width, t.titleHeight);
  const i = mh(e, t, o);
  i.pill && i.name && (e.save(), e.textAlign = "center", e.textBaseline = "middle", Xu(e, i.pill, ch, 0.7, 2), e.font = me(i.name.weight, i.name.size), e.fillStyle = i.name.fill, e.fillText(i.name.text, i.name.x, i.name.y), e.restore()), yh(e, i, 2, 0.5, t.x + 2, t.y + 1, t.width - 4, t.titleHeight), r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 / n, e.strokeRect(t.x + 0.75 / n, t.y + 0.75 / n, t.width - 1.5 / n, t.height - 1.5 / n), e.restore());
}
function vh(e, t) {
  const { layout: n, view: r, cssWidth: l, cssHeight: o, theme: i, redUp: s, borders: u, hoverStock: a, hoverHeader: h, selectedSymbol: g } = t, p = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.setTransform(p, 0, 0, p, 0, 0);
  const x = e.createLinearGradient(0, 0, 0, o);
  x.addColorStop(0, "#171b22"), x.addColorStop(1, "#10141b"), e.fillStyle = x, e.fillRect(0, 0, l, o);
  const k = -r.x / r.scale - 2, m = -r.y / r.scale - 2, y = k + l / r.scale + 4, d = m + o / r.scale + 4, c = (w) => w.x + w.width >= k && w.x <= y && w.y + w.height >= m && w.y <= d, f = Gm(i, s);
  e.save(), e.translate(r.x, r.y), e.scale(r.scale, r.scale), e.fillStyle = "#20252d";
  for (const w of n.boardRects)
    c(w) && e.fillRect(w.x - 3, w.y - 3, w.width + 6, w.height + 6);
  for (const w of n.subRects)
    c(w) && (e.fillStyle = "rgba(30, 38, 48, 0.6)", e.fillRect(w.x - 1, w.y - 1, w.width + 2, w.height + 2));
  const v = (a == null ? void 0 : a.stock.symbol) ?? null;
  for (const w of n.stockRects) {
    if (!c(w)) continue;
    const C = w.stock, R = g != null && C.symbol === g, S = v != null && C.symbol === v;
    if (e.fillStyle = f(C.pct), e.fillRect(w.x, w.y, w.width, w.height), R) {
      e.fillStyle = "rgba(255, 255, 255, 0.14)", e.fillRect(w.x, w.y, w.width, w.height);
      const N = Math.min(11 / r.scale, w.width * 0.28, w.height * 0.28);
      N >= 2 / r.scale && (e.fillStyle = "rgba(255, 255, 255, 0.92)", e.beginPath(), e.moveTo(w.x + w.width, w.y), e.lineTo(w.x + w.width - N, w.y), e.lineTo(w.x + w.width, w.y + N), e.closePath(), e.fill());
    } else S && (e.strokeStyle = "rgba(255, 255, 255, 0.75)", e.lineWidth = 1.2 / r.scale, e.strokeRect(w.x + 0.6 / r.scale, w.y + 0.6 / r.scale, w.width - 1.2 / r.scale, w.height - 1.2 / r.scale));
    tg(e, w, r.scale, R || S);
  }
  for (const w of n.subRects)
    !c(w) || w.titleHeight <= 0 || (gh(e, w, 0.62, f), u && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(w.x, w.y + w.titleHeight, w.width, 1)), lg(e, w, r.scale, (h == null ? void 0 : h.level) === 2 && h.name === w.full, f));
  for (const w of n.boardRects)
    !c(w) || w.titleHeight <= 0 || rg(e, w, r.scale, (h == null ? void 0 : h.level) === 1 && h.name === w.name, f, u);
  if (u) {
    e.strokeStyle = "rgba(148, 163, 184, 0.22)", e.lineWidth = 1 / r.scale;
    for (const w of n.subRects)
      !c(w) || w.width < 3 || w.height < 3 || e.strokeRect(w.x + 0.5 / r.scale, w.y + 0.5 / r.scale, w.width - 1 / r.scale, w.height - 1 / r.scale);
    e.strokeStyle = "rgba(148, 163, 184, 0.4)";
    for (const w of n.boardRects)
      !c(w) || w.width < 3 || w.height < 3 || e.strokeRect(w.x + 0.5 / r.scale, w.y + 0.5 / r.scale, w.width - 1 / r.scale, w.height - 1 / r.scale);
  }
  e.restore();
}
function En({ value: e, onChange: t, options: n, title: r }) {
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
function Pn({ label: e, title: t, onClick: n }) {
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
function wh({ stock: e, pctLabel: t, sizeLabel: n, redUp: r, extra: l }) {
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
    /* @__PURE__ */ E.jsx(Wr, { label: "现价", value: sh(e.price) }),
    /* @__PURE__ */ E.jsx(Wr, { label: t, value: _r(e.pct), color: kn(e.pct, r) }),
    /* @__PURE__ */ E.jsx(Wr, { label: "成交额", value: ih(e.amount) }),
    /* @__PURE__ */ E.jsx(Wr, { label: "换手", value: e.turnover != null ? `${e.turnover.toFixed(2)}%` : "—" }),
    o && /* @__PURE__ */ E.jsx(Wr, { label: o, value: Ks(o === "总市值" && e.capTotal || e.cap) }),
    /* @__PURE__ */ E.jsx("div", { style: { marginTop: 3, color: "rgba(148,163,184,0.55)", fontSize: 10.5 }, children: "双击打开雪球 · 单击选中" })
  ] });
}
function Wr({ label: e, value: t, color: n }) {
  return /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 16 }, children: [
    /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.85)" }, children: e }),
    /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", color: n || "#e2e8f0" }, children: t })
  ] });
}
const xh = {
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
function og(e) {
  return e === "total" || e === "amount" ? e : "float";
}
function ig(e) {
  return e === "amount" ? (t) => t.amount > 0 ? t.amount : 1 : e === "total" ? (t) => t.capTotal && t.capTotal > 0 ? t.capTotal : t.cap && t.cap > 0 ? t.cap : 1 : (t) => t.cap && t.cap > 0 ? t.cap : 1;
}
function Wi(e) {
  return e === "amount" ? "成交额" : e === "total" ? "总市值" : "流通市值";
}
function sg(e) {
  const t = [];
  for (const n of e) {
    const r = n.pct == null ? 0 : Math.abs(n.pct);
    r > 0 && t.push(r);
  }
  return t.length === 0 ? 5 : (t.sort((n, r) => n - r), Math.max(3, t[Math.min(t.length - 1, Math.floor(t.length * 0.95))]));
}
function ug(e, t, n) {
  let r = 1 / 0, l = -1 / 0, o = 1 / 0, i = -1 / 0;
  for (const m of e.boardRects)
    r = Math.min(r, m.x), l = Math.max(l, m.x + m.width), o = Math.min(o, m.y), i = Math.max(i, m.y + m.height);
  l < r && (r = 0, o = 0, l = n.width || 1, i = n.height || 1);
  const s = (r + l) / 2, u = (o + i) / 2, a = Math.max(320, Math.max(l - r, i - o)), h = Math.max(30, a * 0.045), g = [], p = /* @__PURE__ */ new Map();
  for (const m of e.stockRects) {
    const y = m.stock.pct == null ? 0 : m.stock.pct;
    let d = y / Math.max(1e-3, t) * h;
    d = Math.max(-h * 1.7, Math.min(h * 1.7, d)), Math.abs(d) < 0.4 && (d = y < 0 ? -0.4 : 0.4);
    const c = {
      x: m.x - s,
      z: m.y - u,
      w: Math.max(0.6, m.width),
      d: Math.max(0.6, m.height),
      h: d,
      pct: y,
      stock: m.stock,
      rect: m
    };
    g.push(c), p.has(c.stock.symbol) || p.set(c.stock.symbol, c);
  }
  const x = e.boardRects.map((m) => ({
    x: m.x - s,
    z: m.y - u,
    w: m.width,
    d: m.height,
    th: m.titleHeight,
    pct: m.pct,
    alpha: m.headerAlpha,
    rect: m
  })), k = e.subRects.map((m) => ({
    x: m.x - s,
    z: m.y - u,
    w: m.width,
    d: m.height,
    th: m.titleHeight,
    pct: m.pct,
    rect: m
  }));
  return { boards: x, subs: k, buildings: g, bySymbol: p, world: a, origin: { x: s, y: u } };
}
const ql = {
  dark: {
    clear: [0.0627, 0.0784, 0.1059],
    // = 页面夜间底色 #10141b
    ground: [0.078, 0.094, 0.122],
    curb: [0.043, 0.052, 0.07],
    light: [0.36, 0.5, 0.18],
    side: 0.85,
    fog: 0.9
  },
  light: {
    clear: [0.0196, 0.0196, 0.0196],
    // → #fafafa (页面白天底色 #050505 的反色)
    ground: [0.09, 0.075, 0.055],
    curb: [0.14, 0.13, 0.11],
    light: [0.38, 0.5, 0.2],
    side: 1,
    fog: 0.3
  }
}, Xn = [13 / 255, 17 / 255, 23 / 255], Sh = 0.55, ag = -0.02, cg = 1.1, It = 8, Rc = It * 4;
function kh(e, t) {
  const n = /* @__PURE__ */ new Map();
  return (r) => {
    const l = Math.round(r * 4);
    let o = n.get(l);
    if (!o) {
      const i = lh(e, l / 4, t);
      o = [i[0] / 255, i[1] / 255, i[2] / 255], n.set(l, o);
    }
    return o;
  };
}
let Vi = new Float32Array(0);
function fg(e, t, n) {
  const r = e.buildings.length;
  Vi.length < r * It && (Vi = new Float32Array(r * It));
  const l = Vi, o = kh(t, n);
  for (let i = 0, s = 0; i < r; i++, s += It) {
    const u = e.buildings[i], a = o(u.pct);
    l[s] = u.x, l[s + 1] = u.z, l[s + 2] = u.x + u.w, l[s + 3] = u.z + u.d, l[s + 4] = a[0], l[s + 5] = a[1], l[s + 6] = a[2], l[s + 7] = u.h;
  }
  return l.subarray(0, r * It);
}
function dg(e, t) {
  const n = new Float32Array(e.length * 4 * It);
  let r = 0;
  for (const l of e) {
    const o = Math.min(1.6, Math.max(0.5, Math.min(l.w, l.d) * 0.12)), i = l.x, s = l.x + l.w, u = l.z, a = l.z + l.d, h = [
      [i, u, s, u + o],
      [i, a - o, s, a],
      [i, u + o, i + o, a - o],
      [s - o, u + o, s, a - o]
    ];
    for (const g of h)
      n[r] = g[0], n[r + 1] = g[1], n[r + 2] = g[2], n[r + 3] = g[3], n[r + 4] = t[0], n[r + 5] = t[1], n[r + 6] = t[2], n[r + 7] = cg, r += It;
  }
  return n;
}
function hg(e, t, n) {
  const r = kh(t, n), l = new Float32Array((e.boards.length + e.subs.length) * It);
  let o = 0;
  const i = (s, u) => {
    const a = r(s.pct ?? 0);
    l[o++] = s.x + 0.4, l[o++] = s.z + 0.4, l[o++] = s.x + s.w - 0.4, l[o++] = s.z + s.th - 0.4, l[o++] = Xn[0] + (a[0] - Xn[0]) * u, l[o++] = Xn[1] + (a[1] - Xn[1]) * u, l[o++] = Xn[2] + (a[2] - Xn[2]) * u, l[o++] = 0;
  };
  for (const s of e.boards)
    s.th < 3 || s.w < 6 || i(s, Math.max(0.42, s.alpha));
  for (const s of e.subs)
    s.th < 5 || s.w < 14 || i(s, 0.5);
  return l.subarray(0, o);
}
function pg(e, t, n, r, l) {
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
  const a = l.ground;
  return {
    buildings: fg(e, t, n),
    curbs: r ? dg(e.boards, l.curb) : new Float32Array(0),
    titles: hg(e, t, n),
    ground: new Float32Array([o, s, i, u, a[0], a[1], a[2], 0])
  };
}
const mg = `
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
varying vec3 vCol;
varying float vFog;
void main() {
  float h = aColH.w;
  float top = step(0.5, aPos.y);
  // 楼高取 ≥ 0: 下跌的楼是贴地的平面色块 (高度 0)。若让其向地下延伸, 低角度看时城市边缘会露出"根须"
  float y = uYBase + max(h, 0.0) * top * uYScale;
  vec3 p = vec3(mix(aRect.x, aRect.z, aPos.x + 0.5), y, mix(aRect.y, aRect.w, aPos.z + 0.5));
  float diff = max(dot(aNor, normalize(vec3(-0.45, 0.86, 0.35))), 0.0);
  float lit = uLight.x + uLight.y * diff + uLight.z * (0.5 + 0.5 * aNor.y);
  vCol = aColH.rgb * lit * mix(uSide, 1.0, step(0.5, aNor.y));
  vFog = clamp((length(p - uEye) - uFogNear) / max(1.0, uFogFar - uFogNear), 0.0, 1.0) * uFogAmt;
  gl_Position = uMVP * vec4(p, 1.0);
}`, gg = `
precision mediump float;
varying vec3 vCol;
varying float vFog;
uniform vec3 uFogColor;
void main() {
  gl_FragColor = vec4(mix(vCol, uFogColor, vFog), 1.0);
}`, yg = [
  [[0, 1, 0], [-0.5, 1, -0.5], [0.5, 1, -0.5], [0.5, 1, 0.5], [-0.5, 1, 0.5]],
  [[0, 0, -1], [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 1, -0.5], [-0.5, 1, -0.5]],
  [[0, 0, 1], [0.5, 0, 0.5], [-0.5, 0, 0.5], [-0.5, 1, 0.5], [0.5, 1, 0.5]],
  [[-1, 0, 0], [-0.5, 0, 0.5], [-0.5, 0, -0.5], [-0.5, 1, -0.5], [-0.5, 1, 0.5]],
  [[1, 0, 0], [0.5, 0, -0.5], [0.5, 0, 0.5], [0.5, 1, 0.5], [0.5, 1, -0.5]]
], Mn = new Float32Array(36 * 6);
{
  let e = 0;
  for (const [t, n, r, l, o] of yg)
    for (const i of [n, r, l, n, l, o])
      Mn[e++] = i[0], Mn[e++] = i[1], Mn[e++] = i[2], Mn[e++] = t[0], Mn[e++] = t[1], Mn[e++] = t[2];
}
function vg(e) {
  const t = (o, i) => {
    const s = e.createShader(o);
    return s ? (e.shaderSource(s, i), e.compileShader(s), e.getShaderParameter(s, e.COMPILE_STATUS) ? s : (e.deleteShader(s), null)) : null;
  }, n = t(e.VERTEX_SHADER, mg), r = t(e.FRAGMENT_SHADER, gg), l = e.createProgram();
  return !n || !r || !l ? null : (e.attachShader(l, n), e.attachShader(l, r), e.linkProgram(l), e.deleteShader(n), e.deleteShader(r), e.getProgramParameter(l, e.LINK_STATUS) ? l : (e.deleteProgram(l), null));
}
function wg(e) {
  let t = null;
  try {
    t = e.getContext("webgl", { antialias: !0, alpha: !1, depth: !0, powerPreference: "high-performance" });
  } catch {
    t = null;
  }
  if (!t) return null;
  const n = t.getExtension("ANGLE_instanced_arrays"), r = n ? vg(t) : null, l = t.createBuffer();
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
    side: o.getUniformLocation(r, "uSide")
  }, s = {
    pos: o.getAttribLocation(r, "aPos"),
    nor: o.getAttribLocation(r, "aNor"),
    rect: o.getAttribLocation(r, "aRect"),
    col: o.getAttribLocation(r, "aColH")
  };
  o.bindBuffer(o.ARRAY_BUFFER, l), o.bufferData(o.ARRAY_BUFFER, Mn, o.STATIC_DRAW), o.enableVertexAttribArray(s.pos), o.vertexAttribPointer(s.pos, 3, o.FLOAT, !1, 24, 0), o.enableVertexAttribArray(s.nor), o.vertexAttribPointer(s.nor, 3, o.FLOAT, !1, 24, 12), n.vertexAttribDivisorANGLE(s.rect, 1), n.vertexAttribDivisorANGLE(s.col, 1), o.useProgram(r);
  const u = () => {
    const y = o.createBuffer();
    return y ? { buf: y, count: 0 } : null;
  }, a = (y, d) => {
    y && (o.bindBuffer(o.ARRAY_BUFFER, y.buf), o.bufferData(o.ARRAY_BUFFER, d, o.DYNAMIC_DRAW), y.count = d.length / It);
  }, h = (y) => {
    o.bindBuffer(o.ARRAY_BUFFER, y.buf), o.enableVertexAttribArray(s.rect), o.vertexAttribPointer(s.rect, 4, o.FLOAT, !1, Rc, 0), o.enableVertexAttribArray(s.col), o.vertexAttribPointer(s.col, 4, o.FLOAT, !1, Rc, 16);
  }, g = (y) => {
    !y || y.count === 0 || (h(y), n.drawArraysInstancedANGLE(o.TRIANGLES, 0, 36, y.count));
  }, p = u(), x = u(), k = u(), m = u();
  return {
    setScene(y) {
      a(p, y.buildings), a(x, y.curbs), a(k, y.titles), a(m, y.ground);
    },
    draw(y) {
      o.viewport(0, 0, y.w, y.h), o.clearColor(y.clear[0], y.clear[1], y.clear[2], 1), o.clear(o.COLOR_BUFFER_BIT | o.DEPTH_BUFFER_BIT), o.enable(o.DEPTH_TEST), o.depthFunc(o.LEQUAL), o.disable(o.CULL_FACE), o.useProgram(r), o.uniformMatrix4fv(i.mvp, !1, y.mvp), o.uniform3fv(i.eye, y.eye), o.uniform3fv(i.light, y.light), o.uniform3fv(i.fogColor, y.clear), o.uniform1f(i.fogNear, y.fogNear), o.uniform1f(i.fogFar, y.fogFar), o.uniform1f(i.fogAmt, y.fogAmt), o.uniform1f(i.yScale, y.yScale), o.uniform1f(i.yBase, 0), o.uniform1f(i.side, y.side), g(p), g(x), o.uniform1f(i.yBase, Sh), o.uniform1f(i.side, 1), g(k), o.enable(o.BLEND), o.blendFunc(o.SRC_ALPHA, o.ONE_MINUS_SRC_ALPHA), o.depthMask(!1), o.uniform1f(i.yBase, ag), g(m), o.depthMask(!0), o.disable(o.BLEND);
    },
    dispose() {
      for (const y of [p, x, k, m]) y && o.deleteBuffer(y.buf);
      o.deleteBuffer(l), o.deleteProgram(r);
    }
  };
}
const oi = 0.72, xg = 0.09, Eh = Math.PI / 2, Mh = 1.2, _h = 1.5, Sg = 1.4, kg = 1.5, Ku = 1.44, Ch = 1.53, zc = 0.32, Tc = 3.2, Eg = 62e-4, Mg = 52e-4, _g = 13e-4, Cg = 0.25, Rg = 360, Rh = { yaw: -0.66, pitch: 0.76, dist: 1.55, tx: 0, tz: 0 }, Pc = { ...Rh };
function On(e, t, n) {
  const r = Math.max(0, Math.min(1, (e - t) / Math.max(1e-6, n - t)));
  return r * r * (3 - 2 * r);
}
function Uo(e) {
  return e.dist * (1 - 0.355 * On(e.pitch, 1.3, Eh));
}
function Gs(e, t) {
  return [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
}
function Zs(e) {
  const t = Math.hypot(e[0], e[1], e[2]) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}
function Yi(e, t) {
  const n = e.h / 2 / Math.tan(oi / 2) * Uo(t), r = t.yaw * (1 - On(t.pitch, Mh, _h)), l = Math.cos(t.pitch), o = Math.sin(t.pitch), i = Math.sin(r), s = Math.cos(r), u = [t.tx + n * l * i, n * o, t.tz + n * l * s], a = Zs([t.tx - u[0], -u[1], t.tz - u[2]]), h = [s, 0, -i];
  return { eye: u, right: h, up: Gs(h, a), D: n };
}
function zg(e, t, n, r, l) {
  const o = 1 / Math.tan(t / 2);
  return e.fill(0), e[0] = o / n, e[5] = o, e[10] = (l + r) / (r - l), e[11] = -1, e[14] = 2 * l * r / (r - l), e;
}
function Nc(e, t, n, r, l, o, i) {
  const s = 1 / Math.max(1e-6, n - t), u = 1 / Math.max(1e-6, l - r), a = 1 / Math.max(1e-6, i - o);
  return e.fill(0), e[0] = 2 * s, e[5] = 2 * u, e[10] = -2 * a, e[12] = -(n + t) * s, e[13] = -(l + r) * u, e[14] = -(i + o) * a, e[15] = 1, e;
}
function Tg(e, t, n, r) {
  const l = Zs([n[0] - t[0], n[1] - t[1], n[2] - t[2]]), o = Zs(Gs(l, r)), i = Gs(o, l);
  return e[0] = o[0], e[1] = i[0], e[2] = -l[0], e[3] = 0, e[4] = o[1], e[5] = i[1], e[6] = -l[1], e[7] = 0, e[8] = o[2], e[9] = i[2], e[10] = -l[2], e[11] = 0, e[12] = -(o[0] * t[0] + o[1] * t[1] + o[2] * t[2]), e[13] = -(i[0] * t[0] + i[1] * t[1] + i[2] * t[2]), e[14] = l[0] * t[0] + l[1] * t[1] + l[2] * t[2], e[15] = 1, e;
}
function bi(e, t, n) {
  for (let r = 0; r < 4; r++)
    for (let l = 0; l < 4; l++)
      e[r * 4 + l] = t[l] * n[r * 4] + t[4 + l] * n[r * 4 + 1] + t[8 + l] * n[r * 4 + 2] + t[12 + l] * n[r * 4 + 3];
  return e;
}
function Pg(e, t) {
  const n = t[0], r = t[1], l = t[2], o = t[3], i = t[4], s = t[5], u = t[6], a = t[7], h = t[8], g = t[9], p = t[10], x = t[11], k = t[12], m = t[13], y = t[14], d = t[15], c = n * s - r * i, f = n * u - l * i, v = n * a - o * i, w = r * u - l * s, C = r * a - o * s, R = l * a - o * u, S = h * m - g * k, N = h * y - p * k, z = h * d - x * k, I = g * y - p * m, V = g * d - x * m, Y = p * d - x * y;
  let $ = c * Y - f * V + v * I + w * z - C * N + R * S;
  return $ ? ($ = 1 / $, e[0] = (s * Y - u * V + a * I) * $, e[1] = (l * V - r * Y - o * I) * $, e[2] = (m * R - y * C + d * w) * $, e[3] = (p * C - g * R - x * w) * $, e[4] = (u * z - i * Y - a * N) * $, e[5] = (n * Y - l * z + o * N) * $, e[6] = (y * v - k * R - d * f) * $, e[7] = (h * R - p * v + x * f) * $, e[8] = (i * V - s * z + a * S) * $, e[9] = (r * z - n * V - o * S) * $, e[10] = (k * C - m * v + d * c) * $, e[11] = (g * v - h * C - x * c) * $, e[12] = (s * N - i * I - u * S) * $, e[13] = (n * I - r * N + l * S) * $, e[14] = (m * f - k * w - y * c) * $, e[15] = (h * w - g * f + p * c) * $, !0) : !1;
}
const Lc = new Float32Array(16), eo = new Float32Array(16), Qi = new Float32Array(16), jc = new Float32Array(16), Kn = new Float32Array(16), Xi = new Float32Array(16);
function Fc(e, t, n, r) {
  const l = t.w / Math.max(1, t.h), o = [n.tx, 0, n.tz];
  Tg(eo, e.eye, o, e.up);
  const i = On(n.pitch, Sg, kg);
  if (i >= 1) {
    const h = t.h / 2 * Uo(n), g = h * l;
    return bi(Kn, Nc(Qi, -g, g, -h, h, -e.D * 2, e.D * 4), eo);
  }
  const s = Math.max(1, e.D * 0.02);
  if (zg(Lc, oi, l, s, e.D * 4 + r * 4), bi(Kn, Lc, eo), i <= 0) return Kn;
  const u = t.h / 2 * Uo(n), a = u * l;
  Nc(Qi, -a, a, -u, u, -e.D * 2, e.D * 4), bi(jc, Qi, eo);
  for (let h = 0; h < 16; h++) Kn[h] = Kn[h] * (1 - i) + jc[h] * i;
  return Kn;
}
let Nt = 0, Lt = 0, zh = 0;
function Gt(e, t, n, r, l, o) {
  const i = e[3] * t + e[7] * n + e[11] * r + e[15];
  return i <= 1e-4 ? !1 : (zh = i, Nt = ((e[0] * t + e[4] * n + e[8] * r + e[12]) / i * 0.5 + 0.5) * l, Lt = (0.5 - (e[1] * t + e[5] * n + e[9] * r + e[13]) / i * 0.5) * o, !0);
}
function Ic(e, t, n, r, l) {
  const o = t / Math.max(1, l.w) * 2 - 1, i = 1 - n / Math.max(1, l.h) * 2, s = e[3] * o + e[7] * i + e[11] * r + e[15];
  return Math.abs(s) < 1e-9 ? null : [
    (e[0] * o + e[4] * i + e[8] * r + e[12]) / s,
    (e[1] * o + e[5] * i + e[9] * r + e[13]) / s,
    (e[2] * o + e[6] * i + e[10] * r + e[14]) / s
  ];
}
function Ng(e, t, n, r) {
  let l = -1, o = 1 / 0;
  const i = e.buildings;
  for (let s = 0; s < i.length; s++) {
    const u = i[s], a = Math.max(0, u.h * r) + 0.01;
    let h = -1 / 0, g = 1 / 0;
    if (Math.abs(n[0]) < 1e-9) {
      if (t[0] < u.x || t[0] > u.x + u.w) continue;
    } else {
      let p = (u.x - t[0]) / n[0], x = (u.x + u.w - t[0]) / n[0];
      if (p > x) {
        const k = p;
        p = x, x = k;
      }
      if (p > h && (h = p), x < g && (g = x), h > g) continue;
    }
    if (Math.abs(n[2]) < 1e-9) {
      if (t[2] < u.z || t[2] > u.z + u.d) continue;
    } else {
      let p = (u.z - t[2]) / n[2], x = (u.z + u.d - t[2]) / n[2];
      if (p > x) {
        const k = p;
        p = x, x = k;
      }
      if (p > h && (h = p), x < g && (g = x), h > g) continue;
    }
    if (Math.abs(n[1]) < 1e-9) {
      if (t[1] < 0 || t[1] > a) continue;
    } else {
      let p = -t[1] / n[1], x = (a - t[1]) / n[1];
      if (p > x) {
        const k = p;
        p = x, x = k;
      }
      if (p > h && (h = p), x < g && (g = x), h > g) continue;
    }
    g > 0 && h < o && (o = Math.max(h, 0), l = s);
  }
  return l;
}
function Lg(e, t, n, r, l) {
  if (!e) return;
  const { layout2d: o, cssSize: i, theme: s, redUp: u, borders: a, selectedSymbol: h } = n, g = On(r.pitch, Ku, Ch);
  if (o.stockRects.length === 0 || g <= 2e-3) {
    e.style.display !== "none" && (e.style.display = "none"), t.current = "";
    return;
  }
  e.style.display = "block", e.style.opacity = g >= 0.998 ? "1" : String(g);
  const p = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), x = Math.max(1, Math.floor(i.w * p)), k = Math.max(1, Math.floor(i.h * p)), m = 1 / Math.max(0.2, Uo(r)), y = i.w / 2 - (n.layout3d.origin.x + r.tx) * m, d = i.h / 2 - (n.layout3d.origin.y + r.tz) * m, c = `${y.toFixed(2)}|${d.toFixed(2)}|${m.toFixed(4)}|${h}|${l ? l.symbol : ""}|${s.id}|${u}|${a}|${x}|${k}`;
  if (c === t.current) return;
  t.current = c, (e.width !== x || e.height !== k) && (e.width = x, e.height = k, e.style.width = `${i.w}px`, e.style.height = `${i.h}px`);
  const f = e.getContext("2d");
  f && vh(f, {
    layout: o,
    view: { x: y, y: d, scale: m },
    cssWidth: i.w,
    cssHeight: i.h,
    theme: s,
    redUp: u,
    borders: a,
    hoverStock: l ? { stock: l } : null,
    hoverHeader: null,
    selectedSymbol: h
  });
}
const Ac = Sh + 0.02, Cn = 5, Ki = 800, jg = 11, Fg = 1.6, Dc = 240, Oc = 160;
function Gi(e, t, n, r) {
  const l = Math.round(n * 25), o = e.get(t);
  if (o && o.q === l) return o.v;
  const i = r();
  return e.set(t, { q: l, v: i }), i;
}
const Ig = /* @__PURE__ */ new WeakMap(), Ag = /* @__PURE__ */ new WeakMap(), Dg = /* @__PURE__ */ new WeakMap();
function Zi(e, t, n, r, l, o) {
  const i = t - l.x, s = n - l.y;
  if (!Gt(e, i, r, s, o.w, o.h)) return null;
  const u = Nt, a = Lt;
  if (!Gt(e, i + 0.5, r, s, o.w, o.h)) return null;
  const h = Nt, g = Lt;
  if (!Gt(e, i - 0.5, r, s, o.w, o.h)) return null;
  const p = h - Nt, x = g - Lt;
  if (!Gt(e, i, r, s + 0.5, o.w, o.h)) return null;
  const k = Nt, m = Lt;
  if (!Gt(e, i, r, s - 0.5, o.w, o.h)) return null;
  const y = k - Nt, d = m - Lt;
  return p * d - x * y <= 1e-9 ? null : { ax: p, ay: x, zx: y, zy: d, e: u - p * t - y * n, f: a - x * t - d * n, sx: Math.hypot(p, x), sy: Math.hypot(y, d) };
}
function to(e, t, n, r, l, o) {
  const i = t.ax * l + t.zx * o, s = t.ay * l + t.zy * o;
  e.setTransform(n * t.ax * r, n * t.ay * r, n * t.zx * r, n * t.zy * r, n * (t.e + i * (1 - r)), n * (t.f + s * (1 - r)));
}
function Og(e, t) {
  return qe(jg / Math.max(0.01, e * t), 1, Fg);
}
function $g(e, t, n, r, l, o, i, s) {
  const u = l.origin, a = t.h / 2 / Math.tan(oi / 2), h = 1 - On(o.pitch, 1, Ku), g = [], p = (c, f) => c < -Dc || c > t.w + Dc || f < -Oc || f > t.h + Oc, x = (c, f, v) => {
    const w = c.y + c.titleHeight / 2, C = c.x + c.width / 2, R = Zi(r, C, w, Ac, u, t);
    if (!R || p(R.ax * C + R.zx * w + R.e, R.ay * C + R.zy * w + R.f)) return;
    const S = v ? Gi(Ig, f, R.sx, () => ph(e, c, R.sx)) : Gi(Ag, f, R.sx, () => mh(e, c, "")), { pill: N, name: z, change: I, trend: V } = S;
    if (N && z) {
      const we = v ? Math.min(1 + (Og(z.size, R.sx) - 1) * h, Math.max(1, (c.width - 6) / N.w)) : 1;
      g.push({ kind: v ? 0 : 3, prio: z.size * we * R.sy, cost: 3, plane: R, k: we, ax: N.x, ay: w, header: S, labels: null });
      const K = V ? V[0].x : I ? I.x - I.size * 5 : 1 / 0;
      if (we > 1 && N.x + N.w * we + 4 > K) return;
    }
    if (v ? !I : !V) return;
    const Y = V ? (V[0].x + I.x) / 2 : I.x - I.size * 2, $ = Zi(r, Y, w, Ac, u, t);
    $ && g.push({
      kind: v ? 1 : 4,
      prio: (I ?? V[0]).size * $.sy,
      cost: (v ? 1.4 : 0) + (V ? 3 : 0),
      plane: $,
      k: 1,
      ax: 0,
      ay: 0,
      header: S,
      labels: null
    });
  };
  for (const c of l.boards) x(c.rect, c, !0);
  for (const c of l.subs) x(c.rect, c, !1);
  for (const c of l.buildings) {
    const f = c.rect, v = f.x + f.width / 2, w = f.y + f.height / 2, C = Math.max(0, c.h * i);
    if (!Gt(r, v - u.x, C, w - u.y, t.w, t.h) || p(Nt, Lt) || f.width * a / zh < 14) continue;
    const R = Zi(r, v, w, C, u, t);
    if (!R) continue;
    const S = Gi(Dg, c, R.sx, () => dh(e, f, R.sx, !1));
    if (S.items.length === 0) continue;
    let N = 0;
    for (const z of S.items) N = Math.max(N, z.size * R.sy);
    g.push({ kind: 2, prio: N, cost: S.items.length * 1.4, plane: R, k: 1, ax: 0, ay: 0, header: null, labels: S });
  }
  let k = s.current;
  const m = (c) => {
    let f = 0;
    for (const v of g) v.prio >= c && (f += v.cost);
    return f;
  };
  if (m(k) > Ki) {
    const c = g.filter((v) => v.prio >= Cn).sort((v, w) => w.prio - v.prio);
    let f = 0;
    k = Cn;
    for (const v of c)
      if (f += v.cost, f > Ki) {
        k = v.prio + 1e-3;
        break;
      }
  } else k > Cn && m(Math.max(Cn, k - 0.5)) <= Ki * 0.9 && (k = Math.max(Cn, k - 0.5));
  s.current = k;
  const y = (c) => {
    e.textAlign = "left";
    for (const f of c.trend ?? [])
      e.font = me(f.weight, f.size), e.fillStyle = f.fill, e.fillText(f.text, f.x, f.y);
  }, d = () => {
    e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetY = 0;
  };
  e.textBaseline = "middle";
  for (const c of g) {
    if (c.prio < k) continue;
    const f = c.plane;
    if (c.kind === 2) {
      to(e, f, n, 1, 0, 0), e.textAlign = "center", e.fillStyle = Qt, e.shadowColor = uh, e.shadowBlur = c.labels.shadow, e.shadowOffsetY = 0.6 / f.sx;
      for (const v of c.labels.items)
        v.size * f.sy < k || (e.font = me(v.weight, v.size), e.fillText(v.text, v.x, v.y));
      d();
    } else if (c.kind === 1) {
      const v = c.header.change;
      to(e, f, n, 1, 0, 0), e.textAlign = "right", e.font = me(v.weight, v.size), e.fillStyle = v.fill, e.shadowColor = "rgba(0, 0, 0, 0.55)", e.shadowBlur = 2 / f.sx, e.shadowOffsetY = 0.5 / f.sx, e.fillText(v.text, v.x, v.y), d(), y(c.header);
    } else if (c.kind === 4)
      to(e, f, n, 1, 0, 0), y(c.header);
    else {
      const v = c.kind === 0, w = c.header.name;
      to(e, f, n, c.k, c.ax, c.ay), e.textAlign = "center", Xu(e, c.header.pill, v ? ah : ch, v ? 0.8 / f.sx : 0.7, 0), e.font = me(w.weight, w.size), e.fillStyle = w.fill, e.fillText(w.text, w.x, w.y);
    }
  }
}
function Hg(e, t, n, r, l, o) {
  const i = (s, u, a) => {
    const h = Math.max(0, s.h * r), g = s.x + s.w, p = s.z + s.d, x = [[s.x, s.z], [g, s.z], [g, p], [s.x, p]], k = [], m = [];
    for (const [y, d] of x) {
      if (!Gt(n, y, h, d, t.w, t.h)) return;
      if (k.push(Nt, Lt), h > 0) {
        if (!Gt(n, y, 0, d, t.w, t.h)) return;
        m.push(Nt, Lt);
      }
    }
    e.strokeStyle = u, e.lineWidth = a, e.beginPath(), e.moveTo(k[0], k[1]);
    for (let y = 2; y < 8; y += 2) e.lineTo(k[y], k[y + 1]);
    e.closePath();
    for (let y = 0; y < m.length; y += 2)
      e.moveTo(k[y], k[y + 1]), e.lineTo(m[y], m[y + 1]);
    e.stroke();
  };
  o && i(o, "rgba(255, 255, 255, 0.95)", 1.6), l && i(l, "rgba(246, 211, 109, 0.95)", 1.6);
}
const Bg = 236, Ug = 190, Wg = [{ key: "0.6", label: "0.6x" }, { key: "1", label: "1x" }, { key: "1.6", label: "1.6x" }];
function Vg(e) {
  const { layout: t, layout2d: n, cssSize: r, theme: l, redUp: o, borders: i, isDark: s, selectedSymbol: u, onSelect: a, onOpen: h, onFallback: g, sizeLabel: p, gradient: x } = e, k = _.useRef(null), m = _.useRef(null), y = _.useRef(null), d = _.useRef(null), c = _.useRef(null), f = _.useRef(null), v = _.useRef(null), w = _.useRef({ ...Pc }), C = _.useRef(null), R = _.useRef(null), S = _.useRef(null), N = _.useRef(null), z = _.useRef(null), I = _.useRef(null), V = _.useRef(0), Y = _.useRef(""), $ = _.useRef(Cn), [we, K] = _.useState(0), [q, L] = _.useState(1), [O, U] = _.useState(null), [H, ee] = _.useState(!1), [xe, Fe] = _.useState(!1), [Xe, Ke] = _.useState(-1), Se = _.useRef(null);
  Se.current = { layout: t, layout2d: n, cssSize: r, theme: l, redUp: o, borders: i, isDark: s, selectedSymbol: u, hScale: q, hoverIdx: Xe };
  const He = _.useCallback((F = !0) => {
    const B = v.current, W = m.current, X = y.current, ne = d.current, Q = Se.current, re = Q.cssSize;
    if (!B || !W || !X || !ne || re.w <= 0 || re.h <= 0) return;
    const de = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), ke = Math.max(1, Math.floor(re.w * de)), he = Math.max(1, Math.floor(re.h * de));
    for (const Ee of [W, X, ne])
      Ee.style.width !== `${re.w}px` && (Ee.style.width = `${re.w}px`), Ee.style.height !== `${re.h}px` && (Ee.style.height = `${re.h}px`), (Ee.width !== ke || Ee.height !== he) && (Ee.width = ke, Ee.height = he, F = !0);
    const Te = w.current;
    Object.assign(Pc, Te);
    const mn = Q.isDark ? ql.dark : ql.light, Un = Yi(re, Te), Nr = Fc(Un, re, Te, Q.layout.world), gn = On(Te.pitch, Ku, Ch), Wn = Q.hoverIdx >= 0 ? Q.layout.buildings[Q.hoverIdx] : void 0, Lr = Q.selectedSymbol != null ? Q.layout.bySymbol.get(Q.selectedSymbol) : void 0;
    if (F) {
      gn < 0.995 && B.draw({
        mvp: Nr,
        eye: Un.eye,
        clear: mn.clear,
        light: mn.light,
        side: mn.side,
        fogNear: Un.D * 0.85,
        fogFar: Un.D * 2.2 + Q.layout.world,
        fogAmt: mn.fog,
        yScale: Q.hScale,
        w: ke,
        h: he
      });
      const Ee = X.getContext("2d");
      if (!Ee) return;
      Ee.setTransform(1, 0, 0, 1, 0, 0), Ee.clearRect(0, 0, ke, he);
      const jr = 1 - Math.min(1, gn * 2.5);
      jr > 0.01 && (Ee.globalAlpha = jr, $g(Ee, re, de, Nr, Q.layout, Te, Q.hScale, $), Ee.globalAlpha = 1);
    }
    const Be = ne.getContext("2d");
    Be && (Be.setTransform(1, 0, 0, 1, 0, 0), Be.clearRect(0, 0, ke, he), gn < 0.998 && (Be.setTransform(de, 0, 0, de, 0, 0), Be.globalAlpha = 1 - gn, Hg(Be, re, Nr, Q.hScale, Wn, Lr), Be.globalAlpha = 1)), Lg(c.current, Y, {
      layout3d: Q.layout,
      layout2d: Q.layout2d,
      cssSize: re,
      theme: Q.theme,
      redUp: Q.redUp,
      borders: Q.borders,
      selectedSymbol: Q.selectedSymbol
    }, Te, (Wn == null ? void 0 : Wn.stock) ?? null);
  }, []);
  _.useEffect(() => {
    const F = m.current;
    if (!F) return;
    const B = wg(F);
    if (!B) {
      Fe(!0);
      return;
    }
    v.current = B;
    const W = (ne) => {
      ne.preventDefault(), v.current = null, Fe(!0);
    }, X = () => {
      Fe(!1), K((ne) => ne + 1);
    };
    return F.addEventListener("webglcontextlost", W), F.addEventListener("webglcontextrestored", X), () => {
      F.removeEventListener("webglcontextlost", W), F.removeEventListener("webglcontextrestored", X), v.current === B && (v.current = null), B.dispose();
    };
  }, [we]), _.useEffect(() => {
    var F;
    (F = v.current) == null || F.setScene(pg(t, l, o, i, s ? ql.dark : ql.light));
  }, [t, l, o, i, s, we]), _.useEffect(() => {
    const F = S.current;
    if (F == null) return;
    const B = t.bySymbol.get(F), W = B ? t.buildings.indexOf(B) : -1;
    Ke(W), B && N.current === F && U(B.stock);
  }, [t]), _.useEffect(() => {
    He();
  }, [t, l, o, i, s, q, r.w, r.h, we, He]), _.useEffect(() => {
    He(!1);
  }, [u, Xe, He]), _.useEffect(() => {
    const F = m.current;
    if (!F) return;
    const B = (W) => {
      W.preventDefault();
      const X = w.current;
      X.dist = Math.max(zc, Math.min(Tc, X.dist * Math.exp(W.deltaY * (W.deltaMode === 1 ? 33 : 1) * _g))), He();
    };
    return F.addEventListener("wheel", B, { passive: !1 }), () => F.removeEventListener("wheel", B);
  }, [He]), _.useEffect(() => {
    if (!H) return;
    let F = 0, B = 0;
    const W = (X) => {
      B && (w.current.yaw += Math.min(0.05, (X - B) / 1e3) * Cg), B = X, He(), F = requestAnimationFrame(W);
    };
    return F = requestAnimationFrame(W), () => cancelAnimationFrame(F);
  }, [H, He]), _.useEffect(() => () => {
    V.current && cancelAnimationFrame(V.current);
  }, []);
  const Cr = (F, B) => {
    const W = Se.current;
    if (W.layout.buildings.length === 0 || W.cssSize.w <= 0 || W.cssSize.h <= 0) return -1;
    const X = w.current, ne = Yi(W.cssSize, X), Q = Fc(ne, W.cssSize, X, W.layout.world);
    if (!Pg(Xi, Q)) return -1;
    const re = Ic(Xi, F, B, -1, W.cssSize), de = Ic(Xi, F, B, 1, W.cssSize);
    return !re || !de ? -1 : Ng(W.layout, re, [de[0] - re[0], de[1] - re[1], de[2] - re[2]], W.hScale);
  }, Wt = (F) => {
    var B;
    Se.current.hoverIdx !== F && (S.current = F >= 0 ? ((B = Se.current.layout.buildings[F]) == null ? void 0 : B.stock.symbol) ?? null : null, Ke(F));
  }, hn = () => {
    N.current !== null && (N.current = null, U(null));
  }, _l = (F, B) => {
    const W = f.current;
    if (!W) return;
    const X = Se.current.cssSize, ne = Math.round(Math.max(4, Math.min(F + 14, X.w - Bg))), Q = Math.round(Math.max(4, Math.min(B + 14, X.h - Ug)));
    W.style.transform = `translate(${ne}px, ${Q}px)`;
  }, Rr = (F, B) => {
    var Q;
    const W = w.current, X = Se.current, ne = (re, de) => {
      const ke = Yi(X.cssSize, W), he = 2 * ke.D * Math.tan(oi / 2) / Math.max(1, X.cssSize.h), Te = Math.hypot(ke.up[0], ke.up[2]) || 1;
      W.tx -= (ke.right[0] * re + ke.up[0] / Te * de) * he, W.tz -= (ke.right[2] * re + ke.up[2] / Te * de) * he;
    };
    (Q = C.current) != null && Q.pan ? ne(F, B) : (On(W.pitch, Mh, _h) >= 0.98 ? ne(F, 0) : W.yaw -= F * Eg, W.pitch = Math.max(xg, Math.min(Eh, W.pitch + B * Mg))), hn(), He();
  }, ii = (F, B) => {
    const W = k.current;
    if (!W) return;
    const X = W.getBoundingClientRect(), ne = Cr(F - X.left, B - X.top);
    Wt(ne);
    const Q = ne >= 0 ? Se.current.layout.buildings[ne] : null;
    if (!Q) {
      hn();
      return;
    }
    N.current !== Q.stock.symbol && (N.current = Q.stock.symbol, U(Q.stock)), _l(F - X.left, B - X.top);
  }, Bn = () => {
    V.current = 0;
    const F = z.current, B = I.current;
    z.current = null, I.current = null, C.current ? F && (F.dx !== 0 || F.dy !== 0) && Rr(F.dx, F.dy) : B && ii(B.x, B.y);
  }, _t = (F) => {
    if (!(xe || F.button !== 0 && F.button !== 2)) {
      C.current = { x: F.clientX, y: F.clientY, pan: F.button === 2 || F.shiftKey, moved: !1 }, z.current = null, hn();
      try {
        F.currentTarget.setPointerCapture(F.pointerId);
      } catch {
      }
    }
  }, zr = (F) => {
    if (xe) return;
    const B = C.current;
    if (B) {
      const W = F.clientX - B.x, X = F.clientY - B.y;
      B.x = F.clientX, B.y = F.clientY, Math.abs(W) + Math.abs(X) > 1.5 && (B.moved = !0);
      const ne = z.current;
      z.current = ne ? { dx: ne.dx + W, dy: ne.dy + X } : { dx: W, dy: X };
    } else
      I.current = { x: F.clientX, y: F.clientY };
    V.current || (V.current = requestAnimationFrame(Bn));
  }, Cl = (F) => {
    const B = C.current;
    if (C.current = null, z.current = null, !B || B.moved || xe) return;
    const W = k.current;
    if (!W) return;
    const X = W.getBoundingClientRect(), ne = Cr(F.clientX - X.left, F.clientY - X.top);
    if (ne < 0) {
      a(null);
      return;
    }
    const Q = Se.current.layout.buildings[ne].stock.symbol, re = Date.now();
    if (R.current && R.current.symbol === Q && re - R.current.t < Rg) {
      R.current = null, h(Q);
      return;
    }
    R.current = { symbol: Q, t: re }, Wt(ne), a(Q);
  }, pn = () => {
    C.current = null, z.current = null;
  }, Rl = () => {
    I.current = null, Wt(-1), hn();
  }, Tr = (F) => {
    const B = w.current;
    B.dist = Math.max(zc, Math.min(Tc, B.dist / F)), He();
  }, Pr = () => {
    w.current = { ...Rh }, $.current = Cn, L(1), He();
  };
  return /* @__PURE__ */ E.jsxs(
    "div",
    {
      ref: k,
      style: { position: "absolute", inset: 0, overflow: "hidden" },
      onPointerLeave: Rl,
      children: [
        /* @__PURE__ */ E.jsx(
          "canvas",
          {
            ref: m,
            style: { display: "block", position: "absolute", left: 0, top: 0, cursor: xe ? "default" : "grab", touchAction: "none" },
            onPointerDown: _t,
            onPointerMove: zr,
            onPointerUp: Cl,
            onPointerCancel: pn,
            onContextMenu: (F) => F.preventDefault()
          }
        ),
        /* @__PURE__ */ E.jsx("canvas", { ref: y, style: { display: "block", position: "absolute", left: 0, top: 0, pointerEvents: "none" } }),
        /* @__PURE__ */ E.jsx("canvas", { ref: d, style: { display: "block", position: "absolute", left: 0, top: 0, pointerEvents: "none" } }),
        /* @__PURE__ */ E.jsx("canvas", { ref: c, style: { display: "none", position: "absolute", left: 0, top: 0, pointerEvents: "none", opacity: 0 } }),
        xe && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", gap: 10, alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", fontSize: 12, textAlign: "center", padding: 20 }, children: [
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
        /* @__PURE__ */ E.jsx("div", { ref: f, style: { ...xh, left: 0, top: 0, display: O ? "block" : "none" }, children: O && /* @__PURE__ */ E.jsx(
          wh,
          {
            stock: O,
            pctLabel: "涨跌幅",
            sizeLabel: p,
            redUp: o,
            extra: ` · 楼高 ${_r(O.pct)}`
          }
        ) }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, top: 10, zIndex: 12, display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ E.jsx("span", { style: { fontSize: 11, color: "rgba(148,163,184,0.85)" }, children: "高度" }),
          /* @__PURE__ */ E.jsx(En, { value: String(q), onChange: (F) => L(Number(F)), options: Wg, title: "楼高倍率" })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, bottom: 40, display: "flex", flexDirection: "column", gap: 6, zIndex: 10 }, children: [
          /* @__PURE__ */ E.jsx(Pn, { label: "＋", title: "放大", onClick: () => Tr(1.25) }),
          /* @__PURE__ */ E.jsx(Pn, { label: "－", title: "缩小", onClick: () => Tr(0.8) }),
          /* @__PURE__ */ E.jsx(Pn, { label: "⌂", title: "还原视图", onClick: Pr }),
          /* @__PURE__ */ E.jsx(Pn, { label: H ? "◼" : "⟳", title: H ? "停止旋转" : "自动旋转", onClick: () => ee((F) => !F) })
        ] }),
        /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 12, bottom: 26, zIndex: 10, fontSize: 10.5, color: "rgba(148,163,184,0.7)", pointerEvents: "none" }, children: "左键旋转 · 滚轮缩放 · 右键平移 · 双击开雪球" }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", fontSize: 10.5, color: "rgba(148,163,184,0.85)", pointerEvents: "none" }, children: [
          /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "-4%" }),
          /* @__PURE__ */ E.jsx("span", { style: { flex: 1, height: 8, borderRadius: 4, background: x, opacity: 0.9 } }),
          /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "+4%" }),
          /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: 10 }, children: [
            "面积 = ",
            p,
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
function Yg(e) {
  const t = () => {
    let a = e.parentElement;
    for (; a; ) {
      const h = getComputedStyle(a).overflowY;
      if (h === "auto" || h === "scroll") return a;
      a = a.parentElement;
    }
    return null;
  }, n = () => {
    const a = t(), h = a ? a.clientHeight : window.innerHeight;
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
function bg(e) {
  let t = !1, n = null, r = 0, l = null;
  const o = [];
  let i = !1;
  const s = () => {
    let m = e.parentElement;
    for (; m; ) {
      const y = getComputedStyle(m).overflowY;
      if (y === "auto" || y === "scroll") return m;
      m = m.parentElement;
    }
    return null;
  }, u = () => {
    const m = window.innerWidth, y = window.innerHeight, d = s();
    if (!d) return { left: 0, top: 0, width: m, height: y };
    const c = d.getBoundingClientRect(), f = Math.max(c.left, 0), v = Math.max(c.top, 0), w = Math.min(c.right, m), C = Math.min(c.bottom, y);
    return w - f > 120 && C - v > 120 ? { left: f, top: v, width: w - f, height: C - v } : { left: 0, top: 0, width: m, height: y };
  }, a = (m) => parseFloat(m) || 0, h = () => {
    if (t || i) return;
    const m = u();
    e.style.left = `${m.left}px`, e.style.top = `${m.top}px`, e.style.width = `${m.width}px`, e.style.height = `${m.height}px`;
    for (let y = 0; y < 2; y++) {
      const d = e.getBoundingClientRect();
      if (d.width === 0 || d.height === 0) break;
      e.style.left = `${a(e.style.left) + m.left - d.left}px`, e.style.top = `${a(e.style.top) + m.top - d.top}px`, e.style.width = `${m.width * a(e.style.width) / d.width}px`, e.style.height = `${m.height * a(e.style.height) / d.height}px`;
    }
    p = `${Math.round(m.left)},${Math.round(m.top)},${Math.round(m.width)},${Math.round(m.height)}`;
  }, g = () => {
    if (t || i || e.offsetWidth === 0 || e.offsetHeight === 0) return;
    const m = u(), y = e.getBoundingClientRect();
    Math.abs(y.left - m.left) + Math.abs(y.top - m.top) + Math.abs(y.width - m.width) + Math.abs(y.height - m.height) > 6 && (i = !0, x(), e.style.position = "relative", e.style.left = "", e.style.top = "", e.style.width = "", e.style.height = "", e.style.maxHeight = "", n = Yg(e));
  };
  let p = "";
  const x = () => {
    t = !0, r && window.clearInterval(r), l == null || l.disconnect(), o.forEach((m) => cancelAnimationFrame(m)), window.removeEventListener("resize", h);
  };
  e.style.position = "fixed", e.style.margin = "0", e.style.minHeight = "0px", e.style.boxSizing = "border-box", e.style.zIndex = "1", h(), o.push(requestAnimationFrame(() => {
    h(), g();
  })), o.push(requestAnimationFrame(() => requestAnimationFrame(() => {
    h(), g();
  })));
  const k = s();
  return typeof ResizeObserver < "u" && k && (l = new ResizeObserver(() => h()), l.observe(k)), window.addEventListener("resize", h), r = window.setInterval(() => {
    if (t || i) return;
    const m = u();
    `${Math.round(m.left)},${Math.round(m.top)},${Math.round(m.width)},${Math.round(m.height)}` !== p && h();
  }, 600), () => {
    x(), n == null || n();
  };
}
const Gu = "#ff5c5c", Zu = "#42e08c", Th = "#94a3b8", Js = "rgba(148, 163, 184, 0.12)", At = "rgba(148, 163, 184, 0.95)", Ph = [
  ["MA5", "#e8e8e8"],
  ["MA10", "#ffb74d"],
  ["MA20", "#ba68c8"],
  ["MA60", "#64b5f6"]
];
function qs(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e8 ? `${(e / 1e8).toFixed(2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function no(e, t) {
  const n = [];
  let r = 0;
  for (let l = 0; l < e.length; l++)
    r += e[l], l >= t && (r -= e[l - t]), n.push(l >= t - 1 ? r / t : null);
  return n;
}
function Qg(e) {
  const t = e.split(".")[1];
  return t === "SH" ? "上海A股" : t === "BJ" ? "北京A股" : "深圳A股";
}
function Nh(e) {
  return e == null || Math.abs(e) < 1e-3 ? Th : e > 0 ? Gu : Zu;
}
function Lh(e, t) {
  return t ? Nh((e - t) / t * 100) : Th;
}
function Xg(e) {
  return e == null ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(2)}%`;
}
function Ji(e) {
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
function Kg(e) {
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
function jh(e) {
  const [t, n] = _.useState({ w: 0, h: 0 });
  return _.useEffect(() => {
    const r = e.current;
    if (!r) return;
    const l = new ResizeObserver((o) => {
      for (const i of o) n({ w: Math.floor(i.contentRect.width), h: Math.floor(i.contentRect.height) });
    });
    return l.observe(r), () => l.disconnect();
  }, [e]), t;
}
function Fh(e, t, n) {
  const r = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.width = Math.floor(t * r), e.height = Math.floor(n * r), e.style.width = `${t}px`, e.style.height = `${n}px`;
  const l = e.getContext("2d");
  return l ? (l.setTransform(r, 0, 0, r, 0, 0), l.clearRect(0, 0, t, n), l) : null;
}
function Ih(e, t, n) {
  const r = e + 14, l = r + t - 6;
  return { top: r, bottom: l, y: (i) => l - (t - 6) * (n > 0 ? Math.max(0, i) / n : 0) };
}
function Gg({ api: e, stock: t, index: n, total: r, onPrev: l, onNext: o, onClose: i }) {
  const [s, u] = _.useState(null), [a, h] = _.useState(null), [g, p] = _.useState("half"), [x, k] = _.useState(null);
  _.useEffect(() => {
    let f = !1;
    const v = t.symbol;
    return u(null), k(null), (async () => {
      var w, C, R;
      try {
        const S = await e.klineDaily(v, 270);
        if (f) return;
        const N = ((S == null ? void 0 : S.rows) || []).map((Y) => ({
          date: String(Y.date),
          open: Number(Y.open),
          high: Number(Y.high),
          low: Number(Y.low),
          close: Number(Y.close),
          volume: Number(Y.volume) || 0
        })).filter((Y) => Number.isFinite(Y.close) && Y.close > 0);
        u(N), h({
          name: ((w = S == null ? void 0 : S.stock_info) == null ? void 0 : w.name) || (S == null ? void 0 : S.name) || void 0,
          totalShares: Number((C = S == null ? void 0 : S.stock_info) == null ? void 0 : C.total_shares) || void 0,
          floatShares: Number((R = S == null ? void 0 : S.stock_info) == null ? void 0 : R.float_shares) || void 0
        });
        const z = (Y) => ((Y == null ? void 0 : Y.rows) || []).map(($) => ({
          datetime: String($.datetime || $.time || ""),
          close: Number($.close),
          volume: Number($.volume) || 0
        })).filter(($) => Number.isFinite($.close) && $.close > 0);
        let I = await e.klineMinute(v).catch(() => null), V = z(I);
        V.length === 0 && N.length > 0 && (I = await e.klineMinute(v, N[N.length - 1].date).catch(() => null), V = z(I)), f || k({ rows: V, prevClose: Number(I == null ? void 0 : I.prev_close) || null, date: (I == null ? void 0 : I.date) ?? null });
      } catch {
      }
    })(), () => {
      f = !0;
    };
  }, [e, t.symbol]), _.useEffect(() => {
    const f = (v) => {
      v.key === "Escape" ? i() : v.key === "ArrowLeft" ? l() : v.key === "ArrowRight" && o();
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, [i, l, o]);
  const m = g === "half" ? 130 : 250, y = _.useMemo(() => s ? s.slice(-m) : [], [s, m]), d = y[y.length - 1] || null, c = _.useMemo(() => {
    const f = y.map((v) => v.close);
    return [no(f, 5), no(f, 10), no(f, 20), no(f, 60)];
  }, [y]);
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
              /* @__PURE__ */ E.jsx("button", { onClick: l, disabled: n <= 0, style: Ji(n <= 0), title: "上一只 (←)", children: "←" }),
              /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.9)", fontFamily: "ui-monospace, monospace" }, children: [
                n + 1,
                " / ",
                r
              ] }),
              /* @__PURE__ */ E.jsx("button", { onClick: o, disabled: n >= r - 1, style: Ji(n >= r - 1), title: "下一只 (→)", children: "→" }),
              /* @__PURE__ */ E.jsx("span", { style: { flex: 1 } }),
              /* @__PURE__ */ E.jsx("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.85)" }, children: Qg(t.symbol) }),
              /* @__PURE__ */ E.jsx("button", { onClick: i, style: { ...Ji(!1), width: 26 }, title: "关闭 (Esc)", children: "✕" })
            ] }),
            /* @__PURE__ */ E.jsxs("div", { style: { padding: "8px 14px 4px", flexShrink: 0 }, children: [
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }, children: [
                /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgba(148,163,184,0.9)" }, children: t.symbol }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 15 }, children: (a == null ? void 0 : a.name) || t.name }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 16 }, children: t.price > 0 ? t.price.toFixed(2) : "—" }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 13, color: Nh(t.pct) }, children: Xg(t.pct) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", fontSize: 11.5, color: "rgba(148,163,184,0.95)", marginTop: 3 }, children: [
                t.cap != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "市值 ",
                  Ks(t.cap)
                ] }),
                (a == null ? void 0 : a.floatShares) != null && a.floatShares > 0 && d && /* @__PURE__ */ E.jsxs("span", { children: [
                  "流通值 ",
                  Ks(a.floatShares * d.close)
                ] }),
                (d == null ? void 0 : d.volume) != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "成交量 ",
                  qs(d.volume)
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
                  [["half", "半年"], ["year", "一年"]].map(([f, v]) => /* @__PURE__ */ E.jsx("button", { onClick: () => p(f), style: Kg(g === f), children: v }, f)),
                  d && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: At, fontFamily: "ui-monospace, monospace" }, children: [
                    d.date,
                    " 开 ",
                    d.open.toFixed(2),
                    " 高 ",
                    d.high.toFixed(2),
                    " 低 ",
                    d.low.toFixed(2),
                    " 收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: d.close >= d.open ? Gu : Zu }, children: d.close.toFixed(2) })
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { display: "flex", gap: 10, fontSize: 10.5, fontFamily: "ui-monospace, monospace", flexShrink: 0, paddingBottom: 2 }, children: Ph.map(([f, v], w) => {
                  const C = c[w], R = C.length ? C[C.length - 1] : null;
                  return /* @__PURE__ */ E.jsxs("span", { style: { color: v }, children: [
                    f,
                    ": ",
                    R != null ? R.toFixed(2) : "—"
                  ] }, f);
                }) }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ E.jsx(Zg, { rows: y, mas: c, visible: m }) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0, paddingBottom: 4 }, children: [
                  /* @__PURE__ */ E.jsx("span", { style: { fontSize: 11.5, color: "rgba(148,163,184,0.9)" }, children: x != null && x.date ? `${x.date} 分时 (前复权)` : "分时" }),
                  x && x.rows.length > 0 && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: At, fontFamily: "ui-monospace, monospace" }, children: [
                    "收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: Lh(x.rows[x.rows.length - 1].close, x.prevClose) }, children: x.rows[x.rows.length - 1].close.toFixed(2) }),
                    x.prevClose ? ` 计 ${qs(x.rows.reduce((f, v) => f + v.volume, 0))}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ E.jsx(Jg, { rows: (x == null ? void 0 : x.rows) || [], prevClose: (x == null ? void 0 : x.prevClose) ?? null, date: (x == null ? void 0 : x.date) ?? null }) })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function Zg({ rows: e, mas: t, visible: n }) {
  const r = _.useRef(null), l = _.useRef(null), o = jh(r), [i, s] = _.useState(null), u = _.useRef(null);
  _.useEffect(() => {
    s(null);
  }, [e, n]);
  const a = i ? Math.max(0, Math.min(e.length - 2, Math.round(i.s))) : Math.max(0, e.length - n), h = i ? Math.max(a + 2, Math.min(e.length, Math.round(i.e))) : e.length, g = e.slice(a, h);
  _.useEffect(() => {
    const m = l.current;
    if (!m) return;
    const y = (d) => {
      d.preventDefault(), s((c) => {
        const f = c ? c.s : Math.max(0, e.length - n), v = c ? c.e : e.length, w = v - f, C = m.getBoundingClientRect(), R = Math.max(0, Math.min(1, (d.clientX - C.left - 8) / Math.max(1, C.width - 62))), S = f + w * R, N = d.deltaY > 0 ? 1.3 : 0.77;
        let z = S - (S - f) * N, I = S + (v - S) * N;
        return z = Math.max(0, z), I = Math.min(e.length, I), I - z < 15 && (z = Math.max(0, S - 7.5), I = Math.min(e.length, z + 15)), I - z > e.length && (z = 0, I = e.length), { s: z, e: I };
      });
    };
    return m.addEventListener("wheel", y, { passive: !1 }), () => m.removeEventListener("wheel", y);
  }, [e, n]);
  const p = (m) => {
    var y, d;
    (d = (y = m.target).setPointerCapture) == null || d.call(y, m.pointerId), u.current = { x: m.clientX, s: a, e: h };
  }, x = (m) => {
    const y = u.current, d = l.current;
    if (!y || !d) return;
    const c = d.getBoundingClientRect(), f = Math.max(1, c.width - 62), v = y.e - y.s, w = (m.clientX - y.x) / f * v;
    let C = y.s - w, R = y.e - w;
    C < 0 && (R -= C, C = 0), R > e.length && (C -= R - e.length, R = e.length), s({ s: C, e: R });
  }, k = () => {
    u.current = null;
  };
  return /* @__PURE__ */ E.jsxs("div", { ref: r, style: { position: "relative", width: "100%", height: "100%" }, children: [
    /* @__PURE__ */ E.jsx(
      "canvas",
      {
        ref: l,
        onPointerDown: p,
        onPointerMove: x,
        onPointerUp: k,
        onPointerCancel: k,
        style: { display: "block", cursor: u.current ? "grabbing" : "crosshair" }
      }
    ),
    (() => {
      if (o.w < 60 || o.h < 60) return null;
      const m = l.current;
      if (!m) return null;
      const y = Fh(m, o.w, o.h);
      if (!y) return null;
      const d = g;
      if (d.length < 2)
        return y.fillStyle = At, y.font = "12px sans-serif", y.textAlign = "center", y.fillText("暂无日K数据", o.w / 2, o.h / 2), null;
      const c = Math.max(46, o.h * 0.22), f = o.h - c - 14, v = 8, C = o.w - v - 54, R = C / d.length, S = Math.max(1, Math.min(9, R * 0.66));
      let N = 1 / 0, z = -1 / 0;
      for (const K of d)
        N = Math.min(N, K.low), z = Math.max(z, K.high);
      for (let K = 0; K < 4; K++)
        for (let q = a; q < h; q++) {
          const L = t[K][q];
          L != null && (N = Math.min(N, L), z = Math.max(z, L));
        }
      const I = (z - N) * 0.06;
      N -= I, z += I;
      const V = (K) => 6 + (f - 12) * (1 - (K - N) / (z - N));
      let Y = 0;
      for (const K of d) Y = Math.max(Y, K.volume || 0);
      const $ = Ih(f, c, Y);
      y.strokeStyle = Js, y.fillStyle = At, y.font = "10px ui-monospace, monospace", y.textAlign = "left", y.lineWidth = 1;
      for (let K = 0; K <= 4; K++) {
        const q = 6 + (f - 12) * K / 4;
        y.beginPath(), y.moveTo(v, q), y.lineTo(v + C, q), y.stroke(), y.fillText((z - (z - N) * K / 4).toFixed(2), v + C + 4, q + 3);
      }
      const we = Math.max(1, Math.ceil(d.length / 6));
      y.textAlign = "center";
      for (let K = 0; K < d.length; K += we) {
        const q = v + R * (K + 0.5);
        y.beginPath(), y.moveTo(q, 6), y.lineTo(q, f), y.strokeStyle = Js, y.stroke(), y.fillStyle = At, y.fillText(d[K].date.slice(5), q, f + 10);
      }
      for (let K = 0; K < d.length; K++) {
        const q = d[K], L = v + R * (K + 0.5), O = q.close >= q.open, U = O ? Gu : Zu;
        y.strokeStyle = U, y.fillStyle = U, y.beginPath(), y.moveTo(L, V(q.high)), y.lineTo(L, V(q.low)), y.stroke();
        const H = V(q.open), ee = V(q.close), xe = Math.min(H, ee), Fe = Math.max(1, Math.abs(ee - H));
        y.fillRect(L - S / 2, xe, S, Fe), y.fillStyle = O ? "rgba(255,92,92,0.55)" : "rgba(66,224,140,0.55)";
        const Xe = $.y(q.volume || 0);
        y.fillRect(L - S / 2, Xe, S, $.bottom - Xe);
      }
      return t.forEach((K, q) => {
        y.strokeStyle = Ph[q][1], y.lineWidth = 1.2, y.beginPath();
        let L = !1;
        for (let O = 0; O < d.length; O++) {
          const U = K[a + O];
          if (U == null) {
            L = !1;
            continue;
          }
          const H = v + R * (O + 0.5), ee = V(U);
          L ? y.lineTo(H, ee) : (y.moveTo(H, ee), L = !0);
        }
        y.stroke();
      }), y.fillStyle = At, y.textAlign = "left", y.fillText(qs(Y), v + C + 4, $.bottom - 2), null;
    })()
  ] });
}
function Jg({ rows: e, prevClose: t, date: n }) {
  const r = _.useRef(null), l = _.useRef(null), o = jh(r);
  return _.useEffect(() => {
    var v, w, C, R;
    const i = l.current;
    if (!i || o.w < 60 || o.h < 60) return;
    const s = Fh(i, o.w, o.h);
    if (!s) return;
    if (e.length < 2) {
      s.fillStyle = At, s.font = "12px sans-serif", s.textAlign = "center", s.fillText("暂无分时数据", o.w / 2, o.h / 2);
      return;
    }
    const u = t ?? e[0].close, a = Math.max(46, o.h * 0.22), h = o.h - a - 14, g = 8, x = o.w - g - 54, k = Math.max(...e.map((S) => Math.abs(S.close - u)), u * 0.015) * 1.15, m = (S) => 6 + (h - 12) * (1 - (S - (u - k)) / (2 * k));
    let y = 0;
    for (const S of e) y = Math.max(y, S.volume || 0);
    const d = Ih(h, a, y), c = (S) => g + x * S / (e.length - 1);
    s.font = "10px ui-monospace, monospace", s.lineWidth = 1;
    for (let S = 0; S <= 4; S++) {
      const N = 6 + (h - 12) * S / 4, z = u + k - 2 * k * S / 4, I = u > 0 ? (z - u) / u * 100 : 0;
      s.strokeStyle = Js, s.beginPath(), s.moveTo(g, N), s.lineTo(g + x, N), s.stroke(), s.fillStyle = Lh(z, u), s.textAlign = "left", s.fillText(z.toFixed(2), g + x + 4, N + 3), s.fillStyle = At, s.textAlign = "right", s.fillText(`${I > 0 ? "+" : ""}${I.toFixed(2)}%`, g - 2, N + 3), s.textAlign = "left";
    }
    s.strokeStyle = "rgba(148,163,184,0.5)", s.setLineDash([4, 4]), s.beginPath(), s.moveTo(g, m(u)), s.lineTo(g + x, m(u)), s.stroke(), s.setLineDash([]);
    for (let S = 0; S < e.length; S++) {
      const N = S === 0 ? e[S].close >= u : e[S].close >= e[S - 1].close;
      s.fillStyle = N ? "rgba(255,92,92,0.6)" : "rgba(66,224,140,0.6)";
      const z = c(S), I = Math.max(1, x / e.length * 0.7), V = d.y(e[S].volume || 0);
      s.fillRect(z - I / 2, V, I, d.bottom - V);
    }
    s.strokeStyle = "#4ade80", s.lineWidth = 1.3, s.beginPath(), e.forEach((S, N) => {
      const z = c(N), I = m(S.close);
      N === 0 ? s.moveTo(z, I) : s.lineTo(z, I);
    }), s.stroke(), s.lineTo(g + x, m(u)), s.lineTo(g, m(u)), s.closePath(), s.fillStyle = "rgba(74, 222, 128, 0.08)", s.fill(), s.fillStyle = At, s.textAlign = "center";
    const f = [
      [0, "09:30"],
      [Math.floor(e.length * 0.25), ((v = e[Math.floor(e.length * 0.25)]) == null ? void 0 : v.datetime.slice(-5)) || ""],
      [Math.floor(e.length * 0.5), ((w = e[Math.floor(e.length * 0.5)]) == null ? void 0 : w.datetime.slice(-5)) || ""],
      [Math.floor(e.length * 0.75), ((C = e[Math.floor(e.length * 0.75)]) == null ? void 0 : C.datetime.slice(-5)) || ""],
      [e.length - 1, ((R = e[e.length - 1]) == null ? void 0 : R.datetime.slice(-5)) || ""]
    ];
    for (const [S, N] of f)
      s.fillText(N, g + x * S / (e.length - 1), h + 10);
  }, [e, t, o, n]), /* @__PURE__ */ E.jsx("div", { ref: r, style: { position: "relative", width: "100%", height: "100%" }, children: /* @__PURE__ */ E.jsx("canvas", { ref: l, style: { display: "block" } }) });
}
const Ah = "tsp-heatmap.";
function qg(e, t, n) {
  const r = zt(e, t);
  return n.indexOf(r) >= 0 ? r : t;
}
function zt(e, t) {
  try {
    const n = localStorage.getItem(Ah + e);
    return n == null ? t : JSON.parse(n);
  } catch {
    return t;
  }
}
function Rt(e, t) {
  try {
    localStorage.setItem(Ah + e, JSON.stringify(t));
  } catch {
  }
}
const ro = [
  { key: "today", label: "今日", days: 0 },
  { key: "d5", label: "5日", days: 6 },
  { key: "d10", label: "10日", days: 11 },
  { key: "d30", label: "30日", days: 31 },
  { key: "y1", label: "一年", days: 250 }
], qi = { industry: "行业", concept: "概念" }, $c = [
  { label: "全部", min: null, max: null },
  { label: "±3%", min: -3, max: 3 },
  { label: "±5%", min: -5, max: 5 },
  { label: "0~5%", min: 0, max: 5 },
  { label: "5~10%", min: 5, max: 10 },
  { label: "-5~0%", min: -5, max: 0 },
  { label: "-10~-5%", min: -10, max: -5 }
], Hc = 1, Bc = 8;
function Uc(e) {
  const [t, n] = e.split(".");
  return `https://xueqiu.com/S/${n === "SH" ? "SH" : n === "BJ" ? "BJ" : "SZ"}${t}`;
}
function ey({ api: e }) {
  const [t, n] = _.useState(() => xm("heatmap.theme")), [r, l] = _.useState(() => $i());
  _.useEffect(() => {
    if (t === "host")
      return l($i()), km(() => l($i()));
  }, [t]);
  const o = t === "host" ? r : t === "dark", [i, s] = _.useState(() => zt("scope", "all")), [u, a] = _.useState(() => zt("dimension", "industry")), [h, g] = _.useState(() => qg("period", "today", ro.map((M) => M.key))), [p, x] = _.useState(() => og(zt("sizeMode", "float"))), [k, m] = _.useState(() => zt("colorMode", "red_up")), [y, d] = _.useState(() => zt("themeId", "classic")), [c, f] = _.useState(() => zt("borders", !0)), [v, w] = _.useState(() => zt("autoRefresh", !0)), [C, R] = _.useState(() => zt("viewMode", "2d") === "3d"), [S, N] = _.useState({ width: 0, height: 0 }), [z, I] = _.useState("all"), [V, Y] = _.useState(0), [$, we] = _.useState(null);
  _.useEffect(() => void Rt("scope", i), [i]), _.useEffect(() => void Rt("dimension", u), [u]), _.useEffect(() => void Rt("period", h), [h]), _.useEffect(() => void Rt("sizeMode", p), [p]), _.useEffect(() => void Rt("colorMode", k), [k]), _.useEffect(() => void Rt("themeId", y), [y]), _.useEffect(() => void Rt("borders", c), [c]), _.useEffect(() => void Rt("autoRefresh", v), [v]), _.useEffect(() => void Rt("viewMode", C ? "3d" : "2d"), [C]);
  const [K, q] = _.useState(null), [L, O] = _.useState([]), U = _.useRef(0), [H, ee] = _.useState(null), [xe, Fe] = _.useState(null), [Xe, Ke] = _.useState(!0), [Se, He] = _.useState(""), [Cr, Wt] = _.useState(0), [hn, _l] = _.useState(null), [Rr, ii] = _.useState({}), [Bn, _t] = _.useState(""), [zr, Cl] = _.useState({}), [pn, Rl] = _.useState({}), Tr = _.useRef(0), Pr = _.useCallback(async () => {
    Ke(!0), He("");
    try {
      const [M, P, A] = await Promise.all([
        vc(e),
        Sc(e),
        Dm(e)
      ]);
      ee(P), Fe(A), q(M.asOf), Wt(Date.now()), U.current = Date.now(), O(M.stocks), Wt(Date.now());
      const j = M.stocks.filter((b) => !b.name || b.name === b.symbol).map((b) => b.symbol);
      j.length > 0 && Fm(e, j).then((b) => {
        b.size > 0 && O((G) => Am(G, b));
      });
    } catch (M) {
      He((M == null ? void 0 : M.message) || String(M));
    } finally {
      Ke(!1);
    }
    try {
      const M = await e.extDataList(), P = M == null ? void 0 : M.items;
      Cl({
        industry: wc(P, "industry") ?? void 0,
        concept: wc(P, "concept") ?? void 0
      });
    } catch {
      Cl({});
    }
  }, [e]), [F, B] = _.useState("刷新"), W = _.useRef(!1), X = _.useCallback(async () => {
    const M = Date.now();
    if (!(M - Tr.current < 2e3)) {
      Tr.current = M;
      try {
        const P = await vc(e);
        q(P.asOf), Wt(Date.now()), U.current = Date.now(), O(Im(P.stocks)), Wt(M);
      } catch {
      }
    }
  }, [e]), ne = _.useCallback(async () => {
    if (W.current) return;
    W.current = !0, B("刷新中…");
    const M = Date.now();
    try {
      await X();
    } finally {
      const P = Math.max(0, 600 - (Date.now() - M));
      window.setTimeout(() => {
        B("✓ 已刷新 " + (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)), window.setTimeout(() => {
          W.current = !1, B("刷新");
        }, 1500);
      }, P);
    }
  }, [X]), Q = $c[V], re = _.useMemo(
    () => jm(L, pn[u] || null, u),
    [L, pn, u]
  ), de = _.useMemo(
    () => re.filter((M) => Hm(M.symbol, i, xe)),
    [re, i, xe]
  ), ke = h === "today" ? void 0 : Rr[`${h}:${i}`], he = _.useMemo(
    () => de.flatMap((M) => {
      const P = h === "today" ? M.pct : (ke == null ? void 0 : ke.get(M.symbol)) ?? M.pct;
      return P == null ? [] : z === "up" && P <= Sr ? [] : z === "down" && P >= -Sr ? [] : Q.min != null && P < Q.min ? [] : Q.max != null && P > Q.max ? [] : $ && ($.level === 1 ? (M.industry1 || null) !== $.name : M.industry !== $.name) ? [] : [P === M.pct ? M : { ...M, pct: P }];
    }),
    [de, h, ke, z, Q, $]
  ), Te = _.useMemo(() => {
    const M = ig(p), P = Ym(he, M), A = P.reduce((Ge, wn) => Ge + wn.value, 0);
    if (A <= 0 || S.width <= 0) return P;
    const j = 24 * 16 / (S.width * S.height);
    if (!P.some((Ge) => Ge.value / A < j)) return P;
    const b = /* @__PURE__ */ new Set(), G = [];
    let Ue = 0;
    for (const Ge of P)
      if (!(Ge.value / A >= j))
        for (const wn of Ge.subs)
          for (const Ct of wn.stocks)
            b.has(Ct.symbol) || (b.add(Ct.symbol), G.push(Ct), Ue += Ct._v);
    const wt = {
      name: "其他",
      subs: [{ name: "其他", full: "其他", stocks: G, value: Ue }],
      value: Ue,
      nest: !1
    };
    return [...P.filter((Ge) => Ge.value / A >= j), wt];
  }, [he, p, S]), mn = _.useMemo(() => Te.reduce((M, P) => M + P.subs.length, 0), [Te]), Un = _.useMemo(
    () => [...new Set(de.map((M) => M.industry).filter((M) => !!M))].sort(
      (M, P) => M.localeCompare(P, "zh-CN")
    ),
    [de]
  ), Nr = _.useMemo(() => {
    const M = [...Bm];
    if (xe) {
      M.push({ key: "wl:__all__", label: "自选(全部)" });
      for (const P of xe.groups) M.push({ key: `wl:${P.id}`, label: `自选·${P.name}` });
    }
    return M;
  }, [xe]), gn = zr[u], Wn = pn[u] != null;
  _.useEffect(() => {
    Gl(Be.current) || Pr();
  }, [Pr]), _.useEffect(() => {
    const M = window.setInterval(() => {
      !Gl(Be.current) && Qn() && Sc(e).then(ee);
    }, 3e4);
    return () => window.clearInterval(M);
  }, [e]), _.useEffect(() => {
    if (!v) {
      _l(null);
      return;
    }
    let M = 0, P = 0, A = !1;
    const b = $m(() => {
      P || (P = window.setTimeout(() => {
        P = 0, !(A || Gl(Be.current)) && (!Qn() && U.current || X());
      }, Qn() ? 1200 : 3e5));
    }, (G) => {
      A || (_l(G), !G && !M ? M = window.setInterval(() => {
        !Gl(Be.current) && Qn() && X();
      }, 15e3) : G && M && (window.clearInterval(M), M = 0));
    });
    return () => {
      A = !0, b.close(), P && window.clearTimeout(P), M && window.clearInterval(M);
    };
  }, [v, X]), _.useEffect(() => {
    if (pn[u]) return;
    const M = zr[u];
    if (!M) return;
    let P = !1;
    return Pm(e, M).then((A) => {
      P || Rl((j) => ({ ...j, [u]: A }));
    }).catch(() => {
      P || Rl((A) => ({ ...A, [u]: /* @__PURE__ */ new Map() }));
    }), () => {
      P = !0;
    };
  }, [e, u, pn, zr]);
  const Lr = _.useMemo(() => de.map((M) => M.symbol).join(","), [de]);
  _.useEffect(() => {
    var j;
    if (h === "today" || Rr[`${h}:${i}`] || de.length === 0) return;
    const M = ((j = ro.find((b) => b.key === h)) == null ? void 0 : j.days) ?? 0;
    if (!M) return;
    const P = Lr ? Lr.split(",") : [];
    let A = !1;
    return _t("加载历史行情 0%"), Om(e, P, M, (b, G) => {
      A || _t(`加载历史行情 ${Math.round(b / Math.max(1, G) * 100)}%`);
    }, () => A).then(({ map: b, failedChunks: G, observedBars: Ue }) => {
      if (!(A || G < 0)) {
        if (b.size === 0 && G > 0) {
          _t("历史行情拉取失败, 将在下轮重试");
          return;
        }
        b.size > 0 && ii((wt) => ({ ...wt, [`${h}:${i}`]: b })), G > 0 ? _t(`部分历史数据缺失 (${G} 批失败)`) : M > 90 && Ue > 0 && Ue < 200 ? _t(`「一年」按近 ${Ue} 交易日计算(接口上限)`) : _t("");
      }
    }), () => {
      A = !0;
    };
  }, [e, h, Rr, i, Lr]);
  const Be = _.useRef(null), Ee = _.useRef(null), jr = _.useRef(null), si = _.useRef(null), [vt, Vn] = _.useState({ x: 0, y: 0, scale: 1 }), [Dh, ui] = _.useState(!1), [Yn, Ju] = _.useState(null), [ai, qu] = _.useState(null), [ea, ta] = _.useState({ cx: 0, cy: 0 }), [ci, fi] = _.useState(null), [zl, Tl] = _.useState(null), Pl = _.useRef({ stockRects: [], boardRects: [], subRects: [] }), yn = _.useRef({ left: 0, top: 0 }), vn = _.useMemo(() => Zm(Te, S.width, S.height, c), [Te, S, c]);
  Pl.current = vn;
  const na = _.useMemo(
    () => C && vn.stockRects.length > 0 ? ug(vn, sg(he), S) : null,
    [C, vn, he, S]
  ), [ra, Oh] = _.useState(1), [$h, Hh] = _.useState(!1);
  _.useEffect(() => {
    var G;
    const M = Be.current, P = Ee.current;
    if (!M || !P) return;
    const A = () => {
      P.style.zoom = "1", P.style.flexWrap = "nowrap";
      const Ue = getComputedStyle(P), wt = parseFloat(Ue.paddingLeft) + parseFloat(Ue.paddingRight), Ge = P.scrollWidth, wn = Math.max(50, M.clientWidth - wt);
      let Ct = 1;
      Ge > wn + 1 && Ge > 0 && (Ct = Math.max(0.7, (wn - 4) / Ge));
      const ua = Ge * Ct > wn + 1;
      P.style.zoom = String(Ct), P.style.flexWrap = ua ? "wrap" : "nowrap", Oh(Ct), Hh(ua);
    };
    A();
    const j = new ResizeObserver(() => A());
    j.observe(M);
    const b = new MutationObserver(() => A());
    return b.observe(P, { childList: !0, subtree: !0, characterData: !0 }), (G = document.fonts) == null || G.ready.then(() => A()).catch(() => {
    }), () => {
      j.disconnect(), b.disconnect();
    };
  }, []), _.useEffect(() => {
    const M = jr.current;
    if (!M) return;
    const P = new ResizeObserver((A) => {
      for (const b of A) {
        const G = b.contentRect;
        N({ width: Math.floor(G.width), height: Math.floor(G.height) });
      }
      const j = M.getBoundingClientRect();
      yn.current = { left: j.left, top: j.top };
    });
    return P.observe(M), () => P.disconnect();
  }, []), _.useEffect(() => {
    Vn((M) => Jl(S.width, S.height, M.scale, M.x, M.y));
  }, [S]), _.useEffect(() => {
    Vn({ x: 0, y: 0, scale: 1 });
  }, [$, i, u]);
  const Nl = Xm(y), ct = k === "red_up";
  _.useEffect(() => {
    const M = si.current;
    if (!M || C || S.width <= 0 || S.height <= 0) return;
    const P = window.requestAnimationFrame(() => {
      const A = M.getContext("2d");
      if (!A) return;
      const j = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), b = Math.floor(S.width * j), G = Math.floor(S.height * j);
      (M.width !== b || M.height !== G) && (M.width = b, M.height = G, M.style.width = `${S.width}px`, M.style.height = `${S.height}px`);
      try {
        vh(A, {
          layout: vn,
          view: vt,
          cssWidth: S.width,
          cssHeight: S.height,
          theme: Nl,
          redUp: ct,
          borders: c,
          hoverStock: Yn,
          hoverHeader: ai,
          selectedSymbol: ci
        });
      } catch {
      }
    });
    return () => window.cancelAnimationFrame(P);
  }, [vn, vt, S, Nl, ct, c, Yn, ai, ci, C]);
  const la = _.useCallback(
    (M, P) => ({
      x: (M - yn.current.left - vt.x) / vt.scale,
      y: (P - yn.current.top - vt.y) / vt.scale
    }),
    [vt]
  ), Ll = _.useCallback(
    (M, P) => {
      const A = la(M, P);
      for (const j of Pl.current.stockRects)
        if (A.x >= j.x && A.x <= j.x + j.width && A.y >= j.y && A.y <= j.y + j.height)
          return { stock: j, header: null, board: j.boardName, sub: j.subName };
      for (const j of Pl.current.subRects)
        if (j.titleHeight > 0 && A.x >= j.x && A.x <= j.x + j.width && A.y >= j.y && A.y <= j.y + j.titleHeight)
          return { stock: null, header: { level: 2, name: j.full }, board: j.boardName, sub: j.full };
      for (const j of Pl.current.boardRects)
        if (j.titleHeight > 0 && A.x >= j.x && A.x <= j.x + j.width && A.y >= j.y && A.y <= j.y + j.titleHeight)
          return { stock: null, header: { level: 1, name: j.name }, board: j.name, sub: null };
      return { stock: null, header: null, board: null, sub: null };
    },
    [la]
  ), Fr = _.useRef(null), di = _.useRef(null), Ie = _.useRef(0);
  _.useEffect(() => () => {
    Ie.current && window.clearTimeout(Ie.current);
  }, []);
  const Bh = _.useCallback(
    (M) => {
      var P, A;
      M.button === 0 && (Fr.current = { sx: M.clientX, sy: M.clientY, vx: vt.x, vy: vt.y, moved: !1 }, ui(!0), (A = (P = M.target).setPointerCapture) == null || A.call(P, M.pointerId));
    },
    [vt]
  ), Uh = _.useCallback(
    (M) => {
      const P = Fr.current;
      if (P) {
        const j = M.clientX - P.sx, b = M.clientY - P.sy;
        Math.abs(j) + Math.abs(b) > 3 && (P.moved = !0), Vn((G) => Jl(S.width, S.height, G.scale, P.vx + j, P.vy + b));
        return;
      }
      const A = Ll(M.clientX, M.clientY);
      Ju((j) => {
        var b;
        return (j == null ? void 0 : j.stock.symbol) === ((b = A.stock) == null ? void 0 : b.stock.symbol) ? j : A.stock;
      }), qu(
        (j) => j && A.header && j.level === A.header.level && j.name === A.header.name ? j : A.header
      ), ta({ cx: M.clientX - yn.current.left, cy: M.clientY - yn.current.top });
    },
    [Ll, S]
  ), Wh = _.useCallback(
    (M) => {
      const P = Fr.current;
      if (Fr.current = null, ui(!1), P && P.moved) return;
      const A = Ll(M.clientX, M.clientY);
      if (A.header)
        Ie.current && (window.clearTimeout(Ie.current), Ie.current = 0), we(
          (j) => j && j.level === A.header.level && j.name === A.header.name ? null : A.header
        );
      else if (A.stock) {
        const j = A.stock.stock.symbol, b = Date.now(), G = di.current;
        if (G && G.symbol === j && b - G.t < 350) {
          di.current = null, Ie.current && (window.clearTimeout(Ie.current), Ie.current = 0), window.open(Uc(j), "_blank", "noopener");
          return;
        }
        di.current = { symbol: j, t: b }, fi(j), Ie.current && window.clearTimeout(Ie.current), Ie.current = window.setTimeout(() => {
          Ie.current = 0, Tl(he.findIndex((Ue) => Ue.symbol === j));
        }, 330);
      } else A.board || (Ie.current && (window.clearTimeout(Ie.current), Ie.current = 0), fi(null));
    },
    [Ll, he]
  ), Vh = _.useCallback(() => {
    Fr.current = null, ui(!1);
  }, []), Yh = _.useCallback(() => {
    Ju(null), qu(null), ta({ cx: 0, cy: 0 });
  }, []);
  _.useEffect(() => {
    const M = si.current;
    if (!M) return;
    const P = (A) => {
      A.preventDefault();
      const j = A.clientX - yn.current.left, b = A.clientY - yn.current.top;
      Vn((G) => {
        const Ue = Math.exp(-A.deltaY * 15e-4), wt = Math.max(Hc, Math.min(Bc, G.scale * Ue));
        return wt === G.scale ? G : Jl(
          S.width,
          S.height,
          wt,
          j - (j - G.x) * wt / G.scale,
          b - (b - G.y) * wt / G.scale
        );
      });
    };
    return M.addEventListener("wheel", P, { passive: !1 }), () => M.removeEventListener("wheel", P);
  }, [S, C]);
  const bh = _.useCallback(() => Vn({ x: 0, y: 0, scale: 1 }), []), oa = _.useCallback((M) => {
    Vn((P) => {
      const A = Math.max(Hc, Math.min(Bc, P.scale * M));
      if (A === P.scale) return P;
      const j = S.width / 2, b = S.height / 2;
      return Jl(S.width, S.height, A, j - (j - P.x) * A / P.scale, b - (b - P.y) * A / P.scale);
    });
  }, [S]), Qh = Dh ? "grabbing" : Yn || ai ? "pointer" : "grab", ia = (Yn == null ? void 0 : Yn.stock) || null, sa = Km(Nl, ct);
  return /* @__PURE__ */ E.jsxs("div", { ref: Be, style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: o ? "#10141b" : "#050505", color: "#e2e8f0", fontSize: 13, overflow: "hidden", filter: o ? void 0 : Mm }, children: [
    /* @__PURE__ */ E.jsxs("div", { ref: Ee, style: { display: "flex", flexWrap: $h ? "wrap" : "nowrap", alignItems: "center", gap: 6, padding: "8px 10px", borderBottom: "1px solid rgba(148,163,184,0.18)", background: "#141821", zoom: ra, whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ E.jsx(lo, { value: i, onChange: (M) => {
        s(M), we(null);
      }, options: Nr, title: "市场范围" }),
      /* @__PURE__ */ E.jsx(
        En,
        {
          value: u,
          onChange: (M) => {
            M !== u && (a(M), we(null));
          },
          options: [{ key: "industry", label: "按行业" }, { key: "concept", label: "按概念" }]
        }
      ),
      /* @__PURE__ */ E.jsx(
        En,
        {
          value: C ? "3d" : "2d",
          onChange: (M) => R(M === "3d"),
          options: [{ key: "2d", label: "二维" }, { key: "3d", label: "三维" }],
          title: "渲染模式: 二维 treemap / 三维城市视图"
        }
      ),
      /* @__PURE__ */ E.jsx(
        lo,
        {
          value: ($ == null ? void 0 : $.level) === 2 ? $.name : "",
          onChange: (M) => we(M ? { level: 2, name: M } : null),
          options: [{ key: "", label: $ ? "返回全部板块" : "聚焦板块…" }, ...Un.map((M) => ({ key: M, label: M }))],
          title: "板块下钻 (二级)"
        }
      ),
      /* @__PURE__ */ E.jsx(
        En,
        {
          value: h,
          onChange: (M) => {
            M !== h && (g(M), _t(""));
          },
          options: ro.map((M) => ({ key: M.key, label: M.label }))
        }
      ),
      Bn && /* @__PURE__ */ E.jsx("span", { style: { color: "#f6d36d", fontSize: 11, whiteSpace: "nowrap" }, children: Bn }),
      /* @__PURE__ */ E.jsx(En, { value: p, onChange: (M) => x(M), options: [{ key: "float", label: "流通市值" }, { key: "total", label: "总市值" }, { key: "amount", label: "成交额" }], title: "面积口径" }),
      /* @__PURE__ */ E.jsx(En, { value: z, onChange: (M) => I(M), options: [{ key: "all", label: "全部" }, { key: "up", label: "上涨" }, { key: "down", label: "下跌" }] }),
      /* @__PURE__ */ E.jsx(lo, { value: String(V), onChange: (M) => Y(Number(M)), options: $c.map((M, P) => ({ key: String(P), label: `涨跌 ${M.label}` })), title: "涨跌幅区间" }),
      /* @__PURE__ */ E.jsx(En, { value: k, onChange: (M) => m(M), options: [{ key: "red_up", label: "红涨绿跌" }, { key: "green_up", label: "绿涨红跌" }] }),
      /* @__PURE__ */ E.jsx(lo, { value: y, onChange: d, options: Xs.map((M) => ({ key: M.id, label: `配色·${M.name}` })), title: "配色主题" }),
      /* @__PURE__ */ E.jsx(Wc, { checked: c, onChange: f, label: "边框" }),
      /* @__PURE__ */ E.jsx(Wc, { checked: v, onChange: w, label: "实时刷新" }),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => void ne(),
          disabled: F !== "刷新",
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer", opacity: F !== "刷新" ? 0.6 : 1 },
          title: "立即刷新快照",
          children: F
        }
      ),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => {
            const M = Em(t);
            n(M), Sm("heatmap.theme", M);
          },
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer" },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)",
          children: t === "host" ? "🖥 跟随面板" : o ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#e2e8f0" }, children: [
        Bn && /* @__PURE__ */ E.jsx("span", { style: { color: "#f6d36d" }, children: Bn }),
        !gn && /* @__PURE__ */ E.jsxs("span", { style: { color: "#f6d36d" }, children: [
          "未找到",
          qi[u],
          "数据(平铺展示)"
        ] }),
        gn && !Wn && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          qi[u],
          "加载中…"
        ] }),
        /* @__PURE__ */ E.jsx("span", { style: { fontSize: 10, lineHeight: 1.35 }, children: K ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
          "数据日 ",
          K,
          /* @__PURE__ */ E.jsx("br", {}),
          "更新 ",
          Cr ? Jm(Cr) : "--",
          " · ",
          /* @__PURE__ */ E.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: Qn() ? hn === !1 ? "#f59e0b" : "#22c55e" : "#8b93a3", display: "inline-block" } }),
            Qn() ? hn === !1 ? "轮询" : "实时中" : "已收盘"
          ] })
        ] }) : "" })
      ] })
    ] }),
    (H == null ? void 0 : H.breadth) && /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, padding: "6px 12px", borderBottom: "1px solid rgba(148,163,184,0.14)", background: "#12161e", fontSize: 12, zoom: ra }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "上涨 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: kn(1, ct) }, children: H.breadth.up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 平 ",
          H.breadth.flat,
          " / "
        ] }),
        "下跌 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: kn(-1, ct) }, children: H.breadth.down })
      ] }),
      H.amount && /* @__PURE__ */ E.jsxs("span", { children: [
        "成交额 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: "#e2e8f0" }, children: ih(H.amount.total) })
      ] }),
      H.limit && /* @__PURE__ */ E.jsxs("span", { children: [
        "涨停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: kn(1, ct) }, children: H.limit.limit_up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 炸板 ",
          H.limit.broken,
          " / "
        ] }),
        "跌停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: kn(-1, ct) }, children: H.limit.limit_down }),
        H.limit.max_boards > 0 && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " · 最高",
          H.limit.max_boards,
          "板"
        ] })
      ] }),
      H.emotion && /* @__PURE__ */ E.jsxs("span", { children: [
        "情绪 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: kn(H.emotion.score - 50, ct) }, children: H.emotion.score }),
        " ",
        /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.8)" }, children: H.emotion.label })
      ] }),
      H.indices && H.indices.length > 0 && /* @__PURE__ */ E.jsx("span", { style: { display: "flex", gap: 10, flexWrap: "wrap" }, children: H.indices.map((M) => {
        const P = typeof M.change_pct == "number" ? M.change_pct : null;
        return /* @__PURE__ */ E.jsxs("span", { children: [
          M.name || M.symbol,
          " ",
          /* @__PURE__ */ E.jsx("b", { style: { color: kn(P, ct) }, children: P == null ? "—" : _r(P) })
        ] }, M.symbol);
      }) })
    ] }),
    Se && /* @__PURE__ */ E.jsxs("div", { style: { margin: "10px 12px 0", padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(239,68,68,0.35)", background: "rgba(239,68,68,0.08)", color: "#fca5a5", display: "flex", gap: 10, alignItems: "center" }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "快照加载失败: ",
        Se
      ] }),
      /* @__PURE__ */ E.jsx("button", { onClick: () => void Pr(), style: ny, children: "重试" })
    ] }),
    Xe && L.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.8)" }, children: "加载全市场快照…" }),
    !Xe && L.length === 0 && !Se && /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 8, alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", padding: 20, textAlign: "center" }, children: [
      /* @__PURE__ */ E.jsx("div", { children: "暂无市场快照数据" }),
      /* @__PURE__ */ E.jsx("div", { style: { fontSize: 12, opacity: 0.75 }, children: "请先在面板「数据」页完成一次日线同步; 或在「设置 → 数据源」启用行情源后重试。" })
    ] }),
    /* @__PURE__ */ E.jsxs(
      "div",
      {
        ref: jr,
        style: { position: "relative", flex: 1, minHeight: 200, overflow: "hidden", paddingBottom: 26 },
        onPointerLeave: Yh,
        children: [
          !C && /* @__PURE__ */ E.jsx(
            "canvas",
            {
              ref: si,
              style: { display: "block", width: "100%", height: "100%", cursor: Qh, touchAction: "none" },
              onPointerDown: Bh,
              onPointerMove: Uh,
              onPointerUp: Wh,
              onPointerCancel: Vh
            }
          ),
          C && na && /* @__PURE__ */ E.jsx(
            Vg,
            {
              layout: na,
              layout2d: vn,
              cssSize: { w: S.width, h: S.height },
              theme: Nl,
              redUp: ct,
              borders: c,
              isDark: o,
              selectedSymbol: ci,
              onSelect: fi,
              onOpen: (M) => window.open(Uc(M), "_blank", "noopener"),
              onFallback: () => R(!1),
              sizeLabel: Wi(p),
              gradient: sa
            }
          ),
          !C && ia && /* @__PURE__ */ E.jsx(
            "div",
            {
              style: {
                ...xh,
                left: Math.min(ea.cx + 14, Math.max(0, S.width - 230)),
                top: Math.min(ea.cy + 14, Math.max(0, S.height - 160))
              },
              children: /* @__PURE__ */ E.jsx(
                wh,
                {
                  stock: ia,
                  pctLabel: ro.find((M) => M.key === h).label,
                  sizeLabel: Wi(p),
                  redUp: ct
                }
              )
            }
          ),
          !C && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, bottom: 40, display: "flex", flexDirection: "column", gap: 6, zIndex: 10 }, children: [
            /* @__PURE__ */ E.jsx(Pn, { label: "＋", title: "放大", onClick: () => oa(1.3) }),
            /* @__PURE__ */ E.jsx(Pn, { label: "－", title: "缩小", onClick: () => oa(1 / 1.3) }),
            /* @__PURE__ */ E.jsx(Pn, { label: "⌂", title: "重置视图", onClick: bh })
          ] }),
          $ && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 12, top: 10, zIndex: 10, display: "flex", gap: 8, alignItems: "center" }, children: /* @__PURE__ */ E.jsxs(
            "button",
            {
              onClick: () => we(null),
              style: { height: 26, padding: "0 12px", borderRadius: 999, border: "1px solid rgba(246,211,109,0.5)", background: "rgba(246,211,109,0.12)", color: "#f6d36d", fontSize: 12, cursor: "pointer" },
              children: [
                "◀ ",
                $.name,
                " · 点击返回全部"
              ]
            }
          ) }),
          !Xe && L.length > 0 && he.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.75)", fontSize: 13, pointerEvents: "none" }, children: "当前筛选条件下无个股" }),
          !C && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", fontSize: 10.5, color: "rgba(148,163,184,0.85)" }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "-4%" }),
            /* @__PURE__ */ E.jsx("span", { style: { flex: 1, height: 8, borderRadius: 4, background: sa, opacity: 0.9 } }),
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "+4%" }),
            /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: 10 }, children: [
              qi[u],
              " · 面积 = ",
              Wi(p),
              " · 板块标题: 加权涨幅 + ",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#fca5a5" }, children: "涨" }),
              "/",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#86efac" }, children: "跌" }),
              "家数 · ",
              he.length,
              " 只 · ",
              Te.length,
              " 板",
              mn > Te.length ? ` / ${mn} 子板块` : ""
            ] })
          ] })
        ]
      }
    ),
    zl != null && he[zl] && /* @__PURE__ */ E.jsx(
      Gg,
      {
        api: e,
        stock: he[zl],
        index: zl,
        total: he.length,
        onPrev: () => Tl((M) => Math.max(0, (M ?? 0) - 1)),
        onNext: () => Tl((M) => Math.min(he.length - 1, (M ?? 0) + 1)),
        onClose: () => Tl(null)
      }
    )
  ] });
}
const ty = {
  height: 26,
  padding: "0 6px",
  borderRadius: 6,
  border: "1px solid rgba(148,163,184,0.3)",
  background: "#1a2029",
  color: "#e2e8f0",
  fontSize: 12,
  maxWidth: 180
};
function lo({ value: e, onChange: t, options: n, title: r }) {
  return /* @__PURE__ */ E.jsx("select", { value: e, onChange: (l) => t(l.target.value), style: ty, title: r, children: n.map((l) => /* @__PURE__ */ E.jsx("option", { value: l.key, children: l.label }, l.key)) });
}
function Wc({ checked: e, onChange: t, label: n }) {
  return /* @__PURE__ */ E.jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, cursor: "pointer", color: "rgba(226,232,240,0.85)", userSelect: "none" }, children: [
    /* @__PURE__ */ E.jsx("input", { type: "checkbox", checked: e, onChange: (r) => t(r.target.checked), style: { accentColor: "var(--accent, #3b82f6)" } }),
    n
  ] });
}
const ny = {
  height: 24,
  padding: "0 12px",
  borderRadius: 6,
  border: "1px solid rgba(252,165,165,0.5)",
  background: "transparent",
  color: "#fca5a5",
  fontSize: 12,
  cursor: "pointer"
};
function ry(e, t) {
  e.style.position = "relative";
  const n = bg(e), r = (t == null ? void 0 : t.api) ?? (Hi == null ? void 0 : Hi.api), l = rh(e);
  return l.render(/* @__PURE__ */ E.jsx(ey, { api: r })), () => {
    n(), l.unmount();
  };
}
const ly = {
  id: "tickflow.heatmap",
  apiVersion: 1,
  routes: [
    {
      id: "heatmap",
      path: "/heatmap",
      mount: ry
    }
  ],
  navigation: [
    { id: "heatmap", routeId: "heatmap", label: "热力图", icon: "Activity" }
  ]
};
export {
  ly as default
};
