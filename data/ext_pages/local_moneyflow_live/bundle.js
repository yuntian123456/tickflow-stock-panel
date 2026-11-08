var ud = { exports: {} }, aa = {}, cd = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lo = Symbol.for("react.element"), h0 = Symbol.for("react.portal"), m0 = Symbol.for("react.fragment"), v0 = Symbol.for("react.strict_mode"), g0 = Symbol.for("react.profiler"), y0 = Symbol.for("react.provider"), x0 = Symbol.for("react.context"), w0 = Symbol.for("react.forward_ref"), k0 = Symbol.for("react.suspense"), S0 = Symbol.for("react.memo"), E0 = Symbol.for("react.lazy"), Lc = Symbol.iterator;
function T0(e) {
  return e === null || typeof e != "object" ? null : (e = Lc && e[Lc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var fd = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, dd = Object.assign, pd = {};
function bl(e, t, n) {
  this.props = e, this.context = t, this.refs = pd, this.updater = n || fd;
}
bl.prototype.isReactComponent = {};
bl.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
bl.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function hd() {
}
hd.prototype = bl.prototype;
function pu(e, t, n) {
  this.props = e, this.context = t, this.refs = pd, this.updater = n || fd;
}
var hu = pu.prototype = new hd();
hu.constructor = pu;
dd(hu, bl.prototype);
hu.isPureReactComponent = !0;
var Dc = Array.isArray, md = Object.prototype.hasOwnProperty, mu = { current: null }, vd = { key: !0, ref: !0, __self: !0, __source: !0 };
function gd(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) md.call(t, r) && !vd.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var s = Array(a), u = 0; u < a; u++) s[u] = arguments[u + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in a = e.defaultProps, a) l[r] === void 0 && (l[r] = a[r]);
  return { $$typeof: Lo, type: e, key: o, ref: i, props: l, _owner: mu.current };
}
function C0(e, t) {
  return { $$typeof: Lo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function vu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Lo;
}
function _0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Bc = /\/+/g;
function Na(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? _0("" + e.key) : t.toString(36);
}
function pi(e, t, n, r, l) {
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
        case Lo:
        case h0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Na(i, 0) : r, Dc(l) ? (n = "", e != null && (n = e.replace(Bc, "$&/") + "/"), pi(l, t, n, "", function(u) {
    return u;
  })) : l != null && (vu(l) && (l = C0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Bc, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Dc(e)) for (var a = 0; a < e.length; a++) {
    o = e[a];
    var s = r + Na(o, a);
    i += pi(o, t, n, s, l);
  }
  else if (s = T0(e), typeof s == "function") for (e = s.call(e), a = 0; !(o = e.next()).done; ) o = o.value, s = r + Na(o, a++), i += pi(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Vo(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return pi(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function M0(e) {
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
var St = { current: null }, hi = { transition: null }, I0 = { ReactCurrentDispatcher: St, ReactCurrentBatchConfig: hi, ReactCurrentOwner: mu };
function yd() {
  throw Error("act(...) is not supported in production builds of React.");
}
ce.Children = { map: Vo, forEach: function(e, t, n) {
  Vo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Vo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Vo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!vu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
ce.Component = bl;
ce.Fragment = m0;
ce.Profiler = g0;
ce.PureComponent = pu;
ce.StrictMode = v0;
ce.Suspense = k0;
ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = I0;
ce.act = yd;
ce.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = dd({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = mu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
    for (s in t) md.call(t, s) && !vd.hasOwnProperty(s) && (r[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    a = Array(s);
    for (var u = 0; u < s; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: Lo, type: e.type, key: l, ref: o, props: r, _owner: i };
};
ce.createContext = function(e) {
  return e = { $$typeof: x0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: y0, _context: e }, e.Consumer = e;
};
ce.createElement = gd;
ce.createFactory = function(e) {
  var t = gd.bind(null, e);
  return t.type = e, t;
};
ce.createRef = function() {
  return { current: null };
};
ce.forwardRef = function(e) {
  return { $$typeof: w0, render: e };
};
ce.isValidElement = vu;
ce.lazy = function(e) {
  return { $$typeof: E0, _payload: { _status: -1, _result: e }, _init: M0 };
};
ce.memo = function(e, t) {
  return { $$typeof: S0, type: e, compare: t === void 0 ? null : t };
};
ce.startTransition = function(e) {
  var t = hi.transition;
  hi.transition = {};
  try {
    e();
  } finally {
    hi.transition = t;
  }
};
ce.unstable_act = yd;
ce.useCallback = function(e, t) {
  return St.current.useCallback(e, t);
};
ce.useContext = function(e) {
  return St.current.useContext(e);
};
ce.useDebugValue = function() {
};
ce.useDeferredValue = function(e) {
  return St.current.useDeferredValue(e);
};
ce.useEffect = function(e, t) {
  return St.current.useEffect(e, t);
};
ce.useId = function() {
  return St.current.useId();
};
ce.useImperativeHandle = function(e, t, n) {
  return St.current.useImperativeHandle(e, t, n);
};
ce.useInsertionEffect = function(e, t) {
  return St.current.useInsertionEffect(e, t);
};
ce.useLayoutEffect = function(e, t) {
  return St.current.useLayoutEffect(e, t);
};
ce.useMemo = function(e, t) {
  return St.current.useMemo(e, t);
};
ce.useReducer = function(e, t, n) {
  return St.current.useReducer(e, t, n);
};
ce.useRef = function(e) {
  return St.current.useRef(e);
};
ce.useState = function(e) {
  return St.current.useState(e);
};
ce.useSyncExternalStore = function(e, t, n) {
  return St.current.useSyncExternalStore(e, t, n);
};
ce.useTransition = function() {
  return St.current.useTransition();
};
ce.version = "18.3.1";
cd.exports = ce;
var X = cd.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var P0 = X, b0 = Symbol.for("react.element"), F0 = Symbol.for("react.fragment"), N0 = Object.prototype.hasOwnProperty, z0 = P0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, L0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function xd(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) N0.call(t, r) && !L0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: b0, type: e, key: o, ref: i, props: l, _owner: z0.current };
}
aa.Fragment = F0;
aa.jsx = xd;
aa.jsxs = xd;
ud.exports = aa;
var D = ud.exports, wd = { exports: {} }, Wt = {}, kd = { exports: {} }, Sd = {};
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
  function t(z, M) {
    var R = z.length;
    z.push(M);
    e: for (; 0 < R; ) {
      var B = R - 1 >>> 1, U = z[B];
      if (0 < l(U, M)) z[B] = M, z[R] = U, R = B;
      else break e;
    }
  }
  function n(z) {
    return z.length === 0 ? null : z[0];
  }
  function r(z) {
    if (z.length === 0) return null;
    var M = z[0], R = z.pop();
    if (R !== M) {
      z[0] = R;
      e: for (var B = 0, U = z.length, fe = U >>> 1; B < fe; ) {
        var Q = 2 * (B + 1) - 1, Y = z[Q], ne = Q + 1, V = z[ne];
        if (0 > l(Y, R)) ne < U && 0 > l(V, Y) ? (z[B] = V, z[ne] = R, B = ne) : (z[B] = Y, z[Q] = R, B = Q);
        else if (ne < U && 0 > l(V, R)) z[B] = V, z[ne] = R, B = ne;
        else break e;
      }
    }
    return M;
  }
  function l(z, M) {
    var R = z.sortIndex - M.sortIndex;
    return R !== 0 ? R : z.id - M.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var i = Date, a = i.now();
    e.unstable_now = function() {
      return i.now() - a;
    };
  }
  var s = [], u = [], p = 1, f = null, c = 3, h = !1, g = !1, m = !1, x = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, d = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function y(z) {
    for (var M = n(u); M !== null; ) {
      if (M.callback === null) r(u);
      else if (M.startTime <= z) r(u), M.sortIndex = M.expirationTime, t(s, M);
      else break;
      M = n(u);
    }
  }
  function w(z) {
    if (m = !1, y(z), !g) if (n(s) !== null) g = !0, N(C);
    else {
      var M = n(u);
      M !== null && te(w, M.startTime - z);
    }
  }
  function C(z, M) {
    g = !1, m && (m = !1, v(_), _ = -1), h = !0;
    var R = c;
    try {
      for (y(M), f = n(s); f !== null && (!(f.expirationTime > M) || z && !k()); ) {
        var B = f.callback;
        if (typeof B == "function") {
          f.callback = null, c = f.priorityLevel;
          var U = B(f.expirationTime <= M);
          M = e.unstable_now(), typeof U == "function" ? f.callback = U : f === n(s) && r(s), y(M);
        } else r(s);
        f = n(s);
      }
      if (f !== null) var fe = !0;
      else {
        var Q = n(u);
        Q !== null && te(w, Q.startTime - M), fe = !1;
      }
      return fe;
    } finally {
      f = null, c = R, h = !1;
    }
  }
  var S = !1, T = null, _ = -1, F = 5, I = -1;
  function k() {
    return !(e.unstable_now() - I < F);
  }
  function P() {
    if (T !== null) {
      var z = e.unstable_now();
      I = z;
      var M = !0;
      try {
        M = T(!0, z);
      } finally {
        M ? b() : (S = !1, T = null);
      }
    } else S = !1;
  }
  var b;
  if (typeof d == "function") b = function() {
    d(P);
  };
  else if (typeof MessageChannel < "u") {
    var ue = new MessageChannel(), H = ue.port2;
    ue.port1.onmessage = P, b = function() {
      H.postMessage(null);
    };
  } else b = function() {
    x(P, 0);
  };
  function N(z) {
    T = z, S || (S = !0, b());
  }
  function te(z, M) {
    _ = x(function() {
      z(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(z) {
    z.callback = null;
  }, e.unstable_continueExecution = function() {
    g || h || (g = !0, N(C));
  }, e.unstable_forceFrameRate = function(z) {
    0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < z ? Math.floor(1e3 / z) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return c;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(z) {
    switch (c) {
      case 1:
      case 2:
      case 3:
        var M = 3;
        break;
      default:
        M = c;
    }
    var R = c;
    c = M;
    try {
      return z();
    } finally {
      c = R;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(z, M) {
    switch (z) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        z = 3;
    }
    var R = c;
    c = z;
    try {
      return M();
    } finally {
      c = R;
    }
  }, e.unstable_scheduleCallback = function(z, M, R) {
    var B = e.unstable_now();
    switch (typeof R == "object" && R !== null ? (R = R.delay, R = typeof R == "number" && 0 < R ? B + R : B) : R = B, z) {
      case 1:
        var U = -1;
        break;
      case 2:
        U = 250;
        break;
      case 5:
        U = 1073741823;
        break;
      case 4:
        U = 1e4;
        break;
      default:
        U = 5e3;
    }
    return U = R + U, z = { id: p++, callback: M, priorityLevel: z, startTime: R, expirationTime: U, sortIndex: -1 }, R > B ? (z.sortIndex = R, t(u, z), n(s) === null && z === n(u) && (m ? (v(_), _ = -1) : m = !0, te(w, R - B))) : (z.sortIndex = U, t(s, z), g || h || (g = !0, N(C))), z;
  }, e.unstable_shouldYield = k, e.unstable_wrapCallback = function(z) {
    var M = c;
    return function() {
      var R = c;
      c = M;
      try {
        return z.apply(this, arguments);
      } finally {
        c = R;
      }
    };
  };
})(Sd);
kd.exports = Sd;
var D0 = kd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var B0 = X, Ut = D0;
function L(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Ed = /* @__PURE__ */ new Set(), uo = {};
function Vr(e, t) {
  Sl(e, t), Sl(e + "Capture", t);
}
function Sl(e, t) {
  for (uo[e] = t, e = 0; e < t.length; e++) Ed.add(t[e]);
}
var Rn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), us = Object.prototype.hasOwnProperty, R0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Rc = {}, Ac = {};
function A0(e) {
  return us.call(Ac, e) ? !0 : us.call(Rc, e) ? !1 : R0.test(e) ? Ac[e] = !0 : (Rc[e] = !0, !1);
}
function O0(e, t, n, r) {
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
function j0(e, t, n, r) {
  if (t === null || typeof t > "u" || O0(e, t, n, r)) return !0;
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
function Et(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var it = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  it[e] = new Et(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  it[t] = new Et(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  it[e] = new Et(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  it[e] = new Et(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  it[e] = new Et(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  it[e] = new Et(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  it[e] = new Et(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  it[e] = new Et(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  it[e] = new Et(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var gu = /[\-:]([a-z])/g;
function yu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    gu,
    yu
  );
  it[t] = new Et(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(gu, yu);
  it[t] = new Et(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(gu, yu);
  it[t] = new Et(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  it[e] = new Et(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
it.xlinkHref = new Et("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  it[e] = new Et(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function xu(e, t, n, r) {
  var l = it.hasOwnProperty(t) ? it[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (j0(t, n, l, r) && (n = null), r || l === null ? A0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Kn = B0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, $o = Symbol.for("react.element"), tl = Symbol.for("react.portal"), nl = Symbol.for("react.fragment"), wu = Symbol.for("react.strict_mode"), cs = Symbol.for("react.profiler"), Td = Symbol.for("react.provider"), Cd = Symbol.for("react.context"), ku = Symbol.for("react.forward_ref"), fs = Symbol.for("react.suspense"), ds = Symbol.for("react.suspense_list"), Su = Symbol.for("react.memo"), Zn = Symbol.for("react.lazy"), _d = Symbol.for("react.offscreen"), Oc = Symbol.iterator;
function Rl(e) {
  return e === null || typeof e != "object" ? null : (e = Oc && e[Oc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Re = Object.assign, za;
function Yl(e) {
  if (za === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    za = t && t[1] || "";
  }
  return `
` + za + e;
}
var La = !1;
function Da(e, t) {
  if (!e || La) return "";
  La = !0;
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
      } catch (u) {
        var r = u;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (u) {
        r = u;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var l = u.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, a = o.length - 1; 1 <= i && 0 <= a && l[i] !== o[a]; ) a--;
      for (; 1 <= i && 0 <= a; i--, a--) if (l[i] !== o[a]) {
        if (i !== 1 || a !== 1)
          do
            if (i--, a--, 0 > a || l[i] !== o[a]) {
              var s = `
` + l[i].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= i && 0 <= a);
        break;
      }
    }
  } finally {
    La = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Yl(e) : "";
}
function H0(e) {
  switch (e.tag) {
    case 5:
      return Yl(e.type);
    case 16:
      return Yl("Lazy");
    case 13:
      return Yl("Suspense");
    case 19:
      return Yl("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Da(e.type, !1), e;
    case 11:
      return e = Da(e.type.render, !1), e;
    case 1:
      return e = Da(e.type, !0), e;
    default:
      return "";
  }
}
function ps(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case nl:
      return "Fragment";
    case tl:
      return "Portal";
    case cs:
      return "Profiler";
    case wu:
      return "StrictMode";
    case fs:
      return "Suspense";
    case ds:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Cd:
      return (e.displayName || "Context") + ".Consumer";
    case Td:
      return (e._context.displayName || "Context") + ".Provider";
    case ku:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Su:
      return t = e.displayName || null, t !== null ? t : ps(e.type) || "Memo";
    case Zn:
      t = e._payload, e = e._init;
      try {
        return ps(e(t));
      } catch {
      }
  }
  return null;
}
function K0(e) {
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
      return ps(t);
    case 8:
      return t === wu ? "StrictMode" : "Mode";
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
function hr(e) {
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
function Md(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function U0(e) {
  var t = Md(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Qo(e) {
  e._valueTracker || (e._valueTracker = U0(e));
}
function Id(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Md(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Fi(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function hs(e, t) {
  var n = t.checked;
  return Re({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function jc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = hr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Pd(e, t) {
  t = t.checked, t != null && xu(e, "checked", t, !1);
}
function ms(e, t) {
  Pd(e, t);
  var n = hr(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? vs(e, t.type, n) : t.hasOwnProperty("defaultValue") && vs(e, t.type, hr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Hc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function vs(e, t, n) {
  (t !== "number" || Fi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Gl = Array.isArray;
function hl(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + hr(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function gs(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(L(91));
  return Re({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Kc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(L(92));
      if (Gl(n)) {
        if (1 < n.length) throw Error(L(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: hr(n) };
}
function bd(e, t) {
  var n = hr(t.value), r = hr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Uc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Fd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ys(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Fd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Yo, Nd = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Yo = Yo || document.createElement("div"), Yo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Yo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function co(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var ql = {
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
}, W0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(ql).forEach(function(e) {
  W0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), ql[t] = ql[e];
  });
});
function zd(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ql.hasOwnProperty(e) && ql[e] ? ("" + t).trim() : t + "px";
}
function Ld(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = zd(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var V0 = Re({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function xs(e, t) {
  if (t) {
    if (V0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(L(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(L(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(L(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(L(62));
  }
}
function ws(e, t) {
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
var ks = null;
function Eu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Ss = null, ml = null, vl = null;
function Wc(e) {
  if (e = Ro(e)) {
    if (typeof Ss != "function") throw Error(L(280));
    var t = e.stateNode;
    t && (t = da(t), Ss(e.stateNode, e.type, t));
  }
}
function Dd(e) {
  ml ? vl ? vl.push(e) : vl = [e] : ml = e;
}
function Bd() {
  if (ml) {
    var e = ml, t = vl;
    if (vl = ml = null, Wc(e), t) for (e = 0; e < t.length; e++) Wc(t[e]);
  }
}
function Rd(e, t) {
  return e(t);
}
function Ad() {
}
var Ba = !1;
function Od(e, t, n) {
  if (Ba) return e(t, n);
  Ba = !0;
  try {
    return Rd(e, t, n);
  } finally {
    Ba = !1, (ml !== null || vl !== null) && (Ad(), Bd());
  }
}
function fo(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = da(n);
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
  if (n && typeof n != "function") throw Error(L(231, t, typeof n));
  return n;
}
var Es = !1;
if (Rn) try {
  var Al = {};
  Object.defineProperty(Al, "passive", { get: function() {
    Es = !0;
  } }), window.addEventListener("test", Al, Al), window.removeEventListener("test", Al, Al);
} catch {
  Es = !1;
}
function $0(e, t, n, r, l, o, i, a, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var eo = !1, Ni = null, zi = !1, Ts = null, Q0 = { onError: function(e) {
  eo = !0, Ni = e;
} };
function Y0(e, t, n, r, l, o, i, a, s) {
  eo = !1, Ni = null, $0.apply(Q0, arguments);
}
function G0(e, t, n, r, l, o, i, a, s) {
  if (Y0.apply(this, arguments), eo) {
    if (eo) {
      var u = Ni;
      eo = !1, Ni = null;
    } else throw Error(L(198));
    zi || (zi = !0, Ts = u);
  }
}
function $r(e) {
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
function jd(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Vc(e) {
  if ($r(e) !== e) throw Error(L(188));
}
function X0(e) {
  var t = e.alternate;
  if (!t) {
    if (t = $r(e), t === null) throw Error(L(188));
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
        if (o === n) return Vc(l), e;
        if (o === r) return Vc(l), t;
        o = o.sibling;
      }
      throw Error(L(188));
    }
    if (n.return !== r.return) n = l, r = o;
    else {
      for (var i = !1, a = l.child; a; ) {
        if (a === n) {
          i = !0, n = l, r = o;
          break;
        }
        if (a === r) {
          i = !0, r = l, n = o;
          break;
        }
        a = a.sibling;
      }
      if (!i) {
        for (a = o.child; a; ) {
          if (a === n) {
            i = !0, n = o, r = l;
            break;
          }
          if (a === r) {
            i = !0, r = o, n = l;
            break;
          }
          a = a.sibling;
        }
        if (!i) throw Error(L(189));
      }
    }
    if (n.alternate !== r) throw Error(L(190));
  }
  if (n.tag !== 3) throw Error(L(188));
  return n.stateNode.current === n ? e : t;
}
function Hd(e) {
  return e = X0(e), e !== null ? Kd(e) : null;
}
function Kd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Kd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Ud = Ut.unstable_scheduleCallback, $c = Ut.unstable_cancelCallback, J0 = Ut.unstable_shouldYield, Z0 = Ut.unstable_requestPaint, Ve = Ut.unstable_now, q0 = Ut.unstable_getCurrentPriorityLevel, Tu = Ut.unstable_ImmediatePriority, Wd = Ut.unstable_UserBlockingPriority, Li = Ut.unstable_NormalPriority, em = Ut.unstable_LowPriority, Vd = Ut.unstable_IdlePriority, sa = null, wn = null;
function tm(e) {
  if (wn && typeof wn.onCommitFiberRoot == "function") try {
    wn.onCommitFiberRoot(sa, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var un = Math.clz32 ? Math.clz32 : lm, nm = Math.log, rm = Math.LN2;
function lm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (nm(e) / rm | 0) | 0;
}
var Go = 64, Xo = 4194304;
function Xl(e) {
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
function Di(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var a = i & ~l;
    a !== 0 ? r = Xl(a) : (o &= i, o !== 0 && (r = Xl(o)));
  } else i = n & ~l, i !== 0 ? r = Xl(i) : o !== 0 && (r = Xl(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - un(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function om(e, t) {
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
function im(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - un(o), a = 1 << i, s = l[i];
    s === -1 ? (!(a & n) || a & r) && (l[i] = om(a, t)) : s <= t && (e.expiredLanes |= a), o &= ~a;
  }
}
function Cs(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function $d() {
  var e = Go;
  return Go <<= 1, !(Go & 4194240) && (Go = 64), e;
}
function Ra(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Do(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - un(t), e[t] = n;
}
function am(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - un(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Cu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - un(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var ye = 0;
function Qd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Yd, _u, Gd, Xd, Jd, _s = !1, Jo = [], ir = null, ar = null, sr = null, po = /* @__PURE__ */ new Map(), ho = /* @__PURE__ */ new Map(), tr = [], sm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Qc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      ir = null;
      break;
    case "dragenter":
    case "dragleave":
      ar = null;
      break;
    case "mouseover":
    case "mouseout":
      sr = null;
      break;
    case "pointerover":
    case "pointerout":
      po.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      ho.delete(t.pointerId);
  }
}
function Ol(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Ro(t), t !== null && _u(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function um(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return ir = Ol(ir, e, t, n, r, l), !0;
    case "dragenter":
      return ar = Ol(ar, e, t, n, r, l), !0;
    case "mouseover":
      return sr = Ol(sr, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return po.set(o, Ol(po.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, ho.set(o, Ol(ho.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Zd(e) {
  var t = br(e.target);
  if (t !== null) {
    var n = $r(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = jd(n), t !== null) {
          e.blockedOn = t, Jd(e.priority, function() {
            Gd(n);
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
function mi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ms(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ks = r, n.target.dispatchEvent(r), ks = null;
    } else return t = Ro(n), t !== null && _u(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Yc(e, t, n) {
  mi(e) && n.delete(t);
}
function cm() {
  _s = !1, ir !== null && mi(ir) && (ir = null), ar !== null && mi(ar) && (ar = null), sr !== null && mi(sr) && (sr = null), po.forEach(Yc), ho.forEach(Yc);
}
function jl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, _s || (_s = !0, Ut.unstable_scheduleCallback(Ut.unstable_NormalPriority, cm)));
}
function mo(e) {
  function t(l) {
    return jl(l, e);
  }
  if (0 < Jo.length) {
    jl(Jo[0], e);
    for (var n = 1; n < Jo.length; n++) {
      var r = Jo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (ir !== null && jl(ir, e), ar !== null && jl(ar, e), sr !== null && jl(sr, e), po.forEach(t), ho.forEach(t), n = 0; n < tr.length; n++) r = tr[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < tr.length && (n = tr[0], n.blockedOn === null); ) Zd(n), n.blockedOn === null && tr.shift();
}
var gl = Kn.ReactCurrentBatchConfig, Bi = !0;
function fm(e, t, n, r) {
  var l = ye, o = gl.transition;
  gl.transition = null;
  try {
    ye = 1, Mu(e, t, n, r);
  } finally {
    ye = l, gl.transition = o;
  }
}
function dm(e, t, n, r) {
  var l = ye, o = gl.transition;
  gl.transition = null;
  try {
    ye = 4, Mu(e, t, n, r);
  } finally {
    ye = l, gl.transition = o;
  }
}
function Mu(e, t, n, r) {
  if (Bi) {
    var l = Ms(e, t, n, r);
    if (l === null) Qa(e, t, r, Ri, n), Qc(e, r);
    else if (um(l, e, t, n, r)) r.stopPropagation();
    else if (Qc(e, r), t & 4 && -1 < sm.indexOf(e)) {
      for (; l !== null; ) {
        var o = Ro(l);
        if (o !== null && Yd(o), o = Ms(e, t, n, r), o === null && Qa(e, t, r, Ri, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Qa(e, t, r, null, n);
  }
}
var Ri = null;
function Ms(e, t, n, r) {
  if (Ri = null, e = Eu(r), e = br(e), e !== null) if (t = $r(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = jd(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Ri = e, null;
}
function qd(e) {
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
      switch (q0()) {
        case Tu:
          return 1;
        case Wd:
          return 4;
        case Li:
        case em:
          return 16;
        case Vd:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var rr = null, Iu = null, vi = null;
function ep() {
  if (vi) return vi;
  var e, t = Iu, n = t.length, r, l = "value" in rr ? rr.value : rr.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return vi = l.slice(e, 1 < r ? 1 - r : void 0);
}
function gi(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Zo() {
  return !0;
}
function Gc() {
  return !1;
}
function Vt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(o) : o[a]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Zo : Gc, this.isPropagationStopped = Gc, this;
  }
  return Re(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Zo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Zo);
  }, persist: function() {
  }, isPersistent: Zo }), t;
}
var Fl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Pu = Vt(Fl), Bo = Re({}, Fl, { view: 0, detail: 0 }), pm = Vt(Bo), Aa, Oa, Hl, ua = Re({}, Bo, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: bu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Hl && (Hl && e.type === "mousemove" ? (Aa = e.screenX - Hl.screenX, Oa = e.screenY - Hl.screenY) : Oa = Aa = 0, Hl = e), Aa);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Oa;
} }), Xc = Vt(ua), hm = Re({}, ua, { dataTransfer: 0 }), mm = Vt(hm), vm = Re({}, Bo, { relatedTarget: 0 }), ja = Vt(vm), gm = Re({}, Fl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), ym = Vt(gm), xm = Re({}, Fl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), wm = Vt(xm), km = Re({}, Fl, { data: 0 }), Jc = Vt(km), Sm = {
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
}, Em = {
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
}, Tm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Cm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Tm[e]) ? !!t[e] : !1;
}
function bu() {
  return Cm;
}
var _m = Re({}, Bo, { key: function(e) {
  if (e.key) {
    var t = Sm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = gi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Em[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: bu, charCode: function(e) {
  return e.type === "keypress" ? gi(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? gi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Mm = Vt(_m), Im = Re({}, ua, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Zc = Vt(Im), Pm = Re({}, Bo, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: bu }), bm = Vt(Pm), Fm = Re({}, Fl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Nm = Vt(Fm), zm = Re({}, ua, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Lm = Vt(zm), Dm = [9, 13, 27, 32], Fu = Rn && "CompositionEvent" in window, to = null;
Rn && "documentMode" in document && (to = document.documentMode);
var Bm = Rn && "TextEvent" in window && !to, tp = Rn && (!Fu || to && 8 < to && 11 >= to), qc = " ", ef = !1;
function np(e, t) {
  switch (e) {
    case "keyup":
      return Dm.indexOf(t.keyCode) !== -1;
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
function rp(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var rl = !1;
function Rm(e, t) {
  switch (e) {
    case "compositionend":
      return rp(t);
    case "keypress":
      return t.which !== 32 ? null : (ef = !0, qc);
    case "textInput":
      return e = t.data, e === qc && ef ? null : e;
    default:
      return null;
  }
}
function Am(e, t) {
  if (rl) return e === "compositionend" || !Fu && np(e, t) ? (e = ep(), vi = Iu = rr = null, rl = !1, e) : null;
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
      return tp && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Om = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function tf(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Om[e.type] : t === "textarea";
}
function lp(e, t, n, r) {
  Dd(r), t = Ai(t, "onChange"), 0 < t.length && (n = new Pu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var no = null, vo = null;
function jm(e) {
  mp(e, 0);
}
function ca(e) {
  var t = il(e);
  if (Id(t)) return e;
}
function Hm(e, t) {
  if (e === "change") return t;
}
var op = !1;
if (Rn) {
  var Ha;
  if (Rn) {
    var Ka = "oninput" in document;
    if (!Ka) {
      var nf = document.createElement("div");
      nf.setAttribute("oninput", "return;"), Ka = typeof nf.oninput == "function";
    }
    Ha = Ka;
  } else Ha = !1;
  op = Ha && (!document.documentMode || 9 < document.documentMode);
}
function rf() {
  no && (no.detachEvent("onpropertychange", ip), vo = no = null);
}
function ip(e) {
  if (e.propertyName === "value" && ca(vo)) {
    var t = [];
    lp(t, vo, e, Eu(e)), Od(jm, t);
  }
}
function Km(e, t, n) {
  e === "focusin" ? (rf(), no = t, vo = n, no.attachEvent("onpropertychange", ip)) : e === "focusout" && rf();
}
function Um(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return ca(vo);
}
function Wm(e, t) {
  if (e === "click") return ca(t);
}
function Vm(e, t) {
  if (e === "input" || e === "change") return ca(t);
}
function $m(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var fn = typeof Object.is == "function" ? Object.is : $m;
function go(e, t) {
  if (fn(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!us.call(t, l) || !fn(e[l], t[l])) return !1;
  }
  return !0;
}
function lf(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function of(e, t) {
  var n = lf(e);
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
    n = lf(n);
  }
}
function ap(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ap(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function sp() {
  for (var e = window, t = Fi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Fi(e.document);
  }
  return t;
}
function Nu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Qm(e) {
  var t = sp(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && ap(n.ownerDocument.documentElement, n)) {
    if (r !== null && Nu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = of(n, o);
        var i = of(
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
var Ym = Rn && "documentMode" in document && 11 >= document.documentMode, ll = null, Is = null, ro = null, Ps = !1;
function af(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ps || ll == null || ll !== Fi(r) || (r = ll, "selectionStart" in r && Nu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), ro && go(ro, r) || (ro = r, r = Ai(Is, "onSelect"), 0 < r.length && (t = new Pu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = ll)));
}
function qo(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var ol = { animationend: qo("Animation", "AnimationEnd"), animationiteration: qo("Animation", "AnimationIteration"), animationstart: qo("Animation", "AnimationStart"), transitionend: qo("Transition", "TransitionEnd") }, Ua = {}, up = {};
Rn && (up = document.createElement("div").style, "AnimationEvent" in window || (delete ol.animationend.animation, delete ol.animationiteration.animation, delete ol.animationstart.animation), "TransitionEvent" in window || delete ol.transitionend.transition);
function fa(e) {
  if (Ua[e]) return Ua[e];
  if (!ol[e]) return e;
  var t = ol[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in up) return Ua[e] = t[n];
  return e;
}
var cp = fa("animationend"), fp = fa("animationiteration"), dp = fa("animationstart"), pp = fa("transitionend"), hp = /* @__PURE__ */ new Map(), sf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function yr(e, t) {
  hp.set(e, t), Vr(t, [e]);
}
for (var Wa = 0; Wa < sf.length; Wa++) {
  var Va = sf[Wa], Gm = Va.toLowerCase(), Xm = Va[0].toUpperCase() + Va.slice(1);
  yr(Gm, "on" + Xm);
}
yr(cp, "onAnimationEnd");
yr(fp, "onAnimationIteration");
yr(dp, "onAnimationStart");
yr("dblclick", "onDoubleClick");
yr("focusin", "onFocus");
yr("focusout", "onBlur");
yr(pp, "onTransitionEnd");
Sl("onMouseEnter", ["mouseout", "mouseover"]);
Sl("onMouseLeave", ["mouseout", "mouseover"]);
Sl("onPointerEnter", ["pointerout", "pointerover"]);
Sl("onPointerLeave", ["pointerout", "pointerover"]);
Vr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Vr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Vr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Vr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Vr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Vr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Jl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Jm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jl));
function uf(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, G0(r, t, void 0, e), e.currentTarget = null;
}
function mp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var a = r[i], s = a.instance, u = a.currentTarget;
        if (a = a.listener, s !== o && l.isPropagationStopped()) break e;
        uf(l, a, u), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (a = r[i], s = a.instance, u = a.currentTarget, a = a.listener, s !== o && l.isPropagationStopped()) break e;
        uf(l, a, u), o = s;
      }
    }
  }
  if (zi) throw e = Ts, zi = !1, Ts = null, e;
}
function Me(e, t) {
  var n = t[Ls];
  n === void 0 && (n = t[Ls] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (vp(t, e, 2, !1), n.add(r));
}
function $a(e, t, n) {
  var r = 0;
  t && (r |= 4), vp(n, e, r, t);
}
var ei = "_reactListening" + Math.random().toString(36).slice(2);
function yo(e) {
  if (!e[ei]) {
    e[ei] = !0, Ed.forEach(function(n) {
      n !== "selectionchange" && (Jm.has(n) || $a(n, !1, e), $a(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[ei] || (t[ei] = !0, $a("selectionchange", !1, t));
  }
}
function vp(e, t, n, r) {
  switch (qd(t)) {
    case 1:
      var l = fm;
      break;
    case 4:
      l = dm;
      break;
    default:
      l = Mu;
  }
  n = l.bind(null, t, n, e), l = void 0, !Es || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Qa(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var a = r.stateNode.containerInfo;
      if (a === l || a.nodeType === 8 && a.parentNode === l) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var s = i.tag;
        if ((s === 3 || s === 4) && (s = i.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
        i = i.return;
      }
      for (; a !== null; ) {
        if (i = br(a), i === null) return;
        if (s = i.tag, s === 5 || s === 6) {
          r = o = i;
          continue e;
        }
        a = a.parentNode;
      }
    }
    r = r.return;
  }
  Od(function() {
    var u = o, p = Eu(n), f = [];
    e: {
      var c = hp.get(e);
      if (c !== void 0) {
        var h = Pu, g = e;
        switch (e) {
          case "keypress":
            if (gi(n) === 0) break e;
          case "keydown":
          case "keyup":
            h = Mm;
            break;
          case "focusin":
            g = "focus", h = ja;
            break;
          case "focusout":
            g = "blur", h = ja;
            break;
          case "beforeblur":
          case "afterblur":
            h = ja;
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
            h = Xc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            h = mm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            h = bm;
            break;
          case cp:
          case fp:
          case dp:
            h = ym;
            break;
          case pp:
            h = Nm;
            break;
          case "scroll":
            h = pm;
            break;
          case "wheel":
            h = Lm;
            break;
          case "copy":
          case "cut":
          case "paste":
            h = wm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            h = Zc;
        }
        var m = (t & 4) !== 0, x = !m && e === "scroll", v = m ? c !== null ? c + "Capture" : null : c;
        m = [];
        for (var d = u, y; d !== null; ) {
          y = d;
          var w = y.stateNode;
          if (y.tag === 5 && w !== null && (y = w, v !== null && (w = fo(d, v), w != null && m.push(xo(d, w, y)))), x) break;
          d = d.return;
        }
        0 < m.length && (c = new h(c, g, null, n, p), f.push({ event: c, listeners: m }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (c = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", c && n !== ks && (g = n.relatedTarget || n.fromElement) && (br(g) || g[An])) break e;
        if ((h || c) && (c = p.window === p ? p : (c = p.ownerDocument) ? c.defaultView || c.parentWindow : window, h ? (g = n.relatedTarget || n.toElement, h = u, g = g ? br(g) : null, g !== null && (x = $r(g), g !== x || g.tag !== 5 && g.tag !== 6) && (g = null)) : (h = null, g = u), h !== g)) {
          if (m = Xc, w = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (m = Zc, w = "onPointerLeave", v = "onPointerEnter", d = "pointer"), x = h == null ? c : il(h), y = g == null ? c : il(g), c = new m(w, d + "leave", h, n, p), c.target = x, c.relatedTarget = y, w = null, br(p) === u && (m = new m(v, d + "enter", g, n, p), m.target = y, m.relatedTarget = x, w = m), x = w, h && g) t: {
            for (m = h, v = g, d = 0, y = m; y; y = Zr(y)) d++;
            for (y = 0, w = v; w; w = Zr(w)) y++;
            for (; 0 < d - y; ) m = Zr(m), d--;
            for (; 0 < y - d; ) v = Zr(v), y--;
            for (; d--; ) {
              if (m === v || v !== null && m === v.alternate) break t;
              m = Zr(m), v = Zr(v);
            }
            m = null;
          }
          else m = null;
          h !== null && cf(f, c, h, m, !1), g !== null && x !== null && cf(f, x, g, m, !0);
        }
      }
      e: {
        if (c = u ? il(u) : window, h = c.nodeName && c.nodeName.toLowerCase(), h === "select" || h === "input" && c.type === "file") var C = Hm;
        else if (tf(c)) if (op) C = Vm;
        else {
          C = Um;
          var S = Km;
        }
        else (h = c.nodeName) && h.toLowerCase() === "input" && (c.type === "checkbox" || c.type === "radio") && (C = Wm);
        if (C && (C = C(e, u))) {
          lp(f, C, n, p);
          break e;
        }
        S && S(e, c, u), e === "focusout" && (S = c._wrapperState) && S.controlled && c.type === "number" && vs(c, "number", c.value);
      }
      switch (S = u ? il(u) : window, e) {
        case "focusin":
          (tf(S) || S.contentEditable === "true") && (ll = S, Is = u, ro = null);
          break;
        case "focusout":
          ro = Is = ll = null;
          break;
        case "mousedown":
          Ps = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ps = !1, af(f, n, p);
          break;
        case "selectionchange":
          if (Ym) break;
        case "keydown":
        case "keyup":
          af(f, n, p);
      }
      var T;
      if (Fu) e: {
        switch (e) {
          case "compositionstart":
            var _ = "onCompositionStart";
            break e;
          case "compositionend":
            _ = "onCompositionEnd";
            break e;
          case "compositionupdate":
            _ = "onCompositionUpdate";
            break e;
        }
        _ = void 0;
      }
      else rl ? np(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
      _ && (tp && n.locale !== "ko" && (rl || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && rl && (T = ep()) : (rr = p, Iu = "value" in rr ? rr.value : rr.textContent, rl = !0)), S = Ai(u, _), 0 < S.length && (_ = new Jc(_, e, null, n, p), f.push({ event: _, listeners: S }), T ? _.data = T : (T = rp(n), T !== null && (_.data = T)))), (T = Bm ? Rm(e, n) : Am(e, n)) && (u = Ai(u, "onBeforeInput"), 0 < u.length && (p = new Jc("onBeforeInput", "beforeinput", null, n, p), f.push({ event: p, listeners: u }), p.data = T));
    }
    mp(f, t);
  });
}
function xo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ai(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = fo(e, n), o != null && r.unshift(xo(e, o, l)), o = fo(e, t), o != null && r.push(xo(e, o, l))), e = e.return;
  }
  return r;
}
function Zr(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function cf(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n, s = a.alternate, u = a.stateNode;
    if (s !== null && s === r) break;
    a.tag === 5 && u !== null && (a = u, l ? (s = fo(n, o), s != null && i.unshift(xo(n, s, a))) : l || (s = fo(n, o), s != null && i.push(xo(n, s, a)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Zm = /\r\n?/g, qm = /\u0000|\uFFFD/g;
function ff(e) {
  return (typeof e == "string" ? e : "" + e).replace(Zm, `
`).replace(qm, "");
}
function ti(e, t, n) {
  if (t = ff(t), ff(e) !== t && n) throw Error(L(425));
}
function Oi() {
}
var bs = null, Fs = null;
function Ns(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var zs = typeof setTimeout == "function" ? setTimeout : void 0, ev = typeof clearTimeout == "function" ? clearTimeout : void 0, df = typeof Promise == "function" ? Promise : void 0, tv = typeof queueMicrotask == "function" ? queueMicrotask : typeof df < "u" ? function(e) {
  return df.resolve(null).then(e).catch(nv);
} : zs;
function nv(e) {
  setTimeout(function() {
    throw e;
  });
}
function Ya(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), mo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  mo(t);
}
function ur(e) {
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
function pf(e) {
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
var Nl = Math.random().toString(36).slice(2), gn = "__reactFiber$" + Nl, wo = "__reactProps$" + Nl, An = "__reactContainer$" + Nl, Ls = "__reactEvents$" + Nl, rv = "__reactListeners$" + Nl, lv = "__reactHandles$" + Nl;
function br(e) {
  var t = e[gn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[An] || n[gn]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = pf(e); e !== null; ) {
        if (n = e[gn]) return n;
        e = pf(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Ro(e) {
  return e = e[gn] || e[An], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function il(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(L(33));
}
function da(e) {
  return e[wo] || null;
}
var Ds = [], al = -1;
function xr(e) {
  return { current: e };
}
function Ie(e) {
  0 > al || (e.current = Ds[al], Ds[al] = null, al--);
}
function Te(e, t) {
  al++, Ds[al] = e.current, e.current = t;
}
var mr = {}, ht = xr(mr), bt = xr(!1), Ar = mr;
function El(e, t) {
  var n = e.type.contextTypes;
  if (!n) return mr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Ft(e) {
  return e = e.childContextTypes, e != null;
}
function ji() {
  Ie(bt), Ie(ht);
}
function hf(e, t, n) {
  if (ht.current !== mr) throw Error(L(168));
  Te(ht, t), Te(bt, n);
}
function gp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(L(108, K0(e) || "Unknown", l));
  return Re({}, n, r);
}
function Hi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || mr, Ar = ht.current, Te(ht, e), Te(bt, bt.current), !0;
}
function mf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(L(169));
  n ? (e = gp(e, t, Ar), r.__reactInternalMemoizedMergedChildContext = e, Ie(bt), Ie(ht), Te(ht, e)) : Ie(bt), Te(bt, n);
}
var Tn = null, pa = !1, Ga = !1;
function yp(e) {
  Tn === null ? Tn = [e] : Tn.push(e);
}
function ov(e) {
  pa = !0, yp(e);
}
function wr() {
  if (!Ga && Tn !== null) {
    Ga = !0;
    var e = 0, t = ye;
    try {
      var n = Tn;
      for (ye = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Tn = null, pa = !1;
    } catch (l) {
      throw Tn !== null && (Tn = Tn.slice(e + 1)), Ud(Tu, wr), l;
    } finally {
      ye = t, Ga = !1;
    }
  }
  return null;
}
var sl = [], ul = 0, Ki = null, Ui = 0, Gt = [], Xt = 0, Or = null, _n = 1, Mn = "";
function _r(e, t) {
  sl[ul++] = Ui, sl[ul++] = Ki, Ki = e, Ui = t;
}
function xp(e, t, n) {
  Gt[Xt++] = _n, Gt[Xt++] = Mn, Gt[Xt++] = Or, Or = e;
  var r = _n;
  e = Mn;
  var l = 32 - un(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - un(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, _n = 1 << 32 - un(t) + l | n << l | r, Mn = o + e;
  } else _n = 1 << o | n << l | r, Mn = e;
}
function zu(e) {
  e.return !== null && (_r(e, 1), xp(e, 1, 0));
}
function Lu(e) {
  for (; e === Ki; ) Ki = sl[--ul], sl[ul] = null, Ui = sl[--ul], sl[ul] = null;
  for (; e === Or; ) Or = Gt[--Xt], Gt[Xt] = null, Mn = Gt[--Xt], Gt[Xt] = null, _n = Gt[--Xt], Gt[Xt] = null;
}
var jt = null, Ot = null, Fe = !1, sn = null;
function wp(e, t) {
  var n = Jt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function vf(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, jt = e, Ot = ur(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, jt = e, Ot = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Or !== null ? { id: _n, overflow: Mn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Jt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, jt = e, Ot = null, !0) : !1;
    default:
      return !1;
  }
}
function Bs(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Rs(e) {
  if (Fe) {
    var t = Ot;
    if (t) {
      var n = t;
      if (!vf(e, t)) {
        if (Bs(e)) throw Error(L(418));
        t = ur(n.nextSibling);
        var r = jt;
        t && vf(e, t) ? wp(r, n) : (e.flags = e.flags & -4097 | 2, Fe = !1, jt = e);
      }
    } else {
      if (Bs(e)) throw Error(L(418));
      e.flags = e.flags & -4097 | 2, Fe = !1, jt = e;
    }
  }
}
function gf(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  jt = e;
}
function ni(e) {
  if (e !== jt) return !1;
  if (!Fe) return gf(e), Fe = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ns(e.type, e.memoizedProps)), t && (t = Ot)) {
    if (Bs(e)) throw kp(), Error(L(418));
    for (; t; ) wp(e, t), t = ur(t.nextSibling);
  }
  if (gf(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(L(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ot = ur(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Ot = null;
    }
  } else Ot = jt ? ur(e.stateNode.nextSibling) : null;
  return !0;
}
function kp() {
  for (var e = Ot; e; ) e = ur(e.nextSibling);
}
function Tl() {
  Ot = jt = null, Fe = !1;
}
function Du(e) {
  sn === null ? sn = [e] : sn.push(e);
}
var iv = Kn.ReactCurrentBatchConfig;
function Kl(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(L(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(L(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var a = l.refs;
        i === null ? delete a[o] : a[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(L(284));
    if (!n._owner) throw Error(L(290, e));
  }
  return e;
}
function ri(e, t) {
  throw e = Object.prototype.toString.call(t), Error(L(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function yf(e) {
  var t = e._init;
  return t(e._payload);
}
function Sp(e) {
  function t(v, d) {
    if (e) {
      var y = v.deletions;
      y === null ? (v.deletions = [d], v.flags |= 16) : y.push(d);
    }
  }
  function n(v, d) {
    if (!e) return null;
    for (; d !== null; ) t(v, d), d = d.sibling;
    return null;
  }
  function r(v, d) {
    for (v = /* @__PURE__ */ new Map(); d !== null; ) d.key !== null ? v.set(d.key, d) : v.set(d.index, d), d = d.sibling;
    return v;
  }
  function l(v, d) {
    return v = pr(v, d), v.index = 0, v.sibling = null, v;
  }
  function o(v, d, y) {
    return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < d ? (v.flags |= 2, d) : y) : (v.flags |= 2, d)) : (v.flags |= 1048576, d);
  }
  function i(v) {
    return e && v.alternate === null && (v.flags |= 2), v;
  }
  function a(v, d, y, w) {
    return d === null || d.tag !== 6 ? (d = ns(y, v.mode, w), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function s(v, d, y, w) {
    var C = y.type;
    return C === nl ? p(v, d, y.props.children, w, y.key) : d !== null && (d.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Zn && yf(C) === d.type) ? (w = l(d, y.props), w.ref = Kl(v, d, y), w.return = v, w) : (w = Ti(y.type, y.key, y.props, null, v.mode, w), w.ref = Kl(v, d, y), w.return = v, w);
  }
  function u(v, d, y, w) {
    return d === null || d.tag !== 4 || d.stateNode.containerInfo !== y.containerInfo || d.stateNode.implementation !== y.implementation ? (d = rs(y, v.mode, w), d.return = v, d) : (d = l(d, y.children || []), d.return = v, d);
  }
  function p(v, d, y, w, C) {
    return d === null || d.tag !== 7 ? (d = Dr(y, v.mode, w, C), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function f(v, d, y) {
    if (typeof d == "string" && d !== "" || typeof d == "number") return d = ns("" + d, v.mode, y), d.return = v, d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case $o:
          return y = Ti(d.type, d.key, d.props, null, v.mode, y), y.ref = Kl(v, null, d), y.return = v, y;
        case tl:
          return d = rs(d, v.mode, y), d.return = v, d;
        case Zn:
          var w = d._init;
          return f(v, w(d._payload), y);
      }
      if (Gl(d) || Rl(d)) return d = Dr(d, v.mode, y, null), d.return = v, d;
      ri(v, d);
    }
    return null;
  }
  function c(v, d, y, w) {
    var C = d !== null ? d.key : null;
    if (typeof y == "string" && y !== "" || typeof y == "number") return C !== null ? null : a(v, d, "" + y, w);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case $o:
          return y.key === C ? s(v, d, y, w) : null;
        case tl:
          return y.key === C ? u(v, d, y, w) : null;
        case Zn:
          return C = y._init, c(
            v,
            d,
            C(y._payload),
            w
          );
      }
      if (Gl(y) || Rl(y)) return C !== null ? null : p(v, d, y, w, null);
      ri(v, y);
    }
    return null;
  }
  function h(v, d, y, w, C) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return v = v.get(y) || null, a(d, v, "" + w, C);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case $o:
          return v = v.get(w.key === null ? y : w.key) || null, s(d, v, w, C);
        case tl:
          return v = v.get(w.key === null ? y : w.key) || null, u(d, v, w, C);
        case Zn:
          var S = w._init;
          return h(v, d, y, S(w._payload), C);
      }
      if (Gl(w) || Rl(w)) return v = v.get(y) || null, p(d, v, w, C, null);
      ri(d, w);
    }
    return null;
  }
  function g(v, d, y, w) {
    for (var C = null, S = null, T = d, _ = d = 0, F = null; T !== null && _ < y.length; _++) {
      T.index > _ ? (F = T, T = null) : F = T.sibling;
      var I = c(v, T, y[_], w);
      if (I === null) {
        T === null && (T = F);
        break;
      }
      e && T && I.alternate === null && t(v, T), d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I, T = F;
    }
    if (_ === y.length) return n(v, T), Fe && _r(v, _), C;
    if (T === null) {
      for (; _ < y.length; _++) T = f(v, y[_], w), T !== null && (d = o(T, d, _), S === null ? C = T : S.sibling = T, S = T);
      return Fe && _r(v, _), C;
    }
    for (T = r(v, T); _ < y.length; _++) F = h(T, v, _, y[_], w), F !== null && (e && F.alternate !== null && T.delete(F.key === null ? _ : F.key), d = o(F, d, _), S === null ? C = F : S.sibling = F, S = F);
    return e && T.forEach(function(k) {
      return t(v, k);
    }), Fe && _r(v, _), C;
  }
  function m(v, d, y, w) {
    var C = Rl(y);
    if (typeof C != "function") throw Error(L(150));
    if (y = C.call(y), y == null) throw Error(L(151));
    for (var S = C = null, T = d, _ = d = 0, F = null, I = y.next(); T !== null && !I.done; _++, I = y.next()) {
      T.index > _ ? (F = T, T = null) : F = T.sibling;
      var k = c(v, T, I.value, w);
      if (k === null) {
        T === null && (T = F);
        break;
      }
      e && T && k.alternate === null && t(v, T), d = o(k, d, _), S === null ? C = k : S.sibling = k, S = k, T = F;
    }
    if (I.done) return n(
      v,
      T
    ), Fe && _r(v, _), C;
    if (T === null) {
      for (; !I.done; _++, I = y.next()) I = f(v, I.value, w), I !== null && (d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I);
      return Fe && _r(v, _), C;
    }
    for (T = r(v, T); !I.done; _++, I = y.next()) I = h(T, v, _, I.value, w), I !== null && (e && I.alternate !== null && T.delete(I.key === null ? _ : I.key), d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I);
    return e && T.forEach(function(P) {
      return t(v, P);
    }), Fe && _r(v, _), C;
  }
  function x(v, d, y, w) {
    if (typeof y == "object" && y !== null && y.type === nl && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case $o:
          e: {
            for (var C = y.key, S = d; S !== null; ) {
              if (S.key === C) {
                if (C = y.type, C === nl) {
                  if (S.tag === 7) {
                    n(v, S.sibling), d = l(S, y.props.children), d.return = v, v = d;
                    break e;
                  }
                } else if (S.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Zn && yf(C) === S.type) {
                  n(v, S.sibling), d = l(S, y.props), d.ref = Kl(v, S, y), d.return = v, v = d;
                  break e;
                }
                n(v, S);
                break;
              } else t(v, S);
              S = S.sibling;
            }
            y.type === nl ? (d = Dr(y.props.children, v.mode, w, y.key), d.return = v, v = d) : (w = Ti(y.type, y.key, y.props, null, v.mode, w), w.ref = Kl(v, d, y), w.return = v, v = w);
          }
          return i(v);
        case tl:
          e: {
            for (S = y.key; d !== null; ) {
              if (d.key === S) if (d.tag === 4 && d.stateNode.containerInfo === y.containerInfo && d.stateNode.implementation === y.implementation) {
                n(v, d.sibling), d = l(d, y.children || []), d.return = v, v = d;
                break e;
              } else {
                n(v, d);
                break;
              }
              else t(v, d);
              d = d.sibling;
            }
            d = rs(y, v.mode, w), d.return = v, v = d;
          }
          return i(v);
        case Zn:
          return S = y._init, x(v, d, S(y._payload), w);
      }
      if (Gl(y)) return g(v, d, y, w);
      if (Rl(y)) return m(v, d, y, w);
      ri(v, y);
    }
    return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, d !== null && d.tag === 6 ? (n(v, d.sibling), d = l(d, y), d.return = v, v = d) : (n(v, d), d = ns(y, v.mode, w), d.return = v, v = d), i(v)) : n(v, d);
  }
  return x;
}
var Cl = Sp(!0), Ep = Sp(!1), Wi = xr(null), Vi = null, cl = null, Bu = null;
function Ru() {
  Bu = cl = Vi = null;
}
function Au(e) {
  var t = Wi.current;
  Ie(Wi), e._currentValue = t;
}
function As(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function yl(e, t) {
  Vi = e, Bu = cl = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pt = !0), e.firstContext = null);
}
function en(e) {
  var t = e._currentValue;
  if (Bu !== e) if (e = { context: e, memoizedValue: t, next: null }, cl === null) {
    if (Vi === null) throw Error(L(308));
    cl = e, Vi.dependencies = { lanes: 0, firstContext: e };
  } else cl = cl.next = e;
  return t;
}
var Fr = null;
function Ou(e) {
  Fr === null ? Fr = [e] : Fr.push(e);
}
function Tp(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Ou(t)) : (n.next = l.next, l.next = n), t.interleaved = n, On(e, r);
}
function On(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var qn = !1;
function ju(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Cp(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Fn(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function cr(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, me & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, On(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Ou(r)) : (t.next = l.next, l.next = t), r.interleaved = t, On(e, n);
}
function yi(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Cu(e, n);
  }
}
function xf(e, t) {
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
function $i(e, t, n, r) {
  var l = e.updateQueue;
  qn = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, a = l.shared.pending;
  if (a !== null) {
    l.shared.pending = null;
    var s = a, u = s.next;
    s.next = null, i === null ? o = u : i.next = u, i = s;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, a = p.lastBaseUpdate, a !== i && (a === null ? p.firstBaseUpdate = u : a.next = u, p.lastBaseUpdate = s));
  }
  if (o !== null) {
    var f = l.baseState;
    i = 0, p = u = s = null, a = o;
    do {
      var c = a.lane, h = a.eventTime;
      if ((r & c) === c) {
        p !== null && (p = p.next = {
          eventTime: h,
          lane: 0,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null
        });
        e: {
          var g = e, m = a;
          switch (c = t, h = n, m.tag) {
            case 1:
              if (g = m.payload, typeof g == "function") {
                f = g.call(h, f, c);
                break e;
              }
              f = g;
              break e;
            case 3:
              g.flags = g.flags & -65537 | 128;
            case 0:
              if (g = m.payload, c = typeof g == "function" ? g.call(h, f, c) : g, c == null) break e;
              f = Re({}, f, c);
              break e;
            case 2:
              qn = !0;
          }
        }
        a.callback !== null && a.lane !== 0 && (e.flags |= 64, c = l.effects, c === null ? l.effects = [a] : c.push(a));
      } else h = { eventTime: h, lane: c, tag: a.tag, payload: a.payload, callback: a.callback, next: null }, p === null ? (u = p = h, s = f) : p = p.next = h, i |= c;
      if (a = a.next, a === null) {
        if (a = l.shared.pending, a === null) break;
        c = a, a = c.next, c.next = null, l.lastBaseUpdate = c, l.shared.pending = null;
      }
    } while (!0);
    if (p === null && (s = f), l.baseState = s, l.firstBaseUpdate = u, l.lastBaseUpdate = p, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    Hr |= i, e.lanes = i, e.memoizedState = f;
  }
}
function wf(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(L(191, l));
      l.call(r);
    }
  }
}
var Ao = {}, kn = xr(Ao), ko = xr(Ao), So = xr(Ao);
function Nr(e) {
  if (e === Ao) throw Error(L(174));
  return e;
}
function Hu(e, t) {
  switch (Te(So, t), Te(ko, e), Te(kn, Ao), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ys(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ys(t, e);
  }
  Ie(kn), Te(kn, t);
}
function _l() {
  Ie(kn), Ie(ko), Ie(So);
}
function _p(e) {
  Nr(So.current);
  var t = Nr(kn.current), n = ys(t, e.type);
  t !== n && (Te(ko, e), Te(kn, n));
}
function Ku(e) {
  ko.current === e && (Ie(kn), Ie(ko));
}
var De = xr(0);
function Qi(e) {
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
var Xa = [];
function Uu() {
  for (var e = 0; e < Xa.length; e++) Xa[e]._workInProgressVersionPrimary = null;
  Xa.length = 0;
}
var xi = Kn.ReactCurrentDispatcher, Ja = Kn.ReactCurrentBatchConfig, jr = 0, Be = null, Ze = null, et = null, Yi = !1, lo = !1, Eo = 0, av = 0;
function ut() {
  throw Error(L(321));
}
function Wu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
  return !0;
}
function Vu(e, t, n, r, l, o) {
  if (jr = o, Be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, xi.current = e === null || e.memoizedState === null ? fv : dv, e = n(r, l), lo) {
    o = 0;
    do {
      if (lo = !1, Eo = 0, 25 <= o) throw Error(L(301));
      o += 1, et = Ze = null, t.updateQueue = null, xi.current = pv, e = n(r, l);
    } while (lo);
  }
  if (xi.current = Gi, t = Ze !== null && Ze.next !== null, jr = 0, et = Ze = Be = null, Yi = !1, t) throw Error(L(300));
  return e;
}
function $u() {
  var e = Eo !== 0;
  return Eo = 0, e;
}
function mn() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return et === null ? Be.memoizedState = et = e : et = et.next = e, et;
}
function tn() {
  if (Ze === null) {
    var e = Be.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Ze.next;
  var t = et === null ? Be.memoizedState : et.next;
  if (t !== null) et = t, Ze = e;
  else {
    if (e === null) throw Error(L(310));
    Ze = e, e = { memoizedState: Ze.memoizedState, baseState: Ze.baseState, baseQueue: Ze.baseQueue, queue: Ze.queue, next: null }, et === null ? Be.memoizedState = et = e : et = et.next = e;
  }
  return et;
}
function To(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Za(e) {
  var t = tn(), n = t.queue;
  if (n === null) throw Error(L(311));
  n.lastRenderedReducer = e;
  var r = Ze, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var a = i = null, s = null, u = o;
    do {
      var p = u.lane;
      if ((jr & p) === p) s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var f = {
          lane: p,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        s === null ? (a = s = f, i = r) : s = s.next = f, Be.lanes |= p, Hr |= p;
      }
      u = u.next;
    } while (u !== null && u !== o);
    s === null ? i = r : s.next = a, fn(r, t.memoizedState) || (Pt = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, Be.lanes |= o, Hr |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function qa(e) {
  var t = tn(), n = t.queue;
  if (n === null) throw Error(L(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    fn(o, t.memoizedState) || (Pt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Mp() {
}
function Ip(e, t) {
  var n = Be, r = tn(), l = t(), o = !fn(r.memoizedState, l);
  if (o && (r.memoizedState = l, Pt = !0), r = r.queue, Qu(Fp.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || et !== null && et.memoizedState.tag & 1) {
    if (n.flags |= 2048, Co(9, bp.bind(null, n, r, l, t), void 0, null), tt === null) throw Error(L(349));
    jr & 30 || Pp(n, t, l);
  }
  return l;
}
function Pp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function bp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Np(t) && zp(e);
}
function Fp(e, t, n) {
  return n(function() {
    Np(t) && zp(e);
  });
}
function Np(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !fn(e, n);
  } catch {
    return !0;
  }
}
function zp(e) {
  var t = On(e, 1);
  t !== null && cn(t, e, 1, -1);
}
function kf(e) {
  var t = mn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: To, lastRenderedState: e }, t.queue = e, e = e.dispatch = cv.bind(null, Be, e), [t.memoizedState, e];
}
function Co(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Lp() {
  return tn().memoizedState;
}
function wi(e, t, n, r) {
  var l = mn();
  Be.flags |= e, l.memoizedState = Co(1 | t, n, void 0, r === void 0 ? null : r);
}
function ha(e, t, n, r) {
  var l = tn();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (Ze !== null) {
    var i = Ze.memoizedState;
    if (o = i.destroy, r !== null && Wu(r, i.deps)) {
      l.memoizedState = Co(t, n, o, r);
      return;
    }
  }
  Be.flags |= e, l.memoizedState = Co(1 | t, n, o, r);
}
function Sf(e, t) {
  return wi(8390656, 8, e, t);
}
function Qu(e, t) {
  return ha(2048, 8, e, t);
}
function Dp(e, t) {
  return ha(4, 2, e, t);
}
function Bp(e, t) {
  return ha(4, 4, e, t);
}
function Rp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Ap(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ha(4, 4, Rp.bind(null, t, e), n);
}
function Yu() {
}
function Op(e, t) {
  var n = tn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Wu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function jp(e, t) {
  var n = tn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Wu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Hp(e, t, n) {
  return jr & 21 ? (fn(n, t) || (n = $d(), Be.lanes |= n, Hr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pt = !0), e.memoizedState = n);
}
function sv(e, t) {
  var n = ye;
  ye = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ja.transition;
  Ja.transition = {};
  try {
    e(!1), t();
  } finally {
    ye = n, Ja.transition = r;
  }
}
function Kp() {
  return tn().memoizedState;
}
function uv(e, t, n) {
  var r = dr(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Up(e)) Wp(t, n);
  else if (n = Tp(e, t, n, r), n !== null) {
    var l = kt();
    cn(n, e, r, l), Vp(n, t, r);
  }
}
function cv(e, t, n) {
  var r = dr(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Up(e)) Wp(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, a = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = a, fn(a, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, Ou(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Tp(e, t, l, r), n !== null && (l = kt(), cn(n, e, r, l), Vp(n, t, r));
  }
}
function Up(e) {
  var t = e.alternate;
  return e === Be || t !== null && t === Be;
}
function Wp(e, t) {
  lo = Yi = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Vp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Cu(e, n);
  }
}
var Gi = { readContext: en, useCallback: ut, useContext: ut, useEffect: ut, useImperativeHandle: ut, useInsertionEffect: ut, useLayoutEffect: ut, useMemo: ut, useReducer: ut, useRef: ut, useState: ut, useDebugValue: ut, useDeferredValue: ut, useTransition: ut, useMutableSource: ut, useSyncExternalStore: ut, useId: ut, unstable_isNewReconciler: !1 }, fv = { readContext: en, useCallback: function(e, t) {
  return mn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: en, useEffect: Sf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, wi(
    4194308,
    4,
    Rp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return wi(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return wi(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = mn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = mn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = uv.bind(null, Be, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = mn();
  return e = { current: e }, t.memoizedState = e;
}, useState: kf, useDebugValue: Yu, useDeferredValue: function(e) {
  return mn().memoizedState = e;
}, useTransition: function() {
  var e = kf(!1), t = e[0];
  return e = sv.bind(null, e[1]), mn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Be, l = mn();
  if (Fe) {
    if (n === void 0) throw Error(L(407));
    n = n();
  } else {
    if (n = t(), tt === null) throw Error(L(349));
    jr & 30 || Pp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Sf(Fp.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Co(9, bp.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = mn(), t = tt.identifierPrefix;
  if (Fe) {
    var n = Mn, r = _n;
    n = (r & ~(1 << 32 - un(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Eo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = av++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, dv = {
  readContext: en,
  useCallback: Op,
  useContext: en,
  useEffect: Qu,
  useImperativeHandle: Ap,
  useInsertionEffect: Dp,
  useLayoutEffect: Bp,
  useMemo: jp,
  useReducer: Za,
  useRef: Lp,
  useState: function() {
    return Za(To);
  },
  useDebugValue: Yu,
  useDeferredValue: function(e) {
    var t = tn();
    return Hp(t, Ze.memoizedState, e);
  },
  useTransition: function() {
    var e = Za(To)[0], t = tn().memoizedState;
    return [e, t];
  },
  useMutableSource: Mp,
  useSyncExternalStore: Ip,
  useId: Kp,
  unstable_isNewReconciler: !1
}, pv = { readContext: en, useCallback: Op, useContext: en, useEffect: Qu, useImperativeHandle: Ap, useInsertionEffect: Dp, useLayoutEffect: Bp, useMemo: jp, useReducer: qa, useRef: Lp, useState: function() {
  return qa(To);
}, useDebugValue: Yu, useDeferredValue: function(e) {
  var t = tn();
  return Ze === null ? t.memoizedState = e : Hp(t, Ze.memoizedState, e);
}, useTransition: function() {
  var e = qa(To)[0], t = tn().memoizedState;
  return [e, t];
}, useMutableSource: Mp, useSyncExternalStore: Ip, useId: Kp, unstable_isNewReconciler: !1 };
function on(e, t) {
  if (e && e.defaultProps) {
    t = Re({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Os(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Re({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ma = { isMounted: function(e) {
  return (e = e._reactInternals) ? $r(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = kt(), l = dr(e), o = Fn(r, l);
  o.payload = t, n != null && (o.callback = n), t = cr(e, o, l), t !== null && (cn(t, e, l, r), yi(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = kt(), l = dr(e), o = Fn(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = cr(e, o, l), t !== null && (cn(t, e, l, r), yi(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = kt(), r = dr(e), l = Fn(n, r);
  l.tag = 2, t != null && (l.callback = t), t = cr(e, l, r), t !== null && (cn(t, e, r, n), yi(t, e, r));
} };
function Ef(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !go(n, r) || !go(l, o) : !0;
}
function $p(e, t, n) {
  var r = !1, l = mr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = en(o) : (l = Ft(t) ? Ar : ht.current, r = t.contextTypes, o = (r = r != null) ? El(e, l) : mr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ma, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Tf(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ma.enqueueReplaceState(t, t.state, null);
}
function js(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, ju(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = en(o) : (o = Ft(t) ? Ar : ht.current, l.context = El(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Os(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ma.enqueueReplaceState(l, l.state, null), $i(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Ml(e, t) {
  try {
    var n = "", r = t;
    do
      n += H0(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function es(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Hs(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var hv = typeof WeakMap == "function" ? WeakMap : Map;
function Qp(e, t, n) {
  n = Fn(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ji || (Ji = !0, Js = r), Hs(e, t);
  }, n;
}
function Yp(e, t, n) {
  n = Fn(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Hs(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Hs(e, t), typeof r != "function" && (fr === null ? fr = /* @__PURE__ */ new Set([this]) : fr.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Cf(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new hv();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Iv.bind(null, e, t, n), t.then(e, e));
}
function _f(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Mf(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Fn(-1, 1), t.tag = 2, cr(n, t, 1))), n.lanes |= 1), e);
}
var mv = Kn.ReactCurrentOwner, Pt = !1;
function xt(e, t, n, r) {
  t.child = e === null ? Ep(t, null, n, r) : Cl(t, e.child, n, r);
}
function If(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return yl(t, l), r = Vu(e, t, n, r, o, l), n = $u(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jn(e, t, l)) : (Fe && n && zu(t), t.flags |= 1, xt(e, t, r, l), t.child);
}
function Pf(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !nc(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Gp(e, t, o, r, l)) : (e = Ti(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : go, n(i, r) && e.ref === t.ref) return jn(e, t, l);
  }
  return t.flags |= 1, e = pr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Gp(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (go(o, r) && e.ref === t.ref) if (Pt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Pt = !0);
    else return t.lanes = e.lanes, jn(e, t, l);
  }
  return Ks(e, t, n, r, l);
}
function Xp(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Te(dl, Dt), Dt |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Te(dl, Dt), Dt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Te(dl, Dt), Dt |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Te(dl, Dt), Dt |= r;
  return xt(e, t, l, n), t.child;
}
function Jp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Ks(e, t, n, r, l) {
  var o = Ft(n) ? Ar : ht.current;
  return o = El(t, o), yl(t, l), n = Vu(e, t, n, r, o, l), r = $u(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jn(e, t, l)) : (Fe && r && zu(t), t.flags |= 1, xt(e, t, n, l), t.child);
}
function bf(e, t, n, r, l) {
  if (Ft(n)) {
    var o = !0;
    Hi(t);
  } else o = !1;
  if (yl(t, l), t.stateNode === null) ki(e, t), $p(t, n, r), js(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, a = t.memoizedProps;
    i.props = a;
    var s = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = en(u) : (u = Ft(n) ? Ar : ht.current, u = El(t, u));
    var p = n.getDerivedStateFromProps, f = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    f || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== r || s !== u) && Tf(t, i, r, u), qn = !1;
    var c = t.memoizedState;
    i.state = c, $i(t, r, i, l), s = t.memoizedState, a !== r || c !== s || bt.current || qn ? (typeof p == "function" && (Os(t, n, p, r), s = t.memoizedState), (a = qn || Ef(t, n, a, r, c, s, u)) ? (f || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = u, r = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Cp(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : on(t.type, a), i.props = u, f = t.pendingProps, c = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = en(s) : (s = Ft(n) ? Ar : ht.current, s = El(t, s));
    var h = n.getDerivedStateFromProps;
    (p = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== f || c !== s) && Tf(t, i, r, s), qn = !1, c = t.memoizedState, i.state = c, $i(t, r, i, l);
    var g = t.memoizedState;
    a !== f || c !== g || bt.current || qn ? (typeof h == "function" && (Os(t, n, h, r), g = t.memoizedState), (u = qn || Ef(t, n, u, r, c, g, s) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, g, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, g, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = g), i.props = r, i.state = g, i.context = s, r = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Us(e, t, n, r, o, l);
}
function Us(e, t, n, r, l, o) {
  Jp(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && mf(t, n, !1), jn(e, t, o);
  r = t.stateNode, mv.current = t;
  var a = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Cl(t, e.child, null, o), t.child = Cl(t, null, a, o)) : xt(e, t, a, o), t.memoizedState = r.state, l && mf(t, n, !0), t.child;
}
function Zp(e) {
  var t = e.stateNode;
  t.pendingContext ? hf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && hf(e, t.context, !1), Hu(e, t.containerInfo);
}
function Ff(e, t, n, r, l) {
  return Tl(), Du(l), t.flags |= 256, xt(e, t, n, r), t.child;
}
var Ws = { dehydrated: null, treeContext: null, retryLane: 0 };
function Vs(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function qp(e, t, n) {
  var r = t.pendingProps, l = De.current, o = !1, i = (t.flags & 128) !== 0, a;
  if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Te(De, l & 1), e === null)
    return Rs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = ya(i, r, 0, null), e = Dr(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Vs(n), t.memoizedState = Ws, e) : Gu(t, i));
  if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return vv(e, t, i, r, a, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, a = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = pr(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), a !== null ? o = pr(a, o) : (o = Dr(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Vs(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Ws, r;
  }
  return o = e.child, e = o.sibling, r = pr(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Gu(e, t) {
  return t = ya({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function li(e, t, n, r) {
  return r !== null && Du(r), Cl(t, e.child, null, n), e = Gu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function vv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = es(Error(L(422))), li(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = ya({ mode: "visible", children: r.children }, l, 0, null), o = Dr(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Cl(t, e.child, null, i), t.child.memoizedState = Vs(i), t.memoizedState = Ws, o);
  if (!(t.mode & 1)) return li(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
    return r = a, o = Error(L(419)), r = es(o, r, void 0), li(e, t, i, r);
  }
  if (a = (i & e.childLanes) !== 0, Pt || a) {
    if (r = tt, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, On(e, l), cn(r, e, l, -1));
    }
    return tc(), r = es(Error(L(421))), li(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Pv.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Ot = ur(l.nextSibling), jt = t, Fe = !0, sn = null, e !== null && (Gt[Xt++] = _n, Gt[Xt++] = Mn, Gt[Xt++] = Or, _n = e.id, Mn = e.overflow, Or = t), t = Gu(t, r.children), t.flags |= 4096, t);
}
function Nf(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), As(e.return, t, n);
}
function ts(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function eh(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (xt(e, t, r.children, n), r = De.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Nf(e, n, t);
      else if (e.tag === 19) Nf(e, n, t);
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
  if (Te(De, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Qi(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ts(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Qi(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      ts(t, !0, n, null, o);
      break;
    case "together":
      ts(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function ki(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function jn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Hr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(L(153));
  if (t.child !== null) {
    for (e = t.child, n = pr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = pr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function gv(e, t, n) {
  switch (t.tag) {
    case 3:
      Zp(t), Tl();
      break;
    case 5:
      _p(t);
      break;
    case 1:
      Ft(t.type) && Hi(t);
      break;
    case 4:
      Hu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Te(Wi, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Te(De, De.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? qp(e, t, n) : (Te(De, De.current & 1), e = jn(e, t, n), e !== null ? e.sibling : null);
      Te(De, De.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return eh(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Te(De, De.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Xp(e, t, n);
  }
  return jn(e, t, n);
}
var th, $s, nh, rh;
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
$s = function() {
};
nh = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Nr(kn.current);
    var o = null;
    switch (n) {
      case "input":
        l = hs(e, l), r = hs(e, r), o = [];
        break;
      case "select":
        l = Re({}, l, { value: void 0 }), r = Re({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = gs(e, l), r = gs(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Oi);
    }
    xs(n, r);
    var i;
    n = null;
    for (u in l) if (!r.hasOwnProperty(u) && l.hasOwnProperty(u) && l[u] != null) if (u === "style") {
      var a = l[u];
      for (i in a) a.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (uo.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var s = r[u];
      if (a = l != null ? l[u] : void 0, r.hasOwnProperty(u) && s !== a && (s != null || a != null)) if (u === "style") if (a) {
        for (i in a) !a.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && a[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        u,
        n
      )), n = s;
      else u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, a = a ? a.__html : void 0, s != null && a !== s && (o = o || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (uo.hasOwnProperty(u) ? (s != null && u === "onScroll" && Me("scroll", e), o || a === s || (o = [])) : (o = o || []).push(u, s));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
rh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Ul(e, t) {
  if (!Fe) switch (e.tailMode) {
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
function ct(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function yv(e, t, n) {
  var r = t.pendingProps;
  switch (Lu(t), t.tag) {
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
      return ct(t), null;
    case 1:
      return Ft(t.type) && ji(), ct(t), null;
    case 3:
      return r = t.stateNode, _l(), Ie(bt), Ie(ht), Uu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ni(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, sn !== null && (eu(sn), sn = null))), $s(e, t), ct(t), null;
    case 5:
      Ku(t);
      var l = Nr(So.current);
      if (n = t.type, e !== null && t.stateNode != null) nh(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(L(166));
          return ct(t), null;
        }
        if (e = Nr(kn.current), ni(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[gn] = t, r[wo] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              Me("cancel", r), Me("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              Me("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Jl.length; l++) Me(Jl[l], r);
              break;
            case "source":
              Me("error", r);
              break;
            case "img":
            case "image":
            case "link":
              Me(
                "error",
                r
              ), Me("load", r);
              break;
            case "details":
              Me("toggle", r);
              break;
            case "input":
              jc(r, o), Me("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, Me("invalid", r);
              break;
            case "textarea":
              Kc(r, o), Me("invalid", r);
          }
          xs(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var a = o[i];
            i === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && ti(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && ti(
              r.textContent,
              a,
              e
            ), l = ["children", "" + a]) : uo.hasOwnProperty(i) && a != null && i === "onScroll" && Me("scroll", r);
          }
          switch (n) {
            case "input":
              Qo(r), Hc(r, o, !0);
              break;
            case "textarea":
              Qo(r), Uc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Oi);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Fd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[gn] = t, e[wo] = r, th(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = ws(n, r), n) {
              case "dialog":
                Me("cancel", e), Me("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                Me("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < Jl.length; l++) Me(Jl[l], e);
                l = r;
                break;
              case "source":
                Me("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                Me(
                  "error",
                  e
                ), Me("load", e), l = r;
                break;
              case "details":
                Me("toggle", e), l = r;
                break;
              case "input":
                jc(e, r), l = hs(e, r), Me("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = Re({}, r, { value: void 0 }), Me("invalid", e);
                break;
              case "textarea":
                Kc(e, r), l = gs(e, r), Me("invalid", e);
                break;
              default:
                l = r;
            }
            xs(n, l), a = l;
            for (o in a) if (a.hasOwnProperty(o)) {
              var s = a[o];
              o === "style" ? Ld(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Nd(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && co(e, s) : typeof s == "number" && co(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (uo.hasOwnProperty(o) ? s != null && o === "onScroll" && Me("scroll", e) : s != null && xu(e, o, s, i));
            }
            switch (n) {
              case "input":
                Qo(e), Hc(e, r, !1);
                break;
              case "textarea":
                Qo(e), Uc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + hr(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? hl(e, !!r.multiple, o, !1) : r.defaultValue != null && hl(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Oi);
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
      return ct(t), null;
    case 6:
      if (e && t.stateNode != null) rh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(L(166));
        if (n = Nr(So.current), Nr(kn.current), ni(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[gn] = t, (o = r.nodeValue !== n) && (e = jt, e !== null)) switch (e.tag) {
            case 3:
              ti(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && ti(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[gn] = t, t.stateNode = r;
      }
      return ct(t), null;
    case 13:
      if (Ie(De), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (Fe && Ot !== null && t.mode & 1 && !(t.flags & 128)) kp(), Tl(), t.flags |= 98560, o = !1;
        else if (o = ni(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(L(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(L(317));
            o[gn] = t;
          } else Tl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ct(t), o = !1;
        } else sn !== null && (eu(sn), sn = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || De.current & 1 ? qe === 0 && (qe = 3) : tc())), t.updateQueue !== null && (t.flags |= 4), ct(t), null);
    case 4:
      return _l(), $s(e, t), e === null && yo(t.stateNode.containerInfo), ct(t), null;
    case 10:
      return Au(t.type._context), ct(t), null;
    case 17:
      return Ft(t.type) && ji(), ct(t), null;
    case 19:
      if (Ie(De), o = t.memoizedState, o === null) return ct(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Ul(o, !1);
      else {
        if (qe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Qi(e), i !== null) {
            for (t.flags |= 128, Ul(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Te(De, De.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && Ve() > Il && (t.flags |= 128, r = !0, Ul(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Qi(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ul(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !Fe) return ct(t), null;
        } else 2 * Ve() - o.renderingStartTime > Il && n !== 1073741824 && (t.flags |= 128, r = !0, Ul(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ve(), t.sibling = null, n = De.current, Te(De, r ? n & 1 | 2 : n & 1), t) : (ct(t), null);
    case 22:
    case 23:
      return ec(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Dt & 1073741824 && (ct(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ct(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(L(156, t.tag));
}
function xv(e, t) {
  switch (Lu(t), t.tag) {
    case 1:
      return Ft(t.type) && ji(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return _l(), Ie(bt), Ie(ht), Uu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Ku(t), null;
    case 13:
      if (Ie(De), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(L(340));
        Tl();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return Ie(De), null;
    case 4:
      return _l(), null;
    case 10:
      return Au(t.type._context), null;
    case 22:
    case 23:
      return ec(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var oi = !1, dt = !1, wv = typeof WeakSet == "function" ? WeakSet : Set, O = null;
function fl(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    Ke(e, t, r);
  }
  else n.current = null;
}
function Qs(e, t, n) {
  try {
    n();
  } catch (r) {
    Ke(e, t, r);
  }
}
var zf = !1;
function kv(e, t) {
  if (bs = Bi, e = sp(), Nu(e)) {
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
        var i = 0, a = -1, s = -1, u = 0, p = 0, f = e, c = null;
        t: for (; ; ) {
          for (var h; f !== n || l !== 0 && f.nodeType !== 3 || (a = i + l), f !== o || r !== 0 && f.nodeType !== 3 || (s = i + r), f.nodeType === 3 && (i += f.nodeValue.length), (h = f.firstChild) !== null; )
            c = f, f = h;
          for (; ; ) {
            if (f === e) break t;
            if (c === n && ++u === l && (a = i), c === o && ++p === r && (s = i), (h = f.nextSibling) !== null) break;
            f = c, c = f.parentNode;
          }
          f = h;
        }
        n = a === -1 || s === -1 ? null : { start: a, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Fs = { focusedElem: e, selectionRange: n }, Bi = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
  else for (; O !== null; ) {
    t = O;
    try {
      var g = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (g !== null) {
            var m = g.memoizedProps, x = g.memoizedState, v = t.stateNode, d = v.getSnapshotBeforeUpdate(t.elementType === t.type ? m : on(t.type, m), x);
            v.__reactInternalSnapshotBeforeUpdate = d;
          }
          break;
        case 3:
          var y = t.stateNode.containerInfo;
          y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(L(163));
      }
    } catch (w) {
      Ke(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, O = e;
      break;
    }
    O = t.return;
  }
  return g = zf, zf = !1, g;
}
function oo(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Qs(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function va(e, t) {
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
function Ys(e) {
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
  t !== null && (e.alternate = null, lh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[gn], delete t[wo], delete t[Ls], delete t[rv], delete t[lv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function oh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Lf(e) {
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
function Gs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Oi));
  else if (r !== 4 && (e = e.child, e !== null)) for (Gs(e, t, n), e = e.sibling; e !== null; ) Gs(e, t, n), e = e.sibling;
}
function Xs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Xs(e, t, n), e = e.sibling; e !== null; ) Xs(e, t, n), e = e.sibling;
}
var lt = null, an = !1;
function Gn(e, t, n) {
  for (n = n.child; n !== null; ) ih(e, t, n), n = n.sibling;
}
function ih(e, t, n) {
  if (wn && typeof wn.onCommitFiberUnmount == "function") try {
    wn.onCommitFiberUnmount(sa, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      dt || fl(n, t);
    case 6:
      var r = lt, l = an;
      lt = null, Gn(e, t, n), lt = r, an = l, lt !== null && (an ? (e = lt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : lt.removeChild(n.stateNode));
      break;
    case 18:
      lt !== null && (an ? (e = lt, n = n.stateNode, e.nodeType === 8 ? Ya(e.parentNode, n) : e.nodeType === 1 && Ya(e, n), mo(e)) : Ya(lt, n.stateNode));
      break;
    case 4:
      r = lt, l = an, lt = n.stateNode.containerInfo, an = !0, Gn(e, t, n), lt = r, an = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Qs(n, t, i), l = l.next;
        } while (l !== r);
      }
      Gn(e, t, n);
      break;
    case 1:
      if (!dt && (fl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (a) {
        Ke(n, t, a);
      }
      Gn(e, t, n);
      break;
    case 21:
      Gn(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (dt = (r = dt) || n.memoizedState !== null, Gn(e, t, n), dt = r) : Gn(e, t, n);
      break;
    default:
      Gn(e, t, n);
  }
}
function Df(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new wv()), t.forEach(function(r) {
      var l = bv.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function ln(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, a = i;
      e: for (; a !== null; ) {
        switch (a.tag) {
          case 5:
            lt = a.stateNode, an = !1;
            break e;
          case 3:
            lt = a.stateNode.containerInfo, an = !0;
            break e;
          case 4:
            lt = a.stateNode.containerInfo, an = !0;
            break e;
        }
        a = a.return;
      }
      if (lt === null) throw Error(L(160));
      ih(o, i, l), lt = null, an = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (u) {
      Ke(l, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) ah(t, e), t = t.sibling;
}
function ah(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ln(t, e), hn(e), r & 4) {
        try {
          oo(3, e, e.return), va(3, e);
        } catch (m) {
          Ke(e, e.return, m);
        }
        try {
          oo(5, e, e.return);
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      break;
    case 1:
      ln(t, e), hn(e), r & 512 && n !== null && fl(n, n.return);
      break;
    case 5:
      if (ln(t, e), hn(e), r & 512 && n !== null && fl(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          co(l, "");
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, a = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          a === "input" && o.type === "radio" && o.name != null && Pd(l, o), ws(a, i);
          var u = ws(a, o);
          for (i = 0; i < s.length; i += 2) {
            var p = s[i], f = s[i + 1];
            p === "style" ? Ld(l, f) : p === "dangerouslySetInnerHTML" ? Nd(l, f) : p === "children" ? co(l, f) : xu(l, p, f, u);
          }
          switch (a) {
            case "input":
              ms(l, o);
              break;
            case "textarea":
              bd(l, o);
              break;
            case "select":
              var c = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var h = o.value;
              h != null ? hl(l, !!o.multiple, h, !1) : c !== !!o.multiple && (o.defaultValue != null ? hl(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : hl(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[wo] = o;
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      break;
    case 6:
      if (ln(t, e), hn(e), r & 4) {
        if (e.stateNode === null) throw Error(L(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      break;
    case 3:
      if (ln(t, e), hn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        mo(t.containerInfo);
      } catch (m) {
        Ke(e, e.return, m);
      }
      break;
    case 4:
      ln(t, e), hn(e);
      break;
    case 13:
      ln(t, e), hn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (Zu = Ve())), r & 4 && Df(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (u = dt) || p, ln(t, e), dt = u) : ln(t, e), hn(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !p && e.mode & 1) for (O = e, p = e.child; p !== null; ) {
          for (f = O = p; O !== null; ) {
            switch (c = O, h = c.child, c.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                oo(4, c, c.return);
                break;
              case 1:
                fl(c, c.return);
                var g = c.stateNode;
                if (typeof g.componentWillUnmount == "function") {
                  r = c, n = c.return;
                  try {
                    t = r, g.props = t.memoizedProps, g.state = t.memoizedState, g.componentWillUnmount();
                  } catch (m) {
                    Ke(r, n, m);
                  }
                }
                break;
              case 5:
                fl(c, c.return);
                break;
              case 22:
                if (c.memoizedState !== null) {
                  Rf(f);
                  continue;
                }
            }
            h !== null ? (h.return = c, O = h) : Rf(f);
          }
          p = p.sibling;
        }
        e: for (p = null, f = e; ; ) {
          if (f.tag === 5) {
            if (p === null) {
              p = f;
              try {
                l = f.stateNode, u ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = f.stateNode, s = f.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, a.style.display = zd("display", i));
              } catch (m) {
                Ke(e, e.return, m);
              }
            }
          } else if (f.tag === 6) {
            if (p === null) try {
              f.stateNode.nodeValue = u ? "" : f.memoizedProps;
            } catch (m) {
              Ke(e, e.return, m);
            }
          } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
            f.child.return = f, f = f.child;
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            p === f && (p = null), f = f.return;
          }
          p === f && (p = null), f.sibling.return = f.return, f = f.sibling;
        }
      }
      break;
    case 19:
      ln(t, e), hn(e), r & 4 && Df(e);
      break;
    case 21:
      break;
    default:
      ln(
        t,
        e
      ), hn(e);
  }
}
function hn(e) {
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
        throw Error(L(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (co(l, ""), r.flags &= -33);
          var o = Lf(e);
          Xs(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, a = Lf(e);
          Gs(e, a, i);
          break;
        default:
          throw Error(L(161));
      }
    } catch (s) {
      Ke(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Sv(e, t, n) {
  O = e, sh(e);
}
function sh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || oi;
      if (!i) {
        var a = l.alternate, s = a !== null && a.memoizedState !== null || dt;
        a = oi;
        var u = dt;
        if (oi = i, (dt = s) && !u) for (O = l; O !== null; ) i = O, s = i.child, i.tag === 22 && i.memoizedState !== null ? Af(l) : s !== null ? (s.return = i, O = s) : Af(l);
        for (; o !== null; ) O = o, sh(o), o = o.sibling;
        O = l, oi = a, dt = u;
      }
      Bf(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, O = o) : Bf(e);
  }
}
function Bf(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            dt || va(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : on(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && wf(t, o, r);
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
              wf(t, i, n);
            }
            break;
          case 5:
            var a = t.stateNode;
            if (n === null && t.flags & 4) {
              n = a;
              var s = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s.autoFocus && n.focus();
                  break;
                case "img":
                  s.src && (n.src = s.src);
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
              var u = t.alternate;
              if (u !== null) {
                var p = u.memoizedState;
                if (p !== null) {
                  var f = p.dehydrated;
                  f !== null && mo(f);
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
            throw Error(L(163));
        }
        dt || t.flags & 512 && Ys(t);
      } catch (c) {
        Ke(t, t.return, c);
      }
    }
    if (t === e) {
      O = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, O = n;
      break;
    }
    O = t.return;
  }
}
function Rf(e) {
  for (; O !== null; ) {
    var t = O;
    if (t === e) {
      O = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, O = n;
      break;
    }
    O = t.return;
  }
}
function Af(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            va(4, t);
          } catch (s) {
            Ke(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              Ke(t, l, s);
            }
          }
          var o = t.return;
          try {
            Ys(t);
          } catch (s) {
            Ke(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Ys(t);
          } catch (s) {
            Ke(t, i, s);
          }
      }
    } catch (s) {
      Ke(t, t.return, s);
    }
    if (t === e) {
      O = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      a.return = t.return, O = a;
      break;
    }
    O = t.return;
  }
}
var Ev = Math.ceil, Xi = Kn.ReactCurrentDispatcher, Xu = Kn.ReactCurrentOwner, qt = Kn.ReactCurrentBatchConfig, me = 0, tt = null, Xe = null, ot = 0, Dt = 0, dl = xr(0), qe = 0, _o = null, Hr = 0, ga = 0, Ju = 0, io = null, Mt = null, Zu = 0, Il = 1 / 0, En = null, Ji = !1, Js = null, fr = null, ii = !1, lr = null, Zi = 0, ao = 0, Zs = null, Si = -1, Ei = 0;
function kt() {
  return me & 6 ? Ve() : Si !== -1 ? Si : Si = Ve();
}
function dr(e) {
  return e.mode & 1 ? me & 2 && ot !== 0 ? ot & -ot : iv.transition !== null ? (Ei === 0 && (Ei = $d()), Ei) : (e = ye, e !== 0 || (e = window.event, e = e === void 0 ? 16 : qd(e.type)), e) : 1;
}
function cn(e, t, n, r) {
  if (50 < ao) throw ao = 0, Zs = null, Error(L(185));
  Do(e, n, r), (!(me & 2) || e !== tt) && (e === tt && (!(me & 2) && (ga |= n), qe === 4 && nr(e, ot)), Nt(e, r), n === 1 && me === 0 && !(t.mode & 1) && (Il = Ve() + 500, pa && wr()));
}
function Nt(e, t) {
  var n = e.callbackNode;
  im(e, t);
  var r = Di(e, e === tt ? ot : 0);
  if (r === 0) n !== null && $c(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && $c(n), t === 1) e.tag === 0 ? ov(Of.bind(null, e)) : yp(Of.bind(null, e)), tv(function() {
      !(me & 6) && wr();
    }), n = null;
    else {
      switch (Qd(r)) {
        case 1:
          n = Tu;
          break;
        case 4:
          n = Wd;
          break;
        case 16:
          n = Li;
          break;
        case 536870912:
          n = Vd;
          break;
        default:
          n = Li;
      }
      n = vh(n, uh.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function uh(e, t) {
  if (Si = -1, Ei = 0, me & 6) throw Error(L(327));
  var n = e.callbackNode;
  if (xl() && e.callbackNode !== n) return null;
  var r = Di(e, e === tt ? ot : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = qi(e, r);
  else {
    t = r;
    var l = me;
    me |= 2;
    var o = fh();
    (tt !== e || ot !== t) && (En = null, Il = Ve() + 500, Lr(e, t));
    do
      try {
        _v();
        break;
      } catch (a) {
        ch(e, a);
      }
    while (!0);
    Ru(), Xi.current = o, me = l, Xe !== null ? t = 0 : (tt = null, ot = 0, t = qe);
  }
  if (t !== 0) {
    if (t === 2 && (l = Cs(e), l !== 0 && (r = l, t = qs(e, l))), t === 1) throw n = _o, Lr(e, 0), nr(e, r), Nt(e, Ve()), n;
    if (t === 6) nr(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Tv(l) && (t = qi(e, r), t === 2 && (o = Cs(e), o !== 0 && (r = o, t = qs(e, o))), t === 1)) throw n = _o, Lr(e, 0), nr(e, r), Nt(e, Ve()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(L(345));
        case 2:
          Mr(e, Mt, En);
          break;
        case 3:
          if (nr(e, r), (r & 130023424) === r && (t = Zu + 500 - Ve(), 10 < t)) {
            if (Di(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              kt(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = zs(Mr.bind(null, e, Mt, En), t);
            break;
          }
          Mr(e, Mt, En);
          break;
        case 4:
          if (nr(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - un(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = Ve() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ev(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = zs(Mr.bind(null, e, Mt, En), r);
            break;
          }
          Mr(e, Mt, En);
          break;
        case 5:
          Mr(e, Mt, En);
          break;
        default:
          throw Error(L(329));
      }
    }
  }
  return Nt(e, Ve()), e.callbackNode === n ? uh.bind(null, e) : null;
}
function qs(e, t) {
  var n = io;
  return e.current.memoizedState.isDehydrated && (Lr(e, t).flags |= 256), e = qi(e, t), e !== 2 && (t = Mt, Mt = n, t !== null && eu(t)), e;
}
function eu(e) {
  Mt === null ? Mt = e : Mt.push.apply(Mt, e);
}
function Tv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!fn(o(), l)) return !1;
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
function nr(e, t) {
  for (t &= ~Ju, t &= ~ga, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - un(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Of(e) {
  if (me & 6) throw Error(L(327));
  xl();
  var t = Di(e, 0);
  if (!(t & 1)) return Nt(e, Ve()), null;
  var n = qi(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Cs(e);
    r !== 0 && (t = r, n = qs(e, r));
  }
  if (n === 1) throw n = _o, Lr(e, 0), nr(e, t), Nt(e, Ve()), n;
  if (n === 6) throw Error(L(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Mr(e, Mt, En), Nt(e, Ve()), null;
}
function qu(e, t) {
  var n = me;
  me |= 1;
  try {
    return e(t);
  } finally {
    me = n, me === 0 && (Il = Ve() + 500, pa && wr());
  }
}
function Kr(e) {
  lr !== null && lr.tag === 0 && !(me & 6) && xl();
  var t = me;
  me |= 1;
  var n = qt.transition, r = ye;
  try {
    if (qt.transition = null, ye = 1, e) return e();
  } finally {
    ye = r, qt.transition = n, me = t, !(me & 6) && wr();
  }
}
function ec() {
  Dt = dl.current, Ie(dl);
}
function Lr(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, ev(n)), Xe !== null) for (n = Xe.return; n !== null; ) {
    var r = n;
    switch (Lu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && ji();
        break;
      case 3:
        _l(), Ie(bt), Ie(ht), Uu();
        break;
      case 5:
        Ku(r);
        break;
      case 4:
        _l();
        break;
      case 13:
        Ie(De);
        break;
      case 19:
        Ie(De);
        break;
      case 10:
        Au(r.type._context);
        break;
      case 22:
      case 23:
        ec();
    }
    n = n.return;
  }
  if (tt = e, Xe = e = pr(e.current, null), ot = Dt = t, qe = 0, _o = null, Ju = ga = Hr = 0, Mt = io = null, Fr !== null) {
    for (t = 0; t < Fr.length; t++) if (n = Fr[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    Fr = null;
  }
  return e;
}
function ch(e, t) {
  do {
    var n = Xe;
    try {
      if (Ru(), xi.current = Gi, Yi) {
        for (var r = Be.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Yi = !1;
      }
      if (jr = 0, et = Ze = Be = null, lo = !1, Eo = 0, Xu.current = null, n === null || n.return === null) {
        qe = 1, _o = t, Xe = null;
        break;
      }
      e: {
        var o = e, i = n.return, a = n, s = t;
        if (t = ot, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, p = a, f = p.tag;
          if (!(p.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var c = p.alternate;
            c ? (p.updateQueue = c.updateQueue, p.memoizedState = c.memoizedState, p.lanes = c.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var h = _f(i);
          if (h !== null) {
            h.flags &= -257, Mf(h, i, a, o, t), h.mode & 1 && Cf(o, u, t), t = h, s = u;
            var g = t.updateQueue;
            if (g === null) {
              var m = /* @__PURE__ */ new Set();
              m.add(s), t.updateQueue = m;
            } else g.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Cf(o, u, t), tc();
              break e;
            }
            s = Error(L(426));
          }
        } else if (Fe && a.mode & 1) {
          var x = _f(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), Mf(x, i, a, o, t), Du(Ml(s, a));
            break e;
          }
        }
        o = s = Ml(s, a), qe !== 4 && (qe = 2), io === null ? io = [o] : io.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var v = Qp(o, s, t);
              xf(o, v);
              break e;
            case 1:
              a = s;
              var d = o.type, y = o.stateNode;
              if (!(o.flags & 128) && (typeof d.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (fr === null || !fr.has(y)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var w = Yp(o, a, t);
                xf(o, w);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      ph(n);
    } catch (C) {
      t = C, Xe === n && n !== null && (Xe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function fh() {
  var e = Xi.current;
  return Xi.current = Gi, e === null ? Gi : e;
}
function tc() {
  (qe === 0 || qe === 3 || qe === 2) && (qe = 4), tt === null || !(Hr & 268435455) && !(ga & 268435455) || nr(tt, ot);
}
function qi(e, t) {
  var n = me;
  me |= 2;
  var r = fh();
  (tt !== e || ot !== t) && (En = null, Lr(e, t));
  do
    try {
      Cv();
      break;
    } catch (l) {
      ch(e, l);
    }
  while (!0);
  if (Ru(), me = n, Xi.current = r, Xe !== null) throw Error(L(261));
  return tt = null, ot = 0, qe;
}
function Cv() {
  for (; Xe !== null; ) dh(Xe);
}
function _v() {
  for (; Xe !== null && !J0(); ) dh(Xe);
}
function dh(e) {
  var t = mh(e.alternate, e, Dt);
  e.memoizedProps = e.pendingProps, t === null ? ph(e) : Xe = t, Xu.current = null;
}
function ph(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = xv(n, t), n !== null) {
        n.flags &= 32767, Xe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        qe = 6, Xe = null;
        return;
      }
    } else if (n = yv(n, t, Dt), n !== null) {
      Xe = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      Xe = t;
      return;
    }
    Xe = t = e;
  } while (t !== null);
  qe === 0 && (qe = 5);
}
function Mr(e, t, n) {
  var r = ye, l = qt.transition;
  try {
    qt.transition = null, ye = 1, Mv(e, t, n, r);
  } finally {
    qt.transition = l, ye = r;
  }
  return null;
}
function Mv(e, t, n, r) {
  do
    xl();
  while (lr !== null);
  if (me & 6) throw Error(L(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(L(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (am(e, o), e === tt && (Xe = tt = null, ot = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ii || (ii = !0, vh(Li, function() {
    return xl(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = qt.transition, qt.transition = null;
    var i = ye;
    ye = 1;
    var a = me;
    me |= 4, Xu.current = null, kv(e, n), ah(n, e), Qm(Fs), Bi = !!bs, Fs = bs = null, e.current = n, Sv(n), Z0(), me = a, ye = i, qt.transition = o;
  } else e.current = n;
  if (ii && (ii = !1, lr = e, Zi = l), o = e.pendingLanes, o === 0 && (fr = null), tm(n.stateNode), Nt(e, Ve()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Ji) throw Ji = !1, e = Js, Js = null, e;
  return Zi & 1 && e.tag !== 0 && xl(), o = e.pendingLanes, o & 1 ? e === Zs ? ao++ : (ao = 0, Zs = e) : ao = 0, wr(), null;
}
function xl() {
  if (lr !== null) {
    var e = Qd(Zi), t = qt.transition, n = ye;
    try {
      if (qt.transition = null, ye = 16 > e ? 16 : e, lr === null) var r = !1;
      else {
        if (e = lr, lr = null, Zi = 0, me & 6) throw Error(L(331));
        var l = me;
        for (me |= 4, O = e.current; O !== null; ) {
          var o = O, i = o.child;
          if (O.flags & 16) {
            var a = o.deletions;
            if (a !== null) {
              for (var s = 0; s < a.length; s++) {
                var u = a[s];
                for (O = u; O !== null; ) {
                  var p = O;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      oo(8, p, o);
                  }
                  var f = p.child;
                  if (f !== null) f.return = p, O = f;
                  else for (; O !== null; ) {
                    p = O;
                    var c = p.sibling, h = p.return;
                    if (lh(p), p === u) {
                      O = null;
                      break;
                    }
                    if (c !== null) {
                      c.return = h, O = c;
                      break;
                    }
                    O = h;
                  }
                }
              }
              var g = o.alternate;
              if (g !== null) {
                var m = g.child;
                if (m !== null) {
                  g.child = null;
                  do {
                    var x = m.sibling;
                    m.sibling = null, m = x;
                  } while (m !== null);
                }
              }
              O = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, O = i;
          else e: for (; O !== null; ) {
            if (o = O, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                oo(9, o, o.return);
            }
            var v = o.sibling;
            if (v !== null) {
              v.return = o.return, O = v;
              break e;
            }
            O = o.return;
          }
        }
        var d = e.current;
        for (O = d; O !== null; ) {
          i = O;
          var y = i.child;
          if (i.subtreeFlags & 2064 && y !== null) y.return = i, O = y;
          else e: for (i = d; O !== null; ) {
            if (a = O, a.flags & 2048) try {
              switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  va(9, a);
              }
            } catch (C) {
              Ke(a, a.return, C);
            }
            if (a === i) {
              O = null;
              break e;
            }
            var w = a.sibling;
            if (w !== null) {
              w.return = a.return, O = w;
              break e;
            }
            O = a.return;
          }
        }
        if (me = l, wr(), wn && typeof wn.onPostCommitFiberRoot == "function") try {
          wn.onPostCommitFiberRoot(sa, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      ye = n, qt.transition = t;
    }
  }
  return !1;
}
function jf(e, t, n) {
  t = Ml(n, t), t = Qp(e, t, 1), e = cr(e, t, 1), t = kt(), e !== null && (Do(e, 1, t), Nt(e, t));
}
function Ke(e, t, n) {
  if (e.tag === 3) jf(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      jf(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (fr === null || !fr.has(r))) {
        e = Ml(n, e), e = Yp(t, e, 1), t = cr(t, e, 1), e = kt(), t !== null && (Do(t, 1, e), Nt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Iv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = kt(), e.pingedLanes |= e.suspendedLanes & n, tt === e && (ot & n) === n && (qe === 4 || qe === 3 && (ot & 130023424) === ot && 500 > Ve() - Zu ? Lr(e, 0) : Ju |= n), Nt(e, t);
}
function hh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Xo, Xo <<= 1, !(Xo & 130023424) && (Xo = 4194304)) : t = 1);
  var n = kt();
  e = On(e, t), e !== null && (Do(e, t, n), Nt(e, n));
}
function Pv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), hh(e, n);
}
function bv(e, t) {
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
      throw Error(L(314));
  }
  r !== null && r.delete(t), hh(e, n);
}
var mh;
mh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || bt.current) Pt = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pt = !1, gv(e, t, n);
    Pt = !!(e.flags & 131072);
  }
  else Pt = !1, Fe && t.flags & 1048576 && xp(t, Ui, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      ki(e, t), e = t.pendingProps;
      var l = El(t, ht.current);
      yl(t, n), l = Vu(null, t, r, e, l, n);
      var o = $u();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ft(r) ? (o = !0, Hi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, ju(t), l.updater = ma, t.stateNode = l, l._reactInternals = t, js(t, r, e, n), t = Us(null, t, r, !0, o, n)) : (t.tag = 0, Fe && o && zu(t), xt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (ki(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Nv(r), e = on(r, e), l) {
          case 0:
            t = Ks(null, t, r, e, n);
            break e;
          case 1:
            t = bf(null, t, r, e, n);
            break e;
          case 11:
            t = If(null, t, r, e, n);
            break e;
          case 14:
            t = Pf(null, t, r, on(r.type, e), n);
            break e;
        }
        throw Error(L(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), Ks(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), bf(e, t, r, l, n);
    case 3:
      e: {
        if (Zp(t), e === null) throw Error(L(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, Cp(e, t), $i(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Ml(Error(L(423)), t), t = Ff(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Ml(Error(L(424)), t), t = Ff(e, t, r, n, l);
          break e;
        } else for (Ot = ur(t.stateNode.containerInfo.firstChild), jt = t, Fe = !0, sn = null, n = Ep(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Tl(), r === l) {
            t = jn(e, t, n);
            break e;
          }
          xt(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return _p(t), e === null && Rs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Ns(r, l) ? i = null : o !== null && Ns(r, o) && (t.flags |= 32), Jp(e, t), xt(e, t, i, n), t.child;
    case 6:
      return e === null && Rs(t), null;
    case 13:
      return qp(e, t, n);
    case 4:
      return Hu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Cl(t, null, r, n) : xt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), If(e, t, r, l, n);
    case 7:
      return xt(e, t, t.pendingProps, n), t.child;
    case 8:
      return xt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return xt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Te(Wi, r._currentValue), r._currentValue = i, o !== null) if (fn(o.value, i)) {
          if (o.children === l.children && !bt.current) {
            t = jn(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var a = o.dependencies;
          if (a !== null) {
            i = o.child;
            for (var s = a.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = Fn(-1, n & -n), s.tag = 2;
                  var u = o.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var p = u.pending;
                    p === null ? s.next = s : (s.next = p.next, p.next = s), u.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), As(
                  o.return,
                  n,
                  t
                ), a.lanes |= n;
                break;
              }
              s = s.next;
            }
          } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (i = o.return, i === null) throw Error(L(341));
            i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), As(i, n, t), i = o.sibling;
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
        xt(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, yl(t, n), l = en(l), r = r(l), t.flags |= 1, xt(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = on(r, t.pendingProps), l = on(r.type, l), Pf(e, t, r, l, n);
    case 15:
      return Gp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), ki(e, t), t.tag = 1, Ft(r) ? (e = !0, Hi(t)) : e = !1, yl(t, n), $p(t, r, l), js(t, r, l, n), Us(null, t, r, !0, e, n);
    case 19:
      return eh(e, t, n);
    case 22:
      return Xp(e, t, n);
  }
  throw Error(L(156, t.tag));
};
function vh(e, t) {
  return Ud(e, t);
}
function Fv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Jt(e, t, n, r) {
  return new Fv(e, t, n, r);
}
function nc(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Nv(e) {
  if (typeof e == "function") return nc(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === ku) return 11;
    if (e === Su) return 14;
  }
  return 2;
}
function pr(e, t) {
  var n = e.alternate;
  return n === null ? (n = Jt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Ti(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") nc(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case nl:
      return Dr(n.children, l, o, t);
    case wu:
      i = 8, l |= 8;
      break;
    case cs:
      return e = Jt(12, n, t, l | 2), e.elementType = cs, e.lanes = o, e;
    case fs:
      return e = Jt(13, n, t, l), e.elementType = fs, e.lanes = o, e;
    case ds:
      return e = Jt(19, n, t, l), e.elementType = ds, e.lanes = o, e;
    case _d:
      return ya(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Td:
          i = 10;
          break e;
        case Cd:
          i = 9;
          break e;
        case ku:
          i = 11;
          break e;
        case Su:
          i = 14;
          break e;
        case Zn:
          i = 16, r = null;
          break e;
      }
      throw Error(L(130, e == null ? e : typeof e, ""));
  }
  return t = Jt(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Dr(e, t, n, r) {
  return e = Jt(7, e, r, t), e.lanes = n, e;
}
function ya(e, t, n, r) {
  return e = Jt(22, e, r, t), e.elementType = _d, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function ns(e, t, n) {
  return e = Jt(6, e, null, t), e.lanes = n, e;
}
function rs(e, t, n) {
  return t = Jt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function zv(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ra(0), this.expirationTimes = Ra(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ra(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function rc(e, t, n, r, l, o, i, a, s) {
  return e = new zv(e, t, n, a, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Jt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ju(o), e;
}
function Lv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: tl, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function gh(e) {
  if (!e) return mr;
  e = e._reactInternals;
  e: {
    if ($r(e) !== e || e.tag !== 1) throw Error(L(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ft(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(L(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ft(n)) return gp(e, n, t);
  }
  return t;
}
function yh(e, t, n, r, l, o, i, a, s) {
  return e = rc(n, r, !0, e, l, o, i, a, s), e.context = gh(null), n = e.current, r = kt(), l = dr(n), o = Fn(r, l), o.callback = t ?? null, cr(n, o, l), e.current.lanes = l, Do(e, l, r), Nt(e, r), e;
}
function xa(e, t, n, r) {
  var l = t.current, o = kt(), i = dr(l);
  return n = gh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Fn(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = cr(l, t, i), e !== null && (cn(e, l, i, o), yi(e, l, i)), i;
}
function ea(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Hf(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function lc(e, t) {
  Hf(e, t), (e = e.alternate) && Hf(e, t);
}
function Dv() {
  return null;
}
var xh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function oc(e) {
  this._internalRoot = e;
}
wa.prototype.render = oc.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(L(409));
  xa(e, t, null, null);
};
wa.prototype.unmount = oc.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Kr(function() {
      xa(null, e, null, null);
    }), t[An] = null;
  }
};
function wa(e) {
  this._internalRoot = e;
}
wa.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Xd();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < tr.length && t !== 0 && t < tr[n].priority; n++) ;
    tr.splice(n, 0, e), n === 0 && Zd(e);
  }
};
function ic(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ka(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Kf() {
}
function Bv(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = ea(i);
        o.call(u);
      };
    }
    var i = yh(t, r, e, 0, null, !1, !1, "", Kf);
    return e._reactRootContainer = i, e[An] = i.current, yo(e.nodeType === 8 ? e.parentNode : e), Kr(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function() {
      var u = ea(s);
      a.call(u);
    };
  }
  var s = rc(e, 0, !1, null, null, !1, !1, "", Kf);
  return e._reactRootContainer = s, e[An] = s.current, yo(e.nodeType === 8 ? e.parentNode : e), Kr(function() {
    xa(t, s, n, r);
  }), s;
}
function Sa(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var a = l;
      l = function() {
        var s = ea(i);
        a.call(s);
      };
    }
    xa(t, i, e, l);
  } else i = Bv(n, t, e, l, r);
  return ea(i);
}
Yd = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Xl(t.pendingLanes);
        n !== 0 && (Cu(t, n | 1), Nt(t, Ve()), !(me & 6) && (Il = Ve() + 500, wr()));
      }
      break;
    case 13:
      Kr(function() {
        var r = On(e, 1);
        if (r !== null) {
          var l = kt();
          cn(r, e, 1, l);
        }
      }), lc(e, 1);
  }
};
_u = function(e) {
  if (e.tag === 13) {
    var t = On(e, 134217728);
    if (t !== null) {
      var n = kt();
      cn(t, e, 134217728, n);
    }
    lc(e, 134217728);
  }
};
Gd = function(e) {
  if (e.tag === 13) {
    var t = dr(e), n = On(e, t);
    if (n !== null) {
      var r = kt();
      cn(n, e, t, r);
    }
    lc(e, t);
  }
};
Xd = function() {
  return ye;
};
Jd = function(e, t) {
  var n = ye;
  try {
    return ye = e, t();
  } finally {
    ye = n;
  }
};
Ss = function(e, t, n) {
  switch (t) {
    case "input":
      if (ms(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = da(r);
            if (!l) throw Error(L(90));
            Id(r), ms(r, l);
          }
        }
      }
      break;
    case "textarea":
      bd(e, n);
      break;
    case "select":
      t = n.value, t != null && hl(e, !!n.multiple, t, !1);
  }
};
Rd = qu;
Ad = Kr;
var Rv = { usingClientEntryPoint: !1, Events: [Ro, il, da, Dd, Bd, qu] }, Wl = { findFiberByHostInstance: br, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Av = { bundleType: Wl.bundleType, version: Wl.version, rendererPackageName: Wl.rendererPackageName, rendererConfig: Wl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Kn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Hd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Wl.findFiberByHostInstance || Dv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ai = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ai.isDisabled && ai.supportsFiber) try {
    sa = ai.inject(Av), wn = ai;
  } catch {
  }
}
Wt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Rv;
Wt.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!ic(t)) throw Error(L(200));
  return Lv(e, t, null, n);
};
Wt.createRoot = function(e, t) {
  if (!ic(e)) throw Error(L(299));
  var n = !1, r = "", l = xh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = rc(e, 1, !1, null, null, n, !1, r, l), e[An] = t.current, yo(e.nodeType === 8 ? e.parentNode : e), new oc(t);
};
Wt.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(L(188)) : (e = Object.keys(e).join(","), Error(L(268, e)));
  return e = Hd(t), e = e === null ? null : e.stateNode, e;
};
Wt.flushSync = function(e) {
  return Kr(e);
};
Wt.hydrate = function(e, t, n) {
  if (!ka(t)) throw Error(L(200));
  return Sa(null, e, t, !0, n);
};
Wt.hydrateRoot = function(e, t, n) {
  if (!ic(e)) throw Error(L(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = xh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = yh(t, null, e, 1, n ?? null, l, !1, o, i), e[An] = t.current, yo(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new wa(t);
};
Wt.render = function(e, t, n) {
  if (!ka(t)) throw Error(L(200));
  return Sa(null, e, t, !1, n);
};
Wt.unmountComponentAtNode = function(e) {
  if (!ka(e)) throw Error(L(40));
  return e._reactRootContainer ? (Kr(function() {
    Sa(null, null, e, !1, function() {
      e._reactRootContainer = null, e[An] = null;
    });
  }), !0) : !1;
};
Wt.unstable_batchedUpdates = qu;
Wt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ka(n)) throw Error(L(200));
  if (e == null || e._reactInternals === void 0) throw Error(L(38));
  return Sa(e, t, n, !1, r);
};
Wt.version = "18.3.1-next-f1338f8080-20240426";
function wh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wh);
    } catch (e) {
      console.error(e);
    }
}
wh(), wd.exports = Wt;
var Ov = wd.exports, kh, Uf = Ov;
kh = Uf.createRoot, Uf.hydrateRoot;
var Ea = "https://qt.gtimg.cn/q=", ls = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", jv = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", Oo = "b2884a393a59ad64002292a3e90d46a5", Sh = {}, se = {}, Br = localStorage.getItem("show5dVolume") !== "false", ac = "priceAlerts";
function Qr() {
  try {
    var e = JSON.parse(localStorage.getItem(ac) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function sc(e) {
  if (localStorage.setItem(ac, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  Ic();
}
function Hv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: Wn(),
    groups: Nn,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: Qr()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
  n.href = URL.createObjectURL(t), n.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", n.click(), setTimeout(function() {
    URL.revokeObjectURL(n.href);
  }, 1e3);
  var r = document.getElementById("backupStatus");
  r && (r.textContent = "已导出 " + e.list.length + " 只自选股", r.style.color = "#12b76a");
}
function Kv(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        Mo = l.list.slice(), Array.isArray(l.groups) && (Nn = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(ac, JSON.stringify(l.alerts)), Pe = null, localStorage.removeItem("wlCurrentGroup");
        var o = Gr(["watchlistSet"]);
        o && Promise.resolve(o.call(gr.api, {
          symbols: Mo.map(function(i) {
            return { symbol: i };
          }),
          groups: Nn.map(function(i, a) {
            return { id: Dl(i.name) || "imp" + a, name: i.name };
          })
        })).then(function() {
          return Xr();
        }), Mc(), r && (r.textContent = "已导入 " + l.list.length + " 只自选股" + (o ? "" : "(宿主未开放写入, 仅本次会话生效)"), r.style.color = "#12b76a");
      } catch (i) {
        r && (r.textContent = "导入失败: " + (i.message || i), r.style.color = "#f04438");
      }
      e.value = "";
    }, n.readAsText(t);
  }
}
function uc() {
  var e = /* @__PURE__ */ new Date(), t = e.getDay(), n = e.getHours() * 60 + e.getMinutes();
  if (t === 0 || t === 6 || n < 555)
    do
      e.setDate(e.getDate() - 1);
    while (e.getDay() === 0 || e.getDay() === 6);
  var r = function(l) {
    return ("0" + l).slice(-2);
  };
  return e.getFullYear() + "-" + r(e.getMonth() + 1) + "-" + r(e.getDate());
}
function cc() {
  var e = document.getElementById("tradeStatus");
  if (e) {
    var t = zt();
    e.innerHTML = '<span style="width:7px;height:7px;border-radius:999px;background:' + (t ? "#22c55e" : "#8b93a3") + ';display:inline-block"></span><span style="color:' + (t ? "var(--text)" : "var(--muted)") + '">' + (t ? "实时中" : "已收盘") + "</span>";
  }
}
function zt(e) {
  var t = /* @__PURE__ */ new Date(), n = t.getDay();
  if (n === 0 || n === 6) return !1;
  var r = t.getHours() * 60 + t.getMinutes();
  if (/\.US$/.test(e || "")) {
    var l = t.getFullYear(), o = new Date(l, 2, 1), i = new Date(l, 10, 1), a = new Date(l, 2, 1 + (7 - o.getDay()) % 7 + 7), s = new Date(l, 10, 1 + (7 - i.getDay()) % 7);
    return t >= a && t < s ? r >= 1290 || r <= 240 : r >= 1350 || r <= 300;
  }
  if (e === "N225")
    return r >= 480 && r <= 630 || r >= 690 && r <= 870;
  if (e === "KS11")
    return r >= 480 && r <= 870;
  var u = e ? e.indexOf(".HK") >= 0 || e.toLowerCase().startsWith("hk") : !1;
  return u ? r >= 540 && r <= 720 || r >= 780 && r <= 970 : e ? r >= 555 && r <= 690 || r >= 780 && r <= 905 : r >= 480 && r <= 975;
}
var Uv = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Yr(e) {
  return e ? Uv.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function kr(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Yr(e) : !0;
}
function fc(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Ta(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function vr(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Ca(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var n = JSON.parse(t);
    return n ? n.data : null;
  } catch {
    return null;
  }
}
var so = [
  { id: "sh000001", code: "000001.SH", name: "上证指数", shortName: "上证指数", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sh000680", code: "000680.SH", name: "科创综指", shortName: "科创综指", altId: "sh000688", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sz399006", code: "399006.SZ", name: "创业板指", shortName: "创指", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "gzN225", code: "N225", name: "日经225", shortName: "日经225", emSecid: "100.N225", price: 0, change_pct: 0, last_close: 0, type: "global" },
  { id: "gzKS11", code: "KS11", name: "韩国首尔综合", shortName: "韩国综合", altId: "gzKOSPI", emSecid: "100.KS11", price: 0, change_pct: 0, last_close: 0, type: "global" }
];
function Sr(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, n = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return n || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function Un(e) {
  var t = e.getBoundingClientRect(), n = window.devicePixelRatio || 1, r = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, l = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(r * n), e.height = Math.round(l * n);
  var o = e.getContext("2d");
  return o.resetTransform && o.resetTransform(), o.scale(n, n), { ctx: o, w: r, h: l, dpr: n };
}
var Wv = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], Mo = Wv.slice(), zl = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function Wn() {
  return Mo;
}
function Vv(e) {
  Mo = e.slice();
}
function wl(e) {
  if (e = String(e || "").trim().toUpperCase(), e.indexOf(".HK") >= 0 || e.startsWith("HK") || e.length <= 5 && /^\d+$/.test(e)) {
    var t = e.replace(/[^\d]/g, "");
    if (t.length > 0 && t.length <= 5)
      return ("00000" + t).slice(-5) + ".HK";
  }
  var n = e.match(/(\d{6})(?:\.(SH|SZ|BJ))?$/);
  if (n) {
    var r = n[1], l = n[2];
    if (!l) {
      var o = r.charAt(0);
      l = o === "6" || o === "9" || o === "5" ? "SH" : o === "8" || o === "4" ? "BJ" : "SZ";
    }
    return r + "." + l;
  }
  var i = e.match(/^([A-Z]{1,5})(?:\.(?:OQ|N|A|US))?$/);
  return i ? i[1] + ".US" : "";
}
function dc(e, t) {
  var n = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function Ll(e, t) {
  var n = String(e).split("."), r = n[0], l = n[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + r : "hk" + r : l === "US" ? "us" + r : l === "BJ" ? "bj" + r : l === "SH" ? "sh" + r : l === "SZ" ? "sz" + r : e;
}
function _a(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var a = l.startsWith("us"), s = l.startsWith("hk") || l.startsWith("r_hk") || !a && i.length === 5, u = a ? i.split(".")[0] + ".US" : i + (s ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        a && (Sh[u] = i);
        var p = +o[3] || 0, f = +o[4] || 0, c = p > 0 && f > 0 ? +(p - f).toFixed(3) : +o[31] || 0, h = p > 0 && f > 0 ? +((p - f) / f * 100).toFixed(2) : +o[32] || 0, g = parseFloat(o[45]) || 0, m = parseFloat(o[44]) || 0;
        g === 0 && (g = m);
        var x = +o[37] || 0, v = s || a ? x / 1e4 : x, d = +o[38] || 0, y = m || g;
        d === 0 && v > 0 && y > 0 && (d = +(v / (y * 100)).toFixed(2)), t.push({
          _fc: u,
          symbol: i,
          name: o[1],
          price: p,
          last_close: f,
          open: +o[5] || 0,
          change_amt: c,
          change_pct: h,
          high: +o[33] || 0,
          low: +o[34] || 0,
          volume: +o[36] || 0,
          amount_wan: v,
          turnover_pct: d,
          pe_ttm: +o[39] || 0,
          amplitude_pct: +o[43] || 0,
          mcap_yi: g,
          float_mcap_yi: m,
          float_ratio: g > 0 ? +(m / g * 100).toFixed(2) : 0,
          pb: a ? +o[41] || 0 : +o[46] || 0,
          vol_ratio: s || a ? null : +o[49] || 0,
          pe_static: +o[52] || 0,
          pe_dynamic: +o[53] || 0,
          ytd_change: s || a ? null : +o[62] || 0,
          change_5d: s || a ? null : +o[63] || 0,
          change_20d: s || a ? null : +o[70] || 0,
          change_60d: s || a ? null : +o[71] || 0,
          change_120d: s || a ? null : 0,
          dividend_yield: a ? +o[47] || 0 : +o[64] || 0,
          ddx: +o[65] || 0,
          ddy: +o[66] || 0,
          etf_discount: +o[77] || 0,
          etf_iopv: +o[78] || 0
        });
      }
    }
  }
  return t;
}
function Eh(e) {
  for (var t = [], n = 0; n < e.length; n += 50)
    t.push(e.slice(n, n + 50).map(function(r) {
      return Ll(r, !0);
    }).join(","));
  return Promise.all(t.map(function(r) {
    return fetch(Ea + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(l) {
      return l.arrayBuffer();
    }).then(function(l) {
      try {
        return new TextDecoder("gbk").decode(l);
      } catch {
        return new TextDecoder("utf-8").decode(l);
      }
    }).then(_a);
  })).then(function(r) {
    return [].concat.apply([], r);
  });
}
function Th() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(Ea + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
    return t.arrayBuffer();
  }).then(function(t) {
    try {
      return new TextDecoder("gbk").decode(t);
    } catch {
      return new TextDecoder("utf-8").decode(t);
    }
  }).then(function(t) {
    for (var n = {}, r = /v_(\w+)="([^"]*)"/g, l; (l = r.exec(t)) !== null; )
      n[l[1]] = l[2];
    so.forEach(function(o) {
      if (o.type === "cn") {
        var i = n[o.id] || (o.altId ? n[o.altId] : "");
        if (i) {
          var a = i.split("~");
          if (a.length >= 33) {
            var s = +a[3] || 0, u = +a[4] || 0;
            o.price = s, o.last_close = u, o.change_pct = s > 0 && u > 0 ? +((s - u) / u * 100).toFixed(2) : +a[32] || 0;
          }
        }
      } else if (o.id === "gzN225") {
        var i = n.gzN225;
        if (i) {
          var a = i.split("~");
          if (a.length >= 6) {
            o.price = +a[3] || 0, o.change_pct = +a[5] || 0;
            var p = +a[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - p).toFixed(2) : 0;
          }
        }
      } else if (o.id === "gzKS11") {
        var i = n.gzKS11 || n.gzKOSPI;
        if (i) {
          var a = i.split("~");
          if (a.length >= 6) {
            o.price = +a[3] || 0, o.change_pct = +a[5] || 0;
            var p = +a[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - p).toFixed(2) : 0;
          }
        }
      }
    }), tu();
  }).catch(function() {
    tu();
  });
}
function tu() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    so.forEach(function(n) {
      var r = n.change_pct > 0 ? "up" : n.change_pct < 0 ? "down" : "flat", l = n.change_pct > 0 ? "+" : "", o = n.code === "000001.SH" && n.price ? n.price.toFixed(2) : "", i = n.change_pct != null && !isNaN(n.change_pct) ? l + n.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + r + `" onclick="openIndexModal('` + n.code + `')" title="` + n.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + n.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + n.code + "', '" + n.name + `')" style="cursor:pointer">` + n.shortName + '</span><span class="ib-val">' + o + '</span><span class="ib-pct" title="' + n.name + ' · 点击查看分时图">' + i + "</span></div>";
    }), e.innerHTML = t;
  }
}
function $v(e) {
  for (var t = null, n = 0; n < so.length; n++)
    if (so[n].code === e) {
      t = so[n];
      break;
    }
  t && Ma(t.code, t.name, t.last_close || 0);
}
function Vn() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("moneyflow.api") || localStorage.getItem("wl.proxyBase");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var Wf = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function jo(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= Wf.length) {
      r(null);
      return;
    }
    var i = Wf[l++], a = !1, s = null, u = document.createElement("script");
    u.id = t, u.referrerPolicy = "no-referrer";
    function p() {
      if (a) return !0;
      a = !0, clearTimeout(s);
      var f = document.getElementById(t);
      return f && f.remove(), delete window[t], !1;
    }
    s = setTimeout(function() {
      p() || o();
    }, n || 4e3), window[t] = function(f) {
      p() || r(f);
    }, u.onerror = function() {
      p() || o();
    }, u.src = i + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(u);
  }
  o();
}
function nu(e, t) {
  if (!e || e.code !== 0) return null;
  for (var n = (e.data || {})[t] || {}, r = (n.data || {}).data || [], l = [], o = [], i = [], a = [], s = 0, u = 0; u < r.length; u++) {
    var p = r[u].split(" ");
    if (!(p.length < 4)) {
      a.push(p[0]), l.push(+p[1]);
      var f = +p[2] || 0, c = +p[3] || 0;
      i.push(f), o.push(Math.max(0, c - s)), s = c;
    }
  }
  var h = (n.qt || {})[t] || [];
  return {
    prices: l,
    amounts: o,
    cumVols: i,
    rawTimes: a,
    last_close: h.length > 4 && +h[4] || 0,
    turnover_pct: h.length > 38 && +h[38] || 0
  };
}
function pc(e, t) {
  var n = se[e];
  if (n && n.prices && n.prices.length > 0 && n.priceTs && (!zt(e) || Date.now() - n.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(n);
  if (e === "N225" || e === "KS11") {
    let s = function(f) {
      if (!f || !f.data || !f.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var c = f.data.trends, h = [], g = [], m = [], x = [], v = +f.data.preClose || 0, d = 0; d < c.length; d++) {
        var y = c[d].split(","), w = (y[0].split(" ")[1] || "").replace(":", "");
        x.push(w), h.push(parseFloat(y[2]) || 0), g.push(parseFloat(y[6]) || 0), m.push(parseFloat(y[5]) || 0);
      }
      var C = { prices: h, amounts: g, cumVols: m, rawTimes: x, last_close: v, turnover_pct: 0 };
      return se[e] = Object.assign({}, C, { priceTs: Date.now() }), C;
    }, u = function() {
      var f = "/api/qt/stock/trends2/get?secid=" + r + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + Oo;
      return new Promise(function(c) {
        jo(f, "cb_idx_trends_" + Date.now(), 4e3, function(h) {
          c(s(h));
        });
      });
    }, p = function() {
      var f = Vn();
      return fetch(f + "/em/trends?secid=" + r + "&ndays=1", { cache: "no-cache" }).then(function(c) {
        return c.json();
      }).then(function(c) {
        return c && c.data && c.data.trends && c.data.trends.length ? s({ data: c.data }) : Qv(r).then(function(h) {
          if (h && h.rows && h.rows.length >= 2) {
            var g = [], m = [];
            return h.rows.forEach(function(x) {
              var v = ("0" + new Date(x.t * 1e3).getUTCHours()).slice(-2) + ("0" + new Date(x.t * 1e3).getUTCMinutes()).slice(-2);
              m.push(v), g.push(x.price);
            }), { prices: g, amounts: [], cumVols: [], rawTimes: m, last_close: h.preClose, turnover_pct: 0 };
          }
          return u();
        });
      }).catch(function() {
        return u();
      });
    };
    var r = e === "N225" ? "100.N225" : "100.KS11", l = "gz" + e;
    return fetch(ls + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.json();
    }).then(function(f) {
      for (var c = f && f.code === 0 && f.data ? f.data[l] || {} : {}, h = (c.data || {}).data || [], g = [], m = [], x = [], v = [], d = 0, y = 0; y < h.length; y++) {
        var w = h[y].split(" ");
        if (!(w.length < 4)) {
          v.push(w[0]), g.push(+w[1]);
          var C = +w[2] || 0, S = +w[3] || 0;
          x.push(C), m.push(Math.max(0, S - d)), d = S;
        }
      }
      if (g.length) {
        var T = (c.qt || {})[l] || [], _ = { prices: g, amounts: m, cumVols: x, rawTimes: v, last_close: T.length > 4 && +T[4] || 0, turnover_pct: 0 };
        return se[e] = Object.assign({}, _, { priceTs: Date.now() }), _;
      }
      return p();
    }).catch(function() {
      return p();
    });
  }
  var o = Ll(e, !1);
  if (Zl[e] && Date.now() < Zl[e]) return Promise.resolve(i());
  function i() {
    return Zl[e] > Date.now() || (Zl[e] = Date.now() + 6e4), { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function a(s) {
    return se[e] || (se[e] = {}), Object.assign(se[e], s, { priceTs: Date.now() }), s;
  }
  return fetch(ls + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(s) {
    return s.json();
  }).then(function(s) {
    var u = nu(s, o);
    return u && u.prices.length ? a(u) : o === "sh000680" ? fetch(ls + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      var f = nu(p, "sh000688");
      return f && f.prices.length ? (f.turnover_pct = 0, a(f)) : i();
    }) : i();
  });
}
function Ch(e, t) {
  if (!zt(e) && se[e] && se[e].day5Trends) {
    t(se[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = Ll(e, !1);
  fetch(jv + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
    return o.json();
  }).then(function(o) {
    if (!o || o.code !== 0 || !o.data || !o.data[l])
      throw new Error("tx empty");
    var i = o.data[l], a = i.data, s = [];
    if (Array.isArray(a) ? a.forEach(function(f) {
      if (f) {
        var c = (f.date || "").replace(/[^\d]/g, "");
        s.push({ dateKey: c, itemObj: f });
      }
    }) : a && typeof a == "object" && Object.keys(a).forEach(function(f) {
      var c = a[f] || {}, h = (c.date || f || "").replace(/[^\d]/g, "");
      s.push({ dateKey: h, itemObj: c });
    }), !s.length) throw new Error("no dayList");
    s.sort(function(f, c) {
      return f.dateKey.localeCompare(c.dateKey);
    });
    var u = [];
    if (s.forEach(function(f) {
      for (var c = f.itemObj || {}, h = c.data || [], g = f.dateKey, m = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, x = 0, v = 0, d = 0; d < h.length; d++) {
        var y = h[d].split(" ");
        if (!(y.length < 2)) {
          var w = y[0].replace(/[^\d]/g, "");
          if (w.length < 4 && (w = ("0000" + w).slice(-4)), !(!n && !r && w > "1500") && !(r && w > "1600") && !(w < "0930")) {
            var C = m + " " + w.substring(0, 2) + ":" + w.substring(2, 4), S = parseFloat(y[1]) || 0, T = parseFloat(y[2]) || 0, _ = d === 0 ? T : Math.max(0, T - x);
            x = T;
            var F = 0;
            if (y.length >= 4 && parseFloat(y[3]) > 0) {
              var I = parseFloat(y[3]);
              F = d === 0 ? I : Math.max(0, I - v), v = I;
            } else
              F = _ * (n ? 1 : 100) * S;
            u.push(C + "," + S + "," + S + "," + S + "," + S + "," + _ + "," + F + "," + S);
          }
        }
      }
    }), !u.length) throw new Error("trends empty");
    var p = { trends: u };
    se[e] || (se[e] = {}), se[e].day5Trends = p, vr("trends5d_" + e, p), t(p);
  }).catch(function() {
    if (r) {
      t(se[e] && se[e].day5Trends || null);
      return;
    }
    _h(e, t);
  });
}
function _h(e, t) {
  var n = Ca("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", a = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, s = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = Vn(), p = "/api/qt/stock/trends2/get?secid=" + a + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + Oo;
  fetch(u + "/em/trends?secid=" + a + "&ndays=5", { cache: "no-cache" }).then(function(f) {
    return f.json();
  }).then(function(f) {
    if (!f || !f.data || !f.data.trends) throw new Error("proxy empty");
    se[e] || (se[e] = {}), se[e].day5Trends = f.data, vr("trends5d_" + e, f.data), t(f.data);
  }).catch(function() {
    jo(p, s, 9e3, function(f) {
      if (!f || !f.data || !f.data.trends) {
        t(n || null);
        return;
      }
      se[e] || (se[e] = {}), se[e].day5Trends = f.data, vr("trends5d_" + e, f.data), t(f.data);
    });
  });
}
var wt = "";
function hc(e, t) {
  if (kr(e)) {
    t([]);
    return;
  }
  var n = Date.now();
  if (!zt(e) && se[e] && se[e].fundFlow && se[e].fundFlow.length > 0) {
    wt = "", t(se[e].fundFlow);
    return;
  }
  if (se[e] && se[e].fundFlow && se[e].flowTs && n - se[e].flowTs < 1e4) {
    t(se[e].fundFlow);
    return;
  }
  Mh(e, t);
}
function Mh(e, t) {
  var n = Ca("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Oo, p = Vn();
  fetch(p + "/em/fflow?secid=" + a + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(f) {
    return f.json().then(function(c) {
      return { ok: f.ok, d: c };
    });
  }).then(function(f) {
    var c = f.d && f.d.rows || [];
    if (!c.length) {
      wt = wt || "东财数据不可用", t(n && n.length > 0 ? n : []);
      return;
    }
    for (var h = [], g = 0; g < c.length; g++) {
      var m = String(c[g].date || ""), x = m.split(" ")[1] || m;
      h.push({
        time: x.replace(":", ""),
        timeFull: x,
        mIdx: ra(x, "cn"),
        main: parseFloat(c[g].main) || 0,
        small: parseFloat(c[g].small) || 0,
        mid: parseFloat(c[g].medium) || 0,
        large: parseFloat(c[g].large) || 0,
        sup: parseFloat(c[g].super) || 0
      });
    }
    wt = "", se[e] || (se[e] = {}), se[e].fundFlow = h, se[e].flowTs = Date.now(), vr("fflow_" + e, h), t(h);
  }).catch(function() {
    jo(u, s, 4e3, function(f) {
      if (!f || !f.data || !f.data.klines || !f.data.klines.length) {
        wt = wt || "东财数据不可用", t(n && n.length > 0 ? n : []);
        return;
      }
      wt = "";
      for (var c = [], h = f.data.klines, g = 0; g < h.length; g++) {
        var m = h[g].split(",");
        if (!(m.length < 6)) {
          var x = m[0].split(" ")[1] || m[0];
          c.push({
            time: x.replace(":", ""),
            timeFull: x,
            mIdx: ra(x, "cn"),
            main: parseFloat(m[1]) || 0,
            small: parseFloat(m[2]) || 0,
            mid: parseFloat(m[3]) || 0,
            large: parseFloat(m[4]) || 0,
            super: parseFloat(m[5]) || 0
          });
        }
      }
      se[e] || (se[e] = {}), se[e].fundFlow = c, se[e].flowTs = Date.now(), vr("fflow_" + e, c), t(c);
    });
  });
}
function Ih(e, t) {
  if (kr(e)) {
    t(null);
    return;
  }
  Ph(e, t);
}
function Ph(e, t) {
  var n = Ca("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Oo, p = Vn();
  fetch(p + "/em/fflow?secid=" + a + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(f) {
    return f.json().then(function(c) {
      return { ok: f.ok, d: c };
    });
  }).then(function(f) {
    var c = f.d && f.d.rows || [];
    if (!c.length) {
      t(n || null);
      return;
    }
    for (var h = {}, g = 0; g < c.length; g++) {
      var m = String(c[g].date || "").trim();
      if (m) {
        var x = {
          main: parseFloat(c[g].main) || 0,
          small: parseFloat(c[g].small) || 0,
          mid: parseFloat(c[g].medium) || 0,
          large: parseFloat(c[g].large) || 0,
          super: parseFloat(c[g].super) || 0
        };
        h[m] = x, h[m.replace(/-/g, "")] = x;
      }
    }
    vr("dfflow_" + e, h), t(h);
  }).catch(function() {
    jo(u, s, 4e3, function(f) {
      if (!f || !f.data || !f.data.klines || !f.data.klines.length) {
        t(n || null);
        return;
      }
      for (var c = {}, h = 0; h < f.data.klines.length; h++) {
        var g = f.data.klines[h].split(",");
        if (!(g.length < 6)) {
          var m = g[0].trim(), x = {
            main: parseFloat(g[1]) || 0,
            small: parseFloat(g[2]) || 0,
            mid: parseFloat(g[3]) || 0,
            large: parseFloat(g[4]) || 0,
            super: parseFloat(g[5]) || 0
          };
          c[m] = x, c[m.replace(/-/g, "")] = x;
        }
      }
      vr("dfflow_" + e, c), t(c);
    });
  });
}
function bh(e, t, n) {
  return mc(e, t, n || "1");
}
function mc(e, t, n) {
  t = t || "101", n = n || "1";
  var r = "cb_emskline_" + Date.now() + "_" + Math.floor(Math.random() * 1e3);
  function l(a) {
    for (var s = a && a.data && a.data.klines || [], u = [], p = 0; p < s.length; p++) {
      var f = s[p].split(",");
      if (!(f.length < 7)) {
        var c = +f[1], h = +f[2], g = +f[3], m = +f[4];
        !(c > 0) || !(h > 0) || !(g > 0) || !(m > 0) || g < m || u.push({ date: f[0].trim(), open: c, close: h, high: g, low: m, vol: +f[5] || 0, amt: +f[6] || 0 });
      }
    }
    return u;
  }
  function o(a) {
    if (a.length < 60) return !1;
    var s = (new Date(a[a.length - 1].date) - new Date(a[0].date)) / 864e5;
    return a.length >= s * 0.55;
  }
  var i = Vn();
  return fetch(i + "/em/kline?secid=" + e + "&klt=" + t + "&fqt=" + n + "&lmt=500", { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    var s = a && a.rows || [];
    if (s.length && o(s)) return s;
    throw new Error("proxy rows insufficient");
  }).catch(function() {
    return new Promise(function(a) {
      var s = 0, u = ["https://push2his.eastmoney.com", "https://push2test.eastmoney.com", "https://push2delay.eastmoney.com"], p = null;
      function f() {
        if (s >= u.length) {
          if (p)
            a(p);
          else
            try {
              vc(e).then(function(v) {
                a(v || []);
              }, function() {
                a([]);
              });
            } catch {
              a([]);
            }
          return;
        }
        var c = u[s++], h = !1, g = null, m = document.createElement("script");
        m.id = r, m.referrerPolicy = "no-referrer";
        function x() {
          if (h) return !0;
          h = !0, clearTimeout(g);
          var v = document.getElementById(r);
          return v && v.remove(), delete window[r], !1;
        }
        g = setTimeout(function() {
          x() || f();
        }, 5e3), window[r] = function(v) {
          if (!x()) {
            var d = l(v);
            o(d) ? (a(d), x()) : (d.length && (!p || d.length > p.length) && (p = d), f());
          }
        }, m.onerror = function() {
          x() || f();
        }, m.src = c + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + n + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + Oo + "&cb=" + r + "&_=" + Date.now(), Cr(m);
      }
      f();
    });
  });
}
function Qv(e) {
  var t = e === "100.N225" ? "^N225" : e === "100.KS11" ? "^KS11" : null;
  if (!t) return Promise.resolve(null);
  var n = Vn();
  return fetch(n + "/yahoo/kline?symbol=" + encodeURIComponent(t) + "&range=1d&interval=1m", { cache: "no-cache" }).then(function(r) {
    return r.json();
  }).then(function(r) {
    return r && r.rows && r.rows.length >= 2 ? { rows: r.rows, preClose: r.preClose || 0 } : null;
  }).catch(function() {
    return null;
  });
}
function vc(e) {
  var t = Vn();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(n) {
    return n.json();
  }).then(function(n) {
    return n && n.rows || [];
  }).catch(function() {
    return [];
  });
}
function Ho(e, t) {
  t = t || "day";
  var n = Ll(e, !1), r = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), o = Yr(e);
  if (o && (e === "N225" || e === "KS11") && (n = "gz" + e), l) {
    var i = Sh[e];
    return i ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + i + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      if (!c || c.code !== 0) return [];
      var h = (c.data || {})["us" + i] || {}, g = h[t] || h["qfq" + t] || [];
      return g.map(function(m) {
        var x = +m[1], v = +m[2], d = +m[3], y = +m[4], w = +m[5] || 0, C = (x + v + d + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : w * C;
        return { date: m[0], open: x, close: v, high: d, low: y, vol: w, amt: T };
      });
    }).catch(function() {
      return [];
    }) : fetch(Ea + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.text();
    }).then(function(c) {
      return _a(c), Ho(e, t);
    }).catch(function() {
      return [];
    });
  }
  function a() {
    var c = e === "N225" || e === "KS11", h = c ? "100." + e : r ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = o ? bh(h, "101").then(function(m) {
      return m && m.length ? m : vc(h);
    }) : mc(h, "101", "1");
    return c ? g.then(function(m) {
      var x = Vn();
      return fetch(x + "/yahoo/kline?symbol=" + encodeURIComponent(e === "N225" ? "^N225" : "^KS11") + "&range=5y", { cache: "no-cache" }).then(function(v) {
        return v.json();
      }).then(function(v) {
        var d = v && v.rows || [];
        return d.length > (m || []).length ? d : m || [];
      }).catch(function() {
        return m || [];
      });
    }) : g;
  }
  function s(c) {
    if (!c || c.code !== 0) return [];
    var h = (c.data || {})[n] || {}, g = h["qfq" + t] || h["hk" + t] || h[t] || [];
    return g.map(function(m) {
      var x = +m[1], v = +m[2], d = +m[3], y = +m[4], w = +m[5] || 0, C = (x + v + d + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : w * (r ? 1 : 100) * C;
      return { date: m[0], open: x, close: v, high: d, low: y, vol: w, amt: T };
    });
  }
  var u = r ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], p = 0;
  function f() {
    if (p >= u.length) return a();
    var c = u[p++] + n + "," + t + ",,,500,qfq&_=" + Date.now(), h = typeof AbortController < "u" ? new AbortController() : null, g = h ? setTimeout(function() {
      try {
        h.abort();
      } catch {
      }
    }, 6e3) : null;
    return fetch(c, { cache: "no-cache", signal: h ? h.signal : void 0 }).then(function(m) {
      return m.json();
    }).then(function(m) {
      g && clearTimeout(g);
      var x = s(m);
      return x.length >= 250 ? x : x.length ? a().then(function(v) {
        return v && v.length > x.length ? v : x;
      }) : f();
    }).catch(function() {
      return g && clearTimeout(g), f();
    });
  }
  return f();
}
var Vf = {};
function Fh(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = lu[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = Vf[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : Ho(t._fc).then(function(i) {
        return i && i.length && (Vf[t._fc] = { ts: Date.now(), data: i }), i;
      });
    } else
      l = Promise.resolve(r.bars);
    return l.then(function(i) {
      if (!(!i || i.length < 2)) {
        var a = i.length, s = t.price > 0 ? t.price : i[a - 1].close;
        if (a >= 6) {
          var u = i[a - 6].close;
          u > 0 && (t.change_5d = +((s - u) / u * 100).toFixed(2));
        } else if (a >= 2) {
          var p = i[0].close;
          p > 0 && (t.change_5d = +((s - p) / p * 100).toFixed(2));
        }
        if (a >= 21) {
          var f = i[a - 21].close;
          f > 0 && (t.change_20d = +((s - f) / f * 100).toFixed(2));
        } else if (a >= 2) {
          var p = i[0].close;
          p > 0 && (t.change_20d = +((s - p) / p * 100).toFixed(2));
        }
        if (a >= 61) {
          var c = i[a - 61].close;
          c > 0 && (t.change_60d = +((s - c) / c * 100).toFixed(2));
        } else if (a >= 2) {
          var p = i[0].close;
          p > 0 && (t.change_60d = +((s - p) / p * 100).toFixed(2));
        }
        if (a >= 121) {
          var h = i[a - 121].close;
          h > 0 && (t.change_120d = +((s - h) / h * 100).toFixed(2));
        } else if (a >= 2) {
          var p = i[0].close;
          p > 0 && (t.change_120d = +((s - p) / p * 100).toFixed(2));
        }
        for (var g = (/* @__PURE__ */ new Date()).getFullYear().toString(), m = null, x = a - 1; x >= 0; x--)
          if (i[x].date && !i[x].date.startsWith(g)) {
            m = i[x];
            break;
          }
        m && m.close > 0 && (t.ytd_change = +((s - m.close) / m.close * 100).toFixed(2));
      }
    }).catch(function() {
    });
  }));
}
var xe = [], Io = "change_pct", In = !0, Rr = [
  { k: "kthumb", l: "日K图", c: "", f: "", w: "110px" },
  { k: "price", l: "最新价", c: "price", f: "price", w: "75px" },
  { k: "change_pct", l: "涨跌幅", c: "change", f: "pct", w: "70px" },
  { k: "change_amt", l: "涨跌额", c: "change", f: "amt", w: "70px" },
  { k: "vol_ratio", l: "量比", c: "", f: "f2", w: "55px" },
  { k: "amount_wan", l: "成交额", c: "", f: "amt2", w: "80px" },
  { k: "turnover_pct", l: "换手率", c: "", f: "pct2", w: "65px" },
  { k: "amplitude_pct", l: "振幅", c: "", f: "pct2", w: "60px" },
  { k: "pe_ttm", l: "PE(TTM)", c: "", f: "f2", w: "70px" },
  { k: "pb", l: "PB", c: "", f: "f2", w: "50px" },
  { k: "pe_static", l: "PE(静)", c: "", f: "f2", w: "60px" },
  { k: "pe_dynamic", l: "PE(动)", c: "", f: "f2", w: "60px" },
  { k: "dividend_yield", l: "股息率", c: "", f: "pct2", w: "60px" },
  { k: "mcap_yi", l: "总市值", c: "", f: "mcap", w: "80px" },
  { k: "float_mcap_yi", l: "流通市值", c: "", f: "mcap", w: "80px" },
  { k: "float_ratio", l: "流通比", c: "", f: "pct2", w: "55px" },
  { k: "change_5d", l: "5日", c: "", f: "pct", w: "55px" },
  { k: "change_20d", l: "20日", c: "", f: "pct", w: "60px" },
  { k: "change_60d", l: "60日", c: "", f: "pct", w: "60px" },
  { k: "change_120d", l: "120日", c: "", f: "pct", w: "70px" },
  { k: "ytd_change", l: "年初至今", c: "", f: "pct", w: "75px" },
  { k: "ddx", l: "DDX", c: "", f: "f3", w: "55px" },
  { k: "ddy", l: "DDY", c: "", f: "f3", w: "55px" },
  { k: "etf_discount", l: "ETF折价", c: "", f: "pct2", w: "70px" },
  { k: "etf_iopv", l: "IOPV", c: "", f: "f3", w: "60px" }
], Hn = {};
Rr.forEach(function(e) {
  Hn[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  Hn[e] = !1;
});
function Yv() {
  In = !In, document.getElementById("sortDirBtn").textContent = In ? "↓ 降序" : "↑ 升序", dn();
}
function gc() {
  var e = "";
  Rr.forEach(function(r) {
    var l = !!Hn[r.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + r.k + `')">` + r.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var n = Rr.filter(function(r) {
      return !!Hn[r.k];
    }).length;
    t.innerHTML = "显示列(" + n + "/" + Rr.length + ") ▾";
  }
}
function Gv(e) {
  Hn[e] = !Hn[e], gc(), dn();
}
function Xv(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", ta);
    }, 0) : document.removeEventListener("click", ta);
  }
}
function ta() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", ta);
}
function Nh(e, t) {
  if (e == null || e === 0) return "-";
  switch (t) {
    case "price":
      return e.toFixed(2);
    case "pct":
      return (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
    case "pct2":
      return e.toFixed(2) + "%";
    case "amt":
      return (e >= 0 ? "+" : "") + e.toFixed(2);
    case "amt2":
      return e >= 1e4 ? (e / 1e4).toFixed(1) + "亿" : e.toFixed(0) + "万";
    case "f2":
      return e.toFixed(2);
    case "f3":
      return e.toFixed(3);
    case "mcap":
      return e < 1e4 ? e.toFixed(1) + "亿" : (e / 1e4).toFixed(2) + "万亿";
  }
  return String(e);
}
function zh(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function Lh() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return xe.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var a = t[Io] || 0, s = n[Io] || 0;
    return In ? s - a : a - s;
  });
}
function Dh() {
  var e = ["140px", "120px"];
  return Rr.forEach(function(t) {
    Hn[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function dn() {
  Ko();
  var e = Dh(), t = Lh(), n = Pe ? Er(Pe) : null;
  n && (t = t.filter(function(i) {
    return n.codes.indexOf(i._fc) >= 0;
  }));
  var r = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  r += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Rr.forEach(function(i) {
    if (Hn[i.k]) {
      if (i.k === "kthumb") {
        r += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var a = i.k === Io ? '<span class="smark">' + (In ? "▼" : "▲") + "</span>" : "";
      r += `<div class="col-cell header-cell" onclick="doSort('` + i.k + `')"` + (i.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + i.l + a + "</div>";
    }
  }), r += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var l = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), o = !1;
  t.forEach(function(i) {
    var a = i._fc, s = l.indexOf(a) >= 0;
    !o && !s && t.filter(function(u) {
      return l.indexOf(u._fc) >= 0;
    }).length > 0 && (r += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', o = !0), r += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', r += `<div class="col-name" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (i.name || i.symbol) + dc(a, ".52em") + '</div><div class="scode">' + a + "</div></div>", r += `<div class="col-spark" onclick="openSparkModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + i.symbol + '"></canvas></div>', Rr.forEach(function(u) {
      if (Hn[u.k]) {
        if (u.k === "kthumb") {
          r += `<div class="col-cell" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + i.symbol + '"></canvas></div>';
          return;
        }
        var p = i[u.k], f = u.k === "change_5d", c = "col-cell " + (u.c || "") + " " + zh(u.k, p) + (f ? " col-5d-btn" : "");
        r += '<div class="' + c + '"' + (f ? ` onclick="open5DayModal('` + a + "','" + (i.name || i.symbol) + `')"` : "") + ">" + Nh(p, u.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + a + `',event)" style="cursor:pointer;color:` + (s ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + a + "','" + zn(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var a = document.getElementById("sp_" + i.symbol);
    a && Ah(i._fc, a);
  }), t.forEach(function(i) {
    var a = document.getElementById("kt_" + i.symbol);
    a && wc(i._fc, a);
  });
}
function Jv(e) {
  e !== "kthumb" && (Io === e ? In = !In : (Io = e, In = !0), document.getElementById("sortDirBtn").textContent = In ? "↓ 降序" : "↑ 升序", dn());
}
var Nn = [], ru = {}, Pe = localStorage.getItem("wlCurrentGroup") || null;
Er(Pe) || (Pe = null);
function Zv() {
  return Nn;
}
function qv() {
}
function yc() {
  var e = {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function Dl(e) {
  return ru[e] || null;
}
function It(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function zn(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Er(e) {
  if (e == null) return null;
  for (var t = 0; t < Nn.length; t++)
    if (Nn[t].name === e) return Nn[t];
  return null;
}
function Ko() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = Wn(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (Pe === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    Nn.forEach(function(l) {
      r += '<span class="group-chip' + (Pe === l.name ? " on" : "") + `" onclick="selectGroup('` + zn(l.name) + `')">` + It(l.name) + " (" + n(l) + ")" + (Pe === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, xc();
  }
}
function xc() {
  var e = document.getElementById("tableWrap");
  if (e && be && !Wo()) {
    var t = be.getBoundingClientRect(), n = window.innerHeight;
    try {
      for (var r = be.parentElement; r && r !== document.documentElement; ) {
        var l = getComputedStyle(r).overflowY;
        if ((l === "hidden" || l === "scroll" || l === "auto") && r.getBoundingClientRect().height < window.innerHeight + 40) {
          var o = r.getBoundingClientRect().bottom;
          o > 0 && o < n && (n = o);
          break;
        }
        r = r.parentElement;
      }
    } catch {
    }
    var i = t.width && be.clientWidth ? t.width / be.clientWidth : 1;
    (!isFinite(i) || i <= 0) && (i = 1);
    var a = (n - t.top) / i - 2;
    a > 0 && Math.abs(be.clientHeight - a) > 2 && (be.style.minHeight = Math.ceil(a) + "px");
    var s = Math.max(200, Math.ceil((n - e.getBoundingClientRect().top) / i) - 2), u = parseFloat(e.style.height) || 0;
    Math.abs(u - s) > 1 && (e.style.height = s + "px");
  }
}
function Bh(e) {
  Pe = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), Ko(), dn();
}
function eg() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Er(e)) {
      alert("分组「" + e + "」已存在"), Bh(e);
      return;
    }
    var t = Gr(["watchlistGroupCreate"]);
    if (!t) {
      alert(zl);
      return;
    }
    Promise.resolve(t.call(gr.api, e)).then(function() {
      return Xr();
    }).catch(function(n) {
      alert("创建失败: " + (n && n.message || n));
    });
  }
}
function tg() {
  if (!yc()) {
    alert(zl);
    return;
  }
  if (Pe) {
    var e = Pe, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Er(t)) {
        alert("已存在同名分组");
        return;
      }
      var n = Gr(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(n.call(gr.api, Dl(e), t)).then(function() {
        return Pe = t, localStorage.setItem("wlCurrentGroup", t), Xr();
      }).catch(function(r) {
        alert("重命名失败: " + (r && r.message || r));
      });
    }
  }
}
function ng() {
  if (!yc()) {
    alert(zl);
    return;
  }
  if (Pe && confirm("删除分组「" + Pe + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Gr(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(gr.api, Dl(Pe))).then(function() {
      return Pe = null, localStorage.removeItem("wlCurrentGroup"), Xr();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function rg() {
  var e = Er(Pe);
  if (e) {
    var t = Wn(), n = {};
    xe.forEach(function(i) {
      n[i._fc] = i.name || i.symbol;
    });
    var r = t.filter(function(i) {
      return e.codes.indexOf(i) < 0;
    }), l = document.createElement("div");
    l.id = "batchAddOverlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var o = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    o += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + It(Pe) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', r.length ? (o += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', o += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', r.forEach(function(i) {
      var a = n[i] || i;
      o += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + i + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + It(a) + ' <span style="color:#8b93a5;font-size:10px">' + i + "</span></span></label>";
    }), o += "</div>", o += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : o += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', o += "</div>", l.innerHTML = o, Cr(l), l.onclick = function(i) {
      i.target === l && na();
    };
  }
}
function na() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function lg(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), Rh();
}
function Rh() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function og() {
  var e = Er(Pe);
  if (!e) {
    na();
    return;
  }
  var t = Gr(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(zl);
    return;
  }
  var n = Dl(Pe), r = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && r.indexOf(l.value) < 0 && r.push(l.value);
  }), na(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(gr.api, n, l) : t.call(gr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return Xr();
  });
}
Ko();
var Zl = {};
function Ah(e, t) {
  pc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && Oh(t, n.prices, n.last_close);
  }).catch(function() {
    Zl[e] = Date.now() + 6e4;
  });
}
function Oh(e, t, n) {
  for (var r = Un(e), l = r.ctx, o = r.w, i = r.h, a = 1 / 0, s = -1 / 0, u = 0; u < t.length; u++)
    t[u] < a && (a = t[u]), t[u] > s && (s = t[u]);
  a === s && (a -= 0.01, s += 0.01);
  var p = t[t.length - 1], f = n > 0 ? n : t[0], c = p >= f ? "#f04438" : "#12b76a";
  l.beginPath(), l.strokeStyle = c, l.lineWidth = 1;
  for (var h = 2, g = (o - h * 2) / (t.length - 1), u = 0; u < t.length; u++) {
    var m = h + u * g, x = i - h - (t[u] - a) / (s - a) * (i - h * 2);
    u === 0 ? l.moveTo(m, x) : l.lineTo(m, x);
  }
  l.stroke();
  var v = h + (t.length - 1) * g, d = i - h - (p - a) / (s - a) * (i - h * 2);
  l.fillStyle = c, l.beginPath(), l.arc(v, d, 2, 0, Math.PI * 2), l.fill();
}
var lu = {}, rt = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, si = {};
function ig(e) {
  rt.list.push(e), ou();
}
function ou() {
  for (; rt.active < rt.max && rt.list.length; ) {
    var e = Date.now();
    if (e < rt.pauseUntil) {
      setTimeout(ou, rt.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, rt.last + rt.gap - e), n = rt.list.shift();
    rt.active++, rt.last = e + t, setTimeout(function() {
      n(function(r) {
        rt.active--, r === !1 ? rt.fails++ : rt.fails = 0, rt.fails >= 3 && (rt.pauseUntil = Date.now() + 45e3, rt.fails = 0), ou();
      });
    }, t);
  }
}
function wc(e, t, n) {
  var r = lu[e];
  if (r && Date.now() - r.ts < 216e5) {
    iu(t, r.bars);
    return;
  }
  si[e] || (si[e] = 1, ig(function(l) {
    Ho(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete si[e];
      var a = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(a) || !i)) {
        var s = o.slice(-60);
        lu[e] = { ts: Date.now(), bars: s }, iu(a, s);
      }
    }).catch(function() {
      l(!1), delete si[e];
      var o = n || 0;
      o < 3 && t && setTimeout(function() {
        wc(e, t, o + 1);
      }, [6e3, 18e3, 45e3][o]);
    });
  }));
}
function iu(e, t) {
  for (var n = Un(e), r = n.ctx, l = n.w, o = n.h, i = 1 / 0, a = -1 / 0, s = 0; s < t.length; s++)
    t[s].low < i && (i = t[s].low), t[s].high > a && (a = t[s].high);
  i === a && (i -= 0.01, a += 0.01);
  for (var u = l / t.length, p = Math.max(1, u * 0.55), s = 0; s < t.length; s++) {
    var f = t[s], c = f.close >= f.open, h = u * s + u / 2, g = o - 1 - (f.high - i) / (a - i) * (o - 2), m = o - 1 - (f.low - i) / (a - i) * (o - 2), x = o - 1 - (f.open - i) / (a - i) * (o - 2), v = o - 1 - (f.close - i) / (a - i) * (o - 2), d = c ? "#f04438" : "#12b76a";
    r.strokeStyle = d, r.lineWidth = 1, r.beginPath(), r.moveTo(h, g), r.lineTo(h, m), r.stroke(), r.fillStyle = d, r.fillRect(h - p / 2, Math.min(x, v), p, Math.max(1, Math.abs(v - x)));
  }
}
var Ht = [], Kt = [], ft = [], kc = [], he = [], Ur = 0, Jn = 0, Ee = "", Bt = null, We = -1, pe = [], gt = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function Ln(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function ag(e) {
  gt[e] = !gt[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = gt[e] ? "1" : "0.35", t.style.textDecoration = gt[e] ? "none" : "line-through"), pn(Ht, Kt, We);
}
function Pl(e) {
  if (!pe || !pe.length) return;
  var t = null;
  if (e >= 0 && he[e]) {
    for (var n = he[e].mIdx, r = 0; r < pe.length; r++)
      if (pe[r].mIdx === n) {
        t = pe[r];
        break;
      }
    if (!t)
      for (var l = 1 / 0, r = 0; r < pe.length; r++) {
        var o = Math.abs(pe[r].mIdx - n);
        o < l && (l = o, t = pe[r]);
      }
  }
  if (t || (t = pe[pe.length - 1]), !t) return;
  function i(a, s) {
    var u = document.getElementById(a);
    u && (u.textContent = Ln(s), u.style.color = s >= 0 ? "#f04438" : "#12b76a");
  }
  i("val_main", t.main), i("val_super", t.super), i("val_large", t.large), i("val_mid", t.mid), i("val_small", t.small);
}
function ra(e, t) {
  if (!e) return -1;
  var n = e.replace(":", "");
  if (n.length < 4) return -1;
  var r = parseInt(n.substring(0, 2), 10) * 60 + parseInt(n.substring(2, 4), 10);
  return t === "hk" ? r <= 720 ? Math.max(0, Math.min(150, r - 570)) : Math.max(150, Math.min(330, 150 + (r - 780))) : t === "us" ? Math.max(0, Math.min(390, r - 570)) : t === "global" ? Math.max(0, Math.min(390, r - 480)) : r <= 690 ? Math.max(0, Math.min(120, r - 570)) : Math.max(120, Math.min(240, 120 + (r - 780)));
}
function la(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    Bt && (clearInterval(Bt), Bt = null);
    return;
  }
  if (!Wo()) {
    if (!e && !zt(Ee)) {
      Bt && (clearInterval(Bt), Bt = null);
      var n = document.getElementById("sparkModalUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    for (var r = Ee, l = null, o = 0; o < xe.length; o++)
      if (xe[o]._fc === Ee) {
        l = xe[o];
        break;
      }
    pc(Ee, 0).then(function(a) {
      if (r === Ee && a.prices && a.prices.length > 0) {
        Ht = a.prices, Kt = a.amounts || [], ft = a.cumVols || [], kc = a.rawTimes || [], Jn = a.turnover_pct > 0 ? a.turnover_pct : l ? l.turnover_pct : 0, a.last_close > 0 && (Ur = a.last_close), pn(a.prices, Kt, We);
        var s = document.getElementById("sparkModalUpdateTime");
        s && (s.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(Ee) ? "" : "（已停止刷新）"));
      }
    }).catch(function() {
    });
    var i = Ee;
    kr(Ee) || hc(Ee, function(a) {
      i === Ee && (a && a.length > 0 ? (pe = a, Pl(We)) : wt = wt || "东财数据不可用", pn(Ht, Kt, We));
    });
  }
}
function sg() {
  wt = "", pe = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), pn(Ht, Kt, We), se[Ee] && (se[Ee].fundFlow = null, se[Ee].flowTs = 0), kr(Ee) || hc(Ee, function(t) {
    t && t.length > 0 && (pe = t, Pl(We)), pn(Ht, Kt, We);
  });
}
var au = 400;
function Tr(e) {
  e && (e.style.zIndex = ++au, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++au;
  })));
}
function Ma(e, t, n) {
  u0();
  var r = document.getElementById("etfHoldPop") ? { code: bo, name: Xh, lastClose: Ur } : null;
  Ee = e, Ur = n || 0, We = -1, Ht = [], Kt = [], ft = [], kc = [], he = [], pe = [], r && Jh(r), ba();
  var l = kr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + bc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, Cr(o), o.onclick = function(c) {
      c.target === o && jh();
    };
    var i = document.getElementById("sparkModalCanvas");
    i.addEventListener("mousemove", function(c) {
      Hh(c, i);
    }), i.addEventListener("mouseleave", function() {
      We = -1, document.getElementById("sparkTooltip").style.display = "none", Pl(-1), pn(Ht, Kt, -1);
    });
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var a = document.getElementById("sparkModalName");
  fc(e) ? (a.style.cursor = "pointer", a.title = "点击查看成分股") : (a.style.cursor = "", a.title = "");
  var s = document.getElementById("sparkFlowLegends");
  s && (s.style.display = l ? "none" : "flex");
  var u = document.getElementById("sparkModalTurnoverBox");
  u && (u.style.display = Yr(e) ? "none" : "inline"), o.style.display = "flex", Tr(o);
  var p = document.getElementById("sparkModalCanvas"), f = Un(p);
  f.ctx.fillStyle = Sr(p), f.ctx.fillRect(0, 0, f.w, f.h), la(!0), Bt && (clearInterval(Bt), Bt = null), zt(Ee) && (Bt = setInterval(function() {
    la(!1);
  }, 3e3));
}
function jh() {
  Bt && (clearInterval(Bt), Bt = null), We = -1, ba();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    Tc();
    var n = oa;
    oa = null, n && (Ma(n.code, n.name, n.lastClose), Cc(n.code, n.name));
  }
}
function Hh(e, t) {
  var n = document.getElementById("sparkTooltip");
  if (!he.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    We !== -1 && (We = -1, n.style.display = "none", Pl(-1), pn(Ht, Kt, -1));
    return;
  }
  for (var s = 0, u = 1 / 0, p = 0; p < he.length; p++) {
    var f = Math.abs(he[p].x - l);
    f < u && (u = f, s = p);
  }
  var c = We;
  We = s;
  var h = he[s];
  n.style.display = "block";
  var g = h.x + 15;
  g > r.width - 220 && (g = h.x - 220);
  var m = o - 80;
  m < 10 && (m = 10), n.style.left = g + "px", n.style.top = m + "px";
  var x = h.rawTime ? h.rawTime.length >= 4 ? h.rawTime.substring(0, 2) + ":" + h.rawTime.substring(2, 4) : h.rawTime : "", v = h.v, d = Ur > 0 ? Ur : Ht[0], y = d > 0 ? (v - d) / d * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = x, document.getElementById("sparkTooltipPrice").textContent = v.toFixed(2);
  var w = document.getElementById("sparkTooltipPct");
  w.textContent = (y >= 0 ? "+" : "") + y.toFixed(2) + "%", w.style.color = y >= 0 ? "#f04438" : "#12b76a";
  var C = document.getElementById("sparkTooltipExtraRow"), S = document.getElementById("sparkTooltipTurnover"), T = document.getElementById("sparkTooltipAmt"), _ = S ? S.parentElement : null, F = T ? T.parentElement : null;
  function I(M) {
    return M >= 1e8 ? (M / 1e8).toFixed(2) + "亿" : (M / 1e4).toFixed(0) + "万";
  }
  var k = Yr(Ee), P = "";
  if (!k)
    _ && (_.style.display = "block"), S && (S.textContent = h.toPct ? h.toPct.toFixed(2) + "%" : "0.00%"), h.amt && (P = "成交额: " + I(h.amt));
  else if (_ && (_.style.display = "none"), h.amt)
    P = "成交额: " + I(h.amt);
  else if (We >= 0 && ft.length > We) {
    var b = ft[We] - (We ? ft[We - 1] : 0);
    b > 0 && (P = "成交量: " + (b >= 1e8 ? (b / 1e8).toFixed(2) + "亿" : b >= 1e4 ? (b / 1e4).toFixed(1) + "万" : String(b)));
  }
  C && (C.style.display = !k || P ? "block" : "none"), F && (F.style.display = P ? "block" : "none", T && (T.textContent = P));
  var ue = document.getElementById("sparkTooltipFlowBox");
  if (!kr(Ee) && pe && pe.length > 0) {
    ue && (ue.style.display = "block");
    for (var H = null, N = 0; N < pe.length; N++)
      if (pe[N].mIdx === h.mIdx) {
        H = pe[N];
        break;
      }
    if (!H)
      for (var te = 1 / 0, N = 0; N < pe.length; N++) {
        var z = Math.abs(pe[N].mIdx - h.mIdx);
        z < te && (te = z, H = pe[N]);
      }
    if (H) {
      let M = function(R, B) {
        var U = document.getElementById(R);
        U && (U.textContent = Ln(B), U.style.color = B >= 0 ? "#f04438" : "#12b76a");
      };
      M("sparkTipMain", H.main), M("sparkTipSuper", H.super), M("sparkTipLarge", H.large), M("sparkTipMid", H.mid), M("sparkTipSmall", H.small);
    }
  } else
    ue && (ue.style.display = "none");
  s !== c && (Pl(s), pn(Ht, Kt, s));
}
function pn(e, t, n) {
  Ht = e, Kt = t || [];
  var r = document.getElementById("sparkModalCanvas");
  if (!r) return;
  var l = document.getElementById("sparkFlowRetry");
  l && (l.style.display = "none");
  var o = Un(r), i = o.ctx, a = o.w, s = o.h;
  if (i.fillStyle = Sr(r), i.fillRect(0, 0, a, s), !e || e.length < 1) return;
  var u = Ur > 0 ? Ur : e[0], p = 58, f = 65, c = 25, h = 35, g = a - p - f, m = s - c - h, x = kr(Ee), v = Ee.indexOf(".HK") >= 0, d = /\.US$/.test(Ee), y = Ee === "N225" || Ee === "KS11", w = y || d ? 390 : v ? 330 : 240;
  y && (x = !0);
  var C = (!ft.length || !ft.some(function(ie) {
    return ie > 0;
  })) && (!t.length || !t.some(function(ie) {
    return ie > 0;
  })), S, T, _, F, I;
  x && C ? (T = 0, F = 0, _ = 0, I = 0, S = m) : C ? (T = m * 0.78, _ = 0, I = 0, S = m - T - 8, F = c + S + 8) : x ? (T = 0, F = 0, S = m * 0.72, _ = m * 0.28, I = c + S + 4) : (S = m * 0.54, T = m * 0.24, F = c + S + 8, _ = m * 0.22 - 14, I = F + T + 6);
  for (var k = 0, P = 0, b = 0; b < e.length; b++) {
    var ue = e[b] - u;
    ue > k && (k = ue), ue < P && (P = ue);
  }
  var H = Math.max(k, -P) * 1.15;
  H < 1e-3 && (H = u * 5e-3 || 0.01);
  var N = u - H, te = u + H, z = c + S - (u - N) / (te - N) * S, M = ft.length > 0 ? ft[ft.length - 1] : 0, R = Jn > 0 ? Jn : 0.01, B = document.getElementById("sparkModalTurnoverVal");
  B && (B.textContent = Jn ? Jn.toFixed(2) + "%" : "0.00%");
  var U = document.getElementById("sparkModalPriceInfo");
  if (U && e.length > 0) {
    var fe = e[e.length - 1], Q = fe - u, Y = u > 0 ? Q / u * 100 : 0;
    U.innerHTML = '<span style="color:' + (Q >= 0 ? "#f04438" : "#12b76a") + '">' + fe.toFixed(2) + " (" + (Q >= 0 ? "+" : "") + Y.toFixed(2) + "%)</span>";
  }
  he = [];
  for (var ne = d ? "us" : y ? "global" : v ? "hk" : "cn", b = 0; b < e.length; b++) {
    var V = kc[b], ae = ra(V, ne);
    ae < 0 && (ae = e.length > 1 ? Math.round(b / (e.length - 1) * w) : b);
    var Ne = M > 0 && Jn > 0 ? ft[b] / M * Jn : 0, Ce = p + ae / w * g, ve = c + S - (e[b] - N) / (te - N) * S, q = c + S - Ne / R * S * 0.85;
    he.push({ x: Ce, y: ve, yTo: q, v: e[b], toPct: Ne, amt: t[b], rawTime: V, mIdx: ae });
  }
  i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1;
  for (var K = 0; K < 5; K++) {
    var J = c + K * S / 4;
    i.beginPath(), i.moveTo(p, J), i.lineTo(a - f, J), i.stroke();
  }
  if (he.length > 0) {
    var ge = c + S, we = e[e.length - 1], ze = we > u ? "rgba(239,68,68,0.12)" : we < u ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    i.beginPath(), i.moveTo(he[0].x, he[0].y);
    for (var $ = 1; $ < he.length; $++)
      i.lineTo(he[$].x, he[$].y);
    i.lineTo(he[he.length - 1].x, ge), i.lineTo(he[0].x, ge), i.closePath(), i.fillStyle = ze, i.fill();
  }
  i.strokeStyle = "rgba(255,255,255,.35)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(p, z), i.lineTo(a - f, z), i.stroke(), i.setLineDash([]);
  var ee = z;
  if (ee > c + S - 10 && (ee = c + S - 10), ee < c + 12 && (ee = c + 12), he.length > 1 && Jn > 0 && !Yr(Ee)) {
    i.strokeStyle = "#a855f7", i.lineWidth = 1.2, i.beginPath(), i.moveTo(he[0].x, he[0].yTo);
    for (var b = 1; b < he.length; b++)
      i.lineTo(he[b].x, he[b].yTo);
    i.stroke();
  }
  for (var b = 0; b < he.length - 1; b++) {
    var Ae = he[b].v >= u || he[b + 1].v >= u ? "#f04438" : "#12b76a";
    i.beginPath(), i.strokeStyle = Ae, i.lineWidth = 1.5, i.moveTo(he[b].x, he[b].y), i.lineTo(he[b + 1].x, he[b + 1].y), i.stroke();
  }
  var Oe = F + T / 2, je = 1e4;
  function $e(ie) {
    return Oe - ie / je * (T / 2);
  }
  if (!x && T > 0)
    if (i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1, i.strokeRect(p, F, g, T), i.strokeStyle = "rgba(255,255,255,.28)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(p, Oe), i.lineTo(a - f, Oe), i.stroke(), i.setLineDash([]), pe && pe.length > 0) {
      let ie = function(le, Qt, _t, Jr) {
        i.strokeStyle = Qt, i.lineWidth = _t, Jr ? i.setLineDash([5, 3]) : i.setLineDash([]), i.beginPath();
        for (var Qn = !1, Sn = 0; Sn < pe.length; Sn++) {
          var rn = pe[Sn];
          if (!(rn.mIdx < 0)) {
            var Bl = p + rn.mIdx / w * g, Qe = $e(rn[le]);
            Qn ? i.lineTo(Bl, Qe) : (i.moveTo(Bl, Qe), Qn = !0);
          }
        }
        i.stroke(), i.setLineDash([]);
      };
      for (var Ue = 0, $ = 0; $ < pe.length; $++) {
        var ke = pe[$];
        gt.main && Math.abs(ke.main) > Ue && (Ue = Math.abs(ke.main)), gt.super && Math.abs(ke.super) > Ue && (Ue = Math.abs(ke.super)), gt.large && Math.abs(ke.large) > Ue && (Ue = Math.abs(ke.large)), gt.mid && Math.abs(ke.mid) > Ue && (Ue = Math.abs(ke.mid)), gt.small && Math.abs(ke.small) > Ue && (Ue = Math.abs(ke.small));
      }
      Ue < 1e4 && (Ue = 1e4), je = Ue * 1.15, gt.small && ie("small", "#12b76a", 1.2, !1), gt.mid && ie("mid", "#38bdf8", 1.2, !1), gt.large && ie("large", "#f97316", 1.6, !1), gt.super && ie("super", "#f04438", 1.8, !1), gt.main && ie("main", "#facc15", 2.8, !0), i.textAlign = "right", i.font = "10px sans-serif", i.fillStyle = "#f04438", i.fillText("+" + Ln(je).replace("+", ""), p - 2, F + 10), i.fillStyle = "#ffffff", i.fillText("0轴", p - 2, Oe + 3), i.fillStyle = "#12b76a", i.fillText("-" + Ln(je).replace("+", ""), p - 2, F + T - 2), i.textAlign = "left", i.fillStyle = "#f04438", i.fillText("净流入", a - f + 4, F + 10), i.fillStyle = "#8b93a3", i.fillText("0.00", a - f + 4, Oe + 3), i.fillStyle = "#12b76a", i.fillText("净流出", a - f + 4, F + T - 2);
    } else {
      var l = document.getElementById("sparkFlowRetry");
      l && (l.style.display = wt ? "block" : "none");
      var at = document.getElementById("sparkFlowErrText");
      at && wt && (at.textContent = "资金流拉取失败: " + wt), i.fillStyle = wt ? "#f04438" : "#8b93a3", i.font = "11px sans-serif", i.textAlign = "center", i.fillText(wt ? "资金流拉取失败" : "正在拉取主力资金流向数据...", p + g / 2, F + T / 2 + 4);
    }
  if (_ > 0) {
    for (var He = 0, nt = null, b = 0; b < t.length; b++)
      t[b] > He && (He = t[b]);
    if (!(He > 0) && ft.length) {
      nt = new Array(ft.length);
      for (var b = 0; b < ft.length; b++)
        nt[b] = ft[b] - (b ? ft[b - 1] : 0), nt[b] > He && (He = nt[b]);
    }
    if (He > 0) {
      let ie = function(le) {
        return le >= 1e8 ? (le / 1e8).toFixed(1) + "亿" : le >= 1e4 ? (le / 1e4).toFixed(0) + "万" : String(Math.round(le));
      };
      for (var _e = Math.max(1, g / w * 0.75), b = 0; b < he.length; b++) {
        var Lt = he[b], Tt = nt ? nt[b] : Lt.amt, Je = Tt / He * _ * 0.88, mt = b === 0 ? u : e[b - 1];
        i.fillStyle = Lt.v >= mt ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", i.fillRect(Lt.x - _e / 2, I + _ - Je, _e, Je);
      }
      i.strokeStyle = "rgba(255,255,255,.15)", i.lineWidth = 1, i.beginPath(), i.moveTo(p, I - 3), i.lineTo(a - f, I - 3), i.stroke(), i.fillStyle = "#8b93a3", i.font = "9px sans-serif", i.textAlign = "right";
      for (var de = [[1, ie(He)], [0.5, ie(He / 2)], [0, "0"]], vt = 0; vt < de.length; vt++) {
        var $t = I + _ - de[vt][0] * _ * 0.88;
        i.fillText(de[vt][1], p - 2, $t + 3);
      }
      i.textAlign = "left";
    }
  }
  i.textAlign = "right", i.fillStyle = "#d1d5db", i.font = "11px sans-serif";
  for (var K = 0; K < 5; K++) {
    var oe = te - K * (te - N) / 4, J = c + K * S / 4;
    Math.abs(J - ee) < 16 || i.fillText(oe.toFixed(2), p - 2, J + 4);
  }
  i.textAlign = "left";
  for (var Se = u > 0 ? (te - u) / u * 100 : 0, st = u > 0 ? (N - u) / u * 100 : 0, K = 0; K < 5; K++) {
    var Ct = Se - K * (Se - st) / 4, J = c + K * S / 4;
    Math.abs(J - ee) < 18 || (i.fillStyle = Ct >= 0 ? "#f04438" : "#12b76a", i.fillText((Ct >= 0 ? "+" : "") + Ct.toFixed(2) + "%", a - f + 4, J + 4));
  }
  i.fillStyle = "#ffffff", i.font = "10px sans-serif", i.textAlign = "right", i.fillText("昨收", p - 2, ee - 8), i.fillText(u.toFixed(2), p - 2, ee + 4), i.textAlign = "left", i.fillText("0.00%", a - f + 4, ee + 3);
  var nn = _ > 0 ? I + _ : T > 0 ? F + T : c + S;
  i.fillStyle = "#d1d5db", i.font = "10px sans-serif", i.textAlign = "center";
  var $n = d ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : y ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : v ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if ($n.forEach(function(ie) {
    var le = p + ie.m / w * g;
    i.strokeStyle = "rgba(255,255,255,.15)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(le, c), i.lineTo(le, nn), i.stroke(), i.setLineDash([]), i.fillText(ie.l, le, s - h + 14);
  }), n !== void 0 && n >= 0 && n < he.length) {
    var E = he[n];
    if (i.strokeStyle = "rgba(255,255,255,0.7)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(E.x, c), i.lineTo(E.x, nn), i.stroke(), i.beginPath(), i.moveTo(p, E.y), i.lineTo(a - f, E.y), i.stroke(), i.setLineDash([]), i.fillStyle = E.v >= u ? "#f04438" : "#12b76a", i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.stroke(), !x && T > 0 && pe && pe.length > 0) {
      for (var A = null, j = 0; j < pe.length; j++)
        if (pe[j].mIdx === E.mIdx) {
          A = pe[j];
          break;
        }
      if (!A)
        for (var G = 1 / 0, j = 0; j < pe.length; j++) {
          var re = Math.abs(pe[j].mIdx - E.mIdx);
          re < G && (G = re, A = pe[j]);
        }
      if (A && gt.main) {
        var Le = $e(A.main);
        i.fillStyle = "#facc15", i.beginPath(), i.arc(E.x, Le, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, Le, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var At = "", Po = null, Ge = [], Pn = -1, Rt = null, vn = 0, er = 0, Vl = !1, $f = 0, Qf = 0, Ye = [];
function ug() {
  Br = !Br, localStorage.setItem("show5dVolume", Br ? "true" : "false"), Sc(), xn(Pn);
}
function Sc() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Br ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Br ? "#eab308" : "#8b93a3", e.style.borderColor = Br ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function su(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    Rt && (clearInterval(Rt), Rt = null);
    return;
  }
  if (!Wo()) {
    if (!e && !zt(At)) {
      Rt && (clearInterval(Rt), Rt = null);
      var n = document.getElementById("modal5dUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    var r = At;
    Ch(At, function(l) {
      if (r === At) {
        var o = document.getElementById("modal5dCanvas"), i = Un(o);
        if (!l || !l.trends || !l.trends.length) {
          Po || (i.ctx.fillStyle = Sr(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#f04438", i.ctx.textAlign = "center", i.ctx.fillText("未能获取到5日分时数据", i.w / 2, i.h / 2));
          return;
        }
        Po = l, Kh(l), xn(-1);
        var a = document.getElementById("modal5dUpdateTime");
        a && (a.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(At) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function cg(e, t) {
  At = e, Pn = -1, Po = null, Ge = [], er = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + bc, n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, Cr(n), n.onclick = function(i) {
      i.target === n && Uh();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      Ci(i, r);
    }), r.addEventListener("mouseleave", function() {
      Pn = -1, document.getElementById("modal5dTooltip").style.display = "none", Po && xn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = i.clientX - a.left, u = 58, p = 65, f = a.width - u - p, c = Math.max(0, Math.min(1, (s - u) / f)), h = Ge.length, g = h - er, m = Math.max(0, g - vn), x = m + c * Math.max(0, g - m - 1), v = i.deltaY > 0 ? 1 : -1, d = Math.ceil(vn * 0.15) || 20, y = Math.max(40, Math.min(h, vn + v * d)), w = x - c * Math.max(0, y - 1), C = w + y;
        w < 0 && (w = 0, C = y), C > h && (C = h, w = Math.max(0, h - y)), vn = y, er = Math.max(0, Math.round(h - C)), xn(-1), Ci(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Ge || !Ge.length) && (Vl = !1, vn = Ge.length, er = 0, Pn = -1, document.getElementById("modal5dTooltip").style.display = "none", xn(-1), Ci(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && (Vl = !0, r.style.cursor = "grabbing", $f = i.clientX, Qf = er);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!Vl || !Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = a.width - 58 - 65, u = s / vn, p = Math.round((i.clientX - $f) / u);
        er = Math.max(0, Math.min(Ge.length - vn, Qf + p)), xn(-1);
      }
    }), window.addEventListener("mouseup", function() {
      Vl && (Vl = !1, r.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, Sc(), n.style.display = "flex", Tr(n);
  var l = document.getElementById("modal5dCanvas"), o = Un(l);
  o.ctx.fillStyle = Sr(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#8b93a3", o.ctx.font = "14px sans-serif", o.ctx.textAlign = "center", o.ctx.fillText("正在拉取 5 日分时数据...", o.w / 2, o.h / 2), su(!0), Rt && (clearInterval(Rt), Rt = null), zt(At) && (Rt = setInterval(function() {
    su(!1);
  }, 15e3));
}
function Kh(e) {
  var t = e.trends || [];
  if (t.length) {
    var n = {}, r = [];
    t.forEach(function(m) {
      var x = m.split(",")[0], v = x.split(" ")[0];
      n[v] || (n[v] = [], r.push(v)), n[v].push(m);
    });
    for (var l = t[t.length - 1].split(","), o = parseFloat(l[2]), i = t[0].split(","), a = parseFloat(i[1]) || parseFloat(i[2]), s = null, u = 0; u < xe.length; u++)
      if (xe[u]._fc === At) {
        s = xe[u];
        break;
      }
    var p = a;
    s && typeof s.change_5d == "number" && s.change_5d !== 0 && (p = +(o / (1 + s.change_5d / 100)).toFixed(2));
    for (var f = {}, c = 0; c < r.length; c++) {
      var h = r[c];
      if (c === 0)
        f[h] = p > 0 ? p : a;
      else {
        var g = n[r[c - 1]];
        f[h] = parseFloat(g[g.length - 1].split(",")[2]);
      }
    }
    Ge = [], t.forEach(function(m) {
      var x = m.split(","), v = x[0].trim(), d = v.split(" "), y = d[0], w = d[1] || "", C = parseFloat(x[1]) || parseFloat(x[2]), S = parseFloat(x[2]), T = parseFloat(x[7]), _ = parseFloat(x[5]), F = parseFloat(x[6]) || 0, I = f[y] || S, k = I > 0 ? (S - I) / I * 100 : 0, P = Ta(F);
      Ge.push({
        dt: v,
        datePart: y,
        timePart: w,
        open: C,
        price: S,
        avg: isNaN(T) ? S : T,
        vol: _,
        amt: F,
        amtStr: P,
        dayPct: k
      });
    }), vn = Ge.length, er = 0;
  }
}
function Uh() {
  Rt && (clearInterval(Rt), Rt = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), Pn = -1;
}
function Ci(e, t) {
  var n = document.getElementById("modal5dTooltip");
  if (!Ye.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    Pn !== -1 && (Pn = -1, n.style.display = "none", xn(-1));
    return;
  }
  for (var s = 0, u = 1 / 0, p = 0; p < Ye.length; p++) {
    var f = Math.abs(Ye[p].x - l);
    f < u && (u = f, s = p);
  }
  var c = Pn;
  Pn = s;
  var h = Ye[s];
  n.style.display = "block";
  var g = h.x + 15;
  g > r.width - 210 && (g = h.x - 210);
  var m = o - 65;
  m < 10 && (m = 10), n.style.left = g + "px", n.style.top = m + "px";
  var x = h.datePart ? h.datePart.substring(5) : "", v = (x ? x + " " : "") + h.timePart;
  document.getElementById("modal5dTipTime").textContent = v, document.getElementById("modal5dTipPrice").textContent = h.price.toFixed(2);
  var d = document.getElementById("modal5dTipDayPct");
  d.textContent = (h.dayPct >= 0 ? "+" : "") + h.dayPct.toFixed(2) + "%", d.style.color = h.dayPct >= 0 ? "#f04438" : "#12b76a", s !== c && (document.getElementById("modal5dTipAvg").textContent = h.avg > 0 ? h.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = h.amtStr, xn(s));
}
function xn(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !Ge || !Ge.length)) {
    var n = Un(t), r = n.ctx, l = n.w, o = n.h;
    r.fillStyle = Sr(t), r.fillRect(0, 0, l, o);
    var i = Ge.length, a = i - er, s = Math.max(0, a - vn), u = Ge.slice(s, a);
    if (u.length) {
      for (var p = Ge[i - 1].price, f = null, c = 0; c < xe.length; c++)
        if (xe[c]._fc === At) {
          f = xe[c];
          break;
        }
      var h = Ge[0], g = h && h.open ? h.open : h ? h.price : 0, m = 0, x = g;
      f && typeof f.change_5d == "number" && f.change_5d !== 0 ? (m = f.change_5d, x = +(p / (1 + m / 100)).toFixed(2)) : g > 0 && (m = +((p - g) / g * 100).toFixed(2), x = g);
      var v = m >= 0 ? "#f04438" : "#12b76a", d = document.getElementById("modal5dPriceInfo");
      d && (d.innerHTML = '最新价：<b style="color:' + v + ';font-size:1.05em">' + p.toFixed(2) + "</b>");
      var y = document.getElementById("modal5dChange5d");
      y && (y.style.background = m >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", y.style.border = "1px solid " + (m >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), y.style.color = v, y.textContent = "5日涨跌幅：" + (m >= 0 ? "+" : "") + m.toFixed(2) + "%");
      var w = 58, C = 65, S = 30, T = 35, _ = l - w - C, F = o - S - T, I = Br, k, P, b;
      I ? (k = F * 0.72, P = F * 0.28, b = S + k + 4) : (k = F, P = 0, b = S + k);
      for (var ue = 0, H = 0, N = 0; N < u.length; N++) {
        var te = u[N].price - x;
        te > ue && (ue = te), te < H && (H = te);
      }
      var z = Math.max(ue, -H) * 1.12;
      z < 1e-3 && (z = x * 0.01);
      var M = x - z, R = x + z, B = S + k - (x - M) / (R - M) * k;
      Ye = [];
      for (var U = u.length, N = 0; N < U; N++) {
        var fe = w + N / Math.max(1, U - 1) * _, Q = S + k - (u[N].price - M) / (R - M) * k, Y = S + k - (u[N].avg - M) / (R - M) * k, ne = Object.assign({}, u[N]);
        ne.x = fe, ne.y = Q, ne.yAvg = Y, Ye.push(ne);
      }
      r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
      for (var V = 0; V < 5; V++) {
        var ae = S + V * k / 4;
        r.beginPath(), r.moveTo(w, ae), r.lineTo(l - C, ae), r.stroke();
      }
      for (var Ne = [], Ce = [], ve = "", N = 0; N < Ye.length; N++) {
        var q = Ye[N];
        ve && q.datePart !== ve && (Ce.length && Ne.push(Ce), Ce = []), Ce.push(q), ve = q.datePart;
      }
      if (Ce.length && Ne.push(Ce), Ye.length > 0) {
        var K = S + k;
        r.fillStyle = m >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Ne.forEach(function(oe) {
          if (oe.length) {
            r.beginPath(), r.moveTo(oe[0].x, K), r.lineTo(oe[0].x, oe[0].y);
            for (var Se = 1; Se < oe.length; Se++)
              r.lineTo(oe[Se].x, oe[Se].y);
            r.lineTo(oe[oe.length - 1].x, K), r.closePath(), r.fill();
          }
        });
      }
      for (var J = [], ge = { dateStr: u[0].datePart, startX: Ye[0].x, endX: Ye[0].x }, N = 1; N < U; N++) {
        var we = u[N - 1].datePart, ze = u[N].datePart;
        if (ze !== we) {
          ge.endX = Ye[N - 1].x, J.push(ge);
          var $ = Ye[N].x;
          r.strokeStyle = "rgba(234,179,8,0.45)", r.lineWidth = 1, r.setLineDash([4, 4]), r.beginPath(), r.moveTo($, S), r.lineTo($, S + k + P), r.stroke(), r.setLineDash([]), ge = { dateStr: ze, startX: $, endX: $ };
        } else
          ge.endX = Ye[N].x;
      }
      J.push(ge), r.font = "11px sans-serif", r.textAlign = "center", r.fillStyle = "#eab308", J.forEach(function(oe) {
        var Se = (oe.startX + oe.endX) / 2, st = oe.dateStr ? oe.dateStr.substring(5) : "";
        r.fillText(st, Se, S - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(w, B), r.lineTo(l - C, B), r.stroke(), r.setLineDash([]);
      var ee = B;
      if (ee > S + k - 10 && (ee = S + k - 10), ee < S + 12 && (ee = S + 12), r.strokeStyle = "#eab308", r.lineWidth = 1.2, Ne.forEach(function(oe) {
        if (oe.length) {
          r.beginPath(), r.moveTo(oe[0].x, oe[0].yAvg);
          for (var Se = 1; Se < oe.length; Se++)
            r.lineTo(oe[Se].x, oe[Se].yAvg);
          r.stroke();
        }
      }), r.strokeStyle = "#38bdf8", r.lineWidth = 1.5, Ne.forEach(function(oe) {
        if (oe.length) {
          r.beginPath(), r.moveTo(oe[0].x, oe[0].y);
          for (var Se = 1; Se < oe.length; Se++)
            r.lineTo(oe[Se].x, oe[Se].y);
          r.stroke();
        }
      }), I && P > 0) {
        for (var Ae = 0, N = 0; N < U; N++)
          u[N].amt > Ae && (Ae = u[N].amt);
        if (Ae > 0)
          for (var Oe = Math.max(1, _ / U * 0.9), N = 0; N < U; N++) {
            var q = Ye[N], je = q.amt / Ae * P * 0.88, $e = N === 0 ? x : u[N - 1].price;
            r.fillStyle = q.price >= $e ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", r.fillRect(q.x - Oe / 2, b + P - je, Oe, je);
          }
      }
      r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
      for (var V = 0; V < 5; V++) {
        var Ue = R - V * (R - M) / 4, ae = S + V * k / 4;
        Math.abs(ae - ee) < 14 || r.fillText(Ue.toFixed(2), w - 4, ae + 4);
      }
      r.textAlign = "left";
      for (var ke = x > 0 ? (R - x) / x * 100 : 0, at = x > 0 ? (M - x) / x * 100 : 0, V = 0; V < 5; V++) {
        var He = ke - V * (ke - at) / 4, ae = S + V * k / 4;
        Math.abs(ae - ee) < 14 || (r.fillStyle = He >= 0 ? "#f04438" : "#12b76a", r.fillText((He >= 0 ? "+" : "") + He.toFixed(2) + "%", l - C + 4, ae + 4));
      }
      r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("5日基准", w - 4, ee - 2), r.fillText(x.toFixed(2), w - 4, ee + 10), r.textAlign = "left", r.fillText("0.00%", l - C + 4, ee + 3);
      var nt = At.indexOf(".HK") >= 0, _e = S + k + P;
      r.fillStyle = "#8b93a3", r.font = "10px sans-serif";
      var Lt = vn < Ge.length * 0.75;
      if (!Lt)
        J.forEach(function(oe) {
          var Se = oe.endX - oe.startX;
          if (!(Se < 35)) {
            var st = "09:30", Ct = nt ? "12:00/13:00" : "11:30/13:00", nn = nt ? "16:00" : "15:00";
            At === "N225" ? (st = "08:00", Ct = "10:30/11:30", nn = "14:30") : At === "KS11" ? (st = "08:00", Ct = "11:15", nn = "14:30") : /\.US$/.test(At) && (st = "09:30", Ct = "12:30", nn = "16:00"), r.textAlign = "left", r.fillText(st, oe.startX + 2, _e + 16), r.textAlign = "center", r.fillText(Ct, (oe.startX + oe.endX) / 2, _e + 16), r.textAlign = "right", r.fillText(nn, oe.endX - 2, _e + 16);
          }
        });
      else
        for (var Tt = 5, Je = 0; Je < Tt; Je++) {
          var mt = Math.round(Je / (Tt - 1) * (Ye.length - 1)), de = Ye[mt];
          if (de) {
            var vt = de.timePart || "";
            (Je === 0 || Je === Tt - 1 || mt > 0 && de.datePart !== Ye[mt - 1].datePart) && (vt = (de.datePart ? de.datePart.substring(5) + " " : "") + vt), r.textAlign = Je === 0 ? "left" : Je === Tt - 1 ? "right" : "center";
            var $t = Je === 0 ? de.x + 2 : Je === Tt - 1 ? de.x - 2 : de.x;
            r.fillText(vt, $t, _e + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ye.length) {
        var q = Ye[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(q.x, S), r.lineTo(q.x, _e), r.stroke(), r.beginPath(), r.moveTo(w, q.y), r.lineTo(l - C, q.y), r.stroke(), r.setLineDash([]), r.fillStyle = "#8b93a3", r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var Z = [], Dn = "", yt = 999, Cn = 0, bn = 0, or = 0, Xn = !1, Yf = 0, Gf = 0, Yt = !1, pt = -1;
function _i(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function Wh(e, t, n, r) {
  if (u0(), Dn = e, yt = 999, Cn = 0, Xn = !1, Yt = !1, pt = -1, Lg(e), bn = n || 0, or = r || 0, !bn || !or) {
    for (var l = 0; l < xe.length; l++)
      if (xe[l]._fc === e) {
        bn || (bn = xe[l].float_mcap_yi || 0), or || (or = xe[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + bc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, Cr(o), o.onclick = function(u) {
      u.target === o && Vh();
    };
    var i = document.getElementById("klineConcepts");
    i.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var a = document.getElementById("klineModalCanvas");
    a.addEventListener("mousemove", function(u) {
      Xn || cu(u, a);
    }), a.addEventListener("mouseleave", function() {
      Xn || (pt = -1, document.getElementById("klineTooltip").style.display = "none", Zt(Z, -1));
    }), a.addEventListener("wheel", function(u) {
      if (u.preventDefault(), !(!Z || !Z.length)) {
        var p = yt, f = pt, c = f >= 0 && f < p ? (f + 0.5) / p : 1, h = Math.ceil(p * 0.12) || 3;
        if (yt = Math.max(15, Math.min(Z.length, p + (u.deltaY > 0 ? 1 : -1) * h)), yt !== p) {
          if (c < 1) {
            var g = Z.length - Cn - p + f;
            Cn = Math.round(Math.max(0, Math.min(Z.length - yt, Z.length - g - (1 - c) * yt - 0.5)));
          }
          _i(yt), Xn ? Zt(Z, -1) : (pt = -1, cu(u, a));
        }
      }
    }, { passive: !1 }), a.addEventListener("dblclick", function(u) {
      u.preventDefault(), !(!Z || !Z.length) && (Cn = 0, yt = 999, pt = -1, _i(999), Zt(Z, -1));
    }), a.addEventListener("mousedown", function(u) {
      u.button !== 0 || !Z || !Z.length || (u.preventDefault(), Xn = !0, a.style.cursor = "grabbing", pt = -1, Yf = u.clientX, Gf = Cn, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(u) {
      if (!(!Xn || !Z || !Z.length)) {
        var p = a.getBoundingClientRect(), f = _c(p.width), c = f / yt, h = Math.round((u.clientX - Yf) / c);
        Cn = Math.max(0, Math.min(Z.length - yt, Gf + h)), Zt(Z, -1);
      }
    }), window.addEventListener("mouseup", function() {
      Xn && (Xn = !1, a.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var s = document.getElementById("klineFlowHeader");
  s && (s.style.display = "none"), o.style.display = "flex", Tr(o), _i(999), $h(), Ia(e);
}
function Ia(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = Sr(t), n.fillRect(0, 0, t.width, t.height);
  }
  Z = [];
  var r = e;
  Ho(e).then(function(l) {
    if (r === Dn) {
      if (!l || !l.length) {
        Z = [];
        var o = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
        if (o && i && o.style.display === "flex") {
          var a = i.getContext("2d");
          a.clearRect(0, 0, i.width, i.height), a.fillStyle = "#1a2029", a.fillRect(0, 0, i.width, i.height), a.fillStyle = "#8b93a5", a.font = "13px sans-serif", a.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
        }
        return;
      }
      Z = l, pt = -1;
      try {
        window._mfKlineLoadTs = Date.now();
      } catch {
      }
      yt >= 999 && (yt = Z.length), e0(e, bn), Zt(Z, -1), Ih(e, function(s) {
        if (r === Dn && s && Object.keys(s).length > 0) {
          var u = !1;
          Z.forEach(function(p) {
            var f = p.date.trim(), c = s[f] || s[f.replace(/-/g, "")];
            c ? (p.mainFlow = c.main, p.superFlow = c.super, p.largeFlow = c.large, u = !0) : p.mainFlow = null;
          }), Yt = u, Zt(Z, pt >= 0 ? pt : -1);
        }
      });
    }
  }, function() {
    if (r === Dn) {
      var l = document.getElementById("klineModal"), o = document.getElementById("klineModalCanvas");
      if (l && o && l.style.display === "flex") {
        var i = o.getContext("2d");
        i.fillStyle = "#1a2029", i.fillRect(0, 0, o.width, o.height), i.fillStyle = "#8b93a5", i.font = "13px sans-serif", i.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
    }
  });
}
function Vh() {
  document.getElementById("klineModal").style.display = "none", s0();
}
function $h(e) {
  var t = document.getElementById("klineIndustry"), n = document.getElementById("klineConcepts");
  t && (t.textContent = ""), n && (n.textContent = "");
}
function fg(e) {
}
function dg() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", Tr(e);
    var t = document.getElementById("autoScaleChk");
    t && (t.checked = localStorage.getItem("autoScale") !== "false");
    var n = document.getElementById("proxyBaseInput");
    if (n)
      try {
        n.value = localStorage.getItem("wl.proxyBase") || "";
      } catch {
      }
    var r = document.getElementById("fuyaoKeyInput");
    if (r)
      try {
        r.value = localStorage.getItem("wl.fuyaoKey") || "";
      } catch {
      }
  }
}
function pg() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function hg() {
  var e = document.getElementById("proxyBaseInput");
  if (e) {
    var t = (e.value || "").trim().replace(/\/+$/, "");
    try {
      t ? localStorage.setItem("wl.proxyBase", t) : localStorage.removeItem("wl.proxyBase");
    } catch {
    }
    var n = document.getElementById("proxyStatus");
    n && (n.textContent = "已保存 ✓", setTimeout(function() {
      n.textContent = "";
    }, 2e3));
  }
}
function mg() {
  var e = document.getElementById("fuyaoKeyInput");
  if (e) {
    var t = (e.value || "").trim();
    try {
      t ? localStorage.setItem("wl.fuyaoKey", t) : localStorage.removeItem("wl.fuyaoKey");
    } catch {
    }
    var n = document.getElementById("fuyaoKeyStatus");
    n && (n.textContent = "已保存 ✓", setTimeout(function() {
      n.textContent = "";
    }, 2e3));
  }
}
function Qh() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return be.style.zoom ? (be.style.zoom = "", !0) : !1;
    var e = be && be.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, n = String(t);
    return be.style.zoom !== n ? (be.style.zoom = n, !0) : !1;
  } catch {
    return !1;
  }
}
function vg(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Qh() && dn();
}
var Yh = "themeMode";
function Uo() {
  return localStorage.getItem(Yh) || "dark";
}
function Ec() {
  var e = Uo();
  if (e !== "auto") return e;
  try {
    var t = document.documentElement;
    if (t.classList.contains("dark")) return "dark";
    var n = "";
    try {
      n = getComputedStyle(t).colorScheme || "";
    } catch {
    }
    return /dark/i.test(n) ? "dark" : "light";
  } catch {
    return "dark";
  }
}
function Pa() {
  be && be.classList.toggle("theme-light", Ec() === "light"), zg();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[Uo()]);
}
function Gh(e) {
  localStorage.setItem(Yh, e), Pa();
}
function gg() {
  var e = ["dark", "light", "auto"];
  Gh(e[(e.indexOf(Uo()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      Uo() === "auto" && Pa();
    });
  } catch {
  }
function yg() {
  xc(), dn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && pn(Ht, Kt, We);
  } catch {
  }
  try {
    Po && xn(-1);
  } catch {
  }
  try {
    Z.length && Zt(Z, pt >= 0 ? pt : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  try {
    var e = document.getElementById("klineModal");
    e && e.style.display === "flex" && Z.length && Zt(Z, pt >= 0 ? pt : -1);
  } catch {
  }
  try {
    var t = document.getElementById("sparkModal");
    t && t.style.display === "flex" && pn(Ht, Kt, We);
  } catch {
  }
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden)
    try {
      var e = document.getElementById("sparkModal");
      e && e.style.display === "flex" && la(!1);
      var t = document.getElementById("klineModal");
      t && t.style.display === "flex" && Dn && Date.now() - (window._mfKlineLoadTs || 0) > 6e4 && Ia(Dn);
    } catch {
    }
});
function xg(e, t) {
  var n = Wn().indexOf(e) < 0, r = Gr(n ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!r) {
    alert(zl);
    return;
  }
  Promise.resolve(r.call(gr.api, e)).then(function() {
    return Xr();
  }).catch(function(l) {
    alert((n ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var bo = "", Bn = null, ui = "", Xh = "", yn = { key: "wpct", dir: -1 }, wg = {}, Xf = {}, oa = null;
function Tc() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function Jh(e) {
  Tc(), oa = null;
  var t = document.getElementById("sparkModal"), n = t ? t.querySelector(":scope > div") : null;
  if (!(!n || t.style.display === "none")) {
    var r = n.cloneNode(!0);
    Array.prototype.forEach.call(r.querySelectorAll("[onclick],[onmouseover],[onmouseout]"), function(s) {
      s.removeAttribute("onclick"), s.removeAttribute("onmouseover"), s.removeAttribute("onmouseout");
    });
    for (var l = n.querySelectorAll("canvas"), o = r.querySelectorAll("canvas"), i = 0; i < l.length && i < o.length; i++)
      try {
        o[i].width = l[i].width, o[i].height = l[i].height, o[i].getContext("2d").drawImage(l[i], 0, 0);
      } catch {
      }
    var a = document.createElement("div");
    a.id = "sparkUnderlay", a.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (au || 400), a.appendChild(r), Cr(a), oa = e;
  }
}
function ba() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), bo = "", Bn = null;
}
function kg() {
  fc(Ee) && Cc(Ee, document.getElementById("sparkModalName").textContent);
}
function Sg(e) {
  yn.key === e ? yn.dir = -yn.dir : (yn.key = e, yn.dir = e === "name" ? 1 : -1), kl();
}
function el(e) {
  return yn.key !== e ? "" : yn.dir < 0 ? "▼" : "▲";
}
function Zh() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + el("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + el("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + el("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + el("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + el("mcap") + "</span>";
}
function kl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = Zh()), Bn === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!Bn.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = yn.key, r = yn.dir, l = Bn.slice().sort(function(x, v) {
      if (n === "name") return r * (x.name || "").localeCompare(v.name || "", "zh");
      var d = x[n] == null ? -1 / 0 : x[n], y = v[n] == null ? -1 / 0 : v[n];
      return r * (d - y);
    }), o = "", i = Wn(), a = 0; a < l.length; a++) {
      var s = l[a], u = wl(s.code), p = u && i.indexOf(u) >= 0, f = s.pct == null ? "--" : (s.pct > 0 ? "+" : "") + s.pct.toFixed(2) + "%", c = s.price == null ? "--" : (+s.price).toFixed(3).replace(/\.?0+$/, ""), h = s.wpct == null ? "--" : (+s.wpct).toFixed(2) + "%", g = s.mcap == null ? "--" : (s.mcap / 1e8).toFixed(0) + "亿", m = s.pct == null ? "#8b93a5" : s.pct > 0 ? "#f04438" : s.pct < 0 ? "#12b76a" : "#8b93a5";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + s.code + "','" + zn(s.name) + "'," + (s.fmcap == null ? 0 : s.fmcap / 1e8) + "," + (s.mcap == null ? 0 : s.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + It(s.name) + dc(s.code) + ' <span style="color:#8b93a5;font-size:10px">' + s.code + "</span></span>" + (u ? `<span onclick="event.stopPropagation();toggleWatch('` + u + "','" + zn(s.name) + `')" title="` + (p ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (p ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + c + '</span><span style="width:54px;text-align:right;color:' + m + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + u + "','" + zn(s.name) + "'," + (s.lastClose || 0) + ')" title="点击查看分时图">' + f + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + h + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function qh(e) {
  var t = bo === e ? Bn : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return wl(r.code) ? Ll(wl(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(Ea + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (bo === e) {
        var l = {};
        _a(r).forEach(function(o) {
          l[o._fc] = o;
        }), Bn.forEach(function(o) {
          var i = wl(o.code), a = l[i];
          a && (o.code = i, o.price = a.price || null, o.pct = a.change_pct, o.lastClose = a.last_close || 0, o.mcap = a.mcap_yi ? a.mcap_yi * 1e8 : o.mcap, o.fmcap = a.float_mcap_yi ? a.float_mcap_yi * 1e8 : null);
        }), kl();
      }
    }).catch(function() {
    });
  }
}
function Cc(e, t) {
  ba();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), Tr(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, a = window.innerWidth - 470 - 8;
  i > a && (i = Math.max(a, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", bo = e, Xh = t, Bn = null, ui = "", yn = { key: "wpct", dir: -1 }, kl();
  var s = wg[e];
  if (s && Date.now() - s.ts < 3e5) {
    Bn = s.list, ui = s.asof || "", ui && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + ui), kl(), qh(e);
    return;
  }
  if (Xf[e]) return;
  delete Xf[e], Bn = [], u("持仓数据需本地加速服务, 插件模式下不可用"), kl();
  function u(p) {
    var f = document.getElementById("ehRows");
    f && (f.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + p + "</div>");
  }
}
function Eg(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!Z || !Z.length) && (yt = e >= 999 ? Z.length : Math.min(e, Z.length), Cn = 0, Zt(Z, -1));
}
function Mi(e, t) {
  for (var n = [], r = 0; r < t.length; r++) {
    if (r < e - 1) {
      n.push(null);
      continue;
    }
    for (var l = 0, o = 0; o < e; o++) l += t[r - o].close;
    n.push(+(l / e).toFixed(2));
  }
  return n;
}
var Fo = !1, No = 0, uu = 100, Wr = null, pl = { endIdx: -1, result: null };
function _c(e) {
  var t = Fo && No > 0 && !!Wr;
  return e - 58 - (t ? 130 : 20);
}
function e0(e, t) {
  if (Fo = !1, No = 0, Wr = null, uu = 100, pl.endIdx = -1, pl.result = null, !(Yr(e) || e === "N225" || e === "KS11")) {
    var n = null;
    if (!(t > 0)) {
      for (var r = 0; r < xe.length; r++)
        if (xe[r]._fc === e) {
          n = xe[r];
          break;
        }
    }
    var l = t > 0 ? t : n && n.float_mcap_yi || 0;
    if (!(l <= 0 || !Z.length)) {
      var o = n && n.price > 0 ? n.price : Z[Z.length - 1].close;
      if (!(o <= 0)) {
        No = l * 1e8 / o, uu = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, a = -1 / 0, r = 0; r < Z.length; r++)
          Z[r].low < i && (i = Z[r].low), Z[r].high > a && (a = Z[r].high);
        a <= i || (Wr = { pMin: i * 0.998, pMax: a * 1.002, bins: 220 }, Fo = !0);
      }
    }
  }
}
function t0(e) {
  if (!Fo || !Wr || e < 0 || e >= Z.length) return null;
  if (pl.endIdx === e) return pl.result;
  for (var t = Wr, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = Z[o], a = (i.vol || 0) * uu;
    if (!(a <= 0 || i.high <= 0)) {
      var s = Math.min(1, a / No);
      if (!(s <= 0)) {
        for (var u = 0; u < n; u++) l[u] *= 1 - s;
        var p, f, c, h;
        i.high <= i.low ? (c = i.close, h = 0, p = f = Math.max(0, Math.min(n - 1, Math.round((c - t.pMin) / r)))) : (c = i.amt > 0 ? i.amt / a : (i.open + i.close + i.high + i.low) / 4, c < i.low ? c = i.low : c > i.high && (c = i.high), h = i.high - i.low, p = Math.max(0, Math.floor((i.low - t.pMin) / r)), f = Math.min(n - 1, Math.ceil((i.high - t.pMin) / r)));
        for (var g = 0, u = p; u <= f; u++) {
          var m = t.pMin + (u + 0.5) * r, x = h === 0 ? 1 : 1 - Math.abs(m - c) / h;
          x > 0 && (g += x);
        }
        if (g > 0)
          for (var v = s / g, u = p; u <= f; u++) {
            var d = t.pMin + (u + 0.5) * r, y = h === 0 ? 1 : 1 - Math.abs(d - c) / h;
            y > 0 && (l[u] += y * v);
          }
      }
    }
  }
  for (var w = 0, C = 0, S = 0, T = Z[e].close, u = 0; u < n; u++)
    if (!(l[u] <= 0)) {
      w += l[u];
      var m = t.pMin + (u + 0.5) * r;
      C += l[u] * m, m <= T && (S += l[u]);
    }
  if (w <= 0) return null;
  for (var _ = 0, F = 0, I = 0, u = 0; u < n; u++)
    if (_ += l[u], F === 0 && _ >= w * 0.05 && (F = t.pMin + (u + 0.5) * r), _ >= w * 0.95) {
      I = t.pMin + (u + 0.5) * r;
      break;
    }
  var k = { dist: l, profit: S / w, avgCost: C / w, p05: F, p95: I, binW: r };
  return pl.endIdx = e, pl.result = k, k;
}
function cu(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!Z || !Z.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = _c(r.width), i = e.clientX - r.left, a = pt;
  if (i < l || i > l + o) {
    pt = -1, n.style.display = "none", a !== -1 && Zt(Z, -1);
    return;
  }
  var s = Z.length - Cn, u = Math.max(0, s - yt), p = Z.slice(u, s);
  if (p.length) {
    var f = o / p.length, c = Math.floor((i - l) / f);
    c = Math.max(0, Math.min(p.length - 1, c)), pt = c, n.style.display = "block";
    var h = i - 215;
    h < 5 && (h = i + 15);
    var g = e.clientY - r.top - 80;
    if (g < 10 && (g = 10), n.style.left = h + "px", n.style.top = g + "px", c !== a) {
      var m = p[c], x = u + c, v = x > 0 ? Z[x - 1].close : m.open, d = m.close - v, y = v > 0 ? (d / v * 100).toFixed(2) : "0.00", w = m.amt || 0, C = Ta(w), S = "";
      if (Yt && m.mainFlow != null) {
        var T = m.mainFlow >= 0 ? "#f04438" : "#12b76a";
        S = '<div>主力净流入: <span style="color:' + T + ';font-weight:700">' + Ln(m.mainFlow) + "</span></div>";
      }
      n.innerHTML = "<div>日期: " + m.date + "</div><div>开盘: " + m.open.toFixed(2) + " 收盘: " + m.close.toFixed(2) + "</div><div>最高: " + m.high.toFixed(2) + " 最低: " + m.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (d >= 0 ? "#f04438" : "#12b76a") + '">' + (d >= 0 ? "+" : "") + y + "%</span></div><div>成交额: " + C + "</div>" + S, Zt(Z, c);
    }
  }
}
function Zt(e, t) {
  var n = document.getElementById("klineModalCanvas");
  if (!n) return;
  var r = Un(n), l = r.ctx, o = r.w, i = r.h;
  if (l.fillStyle = Sr(n), l.fillRect(0, 0, o, i), !e || !e.length) return;
  var a = e.length - Cn, s = Math.max(0, a - yt), u = e.slice(s, a), p = Mi(5, e).slice(s, a), f = Mi(10, e).slice(s, a), c = Mi(20, e).slice(s, a), h = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < u.length) {
    var m = u[t].close;
    if (h > 0 && m > 0) {
      var x = (h - m) / m * 100;
      g && (g.style.color = x >= 0 ? "#f04438" : "#12b76a", g.textContent = (x >= 0 ? "+" : "") + x.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var v = document.getElementById("klineFlowHeader"), d = document.getElementById("klineMainFlowVal");
  if (v && (v.style.display = Yt ? "inline" : "none"), Yt && d) {
    var y = t >= 0 && t < u.length ? u[t].mainFlow : u.length ? u[u.length - 1].mainFlow : null;
    y != null ? (d.textContent = Ln(y), d.style.color = y >= 0 ? "#f04438" : "#12b76a") : (d.textContent = "-", d.style.color = "#8b93a3");
  }
  var w = 58, C = 25, S = 35, T = Fo && No > 0 && !!Wr, _ = T ? 12 : 20, F = 118, I = 0, k = 0;
  T && (I = o - _ - F + 6, k = F - 12);
  var P = o - w - _ - (T ? F : 0), b = i - C - S, ue = Dn === "N225" || Dn === "KS11";
  ue && (Yt = !1);
  for (var H = 1 / 0, N = -1 / 0, te = 0, z = 0, M = 0; M < u.length; M++)
    if (u[M].low < H && (H = u[M].low), u[M].high > N && (N = u[M].high), u[M].amt > te && (te = u[M].amt), Yt && u[M].mainFlow != null) {
      var R = Math.abs(u[M].mainFlow);
      R > z && (z = R);
    }
  H === N && (H -= 1, N += 1);
  var B, U, fe, Q, Y;
  Yt ? (B = b * 0.54, U = b * 0.22, Q = C + B + 6, fe = b * 0.24 - 10, Y = Q + U + 4) : te > 0 ? (B = b * 0.72, U = 0, Q = 0, fe = b * 0.28, Y = C + B + 4) : (B = b, U = 0, Q = 0, fe = 0, Y = 0);
  var ne = fe > 0 ? Y + fe : C + B;
  function V(G) {
    return C + B - (G - H) / (N - H) * B;
  }
  l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1;
  for (var ae = 0; ae < 5; ae++) {
    var Ne = C + ae * B / 4;
    l.beginPath(), l.moveTo(w, Ne), l.lineTo(w + P, Ne), l.stroke();
  }
  l.strokeStyle = "rgba(255,255,255,.16)";
  var Ce = Yt ? Q - 3 : Y - 2;
  l.beginPath(), l.moveTo(0, Ce), l.lineTo(w + P, Ce), l.stroke(), Yt && (l.beginPath(), l.moveTo(0, Y - 2), l.lineTo(w + P, Y - 2), l.stroke());
  for (var ve = P / u.length, q = Math.max(1, ve * 0.72), M = 0; M < u.length; M++) {
    var K = u[M], J = w + M * ve + ve / 2, ge = K.close >= K.open, we = ge ? "#f04438" : "#12b76a";
    l.strokeStyle = we, l.lineWidth = 1.2, l.beginPath(), l.moveTo(J, V(K.high)), l.lineTo(J, V(K.low)), l.stroke();
    var ze = V(K.open), $ = V(K.close);
    l.fillStyle = we, l.fillRect(J - q / 2, Math.min(ze, $), q, Math.max(1, Math.abs(ze - $)));
  }
  var ee = Q + U / 2, Ae = (z > 0 ? z : 1e4) * 1.15;
  function Oe(G) {
    return ee - G / Ae * (U / 2 * 0.9);
  }
  if (Yt && U > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(w, Q, P, U), l.strokeStyle = "rgba(255,255,255,.28)", l.setLineDash([4, 4]), l.beginPath(), l.moveTo(w, ee), l.lineTo(w + P, ee), l.stroke(), l.setLineDash([]);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = w + M * ve + ve / 2;
      if (K.mainFlow != null) {
        var je = Oe(K.mainFlow), $e = K.mainFlow >= 0 ? je : ee, Ue = Math.max(1, Math.abs(ee - je));
        l.fillStyle = K.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, $e, q, Ue);
      }
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#f04438", l.fillText("+" + Ln(Ae).replace("+", ""), w - 4, Q + 10), l.fillStyle = "#ffffff", l.fillText("主力", w - 4, ee + 3), l.fillStyle = "#12b76a", l.fillText("-" + Ln(Ae).replace("+", ""), w - 4, Q + U - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("净流入", w - 4, Q + 21), l.fillText("净流出", w - 4, Q + U - 14), l.textAlign = "left", l.fillText("0", w + 4, ee + 3);
  }
  if (te > 0 && fe > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(w, Y, P, fe);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = w + M * ve + ve / 2, ge = K.close >= K.open, ke = K.amt / te * fe * 0.88;
      l.fillStyle = ge ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Y + fe - ke, q, ke);
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText(Ta(te), w - 4, Y + 10), l.fillText("0", w - 4, Y + fe - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("成交额", w - 4, Y + 21);
  }
  function at(G, re) {
    l.strokeStyle = re, l.lineWidth = 1.5, l.beginPath();
    for (var Le = !1, ie = 0; ie < G.length; ie++)
      if (G[ie] != null) {
        var le = w + ie * ve + ve / 2, Qt = V(G[ie]);
        Le ? l.lineTo(le, Qt) : (l.moveTo(le, Qt), Le = !0);
      }
    l.stroke();
  }
  at(p, "#eab308"), at(f, "#38bdf8"), at(c, "#a855f7"), l.textAlign = "right", l.fillStyle = "#d1d5db", l.font = "11px sans-serif";
  for (var ae = 0; ae < 5; ae++)
    l.fillText((N - ae * (N - H) / 4).toFixed(2), w - 4, C + ae * B / 4 + 4);
  l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#d1d5db";
  for (var He = Math.max(1, Math.floor(u.length / 4)), M = 0; M < u.length; M += He)
    l.fillText(u[M].date, w + M * ve + ve / 2, i - S + 14);
  if (T) {
    var nt = s + (t >= 0 && t < u.length ? t : u.length - 1), _e = t0(nt);
    if (_e) {
      var Lt = e[nt].close, Tt = Wr, Je = Tt.bins;
      l.fillStyle = "rgba(255,255,255,.035)", l.fillRect(I, C, k, B);
      for (var mt = 0, de = 0; de < Je; de++)
        _e.dist[de] > mt && (mt = _e.dist[de]);
      if (mt > 0)
        for (var ke = Math.max(1, B * _e.binW / (N - H)), de = 0; de < Je; de++) {
          var vt = _e.dist[de];
          if (!(vt <= 0)) {
            var $t = Tt.pMin + (de + 0.5) * _e.binW;
            if (!($t < H || $t > N)) {
              var oe = V($t), Se = vt / mt * (k - 4);
              l.fillStyle = $t <= Lt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", l.fillRect(I + 2, oe - ke / 2, Se, Math.max(1, ke - 0.5));
            }
          }
        }
      l.strokeStyle = "rgba(250,204,21,.75)", l.lineWidth = 1, l.setLineDash([3, 3]);
      var st = V(_e.avgCost);
      st >= C && st <= C + B && (l.beginPath(), l.moveTo(I, st), l.lineTo(I + k, st), l.stroke(), l.textAlign = "right", l.font = "9px sans-serif", l.fillStyle = "#facc15", l.fillText("成本 " + _e.avgCost.toFixed(2), I + k - 2, st - 3)), l.setLineDash([]), l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText("筹码分布", I + k / 2, C + 13);
      var Ct = C + B;
      l.fillStyle = "#d1d5db", l.fillText("获利 " + (_e.profit * 100).toFixed(1) + "%", I + k / 2, Ct + 15), l.fillText("成本 " + _e.avgCost.toFixed(2), I + k / 2, Ct + 30), l.font = "9px sans-serif", l.fillText("90%[" + _e.p05.toFixed(2) + "~" + _e.p95.toFixed(2) + "]", I + k / 2, Ct + 44);
    }
  }
  var nn = (T ? I + k : o - 10) - 59, $n = C + B + 58;
  l.textAlign = "center", l.font = "9px sans-serif";
  function E(G, re) {
    $n <= i - 6 && (l.fillStyle = re, l.fillText(G, nn, $n)), $n += 13;
  }
  if (or > 0 && E("总市值 " + (or < 1e4 ? or.toFixed(0) + "亿" : (or / 1e4).toFixed(2) + "万亿"), "#ffffff"), bn > 0 && E("流通市值 " + (bn < 1e4 ? bn.toFixed(0) + "亿" : (bn / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < u.length) {
    var K = u[t], J = w + t * ve + ve / 2, A = V(K.close);
    l.strokeStyle = "rgba(255,255,255,0.75)", l.lineWidth = 1, l.setLineDash([4, 4]), l.beginPath(), l.moveTo(J, C), l.lineTo(J, ne), l.stroke(), l.beginPath(), l.moveTo(w, A), l.lineTo(T ? I + k : o - _, A), l.stroke(), l.setLineDash([]);
    var j = K.close >= K.open ? "#f04438" : "#12b76a";
    if (l.fillStyle = j, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 2, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.stroke(), Yt && U > 0 && K.mainFlow != null) {
      var je = Oe(K.mainFlow);
      l.fillStyle = "#facc15", l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 1.5, l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.stroke();
    }
  }
}
function Tg(e, t) {
  t && t.stopPropagation();
  var n = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), r = n.indexOf(e);
  r >= 0 ? n.splice(r, 1) : n.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(n)), dn();
}
function Cg() {
  var e = document.getElementById("addStockInput").value, t = wl(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (Wn().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var n = Gr(["watchlistAdd", "watchlistAddStock"]);
  if (!n) {
    alert(zl);
    return;
  }
  Promise.resolve(n.call(gr.api, t, void 0, Pe ? Dl(Pe) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", Xr();
  }).catch(function(r) {
    alert("添加失败: " + (r && r.message || r));
  });
}
var ci = !1;
function fu() {
  xe.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + uc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', cc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Mc() {
  if (!ci) {
    ci = !0;
    var e = Wn();
    Th(), Eh(e).then(function(t) {
      if (ci = !1, zo(), !t.length) {
        fu();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), xe = [], e.forEach(function(r) {
        var l = n[r];
        l && xe.push(l);
      }), gc(), dn(), i0(), document.getElementById("stockCount").textContent = xe.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + uc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', cc(), Fh(xe).then(function() {
        dn();
      });
    }).catch(function() {
      ci = !1, zo(), fu();
    });
  }
}
var $l = "", Pr = null, Ii = !1, du = !1, Pi = "";
function _g() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function Jf(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function Zf() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Pi === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function Mg(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, Cr(n), n.onclick = function(o) {
    o.target === n && n0();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", $l = e, Pr = null, Ii = !1, du = !1, Pi = "", n.style.display = "flex", Tr(n), Ir();
  var r = _g();
  if (Jf(e) && r)
    Pi = "fuyao", Zf(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
      return o.json();
    }).then(function(o) {
      if ($l !== e) return;
      var i = o && o.code === 0 && o.data || null, a = i && i.items || [];
      function s(u) {
        return ("0" + u).slice(-2);
      }
      Pr = a.map(function(u) {
        var p = u.publish_time_ms ? new Date(u.publish_time_ms) : null, f = p ? p.getFullYear() + "-" + s(p.getMonth() + 1) + "-" + s(p.getDate()) + " " + s(p.getHours()) + ":" + s(p.getMinutes()) : "";
        return {
          title: u.title || "",
          url: u.jump_url || "",
          date: f,
          source: u.source || "",
          type: u.type === 100 ? "公告" : u.type === 2 ? "研报" : "新闻"
        };
      }), Ir();
    }).catch(function() {
      $l === e && (Pr = [], Ii = !0, Ir());
    });
  else if (Jf(e))
    du = !0, Ir();
  else {
    Pi = "em", Zf();
    var l = Vn();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(o) {
      return o.json();
    }).then(function(o) {
      $l === e && (Pr = o && o.items || [], Ir());
    }).catch(function() {
      $l === e && (Pr = [], Ii = !0, Ir());
    });
  }
}
function Ir() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", du) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Pr === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (Ii) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = Pr;
  if (!t.length) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">暂无相关资讯</div>';
    return;
  }
  var n = [], r = {};
  t.forEach(function(m) {
    var x = (m.date || "").split(" ")[0] || "--";
    r[x] || (r[x] = [], n.push(x)), r[x].push(m);
  });
  var l = ["日", "一", "二", "三", "四", "五", "六"];
  function o(m, x) {
    var v = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + m + " 12:00:00"), d = isNaN(v) ? "" : " 周" + l[v.getDay()];
    return It(m) + d + ' <span style="color:var(--muted);font-weight:400">' + x + "条</span>";
  }
  function i(m) {
    var x = m.type === "公告", v = m.type === "研报", d = x ? "background:rgba(56,189,248,.15);color:#38bdf8" : v ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", y = (m.date || "").split(" ")[1] || "", w = m.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + It(m.source) + "</span>" : "", C = m.url ? '<a href="' + It(m.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + It(m.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + It(m.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + d + '">' + (x ? "公告" : v ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + It(y) + "</span>" + w + "</div>" + C + "</div>";
  }
  var a = document.getElementById("newsModal"), s = a.firstElementChild;
  s.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var u = Math.ceil(t.length / 2) || 1, p = [];
  n.forEach(function(m) {
    for (var x = r[m], v = Math.max(1, Math.min(x.length, u)), d = 0; d < x.length; d += v) {
      var y = x.slice(d, d + v);
      p.push({ day: m, items: y, cnt: y.length });
    }
  });
  var f = [[], []], c = 0;
  p.forEach(function(m) {
    var x = c >= u ? 1 : 0;
    f[x].push(m), c += m.cnt;
  });
  function h(m) {
    return m.map(function(x) {
      return '<div style="text-align:center;font-size:11.5px;font-weight:700;color:#eab308;padding:2px 0 6px;position:sticky;top:-6px;background:var(--card)">' + o(x.day, x.cnt) + "</div>" + x.items.map(i).join("");
    }).join("");
  }
  function g(m, x) {
    return '<div style="flex:1 1 0;min-width:0;min-height:0;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;' + (x ? "padding-left:12px;border-left:1px solid var(--border)" : "padding-right:12px;border-right:1px solid var(--border)") + '">' + m + "</div>";
  }
  e.innerHTML = g(h(f[0]), !1) + g(h(f[1]), !0);
}
function n0() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function r0() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function l0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function Ic() {
  var e = Object.keys(Qr()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function Ig(e, t, n) {
  var r = Qr(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], sc(r), l0();
}
function Pg(e) {
  var t = Qr();
  delete t[e], sc(t), Pc();
}
function bg() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', Cr(e), e.onclick = function(t) {
    t.target === e && o0();
  }), Pc(), e.style.display = "flex", Tr(e);
}
function o0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Pc() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Qr(), n = Wn(), r = {};
    xe.forEach(function(i) {
      r[i._fc] = i.name || i.symbol;
    });
    var l = n.slice();
    if (Object.keys(t).forEach(function(i) {
      l.indexOf(i) < 0 && l.push(i);
    }), !l.length) {
      e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">先添加自选股</div>';
      return;
    }
    var o = '<div style="display:flex;align-items:center;gap:6px;padding:4px 2px;border-bottom:1px solid var(--border-soft);color:var(--muted);font-size:11px"><span style="flex:1;min-width:0">股票 / 现价</span><span style="width:86px">上限价</span><span style="width:86px">下限价</span><span style="width:24px"></span></div>';
    l.forEach(function(i) {
      for (var a = t[i] || {}, s = null, u = 0; u < xe.length; u++)
        if (xe[u]._fc === i) {
          s = xe[u];
          break;
        }
      var p = s && s.price ? s.price.toFixed(2) : "--", f = It(r[i] || i);
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + f + ' <span style="color:var(--muted);font-size:10px">' + It(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + p + '</b></span><input type="number" step="any" value="' + (a.hi || "") + `" placeholder="上限" onchange="setAlert('` + zn(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.hi && s && s.price >= a.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (a.lo || "") + `" placeholder="下限" onchange="setAlert('` + zn(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.lo && s && s.price <= a.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + zn(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function i0() {
  var e = Qr();
  if (Object.keys(e).length) {
    var t = r0(), n = [];
    xe.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && a0(n);
  }
}
var qf = null;
function a0(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(n) {
    return It(n);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(qf), qf = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(n) {
    try {
      new Notification("到价提醒", { body: n });
    } catch {
    }
  });
}
Ic();
Pa();
var Ql = null;
function zo() {
  if (Ql && clearTimeout(Ql), Wo()) {
    Ql = setTimeout(zo, 2e3);
    return;
  }
  if (!zt()) {
    Ql = setTimeout(zo, 6e4);
    return;
  }
  Ql = setTimeout(function() {
    Mc();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var gr = null, be = null;
function Cr(e) {
  (be || document.body).appendChild(e);
}
function Gr(e) {
  for (var t = {}, n = 0; n < e.length; n++)
    if (typeof t[e[n]] == "function") return t[e[n]];
  return null;
}
function Fg() {
  var e = {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), n = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, n]).then(function(r) {
    var l = r[0] && r[0].groups || [], o = r[1] || {}, i = o.symbols || o.list || [];
    ru = {};
    var a = [], s = {};
    l.forEach(function(h) {
      !h || !h.name || (ru[h.name] = h.id, s[h.name] = { name: h.name, codes: [] }, a.push(s[h.name]));
    });
    function u(h) {
      return String(typeof h == "string" ? h : h && (h.symbol || h.code) || "").toUpperCase();
    }
    function p(h) {
      if (h && typeof h == "object") {
        if (Array.isArray(h.group_ids)) return h.group_ids.map(function(g) {
          return String(g);
        });
        if (h.group_id != null) return [String(h.group_id)];
        if (h.groupId != null) return [String(h.groupId)];
        if (h.group != null) return [String(h.group)];
      }
      return [];
    }
    var f = {};
    l.forEach(function(h) {
      h && h.id != null && (f[String(h.id)] = s[h.name]);
    });
    var c = [];
    i.forEach(function(h) {
      var g = u(h);
      !g || c.indexOf(g) >= 0 || (c.push(g), p(h).forEach(function(m) {
        var x = f[m];
        x && x.codes.indexOf(g) < 0 && x.codes.push(g);
      }));
    }), c.length && (Mo = c), Nn = a, Pe && !Er(Pe) && (Pe = null);
  });
}
function Xr() {
  return Fg().then(function() {
    Ko(), dn();
  });
}
var fi = null;
function Ng() {
  if (fi) return fi;
  var e = {}, t = {}, n = !1;
  try {
    for (var r = 0; r < document.styleSheets.length; r++) {
      var l = null;
      try {
        l = document.styleSheets[r].cssRules;
      } catch {
        continue;
      }
      if (l)
        for (var o = 0; o < l.length; o++) {
          var i = l[o];
          if (!(!i.selectorText || !i.style)) {
            var a = i.selectorText, s = a === "html.dark" || a === ".dark" || a === "html.dark:root", u = a === ":root" || a === "html" || a === ":root:root" || a === "html:root";
            if (!(!s && !u))
              for (var p = 0; p < i.style.length; p++) {
                var f = i.style[p];
                f.charCodeAt(0) !== 45 || f.charCodeAt(1) !== 45 || (s ? (t[f] = i.style.getPropertyValue(f).trim(), n = !0) : e[f] = i.style.getPropertyValue(f).trim());
              }
          }
        }
    }
  } catch {
  }
  return n && (fi = { light: e, dark: t }), fi;
}
function zg() {
  if (be) {
    var e = Ng(), t = e ? Ec() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var r = 0; r < n.length; r++) {
        var l = t[n[r][0]];
        l && be.style.setProperty(n[r][1], "hsl(" + l + ")");
      }
      t["--fg-primary"] && be.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && be.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var o = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], i = 0; i < o.length; i++) be.style.removeProperty(o[i]);
  }
}
var zr = null;
function Lg(e) {
  s0();
  var t = function() {
    zr = null;
    var n = document.getElementById("klineModal");
    if (!(!n || n.style.display !== "flex" || e !== Dn)) {
      if (Wo()) {
        zr = setTimeout(t, 3e4);
        return;
      }
      Ia(e), zr = setTimeout(t, zt() ? 6e5 : 36e5);
    }
  };
  zr = setTimeout(t, zt() ? 6e5 : 36e5);
}
function s0() {
  zr && (clearTimeout(zr), zr = null);
}
var bi = null;
function Dg(e) {
  bi = e;
}
function Wo() {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    if (bi && (bi.offsetWidth === 0 || bi.offsetHeight === 0)) return !0;
  } catch {
  }
  if (!be) return !0;
  try {
    return be.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Bg = [
  ["getPriceAlerts", Qr],
  ["saveAlerts", sc],
  ["exportWatchlist", Hv],
  ["importWatchlistFile", Kv],
  ["dataDateStr", uc],
  ["updTradeStatus", cc],
  ["isTradingTime", zt],
  ["isIndexCode", Yr],
  ["isNoFlow", kr],
  ["isEtfCode", fc],
  ["formatMoneyUnit", Ta],
  ["saveSessionItem", vr],
  ["getSessionItem", Ca],
  ["themeCardBg", Sr],
  ["setupHdCanvas", Un],
  ["getList", Wn],
  ["saveList", Vv],
  ["normalizeCode", wl],
  ["boardTagHtml", dc],
  ["toTQ", Ll],
  ["parseQuoteText", _a],
  ["fetchQuotes", Eh],
  ["fetchMarketIndices", Th],
  ["renderIndexBubbles", tu],
  ["openIndexModal", $v],
  ["emJsonp", jo],
  ["parseTxMinuteResp", nu],
  ["fetchIntraday", pc],
  ["fetch5DayTrends", Ch],
  ["fetchEastmoney5DayTrends", _h],
  ["fetchIntradayFundFlow", hc],
  ["fetchRemoteIntradayFundFlow", Mh],
  ["fetchDailyFundFlow", Ih],
  ["fetchRemoteDailyFundFlow", Ph],
  ["fetchEMIndexKline", bh],
  ["fetchEMStockKline", mc],
  ["fetchKlineProxy", vc],
  ["fetchKline", Ho],
  ["enrichMultiDayData", Fh],
  ["toggleDir", Yv],
  ["renderToggles", gc],
  ["toggleCol", Gv],
  ["toggleColDD", Xv],
  ["closeColDD", ta],
  ["fmt", Nh],
  ["getDir", zh],
  ["sortedData", Lh],
  ["buildGridCSS", Dh],
  ["render", dn],
  ["doSort", Jv],
  ["loadGroups", Zv],
  ["saveGroups", qv],
  ["tspGroupWrites", yc],
  ["tspGroupId", Dl],
  ["escHtml", It],
  ["escJs", zn],
  ["groupByName", Er],
  ["renderGroupBar", Ko],
  ["updateTableH", xc],
  ["selectGroup", Bh],
  ["createGroup", eg],
  ["renameGroup", tg],
  ["deleteGroup", ng],
  ["openBatchAddDialog", rg],
  ["closeBatchAdd", na],
  ["batchToggleAll", lg],
  ["batchUpdateCount", Rh],
  ["batchAddConfirm", og],
  ["loadSpark", Ah],
  ["drawSpark", Oh],
  ["loadKlineThumb", wc],
  ["drawKlineThumb", iu],
  ["formatFlowMoney", Ln],
  ["toggleFlowLine", ag],
  ["updateHeaderFlowValues", Pl],
  ["getMinuteIndex", ra],
  ["refreshSparkData", la],
  ["retrySparkFlow", sg],
  ["bringModalFront", Tr],
  ["openSparkModal", Ma],
  ["closeSparkModal", jh],
  ["onSparkHover", Hh],
  ["drawBigSpark", pn],
  ["toggle5dVolume", ug],
  ["update5dVolBtn", Sc],
  ["refresh5DayData", su],
  ["open5DayModal", cg],
  ["parseAndPrepare5DayData", Kh],
  ["close5DayModal", Uh],
  ["on5DayHover", Ci],
  ["draw5DayChart", xn],
  ["syncKlineBtnState", _i],
  ["openKlineModal", Wh],
  ["loadKlineData", Ia],
  ["closeKlineModal", Vh],
  ["loadKlineBoards", $h],
  ["loadKlineEvents", fg],
  ["openSettingsModal", dg],
  ["closeSettingsModal", pg],
  ["saveProxyBase", hg],
  ["saveFuyaoKey", mg],
  ["applyAutoScale", Qh],
  ["toggleAutoScale", vg],
  ["getThemeMode", Uo],
  ["resolvedTheme", Ec],
  ["applyTheme", Pa],
  ["setThemeMode", Gh],
  ["cycleTheme", gg],
  ["redrawForScaleChange", yg],
  ["toggleWatch", xg],
  ["removeSparkUnderlay", Tc],
  ["sparkFreezeUnderlay", Jh],
  ["closeEtfHoldPop", ba],
  ["sparkNameClick", kg],
  ["ehSortBy", Sg],
  ["ehArrow", el],
  ["ehHeaderHtml", Zh],
  ["renderEtfHoldRows", kl],
  ["applyEtfQuotes", qh],
  ["openEtfHoldPop", Cc],
  ["setKlineZoom", Eg],
  ["calcMA", Mi],
  ["klineCandleAreaW", _c],
  ["initChipDist", e0],
  ["computeChipDist", t0],
  ["onKlineHover", cu],
  ["drawKlineChart", Zt],
  ["togglePin", Tg],
  ["addStock", Cg],
  ["showFetchError", fu],
  ["loadData", Mc],
  ["openNewsModal", Mg],
  ["renderNewsBody", Ir],
  ["closeNewsModal", n0],
  ["getAlertFired", r0],
  ["requestNotifyPermission", l0],
  ["updateAlertBadge", Ic],
  ["setAlert", Ig],
  ["removeAlert", Pg],
  ["openAlertModal", bg],
  ["closeAlertModal", o0],
  ["renderAlertRows", Pc],
  ["checkPriceAlerts", i0],
  ["fireAlertBanner", a0],
  ["scheduleNextRefresh", zo]
], bc = "--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6", Rg = "#klineModal .kline-btn,#modal5d .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}#klineModal .kline-btn:hover,#klineModal .kline-btn.active,#modal5d .kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}", ed = !1;
function u0() {
  if (!ed) {
    ed = !0;
    try {
      if (!document.getElementById("wl-charts-style")) {
        var e = document.createElement("style");
        e.id = "wl-charts-style", e.textContent = Rg, document.head.appendChild(e);
      }
    } catch {
    }
    try {
      be = document.body;
    } catch {
    }
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Bg.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  }
}
const ia = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), Ag = 12, td = [
  "#ef4444",
  "#38bdf8",
  "#facc15",
  "#a855f7",
  "#22c55e",
  "#fb923c",
  "#f472b6",
  "#2dd4bf",
  "#94a3b8",
  "#e879f9",
  "#a3e635",
  "#60a5fa"
], c0 = {
  bg: "#0f1319",
  card: "#1a2029",
  text: "#e6eaf1",
  muted: "#8b93a3",
  accent: "#8b5cf6",
  border: "rgba(255,255,255,.10)",
  borderSoft: "rgba(255,255,255,.06)",
  chip: "rgba(255,255,255,.05)",
  head: "rgba(255,255,255,.02)",
  dim: "rgba(255,255,255,.15)",
  grid: "rgba(255,255,255,.07)",
  gridSoft: "rgba(255,255,255,.06)",
  axisLine: "rgba(255,255,255,.22)",
  hoverLine: "rgba(255,255,255,.35)",
  hoverStroke: "rgba(255,255,255,.7)",
  tipBg: "rgba(15,19,25,.96)",
  tipShadow: "0 8px 24px rgba(0,0,0,.5)",
  up: "#ef4444",
  down: "#22c55e"
}, f0 = {
  bg: "#f3f5f8",
  card: "#ffffff",
  text: "#1f2733",
  muted: "#68738a",
  accent: "#7c3aed",
  border: "rgba(15,23,42,.14)",
  borderSoft: "rgba(15,23,42,.08)",
  chip: "rgba(15,23,42,.045)",
  head: "rgba(15,23,42,.025)",
  dim: "rgba(15,23,42,.22)",
  grid: "rgba(15,23,42,.08)",
  gridSoft: "rgba(15,23,42,.06)",
  axisLine: "rgba(15,23,42,.28)",
  hoverLine: "rgba(15,23,42,.35)",
  hoverStroke: "rgba(15,23,42,.55)",
  tipBg: "rgba(255,255,255,.97)",
  tipShadow: "0 8px 24px rgba(15,23,42,.16)",
  up: "#ef4444",
  down: "#22c55e"
};
function Og(e, t) {
  const n = e ? c0 : f0;
  if (!t) return n;
  try {
    const r = getComputedStyle(t), l = (o, i) => r.getPropertyValue(o).trim() || i;
    return {
      ...n,
      bg: l("--tf-bg", n.bg),
      card: l("--tf-surface", n.card),
      text: l("--tf-fg", n.text),
      muted: l("--tf-muted", n.muted),
      accent: l("--accent", n.accent)
    };
  } catch {
    return n;
  }
}
function jg(e) {
  let t = 0, n = 0, r = 0;
  const l = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());
  if (l) {
    const o = l[1];
    o.length === 3 ? (t = parseInt(o[0] + o[0], 16), n = parseInt(o[1] + o[1], 16), r = parseInt(o[2] + o[2], 16)) : (t = parseInt(o.slice(0, 2), 16), n = parseInt(o.slice(2, 4), 16), r = parseInt(o.slice(4, 6), 16));
  } else {
    const o = /rgba?\(([^)]+)\)/i.exec(e);
    if (!o) return null;
    const i = o[1].split(",").map((a) => parseFloat(a));
    if (i.length < 3 || i.slice(0, 3).some((a) => isNaN(a))) return null;
    t = i[0], n = i[1], r = i[2];
  }
  return (0.2126 * t + 0.7152 * n + 0.0722 * r) / 255;
}
const W = {
  bg: "var(--tf-bg, #0f1319)",
  card: "var(--tf-surface, #1a2029)",
  border: "var(--mf-border, rgba(255,255,255,.10))",
  borderSoft: "var(--mf-border-soft, rgba(255,255,255,.06))",
  text: "var(--tf-fg, #e6eaf1)",
  muted: "var(--tf-muted, #8b93a3)",
  chip: "var(--mf-chip, rgba(255,255,255,.05))",
  head: "var(--mf-head, rgba(255,255,255,.02))",
  dim: "var(--mf-dim, rgba(255,255,255,.15))",
  up: "#ef4444",
  down: "#22c55e",
  accent: "var(--accent, #8b5cf6)"
};
function nd() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 690 || n >= 780 && n <= 905;
}
function Hg(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function Fc(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function rd(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function Kg(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function ld() {
  const e = /* @__PURE__ */ new Date(), t = (n) => (n < 10 ? "0" : "") + n;
  return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}`;
}
function os(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function d0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, a = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / a) * a, u = [];
  for (let p = s; p <= t + a * 1e-3; p += a) u.push(p);
  return u;
}
function p0(e) {
  if (!/^\d{6}$/.test(e)) return e;
  if (e.startsWith("920")) return e + ".BJ";
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function Ug(e) {
  try {
    Wh(p0(e.code), e.name, 0, 0);
  } catch (t) {
    console.error("打开日K失败", t);
    try {
      document.title = "MFCERR-K: " + (t == null ? void 0 : t.stack);
    } catch {
    }
  }
}
function Wg(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    Ma(p0(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
    try {
      document.title = "MFCERR-S: " + (n == null ? void 0 : n.stack);
    } catch {
    }
  }
}
function Vg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function od(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function is(e, t) {
  if (t === "stock") {
    const n = Vg(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    od("/stock-analysis");
    return;
  }
  od(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function di(e, t, n = "f62") {
  const r = {
    stock: "m%3A0%2Bt%3A6%2Cm%3A0%2Bt%3A80%2Cm%3A1%2Bt%3A2%2Cm%3A1%2Bt%3A23",
    industry: "m%3A90%2Bt%3A2",
    concept: "m%3A90%2Bt%3A3"
  }, l = "b2884a393a59ad64002292a3e90d46a5";
  return new Promise((o, i) => {
    const a = "cbMF" + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement("script");
    s.referrerPolicy = "no-referrer", s.id = a;
    let u = !1;
    const p = () => {
      clearTimeout(f);
      const c = document.getElementById(a);
      c && c.remove();
      try {
        delete window[a];
      } catch {
      }
    }, f = setTimeout(() => {
      u || (u = !0, p(), i(new Error("push2test 超时")));
    }, 1e4);
    window[a] = (c) => {
      if (u) return;
      u = !0, p();
      const h = c && c.data || {}, g = (h.diff || []).map((m) => ({
        code: String(m.f12 || ""),
        name: String(m.f14 || ""),
        price: m.f2 === "-" ? null : +m.f2,
        pct: m.f3 === "-" ? null : +m.f3,
        main: m.f62 === "-" ? null : +m.f62,
        ratio: m.f184 === "-" ? null : +m.f184,
        main5: m.f164 === "-" ? null : +m.f164
      })).filter((m) => m.code);
      o({ total: h.total || g.length, rows: g, ts: Math.floor(Date.now() / 1e3), metric: n });
    }, s.onerror = () => {
      u || (u = !0, p(), i(new Error("push2test 网络不可达")));
    }, s.src = "https://push2test.eastmoney.com/api/qt/clist/get?pn=1&pz=100&po=" + t + "&np=1&fltt=2&invt=2&fid=" + n + "&fs=" + r[e] + "&fields=f12,f14,f2,f3,f62,f184,f164,f174&ut=" + l + "&cb=" + a + "&_=" + Date.now(), document.body.appendChild(s);
  });
}
async function qr(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch(ia + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + ia + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function $g(e) {
  const t = new Date(e * 1e3 + 288e5), n = t.getUTCHours() * 60 + t.getUTCMinutes();
  return n <= 570 ? 0 : n <= 690 ? n - 570 : n <= 779 ? 119 : n <= 900 ? 120 + (n - 780) : 239;
}
function as(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
const id = 96;
function Qg(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, a = X.useRef(null), s = X.useRef(null), u = X.useRef(null), p = X.useRef(null), f = X.useRef(-1), c = X.useRef([]), h = X.useRef(null), g = X.useRef(null);
  return h.current = e.onToggle || null, X.useEffect(() => {
    const m = s.current, x = u.current;
    function v() {
      const S = [];
      for (const T of n) {
        const _ = [];
        for (const F of t) {
          const I = F.data[T];
          I != null && !isNaN(I) && _.push({ t: F.t, v: I });
        }
        _.length && S.push({ code: T, name: l[T] || T, color: r[T] || "#94a3b8", pts: _ });
      }
      return S;
    }
    function d() {
      const S = s.current;
      if (!S) return;
      const T = S.getBoundingClientRect(), _ = window.devicePixelRatio || 1, F = T.width > 0 ? T.width : 860, I = T.height > 0 ? T.height : 420;
      S.width = Math.round(F * _), S.height = Math.round(I * _);
      const k = S.getContext("2d");
      k.setTransform(_, 0, 0, _, 0, 0), k.fillStyle = i.card, k.fillRect(0, 0, F, I);
      const P = v();
      if (!P.length) {
        k.fillStyle = i.muted, k.font = "13px sans-serif", k.textAlign = "center", k.textBaseline = "middle", k.fillText(o, F / 2, I / 2), p.current = null;
        return;
      }
      let b = 1 / 0, ue = -1 / 0, H = 1 / 0, N = -1 / 0;
      P.forEach((q) => q.pts.forEach((K) => {
        K.t < b && (b = K.t), K.t > ue && (ue = K.t), K.v < H && (H = K.v), K.v > N && (N = K.v);
      }));
      const te = ue - b < 60, z = id, M = 64, R = 16 + z, B = 16, U = 28, fe = F - M - R, Q = I - B - U;
      isFinite(H) || (H = -1e8, N = 1e8), H === N && (H -= 1e8, N += 1e8);
      const Y = (N - H) * 0.08;
      H -= Y, N += Y;
      const ne = (q) => te ? M + fe * 0.5 : M + $g(q) / 239 * fe, V = (q) => B + (N - q) / (N - H) * Q, ae = d0(H, N, 5), Ne = ae.length > 1 ? ae[1] - ae[0] : 1e8;
      k.font = "11px sans-serif", k.textAlign = "right", k.textBaseline = "middle", ae.forEach((q) => {
        const K = V(q);
        k.strokeStyle = i.grid, k.beginPath(), k.moveTo(M, K), k.lineTo(F - R, K), k.stroke(), k.fillStyle = i.muted, k.fillText((q / 1e8).toFixed(Ne / 1e8 >= 1 ? 1 : 2), M - 8, K);
      }), H < 0 && N > 0 && (k.save(), k.setLineDash([4, 4]), k.strokeStyle = i.axisLine, k.beginPath(), k.moveTo(M, V(0)), k.lineTo(F - R, V(0)), k.stroke(), k.restore());
      const Ce = f.current, ve = Ce >= 0 && P[0] && P[0].pts[Ce] ? P[0].pts[Ce].t : null;
      if (te)
        k.fillStyle = i.muted, k.font = "12px sans-serif", k.textAlign = "center", k.textBaseline = "top", k.fillText("交易时段每 30s 采样积累曲线 · 当前 " + os(b) + " 快照", F / 2, B + 4), k.fillText(os(b), ne(b), I - U + 8);
      else {
        k.textAlign = "center", k.textBaseline = "top", [
          [0, "09:30"],
          [30, "10:00"],
          [60, "10:30"],
          [90, "11:00"],
          [120, "11:30/13:00"],
          [150, "13:30"],
          [180, "14:00"],
          [210, "14:30"],
          [239, "15:00"]
        ].forEach(([$, ee]) => {
          const Ae = M + $ / 239 * fe;
          let Oe = "center", je = Ae;
          if ($ === 0)
            Oe = "left", je = M - 2;
          else if ($ === 239)
            Oe = "right", je = F - R + 2;
          else if (Ae < M + 16 || Ae > F - R - 16) return;
          k.fillStyle = i.muted, k.textAlign = Oe, k.fillText(ee, je, I - U + 8), k.strokeStyle = i.gridSoft, k.beginPath(), k.moveTo(Ae, B), k.lineTo(Ae, I - U), k.stroke();
        }), k.textAlign = "center", c.current = [];
        const K = [];
        P.forEach(($) => {
          const ee = $.pts[$.pts.length - 1];
          K.push({ code: $.code, name: $.name, color: $.color, v: ee.v, ex: ne(ee.t), ey: V(ee.v) });
        });
        const J = K.filter(($) => $.v >= 0).sort(($, ee) => ee.v - $.v).slice(0, 10).sort(($, ee) => $.ey - ee.ey), ge = K.filter(($) => $.v < 0).sort(($, ee) => $.v - ee.v).slice(0, 10).sort(($, ee) => $.ey - ee.ey), we = F - z + 8, ze = ($, ee, Ae) => {
          const Oe = $.length;
          if (!Oe) return;
          const je = Math.max(7.5, Math.min(8.5, (Ae - ee) / Oe - 3));
          $.forEach(($e, Ue) => {
            const ke = ee + (Ae - ee) * (Oe === 1 ? 0.5 : (Ue + 0.5) / Oe), at = g.current === $e.code, He = g.current != null && !at;
            k.strokeStyle = $e.color, k.fillStyle = $e.color, k.globalAlpha = at ? 1 : He ? 0.3 : 0.4, k.lineWidth = 1, k.beginPath(), k.moveTo(Math.min($e.ex + 4, we - 7), $e.ey), k.lineTo(we - 5, ke), k.stroke();
            const _e = $e.v >= 0 ? "#f04438" : "#12b76a";
            k.globalAlpha = He ? 0.3 : 1, k.beginPath(), k.arc(we - 3, ke, 2, 0, Math.PI * 2), k.fill(), k.font = (at ? "bold " : "") + je.toFixed(1) + "px sans-serif", k.textAlign = "left", k.textBaseline = "middle", k.fillStyle = "#ffffff", k.fillText("· " + $e.name, we, ke);
            const Lt = k.measureText("· " + $e.name).width;
            k.fillStyle = _e, He || (k.font = "bold " + je.toFixed(1) + "px sans-serif"), k.fillText(($e.v >= 0 ? "+" : "") + ($e.v / 1e8).toFixed(2) + "亿", we + Lt + 3, ke), k.globalAlpha = 1, c.current.push({ code: $e.code, x: we - 8, y: ke - 8, w: z - 12, h: 16 });
          });
        };
        ze(J, B + 4, B + Q * 0.52), ze(ge, B + Q * 0.52 + 8, I - U - 2), ve != null && (k.save(), k.setLineDash([3, 3]), k.strokeStyle = i.hoverLine, k.beginPath(), k.moveTo(ne(ve), B), k.lineTo(ne(ve), I - U), k.stroke(), k.restore());
      }
      k.save(), k.beginPath(), k.rect(M, 0, fe, I - U), k.clip(), P.forEach((q) => {
        const K = g.current != null && g.current !== q.code;
        if (k.globalAlpha = K ? 0.3 : 1, k.strokeStyle = q.color, k.fillStyle = q.color, k.lineWidth = g.current === q.code ? 2.5 : 1.2, te) {
          const J = q.pts[q.pts.length - 1];
          k.beginPath(), k.arc(ne(J.t), V(J.v), 3.5, 0, Math.PI * 2), k.fill();
        } else if (k.beginPath(), q.pts.forEach((J, ge) => {
          const we = ne(J.t), ze = V(J.v);
          ge === 0 ? k.moveTo(we, ze) : k.lineTo(we, ze);
        }), k.stroke(), ve != null) {
          let J = null, ge = 1 / 0;
          for (const we of q.pts) {
            const ze = Math.abs(we.t - ve);
            ze < ge && (ge = ze, J = we);
          }
          J && (k.beginPath(), k.arc(ne(J.t), V(J.v), 3, 0, Math.PI * 2), k.fill());
        }
        k.globalAlpha = 1;
      }), k.restore(), p.current = { vis: P, X: ne, single: te };
    }
    function y(S) {
      const T = s.current, _ = T.getBoundingClientRect(), F = S.clientX - _.left, I = S.clientY - _.top;
      if (F > _.width - id) {
        x.style.display = "none";
        const Y = c.current.find((V) => F >= V.x && F <= V.x + V.w && I >= V.y && I <= V.y + V.h), ne = Y ? Y.code : null;
        ne !== g.current && (g.current = ne, d());
        return;
      }
      g.current && (g.current = null, d());
      const k = p.current;
      if (!k || k.single) return;
      const P = s.current, b = P.getBoundingClientRect(), ue = S.clientX - b.left, H = k.vis[0].pts;
      let N = -1, te = 1 / 0;
      for (let Y = 0; Y < H.length; Y++) {
        const ne = Math.abs(k.X(H[Y].t) - ue);
        ne < te && (te = ne, N = Y);
      }
      if (N < 0) return;
      f.current = N, d();
      const z = H[N].t, M = k.vis.map((Y) => {
        let ne = null, V = 1 / 0;
        for (const ae of Y.pts) {
          const Ne = Math.abs(ae.t - z);
          Ne < V && (V = Ne, ne = ae);
        }
        return ne ? { name: Y.name, color: Y.color, v: ne.v } : null;
      }).filter((Y) => Y != null).sort((Y, ne) => ne.v - Y.v);
      let R = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + os(H[N].t) + " · 累计主力净流入</div>";
      M.forEach((Y) => {
        R += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + Y.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + Y.name + '</span><span style="margin-left:auto;color:' + (Y.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Fc(Y.v) + "</span></div>";
      }), x.innerHTML = R, x.style.display = "block";
      const B = x.offsetWidth, U = x.offsetHeight;
      let fe = k.X(H[N].t) + 14;
      fe + B > b.width - 8 && (fe = k.X(H[N].t) - B - 14);
      let Q = S.clientY - b.top - U / 2;
      Q < 6 && (Q = 6), Q + U > b.height - 6 && (Q = b.height - U - 6), x.style.left = fe + "px", x.style.top = Q + "px";
    }
    function w() {
      f.current = -1, g.current = null, x.style.display = "none", d();
    }
    d(), m.addEventListener("mousemove", y), m.addEventListener("mouseleave", w);
    const C = new ResizeObserver(d);
    return C.observe(a.current), () => {
      m.removeEventListener("mousemove", y), m.removeEventListener("mouseleave", w), C.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ D.jsxs("div", { ref: a, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: W.card, border: "1px solid " + W.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsx("canvas", { ref: s, onClick: (m) => {
      const x = m.target.getBoundingClientRect(), v = m.clientX - x.left, d = m.clientY - x.top, y = c.current.find((w) => v >= w.x && v <= w.x + w.w && d >= w.y && d <= w.y + w.h);
      y && h.current && h.current(y.code);
    }, style: { display: "block", width: "100%", height: "100%", cursor: "crosshair" } }),
    /* @__PURE__ */ D.jsx("div", { ref: u, style: {
      display: "none",
      position: "absolute",
      minWidth: 126,
      background: i.tipBg,
      border: "1px solid " + W.border,
      borderRadius: 7,
      padding: "4px 6px",
      fontSize: 9.5,
      pointerEvents: "none",
      zIndex: 10,
      boxShadow: i.tipShadow
    } })
  ] });
}
function ad(e) {
  const { title: t, rows: n, metric: r, kind: l, sel: o, colors: i, onToggle: a, onOpen: s, boardMap: u } = e, p = l !== "stock", f = r === "f164", c = l === "stock", h = f ? c ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px 56px 26px" : c ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px 26px", g = (x) => x == null ? W.muted : x >= 0 ? W.up : W.down, m = {
    display: "grid",
    gridTemplateColumns: h,
    gap: 4,
    alignItems: "center",
    padding: "4px 8px",
    position: "sticky",
    top: 0,
    background: W.card,
    color: W.muted,
    fontSize: 10.5,
    borderBottom: "1px solid " + W.border,
    zIndex: 2
  };
  return /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", border: "1px solid " + W.borderSoft, borderRadius: 10, background: W.card, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + W.border, background: W.head }, children: [
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11.5, fontWeight: 600, color: t.indexOf("流出") >= 0 ? W.down : W.up }, children: t }),
      /* @__PURE__ */ D.jsxs("span", { style: { fontSize: 10.5, color: W.muted }, children: [
        n.length,
        " 条"
      ] })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 auto", overflowY: "auto", minHeight: 0 }, children: [
      /* @__PURE__ */ D.jsxs("div", { style: m, children: [
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "#" }),
        /* @__PURE__ */ D.jsx("span", {}),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "名称/代码" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "最新价" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: f ? W.accent : W.muted, fontWeight: f ? 600 : 400 }, children: f ? "5日主力" : "主力净流入" }),
        !f && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "主力净流入占比" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "涨跌幅" }),
        c && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "行业" }),
        c && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "概念" }),
        l === "industry" && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "涨/跌家数" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "曲线" })
      ] }),
      n.length === 0 ? /* @__PURE__ */ D.jsx("div", { style: { textAlign: "center", padding: 16, color: W.muted, fontSize: 12 }, children: "暂无数据" }) : n.map((x, v) => {
        const d = !!o[x.code], y = l === "stock" ? "个股" : l === "industry" ? "行业" : "概念";
        return /* @__PURE__ */ D.jsxs("div", { style: {
          display: "grid",
          gridTemplateColumns: h,
          gap: 4,
          alignItems: "center",
          padding: "4px 8px",
          fontSize: 12,
          borderBottom: "1px solid " + W.borderSoft,
          background: d ? "rgba(139,92,246,.10)" : void 0
        }, children: [
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: W.muted, fontVariantNumeric: "tabular-nums" }, children: v + 1 }),
          /* @__PURE__ */ D.jsx("span", { children: /* @__PURE__ */ D.jsx("span", { style: { width: 7, height: 7, borderRadius: "50%", display: "inline-block", background: d ? i[x.code] || "#94a3b8" : "transparent" } }) }),
          /* @__PURE__ */ D.jsxs(
            "span",
            {
              title: c ? "点击查看日K线图" : "查看" + y + "详情",
              onClick: () => c ? Ug(x) : s(x),
              style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
              onMouseEnter: (w) => {
                w.currentTarget.style.color = W.accent;
              },
              onMouseLeave: (w) => {
                w.currentTarget.style.color = "";
              },
              children: [
                x.name,
                /* @__PURE__ */ D.jsx("span", { style: { color: W.muted, fontSize: 10, marginLeft: 4, fontVariantNumeric: "tabular-nums" }, children: x.code })
              ]
            }
          ),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: Kg(x.price) }),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: g(f ? x.main5 : x.main) }, children: Fc(f ? x.main5 : x.main) }),
          !f && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.ratio) }, children: rd(x.ratio) }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              title: c ? "点击查看分时图" : void 0,
              onClick: c ? () => Wg(x) : void 0,
              onMouseEnter: c ? (w) => {
                w.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: c ? (w) => {
                w.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.pct), cursor: c ? "pointer" : void 0 },
              children: rd(x.pct)
            }
          ),
          c && (() => {
            const w = u ? u.industry[x.code] : null, C = u ? u.concepts[x.code] || [] : [], S = C.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
              /* @__PURE__ */ D.jsx("span", { title: w || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: W.muted, fontSize: 11 }, children: w || "--" }),
              /* @__PURE__ */ D.jsx("span", { title: C.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: W.muted, fontSize: 11 }, children: S })
            ] });
          })(),
          l === "industry" && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: W.muted, fontSize: 11 }, children: x.up_cnt != null && x.dn_cnt != null ? `${x.up_cnt}/${x.dn_cnt}` : "--" }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              onClick: p ? () => a(x.code) : void 0,
              title: p ? d ? "从曲线移除" : "加入曲线" : "个股无资金曲线",
              style: {
                textAlign: "center",
                cursor: p ? "pointer" : "default",
                color: d ? W.accent : p ? W.muted : W.dim,
                fontWeight: d ? 700 : 400
              },
              children: d ? "●" : p ? "+" : "—"
            }
          )
        ] }, x.code);
      })
    ] })
  ] });
}
function Yg(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function sd(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function ss(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: a, night: s } = e, u = X.useRef(null), p = X.useRef(null), f = X.useRef(null), c = X.useRef(null), h = X.useRef(-1), g = X.useRef(i);
  return g.current = i, X.useEffect(() => {
    const m = p.current, x = f.current;
    function v() {
      const T = p.current;
      if (!T) return;
      const _ = T.getBoundingClientRect(), F = Math.max(window.devicePixelRatio || 1, 1.5), I = _.width > 0 ? _.width : 320, k = _.height > 0 ? _.height : 140;
      T.width = Math.round(I * F), T.height = Math.round(k * F);
      const P = T.getContext("2d");
      P.setTransform(F, 0, 0, F, 0, 0);
      const b = r.filter((Q) => Q.v != null && !isNaN(Q.v)), ue = 36, H = 8, N = 4, te = 18, z = I - ue - H, M = k - N - te, R = k - te;
      if (c.current = b.length ? { bars: b, slot: z / b.length, padL: ue } : null, !b.length) {
        P.fillStyle = a.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", I / 2, k / 2);
        return;
      }
      const B = z / b.length, U = Math.max(...b.map((Q) => Math.abs(Q.v))) || 1, fe = (M - 13) / U;
      P.textBaseline = "middle";
      for (const Q of d0(0, U, 4)) {
        if (Q <= 0) continue;
        const Y = R - Q * fe;
        P.strokeStyle = a.gridSoft, P.beginPath(), P.moveTo(ue, Y), P.lineTo(I - H, Y), P.stroke(), P.fillStyle = a.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((Q / 1e8).toFixed(Q / 1e8 >= 10 ? 0 : 1) + "亿", ue - 4, Y);
      }
      P.strokeStyle = a.axisLine, P.beginPath(), P.moveTo(ue - 2, R + 0.5), P.lineTo(I - H, R + 0.5), P.stroke(), b.forEach((Q, Y) => {
        const ne = Q.v, V = Math.min(B * 0.62, 34), ae = ue + Y * B + (B - V) / 2, Ne = Math.max(2, Math.abs(ne) * fe), Ce = R - Ne, ve = ne >= 0 ? W.up : W.down, q = P.createLinearGradient(0, Ce, 0, R);
        if (q.addColorStop(0, ve), q.addColorStop(1, ne >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = q, sd(P, ae, Ce, V, Ne, 3), P.fill(), h.current === Y && (P.strokeStyle = a.hoverStroke, P.lineWidth = 1, sd(P, ae + 0.5, Ce + 0.5, V - 1, Ne, 3), P.stroke()), P.fillStyle = ve, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(Yg(ne), ae + V / 2, Ce - 7), Q.pct != null && !isNaN(Q.pct)) {
          const ge = (Q.pct >= 0 ? "+" : "") + Q.pct.toFixed(2) + "%";
          Q.pct >= 0;
          const we = R - Ce;
          we >= 16 ? (P.fillStyle = s ? "#ffffff" : a.text, P.font = "bold 8.5px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText(ge, ae + V / 2, Ce + we / 2), P.textBaseline = "alphabetic") : (P.fillStyle = s ? "#ffffff" : a.text, P.font = "8.5px sans-serif", P.textAlign = "center", P.textBaseline = "alphabetic", P.fillText(ge, ae + V / 2, Ce - 16));
        }
        P.font = "10px sans-serif", P.fillStyle = o[Q.code] || a.text;
        const K = B - 3;
        let J = Q.name;
        if (P.measureText(J).width > K) {
          for (; J.length > 1 && P.measureText(J + "…").width > K; ) J = J.slice(0, -1);
          J += "…";
        }
        P.fillText(J, ae + V / 2, R + 12);
      });
    }
    function d(T) {
      const _ = c.current;
      if (!_) return -1;
      const F = p.current, I = F.getBoundingClientRect(), k = Math.floor((T.clientX - I.left - _.padL) / _.slot);
      return k >= 0 && k < _.bars.length ? k : -1;
    }
    function y(T) {
      const _ = d(T);
      if (_ !== h.current && (h.current = _, v()), _ < 0) {
        x.style.display = "none";
        return;
      }
      const F = c.current.bars[_], I = F.v, k = I >= 0 ? "#ef4444" : "#22c55e";
      x.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + F.name + '</span><span style="color:' + a.muted + ';font-size:10px">' + F.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + k + '">' + Fc(I) + (F.pct != null && !isNaN(F.pct) ? '<span style="color:' + a.muted + '"> · 涨跌幅 </span><span style="color:' + (F.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (F.pct >= 0 ? "+" : "") + F.pct.toFixed(2) + "%</span>" : "") + "</div>" + (F.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + a.muted + '">主力净流入占比 </span><span style="color:' + k + '">' + F.ratio.toFixed(2) + "%</span></div>" : ""), x.style.display = "block";
      const P = p.current, b = P.getBoundingClientRect(), ue = x.offsetWidth, H = x.offsetHeight;
      let N = T.clientX - b.left + 12, te = T.clientY - b.top - H - 8;
      N + ue > b.width - 6 && (N = T.clientX - b.left - ue - 12), N < 4 && (N = 4), te < 4 && (te = T.clientY - b.top + 16), te + H > b.height - 2 && (te = b.height - H - 2), te < 2 && (te = 2), x.style.left = N + "px", x.style.top = te + "px";
    }
    function w() {
      h.current !== -1 && (h.current = -1, v()), x.style.display = "none";
    }
    function C() {
      const T = c.current;
      T && h.current >= 0 && g.current(T.bars[h.current]);
    }
    v(), m.addEventListener("mousemove", y), m.addEventListener("mouseleave", w), m.addEventListener("click", C);
    const S = new ResizeObserver(v);
    return u.current && S.observe(u.current), () => {
      m.removeEventListener("mousemove", y), m.removeEventListener("mouseleave", w), m.removeEventListener("click", C), S.disconnect();
    };
  }, [r, l, o, a]), /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minHeight: 0, display: "flex", flexDirection: "column", background: W.card, border: "1px solid " + W.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + W.borderSoft }, children: [
      /* @__PURE__ */ D.jsx("span", { title: "红=净流入 绿=净流出", style: { width: 14, height: 8, borderRadius: 2, flex: "none", background: "linear-gradient(90deg,#ef4444 50%,#22c55e 50%)" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11.5, fontWeight: 600 }, children: t }),
      /* @__PURE__ */ D.jsx("span", { style: { marginLeft: "auto", fontSize: 10, color: W.muted }, children: n })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { ref: u, style: { position: "relative", flex: "1 1 auto", minHeight: 0 }, children: [
      /* @__PURE__ */ D.jsx("canvas", { ref: p, style: { display: "block", width: "100%", height: "100%", cursor: "pointer" } }),
      /* @__PURE__ */ D.jsx("div", { ref: f, style: {
        display: "none",
        position: "absolute",
        minWidth: 140,
        background: a.tipBg,
        border: "1px solid " + W.border,
        borderRadius: 8,
        padding: "7px 9px",
        fontSize: 12,
        pointerEvents: "none",
        zIndex: 10,
        boxShadow: a.tipShadow
      } })
    ] })
  ] });
}
function Gg() {
  const [e, t] = X.useState(() => {
    try {
      const E = localStorage.getItem("moneyflow.curveKind");
      if (E === "industry" || E === "concept") return E;
    } catch {
    }
    return "industry";
  }), [n, r] = X.useState(() => {
    try {
      const E = localStorage.getItem("moneyflow.rankKind");
      if (E === "stock" || E === "industry" || E === "concept") return E;
    } catch {
    }
    return "stock";
  }), [l, o] = X.useState([]), [i, a] = X.useState({}), [s, u] = X.useState(0), [p, f] = X.useState(""), [c, h] = X.useState(() => {
    try {
      const E = JSON.parse(sessionStorage.getItem("moneyflow.boardMap") || "null");
      if (E && E.date === as() && E.industry) return { industry: E.industry, concepts: E.concepts };
    } catch {
    }
    return null;
  }), [g, m] = X.useState({ stock: null, industry: null, concept: null }), [x, v] = X.useState("local"), [d, y] = X.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.sel") || "{}") || {};
    } catch {
      return {};
    }
  });
  X.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.sel", JSON.stringify(d));
    } catch {
    }
  }, [d]);
  const [w, C] = X.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}") || {};
    } catch {
      return {};
    }
  });
  X.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.curveHide", JSON.stringify(w));
    } catch {
    }
  }, [w]);
  const [S, T] = X.useState(""), [_, F] = X.useState(!1), [I, k] = X.useState(!1), P = X.useRef({}), b = X.useRef(0), ue = X.useRef(!1), H = X.useRef({ industry: null, concept: null }), N = X.useRef(null), [te, z] = X.useState(null), [M, R] = X.useState(null), [B, U] = X.useState(() => {
    try {
      const E = localStorage.getItem("moneyflow.theme");
      if (E === "dark" || E === "light") return E;
    } catch {
    }
    return "host";
  }), fe = X.useRef(0);
  function Q(E) {
    P.current[E] || (P.current[E] = td[b.current++ % td.length]);
  }
  function Y(E) {
    o(E.samples), a(E.names), u(E.count), f(E.date), k(E.trading);
  }
  async function ne(E, A = !1) {
    if (A) {
      const re = H.current[E];
      if (re) {
        Y(re);
        return;
      }
    }
    const j = await qr("/api/curve?kind=" + E), G = {
      samples: j.samples || [],
      names: j.names || {},
      count: j.count || 0,
      date: String(j.date || ""),
      trading: !!j.trading
    };
    H.current[E] = G, Y(G);
  }
  const V = X.useRef(!1), ae = X.useRef({ industry: null, concept: null }), Ne = X.useRef({});
  async function Ce(E, A) {
    const j = l.length ? l[l.length - 1] : null, G = A.filter((re) => !(j && j.data[re] != null) && !Ne.current[re]);
    if (G.length) {
      G.forEach((re) => {
        Ne.current[re] = !0;
      });
      try {
        const Le = (await Promise.all(G.map(async (ie) => {
          const le = await qr("/em/fflow?secid=90." + ie + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: ie, rows: le && le.rows || [] };
        }))).filter((ie) => ie.rows.length);
        if (!Le.length) return;
        o((ie) => {
          const le = {};
          ie.forEach((_t) => {
            le[_t.t] = { ..._t.data };
          });
          const Qt = ld();
          return Le.forEach(({ code: _t, rows: Jr }) => {
            Jr.forEach((Qn) => {
              const Sn = String(Qn.date || "");
              if (!Sn.startsWith(Qt)) return;
              const rn = Math.floor(new Date(Sn.replace(" ", "T")).getTime() / 1e3);
              le[rn] || (le[rn] = {}), le[rn][_t] = Number(Qn.main) || 0;
            });
          }), Object.keys(le).map(Number).sort((_t, Jr) => _t - Jr).map((_t) => ({ t: _t, data: le[_t] }));
        });
      } catch {
      }
    }
  }
  async function ve(E) {
    if (V.current) return;
    const A = [.../* @__PURE__ */ new Set([
      ...Object.keys(d).filter((re) => re.startsWith("BK")),
      ...Lt,
      ...Tt
    ])];
    if (!A.length) return;
    const j = A.slice().sort().join(","), G = ae.current[E];
    if (G && G.boards === j) {
      Y(G.snap);
      return;
    }
    V.current = !0;
    try {
      const Le = (await Promise.all(A.map(async (Qe) => {
        const Yn = await qr("/em/fflow?secid=90." + Qe + "&klt=5&lmt=200", 15e3).catch(() => null);
        return { code: Qe, rows: Yn && Yn.rows || [] };
      }))).filter((Qe) => Qe.rows.length);
      if (!Le.length) return;
      const ie = String(Le[0].rows[Le[0].rows.length - 1].date).slice(0, 10), le = {};
      Le.forEach(({ code: Qe, rows: Yn }) => {
        Yn.forEach((Nc) => {
          const zc = String(Nc.date || "");
          if (!zc.startsWith(ie)) return;
          const Fa = Math.floor(new Date(zc.replace(" ", "T")).getTime() / 1e3);
          le[Fa] || (le[Fa] = {}), le[Fa][Qe] = Number(Nc.main) || 0;
        });
      });
      const Qt = Object.keys(le).map(Number).sort((Qe, Yn) => Qe - Yn);
      if (!Qt.length) return;
      const _t = Qt.filter((Qe) => Le.every(({ code: Yn }) => le[Qe][Yn] != null)), Qn = (_t.length >= 2 ? _t : Qt).map((Qe) => ({ t: Qe, data: le[Qe] })), Sn = {}, rn = g[E];
      (rn ? [...rn.rowsIn, ...rn.rowsOut] : []).forEach((Qe) => {
        Qe.name && (Sn[Qe.code] = Qe.name);
      });
      const Bl = {
        samples: Qn,
        names: Sn,
        count: Qn.length,
        date: ie.replace(/-/g, ""),
        trading: !1
      };
      ae.current[E] = { boards: j, snap: Bl }, Y(Bl);
    } finally {
      V.current = !1;
    }
  }
  async function q() {
    if (!c)
      try {
        const E = await qr("/api/board-map", 3e4);
        if (E && E.date && E.industry && Object.keys(E.industry).length) {
          const A = { industry: E.industry, concepts: E.concepts || {} };
          h(A);
          try {
            sessionStorage.setItem("moneyflow.boardMap", JSON.stringify({ date: as(), ...A }));
          } catch {
          }
        }
      } catch {
      }
  }
  async function K() {
    const E = ["stock", "industry", "concept"], A = (j, G) => {
      const re = {};
      E.forEach((Le, ie) => {
        const le = j[ie * 2], Qt = j[ie * 2 + 1];
        re[Le] = {
          total: le.total,
          ts: le.ts,
          metric: G ? G(ie) : String(le.metric || "f62"),
          rowsIn: le.rows || [],
          rowsOut: Qt.rows || []
        };
      }), m(re);
    };
    try {
      const j = await Promise.all(E.flatMap((G) => [
        qr("/api/rank?kind=" + G + "&po=1"),
        qr("/api/rank?kind=" + G + "&po=0")
      ]));
      return A(j), k(!!j[0].trading), v("local"), "local";
    } catch {
      let G = await Promise.all(E.flatMap((re) => [di(re, "1"), di(re, "0")]));
      return G.every((re) => !(re.rows || []).some((Le) => Le.main != null)) && G.some((re) => (re.rows || []).some((Le) => Le.main5 != null)) ? (G = await Promise.all(E.flatMap((re) => [di(re, "1", "f164"), di(re, "0", "f164")])), A(G, () => "f164")) : A(G, () => "f62"), k(!1), v("jsonp"), "jsonp";
    }
  }
  const J = X.useRef(!1);
  async function ge(E = e) {
    if (!J.current) {
      J.current = !0, F(!0);
      try {
        await Promise.all([
          ne(E),
          K().catch(() => {
          })
        ]), c || await q();
        const A = H.current[E];
        (!A || A.count === 0) && await ve(E).catch(() => {
        });
        {
          const j = g[E], G = [];
          j && (j.rowsIn.slice(0, 10).forEach((re) => {
            re.main != null && G.push(re.code);
          }), j.rowsOut.slice(0, 10).forEach((re) => {
            re.main != null && G.push(re.code);
          })), Object.keys(d).forEach((re) => {
            G.includes(re) || G.push(re);
          }), G.length && await Ce(E, G);
        }
        T(""), fe.current = 0;
      } catch (A) {
        fe.current = Date.now(), T(String((A == null ? void 0 : A.message) || A) + " — 请启动 moneyflow_service.py (双击 启动资金流服务.bat)");
      } finally {
        J.current = !1, F(!1);
      }
    }
  }
  X.useEffect(() => {
    ge(e);
  }, []), X.useEffect(() => {
    if (ue.current) return;
    const E = g[e];
    if (!E) return;
    const A = [...E.rowsIn.slice(0, 5), ...E.rowsOut.slice(0, 5)].map((G) => G.code);
    if (!A.length) return;
    A.forEach(Q);
    const j = {};
    A.forEach((G) => {
      j[G] = !0;
    }), ue.current = !0, y(j);
  }, [g, e]);
  const we = X.useRef(() => {
  });
  we.current = () => {
    if (!Hg(N.current)) return;
    if (nd()) {
      ge();
      return;
    }
    const E = !g.stock || !g.industry || !g.concept;
    (S || E) && Date.now() - fe.current > 12e4 && ge();
  }, X.useEffect(() => {
    const E = setInterval(() => we.current(), 3e4), A = () => {
      document.hidden || we.current();
    };
    return document.addEventListener("visibilitychange", A), () => {
      clearInterval(E), document.removeEventListener("visibilitychange", A);
    };
  }, []);
  const ze = te ?? !0, $ = X.useMemo(() => B === "host" && M ? M : ze ? c0 : f0, [B, M, ze]);
  function ee() {
    let E = !0;
    try {
      const j = document.documentElement;
      j.classList.contains("dark") || document.body && document.body.classList.contains("dark") || /dark/i.test(getComputedStyle(j).colorScheme || "") ? E = !0 : E = !1;
    } catch {
    }
    let A = null;
    try {
      const j = N.current;
      if (j) {
        const G = getComputedStyle(j).getPropertyValue("--tf-bg").trim();
        if (G) {
          const re = jg(G);
          re != null && re < 0.5 === E && (A = Og(E, j));
        }
      }
    } catch {
    }
    return { night: E, pal: A };
  }
  X.useEffect(() => {
    if (B === "host") {
      const E = ee();
      R(E.pal), z(E.night);
    } else
      R(null), z(B === "dark");
  }, [B]), X.useEffect(() => {
    if (B !== "host") return;
    let E;
    const A = new MutationObserver(() => {
      window.clearTimeout(E), E = window.setTimeout(() => {
        const j = ee();
        R(j.pal), z(j.night);
      }, 80);
    });
    try {
      A.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] });
    } catch {
    }
    try {
      document.body && A.observe(document.body, { attributes: !0, attributeFilter: ["class"] });
    } catch {
    }
    return () => {
      window.clearTimeout(E), A.disconnect();
    };
  }, [B]);
  function Ae() {
    const E = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", ia);
    if (E != null)
      try {
        const A = E.trim().replace(/\/+$/, "");
        A ? localStorage.setItem("moneyflow.api", A) : localStorage.removeItem("moneyflow.api"), location.reload();
      } catch {
      }
  }
  function Oe() {
    const E = B === "host" ? "dark" : B === "dark" ? "light" : "host";
    U(E);
    try {
      localStorage.setItem("moneyflow.theme", E);
    } catch {
    }
    if (E === "host") {
      const A = ee();
      R(A.pal), z(A.night);
    } else
      R(null), z(E === "dark");
  }
  const je = te == null ? {} : {
    "--mf-border": $.border,
    "--mf-border-soft": $.borderSoft,
    "--mf-chip": $.chip,
    "--mf-head": $.head,
    "--mf-dim": $.dim,
    "--tf-bg": $.bg,
    "--tf-surface": $.card,
    "--tf-fg": $.text,
    "--tf-muted": $.muted,
    "--accent": $.accent
  };
  async function $e(E) {
    t(E);
    try {
      localStorage.setItem("moneyflow.curveKind", E);
    } catch {
    }
    P.current = {}, b.current = 0, ue.current = !1;
    const A = H.current[E];
    A ? (Y(A), A.count || await ve(E).catch(() => {
    }), nd() && ne(E).catch(() => {
    })) : ge(E);
  }
  function Ue(E) {
    r(E);
    try {
      localStorage.setItem("moneyflow.rankKind", E);
    } catch {
    }
    g[E] || ge();
  }
  function ke(E) {
    if (d[E]) {
      at(E);
      return;
    }
    C((A) => {
      const j = { ...A, [E]: !0 };
      try {
        localStorage.setItem("moneyflow.curveHide", JSON.stringify(j));
      } catch {
      }
      return j;
    });
  }
  function at(E) {
    y((A) => {
      const j = { ...A };
      if (j[E]) delete j[E];
      else {
        if (Object.keys(j).length >= Ag) return A;
        j[E] = !0, Q(E);
      }
      try {
        const G = JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}");
        G[E] && (delete G[E], localStorage.setItem("moneyflow.curveHide", JSON.stringify(G)));
      } catch {
      }
      return j;
    });
  }
  const He = (E) => ({
    background: E ? W.accent : "transparent",
    color: E ? "#fff" : W.muted,
    border: "none",
    padding: "4px 11px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }), nt = {
    background: W.card,
    border: "1px solid " + W.border,
    color: W.text,
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }, _e = Object.keys(d), Lt = [], Tt = [], Je = g[e];
  Je && (Je.rowsIn.slice(0, 10).forEach((E) => {
    E.main != null && Lt.push(E.code);
  }), Je.rowsOut.slice(0, 10).forEach((E) => {
    E.main != null && Tt.push(E.code);
  }));
  const mt = [];
  [...Lt, ...Tt, ..._e].forEach((E) => {
    !w[E] && !mt.includes(E) && mt.push(E);
  }), mt.forEach((E) => Q(E));
  const de = g[n];
  function vt(E, A) {
    const j = g[E];
    if (!j) return [];
    const G = j.metric === "f164", re = (ie) => G ? ie.main5 : ie.main, Le = (ie) => ie.slice(0, A).map((le) => ({ code: le.code, name: le.name, v: re(le), ratio: le.ratio, pct: le.pct })).filter((le) => le.v != null && !isNaN(le.v));
    return [...Le(j.rowsIn), ...Le(j.rowsOut)];
  }
  const $t = (E, A) => {
    var j;
    return "净流入/净流出 前" + A + (((j = g[E]) == null ? void 0 : j.metric) === "f164" ? " · 5日" : "");
  }, oe = (E) => (A) => is({ code: A.code, name: A.name }, E), Se = S ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : de ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: W.chip, bc: W.border, fg: W.muted }, st = { stock: "个股", industry: "行业", concept: "概念" }[n], Ct = (de == null ? void 0 : de.metric) === "f164", nn = x === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", $n = S || (de ? _ ? "刷新中…" : `${st} ${de.total} 个 · 曲线${p && p !== ld() ? `(${p.slice(4, 6)}-${p.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (Ct ? " · 今日未生成(按5日主力)" : "") + nn : "初始化…");
  return /* @__PURE__ */ D.jsxs("div", { ref: N, style: { ...je, height: "100vh", display: "flex", flexDirection: "column", background: W.bg, color: W.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: W.card, borderBottom: "1px solid " + W.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ D.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: W.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ D.jsx("span", { title: $n, style: {
        fontSize: 11,
        padding: "2px 8px",
        borderRadius: 10,
        border: "1px solid " + Se.bc,
        background: Se.bg,
        color: Se.fg,
        maxWidth: "44ch",
        overflow: "hidden",
        textOverflow: "ellipsis",
        flex: "none"
      }, children: $n }),
      de && !S && /* @__PURE__ */ D.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: W.text, flex: "none" }, children: [
        "数据日 ",
        as(),
        /* @__PURE__ */ D.jsx("br", {}),
        "更新 ",
        new Date(de.ts * 1e3).toLocaleTimeString(),
        " · ",
        /* @__PURE__ */ D.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
          /* @__PURE__ */ D.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: I ? "#22c55e" : "#8b93a3", display: "inline-block" } }),
          /* @__PURE__ */ D.jsx("span", { style: { color: I ? W.text : W.muted }, children: I ? "实时中" : "已收盘" })
        ] })
      ] }),
      /* @__PURE__ */ D.jsx("span", { style: { flex: 1, minWidth: 8 } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11, color: W.muted, flex: "none" }, children: "曲线" }),
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + W.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["industry", "concept"].map((E) => /* @__PURE__ */ D.jsx("button", { style: He(e === E), onClick: () => $e(E), children: E === "industry" ? "行业" : "概念" }, E)) }),
      /* @__PURE__ */ D.jsx("span", { style: { width: 1, height: 18, background: W.border, flex: "none" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11, color: W.muted, flex: "none" }, children: "排行" }),
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + W.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["stock", "industry", "concept"].map((E) => /* @__PURE__ */ D.jsx("button", { style: He(n === E), onClick: () => Ue(E), children: E === "stock" ? "个股" : E === "industry" ? "行业" : "概念" }, E)) }),
      /* @__PURE__ */ D.jsx(
        "button",
        {
          style: { ...nt, ...B === "host" ? { borderColor: $.accent, color: $.text, background: $.chip } : {} },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环切换 (独立于面板, 不影响面板)",
          onClick: Oe,
          children: B === "host" ? "🖥 跟随面板" : ze ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ D.jsx("button", { style: nt, title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", onClick: Ae, children: "⚙ 代理" }),
      /* @__PURE__ */ D.jsx("button", { style: nt, disabled: _, onClick: () => ge(), children: "立即刷新" })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 auto", minHeight: 0, margin: "8px 12px 0", display: "flex", gap: 8 }, children: [
      /* @__PURE__ */ D.jsx(
        Qg,
        {
          samples: l,
          selKeys: mt,
          colors: P.current,
          names: i,
          pal: $,
          onToggle: ke,
          emptyHint: s === 0 ? I ? "交易时段 9:25 起每 30s 采样，今日曲线积累中" : "暂无最近交易日的曲线样本" : "点榜单行末「+」加入曲线（行业/概念）"
        }
      ),
      /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        /* @__PURE__ */ D.jsx(
          ss,
          {
            title: "行业资金流",
            note: $t("industry", 5),
            bars: vt("industry", 5),
            sel: d,
            selColors: P.current,
            onOpen: oe("industry"),
            pal: $,
            night: ze
          }
        ),
        /* @__PURE__ */ D.jsx(
          ss,
          {
            title: "概念资金流",
            note: $t("concept", 5),
            bars: vt("concept", 5),
            sel: d,
            selColors: P.current,
            onOpen: oe("concept"),
            pal: $,
            night: ze
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ D.jsx(
      ss,
      {
        title: "个股资金流",
        note: $t("stock", 15),
        bars: vt("stock", 15),
        sel: d,
        selColors: P.current,
        onOpen: oe("stock"),
        pal: $,
        night: ze
      }
    ) }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: de ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
      /* @__PURE__ */ D.jsx(
        ad,
        {
          title: "净流入榜",
          rows: de.rowsIn,
          metric: de.metric,
          kind: n,
          sel: d,
          colors: P.current,
          onToggle: at,
          boardMap: c,
          onOpen: (E) => is(E, n)
        }
      ),
      /* @__PURE__ */ D.jsx(
        ad,
        {
          title: "净流出榜",
          rows: de.rowsOut,
          metric: de.metric,
          kind: n,
          sel: d,
          colors: P.current,
          onToggle: at,
          boardMap: c,
          onOpen: (E) => is(E, n)
        }
      )
    ] }) : /* @__PURE__ */ D.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + W.borderSoft, borderRadius: 10, background: W.card, color: W.muted, fontSize: 13 }, children: S ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", textAlign: "center", color: W.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ D.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Ae, children: ia }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const Xg = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = kh(e);
        return Dg(e), t.render(/* @__PURE__ */ D.jsx(Gg, {})), () => t.unmount();
      }
    }
  ],
  navigation: [
    { id: "moneyflow", routeId: "moneyflow", label: "实时资金流", icon: "Activity" }
  ]
};
export {
  Xg as default
};
