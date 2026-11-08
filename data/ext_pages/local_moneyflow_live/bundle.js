var ad = { exports: {} }, oa = {}, sd = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zo = Symbol.for("react.element"), p0 = Symbol.for("react.portal"), h0 = Symbol.for("react.fragment"), m0 = Symbol.for("react.strict_mode"), v0 = Symbol.for("react.profiler"), g0 = Symbol.for("react.provider"), y0 = Symbol.for("react.context"), x0 = Symbol.for("react.forward_ref"), w0 = Symbol.for("react.suspense"), k0 = Symbol.for("react.memo"), S0 = Symbol.for("react.lazy"), Nc = Symbol.iterator;
function E0(e) {
  return e === null || typeof e != "object" ? null : (e = Nc && e[Nc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ud = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, cd = Object.assign, fd = {};
function bl(e, t, n) {
  this.props = e, this.context = t, this.refs = fd, this.updater = n || ud;
}
bl.prototype.isReactComponent = {};
bl.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
bl.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function dd() {
}
dd.prototype = bl.prototype;
function du(e, t, n) {
  this.props = e, this.context = t, this.refs = fd, this.updater = n || ud;
}
var pu = du.prototype = new dd();
pu.constructor = du;
cd(pu, bl.prototype);
pu.isPureReactComponent = !0;
var zc = Array.isArray, pd = Object.prototype.hasOwnProperty, hu = { current: null }, hd = { key: !0, ref: !0, __self: !0, __source: !0 };
function md(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) pd.call(t, r) && !hd.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var s = Array(a), u = 0; u < a; u++) s[u] = arguments[u + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in a = e.defaultProps, a) l[r] === void 0 && (l[r] = a[r]);
  return { $$typeof: zo, type: e, key: o, ref: i, props: l, _owner: hu.current };
}
function T0(e, t) {
  return { $$typeof: zo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function mu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === zo;
}
function C0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Lc = /\/+/g;
function Fa(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? C0("" + e.key) : t.toString(36);
}
function fi(e, t, n, r, l) {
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
        case zo:
        case p0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Fa(i, 0) : r, zc(l) ? (n = "", e != null && (n = e.replace(Lc, "$&/") + "/"), fi(l, t, n, "", function(u) {
    return u;
  })) : l != null && (mu(l) && (l = T0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Lc, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", zc(e)) for (var a = 0; a < e.length; a++) {
    o = e[a];
    var s = r + Fa(o, a);
    i += fi(o, t, n, s, l);
  }
  else if (s = E0(e), typeof s == "function") for (e = s.call(e), a = 0; !(o = e.next()).done; ) o = o.value, s = r + Fa(o, a++), i += fi(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Uo(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return fi(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function _0(e) {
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
var St = { current: null }, di = { transition: null }, M0 = { ReactCurrentDispatcher: St, ReactCurrentBatchConfig: di, ReactCurrentOwner: hu };
function vd() {
  throw Error("act(...) is not supported in production builds of React.");
}
ce.Children = { map: Uo, forEach: function(e, t, n) {
  Uo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Uo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Uo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!mu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
ce.Component = bl;
ce.Fragment = h0;
ce.Profiler = v0;
ce.PureComponent = du;
ce.StrictMode = m0;
ce.Suspense = w0;
ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = M0;
ce.act = vd;
ce.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = cd({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = hu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
    for (s in t) pd.call(t, s) && !hd.hasOwnProperty(s) && (r[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    a = Array(s);
    for (var u = 0; u < s; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: zo, type: e.type, key: l, ref: o, props: r, _owner: i };
};
ce.createContext = function(e) {
  return e = { $$typeof: y0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: g0, _context: e }, e.Consumer = e;
};
ce.createElement = md;
ce.createFactory = function(e) {
  var t = md.bind(null, e);
  return t.type = e, t;
};
ce.createRef = function() {
  return { current: null };
};
ce.forwardRef = function(e) {
  return { $$typeof: x0, render: e };
};
ce.isValidElement = mu;
ce.lazy = function(e) {
  return { $$typeof: S0, _payload: { _status: -1, _result: e }, _init: _0 };
};
ce.memo = function(e, t) {
  return { $$typeof: k0, type: e, compare: t === void 0 ? null : t };
};
ce.startTransition = function(e) {
  var t = di.transition;
  di.transition = {};
  try {
    e();
  } finally {
    di.transition = t;
  }
};
ce.unstable_act = vd;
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
sd.exports = ce;
var X = sd.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var I0 = X, P0 = Symbol.for("react.element"), b0 = Symbol.for("react.fragment"), F0 = Object.prototype.hasOwnProperty, N0 = I0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, z0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function gd(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) F0.call(t, r) && !z0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: P0, type: e, key: o, ref: i, props: l, _owner: N0.current };
}
oa.Fragment = b0;
oa.jsx = gd;
oa.jsxs = gd;
ad.exports = oa;
var D = ad.exports, yd = { exports: {} }, Ut = {}, xd = { exports: {} }, wd = {};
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
  var s = [], u = [], p = 1, c = null, f = 3, h = !1, g = !1, m = !1, x = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, d = typeof setImmediate < "u" ? setImmediate : null;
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
    var R = f;
    try {
      for (y(M), c = n(s); c !== null && (!(c.expirationTime > M) || z && !k()); ) {
        var B = c.callback;
        if (typeof B == "function") {
          c.callback = null, f = c.priorityLevel;
          var U = B(c.expirationTime <= M);
          M = e.unstable_now(), typeof U == "function" ? c.callback = U : c === n(s) && r(s), y(M);
        } else r(s);
        c = n(s);
      }
      if (c !== null) var fe = !0;
      else {
        var Q = n(u);
        Q !== null && te(w, Q.startTime - M), fe = !1;
      }
      return fe;
    } finally {
      c = null, f = R, h = !1;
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
    return f;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(z) {
    switch (f) {
      case 1:
      case 2:
      case 3:
        var M = 3;
        break;
      default:
        M = f;
    }
    var R = f;
    f = M;
    try {
      return z();
    } finally {
      f = R;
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
    var R = f;
    f = z;
    try {
      return M();
    } finally {
      f = R;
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
    var M = f;
    return function() {
      var R = f;
      f = M;
      try {
        return z.apply(this, arguments);
      } finally {
        f = R;
      }
    };
  };
})(wd);
xd.exports = wd;
var L0 = xd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var D0 = X, Kt = L0;
function L(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var kd = /* @__PURE__ */ new Set(), so = {};
function Wr(e, t) {
  kl(e, t), kl(e + "Capture", t);
}
function kl(e, t) {
  for (so[e] = t, e = 0; e < t.length; e++) kd.add(t[e]);
}
var Bn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ss = Object.prototype.hasOwnProperty, B0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Dc = {}, Bc = {};
function R0(e) {
  return ss.call(Bc, e) ? !0 : ss.call(Dc, e) ? !1 : B0.test(e) ? Bc[e] = !0 : (Dc[e] = !0, !1);
}
function A0(e, t, n, r) {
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
function O0(e, t, n, r) {
  if (t === null || typeof t > "u" || A0(e, t, n, r)) return !0;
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
var vu = /[\-:]([a-z])/g;
function gu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    vu,
    gu
  );
  it[t] = new Et(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(vu, gu);
  it[t] = new Et(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(vu, gu);
  it[t] = new Et(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  it[e] = new Et(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
it.xlinkHref = new Et("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  it[e] = new Et(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function yu(e, t, n, r) {
  var l = it.hasOwnProperty(t) ? it[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (O0(t, n, l, r) && (n = null), r || l === null ? R0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Hn = D0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Wo = Symbol.for("react.element"), el = Symbol.for("react.portal"), tl = Symbol.for("react.fragment"), xu = Symbol.for("react.strict_mode"), us = Symbol.for("react.profiler"), Sd = Symbol.for("react.provider"), Ed = Symbol.for("react.context"), wu = Symbol.for("react.forward_ref"), cs = Symbol.for("react.suspense"), fs = Symbol.for("react.suspense_list"), ku = Symbol.for("react.memo"), Jn = Symbol.for("react.lazy"), Td = Symbol.for("react.offscreen"), Rc = Symbol.iterator;
function Rl(e) {
  return e === null || typeof e != "object" ? null : (e = Rc && e[Rc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Re = Object.assign, Na;
function Yl(e) {
  if (Na === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Na = t && t[1] || "";
  }
  return `
` + Na + e;
}
var za = !1;
function La(e, t) {
  if (!e || za) return "";
  za = !0;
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
    za = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Yl(e) : "";
}
function j0(e) {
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
      return e = La(e.type, !1), e;
    case 11:
      return e = La(e.type.render, !1), e;
    case 1:
      return e = La(e.type, !0), e;
    default:
      return "";
  }
}
function ds(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case tl:
      return "Fragment";
    case el:
      return "Portal";
    case us:
      return "Profiler";
    case xu:
      return "StrictMode";
    case cs:
      return "Suspense";
    case fs:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Ed:
      return (e.displayName || "Context") + ".Consumer";
    case Sd:
      return (e._context.displayName || "Context") + ".Provider";
    case wu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case ku:
      return t = e.displayName || null, t !== null ? t : ds(e.type) || "Memo";
    case Jn:
      t = e._payload, e = e._init;
      try {
        return ds(e(t));
      } catch {
      }
  }
  return null;
}
function H0(e) {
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
      return ds(t);
    case 8:
      return t === xu ? "StrictMode" : "Mode";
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
function pr(e) {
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
function Cd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function K0(e) {
  var t = Cd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Vo(e) {
  e._valueTracker || (e._valueTracker = K0(e));
}
function _d(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Cd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Pi(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ps(e, t) {
  var n = t.checked;
  return Re({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ac(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = pr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Md(e, t) {
  t = t.checked, t != null && yu(e, "checked", t, !1);
}
function hs(e, t) {
  Md(e, t);
  var n = pr(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? ms(e, t.type, n) : t.hasOwnProperty("defaultValue") && ms(e, t.type, pr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Oc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function ms(e, t, n) {
  (t !== "number" || Pi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Gl = Array.isArray;
function pl(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + pr(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function vs(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(L(91));
  return Re({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function jc(e, t) {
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
  e._wrapperState = { initialValue: pr(n) };
}
function Id(e, t) {
  var n = pr(t.value), r = pr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Hc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Pd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function gs(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Pd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var $o, bd = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for ($o = $o || document.createElement("div"), $o.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = $o.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function uo(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Zl = {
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
}, U0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(Zl).forEach(function(e) {
  U0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Zl[t] = Zl[e];
  });
});
function Fd(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zl.hasOwnProperty(e) && Zl[e] ? ("" + t).trim() : t + "px";
}
function Nd(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Fd(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var W0 = Re({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ys(e, t) {
  if (t) {
    if (W0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(L(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(L(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(L(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(L(62));
  }
}
function xs(e, t) {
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
var ws = null;
function Su(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var ks = null, hl = null, ml = null;
function Kc(e) {
  if (e = Bo(e)) {
    if (typeof ks != "function") throw Error(L(280));
    var t = e.stateNode;
    t && (t = ca(t), ks(e.stateNode, e.type, t));
  }
}
function zd(e) {
  hl ? ml ? ml.push(e) : ml = [e] : hl = e;
}
function Ld() {
  if (hl) {
    var e = hl, t = ml;
    if (ml = hl = null, Kc(e), t) for (e = 0; e < t.length; e++) Kc(t[e]);
  }
}
function Dd(e, t) {
  return e(t);
}
function Bd() {
}
var Da = !1;
function Rd(e, t, n) {
  if (Da) return e(t, n);
  Da = !0;
  try {
    return Dd(e, t, n);
  } finally {
    Da = !1, (hl !== null || ml !== null) && (Bd(), Ld());
  }
}
function co(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ca(n);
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
var Ss = !1;
if (Bn) try {
  var Al = {};
  Object.defineProperty(Al, "passive", { get: function() {
    Ss = !0;
  } }), window.addEventListener("test", Al, Al), window.removeEventListener("test", Al, Al);
} catch {
  Ss = !1;
}
function V0(e, t, n, r, l, o, i, a, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var ql = !1, bi = null, Fi = !1, Es = null, $0 = { onError: function(e) {
  ql = !0, bi = e;
} };
function Q0(e, t, n, r, l, o, i, a, s) {
  ql = !1, bi = null, V0.apply($0, arguments);
}
function Y0(e, t, n, r, l, o, i, a, s) {
  if (Q0.apply(this, arguments), ql) {
    if (ql) {
      var u = bi;
      ql = !1, bi = null;
    } else throw Error(L(198));
    Fi || (Fi = !0, Es = u);
  }
}
function Vr(e) {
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
function Ad(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Uc(e) {
  if (Vr(e) !== e) throw Error(L(188));
}
function G0(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Vr(e), t === null) throw Error(L(188));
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
        if (o === n) return Uc(l), e;
        if (o === r) return Uc(l), t;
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
function Od(e) {
  return e = G0(e), e !== null ? jd(e) : null;
}
function jd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = jd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Hd = Kt.unstable_scheduleCallback, Wc = Kt.unstable_cancelCallback, X0 = Kt.unstable_shouldYield, J0 = Kt.unstable_requestPaint, Ve = Kt.unstable_now, Z0 = Kt.unstable_getCurrentPriorityLevel, Eu = Kt.unstable_ImmediatePriority, Kd = Kt.unstable_UserBlockingPriority, Ni = Kt.unstable_NormalPriority, q0 = Kt.unstable_LowPriority, Ud = Kt.unstable_IdlePriority, ia = null, wn = null;
function em(e) {
  if (wn && typeof wn.onCommitFiberRoot == "function") try {
    wn.onCommitFiberRoot(ia, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var un = Math.clz32 ? Math.clz32 : rm, tm = Math.log, nm = Math.LN2;
function rm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (tm(e) / nm | 0) | 0;
}
var Qo = 64, Yo = 4194304;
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
function zi(e, t) {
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
function lm(e, t) {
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
function om(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - un(o), a = 1 << i, s = l[i];
    s === -1 ? (!(a & n) || a & r) && (l[i] = lm(a, t)) : s <= t && (e.expiredLanes |= a), o &= ~a;
  }
}
function Ts(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Wd() {
  var e = Qo;
  return Qo <<= 1, !(Qo & 4194240) && (Qo = 64), e;
}
function Ba(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Lo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - un(t), e[t] = n;
}
function im(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - un(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Tu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - un(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var ye = 0;
function Vd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var $d, Cu, Qd, Yd, Gd, Cs = !1, Go = [], or = null, ir = null, ar = null, fo = /* @__PURE__ */ new Map(), po = /* @__PURE__ */ new Map(), er = [], am = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Vc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      or = null;
      break;
    case "dragenter":
    case "dragleave":
      ir = null;
      break;
    case "mouseover":
    case "mouseout":
      ar = null;
      break;
    case "pointerover":
    case "pointerout":
      fo.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      po.delete(t.pointerId);
  }
}
function Ol(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Bo(t), t !== null && Cu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function sm(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return or = Ol(or, e, t, n, r, l), !0;
    case "dragenter":
      return ir = Ol(ir, e, t, n, r, l), !0;
    case "mouseover":
      return ar = Ol(ar, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return fo.set(o, Ol(fo.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, po.set(o, Ol(po.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Xd(e) {
  var t = Pr(e.target);
  if (t !== null) {
    var n = Vr(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Ad(n), t !== null) {
          e.blockedOn = t, Gd(e.priority, function() {
            Qd(n);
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
function pi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = _s(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ws = r, n.target.dispatchEvent(r), ws = null;
    } else return t = Bo(n), t !== null && Cu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function $c(e, t, n) {
  pi(e) && n.delete(t);
}
function um() {
  Cs = !1, or !== null && pi(or) && (or = null), ir !== null && pi(ir) && (ir = null), ar !== null && pi(ar) && (ar = null), fo.forEach($c), po.forEach($c);
}
function jl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Cs || (Cs = !0, Kt.unstable_scheduleCallback(Kt.unstable_NormalPriority, um)));
}
function ho(e) {
  function t(l) {
    return jl(l, e);
  }
  if (0 < Go.length) {
    jl(Go[0], e);
    for (var n = 1; n < Go.length; n++) {
      var r = Go[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (or !== null && jl(or, e), ir !== null && jl(ir, e), ar !== null && jl(ar, e), fo.forEach(t), po.forEach(t), n = 0; n < er.length; n++) r = er[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < er.length && (n = er[0], n.blockedOn === null); ) Xd(n), n.blockedOn === null && er.shift();
}
var vl = Hn.ReactCurrentBatchConfig, Li = !0;
function cm(e, t, n, r) {
  var l = ye, o = vl.transition;
  vl.transition = null;
  try {
    ye = 1, _u(e, t, n, r);
  } finally {
    ye = l, vl.transition = o;
  }
}
function fm(e, t, n, r) {
  var l = ye, o = vl.transition;
  vl.transition = null;
  try {
    ye = 4, _u(e, t, n, r);
  } finally {
    ye = l, vl.transition = o;
  }
}
function _u(e, t, n, r) {
  if (Li) {
    var l = _s(e, t, n, r);
    if (l === null) $a(e, t, r, Di, n), Vc(e, r);
    else if (sm(l, e, t, n, r)) r.stopPropagation();
    else if (Vc(e, r), t & 4 && -1 < am.indexOf(e)) {
      for (; l !== null; ) {
        var o = Bo(l);
        if (o !== null && $d(o), o = _s(e, t, n, r), o === null && $a(e, t, r, Di, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else $a(e, t, r, null, n);
  }
}
var Di = null;
function _s(e, t, n, r) {
  if (Di = null, e = Su(r), e = Pr(e), e !== null) if (t = Vr(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Ad(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Di = e, null;
}
function Jd(e) {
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
      switch (Z0()) {
        case Eu:
          return 1;
        case Kd:
          return 4;
        case Ni:
        case q0:
          return 16;
        case Ud:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var nr = null, Mu = null, hi = null;
function Zd() {
  if (hi) return hi;
  var e, t = Mu, n = t.length, r, l = "value" in nr ? nr.value : nr.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return hi = l.slice(e, 1 < r ? 1 - r : void 0);
}
function mi(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Xo() {
  return !0;
}
function Qc() {
  return !1;
}
function Wt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(o) : o[a]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Xo : Qc, this.isPropagationStopped = Qc, this;
  }
  return Re(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Xo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Xo);
  }, persist: function() {
  }, isPersistent: Xo }), t;
}
var Fl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Iu = Wt(Fl), Do = Re({}, Fl, { view: 0, detail: 0 }), dm = Wt(Do), Ra, Aa, Hl, aa = Re({}, Do, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Pu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Hl && (Hl && e.type === "mousemove" ? (Ra = e.screenX - Hl.screenX, Aa = e.screenY - Hl.screenY) : Aa = Ra = 0, Hl = e), Ra);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Aa;
} }), Yc = Wt(aa), pm = Re({}, aa, { dataTransfer: 0 }), hm = Wt(pm), mm = Re({}, Do, { relatedTarget: 0 }), Oa = Wt(mm), vm = Re({}, Fl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), gm = Wt(vm), ym = Re({}, Fl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), xm = Wt(ym), wm = Re({}, Fl, { data: 0 }), Gc = Wt(wm), km = {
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
}, Sm = {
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
}, Em = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Tm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Em[e]) ? !!t[e] : !1;
}
function Pu() {
  return Tm;
}
var Cm = Re({}, Do, { key: function(e) {
  if (e.key) {
    var t = km[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = mi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Sm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Pu, charCode: function(e) {
  return e.type === "keypress" ? mi(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? mi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), _m = Wt(Cm), Mm = Re({}, aa, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Xc = Wt(Mm), Im = Re({}, Do, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Pu }), Pm = Wt(Im), bm = Re({}, Fl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Fm = Wt(bm), Nm = Re({}, aa, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), zm = Wt(Nm), Lm = [9, 13, 27, 32], bu = Bn && "CompositionEvent" in window, eo = null;
Bn && "documentMode" in document && (eo = document.documentMode);
var Dm = Bn && "TextEvent" in window && !eo, qd = Bn && (!bu || eo && 8 < eo && 11 >= eo), Jc = " ", Zc = !1;
function ep(e, t) {
  switch (e) {
    case "keyup":
      return Lm.indexOf(t.keyCode) !== -1;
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
function tp(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var nl = !1;
function Bm(e, t) {
  switch (e) {
    case "compositionend":
      return tp(t);
    case "keypress":
      return t.which !== 32 ? null : (Zc = !0, Jc);
    case "textInput":
      return e = t.data, e === Jc && Zc ? null : e;
    default:
      return null;
  }
}
function Rm(e, t) {
  if (nl) return e === "compositionend" || !bu && ep(e, t) ? (e = Zd(), hi = Mu = nr = null, nl = !1, e) : null;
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
      return qd && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Am = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function qc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Am[e.type] : t === "textarea";
}
function np(e, t, n, r) {
  zd(r), t = Bi(t, "onChange"), 0 < t.length && (n = new Iu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var to = null, mo = null;
function Om(e) {
  pp(e, 0);
}
function sa(e) {
  var t = ol(e);
  if (_d(t)) return e;
}
function jm(e, t) {
  if (e === "change") return t;
}
var rp = !1;
if (Bn) {
  var ja;
  if (Bn) {
    var Ha = "oninput" in document;
    if (!Ha) {
      var ef = document.createElement("div");
      ef.setAttribute("oninput", "return;"), Ha = typeof ef.oninput == "function";
    }
    ja = Ha;
  } else ja = !1;
  rp = ja && (!document.documentMode || 9 < document.documentMode);
}
function tf() {
  to && (to.detachEvent("onpropertychange", lp), mo = to = null);
}
function lp(e) {
  if (e.propertyName === "value" && sa(mo)) {
    var t = [];
    np(t, mo, e, Su(e)), Rd(Om, t);
  }
}
function Hm(e, t, n) {
  e === "focusin" ? (tf(), to = t, mo = n, to.attachEvent("onpropertychange", lp)) : e === "focusout" && tf();
}
function Km(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return sa(mo);
}
function Um(e, t) {
  if (e === "click") return sa(t);
}
function Wm(e, t) {
  if (e === "input" || e === "change") return sa(t);
}
function Vm(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var fn = typeof Object.is == "function" ? Object.is : Vm;
function vo(e, t) {
  if (fn(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!ss.call(t, l) || !fn(e[l], t[l])) return !1;
  }
  return !0;
}
function nf(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function rf(e, t) {
  var n = nf(e);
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
    n = nf(n);
  }
}
function op(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? op(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function ip() {
  for (var e = window, t = Pi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Pi(e.document);
  }
  return t;
}
function Fu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function $m(e) {
  var t = ip(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && op(n.ownerDocument.documentElement, n)) {
    if (r !== null && Fu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = rf(n, o);
        var i = rf(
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
var Qm = Bn && "documentMode" in document && 11 >= document.documentMode, rl = null, Ms = null, no = null, Is = !1;
function lf(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Is || rl == null || rl !== Pi(r) || (r = rl, "selectionStart" in r && Fu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), no && vo(no, r) || (no = r, r = Bi(Ms, "onSelect"), 0 < r.length && (t = new Iu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = rl)));
}
function Jo(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var ll = { animationend: Jo("Animation", "AnimationEnd"), animationiteration: Jo("Animation", "AnimationIteration"), animationstart: Jo("Animation", "AnimationStart"), transitionend: Jo("Transition", "TransitionEnd") }, Ka = {}, ap = {};
Bn && (ap = document.createElement("div").style, "AnimationEvent" in window || (delete ll.animationend.animation, delete ll.animationiteration.animation, delete ll.animationstart.animation), "TransitionEvent" in window || delete ll.transitionend.transition);
function ua(e) {
  if (Ka[e]) return Ka[e];
  if (!ll[e]) return e;
  var t = ll[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in ap) return Ka[e] = t[n];
  return e;
}
var sp = ua("animationend"), up = ua("animationiteration"), cp = ua("animationstart"), fp = ua("transitionend"), dp = /* @__PURE__ */ new Map(), of = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function gr(e, t) {
  dp.set(e, t), Wr(t, [e]);
}
for (var Ua = 0; Ua < of.length; Ua++) {
  var Wa = of[Ua], Ym = Wa.toLowerCase(), Gm = Wa[0].toUpperCase() + Wa.slice(1);
  gr(Ym, "on" + Gm);
}
gr(sp, "onAnimationEnd");
gr(up, "onAnimationIteration");
gr(cp, "onAnimationStart");
gr("dblclick", "onDoubleClick");
gr("focusin", "onFocus");
gr("focusout", "onBlur");
gr(fp, "onTransitionEnd");
kl("onMouseEnter", ["mouseout", "mouseover"]);
kl("onMouseLeave", ["mouseout", "mouseover"]);
kl("onPointerEnter", ["pointerout", "pointerover"]);
kl("onPointerLeave", ["pointerout", "pointerover"]);
Wr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Wr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Wr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Wr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Wr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Wr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Jl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Xm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jl));
function af(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Y0(r, t, void 0, e), e.currentTarget = null;
}
function pp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var a = r[i], s = a.instance, u = a.currentTarget;
        if (a = a.listener, s !== o && l.isPropagationStopped()) break e;
        af(l, a, u), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (a = r[i], s = a.instance, u = a.currentTarget, a = a.listener, s !== o && l.isPropagationStopped()) break e;
        af(l, a, u), o = s;
      }
    }
  }
  if (Fi) throw e = Es, Fi = !1, Es = null, e;
}
function _e(e, t) {
  var n = t[zs];
  n === void 0 && (n = t[zs] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (hp(t, e, 2, !1), n.add(r));
}
function Va(e, t, n) {
  var r = 0;
  t && (r |= 4), hp(n, e, r, t);
}
var Zo = "_reactListening" + Math.random().toString(36).slice(2);
function go(e) {
  if (!e[Zo]) {
    e[Zo] = !0, kd.forEach(function(n) {
      n !== "selectionchange" && (Xm.has(n) || Va(n, !1, e), Va(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Zo] || (t[Zo] = !0, Va("selectionchange", !1, t));
  }
}
function hp(e, t, n, r) {
  switch (Jd(t)) {
    case 1:
      var l = cm;
      break;
    case 4:
      l = fm;
      break;
    default:
      l = _u;
  }
  n = l.bind(null, t, n, e), l = void 0, !Ss || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function $a(e, t, n, r, l) {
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
        if (i = Pr(a), i === null) return;
        if (s = i.tag, s === 5 || s === 6) {
          r = o = i;
          continue e;
        }
        a = a.parentNode;
      }
    }
    r = r.return;
  }
  Rd(function() {
    var u = o, p = Su(n), c = [];
    e: {
      var f = dp.get(e);
      if (f !== void 0) {
        var h = Iu, g = e;
        switch (e) {
          case "keypress":
            if (mi(n) === 0) break e;
          case "keydown":
          case "keyup":
            h = _m;
            break;
          case "focusin":
            g = "focus", h = Oa;
            break;
          case "focusout":
            g = "blur", h = Oa;
            break;
          case "beforeblur":
          case "afterblur":
            h = Oa;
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
            h = Yc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            h = hm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            h = Pm;
            break;
          case sp:
          case up:
          case cp:
            h = gm;
            break;
          case fp:
            h = Fm;
            break;
          case "scroll":
            h = dm;
            break;
          case "wheel":
            h = zm;
            break;
          case "copy":
          case "cut":
          case "paste":
            h = xm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            h = Xc;
        }
        var m = (t & 4) !== 0, x = !m && e === "scroll", v = m ? f !== null ? f + "Capture" : null : f;
        m = [];
        for (var d = u, y; d !== null; ) {
          y = d;
          var w = y.stateNode;
          if (y.tag === 5 && w !== null && (y = w, v !== null && (w = co(d, v), w != null && m.push(yo(d, w, y)))), x) break;
          d = d.return;
        }
        0 < m.length && (f = new h(f, g, null, n, p), c.push({ event: f, listeners: m }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (f = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", f && n !== ws && (g = n.relatedTarget || n.fromElement) && (Pr(g) || g[Rn])) break e;
        if ((h || f) && (f = p.window === p ? p : (f = p.ownerDocument) ? f.defaultView || f.parentWindow : window, h ? (g = n.relatedTarget || n.toElement, h = u, g = g ? Pr(g) : null, g !== null && (x = Vr(g), g !== x || g.tag !== 5 && g.tag !== 6) && (g = null)) : (h = null, g = u), h !== g)) {
          if (m = Yc, w = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (m = Xc, w = "onPointerLeave", v = "onPointerEnter", d = "pointer"), x = h == null ? f : ol(h), y = g == null ? f : ol(g), f = new m(w, d + "leave", h, n, p), f.target = x, f.relatedTarget = y, w = null, Pr(p) === u && (m = new m(v, d + "enter", g, n, p), m.target = y, m.relatedTarget = x, w = m), x = w, h && g) t: {
            for (m = h, v = g, d = 0, y = m; y; y = Jr(y)) d++;
            for (y = 0, w = v; w; w = Jr(w)) y++;
            for (; 0 < d - y; ) m = Jr(m), d--;
            for (; 0 < y - d; ) v = Jr(v), y--;
            for (; d--; ) {
              if (m === v || v !== null && m === v.alternate) break t;
              m = Jr(m), v = Jr(v);
            }
            m = null;
          }
          else m = null;
          h !== null && sf(c, f, h, m, !1), g !== null && x !== null && sf(c, x, g, m, !0);
        }
      }
      e: {
        if (f = u ? ol(u) : window, h = f.nodeName && f.nodeName.toLowerCase(), h === "select" || h === "input" && f.type === "file") var C = jm;
        else if (qc(f)) if (rp) C = Wm;
        else {
          C = Km;
          var S = Hm;
        }
        else (h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (C = Um);
        if (C && (C = C(e, u))) {
          np(c, C, n, p);
          break e;
        }
        S && S(e, f, u), e === "focusout" && (S = f._wrapperState) && S.controlled && f.type === "number" && ms(f, "number", f.value);
      }
      switch (S = u ? ol(u) : window, e) {
        case "focusin":
          (qc(S) || S.contentEditable === "true") && (rl = S, Ms = u, no = null);
          break;
        case "focusout":
          no = Ms = rl = null;
          break;
        case "mousedown":
          Is = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Is = !1, lf(c, n, p);
          break;
        case "selectionchange":
          if (Qm) break;
        case "keydown":
        case "keyup":
          lf(c, n, p);
      }
      var T;
      if (bu) e: {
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
      else nl ? ep(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
      _ && (qd && n.locale !== "ko" && (nl || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && nl && (T = Zd()) : (nr = p, Mu = "value" in nr ? nr.value : nr.textContent, nl = !0)), S = Bi(u, _), 0 < S.length && (_ = new Gc(_, e, null, n, p), c.push({ event: _, listeners: S }), T ? _.data = T : (T = tp(n), T !== null && (_.data = T)))), (T = Dm ? Bm(e, n) : Rm(e, n)) && (u = Bi(u, "onBeforeInput"), 0 < u.length && (p = new Gc("onBeforeInput", "beforeinput", null, n, p), c.push({ event: p, listeners: u }), p.data = T));
    }
    pp(c, t);
  });
}
function yo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Bi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = co(e, n), o != null && r.unshift(yo(e, o, l)), o = co(e, t), o != null && r.push(yo(e, o, l))), e = e.return;
  }
  return r;
}
function Jr(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function sf(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n, s = a.alternate, u = a.stateNode;
    if (s !== null && s === r) break;
    a.tag === 5 && u !== null && (a = u, l ? (s = co(n, o), s != null && i.unshift(yo(n, s, a))) : l || (s = co(n, o), s != null && i.push(yo(n, s, a)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Jm = /\r\n?/g, Zm = /\u0000|\uFFFD/g;
function uf(e) {
  return (typeof e == "string" ? e : "" + e).replace(Jm, `
`).replace(Zm, "");
}
function qo(e, t, n) {
  if (t = uf(t), uf(e) !== t && n) throw Error(L(425));
}
function Ri() {
}
var Ps = null, bs = null;
function Fs(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ns = typeof setTimeout == "function" ? setTimeout : void 0, qm = typeof clearTimeout == "function" ? clearTimeout : void 0, cf = typeof Promise == "function" ? Promise : void 0, ev = typeof queueMicrotask == "function" ? queueMicrotask : typeof cf < "u" ? function(e) {
  return cf.resolve(null).then(e).catch(tv);
} : Ns;
function tv(e) {
  setTimeout(function() {
    throw e;
  });
}
function Qa(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), ho(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  ho(t);
}
function sr(e) {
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
function ff(e) {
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
var Nl = Math.random().toString(36).slice(2), gn = "__reactFiber$" + Nl, xo = "__reactProps$" + Nl, Rn = "__reactContainer$" + Nl, zs = "__reactEvents$" + Nl, nv = "__reactListeners$" + Nl, rv = "__reactHandles$" + Nl;
function Pr(e) {
  var t = e[gn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Rn] || n[gn]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ff(e); e !== null; ) {
        if (n = e[gn]) return n;
        e = ff(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Bo(e) {
  return e = e[gn] || e[Rn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function ol(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(L(33));
}
function ca(e) {
  return e[xo] || null;
}
var Ls = [], il = -1;
function yr(e) {
  return { current: e };
}
function Me(e) {
  0 > il || (e.current = Ls[il], Ls[il] = null, il--);
}
function Ee(e, t) {
  il++, Ls[il] = e.current, e.current = t;
}
var hr = {}, ht = yr(hr), bt = yr(!1), Rr = hr;
function Sl(e, t) {
  var n = e.type.contextTypes;
  if (!n) return hr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Ft(e) {
  return e = e.childContextTypes, e != null;
}
function Ai() {
  Me(bt), Me(ht);
}
function df(e, t, n) {
  if (ht.current !== hr) throw Error(L(168));
  Ee(ht, t), Ee(bt, n);
}
function mp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(L(108, H0(e) || "Unknown", l));
  return Re({}, n, r);
}
function Oi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || hr, Rr = ht.current, Ee(ht, e), Ee(bt, bt.current), !0;
}
function pf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(L(169));
  n ? (e = mp(e, t, Rr), r.__reactInternalMemoizedMergedChildContext = e, Me(bt), Me(ht), Ee(ht, e)) : Me(bt), Ee(bt, n);
}
var Tn = null, fa = !1, Ya = !1;
function vp(e) {
  Tn === null ? Tn = [e] : Tn.push(e);
}
function lv(e) {
  fa = !0, vp(e);
}
function xr() {
  if (!Ya && Tn !== null) {
    Ya = !0;
    var e = 0, t = ye;
    try {
      var n = Tn;
      for (ye = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Tn = null, fa = !1;
    } catch (l) {
      throw Tn !== null && (Tn = Tn.slice(e + 1)), Hd(Eu, xr), l;
    } finally {
      ye = t, Ya = !1;
    }
  }
  return null;
}
var al = [], sl = 0, ji = null, Hi = 0, Yt = [], Gt = 0, Ar = null, _n = 1, Mn = "";
function Cr(e, t) {
  al[sl++] = Hi, al[sl++] = ji, ji = e, Hi = t;
}
function gp(e, t, n) {
  Yt[Gt++] = _n, Yt[Gt++] = Mn, Yt[Gt++] = Ar, Ar = e;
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
function Nu(e) {
  e.return !== null && (Cr(e, 1), gp(e, 1, 0));
}
function zu(e) {
  for (; e === ji; ) ji = al[--sl], al[sl] = null, Hi = al[--sl], al[sl] = null;
  for (; e === Ar; ) Ar = Yt[--Gt], Yt[Gt] = null, Mn = Yt[--Gt], Yt[Gt] = null, _n = Yt[--Gt], Yt[Gt] = null;
}
var Ot = null, At = null, be = !1, an = null;
function yp(e, t) {
  var n = Xt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function hf(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ot = e, At = sr(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ot = e, At = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Ar !== null ? { id: _n, overflow: Mn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Xt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ot = e, At = null, !0) : !1;
    default:
      return !1;
  }
}
function Ds(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Bs(e) {
  if (be) {
    var t = At;
    if (t) {
      var n = t;
      if (!hf(e, t)) {
        if (Ds(e)) throw Error(L(418));
        t = sr(n.nextSibling);
        var r = Ot;
        t && hf(e, t) ? yp(r, n) : (e.flags = e.flags & -4097 | 2, be = !1, Ot = e);
      }
    } else {
      if (Ds(e)) throw Error(L(418));
      e.flags = e.flags & -4097 | 2, be = !1, Ot = e;
    }
  }
}
function mf(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ot = e;
}
function ei(e) {
  if (e !== Ot) return !1;
  if (!be) return mf(e), be = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Fs(e.type, e.memoizedProps)), t && (t = At)) {
    if (Ds(e)) throw xp(), Error(L(418));
    for (; t; ) yp(e, t), t = sr(t.nextSibling);
  }
  if (mf(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(L(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              At = sr(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      At = null;
    }
  } else At = Ot ? sr(e.stateNode.nextSibling) : null;
  return !0;
}
function xp() {
  for (var e = At; e; ) e = sr(e.nextSibling);
}
function El() {
  At = Ot = null, be = !1;
}
function Lu(e) {
  an === null ? an = [e] : an.push(e);
}
var ov = Hn.ReactCurrentBatchConfig;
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
function ti(e, t) {
  throw e = Object.prototype.toString.call(t), Error(L(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function vf(e) {
  var t = e._init;
  return t(e._payload);
}
function wp(e) {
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
    return v = dr(v, d), v.index = 0, v.sibling = null, v;
  }
  function o(v, d, y) {
    return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < d ? (v.flags |= 2, d) : y) : (v.flags |= 2, d)) : (v.flags |= 1048576, d);
  }
  function i(v) {
    return e && v.alternate === null && (v.flags |= 2), v;
  }
  function a(v, d, y, w) {
    return d === null || d.tag !== 6 ? (d = ts(y, v.mode, w), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function s(v, d, y, w) {
    var C = y.type;
    return C === tl ? p(v, d, y.props.children, w, y.key) : d !== null && (d.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Jn && vf(C) === d.type) ? (w = l(d, y.props), w.ref = Kl(v, d, y), w.return = v, w) : (w = Si(y.type, y.key, y.props, null, v.mode, w), w.ref = Kl(v, d, y), w.return = v, w);
  }
  function u(v, d, y, w) {
    return d === null || d.tag !== 4 || d.stateNode.containerInfo !== y.containerInfo || d.stateNode.implementation !== y.implementation ? (d = ns(y, v.mode, w), d.return = v, d) : (d = l(d, y.children || []), d.return = v, d);
  }
  function p(v, d, y, w, C) {
    return d === null || d.tag !== 7 ? (d = Lr(y, v.mode, w, C), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function c(v, d, y) {
    if (typeof d == "string" && d !== "" || typeof d == "number") return d = ts("" + d, v.mode, y), d.return = v, d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Wo:
          return y = Si(d.type, d.key, d.props, null, v.mode, y), y.ref = Kl(v, null, d), y.return = v, y;
        case el:
          return d = ns(d, v.mode, y), d.return = v, d;
        case Jn:
          var w = d._init;
          return c(v, w(d._payload), y);
      }
      if (Gl(d) || Rl(d)) return d = Lr(d, v.mode, y, null), d.return = v, d;
      ti(v, d);
    }
    return null;
  }
  function f(v, d, y, w) {
    var C = d !== null ? d.key : null;
    if (typeof y == "string" && y !== "" || typeof y == "number") return C !== null ? null : a(v, d, "" + y, w);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Wo:
          return y.key === C ? s(v, d, y, w) : null;
        case el:
          return y.key === C ? u(v, d, y, w) : null;
        case Jn:
          return C = y._init, f(
            v,
            d,
            C(y._payload),
            w
          );
      }
      if (Gl(y) || Rl(y)) return C !== null ? null : p(v, d, y, w, null);
      ti(v, y);
    }
    return null;
  }
  function h(v, d, y, w, C) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return v = v.get(y) || null, a(d, v, "" + w, C);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case Wo:
          return v = v.get(w.key === null ? y : w.key) || null, s(d, v, w, C);
        case el:
          return v = v.get(w.key === null ? y : w.key) || null, u(d, v, w, C);
        case Jn:
          var S = w._init;
          return h(v, d, y, S(w._payload), C);
      }
      if (Gl(w) || Rl(w)) return v = v.get(y) || null, p(d, v, w, C, null);
      ti(d, w);
    }
    return null;
  }
  function g(v, d, y, w) {
    for (var C = null, S = null, T = d, _ = d = 0, F = null; T !== null && _ < y.length; _++) {
      T.index > _ ? (F = T, T = null) : F = T.sibling;
      var I = f(v, T, y[_], w);
      if (I === null) {
        T === null && (T = F);
        break;
      }
      e && T && I.alternate === null && t(v, T), d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I, T = F;
    }
    if (_ === y.length) return n(v, T), be && Cr(v, _), C;
    if (T === null) {
      for (; _ < y.length; _++) T = c(v, y[_], w), T !== null && (d = o(T, d, _), S === null ? C = T : S.sibling = T, S = T);
      return be && Cr(v, _), C;
    }
    for (T = r(v, T); _ < y.length; _++) F = h(T, v, _, y[_], w), F !== null && (e && F.alternate !== null && T.delete(F.key === null ? _ : F.key), d = o(F, d, _), S === null ? C = F : S.sibling = F, S = F);
    return e && T.forEach(function(k) {
      return t(v, k);
    }), be && Cr(v, _), C;
  }
  function m(v, d, y, w) {
    var C = Rl(y);
    if (typeof C != "function") throw Error(L(150));
    if (y = C.call(y), y == null) throw Error(L(151));
    for (var S = C = null, T = d, _ = d = 0, F = null, I = y.next(); T !== null && !I.done; _++, I = y.next()) {
      T.index > _ ? (F = T, T = null) : F = T.sibling;
      var k = f(v, T, I.value, w);
      if (k === null) {
        T === null && (T = F);
        break;
      }
      e && T && k.alternate === null && t(v, T), d = o(k, d, _), S === null ? C = k : S.sibling = k, S = k, T = F;
    }
    if (I.done) return n(
      v,
      T
    ), be && Cr(v, _), C;
    if (T === null) {
      for (; !I.done; _++, I = y.next()) I = c(v, I.value, w), I !== null && (d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I);
      return be && Cr(v, _), C;
    }
    for (T = r(v, T); !I.done; _++, I = y.next()) I = h(T, v, _, I.value, w), I !== null && (e && I.alternate !== null && T.delete(I.key === null ? _ : I.key), d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I);
    return e && T.forEach(function(P) {
      return t(v, P);
    }), be && Cr(v, _), C;
  }
  function x(v, d, y, w) {
    if (typeof y == "object" && y !== null && y.type === tl && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Wo:
          e: {
            for (var C = y.key, S = d; S !== null; ) {
              if (S.key === C) {
                if (C = y.type, C === tl) {
                  if (S.tag === 7) {
                    n(v, S.sibling), d = l(S, y.props.children), d.return = v, v = d;
                    break e;
                  }
                } else if (S.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Jn && vf(C) === S.type) {
                  n(v, S.sibling), d = l(S, y.props), d.ref = Kl(v, S, y), d.return = v, v = d;
                  break e;
                }
                n(v, S);
                break;
              } else t(v, S);
              S = S.sibling;
            }
            y.type === tl ? (d = Lr(y.props.children, v.mode, w, y.key), d.return = v, v = d) : (w = Si(y.type, y.key, y.props, null, v.mode, w), w.ref = Kl(v, d, y), w.return = v, v = w);
          }
          return i(v);
        case el:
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
            d = ns(y, v.mode, w), d.return = v, v = d;
          }
          return i(v);
        case Jn:
          return S = y._init, x(v, d, S(y._payload), w);
      }
      if (Gl(y)) return g(v, d, y, w);
      if (Rl(y)) return m(v, d, y, w);
      ti(v, y);
    }
    return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, d !== null && d.tag === 6 ? (n(v, d.sibling), d = l(d, y), d.return = v, v = d) : (n(v, d), d = ts(y, v.mode, w), d.return = v, v = d), i(v)) : n(v, d);
  }
  return x;
}
var Tl = wp(!0), kp = wp(!1), Ki = yr(null), Ui = null, ul = null, Du = null;
function Bu() {
  Du = ul = Ui = null;
}
function Ru(e) {
  var t = Ki.current;
  Me(Ki), e._currentValue = t;
}
function Rs(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function gl(e, t) {
  Ui = e, Du = ul = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pt = !0), e.firstContext = null);
}
function qt(e) {
  var t = e._currentValue;
  if (Du !== e) if (e = { context: e, memoizedValue: t, next: null }, ul === null) {
    if (Ui === null) throw Error(L(308));
    ul = e, Ui.dependencies = { lanes: 0, firstContext: e };
  } else ul = ul.next = e;
  return t;
}
var br = null;
function Au(e) {
  br === null ? br = [e] : br.push(e);
}
function Sp(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Au(t)) : (n.next = l.next, l.next = n), t.interleaved = n, An(e, r);
}
function An(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Zn = !1;
function Ou(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Ep(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Fn(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function ur(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, me & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, An(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Au(r)) : (t.next = l.next, l.next = t), r.interleaved = t, An(e, n);
}
function vi(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Tu(e, n);
  }
}
function gf(e, t) {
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
function Wi(e, t, n, r) {
  var l = e.updateQueue;
  Zn = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, a = l.shared.pending;
  if (a !== null) {
    l.shared.pending = null;
    var s = a, u = s.next;
    s.next = null, i === null ? o = u : i.next = u, i = s;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, a = p.lastBaseUpdate, a !== i && (a === null ? p.firstBaseUpdate = u : a.next = u, p.lastBaseUpdate = s));
  }
  if (o !== null) {
    var c = l.baseState;
    i = 0, p = u = s = null, a = o;
    do {
      var f = a.lane, h = a.eventTime;
      if ((r & f) === f) {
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
          switch (f = t, h = n, m.tag) {
            case 1:
              if (g = m.payload, typeof g == "function") {
                c = g.call(h, c, f);
                break e;
              }
              c = g;
              break e;
            case 3:
              g.flags = g.flags & -65537 | 128;
            case 0:
              if (g = m.payload, f = typeof g == "function" ? g.call(h, c, f) : g, f == null) break e;
              c = Re({}, c, f);
              break e;
            case 2:
              Zn = !0;
          }
        }
        a.callback !== null && a.lane !== 0 && (e.flags |= 64, f = l.effects, f === null ? l.effects = [a] : f.push(a));
      } else h = { eventTime: h, lane: f, tag: a.tag, payload: a.payload, callback: a.callback, next: null }, p === null ? (u = p = h, s = c) : p = p.next = h, i |= f;
      if (a = a.next, a === null) {
        if (a = l.shared.pending, a === null) break;
        f = a, a = f.next, f.next = null, l.lastBaseUpdate = f, l.shared.pending = null;
      }
    } while (!0);
    if (p === null && (s = c), l.baseState = s, l.firstBaseUpdate = u, l.lastBaseUpdate = p, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    jr |= i, e.lanes = i, e.memoizedState = c;
  }
}
function yf(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(L(191, l));
      l.call(r);
    }
  }
}
var Ro = {}, kn = yr(Ro), wo = yr(Ro), ko = yr(Ro);
function Fr(e) {
  if (e === Ro) throw Error(L(174));
  return e;
}
function ju(e, t) {
  switch (Ee(ko, t), Ee(wo, e), Ee(kn, Ro), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : gs(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = gs(t, e);
  }
  Me(kn), Ee(kn, t);
}
function Cl() {
  Me(kn), Me(wo), Me(ko);
}
function Tp(e) {
  Fr(ko.current);
  var t = Fr(kn.current), n = gs(t, e.type);
  t !== n && (Ee(wo, e), Ee(kn, n));
}
function Hu(e) {
  wo.current === e && (Me(kn), Me(wo));
}
var Le = yr(0);
function Vi(e) {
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
var Ga = [];
function Ku() {
  for (var e = 0; e < Ga.length; e++) Ga[e]._workInProgressVersionPrimary = null;
  Ga.length = 0;
}
var gi = Hn.ReactCurrentDispatcher, Xa = Hn.ReactCurrentBatchConfig, Or = 0, Be = null, Ze = null, et = null, $i = !1, ro = !1, So = 0, iv = 0;
function ut() {
  throw Error(L(321));
}
function Uu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
  return !0;
}
function Wu(e, t, n, r, l, o) {
  if (Or = o, Be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, gi.current = e === null || e.memoizedState === null ? cv : fv, e = n(r, l), ro) {
    o = 0;
    do {
      if (ro = !1, So = 0, 25 <= o) throw Error(L(301));
      o += 1, et = Ze = null, t.updateQueue = null, gi.current = dv, e = n(r, l);
    } while (ro);
  }
  if (gi.current = Qi, t = Ze !== null && Ze.next !== null, Or = 0, et = Ze = Be = null, $i = !1, t) throw Error(L(300));
  return e;
}
function Vu() {
  var e = So !== 0;
  return So = 0, e;
}
function mn() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return et === null ? Be.memoizedState = et = e : et = et.next = e, et;
}
function en() {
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
function Eo(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ja(e) {
  var t = en(), n = t.queue;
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
      if ((Or & p) === p) s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var c = {
          lane: p,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        s === null ? (a = s = c, i = r) : s = s.next = c, Be.lanes |= p, jr |= p;
      }
      u = u.next;
    } while (u !== null && u !== o);
    s === null ? i = r : s.next = a, fn(r, t.memoizedState) || (Pt = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, Be.lanes |= o, jr |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Za(e) {
  var t = en(), n = t.queue;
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
function Cp() {
}
function _p(e, t) {
  var n = Be, r = en(), l = t(), o = !fn(r.memoizedState, l);
  if (o && (r.memoizedState = l, Pt = !0), r = r.queue, $u(Pp.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || et !== null && et.memoizedState.tag & 1) {
    if (n.flags |= 2048, To(9, Ip.bind(null, n, r, l, t), void 0, null), tt === null) throw Error(L(349));
    Or & 30 || Mp(n, t, l);
  }
  return l;
}
function Mp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Ip(e, t, n, r) {
  t.value = n, t.getSnapshot = r, bp(t) && Fp(e);
}
function Pp(e, t, n) {
  return n(function() {
    bp(t) && Fp(e);
  });
}
function bp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !fn(e, n);
  } catch {
    return !0;
  }
}
function Fp(e) {
  var t = An(e, 1);
  t !== null && cn(t, e, 1, -1);
}
function xf(e) {
  var t = mn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Eo, lastRenderedState: e }, t.queue = e, e = e.dispatch = uv.bind(null, Be, e), [t.memoizedState, e];
}
function To(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Np() {
  return en().memoizedState;
}
function yi(e, t, n, r) {
  var l = mn();
  Be.flags |= e, l.memoizedState = To(1 | t, n, void 0, r === void 0 ? null : r);
}
function da(e, t, n, r) {
  var l = en();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (Ze !== null) {
    var i = Ze.memoizedState;
    if (o = i.destroy, r !== null && Uu(r, i.deps)) {
      l.memoizedState = To(t, n, o, r);
      return;
    }
  }
  Be.flags |= e, l.memoizedState = To(1 | t, n, o, r);
}
function wf(e, t) {
  return yi(8390656, 8, e, t);
}
function $u(e, t) {
  return da(2048, 8, e, t);
}
function zp(e, t) {
  return da(4, 2, e, t);
}
function Lp(e, t) {
  return da(4, 4, e, t);
}
function Dp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Bp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, da(4, 4, Dp.bind(null, t, e), n);
}
function Qu() {
}
function Rp(e, t) {
  var n = en();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Uu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Ap(e, t) {
  var n = en();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Uu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Op(e, t, n) {
  return Or & 21 ? (fn(n, t) || (n = Wd(), Be.lanes |= n, jr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pt = !0), e.memoizedState = n);
}
function av(e, t) {
  var n = ye;
  ye = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Xa.transition;
  Xa.transition = {};
  try {
    e(!1), t();
  } finally {
    ye = n, Xa.transition = r;
  }
}
function jp() {
  return en().memoizedState;
}
function sv(e, t, n) {
  var r = fr(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Hp(e)) Kp(t, n);
  else if (n = Sp(e, t, n, r), n !== null) {
    var l = kt();
    cn(n, e, r, l), Up(n, t, r);
  }
}
function uv(e, t, n) {
  var r = fr(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Hp(e)) Kp(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, a = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = a, fn(a, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, Au(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Sp(e, t, l, r), n !== null && (l = kt(), cn(n, e, r, l), Up(n, t, r));
  }
}
function Hp(e) {
  var t = e.alternate;
  return e === Be || t !== null && t === Be;
}
function Kp(e, t) {
  ro = $i = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Up(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Tu(e, n);
  }
}
var Qi = { readContext: qt, useCallback: ut, useContext: ut, useEffect: ut, useImperativeHandle: ut, useInsertionEffect: ut, useLayoutEffect: ut, useMemo: ut, useReducer: ut, useRef: ut, useState: ut, useDebugValue: ut, useDeferredValue: ut, useTransition: ut, useMutableSource: ut, useSyncExternalStore: ut, useId: ut, unstable_isNewReconciler: !1 }, cv = { readContext: qt, useCallback: function(e, t) {
  return mn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: qt, useEffect: wf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, yi(
    4194308,
    4,
    Dp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return yi(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return yi(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = mn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = mn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = sv.bind(null, Be, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = mn();
  return e = { current: e }, t.memoizedState = e;
}, useState: xf, useDebugValue: Qu, useDeferredValue: function(e) {
  return mn().memoizedState = e;
}, useTransition: function() {
  var e = xf(!1), t = e[0];
  return e = av.bind(null, e[1]), mn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Be, l = mn();
  if (be) {
    if (n === void 0) throw Error(L(407));
    n = n();
  } else {
    if (n = t(), tt === null) throw Error(L(349));
    Or & 30 || Mp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, wf(Pp.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, To(9, Ip.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = mn(), t = tt.identifierPrefix;
  if (be) {
    var n = Mn, r = _n;
    n = (r & ~(1 << 32 - un(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = So++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = iv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, fv = {
  readContext: qt,
  useCallback: Rp,
  useContext: qt,
  useEffect: $u,
  useImperativeHandle: Bp,
  useInsertionEffect: zp,
  useLayoutEffect: Lp,
  useMemo: Ap,
  useReducer: Ja,
  useRef: Np,
  useState: function() {
    return Ja(Eo);
  },
  useDebugValue: Qu,
  useDeferredValue: function(e) {
    var t = en();
    return Op(t, Ze.memoizedState, e);
  },
  useTransition: function() {
    var e = Ja(Eo)[0], t = en().memoizedState;
    return [e, t];
  },
  useMutableSource: Cp,
  useSyncExternalStore: _p,
  useId: jp,
  unstable_isNewReconciler: !1
}, dv = { readContext: qt, useCallback: Rp, useContext: qt, useEffect: $u, useImperativeHandle: Bp, useInsertionEffect: zp, useLayoutEffect: Lp, useMemo: Ap, useReducer: Za, useRef: Np, useState: function() {
  return Za(Eo);
}, useDebugValue: Qu, useDeferredValue: function(e) {
  var t = en();
  return Ze === null ? t.memoizedState = e : Op(t, Ze.memoizedState, e);
}, useTransition: function() {
  var e = Za(Eo)[0], t = en().memoizedState;
  return [e, t];
}, useMutableSource: Cp, useSyncExternalStore: _p, useId: jp, unstable_isNewReconciler: !1 };
function ln(e, t) {
  if (e && e.defaultProps) {
    t = Re({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function As(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Re({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var pa = { isMounted: function(e) {
  return (e = e._reactInternals) ? Vr(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = kt(), l = fr(e), o = Fn(r, l);
  o.payload = t, n != null && (o.callback = n), t = ur(e, o, l), t !== null && (cn(t, e, l, r), vi(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = kt(), l = fr(e), o = Fn(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = ur(e, o, l), t !== null && (cn(t, e, l, r), vi(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = kt(), r = fr(e), l = Fn(n, r);
  l.tag = 2, t != null && (l.callback = t), t = ur(e, l, r), t !== null && (cn(t, e, r, n), vi(t, e, r));
} };
function kf(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !vo(n, r) || !vo(l, o) : !0;
}
function Wp(e, t, n) {
  var r = !1, l = hr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = qt(o) : (l = Ft(t) ? Rr : ht.current, r = t.contextTypes, o = (r = r != null) ? Sl(e, l) : hr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = pa, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Sf(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && pa.enqueueReplaceState(t, t.state, null);
}
function Os(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Ou(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = qt(o) : (o = Ft(t) ? Rr : ht.current, l.context = Sl(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (As(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && pa.enqueueReplaceState(l, l.state, null), Wi(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function _l(e, t) {
  try {
    var n = "", r = t;
    do
      n += j0(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function qa(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function js(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var pv = typeof WeakMap == "function" ? WeakMap : Map;
function Vp(e, t, n) {
  n = Fn(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Gi || (Gi = !0, Xs = r), js(e, t);
  }, n;
}
function $p(e, t, n) {
  n = Fn(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      js(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    js(e, t), typeof r != "function" && (cr === null ? cr = /* @__PURE__ */ new Set([this]) : cr.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Ef(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new pv();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Mv.bind(null, e, t, n), t.then(e, e));
}
function Tf(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Cf(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Fn(-1, 1), t.tag = 2, ur(n, t, 1))), n.lanes |= 1), e);
}
var hv = Hn.ReactCurrentOwner, Pt = !1;
function xt(e, t, n, r) {
  t.child = e === null ? kp(t, null, n, r) : Tl(t, e.child, n, r);
}
function _f(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return gl(t, l), r = Wu(e, t, n, r, o, l), n = Vu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (be && n && Nu(t), t.flags |= 1, xt(e, t, r, l), t.child);
}
function Mf(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !tc(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Qp(e, t, o, r, l)) : (e = Si(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : vo, n(i, r) && e.ref === t.ref) return On(e, t, l);
  }
  return t.flags |= 1, e = dr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Qp(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (vo(o, r) && e.ref === t.ref) if (Pt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Pt = !0);
    else return t.lanes = e.lanes, On(e, t, l);
  }
  return Hs(e, t, n, r, l);
}
function Yp(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ee(fl, Dt), Dt |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ee(fl, Dt), Dt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Ee(fl, Dt), Dt |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Ee(fl, Dt), Dt |= r;
  return xt(e, t, l, n), t.child;
}
function Gp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Hs(e, t, n, r, l) {
  var o = Ft(n) ? Rr : ht.current;
  return o = Sl(t, o), gl(t, l), n = Wu(e, t, n, r, o, l), r = Vu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (be && r && Nu(t), t.flags |= 1, xt(e, t, n, l), t.child);
}
function If(e, t, n, r, l) {
  if (Ft(n)) {
    var o = !0;
    Oi(t);
  } else o = !1;
  if (gl(t, l), t.stateNode === null) xi(e, t), Wp(t, n, r), Os(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, a = t.memoizedProps;
    i.props = a;
    var s = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = qt(u) : (u = Ft(n) ? Rr : ht.current, u = Sl(t, u));
    var p = n.getDerivedStateFromProps, c = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    c || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== r || s !== u) && Sf(t, i, r, u), Zn = !1;
    var f = t.memoizedState;
    i.state = f, Wi(t, r, i, l), s = t.memoizedState, a !== r || f !== s || bt.current || Zn ? (typeof p == "function" && (As(t, n, p, r), s = t.memoizedState), (a = Zn || kf(t, n, a, r, f, s, u)) ? (c || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = u, r = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Ep(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : ln(t.type, a), i.props = u, c = t.pendingProps, f = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = qt(s) : (s = Ft(n) ? Rr : ht.current, s = Sl(t, s));
    var h = n.getDerivedStateFromProps;
    (p = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== c || f !== s) && Sf(t, i, r, s), Zn = !1, f = t.memoizedState, i.state = f, Wi(t, r, i, l);
    var g = t.memoizedState;
    a !== c || f !== g || bt.current || Zn ? (typeof h == "function" && (As(t, n, h, r), g = t.memoizedState), (u = Zn || kf(t, n, u, r, f, g, s) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, g, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, g, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = g), i.props = r, i.state = g, i.context = s, r = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ks(e, t, n, r, o, l);
}
function Ks(e, t, n, r, l, o) {
  Gp(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && pf(t, n, !1), On(e, t, o);
  r = t.stateNode, hv.current = t;
  var a = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Tl(t, e.child, null, o), t.child = Tl(t, null, a, o)) : xt(e, t, a, o), t.memoizedState = r.state, l && pf(t, n, !0), t.child;
}
function Xp(e) {
  var t = e.stateNode;
  t.pendingContext ? df(e, t.pendingContext, t.pendingContext !== t.context) : t.context && df(e, t.context, !1), ju(e, t.containerInfo);
}
function Pf(e, t, n, r, l) {
  return El(), Lu(l), t.flags |= 256, xt(e, t, n, r), t.child;
}
var Us = { dehydrated: null, treeContext: null, retryLane: 0 };
function Ws(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Jp(e, t, n) {
  var r = t.pendingProps, l = Le.current, o = !1, i = (t.flags & 128) !== 0, a;
  if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ee(Le, l & 1), e === null)
    return Bs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = va(i, r, 0, null), e = Lr(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Ws(n), t.memoizedState = Us, e) : Yu(t, i));
  if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return mv(e, t, i, r, a, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, a = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = dr(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), a !== null ? o = dr(a, o) : (o = Lr(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Ws(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Us, r;
  }
  return o = e.child, e = o.sibling, r = dr(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Yu(e, t) {
  return t = va({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ni(e, t, n, r) {
  return r !== null && Lu(r), Tl(t, e.child, null, n), e = Yu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function mv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = qa(Error(L(422))), ni(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = va({ mode: "visible", children: r.children }, l, 0, null), o = Lr(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Tl(t, e.child, null, i), t.child.memoizedState = Ws(i), t.memoizedState = Us, o);
  if (!(t.mode & 1)) return ni(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
    return r = a, o = Error(L(419)), r = qa(o, r, void 0), ni(e, t, i, r);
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, An(e, l), cn(r, e, l, -1));
    }
    return ec(), r = qa(Error(L(421))), ni(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Iv.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, At = sr(l.nextSibling), Ot = t, be = !0, an = null, e !== null && (Yt[Gt++] = _n, Yt[Gt++] = Mn, Yt[Gt++] = Ar, _n = e.id, Mn = e.overflow, Ar = t), t = Yu(t, r.children), t.flags |= 4096, t);
}
function bf(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Rs(e.return, t, n);
}
function es(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function Zp(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (xt(e, t, r.children, n), r = Le.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && bf(e, n, t);
      else if (e.tag === 19) bf(e, n, t);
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
  if (Ee(Le, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Vi(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), es(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Vi(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      es(t, !0, n, null, o);
      break;
    case "together":
      es(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function xi(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function On(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), jr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(L(153));
  if (t.child !== null) {
    for (e = t.child, n = dr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = dr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function vv(e, t, n) {
  switch (t.tag) {
    case 3:
      Xp(t), El();
      break;
    case 5:
      Tp(t);
      break;
    case 1:
      Ft(t.type) && Oi(t);
      break;
    case 4:
      ju(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Ee(Ki, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Ee(Le, Le.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Jp(e, t, n) : (Ee(Le, Le.current & 1), e = On(e, t, n), e !== null ? e.sibling : null);
      Ee(Le, Le.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Zp(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ee(Le, Le.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Yp(e, t, n);
  }
  return On(e, t, n);
}
var qp, Vs, eh, th;
qp = function(e, t) {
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
Vs = function() {
};
eh = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Fr(kn.current);
    var o = null;
    switch (n) {
      case "input":
        l = ps(e, l), r = ps(e, r), o = [];
        break;
      case "select":
        l = Re({}, l, { value: void 0 }), r = Re({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = vs(e, l), r = vs(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ri);
    }
    ys(n, r);
    var i;
    n = null;
    for (u in l) if (!r.hasOwnProperty(u) && l.hasOwnProperty(u) && l[u] != null) if (u === "style") {
      var a = l[u];
      for (i in a) a.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (so.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var s = r[u];
      if (a = l != null ? l[u] : void 0, r.hasOwnProperty(u) && s !== a && (s != null || a != null)) if (u === "style") if (a) {
        for (i in a) !a.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && a[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        u,
        n
      )), n = s;
      else u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, a = a ? a.__html : void 0, s != null && a !== s && (o = o || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (so.hasOwnProperty(u) ? (s != null && u === "onScroll" && _e("scroll", e), o || a === s || (o = [])) : (o = o || []).push(u, s));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
th = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Ul(e, t) {
  if (!be) switch (e.tailMode) {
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
function gv(e, t, n) {
  var r = t.pendingProps;
  switch (zu(t), t.tag) {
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
      return Ft(t.type) && Ai(), ct(t), null;
    case 3:
      return r = t.stateNode, Cl(), Me(bt), Me(ht), Ku(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ei(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, an !== null && (qs(an), an = null))), Vs(e, t), ct(t), null;
    case 5:
      Hu(t);
      var l = Fr(ko.current);
      if (n = t.type, e !== null && t.stateNode != null) eh(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(L(166));
          return ct(t), null;
        }
        if (e = Fr(kn.current), ei(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[gn] = t, r[xo] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              _e("cancel", r), _e("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              _e("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Jl.length; l++) _e(Jl[l], r);
              break;
            case "source":
              _e("error", r);
              break;
            case "img":
            case "image":
            case "link":
              _e(
                "error",
                r
              ), _e("load", r);
              break;
            case "details":
              _e("toggle", r);
              break;
            case "input":
              Ac(r, o), _e("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, _e("invalid", r);
              break;
            case "textarea":
              jc(r, o), _e("invalid", r);
          }
          ys(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var a = o[i];
            i === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && qo(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && qo(
              r.textContent,
              a,
              e
            ), l = ["children", "" + a]) : so.hasOwnProperty(i) && a != null && i === "onScroll" && _e("scroll", r);
          }
          switch (n) {
            case "input":
              Vo(r), Oc(r, o, !0);
              break;
            case "textarea":
              Vo(r), Hc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Ri);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Pd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[gn] = t, e[xo] = r, qp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = xs(n, r), n) {
              case "dialog":
                _e("cancel", e), _e("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                _e("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < Jl.length; l++) _e(Jl[l], e);
                l = r;
                break;
              case "source":
                _e("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                _e(
                  "error",
                  e
                ), _e("load", e), l = r;
                break;
              case "details":
                _e("toggle", e), l = r;
                break;
              case "input":
                Ac(e, r), l = ps(e, r), _e("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = Re({}, r, { value: void 0 }), _e("invalid", e);
                break;
              case "textarea":
                jc(e, r), l = vs(e, r), _e("invalid", e);
                break;
              default:
                l = r;
            }
            ys(n, l), a = l;
            for (o in a) if (a.hasOwnProperty(o)) {
              var s = a[o];
              o === "style" ? Nd(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && bd(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && uo(e, s) : typeof s == "number" && uo(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (so.hasOwnProperty(o) ? s != null && o === "onScroll" && _e("scroll", e) : s != null && yu(e, o, s, i));
            }
            switch (n) {
              case "input":
                Vo(e), Oc(e, r, !1);
                break;
              case "textarea":
                Vo(e), Hc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + pr(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? pl(e, !!r.multiple, o, !1) : r.defaultValue != null && pl(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Ri);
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
      if (e && t.stateNode != null) th(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(L(166));
        if (n = Fr(ko.current), Fr(kn.current), ei(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[gn] = t, (o = r.nodeValue !== n) && (e = Ot, e !== null)) switch (e.tag) {
            case 3:
              qo(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && qo(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[gn] = t, t.stateNode = r;
      }
      return ct(t), null;
    case 13:
      if (Me(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (be && At !== null && t.mode & 1 && !(t.flags & 128)) xp(), El(), t.flags |= 98560, o = !1;
        else if (o = ei(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(L(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(L(317));
            o[gn] = t;
          } else El(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ct(t), o = !1;
        } else an !== null && (qs(an), an = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Le.current & 1 ? qe === 0 && (qe = 3) : ec())), t.updateQueue !== null && (t.flags |= 4), ct(t), null);
    case 4:
      return Cl(), Vs(e, t), e === null && go(t.stateNode.containerInfo), ct(t), null;
    case 10:
      return Ru(t.type._context), ct(t), null;
    case 17:
      return Ft(t.type) && Ai(), ct(t), null;
    case 19:
      if (Me(Le), o = t.memoizedState, o === null) return ct(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Ul(o, !1);
      else {
        if (qe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Vi(e), i !== null) {
            for (t.flags |= 128, Ul(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Ee(Le, Le.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && Ve() > Ml && (t.flags |= 128, r = !0, Ul(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Vi(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ul(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !be) return ct(t), null;
        } else 2 * Ve() - o.renderingStartTime > Ml && n !== 1073741824 && (t.flags |= 128, r = !0, Ul(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ve(), t.sibling = null, n = Le.current, Ee(Le, r ? n & 1 | 2 : n & 1), t) : (ct(t), null);
    case 22:
    case 23:
      return qu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Dt & 1073741824 && (ct(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ct(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(L(156, t.tag));
}
function yv(e, t) {
  switch (zu(t), t.tag) {
    case 1:
      return Ft(t.type) && Ai(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Cl(), Me(bt), Me(ht), Ku(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Hu(t), null;
    case 13:
      if (Me(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(L(340));
        El();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return Me(Le), null;
    case 4:
      return Cl(), null;
    case 10:
      return Ru(t.type._context), null;
    case 22:
    case 23:
      return qu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ri = !1, dt = !1, xv = typeof WeakSet == "function" ? WeakSet : Set, O = null;
function cl(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    Ke(e, t, r);
  }
  else n.current = null;
}
function $s(e, t, n) {
  try {
    n();
  } catch (r) {
    Ke(e, t, r);
  }
}
var Ff = !1;
function wv(e, t) {
  if (Ps = Li, e = ip(), Fu(e)) {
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
        var i = 0, a = -1, s = -1, u = 0, p = 0, c = e, f = null;
        t: for (; ; ) {
          for (var h; c !== n || l !== 0 && c.nodeType !== 3 || (a = i + l), c !== o || r !== 0 && c.nodeType !== 3 || (s = i + r), c.nodeType === 3 && (i += c.nodeValue.length), (h = c.firstChild) !== null; )
            f = c, c = h;
          for (; ; ) {
            if (c === e) break t;
            if (f === n && ++u === l && (a = i), f === o && ++p === r && (s = i), (h = c.nextSibling) !== null) break;
            c = f, f = c.parentNode;
          }
          c = h;
        }
        n = a === -1 || s === -1 ? null : { start: a, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (bs = { focusedElem: e, selectionRange: n }, Li = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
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
            var m = g.memoizedProps, x = g.memoizedState, v = t.stateNode, d = v.getSnapshotBeforeUpdate(t.elementType === t.type ? m : ln(t.type, m), x);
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
  return g = Ff, Ff = !1, g;
}
function lo(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && $s(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function ha(e, t) {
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
function Qs(e) {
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
function nh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, nh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[gn], delete t[xo], delete t[zs], delete t[nv], delete t[rv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function rh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Nf(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || rh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ys(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ri));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ys(e, t, n), e = e.sibling; e !== null; ) Ys(e, t, n), e = e.sibling;
}
function Gs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Gs(e, t, n), e = e.sibling; e !== null; ) Gs(e, t, n), e = e.sibling;
}
var lt = null, on = !1;
function Yn(e, t, n) {
  for (n = n.child; n !== null; ) lh(e, t, n), n = n.sibling;
}
function lh(e, t, n) {
  if (wn && typeof wn.onCommitFiberUnmount == "function") try {
    wn.onCommitFiberUnmount(ia, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      dt || cl(n, t);
    case 6:
      var r = lt, l = on;
      lt = null, Yn(e, t, n), lt = r, on = l, lt !== null && (on ? (e = lt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : lt.removeChild(n.stateNode));
      break;
    case 18:
      lt !== null && (on ? (e = lt, n = n.stateNode, e.nodeType === 8 ? Qa(e.parentNode, n) : e.nodeType === 1 && Qa(e, n), ho(e)) : Qa(lt, n.stateNode));
      break;
    case 4:
      r = lt, l = on, lt = n.stateNode.containerInfo, on = !0, Yn(e, t, n), lt = r, on = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && $s(n, t, i), l = l.next;
        } while (l !== r);
      }
      Yn(e, t, n);
      break;
    case 1:
      if (!dt && (cl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (a) {
        Ke(n, t, a);
      }
      Yn(e, t, n);
      break;
    case 21:
      Yn(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (dt = (r = dt) || n.memoizedState !== null, Yn(e, t, n), dt = r) : Yn(e, t, n);
      break;
    default:
      Yn(e, t, n);
  }
}
function zf(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new xv()), t.forEach(function(r) {
      var l = Pv.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function rn(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, a = i;
      e: for (; a !== null; ) {
        switch (a.tag) {
          case 5:
            lt = a.stateNode, on = !1;
            break e;
          case 3:
            lt = a.stateNode.containerInfo, on = !0;
            break e;
          case 4:
            lt = a.stateNode.containerInfo, on = !0;
            break e;
        }
        a = a.return;
      }
      if (lt === null) throw Error(L(160));
      lh(o, i, l), lt = null, on = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (u) {
      Ke(l, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) oh(t, e), t = t.sibling;
}
function oh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (rn(t, e), hn(e), r & 4) {
        try {
          lo(3, e, e.return), ha(3, e);
        } catch (m) {
          Ke(e, e.return, m);
        }
        try {
          lo(5, e, e.return);
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      break;
    case 1:
      rn(t, e), hn(e), r & 512 && n !== null && cl(n, n.return);
      break;
    case 5:
      if (rn(t, e), hn(e), r & 512 && n !== null && cl(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          uo(l, "");
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, a = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          a === "input" && o.type === "radio" && o.name != null && Md(l, o), xs(a, i);
          var u = xs(a, o);
          for (i = 0; i < s.length; i += 2) {
            var p = s[i], c = s[i + 1];
            p === "style" ? Nd(l, c) : p === "dangerouslySetInnerHTML" ? bd(l, c) : p === "children" ? uo(l, c) : yu(l, p, c, u);
          }
          switch (a) {
            case "input":
              hs(l, o);
              break;
            case "textarea":
              Id(l, o);
              break;
            case "select":
              var f = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var h = o.value;
              h != null ? pl(l, !!o.multiple, h, !1) : f !== !!o.multiple && (o.defaultValue != null ? pl(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : pl(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[xo] = o;
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      break;
    case 6:
      if (rn(t, e), hn(e), r & 4) {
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
      if (rn(t, e), hn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        ho(t.containerInfo);
      } catch (m) {
        Ke(e, e.return, m);
      }
      break;
    case 4:
      rn(t, e), hn(e);
      break;
    case 13:
      rn(t, e), hn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (Ju = Ve())), r & 4 && zf(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (u = dt) || p, rn(t, e), dt = u) : rn(t, e), hn(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !p && e.mode & 1) for (O = e, p = e.child; p !== null; ) {
          for (c = O = p; O !== null; ) {
            switch (f = O, h = f.child, f.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                lo(4, f, f.return);
                break;
              case 1:
                cl(f, f.return);
                var g = f.stateNode;
                if (typeof g.componentWillUnmount == "function") {
                  r = f, n = f.return;
                  try {
                    t = r, g.props = t.memoizedProps, g.state = t.memoizedState, g.componentWillUnmount();
                  } catch (m) {
                    Ke(r, n, m);
                  }
                }
                break;
              case 5:
                cl(f, f.return);
                break;
              case 22:
                if (f.memoizedState !== null) {
                  Df(c);
                  continue;
                }
            }
            h !== null ? (h.return = f, O = h) : Df(c);
          }
          p = p.sibling;
        }
        e: for (p = null, c = e; ; ) {
          if (c.tag === 5) {
            if (p === null) {
              p = c;
              try {
                l = c.stateNode, u ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = c.stateNode, s = c.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, a.style.display = Fd("display", i));
              } catch (m) {
                Ke(e, e.return, m);
              }
            }
          } else if (c.tag === 6) {
            if (p === null) try {
              c.stateNode.nodeValue = u ? "" : c.memoizedProps;
            } catch (m) {
              Ke(e, e.return, m);
            }
          } else if ((c.tag !== 22 && c.tag !== 23 || c.memoizedState === null || c === e) && c.child !== null) {
            c.child.return = c, c = c.child;
            continue;
          }
          if (c === e) break e;
          for (; c.sibling === null; ) {
            if (c.return === null || c.return === e) break e;
            p === c && (p = null), c = c.return;
          }
          p === c && (p = null), c.sibling.return = c.return, c = c.sibling;
        }
      }
      break;
    case 19:
      rn(t, e), hn(e), r & 4 && zf(e);
      break;
    case 21:
      break;
    default:
      rn(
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
          if (rh(n)) {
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
          r.flags & 32 && (uo(l, ""), r.flags &= -33);
          var o = Nf(e);
          Gs(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, a = Nf(e);
          Ys(e, a, i);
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
function kv(e, t, n) {
  O = e, ih(e);
}
function ih(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || ri;
      if (!i) {
        var a = l.alternate, s = a !== null && a.memoizedState !== null || dt;
        a = ri;
        var u = dt;
        if (ri = i, (dt = s) && !u) for (O = l; O !== null; ) i = O, s = i.child, i.tag === 22 && i.memoizedState !== null ? Bf(l) : s !== null ? (s.return = i, O = s) : Bf(l);
        for (; o !== null; ) O = o, ih(o), o = o.sibling;
        O = l, ri = a, dt = u;
      }
      Lf(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, O = o) : Lf(e);
  }
}
function Lf(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            dt || ha(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : ln(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && yf(t, o, r);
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
              yf(t, i, n);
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
                  var c = p.dehydrated;
                  c !== null && ho(c);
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
        dt || t.flags & 512 && Qs(t);
      } catch (f) {
        Ke(t, t.return, f);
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
function Df(e) {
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
function Bf(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ha(4, t);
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
            Qs(t);
          } catch (s) {
            Ke(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Qs(t);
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
var Sv = Math.ceil, Yi = Hn.ReactCurrentDispatcher, Gu = Hn.ReactCurrentOwner, Zt = Hn.ReactCurrentBatchConfig, me = 0, tt = null, Xe = null, ot = 0, Dt = 0, fl = yr(0), qe = 0, Co = null, jr = 0, ma = 0, Xu = 0, oo = null, Mt = null, Ju = 0, Ml = 1 / 0, En = null, Gi = !1, Xs = null, cr = null, li = !1, rr = null, Xi = 0, io = 0, Js = null, wi = -1, ki = 0;
function kt() {
  return me & 6 ? Ve() : wi !== -1 ? wi : wi = Ve();
}
function fr(e) {
  return e.mode & 1 ? me & 2 && ot !== 0 ? ot & -ot : ov.transition !== null ? (ki === 0 && (ki = Wd()), ki) : (e = ye, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Jd(e.type)), e) : 1;
}
function cn(e, t, n, r) {
  if (50 < io) throw io = 0, Js = null, Error(L(185));
  Lo(e, n, r), (!(me & 2) || e !== tt) && (e === tt && (!(me & 2) && (ma |= n), qe === 4 && tr(e, ot)), Nt(e, r), n === 1 && me === 0 && !(t.mode & 1) && (Ml = Ve() + 500, fa && xr()));
}
function Nt(e, t) {
  var n = e.callbackNode;
  om(e, t);
  var r = zi(e, e === tt ? ot : 0);
  if (r === 0) n !== null && Wc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Wc(n), t === 1) e.tag === 0 ? lv(Rf.bind(null, e)) : vp(Rf.bind(null, e)), ev(function() {
      !(me & 6) && xr();
    }), n = null;
    else {
      switch (Vd(r)) {
        case 1:
          n = Eu;
          break;
        case 4:
          n = Kd;
          break;
        case 16:
          n = Ni;
          break;
        case 536870912:
          n = Ud;
          break;
        default:
          n = Ni;
      }
      n = hh(n, ah.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ah(e, t) {
  if (wi = -1, ki = 0, me & 6) throw Error(L(327));
  var n = e.callbackNode;
  if (yl() && e.callbackNode !== n) return null;
  var r = zi(e, e === tt ? ot : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ji(e, r);
  else {
    t = r;
    var l = me;
    me |= 2;
    var o = uh();
    (tt !== e || ot !== t) && (En = null, Ml = Ve() + 500, zr(e, t));
    do
      try {
        Cv();
        break;
      } catch (a) {
        sh(e, a);
      }
    while (!0);
    Bu(), Yi.current = o, me = l, Xe !== null ? t = 0 : (tt = null, ot = 0, t = qe);
  }
  if (t !== 0) {
    if (t === 2 && (l = Ts(e), l !== 0 && (r = l, t = Zs(e, l))), t === 1) throw n = Co, zr(e, 0), tr(e, r), Nt(e, Ve()), n;
    if (t === 6) tr(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Ev(l) && (t = Ji(e, r), t === 2 && (o = Ts(e), o !== 0 && (r = o, t = Zs(e, o))), t === 1)) throw n = Co, zr(e, 0), tr(e, r), Nt(e, Ve()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(L(345));
        case 2:
          _r(e, Mt, En);
          break;
        case 3:
          if (tr(e, r), (r & 130023424) === r && (t = Ju + 500 - Ve(), 10 < t)) {
            if (zi(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              kt(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Ns(_r.bind(null, e, Mt, En), t);
            break;
          }
          _r(e, Mt, En);
          break;
        case 4:
          if (tr(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - un(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = Ve() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Sv(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ns(_r.bind(null, e, Mt, En), r);
            break;
          }
          _r(e, Mt, En);
          break;
        case 5:
          _r(e, Mt, En);
          break;
        default:
          throw Error(L(329));
      }
    }
  }
  return Nt(e, Ve()), e.callbackNode === n ? ah.bind(null, e) : null;
}
function Zs(e, t) {
  var n = oo;
  return e.current.memoizedState.isDehydrated && (zr(e, t).flags |= 256), e = Ji(e, t), e !== 2 && (t = Mt, Mt = n, t !== null && qs(t)), e;
}
function qs(e) {
  Mt === null ? Mt = e : Mt.push.apply(Mt, e);
}
function Ev(e) {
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
function tr(e, t) {
  for (t &= ~Xu, t &= ~ma, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - un(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Rf(e) {
  if (me & 6) throw Error(L(327));
  yl();
  var t = zi(e, 0);
  if (!(t & 1)) return Nt(e, Ve()), null;
  var n = Ji(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ts(e);
    r !== 0 && (t = r, n = Zs(e, r));
  }
  if (n === 1) throw n = Co, zr(e, 0), tr(e, t), Nt(e, Ve()), n;
  if (n === 6) throw Error(L(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, _r(e, Mt, En), Nt(e, Ve()), null;
}
function Zu(e, t) {
  var n = me;
  me |= 1;
  try {
    return e(t);
  } finally {
    me = n, me === 0 && (Ml = Ve() + 500, fa && xr());
  }
}
function Hr(e) {
  rr !== null && rr.tag === 0 && !(me & 6) && yl();
  var t = me;
  me |= 1;
  var n = Zt.transition, r = ye;
  try {
    if (Zt.transition = null, ye = 1, e) return e();
  } finally {
    ye = r, Zt.transition = n, me = t, !(me & 6) && xr();
  }
}
function qu() {
  Dt = fl.current, Me(fl);
}
function zr(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, qm(n)), Xe !== null) for (n = Xe.return; n !== null; ) {
    var r = n;
    switch (zu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Ai();
        break;
      case 3:
        Cl(), Me(bt), Me(ht), Ku();
        break;
      case 5:
        Hu(r);
        break;
      case 4:
        Cl();
        break;
      case 13:
        Me(Le);
        break;
      case 19:
        Me(Le);
        break;
      case 10:
        Ru(r.type._context);
        break;
      case 22:
      case 23:
        qu();
    }
    n = n.return;
  }
  if (tt = e, Xe = e = dr(e.current, null), ot = Dt = t, qe = 0, Co = null, Xu = ma = jr = 0, Mt = oo = null, br !== null) {
    for (t = 0; t < br.length; t++) if (n = br[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    br = null;
  }
  return e;
}
function sh(e, t) {
  do {
    var n = Xe;
    try {
      if (Bu(), gi.current = Qi, $i) {
        for (var r = Be.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        $i = !1;
      }
      if (Or = 0, et = Ze = Be = null, ro = !1, So = 0, Gu.current = null, n === null || n.return === null) {
        qe = 1, Co = t, Xe = null;
        break;
      }
      e: {
        var o = e, i = n.return, a = n, s = t;
        if (t = ot, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, p = a, c = p.tag;
          if (!(p.mode & 1) && (c === 0 || c === 11 || c === 15)) {
            var f = p.alternate;
            f ? (p.updateQueue = f.updateQueue, p.memoizedState = f.memoizedState, p.lanes = f.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var h = Tf(i);
          if (h !== null) {
            h.flags &= -257, Cf(h, i, a, o, t), h.mode & 1 && Ef(o, u, t), t = h, s = u;
            var g = t.updateQueue;
            if (g === null) {
              var m = /* @__PURE__ */ new Set();
              m.add(s), t.updateQueue = m;
            } else g.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Ef(o, u, t), ec();
              break e;
            }
            s = Error(L(426));
          }
        } else if (be && a.mode & 1) {
          var x = Tf(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), Cf(x, i, a, o, t), Lu(_l(s, a));
            break e;
          }
        }
        o = s = _l(s, a), qe !== 4 && (qe = 2), oo === null ? oo = [o] : oo.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var v = Vp(o, s, t);
              gf(o, v);
              break e;
            case 1:
              a = s;
              var d = o.type, y = o.stateNode;
              if (!(o.flags & 128) && (typeof d.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (cr === null || !cr.has(y)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var w = $p(o, a, t);
                gf(o, w);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      fh(n);
    } catch (C) {
      t = C, Xe === n && n !== null && (Xe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function uh() {
  var e = Yi.current;
  return Yi.current = Qi, e === null ? Qi : e;
}
function ec() {
  (qe === 0 || qe === 3 || qe === 2) && (qe = 4), tt === null || !(jr & 268435455) && !(ma & 268435455) || tr(tt, ot);
}
function Ji(e, t) {
  var n = me;
  me |= 2;
  var r = uh();
  (tt !== e || ot !== t) && (En = null, zr(e, t));
  do
    try {
      Tv();
      break;
    } catch (l) {
      sh(e, l);
    }
  while (!0);
  if (Bu(), me = n, Yi.current = r, Xe !== null) throw Error(L(261));
  return tt = null, ot = 0, qe;
}
function Tv() {
  for (; Xe !== null; ) ch(Xe);
}
function Cv() {
  for (; Xe !== null && !X0(); ) ch(Xe);
}
function ch(e) {
  var t = ph(e.alternate, e, Dt);
  e.memoizedProps = e.pendingProps, t === null ? fh(e) : Xe = t, Gu.current = null;
}
function fh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = yv(n, t), n !== null) {
        n.flags &= 32767, Xe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        qe = 6, Xe = null;
        return;
      }
    } else if (n = gv(n, t, Dt), n !== null) {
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
function _r(e, t, n) {
  var r = ye, l = Zt.transition;
  try {
    Zt.transition = null, ye = 1, _v(e, t, n, r);
  } finally {
    Zt.transition = l, ye = r;
  }
  return null;
}
function _v(e, t, n, r) {
  do
    yl();
  while (rr !== null);
  if (me & 6) throw Error(L(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(L(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (im(e, o), e === tt && (Xe = tt = null, ot = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || li || (li = !0, hh(Ni, function() {
    return yl(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Zt.transition, Zt.transition = null;
    var i = ye;
    ye = 1;
    var a = me;
    me |= 4, Gu.current = null, wv(e, n), oh(n, e), $m(bs), Li = !!Ps, bs = Ps = null, e.current = n, kv(n), J0(), me = a, ye = i, Zt.transition = o;
  } else e.current = n;
  if (li && (li = !1, rr = e, Xi = l), o = e.pendingLanes, o === 0 && (cr = null), em(n.stateNode), Nt(e, Ve()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Gi) throw Gi = !1, e = Xs, Xs = null, e;
  return Xi & 1 && e.tag !== 0 && yl(), o = e.pendingLanes, o & 1 ? e === Js ? io++ : (io = 0, Js = e) : io = 0, xr(), null;
}
function yl() {
  if (rr !== null) {
    var e = Vd(Xi), t = Zt.transition, n = ye;
    try {
      if (Zt.transition = null, ye = 16 > e ? 16 : e, rr === null) var r = !1;
      else {
        if (e = rr, rr = null, Xi = 0, me & 6) throw Error(L(331));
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
                      lo(8, p, o);
                  }
                  var c = p.child;
                  if (c !== null) c.return = p, O = c;
                  else for (; O !== null; ) {
                    p = O;
                    var f = p.sibling, h = p.return;
                    if (nh(p), p === u) {
                      O = null;
                      break;
                    }
                    if (f !== null) {
                      f.return = h, O = f;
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
                lo(9, o, o.return);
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
                  ha(9, a);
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
        if (me = l, xr(), wn && typeof wn.onPostCommitFiberRoot == "function") try {
          wn.onPostCommitFiberRoot(ia, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      ye = n, Zt.transition = t;
    }
  }
  return !1;
}
function Af(e, t, n) {
  t = _l(n, t), t = Vp(e, t, 1), e = ur(e, t, 1), t = kt(), e !== null && (Lo(e, 1, t), Nt(e, t));
}
function Ke(e, t, n) {
  if (e.tag === 3) Af(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Af(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (cr === null || !cr.has(r))) {
        e = _l(n, e), e = $p(t, e, 1), t = ur(t, e, 1), e = kt(), t !== null && (Lo(t, 1, e), Nt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Mv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = kt(), e.pingedLanes |= e.suspendedLanes & n, tt === e && (ot & n) === n && (qe === 4 || qe === 3 && (ot & 130023424) === ot && 500 > Ve() - Ju ? zr(e, 0) : Xu |= n), Nt(e, t);
}
function dh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Yo, Yo <<= 1, !(Yo & 130023424) && (Yo = 4194304)) : t = 1);
  var n = kt();
  e = An(e, t), e !== null && (Lo(e, t, n), Nt(e, n));
}
function Iv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), dh(e, n);
}
function Pv(e, t) {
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
  r !== null && r.delete(t), dh(e, n);
}
var ph;
ph = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || bt.current) Pt = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pt = !1, vv(e, t, n);
    Pt = !!(e.flags & 131072);
  }
  else Pt = !1, be && t.flags & 1048576 && gp(t, Hi, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      xi(e, t), e = t.pendingProps;
      var l = Sl(t, ht.current);
      gl(t, n), l = Wu(null, t, r, e, l, n);
      var o = Vu();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ft(r) ? (o = !0, Oi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ou(t), l.updater = pa, t.stateNode = l, l._reactInternals = t, Os(t, r, e, n), t = Ks(null, t, r, !0, o, n)) : (t.tag = 0, be && o && Nu(t), xt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (xi(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Fv(r), e = ln(r, e), l) {
          case 0:
            t = Hs(null, t, r, e, n);
            break e;
          case 1:
            t = If(null, t, r, e, n);
            break e;
          case 11:
            t = _f(null, t, r, e, n);
            break e;
          case 14:
            t = Mf(null, t, r, ln(r.type, e), n);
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
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), Hs(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), If(e, t, r, l, n);
    case 3:
      e: {
        if (Xp(t), e === null) throw Error(L(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, Ep(e, t), Wi(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = _l(Error(L(423)), t), t = Pf(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = _l(Error(L(424)), t), t = Pf(e, t, r, n, l);
          break e;
        } else for (At = sr(t.stateNode.containerInfo.firstChild), Ot = t, be = !0, an = null, n = kp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (El(), r === l) {
            t = On(e, t, n);
            break e;
          }
          xt(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Tp(t), e === null && Bs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Fs(r, l) ? i = null : o !== null && Fs(r, o) && (t.flags |= 32), Gp(e, t), xt(e, t, i, n), t.child;
    case 6:
      return e === null && Bs(t), null;
    case 13:
      return Jp(e, t, n);
    case 4:
      return ju(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Tl(t, null, r, n) : xt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), _f(e, t, r, l, n);
    case 7:
      return xt(e, t, t.pendingProps, n), t.child;
    case 8:
      return xt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return xt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Ee(Ki, r._currentValue), r._currentValue = i, o !== null) if (fn(o.value, i)) {
          if (o.children === l.children && !bt.current) {
            t = On(e, t, n);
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
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Rs(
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
            i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), Rs(i, n, t), i = o.sibling;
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
      return l = t.type, r = t.pendingProps.children, gl(t, n), l = qt(l), r = r(l), t.flags |= 1, xt(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = ln(r, t.pendingProps), l = ln(r.type, l), Mf(e, t, r, l, n);
    case 15:
      return Qp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ln(r, l), xi(e, t), t.tag = 1, Ft(r) ? (e = !0, Oi(t)) : e = !1, gl(t, n), Wp(t, r, l), Os(t, r, l, n), Ks(null, t, r, !0, e, n);
    case 19:
      return Zp(e, t, n);
    case 22:
      return Yp(e, t, n);
  }
  throw Error(L(156, t.tag));
};
function hh(e, t) {
  return Hd(e, t);
}
function bv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Xt(e, t, n, r) {
  return new bv(e, t, n, r);
}
function tc(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Fv(e) {
  if (typeof e == "function") return tc(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === wu) return 11;
    if (e === ku) return 14;
  }
  return 2;
}
function dr(e, t) {
  var n = e.alternate;
  return n === null ? (n = Xt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Si(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") tc(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case tl:
      return Lr(n.children, l, o, t);
    case xu:
      i = 8, l |= 8;
      break;
    case us:
      return e = Xt(12, n, t, l | 2), e.elementType = us, e.lanes = o, e;
    case cs:
      return e = Xt(13, n, t, l), e.elementType = cs, e.lanes = o, e;
    case fs:
      return e = Xt(19, n, t, l), e.elementType = fs, e.lanes = o, e;
    case Td:
      return va(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Sd:
          i = 10;
          break e;
        case Ed:
          i = 9;
          break e;
        case wu:
          i = 11;
          break e;
        case ku:
          i = 14;
          break e;
        case Jn:
          i = 16, r = null;
          break e;
      }
      throw Error(L(130, e == null ? e : typeof e, ""));
  }
  return t = Xt(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Lr(e, t, n, r) {
  return e = Xt(7, e, r, t), e.lanes = n, e;
}
function va(e, t, n, r) {
  return e = Xt(22, e, r, t), e.elementType = Td, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function ts(e, t, n) {
  return e = Xt(6, e, null, t), e.lanes = n, e;
}
function ns(e, t, n) {
  return t = Xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Nv(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ba(0), this.expirationTimes = Ba(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ba(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function nc(e, t, n, r, l, o, i, a, s) {
  return e = new Nv(e, t, n, a, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Xt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ou(o), e;
}
function zv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: el, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function mh(e) {
  if (!e) return hr;
  e = e._reactInternals;
  e: {
    if (Vr(e) !== e || e.tag !== 1) throw Error(L(170));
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
    if (Ft(n)) return mp(e, n, t);
  }
  return t;
}
function vh(e, t, n, r, l, o, i, a, s) {
  return e = nc(n, r, !0, e, l, o, i, a, s), e.context = mh(null), n = e.current, r = kt(), l = fr(n), o = Fn(r, l), o.callback = t ?? null, ur(n, o, l), e.current.lanes = l, Lo(e, l, r), Nt(e, r), e;
}
function ga(e, t, n, r) {
  var l = t.current, o = kt(), i = fr(l);
  return n = mh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Fn(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ur(l, t, i), e !== null && (cn(e, l, i, o), vi(e, l, i)), i;
}
function Zi(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Of(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function rc(e, t) {
  Of(e, t), (e = e.alternate) && Of(e, t);
}
function Lv() {
  return null;
}
var gh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function lc(e) {
  this._internalRoot = e;
}
ya.prototype.render = lc.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(L(409));
  ga(e, t, null, null);
};
ya.prototype.unmount = lc.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Hr(function() {
      ga(null, e, null, null);
    }), t[Rn] = null;
  }
};
function ya(e) {
  this._internalRoot = e;
}
ya.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Yd();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < er.length && t !== 0 && t < er[n].priority; n++) ;
    er.splice(n, 0, e), n === 0 && Xd(e);
  }
};
function oc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function xa(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function jf() {
}
function Dv(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = Zi(i);
        o.call(u);
      };
    }
    var i = vh(t, r, e, 0, null, !1, !1, "", jf);
    return e._reactRootContainer = i, e[Rn] = i.current, go(e.nodeType === 8 ? e.parentNode : e), Hr(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function() {
      var u = Zi(s);
      a.call(u);
    };
  }
  var s = nc(e, 0, !1, null, null, !1, !1, "", jf);
  return e._reactRootContainer = s, e[Rn] = s.current, go(e.nodeType === 8 ? e.parentNode : e), Hr(function() {
    ga(t, s, n, r);
  }), s;
}
function wa(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var a = l;
      l = function() {
        var s = Zi(i);
        a.call(s);
      };
    }
    ga(t, i, e, l);
  } else i = Dv(n, t, e, l, r);
  return Zi(i);
}
$d = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Xl(t.pendingLanes);
        n !== 0 && (Tu(t, n | 1), Nt(t, Ve()), !(me & 6) && (Ml = Ve() + 500, xr()));
      }
      break;
    case 13:
      Hr(function() {
        var r = An(e, 1);
        if (r !== null) {
          var l = kt();
          cn(r, e, 1, l);
        }
      }), rc(e, 1);
  }
};
Cu = function(e) {
  if (e.tag === 13) {
    var t = An(e, 134217728);
    if (t !== null) {
      var n = kt();
      cn(t, e, 134217728, n);
    }
    rc(e, 134217728);
  }
};
Qd = function(e) {
  if (e.tag === 13) {
    var t = fr(e), n = An(e, t);
    if (n !== null) {
      var r = kt();
      cn(n, e, t, r);
    }
    rc(e, t);
  }
};
Yd = function() {
  return ye;
};
Gd = function(e, t) {
  var n = ye;
  try {
    return ye = e, t();
  } finally {
    ye = n;
  }
};
ks = function(e, t, n) {
  switch (t) {
    case "input":
      if (hs(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = ca(r);
            if (!l) throw Error(L(90));
            _d(r), hs(r, l);
          }
        }
      }
      break;
    case "textarea":
      Id(e, n);
      break;
    case "select":
      t = n.value, t != null && pl(e, !!n.multiple, t, !1);
  }
};
Dd = Zu;
Bd = Hr;
var Bv = { usingClientEntryPoint: !1, Events: [Bo, ol, ca, zd, Ld, Zu] }, Wl = { findFiberByHostInstance: Pr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Rv = { bundleType: Wl.bundleType, version: Wl.version, rendererPackageName: Wl.rendererPackageName, rendererConfig: Wl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Hn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Od(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Wl.findFiberByHostInstance || Lv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var oi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!oi.isDisabled && oi.supportsFiber) try {
    ia = oi.inject(Rv), wn = oi;
  } catch {
  }
}
Ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Bv;
Ut.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!oc(t)) throw Error(L(200));
  return zv(e, t, null, n);
};
Ut.createRoot = function(e, t) {
  if (!oc(e)) throw Error(L(299));
  var n = !1, r = "", l = gh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = nc(e, 1, !1, null, null, n, !1, r, l), e[Rn] = t.current, go(e.nodeType === 8 ? e.parentNode : e), new lc(t);
};
Ut.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(L(188)) : (e = Object.keys(e).join(","), Error(L(268, e)));
  return e = Od(t), e = e === null ? null : e.stateNode, e;
};
Ut.flushSync = function(e) {
  return Hr(e);
};
Ut.hydrate = function(e, t, n) {
  if (!xa(t)) throw Error(L(200));
  return wa(null, e, t, !0, n);
};
Ut.hydrateRoot = function(e, t, n) {
  if (!oc(e)) throw Error(L(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = gh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = vh(t, null, e, 1, n ?? null, l, !1, o, i), e[Rn] = t.current, go(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new ya(t);
};
Ut.render = function(e, t, n) {
  if (!xa(t)) throw Error(L(200));
  return wa(null, e, t, !1, n);
};
Ut.unmountComponentAtNode = function(e) {
  if (!xa(e)) throw Error(L(40));
  return e._reactRootContainer ? (Hr(function() {
    wa(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Rn] = null;
    });
  }), !0) : !1;
};
Ut.unstable_batchedUpdates = Zu;
Ut.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!xa(n)) throw Error(L(200));
  if (e == null || e._reactInternals === void 0) throw Error(L(38));
  return wa(e, t, n, !1, r);
};
Ut.version = "18.3.1-next-f1338f8080-20240426";
function yh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yh);
    } catch (e) {
      console.error(e);
    }
}
yh(), yd.exports = Ut;
var Av = yd.exports, xh, Hf = Av;
xh = Hf.createRoot, Hf.hydrateRoot;
var ka = "https://qt.gtimg.cn/q=", rs = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Ov = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", Ao = "b2884a393a59ad64002292a3e90d46a5", wh = {}, se = {}, Dr = localStorage.getItem("show5dVolume") !== "false", ic = "priceAlerts";
function $r() {
  try {
    var e = JSON.parse(localStorage.getItem(ic) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function ac(e) {
  if (localStorage.setItem(ic, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  _c();
}
function jv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: Un(),
    groups: Nn,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: $r()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
  n.href = URL.createObjectURL(t), n.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", n.click(), setTimeout(function() {
    URL.revokeObjectURL(n.href);
  }, 1e3);
  var r = document.getElementById("backupStatus");
  r && (r.textContent = "已导出 " + e.list.length + " 只自选股", r.style.color = "#12b76a");
}
function Hv(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        _o = l.list.slice(), Array.isArray(l.groups) && (Nn = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(ic, JSON.stringify(l.alerts)), Ie = null, localStorage.removeItem("wlCurrentGroup");
        var o = Yr(["watchlistSet"]);
        o && Promise.resolve(o.call(vr.api, {
          symbols: _o.map(function(i) {
            return { symbol: i };
          }),
          groups: Nn.map(function(i, a) {
            return { id: Dl(i.name) || "imp" + a, name: i.name };
          })
        })).then(function() {
          return Gr();
        }), Cc(), r && (r.textContent = "已导入 " + l.list.length + " 只自选股" + (o ? "" : "(宿主未开放写入, 仅本次会话生效)"), r.style.color = "#12b76a");
      } catch (i) {
        r && (r.textContent = "导入失败: " + (i.message || i), r.style.color = "#f04438");
      }
      e.value = "";
    }, n.readAsText(t);
  }
}
function sc() {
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
function uc() {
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
  return u ? r >= 540 && r <= 720 || r >= 780 && r <= 970 : e ? r >= 555 && r <= 690 || r >= 780 && r <= 900 : r >= 480 && r <= 975;
}
var Kv = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Qr(e) {
  return e ? Kv.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function wr(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Qr(e) : !0;
}
function cc(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Sa(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function mr(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Ea(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var n = JSON.parse(t);
    return n ? n.data : null;
  } catch {
    return null;
  }
}
var ao = [
  { id: "sh000001", code: "000001.SH", name: "上证指数", shortName: "上证指数", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sh000680", code: "000680.SH", name: "科创综指", shortName: "科创综指", altId: "sh000688", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sz399006", code: "399006.SZ", name: "创业板指", shortName: "创指", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "gzN225", code: "N225", name: "日经225", shortName: "日经225", emSecid: "100.N225", price: 0, change_pct: 0, last_close: 0, type: "global" },
  { id: "gzKS11", code: "KS11", name: "韩国首尔综合", shortName: "韩国综合", altId: "gzKOSPI", emSecid: "100.KS11", price: 0, change_pct: 0, last_close: 0, type: "global" }
];
function kr(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, n = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return n || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function Kn(e) {
  var t = e.getBoundingClientRect(), n = window.devicePixelRatio || 1, r = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, l = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(r * n), e.height = Math.round(l * n);
  var o = e.getContext("2d");
  return o.resetTransform && o.resetTransform(), o.scale(n, n), { ctx: o, w: r, h: l, dpr: n };
}
var Uv = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], _o = Uv.slice(), zl = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function Un() {
  return _o;
}
function Wv(e) {
  _o = e.slice();
}
function xl(e) {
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
function fc(e, t) {
  var n = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function Ll(e, t) {
  var n = String(e).split("."), r = n[0], l = n[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + r : "hk" + r : l === "US" ? "us" + r : l === "BJ" ? "bj" + r : l === "SH" ? "sh" + r : l === "SZ" ? "sz" + r : e;
}
function Ta(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var a = l.startsWith("us"), s = l.startsWith("hk") || l.startsWith("r_hk") || !a && i.length === 5, u = a ? i.split(".")[0] + ".US" : i + (s ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        a && (wh[u] = i);
        var p = +o[3] || 0, c = +o[4] || 0, f = p > 0 && c > 0 ? +(p - c).toFixed(3) : +o[31] || 0, h = p > 0 && c > 0 ? +((p - c) / c * 100).toFixed(2) : +o[32] || 0, g = parseFloat(o[45]) || 0, m = parseFloat(o[44]) || 0;
        g === 0 && (g = m);
        var x = +o[37] || 0, v = s || a ? x / 1e4 : x, d = +o[38] || 0, y = m || g;
        d === 0 && v > 0 && y > 0 && (d = +(v / (y * 100)).toFixed(2)), t.push({
          _fc: u,
          symbol: i,
          name: o[1],
          price: p,
          last_close: c,
          open: +o[5] || 0,
          change_amt: f,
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
function kh(e) {
  for (var t = [], n = 0; n < e.length; n += 50)
    t.push(e.slice(n, n + 50).map(function(r) {
      return Ll(r, !0);
    }).join(","));
  return Promise.all(t.map(function(r) {
    return fetch(ka + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(l) {
      return l.arrayBuffer();
    }).then(function(l) {
      try {
        return new TextDecoder("gbk").decode(l);
      } catch {
        return new TextDecoder("utf-8").decode(l);
      }
    }).then(Ta);
  })).then(function(r) {
    return [].concat.apply([], r);
  });
}
function Sh() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(ka + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
    ao.forEach(function(o) {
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
    }), eu();
  }).catch(function() {
    eu();
  });
}
function eu() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    ao.forEach(function(n) {
      var r = n.change_pct > 0 ? "up" : n.change_pct < 0 ? "down" : "flat", l = n.change_pct > 0 ? "+" : "", o = n.code === "000001.SH" && n.price ? n.price.toFixed(2) : "", i = n.change_pct != null && !isNaN(n.change_pct) ? l + n.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + r + `" onclick="openIndexModal('` + n.code + `')" title="` + n.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + n.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + n.code + "', '" + n.name + `')" style="cursor:pointer">` + n.shortName + '</span><span class="ib-val">' + o + '</span><span class="ib-pct" title="' + n.name + ' · 点击查看分时图">' + i + "</span></div>";
    }), e.innerHTML = t;
  }
}
function Vv(e) {
  for (var t = null, n = 0; n < ao.length; n++)
    if (ao[n].code === e) {
      t = ao[n];
      break;
    }
  t && Ca(t.code, t.name, t.last_close || 0);
}
function Wn() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("moneyflow.api") || localStorage.getItem("wl.proxyBase");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var Kf = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function Oo(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= Kf.length) {
      r(null);
      return;
    }
    var i = Kf[l++], a = !1, s = null, u = document.createElement("script");
    u.id = t, u.referrerPolicy = "no-referrer";
    function p() {
      if (a) return !0;
      a = !0, clearTimeout(s);
      var c = document.getElementById(t);
      return c && c.remove(), delete window[t], !1;
    }
    s = setTimeout(function() {
      p() || o();
    }, n || 4e3), window[t] = function(c) {
      p() || r(c);
    }, u.onerror = function() {
      p() || o();
    }, u.src = i + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(u);
  }
  o();
}
function tu(e, t) {
  if (!e || e.code !== 0) return null;
  for (var n = (e.data || {})[t] || {}, r = (n.data || {}).data || [], l = [], o = [], i = [], a = [], s = 0, u = 0; u < r.length; u++) {
    var p = r[u].split(" ");
    if (!(p.length < 4)) {
      a.push(p[0]), l.push(+p[1]);
      var c = +p[2] || 0, f = +p[3] || 0;
      i.push(c), o.push(Math.max(0, f - s)), s = f;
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
function dc(e, t) {
  var n = se[e];
  if (n && n.prices && n.prices.length > 0 && n.priceTs && (!zt(e) || Date.now() - n.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(n);
  if (e === "N225" || e === "KS11") {
    let s = function(c) {
      if (!c || !c.data || !c.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var f = c.data.trends, h = [], g = [], m = [], x = [], v = +c.data.preClose || 0, d = 0; d < f.length; d++) {
        var y = f[d].split(","), w = (y[0].split(" ")[1] || "").replace(":", "");
        x.push(w), h.push(parseFloat(y[2]) || 0), g.push(parseFloat(y[6]) || 0), m.push(parseFloat(y[5]) || 0);
      }
      var C = { prices: h, amounts: g, cumVols: m, rawTimes: x, last_close: v, turnover_pct: 0 };
      return se[e] = Object.assign({}, C, { priceTs: Date.now() }), C;
    }, u = function() {
      var c = "/api/qt/stock/trends2/get?secid=" + r + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + Ao;
      return new Promise(function(f) {
        Oo(c, "cb_idx_trends_" + Date.now(), 4e3, function(h) {
          f(s(h));
        });
      });
    }, p = function() {
      var c = Wn();
      return fetch(c + "/em/trends?secid=" + r + "&ndays=1", { cache: "no-cache" }).then(function(f) {
        return f.json();
      }).then(function(f) {
        return f && f.data && f.data.trends && f.data.trends.length ? s({ data: f.data }) : $v(r).then(function(h) {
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
    return fetch(rs + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      for (var f = c && c.code === 0 && c.data ? c.data[l] || {} : {}, h = (f.data || {}).data || [], g = [], m = [], x = [], v = [], d = 0, y = 0; y < h.length; y++) {
        var w = h[y].split(" ");
        if (!(w.length < 4)) {
          v.push(w[0]), g.push(+w[1]);
          var C = +w[2] || 0, S = +w[3] || 0;
          x.push(C), m.push(Math.max(0, S - d)), d = S;
        }
      }
      if (g.length) {
        var T = (f.qt || {})[l] || [], _ = { prices: g, amounts: m, cumVols: x, rawTimes: v, last_close: T.length > 4 && +T[4] || 0, turnover_pct: 0 };
        return se[e] = Object.assign({}, _, { priceTs: Date.now() }), _;
      }
      return p();
    }).catch(function() {
      return p();
    });
  }
  var o = Ll(e, !1);
  function i() {
    return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function a(s) {
    return se[e] || (se[e] = {}), Object.assign(se[e], s, { priceTs: Date.now() }), s;
  }
  return fetch(rs + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(s) {
    return s.json();
  }).then(function(s) {
    var u = tu(s, o);
    return u && u.prices.length ? a(u) : o === "sh000680" ? fetch(rs + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      var c = tu(p, "sh000688");
      return c && c.prices.length ? (c.turnover_pct = 0, a(c)) : i();
    }) : i();
  });
}
function Eh(e, t) {
  if (!zt(e) && se[e] && se[e].day5Trends) {
    t(se[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = Ll(e, !1);
  fetch(Ov + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
    return o.json();
  }).then(function(o) {
    if (!o || o.code !== 0 || !o.data || !o.data[l])
      throw new Error("tx empty");
    var i = o.data[l], a = i.data, s = [];
    if (Array.isArray(a) ? a.forEach(function(c) {
      if (c) {
        var f = (c.date || "").replace(/[^\d]/g, "");
        s.push({ dateKey: f, itemObj: c });
      }
    }) : a && typeof a == "object" && Object.keys(a).forEach(function(c) {
      var f = a[c] || {}, h = (f.date || c || "").replace(/[^\d]/g, "");
      s.push({ dateKey: h, itemObj: f });
    }), !s.length) throw new Error("no dayList");
    s.sort(function(c, f) {
      return c.dateKey.localeCompare(f.dateKey);
    });
    var u = [];
    if (s.forEach(function(c) {
      for (var f = c.itemObj || {}, h = f.data || [], g = c.dateKey, m = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, x = 0, v = 0, d = 0; d < h.length; d++) {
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
    se[e] || (se[e] = {}), se[e].day5Trends = p, mr("trends5d_" + e, p), t(p);
  }).catch(function() {
    if (r) {
      t(se[e] && se[e].day5Trends || null);
      return;
    }
    Th(e, t);
  });
}
function Th(e, t) {
  var n = Ea("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", a = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, s = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = Wn(), p = "/api/qt/stock/trends2/get?secid=" + a + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + Ao;
  fetch(u + "/em/trends?secid=" + a + "&ndays=5", { cache: "no-cache" }).then(function(c) {
    return c.json();
  }).then(function(c) {
    if (!c || !c.data || !c.data.trends) throw new Error("proxy empty");
    se[e] || (se[e] = {}), se[e].day5Trends = c.data, mr("trends5d_" + e, c.data), t(c.data);
  }).catch(function() {
    Oo(p, s, 9e3, function(c) {
      if (!c || !c.data || !c.data.trends) {
        t(n || null);
        return;
      }
      se[e] || (se[e] = {}), se[e].day5Trends = c.data, mr("trends5d_" + e, c.data), t(c.data);
    });
  });
}
var wt = "";
function pc(e, t) {
  if (wr(e)) {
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
  Ch(e, t);
}
function Ch(e, t) {
  var n = Ea("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Ao, p = Wn();
  fetch(p + "/em/fflow?secid=" + a + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(f) {
      return { ok: c.ok, d: f };
    });
  }).then(function(c) {
    var f = c.d && c.d.rows || [];
    if (!f.length) {
      wt = wt || "东财数据不可用", t(n && n.length > 0 ? n : []);
      return;
    }
    for (var h = [], g = 0; g < f.length; g++) {
      var m = String(f[g].date || ""), x = m.split(" ")[1] || m;
      h.push({
        time: x.replace(":", ""),
        timeFull: x,
        mIdx: ta(x, "cn"),
        main: parseFloat(f[g].main) || 0,
        small: parseFloat(f[g].small) || 0,
        mid: parseFloat(f[g].medium) || 0,
        large: parseFloat(f[g].large) || 0,
        sup: parseFloat(f[g].super) || 0
      });
    }
    wt = "", se[e] || (se[e] = {}), se[e].fundFlow = h, se[e].flowTs = Date.now(), mr("fflow_" + e, h), t(h);
  }).catch(function() {
    Oo(u, s, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        wt = wt || "东财数据不可用", t(n && n.length > 0 ? n : []);
        return;
      }
      wt = "";
      for (var f = [], h = c.data.klines, g = 0; g < h.length; g++) {
        var m = h[g].split(",");
        if (!(m.length < 6)) {
          var x = m[0].split(" ")[1] || m[0];
          f.push({
            time: x.replace(":", ""),
            timeFull: x,
            mIdx: ta(x, "cn"),
            main: parseFloat(m[1]) || 0,
            small: parseFloat(m[2]) || 0,
            mid: parseFloat(m[3]) || 0,
            large: parseFloat(m[4]) || 0,
            super: parseFloat(m[5]) || 0
          });
        }
      }
      se[e] || (se[e] = {}), se[e].fundFlow = f, se[e].flowTs = Date.now(), mr("fflow_" + e, f), t(f);
    });
  });
}
function _h(e, t) {
  if (wr(e)) {
    t(null);
    return;
  }
  Mh(e, t);
}
function Mh(e, t) {
  var n = Ea("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Ao, p = Wn();
  fetch(p + "/em/fflow?secid=" + a + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(f) {
      return { ok: c.ok, d: f };
    });
  }).then(function(c) {
    var f = c.d && c.d.rows || [];
    if (!f.length) {
      t(n || null);
      return;
    }
    for (var h = {}, g = 0; g < f.length; g++) {
      var m = String(f[g].date || "").trim();
      if (m) {
        var x = {
          main: parseFloat(f[g].main) || 0,
          small: parseFloat(f[g].small) || 0,
          mid: parseFloat(f[g].medium) || 0,
          large: parseFloat(f[g].large) || 0,
          super: parseFloat(f[g].super) || 0
        };
        h[m] = x, h[m.replace(/-/g, "")] = x;
      }
    }
    mr("dfflow_" + e, h), t(h);
  }).catch(function() {
    Oo(u, s, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        t(n || null);
        return;
      }
      for (var f = {}, h = 0; h < c.data.klines.length; h++) {
        var g = c.data.klines[h].split(",");
        if (!(g.length < 6)) {
          var m = g[0].trim(), x = {
            main: parseFloat(g[1]) || 0,
            small: parseFloat(g[2]) || 0,
            mid: parseFloat(g[3]) || 0,
            large: parseFloat(g[4]) || 0,
            super: parseFloat(g[5]) || 0
          };
          f[m] = x, f[m.replace(/-/g, "")] = x;
        }
      }
      mr("dfflow_" + e, f), t(f);
    });
  });
}
function Ih(e, t, n) {
  return hc(e, t, n || "1");
}
function hc(e, t, n) {
  t = t || "101", n = n || "1";
  var r = "cb_emskline_" + Date.now() + "_" + Math.floor(Math.random() * 1e3);
  function l(a) {
    for (var s = a && a.data && a.data.klines || [], u = [], p = 0; p < s.length; p++) {
      var c = s[p].split(",");
      if (!(c.length < 7)) {
        var f = +c[1], h = +c[2], g = +c[3], m = +c[4];
        !(f > 0) || !(h > 0) || !(g > 0) || !(m > 0) || g < m || u.push({ date: c[0].trim(), open: f, close: h, high: g, low: m, vol: +c[5] || 0, amt: +c[6] || 0 });
      }
    }
    return u;
  }
  function o(a) {
    if (a.length < 60) return !1;
    var s = (new Date(a[a.length - 1].date) - new Date(a[0].date)) / 864e5;
    return a.length >= s * 0.55;
  }
  var i = Wn();
  return fetch(i + "/em/kline?secid=" + e + "&klt=" + t + "&fqt=" + n + "&lmt=500", { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    var s = a && a.rows || [];
    if (s.length && o(s)) return s;
    throw new Error("proxy rows insufficient");
  }).catch(function() {
    return new Promise(function(a) {
      var s = 0, u = ["https://push2his.eastmoney.com", "https://push2test.eastmoney.com", "https://push2delay.eastmoney.com"], p = null;
      function c() {
        if (s >= u.length) {
          p ? a(p) : viaProxy();
          return;
        }
        var f = u[s++], h = !1, g = null, m = document.createElement("script");
        m.id = r, m.referrerPolicy = "no-referrer";
        function x() {
          if (h) return !0;
          h = !0, clearTimeout(g);
          var v = document.getElementById(r);
          return v && v.remove(), delete window[r], !1;
        }
        g = setTimeout(function() {
          x() || c();
        }, 5e3), window[r] = function(v) {
          if (!x()) {
            var d = l(v);
            o(d) ? (a(d), x()) : (d.length && (!p || d.length > p.length) && (p = d), c());
          }
        }, m.onerror = function() {
          x() || c();
        }, m.src = f + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + n + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + Ao + "&cb=" + r + "&_=" + Date.now(), Tr(m);
      }
      c();
    });
  });
}
function $v(e) {
  var t = e === "100.N225" ? "^N225" : e === "100.KS11" ? "^KS11" : null;
  if (!t) return Promise.resolve(null);
  var n = Wn();
  return fetch(n + "/yahoo/kline?symbol=" + encodeURIComponent(t) + "&range=1d&interval=1m", { cache: "no-cache" }).then(function(r) {
    return r.json();
  }).then(function(r) {
    return r && r.rows && r.rows.length >= 2 ? { rows: r.rows, preClose: r.preClose || 0 } : null;
  }).catch(function() {
    return null;
  });
}
function Ph(e) {
  var t = Wn();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(n) {
    return n.json();
  }).then(function(n) {
    for (var r = n && n.rows || [], l = [], o = 0; o < r.length; o++) {
      var i = r[o].split(",");
      if (!(i.length < 7)) {
        var a = +i[1], s = +i[2], u = +i[3], p = +i[4];
        !(a > 0) || !(s > 0) || !(u > 0) || !(p > 0) || u < p || l.push({ date: i[0].trim(), open: a, close: s, high: u, low: p, vol: +i[5] || 0, amt: +i[6] || 0 });
      }
    }
    return l;
  }).catch(function() {
    return [];
  });
}
function jo(e, t) {
  t = t || "day";
  var n = Ll(e, !1), r = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), o = Qr(e);
  if (o && (e === "N225" || e === "KS11") && (n = "gz" + e), l) {
    var i = wh[e];
    return i ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + i + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.json();
    }).then(function(f) {
      if (!f || f.code !== 0) return [];
      var h = (f.data || {})["us" + i] || {}, g = h[t] || h["qfq" + t] || [];
      return g.map(function(m) {
        var x = +m[1], v = +m[2], d = +m[3], y = +m[4], w = +m[5] || 0, C = (x + v + d + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : w * C;
        return { date: m[0], open: x, close: v, high: d, low: y, vol: w, amt: T };
      });
    }).catch(function() {
      return [];
    }) : fetch(ka + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.text();
    }).then(function(f) {
      return Ta(f), jo(e, t);
    }).catch(function() {
      return [];
    });
  }
  function a() {
    var f = e === "N225" || e === "KS11", h = f ? "100." + e : r ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = o ? Ih(h, "101").then(function(m) {
      return m && m.length ? m : Ph(h);
    }) : hc(h, "101", "1");
    return f ? g.then(function(m) {
      var x = Wn();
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
  function s(f) {
    if (!f || f.code !== 0) return [];
    var h = (f.data || {})[n] || {}, g = h["qfq" + t] || h["hk" + t] || h[t] || [];
    return g.map(function(m) {
      var x = +m[1], v = +m[2], d = +m[3], y = +m[4], w = +m[5] || 0, C = (x + v + d + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : w * (r ? 1 : 100) * C;
      return { date: m[0], open: x, close: v, high: d, low: y, vol: w, amt: T };
    });
  }
  var u = r ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], p = 0;
  function c() {
    if (p >= u.length) return a();
    var f = u[p++] + n + "," + t + ",,,500,qfq&_=" + Date.now(), h = typeof AbortController < "u" ? new AbortController() : null, g = h ? setTimeout(function() {
      try {
        h.abort();
      } catch {
      }
    }, 6e3) : null;
    return fetch(f, { cache: "no-cache", signal: h ? h.signal : void 0 }).then(function(m) {
      return m.json();
    }).then(function(m) {
      g && clearTimeout(g);
      var x = s(m);
      return x.length >= 250 ? x : x.length ? a().then(function(v) {
        return v && v.length > x.length ? v : x;
      }) : c();
    }).catch(function() {
      return g && clearTimeout(g), c();
    });
  }
  return c();
}
var Uf = {};
function bh(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = ru[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = Uf[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : jo(t._fc).then(function(i) {
        return i && i.length && (Uf[t._fc] = { ts: Date.now(), data: i }), i;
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
          var c = i[a - 21].close;
          c > 0 && (t.change_20d = +((s - c) / c * 100).toFixed(2));
        } else if (a >= 2) {
          var p = i[0].close;
          p > 0 && (t.change_20d = +((s - p) / p * 100).toFixed(2));
        }
        if (a >= 61) {
          var f = i[a - 61].close;
          f > 0 && (t.change_60d = +((s - f) / f * 100).toFixed(2));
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
var xe = [], Mo = "change_pct", In = !0, Br = [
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
], jn = {};
Br.forEach(function(e) {
  jn[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  jn[e] = !1;
});
function Qv() {
  In = !In, document.getElementById("sortDirBtn").textContent = In ? "↓ 降序" : "↑ 升序", dn();
}
function mc() {
  var e = "";
  Br.forEach(function(r) {
    var l = !!jn[r.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + r.k + `')">` + r.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var n = Br.filter(function(r) {
      return !!jn[r.k];
    }).length;
    t.innerHTML = "显示列(" + n + "/" + Br.length + ") ▾";
  }
}
function Yv(e) {
  jn[e] = !jn[e], mc(), dn();
}
function Gv(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", qi);
    }, 0) : document.removeEventListener("click", qi);
  }
}
function qi() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", qi);
}
function Fh(e, t) {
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
function Nh(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function zh() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return xe.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var a = t[Mo] || 0, s = n[Mo] || 0;
    return In ? s - a : a - s;
  });
}
function Lh() {
  var e = ["140px", "120px"];
  return Br.forEach(function(t) {
    jn[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function dn() {
  Ho();
  var e = Lh(), t = zh(), n = Ie ? Sr(Ie) : null;
  n && (t = t.filter(function(i) {
    return n.codes.indexOf(i._fc) >= 0;
  }));
  var r = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  r += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Br.forEach(function(i) {
    if (jn[i.k]) {
      if (i.k === "kthumb") {
        r += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var a = i.k === Mo ? '<span class="smark">' + (In ? "▼" : "▲") + "</span>" : "";
      r += `<div class="col-cell header-cell" onclick="doSort('` + i.k + `')"` + (i.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + i.l + a + "</div>";
    }
  }), r += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var l = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), o = !1;
  t.forEach(function(i) {
    var a = i._fc, s = l.indexOf(a) >= 0;
    !o && !s && t.filter(function(u) {
      return l.indexOf(u._fc) >= 0;
    }).length > 0 && (r += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', o = !0), r += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', r += `<div class="col-name" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (i.name || i.symbol) + fc(a, ".52em") + '</div><div class="scode">' + a + "</div></div>", r += `<div class="col-spark" onclick="openSparkModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + i.symbol + '"></canvas></div>', Br.forEach(function(u) {
      if (jn[u.k]) {
        if (u.k === "kthumb") {
          r += `<div class="col-cell" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + i.symbol + '"></canvas></div>';
          return;
        }
        var p = i[u.k], c = u.k === "change_5d", f = "col-cell " + (u.c || "") + " " + Nh(u.k, p) + (c ? " col-5d-btn" : "");
        r += '<div class="' + f + '"' + (c ? ` onclick="open5DayModal('` + a + "','" + (i.name || i.symbol) + `')"` : "") + ">" + Fh(p, u.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + a + `',event)" style="cursor:pointer;color:` + (s ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + a + "','" + zn(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var a = document.getElementById("sp_" + i.symbol);
    a && Rh(i._fc, a);
  }), t.forEach(function(i) {
    var a = document.getElementById("kt_" + i.symbol);
    a && yc(i._fc, a);
  });
}
function Xv(e) {
  e !== "kthumb" && (Mo === e ? In = !In : (Mo = e, In = !0), document.getElementById("sortDirBtn").textContent = In ? "↓ 降序" : "↑ 升序", dn());
}
var Nn = [], nu = {}, Ie = localStorage.getItem("wlCurrentGroup") || null;
Sr(Ie) || (Ie = null);
function Jv() {
  return Nn;
}
function Zv() {
}
function vc() {
  var e = {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function Dl(e) {
  return nu[e] || null;
}
function It(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function zn(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Sr(e) {
  if (e == null) return null;
  for (var t = 0; t < Nn.length; t++)
    if (Nn[t].name === e) return Nn[t];
  return null;
}
function Ho() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = Un(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (Ie === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    Nn.forEach(function(l) {
      r += '<span class="group-chip' + (Ie === l.name ? " on" : "") + `" onclick="selectGroup('` + zn(l.name) + `')">` + It(l.name) + " (" + n(l) + ")" + (Ie === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, gc();
  }
}
function gc() {
  var e = document.getElementById("tableWrap");
  if (e && Pe && !Pa()) {
    var t = Pe.getBoundingClientRect(), n = window.innerHeight;
    try {
      for (var r = Pe.parentElement; r && r !== document.documentElement; ) {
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
    var i = t.width && Pe.clientWidth ? t.width / Pe.clientWidth : 1;
    (!isFinite(i) || i <= 0) && (i = 1);
    var a = (n - t.top) / i - 2;
    a > 0 && Math.abs(Pe.clientHeight - a) > 2 && (Pe.style.minHeight = Math.ceil(a) + "px");
    var s = Math.max(200, Math.ceil((n - e.getBoundingClientRect().top) / i) - 2), u = parseFloat(e.style.height) || 0;
    Math.abs(u - s) > 1 && (e.style.height = s + "px");
  }
}
function Dh(e) {
  Ie = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), Ho(), dn();
}
function qv() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Sr(e)) {
      alert("分组「" + e + "」已存在"), Dh(e);
      return;
    }
    var t = Yr(["watchlistGroupCreate"]);
    if (!t) {
      alert(zl);
      return;
    }
    Promise.resolve(t.call(vr.api, e)).then(function() {
      return Gr();
    }).catch(function(n) {
      alert("创建失败: " + (n && n.message || n));
    });
  }
}
function eg() {
  if (!vc()) {
    alert(zl);
    return;
  }
  if (Ie) {
    var e = Ie, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Sr(t)) {
        alert("已存在同名分组");
        return;
      }
      var n = Yr(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(n.call(vr.api, Dl(e), t)).then(function() {
        return Ie = t, localStorage.setItem("wlCurrentGroup", t), Gr();
      }).catch(function(r) {
        alert("重命名失败: " + (r && r.message || r));
      });
    }
  }
}
function tg() {
  if (!vc()) {
    alert(zl);
    return;
  }
  if (Ie && confirm("删除分组「" + Ie + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Yr(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(vr.api, Dl(Ie))).then(function() {
      return Ie = null, localStorage.removeItem("wlCurrentGroup"), Gr();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function ng() {
  var e = Sr(Ie);
  if (e) {
    var t = Un(), n = {};
    xe.forEach(function(i) {
      n[i._fc] = i.name || i.symbol;
    });
    var r = t.filter(function(i) {
      return e.codes.indexOf(i) < 0;
    }), l = document.createElement("div");
    l.id = "batchAddOverlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var o = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    o += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + It(Ie) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', r.length ? (o += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', o += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', r.forEach(function(i) {
      var a = n[i] || i;
      o += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + i + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + It(a) + ' <span style="color:#8b93a5;font-size:10px">' + i + "</span></span></label>";
    }), o += "</div>", o += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : o += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', o += "</div>", l.innerHTML = o, Tr(l), l.onclick = function(i) {
      i.target === l && ea();
    };
  }
}
function ea() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function rg(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), Bh();
}
function Bh() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function lg() {
  var e = Sr(Ie);
  if (!e) {
    ea();
    return;
  }
  var t = Yr(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(zl);
    return;
  }
  var n = Dl(Ie), r = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && r.indexOf(l.value) < 0 && r.push(l.value);
  }), ea(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(vr.api, n, l) : t.call(vr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return Gr();
  });
}
Ho();
function Rh(e, t) {
  dc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && Ah(t, n.prices, n.last_close);
  }).catch(function() {
  });
}
function Ah(e, t, n) {
  for (var r = Kn(e), l = r.ctx, o = r.w, i = r.h, a = 1 / 0, s = -1 / 0, u = 0; u < t.length; u++)
    t[u] < a && (a = t[u]), t[u] > s && (s = t[u]);
  a === s && (a -= 0.01, s += 0.01);
  var p = t[t.length - 1], c = n > 0 ? n : t[0], f = p >= c ? "#f04438" : "#12b76a";
  l.beginPath(), l.strokeStyle = f, l.lineWidth = 1;
  for (var h = 2, g = (o - h * 2) / (t.length - 1), u = 0; u < t.length; u++) {
    var m = h + u * g, x = i - h - (t[u] - a) / (s - a) * (i - h * 2);
    u === 0 ? l.moveTo(m, x) : l.lineTo(m, x);
  }
  l.stroke();
  var v = h + (t.length - 1) * g, d = i - h - (p - a) / (s - a) * (i - h * 2);
  l.fillStyle = f, l.beginPath(), l.arc(v, d, 2, 0, Math.PI * 2), l.fill();
}
var ru = {}, rt = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, ii = {};
function og(e) {
  rt.list.push(e), lu();
}
function lu() {
  for (; rt.active < rt.max && rt.list.length; ) {
    var e = Date.now();
    if (e < rt.pauseUntil) {
      setTimeout(lu, rt.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, rt.last + rt.gap - e), n = rt.list.shift();
    rt.active++, rt.last = e + t, setTimeout(function() {
      n(function(r) {
        rt.active--, r === !1 ? rt.fails++ : rt.fails = 0, rt.fails >= 3 && (rt.pauseUntil = Date.now() + 45e3, rt.fails = 0), lu();
      });
    }, t);
  }
}
function yc(e, t, n) {
  var r = ru[e];
  if (r && Date.now() - r.ts < 216e5) {
    ou(t, r.bars);
    return;
  }
  ii[e] || (ii[e] = 1, og(function(l) {
    jo(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete ii[e];
      var a = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(a) || !i)) {
        var s = o.slice(-60);
        ru[e] = { ts: Date.now(), bars: s }, ou(a, s);
      }
    }).catch(function() {
      l(!1), delete ii[e];
      var o = n || 0;
      o < 3 && t && setTimeout(function() {
        yc(e, t, o + 1);
      }, [6e3, 18e3, 45e3][o]);
    });
  }));
}
function ou(e, t) {
  for (var n = Kn(e), r = n.ctx, l = n.w, o = n.h, i = 1 / 0, a = -1 / 0, s = 0; s < t.length; s++)
    t[s].low < i && (i = t[s].low), t[s].high > a && (a = t[s].high);
  i === a && (i -= 0.01, a += 0.01);
  for (var u = l / t.length, p = Math.max(1, u * 0.55), s = 0; s < t.length; s++) {
    var c = t[s], f = c.close >= c.open, h = u * s + u / 2, g = o - 1 - (c.high - i) / (a - i) * (o - 2), m = o - 1 - (c.low - i) / (a - i) * (o - 2), x = o - 1 - (c.open - i) / (a - i) * (o - 2), v = o - 1 - (c.close - i) / (a - i) * (o - 2), d = f ? "#f04438" : "#12b76a";
    r.strokeStyle = d, r.lineWidth = 1, r.beginPath(), r.moveTo(h, g), r.lineTo(h, m), r.stroke(), r.fillStyle = d, r.fillRect(h - p / 2, Math.min(x, v), p, Math.max(1, Math.abs(v - x)));
  }
}
var jt = [], Ht = [], ft = [], xc = [], he = [], Kr = 0, Xn = 0, De = "", Bt = null, We = -1, pe = [], gt = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function Ln(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function ig(e) {
  gt[e] = !gt[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = gt[e] ? "1" : "0.35", t.style.textDecoration = gt[e] ? "none" : "line-through"), pn(jt, Ht, We);
}
function Il(e) {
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
function ta(e, t) {
  if (!e) return -1;
  var n = e.replace(":", "");
  if (n.length < 4) return -1;
  var r = parseInt(n.substring(0, 2), 10) * 60 + parseInt(n.substring(2, 4), 10);
  return t === "hk" ? r <= 720 ? Math.max(0, Math.min(150, r - 570)) : Math.max(150, Math.min(330, 150 + (r - 780))) : t === "us" ? Math.max(0, Math.min(390, r - 570)) : t === "global" ? Math.max(0, Math.min(390, r - 480)) : r <= 690 ? Math.max(0, Math.min(120, r - 570)) : Math.max(120, Math.min(240, 120 + (r - 780)));
}
function na(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    Bt && (clearInterval(Bt), Bt = null);
    return;
  }
  if (!Pa()) {
    if (!e && !zt(De)) {
      Bt && (clearInterval(Bt), Bt = null);
      var n = document.getElementById("sparkModalUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    for (var r = null, l = 0; l < xe.length; l++)
      if (xe[l]._fc === De) {
        r = xe[l];
        break;
      }
    dc(De, 0).then(function(o) {
      if (o.prices && o.prices.length > 0) {
        jt = o.prices, Ht = o.amounts || [], ft = o.cumVols || [], xc = o.rawTimes || [], Xn = o.turnover_pct > 0 ? o.turnover_pct : r ? r.turnover_pct : 0, o.last_close > 0 && (Kr = o.last_close), pn(o.prices, Ht, We);
        var i = document.getElementById("sparkModalUpdateTime");
        i && (i.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(De) ? "" : "（已停止刷新）"));
      }
    }).catch(function() {
    }), wr(De) || pc(De, function(o) {
      o && o.length > 0 ? (pe = o, Il(We)) : wt = wt || "东财数据不可用", pn(jt, Ht, We);
    });
  }
}
function ag() {
  wt = "", pe = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), pn(jt, Ht, We), se[De] && (se[De].fundFlow = null, se[De].flowTs = 0), wr(De) || pc(De, function(t) {
    t && t.length > 0 && (pe = t, Il(We)), pn(jt, Ht, We);
  });
}
var iu = 400;
function Er(e) {
  e && (e.style.zIndex = ++iu, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++iu;
  })));
}
function Ca(e, t, n) {
  s0();
  var r = document.getElementById("etfHoldPop") ? { code: Po, name: Gh, lastClose: Kr } : null;
  De = e, Kr = n || 0, We = -1, jt = [], Ht = [], ft = [], xc = [], he = [], pe = [], r && Xh(r), Ia();
  var l = wr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Ic, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, Tr(o), o.onclick = function(f) {
      f.target === o && Oh();
    };
    var i = document.getElementById("sparkModalCanvas");
    i.addEventListener("mousemove", function(f) {
      jh(f, i);
    }), i.addEventListener("mouseleave", function() {
      We = -1, document.getElementById("sparkTooltip").style.display = "none", Il(-1), pn(jt, Ht, -1);
    });
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var a = document.getElementById("sparkModalName");
  cc(e) ? (a.style.cursor = "pointer", a.title = "点击查看成分股") : (a.style.cursor = "", a.title = "");
  var s = document.getElementById("sparkFlowLegends");
  s && (s.style.display = l ? "none" : "flex");
  var u = document.getElementById("sparkModalTurnoverBox");
  u && (u.style.display = Qr(e) ? "none" : "inline"), o.style.display = "flex", Er(o);
  var p = document.getElementById("sparkModalCanvas"), c = Kn(p);
  c.ctx.fillStyle = kr(p), c.ctx.fillRect(0, 0, c.w, c.h), na(!0), Bt && (clearInterval(Bt), Bt = null), zt(De) && (Bt = setInterval(function() {
    na(!1);
  }, 3e3));
}
function Oh() {
  Bt && (clearInterval(Bt), Bt = null), We = -1, Ia();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    Sc();
    var n = ra;
    ra = null, n && (Ca(n.code, n.name, n.lastClose), Ec(n.code, n.name));
  }
}
function jh(e, t) {
  var n = document.getElementById("sparkTooltip");
  if (!he.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    We !== -1 && (We = -1, n.style.display = "none", Il(-1), pn(jt, Ht, -1));
    return;
  }
  for (var s = 0, u = 1 / 0, p = 0; p < he.length; p++) {
    var c = Math.abs(he[p].x - l);
    c < u && (u = c, s = p);
  }
  var f = We;
  We = s;
  var h = he[s];
  n.style.display = "block";
  var g = h.x + 15;
  g > r.width - 220 && (g = h.x - 220);
  var m = o - 80;
  m < 10 && (m = 10), n.style.left = g + "px", n.style.top = m + "px";
  var x = h.rawTime ? h.rawTime.length >= 4 ? h.rawTime.substring(0, 2) + ":" + h.rawTime.substring(2, 4) : h.rawTime : "", v = h.v, d = Kr > 0 ? Kr : jt[0], y = d > 0 ? (v - d) / d * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = x, document.getElementById("sparkTooltipPrice").textContent = v.toFixed(2);
  var w = document.getElementById("sparkTooltipPct");
  w.textContent = (y >= 0 ? "+" : "") + y.toFixed(2) + "%", w.style.color = y >= 0 ? "#f04438" : "#12b76a";
  var C = document.getElementById("sparkTooltipExtraRow"), S = document.getElementById("sparkTooltipTurnover"), T = document.getElementById("sparkTooltipAmt"), _ = S ? S.parentElement : null, F = T ? T.parentElement : null;
  function I(M) {
    return M >= 1e8 ? (M / 1e8).toFixed(2) + "亿" : (M / 1e4).toFixed(0) + "万";
  }
  var k = Qr(De), P = "";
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
  if (!wr(De) && pe && pe.length > 0) {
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
  s !== f && (Il(s), pn(jt, Ht, s));
}
function pn(e, t, n) {
  jt = e, Ht = t || [];
  var r = document.getElementById("sparkModalCanvas");
  if (!r) return;
  var l = document.getElementById("sparkFlowRetry");
  l && (l.style.display = "none");
  var o = Kn(r), i = o.ctx, a = o.w, s = o.h;
  if (i.fillStyle = kr(r), i.fillRect(0, 0, a, s), !e || e.length < 1) return;
  var u = Kr > 0 ? Kr : e[0], p = 58, c = 65, f = 25, h = 35, g = a - p - c, m = s - f - h, x = wr(De), v = De.indexOf(".HK") >= 0, d = /\.US$/.test(De), y = De === "N225" || De === "KS11", w = y || d ? 390 : v ? 330 : 240;
  y && (x = !0);
  var C = (!ft.length || !ft.some(function(ie) {
    return ie > 0;
  })) && (!t.length || !t.some(function(ie) {
    return ie > 0;
  })), S, T, _, F, I;
  x && C ? (T = 0, F = 0, _ = 0, I = 0, S = m) : C ? (T = m * 0.78, _ = 0, I = 0, S = m - T - 8, F = f + S + 8) : x ? (T = 0, F = 0, S = m * 0.72, _ = m * 0.28, I = f + S + 4) : (S = m * 0.54, T = m * 0.24, F = f + S + 8, _ = m * 0.22 - 14, I = F + T + 6);
  for (var k = 0, P = 0, b = 0; b < e.length; b++) {
    var ue = e[b] - u;
    ue > k && (k = ue), ue < P && (P = ue);
  }
  var H = Math.max(k, -P) * 1.15;
  H < 1e-3 && (H = u * 5e-3 || 0.01);
  var N = u - H, te = u + H, z = f + S - (u - N) / (te - N) * S, M = ft.length > 0 ? ft[ft.length - 1] : 0, R = Xn > 0 ? Xn : 0.01, B = document.getElementById("sparkModalTurnoverVal");
  B && (B.textContent = Xn ? Xn.toFixed(2) + "%" : "0.00%");
  var U = document.getElementById("sparkModalPriceInfo");
  if (U && e.length > 0) {
    var fe = e[e.length - 1], Q = fe - u, Y = u > 0 ? Q / u * 100 : 0;
    U.innerHTML = '<span style="color:' + (Q >= 0 ? "#f04438" : "#12b76a") + '">' + fe.toFixed(2) + " (" + (Q >= 0 ? "+" : "") + Y.toFixed(2) + "%)</span>";
  }
  he = [];
  for (var ne = d ? "us" : y ? "global" : v ? "hk" : "cn", b = 0; b < e.length; b++) {
    var V = xc[b], ae = ta(V, ne);
    ae < 0 && (ae = e.length > 1 ? Math.round(b / (e.length - 1) * w) : b);
    var Fe = M > 0 && Xn > 0 ? ft[b] / M * Xn : 0, Te = p + ae / w * g, ve = f + S - (e[b] - N) / (te - N) * S, q = f + S - Fe / R * S * 0.85;
    he.push({ x: Te, y: ve, yTo: q, v: e[b], toPct: Fe, amt: t[b], rawTime: V, mIdx: ae });
  }
  i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1;
  for (var K = 0; K < 5; K++) {
    var J = f + K * S / 4;
    i.beginPath(), i.moveTo(p, J), i.lineTo(a - c, J), i.stroke();
  }
  if (he.length > 0) {
    var ge = f + S, we = e[e.length - 1], Ne = we > u ? "rgba(239,68,68,0.12)" : we < u ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    i.beginPath(), i.moveTo(he[0].x, he[0].y);
    for (var $ = 1; $ < he.length; $++)
      i.lineTo(he[$].x, he[$].y);
    i.lineTo(he[he.length - 1].x, ge), i.lineTo(he[0].x, ge), i.closePath(), i.fillStyle = Ne, i.fill();
  }
  i.strokeStyle = "rgba(255,255,255,.35)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(p, z), i.lineTo(a - c, z), i.stroke(), i.setLineDash([]);
  var ee = z;
  if (ee > f + S - 10 && (ee = f + S - 10), ee < f + 12 && (ee = f + 12), he.length > 1 && Xn > 0 && !Qr(De)) {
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
    if (i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1, i.strokeRect(p, F, g, T), i.strokeStyle = "rgba(255,255,255,.28)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(p, Oe), i.lineTo(a - c, Oe), i.stroke(), i.setLineDash([]), pe && pe.length > 0) {
      let ie = function(le, $t, _t, Xr) {
        i.strokeStyle = $t, i.lineWidth = _t, Xr ? i.setLineDash([5, 3]) : i.setLineDash([]), i.beginPath();
        for (var $n = !1, Sn = 0; Sn < pe.length; Sn++) {
          var nn = pe[Sn];
          if (!(nn.mIdx < 0)) {
            var Bl = p + nn.mIdx / w * g, Qe = $e(nn[le]);
            $n ? i.lineTo(Bl, Qe) : (i.moveTo(Bl, Qe), $n = !0);
          }
        }
        i.stroke(), i.setLineDash([]);
      };
      for (var Ue = 0, $ = 0; $ < pe.length; $++) {
        var ke = pe[$];
        gt.main && Math.abs(ke.main) > Ue && (Ue = Math.abs(ke.main)), gt.super && Math.abs(ke.super) > Ue && (Ue = Math.abs(ke.super)), gt.large && Math.abs(ke.large) > Ue && (Ue = Math.abs(ke.large)), gt.mid && Math.abs(ke.mid) > Ue && (Ue = Math.abs(ke.mid)), gt.small && Math.abs(ke.small) > Ue && (Ue = Math.abs(ke.small));
      }
      Ue < 1e4 && (Ue = 1e4), je = Ue * 1.15, gt.small && ie("small", "#12b76a", 1.2, !1), gt.mid && ie("mid", "#38bdf8", 1.2, !1), gt.large && ie("large", "#f97316", 1.6, !1), gt.super && ie("super", "#f04438", 1.8, !1), gt.main && ie("main", "#facc15", 2.8, !0), i.textAlign = "right", i.font = "10px sans-serif", i.fillStyle = "#f04438", i.fillText("+" + Ln(je).replace("+", ""), p - 2, F + 10), i.fillStyle = "#ffffff", i.fillText("0轴", p - 2, Oe + 3), i.fillStyle = "#12b76a", i.fillText("-" + Ln(je).replace("+", ""), p - 2, F + T - 2), i.textAlign = "left", i.fillStyle = "#f04438", i.fillText("净流入", a - c + 4, F + 10), i.fillStyle = "#8b93a3", i.fillText("0.00", a - c + 4, Oe + 3), i.fillStyle = "#12b76a", i.fillText("净流出", a - c + 4, F + T - 2);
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
      for (var Ce = Math.max(1, g / w * 0.75), b = 0; b < he.length; b++) {
        var Lt = he[b], Tt = nt ? nt[b] : Lt.amt, Je = Tt / He * _ * 0.88, mt = b === 0 ? u : e[b - 1];
        i.fillStyle = Lt.v >= mt ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", i.fillRect(Lt.x - Ce / 2, I + _ - Je, Ce, Je);
      }
      i.strokeStyle = "rgba(255,255,255,.15)", i.lineWidth = 1, i.beginPath(), i.moveTo(p, I - 3), i.lineTo(a - c, I - 3), i.stroke(), i.fillStyle = "#8b93a3", i.font = "9px sans-serif", i.textAlign = "right";
      for (var de = [[1, ie(He)], [0.5, ie(He / 2)], [0, "0"]], vt = 0; vt < de.length; vt++) {
        var Vt = I + _ - de[vt][0] * _ * 0.88;
        i.fillText(de[vt][1], p - 2, Vt + 3);
      }
      i.textAlign = "left";
    }
  }
  i.textAlign = "right", i.fillStyle = "#d1d5db", i.font = "11px sans-serif";
  for (var K = 0; K < 5; K++) {
    var oe = te - K * (te - N) / 4, J = f + K * S / 4;
    Math.abs(J - ee) < 16 || i.fillText(oe.toFixed(2), p - 2, J + 4);
  }
  i.textAlign = "left";
  for (var Se = u > 0 ? (te - u) / u * 100 : 0, st = u > 0 ? (N - u) / u * 100 : 0, K = 0; K < 5; K++) {
    var Ct = Se - K * (Se - st) / 4, J = f + K * S / 4;
    Math.abs(J - ee) < 18 || (i.fillStyle = Ct >= 0 ? "#f04438" : "#12b76a", i.fillText((Ct >= 0 ? "+" : "") + Ct.toFixed(2) + "%", a - c + 4, J + 4));
  }
  i.fillStyle = "#ffffff", i.font = "10px sans-serif", i.textAlign = "right", i.fillText("昨收", p - 2, ee - 8), i.fillText(u.toFixed(2), p - 2, ee + 4), i.textAlign = "left", i.fillText("0.00%", a - c + 4, ee + 3);
  var tn = _ > 0 ? I + _ : T > 0 ? F + T : f + S;
  i.fillStyle = "#d1d5db", i.font = "10px sans-serif", i.textAlign = "center";
  var Vn = d ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : y ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : v ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (Vn.forEach(function(ie) {
    var le = p + ie.m / w * g;
    i.strokeStyle = "rgba(255,255,255,.15)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(le, f), i.lineTo(le, tn), i.stroke(), i.setLineDash([]), i.fillText(ie.l, le, s - h + 14);
  }), n !== void 0 && n >= 0 && n < he.length) {
    var E = he[n];
    if (i.strokeStyle = "rgba(255,255,255,0.7)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(E.x, f), i.lineTo(E.x, tn), i.stroke(), i.beginPath(), i.moveTo(p, E.y), i.lineTo(a - c, E.y), i.stroke(), i.setLineDash([]), i.fillStyle = E.v >= u ? "#f04438" : "#12b76a", i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.stroke(), !x && T > 0 && pe && pe.length > 0) {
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
        var ze = $e(A.main);
        i.fillStyle = "#facc15", i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var sn = "", Io = null, Ge = [], Pn = -1, Rt = null, vn = 0, qn = 0, Vl = !1, Wf = 0, Vf = 0, Ye = [];
function sg() {
  Dr = !Dr, localStorage.setItem("show5dVolume", Dr ? "true" : "false"), wc(), xn(Pn);
}
function wc() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Dr ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Dr ? "#eab308" : "#8b93a3", e.style.borderColor = Dr ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function au(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    Rt && (clearInterval(Rt), Rt = null);
    return;
  }
  if (!e && !zt(sn)) {
    Rt && (clearInterval(Rt), Rt = null);
    var n = document.getElementById("modal5dUpdateTime");
    n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
    return;
  }
  Eh(sn, function(r) {
    var l = document.getElementById("modal5dCanvas"), o = Kn(l);
    if (!r || !r.trends || !r.trends.length) {
      Io || (o.ctx.fillStyle = kr(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#f04438", o.ctx.textAlign = "center", o.ctx.fillText("未能获取到5日分时数据", o.w / 2, o.h / 2));
      return;
    }
    Io = r, Hh(r), xn(-1);
    var i = document.getElementById("modal5dUpdateTime");
    i && (i.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(sn) ? "" : "（已停止刷新）"));
  });
}
function ug(e, t) {
  sn = e, Pn = -1, Io = null, Ge = [], qn = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Ic, n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, Tr(n), n.onclick = function(i) {
      i.target === n && Kh();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      Ei(i, r);
    }), r.addEventListener("mouseleave", function() {
      Pn = -1, document.getElementById("modal5dTooltip").style.display = "none", Io && xn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = i.clientX - a.left, u = 58, p = 65, c = a.width - u - p, f = Math.max(0, Math.min(1, (s - u) / c)), h = Ge.length, g = h - qn, m = Math.max(0, g - vn), x = m + f * Math.max(0, g - m - 1), v = i.deltaY > 0 ? 1 : -1, d = Math.ceil(vn * 0.15) || 20, y = Math.max(40, Math.min(h, vn + v * d)), w = x - f * Math.max(0, y - 1), C = w + y;
        w < 0 && (w = 0, C = y), C > h && (C = h, w = Math.max(0, h - y)), vn = y, qn = Math.max(0, Math.round(h - C)), xn(-1), Ei(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Ge || !Ge.length) && (Vl = !1, vn = Ge.length, qn = 0, Pn = -1, document.getElementById("modal5dTooltip").style.display = "none", xn(-1), Ei(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && (Vl = !0, r.style.cursor = "grabbing", Wf = i.clientX, Vf = qn);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!Vl || !Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = a.width - 58 - 65, u = s / vn, p = Math.round((i.clientX - Wf) / u);
        qn = Math.max(0, Math.min(Ge.length - vn, Vf + p)), xn(-1);
      }
    }), window.addEventListener("mouseup", function() {
      Vl && (Vl = !1, r.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, wc(), n.style.display = "flex", Er(n);
  var l = document.getElementById("modal5dCanvas"), o = Kn(l);
  o.ctx.fillStyle = kr(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#8b93a3", o.ctx.font = "14px sans-serif", o.ctx.textAlign = "center", o.ctx.fillText("正在拉取 5 日分时数据...", o.w / 2, o.h / 2), au(!0), Rt && (clearInterval(Rt), Rt = null), zt(sn) && (Rt = setInterval(function() {
    au(!1);
  }, 15e3));
}
function Hh(e) {
  var t = e.trends || [];
  if (t.length) {
    var n = {}, r = [];
    t.forEach(function(m) {
      var x = m.split(",")[0], v = x.split(" ")[0];
      n[v] || (n[v] = [], r.push(v)), n[v].push(m);
    });
    for (var l = t[t.length - 1].split(","), o = parseFloat(l[2]), i = t[0].split(","), a = parseFloat(i[1]) || parseFloat(i[2]), s = null, u = 0; u < xe.length; u++)
      if (xe[u]._fc === sn) {
        s = xe[u];
        break;
      }
    var p = a;
    s && typeof s.change_5d == "number" && s.change_5d !== 0 && (p = +(o / (1 + s.change_5d / 100)).toFixed(2));
    for (var c = {}, f = 0; f < r.length; f++) {
      var h = r[f];
      if (f === 0)
        c[h] = p > 0 ? p : a;
      else {
        var g = n[r[f - 1]];
        c[h] = parseFloat(g[g.length - 1].split(",")[2]);
      }
    }
    Ge = [], t.forEach(function(m) {
      var x = m.split(","), v = x[0].trim(), d = v.split(" "), y = d[0], w = d[1] || "", C = parseFloat(x[1]) || parseFloat(x[2]), S = parseFloat(x[2]), T = parseFloat(x[7]), _ = parseFloat(x[5]), F = parseFloat(x[6]) || 0, I = c[y] || S, k = I > 0 ? (S - I) / I * 100 : 0, P = Sa(F);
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
    }), vn = Ge.length, qn = 0;
  }
}
function Kh() {
  Rt && (clearInterval(Rt), Rt = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), Pn = -1;
}
function Ei(e, t) {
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
    var c = Math.abs(Ye[p].x - l);
    c < u && (u = c, s = p);
  }
  var f = Pn;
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
  d.textContent = (h.dayPct >= 0 ? "+" : "") + h.dayPct.toFixed(2) + "%", d.style.color = h.dayPct >= 0 ? "#f04438" : "#12b76a", s !== f && (document.getElementById("modal5dTipAvg").textContent = h.avg > 0 ? h.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = h.amtStr, xn(s));
}
function xn(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !Ge || !Ge.length)) {
    var n = Kn(t), r = n.ctx, l = n.w, o = n.h;
    r.fillStyle = kr(t), r.fillRect(0, 0, l, o);
    var i = Ge.length, a = i - qn, s = Math.max(0, a - vn), u = Ge.slice(s, a);
    if (u.length) {
      for (var p = Ge[i - 1].price, c = null, f = 0; f < xe.length; f++)
        if (xe[f]._fc === sn) {
          c = xe[f];
          break;
        }
      var h = Ge[0], g = h && h.open ? h.open : h ? h.price : 0, m = 0, x = g;
      c && typeof c.change_5d == "number" && c.change_5d !== 0 ? (m = c.change_5d, x = +(p / (1 + m / 100)).toFixed(2)) : g > 0 && (m = +((p - g) / g * 100).toFixed(2), x = g);
      var v = m >= 0 ? "#f04438" : "#12b76a", d = document.getElementById("modal5dPriceInfo");
      d && (d.innerHTML = '最新价：<b style="color:' + v + ';font-size:1.05em">' + p.toFixed(2) + "</b>");
      var y = document.getElementById("modal5dChange5d");
      y && (y.style.background = m >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", y.style.border = "1px solid " + (m >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), y.style.color = v, y.textContent = "5日涨跌幅：" + (m >= 0 ? "+" : "") + m.toFixed(2) + "%");
      var w = 58, C = 65, S = 30, T = 35, _ = l - w - C, F = o - S - T, I = Dr, k, P, b;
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
      for (var Fe = [], Te = [], ve = "", N = 0; N < Ye.length; N++) {
        var q = Ye[N];
        ve && q.datePart !== ve && (Te.length && Fe.push(Te), Te = []), Te.push(q), ve = q.datePart;
      }
      if (Te.length && Fe.push(Te), Ye.length > 0) {
        var K = S + k;
        r.fillStyle = m >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Fe.forEach(function(oe) {
          if (oe.length) {
            r.beginPath(), r.moveTo(oe[0].x, K), r.lineTo(oe[0].x, oe[0].y);
            for (var Se = 1; Se < oe.length; Se++)
              r.lineTo(oe[Se].x, oe[Se].y);
            r.lineTo(oe[oe.length - 1].x, K), r.closePath(), r.fill();
          }
        });
      }
      for (var J = [], ge = { dateStr: u[0].datePart, startX: Ye[0].x, endX: Ye[0].x }, N = 1; N < U; N++) {
        var we = u[N - 1].datePart, Ne = u[N].datePart;
        if (Ne !== we) {
          ge.endX = Ye[N - 1].x, J.push(ge);
          var $ = Ye[N].x;
          r.strokeStyle = "rgba(234,179,8,0.45)", r.lineWidth = 1, r.setLineDash([4, 4]), r.beginPath(), r.moveTo($, S), r.lineTo($, S + k + P), r.stroke(), r.setLineDash([]), ge = { dateStr: Ne, startX: $, endX: $ };
        } else
          ge.endX = Ye[N].x;
      }
      J.push(ge), r.font = "11px sans-serif", r.textAlign = "center", r.fillStyle = "#eab308", J.forEach(function(oe) {
        var Se = (oe.startX + oe.endX) / 2, st = oe.dateStr ? oe.dateStr.substring(5) : "";
        r.fillText(st, Se, S - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(w, B), r.lineTo(l - C, B), r.stroke(), r.setLineDash([]);
      var ee = B;
      if (ee > S + k - 10 && (ee = S + k - 10), ee < S + 12 && (ee = S + 12), r.strokeStyle = "#eab308", r.lineWidth = 1.2, Fe.forEach(function(oe) {
        if (oe.length) {
          r.beginPath(), r.moveTo(oe[0].x, oe[0].yAvg);
          for (var Se = 1; Se < oe.length; Se++)
            r.lineTo(oe[Se].x, oe[Se].yAvg);
          r.stroke();
        }
      }), r.strokeStyle = "#38bdf8", r.lineWidth = 1.5, Fe.forEach(function(oe) {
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
      var nt = sn.indexOf(".HK") >= 0, Ce = S + k + P;
      r.fillStyle = "#8b93a3", r.font = "10px sans-serif";
      var Lt = vn < Ge.length * 0.75;
      if (!Lt)
        J.forEach(function(oe) {
          var Se = oe.endX - oe.startX;
          if (!(Se < 35)) {
            var st = "09:30", Ct = nt ? "12:00/13:00" : "11:30/13:00", tn = nt ? "16:00" : "15:00";
            sn === "N225" ? (st = "08:00", Ct = "10:30/11:30", tn = "14:30") : sn === "KS11" ? (st = "08:00", Ct = "11:15", tn = "14:30") : /\.US$/.test(sn) && (st = "09:30", Ct = "12:30", tn = "16:00"), r.textAlign = "left", r.fillText(st, oe.startX + 2, Ce + 16), r.textAlign = "center", r.fillText(Ct, (oe.startX + oe.endX) / 2, Ce + 16), r.textAlign = "right", r.fillText(tn, oe.endX - 2, Ce + 16);
          }
        });
      else
        for (var Tt = 5, Je = 0; Je < Tt; Je++) {
          var mt = Math.round(Je / (Tt - 1) * (Ye.length - 1)), de = Ye[mt];
          if (de) {
            var vt = de.timePart || "";
            (Je === 0 || Je === Tt - 1 || mt > 0 && de.datePart !== Ye[mt - 1].datePart) && (vt = (de.datePart ? de.datePart.substring(5) + " " : "") + vt), r.textAlign = Je === 0 ? "left" : Je === Tt - 1 ? "right" : "center";
            var Vt = Je === 0 ? de.x + 2 : Je === Tt - 1 ? de.x - 2 : de.x;
            r.fillText(vt, Vt, Ce + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ye.length) {
        var q = Ye[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(q.x, S), r.lineTo(q.x, Ce), r.stroke(), r.beginPath(), r.moveTo(w, q.y), r.lineTo(l - C, q.y), r.stroke(), r.setLineDash([]), r.fillStyle = "#8b93a3", r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var Z = [], Pl = "", yt = 999, Cn = 0, bn = 0, lr = 0, Gn = !1, $f = 0, Qf = 0, Qt = !1, pt = -1;
function Ti(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function Uh(e, t, n, r) {
  if (s0(), Pl = e, yt = 999, Cn = 0, Gn = !1, Qt = !1, pt = -1, zg(e), bn = n || 0, lr = r || 0, !bn || !lr) {
    for (var l = 0; l < xe.length; l++)
      if (xe[l]._fc === e) {
        bn || (bn = xe[l].float_mcap_yi || 0), lr || (lr = xe[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Ic, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, Tr(o), o.onclick = function(u) {
      u.target === o && Wh();
    };
    var i = document.getElementById("klineConcepts");
    i.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var a = document.getElementById("klineModalCanvas");
    a.addEventListener("mousemove", function(u) {
      Gn || uu(u, a);
    }), a.addEventListener("mouseleave", function() {
      Gn || (pt = -1, document.getElementById("klineTooltip").style.display = "none", Jt(Z, -1));
    }), a.addEventListener("wheel", function(u) {
      if (u.preventDefault(), !(!Z || !Z.length)) {
        var p = yt, c = pt, f = c >= 0 && c < p ? (c + 0.5) / p : 1, h = Math.ceil(p * 0.12) || 3;
        if (yt = Math.max(15, Math.min(Z.length, p + (u.deltaY > 0 ? 1 : -1) * h)), yt !== p) {
          if (f < 1) {
            var g = Z.length - Cn - p + c;
            Cn = Math.round(Math.max(0, Math.min(Z.length - yt, Z.length - g - (1 - f) * yt - 0.5)));
          }
          Ti(yt), Gn ? Jt(Z, -1) : (pt = -1, uu(u, a));
        }
      }
    }, { passive: !1 }), a.addEventListener("dblclick", function(u) {
      u.preventDefault(), !(!Z || !Z.length) && (Cn = 0, yt = 999, pt = -1, Ti(999), Jt(Z, -1));
    }), a.addEventListener("mousedown", function(u) {
      u.button !== 0 || !Z || !Z.length || (u.preventDefault(), Gn = !0, a.style.cursor = "grabbing", pt = -1, $f = u.clientX, Qf = Cn, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(u) {
      if (!(!Gn || !Z || !Z.length)) {
        var p = a.getBoundingClientRect(), c = Tc(p.width), f = c / yt, h = Math.round((u.clientX - $f) / f);
        Cn = Math.max(0, Math.min(Z.length - yt, Qf + h)), Jt(Z, -1);
      }
    }), window.addEventListener("mouseup", function() {
      Gn && (Gn = !1, a.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var s = document.getElementById("klineFlowHeader");
  s && (s.style.display = "none"), o.style.display = "flex", Er(o), Ti(999), Vh(), _a(e);
}
function _a(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = kr(t), n.fillRect(0, 0, t.width, t.height);
  }
  Z = [], jo(e).then(function(r) {
    if (!r || !r.length) {
      Z = [];
      var l = document.getElementById("klineModal"), o = document.getElementById("klineModalCanvas");
      if (l && o && l.style.display === "flex") {
        var i = o.getContext("2d");
        i.clearRect(0, 0, o.width, o.height), i.fillStyle = "#1a2029", i.fillRect(0, 0, o.width, o.height), i.fillStyle = "#8b93a5", i.font = "13px sans-serif", i.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
      return;
    }
    Z = r, pt = -1;
    try {
      window._mfKlineLoadTs = Date.now();
    } catch {
    }
    yt >= 999 && (yt = Z.length), qh(e, bn), Jt(Z, -1), _h(e, function(a) {
      if (a && Object.keys(a).length > 0) {
        var s = !1;
        Z.forEach(function(u) {
          var p = u.date.trim(), c = a[p] || a[p.replace(/-/g, "")];
          c ? (u.mainFlow = c.main, u.superFlow = c.super, u.largeFlow = c.large, s = !0) : u.mainFlow = null;
        }), Qt = s, Jt(Z, pt >= 0 ? pt : -1);
      }
    });
  });
}
function Wh() {
  document.getElementById("klineModal").style.display = "none", a0();
}
function Vh(e) {
  var t = document.getElementById("klineIndustry"), n = document.getElementById("klineConcepts");
  t && (t.textContent = ""), n && (n.textContent = "");
}
function cg(e) {
}
function fg() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", Er(e);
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
function dg() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function pg() {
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
function hg() {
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
function $h() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return Pe.style.zoom ? (Pe.style.zoom = "", !0) : !1;
    var e = Pe && Pe.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, n = String(t);
    return Pe.style.zoom !== n ? (Pe.style.zoom = n, !0) : !1;
  } catch {
    return !1;
  }
}
function mg(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), $h() && dn();
}
var Qh = "themeMode";
function Ko() {
  return localStorage.getItem(Qh) || "dark";
}
function kc() {
  var e = Ko();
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
function Ma() {
  Pe && Pe.classList.toggle("theme-light", kc() === "light"), Ng();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[Ko()]);
}
function Yh(e) {
  localStorage.setItem(Qh, e), Ma();
}
function vg() {
  var e = ["dark", "light", "auto"];
  Yh(e[(e.indexOf(Ko()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      Ko() === "auto" && Ma();
    });
  } catch {
  }
function gg() {
  gc(), dn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && pn(jt, Ht, We);
  } catch {
  }
  try {
    Io && xn(-1);
  } catch {
  }
  try {
    Z.length && Jt(Z, pt >= 0 ? pt : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  try {
    var e = document.getElementById("klineModal");
    e && e.style.display === "flex" && Z.length && Jt(Z, pt >= 0 ? pt : -1);
  } catch {
  }
  try {
    var t = document.getElementById("sparkModal");
    t && t.style.display === "flex" && pn(jt, Ht, We);
  } catch {
  }
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden)
    try {
      var e = document.getElementById("sparkModal");
      e && e.style.display === "flex" && na(!1);
      var t = document.getElementById("klineModal");
      t && t.style.display === "flex" && Pl && Date.now() - (window._mfKlineLoadTs || 0) > 6e4 && _a(Pl);
    } catch {
    }
});
function yg(e, t) {
  var n = Un().indexOf(e) < 0, r = Yr(n ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!r) {
    alert(zl);
    return;
  }
  Promise.resolve(r.call(vr.api, e)).then(function() {
    return Gr();
  }).catch(function(l) {
    alert((n ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var Po = "", Dn = null, ai = "", Gh = "", yn = { key: "wpct", dir: -1 }, xg = {}, Yf = {}, ra = null;
function Sc() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function Xh(e) {
  Sc(), ra = null;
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
    a.id = "sparkUnderlay", a.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (iu || 400), a.appendChild(r), Tr(a), ra = e;
  }
}
function Ia() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), Po = "", Dn = null;
}
function wg() {
  cc(De) && Ec(De, document.getElementById("sparkModalName").textContent);
}
function kg(e) {
  yn.key === e ? yn.dir = -yn.dir : (yn.key = e, yn.dir = e === "name" ? 1 : -1), wl();
}
function qr(e) {
  return yn.key !== e ? "" : yn.dir < 0 ? "▼" : "▲";
}
function Jh() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + qr("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + qr("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + qr("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + qr("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + qr("mcap") + "</span>";
}
function wl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = Jh()), Dn === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!Dn.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = yn.key, r = yn.dir, l = Dn.slice().sort(function(x, v) {
      if (n === "name") return r * (x.name || "").localeCompare(v.name || "", "zh");
      var d = x[n] == null ? -1 / 0 : x[n], y = v[n] == null ? -1 / 0 : v[n];
      return r * (d - y);
    }), o = "", i = Un(), a = 0; a < l.length; a++) {
      var s = l[a], u = xl(s.code), p = u && i.indexOf(u) >= 0, c = s.pct == null ? "--" : (s.pct > 0 ? "+" : "") + s.pct.toFixed(2) + "%", f = s.price == null ? "--" : (+s.price).toFixed(3).replace(/\.?0+$/, ""), h = s.wpct == null ? "--" : (+s.wpct).toFixed(2) + "%", g = s.mcap == null ? "--" : (s.mcap / 1e8).toFixed(0) + "亿", m = s.pct == null ? "#8b93a5" : s.pct > 0 ? "#f04438" : s.pct < 0 ? "#12b76a" : "#8b93a5";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + s.code + "','" + zn(s.name) + "'," + (s.fmcap == null ? 0 : s.fmcap / 1e8) + "," + (s.mcap == null ? 0 : s.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + It(s.name) + fc(s.code) + ' <span style="color:#8b93a5;font-size:10px">' + s.code + "</span></span>" + (u ? `<span onclick="event.stopPropagation();toggleWatch('` + u + "','" + zn(s.name) + `')" title="` + (p ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (p ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + f + '</span><span style="width:54px;text-align:right;color:' + m + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + u + "','" + zn(s.name) + "'," + (s.lastClose || 0) + ')" title="点击查看分时图">' + c + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + h + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function Zh(e) {
  var t = Po === e ? Dn : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return xl(r.code) ? Ll(xl(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(ka + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (Po === e) {
        var l = {};
        Ta(r).forEach(function(o) {
          l[o._fc] = o;
        }), Dn.forEach(function(o) {
          var i = xl(o.code), a = l[i];
          a && (o.code = i, o.price = a.price || null, o.pct = a.change_pct, o.lastClose = a.last_close || 0, o.mcap = a.mcap_yi ? a.mcap_yi * 1e8 : o.mcap, o.fmcap = a.float_mcap_yi ? a.float_mcap_yi * 1e8 : null);
        }), wl();
      }
    }).catch(function() {
    });
  }
}
function Ec(e, t) {
  Ia();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), Er(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, a = window.innerWidth - 470 - 8;
  i > a && (i = Math.max(a, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", Po = e, Gh = t, Dn = null, ai = "", yn = { key: "wpct", dir: -1 }, wl();
  var s = xg[e];
  if (s && Date.now() - s.ts < 3e5) {
    Dn = s.list, ai = s.asof || "", ai && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + ai), wl(), Zh(e);
    return;
  }
  if (Yf[e]) return;
  delete Yf[e], Dn = [], u("持仓数据需本地加速服务, 插件模式下不可用"), wl();
  function u(p) {
    var c = document.getElementById("ehRows");
    c && (c.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + p + "</div>");
  }
}
function Sg(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!Z || !Z.length) && (yt = e >= 999 ? Z.length : Math.min(e, Z.length), Cn = 0, Jt(Z, -1));
}
function Ci(e, t) {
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
var bo = !1, Fo = 0, su = 100, Ur = null, dl = { endIdx: -1, result: null };
function Tc(e) {
  var t = bo && Fo > 0 && !!Ur;
  return e - 58 - (t ? 130 : 20);
}
function qh(e, t) {
  if (bo = !1, Fo = 0, Ur = null, su = 100, dl.endIdx = -1, dl.result = null, !(Qr(e) || e === "N225" || e === "KS11")) {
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
        Fo = l * 1e8 / o, su = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, a = -1 / 0, r = 0; r < Z.length; r++)
          Z[r].low < i && (i = Z[r].low), Z[r].high > a && (a = Z[r].high);
        a <= i || (Ur = { pMin: i * 0.998, pMax: a * 1.002, bins: 220 }, bo = !0);
      }
    }
  }
}
function e0(e) {
  if (!bo || !Ur || e < 0 || e >= Z.length) return null;
  if (dl.endIdx === e) return dl.result;
  for (var t = Ur, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = Z[o], a = (i.vol || 0) * su;
    if (!(a <= 0 || i.high <= 0)) {
      var s = Math.min(1, a / Fo);
      if (!(s <= 0)) {
        for (var u = 0; u < n; u++) l[u] *= 1 - s;
        var p, c, f, h;
        i.high <= i.low ? (f = i.close, h = 0, p = c = Math.max(0, Math.min(n - 1, Math.round((f - t.pMin) / r)))) : (f = i.amt > 0 ? i.amt / a : (i.open + i.close + i.high + i.low) / 4, f < i.low ? f = i.low : f > i.high && (f = i.high), h = i.high - i.low, p = Math.max(0, Math.floor((i.low - t.pMin) / r)), c = Math.min(n - 1, Math.ceil((i.high - t.pMin) / r)));
        for (var g = 0, u = p; u <= c; u++) {
          var m = t.pMin + (u + 0.5) * r, x = h === 0 ? 1 : 1 - Math.abs(m - f) / h;
          x > 0 && (g += x);
        }
        if (g > 0)
          for (var v = s / g, u = p; u <= c; u++) {
            var d = t.pMin + (u + 0.5) * r, y = h === 0 ? 1 : 1 - Math.abs(d - f) / h;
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
  return dl.endIdx = e, dl.result = k, k;
}
function uu(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!Z || !Z.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = Tc(r.width), i = e.clientX - r.left, a = pt;
  if (i < l || i > l + o) {
    pt = -1, n.style.display = "none", a !== -1 && Jt(Z, -1);
    return;
  }
  var s = Z.length - Cn, u = Math.max(0, s - yt), p = Z.slice(u, s);
  if (p.length) {
    var c = o / p.length, f = Math.floor((i - l) / c);
    f = Math.max(0, Math.min(p.length - 1, f)), pt = f, n.style.display = "block";
    var h = i - 215;
    h < 5 && (h = i + 15);
    var g = e.clientY - r.top - 80;
    if (g < 10 && (g = 10), n.style.left = h + "px", n.style.top = g + "px", f !== a) {
      var m = p[f], x = u + f, v = x > 0 ? Z[x - 1].close : m.open, d = m.close - v, y = v > 0 ? (d / v * 100).toFixed(2) : "0.00", w = m.amt || 0, C = Sa(w), S = "";
      if (Qt && m.mainFlow != null) {
        var T = m.mainFlow >= 0 ? "#f04438" : "#12b76a";
        S = '<div>主力净流入: <span style="color:' + T + ';font-weight:700">' + Ln(m.mainFlow) + "</span></div>";
      }
      n.innerHTML = "<div>日期: " + m.date + "</div><div>开盘: " + m.open.toFixed(2) + " 收盘: " + m.close.toFixed(2) + "</div><div>最高: " + m.high.toFixed(2) + " 最低: " + m.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (d >= 0 ? "#f04438" : "#12b76a") + '">' + (d >= 0 ? "+" : "") + y + "%</span></div><div>成交额: " + C + "</div>" + S, Jt(Z, f);
    }
  }
}
function Jt(e, t) {
  var n = document.getElementById("klineModalCanvas");
  if (!n) return;
  var r = Kn(n), l = r.ctx, o = r.w, i = r.h;
  if (l.fillStyle = kr(n), l.fillRect(0, 0, o, i), !e || !e.length) return;
  var a = e.length - Cn, s = Math.max(0, a - yt), u = e.slice(s, a), p = Ci(5, e).slice(s, a), c = Ci(10, e).slice(s, a), f = Ci(20, e).slice(s, a), h = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < u.length) {
    var m = u[t].close;
    if (h > 0 && m > 0) {
      var x = (h - m) / m * 100;
      g && (g.style.color = x >= 0 ? "#f04438" : "#12b76a", g.textContent = (x >= 0 ? "+" : "") + x.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var v = document.getElementById("klineFlowHeader"), d = document.getElementById("klineMainFlowVal");
  if (v && (v.style.display = Qt ? "inline" : "none"), Qt && d) {
    var y = t >= 0 && t < u.length ? u[t].mainFlow : u.length ? u[u.length - 1].mainFlow : null;
    y != null ? (d.textContent = Ln(y), d.style.color = y >= 0 ? "#f04438" : "#12b76a") : (d.textContent = "-", d.style.color = "#8b93a3");
  }
  var w = 58, C = 25, S = 35, T = bo && Fo > 0 && !!Ur, _ = T ? 12 : 20, F = 118, I = 0, k = 0;
  T && (I = o - _ - F + 6, k = F - 12);
  var P = o - w - _ - (T ? F : 0), b = i - C - S, ue = Pl === "N225" || Pl === "KS11";
  ue && (Qt = !1);
  for (var H = 1 / 0, N = -1 / 0, te = 0, z = 0, M = 0; M < u.length; M++)
    if (u[M].low < H && (H = u[M].low), u[M].high > N && (N = u[M].high), u[M].amt > te && (te = u[M].amt), Qt && u[M].mainFlow != null) {
      var R = Math.abs(u[M].mainFlow);
      R > z && (z = R);
    }
  H === N && (H -= 1, N += 1);
  var B, U, fe, Q, Y;
  Qt ? (B = b * 0.54, U = b * 0.22, Q = C + B + 6, fe = b * 0.24 - 10, Y = Q + U + 4) : te > 0 ? (B = b * 0.72, U = 0, Q = 0, fe = b * 0.28, Y = C + B + 4) : (B = b, U = 0, Q = 0, fe = 0, Y = 0);
  var ne = fe > 0 ? Y + fe : C + B;
  function V(G) {
    return C + B - (G - H) / (N - H) * B;
  }
  l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1;
  for (var ae = 0; ae < 5; ae++) {
    var Fe = C + ae * B / 4;
    l.beginPath(), l.moveTo(w, Fe), l.lineTo(w + P, Fe), l.stroke();
  }
  l.strokeStyle = "rgba(255,255,255,.16)";
  var Te = Qt ? Q - 3 : Y - 2;
  l.beginPath(), l.moveTo(0, Te), l.lineTo(w + P, Te), l.stroke(), Qt && (l.beginPath(), l.moveTo(0, Y - 2), l.lineTo(w + P, Y - 2), l.stroke());
  for (var ve = P / u.length, q = Math.max(1, ve * 0.72), M = 0; M < u.length; M++) {
    var K = u[M], J = w + M * ve + ve / 2, ge = K.close >= K.open, we = ge ? "#f04438" : "#12b76a";
    l.strokeStyle = we, l.lineWidth = 1.2, l.beginPath(), l.moveTo(J, V(K.high)), l.lineTo(J, V(K.low)), l.stroke();
    var Ne = V(K.open), $ = V(K.close);
    l.fillStyle = we, l.fillRect(J - q / 2, Math.min(Ne, $), q, Math.max(1, Math.abs(Ne - $)));
  }
  var ee = Q + U / 2, Ae = (z > 0 ? z : 1e4) * 1.15;
  function Oe(G) {
    return ee - G / Ae * (U / 2 * 0.9);
  }
  if (Qt && U > 0) {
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
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText(Sa(te), w - 4, Y + 10), l.fillText("0", w - 4, Y + fe - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("成交额", w - 4, Y + 21);
  }
  function at(G, re) {
    l.strokeStyle = re, l.lineWidth = 1.5, l.beginPath();
    for (var ze = !1, ie = 0; ie < G.length; ie++)
      if (G[ie] != null) {
        var le = w + ie * ve + ve / 2, $t = V(G[ie]);
        ze ? l.lineTo(le, $t) : (l.moveTo(le, $t), ze = !0);
      }
    l.stroke();
  }
  at(p, "#eab308"), at(c, "#38bdf8"), at(f, "#a855f7"), l.textAlign = "right", l.fillStyle = "#d1d5db", l.font = "11px sans-serif";
  for (var ae = 0; ae < 5; ae++)
    l.fillText((N - ae * (N - H) / 4).toFixed(2), w - 4, C + ae * B / 4 + 4);
  l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#d1d5db";
  for (var He = Math.max(1, Math.floor(u.length / 4)), M = 0; M < u.length; M += He)
    l.fillText(u[M].date, w + M * ve + ve / 2, i - S + 14);
  if (T) {
    var nt = s + (t >= 0 && t < u.length ? t : u.length - 1), Ce = e0(nt);
    if (Ce) {
      var Lt = e[nt].close, Tt = Ur, Je = Tt.bins;
      l.fillStyle = "rgba(255,255,255,.035)", l.fillRect(I, C, k, B);
      for (var mt = 0, de = 0; de < Je; de++)
        Ce.dist[de] > mt && (mt = Ce.dist[de]);
      if (mt > 0)
        for (var ke = Math.max(1, B * Ce.binW / (N - H)), de = 0; de < Je; de++) {
          var vt = Ce.dist[de];
          if (!(vt <= 0)) {
            var Vt = Tt.pMin + (de + 0.5) * Ce.binW;
            if (!(Vt < H || Vt > N)) {
              var oe = V(Vt), Se = vt / mt * (k - 4);
              l.fillStyle = Vt <= Lt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", l.fillRect(I + 2, oe - ke / 2, Se, Math.max(1, ke - 0.5));
            }
          }
        }
      l.strokeStyle = "rgba(250,204,21,.75)", l.lineWidth = 1, l.setLineDash([3, 3]);
      var st = V(Ce.avgCost);
      st >= C && st <= C + B && (l.beginPath(), l.moveTo(I, st), l.lineTo(I + k, st), l.stroke(), l.textAlign = "right", l.font = "9px sans-serif", l.fillStyle = "#facc15", l.fillText("成本 " + Ce.avgCost.toFixed(2), I + k - 2, st - 3)), l.setLineDash([]), l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText("筹码分布", I + k / 2, C + 13);
      var Ct = C + B;
      l.fillStyle = "#d1d5db", l.fillText("获利 " + (Ce.profit * 100).toFixed(1) + "%", I + k / 2, Ct + 15), l.fillText("成本 " + Ce.avgCost.toFixed(2), I + k / 2, Ct + 30), l.font = "9px sans-serif", l.fillText("90%[" + Ce.p05.toFixed(2) + "~" + Ce.p95.toFixed(2) + "]", I + k / 2, Ct + 44);
    }
  }
  var tn = (T ? I + k : o - 10) - 59, Vn = C + B + 58;
  l.textAlign = "center", l.font = "9px sans-serif";
  function E(G, re) {
    Vn <= i - 6 && (l.fillStyle = re, l.fillText(G, tn, Vn)), Vn += 13;
  }
  if (lr > 0 && E("总市值 " + (lr < 1e4 ? lr.toFixed(0) + "亿" : (lr / 1e4).toFixed(2) + "万亿"), "#ffffff"), bn > 0 && E("流通市值 " + (bn < 1e4 ? bn.toFixed(0) + "亿" : (bn / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < u.length) {
    var K = u[t], J = w + t * ve + ve / 2, A = V(K.close);
    l.strokeStyle = "rgba(255,255,255,0.75)", l.lineWidth = 1, l.setLineDash([4, 4]), l.beginPath(), l.moveTo(J, C), l.lineTo(J, ne), l.stroke(), l.beginPath(), l.moveTo(w, A), l.lineTo(T ? I + k : o - _, A), l.stroke(), l.setLineDash([]);
    var j = K.close >= K.open ? "#f04438" : "#12b76a";
    if (l.fillStyle = j, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 2, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.stroke(), Qt && U > 0 && K.mainFlow != null) {
      var je = Oe(K.mainFlow);
      l.fillStyle = "#facc15", l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 1.5, l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.stroke();
    }
  }
}
function Eg(e, t) {
  t && t.stopPropagation();
  var n = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), r = n.indexOf(e);
  r >= 0 ? n.splice(r, 1) : n.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(n)), dn();
}
function Tg() {
  var e = document.getElementById("addStockInput").value, t = xl(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (Un().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var n = Yr(["watchlistAdd", "watchlistAddStock"]);
  if (!n) {
    alert(zl);
    return;
  }
  Promise.resolve(n.call(vr.api, t, void 0, Ie ? Dl(Ie) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", Gr();
  }).catch(function(r) {
    alert("添加失败: " + (r && r.message || r));
  });
}
var si = !1;
function cu() {
  xe.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + sc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', uc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Cc() {
  if (!si) {
    si = !0;
    var e = Un();
    Sh(), kh(e).then(function(t) {
      if (si = !1, No(), !t.length) {
        cu();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), xe = [], e.forEach(function(r) {
        var l = n[r];
        l && xe.push(l);
      }), mc(), dn(), o0(), document.getElementById("stockCount").textContent = xe.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + sc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', uc(), bh(xe).then(function() {
        dn();
      });
    }).catch(function() {
      si = !1, No(), cu();
    });
  }
}
var $l = "", Ir = null, _i = !1, fu = !1, Mi = "";
function Cg() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function Gf(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function Xf() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Mi === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function _g(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, Tr(n), n.onclick = function(o) {
    o.target === n && t0();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", $l = e, Ir = null, _i = !1, fu = !1, Mi = "", n.style.display = "flex", Er(n), Mr();
  var r = Cg();
  if (Gf(e) && r)
    Mi = "fuyao", Xf(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
      return o.json();
    }).then(function(o) {
      if ($l !== e) return;
      var i = o && o.code === 0 && o.data || null, a = i && i.items || [];
      function s(u) {
        return ("0" + u).slice(-2);
      }
      Ir = a.map(function(u) {
        var p = u.publish_time_ms ? new Date(u.publish_time_ms) : null, c = p ? p.getFullYear() + "-" + s(p.getMonth() + 1) + "-" + s(p.getDate()) + " " + s(p.getHours()) + ":" + s(p.getMinutes()) : "";
        return {
          title: u.title || "",
          url: u.jump_url || "",
          date: c,
          source: u.source || "",
          type: u.type === 100 ? "公告" : u.type === 2 ? "研报" : "新闻"
        };
      }), Mr();
    }).catch(function() {
      $l === e && (Ir = [], _i = !0, Mr());
    });
  else if (Gf(e))
    fu = !0, Mr();
  else {
    Mi = "em", Xf();
    var l = Wn();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(o) {
      return o.json();
    }).then(function(o) {
      $l === e && (Ir = o && o.items || [], Mr());
    }).catch(function() {
      $l === e && (Ir = [], _i = !0, Mr());
    });
  }
}
function Mr() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", fu) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Ir === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (_i) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = Ir;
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
  var c = [[], []], f = 0;
  p.forEach(function(m) {
    var x = f >= u ? 1 : 0;
    c[x].push(m), f += m.cnt;
  });
  function h(m) {
    return m.map(function(x) {
      return '<div style="text-align:center;font-size:11.5px;font-weight:700;color:#eab308;padding:2px 0 6px;position:sticky;top:-6px;background:var(--card)">' + o(x.day, x.cnt) + "</div>" + x.items.map(i).join("");
    }).join("");
  }
  function g(m, x) {
    return '<div style="flex:1 1 0;min-width:0;min-height:0;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;' + (x ? "padding-left:12px;border-left:1px solid var(--border)" : "padding-right:12px;border-right:1px solid var(--border)") + '">' + m + "</div>";
  }
  e.innerHTML = g(h(c[0]), !1) + g(h(c[1]), !0);
}
function t0() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function n0() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function r0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function _c() {
  var e = Object.keys($r()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function Mg(e, t, n) {
  var r = $r(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], ac(r), r0();
}
function Ig(e) {
  var t = $r();
  delete t[e], ac(t), Mc();
}
function Pg() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', Tr(e), e.onclick = function(t) {
    t.target === e && l0();
  }), Mc(), e.style.display = "flex", Er(e);
}
function l0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Mc() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = $r(), n = Un(), r = {};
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
      var p = s && s.price ? s.price.toFixed(2) : "--", c = It(r[i] || i);
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + c + ' <span style="color:var(--muted);font-size:10px">' + It(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + p + '</b></span><input type="number" step="any" value="' + (a.hi || "") + `" placeholder="上限" onchange="setAlert('` + zn(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.hi && s && s.price >= a.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (a.lo || "") + `" placeholder="下限" onchange="setAlert('` + zn(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.lo && s && s.price <= a.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + zn(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function o0() {
  var e = $r();
  if (Object.keys(e).length) {
    var t = n0(), n = [];
    xe.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && i0(n);
  }
}
var Jf = null;
function i0(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(n) {
    return It(n);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(Jf), Jf = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(n) {
    try {
      new Notification("到价提醒", { body: n });
    } catch {
    }
  });
}
_c();
Ma();
var Ql = null;
function No() {
  if (Ql && clearTimeout(Ql), Pa()) {
    Ql = setTimeout(No, 2e3);
    return;
  }
  if (!zt()) {
    Ql = setTimeout(No, 6e4);
    return;
  }
  Ql = setTimeout(function() {
    Cc();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var vr = null, Pe = null;
function Tr(e) {
  (Pe || document.body).appendChild(e);
}
function Yr(e) {
  for (var t = {}, n = 0; n < e.length; n++)
    if (typeof t[e[n]] == "function") return t[e[n]];
  return null;
}
function bg() {
  var e = {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), n = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, n]).then(function(r) {
    var l = r[0] && r[0].groups || [], o = r[1] || {}, i = o.symbols || o.list || [];
    nu = {};
    var a = [], s = {};
    l.forEach(function(h) {
      !h || !h.name || (nu[h.name] = h.id, s[h.name] = { name: h.name, codes: [] }, a.push(s[h.name]));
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
    var c = {};
    l.forEach(function(h) {
      h && h.id != null && (c[String(h.id)] = s[h.name]);
    });
    var f = [];
    i.forEach(function(h) {
      var g = u(h);
      !g || f.indexOf(g) >= 0 || (f.push(g), p(h).forEach(function(m) {
        var x = c[m];
        x && x.codes.indexOf(g) < 0 && x.codes.push(g);
      }));
    }), f.length && (_o = f), Nn = a, Ie && !Sr(Ie) && (Ie = null);
  });
}
function Gr() {
  return bg().then(function() {
    Ho(), dn();
  });
}
var ui = null;
function Fg() {
  if (ui) return ui;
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
                var c = i.style[p];
                c.charCodeAt(0) !== 45 || c.charCodeAt(1) !== 45 || (s ? (t[c] = i.style.getPropertyValue(c).trim(), n = !0) : e[c] = i.style.getPropertyValue(c).trim());
              }
          }
        }
    }
  } catch {
  }
  return n && (ui = { light: e, dark: t }), ui;
}
function Ng() {
  if (Pe) {
    var e = Fg(), t = e ? kc() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var r = 0; r < n.length; r++) {
        var l = t[n[r][0]];
        l && Pe.style.setProperty(n[r][1], "hsl(" + l + ")");
      }
      t["--fg-primary"] && Pe.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && Pe.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var o = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], i = 0; i < o.length; i++) Pe.style.removeProperty(o[i]);
  }
}
var Nr = null;
function zg(e) {
  a0();
  var t = function() {
    Nr = null;
    var n = document.getElementById("klineModal");
    if (!(!n || n.style.display !== "flex" || e !== Pl)) {
      if (Pa()) {
        Nr = setTimeout(t, 3e4);
        return;
      }
      _a(e), Nr = setTimeout(t, zt() ? 6e5 : 36e5);
    }
  };
  Nr = setTimeout(t, zt() ? 6e5 : 36e5);
}
function a0() {
  Nr && (clearTimeout(Nr), Nr = null);
}
var Ii = null;
function Lg(e) {
  Ii = e;
}
function Pa() {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    if (Ii && (Ii.offsetWidth === 0 || Ii.offsetHeight === 0)) return !0;
  } catch {
  }
  if (!Pe) return !0;
  try {
    return Pe.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Dg = [
  ["getPriceAlerts", $r],
  ["saveAlerts", ac],
  ["exportWatchlist", jv],
  ["importWatchlistFile", Hv],
  ["dataDateStr", sc],
  ["updTradeStatus", uc],
  ["isTradingTime", zt],
  ["isIndexCode", Qr],
  ["isNoFlow", wr],
  ["isEtfCode", cc],
  ["formatMoneyUnit", Sa],
  ["saveSessionItem", mr],
  ["getSessionItem", Ea],
  ["themeCardBg", kr],
  ["setupHdCanvas", Kn],
  ["getList", Un],
  ["saveList", Wv],
  ["normalizeCode", xl],
  ["boardTagHtml", fc],
  ["toTQ", Ll],
  ["parseQuoteText", Ta],
  ["fetchQuotes", kh],
  ["fetchMarketIndices", Sh],
  ["renderIndexBubbles", eu],
  ["openIndexModal", Vv],
  ["emJsonp", Oo],
  ["parseTxMinuteResp", tu],
  ["fetchIntraday", dc],
  ["fetch5DayTrends", Eh],
  ["fetchEastmoney5DayTrends", Th],
  ["fetchIntradayFundFlow", pc],
  ["fetchRemoteIntradayFundFlow", Ch],
  ["fetchDailyFundFlow", _h],
  ["fetchRemoteDailyFundFlow", Mh],
  ["fetchEMIndexKline", Ih],
  ["fetchEMStockKline", hc],
  ["fetchKlineProxy", Ph],
  ["fetchKline", jo],
  ["enrichMultiDayData", bh],
  ["toggleDir", Qv],
  ["renderToggles", mc],
  ["toggleCol", Yv],
  ["toggleColDD", Gv],
  ["closeColDD", qi],
  ["fmt", Fh],
  ["getDir", Nh],
  ["sortedData", zh],
  ["buildGridCSS", Lh],
  ["render", dn],
  ["doSort", Xv],
  ["loadGroups", Jv],
  ["saveGroups", Zv],
  ["tspGroupWrites", vc],
  ["tspGroupId", Dl],
  ["escHtml", It],
  ["escJs", zn],
  ["groupByName", Sr],
  ["renderGroupBar", Ho],
  ["updateTableH", gc],
  ["selectGroup", Dh],
  ["createGroup", qv],
  ["renameGroup", eg],
  ["deleteGroup", tg],
  ["openBatchAddDialog", ng],
  ["closeBatchAdd", ea],
  ["batchToggleAll", rg],
  ["batchUpdateCount", Bh],
  ["batchAddConfirm", lg],
  ["loadSpark", Rh],
  ["drawSpark", Ah],
  ["loadKlineThumb", yc],
  ["drawKlineThumb", ou],
  ["formatFlowMoney", Ln],
  ["toggleFlowLine", ig],
  ["updateHeaderFlowValues", Il],
  ["getMinuteIndex", ta],
  ["refreshSparkData", na],
  ["retrySparkFlow", ag],
  ["bringModalFront", Er],
  ["openSparkModal", Ca],
  ["closeSparkModal", Oh],
  ["onSparkHover", jh],
  ["drawBigSpark", pn],
  ["toggle5dVolume", sg],
  ["update5dVolBtn", wc],
  ["refresh5DayData", au],
  ["open5DayModal", ug],
  ["parseAndPrepare5DayData", Hh],
  ["close5DayModal", Kh],
  ["on5DayHover", Ei],
  ["draw5DayChart", xn],
  ["syncKlineBtnState", Ti],
  ["openKlineModal", Uh],
  ["loadKlineData", _a],
  ["closeKlineModal", Wh],
  ["loadKlineBoards", Vh],
  ["loadKlineEvents", cg],
  ["openSettingsModal", fg],
  ["closeSettingsModal", dg],
  ["saveProxyBase", pg],
  ["saveFuyaoKey", hg],
  ["applyAutoScale", $h],
  ["toggleAutoScale", mg],
  ["getThemeMode", Ko],
  ["resolvedTheme", kc],
  ["applyTheme", Ma],
  ["setThemeMode", Yh],
  ["cycleTheme", vg],
  ["redrawForScaleChange", gg],
  ["toggleWatch", yg],
  ["removeSparkUnderlay", Sc],
  ["sparkFreezeUnderlay", Xh],
  ["closeEtfHoldPop", Ia],
  ["sparkNameClick", wg],
  ["ehSortBy", kg],
  ["ehArrow", qr],
  ["ehHeaderHtml", Jh],
  ["renderEtfHoldRows", wl],
  ["applyEtfQuotes", Zh],
  ["openEtfHoldPop", Ec],
  ["setKlineZoom", Sg],
  ["calcMA", Ci],
  ["klineCandleAreaW", Tc],
  ["initChipDist", qh],
  ["computeChipDist", e0],
  ["onKlineHover", uu],
  ["drawKlineChart", Jt],
  ["togglePin", Eg],
  ["addStock", Tg],
  ["showFetchError", cu],
  ["loadData", Cc],
  ["openNewsModal", _g],
  ["renderNewsBody", Mr],
  ["closeNewsModal", t0],
  ["getAlertFired", n0],
  ["requestNotifyPermission", r0],
  ["updateAlertBadge", _c],
  ["setAlert", Mg],
  ["removeAlert", Ig],
  ["openAlertModal", Pg],
  ["closeAlertModal", l0],
  ["renderAlertRows", Mc],
  ["checkPriceAlerts", o0],
  ["fireAlertBanner", i0],
  ["scheduleNextRefresh", No]
], Ic = "--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6", Bg = "#klineModal .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}#klineModal .kline-btn:hover,.kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}", Zf = !1;
function s0() {
  if (!Zf) {
    Zf = !0;
    try {
      if (!document.getElementById("wl-charts-style")) {
        var e = document.createElement("style");
        e.id = "wl-charts-style", e.textContent = Bg, document.head.appendChild(e);
      }
    } catch {
    }
    try {
      Pe = document.body;
    } catch {
    }
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Dg.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  }
}
const la = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), Rg = 12, qf = [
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
], u0 = {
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
}, c0 = {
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
function Ag(e, t) {
  const n = e ? u0 : c0;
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
function Og(e) {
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
function ed() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 690 || n >= 780 && n <= 905;
}
function jg(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function Pc(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function td(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function Hg(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function nd() {
  const e = /* @__PURE__ */ new Date(), t = (n) => (n < 10 ? "0" : "") + n;
  return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}`;
}
function ls(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function f0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, a = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / a) * a, u = [];
  for (let p = s; p <= t + a * 1e-3; p += a) u.push(p);
  return u;
}
function d0(e) {
  if (!/^\d{6}$/.test(e)) return e;
  if (e.startsWith("920")) return e + ".BJ";
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function Kg(e) {
  try {
    Uh(d0(e.code), e.name, 0, 0);
  } catch (t) {
    console.error("打开日K失败", t);
    try {
      document.title = "MFCERR-K: " + (t == null ? void 0 : t.stack);
    } catch {
    }
  }
}
function Ug(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    Ca(d0(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
    try {
      document.title = "MFCERR-S: " + (n == null ? void 0 : n.stack);
    } catch {
    }
  }
}
function Wg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function rd(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function os(e, t) {
  if (t === "stock") {
    const n = Wg(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    rd("/stock-analysis");
    return;
  }
  rd(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function ci(e, t, n = "f62") {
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
      clearTimeout(c);
      const f = document.getElementById(a);
      f && f.remove();
      try {
        delete window[a];
      } catch {
      }
    }, c = setTimeout(() => {
      u || (u = !0, p(), i(new Error("push2test 超时")));
    }, 1e4);
    window[a] = (f) => {
      if (u) return;
      u = !0, p();
      const h = f && f.data || {}, g = (h.diff || []).map((m) => ({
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
async function Zr(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch(la + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + la + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function Vg(e) {
  const t = new Date(e * 1e3 + 288e5), n = t.getUTCHours() * 60 + t.getUTCMinutes();
  return n <= 570 ? 0 : n <= 690 ? n - 570 : n <= 779 ? 119 : n <= 900 ? 120 + (n - 780) : 239;
}
function is(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
const ld = 96;
function $g(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, a = X.useRef(null), s = X.useRef(null), u = X.useRef(null), p = X.useRef(null), c = X.useRef(-1), f = X.useRef([]), h = X.useRef(null), g = X.useRef(null);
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
      const te = ue - b < 60, z = ld, M = 64, R = 16 + z, B = 16, U = 28, fe = F - M - R, Q = I - B - U;
      isFinite(H) || (H = -1e8, N = 1e8), H === N && (H -= 1e8, N += 1e8);
      const Y = (N - H) * 0.08;
      H -= Y, N += Y;
      const ne = (q) => te ? M + fe * 0.5 : M + Vg(q) / 239 * fe, V = (q) => B + (N - q) / (N - H) * Q, ae = f0(H, N, 5), Fe = ae.length > 1 ? ae[1] - ae[0] : 1e8;
      k.font = "11px sans-serif", k.textAlign = "right", k.textBaseline = "middle", ae.forEach((q) => {
        const K = V(q);
        k.strokeStyle = i.grid, k.beginPath(), k.moveTo(M, K), k.lineTo(F - R, K), k.stroke(), k.fillStyle = i.muted, k.fillText((q / 1e8).toFixed(Fe / 1e8 >= 1 ? 1 : 2), M - 8, K);
      }), H < 0 && N > 0 && (k.save(), k.setLineDash([4, 4]), k.strokeStyle = i.axisLine, k.beginPath(), k.moveTo(M, V(0)), k.lineTo(F - R, V(0)), k.stroke(), k.restore());
      const Te = c.current, ve = Te >= 0 && P[0] && P[0].pts[Te] ? P[0].pts[Te].t : null;
      if (te)
        k.fillStyle = i.muted, k.font = "12px sans-serif", k.textAlign = "center", k.textBaseline = "top", k.fillText("交易时段每 30s 采样积累曲线 · 当前 " + ls(b) + " 快照", F / 2, B + 4), k.fillText(ls(b), ne(b), I - U + 8);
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
        }), k.textAlign = "center", f.current = [];
        const K = [];
        P.forEach(($) => {
          const ee = $.pts[$.pts.length - 1];
          K.push({ code: $.code, name: $.name, color: $.color, v: ee.v, ex: ne(ee.t), ey: V(ee.v) });
        });
        const J = K.filter(($) => $.v >= 0).sort(($, ee) => ee.v - $.v).slice(0, 10).sort(($, ee) => $.ey - ee.ey), ge = K.filter(($) => $.v < 0).sort(($, ee) => $.v - ee.v).slice(0, 10).sort(($, ee) => $.ey - ee.ey), we = F - z + 8, Ne = ($, ee, Ae) => {
          const Oe = $.length;
          if (!Oe) return;
          const je = Math.max(7.5, Math.min(8.5, (Ae - ee) / Oe - 3));
          $.forEach(($e, Ue) => {
            const ke = ee + (Ae - ee) * (Oe === 1 ? 0.5 : (Ue + 0.5) / Oe), at = g.current === $e.code, He = g.current != null && !at;
            k.strokeStyle = $e.color, k.fillStyle = $e.color, k.globalAlpha = at ? 1 : He ? 0.3 : 0.4, k.lineWidth = 1, k.beginPath(), k.moveTo(Math.min($e.ex + 4, we - 7), $e.ey), k.lineTo(we - 5, ke), k.stroke();
            const Ce = $e.v >= 0 ? "#f04438" : "#12b76a";
            k.globalAlpha = He ? 0.3 : 1, k.beginPath(), k.arc(we - 3, ke, 2, 0, Math.PI * 2), k.fill(), k.font = (at ? "bold " : "") + je.toFixed(1) + "px sans-serif", k.textAlign = "left", k.textBaseline = "middle", k.fillStyle = "#ffffff", k.fillText("· " + $e.name, we, ke);
            const Lt = k.measureText("· " + $e.name).width;
            k.fillStyle = Ce, He || (k.font = "bold " + je.toFixed(1) + "px sans-serif"), k.fillText(($e.v >= 0 ? "+" : "") + ($e.v / 1e8).toFixed(2) + "亿", we + Lt + 3, ke), k.globalAlpha = 1, f.current.push({ code: $e.code, x: we - 8, y: ke - 8, w: z - 12, h: 16 });
          });
        };
        Ne(J, B + 4, B + Q * 0.52), Ne(ge, B + Q * 0.52 + 8, I - U - 2), ve != null && (k.save(), k.setLineDash([3, 3]), k.strokeStyle = i.hoverLine, k.beginPath(), k.moveTo(ne(ve), B), k.lineTo(ne(ve), I - U), k.stroke(), k.restore());
      }
      k.save(), k.beginPath(), k.rect(M, 0, fe, I - U), k.clip(), P.forEach((q) => {
        const K = g.current != null && g.current !== q.code;
        if (k.globalAlpha = K ? 0.3 : 1, k.strokeStyle = q.color, k.fillStyle = q.color, k.lineWidth = g.current === q.code ? 2.5 : 1.2, te) {
          const J = q.pts[q.pts.length - 1];
          k.beginPath(), k.arc(ne(J.t), V(J.v), 3.5, 0, Math.PI * 2), k.fill();
        } else if (k.beginPath(), q.pts.forEach((J, ge) => {
          const we = ne(J.t), Ne = V(J.v);
          ge === 0 ? k.moveTo(we, Ne) : k.lineTo(we, Ne);
        }), k.stroke(), ve != null) {
          let J = null, ge = 1 / 0;
          for (const we of q.pts) {
            const Ne = Math.abs(we.t - ve);
            Ne < ge && (ge = Ne, J = we);
          }
          J && (k.beginPath(), k.arc(ne(J.t), V(J.v), 3, 0, Math.PI * 2), k.fill());
        }
        k.globalAlpha = 1;
      }), k.restore(), p.current = { vis: P, X: ne, single: te };
    }
    function y(S) {
      const T = s.current, _ = T.getBoundingClientRect(), F = S.clientX - _.left, I = S.clientY - _.top;
      if (F > _.width - ld) {
        x.style.display = "none";
        const Y = f.current.find((V) => F >= V.x && F <= V.x + V.w && I >= V.y && I <= V.y + V.h), ne = Y ? Y.code : null;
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
      c.current = N, d();
      const z = H[N].t, M = k.vis.map((Y) => {
        let ne = null, V = 1 / 0;
        for (const ae of Y.pts) {
          const Fe = Math.abs(ae.t - z);
          Fe < V && (V = Fe, ne = ae);
        }
        return ne ? { name: Y.name, color: Y.color, v: ne.v } : null;
      }).filter((Y) => Y != null).sort((Y, ne) => ne.v - Y.v);
      let R = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + ls(H[N].t) + " · 累计主力净流入</div>";
      M.forEach((Y) => {
        R += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + Y.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + Y.name + '</span><span style="margin-left:auto;color:' + (Y.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Pc(Y.v) + "</span></div>";
      }), x.innerHTML = R, x.style.display = "block";
      const B = x.offsetWidth, U = x.offsetHeight;
      let fe = k.X(H[N].t) + 14;
      fe + B > b.width - 8 && (fe = k.X(H[N].t) - B - 14);
      let Q = S.clientY - b.top - U / 2;
      Q < 6 && (Q = 6), Q + U > b.height - 6 && (Q = b.height - U - 6), x.style.left = fe + "px", x.style.top = Q + "px";
    }
    function w() {
      c.current = -1, g.current = null, x.style.display = "none", d();
    }
    d(), m.addEventListener("mousemove", y), m.addEventListener("mouseleave", w);
    const C = new ResizeObserver(d);
    return C.observe(a.current), () => {
      m.removeEventListener("mousemove", y), m.removeEventListener("mouseleave", w), C.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ D.jsxs("div", { ref: a, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: W.card, border: "1px solid " + W.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsx("canvas", { ref: s, onClick: (m) => {
      const x = m.target.getBoundingClientRect(), v = m.clientX - x.left, d = m.clientY - x.top, y = f.current.find((w) => v >= w.x && v <= w.x + w.w && d >= w.y && d <= w.y + w.h);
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
function od(e) {
  const { title: t, rows: n, metric: r, kind: l, sel: o, colors: i, onToggle: a, onOpen: s, boardMap: u } = e, p = l !== "stock", c = r === "f164", f = l === "stock", h = c ? f ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px 56px 26px" : f ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px 26px", g = (x) => x == null ? W.muted : x >= 0 ? W.up : W.down, m = {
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
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: c ? W.accent : W.muted, fontWeight: c ? 600 : 400 }, children: c ? "5日主力" : "主力净流入" }),
        !c && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "主力净流入占比" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "涨跌幅" }),
        f && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "行业" }),
        f && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "概念" }),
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
              title: f ? "点击查看日K线图" : "查看" + y + "详情",
              onClick: () => f ? Kg(x) : s(x),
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
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: Hg(x.price) }),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: g(c ? x.main5 : x.main) }, children: Pc(c ? x.main5 : x.main) }),
          !c && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.ratio) }, children: td(x.ratio) }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              title: f ? "点击查看分时图" : void 0,
              onClick: f ? () => Ug(x) : void 0,
              onMouseEnter: f ? (w) => {
                w.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: f ? (w) => {
                w.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.pct), cursor: f ? "pointer" : void 0 },
              children: td(x.pct)
            }
          ),
          f && (() => {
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
function Qg(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function id(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function as(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: a, night: s } = e, u = X.useRef(null), p = X.useRef(null), c = X.useRef(null), f = X.useRef(null), h = X.useRef(-1), g = X.useRef(i);
  return g.current = i, X.useEffect(() => {
    const m = p.current, x = c.current;
    function v() {
      const T = p.current;
      if (!T) return;
      const _ = T.getBoundingClientRect(), F = Math.max(window.devicePixelRatio || 1, 1.5), I = _.width > 0 ? _.width : 320, k = _.height > 0 ? _.height : 140;
      T.width = Math.round(I * F), T.height = Math.round(k * F);
      const P = T.getContext("2d");
      P.setTransform(F, 0, 0, F, 0, 0);
      const b = r.filter((Q) => Q.v != null && !isNaN(Q.v)), ue = 36, H = 8, N = 4, te = 18, z = I - ue - H, M = k - N - te, R = k - te;
      if (f.current = b.length ? { bars: b, slot: z / b.length, padL: ue } : null, !b.length) {
        P.fillStyle = a.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", I / 2, k / 2);
        return;
      }
      const B = z / b.length, U = Math.max(...b.map((Q) => Math.abs(Q.v))) || 1, fe = (M - 13) / U;
      P.textBaseline = "middle";
      for (const Q of f0(0, U, 4)) {
        if (Q <= 0) continue;
        const Y = R - Q * fe;
        P.strokeStyle = a.gridSoft, P.beginPath(), P.moveTo(ue, Y), P.lineTo(I - H, Y), P.stroke(), P.fillStyle = a.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((Q / 1e8).toFixed(Q / 1e8 >= 10 ? 0 : 1) + "亿", ue - 4, Y);
      }
      P.strokeStyle = a.axisLine, P.beginPath(), P.moveTo(ue - 2, R + 0.5), P.lineTo(I - H, R + 0.5), P.stroke(), b.forEach((Q, Y) => {
        const ne = Q.v, V = Math.min(B * 0.62, 34), ae = ue + Y * B + (B - V) / 2, Fe = Math.max(2, Math.abs(ne) * fe), Te = R - Fe, ve = ne >= 0 ? W.up : W.down, q = P.createLinearGradient(0, Te, 0, R);
        if (q.addColorStop(0, ve), q.addColorStop(1, ne >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = q, id(P, ae, Te, V, Fe, 3), P.fill(), h.current === Y && (P.strokeStyle = a.hoverStroke, P.lineWidth = 1, id(P, ae + 0.5, Te + 0.5, V - 1, Fe, 3), P.stroke()), P.fillStyle = ve, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(Qg(ne), ae + V / 2, Te - 7), Q.pct != null && !isNaN(Q.pct)) {
          const ge = (Q.pct >= 0 ? "+" : "") + Q.pct.toFixed(2) + "%";
          Q.pct >= 0;
          const we = R - Te;
          we >= 16 ? (P.fillStyle = s ? "#ffffff" : a.text, P.font = "bold 8.5px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText(ge, ae + V / 2, Te + we / 2), P.textBaseline = "alphabetic") : (P.fillStyle = s ? "#ffffff" : a.text, P.font = "8.5px sans-serif", P.textAlign = "center", P.textBaseline = "alphabetic", P.fillText(ge, ae + V / 2, Te - 16));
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
      const _ = f.current;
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
      const F = f.current.bars[_], I = F.v, k = I >= 0 ? "#ef4444" : "#22c55e";
      x.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + F.name + '</span><span style="color:' + a.muted + ';font-size:10px">' + F.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + k + '">' + Pc(I) + (F.pct != null && !isNaN(F.pct) ? '<span style="color:' + a.muted + '"> · 涨跌幅 </span><span style="color:' + (F.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (F.pct >= 0 ? "+" : "") + F.pct.toFixed(2) + "%</span>" : "") + "</div>" + (F.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + a.muted + '">主力净流入占比 </span><span style="color:' + k + '">' + F.ratio.toFixed(2) + "%</span></div>" : ""), x.style.display = "block";
      const P = p.current, b = P.getBoundingClientRect(), ue = x.offsetWidth, H = x.offsetHeight;
      let N = T.clientX - b.left + 12, te = T.clientY - b.top - H - 8;
      N + ue > b.width - 6 && (N = T.clientX - b.left - ue - 12), N < 4 && (N = 4), te < 4 && (te = T.clientY - b.top + 16), te + H > b.height - 2 && (te = b.height - H - 2), te < 2 && (te = 2), x.style.left = N + "px", x.style.top = te + "px";
    }
    function w() {
      h.current !== -1 && (h.current = -1, v()), x.style.display = "none";
    }
    function C() {
      const T = f.current;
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
      /* @__PURE__ */ D.jsx("div", { ref: c, style: {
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
function Yg() {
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
  }), [l, o] = X.useState([]), [i, a] = X.useState({}), [s, u] = X.useState(0), [p, c] = X.useState(""), [f, h] = X.useState(() => {
    try {
      const E = JSON.parse(sessionStorage.getItem("moneyflow.boardMap") || "null");
      if (E && E.date === is() && E.industry) return { industry: E.industry, concepts: E.concepts };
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
    P.current[E] || (P.current[E] = qf[b.current++ % qf.length]);
  }
  function Y(E) {
    o(E.samples), a(E.names), u(E.count), c(E.date), k(E.trading);
  }
  async function ne(E, A = !1) {
    if (A) {
      const re = H.current[E];
      if (re) {
        Y(re);
        return;
      }
    }
    const j = await Zr("/api/curve?kind=" + E), G = {
      samples: j.samples || [],
      names: j.names || {},
      count: j.count || 0,
      date: String(j.date || ""),
      trading: !!j.trading
    };
    H.current[E] = G, Y(G);
  }
  const V = X.useRef(!1), ae = X.useRef({ industry: null, concept: null }), Fe = X.useRef({});
  async function Te(E, A) {
    const j = l.length ? l[l.length - 1] : null, G = A.filter((re) => !(j && j.data[re] != null) && !Fe.current[re]);
    if (G.length) {
      G.forEach((re) => {
        Fe.current[re] = !0;
      });
      try {
        const ze = (await Promise.all(G.map(async (ie) => {
          const le = await Zr("/em/fflow?secid=90." + ie + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: ie, rows: le && le.rows || [] };
        }))).filter((ie) => ie.rows.length);
        if (!ze.length) return;
        o((ie) => {
          const le = {};
          ie.forEach((_t) => {
            le[_t.t] = { ..._t.data };
          });
          const $t = nd();
          return ze.forEach(({ code: _t, rows: Xr }) => {
            Xr.forEach(($n) => {
              const Sn = String($n.date || "");
              if (!Sn.startsWith($t)) return;
              const nn = Math.floor(new Date(Sn.replace(" ", "T")).getTime() / 1e3);
              le[nn] || (le[nn] = {}), le[nn][_t] = Number($n.main) || 0;
            });
          }), Object.keys(le).map(Number).sort((_t, Xr) => _t - Xr).map((_t) => ({ t: _t, data: le[_t] }));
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
      const ze = (await Promise.all(A.map(async (Qe) => {
        const Qn = await Zr("/em/fflow?secid=90." + Qe + "&klt=5&lmt=200", 15e3).catch(() => null);
        return { code: Qe, rows: Qn && Qn.rows || [] };
      }))).filter((Qe) => Qe.rows.length);
      if (!ze.length) return;
      const ie = String(ze[0].rows[ze[0].rows.length - 1].date).slice(0, 10), le = {};
      ze.forEach(({ code: Qe, rows: Qn }) => {
        Qn.forEach((bc) => {
          const Fc = String(bc.date || "");
          if (!Fc.startsWith(ie)) return;
          const ba = Math.floor(new Date(Fc.replace(" ", "T")).getTime() / 1e3);
          le[ba] || (le[ba] = {}), le[ba][Qe] = Number(bc.main) || 0;
        });
      });
      const $t = Object.keys(le).map(Number).sort((Qe, Qn) => Qe - Qn);
      if (!$t.length) return;
      const _t = $t.filter((Qe) => ze.every(({ code: Qn }) => le[Qe][Qn] != null)), $n = (_t.length >= 2 ? _t : $t).map((Qe) => ({ t: Qe, data: le[Qe] })), Sn = {}, nn = g[E];
      (nn ? [...nn.rowsIn, ...nn.rowsOut] : []).forEach((Qe) => {
        Qe.name && (Sn[Qe.code] = Qe.name);
      });
      const Bl = {
        samples: $n,
        names: Sn,
        count: $n.length,
        date: ie.replace(/-/g, ""),
        trading: !1
      };
      ae.current[E] = { boards: j, snap: Bl }, Y(Bl);
    } finally {
      V.current = !1;
    }
  }
  async function q() {
    if (!f)
      try {
        const E = await Zr("/api/board-map", 3e4);
        if (E && E.date && E.industry && Object.keys(E.industry).length) {
          const A = { industry: E.industry, concepts: E.concepts || {} };
          h(A);
          try {
            sessionStorage.setItem("moneyflow.boardMap", JSON.stringify({ date: is(), ...A }));
          } catch {
          }
        }
      } catch {
      }
  }
  async function K() {
    const E = ["stock", "industry", "concept"], A = (j, G) => {
      const re = {};
      E.forEach((ze, ie) => {
        const le = j[ie * 2], $t = j[ie * 2 + 1];
        re[ze] = {
          total: le.total,
          ts: le.ts,
          metric: G ? G(ie) : String(le.metric || "f62"),
          rowsIn: le.rows || [],
          rowsOut: $t.rows || []
        };
      }), m(re);
    };
    try {
      const j = await Promise.all(E.flatMap((G) => [
        Zr("/api/rank?kind=" + G + "&po=1"),
        Zr("/api/rank?kind=" + G + "&po=0")
      ]));
      return A(j), k(!!j[0].trading), v("local"), "local";
    } catch {
      let G = await Promise.all(E.flatMap((re) => [ci(re, "1"), ci(re, "0")]));
      return G.every((re) => !(re.rows || []).some((ze) => ze.main != null)) && G.some((re) => (re.rows || []).some((ze) => ze.main5 != null)) ? (G = await Promise.all(E.flatMap((re) => [ci(re, "1", "f164"), ci(re, "0", "f164")])), A(G, () => "f164")) : A(G, () => "f62"), k(!1), v("jsonp"), "jsonp";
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
        ]), f || await q();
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
          }), G.length && await Te(E, G);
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
    if (!jg(N.current)) return;
    if (ed()) {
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
  const Ne = te ?? !0, $ = X.useMemo(() => B === "host" && M ? M : Ne ? u0 : c0, [B, M, Ne]);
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
          const re = Og(G);
          re != null && re < 0.5 === E && (A = Ag(E, j));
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
    const E = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", la);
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
    }), ed() && ne(E).catch(() => {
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
        if (Object.keys(j).length >= Rg) return A;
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
  }, Ce = Object.keys(d), Lt = [], Tt = [], Je = g[e];
  Je && (Je.rowsIn.slice(0, 10).forEach((E) => {
    E.main != null && Lt.push(E.code);
  }), Je.rowsOut.slice(0, 10).forEach((E) => {
    E.main != null && Tt.push(E.code);
  }));
  const mt = [];
  [...Lt, ...Tt, ...Ce].forEach((E) => {
    !w[E] && !mt.includes(E) && mt.push(E);
  }), mt.forEach((E) => Q(E));
  const de = g[n];
  function vt(E, A) {
    const j = g[E];
    if (!j) return [];
    const G = j.metric === "f164", re = (ie) => G ? ie.main5 : ie.main, ze = (ie) => ie.slice(0, A).map((le) => ({ code: le.code, name: le.name, v: re(le), ratio: le.ratio, pct: le.pct })).filter((le) => le.v != null && !isNaN(le.v));
    return [...ze(j.rowsIn), ...ze(j.rowsOut)];
  }
  const Vt = (E, A) => {
    var j;
    return "净流入/净流出 前" + A + (((j = g[E]) == null ? void 0 : j.metric) === "f164" ? " · 5日" : "");
  }, oe = (E) => (A) => os({ code: A.code, name: A.name }, E), Se = S ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : de ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: W.chip, bc: W.border, fg: W.muted }, st = { stock: "个股", industry: "行业", concept: "概念" }[n], Ct = (de == null ? void 0 : de.metric) === "f164", tn = x === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", Vn = S || (de ? _ ? "刷新中…" : `${st} ${de.total} 个 · 曲线${p && p !== nd() ? `(${p.slice(4, 6)}-${p.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (Ct ? " · 今日未生成(按5日主力)" : "") + tn : "初始化…");
  return /* @__PURE__ */ D.jsxs("div", { ref: N, style: { ...je, height: "100vh", display: "flex", flexDirection: "column", background: W.bg, color: W.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: W.card, borderBottom: "1px solid " + W.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ D.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: W.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ D.jsx("span", { title: Vn, style: {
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
      }, children: Vn }),
      de && !S && /* @__PURE__ */ D.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: W.text, flex: "none" }, children: [
        "数据日 ",
        is(),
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
          children: B === "host" ? "🖥 跟随面板" : Ne ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ D.jsx("button", { style: nt, title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", onClick: Ae, children: "⚙ 代理" }),
      /* @__PURE__ */ D.jsx("button", { style: nt, disabled: _, onClick: () => ge(), children: "立即刷新" })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 auto", minHeight: 0, margin: "8px 12px 0", display: "flex", gap: 8 }, children: [
      /* @__PURE__ */ D.jsx(
        $g,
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
          as,
          {
            title: "行业资金流",
            note: Vt("industry", 5),
            bars: vt("industry", 5),
            sel: d,
            selColors: P.current,
            onOpen: oe("industry"),
            pal: $,
            night: Ne
          }
        ),
        /* @__PURE__ */ D.jsx(
          as,
          {
            title: "概念资金流",
            note: Vt("concept", 5),
            bars: vt("concept", 5),
            sel: d,
            selColors: P.current,
            onOpen: oe("concept"),
            pal: $,
            night: Ne
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ D.jsx(
      as,
      {
        title: "个股资金流",
        note: Vt("stock", 15),
        bars: vt("stock", 15),
        sel: d,
        selColors: P.current,
        onOpen: oe("stock"),
        pal: $,
        night: Ne
      }
    ) }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: de ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
      /* @__PURE__ */ D.jsx(
        od,
        {
          title: "净流入榜",
          rows: de.rowsIn,
          metric: de.metric,
          kind: n,
          sel: d,
          colors: P.current,
          onToggle: at,
          boardMap: f,
          onOpen: (E) => os(E, n)
        }
      ),
      /* @__PURE__ */ D.jsx(
        od,
        {
          title: "净流出榜",
          rows: de.rowsOut,
          metric: de.metric,
          kind: n,
          sel: d,
          colors: P.current,
          onToggle: at,
          boardMap: f,
          onOpen: (E) => os(E, n)
        }
      )
    ] }) : /* @__PURE__ */ D.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + W.borderSoft, borderRadius: 10, background: W.card, color: W.muted, fontSize: 13 }, children: S ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", textAlign: "center", color: W.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ D.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Ae, children: la }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const Gg = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = xh(e);
        return Lg(e), t.render(/* @__PURE__ */ D.jsx(Yg, {})), () => t.unmount();
      }
    }
  ],
  navigation: [
    { id: "moneyflow", routeId: "moneyflow", label: "实时资金流", icon: "Activity" }
  ]
};
export {
  Gg as default
};
