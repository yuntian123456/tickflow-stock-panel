var cd = { exports: {} }, sa = {}, fd = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Do = Symbol.for("react.element"), v0 = Symbol.for("react.portal"), g0 = Symbol.for("react.fragment"), y0 = Symbol.for("react.strict_mode"), x0 = Symbol.for("react.profiler"), w0 = Symbol.for("react.provider"), k0 = Symbol.for("react.context"), S0 = Symbol.for("react.forward_ref"), E0 = Symbol.for("react.suspense"), T0 = Symbol.for("react.memo"), C0 = Symbol.for("react.lazy"), Bc = Symbol.iterator;
function _0(e) {
  return e === null || typeof e != "object" ? null : (e = Bc && e[Bc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var dd = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, pd = Object.assign, hd = {};
function bl(e, t, n) {
  this.props = e, this.context = t, this.refs = hd, this.updater = n || dd;
}
bl.prototype.isReactComponent = {};
bl.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
bl.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function md() {
}
md.prototype = bl.prototype;
function mu(e, t, n) {
  this.props = e, this.context = t, this.refs = hd, this.updater = n || dd;
}
var vu = mu.prototype = new md();
vu.constructor = mu;
pd(vu, bl.prototype);
vu.isPureReactComponent = !0;
var Rc = Array.isArray, vd = Object.prototype.hasOwnProperty, gu = { current: null }, gd = { key: !0, ref: !0, __self: !0, __source: !0 };
function yd(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) vd.call(t, r) && !gd.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var s = Array(a), u = 0; u < a; u++) s[u] = arguments[u + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in a = e.defaultProps, a) l[r] === void 0 && (l[r] = a[r]);
  return { $$typeof: Do, type: e, key: o, ref: i, props: l, _owner: gu.current };
}
function M0(e, t) {
  return { $$typeof: Do, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function yu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Do;
}
function I0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Ac = /\/+/g;
function Na(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? I0("" + e.key) : t.toString(36);
}
function mi(e, t, n, r, l) {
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
        case Do:
        case v0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Na(i, 0) : r, Rc(l) ? (n = "", e != null && (n = e.replace(Ac, "$&/") + "/"), mi(l, t, n, "", function(u) {
    return u;
  })) : l != null && (yu(l) && (l = M0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Ac, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Rc(e)) for (var a = 0; a < e.length; a++) {
    o = e[a];
    var s = r + Na(o, a);
    i += mi(o, t, n, s, l);
  }
  else if (s = _0(e), typeof s == "function") for (e = s.call(e), a = 0; !(o = e.next()).done; ) o = o.value, s = r + Na(o, a++), i += mi(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Qo(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return mi(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function P0(e) {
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
var St = { current: null }, vi = { transition: null }, b0 = { ReactCurrentDispatcher: St, ReactCurrentBatchConfig: vi, ReactCurrentOwner: gu };
function xd() {
  throw Error("act(...) is not supported in production builds of React.");
}
ce.Children = { map: Qo, forEach: function(e, t, n) {
  Qo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Qo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Qo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!yu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
ce.Component = bl;
ce.Fragment = g0;
ce.Profiler = x0;
ce.PureComponent = mu;
ce.StrictMode = y0;
ce.Suspense = E0;
ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = b0;
ce.act = xd;
ce.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = pd({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = gu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
    for (s in t) vd.call(t, s) && !gd.hasOwnProperty(s) && (r[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    a = Array(s);
    for (var u = 0; u < s; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: Do, type: e.type, key: l, ref: o, props: r, _owner: i };
};
ce.createContext = function(e) {
  return e = { $$typeof: k0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: w0, _context: e }, e.Consumer = e;
};
ce.createElement = yd;
ce.createFactory = function(e) {
  var t = yd.bind(null, e);
  return t.type = e, t;
};
ce.createRef = function() {
  return { current: null };
};
ce.forwardRef = function(e) {
  return { $$typeof: S0, render: e };
};
ce.isValidElement = yu;
ce.lazy = function(e) {
  return { $$typeof: C0, _payload: { _status: -1, _result: e }, _init: P0 };
};
ce.memo = function(e, t) {
  return { $$typeof: T0, type: e, compare: t === void 0 ? null : t };
};
ce.startTransition = function(e) {
  var t = vi.transition;
  vi.transition = {};
  try {
    e();
  } finally {
    vi.transition = t;
  }
};
ce.unstable_act = xd;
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
fd.exports = ce;
var X = fd.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var F0 = X, N0 = Symbol.for("react.element"), L0 = Symbol.for("react.fragment"), z0 = Object.prototype.hasOwnProperty, D0 = F0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, B0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function wd(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) z0.call(t, r) && !B0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: N0, type: e, key: o, ref: i, props: l, _owner: D0.current };
}
sa.Fragment = L0;
sa.jsx = wd;
sa.jsxs = wd;
cd.exports = sa;
var D = cd.exports, kd = { exports: {} }, Ut = {}, Sd = { exports: {} }, Ed = {};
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
  function t(L, M) {
    var R = L.length;
    L.push(M);
    e: for (; 0 < R; ) {
      var B = R - 1 >>> 1, W = L[B];
      if (0 < l(W, M)) L[B] = M, L[R] = W, R = B;
      else break e;
    }
  }
  function n(L) {
    return L.length === 0 ? null : L[0];
  }
  function r(L) {
    if (L.length === 0) return null;
    var M = L[0], R = L.pop();
    if (R !== M) {
      L[0] = R;
      e: for (var B = 0, W = L.length, fe = W >>> 1; B < fe; ) {
        var Q = 2 * (B + 1) - 1, Y = L[Q], ne = Q + 1, $ = L[ne];
        if (0 > l(Y, R)) ne < W && 0 > l($, Y) ? (L[B] = $, L[ne] = R, B = ne) : (L[B] = Y, L[Q] = R, B = Q);
        else if (ne < W && 0 > l($, R)) L[B] = $, L[ne] = R, B = ne;
        else break e;
      }
    }
    return M;
  }
  function l(L, M) {
    var R = L.sortIndex - M.sortIndex;
    return R !== 0 ? R : L.id - M.id;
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
  var s = [], u = [], d = 1, f = null, c = 3, h = !1, g = !1, m = !1, x = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, p = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function y(L) {
    for (var M = n(u); M !== null; ) {
      if (M.callback === null) r(u);
      else if (M.startTime <= L) r(u), M.sortIndex = M.expirationTime, t(s, M);
      else break;
      M = n(u);
    }
  }
  function w(L) {
    if (m = !1, y(L), !g) if (n(s) !== null) g = !0, N(C);
    else {
      var M = n(u);
      M !== null && te(w, M.startTime - L);
    }
  }
  function C(L, M) {
    g = !1, m && (m = !1, v(_), _ = -1), h = !0;
    var R = c;
    try {
      for (y(M), f = n(s); f !== null && (!(f.expirationTime > M) || L && !k()); ) {
        var B = f.callback;
        if (typeof B == "function") {
          f.callback = null, c = f.priorityLevel;
          var W = B(f.expirationTime <= M);
          M = e.unstable_now(), typeof W == "function" ? f.callback = W : f === n(s) && r(s), y(M);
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
      var L = e.unstable_now();
      I = L;
      var M = !0;
      try {
        M = T(!0, L);
      } finally {
        M ? b() : (S = !1, T = null);
      }
    } else S = !1;
  }
  var b;
  if (typeof p == "function") b = function() {
    p(P);
  };
  else if (typeof MessageChannel < "u") {
    var ue = new MessageChannel(), H = ue.port2;
    ue.port1.onmessage = P, b = function() {
      H.postMessage(null);
    };
  } else b = function() {
    x(P, 0);
  };
  function N(L) {
    T = L, S || (S = !0, b());
  }
  function te(L, M) {
    _ = x(function() {
      L(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
    L.callback = null;
  }, e.unstable_continueExecution = function() {
    g || h || (g = !0, N(C));
  }, e.unstable_forceFrameRate = function(L) {
    0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < L ? Math.floor(1e3 / L) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return c;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(L) {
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
      return L();
    } finally {
      c = R;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(L, M) {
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
    var R = c;
    c = L;
    try {
      return M();
    } finally {
      c = R;
    }
  }, e.unstable_scheduleCallback = function(L, M, R) {
    var B = e.unstable_now();
    switch (typeof R == "object" && R !== null ? (R = R.delay, R = typeof R == "number" && 0 < R ? B + R : B) : R = B, L) {
      case 1:
        var W = -1;
        break;
      case 2:
        W = 250;
        break;
      case 5:
        W = 1073741823;
        break;
      case 4:
        W = 1e4;
        break;
      default:
        W = 5e3;
    }
    return W = R + W, L = { id: d++, callback: M, priorityLevel: L, startTime: R, expirationTime: W, sortIndex: -1 }, R > B ? (L.sortIndex = R, t(u, L), n(s) === null && L === n(u) && (m ? (v(_), _ = -1) : m = !0, te(w, R - B))) : (L.sortIndex = W, t(s, L), g || h || (g = !0, N(C))), L;
  }, e.unstable_shouldYield = k, e.unstable_wrapCallback = function(L) {
    var M = c;
    return function() {
      var R = c;
      c = M;
      try {
        return L.apply(this, arguments);
      } finally {
        c = R;
      }
    };
  };
})(Ed);
Sd.exports = Ed;
var R0 = Sd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var A0 = X, Wt = R0;
function z(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Td = /* @__PURE__ */ new Set(), uo = {};
function $r(e, t) {
  Sl(e, t), Sl(e + "Capture", t);
}
function Sl(e, t) {
  for (uo[e] = t, e = 0; e < t.length; e++) Td.add(t[e]);
}
var Rn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), us = Object.prototype.hasOwnProperty, O0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Oc = {}, jc = {};
function j0(e) {
  return us.call(jc, e) ? !0 : us.call(Oc, e) ? !1 : O0.test(e) ? jc[e] = !0 : (Oc[e] = !0, !1);
}
function H0(e, t, n, r) {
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
function K0(e, t, n, r) {
  if (t === null || typeof t > "u" || H0(e, t, n, r)) return !0;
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
var xu = /[\-:]([a-z])/g;
function wu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    xu,
    wu
  );
  it[t] = new Et(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(xu, wu);
  it[t] = new Et(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(xu, wu);
  it[t] = new Et(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  it[e] = new Et(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
it.xlinkHref = new Et("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  it[e] = new Et(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ku(e, t, n, r) {
  var l = it.hasOwnProperty(t) ? it[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (K0(t, n, l, r) && (n = null), r || l === null ? j0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Wn = A0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Yo = Symbol.for("react.element"), tl = Symbol.for("react.portal"), nl = Symbol.for("react.fragment"), Su = Symbol.for("react.strict_mode"), cs = Symbol.for("react.profiler"), Cd = Symbol.for("react.provider"), _d = Symbol.for("react.context"), Eu = Symbol.for("react.forward_ref"), fs = Symbol.for("react.suspense"), ds = Symbol.for("react.suspense_list"), Tu = Symbol.for("react.memo"), qn = Symbol.for("react.lazy"), Md = Symbol.for("react.offscreen"), Hc = Symbol.iterator;
function Rl(e) {
  return e === null || typeof e != "object" ? null : (e = Hc && e[Hc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Re = Object.assign, La;
function Yl(e) {
  if (La === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    La = t && t[1] || "";
  }
  return `
` + La + e;
}
var za = !1;
function Da(e, t) {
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
function W0(e) {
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
    case Su:
      return "StrictMode";
    case fs:
      return "Suspense";
    case ds:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case _d:
      return (e.displayName || "Context") + ".Consumer";
    case Cd:
      return (e._context.displayName || "Context") + ".Provider";
    case Eu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Tu:
      return t = e.displayName || null, t !== null ? t : ps(e.type) || "Memo";
    case qn:
      t = e._payload, e = e._init;
      try {
        return ps(e(t));
      } catch {
      }
  }
  return null;
}
function U0(e) {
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
      return t === Su ? "StrictMode" : "Mode";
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
function mr(e) {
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
function Id(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function $0(e) {
  var t = Id(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Go(e) {
  e._valueTracker || (e._valueTracker = $0(e));
}
function Pd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Id(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Li(e) {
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
function Kc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = mr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function bd(e, t) {
  t = t.checked, t != null && ku(e, "checked", t, !1);
}
function ms(e, t) {
  bd(e, t);
  var n = mr(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? vs(e, t.type, n) : t.hasOwnProperty("defaultValue") && vs(e, t.type, mr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Wc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function vs(e, t, n) {
  (t !== "number" || Li(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Gl = Array.isArray;
function hl(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + mr(n), t = null, l = 0; l < e.length; l++) {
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
  if (t.dangerouslySetInnerHTML != null) throw Error(z(91));
  return Re({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Uc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(z(92));
      if (Gl(n)) {
        if (1 < n.length) throw Error(z(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: mr(n) };
}
function Fd(e, t) {
  var n = mr(t.value), r = mr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function $c(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Nd(e) {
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
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Nd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Xo, Ld = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Xo = Xo || document.createElement("div"), Xo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Xo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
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
}, V0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(ql).forEach(function(e) {
  V0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), ql[t] = ql[e];
  });
});
function zd(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ql.hasOwnProperty(e) && ql[e] ? ("" + t).trim() : t + "px";
}
function Dd(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = zd(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var Q0 = Re({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function xs(e, t) {
  if (t) {
    if (Q0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(z(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(z(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(z(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(z(62));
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
function Cu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Ss = null, ml = null, vl = null;
function Vc(e) {
  if (e = Ao(e)) {
    if (typeof Ss != "function") throw Error(z(280));
    var t = e.stateNode;
    t && (t = pa(t), Ss(e.stateNode, e.type, t));
  }
}
function Bd(e) {
  ml ? vl ? vl.push(e) : vl = [e] : ml = e;
}
function Rd() {
  if (ml) {
    var e = ml, t = vl;
    if (vl = ml = null, Vc(e), t) for (e = 0; e < t.length; e++) Vc(t[e]);
  }
}
function Ad(e, t) {
  return e(t);
}
function Od() {
}
var Ba = !1;
function jd(e, t, n) {
  if (Ba) return e(t, n);
  Ba = !0;
  try {
    return Ad(e, t, n);
  } finally {
    Ba = !1, (ml !== null || vl !== null) && (Od(), Rd());
  }
}
function fo(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = pa(n);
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
  if (n && typeof n != "function") throw Error(z(231, t, typeof n));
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
function Y0(e, t, n, r, l, o, i, a, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (d) {
    this.onError(d);
  }
}
var eo = !1, zi = null, Di = !1, Ts = null, G0 = { onError: function(e) {
  eo = !0, zi = e;
} };
function X0(e, t, n, r, l, o, i, a, s) {
  eo = !1, zi = null, Y0.apply(G0, arguments);
}
function J0(e, t, n, r, l, o, i, a, s) {
  if (X0.apply(this, arguments), eo) {
    if (eo) {
      var u = zi;
      eo = !1, zi = null;
    } else throw Error(z(198));
    Di || (Di = !0, Ts = u);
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
function Hd(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Qc(e) {
  if (Vr(e) !== e) throw Error(z(188));
}
function Z0(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Vr(e), t === null) throw Error(z(188));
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
        if (o === n) return Qc(l), e;
        if (o === r) return Qc(l), t;
        o = o.sibling;
      }
      throw Error(z(188));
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
        if (!i) throw Error(z(189));
      }
    }
    if (n.alternate !== r) throw Error(z(190));
  }
  if (n.tag !== 3) throw Error(z(188));
  return n.stateNode.current === n ? e : t;
}
function Kd(e) {
  return e = Z0(e), e !== null ? Wd(e) : null;
}
function Wd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Wd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Ud = Wt.unstable_scheduleCallback, Yc = Wt.unstable_cancelCallback, q0 = Wt.unstable_shouldYield, em = Wt.unstable_requestPaint, $e = Wt.unstable_now, tm = Wt.unstable_getCurrentPriorityLevel, _u = Wt.unstable_ImmediatePriority, $d = Wt.unstable_UserBlockingPriority, Bi = Wt.unstable_NormalPriority, nm = Wt.unstable_LowPriority, Vd = Wt.unstable_IdlePriority, ua = null, wn = null;
function rm(e) {
  if (wn && typeof wn.onCommitFiberRoot == "function") try {
    wn.onCommitFiberRoot(ua, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var un = Math.clz32 ? Math.clz32 : im, lm = Math.log, om = Math.LN2;
function im(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (lm(e) / om | 0) | 0;
}
var Jo = 64, Zo = 4194304;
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
function Ri(e, t) {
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
function am(e, t) {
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
function sm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - un(o), a = 1 << i, s = l[i];
    s === -1 ? (!(a & n) || a & r) && (l[i] = am(a, t)) : s <= t && (e.expiredLanes |= a), o &= ~a;
  }
}
function Cs(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Qd() {
  var e = Jo;
  return Jo <<= 1, !(Jo & 4194240) && (Jo = 64), e;
}
function Ra(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Bo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - un(t), e[t] = n;
}
function um(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - un(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Mu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - un(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var ye = 0;
function Yd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Gd, Iu, Xd, Jd, Zd, _s = !1, qo = [], ar = null, sr = null, ur = null, po = /* @__PURE__ */ new Map(), ho = /* @__PURE__ */ new Map(), nr = [], cm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Gc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      ar = null;
      break;
    case "dragenter":
    case "dragleave":
      sr = null;
      break;
    case "mouseover":
    case "mouseout":
      ur = null;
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
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Ao(t), t !== null && Iu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function fm(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return ar = Ol(ar, e, t, n, r, l), !0;
    case "dragenter":
      return sr = Ol(sr, e, t, n, r, l), !0;
    case "mouseover":
      return ur = Ol(ur, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return po.set(o, Ol(po.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, ho.set(o, Ol(ho.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function qd(e) {
  var t = br(e.target);
  if (t !== null) {
    var n = Vr(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Hd(n), t !== null) {
          e.blockedOn = t, Zd(e.priority, function() {
            Xd(n);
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
function gi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ms(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ks = r, n.target.dispatchEvent(r), ks = null;
    } else return t = Ao(n), t !== null && Iu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Xc(e, t, n) {
  gi(e) && n.delete(t);
}
function dm() {
  _s = !1, ar !== null && gi(ar) && (ar = null), sr !== null && gi(sr) && (sr = null), ur !== null && gi(ur) && (ur = null), po.forEach(Xc), ho.forEach(Xc);
}
function jl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, _s || (_s = !0, Wt.unstable_scheduleCallback(Wt.unstable_NormalPriority, dm)));
}
function mo(e) {
  function t(l) {
    return jl(l, e);
  }
  if (0 < qo.length) {
    jl(qo[0], e);
    for (var n = 1; n < qo.length; n++) {
      var r = qo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (ar !== null && jl(ar, e), sr !== null && jl(sr, e), ur !== null && jl(ur, e), po.forEach(t), ho.forEach(t), n = 0; n < nr.length; n++) r = nr[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < nr.length && (n = nr[0], n.blockedOn === null); ) qd(n), n.blockedOn === null && nr.shift();
}
var gl = Wn.ReactCurrentBatchConfig, Ai = !0;
function pm(e, t, n, r) {
  var l = ye, o = gl.transition;
  gl.transition = null;
  try {
    ye = 1, Pu(e, t, n, r);
  } finally {
    ye = l, gl.transition = o;
  }
}
function hm(e, t, n, r) {
  var l = ye, o = gl.transition;
  gl.transition = null;
  try {
    ye = 4, Pu(e, t, n, r);
  } finally {
    ye = l, gl.transition = o;
  }
}
function Pu(e, t, n, r) {
  if (Ai) {
    var l = Ms(e, t, n, r);
    if (l === null) Qa(e, t, r, Oi, n), Gc(e, r);
    else if (fm(l, e, t, n, r)) r.stopPropagation();
    else if (Gc(e, r), t & 4 && -1 < cm.indexOf(e)) {
      for (; l !== null; ) {
        var o = Ao(l);
        if (o !== null && Gd(o), o = Ms(e, t, n, r), o === null && Qa(e, t, r, Oi, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Qa(e, t, r, null, n);
  }
}
var Oi = null;
function Ms(e, t, n, r) {
  if (Oi = null, e = Cu(r), e = br(e), e !== null) if (t = Vr(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Hd(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Oi = e, null;
}
function ep(e) {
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
      switch (tm()) {
        case _u:
          return 1;
        case $d:
          return 4;
        case Bi:
        case nm:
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
var lr = null, bu = null, yi = null;
function tp() {
  if (yi) return yi;
  var e, t = bu, n = t.length, r, l = "value" in lr ? lr.value : lr.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return yi = l.slice(e, 1 < r ? 1 - r : void 0);
}
function xi(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function ei() {
  return !0;
}
function Jc() {
  return !1;
}
function $t(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(o) : o[a]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ei : Jc, this.isPropagationStopped = Jc, this;
  }
  return Re(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ei);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ei);
  }, persist: function() {
  }, isPersistent: ei }), t;
}
var Fl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Fu = $t(Fl), Ro = Re({}, Fl, { view: 0, detail: 0 }), mm = $t(Ro), Aa, Oa, Hl, ca = Re({}, Ro, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Nu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Hl && (Hl && e.type === "mousemove" ? (Aa = e.screenX - Hl.screenX, Oa = e.screenY - Hl.screenY) : Oa = Aa = 0, Hl = e), Aa);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Oa;
} }), Zc = $t(ca), vm = Re({}, ca, { dataTransfer: 0 }), gm = $t(vm), ym = Re({}, Ro, { relatedTarget: 0 }), ja = $t(ym), xm = Re({}, Fl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), wm = $t(xm), km = Re({}, Fl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Sm = $t(km), Em = Re({}, Fl, { data: 0 }), qc = $t(Em), Tm = {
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
}, Cm = {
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
}, _m = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Mm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = _m[e]) ? !!t[e] : !1;
}
function Nu() {
  return Mm;
}
var Im = Re({}, Ro, { key: function(e) {
  if (e.key) {
    var t = Tm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = xi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Cm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Nu, charCode: function(e) {
  return e.type === "keypress" ? xi(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? xi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Pm = $t(Im), bm = Re({}, ca, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ef = $t(bm), Fm = Re({}, Ro, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Nu }), Nm = $t(Fm), Lm = Re({}, Fl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), zm = $t(Lm), Dm = Re({}, ca, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Bm = $t(Dm), Rm = [9, 13, 27, 32], Lu = Rn && "CompositionEvent" in window, to = null;
Rn && "documentMode" in document && (to = document.documentMode);
var Am = Rn && "TextEvent" in window && !to, np = Rn && (!Lu || to && 8 < to && 11 >= to), tf = " ", nf = !1;
function rp(e, t) {
  switch (e) {
    case "keyup":
      return Rm.indexOf(t.keyCode) !== -1;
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
function lp(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var rl = !1;
function Om(e, t) {
  switch (e) {
    case "compositionend":
      return lp(t);
    case "keypress":
      return t.which !== 32 ? null : (nf = !0, tf);
    case "textInput":
      return e = t.data, e === tf && nf ? null : e;
    default:
      return null;
  }
}
function jm(e, t) {
  if (rl) return e === "compositionend" || !Lu && rp(e, t) ? (e = tp(), yi = bu = lr = null, rl = !1, e) : null;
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
      return np && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Hm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function rf(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Hm[e.type] : t === "textarea";
}
function op(e, t, n, r) {
  Bd(r), t = ji(t, "onChange"), 0 < t.length && (n = new Fu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var no = null, vo = null;
function Km(e) {
  vp(e, 0);
}
function fa(e) {
  var t = il(e);
  if (Pd(t)) return e;
}
function Wm(e, t) {
  if (e === "change") return t;
}
var ip = !1;
if (Rn) {
  var Ha;
  if (Rn) {
    var Ka = "oninput" in document;
    if (!Ka) {
      var lf = document.createElement("div");
      lf.setAttribute("oninput", "return;"), Ka = typeof lf.oninput == "function";
    }
    Ha = Ka;
  } else Ha = !1;
  ip = Ha && (!document.documentMode || 9 < document.documentMode);
}
function of() {
  no && (no.detachEvent("onpropertychange", ap), vo = no = null);
}
function ap(e) {
  if (e.propertyName === "value" && fa(vo)) {
    var t = [];
    op(t, vo, e, Cu(e)), jd(Km, t);
  }
}
function Um(e, t, n) {
  e === "focusin" ? (of(), no = t, vo = n, no.attachEvent("onpropertychange", ap)) : e === "focusout" && of();
}
function $m(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return fa(vo);
}
function Vm(e, t) {
  if (e === "click") return fa(t);
}
function Qm(e, t) {
  if (e === "input" || e === "change") return fa(t);
}
function Ym(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var fn = typeof Object.is == "function" ? Object.is : Ym;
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
function af(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function sf(e, t) {
  var n = af(e);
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
    n = af(n);
  }
}
function sp(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function up() {
  for (var e = window, t = Li(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Li(e.document);
  }
  return t;
}
function zu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Gm(e) {
  var t = up(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && sp(n.ownerDocument.documentElement, n)) {
    if (r !== null && zu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = sf(n, o);
        var i = sf(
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
var Xm = Rn && "documentMode" in document && 11 >= document.documentMode, ll = null, Is = null, ro = null, Ps = !1;
function uf(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ps || ll == null || ll !== Li(r) || (r = ll, "selectionStart" in r && zu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), ro && go(ro, r) || (ro = r, r = ji(Is, "onSelect"), 0 < r.length && (t = new Fu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = ll)));
}
function ti(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var ol = { animationend: ti("Animation", "AnimationEnd"), animationiteration: ti("Animation", "AnimationIteration"), animationstart: ti("Animation", "AnimationStart"), transitionend: ti("Transition", "TransitionEnd") }, Wa = {}, cp = {};
Rn && (cp = document.createElement("div").style, "AnimationEvent" in window || (delete ol.animationend.animation, delete ol.animationiteration.animation, delete ol.animationstart.animation), "TransitionEvent" in window || delete ol.transitionend.transition);
function da(e) {
  if (Wa[e]) return Wa[e];
  if (!ol[e]) return e;
  var t = ol[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in cp) return Wa[e] = t[n];
  return e;
}
var fp = da("animationend"), dp = da("animationiteration"), pp = da("animationstart"), hp = da("transitionend"), mp = /* @__PURE__ */ new Map(), cf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function yr(e, t) {
  mp.set(e, t), $r(t, [e]);
}
for (var Ua = 0; Ua < cf.length; Ua++) {
  var $a = cf[Ua], Jm = $a.toLowerCase(), Zm = $a[0].toUpperCase() + $a.slice(1);
  yr(Jm, "on" + Zm);
}
yr(fp, "onAnimationEnd");
yr(dp, "onAnimationIteration");
yr(pp, "onAnimationStart");
yr("dblclick", "onDoubleClick");
yr("focusin", "onFocus");
yr("focusout", "onBlur");
yr(hp, "onTransitionEnd");
Sl("onMouseEnter", ["mouseout", "mouseover"]);
Sl("onMouseLeave", ["mouseout", "mouseover"]);
Sl("onPointerEnter", ["pointerout", "pointerover"]);
Sl("onPointerLeave", ["pointerout", "pointerover"]);
$r("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
$r("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
$r("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
$r("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
$r("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
$r("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Jl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), qm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jl));
function ff(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, J0(r, t, void 0, e), e.currentTarget = null;
}
function vp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var a = r[i], s = a.instance, u = a.currentTarget;
        if (a = a.listener, s !== o && l.isPropagationStopped()) break e;
        ff(l, a, u), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (a = r[i], s = a.instance, u = a.currentTarget, a = a.listener, s !== o && l.isPropagationStopped()) break e;
        ff(l, a, u), o = s;
      }
    }
  }
  if (Di) throw e = Ts, Di = !1, Ts = null, e;
}
function Me(e, t) {
  var n = t[zs];
  n === void 0 && (n = t[zs] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (gp(t, e, 2, !1), n.add(r));
}
function Va(e, t, n) {
  var r = 0;
  t && (r |= 4), gp(n, e, r, t);
}
var ni = "_reactListening" + Math.random().toString(36).slice(2);
function yo(e) {
  if (!e[ni]) {
    e[ni] = !0, Td.forEach(function(n) {
      n !== "selectionchange" && (qm.has(n) || Va(n, !1, e), Va(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[ni] || (t[ni] = !0, Va("selectionchange", !1, t));
  }
}
function gp(e, t, n, r) {
  switch (ep(t)) {
    case 1:
      var l = pm;
      break;
    case 4:
      l = hm;
      break;
    default:
      l = Pu;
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
  jd(function() {
    var u = o, d = Cu(n), f = [];
    e: {
      var c = mp.get(e);
      if (c !== void 0) {
        var h = Fu, g = e;
        switch (e) {
          case "keypress":
            if (xi(n) === 0) break e;
          case "keydown":
          case "keyup":
            h = Pm;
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
            h = Zc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            h = gm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            h = Nm;
            break;
          case fp:
          case dp:
          case pp:
            h = wm;
            break;
          case hp:
            h = zm;
            break;
          case "scroll":
            h = mm;
            break;
          case "wheel":
            h = Bm;
            break;
          case "copy":
          case "cut":
          case "paste":
            h = Sm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            h = ef;
        }
        var m = (t & 4) !== 0, x = !m && e === "scroll", v = m ? c !== null ? c + "Capture" : null : c;
        m = [];
        for (var p = u, y; p !== null; ) {
          y = p;
          var w = y.stateNode;
          if (y.tag === 5 && w !== null && (y = w, v !== null && (w = fo(p, v), w != null && m.push(xo(p, w, y)))), x) break;
          p = p.return;
        }
        0 < m.length && (c = new h(c, g, null, n, d), f.push({ event: c, listeners: m }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (c = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", c && n !== ks && (g = n.relatedTarget || n.fromElement) && (br(g) || g[An])) break e;
        if ((h || c) && (c = d.window === d ? d : (c = d.ownerDocument) ? c.defaultView || c.parentWindow : window, h ? (g = n.relatedTarget || n.toElement, h = u, g = g ? br(g) : null, g !== null && (x = Vr(g), g !== x || g.tag !== 5 && g.tag !== 6) && (g = null)) : (h = null, g = u), h !== g)) {
          if (m = Zc, w = "onMouseLeave", v = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (m = ef, w = "onPointerLeave", v = "onPointerEnter", p = "pointer"), x = h == null ? c : il(h), y = g == null ? c : il(g), c = new m(w, p + "leave", h, n, d), c.target = x, c.relatedTarget = y, w = null, br(d) === u && (m = new m(v, p + "enter", g, n, d), m.target = y, m.relatedTarget = x, w = m), x = w, h && g) t: {
            for (m = h, v = g, p = 0, y = m; y; y = Zr(y)) p++;
            for (y = 0, w = v; w; w = Zr(w)) y++;
            for (; 0 < p - y; ) m = Zr(m), p--;
            for (; 0 < y - p; ) v = Zr(v), y--;
            for (; p--; ) {
              if (m === v || v !== null && m === v.alternate) break t;
              m = Zr(m), v = Zr(v);
            }
            m = null;
          }
          else m = null;
          h !== null && df(f, c, h, m, !1), g !== null && x !== null && df(f, x, g, m, !0);
        }
      }
      e: {
        if (c = u ? il(u) : window, h = c.nodeName && c.nodeName.toLowerCase(), h === "select" || h === "input" && c.type === "file") var C = Wm;
        else if (rf(c)) if (ip) C = Qm;
        else {
          C = $m;
          var S = Um;
        }
        else (h = c.nodeName) && h.toLowerCase() === "input" && (c.type === "checkbox" || c.type === "radio") && (C = Vm);
        if (C && (C = C(e, u))) {
          op(f, C, n, d);
          break e;
        }
        S && S(e, c, u), e === "focusout" && (S = c._wrapperState) && S.controlled && c.type === "number" && vs(c, "number", c.value);
      }
      switch (S = u ? il(u) : window, e) {
        case "focusin":
          (rf(S) || S.contentEditable === "true") && (ll = S, Is = u, ro = null);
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
          Ps = !1, uf(f, n, d);
          break;
        case "selectionchange":
          if (Xm) break;
        case "keydown":
        case "keyup":
          uf(f, n, d);
      }
      var T;
      if (Lu) e: {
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
      else rl ? rp(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
      _ && (np && n.locale !== "ko" && (rl || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && rl && (T = tp()) : (lr = d, bu = "value" in lr ? lr.value : lr.textContent, rl = !0)), S = ji(u, _), 0 < S.length && (_ = new qc(_, e, null, n, d), f.push({ event: _, listeners: S }), T ? _.data = T : (T = lp(n), T !== null && (_.data = T)))), (T = Am ? Om(e, n) : jm(e, n)) && (u = ji(u, "onBeforeInput"), 0 < u.length && (d = new qc("onBeforeInput", "beforeinput", null, n, d), f.push({ event: d, listeners: u }), d.data = T));
    }
    vp(f, t);
  });
}
function xo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function ji(e, t) {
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
function df(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n, s = a.alternate, u = a.stateNode;
    if (s !== null && s === r) break;
    a.tag === 5 && u !== null && (a = u, l ? (s = fo(n, o), s != null && i.unshift(xo(n, s, a))) : l || (s = fo(n, o), s != null && i.push(xo(n, s, a)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var ev = /\r\n?/g, tv = /\u0000|\uFFFD/g;
function pf(e) {
  return (typeof e == "string" ? e : "" + e).replace(ev, `
`).replace(tv, "");
}
function ri(e, t, n) {
  if (t = pf(t), pf(e) !== t && n) throw Error(z(425));
}
function Hi() {
}
var bs = null, Fs = null;
function Ns(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ls = typeof setTimeout == "function" ? setTimeout : void 0, nv = typeof clearTimeout == "function" ? clearTimeout : void 0, hf = typeof Promise == "function" ? Promise : void 0, rv = typeof queueMicrotask == "function" ? queueMicrotask : typeof hf < "u" ? function(e) {
  return hf.resolve(null).then(e).catch(lv);
} : Ls;
function lv(e) {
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
function cr(e) {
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
function mf(e) {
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
var Nl = Math.random().toString(36).slice(2), gn = "__reactFiber$" + Nl, wo = "__reactProps$" + Nl, An = "__reactContainer$" + Nl, zs = "__reactEvents$" + Nl, ov = "__reactListeners$" + Nl, iv = "__reactHandles$" + Nl;
function br(e) {
  var t = e[gn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[An] || n[gn]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = mf(e); e !== null; ) {
        if (n = e[gn]) return n;
        e = mf(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Ao(e) {
  return e = e[gn] || e[An], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function il(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(z(33));
}
function pa(e) {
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
var vr = {}, ht = xr(vr), bt = xr(!1), Ar = vr;
function El(e, t) {
  var n = e.type.contextTypes;
  if (!n) return vr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Ft(e) {
  return e = e.childContextTypes, e != null;
}
function Ki() {
  Ie(bt), Ie(ht);
}
function vf(e, t, n) {
  if (ht.current !== vr) throw Error(z(168));
  Te(ht, t), Te(bt, n);
}
function yp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(z(108, U0(e) || "Unknown", l));
  return Re({}, n, r);
}
function Wi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || vr, Ar = ht.current, Te(ht, e), Te(bt, bt.current), !0;
}
function gf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(z(169));
  n ? (e = yp(e, t, Ar), r.__reactInternalMemoizedMergedChildContext = e, Ie(bt), Ie(ht), Te(ht, e)) : Ie(bt), Te(bt, n);
}
var Tn = null, ha = !1, Ga = !1;
function xp(e) {
  Tn === null ? Tn = [e] : Tn.push(e);
}
function av(e) {
  ha = !0, xp(e);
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
      Tn = null, ha = !1;
    } catch (l) {
      throw Tn !== null && (Tn = Tn.slice(e + 1)), Ud(_u, wr), l;
    } finally {
      ye = t, Ga = !1;
    }
  }
  return null;
}
var sl = [], ul = 0, Ui = null, $i = 0, Gt = [], Xt = 0, Or = null, _n = 1, Mn = "";
function _r(e, t) {
  sl[ul++] = $i, sl[ul++] = Ui, Ui = e, $i = t;
}
function wp(e, t, n) {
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
function Du(e) {
  e.return !== null && (_r(e, 1), wp(e, 1, 0));
}
function Bu(e) {
  for (; e === Ui; ) Ui = sl[--ul], sl[ul] = null, $i = sl[--ul], sl[ul] = null;
  for (; e === Or; ) Or = Gt[--Xt], Gt[Xt] = null, Mn = Gt[--Xt], Gt[Xt] = null, _n = Gt[--Xt], Gt[Xt] = null;
}
var jt = null, Ot = null, Fe = !1, sn = null;
function kp(e, t) {
  var n = Jt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function yf(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, jt = e, Ot = cr(t.firstChild), !0) : !1;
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
      if (!yf(e, t)) {
        if (Bs(e)) throw Error(z(418));
        t = cr(n.nextSibling);
        var r = jt;
        t && yf(e, t) ? kp(r, n) : (e.flags = e.flags & -4097 | 2, Fe = !1, jt = e);
      }
    } else {
      if (Bs(e)) throw Error(z(418));
      e.flags = e.flags & -4097 | 2, Fe = !1, jt = e;
    }
  }
}
function xf(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  jt = e;
}
function li(e) {
  if (e !== jt) return !1;
  if (!Fe) return xf(e), Fe = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ns(e.type, e.memoizedProps)), t && (t = Ot)) {
    if (Bs(e)) throw Sp(), Error(z(418));
    for (; t; ) kp(e, t), t = cr(t.nextSibling);
  }
  if (xf(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(z(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ot = cr(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Ot = null;
    }
  } else Ot = jt ? cr(e.stateNode.nextSibling) : null;
  return !0;
}
function Sp() {
  for (var e = Ot; e; ) e = cr(e.nextSibling);
}
function Tl() {
  Ot = jt = null, Fe = !1;
}
function Ru(e) {
  sn === null ? sn = [e] : sn.push(e);
}
var sv = Wn.ReactCurrentBatchConfig;
function Kl(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(z(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(z(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var a = l.refs;
        i === null ? delete a[o] : a[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(z(284));
    if (!n._owner) throw Error(z(290, e));
  }
  return e;
}
function oi(e, t) {
  throw e = Object.prototype.toString.call(t), Error(z(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function wf(e) {
  var t = e._init;
  return t(e._payload);
}
function Ep(e) {
  function t(v, p) {
    if (e) {
      var y = v.deletions;
      y === null ? (v.deletions = [p], v.flags |= 16) : y.push(p);
    }
  }
  function n(v, p) {
    if (!e) return null;
    for (; p !== null; ) t(v, p), p = p.sibling;
    return null;
  }
  function r(v, p) {
    for (v = /* @__PURE__ */ new Map(); p !== null; ) p.key !== null ? v.set(p.key, p) : v.set(p.index, p), p = p.sibling;
    return v;
  }
  function l(v, p) {
    return v = hr(v, p), v.index = 0, v.sibling = null, v;
  }
  function o(v, p, y) {
    return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < p ? (v.flags |= 2, p) : y) : (v.flags |= 2, p)) : (v.flags |= 1048576, p);
  }
  function i(v) {
    return e && v.alternate === null && (v.flags |= 2), v;
  }
  function a(v, p, y, w) {
    return p === null || p.tag !== 6 ? (p = ns(y, v.mode, w), p.return = v, p) : (p = l(p, y), p.return = v, p);
  }
  function s(v, p, y, w) {
    var C = y.type;
    return C === nl ? d(v, p, y.props.children, w, y.key) : p !== null && (p.elementType === C || typeof C == "object" && C !== null && C.$$typeof === qn && wf(C) === p.type) ? (w = l(p, y.props), w.ref = Kl(v, p, y), w.return = v, w) : (w = _i(y.type, y.key, y.props, null, v.mode, w), w.ref = Kl(v, p, y), w.return = v, w);
  }
  function u(v, p, y, w) {
    return p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation ? (p = rs(y, v.mode, w), p.return = v, p) : (p = l(p, y.children || []), p.return = v, p);
  }
  function d(v, p, y, w, C) {
    return p === null || p.tag !== 7 ? (p = Dr(y, v.mode, w, C), p.return = v, p) : (p = l(p, y), p.return = v, p);
  }
  function f(v, p, y) {
    if (typeof p == "string" && p !== "" || typeof p == "number") return p = ns("" + p, v.mode, y), p.return = v, p;
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case Yo:
          return y = _i(p.type, p.key, p.props, null, v.mode, y), y.ref = Kl(v, null, p), y.return = v, y;
        case tl:
          return p = rs(p, v.mode, y), p.return = v, p;
        case qn:
          var w = p._init;
          return f(v, w(p._payload), y);
      }
      if (Gl(p) || Rl(p)) return p = Dr(p, v.mode, y, null), p.return = v, p;
      oi(v, p);
    }
    return null;
  }
  function c(v, p, y, w) {
    var C = p !== null ? p.key : null;
    if (typeof y == "string" && y !== "" || typeof y == "number") return C !== null ? null : a(v, p, "" + y, w);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Yo:
          return y.key === C ? s(v, p, y, w) : null;
        case tl:
          return y.key === C ? u(v, p, y, w) : null;
        case qn:
          return C = y._init, c(
            v,
            p,
            C(y._payload),
            w
          );
      }
      if (Gl(y) || Rl(y)) return C !== null ? null : d(v, p, y, w, null);
      oi(v, y);
    }
    return null;
  }
  function h(v, p, y, w, C) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return v = v.get(y) || null, a(p, v, "" + w, C);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case Yo:
          return v = v.get(w.key === null ? y : w.key) || null, s(p, v, w, C);
        case tl:
          return v = v.get(w.key === null ? y : w.key) || null, u(p, v, w, C);
        case qn:
          var S = w._init;
          return h(v, p, y, S(w._payload), C);
      }
      if (Gl(w) || Rl(w)) return v = v.get(y) || null, d(p, v, w, C, null);
      oi(p, w);
    }
    return null;
  }
  function g(v, p, y, w) {
    for (var C = null, S = null, T = p, _ = p = 0, F = null; T !== null && _ < y.length; _++) {
      T.index > _ ? (F = T, T = null) : F = T.sibling;
      var I = c(v, T, y[_], w);
      if (I === null) {
        T === null && (T = F);
        break;
      }
      e && T && I.alternate === null && t(v, T), p = o(I, p, _), S === null ? C = I : S.sibling = I, S = I, T = F;
    }
    if (_ === y.length) return n(v, T), Fe && _r(v, _), C;
    if (T === null) {
      for (; _ < y.length; _++) T = f(v, y[_], w), T !== null && (p = o(T, p, _), S === null ? C = T : S.sibling = T, S = T);
      return Fe && _r(v, _), C;
    }
    for (T = r(v, T); _ < y.length; _++) F = h(T, v, _, y[_], w), F !== null && (e && F.alternate !== null && T.delete(F.key === null ? _ : F.key), p = o(F, p, _), S === null ? C = F : S.sibling = F, S = F);
    return e && T.forEach(function(k) {
      return t(v, k);
    }), Fe && _r(v, _), C;
  }
  function m(v, p, y, w) {
    var C = Rl(y);
    if (typeof C != "function") throw Error(z(150));
    if (y = C.call(y), y == null) throw Error(z(151));
    for (var S = C = null, T = p, _ = p = 0, F = null, I = y.next(); T !== null && !I.done; _++, I = y.next()) {
      T.index > _ ? (F = T, T = null) : F = T.sibling;
      var k = c(v, T, I.value, w);
      if (k === null) {
        T === null && (T = F);
        break;
      }
      e && T && k.alternate === null && t(v, T), p = o(k, p, _), S === null ? C = k : S.sibling = k, S = k, T = F;
    }
    if (I.done) return n(
      v,
      T
    ), Fe && _r(v, _), C;
    if (T === null) {
      for (; !I.done; _++, I = y.next()) I = f(v, I.value, w), I !== null && (p = o(I, p, _), S === null ? C = I : S.sibling = I, S = I);
      return Fe && _r(v, _), C;
    }
    for (T = r(v, T); !I.done; _++, I = y.next()) I = h(T, v, _, I.value, w), I !== null && (e && I.alternate !== null && T.delete(I.key === null ? _ : I.key), p = o(I, p, _), S === null ? C = I : S.sibling = I, S = I);
    return e && T.forEach(function(P) {
      return t(v, P);
    }), Fe && _r(v, _), C;
  }
  function x(v, p, y, w) {
    if (typeof y == "object" && y !== null && y.type === nl && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Yo:
          e: {
            for (var C = y.key, S = p; S !== null; ) {
              if (S.key === C) {
                if (C = y.type, C === nl) {
                  if (S.tag === 7) {
                    n(v, S.sibling), p = l(S, y.props.children), p.return = v, v = p;
                    break e;
                  }
                } else if (S.elementType === C || typeof C == "object" && C !== null && C.$$typeof === qn && wf(C) === S.type) {
                  n(v, S.sibling), p = l(S, y.props), p.ref = Kl(v, S, y), p.return = v, v = p;
                  break e;
                }
                n(v, S);
                break;
              } else t(v, S);
              S = S.sibling;
            }
            y.type === nl ? (p = Dr(y.props.children, v.mode, w, y.key), p.return = v, v = p) : (w = _i(y.type, y.key, y.props, null, v.mode, w), w.ref = Kl(v, p, y), w.return = v, v = w);
          }
          return i(v);
        case tl:
          e: {
            for (S = y.key; p !== null; ) {
              if (p.key === S) if (p.tag === 4 && p.stateNode.containerInfo === y.containerInfo && p.stateNode.implementation === y.implementation) {
                n(v, p.sibling), p = l(p, y.children || []), p.return = v, v = p;
                break e;
              } else {
                n(v, p);
                break;
              }
              else t(v, p);
              p = p.sibling;
            }
            p = rs(y, v.mode, w), p.return = v, v = p;
          }
          return i(v);
        case qn:
          return S = y._init, x(v, p, S(y._payload), w);
      }
      if (Gl(y)) return g(v, p, y, w);
      if (Rl(y)) return m(v, p, y, w);
      oi(v, y);
    }
    return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, p !== null && p.tag === 6 ? (n(v, p.sibling), p = l(p, y), p.return = v, v = p) : (n(v, p), p = ns(y, v.mode, w), p.return = v, v = p), i(v)) : n(v, p);
  }
  return x;
}
var Cl = Ep(!0), Tp = Ep(!1), Vi = xr(null), Qi = null, cl = null, Au = null;
function Ou() {
  Au = cl = Qi = null;
}
function ju(e) {
  var t = Vi.current;
  Ie(Vi), e._currentValue = t;
}
function As(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function yl(e, t) {
  Qi = e, Au = cl = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pt = !0), e.firstContext = null);
}
function en(e) {
  var t = e._currentValue;
  if (Au !== e) if (e = { context: e, memoizedValue: t, next: null }, cl === null) {
    if (Qi === null) throw Error(z(308));
    cl = e, Qi.dependencies = { lanes: 0, firstContext: e };
  } else cl = cl.next = e;
  return t;
}
var Fr = null;
function Hu(e) {
  Fr === null ? Fr = [e] : Fr.push(e);
}
function Cp(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Hu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, On(e, r);
}
function On(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var er = !1;
function Ku(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function _p(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Fn(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function fr(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, me & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, On(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Hu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, On(e, n);
}
function wi(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Mu(e, n);
  }
}
function kf(e, t) {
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
function Yi(e, t, n, r) {
  var l = e.updateQueue;
  er = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, a = l.shared.pending;
  if (a !== null) {
    l.shared.pending = null;
    var s = a, u = s.next;
    s.next = null, i === null ? o = u : i.next = u, i = s;
    var d = e.alternate;
    d !== null && (d = d.updateQueue, a = d.lastBaseUpdate, a !== i && (a === null ? d.firstBaseUpdate = u : a.next = u, d.lastBaseUpdate = s));
  }
  if (o !== null) {
    var f = l.baseState;
    i = 0, d = u = s = null, a = o;
    do {
      var c = a.lane, h = a.eventTime;
      if ((r & c) === c) {
        d !== null && (d = d.next = {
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
              er = !0;
          }
        }
        a.callback !== null && a.lane !== 0 && (e.flags |= 64, c = l.effects, c === null ? l.effects = [a] : c.push(a));
      } else h = { eventTime: h, lane: c, tag: a.tag, payload: a.payload, callback: a.callback, next: null }, d === null ? (u = d = h, s = f) : d = d.next = h, i |= c;
      if (a = a.next, a === null) {
        if (a = l.shared.pending, a === null) break;
        c = a, a = c.next, c.next = null, l.lastBaseUpdate = c, l.shared.pending = null;
      }
    } while (!0);
    if (d === null && (s = f), l.baseState = s, l.firstBaseUpdate = u, l.lastBaseUpdate = d, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    Hr |= i, e.lanes = i, e.memoizedState = f;
  }
}
function Sf(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(z(191, l));
      l.call(r);
    }
  }
}
var Oo = {}, kn = xr(Oo), ko = xr(Oo), So = xr(Oo);
function Nr(e) {
  if (e === Oo) throw Error(z(174));
  return e;
}
function Wu(e, t) {
  switch (Te(So, t), Te(ko, e), Te(kn, Oo), e = t.nodeType, e) {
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
function Mp(e) {
  Nr(So.current);
  var t = Nr(kn.current), n = ys(t, e.type);
  t !== n && (Te(ko, e), Te(kn, n));
}
function Uu(e) {
  ko.current === e && (Ie(kn), Ie(ko));
}
var De = xr(0);
function Gi(e) {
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
function $u() {
  for (var e = 0; e < Xa.length; e++) Xa[e]._workInProgressVersionPrimary = null;
  Xa.length = 0;
}
var ki = Wn.ReactCurrentDispatcher, Ja = Wn.ReactCurrentBatchConfig, jr = 0, Be = null, Ze = null, et = null, Xi = !1, lo = !1, Eo = 0, uv = 0;
function ut() {
  throw Error(z(321));
}
function Vu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
  return !0;
}
function Qu(e, t, n, r, l, o) {
  if (jr = o, Be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ki.current = e === null || e.memoizedState === null ? pv : hv, e = n(r, l), lo) {
    o = 0;
    do {
      if (lo = !1, Eo = 0, 25 <= o) throw Error(z(301));
      o += 1, et = Ze = null, t.updateQueue = null, ki.current = mv, e = n(r, l);
    } while (lo);
  }
  if (ki.current = Ji, t = Ze !== null && Ze.next !== null, jr = 0, et = Ze = Be = null, Xi = !1, t) throw Error(z(300));
  return e;
}
function Yu() {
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
    if (e === null) throw Error(z(310));
    Ze = e, e = { memoizedState: Ze.memoizedState, baseState: Ze.baseState, baseQueue: Ze.baseQueue, queue: Ze.queue, next: null }, et === null ? Be.memoizedState = et = e : et = et.next = e;
  }
  return et;
}
function To(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Za(e) {
  var t = tn(), n = t.queue;
  if (n === null) throw Error(z(311));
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
      var d = u.lane;
      if ((jr & d) === d) s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var f = {
          lane: d,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        s === null ? (a = s = f, i = r) : s = s.next = f, Be.lanes |= d, Hr |= d;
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
  if (n === null) throw Error(z(311));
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
function Ip() {
}
function Pp(e, t) {
  var n = Be, r = tn(), l = t(), o = !fn(r.memoizedState, l);
  if (o && (r.memoizedState = l, Pt = !0), r = r.queue, Gu(Np.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || et !== null && et.memoizedState.tag & 1) {
    if (n.flags |= 2048, Co(9, Fp.bind(null, n, r, l, t), void 0, null), tt === null) throw Error(z(349));
    jr & 30 || bp(n, t, l);
  }
  return l;
}
function bp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Fp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Lp(t) && zp(e);
}
function Np(e, t, n) {
  return n(function() {
    Lp(t) && zp(e);
  });
}
function Lp(e) {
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
function Ef(e) {
  var t = mn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: To, lastRenderedState: e }, t.queue = e, e = e.dispatch = dv.bind(null, Be, e), [t.memoizedState, e];
}
function Co(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Dp() {
  return tn().memoizedState;
}
function Si(e, t, n, r) {
  var l = mn();
  Be.flags |= e, l.memoizedState = Co(1 | t, n, void 0, r === void 0 ? null : r);
}
function ma(e, t, n, r) {
  var l = tn();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (Ze !== null) {
    var i = Ze.memoizedState;
    if (o = i.destroy, r !== null && Vu(r, i.deps)) {
      l.memoizedState = Co(t, n, o, r);
      return;
    }
  }
  Be.flags |= e, l.memoizedState = Co(1 | t, n, o, r);
}
function Tf(e, t) {
  return Si(8390656, 8, e, t);
}
function Gu(e, t) {
  return ma(2048, 8, e, t);
}
function Bp(e, t) {
  return ma(4, 2, e, t);
}
function Rp(e, t) {
  return ma(4, 4, e, t);
}
function Ap(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Op(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ma(4, 4, Ap.bind(null, t, e), n);
}
function Xu() {
}
function jp(e, t) {
  var n = tn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Vu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Hp(e, t) {
  var n = tn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Vu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Kp(e, t, n) {
  return jr & 21 ? (fn(n, t) || (n = Qd(), Be.lanes |= n, Hr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pt = !0), e.memoizedState = n);
}
function cv(e, t) {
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
function Wp() {
  return tn().memoizedState;
}
function fv(e, t, n) {
  var r = pr(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Up(e)) $p(t, n);
  else if (n = Cp(e, t, n, r), n !== null) {
    var l = kt();
    cn(n, e, r, l), Vp(n, t, r);
  }
}
function dv(e, t, n) {
  var r = pr(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Up(e)) $p(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, a = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = a, fn(a, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, Hu(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Cp(e, t, l, r), n !== null && (l = kt(), cn(n, e, r, l), Vp(n, t, r));
  }
}
function Up(e) {
  var t = e.alternate;
  return e === Be || t !== null && t === Be;
}
function $p(e, t) {
  lo = Xi = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Vp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Mu(e, n);
  }
}
var Ji = { readContext: en, useCallback: ut, useContext: ut, useEffect: ut, useImperativeHandle: ut, useInsertionEffect: ut, useLayoutEffect: ut, useMemo: ut, useReducer: ut, useRef: ut, useState: ut, useDebugValue: ut, useDeferredValue: ut, useTransition: ut, useMutableSource: ut, useSyncExternalStore: ut, useId: ut, unstable_isNewReconciler: !1 }, pv = { readContext: en, useCallback: function(e, t) {
  return mn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: en, useEffect: Tf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Si(
    4194308,
    4,
    Ap.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Si(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Si(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = mn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = mn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = fv.bind(null, Be, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = mn();
  return e = { current: e }, t.memoizedState = e;
}, useState: Ef, useDebugValue: Xu, useDeferredValue: function(e) {
  return mn().memoizedState = e;
}, useTransition: function() {
  var e = Ef(!1), t = e[0];
  return e = cv.bind(null, e[1]), mn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Be, l = mn();
  if (Fe) {
    if (n === void 0) throw Error(z(407));
    n = n();
  } else {
    if (n = t(), tt === null) throw Error(z(349));
    jr & 30 || bp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Tf(Np.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Co(9, Fp.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = mn(), t = tt.identifierPrefix;
  if (Fe) {
    var n = Mn, r = _n;
    n = (r & ~(1 << 32 - un(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Eo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = uv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, hv = {
  readContext: en,
  useCallback: jp,
  useContext: en,
  useEffect: Gu,
  useImperativeHandle: Op,
  useInsertionEffect: Bp,
  useLayoutEffect: Rp,
  useMemo: Hp,
  useReducer: Za,
  useRef: Dp,
  useState: function() {
    return Za(To);
  },
  useDebugValue: Xu,
  useDeferredValue: function(e) {
    var t = tn();
    return Kp(t, Ze.memoizedState, e);
  },
  useTransition: function() {
    var e = Za(To)[0], t = tn().memoizedState;
    return [e, t];
  },
  useMutableSource: Ip,
  useSyncExternalStore: Pp,
  useId: Wp,
  unstable_isNewReconciler: !1
}, mv = { readContext: en, useCallback: jp, useContext: en, useEffect: Gu, useImperativeHandle: Op, useInsertionEffect: Bp, useLayoutEffect: Rp, useMemo: Hp, useReducer: qa, useRef: Dp, useState: function() {
  return qa(To);
}, useDebugValue: Xu, useDeferredValue: function(e) {
  var t = tn();
  return Ze === null ? t.memoizedState = e : Kp(t, Ze.memoizedState, e);
}, useTransition: function() {
  var e = qa(To)[0], t = tn().memoizedState;
  return [e, t];
}, useMutableSource: Ip, useSyncExternalStore: Pp, useId: Wp, unstable_isNewReconciler: !1 };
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
var va = { isMounted: function(e) {
  return (e = e._reactInternals) ? Vr(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = kt(), l = pr(e), o = Fn(r, l);
  o.payload = t, n != null && (o.callback = n), t = fr(e, o, l), t !== null && (cn(t, e, l, r), wi(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = kt(), l = pr(e), o = Fn(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = fr(e, o, l), t !== null && (cn(t, e, l, r), wi(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = kt(), r = pr(e), l = Fn(n, r);
  l.tag = 2, t != null && (l.callback = t), t = fr(e, l, r), t !== null && (cn(t, e, r, n), wi(t, e, r));
} };
function Cf(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !go(n, r) || !go(l, o) : !0;
}
function Qp(e, t, n) {
  var r = !1, l = vr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = en(o) : (l = Ft(t) ? Ar : ht.current, r = t.contextTypes, o = (r = r != null) ? El(e, l) : vr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = va, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function _f(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && va.enqueueReplaceState(t, t.state, null);
}
function js(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Ku(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = en(o) : (o = Ft(t) ? Ar : ht.current, l.context = El(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Os(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && va.enqueueReplaceState(l, l.state, null), Yi(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Ml(e, t) {
  try {
    var n = "", r = t;
    do
      n += W0(r), r = r.return;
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
var vv = typeof WeakMap == "function" ? WeakMap : Map;
function Yp(e, t, n) {
  n = Fn(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    qi || (qi = !0, Js = r), Hs(e, t);
  }, n;
}
function Gp(e, t, n) {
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
    Hs(e, t), typeof r != "function" && (dr === null ? dr = /* @__PURE__ */ new Set([this]) : dr.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Mf(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new vv();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = bv.bind(null, e, t, n), t.then(e, e));
}
function If(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Pf(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Fn(-1, 1), t.tag = 2, fr(n, t, 1))), n.lanes |= 1), e);
}
var gv = Wn.ReactCurrentOwner, Pt = !1;
function xt(e, t, n, r) {
  t.child = e === null ? Tp(t, null, n, r) : Cl(t, e.child, n, r);
}
function bf(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return yl(t, l), r = Qu(e, t, n, r, o, l), n = Yu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jn(e, t, l)) : (Fe && n && Du(t), t.flags |= 1, xt(e, t, r, l), t.child);
}
function Ff(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !lc(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Xp(e, t, o, r, l)) : (e = _i(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : go, n(i, r) && e.ref === t.ref) return jn(e, t, l);
  }
  return t.flags |= 1, e = hr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Xp(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (go(o, r) && e.ref === t.ref) if (Pt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Pt = !0);
    else return t.lanes = e.lanes, jn(e, t, l);
  }
  return Ks(e, t, n, r, l);
}
function Jp(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Te(dl, Dt), Dt |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Te(dl, Dt), Dt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Te(dl, Dt), Dt |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Te(dl, Dt), Dt |= r;
  return xt(e, t, l, n), t.child;
}
function Zp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Ks(e, t, n, r, l) {
  var o = Ft(n) ? Ar : ht.current;
  return o = El(t, o), yl(t, l), n = Qu(e, t, n, r, o, l), r = Yu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jn(e, t, l)) : (Fe && r && Du(t), t.flags |= 1, xt(e, t, n, l), t.child);
}
function Nf(e, t, n, r, l) {
  if (Ft(n)) {
    var o = !0;
    Wi(t);
  } else o = !1;
  if (yl(t, l), t.stateNode === null) Ei(e, t), Qp(t, n, r), js(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, a = t.memoizedProps;
    i.props = a;
    var s = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = en(u) : (u = Ft(n) ? Ar : ht.current, u = El(t, u));
    var d = n.getDerivedStateFromProps, f = typeof d == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    f || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== r || s !== u) && _f(t, i, r, u), er = !1;
    var c = t.memoizedState;
    i.state = c, Yi(t, r, i, l), s = t.memoizedState, a !== r || c !== s || bt.current || er ? (typeof d == "function" && (Os(t, n, d, r), s = t.memoizedState), (a = er || Cf(t, n, a, r, c, s, u)) ? (f || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = u, r = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, _p(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : on(t.type, a), i.props = u, f = t.pendingProps, c = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = en(s) : (s = Ft(n) ? Ar : ht.current, s = El(t, s));
    var h = n.getDerivedStateFromProps;
    (d = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== f || c !== s) && _f(t, i, r, s), er = !1, c = t.memoizedState, i.state = c, Yi(t, r, i, l);
    var g = t.memoizedState;
    a !== f || c !== g || bt.current || er ? (typeof h == "function" && (Os(t, n, h, r), g = t.memoizedState), (u = er || Cf(t, n, u, r, c, g, s) || !1) ? (d || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, g, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, g, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = g), i.props = r, i.state = g, i.context = s, r = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ws(e, t, n, r, o, l);
}
function Ws(e, t, n, r, l, o) {
  Zp(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && gf(t, n, !1), jn(e, t, o);
  r = t.stateNode, gv.current = t;
  var a = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Cl(t, e.child, null, o), t.child = Cl(t, null, a, o)) : xt(e, t, a, o), t.memoizedState = r.state, l && gf(t, n, !0), t.child;
}
function qp(e) {
  var t = e.stateNode;
  t.pendingContext ? vf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && vf(e, t.context, !1), Wu(e, t.containerInfo);
}
function Lf(e, t, n, r, l) {
  return Tl(), Ru(l), t.flags |= 256, xt(e, t, n, r), t.child;
}
var Us = { dehydrated: null, treeContext: null, retryLane: 0 };
function $s(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function eh(e, t, n) {
  var r = t.pendingProps, l = De.current, o = !1, i = (t.flags & 128) !== 0, a;
  if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Te(De, l & 1), e === null)
    return Rs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = xa(i, r, 0, null), e = Dr(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = $s(n), t.memoizedState = Us, e) : Ju(t, i));
  if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return yv(e, t, i, r, a, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, a = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = hr(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), a !== null ? o = hr(a, o) : (o = Dr(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? $s(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Us, r;
  }
  return o = e.child, e = o.sibling, r = hr(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Ju(e, t) {
  return t = xa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ii(e, t, n, r) {
  return r !== null && Ru(r), Cl(t, e.child, null, n), e = Ju(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function yv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = es(Error(z(422))), ii(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = xa({ mode: "visible", children: r.children }, l, 0, null), o = Dr(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Cl(t, e.child, null, i), t.child.memoizedState = $s(i), t.memoizedState = Us, o);
  if (!(t.mode & 1)) return ii(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
    return r = a, o = Error(z(419)), r = es(o, r, void 0), ii(e, t, i, r);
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
    return rc(), r = es(Error(z(421))), ii(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Fv.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Ot = cr(l.nextSibling), jt = t, Fe = !0, sn = null, e !== null && (Gt[Xt++] = _n, Gt[Xt++] = Mn, Gt[Xt++] = Or, _n = e.id, Mn = e.overflow, Or = t), t = Ju(t, r.children), t.flags |= 4096, t);
}
function zf(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), As(e.return, t, n);
}
function ts(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function th(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (xt(e, t, r.children, n), r = De.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && zf(e, n, t);
      else if (e.tag === 19) zf(e, n, t);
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
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Gi(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ts(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Gi(e) === null) {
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
function Ei(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function jn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Hr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(z(153));
  if (t.child !== null) {
    for (e = t.child, n = hr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = hr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function xv(e, t, n) {
  switch (t.tag) {
    case 3:
      qp(t), Tl();
      break;
    case 5:
      Mp(t);
      break;
    case 1:
      Ft(t.type) && Wi(t);
      break;
    case 4:
      Wu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Te(Vi, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Te(De, De.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? eh(e, t, n) : (Te(De, De.current & 1), e = jn(e, t, n), e !== null ? e.sibling : null);
      Te(De, De.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return th(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Te(De, De.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Jp(e, t, n);
  }
  return jn(e, t, n);
}
var nh, Vs, rh, lh;
nh = function(e, t) {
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
rh = function(e, t, n, r) {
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
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Hi);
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
lh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Wl(e, t) {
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
function wv(e, t, n) {
  var r = t.pendingProps;
  switch (Bu(t), t.tag) {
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
      return Ft(t.type) && Ki(), ct(t), null;
    case 3:
      return r = t.stateNode, _l(), Ie(bt), Ie(ht), $u(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (li(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, sn !== null && (eu(sn), sn = null))), Vs(e, t), ct(t), null;
    case 5:
      Uu(t);
      var l = Nr(So.current);
      if (n = t.type, e !== null && t.stateNode != null) rh(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(z(166));
          return ct(t), null;
        }
        if (e = Nr(kn.current), li(t)) {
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
              Kc(r, o), Me("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, Me("invalid", r);
              break;
            case "textarea":
              Uc(r, o), Me("invalid", r);
          }
          xs(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var a = o[i];
            i === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && ri(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && ri(
              r.textContent,
              a,
              e
            ), l = ["children", "" + a]) : uo.hasOwnProperty(i) && a != null && i === "onScroll" && Me("scroll", r);
          }
          switch (n) {
            case "input":
              Go(r), Wc(r, o, !0);
              break;
            case "textarea":
              Go(r), $c(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Hi);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Nd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[gn] = t, e[wo] = r, nh(e, t, !1, !1), t.stateNode = e;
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
                Kc(e, r), l = hs(e, r), Me("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = Re({}, r, { value: void 0 }), Me("invalid", e);
                break;
              case "textarea":
                Uc(e, r), l = gs(e, r), Me("invalid", e);
                break;
              default:
                l = r;
            }
            xs(n, l), a = l;
            for (o in a) if (a.hasOwnProperty(o)) {
              var s = a[o];
              o === "style" ? Dd(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Ld(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && co(e, s) : typeof s == "number" && co(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (uo.hasOwnProperty(o) ? s != null && o === "onScroll" && Me("scroll", e) : s != null && ku(e, o, s, i));
            }
            switch (n) {
              case "input":
                Go(e), Wc(e, r, !1);
                break;
              case "textarea":
                Go(e), $c(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + mr(r.value));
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
                typeof l.onClick == "function" && (e.onclick = Hi);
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
      if (e && t.stateNode != null) lh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(z(166));
        if (n = Nr(So.current), Nr(kn.current), li(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[gn] = t, (o = r.nodeValue !== n) && (e = jt, e !== null)) switch (e.tag) {
            case 3:
              ri(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && ri(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[gn] = t, t.stateNode = r;
      }
      return ct(t), null;
    case 13:
      if (Ie(De), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (Fe && Ot !== null && t.mode & 1 && !(t.flags & 128)) Sp(), Tl(), t.flags |= 98560, o = !1;
        else if (o = li(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(z(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(z(317));
            o[gn] = t;
          } else Tl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ct(t), o = !1;
        } else sn !== null && (eu(sn), sn = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || De.current & 1 ? qe === 0 && (qe = 3) : rc())), t.updateQueue !== null && (t.flags |= 4), ct(t), null);
    case 4:
      return _l(), Vs(e, t), e === null && yo(t.stateNode.containerInfo), ct(t), null;
    case 10:
      return ju(t.type._context), ct(t), null;
    case 17:
      return Ft(t.type) && Ki(), ct(t), null;
    case 19:
      if (Ie(De), o = t.memoizedState, o === null) return ct(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Wl(o, !1);
      else {
        if (qe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Gi(e), i !== null) {
            for (t.flags |= 128, Wl(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Te(De, De.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && $e() > Il && (t.flags |= 128, r = !0, Wl(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Gi(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Wl(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !Fe) return ct(t), null;
        } else 2 * $e() - o.renderingStartTime > Il && n !== 1073741824 && (t.flags |= 128, r = !0, Wl(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = $e(), t.sibling = null, n = De.current, Te(De, r ? n & 1 | 2 : n & 1), t) : (ct(t), null);
    case 22:
    case 23:
      return nc(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Dt & 1073741824 && (ct(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ct(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(z(156, t.tag));
}
function kv(e, t) {
  switch (Bu(t), t.tag) {
    case 1:
      return Ft(t.type) && Ki(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return _l(), Ie(bt), Ie(ht), $u(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Uu(t), null;
    case 13:
      if (Ie(De), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(z(340));
        Tl();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return Ie(De), null;
    case 4:
      return _l(), null;
    case 10:
      return ju(t.type._context), null;
    case 22:
    case 23:
      return nc(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ai = !1, dt = !1, Sv = typeof WeakSet == "function" ? WeakSet : Set, O = null;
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
var Df = !1;
function Ev(e, t) {
  if (bs = Ai, e = up(), zu(e)) {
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
        var i = 0, a = -1, s = -1, u = 0, d = 0, f = e, c = null;
        t: for (; ; ) {
          for (var h; f !== n || l !== 0 && f.nodeType !== 3 || (a = i + l), f !== o || r !== 0 && f.nodeType !== 3 || (s = i + r), f.nodeType === 3 && (i += f.nodeValue.length), (h = f.firstChild) !== null; )
            c = f, f = h;
          for (; ; ) {
            if (f === e) break t;
            if (c === n && ++u === l && (a = i), c === o && ++d === r && (s = i), (h = f.nextSibling) !== null) break;
            f = c, c = f.parentNode;
          }
          f = h;
        }
        n = a === -1 || s === -1 ? null : { start: a, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Fs = { focusedElem: e, selectionRange: n }, Ai = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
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
            var m = g.memoizedProps, x = g.memoizedState, v = t.stateNode, p = v.getSnapshotBeforeUpdate(t.elementType === t.type ? m : on(t.type, m), x);
            v.__reactInternalSnapshotBeforeUpdate = p;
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
          throw Error(z(163));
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
  return g = Df, Df = !1, g;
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
function ga(e, t) {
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
function oh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, oh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[gn], delete t[wo], delete t[zs], delete t[ov], delete t[iv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function ih(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Bf(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || ih(e.return)) return null;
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
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Hi));
  else if (r !== 4 && (e = e.child, e !== null)) for (Gs(e, t, n), e = e.sibling; e !== null; ) Gs(e, t, n), e = e.sibling;
}
function Xs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Xs(e, t, n), e = e.sibling; e !== null; ) Xs(e, t, n), e = e.sibling;
}
var lt = null, an = !1;
function Xn(e, t, n) {
  for (n = n.child; n !== null; ) ah(e, t, n), n = n.sibling;
}
function ah(e, t, n) {
  if (wn && typeof wn.onCommitFiberUnmount == "function") try {
    wn.onCommitFiberUnmount(ua, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      dt || fl(n, t);
    case 6:
      var r = lt, l = an;
      lt = null, Xn(e, t, n), lt = r, an = l, lt !== null && (an ? (e = lt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : lt.removeChild(n.stateNode));
      break;
    case 18:
      lt !== null && (an ? (e = lt, n = n.stateNode, e.nodeType === 8 ? Ya(e.parentNode, n) : e.nodeType === 1 && Ya(e, n), mo(e)) : Ya(lt, n.stateNode));
      break;
    case 4:
      r = lt, l = an, lt = n.stateNode.containerInfo, an = !0, Xn(e, t, n), lt = r, an = l;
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
      Xn(e, t, n);
      break;
    case 1:
      if (!dt && (fl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (a) {
        Ke(n, t, a);
      }
      Xn(e, t, n);
      break;
    case 21:
      Xn(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (dt = (r = dt) || n.memoizedState !== null, Xn(e, t, n), dt = r) : Xn(e, t, n);
      break;
    default:
      Xn(e, t, n);
  }
}
function Rf(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Sv()), t.forEach(function(r) {
      var l = Nv.bind(null, e, r);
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
      if (lt === null) throw Error(z(160));
      ah(o, i, l), lt = null, an = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (u) {
      Ke(l, t, u);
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
      if (ln(t, e), hn(e), r & 4) {
        try {
          oo(3, e, e.return), ga(3, e);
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
          a === "input" && o.type === "radio" && o.name != null && bd(l, o), ws(a, i);
          var u = ws(a, o);
          for (i = 0; i < s.length; i += 2) {
            var d = s[i], f = s[i + 1];
            d === "style" ? Dd(l, f) : d === "dangerouslySetInnerHTML" ? Ld(l, f) : d === "children" ? co(l, f) : ku(l, d, f, u);
          }
          switch (a) {
            case "input":
              ms(l, o);
              break;
            case "textarea":
              Fd(l, o);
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
        if (e.stateNode === null) throw Error(z(162));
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
      ln(t, e), hn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ec = $e())), r & 4 && Rf(e);
      break;
    case 22:
      if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (u = dt) || d, ln(t, e), dt = u) : ln(t, e), hn(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !d && e.mode & 1) for (O = e, d = e.child; d !== null; ) {
          for (f = O = d; O !== null; ) {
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
                  Of(f);
                  continue;
                }
            }
            h !== null ? (h.return = c, O = h) : Of(f);
          }
          d = d.sibling;
        }
        e: for (d = null, f = e; ; ) {
          if (f.tag === 5) {
            if (d === null) {
              d = f;
              try {
                l = f.stateNode, u ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = f.stateNode, s = f.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, a.style.display = zd("display", i));
              } catch (m) {
                Ke(e, e.return, m);
              }
            }
          } else if (f.tag === 6) {
            if (d === null) try {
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
            d === f && (d = null), f = f.return;
          }
          d === f && (d = null), f.sibling.return = f.return, f = f.sibling;
        }
      }
      break;
    case 19:
      ln(t, e), hn(e), r & 4 && Rf(e);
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
          if (ih(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(z(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (co(l, ""), r.flags &= -33);
          var o = Bf(e);
          Xs(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, a = Bf(e);
          Gs(e, a, i);
          break;
        default:
          throw Error(z(161));
      }
    } catch (s) {
      Ke(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Tv(e, t, n) {
  O = e, uh(e);
}
function uh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || ai;
      if (!i) {
        var a = l.alternate, s = a !== null && a.memoizedState !== null || dt;
        a = ai;
        var u = dt;
        if (ai = i, (dt = s) && !u) for (O = l; O !== null; ) i = O, s = i.child, i.tag === 22 && i.memoizedState !== null ? jf(l) : s !== null ? (s.return = i, O = s) : jf(l);
        for (; o !== null; ) O = o, uh(o), o = o.sibling;
        O = l, ai = a, dt = u;
      }
      Af(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, O = o) : Af(e);
  }
}
function Af(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            dt || ga(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : on(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && Sf(t, o, r);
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
              Sf(t, i, n);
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
                var d = u.memoizedState;
                if (d !== null) {
                  var f = d.dehydrated;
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
            throw Error(z(163));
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
function Of(e) {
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
function jf(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ga(4, t);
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
var Cv = Math.ceil, Zi = Wn.ReactCurrentDispatcher, Zu = Wn.ReactCurrentOwner, qt = Wn.ReactCurrentBatchConfig, me = 0, tt = null, Xe = null, ot = 0, Dt = 0, dl = xr(0), qe = 0, _o = null, Hr = 0, ya = 0, qu = 0, io = null, Mt = null, ec = 0, Il = 1 / 0, En = null, qi = !1, Js = null, dr = null, si = !1, or = null, ea = 0, ao = 0, Zs = null, Ti = -1, Ci = 0;
function kt() {
  return me & 6 ? $e() : Ti !== -1 ? Ti : Ti = $e();
}
function pr(e) {
  return e.mode & 1 ? me & 2 && ot !== 0 ? ot & -ot : sv.transition !== null ? (Ci === 0 && (Ci = Qd()), Ci) : (e = ye, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ep(e.type)), e) : 1;
}
function cn(e, t, n, r) {
  if (50 < ao) throw ao = 0, Zs = null, Error(z(185));
  Bo(e, n, r), (!(me & 2) || e !== tt) && (e === tt && (!(me & 2) && (ya |= n), qe === 4 && rr(e, ot)), Nt(e, r), n === 1 && me === 0 && !(t.mode & 1) && (Il = $e() + 500, ha && wr()));
}
function Nt(e, t) {
  var n = e.callbackNode;
  sm(e, t);
  var r = Ri(e, e === tt ? ot : 0);
  if (r === 0) n !== null && Yc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Yc(n), t === 1) e.tag === 0 ? av(Hf.bind(null, e)) : xp(Hf.bind(null, e)), rv(function() {
      !(me & 6) && wr();
    }), n = null;
    else {
      switch (Yd(r)) {
        case 1:
          n = _u;
          break;
        case 4:
          n = $d;
          break;
        case 16:
          n = Bi;
          break;
        case 536870912:
          n = Vd;
          break;
        default:
          n = Bi;
      }
      n = gh(n, ch.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ch(e, t) {
  if (Ti = -1, Ci = 0, me & 6) throw Error(z(327));
  var n = e.callbackNode;
  if (xl() && e.callbackNode !== n) return null;
  var r = Ri(e, e === tt ? ot : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = ta(e, r);
  else {
    t = r;
    var l = me;
    me |= 2;
    var o = dh();
    (tt !== e || ot !== t) && (En = null, Il = $e() + 500, zr(e, t));
    do
      try {
        Iv();
        break;
      } catch (a) {
        fh(e, a);
      }
    while (!0);
    Ou(), Zi.current = o, me = l, Xe !== null ? t = 0 : (tt = null, ot = 0, t = qe);
  }
  if (t !== 0) {
    if (t === 2 && (l = Cs(e), l !== 0 && (r = l, t = qs(e, l))), t === 1) throw n = _o, zr(e, 0), rr(e, r), Nt(e, $e()), n;
    if (t === 6) rr(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !_v(l) && (t = ta(e, r), t === 2 && (o = Cs(e), o !== 0 && (r = o, t = qs(e, o))), t === 1)) throw n = _o, zr(e, 0), rr(e, r), Nt(e, $e()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(z(345));
        case 2:
          Mr(e, Mt, En);
          break;
        case 3:
          if (rr(e, r), (r & 130023424) === r && (t = ec + 500 - $e(), 10 < t)) {
            if (Ri(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              kt(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Ls(Mr.bind(null, e, Mt, En), t);
            break;
          }
          Mr(e, Mt, En);
          break;
        case 4:
          if (rr(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - un(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = $e() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Cv(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ls(Mr.bind(null, e, Mt, En), r);
            break;
          }
          Mr(e, Mt, En);
          break;
        case 5:
          Mr(e, Mt, En);
          break;
        default:
          throw Error(z(329));
      }
    }
  }
  return Nt(e, $e()), e.callbackNode === n ? ch.bind(null, e) : null;
}
function qs(e, t) {
  var n = io;
  return e.current.memoizedState.isDehydrated && (zr(e, t).flags |= 256), e = ta(e, t), e !== 2 && (t = Mt, Mt = n, t !== null && eu(t)), e;
}
function eu(e) {
  Mt === null ? Mt = e : Mt.push.apply(Mt, e);
}
function _v(e) {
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
function rr(e, t) {
  for (t &= ~qu, t &= ~ya, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - un(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Hf(e) {
  if (me & 6) throw Error(z(327));
  xl();
  var t = Ri(e, 0);
  if (!(t & 1)) return Nt(e, $e()), null;
  var n = ta(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Cs(e);
    r !== 0 && (t = r, n = qs(e, r));
  }
  if (n === 1) throw n = _o, zr(e, 0), rr(e, t), Nt(e, $e()), n;
  if (n === 6) throw Error(z(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Mr(e, Mt, En), Nt(e, $e()), null;
}
function tc(e, t) {
  var n = me;
  me |= 1;
  try {
    return e(t);
  } finally {
    me = n, me === 0 && (Il = $e() + 500, ha && wr());
  }
}
function Kr(e) {
  or !== null && or.tag === 0 && !(me & 6) && xl();
  var t = me;
  me |= 1;
  var n = qt.transition, r = ye;
  try {
    if (qt.transition = null, ye = 1, e) return e();
  } finally {
    ye = r, qt.transition = n, me = t, !(me & 6) && wr();
  }
}
function nc() {
  Dt = dl.current, Ie(dl);
}
function zr(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, nv(n)), Xe !== null) for (n = Xe.return; n !== null; ) {
    var r = n;
    switch (Bu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Ki();
        break;
      case 3:
        _l(), Ie(bt), Ie(ht), $u();
        break;
      case 5:
        Uu(r);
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
        ju(r.type._context);
        break;
      case 22:
      case 23:
        nc();
    }
    n = n.return;
  }
  if (tt = e, Xe = e = hr(e.current, null), ot = Dt = t, qe = 0, _o = null, qu = ya = Hr = 0, Mt = io = null, Fr !== null) {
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
function fh(e, t) {
  do {
    var n = Xe;
    try {
      if (Ou(), ki.current = Ji, Xi) {
        for (var r = Be.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Xi = !1;
      }
      if (jr = 0, et = Ze = Be = null, lo = !1, Eo = 0, Zu.current = null, n === null || n.return === null) {
        qe = 1, _o = t, Xe = null;
        break;
      }
      e: {
        var o = e, i = n.return, a = n, s = t;
        if (t = ot, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, d = a, f = d.tag;
          if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var c = d.alternate;
            c ? (d.updateQueue = c.updateQueue, d.memoizedState = c.memoizedState, d.lanes = c.lanes) : (d.updateQueue = null, d.memoizedState = null);
          }
          var h = If(i);
          if (h !== null) {
            h.flags &= -257, Pf(h, i, a, o, t), h.mode & 1 && Mf(o, u, t), t = h, s = u;
            var g = t.updateQueue;
            if (g === null) {
              var m = /* @__PURE__ */ new Set();
              m.add(s), t.updateQueue = m;
            } else g.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Mf(o, u, t), rc();
              break e;
            }
            s = Error(z(426));
          }
        } else if (Fe && a.mode & 1) {
          var x = If(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), Pf(x, i, a, o, t), Ru(Ml(s, a));
            break e;
          }
        }
        o = s = Ml(s, a), qe !== 4 && (qe = 2), io === null ? io = [o] : io.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var v = Yp(o, s, t);
              kf(o, v);
              break e;
            case 1:
              a = s;
              var p = o.type, y = o.stateNode;
              if (!(o.flags & 128) && (typeof p.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (dr === null || !dr.has(y)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var w = Gp(o, a, t);
                kf(o, w);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      hh(n);
    } catch (C) {
      t = C, Xe === n && n !== null && (Xe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function dh() {
  var e = Zi.current;
  return Zi.current = Ji, e === null ? Ji : e;
}
function rc() {
  (qe === 0 || qe === 3 || qe === 2) && (qe = 4), tt === null || !(Hr & 268435455) && !(ya & 268435455) || rr(tt, ot);
}
function ta(e, t) {
  var n = me;
  me |= 2;
  var r = dh();
  (tt !== e || ot !== t) && (En = null, zr(e, t));
  do
    try {
      Mv();
      break;
    } catch (l) {
      fh(e, l);
    }
  while (!0);
  if (Ou(), me = n, Zi.current = r, Xe !== null) throw Error(z(261));
  return tt = null, ot = 0, qe;
}
function Mv() {
  for (; Xe !== null; ) ph(Xe);
}
function Iv() {
  for (; Xe !== null && !q0(); ) ph(Xe);
}
function ph(e) {
  var t = vh(e.alternate, e, Dt);
  e.memoizedProps = e.pendingProps, t === null ? hh(e) : Xe = t, Zu.current = null;
}
function hh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = kv(n, t), n !== null) {
        n.flags &= 32767, Xe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        qe = 6, Xe = null;
        return;
      }
    } else if (n = wv(n, t, Dt), n !== null) {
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
    qt.transition = null, ye = 1, Pv(e, t, n, r);
  } finally {
    qt.transition = l, ye = r;
  }
  return null;
}
function Pv(e, t, n, r) {
  do
    xl();
  while (or !== null);
  if (me & 6) throw Error(z(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(z(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (um(e, o), e === tt && (Xe = tt = null, ot = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || si || (si = !0, gh(Bi, function() {
    return xl(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = qt.transition, qt.transition = null;
    var i = ye;
    ye = 1;
    var a = me;
    me |= 4, Zu.current = null, Ev(e, n), sh(n, e), Gm(Fs), Ai = !!bs, Fs = bs = null, e.current = n, Tv(n), em(), me = a, ye = i, qt.transition = o;
  } else e.current = n;
  if (si && (si = !1, or = e, ea = l), o = e.pendingLanes, o === 0 && (dr = null), rm(n.stateNode), Nt(e, $e()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (qi) throw qi = !1, e = Js, Js = null, e;
  return ea & 1 && e.tag !== 0 && xl(), o = e.pendingLanes, o & 1 ? e === Zs ? ao++ : (ao = 0, Zs = e) : ao = 0, wr(), null;
}
function xl() {
  if (or !== null) {
    var e = Yd(ea), t = qt.transition, n = ye;
    try {
      if (qt.transition = null, ye = 16 > e ? 16 : e, or === null) var r = !1;
      else {
        if (e = or, or = null, ea = 0, me & 6) throw Error(z(331));
        var l = me;
        for (me |= 4, O = e.current; O !== null; ) {
          var o = O, i = o.child;
          if (O.flags & 16) {
            var a = o.deletions;
            if (a !== null) {
              for (var s = 0; s < a.length; s++) {
                var u = a[s];
                for (O = u; O !== null; ) {
                  var d = O;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      oo(8, d, o);
                  }
                  var f = d.child;
                  if (f !== null) f.return = d, O = f;
                  else for (; O !== null; ) {
                    d = O;
                    var c = d.sibling, h = d.return;
                    if (oh(d), d === u) {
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
        var p = e.current;
        for (O = p; O !== null; ) {
          i = O;
          var y = i.child;
          if (i.subtreeFlags & 2064 && y !== null) y.return = i, O = y;
          else e: for (i = p; O !== null; ) {
            if (a = O, a.flags & 2048) try {
              switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  ga(9, a);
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
          wn.onPostCommitFiberRoot(ua, e);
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
function Kf(e, t, n) {
  t = Ml(n, t), t = Yp(e, t, 1), e = fr(e, t, 1), t = kt(), e !== null && (Bo(e, 1, t), Nt(e, t));
}
function Ke(e, t, n) {
  if (e.tag === 3) Kf(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Kf(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (dr === null || !dr.has(r))) {
        e = Ml(n, e), e = Gp(t, e, 1), t = fr(t, e, 1), e = kt(), t !== null && (Bo(t, 1, e), Nt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function bv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = kt(), e.pingedLanes |= e.suspendedLanes & n, tt === e && (ot & n) === n && (qe === 4 || qe === 3 && (ot & 130023424) === ot && 500 > $e() - ec ? zr(e, 0) : qu |= n), Nt(e, t);
}
function mh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Zo, Zo <<= 1, !(Zo & 130023424) && (Zo = 4194304)) : t = 1);
  var n = kt();
  e = On(e, t), e !== null && (Bo(e, t, n), Nt(e, n));
}
function Fv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), mh(e, n);
}
function Nv(e, t) {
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
      throw Error(z(314));
  }
  r !== null && r.delete(t), mh(e, n);
}
var vh;
vh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || bt.current) Pt = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pt = !1, xv(e, t, n);
    Pt = !!(e.flags & 131072);
  }
  else Pt = !1, Fe && t.flags & 1048576 && wp(t, $i, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Ei(e, t), e = t.pendingProps;
      var l = El(t, ht.current);
      yl(t, n), l = Qu(null, t, r, e, l, n);
      var o = Yu();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ft(r) ? (o = !0, Wi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ku(t), l.updater = va, t.stateNode = l, l._reactInternals = t, js(t, r, e, n), t = Ws(null, t, r, !0, o, n)) : (t.tag = 0, Fe && o && Du(t), xt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Ei(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = zv(r), e = on(r, e), l) {
          case 0:
            t = Ks(null, t, r, e, n);
            break e;
          case 1:
            t = Nf(null, t, r, e, n);
            break e;
          case 11:
            t = bf(null, t, r, e, n);
            break e;
          case 14:
            t = Ff(null, t, r, on(r.type, e), n);
            break e;
        }
        throw Error(z(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), Ks(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), Nf(e, t, r, l, n);
    case 3:
      e: {
        if (qp(t), e === null) throw Error(z(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, _p(e, t), Yi(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Ml(Error(z(423)), t), t = Lf(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Ml(Error(z(424)), t), t = Lf(e, t, r, n, l);
          break e;
        } else for (Ot = cr(t.stateNode.containerInfo.firstChild), jt = t, Fe = !0, sn = null, n = Tp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
      return Mp(t), e === null && Rs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Ns(r, l) ? i = null : o !== null && Ns(r, o) && (t.flags |= 32), Zp(e, t), xt(e, t, i, n), t.child;
    case 6:
      return e === null && Rs(t), null;
    case 13:
      return eh(e, t, n);
    case 4:
      return Wu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Cl(t, null, r, n) : xt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), bf(e, t, r, l, n);
    case 7:
      return xt(e, t, t.pendingProps, n), t.child;
    case 8:
      return xt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return xt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Te(Vi, r._currentValue), r._currentValue = i, o !== null) if (fn(o.value, i)) {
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
                    var d = u.pending;
                    d === null ? s.next = s : (s.next = d.next, d.next = s), u.pending = s;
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
            if (i = o.return, i === null) throw Error(z(341));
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
      return r = t.type, l = on(r, t.pendingProps), l = on(r.type, l), Ff(e, t, r, l, n);
    case 15:
      return Xp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), Ei(e, t), t.tag = 1, Ft(r) ? (e = !0, Wi(t)) : e = !1, yl(t, n), Qp(t, r, l), js(t, r, l, n), Ws(null, t, r, !0, e, n);
    case 19:
      return th(e, t, n);
    case 22:
      return Jp(e, t, n);
  }
  throw Error(z(156, t.tag));
};
function gh(e, t) {
  return Ud(e, t);
}
function Lv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Jt(e, t, n, r) {
  return new Lv(e, t, n, r);
}
function lc(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function zv(e) {
  if (typeof e == "function") return lc(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Eu) return 11;
    if (e === Tu) return 14;
  }
  return 2;
}
function hr(e, t) {
  var n = e.alternate;
  return n === null ? (n = Jt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function _i(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") lc(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case nl:
      return Dr(n.children, l, o, t);
    case Su:
      i = 8, l |= 8;
      break;
    case cs:
      return e = Jt(12, n, t, l | 2), e.elementType = cs, e.lanes = o, e;
    case fs:
      return e = Jt(13, n, t, l), e.elementType = fs, e.lanes = o, e;
    case ds:
      return e = Jt(19, n, t, l), e.elementType = ds, e.lanes = o, e;
    case Md:
      return xa(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Cd:
          i = 10;
          break e;
        case _d:
          i = 9;
          break e;
        case Eu:
          i = 11;
          break e;
        case Tu:
          i = 14;
          break e;
        case qn:
          i = 16, r = null;
          break e;
      }
      throw Error(z(130, e == null ? e : typeof e, ""));
  }
  return t = Jt(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Dr(e, t, n, r) {
  return e = Jt(7, e, r, t), e.lanes = n, e;
}
function xa(e, t, n, r) {
  return e = Jt(22, e, r, t), e.elementType = Md, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function ns(e, t, n) {
  return e = Jt(6, e, null, t), e.lanes = n, e;
}
function rs(e, t, n) {
  return t = Jt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Dv(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ra(0), this.expirationTimes = Ra(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ra(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function oc(e, t, n, r, l, o, i, a, s) {
  return e = new Dv(e, t, n, a, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Jt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ku(o), e;
}
function Bv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: tl, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function yh(e) {
  if (!e) return vr;
  e = e._reactInternals;
  e: {
    if (Vr(e) !== e || e.tag !== 1) throw Error(z(170));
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
    throw Error(z(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ft(n)) return yp(e, n, t);
  }
  return t;
}
function xh(e, t, n, r, l, o, i, a, s) {
  return e = oc(n, r, !0, e, l, o, i, a, s), e.context = yh(null), n = e.current, r = kt(), l = pr(n), o = Fn(r, l), o.callback = t ?? null, fr(n, o, l), e.current.lanes = l, Bo(e, l, r), Nt(e, r), e;
}
function wa(e, t, n, r) {
  var l = t.current, o = kt(), i = pr(l);
  return n = yh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Fn(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = fr(l, t, i), e !== null && (cn(e, l, i, o), wi(e, l, i)), i;
}
function na(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Wf(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ic(e, t) {
  Wf(e, t), (e = e.alternate) && Wf(e, t);
}
function Rv() {
  return null;
}
var wh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function ac(e) {
  this._internalRoot = e;
}
ka.prototype.render = ac.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(z(409));
  wa(e, t, null, null);
};
ka.prototype.unmount = ac.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Kr(function() {
      wa(null, e, null, null);
    }), t[An] = null;
  }
};
function ka(e) {
  this._internalRoot = e;
}
ka.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Jd();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < nr.length && t !== 0 && t < nr[n].priority; n++) ;
    nr.splice(n, 0, e), n === 0 && qd(e);
  }
};
function sc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Sa(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Uf() {
}
function Av(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = na(i);
        o.call(u);
      };
    }
    var i = xh(t, r, e, 0, null, !1, !1, "", Uf);
    return e._reactRootContainer = i, e[An] = i.current, yo(e.nodeType === 8 ? e.parentNode : e), Kr(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function() {
      var u = na(s);
      a.call(u);
    };
  }
  var s = oc(e, 0, !1, null, null, !1, !1, "", Uf);
  return e._reactRootContainer = s, e[An] = s.current, yo(e.nodeType === 8 ? e.parentNode : e), Kr(function() {
    wa(t, s, n, r);
  }), s;
}
function Ea(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var a = l;
      l = function() {
        var s = na(i);
        a.call(s);
      };
    }
    wa(t, i, e, l);
  } else i = Av(n, t, e, l, r);
  return na(i);
}
Gd = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Xl(t.pendingLanes);
        n !== 0 && (Mu(t, n | 1), Nt(t, $e()), !(me & 6) && (Il = $e() + 500, wr()));
      }
      break;
    case 13:
      Kr(function() {
        var r = On(e, 1);
        if (r !== null) {
          var l = kt();
          cn(r, e, 1, l);
        }
      }), ic(e, 1);
  }
};
Iu = function(e) {
  if (e.tag === 13) {
    var t = On(e, 134217728);
    if (t !== null) {
      var n = kt();
      cn(t, e, 134217728, n);
    }
    ic(e, 134217728);
  }
};
Xd = function(e) {
  if (e.tag === 13) {
    var t = pr(e), n = On(e, t);
    if (n !== null) {
      var r = kt();
      cn(n, e, t, r);
    }
    ic(e, t);
  }
};
Jd = function() {
  return ye;
};
Zd = function(e, t) {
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
            var l = pa(r);
            if (!l) throw Error(z(90));
            Pd(r), ms(r, l);
          }
        }
      }
      break;
    case "textarea":
      Fd(e, n);
      break;
    case "select":
      t = n.value, t != null && hl(e, !!n.multiple, t, !1);
  }
};
Ad = tc;
Od = Kr;
var Ov = { usingClientEntryPoint: !1, Events: [Ao, il, pa, Bd, Rd, tc] }, Ul = { findFiberByHostInstance: br, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, jv = { bundleType: Ul.bundleType, version: Ul.version, rendererPackageName: Ul.rendererPackageName, rendererConfig: Ul.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Wn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Kd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Ul.findFiberByHostInstance || Rv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ui = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ui.isDisabled && ui.supportsFiber) try {
    ua = ui.inject(jv), wn = ui;
  } catch {
  }
}
Ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ov;
Ut.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!sc(t)) throw Error(z(200));
  return Bv(e, t, null, n);
};
Ut.createRoot = function(e, t) {
  if (!sc(e)) throw Error(z(299));
  var n = !1, r = "", l = wh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = oc(e, 1, !1, null, null, n, !1, r, l), e[An] = t.current, yo(e.nodeType === 8 ? e.parentNode : e), new ac(t);
};
Ut.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(z(188)) : (e = Object.keys(e).join(","), Error(z(268, e)));
  return e = Kd(t), e = e === null ? null : e.stateNode, e;
};
Ut.flushSync = function(e) {
  return Kr(e);
};
Ut.hydrate = function(e, t, n) {
  if (!Sa(t)) throw Error(z(200));
  return Ea(null, e, t, !0, n);
};
Ut.hydrateRoot = function(e, t, n) {
  if (!sc(e)) throw Error(z(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = wh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = xh(t, null, e, 1, n ?? null, l, !1, o, i), e[An] = t.current, yo(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new ka(t);
};
Ut.render = function(e, t, n) {
  if (!Sa(t)) throw Error(z(200));
  return Ea(null, e, t, !1, n);
};
Ut.unmountComponentAtNode = function(e) {
  if (!Sa(e)) throw Error(z(40));
  return e._reactRootContainer ? (Kr(function() {
    Ea(null, null, e, !1, function() {
      e._reactRootContainer = null, e[An] = null;
    });
  }), !0) : !1;
};
Ut.unstable_batchedUpdates = tc;
Ut.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Sa(n)) throw Error(z(200));
  if (e == null || e._reactInternals === void 0) throw Error(z(38));
  return Ea(e, t, n, !1, r);
};
Ut.version = "18.3.1-next-f1338f8080-20240426";
function kh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kh);
    } catch (e) {
      console.error(e);
    }
}
kh(), kd.exports = Ut;
var Hv = kd.exports, Sh, $f = Hv;
Sh = $f.createRoot, $f.hydrateRoot;
var Ta = "https://qt.gtimg.cn/q=", ls = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Kv = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", jo = "b2884a393a59ad64002292a3e90d46a5", Eh = {}, oe = {}, Br = localStorage.getItem("show5dVolume") !== "false", uc = "priceAlerts";
function Qr() {
  try {
    var e = JSON.parse(localStorage.getItem(uc) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function cc(e) {
  if (localStorage.setItem(uc, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  bc();
}
function Wv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: $n(),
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
function Uv(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        Mo = l.list.slice(), Array.isArray(l.groups) && (Nn = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(uc, JSON.stringify(l.alerts)), Pe = null, localStorage.removeItem("wlCurrentGroup");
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
        }), Pc(), r && (r.textContent = "已导入 " + l.list.length + " 只自选股" + (o ? "" : "(宿主未开放写入, 仅本次会话生效)"), r.style.color = "#12b76a");
      } catch (i) {
        r && (r.textContent = "导入失败: " + (i.message || i), r.style.color = "#f04438");
      }
      e.value = "";
    }, n.readAsText(t);
  }
}
function fc() {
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
function dc() {
  var e = document.getElementById("tradeStatus");
  if (e) {
    var t = Lt();
    e.innerHTML = '<span style="width:7px;height:7px;border-radius:999px;background:' + (t ? "#22c55e" : "#8b93a3") + ';display:inline-block"></span><span style="color:' + (t ? "var(--text)" : "var(--muted)") + '">' + (t ? "实时中" : "已收盘") + "</span>";
  }
}
function Lt(e) {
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
var $v = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Yr(e) {
  return e ? $v.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function kr(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Yr(e) : !0;
}
function pc(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Ca(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function Hn(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function _a(e) {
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
var Vv = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], Mo = Vv.slice(), Ll = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function $n() {
  return Mo;
}
function Qv(e) {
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
function hc(e, t) {
  var n = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function zl(e, t) {
  var n = String(e).split("."), r = n[0], l = n[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + r : "hk" + r : l === "US" ? "us" + r : l === "BJ" ? "bj" + r : l === "SH" ? "sh" + r : l === "SZ" ? "sz" + r : e;
}
function Ho(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var a = l.startsWith("us"), s = l.startsWith("hk") || l.startsWith("r_hk") || !a && i.length === 5, u = a ? i.split(".")[0] + ".US" : i + (s ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        a && (Eh[u] = i);
        var d = +o[3] || 0, f = +o[4] || 0, c = d > 0 && f > 0 ? +(d - f).toFixed(3) : +o[31] || 0, h = d > 0 && f > 0 ? +((d - f) / f * 100).toFixed(2) : +o[32] || 0, g = parseFloat(o[45]) || 0, m = parseFloat(o[44]) || 0;
        g === 0 && (g = m);
        var x = +o[37] || 0, v = s || a ? x / 1e4 : x, p = +o[38] || 0, y = m || g;
        p === 0 && v > 0 && y > 0 && (p = +(v / (y * 100)).toFixed(2)), t.push({
          _fc: u,
          symbol: i,
          name: o[1],
          price: d,
          last_close: f,
          open: +o[5] || 0,
          change_amt: c,
          change_pct: h,
          high: +o[33] || 0,
          low: +o[34] || 0,
          volume: +o[36] || 0,
          amount_wan: v,
          turnover_pct: p,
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
function Th(e) {
  for (var t = [], n = 0; n < e.length; n += 50)
    t.push(e.slice(n, n + 50).map(function(r) {
      return zl(r, !0);
    }).join(","));
  return Promise.all(t.map(function(r) {
    return fetch(Ta + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(l) {
      return l.arrayBuffer();
    }).then(function(l) {
      try {
        return new TextDecoder("gbk").decode(l);
      } catch {
        return new TextDecoder("utf-8").decode(l);
      }
    }).then(Ho);
  })).then(function(r) {
    return [].concat.apply([], r);
  });
}
function Ch() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(Ta + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
            var d = +a[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - d).toFixed(2) : 0;
          }
        }
      } else if (o.id === "gzKS11") {
        var i = n.gzKS11 || n.gzKOSPI;
        if (i) {
          var a = i.split("~");
          if (a.length >= 6) {
            o.price = +a[3] || 0, o.change_pct = +a[5] || 0;
            var d = +a[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - d).toFixed(2) : 0;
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
function Yv(e) {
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
var Vf = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function Ko(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= Vf.length) {
      r(null);
      return;
    }
    var i = Vf[l++], a = !1, s = null, u = document.createElement("script");
    u.id = t, u.referrerPolicy = "no-referrer";
    function d() {
      if (a) return !0;
      a = !0, clearTimeout(s);
      var f = document.getElementById(t);
      return f && f.remove(), delete window[t], !1;
    }
    s = setTimeout(function() {
      d() || o();
    }, n || 4e3), window[t] = function(f) {
      d() || r(f);
    }, u.onerror = function() {
      d() || o();
    }, u.src = i + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(u);
  }
  o();
}
function nu(e, t) {
  if (!e || e.code !== 0) return null;
  for (var n = (e.data || {})[t] || {}, r = (n.data || {}).data || [], l = [], o = [], i = [], a = [], s = 0, u = 0; u < r.length; u++) {
    var d = r[u].split(" ");
    if (!(d.length < 4)) {
      a.push(d[0]), l.push(+d[1]);
      var f = +d[2] || 0, c = +d[3] || 0;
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
function mc(e, t) {
  var n = oe[e];
  if (n && n.prices && n.prices.length > 0 && n.priceTs && (!Lt(e) || Date.now() - n.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(n);
  if (e === "N225" || e === "KS11") {
    let s = function(f) {
      if (!f || !f.data || !f.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var c = f.data.trends, h = [], g = [], m = [], x = [], v = +f.data.preClose || 0, p = 0; p < c.length; p++) {
        var y = c[p].split(","), w = (y[0].split(" ")[1] || "").replace(":", "");
        x.push(w), h.push(parseFloat(y[2]) || 0), g.push(parseFloat(y[6]) || 0), m.push(parseFloat(y[5]) || 0);
      }
      var C = { prices: h, amounts: g, cumVols: m, rawTimes: x, last_close: v, turnover_pct: 0 };
      return oe[e] = Object.assign({}, C, { priceTs: Date.now() }), C;
    }, u = function() {
      var f = "/api/qt/stock/trends2/get?secid=" + r + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + jo;
      return new Promise(function(c) {
        Ko(f, "cb_idx_trends_" + Date.now(), 4e3, function(h) {
          c(s(h));
        });
      });
    }, d = function() {
      var f = Vn();
      return fetch(f + "/em/trends?secid=" + r + "&ndays=1", { cache: "no-cache" }).then(function(c) {
        return c.json();
      }).then(function(c) {
        return c && c.data && c.data.trends && c.data.trends.length ? s({ data: c.data }) : Gv(r).then(function(h) {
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
      for (var c = f && f.code === 0 && f.data ? f.data[l] || {} : {}, h = (c.data || {}).data || [], g = [], m = [], x = [], v = [], p = 0, y = 0; y < h.length; y++) {
        var w = h[y].split(" ");
        if (!(w.length < 4)) {
          v.push(w[0]), g.push(+w[1]);
          var C = +w[2] || 0, S = +w[3] || 0;
          x.push(C), m.push(Math.max(0, S - p)), p = S;
        }
      }
      if (g.length) {
        var T = (c.qt || {})[l] || [], _ = { prices: g, amounts: m, cumVols: x, rawTimes: v, last_close: T.length > 4 && +T[4] || 0, turnover_pct: 0 };
        return oe[e] = Object.assign({}, _, { priceTs: Date.now() }), _;
      }
      return d();
    }).catch(function() {
      return d();
    });
  }
  var o = zl(e, !1);
  if (Zl[e] && Date.now() < Zl[e]) return Promise.resolve(i());
  function i() {
    return Zl[e] > Date.now() || (Zl[e] = Date.now() + 6e4), { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function a(s) {
    return oe[e] || (oe[e] = {}), Object.assign(oe[e], s, { priceTs: Date.now() }), s;
  }
  return fetch(ls + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(s) {
    return s.json();
  }).then(function(s) {
    var u = nu(s, o);
    return u && u.prices.length ? a(u) : o === "sh000680" ? fetch(ls + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
      return d.json();
    }).then(function(d) {
      var f = nu(d, "sh000688");
      return f && f.prices.length ? (f.turnover_pct = 0, a(f)) : i();
    }) : i();
  });
}
function _h(e, t) {
  if (!Lt(e) && oe[e] && oe[e].day5Trends) {
    t(oe[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = zl(e, !1);
  fetch(Kv + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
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
      for (var c = f.itemObj || {}, h = c.data || [], g = f.dateKey, m = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, x = 0, v = 0, p = 0; p < h.length; p++) {
        var y = h[p].split(" ");
        if (!(y.length < 2)) {
          var w = y[0].replace(/[^\d]/g, "");
          if (w.length < 4 && (w = ("0000" + w).slice(-4)), !(!n && !r && w > "1500") && !(r && w > "1600") && !(w < "0930")) {
            var C = m + " " + w.substring(0, 2) + ":" + w.substring(2, 4), S = parseFloat(y[1]) || 0, T = parseFloat(y[2]) || 0, _ = p === 0 ? T : Math.max(0, T - x);
            x = T;
            var F = 0;
            if (y.length >= 4 && parseFloat(y[3]) > 0) {
              var I = parseFloat(y[3]);
              F = p === 0 ? I : Math.max(0, I - v), v = I;
            } else
              F = _ * (n ? 1 : 100) * S;
            u.push(C + "," + S + "," + S + "," + S + "," + S + "," + _ + "," + F + "," + S);
          }
        }
      }
    }), !u.length) throw new Error("trends empty");
    var d = { trends: u };
    oe[e] || (oe[e] = {}), oe[e].day5Trends = d, Hn("trends5d_" + e, d), t(d);
  }).catch(function() {
    if (r) {
      t(oe[e] && oe[e].day5Trends || null);
      return;
    }
    Mh(e, t);
  });
}
function Mh(e, t) {
  var n = _a("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", a = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, s = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = Vn(), d = "/api/qt/stock/trends2/get?secid=" + a + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + jo;
  fetch(u + "/em/trends?secid=" + a + "&ndays=5", { cache: "no-cache" }).then(function(f) {
    return f.json();
  }).then(function(f) {
    if (!f || !f.data || !f.data.trends) throw new Error("proxy empty");
    oe[e] || (oe[e] = {}), oe[e].day5Trends = f.data, Hn("trends5d_" + e, f.data), t(f.data);
  }).catch(function() {
    Ko(d, s, 9e3, function(f) {
      if (!f || !f.data || !f.data.trends) {
        t(n || null);
        return;
      }
      oe[e] || (oe[e] = {}), oe[e].day5Trends = f.data, Hn("trends5d_" + e, f.data), t(f.data);
    });
  });
}
var wt = "";
function vc(e, t) {
  if (kr(e)) {
    t([]);
    return;
  }
  var n = Date.now();
  if (oe[e] && oe[e].fundFlow && oe[e].fundFlow.length > 0) {
    var r = oe[e].fundFlow;
    if (r[0] && r[0].super === void 0 && r[0].sup !== void 0) {
      for (var l = 0; l < r.length; l++)
        r[l].super = r[l].sup, delete r[l].sup;
      try {
        Hn("fflow_" + e, r);
      } catch {
      }
    }
  }
  if (!Lt(e) && oe[e] && oe[e].fundFlow && oe[e].fundFlow.length > 0) {
    wt = "", t(oe[e].fundFlow);
    return;
  }
  if (oe[e] && oe[e].fundFlow && oe[e].flowTs && n - oe[e].flowTs < 1e4) {
    t(oe[e].fundFlow);
    return;
  }
  Ih(e, t);
}
function Ih(e, t) {
  var n = _a("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + jo, d = Vn();
  fetch(d + "/em/fflow?secid=" + a + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(f) {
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
        mIdx: oa(x, "cn"),
        main: parseFloat(c[g].main) || 0,
        small: parseFloat(c[g].small) || 0,
        mid: parseFloat(c[g].medium) || 0,
        large: parseFloat(c[g].large) || 0,
        super: parseFloat(c[g].super) || 0
      });
    }
    wt = "", oe[e] || (oe[e] = {}), oe[e].fundFlow = h, oe[e].flowTs = Date.now(), Hn("fflow_" + e, h), t(h);
  }).catch(function() {
    Ko(u, s, 4e3, function(f) {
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
            mIdx: oa(x, "cn"),
            main: parseFloat(m[1]) || 0,
            small: parseFloat(m[2]) || 0,
            mid: parseFloat(m[3]) || 0,
            large: parseFloat(m[4]) || 0,
            super: parseFloat(m[5]) || 0
          });
        }
      }
      oe[e] || (oe[e] = {}), oe[e].fundFlow = c, oe[e].flowTs = Date.now(), Hn("fflow_" + e, c), t(c);
    });
  });
}
function Ph(e, t) {
  if (kr(e)) {
    t(null);
    return;
  }
  bh(e, t);
}
function bh(e, t) {
  var n = _a("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + jo, d = Vn();
  fetch(d + "/em/fflow?secid=" + a + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(f) {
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
    Hn("dfflow_" + e, h), t(h);
  }).catch(function() {
    Ko(u, s, 4e3, function(f) {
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
      Hn("dfflow_" + e, c), t(c);
    });
  });
}
function Fh(e, t, n) {
  return gc(e, t, n || "1");
}
function gc(e, t, n) {
  t = t || "101", n = n || "1";
  var r = "cb_emskline_" + Date.now() + "_" + Math.floor(Math.random() * 1e3);
  function l(a) {
    for (var s = a && a.data && a.data.klines || [], u = [], d = 0; d < s.length; d++) {
      var f = s[d].split(",");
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
      var s = 0, u = ["https://push2his.eastmoney.com", "https://push2test.eastmoney.com", "https://push2delay.eastmoney.com"], d = null;
      function f() {
        if (s >= u.length) {
          if (d)
            a(d);
          else
            try {
              yc(e).then(function(v) {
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
            var p = l(v);
            o(p) ? (a(p), x()) : (p.length && (!d || p.length > d.length) && (d = p), f());
          }
        }, m.onerror = function() {
          x() || f();
        }, m.src = c + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + n + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + jo + "&cb=" + r + "&_=" + Date.now(), Cr(m);
      }
      f();
    });
  });
}
function Gv(e) {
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
function yc(e) {
  var t = Vn();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(n) {
    return n.json();
  }).then(function(n) {
    return n && n.rows || [];
  }).catch(function() {
    return [];
  });
}
function Wo(e, t) {
  t = t || "day";
  var n = zl(e, !1), r = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), o = Yr(e);
  if (o && (e === "N225" || e === "KS11") && (n = "gz" + e), l) {
    var i = Eh[e];
    return i ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + i + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      if (!c || c.code !== 0) return [];
      var h = (c.data || {})["us" + i] || {}, g = h[t] || h["qfq" + t] || [];
      return g.map(function(m) {
        var x = +m[1], v = +m[2], p = +m[3], y = +m[4], w = +m[5] || 0, C = (x + v + p + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : w * C;
        return { date: m[0], open: x, close: v, high: p, low: y, vol: w, amt: T };
      });
    }).catch(function() {
      return [];
    }) : fetch(Ta + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.text();
    }).then(function(c) {
      return Ho(c), Wo(e, t);
    }).catch(function() {
      return [];
    });
  }
  function a() {
    var c = e === "N225" || e === "KS11", h = c ? "100." + e : r ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = o ? Fh(h, "101").then(function(m) {
      return m && m.length ? m : yc(h);
    }) : gc(h, "101", "1");
    return c ? g.then(function(m) {
      var x = Vn();
      return fetch(x + "/yahoo/kline?symbol=" + encodeURIComponent(e === "N225" ? "^N225" : "^KS11") + "&range=5y", { cache: "no-cache" }).then(function(v) {
        return v.json();
      }).then(function(v) {
        var p = v && v.rows || [];
        return p.length > (m || []).length ? p : m || [];
      }).catch(function() {
        return m || [];
      });
    }) : g;
  }
  function s(c) {
    if (!c || c.code !== 0) return [];
    var h = (c.data || {})[n] || {}, g = h["qfq" + t] || h["hk" + t] || h[t] || [];
    return g.map(function(m) {
      var x = +m[1], v = +m[2], p = +m[3], y = +m[4], w = +m[5] || 0, C = (x + v + p + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : w * (r ? 1 : 100) * C;
      return { date: m[0], open: x, close: v, high: p, low: y, vol: w, amt: T };
    });
  }
  var u = r ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], d = 0;
  function f() {
    if (d >= u.length) return a();
    var c = u[d++] + n + "," + t + ",,,500,qfq&_=" + Date.now(), h = typeof AbortController < "u" ? new AbortController() : null, g = h ? setTimeout(function() {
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
var Qf = {};
function Nh(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = lu[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = Qf[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : Wo(t._fc).then(function(i) {
        return i && i.length && (Qf[t._fc] = { ts: Date.now(), data: i }), i;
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
          var d = i[0].close;
          d > 0 && (t.change_5d = +((s - d) / d * 100).toFixed(2));
        }
        if (a >= 21) {
          var f = i[a - 21].close;
          f > 0 && (t.change_20d = +((s - f) / f * 100).toFixed(2));
        } else if (a >= 2) {
          var d = i[0].close;
          d > 0 && (t.change_20d = +((s - d) / d * 100).toFixed(2));
        }
        if (a >= 61) {
          var c = i[a - 61].close;
          c > 0 && (t.change_60d = +((s - c) / c * 100).toFixed(2));
        } else if (a >= 2) {
          var d = i[0].close;
          d > 0 && (t.change_60d = +((s - d) / d * 100).toFixed(2));
        }
        if (a >= 121) {
          var h = i[a - 121].close;
          h > 0 && (t.change_120d = +((s - h) / h * 100).toFixed(2));
        } else if (a >= 2) {
          var d = i[0].close;
          d > 0 && (t.change_120d = +((s - d) / d * 100).toFixed(2));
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
], Kn = {};
Rr.forEach(function(e) {
  Kn[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  Kn[e] = !1;
});
function Xv() {
  In = !In, document.getElementById("sortDirBtn").textContent = In ? "↓ 降序" : "↑ 升序", dn();
}
function xc() {
  var e = "";
  Rr.forEach(function(r) {
    var l = !!Kn[r.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + r.k + `')">` + r.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var n = Rr.filter(function(r) {
      return !!Kn[r.k];
    }).length;
    t.innerHTML = "显示列(" + n + "/" + Rr.length + ") ▾";
  }
}
function Jv(e) {
  Kn[e] = !Kn[e], xc(), dn();
}
function Zv(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", ra);
    }, 0) : document.removeEventListener("click", ra);
  }
}
function ra() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", ra);
}
function Lh(e, t) {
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
function Dh() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return xe.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var a = t[Io] || 0, s = n[Io] || 0;
    return In ? s - a : a - s;
  });
}
function Bh() {
  var e = ["140px", "120px"];
  return Rr.forEach(function(t) {
    Kn[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function dn() {
  Uo();
  var e = Bh(), t = Dh(), n = Pe ? Er(Pe) : null;
  n && (t = t.filter(function(i) {
    return n.codes.indexOf(i._fc) >= 0;
  }));
  var r = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  r += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Rr.forEach(function(i) {
    if (Kn[i.k]) {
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
    }).length > 0 && (r += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', o = !0), r += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', r += `<div class="col-name" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (i.name || i.symbol) + hc(a, ".52em") + '</div><div class="scode">' + a + "</div></div>", r += `<div class="col-spark" onclick="openSparkModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + i.symbol + '"></canvas></div>', Rr.forEach(function(u) {
      if (Kn[u.k]) {
        if (u.k === "kthumb") {
          r += `<div class="col-cell" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + i.symbol + '"></canvas></div>';
          return;
        }
        var d = i[u.k], f = u.k === "change_5d", c = "col-cell " + (u.c || "") + " " + zh(u.k, d) + (f ? " col-5d-btn" : "");
        r += '<div class="' + c + '"' + (f ? ` onclick="open5DayModal('` + a + "','" + (i.name || i.symbol) + `')"` : "") + ">" + Lh(d, u.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + a + `',event)" style="cursor:pointer;color:` + (s ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + a + "','" + Ln(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var a = document.getElementById("sp_" + i.symbol);
    a && Oh(i._fc, a);
  }), t.forEach(function(i) {
    var a = document.getElementById("kt_" + i.symbol);
    a && Sc(i._fc, a);
  });
}
function qv(e) {
  e !== "kthumb" && (Io === e ? In = !In : (Io = e, In = !0), document.getElementById("sortDirBtn").textContent = In ? "↓ 降序" : "↑ 升序", dn());
}
var Nn = [], ru = {}, Pe = localStorage.getItem("wlCurrentGroup") || null;
Er(Pe) || (Pe = null);
function eg() {
  return Nn;
}
function tg() {
}
function wc() {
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
function Ln(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Er(e) {
  if (e == null) return null;
  for (var t = 0; t < Nn.length; t++)
    if (Nn[t].name === e) return Nn[t];
  return null;
}
function Uo() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = $n(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (Pe === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    Nn.forEach(function(l) {
      r += '<span class="group-chip' + (Pe === l.name ? " on" : "") + `" onclick="selectGroup('` + Ln(l.name) + `')">` + It(l.name) + " (" + n(l) + ")" + (Pe === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, kc();
  }
}
function kc() {
  var e = document.getElementById("tableWrap");
  if (e && be && !Vo()) {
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
function Rh(e) {
  Pe = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), Uo(), dn();
}
function ng() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Er(e)) {
      alert("分组「" + e + "」已存在"), Rh(e);
      return;
    }
    var t = Gr(["watchlistGroupCreate"]);
    if (!t) {
      alert(Ll);
      return;
    }
    Promise.resolve(t.call(gr.api, e)).then(function() {
      return Xr();
    }).catch(function(n) {
      alert("创建失败: " + (n && n.message || n));
    });
  }
}
function rg() {
  if (!wc()) {
    alert(Ll);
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
function lg() {
  if (!wc()) {
    alert(Ll);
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
function og() {
  var e = Er(Pe);
  if (e) {
    var t = $n(), n = {};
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
      i.target === l && la();
    };
  }
}
function la() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function ig(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), Ah();
}
function Ah() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function ag() {
  var e = Er(Pe);
  if (!e) {
    la();
    return;
  }
  var t = Gr(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(Ll);
    return;
  }
  var n = Dl(Pe), r = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && r.indexOf(l.value) < 0 && r.push(l.value);
  }), la(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(gr.api, n, l) : t.call(gr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return Xr();
  });
}
Uo();
var Zl = {};
function Oh(e, t) {
  mc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && jh(t, n.prices, n.last_close);
  }).catch(function() {
    Zl[e] = Date.now() + 6e4;
  });
}
function jh(e, t, n) {
  for (var r = Un(e), l = r.ctx, o = r.w, i = r.h, a = 1 / 0, s = -1 / 0, u = 0; u < t.length; u++)
    t[u] < a && (a = t[u]), t[u] > s && (s = t[u]);
  a === s && (a -= 0.01, s += 0.01);
  var d = t[t.length - 1], f = n > 0 ? n : t[0], c = d >= f ? "#f04438" : "#12b76a";
  l.beginPath(), l.strokeStyle = c, l.lineWidth = 1;
  for (var h = 2, g = (o - h * 2) / (t.length - 1), u = 0; u < t.length; u++) {
    var m = h + u * g, x = i - h - (t[u] - a) / (s - a) * (i - h * 2);
    u === 0 ? l.moveTo(m, x) : l.lineTo(m, x);
  }
  l.stroke();
  var v = h + (t.length - 1) * g, p = i - h - (d - a) / (s - a) * (i - h * 2);
  l.fillStyle = c, l.beginPath(), l.arc(v, p, 2, 0, Math.PI * 2), l.fill();
}
var lu = {}, rt = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, ci = {};
function sg(e) {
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
function Sc(e, t, n) {
  var r = lu[e];
  if (r && Date.now() - r.ts < 216e5) {
    iu(t, r.bars);
    return;
  }
  ci[e] || (ci[e] = 1, sg(function(l) {
    Wo(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete ci[e];
      var a = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(a) || !i)) {
        var s = o.slice(-60);
        lu[e] = { ts: Date.now(), bars: s }, iu(a, s);
      }
    }).catch(function() {
      l(!1), delete ci[e];
      var o = n || 0;
      o < 3 && t && setTimeout(function() {
        Sc(e, t, o + 1);
      }, [6e3, 18e3, 45e3][o]);
    });
  }));
}
function iu(e, t) {
  for (var n = Un(e), r = n.ctx, l = n.w, o = n.h, i = 1 / 0, a = -1 / 0, s = 0; s < t.length; s++)
    t[s].low < i && (i = t[s].low), t[s].high > a && (a = t[s].high);
  i === a && (i -= 0.01, a += 0.01);
  for (var u = l / t.length, d = Math.max(1, u * 0.55), s = 0; s < t.length; s++) {
    var f = t[s], c = f.close >= f.open, h = u * s + u / 2, g = o - 1 - (f.high - i) / (a - i) * (o - 2), m = o - 1 - (f.low - i) / (a - i) * (o - 2), x = o - 1 - (f.open - i) / (a - i) * (o - 2), v = o - 1 - (f.close - i) / (a - i) * (o - 2), p = c ? "#f04438" : "#12b76a";
    r.strokeStyle = p, r.lineWidth = 1, r.beginPath(), r.moveTo(h, g), r.lineTo(h, m), r.stroke(), r.fillStyle = p, r.fillRect(h - d / 2, Math.min(x, v), d, Math.max(1, Math.abs(v - x)));
  }
}
var Ht = [], Kt = [], ft = [], Ec = [], he = [], Wr = 0, Zn = 0, Ee = "", Bt = null, Ue = -1, pe = [], gt = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function zn(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function Hh(e) {
  gt[e] = !gt[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = gt[e] ? "1" : "0.35", t.style.textDecoration = gt[e] ? "none" : "line-through"), pn(Ht, Kt, Ue);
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
    u && (u.textContent = zn(s), u.style.color = s >= 0 ? "#f04438" : "#12b76a");
  }
  i("val_main", t.main), i("val_super", t.super), i("val_large", t.large), i("val_mid", t.mid), i("val_small", t.small);
}
function oa(e, t) {
  if (!e) return -1;
  var n = e.replace(":", "");
  if (n.length < 4) return -1;
  var r = parseInt(n.substring(0, 2), 10) * 60 + parseInt(n.substring(2, 4), 10);
  return t === "hk" ? r <= 720 ? Math.max(0, Math.min(150, r - 570)) : Math.max(150, Math.min(330, 150 + (r - 780))) : t === "us" ? Math.max(0, Math.min(390, r - 570)) : t === "global" ? Math.max(0, Math.min(390, r - 480)) : r <= 690 ? Math.max(0, Math.min(120, r - 570)) : Math.max(120, Math.min(240, 120 + (r - 780)));
}
function ia(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    Bt && (clearInterval(Bt), Bt = null);
    return;
  }
  if (!Vo()) {
    if (!e && !Lt(Ee)) {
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
    mc(Ee, 0).then(function(a) {
      if (r === Ee && a.prices && a.prices.length > 0) {
        Ht = a.prices, Kt = a.amounts || [], ft = a.cumVols || [], Ec = a.rawTimes || [], Zn = a.turnover_pct > 0 ? a.turnover_pct : l ? l.turnover_pct : 0, a.last_close > 0 && (Wr = a.last_close), pn(a.prices, Kt, Ue);
        var s = document.getElementById("sparkModalUpdateTime");
        s && (s.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Lt(Ee) ? "" : "（已停止刷新）"));
      }
    }).catch(function() {
    });
    var i = Ee;
    kr(Ee) || vc(Ee, function(a) {
      i === Ee && (a && a.length > 0 ? (pe = a, Pl(Ue)) : wt = wt || "东财数据不可用", pn(Ht, Kt, Ue));
    });
  }
}
function Kh() {
  wt = "", pe = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), pn(Ht, Kt, Ue), oe[Ee] && (oe[Ee].fundFlow = null, oe[Ee].flowTs = 0), kr(Ee) || vc(Ee, function(t) {
    t && t.length > 0 && (pe = t, Pl(Ue)), pn(Ht, Kt, Ue);
  });
}
var au = 400;
function Tr(e) {
  e && (e.style.zIndex = ++au, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++au;
  })));
}
function Ma(e, t, n) {
  f0();
  var r = document.getElementById("etfHoldPop") ? { code: bo, name: Jh, lastClose: Wr } : null;
  Ee = e, Wr = n || 0, Ue = -1, Ht = [], Kt = [], ft = [], Ec = [], he = [], pe = [], r && Zh(r), ba();
  var l = kr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Nc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, Cr(o), o.onclick = function(h) {
      h.target === o && su();
    };
    try {
      var i = function(h, g) {
        var m = o.querySelector(h);
        m && !m._mfWired && (m._mfWired = 1, m.addEventListener("click", function(x) {
          x.stopPropagation(), g();
        }));
      };
      i('button[onclick*="closeSparkModal"]', su), i("#sparkFlowRetry button", Kh), ["main", "super", "large", "mid", "small"].forEach(function(h) {
        i("#leg_" + h, function() {
          Hh(h);
        });
      });
    } catch {
    }
    var a = document.getElementById("sparkModalCanvas");
    a.addEventListener("mousemove", function(h) {
      Wh(h, a);
    }), a.addEventListener("mouseleave", function() {
      Ue = -1, document.getElementById("sparkTooltip").style.display = "none", Pl(-1), pn(Ht, Kt, -1);
    });
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var s = document.getElementById("sparkModalName");
  pc(e) ? (s.style.cursor = "pointer", s.title = "点击查看成分股") : (s.style.cursor = "", s.title = "");
  var u = document.getElementById("sparkFlowLegends");
  u && (u.style.display = l ? "none" : "flex");
  var d = document.getElementById("sparkModalTurnoverBox");
  d && (d.style.display = Yr(e) ? "none" : "inline"), o.style.display = "flex", Tr(o);
  var f = document.getElementById("sparkModalCanvas"), c = Un(f);
  c.ctx.fillStyle = Sr(f), c.ctx.fillRect(0, 0, c.w, c.h), ia(!0), Bt && (clearInterval(Bt), Bt = null), Lt(Ee) && (Bt = setInterval(function() {
    ia(!1);
  }, 3e3));
}
function su() {
  Bt && (clearInterval(Bt), Bt = null), Ue = -1, ba();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    _c();
    var n = aa;
    aa = null, n && (Ma(n.code, n.name, n.lastClose), Mc(n.code, n.name));
  }
}
function Wh(e, t) {
  var n = document.getElementById("sparkTooltip");
  if (!he.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    Ue !== -1 && (Ue = -1, n.style.display = "none", Pl(-1), pn(Ht, Kt, -1));
    return;
  }
  for (var s = 0, u = 1 / 0, d = 0; d < he.length; d++) {
    var f = Math.abs(he[d].x - l);
    f < u && (u = f, s = d);
  }
  var c = Ue;
  Ue = s;
  var h = he[s];
  n.style.display = "block";
  var g = h.x + 15;
  g > r.width - 220 && (g = h.x - 220);
  var m = o - 80;
  m < 10 && (m = 10), n.style.left = g + "px", n.style.top = m + "px";
  var x = h.rawTime ? h.rawTime.length >= 4 ? h.rawTime.substring(0, 2) + ":" + h.rawTime.substring(2, 4) : h.rawTime : "", v = h.v, p = Wr > 0 ? Wr : Ht[0], y = p > 0 ? (v - p) / p * 100 : 0;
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
  else if (Ue >= 0 && ft.length > Ue) {
    var b = ft[Ue] - (Ue ? ft[Ue - 1] : 0);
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
        var L = Math.abs(pe[N].mIdx - h.mIdx);
        L < te && (te = L, H = pe[N]);
      }
    if (H) {
      let M = function(R, B) {
        var W = document.getElementById(R);
        W && (W.textContent = zn(B), W.style.color = B >= 0 ? "#f04438" : "#12b76a");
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
  var u = Wr > 0 ? Wr : e[0], d = 58, f = 65, c = 25, h = 35, g = a - d - f, m = s - c - h, x = kr(Ee), v = Ee.indexOf(".HK") >= 0, p = /\.US$/.test(Ee), y = Ee === "N225" || Ee === "KS11", w = y || p ? 390 : v ? 330 : 240;
  y && (x = !0);
  var C = (!ft.length || !ft.some(function(ae) {
    return ae > 0;
  })) && (!t.length || !t.some(function(ae) {
    return ae > 0;
  })), S, T, _, F, I;
  x && C ? (T = 0, F = 0, _ = 0, I = 0, S = m) : C ? (T = m * 0.78, _ = 0, I = 0, S = m - T - 8, F = c + S + 8) : x ? (T = 0, F = 0, S = m * 0.72, _ = m * 0.28, I = c + S + 4) : (S = m * 0.54, T = m * 0.24, F = c + S + 8, _ = m * 0.22 - 14, I = F + T + 6);
  for (var k = 0, P = 0, b = 0; b < e.length; b++) {
    var ue = e[b] - u;
    ue > k && (k = ue), ue < P && (P = ue);
  }
  var H = Math.max(k, -P) * 1.15;
  H < 1e-3 && (H = u * 5e-3 || 0.01);
  var N = u - H, te = u + H, L = c + S - (u - N) / (te - N) * S, M = ft.length > 0 ? ft[ft.length - 1] : 0, R = Zn > 0 ? Zn : 0.01, B = document.getElementById("sparkModalTurnoverVal");
  B && (B.textContent = Zn ? Zn.toFixed(2) + "%" : "0.00%");
  var W = document.getElementById("sparkModalPriceInfo");
  if (W && e.length > 0) {
    var fe = e[e.length - 1], Q = fe - u, Y = u > 0 ? Q / u * 100 : 0;
    W.innerHTML = '<span style="color:' + (Q >= 0 ? "#f04438" : "#12b76a") + '">' + fe.toFixed(2) + " (" + (Q >= 0 ? "+" : "") + Y.toFixed(2) + "%)</span>";
  }
  he = [];
  for (var ne = p ? "us" : y ? "global" : v ? "hk" : "cn", b = 0; b < e.length; b++) {
    var $ = Ec[b], se = oa($, ne);
    se < 0 && (se = e.length > 1 ? Math.round(b / (e.length - 1) * w) : b);
    var Ne = M > 0 && Zn > 0 ? ft[b] / M * Zn : 0, Ce = d + se / w * g, ve = c + S - (e[b] - N) / (te - N) * S, q = c + S - Ne / R * S * 0.85;
    he.push({ x: Ce, y: ve, yTo: q, v: e[b], toPct: Ne, amt: t[b], rawTime: $, mIdx: se });
  }
  i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1;
  for (var K = 0; K < 5; K++) {
    var J = c + K * S / 4;
    i.beginPath(), i.moveTo(d, J), i.lineTo(a - f, J), i.stroke();
  }
  if (he.length > 0) {
    var ge = c + S, we = e[e.length - 1], Le = we > u ? "rgba(239,68,68,0.12)" : we < u ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    i.beginPath(), i.moveTo(he[0].x, he[0].y);
    for (var V = 1; V < he.length; V++)
      i.lineTo(he[V].x, he[V].y);
    i.lineTo(he[he.length - 1].x, ge), i.lineTo(he[0].x, ge), i.closePath(), i.fillStyle = Le, i.fill();
  }
  i.strokeStyle = "rgba(255,255,255,.35)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(d, L), i.lineTo(a - f, L), i.stroke(), i.setLineDash([]);
  var ee = L;
  if (ee > c + S - 10 && (ee = c + S - 10), ee < c + 12 && (ee = c + 12), he.length > 1 && Zn > 0 && !Yr(Ee)) {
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
  function Ve(ae) {
    return Oe - ae / je * (T / 2);
  }
  if (!x && T > 0)
    if (i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1, i.strokeRect(d, F, g, T), i.strokeStyle = "rgba(255,255,255,.28)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(d, Oe), i.lineTo(a - f, Oe), i.stroke(), i.setLineDash([]), pe && pe.length > 0) {
      let ae = function(le, Qt, _t, Jr) {
        i.strokeStyle = Qt, i.lineWidth = _t, Jr ? i.setLineDash([5, 3]) : i.setLineDash([]), i.beginPath();
        for (var Yn = !1, Sn = 0; Sn < pe.length; Sn++) {
          var rn = pe[Sn];
          if (!(rn.mIdx < 0)) {
            var Bl = d + rn.mIdx / w * g, Qe = Ve(rn[le]);
            Yn ? i.lineTo(Bl, Qe) : (i.moveTo(Bl, Qe), Yn = !0);
          }
        }
        i.stroke(), i.setLineDash([]);
      };
      for (var We = 0, V = 0; V < pe.length; V++) {
        var ke = pe[V];
        gt.main && Math.abs(ke.main) > We && (We = Math.abs(ke.main)), gt.super && Math.abs(ke.super) > We && (We = Math.abs(ke.super)), gt.large && Math.abs(ke.large) > We && (We = Math.abs(ke.large)), gt.mid && Math.abs(ke.mid) > We && (We = Math.abs(ke.mid)), gt.small && Math.abs(ke.small) > We && (We = Math.abs(ke.small));
      }
      We < 1e4 && (We = 1e4), je = We * 1.15, gt.small && ae("small", "#12b76a", 1.2, !1), gt.mid && ae("mid", "#38bdf8", 1.2, !1), gt.large && ae("large", "#f97316", 1.6, !1), gt.super && ae("super", "#f04438", 1.8, !1), gt.main && ae("main", "#facc15", 2.8, !0), i.textAlign = "right", i.font = "10px sans-serif", i.fillStyle = "#f04438", i.fillText("+" + zn(je).replace("+", ""), d - 2, F + 10), i.fillStyle = "#ffffff", i.fillText("0轴", d - 2, Oe + 3), i.fillStyle = "#12b76a", i.fillText("-" + zn(je).replace("+", ""), d - 2, F + T - 2), i.textAlign = "left", i.fillStyle = "#f04438", i.fillText("净流入", a - f + 4, F + 10), i.fillStyle = "#8b93a3", i.fillText("0.00", a - f + 4, Oe + 3), i.fillStyle = "#12b76a", i.fillText("净流出", a - f + 4, F + T - 2);
    } else {
      var l = document.getElementById("sparkFlowRetry");
      l && (l.style.display = wt ? "block" : "none");
      var at = document.getElementById("sparkFlowErrText");
      at && wt && (at.textContent = "资金流拉取失败: " + wt), i.fillStyle = wt ? "#f04438" : "#8b93a3", i.font = "11px sans-serif", i.textAlign = "center", i.fillText(wt ? "资金流拉取失败" : "正在拉取主力资金流向数据...", d + g / 2, F + T / 2 + 4);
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
      let ae = function(le) {
        return le >= 1e8 ? (le / 1e8).toFixed(1) + "亿" : le >= 1e4 ? (le / 1e4).toFixed(0) + "万" : String(Math.round(le));
      };
      for (var _e = Math.max(1, g / w * 0.75), b = 0; b < he.length; b++) {
        var zt = he[b], Tt = nt ? nt[b] : zt.amt, Je = Tt / He * _ * 0.88, mt = b === 0 ? u : e[b - 1];
        i.fillStyle = zt.v >= mt ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", i.fillRect(zt.x - _e / 2, I + _ - Je, _e, Je);
      }
      i.strokeStyle = "rgba(255,255,255,.15)", i.lineWidth = 1, i.beginPath(), i.moveTo(d, I - 3), i.lineTo(a - f, I - 3), i.stroke(), i.fillStyle = "#8b93a3", i.font = "9px sans-serif", i.textAlign = "right";
      for (var de = [[1, ae(He)], [0.5, ae(He / 2)], [0, "0"]], vt = 0; vt < de.length; vt++) {
        var Vt = I + _ - de[vt][0] * _ * 0.88;
        i.fillText(de[vt][1], d - 2, Vt + 3);
      }
      i.textAlign = "left";
    }
  }
  i.textAlign = "right", i.fillStyle = "#d1d5db", i.font = "11px sans-serif";
  for (var K = 0; K < 5; K++) {
    var ie = te - K * (te - N) / 4, J = c + K * S / 4;
    Math.abs(J - ee) < 16 || i.fillText(ie.toFixed(2), d - 2, J + 4);
  }
  i.textAlign = "left";
  for (var Se = u > 0 ? (te - u) / u * 100 : 0, st = u > 0 ? (N - u) / u * 100 : 0, K = 0; K < 5; K++) {
    var Ct = Se - K * (Se - st) / 4, J = c + K * S / 4;
    Math.abs(J - ee) < 18 || (i.fillStyle = Ct >= 0 ? "#f04438" : "#12b76a", i.fillText((Ct >= 0 ? "+" : "") + Ct.toFixed(2) + "%", a - f + 4, J + 4));
  }
  i.fillStyle = "#ffffff", i.font = "10px sans-serif", i.textAlign = "right", i.fillText("昨收", d - 2, ee - 8), i.fillText(u.toFixed(2), d - 2, ee + 4), i.textAlign = "left", i.fillText("0.00%", a - f + 4, ee + 3);
  var nn = _ > 0 ? I + _ : T > 0 ? F + T : c + S;
  i.fillStyle = "#d1d5db", i.font = "10px sans-serif", i.textAlign = "center";
  var Qn = p ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : y ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : v ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (Qn.forEach(function(ae) {
    var le = d + ae.m / w * g;
    i.strokeStyle = "rgba(255,255,255,.15)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(le, c), i.lineTo(le, nn), i.stroke(), i.setLineDash([]), i.fillText(ae.l, le, s - h + 14);
  }), n !== void 0 && n >= 0 && n < he.length) {
    var E = he[n];
    if (i.strokeStyle = "rgba(255,255,255,0.7)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(E.x, c), i.lineTo(E.x, nn), i.stroke(), i.beginPath(), i.moveTo(d, E.y), i.lineTo(a - f, E.y), i.stroke(), i.setLineDash([]), i.fillStyle = E.v >= u ? "#f04438" : "#12b76a", i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.stroke(), !x && T > 0 && pe && pe.length > 0) {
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
        var ze = Ve(A.main);
        i.fillStyle = "#facc15", i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var At = "", Po = null, Ge = [], Pn = -1, Rt = null, vn = 0, tr = 0, $l = !1, Yf = 0, Gf = 0, Ye = [];
function ug() {
  Br = !Br, localStorage.setItem("show5dVolume", Br ? "true" : "false"), Tc(), xn(Pn);
}
function Tc() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Br ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Br ? "#eab308" : "#8b93a3", e.style.borderColor = Br ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function uu(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    Rt && (clearInterval(Rt), Rt = null);
    return;
  }
  if (!Vo()) {
    if (!e && !Lt(At)) {
      Rt && (clearInterval(Rt), Rt = null);
      var n = document.getElementById("modal5dUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    var r = At;
    _h(At, function(l) {
      if (r === At) {
        var o = document.getElementById("modal5dCanvas"), i = Un(o);
        if (!l || !l.trends || !l.trends.length) {
          Po || (i.ctx.fillStyle = Sr(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#f04438", i.ctx.textAlign = "center", i.ctx.fillText("未能获取到5日分时数据", i.w / 2, i.h / 2));
          return;
        }
        Po = l, Uh(l), xn(-1);
        var a = document.getElementById("modal5dUpdateTime");
        a && (a.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Lt(At) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function cg(e, t) {
  At = e, Pn = -1, Po = null, Ge = [], tr = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Nc, n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, Cr(n), n.onclick = function(i) {
      i.target === n && $h();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      Mi(i, r);
    }), r.addEventListener("mouseleave", function() {
      Pn = -1, document.getElementById("modal5dTooltip").style.display = "none", Po && xn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = i.clientX - a.left, u = 58, d = 65, f = a.width - u - d, c = Math.max(0, Math.min(1, (s - u) / f)), h = Ge.length, g = h - tr, m = Math.max(0, g - vn), x = m + c * Math.max(0, g - m - 1), v = i.deltaY > 0 ? 1 : -1, p = Math.ceil(vn * 0.15) || 20, y = Math.max(40, Math.min(h, vn + v * p)), w = x - c * Math.max(0, y - 1), C = w + y;
        w < 0 && (w = 0, C = y), C > h && (C = h, w = Math.max(0, h - y)), vn = y, tr = Math.max(0, Math.round(h - C)), xn(-1), Mi(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Ge || !Ge.length) && ($l = !1, vn = Ge.length, tr = 0, Pn = -1, document.getElementById("modal5dTooltip").style.display = "none", xn(-1), Mi(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && ($l = !0, r.style.cursor = "grabbing", Yf = i.clientX, Gf = tr);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!$l || !Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = a.width - 58 - 65, u = s / vn, d = Math.round((i.clientX - Yf) / u);
        tr = Math.max(0, Math.min(Ge.length - vn, Gf + d)), xn(-1);
      }
    }), window.addEventListener("mouseup", function() {
      $l && ($l = !1, r.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, Tc(), n.style.display = "flex", Tr(n);
  var l = document.getElementById("modal5dCanvas"), o = Un(l);
  o.ctx.fillStyle = Sr(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#8b93a3", o.ctx.font = "14px sans-serif", o.ctx.textAlign = "center", o.ctx.fillText("正在拉取 5 日分时数据...", o.w / 2, o.h / 2), uu(!0), Rt && (clearInterval(Rt), Rt = null), Lt(At) && (Rt = setInterval(function() {
    uu(!1);
  }, 15e3));
}
function Uh(e) {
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
    var d = a;
    s && typeof s.change_5d == "number" && s.change_5d !== 0 && (d = +(o / (1 + s.change_5d / 100)).toFixed(2));
    for (var f = {}, c = 0; c < r.length; c++) {
      var h = r[c];
      if (c === 0)
        f[h] = d > 0 ? d : a;
      else {
        var g = n[r[c - 1]];
        f[h] = parseFloat(g[g.length - 1].split(",")[2]);
      }
    }
    Ge = [], t.forEach(function(m) {
      var x = m.split(","), v = x[0].trim(), p = v.split(" "), y = p[0], w = p[1] || "", C = parseFloat(x[1]) || parseFloat(x[2]), S = parseFloat(x[2]), T = parseFloat(x[7]), _ = parseFloat(x[5]), F = parseFloat(x[6]) || 0, I = f[y] || S, k = I > 0 ? (S - I) / I * 100 : 0, P = Ca(F);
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
    }), vn = Ge.length, tr = 0;
  }
}
function $h() {
  Rt && (clearInterval(Rt), Rt = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), Pn = -1;
}
function Mi(e, t) {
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
  for (var s = 0, u = 1 / 0, d = 0; d < Ye.length; d++) {
    var f = Math.abs(Ye[d].x - l);
    f < u && (u = f, s = d);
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
  var p = document.getElementById("modal5dTipDayPct");
  p.textContent = (h.dayPct >= 0 ? "+" : "") + h.dayPct.toFixed(2) + "%", p.style.color = h.dayPct >= 0 ? "#f04438" : "#12b76a", s !== c && (document.getElementById("modal5dTipAvg").textContent = h.avg > 0 ? h.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = h.amtStr, xn(s));
}
function xn(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !Ge || !Ge.length)) {
    var n = Un(t), r = n.ctx, l = n.w, o = n.h;
    r.fillStyle = Sr(t), r.fillRect(0, 0, l, o);
    var i = Ge.length, a = i - tr, s = Math.max(0, a - vn), u = Ge.slice(s, a);
    if (u.length) {
      for (var d = Ge[i - 1].price, f = null, c = 0; c < xe.length; c++)
        if (xe[c]._fc === At) {
          f = xe[c];
          break;
        }
      var h = Ge[0], g = h && h.open ? h.open : h ? h.price : 0, m = 0, x = g;
      f && typeof f.change_5d == "number" && f.change_5d !== 0 ? (m = f.change_5d, x = +(d / (1 + m / 100)).toFixed(2)) : g > 0 && (m = +((d - g) / g * 100).toFixed(2), x = g);
      var v = m >= 0 ? "#f04438" : "#12b76a", p = document.getElementById("modal5dPriceInfo");
      p && (p.innerHTML = '最新价：<b style="color:' + v + ';font-size:1.05em">' + d.toFixed(2) + "</b>");
      var y = document.getElementById("modal5dChange5d");
      y && (y.style.background = m >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", y.style.border = "1px solid " + (m >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), y.style.color = v, y.textContent = "5日涨跌幅：" + (m >= 0 ? "+" : "") + m.toFixed(2) + "%");
      var w = 58, C = 65, S = 30, T = 35, _ = l - w - C, F = o - S - T, I = Br, k, P, b;
      I ? (k = F * 0.72, P = F * 0.28, b = S + k + 4) : (k = F, P = 0, b = S + k);
      for (var ue = 0, H = 0, N = 0; N < u.length; N++) {
        var te = u[N].price - x;
        te > ue && (ue = te), te < H && (H = te);
      }
      var L = Math.max(ue, -H) * 1.12;
      L < 1e-3 && (L = x * 0.01);
      var M = x - L, R = x + L, B = S + k - (x - M) / (R - M) * k;
      Ye = [];
      for (var W = u.length, N = 0; N < W; N++) {
        var fe = w + N / Math.max(1, W - 1) * _, Q = S + k - (u[N].price - M) / (R - M) * k, Y = S + k - (u[N].avg - M) / (R - M) * k, ne = Object.assign({}, u[N]);
        ne.x = fe, ne.y = Q, ne.yAvg = Y, Ye.push(ne);
      }
      r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
      for (var $ = 0; $ < 5; $++) {
        var se = S + $ * k / 4;
        r.beginPath(), r.moveTo(w, se), r.lineTo(l - C, se), r.stroke();
      }
      for (var Ne = [], Ce = [], ve = "", N = 0; N < Ye.length; N++) {
        var q = Ye[N];
        ve && q.datePart !== ve && (Ce.length && Ne.push(Ce), Ce = []), Ce.push(q), ve = q.datePart;
      }
      if (Ce.length && Ne.push(Ce), Ye.length > 0) {
        var K = S + k;
        r.fillStyle = m >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Ne.forEach(function(ie) {
          if (ie.length) {
            r.beginPath(), r.moveTo(ie[0].x, K), r.lineTo(ie[0].x, ie[0].y);
            for (var Se = 1; Se < ie.length; Se++)
              r.lineTo(ie[Se].x, ie[Se].y);
            r.lineTo(ie[ie.length - 1].x, K), r.closePath(), r.fill();
          }
        });
      }
      for (var J = [], ge = { dateStr: u[0].datePart, startX: Ye[0].x, endX: Ye[0].x }, N = 1; N < W; N++) {
        var we = u[N - 1].datePart, Le = u[N].datePart;
        if (Le !== we) {
          ge.endX = Ye[N - 1].x, J.push(ge);
          var V = Ye[N].x;
          r.strokeStyle = "rgba(234,179,8,0.45)", r.lineWidth = 1, r.setLineDash([4, 4]), r.beginPath(), r.moveTo(V, S), r.lineTo(V, S + k + P), r.stroke(), r.setLineDash([]), ge = { dateStr: Le, startX: V, endX: V };
        } else
          ge.endX = Ye[N].x;
      }
      J.push(ge), r.font = "11px sans-serif", r.textAlign = "center", r.fillStyle = "#eab308", J.forEach(function(ie) {
        var Se = (ie.startX + ie.endX) / 2, st = ie.dateStr ? ie.dateStr.substring(5) : "";
        r.fillText(st, Se, S - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(w, B), r.lineTo(l - C, B), r.stroke(), r.setLineDash([]);
      var ee = B;
      if (ee > S + k - 10 && (ee = S + k - 10), ee < S + 12 && (ee = S + 12), r.strokeStyle = "#eab308", r.lineWidth = 1.2, Ne.forEach(function(ie) {
        if (ie.length) {
          r.beginPath(), r.moveTo(ie[0].x, ie[0].yAvg);
          for (var Se = 1; Se < ie.length; Se++)
            r.lineTo(ie[Se].x, ie[Se].yAvg);
          r.stroke();
        }
      }), r.strokeStyle = "#38bdf8", r.lineWidth = 1.5, Ne.forEach(function(ie) {
        if (ie.length) {
          r.beginPath(), r.moveTo(ie[0].x, ie[0].y);
          for (var Se = 1; Se < ie.length; Se++)
            r.lineTo(ie[Se].x, ie[Se].y);
          r.stroke();
        }
      }), I && P > 0) {
        for (var Ae = 0, N = 0; N < W; N++)
          u[N].amt > Ae && (Ae = u[N].amt);
        if (Ae > 0)
          for (var Oe = Math.max(1, _ / W * 0.9), N = 0; N < W; N++) {
            var q = Ye[N], je = q.amt / Ae * P * 0.88, Ve = N === 0 ? x : u[N - 1].price;
            r.fillStyle = q.price >= Ve ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", r.fillRect(q.x - Oe / 2, b + P - je, Oe, je);
          }
      }
      r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
      for (var $ = 0; $ < 5; $++) {
        var We = R - $ * (R - M) / 4, se = S + $ * k / 4;
        Math.abs(se - ee) < 14 || r.fillText(We.toFixed(2), w - 4, se + 4);
      }
      r.textAlign = "left";
      for (var ke = x > 0 ? (R - x) / x * 100 : 0, at = x > 0 ? (M - x) / x * 100 : 0, $ = 0; $ < 5; $++) {
        var He = ke - $ * (ke - at) / 4, se = S + $ * k / 4;
        Math.abs(se - ee) < 14 || (r.fillStyle = He >= 0 ? "#f04438" : "#12b76a", r.fillText((He >= 0 ? "+" : "") + He.toFixed(2) + "%", l - C + 4, se + 4));
      }
      r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("5日基准", w - 4, ee - 2), r.fillText(x.toFixed(2), w - 4, ee + 10), r.textAlign = "left", r.fillText("0.00%", l - C + 4, ee + 3);
      var nt = At.indexOf(".HK") >= 0, _e = S + k + P;
      r.fillStyle = "#8b93a3", r.font = "10px sans-serif";
      var zt = vn < Ge.length * 0.75;
      if (!zt)
        J.forEach(function(ie) {
          var Se = ie.endX - ie.startX;
          if (!(Se < 35)) {
            var st = "09:30", Ct = nt ? "12:00/13:00" : "11:30/13:00", nn = nt ? "16:00" : "15:00";
            At === "N225" ? (st = "08:00", Ct = "10:30/11:30", nn = "14:30") : At === "KS11" ? (st = "08:00", Ct = "11:15", nn = "14:30") : /\.US$/.test(At) && (st = "09:30", Ct = "12:30", nn = "16:00"), r.textAlign = "left", r.fillText(st, ie.startX + 2, _e + 16), r.textAlign = "center", r.fillText(Ct, (ie.startX + ie.endX) / 2, _e + 16), r.textAlign = "right", r.fillText(nn, ie.endX - 2, _e + 16);
          }
        });
      else
        for (var Tt = 5, Je = 0; Je < Tt; Je++) {
          var mt = Math.round(Je / (Tt - 1) * (Ye.length - 1)), de = Ye[mt];
          if (de) {
            var vt = de.timePart || "";
            (Je === 0 || Je === Tt - 1 || mt > 0 && de.datePart !== Ye[mt - 1].datePart) && (vt = (de.datePart ? de.datePart.substring(5) + " " : "") + vt), r.textAlign = Je === 0 ? "left" : Je === Tt - 1 ? "right" : "center";
            var Vt = Je === 0 ? de.x + 2 : Je === Tt - 1 ? de.x - 2 : de.x;
            r.fillText(vt, Vt, _e + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ye.length) {
        var q = Ye[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(q.x, S), r.lineTo(q.x, _e), r.stroke(), r.beginPath(), r.moveTo(w, q.y), r.lineTo(l - C, q.y), r.stroke(), r.setLineDash([]), r.fillStyle = "#8b93a3", r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var Z = [], Dn = "", yt = 999, Cn = 0, bn = 0, ir = 0, Jn = !1, Xf = 0, Jf = 0, Yt = !1, pt = -1;
function Ii(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function Vh(e, t, n, r) {
  if (f0(), Dn = e, yt = 999, Cn = 0, Jn = !1, Yt = !1, pt = -1, Lg(e), bn = n || 0, ir = r || 0, !bn || !ir) {
    for (var l = 0; l < xe.length; l++)
      if (xe[l]._fc === e) {
        bn || (bn = xe[l].float_mcap_yi || 0), ir || (ir = xe[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Nc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, Cr(o), o.onclick = function(d) {
      d.target === o && cu();
    };
    try {
      o.querySelectorAll(".kline-btn").forEach(function(d) {
        if (!d._mfWired) {
          d._mfWired = 1;
          var f = d.textContent || "", c = f.indexOf("30") >= 0 ? 30 : f.indexOf("60") >= 0 ? 60 : f.indexOf("120") >= 0 ? 120 : 999;
          d.addEventListener("click", function(h) {
            h.stopPropagation(), t0(c, d);
          });
        }
      });
      var i = o.querySelector("button:not(.kline-btn)");
      i && !i._mfWired && (i._mfWired = 1, i.addEventListener("click", function(d) {
        d.stopPropagation(), cu();
      }));
    } catch {
    }
    var a = document.getElementById("klineConcepts");
    a.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var s = document.getElementById("klineModalCanvas");
    s.addEventListener("mousemove", function(d) {
      Jn || du(d, s);
    }), s.addEventListener("mouseleave", function() {
      Jn || (pt = -1, document.getElementById("klineTooltip").style.display = "none", Zt(Z, -1));
    }), s.addEventListener("wheel", function(d) {
      if (d.preventDefault(), !(!Z || !Z.length)) {
        var f = yt, c = pt, h = c >= 0 && c < f ? (c + 0.5) / f : 1, g = Math.ceil(f * 0.12) || 3;
        if (yt = Math.max(15, Math.min(Z.length, f + (d.deltaY > 0 ? 1 : -1) * g)), yt !== f) {
          if (h < 1) {
            var m = Z.length - Cn - f + c;
            Cn = Math.round(Math.max(0, Math.min(Z.length - yt, Z.length - m - (1 - h) * yt - 0.5)));
          }
          Ii(yt), Jn ? Zt(Z, -1) : (pt = -1, du(d, s));
        }
      }
    }, { passive: !1 }), s.addEventListener("dblclick", function(d) {
      d.preventDefault(), !(!Z || !Z.length) && (Cn = 0, yt = 999, pt = -1, Ii(999), Zt(Z, -1));
    }), s.addEventListener("mousedown", function(d) {
      d.button !== 0 || !Z || !Z.length || (d.preventDefault(), Jn = !0, s.style.cursor = "grabbing", pt = -1, Xf = d.clientX, Jf = Cn, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(d) {
      if (!(!Jn || !Z || !Z.length)) {
        var f = s.getBoundingClientRect(), c = Ic(f.width), h = c / yt, g = Math.round((d.clientX - Xf) / h);
        Cn = Math.max(0, Math.min(Z.length - yt, Jf + g)), Zt(Z, -1);
      }
    }), window.addEventListener("mouseup", function() {
      Jn && (Jn = !1, s.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var u = document.getElementById("klineFlowHeader");
  u && (u.style.display = "none"), o.style.display = "flex", Tr(o), Ii(999), Qh(), Ia(e);
}
function Ia(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = Sr(t), n.fillRect(0, 0, t.width, t.height);
  }
  Z = [];
  var r = e;
  Wo(e).then(function(l) {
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
      yt >= 999 && (yt = Z.length), n0(e, bn), Zt(Z, -1), Ph(e, function(s) {
        if (r === Dn && s && Object.keys(s).length > 0) {
          var u = !1;
          Z.forEach(function(d) {
            var f = d.date.trim(), c = s[f] || s[f.replace(/-/g, "")];
            c ? (d.mainFlow = c.main, d.superFlow = c.super, d.largeFlow = c.large, u = !0) : d.mainFlow = null;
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
function cu() {
  document.getElementById("klineModal").style.display = "none", c0();
}
function Qh(e) {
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
function Yh() {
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
  localStorage.setItem("autoScale", e ? "true" : "false"), Yh() && dn();
}
var Gh = "themeMode";
function $o() {
  return localStorage.getItem(Gh) || "dark";
}
function Cc() {
  var e = $o();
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
  be && be.classList.toggle("theme-light", Cc() === "light"), Ng();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[$o()]);
}
function Xh(e) {
  localStorage.setItem(Gh, e), Pa();
}
function gg() {
  var e = ["dark", "light", "auto"];
  Xh(e[(e.indexOf($o()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      $o() === "auto" && Pa();
    });
  } catch {
  }
function yg() {
  kc(), dn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && pn(Ht, Kt, Ue);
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
    t && t.style.display === "flex" && pn(Ht, Kt, Ue);
  } catch {
  }
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden)
    try {
      var e = document.getElementById("sparkModal");
      e && e.style.display === "flex" && ia(!1);
      var t = document.getElementById("klineModal");
      t && t.style.display === "flex" && Dn && Date.now() - (window._mfKlineLoadTs || 0) > 6e4 && Ia(Dn);
    } catch {
    }
});
function xg(e, t) {
  var n = $n().indexOf(e) < 0, r = Gr(n ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!r) {
    alert(Ll);
    return;
  }
  Promise.resolve(r.call(gr.api, e)).then(function() {
    return Xr();
  }).catch(function(l) {
    alert((n ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var bo = "", Bn = null, fi = "", Jh = "", yn = { key: "wpct", dir: -1 }, wg = {}, Zf = {}, aa = null;
function _c() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function Zh(e) {
  _c(), aa = null;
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
    a.id = "sparkUnderlay", a.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (au || 400), a.appendChild(r), Cr(a), aa = e;
  }
}
function ba() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), bo = "", Bn = null;
}
function kg() {
  pc(Ee) && Mc(Ee, document.getElementById("sparkModalName").textContent);
}
function Sg(e) {
  yn.key === e ? yn.dir = -yn.dir : (yn.key = e, yn.dir = e === "name" ? 1 : -1), kl();
}
function el(e) {
  return yn.key !== e ? "" : yn.dir < 0 ? "▼" : "▲";
}
function qh() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + el("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + el("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + el("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + el("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + el("mcap") + "</span>";
}
function kl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = qh()), Bn === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!Bn.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = yn.key, r = yn.dir, l = Bn.slice().sort(function(x, v) {
      if (n === "name") return r * (x.name || "").localeCompare(v.name || "", "zh");
      var p = x[n] == null ? -1 / 0 : x[n], y = v[n] == null ? -1 / 0 : v[n];
      return r * (p - y);
    }), o = "", i = $n(), a = 0; a < l.length; a++) {
      var s = l[a], u = wl(s.code), d = u && i.indexOf(u) >= 0, f = s.pct == null ? "--" : (s.pct > 0 ? "+" : "") + s.pct.toFixed(2) + "%", c = s.price == null ? "--" : (+s.price).toFixed(3).replace(/\.?0+$/, ""), h = s.wpct == null ? "--" : (+s.wpct).toFixed(2) + "%", g = s.mcap == null ? "--" : (s.mcap / 1e8).toFixed(0) + "亿", m = s.pct == null ? "#8b93a5" : s.pct > 0 ? "#f04438" : s.pct < 0 ? "#12b76a" : "#8b93a5";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + s.code + "','" + Ln(s.name) + "'," + (s.fmcap == null ? 0 : s.fmcap / 1e8) + "," + (s.mcap == null ? 0 : s.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + It(s.name) + hc(s.code) + ' <span style="color:#8b93a5;font-size:10px">' + s.code + "</span></span>" + (u ? `<span onclick="event.stopPropagation();toggleWatch('` + u + "','" + Ln(s.name) + `')" title="` + (d ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (d ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + c + '</span><span style="width:54px;text-align:right;color:' + m + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + u + "','" + Ln(s.name) + "'," + (s.lastClose || 0) + ')" title="点击查看分时图">' + f + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + h + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function e0(e) {
  var t = bo === e ? Bn : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return wl(r.code) ? zl(wl(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(Ta + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (bo === e) {
        var l = {};
        Ho(r).forEach(function(o) {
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
function Mc(e, t) {
  ba();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), Tr(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, a = window.innerWidth - 470 - 8;
  i > a && (i = Math.max(a, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", bo = e, Jh = t, Bn = null, fi = "", yn = { key: "wpct", dir: -1 }, kl();
  var s = wg[e];
  if (s && Date.now() - s.ts < 3e5) {
    Bn = s.list, fi = s.asof || "", fi && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + fi), kl(), e0(e);
    return;
  }
  if (Zf[e]) return;
  delete Zf[e], Bn = [], u("持仓数据需本地加速服务, 插件模式下不可用"), kl();
  function u(d) {
    var f = document.getElementById("ehRows");
    f && (f.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + d + "</div>");
  }
}
function t0(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!Z || !Z.length) && (yt = e >= 999 ? Z.length : Math.min(e, Z.length), Cn = 0, Zt(Z, -1));
}
function Pi(e, t) {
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
var Fo = !1, No = 0, fu = 100, Ur = null, pl = { endIdx: -1, result: null };
function Ic(e) {
  var t = Fo && No > 0 && !!Ur;
  return e - 58 - (t ? 130 : 20);
}
function n0(e, t) {
  if (Fo = !1, No = 0, Ur = null, fu = 100, pl.endIdx = -1, pl.result = null, !(Yr(e) || e === "N225" || e === "KS11")) {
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
        No = l * 1e8 / o, fu = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, a = -1 / 0, r = 0; r < Z.length; r++)
          Z[r].low < i && (i = Z[r].low), Z[r].high > a && (a = Z[r].high);
        a <= i || (Ur = { pMin: i * 0.998, pMax: a * 1.002, bins: 220 }, Fo = !0);
      }
    }
  }
}
function r0(e) {
  if (!Fo || !Ur || e < 0 || e >= Z.length) return null;
  if (pl.endIdx === e) return pl.result;
  for (var t = Ur, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = Z[o], a = (i.vol || 0) * fu;
    if (!(a <= 0 || i.high <= 0)) {
      var s = Math.min(1, a / No);
      if (!(s <= 0)) {
        for (var u = 0; u < n; u++) l[u] *= 1 - s;
        var d, f, c, h;
        i.high <= i.low ? (c = i.close, h = 0, d = f = Math.max(0, Math.min(n - 1, Math.round((c - t.pMin) / r)))) : (c = i.amt > 0 ? i.amt / a : (i.open + i.close + i.high + i.low) / 4, c < i.low ? c = i.low : c > i.high && (c = i.high), h = i.high - i.low, d = Math.max(0, Math.floor((i.low - t.pMin) / r)), f = Math.min(n - 1, Math.ceil((i.high - t.pMin) / r)));
        for (var g = 0, u = d; u <= f; u++) {
          var m = t.pMin + (u + 0.5) * r, x = h === 0 ? 1 : 1 - Math.abs(m - c) / h;
          x > 0 && (g += x);
        }
        if (g > 0)
          for (var v = s / g, u = d; u <= f; u++) {
            var p = t.pMin + (u + 0.5) * r, y = h === 0 ? 1 : 1 - Math.abs(p - c) / h;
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
function du(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!Z || !Z.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = Ic(r.width), i = e.clientX - r.left, a = pt;
  if (i < l || i > l + o) {
    pt = -1, n.style.display = "none", a !== -1 && Zt(Z, -1);
    return;
  }
  var s = Z.length - Cn, u = Math.max(0, s - yt), d = Z.slice(u, s);
  if (d.length) {
    var f = o / d.length, c = Math.floor((i - l) / f);
    c = Math.max(0, Math.min(d.length - 1, c)), pt = c, n.style.display = "block";
    var h = i - 215;
    h < 5 && (h = i + 15);
    var g = e.clientY - r.top - 80;
    if (g < 10 && (g = 10), n.style.left = h + "px", n.style.top = g + "px", c !== a) {
      var m = d[c], x = u + c, v = x > 0 ? Z[x - 1].close : m.open, p = m.close - v, y = v > 0 ? (p / v * 100).toFixed(2) : "0.00", w = m.amt || 0, C = Ca(w), S = "";
      if (Yt && m.mainFlow != null) {
        var T = m.mainFlow >= 0 ? "#f04438" : "#12b76a";
        S = '<div>主力净流入: <span style="color:' + T + ';font-weight:700">' + zn(m.mainFlow) + "</span></div>";
      }
      n.innerHTML = "<div>日期: " + m.date + "</div><div>开盘: " + m.open.toFixed(2) + " 收盘: " + m.close.toFixed(2) + "</div><div>最高: " + m.high.toFixed(2) + " 最低: " + m.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (p >= 0 ? "#f04438" : "#12b76a") + '">' + (p >= 0 ? "+" : "") + y + "%</span></div><div>成交额: " + C + "</div>" + S, Zt(Z, c);
    }
  }
}
function Zt(e, t) {
  var n = document.getElementById("klineModalCanvas");
  if (!n) return;
  var r = Un(n), l = r.ctx, o = r.w, i = r.h;
  if (l.fillStyle = Sr(n), l.fillRect(0, 0, o, i), !e || !e.length) return;
  var a = e.length - Cn, s = Math.max(0, a - yt), u = e.slice(s, a), d = Pi(5, e).slice(s, a), f = Pi(10, e).slice(s, a), c = Pi(20, e).slice(s, a), h = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < u.length) {
    var m = u[t].close;
    if (h > 0 && m > 0) {
      var x = (h - m) / m * 100;
      g && (g.style.color = x >= 0 ? "#f04438" : "#12b76a", g.textContent = (x >= 0 ? "+" : "") + x.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var v = document.getElementById("klineFlowHeader"), p = document.getElementById("klineMainFlowVal");
  if (v && (v.style.display = Yt ? "inline" : "none"), Yt && p) {
    var y = t >= 0 && t < u.length ? u[t].mainFlow : u.length ? u[u.length - 1].mainFlow : null;
    y != null ? (p.textContent = zn(y), p.style.color = y >= 0 ? "#f04438" : "#12b76a") : (p.textContent = "-", p.style.color = "#8b93a3");
  }
  var w = 58, C = 25, S = 35, T = Fo && No > 0 && !!Ur, _ = T ? 12 : 20, F = 118, I = 0, k = 0;
  T && (I = o - _ - F + 6, k = F - 12);
  var P = o - w - _ - (T ? F : 0), b = i - C - S, ue = Dn === "N225" || Dn === "KS11";
  ue && (Yt = !1);
  for (var H = 1 / 0, N = -1 / 0, te = 0, L = 0, M = 0; M < u.length; M++)
    if (u[M].low < H && (H = u[M].low), u[M].high > N && (N = u[M].high), u[M].amt > te && (te = u[M].amt), Yt && u[M].mainFlow != null) {
      var R = Math.abs(u[M].mainFlow);
      R > L && (L = R);
    }
  H === N && (H -= 1, N += 1);
  var B, W, fe, Q, Y;
  Yt ? (B = b * 0.54, W = b * 0.22, Q = C + B + 6, fe = b * 0.24 - 10, Y = Q + W + 4) : te > 0 ? (B = b * 0.72, W = 0, Q = 0, fe = b * 0.28, Y = C + B + 4) : (B = b, W = 0, Q = 0, fe = 0, Y = 0);
  var ne = fe > 0 ? Y + fe : C + B;
  function $(G) {
    return C + B - (G - H) / (N - H) * B;
  }
  l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1;
  for (var se = 0; se < 5; se++) {
    var Ne = C + se * B / 4;
    l.beginPath(), l.moveTo(w, Ne), l.lineTo(w + P, Ne), l.stroke();
  }
  l.strokeStyle = "rgba(255,255,255,.16)";
  var Ce = Yt ? Q - 3 : Y - 2;
  l.beginPath(), l.moveTo(0, Ce), l.lineTo(w + P, Ce), l.stroke(), Yt && (l.beginPath(), l.moveTo(0, Y - 2), l.lineTo(w + P, Y - 2), l.stroke());
  for (var ve = P / u.length, q = Math.max(1, ve * 0.72), M = 0; M < u.length; M++) {
    var K = u[M], J = w + M * ve + ve / 2, ge = K.close >= K.open, we = ge ? "#f04438" : "#12b76a";
    l.strokeStyle = we, l.lineWidth = 1.2, l.beginPath(), l.moveTo(J, $(K.high)), l.lineTo(J, $(K.low)), l.stroke();
    var Le = $(K.open), V = $(K.close);
    l.fillStyle = we, l.fillRect(J - q / 2, Math.min(Le, V), q, Math.max(1, Math.abs(Le - V)));
  }
  var ee = Q + W / 2, Ae = (L > 0 ? L : 1e4) * 1.15;
  function Oe(G) {
    return ee - G / Ae * (W / 2 * 0.9);
  }
  if (Yt && W > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(w, Q, P, W), l.strokeStyle = "rgba(255,255,255,.28)", l.setLineDash([4, 4]), l.beginPath(), l.moveTo(w, ee), l.lineTo(w + P, ee), l.stroke(), l.setLineDash([]);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = w + M * ve + ve / 2;
      if (K.mainFlow != null) {
        var je = Oe(K.mainFlow), Ve = K.mainFlow >= 0 ? je : ee, We = Math.max(1, Math.abs(ee - je));
        l.fillStyle = K.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Ve, q, We);
      }
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#f04438", l.fillText("+" + zn(Ae).replace("+", ""), w - 4, Q + 10), l.fillStyle = "#ffffff", l.fillText("主力", w - 4, ee + 3), l.fillStyle = "#12b76a", l.fillText("-" + zn(Ae).replace("+", ""), w - 4, Q + W - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("净流入", w - 4, Q + 21), l.fillText("净流出", w - 4, Q + W - 14), l.textAlign = "left", l.fillText("0", w + 4, ee + 3);
  }
  if (te > 0 && fe > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(w, Y, P, fe);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = w + M * ve + ve / 2, ge = K.close >= K.open, ke = K.amt / te * fe * 0.88;
      l.fillStyle = ge ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Y + fe - ke, q, ke);
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText(Ca(te), w - 4, Y + 10), l.fillText("0", w - 4, Y + fe - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("成交额", w - 4, Y + 21);
  }
  function at(G, re) {
    l.strokeStyle = re, l.lineWidth = 1.5, l.beginPath();
    for (var ze = !1, ae = 0; ae < G.length; ae++)
      if (G[ae] != null) {
        var le = w + ae * ve + ve / 2, Qt = $(G[ae]);
        ze ? l.lineTo(le, Qt) : (l.moveTo(le, Qt), ze = !0);
      }
    l.stroke();
  }
  at(d, "#eab308"), at(f, "#38bdf8"), at(c, "#a855f7"), l.textAlign = "right", l.fillStyle = "#d1d5db", l.font = "11px sans-serif";
  for (var se = 0; se < 5; se++)
    l.fillText((N - se * (N - H) / 4).toFixed(2), w - 4, C + se * B / 4 + 4);
  l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#d1d5db";
  for (var He = Math.max(1, Math.floor(u.length / 4)), M = 0; M < u.length; M += He)
    l.fillText(u[M].date, w + M * ve + ve / 2, i - S + 14);
  if (T) {
    var nt = s + (t >= 0 && t < u.length ? t : u.length - 1), _e = r0(nt);
    if (_e) {
      var zt = e[nt].close, Tt = Ur, Je = Tt.bins;
      l.fillStyle = "rgba(255,255,255,.035)", l.fillRect(I, C, k, B);
      for (var mt = 0, de = 0; de < Je; de++)
        _e.dist[de] > mt && (mt = _e.dist[de]);
      if (mt > 0)
        for (var ke = Math.max(1, B * _e.binW / (N - H)), de = 0; de < Je; de++) {
          var vt = _e.dist[de];
          if (!(vt <= 0)) {
            var Vt = Tt.pMin + (de + 0.5) * _e.binW;
            if (!(Vt < H || Vt > N)) {
              var ie = $(Vt), Se = vt / mt * (k - 4);
              l.fillStyle = Vt <= zt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", l.fillRect(I + 2, ie - ke / 2, Se, Math.max(1, ke - 0.5));
            }
          }
        }
      l.strokeStyle = "rgba(250,204,21,.75)", l.lineWidth = 1, l.setLineDash([3, 3]);
      var st = $(_e.avgCost);
      st >= C && st <= C + B && (l.beginPath(), l.moveTo(I, st), l.lineTo(I + k, st), l.stroke(), l.textAlign = "right", l.font = "9px sans-serif", l.fillStyle = "#facc15", l.fillText("成本 " + _e.avgCost.toFixed(2), I + k - 2, st - 3)), l.setLineDash([]), l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText("筹码分布", I + k / 2, C + 13);
      var Ct = C + B;
      l.fillStyle = "#d1d5db", l.fillText("获利 " + (_e.profit * 100).toFixed(1) + "%", I + k / 2, Ct + 15), l.fillText("成本 " + _e.avgCost.toFixed(2), I + k / 2, Ct + 30), l.font = "9px sans-serif", l.fillText("90%[" + _e.p05.toFixed(2) + "~" + _e.p95.toFixed(2) + "]", I + k / 2, Ct + 44);
    }
  }
  var nn = (T ? I + k : o - 10) - 59, Qn = C + B + 58;
  l.textAlign = "center", l.font = "9px sans-serif";
  function E(G, re) {
    Qn <= i - 6 && (l.fillStyle = re, l.fillText(G, nn, Qn)), Qn += 13;
  }
  if (ir > 0 && E("总市值 " + (ir < 1e4 ? ir.toFixed(0) + "亿" : (ir / 1e4).toFixed(2) + "万亿"), "#ffffff"), bn > 0 && E("流通市值 " + (bn < 1e4 ? bn.toFixed(0) + "亿" : (bn / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < u.length) {
    var K = u[t], J = w + t * ve + ve / 2, A = $(K.close);
    l.strokeStyle = "rgba(255,255,255,0.75)", l.lineWidth = 1, l.setLineDash([4, 4]), l.beginPath(), l.moveTo(J, C), l.lineTo(J, ne), l.stroke(), l.beginPath(), l.moveTo(w, A), l.lineTo(T ? I + k : o - _, A), l.stroke(), l.setLineDash([]);
    var j = K.close >= K.open ? "#f04438" : "#12b76a";
    if (l.fillStyle = j, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 2, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.stroke(), Yt && W > 0 && K.mainFlow != null) {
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
  var e = document.getElementById("addStockInput").value, t = wl(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if ($n().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var n = Gr(["watchlistAdd", "watchlistAddStock"]);
  if (!n) {
    alert(Ll);
    return;
  }
  Promise.resolve(n.call(gr.api, t, void 0, Pe ? Dl(Pe) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", Xr();
  }).catch(function(r) {
    alert("添加失败: " + (r && r.message || r));
  });
}
var di = !1;
function pu() {
  xe.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + fc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', dc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Pc() {
  if (!di) {
    di = !0;
    var e = $n();
    Ch(), Th(e).then(function(t) {
      if (di = !1, Lo(), !t.length) {
        pu();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), xe = [], e.forEach(function(r) {
        var l = n[r];
        l && xe.push(l);
      }), xc(), dn(), s0(), document.getElementById("stockCount").textContent = xe.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + fc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', dc(), Nh(xe).then(function() {
        dn();
      });
    }).catch(function() {
      di = !1, Lo(), pu();
    });
  }
}
var Vl = "", Pr = null, bi = !1, hu = !1, Fi = "";
function Cg() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function qf(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function ed() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Fi === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function _g(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, Cr(n), n.onclick = function(o) {
    o.target === n && l0();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", Vl = e, Pr = null, bi = !1, hu = !1, Fi = "", n.style.display = "flex", Tr(n), Ir();
  var r = Cg();
  if (qf(e) && r)
    Fi = "fuyao", ed(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
      return o.json();
    }).then(function(o) {
      if (Vl !== e) return;
      var i = o && o.code === 0 && o.data || null, a = i && i.items || [];
      function s(u) {
        return ("0" + u).slice(-2);
      }
      Pr = a.map(function(u) {
        var d = u.publish_time_ms ? new Date(u.publish_time_ms) : null, f = d ? d.getFullYear() + "-" + s(d.getMonth() + 1) + "-" + s(d.getDate()) + " " + s(d.getHours()) + ":" + s(d.getMinutes()) : "";
        return {
          title: u.title || "",
          url: u.jump_url || "",
          date: f,
          source: u.source || "",
          type: u.type === 100 ? "公告" : u.type === 2 ? "研报" : "新闻"
        };
      }), Ir();
    }).catch(function() {
      Vl === e && (Pr = [], bi = !0, Ir());
    });
  else if (qf(e))
    hu = !0, Ir();
  else {
    Fi = "em", ed();
    var l = Vn();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(o) {
      return o.json();
    }).then(function(o) {
      Vl === e && (Pr = o && o.items || [], Ir());
    }).catch(function() {
      Vl === e && (Pr = [], bi = !0, Ir());
    });
  }
}
function Ir() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", hu) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Pr === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (bi) {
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
    var v = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + m + " 12:00:00"), p = isNaN(v) ? "" : " 周" + l[v.getDay()];
    return It(m) + p + ' <span style="color:var(--muted);font-weight:400">' + x + "条</span>";
  }
  function i(m) {
    var x = m.type === "公告", v = m.type === "研报", p = x ? "background:rgba(56,189,248,.15);color:#38bdf8" : v ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", y = (m.date || "").split(" ")[1] || "", w = m.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + It(m.source) + "</span>" : "", C = m.url ? '<a href="' + It(m.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + It(m.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + It(m.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + p + '">' + (x ? "公告" : v ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + It(y) + "</span>" + w + "</div>" + C + "</div>";
  }
  var a = document.getElementById("newsModal"), s = a.firstElementChild;
  s.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var u = Math.ceil(t.length / 2) || 1, d = [];
  n.forEach(function(m) {
    for (var x = r[m], v = Math.max(1, Math.min(x.length, u)), p = 0; p < x.length; p += v) {
      var y = x.slice(p, p + v);
      d.push({ day: m, items: y, cnt: y.length });
    }
  });
  var f = [[], []], c = 0;
  d.forEach(function(m) {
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
function l0() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function o0() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function i0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function bc() {
  var e = Object.keys(Qr()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function Mg(e, t, n) {
  var r = Qr(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], cc(r), i0();
}
function Ig(e) {
  var t = Qr();
  delete t[e], cc(t), Fc();
}
function Pg() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', Cr(e), e.onclick = function(t) {
    t.target === e && a0();
  }), Fc(), e.style.display = "flex", Tr(e);
}
function a0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Fc() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Qr(), n = $n(), r = {};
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
      var d = s && s.price ? s.price.toFixed(2) : "--", f = It(r[i] || i);
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + f + ' <span style="color:var(--muted);font-size:10px">' + It(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + d + '</b></span><input type="number" step="any" value="' + (a.hi || "") + `" placeholder="上限" onchange="setAlert('` + Ln(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.hi && s && s.price >= a.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (a.lo || "") + `" placeholder="下限" onchange="setAlert('` + Ln(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.lo && s && s.price <= a.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + Ln(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function s0() {
  var e = Qr();
  if (Object.keys(e).length) {
    var t = o0(), n = [];
    xe.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && u0(n);
  }
}
var td = null;
function u0(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(n) {
    return It(n);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(td), td = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(n) {
    try {
      new Notification("到价提醒", { body: n });
    } catch {
    }
  });
}
bc();
Pa();
var Ql = null;
function Lo() {
  if (Ql && clearTimeout(Ql), Vo()) {
    Ql = setTimeout(Lo, 2e3);
    return;
  }
  if (!Lt()) {
    Ql = setTimeout(Lo, 6e4);
    return;
  }
  Ql = setTimeout(function() {
    Pc();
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
function bg() {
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
    function d(h) {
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
      !g || c.indexOf(g) >= 0 || (c.push(g), d(h).forEach(function(m) {
        var x = f[m];
        x && x.codes.indexOf(g) < 0 && x.codes.push(g);
      }));
    }), c.length && (Mo = c), Nn = a, Pe && !Er(Pe) && (Pe = null);
  });
}
function Xr() {
  return bg().then(function() {
    Uo(), dn();
  });
}
var pi = null;
function Fg() {
  if (pi) return pi;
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
              for (var d = 0; d < i.style.length; d++) {
                var f = i.style[d];
                f.charCodeAt(0) !== 45 || f.charCodeAt(1) !== 45 || (s ? (t[f] = i.style.getPropertyValue(f).trim(), n = !0) : e[f] = i.style.getPropertyValue(f).trim());
              }
          }
        }
    }
  } catch {
  }
  return n && (pi = { light: e, dark: t }), pi;
}
function Ng() {
  if (be) {
    var e = Fg(), t = e ? Cc() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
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
var Lr = null;
function Lg(e) {
  c0();
  var t = function() {
    Lr = null;
    var n = document.getElementById("klineModal");
    if (!(!n || n.style.display !== "flex" || e !== Dn)) {
      if (Vo()) {
        Lr = setTimeout(t, 3e4);
        return;
      }
      Ia(e), Lr = setTimeout(t, Lt() ? 6e5 : 36e5);
    }
  };
  Lr = setTimeout(t, Lt() ? 6e5 : 36e5);
}
function c0() {
  Lr && (clearTimeout(Lr), Lr = null);
}
var Ni = null;
function zg(e) {
  Ni = e;
}
function Vo() {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    if (Ni && (Ni.offsetWidth === 0 || Ni.offsetHeight === 0)) return !0;
  } catch {
  }
  if (!be) return !0;
  try {
    return be.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Dg = [
  ["getPriceAlerts", Qr],
  ["saveAlerts", cc],
  ["exportWatchlist", Wv],
  ["importWatchlistFile", Uv],
  ["dataDateStr", fc],
  ["updTradeStatus", dc],
  ["isTradingTime", Lt],
  ["isIndexCode", Yr],
  ["isNoFlow", kr],
  ["isEtfCode", pc],
  ["formatMoneyUnit", Ca],
  ["saveSessionItem", Hn],
  ["getSessionItem", _a],
  ["themeCardBg", Sr],
  ["setupHdCanvas", Un],
  ["getList", $n],
  ["saveList", Qv],
  ["normalizeCode", wl],
  ["boardTagHtml", hc],
  ["toTQ", zl],
  ["parseQuoteText", Ho],
  ["fetchQuotes", Th],
  ["fetchMarketIndices", Ch],
  ["renderIndexBubbles", tu],
  ["openIndexModal", Yv],
  ["emJsonp", Ko],
  ["parseTxMinuteResp", nu],
  ["fetchIntraday", mc],
  ["fetch5DayTrends", _h],
  ["fetchEastmoney5DayTrends", Mh],
  ["fetchIntradayFundFlow", vc],
  ["fetchRemoteIntradayFundFlow", Ih],
  ["fetchDailyFundFlow", Ph],
  ["fetchRemoteDailyFundFlow", bh],
  ["fetchEMIndexKline", Fh],
  ["fetchEMStockKline", gc],
  ["fetchKlineProxy", yc],
  ["fetchKline", Wo],
  ["enrichMultiDayData", Nh],
  ["toggleDir", Xv],
  ["renderToggles", xc],
  ["toggleCol", Jv],
  ["toggleColDD", Zv],
  ["closeColDD", ra],
  ["fmt", Lh],
  ["getDir", zh],
  ["sortedData", Dh],
  ["buildGridCSS", Bh],
  ["render", dn],
  ["doSort", qv],
  ["loadGroups", eg],
  ["saveGroups", tg],
  ["tspGroupWrites", wc],
  ["tspGroupId", Dl],
  ["escHtml", It],
  ["escJs", Ln],
  ["groupByName", Er],
  ["renderGroupBar", Uo],
  ["updateTableH", kc],
  ["selectGroup", Rh],
  ["createGroup", ng],
  ["renameGroup", rg],
  ["deleteGroup", lg],
  ["openBatchAddDialog", og],
  ["closeBatchAdd", la],
  ["batchToggleAll", ig],
  ["batchUpdateCount", Ah],
  ["batchAddConfirm", ag],
  ["loadSpark", Oh],
  ["drawSpark", jh],
  ["loadKlineThumb", Sc],
  ["drawKlineThumb", iu],
  ["formatFlowMoney", zn],
  ["toggleFlowLine", Hh],
  ["updateHeaderFlowValues", Pl],
  ["getMinuteIndex", oa],
  ["refreshSparkData", ia],
  ["retrySparkFlow", Kh],
  ["bringModalFront", Tr],
  ["openSparkModal", Ma],
  ["closeSparkModal", su],
  ["onSparkHover", Wh],
  ["drawBigSpark", pn],
  ["toggle5dVolume", ug],
  ["update5dVolBtn", Tc],
  ["refresh5DayData", uu],
  ["open5DayModal", cg],
  ["parseAndPrepare5DayData", Uh],
  ["close5DayModal", $h],
  ["on5DayHover", Mi],
  ["draw5DayChart", xn],
  ["syncKlineBtnState", Ii],
  ["openKlineModal", Vh],
  ["loadKlineData", Ia],
  ["closeKlineModal", cu],
  ["loadKlineBoards", Qh],
  ["loadKlineEvents", fg],
  ["openSettingsModal", dg],
  ["closeSettingsModal", pg],
  ["saveProxyBase", hg],
  ["saveFuyaoKey", mg],
  ["applyAutoScale", Yh],
  ["toggleAutoScale", vg],
  ["getThemeMode", $o],
  ["resolvedTheme", Cc],
  ["applyTheme", Pa],
  ["setThemeMode", Xh],
  ["cycleTheme", gg],
  ["redrawForScaleChange", yg],
  ["toggleWatch", xg],
  ["removeSparkUnderlay", _c],
  ["sparkFreezeUnderlay", Zh],
  ["closeEtfHoldPop", ba],
  ["sparkNameClick", kg],
  ["ehSortBy", Sg],
  ["ehArrow", el],
  ["ehHeaderHtml", qh],
  ["renderEtfHoldRows", kl],
  ["applyEtfQuotes", e0],
  ["openEtfHoldPop", Mc],
  ["setKlineZoom", t0],
  ["calcMA", Pi],
  ["klineCandleAreaW", Ic],
  ["initChipDist", n0],
  ["computeChipDist", r0],
  ["onKlineHover", du],
  ["drawKlineChart", Zt],
  ["togglePin", Eg],
  ["addStock", Tg],
  ["showFetchError", pu],
  ["loadData", Pc],
  ["openNewsModal", _g],
  ["renderNewsBody", Ir],
  ["closeNewsModal", l0],
  ["getAlertFired", o0],
  ["requestNotifyPermission", i0],
  ["updateAlertBadge", bc],
  ["setAlert", Mg],
  ["removeAlert", Ig],
  ["openAlertModal", Pg],
  ["closeAlertModal", a0],
  ["renderAlertRows", Fc],
  ["checkPriceAlerts", s0],
  ["fireAlertBanner", u0],
  ["scheduleNextRefresh", Lo]
], Nc = "--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6", Bg = "#klineModal .kline-btn,#modal5d .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}#klineModal .kline-btn:hover,#klineModal .kline-btn.active,#modal5d .kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}";
function f0() {
  try {
    if (!document.getElementById("wl-charts-style")) {
      var e = document.createElement("style");
      e.id = "wl-charts-style", e.textContent = Bg, document.head.appendChild(e);
    }
  } catch {
  }
  try {
    be = document.body;
  } catch {
  }
  try {
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Dg.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  } catch {
  }
}
const zo = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), Rg = 12, nd = [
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
], d0 = {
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
}, p0 = {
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
  const n = e ? d0 : p0;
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
const U = {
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
function rd() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 690 || n >= 780 && n <= 905;
}
function jg(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function Lc(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function ld(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function Hg(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function od() {
  const e = /* @__PURE__ */ new Date(), t = (n) => (n < 10 ? "0" : "") + n;
  return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}`;
}
function os(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function h0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, a = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / a) * a, u = [];
  for (let d = s; d <= t + a * 1e-3; d += a) u.push(d);
  return u;
}
function m0(e) {
  if (!/^\d{6}$/.test(e)) return e;
  if (e.startsWith("920")) return e + ".BJ";
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function Kg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? "sh" + e : t === "4" || t === "8" ? "bj" + e : "sz" + e;
}
async function Wg(e) {
  let t = 0, n = 0;
  try {
    const r = await fetch(zo + "/astock/tencent_quote?list=" + Kg(e.code), { cache: "no-cache" }).then((o) => o.json()), l = Ho(r && r.raw || "")[0];
    l && (t = l.float_mcap_yi || 0, n = l.mcap_yi || 0);
  } catch {
  }
  try {
    Vh(m0(e.code), e.name, t, n);
  } catch (r) {
    console.error("打开日K失败", r);
  }
}
function Ug(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    Ma(m0(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
  }
}
function $g(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function id(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function is(e, t) {
  if (t === "stock") {
    const n = $g(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    id("/stock-analysis");
    return;
  }
  id(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function hi(e, t, n = "f62") {
  const r = {
    stock: "m%3A0%2Bt%3A6%2Cm%3A0%2Bt%3A80%2Cm%3A1%2Bt%3A2%2Cm%3A1%2Bt%3A23",
    industry: "m%3A90%2Bt%3A2",
    concept: "m%3A90%2Bt%3A3"
  }, l = "b2884a393a59ad64002292a3e90d46a5";
  return new Promise((o, i) => {
    const a = "cbMF" + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement("script");
    s.referrerPolicy = "no-referrer", s.id = a;
    let u = !1;
    const d = () => {
      clearTimeout(f);
      const c = document.getElementById(a);
      c && c.remove();
      try {
        delete window[a];
      } catch {
      }
    }, f = setTimeout(() => {
      u || (u = !0, d(), i(new Error("push2test 超时")));
    }, 1e4);
    window[a] = (c) => {
      if (u) return;
      u = !0, d();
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
      u || (u = !0, d(), i(new Error("push2test 网络不可达")));
    }, s.src = "https://push2test.eastmoney.com/api/qt/clist/get?pn=1&pz=100&po=" + t + "&np=1&fltt=2&invt=2&fid=" + n + "&fs=" + r[e] + "&fields=f12,f14,f2,f3,f62,f184,f164,f174&ut=" + l + "&cb=" + a + "&_=" + Date.now(), document.body.appendChild(s);
  });
}
async function qr(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch(zo + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + zo + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function Vg(e) {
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
const ad = 96;
function Qg(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, a = X.useRef(null), s = X.useRef(null), u = X.useRef(null), d = X.useRef(null), f = X.useRef(-1), c = X.useRef([]), h = X.useRef(null), g = X.useRef(null);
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
    function p() {
      const S = s.current;
      if (!S) return;
      const T = S.getBoundingClientRect(), _ = window.devicePixelRatio || 1, F = T.width > 0 ? T.width : 860, I = T.height > 0 ? T.height : 420;
      S.width = Math.round(F * _), S.height = Math.round(I * _);
      const k = S.getContext("2d");
      k.setTransform(_, 0, 0, _, 0, 0), k.fillStyle = i.card, k.fillRect(0, 0, F, I);
      const P = v();
      if (!P.length) {
        k.fillStyle = i.muted, k.font = "13px sans-serif", k.textAlign = "center", k.textBaseline = "middle", k.fillText(o, F / 2, I / 2), d.current = null;
        return;
      }
      let b = 1 / 0, ue = -1 / 0, H = 1 / 0, N = -1 / 0;
      P.forEach((q) => q.pts.forEach((K) => {
        K.t < b && (b = K.t), K.t > ue && (ue = K.t), K.v < H && (H = K.v), K.v > N && (N = K.v);
      }));
      const te = ue - b < 60, L = ad, M = 64, R = 16 + L, B = 16, W = 28, fe = F - M - R, Q = I - B - W;
      isFinite(H) || (H = -1e8, N = 1e8), H === N && (H -= 1e8, N += 1e8);
      const Y = (N - H) * 0.08;
      H -= Y, N += Y;
      const ne = (q) => te ? M + fe * 0.5 : M + Vg(q) / 239 * fe, $ = (q) => B + (N - q) / (N - H) * Q, se = h0(H, N, 5), Ne = se.length > 1 ? se[1] - se[0] : 1e8;
      k.font = "11px sans-serif", k.textAlign = "right", k.textBaseline = "middle", se.forEach((q) => {
        const K = $(q);
        k.strokeStyle = i.grid, k.beginPath(), k.moveTo(M, K), k.lineTo(F - R, K), k.stroke(), k.fillStyle = i.muted, k.fillText((q / 1e8).toFixed(Ne / 1e8 >= 1 ? 1 : 2), M - 8, K);
      }), H < 0 && N > 0 && (k.save(), k.setLineDash([4, 4]), k.strokeStyle = i.axisLine, k.beginPath(), k.moveTo(M, $(0)), k.lineTo(F - R, $(0)), k.stroke(), k.restore());
      const Ce = f.current, ve = Ce >= 0 && P[0] && P[0].pts[Ce] ? P[0].pts[Ce].t : null;
      if (te)
        k.fillStyle = i.muted, k.font = "12px sans-serif", k.textAlign = "center", k.textBaseline = "top", k.fillText("交易时段每 30s 采样积累曲线 · 当前 " + os(b) + " 快照", F / 2, B + 4), k.fillText(os(b), ne(b), I - W + 8);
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
        ].forEach(([V, ee]) => {
          const Ae = M + V / 239 * fe;
          let Oe = "center", je = Ae;
          if (V === 0)
            Oe = "left", je = M - 2;
          else if (V === 239)
            Oe = "right", je = F - R + 2;
          else if (Ae < M + 16 || Ae > F - R - 16) return;
          k.fillStyle = i.muted, k.textAlign = Oe, k.fillText(ee, je, I - W + 8), k.strokeStyle = i.gridSoft, k.beginPath(), k.moveTo(Ae, B), k.lineTo(Ae, I - W), k.stroke();
        }), k.textAlign = "center", c.current = [];
        const K = [];
        P.forEach((V) => {
          const ee = V.pts[V.pts.length - 1];
          K.push({ code: V.code, name: V.name, color: V.color, v: ee.v, ex: ne(ee.t), ey: $(ee.v) });
        });
        const J = K.filter((V) => V.v >= 0).sort((V, ee) => ee.v - V.v).slice(0, 10).sort((V, ee) => V.ey - ee.ey), ge = K.filter((V) => V.v < 0).sort((V, ee) => V.v - ee.v).slice(0, 10).sort((V, ee) => V.ey - ee.ey), we = F - L + 8, Le = (V, ee, Ae) => {
          const Oe = V.length;
          if (!Oe) return;
          const je = Math.max(7.5, Math.min(8.5, (Ae - ee) / Oe - 3));
          V.forEach((Ve, We) => {
            const ke = ee + (Ae - ee) * (Oe === 1 ? 0.5 : (We + 0.5) / Oe), at = g.current === Ve.code, He = g.current != null && !at;
            k.strokeStyle = Ve.color, k.fillStyle = Ve.color, k.globalAlpha = at ? 1 : He ? 0.3 : 0.4, k.lineWidth = 1, k.beginPath(), k.moveTo(Math.min(Ve.ex + 4, we - 7), Ve.ey), k.lineTo(we - 5, ke), k.stroke();
            const _e = Ve.v >= 0 ? "#f04438" : "#12b76a";
            k.globalAlpha = He ? 0.3 : 1, k.beginPath(), k.arc(we - 3, ke, 2, 0, Math.PI * 2), k.fill(), k.font = (at ? "bold " : "") + je.toFixed(1) + "px sans-serif", k.textAlign = "left", k.textBaseline = "middle", k.fillStyle = "#ffffff", k.fillText("· " + Ve.name, we, ke);
            const zt = k.measureText("· " + Ve.name).width;
            k.fillStyle = _e, He || (k.font = "bold " + je.toFixed(1) + "px sans-serif"), k.fillText((Ve.v >= 0 ? "+" : "") + (Ve.v / 1e8).toFixed(2) + "亿", we + zt + 3, ke), k.globalAlpha = 1, c.current.push({ code: Ve.code, x: we - 8, y: ke - 8, w: L - 12, h: 16 });
          });
        };
        Le(J, B + 4, B + Q * 0.52), Le(ge, B + Q * 0.52 + 8, I - W - 2), ve != null && (k.save(), k.setLineDash([3, 3]), k.strokeStyle = i.hoverLine, k.beginPath(), k.moveTo(ne(ve), B), k.lineTo(ne(ve), I - W), k.stroke(), k.restore());
      }
      k.save(), k.beginPath(), k.rect(M, 0, fe, I - W), k.clip(), P.forEach((q) => {
        const K = g.current != null && g.current !== q.code;
        if (k.globalAlpha = K ? 0.3 : 1, k.strokeStyle = q.color, k.fillStyle = q.color, k.lineWidth = g.current === q.code ? 2.5 : 1.2, te) {
          const J = q.pts[q.pts.length - 1];
          k.beginPath(), k.arc(ne(J.t), $(J.v), 3.5, 0, Math.PI * 2), k.fill();
        } else if (k.beginPath(), q.pts.forEach((J, ge) => {
          const we = ne(J.t), Le = $(J.v);
          ge === 0 ? k.moveTo(we, Le) : k.lineTo(we, Le);
        }), k.stroke(), ve != null) {
          let J = null, ge = 1 / 0;
          for (const we of q.pts) {
            const Le = Math.abs(we.t - ve);
            Le < ge && (ge = Le, J = we);
          }
          J && (k.beginPath(), k.arc(ne(J.t), $(J.v), 3, 0, Math.PI * 2), k.fill());
        }
        k.globalAlpha = 1;
      }), k.restore(), d.current = { vis: P, X: ne, single: te };
    }
    function y(S) {
      const T = s.current, _ = T.getBoundingClientRect(), F = S.clientX - _.left, I = S.clientY - _.top;
      if (F > _.width - ad) {
        x.style.display = "none";
        const Y = c.current.find(($) => F >= $.x && F <= $.x + $.w && I >= $.y && I <= $.y + $.h), ne = Y ? Y.code : null;
        ne !== g.current && (g.current = ne, p());
        return;
      }
      g.current && (g.current = null, p());
      const k = d.current;
      if (!k || k.single) return;
      const P = s.current, b = P.getBoundingClientRect(), ue = S.clientX - b.left, H = k.vis[0].pts;
      let N = -1, te = 1 / 0;
      for (let Y = 0; Y < H.length; Y++) {
        const ne = Math.abs(k.X(H[Y].t) - ue);
        ne < te && (te = ne, N = Y);
      }
      if (N < 0) return;
      f.current = N, p();
      const L = H[N].t, M = k.vis.map((Y) => {
        let ne = null, $ = 1 / 0;
        for (const se of Y.pts) {
          const Ne = Math.abs(se.t - L);
          Ne < $ && ($ = Ne, ne = se);
        }
        return ne ? { name: Y.name, color: Y.color, v: ne.v } : null;
      }).filter((Y) => Y != null).sort((Y, ne) => ne.v - Y.v);
      let R = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + os(H[N].t) + " · 累计主力净流入</div>";
      M.forEach((Y) => {
        R += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + Y.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + Y.name + '</span><span style="margin-left:auto;color:' + (Y.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Lc(Y.v) + "</span></div>";
      }), x.innerHTML = R, x.style.display = "block";
      const B = x.offsetWidth, W = x.offsetHeight;
      let fe = k.X(H[N].t) + 14;
      fe + B > b.width - 8 && (fe = k.X(H[N].t) - B - 14);
      let Q = S.clientY - b.top - W / 2;
      Q < 6 && (Q = 6), Q + W > b.height - 6 && (Q = b.height - W - 6), x.style.left = fe + "px", x.style.top = Q + "px";
    }
    function w() {
      f.current = -1, g.current = null, x.style.display = "none", p();
    }
    p(), m.addEventListener("mousemove", y), m.addEventListener("mouseleave", w);
    const C = new ResizeObserver(p);
    return C.observe(a.current), () => {
      m.removeEventListener("mousemove", y), m.removeEventListener("mouseleave", w), C.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ D.jsxs("div", { ref: a, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: U.card, border: "1px solid " + U.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsx("canvas", { ref: s, onClick: (m) => {
      const x = m.target.getBoundingClientRect(), v = m.clientX - x.left, p = m.clientY - x.top, y = c.current.find((w) => v >= w.x && v <= w.x + w.w && p >= w.y && p <= w.y + w.h);
      y && h.current && h.current(y.code);
    }, style: { display: "block", width: "100%", height: "100%", cursor: "crosshair" } }),
    /* @__PURE__ */ D.jsx("div", { ref: u, style: {
      display: "none",
      position: "absolute",
      minWidth: 126,
      background: i.tipBg,
      border: "1px solid " + U.border,
      borderRadius: 7,
      padding: "4px 6px",
      fontSize: 9.5,
      pointerEvents: "none",
      zIndex: 10,
      boxShadow: i.tipShadow
    } })
  ] });
}
function sd(e) {
  const { title: t, rows: n, metric: r, kind: l, sel: o, colors: i, onToggle: a, onOpen: s, boardMap: u } = e, d = l !== "stock", f = r === "f164", c = l === "stock", h = f ? c ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px 56px 26px" : c ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px 26px", g = (x) => x == null ? U.muted : x >= 0 ? U.up : U.down, m = {
    display: "grid",
    gridTemplateColumns: h,
    gap: 4,
    alignItems: "center",
    padding: "4px 8px",
    position: "sticky",
    top: 0,
    background: U.card,
    color: U.muted,
    fontSize: 10.5,
    borderBottom: "1px solid " + U.border,
    zIndex: 2
  };
  return /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", border: "1px solid " + U.borderSoft, borderRadius: 10, background: U.card, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + U.border, background: U.head }, children: [
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11.5, fontWeight: 600, color: t.indexOf("流出") >= 0 ? U.down : U.up }, children: t }),
      /* @__PURE__ */ D.jsxs("span", { style: { fontSize: 10.5, color: U.muted }, children: [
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
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: f ? U.accent : U.muted, fontWeight: f ? 600 : 400 }, children: f ? "5日主力" : "主力净流入" }),
        !f && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "主力净流入占比" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "涨跌幅" }),
        c && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "行业" }),
        c && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "概念" }),
        l === "industry" && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "涨/跌家数" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "曲线" })
      ] }),
      n.length === 0 ? /* @__PURE__ */ D.jsx("div", { style: { textAlign: "center", padding: 16, color: U.muted, fontSize: 12 }, children: "暂无数据" }) : n.map((x, v) => {
        const p = !!o[x.code], y = l === "stock" ? "个股" : l === "industry" ? "行业" : "概念";
        return /* @__PURE__ */ D.jsxs("div", { style: {
          display: "grid",
          gridTemplateColumns: h,
          gap: 4,
          alignItems: "center",
          padding: "4px 8px",
          fontSize: 12,
          borderBottom: "1px solid " + U.borderSoft,
          background: p ? "rgba(139,92,246,.10)" : void 0
        }, children: [
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: U.muted, fontVariantNumeric: "tabular-nums" }, children: v + 1 }),
          /* @__PURE__ */ D.jsx("span", { children: /* @__PURE__ */ D.jsx("span", { style: { width: 7, height: 7, borderRadius: "50%", display: "inline-block", background: p ? i[x.code] || "#94a3b8" : "transparent" } }) }),
          /* @__PURE__ */ D.jsxs(
            "span",
            {
              title: c ? "点击查看日K线图" : "查看" + y + "详情",
              onClick: () => c ? Wg(x) : s(x),
              style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
              onMouseEnter: (w) => {
                w.currentTarget.style.color = U.accent;
              },
              onMouseLeave: (w) => {
                w.currentTarget.style.color = "";
              },
              children: [
                x.name,
                /* @__PURE__ */ D.jsx("span", { style: { color: U.muted, fontSize: 10, marginLeft: 4, fontVariantNumeric: "tabular-nums" }, children: x.code })
              ]
            }
          ),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: Hg(x.price) }),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: g(f ? x.main5 : x.main) }, children: Lc(f ? x.main5 : x.main) }),
          !f && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.ratio) }, children: ld(x.ratio) }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              title: c ? "点击查看分时图" : void 0,
              onClick: c ? () => Ug(x) : void 0,
              onMouseEnter: c ? (w) => {
                w.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: c ? (w) => {
                w.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.pct), cursor: c ? "pointer" : void 0 },
              children: ld(x.pct)
            }
          ),
          c && (() => {
            const w = u ? u.industry[x.code] : null, C = u ? u.concepts[x.code] || [] : [], S = C.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
              /* @__PURE__ */ D.jsx("span", { title: w || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: w || "--" }),
              /* @__PURE__ */ D.jsx("span", { title: C.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: S })
            ] });
          })(),
          l === "industry" && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: U.muted, fontSize: 11 }, children: x.up_cnt != null && x.dn_cnt != null ? `${x.up_cnt}/${x.dn_cnt}` : "--" }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              onClick: d ? () => a(x.code) : void 0,
              title: d ? p ? "从曲线移除" : "加入曲线" : "个股无资金曲线",
              style: {
                textAlign: "center",
                cursor: d ? "pointer" : "default",
                color: p ? U.accent : d ? U.muted : U.dim,
                fontWeight: p ? 700 : 400
              },
              children: p ? "●" : d ? "+" : "—"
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
function ud(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function ss(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: a, night: s } = e, u = X.useRef(null), d = X.useRef(null), f = X.useRef(null), c = X.useRef(null), h = X.useRef(-1), g = X.useRef(i);
  return g.current = i, X.useEffect(() => {
    const m = d.current, x = f.current;
    function v() {
      const T = d.current;
      if (!T) return;
      const _ = T.getBoundingClientRect(), F = Math.max(window.devicePixelRatio || 1, 1.5), I = _.width > 0 ? _.width : 320, k = _.height > 0 ? _.height : 140;
      T.width = Math.round(I * F), T.height = Math.round(k * F);
      const P = T.getContext("2d");
      P.setTransform(F, 0, 0, F, 0, 0);
      const b = r.filter((Q) => Q.v != null && !isNaN(Q.v)), ue = 36, H = 8, N = 4, te = 18, L = I - ue - H, M = k - N - te, R = k - te;
      if (c.current = b.length ? { bars: b, slot: L / b.length, padL: ue } : null, !b.length) {
        P.fillStyle = a.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", I / 2, k / 2);
        return;
      }
      const B = L / b.length, W = Math.max(...b.map((Q) => Math.abs(Q.v))) || 1, fe = (M - 13) / W;
      P.textBaseline = "middle";
      for (const Q of h0(0, W, 4)) {
        if (Q <= 0) continue;
        const Y = R - Q * fe;
        P.strokeStyle = a.gridSoft, P.beginPath(), P.moveTo(ue, Y), P.lineTo(I - H, Y), P.stroke(), P.fillStyle = a.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((Q / 1e8).toFixed(Q / 1e8 >= 10 ? 0 : 1) + "亿", ue - 4, Y);
      }
      P.strokeStyle = a.axisLine, P.beginPath(), P.moveTo(ue - 2, R + 0.5), P.lineTo(I - H, R + 0.5), P.stroke(), b.forEach((Q, Y) => {
        const ne = Q.v, $ = Math.min(B * 0.62, 34), se = ue + Y * B + (B - $) / 2, Ne = Math.max(2, Math.abs(ne) * fe), Ce = R - Ne, ve = ne >= 0 ? U.up : U.down, q = P.createLinearGradient(0, Ce, 0, R);
        if (q.addColorStop(0, ve), q.addColorStop(1, ne >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = q, ud(P, se, Ce, $, Ne, 3), P.fill(), h.current === Y && (P.strokeStyle = a.hoverStroke, P.lineWidth = 1, ud(P, se + 0.5, Ce + 0.5, $ - 1, Ne, 3), P.stroke()), P.fillStyle = ve, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(Yg(ne), se + $ / 2, Ce - 7), Q.pct != null && !isNaN(Q.pct)) {
          const ge = (Q.pct >= 0 ? "+" : "") + Q.pct.toFixed(2) + "%";
          Q.pct >= 0;
          const we = R - Ce;
          we >= 16 ? (P.fillStyle = s ? "#ffffff" : a.text, P.font = "bold 8.5px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText(ge, se + $ / 2, Ce + we / 2), P.textBaseline = "alphabetic") : (P.fillStyle = s ? "#ffffff" : a.text, P.font = "8.5px sans-serif", P.textAlign = "center", P.textBaseline = "alphabetic", P.fillText(ge, se + $ / 2, Ce - 16));
        }
        P.font = "10px sans-serif", P.fillStyle = o[Q.code] || a.text;
        const K = B - 3;
        let J = Q.name;
        if (P.measureText(J).width > K) {
          for (; J.length > 1 && P.measureText(J + "…").width > K; ) J = J.slice(0, -1);
          J += "…";
        }
        P.fillText(J, se + $ / 2, R + 12);
      });
    }
    function p(T) {
      const _ = c.current;
      if (!_) return -1;
      const F = d.current, I = F.getBoundingClientRect(), k = Math.floor((T.clientX - I.left - _.padL) / _.slot);
      return k >= 0 && k < _.bars.length ? k : -1;
    }
    function y(T) {
      const _ = p(T);
      if (_ !== h.current && (h.current = _, v()), _ < 0) {
        x.style.display = "none";
        return;
      }
      const F = c.current.bars[_], I = F.v, k = I >= 0 ? "#ef4444" : "#22c55e";
      x.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + F.name + '</span><span style="color:' + a.muted + ';font-size:10px">' + F.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + k + '">' + Lc(I) + (F.pct != null && !isNaN(F.pct) ? '<span style="color:' + a.muted + '"> · 涨跌幅 </span><span style="color:' + (F.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (F.pct >= 0 ? "+" : "") + F.pct.toFixed(2) + "%</span>" : "") + "</div>" + (F.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + a.muted + '">主力净流入占比 </span><span style="color:' + k + '">' + F.ratio.toFixed(2) + "%</span></div>" : ""), x.style.display = "block";
      const P = d.current, b = P.getBoundingClientRect(), ue = x.offsetWidth, H = x.offsetHeight;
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
  }, [r, l, o, a]), /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minHeight: 0, display: "flex", flexDirection: "column", background: U.card, border: "1px solid " + U.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + U.borderSoft }, children: [
      /* @__PURE__ */ D.jsx("span", { title: "红=净流入 绿=净流出", style: { width: 14, height: 8, borderRadius: 2, flex: "none", background: "linear-gradient(90deg,#ef4444 50%,#22c55e 50%)" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11.5, fontWeight: 600 }, children: t }),
      /* @__PURE__ */ D.jsx("span", { style: { marginLeft: "auto", fontSize: 10, color: U.muted }, children: n })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { ref: u, style: { position: "relative", flex: "1 1 auto", minHeight: 0 }, children: [
      /* @__PURE__ */ D.jsx("canvas", { ref: d, style: { display: "block", width: "100%", height: "100%", cursor: "pointer" } }),
      /* @__PURE__ */ D.jsx("div", { ref: f, style: {
        display: "none",
        position: "absolute",
        minWidth: 140,
        background: a.tipBg,
        border: "1px solid " + U.border,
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
  }), [l, o] = X.useState([]), [i, a] = X.useState({}), [s, u] = X.useState(0), [d, f] = X.useState(""), [c, h] = X.useState(() => {
    try {
      const E = JSON.parse(sessionStorage.getItem("moneyflow.boardMap") || "null");
      if (E && E.date === as() && E.industry) return { industry: E.industry, concepts: E.concepts };
    } catch {
    }
    return null;
  }), [g, m] = X.useState({ stock: null, industry: null, concept: null }), [x, v] = X.useState("local"), [p, y] = X.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.sel") || "{}") || {};
    } catch {
      return {};
    }
  });
  X.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.sel", JSON.stringify(p));
    } catch {
    }
  }, [p]);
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
  const [S, T] = X.useState(""), [_, F] = X.useState(!1), [I, k] = X.useState(!1), P = X.useRef({}), b = X.useRef(0), ue = X.useRef(!1), H = X.useRef({ industry: null, concept: null }), N = X.useRef(null), [te, L] = X.useState(null), [M, R] = X.useState(null), [B, W] = X.useState(() => {
    try {
      const E = localStorage.getItem("moneyflow.theme");
      if (E === "dark" || E === "light") return E;
    } catch {
    }
    return "host";
  }), fe = X.useRef(0);
  function Q(E) {
    P.current[E] || (P.current[E] = nd[b.current++ % nd.length]);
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
  const $ = X.useRef(!1), se = X.useRef({ industry: null, concept: null }), Ne = X.useRef({});
  async function Ce(E, A) {
    const j = l.length ? l[l.length - 1] : null, G = A.filter((re) => !(j && j.data[re] != null) && !Ne.current[re]);
    if (G.length) {
      G.forEach((re) => {
        Ne.current[re] = !0;
      });
      try {
        const ze = (await Promise.all(G.map(async (ae) => {
          const le = await qr("/em/fflow?secid=90." + ae + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: ae, rows: le && le.rows || [] };
        }))).filter((ae) => ae.rows.length);
        if (!ze.length) return;
        o((ae) => {
          const le = {};
          ae.forEach((_t) => {
            le[_t.t] = { ..._t.data };
          });
          const Qt = od();
          return ze.forEach(({ code: _t, rows: Jr }) => {
            Jr.forEach((Yn) => {
              const Sn = String(Yn.date || "");
              if (!Sn.startsWith(Qt)) return;
              const rn = Math.floor(new Date(Sn.replace(" ", "T")).getTime() / 1e3);
              le[rn] || (le[rn] = {}), le[rn][_t] = Number(Yn.main) || 0;
            });
          }), Object.keys(le).map(Number).sort((_t, Jr) => _t - Jr).map((_t) => ({ t: _t, data: le[_t] }));
        });
      } catch {
      }
    }
  }
  async function ve(E) {
    if ($.current) return;
    const A = [.../* @__PURE__ */ new Set([
      ...Object.keys(p).filter((re) => re.startsWith("BK")),
      ...zt,
      ...Tt
    ])];
    if (!A.length) return;
    const j = A.slice().sort().join(","), G = se.current[E];
    if (G && G.boards === j) {
      Y(G.snap);
      return;
    }
    $.current = !0;
    try {
      const ze = (await Promise.all(A.map(async (Qe) => {
        const Gn = await qr("/em/fflow?secid=90." + Qe + "&klt=5&lmt=200", 15e3).catch(() => null);
        return { code: Qe, rows: Gn && Gn.rows || [] };
      }))).filter((Qe) => Qe.rows.length);
      if (!ze.length) return;
      const ae = String(ze[0].rows[ze[0].rows.length - 1].date).slice(0, 10), le = {};
      ze.forEach(({ code: Qe, rows: Gn }) => {
        Gn.forEach((zc) => {
          const Dc = String(zc.date || "");
          if (!Dc.startsWith(ae)) return;
          const Fa = Math.floor(new Date(Dc.replace(" ", "T")).getTime() / 1e3);
          le[Fa] || (le[Fa] = {}), le[Fa][Qe] = Number(zc.main) || 0;
        });
      });
      const Qt = Object.keys(le).map(Number).sort((Qe, Gn) => Qe - Gn);
      if (!Qt.length) return;
      const _t = Qt.filter((Qe) => ze.every(({ code: Gn }) => le[Qe][Gn] != null)), Yn = (_t.length >= 2 ? _t : Qt).map((Qe) => ({ t: Qe, data: le[Qe] })), Sn = {}, rn = g[E];
      (rn ? [...rn.rowsIn, ...rn.rowsOut] : []).forEach((Qe) => {
        Qe.name && (Sn[Qe.code] = Qe.name);
      });
      const Bl = {
        samples: Yn,
        names: Sn,
        count: Yn.length,
        date: ae.replace(/-/g, ""),
        trading: !1
      };
      se.current[E] = { boards: j, snap: Bl }, Y(Bl);
    } finally {
      $.current = !1;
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
      E.forEach((ze, ae) => {
        const le = j[ae * 2], Qt = j[ae * 2 + 1];
        re[ze] = {
          total: le.total,
          ts: le.ts,
          metric: G ? G(ae) : String(le.metric || "f62"),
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
      let G = await Promise.all(E.flatMap((re) => [hi(re, "1"), hi(re, "0")]));
      return G.every((re) => !(re.rows || []).some((ze) => ze.main != null)) && G.some((re) => (re.rows || []).some((ze) => ze.main5 != null)) ? (G = await Promise.all(E.flatMap((re) => [hi(re, "1", "f164"), hi(re, "0", "f164")])), A(G, () => "f164")) : A(G, () => "f62"), k(!1), v("jsonp"), "jsonp";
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
          })), Object.keys(p).forEach((re) => {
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
    if (!jg(N.current)) return;
    if (rd()) {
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
  const Le = te ?? !0, V = X.useMemo(() => B === "host" && M ? M : Le ? d0 : p0, [B, M, Le]);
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
      R(E.pal), L(E.night);
    } else
      R(null), L(B === "dark");
  }, [B]), X.useEffect(() => {
    if (B !== "host") return;
    let E;
    const A = new MutationObserver(() => {
      window.clearTimeout(E), E = window.setTimeout(() => {
        const j = ee();
        R(j.pal), L(j.night);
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
    const E = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", zo);
    if (E != null)
      try {
        const A = E.trim().replace(/\/+$/, "");
        A ? localStorage.setItem("moneyflow.api", A) : localStorage.removeItem("moneyflow.api"), location.reload();
      } catch {
      }
  }
  function Oe() {
    const E = B === "host" ? "dark" : B === "dark" ? "light" : "host";
    W(E);
    try {
      localStorage.setItem("moneyflow.theme", E);
    } catch {
    }
    if (E === "host") {
      const A = ee();
      R(A.pal), L(A.night);
    } else
      R(null), L(E === "dark");
  }
  const je = te == null ? {} : {
    "--mf-border": V.border,
    "--mf-border-soft": V.borderSoft,
    "--mf-chip": V.chip,
    "--mf-head": V.head,
    "--mf-dim": V.dim,
    "--tf-bg": V.bg,
    "--tf-surface": V.card,
    "--tf-fg": V.text,
    "--tf-muted": V.muted,
    "--accent": V.accent
  };
  async function Ve(E) {
    t(E);
    try {
      localStorage.setItem("moneyflow.curveKind", E);
    } catch {
    }
    P.current = {}, b.current = 0, ue.current = !1;
    const A = H.current[E];
    A ? (Y(A), A.count || await ve(E).catch(() => {
    }), rd() && ne(E).catch(() => {
    })) : ge(E);
  }
  function We(E) {
    r(E);
    try {
      localStorage.setItem("moneyflow.rankKind", E);
    } catch {
    }
    g[E] || ge();
  }
  function ke(E) {
    if (p[E]) {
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
    background: E ? U.accent : "transparent",
    color: E ? "#fff" : U.muted,
    border: "none",
    padding: "4px 11px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }), nt = {
    background: U.card,
    border: "1px solid " + U.border,
    color: U.text,
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }, _e = Object.keys(p), zt = [], Tt = [], Je = g[e];
  Je && (Je.rowsIn.slice(0, 10).forEach((E) => {
    E.main != null && zt.push(E.code);
  }), Je.rowsOut.slice(0, 10).forEach((E) => {
    E.main != null && Tt.push(E.code);
  }));
  const mt = [];
  [...zt, ...Tt, ..._e].forEach((E) => {
    !w[E] && !mt.includes(E) && mt.push(E);
  }), mt.forEach((E) => Q(E));
  const de = g[n];
  function vt(E, A) {
    const j = g[E];
    if (!j) return [];
    const G = j.metric === "f164", re = (ae) => G ? ae.main5 : ae.main, ze = (ae) => ae.slice(0, A).map((le) => ({ code: le.code, name: le.name, v: re(le), ratio: le.ratio, pct: le.pct })).filter((le) => le.v != null && !isNaN(le.v));
    return [...ze(j.rowsIn), ...ze(j.rowsOut)];
  }
  const Vt = (E, A) => {
    var j;
    return "净流入/净流出 前" + A + (((j = g[E]) == null ? void 0 : j.metric) === "f164" ? " · 5日" : "");
  }, ie = (E) => (A) => is({ code: A.code, name: A.name }, E), Se = S ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : de ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: U.chip, bc: U.border, fg: U.muted }, st = { stock: "个股", industry: "行业", concept: "概念" }[n], Ct = (de == null ? void 0 : de.metric) === "f164", nn = x === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", Qn = S || (de ? _ ? "刷新中…" : `${st} ${de.total} 个 · 曲线${d && d !== od() ? `(${d.slice(4, 6)}-${d.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (Ct ? " · 今日未生成(按5日主力)" : "") + nn : "初始化…");
  return /* @__PURE__ */ D.jsxs("div", { ref: N, style: { ...je, height: "100vh", display: "flex", flexDirection: "column", background: U.bg, color: U.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: U.card, borderBottom: "1px solid " + U.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ D.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: U.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ D.jsx("span", { title: Qn, style: {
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
      }, children: Qn }),
      de && !S && /* @__PURE__ */ D.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: U.text, flex: "none" }, children: [
        "数据日 ",
        as(),
        /* @__PURE__ */ D.jsx("br", {}),
        "更新 ",
        new Date(de.ts * 1e3).toLocaleTimeString(),
        " · ",
        /* @__PURE__ */ D.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
          /* @__PURE__ */ D.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: I ? "#22c55e" : "#8b93a3", display: "inline-block" } }),
          /* @__PURE__ */ D.jsx("span", { style: { color: I ? U.text : U.muted }, children: I ? "实时中" : "已收盘" })
        ] })
      ] }),
      /* @__PURE__ */ D.jsx("span", { style: { flex: 1, minWidth: 8 } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11, color: U.muted, flex: "none" }, children: "曲线" }),
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + U.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["industry", "concept"].map((E) => /* @__PURE__ */ D.jsx("button", { style: He(e === E), onClick: () => Ve(E), children: E === "industry" ? "行业" : "概念" }, E)) }),
      /* @__PURE__ */ D.jsx("span", { style: { width: 1, height: 18, background: U.border, flex: "none" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11, color: U.muted, flex: "none" }, children: "排行" }),
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + U.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["stock", "industry", "concept"].map((E) => /* @__PURE__ */ D.jsx("button", { style: He(n === E), onClick: () => We(E), children: E === "stock" ? "个股" : E === "industry" ? "行业" : "概念" }, E)) }),
      /* @__PURE__ */ D.jsx(
        "button",
        {
          style: { ...nt, ...B === "host" ? { borderColor: V.accent, color: V.text, background: V.chip } : {} },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环切换 (独立于面板, 不影响面板)",
          onClick: Oe,
          children: B === "host" ? "🖥 跟随面板" : Le ? "🌙 夜间" : "☀️ 白天"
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
          pal: V,
          onToggle: ke,
          emptyHint: s === 0 ? I ? "交易时段 9:25 起每 30s 采样，今日曲线积累中" : "暂无最近交易日的曲线样本" : "点榜单行末「+」加入曲线（行业/概念）"
        }
      ),
      /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        /* @__PURE__ */ D.jsx(
          ss,
          {
            title: "行业资金流",
            note: Vt("industry", 5),
            bars: vt("industry", 5),
            sel: p,
            selColors: P.current,
            onOpen: ie("industry"),
            pal: V,
            night: Le
          }
        ),
        /* @__PURE__ */ D.jsx(
          ss,
          {
            title: "概念资金流",
            note: Vt("concept", 5),
            bars: vt("concept", 5),
            sel: p,
            selColors: P.current,
            onOpen: ie("concept"),
            pal: V,
            night: Le
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ D.jsx(
      ss,
      {
        title: "个股资金流",
        note: Vt("stock", 15),
        bars: vt("stock", 15),
        sel: p,
        selColors: P.current,
        onOpen: ie("stock"),
        pal: V,
        night: Le
      }
    ) }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: de ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
      /* @__PURE__ */ D.jsx(
        sd,
        {
          title: "净流入榜",
          rows: de.rowsIn,
          metric: de.metric,
          kind: n,
          sel: p,
          colors: P.current,
          onToggle: at,
          boardMap: c,
          onOpen: (E) => is(E, n)
        }
      ),
      /* @__PURE__ */ D.jsx(
        sd,
        {
          title: "净流出榜",
          rows: de.rowsOut,
          metric: de.metric,
          kind: n,
          sel: p,
          colors: P.current,
          onToggle: at,
          boardMap: c,
          onOpen: (E) => is(E, n)
        }
      )
    ] }) : /* @__PURE__ */ D.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + U.borderSoft, borderRadius: 10, background: U.card, color: U.muted, fontSize: 13 }, children: S ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", textAlign: "center", color: U.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ D.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Ae, children: zo }),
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
        const t = Sh(e);
        return zg(e), t.render(/* @__PURE__ */ D.jsx(Gg, {})), () => {
          try {
            closeSparkModal();
          } catch {
          }
          try {
            closeKlineModal();
          } catch {
          }
          t.unmount();
        };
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
