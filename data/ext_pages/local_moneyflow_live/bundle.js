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
var Bo = Symbol.for("react.element"), g0 = Symbol.for("react.portal"), y0 = Symbol.for("react.fragment"), x0 = Symbol.for("react.strict_mode"), w0 = Symbol.for("react.profiler"), k0 = Symbol.for("react.provider"), S0 = Symbol.for("react.context"), E0 = Symbol.for("react.forward_ref"), T0 = Symbol.for("react.suspense"), C0 = Symbol.for("react.memo"), _0 = Symbol.for("react.lazy"), Bc = Symbol.iterator;
function M0(e) {
  return e === null || typeof e != "object" ? null : (e = Bc && e[Bc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var dd = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, pd = Object.assign, hd = {};
function Fl(e, t, n) {
  this.props = e, this.context = t, this.refs = hd, this.updater = n || dd;
}
Fl.prototype.isReactComponent = {};
Fl.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Fl.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function md() {
}
md.prototype = Fl.prototype;
function mu(e, t, n) {
  this.props = e, this.context = t, this.refs = hd, this.updater = n || dd;
}
var vu = mu.prototype = new md();
vu.constructor = mu;
pd(vu, Fl.prototype);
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
  return { $$typeof: Bo, type: e, key: o, ref: i, props: l, _owner: gu.current };
}
function I0(e, t) {
  return { $$typeof: Bo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function yu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Bo;
}
function P0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Ac = /\/+/g;
function Na(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? P0("" + e.key) : t.toString(36);
}
function vi(e, t, n, r, l) {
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
        case Bo:
        case g0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Na(i, 0) : r, Rc(l) ? (n = "", e != null && (n = e.replace(Ac, "$&/") + "/"), vi(l, t, n, "", function(u) {
    return u;
  })) : l != null && (yu(l) && (l = I0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Ac, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Rc(e)) for (var a = 0; a < e.length; a++) {
    o = e[a];
    var s = r + Na(o, a);
    i += vi(o, t, n, s, l);
  }
  else if (s = M0(e), typeof s == "function") for (e = s.call(e), a = 0; !(o = e.next()).done; ) o = o.value, s = r + Na(o, a++), i += vi(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Yo(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return vi(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function F0(e) {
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
var St = { current: null }, gi = { transition: null }, b0 = { ReactCurrentDispatcher: St, ReactCurrentBatchConfig: gi, ReactCurrentOwner: gu };
function xd() {
  throw Error("act(...) is not supported in production builds of React.");
}
ce.Children = { map: Yo, forEach: function(e, t, n) {
  Yo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Yo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Yo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!yu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
ce.Component = Fl;
ce.Fragment = y0;
ce.Profiler = w0;
ce.PureComponent = mu;
ce.StrictMode = x0;
ce.Suspense = T0;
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
  return { $$typeof: Bo, type: e.type, key: l, ref: o, props: r, _owner: i };
};
ce.createContext = function(e) {
  return e = { $$typeof: S0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: k0, _context: e }, e.Consumer = e;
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
  return { $$typeof: E0, render: e };
};
ce.isValidElement = yu;
ce.lazy = function(e) {
  return { $$typeof: _0, _payload: { _status: -1, _result: e }, _init: F0 };
};
ce.memo = function(e, t) {
  return { $$typeof: C0, type: e, compare: t === void 0 ? null : t };
};
ce.startTransition = function(e) {
  var t = gi.transition;
  gi.transition = {};
  try {
    e();
  } finally {
    gi.transition = t;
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
var N0 = X, L0 = Symbol.for("react.element"), z0 = Symbol.for("react.fragment"), D0 = Object.prototype.hasOwnProperty, B0 = N0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, R0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function wd(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) D0.call(t, r) && !R0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: L0, type: e, key: o, ref: i, props: l, _owner: B0.current };
}
sa.Fragment = z0;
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
        var Q = 2 * (B + 1) - 1, Y = L[Q], re = Q + 1, $ = L[re];
        if (0 > l(Y, R)) re < W && 0 > l($, Y) ? (L[B] = $, L[re] = R, B = re) : (L[B] = Y, L[Q] = R, B = Q);
        else if (re < W && 0 > l($, R)) L[B] = $, L[re] = R, B = re;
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
  var s = [], u = [], p = 1, f = null, c = 3, h = !1, g = !1, m = !1, w = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, d = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function y(L) {
    for (var M = n(u); M !== null; ) {
      if (M.callback === null) r(u);
      else if (M.startTime <= L) r(u), M.sortIndex = M.expirationTime, t(s, M);
      else break;
      M = n(u);
    }
  }
  function x(L) {
    if (m = !1, y(L), !g) if (n(s) !== null) g = !0, N(C);
    else {
      var M = n(u);
      M !== null && ne(x, M.startTime - L);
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
        Q !== null && ne(x, Q.startTime - M), fe = !1;
      }
      return fe;
    } finally {
      f = null, c = R, h = !1;
    }
  }
  var S = !1, T = null, _ = -1, b = 5, I = -1;
  function k() {
    return !(e.unstable_now() - I < b);
  }
  function P() {
    if (T !== null) {
      var L = e.unstable_now();
      I = L;
      var M = !0;
      try {
        M = T(!0, L);
      } finally {
        M ? F() : (S = !1, T = null);
      }
    } else S = !1;
  }
  var F;
  if (typeof d == "function") F = function() {
    d(P);
  };
  else if (typeof MessageChannel < "u") {
    var ue = new MessageChannel(), H = ue.port2;
    ue.port1.onmessage = P, F = function() {
      H.postMessage(null);
    };
  } else F = function() {
    w(P, 0);
  };
  function N(L) {
    T = L, S || (S = !0, F());
  }
  function ne(L, M) {
    _ = w(function() {
      L(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
    L.callback = null;
  }, e.unstable_continueExecution = function() {
    g || h || (g = !0, N(C));
  }, e.unstable_forceFrameRate = function(L) {
    0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : b = 0 < L ? Math.floor(1e3 / L) : 5;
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
    return W = R + W, L = { id: p++, callback: M, priorityLevel: L, startTime: R, expirationTime: W, sortIndex: -1 }, R > B ? (L.sortIndex = R, t(u, L), n(s) === null && L === n(u) && (m ? (v(_), _ = -1) : m = !0, ne(x, R - B))) : (L.sortIndex = W, t(s, L), g || h || (g = !0, N(C))), L;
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
var A0 = Sd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var O0 = X, Wt = A0;
function z(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Td = /* @__PURE__ */ new Set(), co = {};
function $r(e, t) {
  Sl(e, t), Sl(e + "Capture", t);
}
function Sl(e, t) {
  for (co[e] = t, e = 0; e < t.length; e++) Td.add(t[e]);
}
var An = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), us = Object.prototype.hasOwnProperty, j0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Oc = {}, jc = {};
function H0(e) {
  return us.call(jc, e) ? !0 : us.call(Oc, e) ? !1 : j0.test(e) ? jc[e] = !0 : (Oc[e] = !0, !1);
}
function K0(e, t, n, r) {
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
function W0(e, t, n, r) {
  if (t === null || typeof t > "u" || K0(e, t, n, r)) return !0;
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
var at = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  at[e] = new Et(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  at[t] = new Et(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  at[e] = new Et(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  at[e] = new Et(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  at[e] = new Et(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  at[e] = new Et(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  at[e] = new Et(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  at[e] = new Et(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  at[e] = new Et(e, 5, !1, e.toLowerCase(), null, !1, !1);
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
  at[t] = new Et(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(xu, wu);
  at[t] = new Et(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(xu, wu);
  at[t] = new Et(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  at[e] = new Et(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
at.xlinkHref = new Et("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  at[e] = new Et(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ku(e, t, n, r) {
  var l = at.hasOwnProperty(t) ? at[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (W0(t, n, l, r) && (n = null), r || l === null ? H0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Wn = O0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Go = Symbol.for("react.element"), tl = Symbol.for("react.portal"), nl = Symbol.for("react.fragment"), Su = Symbol.for("react.strict_mode"), cs = Symbol.for("react.profiler"), Cd = Symbol.for("react.provider"), _d = Symbol.for("react.context"), Eu = Symbol.for("react.forward_ref"), fs = Symbol.for("react.suspense"), ds = Symbol.for("react.suspense_list"), Tu = Symbol.for("react.memo"), qn = Symbol.for("react.lazy"), Md = Symbol.for("react.offscreen"), Hc = Symbol.iterator;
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
function U0(e) {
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
function $0(e) {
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
function V0(e) {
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
function Xo(e) {
  e._valueTracker || (e._valueTracker = V0(e));
}
function Pd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Id(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function zi(e) {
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
function Fd(e, t) {
  t = t.checked, t != null && ku(e, "checked", t, !1);
}
function ms(e, t) {
  Fd(e, t);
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
  (t !== "number" || zi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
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
function bd(e, t) {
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
var Jo, Ld = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Jo = Jo || document.createElement("div"), Jo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Jo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function fo(e, t) {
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
}, Q0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(ql).forEach(function(e) {
  Q0.forEach(function(t) {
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
var Y0 = Re({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function xs(e, t) {
  if (t) {
    if (Y0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(z(137, e));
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
  if (e = Oo(e)) {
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
function po(e, t) {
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
if (An) try {
  var Al = {};
  Object.defineProperty(Al, "passive", { get: function() {
    Es = !0;
  } }), window.addEventListener("test", Al, Al), window.removeEventListener("test", Al, Al);
} catch {
  Es = !1;
}
function G0(e, t, n, r, l, o, i, a, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var eo = !1, Di = null, Bi = !1, Ts = null, X0 = { onError: function(e) {
  eo = !0, Di = e;
} };
function J0(e, t, n, r, l, o, i, a, s) {
  eo = !1, Di = null, G0.apply(X0, arguments);
}
function Z0(e, t, n, r, l, o, i, a, s) {
  if (J0.apply(this, arguments), eo) {
    if (eo) {
      var u = Di;
      eo = !1, Di = null;
    } else throw Error(z(198));
    Bi || (Bi = !0, Ts = u);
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
function q0(e) {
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
  return e = q0(e), e !== null ? Wd(e) : null;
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
var Ud = Wt.unstable_scheduleCallback, Yc = Wt.unstable_cancelCallback, em = Wt.unstable_shouldYield, tm = Wt.unstable_requestPaint, $e = Wt.unstable_now, nm = Wt.unstable_getCurrentPriorityLevel, _u = Wt.unstable_ImmediatePriority, $d = Wt.unstable_UserBlockingPriority, Ri = Wt.unstable_NormalPriority, rm = Wt.unstable_LowPriority, Vd = Wt.unstable_IdlePriority, ua = null, wn = null;
function lm(e) {
  if (wn && typeof wn.onCommitFiberRoot == "function") try {
    wn.onCommitFiberRoot(ua, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var un = Math.clz32 ? Math.clz32 : am, om = Math.log, im = Math.LN2;
function am(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (om(e) / im | 0) | 0;
}
var Zo = 64, qo = 4194304;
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
function Ai(e, t) {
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
function sm(e, t) {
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
function um(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - un(o), a = 1 << i, s = l[i];
    s === -1 ? (!(a & n) || a & r) && (l[i] = sm(a, t)) : s <= t && (e.expiredLanes |= a), o &= ~a;
  }
}
function Cs(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Qd() {
  var e = Zo;
  return Zo <<= 1, !(Zo & 4194240) && (Zo = 64), e;
}
function Ra(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ro(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - un(t), e[t] = n;
}
function cm(e, t) {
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
var Gd, Iu, Xd, Jd, Zd, _s = !1, ei = [], ar = null, sr = null, ur = null, ho = /* @__PURE__ */ new Map(), mo = /* @__PURE__ */ new Map(), nr = [], fm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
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
      ho.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      mo.delete(t.pointerId);
  }
}
function Ol(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Oo(t), t !== null && Iu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function dm(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return ar = Ol(ar, e, t, n, r, l), !0;
    case "dragenter":
      return sr = Ol(sr, e, t, n, r, l), !0;
    case "mouseover":
      return ur = Ol(ur, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return ho.set(o, Ol(ho.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, mo.set(o, Ol(mo.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function qd(e) {
  var t = Fr(e.target);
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
function yi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ms(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ks = r, n.target.dispatchEvent(r), ks = null;
    } else return t = Oo(n), t !== null && Iu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Xc(e, t, n) {
  yi(e) && n.delete(t);
}
function pm() {
  _s = !1, ar !== null && yi(ar) && (ar = null), sr !== null && yi(sr) && (sr = null), ur !== null && yi(ur) && (ur = null), ho.forEach(Xc), mo.forEach(Xc);
}
function jl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, _s || (_s = !0, Wt.unstable_scheduleCallback(Wt.unstable_NormalPriority, pm)));
}
function vo(e) {
  function t(l) {
    return jl(l, e);
  }
  if (0 < ei.length) {
    jl(ei[0], e);
    for (var n = 1; n < ei.length; n++) {
      var r = ei[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (ar !== null && jl(ar, e), sr !== null && jl(sr, e), ur !== null && jl(ur, e), ho.forEach(t), mo.forEach(t), n = 0; n < nr.length; n++) r = nr[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < nr.length && (n = nr[0], n.blockedOn === null); ) qd(n), n.blockedOn === null && nr.shift();
}
var gl = Wn.ReactCurrentBatchConfig, Oi = !0;
function hm(e, t, n, r) {
  var l = ye, o = gl.transition;
  gl.transition = null;
  try {
    ye = 1, Pu(e, t, n, r);
  } finally {
    ye = l, gl.transition = o;
  }
}
function mm(e, t, n, r) {
  var l = ye, o = gl.transition;
  gl.transition = null;
  try {
    ye = 4, Pu(e, t, n, r);
  } finally {
    ye = l, gl.transition = o;
  }
}
function Pu(e, t, n, r) {
  if (Oi) {
    var l = Ms(e, t, n, r);
    if (l === null) Qa(e, t, r, ji, n), Gc(e, r);
    else if (dm(l, e, t, n, r)) r.stopPropagation();
    else if (Gc(e, r), t & 4 && -1 < fm.indexOf(e)) {
      for (; l !== null; ) {
        var o = Oo(l);
        if (o !== null && Gd(o), o = Ms(e, t, n, r), o === null && Qa(e, t, r, ji, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Qa(e, t, r, null, n);
  }
}
var ji = null;
function Ms(e, t, n, r) {
  if (ji = null, e = Cu(r), e = Fr(e), e !== null) if (t = Vr(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Hd(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return ji = e, null;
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
      switch (nm()) {
        case _u:
          return 1;
        case $d:
          return 4;
        case Ri:
        case rm:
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
var lr = null, Fu = null, xi = null;
function tp() {
  if (xi) return xi;
  var e, t = Fu, n = t.length, r, l = "value" in lr ? lr.value : lr.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return xi = l.slice(e, 1 < r ? 1 - r : void 0);
}
function wi(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function ti() {
  return !0;
}
function Jc() {
  return !1;
}
function $t(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(o) : o[a]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ti : Jc, this.isPropagationStopped = Jc, this;
  }
  return Re(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ti);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ti);
  }, persist: function() {
  }, isPersistent: ti }), t;
}
var bl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, bu = $t(bl), Ao = Re({}, bl, { view: 0, detail: 0 }), vm = $t(Ao), Aa, Oa, Hl, ca = Re({}, Ao, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Nu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Hl && (Hl && e.type === "mousemove" ? (Aa = e.screenX - Hl.screenX, Oa = e.screenY - Hl.screenY) : Oa = Aa = 0, Hl = e), Aa);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Oa;
} }), Zc = $t(ca), gm = Re({}, ca, { dataTransfer: 0 }), ym = $t(gm), xm = Re({}, Ao, { relatedTarget: 0 }), ja = $t(xm), wm = Re({}, bl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), km = $t(wm), Sm = Re({}, bl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Em = $t(Sm), Tm = Re({}, bl, { data: 0 }), qc = $t(Tm), Cm = {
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
}, _m = {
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
}, Mm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Im(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Mm[e]) ? !!t[e] : !1;
}
function Nu() {
  return Im;
}
var Pm = Re({}, Ao, { key: function(e) {
  if (e.key) {
    var t = Cm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = wi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? _m[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Nu, charCode: function(e) {
  return e.type === "keypress" ? wi(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? wi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Fm = $t(Pm), bm = Re({}, ca, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ef = $t(bm), Nm = Re({}, Ao, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Nu }), Lm = $t(Nm), zm = Re({}, bl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Dm = $t(zm), Bm = Re({}, ca, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Rm = $t(Bm), Am = [9, 13, 27, 32], Lu = An && "CompositionEvent" in window, to = null;
An && "documentMode" in document && (to = document.documentMode);
var Om = An && "TextEvent" in window && !to, np = An && (!Lu || to && 8 < to && 11 >= to), tf = " ", nf = !1;
function rp(e, t) {
  switch (e) {
    case "keyup":
      return Am.indexOf(t.keyCode) !== -1;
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
function jm(e, t) {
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
function Hm(e, t) {
  if (rl) return e === "compositionend" || !Lu && rp(e, t) ? (e = tp(), xi = Fu = lr = null, rl = !1, e) : null;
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
var Km = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function rf(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Km[e.type] : t === "textarea";
}
function op(e, t, n, r) {
  Bd(r), t = Hi(t, "onChange"), 0 < t.length && (n = new bu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var no = null, go = null;
function Wm(e) {
  vp(e, 0);
}
function fa(e) {
  var t = il(e);
  if (Pd(t)) return e;
}
function Um(e, t) {
  if (e === "change") return t;
}
var ip = !1;
if (An) {
  var Ha;
  if (An) {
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
  no && (no.detachEvent("onpropertychange", ap), go = no = null);
}
function ap(e) {
  if (e.propertyName === "value" && fa(go)) {
    var t = [];
    op(t, go, e, Cu(e)), jd(Wm, t);
  }
}
function $m(e, t, n) {
  e === "focusin" ? (of(), no = t, go = n, no.attachEvent("onpropertychange", ap)) : e === "focusout" && of();
}
function Vm(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return fa(go);
}
function Qm(e, t) {
  if (e === "click") return fa(t);
}
function Ym(e, t) {
  if (e === "input" || e === "change") return fa(t);
}
function Gm(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var fn = typeof Object.is == "function" ? Object.is : Gm;
function yo(e, t) {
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
  for (var e = window, t = zi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = zi(e.document);
  }
  return t;
}
function zu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Xm(e) {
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
var Jm = An && "documentMode" in document && 11 >= document.documentMode, ll = null, Is = null, ro = null, Ps = !1;
function uf(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ps || ll == null || ll !== zi(r) || (r = ll, "selectionStart" in r && zu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), ro && yo(ro, r) || (ro = r, r = Hi(Is, "onSelect"), 0 < r.length && (t = new bu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = ll)));
}
function ni(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var ol = { animationend: ni("Animation", "AnimationEnd"), animationiteration: ni("Animation", "AnimationIteration"), animationstart: ni("Animation", "AnimationStart"), transitionend: ni("Transition", "TransitionEnd") }, Wa = {}, cp = {};
An && (cp = document.createElement("div").style, "AnimationEvent" in window || (delete ol.animationend.animation, delete ol.animationiteration.animation, delete ol.animationstart.animation), "TransitionEvent" in window || delete ol.transitionend.transition);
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
  var $a = cf[Ua], Zm = $a.toLowerCase(), qm = $a[0].toUpperCase() + $a.slice(1);
  yr(Zm, "on" + qm);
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
var Jl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ev = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jl));
function ff(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Z0(r, t, void 0, e), e.currentTarget = null;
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
  if (Bi) throw e = Ts, Bi = !1, Ts = null, e;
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
var ri = "_reactListening" + Math.random().toString(36).slice(2);
function xo(e) {
  if (!e[ri]) {
    e[ri] = !0, Td.forEach(function(n) {
      n !== "selectionchange" && (ev.has(n) || Va(n, !1, e), Va(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[ri] || (t[ri] = !0, Va("selectionchange", !1, t));
  }
}
function gp(e, t, n, r) {
  switch (ep(t)) {
    case 1:
      var l = hm;
      break;
    case 4:
      l = mm;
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
        if (i = Fr(a), i === null) return;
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
    var u = o, p = Cu(n), f = [];
    e: {
      var c = mp.get(e);
      if (c !== void 0) {
        var h = bu, g = e;
        switch (e) {
          case "keypress":
            if (wi(n) === 0) break e;
          case "keydown":
          case "keyup":
            h = Fm;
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
            h = ym;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            h = Lm;
            break;
          case fp:
          case dp:
          case pp:
            h = km;
            break;
          case hp:
            h = Dm;
            break;
          case "scroll":
            h = vm;
            break;
          case "wheel":
            h = Rm;
            break;
          case "copy":
          case "cut":
          case "paste":
            h = Em;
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
        var m = (t & 4) !== 0, w = !m && e === "scroll", v = m ? c !== null ? c + "Capture" : null : c;
        m = [];
        for (var d = u, y; d !== null; ) {
          y = d;
          var x = y.stateNode;
          if (y.tag === 5 && x !== null && (y = x, v !== null && (x = po(d, v), x != null && m.push(wo(d, x, y)))), w) break;
          d = d.return;
        }
        0 < m.length && (c = new h(c, g, null, n, p), f.push({ event: c, listeners: m }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (c = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", c && n !== ks && (g = n.relatedTarget || n.fromElement) && (Fr(g) || g[On])) break e;
        if ((h || c) && (c = p.window === p ? p : (c = p.ownerDocument) ? c.defaultView || c.parentWindow : window, h ? (g = n.relatedTarget || n.toElement, h = u, g = g ? Fr(g) : null, g !== null && (w = Vr(g), g !== w || g.tag !== 5 && g.tag !== 6) && (g = null)) : (h = null, g = u), h !== g)) {
          if (m = Zc, x = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (m = ef, x = "onPointerLeave", v = "onPointerEnter", d = "pointer"), w = h == null ? c : il(h), y = g == null ? c : il(g), c = new m(x, d + "leave", h, n, p), c.target = w, c.relatedTarget = y, x = null, Fr(p) === u && (m = new m(v, d + "enter", g, n, p), m.target = y, m.relatedTarget = w, x = m), w = x, h && g) t: {
            for (m = h, v = g, d = 0, y = m; y; y = Zr(y)) d++;
            for (y = 0, x = v; x; x = Zr(x)) y++;
            for (; 0 < d - y; ) m = Zr(m), d--;
            for (; 0 < y - d; ) v = Zr(v), y--;
            for (; d--; ) {
              if (m === v || v !== null && m === v.alternate) break t;
              m = Zr(m), v = Zr(v);
            }
            m = null;
          }
          else m = null;
          h !== null && df(f, c, h, m, !1), g !== null && w !== null && df(f, w, g, m, !0);
        }
      }
      e: {
        if (c = u ? il(u) : window, h = c.nodeName && c.nodeName.toLowerCase(), h === "select" || h === "input" && c.type === "file") var C = Um;
        else if (rf(c)) if (ip) C = Ym;
        else {
          C = Vm;
          var S = $m;
        }
        else (h = c.nodeName) && h.toLowerCase() === "input" && (c.type === "checkbox" || c.type === "radio") && (C = Qm);
        if (C && (C = C(e, u))) {
          op(f, C, n, p);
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
          Ps = !1, uf(f, n, p);
          break;
        case "selectionchange":
          if (Jm) break;
        case "keydown":
        case "keyup":
          uf(f, n, p);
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
      _ && (np && n.locale !== "ko" && (rl || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && rl && (T = tp()) : (lr = p, Fu = "value" in lr ? lr.value : lr.textContent, rl = !0)), S = Hi(u, _), 0 < S.length && (_ = new qc(_, e, null, n, p), f.push({ event: _, listeners: S }), T ? _.data = T : (T = lp(n), T !== null && (_.data = T)))), (T = Om ? jm(e, n) : Hm(e, n)) && (u = Hi(u, "onBeforeInput"), 0 < u.length && (p = new qc("onBeforeInput", "beforeinput", null, n, p), f.push({ event: p, listeners: u }), p.data = T));
    }
    vp(f, t);
  });
}
function wo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Hi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = po(e, n), o != null && r.unshift(wo(e, o, l)), o = po(e, t), o != null && r.push(wo(e, o, l))), e = e.return;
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
    a.tag === 5 && u !== null && (a = u, l ? (s = po(n, o), s != null && i.unshift(wo(n, s, a))) : l || (s = po(n, o), s != null && i.push(wo(n, s, a)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var tv = /\r\n?/g, nv = /\u0000|\uFFFD/g;
function pf(e) {
  return (typeof e == "string" ? e : "" + e).replace(tv, `
`).replace(nv, "");
}
function li(e, t, n) {
  if (t = pf(t), pf(e) !== t && n) throw Error(z(425));
}
function Ki() {
}
var Fs = null, bs = null;
function Ns(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ls = typeof setTimeout == "function" ? setTimeout : void 0, rv = typeof clearTimeout == "function" ? clearTimeout : void 0, hf = typeof Promise == "function" ? Promise : void 0, lv = typeof queueMicrotask == "function" ? queueMicrotask : typeof hf < "u" ? function(e) {
  return hf.resolve(null).then(e).catch(ov);
} : Ls;
function ov(e) {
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
        e.removeChild(l), vo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  vo(t);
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
var Nl = Math.random().toString(36).slice(2), gn = "__reactFiber$" + Nl, ko = "__reactProps$" + Nl, On = "__reactContainer$" + Nl, zs = "__reactEvents$" + Nl, iv = "__reactListeners$" + Nl, av = "__reactHandles$" + Nl;
function Fr(e) {
  var t = e[gn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[On] || n[gn]) {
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
function Oo(e) {
  return e = e[gn] || e[On], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function il(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(z(33));
}
function pa(e) {
  return e[ko] || null;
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
var vr = {}, mt = xr(vr), Ft = xr(!1), Ar = vr;
function El(e, t) {
  var n = e.type.contextTypes;
  if (!n) return vr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function bt(e) {
  return e = e.childContextTypes, e != null;
}
function Wi() {
  Ie(Ft), Ie(mt);
}
function vf(e, t, n) {
  if (mt.current !== vr) throw Error(z(168));
  Te(mt, t), Te(Ft, n);
}
function yp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(z(108, $0(e) || "Unknown", l));
  return Re({}, n, r);
}
function Ui(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || vr, Ar = mt.current, Te(mt, e), Te(Ft, Ft.current), !0;
}
function gf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(z(169));
  n ? (e = yp(e, t, Ar), r.__reactInternalMemoizedMergedChildContext = e, Ie(Ft), Ie(mt), Te(mt, e)) : Ie(Ft), Te(Ft, n);
}
var Cn = null, ha = !1, Ga = !1;
function xp(e) {
  Cn === null ? Cn = [e] : Cn.push(e);
}
function sv(e) {
  ha = !0, xp(e);
}
function wr() {
  if (!Ga && Cn !== null) {
    Ga = !0;
    var e = 0, t = ye;
    try {
      var n = Cn;
      for (ye = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Cn = null, ha = !1;
    } catch (l) {
      throw Cn !== null && (Cn = Cn.slice(e + 1)), Ud(_u, wr), l;
    } finally {
      ye = t, Ga = !1;
    }
  }
  return null;
}
var sl = [], ul = 0, $i = null, Vi = 0, Gt = [], Xt = 0, Or = null, Mn = 1, In = "";
function _r(e, t) {
  sl[ul++] = Vi, sl[ul++] = $i, $i = e, Vi = t;
}
function wp(e, t, n) {
  Gt[Xt++] = Mn, Gt[Xt++] = In, Gt[Xt++] = Or, Or = e;
  var r = Mn;
  e = In;
  var l = 32 - un(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - un(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Mn = 1 << 32 - un(t) + l | n << l | r, In = o + e;
  } else Mn = 1 << o | n << l | r, In = e;
}
function Du(e) {
  e.return !== null && (_r(e, 1), wp(e, 1, 0));
}
function Bu(e) {
  for (; e === $i; ) $i = sl[--ul], sl[ul] = null, Vi = sl[--ul], sl[ul] = null;
  for (; e === Or; ) Or = Gt[--Xt], Gt[Xt] = null, In = Gt[--Xt], Gt[Xt] = null, Mn = Gt[--Xt], Gt[Xt] = null;
}
var jt = null, Ot = null, be = !1, sn = null;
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
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Or !== null ? { id: Mn, overflow: In } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Jt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, jt = e, Ot = null, !0) : !1;
    default:
      return !1;
  }
}
function Bs(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Rs(e) {
  if (be) {
    var t = Ot;
    if (t) {
      var n = t;
      if (!yf(e, t)) {
        if (Bs(e)) throw Error(z(418));
        t = cr(n.nextSibling);
        var r = jt;
        t && yf(e, t) ? kp(r, n) : (e.flags = e.flags & -4097 | 2, be = !1, jt = e);
      }
    } else {
      if (Bs(e)) throw Error(z(418));
      e.flags = e.flags & -4097 | 2, be = !1, jt = e;
    }
  }
}
function xf(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  jt = e;
}
function oi(e) {
  if (e !== jt) return !1;
  if (!be) return xf(e), be = !0, !1;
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
  Ot = jt = null, be = !1;
}
function Ru(e) {
  sn === null ? sn = [e] : sn.push(e);
}
var uv = Wn.ReactCurrentBatchConfig;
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
function ii(e, t) {
  throw e = Object.prototype.toString.call(t), Error(z(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function wf(e) {
  var t = e._init;
  return t(e._payload);
}
function Ep(e) {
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
    return v = hr(v, d), v.index = 0, v.sibling = null, v;
  }
  function o(v, d, y) {
    return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < d ? (v.flags |= 2, d) : y) : (v.flags |= 2, d)) : (v.flags |= 1048576, d);
  }
  function i(v) {
    return e && v.alternate === null && (v.flags |= 2), v;
  }
  function a(v, d, y, x) {
    return d === null || d.tag !== 6 ? (d = ns(y, v.mode, x), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function s(v, d, y, x) {
    var C = y.type;
    return C === nl ? p(v, d, y.props.children, x, y.key) : d !== null && (d.elementType === C || typeof C == "object" && C !== null && C.$$typeof === qn && wf(C) === d.type) ? (x = l(d, y.props), x.ref = Kl(v, d, y), x.return = v, x) : (x = Mi(y.type, y.key, y.props, null, v.mode, x), x.ref = Kl(v, d, y), x.return = v, x);
  }
  function u(v, d, y, x) {
    return d === null || d.tag !== 4 || d.stateNode.containerInfo !== y.containerInfo || d.stateNode.implementation !== y.implementation ? (d = rs(y, v.mode, x), d.return = v, d) : (d = l(d, y.children || []), d.return = v, d);
  }
  function p(v, d, y, x, C) {
    return d === null || d.tag !== 7 ? (d = Dr(y, v.mode, x, C), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function f(v, d, y) {
    if (typeof d == "string" && d !== "" || typeof d == "number") return d = ns("" + d, v.mode, y), d.return = v, d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Go:
          return y = Mi(d.type, d.key, d.props, null, v.mode, y), y.ref = Kl(v, null, d), y.return = v, y;
        case tl:
          return d = rs(d, v.mode, y), d.return = v, d;
        case qn:
          var x = d._init;
          return f(v, x(d._payload), y);
      }
      if (Gl(d) || Rl(d)) return d = Dr(d, v.mode, y, null), d.return = v, d;
      ii(v, d);
    }
    return null;
  }
  function c(v, d, y, x) {
    var C = d !== null ? d.key : null;
    if (typeof y == "string" && y !== "" || typeof y == "number") return C !== null ? null : a(v, d, "" + y, x);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Go:
          return y.key === C ? s(v, d, y, x) : null;
        case tl:
          return y.key === C ? u(v, d, y, x) : null;
        case qn:
          return C = y._init, c(
            v,
            d,
            C(y._payload),
            x
          );
      }
      if (Gl(y) || Rl(y)) return C !== null ? null : p(v, d, y, x, null);
      ii(v, y);
    }
    return null;
  }
  function h(v, d, y, x, C) {
    if (typeof x == "string" && x !== "" || typeof x == "number") return v = v.get(y) || null, a(d, v, "" + x, C);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case Go:
          return v = v.get(x.key === null ? y : x.key) || null, s(d, v, x, C);
        case tl:
          return v = v.get(x.key === null ? y : x.key) || null, u(d, v, x, C);
        case qn:
          var S = x._init;
          return h(v, d, y, S(x._payload), C);
      }
      if (Gl(x) || Rl(x)) return v = v.get(y) || null, p(d, v, x, C, null);
      ii(d, x);
    }
    return null;
  }
  function g(v, d, y, x) {
    for (var C = null, S = null, T = d, _ = d = 0, b = null; T !== null && _ < y.length; _++) {
      T.index > _ ? (b = T, T = null) : b = T.sibling;
      var I = c(v, T, y[_], x);
      if (I === null) {
        T === null && (T = b);
        break;
      }
      e && T && I.alternate === null && t(v, T), d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I, T = b;
    }
    if (_ === y.length) return n(v, T), be && _r(v, _), C;
    if (T === null) {
      for (; _ < y.length; _++) T = f(v, y[_], x), T !== null && (d = o(T, d, _), S === null ? C = T : S.sibling = T, S = T);
      return be && _r(v, _), C;
    }
    for (T = r(v, T); _ < y.length; _++) b = h(T, v, _, y[_], x), b !== null && (e && b.alternate !== null && T.delete(b.key === null ? _ : b.key), d = o(b, d, _), S === null ? C = b : S.sibling = b, S = b);
    return e && T.forEach(function(k) {
      return t(v, k);
    }), be && _r(v, _), C;
  }
  function m(v, d, y, x) {
    var C = Rl(y);
    if (typeof C != "function") throw Error(z(150));
    if (y = C.call(y), y == null) throw Error(z(151));
    for (var S = C = null, T = d, _ = d = 0, b = null, I = y.next(); T !== null && !I.done; _++, I = y.next()) {
      T.index > _ ? (b = T, T = null) : b = T.sibling;
      var k = c(v, T, I.value, x);
      if (k === null) {
        T === null && (T = b);
        break;
      }
      e && T && k.alternate === null && t(v, T), d = o(k, d, _), S === null ? C = k : S.sibling = k, S = k, T = b;
    }
    if (I.done) return n(
      v,
      T
    ), be && _r(v, _), C;
    if (T === null) {
      for (; !I.done; _++, I = y.next()) I = f(v, I.value, x), I !== null && (d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I);
      return be && _r(v, _), C;
    }
    for (T = r(v, T); !I.done; _++, I = y.next()) I = h(T, v, _, I.value, x), I !== null && (e && I.alternate !== null && T.delete(I.key === null ? _ : I.key), d = o(I, d, _), S === null ? C = I : S.sibling = I, S = I);
    return e && T.forEach(function(P) {
      return t(v, P);
    }), be && _r(v, _), C;
  }
  function w(v, d, y, x) {
    if (typeof y == "object" && y !== null && y.type === nl && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Go:
          e: {
            for (var C = y.key, S = d; S !== null; ) {
              if (S.key === C) {
                if (C = y.type, C === nl) {
                  if (S.tag === 7) {
                    n(v, S.sibling), d = l(S, y.props.children), d.return = v, v = d;
                    break e;
                  }
                } else if (S.elementType === C || typeof C == "object" && C !== null && C.$$typeof === qn && wf(C) === S.type) {
                  n(v, S.sibling), d = l(S, y.props), d.ref = Kl(v, S, y), d.return = v, v = d;
                  break e;
                }
                n(v, S);
                break;
              } else t(v, S);
              S = S.sibling;
            }
            y.type === nl ? (d = Dr(y.props.children, v.mode, x, y.key), d.return = v, v = d) : (x = Mi(y.type, y.key, y.props, null, v.mode, x), x.ref = Kl(v, d, y), x.return = v, v = x);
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
            d = rs(y, v.mode, x), d.return = v, v = d;
          }
          return i(v);
        case qn:
          return S = y._init, w(v, d, S(y._payload), x);
      }
      if (Gl(y)) return g(v, d, y, x);
      if (Rl(y)) return m(v, d, y, x);
      ii(v, y);
    }
    return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, d !== null && d.tag === 6 ? (n(v, d.sibling), d = l(d, y), d.return = v, v = d) : (n(v, d), d = ns(y, v.mode, x), d.return = v, v = d), i(v)) : n(v, d);
  }
  return w;
}
var Cl = Ep(!0), Tp = Ep(!1), Qi = xr(null), Yi = null, cl = null, Au = null;
function Ou() {
  Au = cl = Yi = null;
}
function ju(e) {
  var t = Qi.current;
  Ie(Qi), e._currentValue = t;
}
function As(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function yl(e, t) {
  Yi = e, Au = cl = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pt = !0), e.firstContext = null);
}
function en(e) {
  var t = e._currentValue;
  if (Au !== e) if (e = { context: e, memoizedValue: t, next: null }, cl === null) {
    if (Yi === null) throw Error(z(308));
    cl = e, Yi.dependencies = { lanes: 0, firstContext: e };
  } else cl = cl.next = e;
  return t;
}
var br = null;
function Hu(e) {
  br === null ? br = [e] : br.push(e);
}
function Cp(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Hu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, jn(e, r);
}
function jn(e, t) {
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
function Nn(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function fr(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, me & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, jn(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Hu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, jn(e, n);
}
function ki(e, t, n) {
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
function Gi(e, t, n, r) {
  var l = e.updateQueue;
  er = !1;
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
              er = !0;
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
function Sf(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(z(191, l));
      l.call(r);
    }
  }
}
var jo = {}, kn = xr(jo), So = xr(jo), Eo = xr(jo);
function Nr(e) {
  if (e === jo) throw Error(z(174));
  return e;
}
function Wu(e, t) {
  switch (Te(Eo, t), Te(So, e), Te(kn, jo), e = t.nodeType, e) {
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
  Ie(kn), Ie(So), Ie(Eo);
}
function Mp(e) {
  Nr(Eo.current);
  var t = Nr(kn.current), n = ys(t, e.type);
  t !== n && (Te(So, e), Te(kn, n));
}
function Uu(e) {
  So.current === e && (Ie(kn), Ie(So));
}
var De = xr(0);
function Xi(e) {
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
var Si = Wn.ReactCurrentDispatcher, Ja = Wn.ReactCurrentBatchConfig, jr = 0, Be = null, Ze = null, tt = null, Ji = !1, lo = !1, To = 0, cv = 0;
function ct() {
  throw Error(z(321));
}
function Vu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
  return !0;
}
function Qu(e, t, n, r, l, o) {
  if (jr = o, Be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Si.current = e === null || e.memoizedState === null ? hv : mv, e = n(r, l), lo) {
    o = 0;
    do {
      if (lo = !1, To = 0, 25 <= o) throw Error(z(301));
      o += 1, tt = Ze = null, t.updateQueue = null, Si.current = vv, e = n(r, l);
    } while (lo);
  }
  if (Si.current = Zi, t = Ze !== null && Ze.next !== null, jr = 0, tt = Ze = Be = null, Ji = !1, t) throw Error(z(300));
  return e;
}
function Yu() {
  var e = To !== 0;
  return To = 0, e;
}
function mn() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return tt === null ? Be.memoizedState = tt = e : tt = tt.next = e, tt;
}
function tn() {
  if (Ze === null) {
    var e = Be.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Ze.next;
  var t = tt === null ? Be.memoizedState : tt.next;
  if (t !== null) tt = t, Ze = e;
  else {
    if (e === null) throw Error(z(310));
    Ze = e, e = { memoizedState: Ze.memoizedState, baseState: Ze.baseState, baseQueue: Ze.baseQueue, queue: Ze.queue, next: null }, tt === null ? Be.memoizedState = tt = e : tt = tt.next = e;
  }
  return tt;
}
function Co(e, t) {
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
  if (o && (r.memoizedState = l, Pt = !0), r = r.queue, Gu(Np.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || tt !== null && tt.memoizedState.tag & 1) {
    if (n.flags |= 2048, _o(9, bp.bind(null, n, r, l, t), void 0, null), nt === null) throw Error(z(349));
    jr & 30 || Fp(n, t, l);
  }
  return l;
}
function Fp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function bp(e, t, n, r) {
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
  var t = jn(e, 1);
  t !== null && cn(t, e, 1, -1);
}
function Ef(e) {
  var t = mn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Co, lastRenderedState: e }, t.queue = e, e = e.dispatch = pv.bind(null, Be, e), [t.memoizedState, e];
}
function _o(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Dp() {
  return tn().memoizedState;
}
function Ei(e, t, n, r) {
  var l = mn();
  Be.flags |= e, l.memoizedState = _o(1 | t, n, void 0, r === void 0 ? null : r);
}
function ma(e, t, n, r) {
  var l = tn();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (Ze !== null) {
    var i = Ze.memoizedState;
    if (o = i.destroy, r !== null && Vu(r, i.deps)) {
      l.memoizedState = _o(t, n, o, r);
      return;
    }
  }
  Be.flags |= e, l.memoizedState = _o(1 | t, n, o, r);
}
function Tf(e, t) {
  return Ei(8390656, 8, e, t);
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
function fv(e, t) {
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
function dv(e, t, n) {
  var r = pr(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Up(e)) $p(t, n);
  else if (n = Cp(e, t, n, r), n !== null) {
    var l = kt();
    cn(n, e, r, l), Vp(n, t, r);
  }
}
function pv(e, t, n) {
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
  lo = Ji = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Vp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Mu(e, n);
  }
}
var Zi = { readContext: en, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, hv = { readContext: en, useCallback: function(e, t) {
  return mn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: en, useEffect: Tf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Ei(
    4194308,
    4,
    Ap.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Ei(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Ei(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = mn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = mn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = dv.bind(null, Be, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = mn();
  return e = { current: e }, t.memoizedState = e;
}, useState: Ef, useDebugValue: Xu, useDeferredValue: function(e) {
  return mn().memoizedState = e;
}, useTransition: function() {
  var e = Ef(!1), t = e[0];
  return e = fv.bind(null, e[1]), mn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Be, l = mn();
  if (be) {
    if (n === void 0) throw Error(z(407));
    n = n();
  } else {
    if (n = t(), nt === null) throw Error(z(349));
    jr & 30 || Fp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Tf(Np.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, _o(9, bp.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = mn(), t = nt.identifierPrefix;
  if (be) {
    var n = In, r = Mn;
    n = (r & ~(1 << 32 - un(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = To++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = cv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, mv = {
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
    return Za(Co);
  },
  useDebugValue: Xu,
  useDeferredValue: function(e) {
    var t = tn();
    return Kp(t, Ze.memoizedState, e);
  },
  useTransition: function() {
    var e = Za(Co)[0], t = tn().memoizedState;
    return [e, t];
  },
  useMutableSource: Ip,
  useSyncExternalStore: Pp,
  useId: Wp,
  unstable_isNewReconciler: !1
}, vv = { readContext: en, useCallback: jp, useContext: en, useEffect: Gu, useImperativeHandle: Op, useInsertionEffect: Bp, useLayoutEffect: Rp, useMemo: Hp, useReducer: qa, useRef: Dp, useState: function() {
  return qa(Co);
}, useDebugValue: Xu, useDeferredValue: function(e) {
  var t = tn();
  return Ze === null ? t.memoizedState = e : Kp(t, Ze.memoizedState, e);
}, useTransition: function() {
  var e = qa(Co)[0], t = tn().memoizedState;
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
  var r = kt(), l = pr(e), o = Nn(r, l);
  o.payload = t, n != null && (o.callback = n), t = fr(e, o, l), t !== null && (cn(t, e, l, r), ki(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = kt(), l = pr(e), o = Nn(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = fr(e, o, l), t !== null && (cn(t, e, l, r), ki(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = kt(), r = pr(e), l = Nn(n, r);
  l.tag = 2, t != null && (l.callback = t), t = fr(e, l, r), t !== null && (cn(t, e, r, n), ki(t, e, r));
} };
function Cf(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !yo(n, r) || !yo(l, o) : !0;
}
function Qp(e, t, n) {
  var r = !1, l = vr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = en(o) : (l = bt(t) ? Ar : mt.current, r = t.contextTypes, o = (r = r != null) ? El(e, l) : vr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = va, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function _f(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && va.enqueueReplaceState(t, t.state, null);
}
function js(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Ku(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = en(o) : (o = bt(t) ? Ar : mt.current, l.context = El(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Os(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && va.enqueueReplaceState(l, l.state, null), Gi(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Ml(e, t) {
  try {
    var n = "", r = t;
    do
      n += U0(r), r = r.return;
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
var gv = typeof WeakMap == "function" ? WeakMap : Map;
function Yp(e, t, n) {
  n = Nn(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    ea || (ea = !0, Js = r), Hs(e, t);
  }, n;
}
function Gp(e, t, n) {
  n = Nn(-1, n), n.tag = 3;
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
    r = e.pingCache = new gv();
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
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Nn(-1, 1), t.tag = 2, fr(n, t, 1))), n.lanes |= 1), e);
}
var yv = Wn.ReactCurrentOwner, Pt = !1;
function wt(e, t, n, r) {
  t.child = e === null ? Tp(t, null, n, r) : Cl(t, e.child, n, r);
}
function Ff(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return yl(t, l), r = Qu(e, t, n, r, o, l), n = Yu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Hn(e, t, l)) : (be && n && Du(t), t.flags |= 1, wt(e, t, r, l), t.child);
}
function bf(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !lc(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Xp(e, t, o, r, l)) : (e = Mi(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : yo, n(i, r) && e.ref === t.ref) return Hn(e, t, l);
  }
  return t.flags |= 1, e = hr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Xp(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (yo(o, r) && e.ref === t.ref) if (Pt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Pt = !0);
    else return t.lanes = e.lanes, Hn(e, t, l);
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
  return wt(e, t, l, n), t.child;
}
function Zp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Ks(e, t, n, r, l) {
  var o = bt(n) ? Ar : mt.current;
  return o = El(t, o), yl(t, l), n = Qu(e, t, n, r, o, l), r = Yu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Hn(e, t, l)) : (be && r && Du(t), t.flags |= 1, wt(e, t, n, l), t.child);
}
function Nf(e, t, n, r, l) {
  if (bt(n)) {
    var o = !0;
    Ui(t);
  } else o = !1;
  if (yl(t, l), t.stateNode === null) Ti(e, t), Qp(t, n, r), js(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, a = t.memoizedProps;
    i.props = a;
    var s = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = en(u) : (u = bt(n) ? Ar : mt.current, u = El(t, u));
    var p = n.getDerivedStateFromProps, f = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    f || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== r || s !== u) && _f(t, i, r, u), er = !1;
    var c = t.memoizedState;
    i.state = c, Gi(t, r, i, l), s = t.memoizedState, a !== r || c !== s || Ft.current || er ? (typeof p == "function" && (Os(t, n, p, r), s = t.memoizedState), (a = er || Cf(t, n, a, r, c, s, u)) ? (f || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = u, r = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, _p(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : on(t.type, a), i.props = u, f = t.pendingProps, c = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = en(s) : (s = bt(n) ? Ar : mt.current, s = El(t, s));
    var h = n.getDerivedStateFromProps;
    (p = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== f || c !== s) && _f(t, i, r, s), er = !1, c = t.memoizedState, i.state = c, Gi(t, r, i, l);
    var g = t.memoizedState;
    a !== f || c !== g || Ft.current || er ? (typeof h == "function" && (Os(t, n, h, r), g = t.memoizedState), (u = er || Cf(t, n, u, r, c, g, s) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, g, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, g, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = g), i.props = r, i.state = g, i.context = s, r = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && c === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ws(e, t, n, r, o, l);
}
function Ws(e, t, n, r, l, o) {
  Zp(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && gf(t, n, !1), Hn(e, t, o);
  r = t.stateNode, yv.current = t;
  var a = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Cl(t, e.child, null, o), t.child = Cl(t, null, a, o)) : wt(e, t, a, o), t.memoizedState = r.state, l && gf(t, n, !0), t.child;
}
function qp(e) {
  var t = e.stateNode;
  t.pendingContext ? vf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && vf(e, t.context, !1), Wu(e, t.containerInfo);
}
function Lf(e, t, n, r, l) {
  return Tl(), Ru(l), t.flags |= 256, wt(e, t, n, r), t.child;
}
var Us = { dehydrated: null, treeContext: null, retryLane: 0 };
function $s(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function eh(e, t, n) {
  var r = t.pendingProps, l = De.current, o = !1, i = (t.flags & 128) !== 0, a;
  if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Te(De, l & 1), e === null)
    return Rs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = xa(i, r, 0, null), e = Dr(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = $s(n), t.memoizedState = Us, e) : Ju(t, i));
  if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return xv(e, t, i, r, a, l, n);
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
function ai(e, t, n, r) {
  return r !== null && Ru(r), Cl(t, e.child, null, n), e = Ju(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function xv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = es(Error(z(422))), ai(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = xa({ mode: "visible", children: r.children }, l, 0, null), o = Dr(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Cl(t, e.child, null, i), t.child.memoizedState = $s(i), t.memoizedState = Us, o);
  if (!(t.mode & 1)) return ai(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
    return r = a, o = Error(z(419)), r = es(o, r, void 0), ai(e, t, i, r);
  }
  if (a = (i & e.childLanes) !== 0, Pt || a) {
    if (r = nt, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, jn(e, l), cn(r, e, l, -1));
    }
    return rc(), r = es(Error(z(421))), ai(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Nv.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Ot = cr(l.nextSibling), jt = t, be = !0, sn = null, e !== null && (Gt[Xt++] = Mn, Gt[Xt++] = In, Gt[Xt++] = Or, Mn = e.id, In = e.overflow, Or = t), t = Ju(t, r.children), t.flags |= 4096, t);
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
  if (wt(e, t, r.children, n), r = De.current, r & 2) r = r & 1 | 2, t.flags |= 128;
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
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Xi(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ts(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Xi(e) === null) {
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
function Ti(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Hn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Hr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(z(153));
  if (t.child !== null) {
    for (e = t.child, n = hr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = hr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function wv(e, t, n) {
  switch (t.tag) {
    case 3:
      qp(t), Tl();
      break;
    case 5:
      Mp(t);
      break;
    case 1:
      bt(t.type) && Ui(t);
      break;
    case 4:
      Wu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Te(Qi, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Te(De, De.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? eh(e, t, n) : (Te(De, De.current & 1), e = Hn(e, t, n), e !== null ? e.sibling : null);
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
  return Hn(e, t, n);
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
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ki);
    }
    xs(n, r);
    var i;
    n = null;
    for (u in l) if (!r.hasOwnProperty(u) && l.hasOwnProperty(u) && l[u] != null) if (u === "style") {
      var a = l[u];
      for (i in a) a.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (co.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var s = r[u];
      if (a = l != null ? l[u] : void 0, r.hasOwnProperty(u) && s !== a && (s != null || a != null)) if (u === "style") if (a) {
        for (i in a) !a.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && a[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        u,
        n
      )), n = s;
      else u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, a = a ? a.__html : void 0, s != null && a !== s && (o = o || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (co.hasOwnProperty(u) ? (s != null && u === "onScroll" && Me("scroll", e), o || a === s || (o = [])) : (o = o || []).push(u, s));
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
function ft(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function kv(e, t, n) {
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
      return ft(t), null;
    case 1:
      return bt(t.type) && Wi(), ft(t), null;
    case 3:
      return r = t.stateNode, _l(), Ie(Ft), Ie(mt), $u(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (oi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, sn !== null && (eu(sn), sn = null))), Vs(e, t), ft(t), null;
    case 5:
      Uu(t);
      var l = Nr(Eo.current);
      if (n = t.type, e !== null && t.stateNode != null) rh(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(z(166));
          return ft(t), null;
        }
        if (e = Nr(kn.current), oi(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[gn] = t, r[ko] = o, e = (t.mode & 1) !== 0, n) {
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
            i === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && li(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && li(
              r.textContent,
              a,
              e
            ), l = ["children", "" + a]) : co.hasOwnProperty(i) && a != null && i === "onScroll" && Me("scroll", r);
          }
          switch (n) {
            case "input":
              Xo(r), Wc(r, o, !0);
              break;
            case "textarea":
              Xo(r), $c(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Ki);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Nd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[gn] = t, e[ko] = r, nh(e, t, !1, !1), t.stateNode = e;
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
              o === "style" ? Dd(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Ld(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && fo(e, s) : typeof s == "number" && fo(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (co.hasOwnProperty(o) ? s != null && o === "onScroll" && Me("scroll", e) : s != null && ku(e, o, s, i));
            }
            switch (n) {
              case "input":
                Xo(e), Wc(e, r, !1);
                break;
              case "textarea":
                Xo(e), $c(e);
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
                typeof l.onClick == "function" && (e.onclick = Ki);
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
      return ft(t), null;
    case 6:
      if (e && t.stateNode != null) lh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(z(166));
        if (n = Nr(Eo.current), Nr(kn.current), oi(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[gn] = t, (o = r.nodeValue !== n) && (e = jt, e !== null)) switch (e.tag) {
            case 3:
              li(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && li(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[gn] = t, t.stateNode = r;
      }
      return ft(t), null;
    case 13:
      if (Ie(De), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (be && Ot !== null && t.mode & 1 && !(t.flags & 128)) Sp(), Tl(), t.flags |= 98560, o = !1;
        else if (o = oi(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(z(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(z(317));
            o[gn] = t;
          } else Tl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ft(t), o = !1;
        } else sn !== null && (eu(sn), sn = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || De.current & 1 ? qe === 0 && (qe = 3) : rc())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
    case 4:
      return _l(), Vs(e, t), e === null && xo(t.stateNode.containerInfo), ft(t), null;
    case 10:
      return ju(t.type._context), ft(t), null;
    case 17:
      return bt(t.type) && Wi(), ft(t), null;
    case 19:
      if (Ie(De), o = t.memoizedState, o === null) return ft(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Wl(o, !1);
      else {
        if (qe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Xi(e), i !== null) {
            for (t.flags |= 128, Wl(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Te(De, De.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && $e() > Il && (t.flags |= 128, r = !0, Wl(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Xi(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Wl(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !be) return ft(t), null;
        } else 2 * $e() - o.renderingStartTime > Il && n !== 1073741824 && (t.flags |= 128, r = !0, Wl(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = $e(), t.sibling = null, n = De.current, Te(De, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
    case 22:
    case 23:
      return nc(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Dt & 1073741824 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(z(156, t.tag));
}
function Sv(e, t) {
  switch (Bu(t), t.tag) {
    case 1:
      return bt(t.type) && Wi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return _l(), Ie(Ft), Ie(mt), $u(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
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
var si = !1, pt = !1, Ev = typeof WeakSet == "function" ? WeakSet : Set, O = null;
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
function Tv(e, t) {
  if (Fs = Oi, e = up(), zu(e)) {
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
  for (bs = { focusedElem: e, selectionRange: n }, Oi = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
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
            var m = g.memoizedProps, w = g.memoizedState, v = t.stateNode, d = v.getSnapshotBeforeUpdate(t.elementType === t.type ? m : on(t.type, m), w);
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
          throw Error(z(163));
      }
    } catch (x) {
      Ke(t, t.return, x);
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
  t !== null && (e.alternate = null, oh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[gn], delete t[ko], delete t[zs], delete t[iv], delete t[av])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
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
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ki));
  else if (r !== 4 && (e = e.child, e !== null)) for (Gs(e, t, n), e = e.sibling; e !== null; ) Gs(e, t, n), e = e.sibling;
}
function Xs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Xs(e, t, n), e = e.sibling; e !== null; ) Xs(e, t, n), e = e.sibling;
}
var ot = null, an = !1;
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
      pt || fl(n, t);
    case 6:
      var r = ot, l = an;
      ot = null, Xn(e, t, n), ot = r, an = l, ot !== null && (an ? (e = ot, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ot.removeChild(n.stateNode));
      break;
    case 18:
      ot !== null && (an ? (e = ot, n = n.stateNode, e.nodeType === 8 ? Ya(e.parentNode, n) : e.nodeType === 1 && Ya(e, n), vo(e)) : Ya(ot, n.stateNode));
      break;
    case 4:
      r = ot, l = an, ot = n.stateNode.containerInfo, an = !0, Xn(e, t, n), ot = r, an = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!pt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Qs(n, t, i), l = l.next;
        } while (l !== r);
      }
      Xn(e, t, n);
      break;
    case 1:
      if (!pt && (fl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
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
      n.mode & 1 ? (pt = (r = pt) || n.memoizedState !== null, Xn(e, t, n), pt = r) : Xn(e, t, n);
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
    n === null && (n = e.stateNode = new Ev()), t.forEach(function(r) {
      var l = Lv.bind(null, e, r);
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
            ot = a.stateNode, an = !1;
            break e;
          case 3:
            ot = a.stateNode.containerInfo, an = !0;
            break e;
          case 4:
            ot = a.stateNode.containerInfo, an = !0;
            break e;
        }
        a = a.return;
      }
      if (ot === null) throw Error(z(160));
      ah(o, i, l), ot = null, an = !1;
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
          fo(l, "");
        } catch (m) {
          Ke(e, e.return, m);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, a = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          a === "input" && o.type === "radio" && o.name != null && Fd(l, o), ws(a, i);
          var u = ws(a, o);
          for (i = 0; i < s.length; i += 2) {
            var p = s[i], f = s[i + 1];
            p === "style" ? Dd(l, f) : p === "dangerouslySetInnerHTML" ? Ld(l, f) : p === "children" ? fo(l, f) : ku(l, p, f, u);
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
          l[ko] = o;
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
        vo(t.containerInfo);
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
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (pt = (u = pt) || p, ln(t, e), pt = u) : ln(t, e), hn(e), r & 8192) {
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
                  Of(f);
                  continue;
                }
            }
            h !== null ? (h.return = c, O = h) : Of(f);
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
          r.flags & 32 && (fo(l, ""), r.flags &= -33);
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
function Cv(e, t, n) {
  O = e, uh(e);
}
function uh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || si;
      if (!i) {
        var a = l.alternate, s = a !== null && a.memoizedState !== null || pt;
        a = si;
        var u = pt;
        if (si = i, (pt = s) && !u) for (O = l; O !== null; ) i = O, s = i.child, i.tag === 22 && i.memoizedState !== null ? jf(l) : s !== null ? (s.return = i, O = s) : jf(l);
        for (; o !== null; ) O = o, uh(o), o = o.sibling;
        O = l, si = a, pt = u;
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
            pt || ga(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !pt) if (n === null) r.componentDidMount();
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
                var p = u.memoizedState;
                if (p !== null) {
                  var f = p.dehydrated;
                  f !== null && vo(f);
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
        pt || t.flags & 512 && Ys(t);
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
var _v = Math.ceil, qi = Wn.ReactCurrentDispatcher, Zu = Wn.ReactCurrentOwner, qt = Wn.ReactCurrentBatchConfig, me = 0, nt = null, Xe = null, it = 0, Dt = 0, dl = xr(0), qe = 0, Mo = null, Hr = 0, ya = 0, qu = 0, io = null, Mt = null, ec = 0, Il = 1 / 0, Tn = null, ea = !1, Js = null, dr = null, ui = !1, or = null, ta = 0, ao = 0, Zs = null, Ci = -1, _i = 0;
function kt() {
  return me & 6 ? $e() : Ci !== -1 ? Ci : Ci = $e();
}
function pr(e) {
  return e.mode & 1 ? me & 2 && it !== 0 ? it & -it : uv.transition !== null ? (_i === 0 && (_i = Qd()), _i) : (e = ye, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ep(e.type)), e) : 1;
}
function cn(e, t, n, r) {
  if (50 < ao) throw ao = 0, Zs = null, Error(z(185));
  Ro(e, n, r), (!(me & 2) || e !== nt) && (e === nt && (!(me & 2) && (ya |= n), qe === 4 && rr(e, it)), Nt(e, r), n === 1 && me === 0 && !(t.mode & 1) && (Il = $e() + 500, ha && wr()));
}
function Nt(e, t) {
  var n = e.callbackNode;
  um(e, t);
  var r = Ai(e, e === nt ? it : 0);
  if (r === 0) n !== null && Yc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Yc(n), t === 1) e.tag === 0 ? sv(Hf.bind(null, e)) : xp(Hf.bind(null, e)), lv(function() {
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
          n = Ri;
          break;
        case 536870912:
          n = Vd;
          break;
        default:
          n = Ri;
      }
      n = gh(n, ch.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ch(e, t) {
  if (Ci = -1, _i = 0, me & 6) throw Error(z(327));
  var n = e.callbackNode;
  if (xl() && e.callbackNode !== n) return null;
  var r = Ai(e, e === nt ? it : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = na(e, r);
  else {
    t = r;
    var l = me;
    me |= 2;
    var o = dh();
    (nt !== e || it !== t) && (Tn = null, Il = $e() + 500, zr(e, t));
    do
      try {
        Pv();
        break;
      } catch (a) {
        fh(e, a);
      }
    while (!0);
    Ou(), qi.current = o, me = l, Xe !== null ? t = 0 : (nt = null, it = 0, t = qe);
  }
  if (t !== 0) {
    if (t === 2 && (l = Cs(e), l !== 0 && (r = l, t = qs(e, l))), t === 1) throw n = Mo, zr(e, 0), rr(e, r), Nt(e, $e()), n;
    if (t === 6) rr(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Mv(l) && (t = na(e, r), t === 2 && (o = Cs(e), o !== 0 && (r = o, t = qs(e, o))), t === 1)) throw n = Mo, zr(e, 0), rr(e, r), Nt(e, $e()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(z(345));
        case 2:
          Mr(e, Mt, Tn);
          break;
        case 3:
          if (rr(e, r), (r & 130023424) === r && (t = ec + 500 - $e(), 10 < t)) {
            if (Ai(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              kt(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Ls(Mr.bind(null, e, Mt, Tn), t);
            break;
          }
          Mr(e, Mt, Tn);
          break;
        case 4:
          if (rr(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - un(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = $e() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * _v(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ls(Mr.bind(null, e, Mt, Tn), r);
            break;
          }
          Mr(e, Mt, Tn);
          break;
        case 5:
          Mr(e, Mt, Tn);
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
  return e.current.memoizedState.isDehydrated && (zr(e, t).flags |= 256), e = na(e, t), e !== 2 && (t = Mt, Mt = n, t !== null && eu(t)), e;
}
function eu(e) {
  Mt === null ? Mt = e : Mt.push.apply(Mt, e);
}
function Mv(e) {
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
  var t = Ai(e, 0);
  if (!(t & 1)) return Nt(e, $e()), null;
  var n = na(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Cs(e);
    r !== 0 && (t = r, n = qs(e, r));
  }
  if (n === 1) throw n = Mo, zr(e, 0), rr(e, t), Nt(e, $e()), n;
  if (n === 6) throw Error(z(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Mr(e, Mt, Tn), Nt(e, $e()), null;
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
  if (n !== -1 && (e.timeoutHandle = -1, rv(n)), Xe !== null) for (n = Xe.return; n !== null; ) {
    var r = n;
    switch (Bu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Wi();
        break;
      case 3:
        _l(), Ie(Ft), Ie(mt), $u();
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
  if (nt = e, Xe = e = hr(e.current, null), it = Dt = t, qe = 0, Mo = null, qu = ya = Hr = 0, Mt = io = null, br !== null) {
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
function fh(e, t) {
  do {
    var n = Xe;
    try {
      if (Ou(), Si.current = Zi, Ji) {
        for (var r = Be.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Ji = !1;
      }
      if (jr = 0, tt = Ze = Be = null, lo = !1, To = 0, Zu.current = null, n === null || n.return === null) {
        qe = 1, Mo = t, Xe = null;
        break;
      }
      e: {
        var o = e, i = n.return, a = n, s = t;
        if (t = it, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, p = a, f = p.tag;
          if (!(p.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var c = p.alternate;
            c ? (p.updateQueue = c.updateQueue, p.memoizedState = c.memoizedState, p.lanes = c.lanes) : (p.updateQueue = null, p.memoizedState = null);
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
        } else if (be && a.mode & 1) {
          var w = If(i);
          if (w !== null) {
            !(w.flags & 65536) && (w.flags |= 256), Pf(w, i, a, o, t), Ru(Ml(s, a));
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
              var d = o.type, y = o.stateNode;
              if (!(o.flags & 128) && (typeof d.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (dr === null || !dr.has(y)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var x = Gp(o, a, t);
                kf(o, x);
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
  var e = qi.current;
  return qi.current = Zi, e === null ? Zi : e;
}
function rc() {
  (qe === 0 || qe === 3 || qe === 2) && (qe = 4), nt === null || !(Hr & 268435455) && !(ya & 268435455) || rr(nt, it);
}
function na(e, t) {
  var n = me;
  me |= 2;
  var r = dh();
  (nt !== e || it !== t) && (Tn = null, zr(e, t));
  do
    try {
      Iv();
      break;
    } catch (l) {
      fh(e, l);
    }
  while (!0);
  if (Ou(), me = n, qi.current = r, Xe !== null) throw Error(z(261));
  return nt = null, it = 0, qe;
}
function Iv() {
  for (; Xe !== null; ) ph(Xe);
}
function Pv() {
  for (; Xe !== null && !em(); ) ph(Xe);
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
      if (n = Sv(n, t), n !== null) {
        n.flags &= 32767, Xe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        qe = 6, Xe = null;
        return;
      }
    } else if (n = kv(n, t, Dt), n !== null) {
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
    qt.transition = null, ye = 1, Fv(e, t, n, r);
  } finally {
    qt.transition = l, ye = r;
  }
  return null;
}
function Fv(e, t, n, r) {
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
  if (cm(e, o), e === nt && (Xe = nt = null, it = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ui || (ui = !0, gh(Ri, function() {
    return xl(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = qt.transition, qt.transition = null;
    var i = ye;
    ye = 1;
    var a = me;
    me |= 4, Zu.current = null, Tv(e, n), sh(n, e), Xm(bs), Oi = !!Fs, bs = Fs = null, e.current = n, Cv(n), tm(), me = a, ye = i, qt.transition = o;
  } else e.current = n;
  if (ui && (ui = !1, or = e, ta = l), o = e.pendingLanes, o === 0 && (dr = null), lm(n.stateNode), Nt(e, $e()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (ea) throw ea = !1, e = Js, Js = null, e;
  return ta & 1 && e.tag !== 0 && xl(), o = e.pendingLanes, o & 1 ? e === Zs ? ao++ : (ao = 0, Zs = e) : ao = 0, wr(), null;
}
function xl() {
  if (or !== null) {
    var e = Yd(ta), t = qt.transition, n = ye;
    try {
      if (qt.transition = null, ye = 16 > e ? 16 : e, or === null) var r = !1;
      else {
        if (e = or, or = null, ta = 0, me & 6) throw Error(z(331));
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
                    if (oh(p), p === u) {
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
                    var w = m.sibling;
                    m.sibling = null, m = w;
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
                  ga(9, a);
              }
            } catch (C) {
              Ke(a, a.return, C);
            }
            if (a === i) {
              O = null;
              break e;
            }
            var x = a.sibling;
            if (x !== null) {
              x.return = a.return, O = x;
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
  t = Ml(n, t), t = Yp(e, t, 1), e = fr(e, t, 1), t = kt(), e !== null && (Ro(e, 1, t), Nt(e, t));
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
        e = Ml(n, e), e = Gp(t, e, 1), t = fr(t, e, 1), e = kt(), t !== null && (Ro(t, 1, e), Nt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function bv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = kt(), e.pingedLanes |= e.suspendedLanes & n, nt === e && (it & n) === n && (qe === 4 || qe === 3 && (it & 130023424) === it && 500 > $e() - ec ? zr(e, 0) : qu |= n), Nt(e, t);
}
function mh(e, t) {
  t === 0 && (e.mode & 1 ? (t = qo, qo <<= 1, !(qo & 130023424) && (qo = 4194304)) : t = 1);
  var n = kt();
  e = jn(e, t), e !== null && (Ro(e, t, n), Nt(e, n));
}
function Nv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), mh(e, n);
}
function Lv(e, t) {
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
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ft.current) Pt = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pt = !1, wv(e, t, n);
    Pt = !!(e.flags & 131072);
  }
  else Pt = !1, be && t.flags & 1048576 && wp(t, Vi, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Ti(e, t), e = t.pendingProps;
      var l = El(t, mt.current);
      yl(t, n), l = Qu(null, t, r, e, l, n);
      var o = Yu();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, bt(r) ? (o = !0, Ui(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ku(t), l.updater = va, t.stateNode = l, l._reactInternals = t, js(t, r, e, n), t = Ws(null, t, r, !0, o, n)) : (t.tag = 0, be && o && Du(t), wt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Ti(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Dv(r), e = on(r, e), l) {
          case 0:
            t = Ks(null, t, r, e, n);
            break e;
          case 1:
            t = Nf(null, t, r, e, n);
            break e;
          case 11:
            t = Ff(null, t, r, e, n);
            break e;
          case 14:
            t = bf(null, t, r, on(r.type, e), n);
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
        r = t.pendingProps, o = t.memoizedState, l = o.element, _p(e, t), Gi(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Ml(Error(z(423)), t), t = Lf(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Ml(Error(z(424)), t), t = Lf(e, t, r, n, l);
          break e;
        } else for (Ot = cr(t.stateNode.containerInfo.firstChild), jt = t, be = !0, sn = null, n = Tp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Tl(), r === l) {
            t = Hn(e, t, n);
            break e;
          }
          wt(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Mp(t), e === null && Rs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Ns(r, l) ? i = null : o !== null && Ns(r, o) && (t.flags |= 32), Zp(e, t), wt(e, t, i, n), t.child;
    case 6:
      return e === null && Rs(t), null;
    case 13:
      return eh(e, t, n);
    case 4:
      return Wu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Cl(t, null, r, n) : wt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), Ff(e, t, r, l, n);
    case 7:
      return wt(e, t, t.pendingProps, n), t.child;
    case 8:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Te(Qi, r._currentValue), r._currentValue = i, o !== null) if (fn(o.value, i)) {
          if (o.children === l.children && !Ft.current) {
            t = Hn(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var a = o.dependencies;
          if (a !== null) {
            i = o.child;
            for (var s = a.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = Nn(-1, n & -n), s.tag = 2;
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
        wt(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, yl(t, n), l = en(l), r = r(l), t.flags |= 1, wt(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = on(r, t.pendingProps), l = on(r.type, l), bf(e, t, r, l, n);
    case 15:
      return Xp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : on(r, l), Ti(e, t), t.tag = 1, bt(r) ? (e = !0, Ui(t)) : e = !1, yl(t, n), Qp(t, r, l), js(t, r, l, n), Ws(null, t, r, !0, e, n);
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
function zv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Jt(e, t, n, r) {
  return new zv(e, t, n, r);
}
function lc(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Dv(e) {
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
function Mi(e, t, n, r, l, o) {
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
function Bv(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ra(0), this.expirationTimes = Ra(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ra(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function oc(e, t, n, r, l, o, i, a, s) {
  return e = new Bv(e, t, n, a, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Jt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ku(o), e;
}
function Rv(e, t, n) {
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
          if (bt(t.type)) {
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
    if (bt(n)) return yp(e, n, t);
  }
  return t;
}
function xh(e, t, n, r, l, o, i, a, s) {
  return e = oc(n, r, !0, e, l, o, i, a, s), e.context = yh(null), n = e.current, r = kt(), l = pr(n), o = Nn(r, l), o.callback = t ?? null, fr(n, o, l), e.current.lanes = l, Ro(e, l, r), Nt(e, r), e;
}
function wa(e, t, n, r) {
  var l = t.current, o = kt(), i = pr(l);
  return n = yh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Nn(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = fr(l, t, i), e !== null && (cn(e, l, i, o), ki(e, l, i)), i;
}
function ra(e) {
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
function Av() {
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
    }), t[On] = null;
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
function Ov(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = ra(i);
        o.call(u);
      };
    }
    var i = xh(t, r, e, 0, null, !1, !1, "", Uf);
    return e._reactRootContainer = i, e[On] = i.current, xo(e.nodeType === 8 ? e.parentNode : e), Kr(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function() {
      var u = ra(s);
      a.call(u);
    };
  }
  var s = oc(e, 0, !1, null, null, !1, !1, "", Uf);
  return e._reactRootContainer = s, e[On] = s.current, xo(e.nodeType === 8 ? e.parentNode : e), Kr(function() {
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
        var s = ra(i);
        a.call(s);
      };
    }
    wa(t, i, e, l);
  } else i = Ov(n, t, e, l, r);
  return ra(i);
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
        var r = jn(e, 1);
        if (r !== null) {
          var l = kt();
          cn(r, e, 1, l);
        }
      }), ic(e, 1);
  }
};
Iu = function(e) {
  if (e.tag === 13) {
    var t = jn(e, 134217728);
    if (t !== null) {
      var n = kt();
      cn(t, e, 134217728, n);
    }
    ic(e, 134217728);
  }
};
Xd = function(e) {
  if (e.tag === 13) {
    var t = pr(e), n = jn(e, t);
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
      bd(e, n);
      break;
    case "select":
      t = n.value, t != null && hl(e, !!n.multiple, t, !1);
  }
};
Ad = tc;
Od = Kr;
var jv = { usingClientEntryPoint: !1, Events: [Oo, il, pa, Bd, Rd, tc] }, Ul = { findFiberByHostInstance: Fr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Hv = { bundleType: Ul.bundleType, version: Ul.version, rendererPackageName: Ul.rendererPackageName, rendererConfig: Ul.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Wn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Kd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Ul.findFiberByHostInstance || Av, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ci = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ci.isDisabled && ci.supportsFiber) try {
    ua = ci.inject(Hv), wn = ci;
  } catch {
  }
}
Ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jv;
Ut.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!sc(t)) throw Error(z(200));
  return Rv(e, t, null, n);
};
Ut.createRoot = function(e, t) {
  if (!sc(e)) throw Error(z(299));
  var n = !1, r = "", l = wh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = oc(e, 1, !1, null, null, n, !1, r, l), e[On] = t.current, xo(e.nodeType === 8 ? e.parentNode : e), new ac(t);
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
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = xh(t, null, e, 1, n ?? null, l, !1, o, i), e[On] = t.current, xo(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
      e._reactRootContainer = null, e[On] = null;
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
var Kv = kd.exports, Sh, $f = Kv;
Sh = $f.createRoot, $f.hydrateRoot;
var Ta = "https://qt.gtimg.cn/q=", ls = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Wv = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", Ho = "b2884a393a59ad64002292a3e90d46a5", Eh = {}, te = {}, Br = localStorage.getItem("show5dVolume") !== "false", uc = "priceAlerts";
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
  Fc();
}
function Uv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: $n(),
    groups: Ln,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: Qr()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
  n.href = URL.createObjectURL(t), n.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", n.click(), setTimeout(function() {
    URL.revokeObjectURL(n.href);
  }, 1e3);
  var r = document.getElementById("backupStatus");
  r && (r.textContent = "已导出 " + e.list.length + " 只自选股", r.style.color = "#12b76a");
}
function $v(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        Io = l.list.slice(), Array.isArray(l.groups) && (Ln = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(uc, JSON.stringify(l.alerts)), Pe = null, localStorage.removeItem("wlCurrentGroup");
        var o = Gr(["watchlistSet"]);
        o && Promise.resolve(o.call(gr.api, {
          symbols: Io.map(function(i) {
            return { symbol: i };
          }),
          groups: Ln.map(function(i, a) {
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
var Vv = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Yr(e) {
  return e ? Vv.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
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
function Sn(e, t) {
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
var Qv = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], Io = Qv.slice(), Ll = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function $n() {
  return Io;
}
function Yv(e) {
  Io = e.slice();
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
function Ko(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var a = l.startsWith("us"), s = l.startsWith("hk") || l.startsWith("r_hk") || !a && i.length === 5, u = a ? i.split(".")[0] + ".US" : i + (s ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        a && (Eh[u] = i);
        var p = +o[3] || 0, f = +o[4] || 0, c = p > 0 && f > 0 ? +(p - f).toFixed(3) : +o[31] || 0, h = p > 0 && f > 0 ? +((p - f) / f * 100).toFixed(2) : +o[32] || 0, g = parseFloat(o[45]) || 0, m = parseFloat(o[44]) || 0;
        g === 0 && (g = m);
        var w = +o[37] || 0, v = s || a ? w / 1e4 : w, d = +o[38] || 0, y = m || g;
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
    }).then(Ko);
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
function Gv(e) {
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
function Wo(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= Vf.length) {
      r(null);
      return;
    }
    var i = Vf[l++], a = !1, s = null, u = document.createElement("script");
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
function mc(e, t) {
  var n = te[e];
  if (n && n.prices && n.prices.length > 0 && n.priceTs && (!Lt(e) || Date.now() - n.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(n);
  if (e === "N225" || e === "KS11") {
    let s = function(f) {
      if (!f || !f.data || !f.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var c = f.data.trends, h = [], g = [], m = [], w = [], v = +f.data.preClose || 0, d = 0; d < c.length; d++) {
        var y = c[d].split(","), x = (y[0].split(" ")[1] || "").replace(":", "");
        w.push(x), h.push(parseFloat(y[2]) || 0), g.push(parseFloat(y[6]) || 0), m.push(parseFloat(y[5]) || 0);
      }
      var C = { prices: h, amounts: g, cumVols: m, rawTimes: w, last_close: v, turnover_pct: 0 };
      return te[e] = Object.assign({}, C, { priceTs: Date.now() }), C;
    }, u = function() {
      var f = "/api/qt/stock/trends2/get?secid=" + r + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + Ho;
      return new Promise(function(c) {
        Wo(f, "cb_idx_trends_" + Date.now(), 4e3, function(h) {
          c(s(h));
        });
      });
    }, p = function() {
      var f = Vn();
      return fetch(f + "/em/trends?secid=" + r + "&ndays=1", { cache: "no-cache" }).then(function(c) {
        return c.json();
      }).then(function(c) {
        return c && c.data && c.data.trends && c.data.trends.length ? s({ data: c.data }) : Xv(r).then(function(h) {
          if (h && h.rows && h.rows.length >= 2) {
            var g = [], m = [];
            return h.rows.forEach(function(w) {
              var v = ("0" + new Date(w.t * 1e3).getUTCHours()).slice(-2) + ("0" + new Date(w.t * 1e3).getUTCMinutes()).slice(-2);
              m.push(v), g.push(w.price);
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
      for (var c = f && f.code === 0 && f.data ? f.data[l] || {} : {}, h = (c.data || {}).data || [], g = [], m = [], w = [], v = [], d = 0, y = 0; y < h.length; y++) {
        var x = h[y].split(" ");
        if (!(x.length < 4)) {
          v.push(x[0]), g.push(+x[1]);
          var C = +x[2] || 0, S = +x[3] || 0;
          w.push(C), m.push(Math.max(0, S - d)), d = S;
        }
      }
      if (g.length) {
        var T = (c.qt || {})[l] || [], _ = { prices: g, amounts: m, cumVols: w, rawTimes: v, last_close: T.length > 4 && +T[4] || 0, turnover_pct: 0 };
        return te[e] = Object.assign({}, _, { priceTs: Date.now() }), _;
      }
      return p();
    }).catch(function() {
      return p();
    });
  }
  var o = zl(e, !1);
  if (Zl[e] && Date.now() < Zl[e]) return Promise.resolve(i());
  function i() {
    return Zl[e] > Date.now() || (Zl[e] = Date.now() + 6e4), { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function a(s) {
    return te[e] || (te[e] = {}), Object.assign(te[e], s, { priceTs: Date.now() }), s;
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
function _h(e, t) {
  if (!Lt(e) && te[e] && te[e].day5Trends) {
    t(te[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = zl(e, !1);
  fetch(Wv + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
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
      for (var c = f.itemObj || {}, h = c.data || [], g = f.dateKey, m = g.length >= 8 ? g.substring(0, 4) + "-" + g.substring(4, 6) + "-" + g.substring(6, 8) : g, w = 0, v = 0, d = 0; d < h.length; d++) {
        var y = h[d].split(" ");
        if (!(y.length < 2)) {
          var x = y[0].replace(/[^\d]/g, "");
          if (x.length < 4 && (x = ("0000" + x).slice(-4)), !(!n && !r && x > "1500") && !(r && x > "1600") && !(x < "0930")) {
            var C = m + " " + x.substring(0, 2) + ":" + x.substring(2, 4), S = parseFloat(y[1]) || 0, T = parseFloat(y[2]) || 0, _ = d === 0 ? T : Math.max(0, T - w);
            w = T;
            var b = 0;
            if (y.length >= 4 && parseFloat(y[3]) > 0) {
              var I = parseFloat(y[3]);
              b = d === 0 ? I : Math.max(0, I - v), v = I;
            } else
              b = _ * (n ? 1 : 100) * S;
            u.push(C + "," + S + "," + S + "," + S + "," + S + "," + _ + "," + b + "," + S);
          }
        }
      }
    }), !u.length) throw new Error("trends empty");
    var p = { trends: u };
    te[e] || (te[e] = {}), te[e].day5Trends = p, Sn("trends5d_" + e, p), t(p);
  }).catch(function() {
    if (r) {
      t(te[e] && te[e].day5Trends || null);
      return;
    }
    Mh(e, t);
  });
}
function Mh(e, t) {
  var n = _a("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", a = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, s = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = Vn(), p = "/api/qt/stock/trends2/get?secid=" + a + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + Ho;
  fetch(u + "/em/trends?secid=" + a + "&ndays=5", { cache: "no-cache" }).then(function(f) {
    return f.json();
  }).then(function(f) {
    if (!f || !f.data || !f.data.trends) throw new Error("proxy empty");
    te[e] || (te[e] = {}), te[e].day5Trends = f.data, Sn("trends5d_" + e, f.data), t(f.data);
  }).catch(function() {
    Wo(p, s, 9e3, function(f) {
      if (!f || !f.data || !f.data.trends) {
        t(n || null);
        return;
      }
      te[e] || (te[e] = {}), te[e].day5Trends = f.data, Sn("trends5d_" + e, f.data), t(f.data);
    });
  });
}
var et = "", Ih = "em";
function vc(e, t) {
  if (kr(e)) {
    t([]);
    return;
  }
  var n = Date.now();
  if (te[e] && te[e].fundFlow && te[e].fundFlow.length > 0) {
    var r = te[e].fundFlow;
    if (r[0] && r[0].super === void 0 && r[0].sup !== void 0) {
      for (var l = 0; l < r.length; l++)
        r[l].super = r[l].sup, delete r[l].sup;
      try {
        Sn("fflow_" + e, r);
      } catch {
      }
    }
  }
  if (!Lt(e) && te[e] && te[e].fundFlow && te[e].fundFlow.length > 0) {
    et = "", t(te[e].fundFlow);
    return;
  }
  if (te[e] && te[e].fundFlow && te[e].flowTs && n - te[e].flowTs < 1e4) {
    t(te[e].fundFlow);
    return;
  }
  Ph(e, t);
}
function Ph(e, t) {
  var n = _a("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Ho, p = Vn();
  fetch(p + "/em/fflow?secid=" + a + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(f) {
    return f.json().then(function(c) {
      return { ok: f.ok, d: c };
    });
  }).then(function(f) {
    var c = f.d && f.d.rows || [];
    if (!c.length) {
      fetch(p + "/tdx/fflow/intraday?secid=" + a, { cache: "no-cache" }).then(function(v) {
        return v.ok ? v.json() : null;
      }).then(function(v) {
        var d = v && v.rows || [];
        if (d.length < 2) {
          et = et || "东财数据不可用", t(n && n.length > 0 ? n : []);
          return;
        }
        Ih = "tdx";
        for (var y = [], x = 0; x < d.length; x++) {
          var C = String(d[x].date || ""), S = C.split(" ")[1] || C;
          y.push({
            time: S.replace(":", ""),
            timeFull: S,
            mIdx: uo(S, "cn"),
            main: parseFloat(d[x].main) || 0,
            small: parseFloat(d[x].small) || 0,
            mid: parseFloat(d[x].medium) || 0,
            large: parseFloat(d[x].large) || 0,
            super: parseFloat(d[x].super) || 0,
            approx: !0
          });
        }
        et = "", te[e] || (te[e] = {}), te[e].fundFlow = y, te[e].flowTs = Date.now(), Sn("fflow_" + e, y), t(y);
      }).catch(function() {
        et = et || "东财数据不可用", t(n && n.length > 0 ? n : []);
      });
      return;
    }
    for (var h = [], g = 0; g < c.length; g++) {
      var m = String(c[g].date || ""), w = m.split(" ")[1] || m;
      h.push({
        time: w.replace(":", ""),
        timeFull: w,
        mIdx: uo(w, "cn"),
        main: parseFloat(c[g].main) || 0,
        small: parseFloat(c[g].small) || 0,
        mid: parseFloat(c[g].medium) || 0,
        large: parseFloat(c[g].large) || 0,
        super: parseFloat(c[g].super) || 0
      });
    }
    et = "", te[e] || (te[e] = {}), te[e].fundFlow = h, te[e].flowTs = Date.now(), Sn("fflow_" + e, h), t(h);
  }).catch(function() {
    Wo(u, s, 4e3, function(f) {
      if (!f || !f.data || !f.data.klines || !f.data.klines.length) {
        et = et || "东财数据不可用", t(n && n.length > 0 ? n : []);
        return;
      }
      et = "";
      for (var c = [], h = f.data.klines, g = 0; g < h.length; g++) {
        var m = h[g].split(",");
        if (!(m.length < 6)) {
          var w = m[0].split(" ")[1] || m[0];
          c.push({
            time: w.replace(":", ""),
            timeFull: w,
            mIdx: uo(w, "cn"),
            main: parseFloat(m[1]) || 0,
            small: parseFloat(m[2]) || 0,
            mid: parseFloat(m[3]) || 0,
            large: parseFloat(m[4]) || 0,
            super: parseFloat(m[5]) || 0
          });
        }
      }
      te[e] || (te[e] = {}), te[e].fundFlow = c, te[e].flowTs = Date.now(), Sn("fflow_" + e, c), t(c);
    });
  });
}
function Fh(e, t) {
  if (kr(e)) {
    t(null);
    return;
  }
  bh(e, t);
}
function bh(e, t) {
  var n = _a("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Ho, p = Vn();
  fetch(p + "/em/fflow?secid=" + a + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(f) {
    return f.json().then(function(c) {
      return { ok: f.ok, d: c };
    });
  }).then(function(f) {
    var c = f.d && f.d.rows || [];
    if (!c.length) {
      fetch(p + "/tdx/fflow/daily?secid=" + a + "&days=20", { cache: "no-cache" }).then(function(v) {
        return v.ok ? v.json() : null;
      }).then(function(v) {
        var d = v && v.rows || [];
        if (!d.length) {
          t(n || null);
          return;
        }
        for (var y = {}, x = 0; x < d.length; x++) {
          var C = String(d[x].date || "").trim();
          if (C) {
            var S = {
              main: parseFloat(d[x].main) || 0,
              small: parseFloat(d[x].small) || 0,
              mid: parseFloat(d[x].medium) || 0,
              large: parseFloat(d[x].large) || 0,
              super: parseFloat(d[x].super) || 0,
              approx: !0
            };
            y[C] = S, y[C.replace(/-/g, "")] = S;
          }
        }
        t(y);
      }).catch(function() {
        t(n || null);
      });
      return;
    }
    for (var h = {}, g = 0; g < c.length; g++) {
      var m = String(c[g].date || "").trim();
      if (m) {
        var w = {
          main: parseFloat(c[g].main) || 0,
          small: parseFloat(c[g].small) || 0,
          mid: parseFloat(c[g].medium) || 0,
          large: parseFloat(c[g].large) || 0,
          super: parseFloat(c[g].super) || 0
        };
        h[m] = w, h[m.replace(/-/g, "")] = w;
      }
    }
    Sn("dfflow_" + e, h), t(h);
  }).catch(function() {
    Wo(u, s, 4e3, function(f) {
      if (!f || !f.data || !f.data.klines || !f.data.klines.length) {
        t(n || null);
        return;
      }
      for (var c = {}, h = 0; h < f.data.klines.length; h++) {
        var g = f.data.klines[h].split(",");
        if (!(g.length < 6)) {
          var m = g[0].trim(), w = {
            main: parseFloat(g[1]) || 0,
            small: parseFloat(g[2]) || 0,
            mid: parseFloat(g[3]) || 0,
            large: parseFloat(g[4]) || 0,
            super: parseFloat(g[5]) || 0
          };
          c[m] = w, c[m.replace(/-/g, "")] = w;
        }
      }
      Sn("dfflow_" + e, c), t(c);
    });
  });
}
function Nh(e, t, n) {
  return gc(e, t, n || "1");
}
function gc(e, t, n) {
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
        function w() {
          if (h) return !0;
          h = !0, clearTimeout(g);
          var v = document.getElementById(r);
          return v && v.remove(), delete window[r], !1;
        }
        g = setTimeout(function() {
          w() || f();
        }, 5e3), window[r] = function(v) {
          if (!w()) {
            var d = l(v);
            o(d) ? (a(d), w()) : (d.length && (!p || d.length > p.length) && (p = d), f());
          }
        }, m.onerror = function() {
          w() || f();
        }, m.src = c + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + n + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + Ho + "&cb=" + r + "&_=" + Date.now(), Cr(m);
      }
      f();
    });
  });
}
function Xv(e) {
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
function Uo(e, t) {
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
        var w = +m[1], v = +m[2], d = +m[3], y = +m[4], x = +m[5] || 0, C = (w + v + d + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : x * C;
        return { date: m[0], open: w, close: v, high: d, low: y, vol: x, amt: T };
      });
    }).catch(function() {
      return [];
    }) : fetch(Ta + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.text();
    }).then(function(c) {
      return Ko(c), Uo(e, t);
    }).catch(function() {
      return [];
    });
  }
  function a() {
    var c = e === "N225" || e === "KS11", h = c ? "100." + e : r ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = o ? Nh(h, "101").then(function(m) {
      return m && m.length ? m : yc(h);
    }) : gc(h, "101", "1");
    return c ? g.then(function(m) {
      var w = Vn();
      return fetch(w + "/yahoo/kline?symbol=" + encodeURIComponent(e === "N225" ? "^N225" : "^KS11") + "&range=5y", { cache: "no-cache" }).then(function(v) {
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
      var w = +m[1], v = +m[2], d = +m[3], y = +m[4], x = +m[5] || 0, C = (w + v + d + y) / 4, S = +m[6], T = S && !isNaN(S) && S > 0 ? S : x * (r ? 1 : 100) * C;
      return { date: m[0], open: w, close: v, high: d, low: y, vol: x, amt: T };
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
      var w = s(m);
      return w.length >= 250 ? w : w.length ? a().then(function(v) {
        return v && v.length > w.length ? v : w;
      }) : f();
    }).catch(function() {
      return g && clearTimeout(g), f();
    });
  }
  return f();
}
var Qf = {};
function Lh(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = lu[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = Qf[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : Uo(t._fc).then(function(i) {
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
        for (var g = (/* @__PURE__ */ new Date()).getFullYear().toString(), m = null, w = a - 1; w >= 0; w--)
          if (i[w].date && !i[w].date.startsWith(g)) {
            m = i[w];
            break;
          }
        m && m.close > 0 && (t.ytd_change = +((s - m.close) / m.close * 100).toFixed(2));
      }
    }).catch(function() {
    });
  }));
}
var xe = [], Po = "change_pct", Pn = !0, Rr = [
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
function Jv() {
  Pn = !Pn, document.getElementById("sortDirBtn").textContent = Pn ? "↓ 降序" : "↑ 升序", dn();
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
function Zv(e) {
  Kn[e] = !Kn[e], xc(), dn();
}
function qv(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", la);
    }, 0) : document.removeEventListener("click", la);
  }
}
function la() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", la);
}
function zh(e, t) {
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
function Dh(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function Bh() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return xe.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var a = t[Po] || 0, s = n[Po] || 0;
    return Pn ? s - a : a - s;
  });
}
function Rh() {
  var e = ["140px", "120px"];
  return Rr.forEach(function(t) {
    Kn[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function dn() {
  $o();
  var e = Rh(), t = Bh(), n = Pe ? Er(Pe) : null;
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
      var a = i.k === Po ? '<span class="smark">' + (Pn ? "▼" : "▲") + "</span>" : "";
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
        var p = i[u.k], f = u.k === "change_5d", c = "col-cell " + (u.c || "") + " " + Dh(u.k, p) + (f ? " col-5d-btn" : "");
        r += '<div class="' + c + '"' + (f ? ` onclick="open5DayModal('` + a + "','" + (i.name || i.symbol) + `')"` : "") + ">" + zh(p, u.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + a + `',event)" style="cursor:pointer;color:` + (s ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + a + "','" + zn(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var a = document.getElementById("sp_" + i.symbol);
    a && jh(i._fc, a);
  }), t.forEach(function(i) {
    var a = document.getElementById("kt_" + i.symbol);
    a && Sc(i._fc, a);
  });
}
function eg(e) {
  e !== "kthumb" && (Po === e ? Pn = !Pn : (Po = e, Pn = !0), document.getElementById("sortDirBtn").textContent = Pn ? "↓ 降序" : "↑ 升序", dn());
}
var Ln = [], ru = {}, Pe = localStorage.getItem("wlCurrentGroup") || null;
Er(Pe) || (Pe = null);
function tg() {
  return Ln;
}
function ng() {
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
function zn(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Er(e) {
  if (e == null) return null;
  for (var t = 0; t < Ln.length; t++)
    if (Ln[t].name === e) return Ln[t];
  return null;
}
function $o() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = $n(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (Pe === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    Ln.forEach(function(l) {
      r += '<span class="group-chip' + (Pe === l.name ? " on" : "") + `" onclick="selectGroup('` + zn(l.name) + `')">` + It(l.name) + " (" + n(l) + ")" + (Pe === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, kc();
  }
}
function kc() {
  var e = document.getElementById("tableWrap");
  if (e && Fe && !Qo()) {
    var t = Fe.getBoundingClientRect(), n = window.innerHeight;
    try {
      for (var r = Fe.parentElement; r && r !== document.documentElement; ) {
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
    var i = t.width && Fe.clientWidth ? t.width / Fe.clientWidth : 1;
    (!isFinite(i) || i <= 0) && (i = 1);
    var a = (n - t.top) / i - 2;
    a > 0 && Math.abs(Fe.clientHeight - a) > 2 && (Fe.style.minHeight = Math.ceil(a) + "px");
    var s = Math.max(200, Math.ceil((n - e.getBoundingClientRect().top) / i) - 2), u = parseFloat(e.style.height) || 0;
    Math.abs(u - s) > 1 && (e.style.height = s + "px");
  }
}
function Ah(e) {
  Pe = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), $o(), dn();
}
function rg() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Er(e)) {
      alert("分组「" + e + "」已存在"), Ah(e);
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
function lg() {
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
function og() {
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
function ig() {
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
      i.target === l && oa();
    };
  }
}
function oa() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function ag(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), Oh();
}
function Oh() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function sg() {
  var e = Er(Pe);
  if (!e) {
    oa();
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
  }), oa(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(gr.api, n, l) : t.call(gr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return Xr();
  });
}
$o();
var Zl = {};
function jh(e, t) {
  mc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && Hh(t, n.prices, n.last_close);
  }).catch(function() {
    Zl[e] = Date.now() + 6e4;
  });
}
function Hh(e, t, n) {
  for (var r = Un(e), l = r.ctx, o = r.w, i = r.h, a = 1 / 0, s = -1 / 0, u = 0; u < t.length; u++)
    t[u] < a && (a = t[u]), t[u] > s && (s = t[u]);
  a === s && (a -= 0.01, s += 0.01);
  var p = t[t.length - 1], f = n > 0 ? n : t[0], c = p >= f ? "#f04438" : "#12b76a";
  l.beginPath(), l.strokeStyle = c, l.lineWidth = 1;
  for (var h = 2, g = (o - h * 2) / (t.length - 1), u = 0; u < t.length; u++) {
    var m = h + u * g, w = i - h - (t[u] - a) / (s - a) * (i - h * 2);
    u === 0 ? l.moveTo(m, w) : l.lineTo(m, w);
  }
  l.stroke();
  var v = h + (t.length - 1) * g, d = i - h - (p - a) / (s - a) * (i - h * 2);
  l.fillStyle = c, l.beginPath(), l.arc(v, d, 2, 0, Math.PI * 2), l.fill();
}
var lu = {}, lt = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, fi = {};
function ug(e) {
  lt.list.push(e), ou();
}
function ou() {
  for (; lt.active < lt.max && lt.list.length; ) {
    var e = Date.now();
    if (e < lt.pauseUntil) {
      setTimeout(ou, lt.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, lt.last + lt.gap - e), n = lt.list.shift();
    lt.active++, lt.last = e + t, setTimeout(function() {
      n(function(r) {
        lt.active--, r === !1 ? lt.fails++ : lt.fails = 0, lt.fails >= 3 && (lt.pauseUntil = Date.now() + 45e3, lt.fails = 0), ou();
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
  fi[e] || (fi[e] = 1, ug(function(l) {
    Uo(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete fi[e];
      var a = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(a) || !i)) {
        var s = o.slice(-60);
        lu[e] = { ts: Date.now(), bars: s }, iu(a, s);
      }
    }).catch(function() {
      l(!1), delete fi[e];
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
  for (var u = l / t.length, p = Math.max(1, u * 0.55), s = 0; s < t.length; s++) {
    var f = t[s], c = f.close >= f.open, h = u * s + u / 2, g = o - 1 - (f.high - i) / (a - i) * (o - 2), m = o - 1 - (f.low - i) / (a - i) * (o - 2), w = o - 1 - (f.open - i) / (a - i) * (o - 2), v = o - 1 - (f.close - i) / (a - i) * (o - 2), d = c ? "#f04438" : "#12b76a";
    r.strokeStyle = d, r.lineWidth = 1, r.beginPath(), r.moveTo(h, g), r.lineTo(h, m), r.stroke(), r.fillStyle = d, r.fillRect(h - p / 2, Math.min(w, v), p, Math.max(1, Math.abs(v - w)));
  }
}
var Ht = [], Kt = [], dt = [], Ec = [], he = [], Wr = 0, Zn = 0, Ee = "", Bt = null, Ue = -1, pe = [], yt = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function Dn(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function Kh(e) {
  yt[e] = !yt[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = yt[e] ? "1" : "0.35", t.style.textDecoration = yt[e] ? "none" : "line-through"), pn(Ht, Kt, Ue);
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
    u && (u.textContent = Dn(s), u.style.color = s >= 0 ? "#f04438" : "#12b76a");
  }
  i("val_main", t.main), i("val_super", t.super), i("val_large", t.large), i("val_mid", t.mid), i("val_small", t.small);
}
function uo(e, t) {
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
  if (!Qo()) {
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
        Ht = a.prices, Kt = a.amounts || [], dt = a.cumVols || [], Ec = a.rawTimes || [], Zn = a.turnover_pct > 0 ? a.turnover_pct : l ? l.turnover_pct : 0, a.last_close > 0 && (Wr = a.last_close), pn(a.prices, Kt, Ue);
        var s = document.getElementById("sparkModalUpdateTime");
        s && (s.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Lt(Ee) ? "" : "（已停止刷新）") + (Ih === "tdx" ? " · 资金流:通达信近似" : ""));
      }
    }).catch(function() {
    });
    var i = Ee;
    kr(Ee) || vc(Ee, function(a) {
      i === Ee && (a && a.length > 0 ? (pe = a, Pl(Ue)) : et = et || "东财数据不可用", pn(Ht, Kt, Ue));
    });
  }
}
function Wh() {
  et = "", pe = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), pn(Ht, Kt, Ue), te[Ee] && (te[Ee].fundFlow = null, te[Ee].flowTs = 0), kr(Ee) || vc(Ee, function(t) {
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
  d0();
  var r = document.getElementById("etfHoldPop") ? { code: bo, name: Zh, lastClose: Wr } : null;
  Ee = e, Wr = n || 0, Ue = -1, Ht = [], Kt = [], dt = [], Ec = [], he = [], pe = [], r && qh(r), Fa();
  var l = kr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Nc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, Cr(o), o.onclick = function(h) {
      h.target === o && su();
    };
    try {
      var i = function(h, g) {
        var m = o.querySelector(h);
        m && !m._mfWired && (m._mfWired = 1, m.addEventListener("click", function(w) {
          w.stopPropagation(), g();
        }));
      };
      i('button[onclick*="closeSparkModal"]', su), i("#sparkFlowRetry button", Wh), ["main", "super", "large", "mid", "small"].forEach(function(h) {
        i("#leg_" + h, function() {
          Kh(h);
        });
      });
    } catch {
    }
    var a = document.getElementById("sparkModalCanvas");
    a.addEventListener("mousemove", function(h) {
      Uh(h, a);
    }), a.addEventListener("mouseleave", function() {
      Ue = -1, document.getElementById("sparkTooltip").style.display = "none", Pl(-1), pn(Ht, Kt, -1);
    });
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var s = document.getElementById("sparkModalName");
  pc(e) ? (s.style.cursor = "pointer", s.title = "点击查看成分股") : (s.style.cursor = "", s.title = "");
  var u = document.getElementById("sparkFlowLegends");
  u && (u.style.display = l ? "none" : "flex");
  var p = document.getElementById("sparkModalTurnoverBox");
  p && (p.style.display = Yr(e) ? "none" : "inline"), o.style.display = "flex", Tr(o);
  var f = document.getElementById("sparkModalCanvas"), c = Un(f);
  c.ctx.fillStyle = Sr(f), c.ctx.fillRect(0, 0, c.w, c.h), ia(!0), Bt && (clearInterval(Bt), Bt = null), Lt(Ee) && (Bt = setInterval(function() {
    ia(!1);
  }, 3e3));
}
function su() {
  Bt && (clearInterval(Bt), Bt = null), Ue = -1, Fa();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    _c();
    var n = aa;
    aa = null, n && (Ma(n.code, n.name, n.lastClose), Mc(n.code, n.name));
  }
}
function Uh(e, t) {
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
  for (var s = 0, u = 1 / 0, p = 0; p < he.length; p++) {
    var f = Math.abs(he[p].x - l);
    f < u && (u = f, s = p);
  }
  var c = Ue;
  Ue = s;
  var h = he[s];
  n.style.display = "block";
  var g = h.x + 15;
  g > r.width - 220 && (g = h.x - 220);
  var m = o - 80;
  m < 10 && (m = 10), n.style.left = g + "px", n.style.top = m + "px";
  var w = h.rawTime ? h.rawTime.length >= 4 ? h.rawTime.substring(0, 2) + ":" + h.rawTime.substring(2, 4) : h.rawTime : "", v = h.v, d = Wr > 0 ? Wr : Ht[0], y = d > 0 ? (v - d) / d * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = w, document.getElementById("sparkTooltipPrice").textContent = v.toFixed(2);
  var x = document.getElementById("sparkTooltipPct");
  x.textContent = (y >= 0 ? "+" : "") + y.toFixed(2) + "%", x.style.color = y >= 0 ? "#f04438" : "#12b76a";
  var C = document.getElementById("sparkTooltipExtraRow"), S = document.getElementById("sparkTooltipTurnover"), T = document.getElementById("sparkTooltipAmt"), _ = S ? S.parentElement : null, b = T ? T.parentElement : null;
  function I(M) {
    return M >= 1e8 ? (M / 1e8).toFixed(2) + "亿" : (M / 1e4).toFixed(0) + "万";
  }
  var k = Yr(Ee), P = "";
  if (!k)
    _ && (_.style.display = "block"), S && (S.textContent = h.toPct ? h.toPct.toFixed(2) + "%" : "0.00%"), h.amt && (P = "成交额: " + I(h.amt));
  else if (_ && (_.style.display = "none"), h.amt)
    P = "成交额: " + I(h.amt);
  else if (Ue >= 0 && dt.length > Ue) {
    var F = dt[Ue] - (Ue ? dt[Ue - 1] : 0);
    F > 0 && (P = "成交量: " + (F >= 1e8 ? (F / 1e8).toFixed(2) + "亿" : F >= 1e4 ? (F / 1e4).toFixed(1) + "万" : String(F)));
  }
  C && (C.style.display = !k || P ? "block" : "none"), b && (b.style.display = P ? "block" : "none", T && (T.textContent = P));
  var ue = document.getElementById("sparkTooltipFlowBox");
  if (!kr(Ee) && pe && pe.length > 0) {
    ue && (ue.style.display = "block");
    for (var H = null, N = 0; N < pe.length; N++)
      if (pe[N].mIdx === h.mIdx) {
        H = pe[N];
        break;
      }
    if (!H)
      for (var ne = 1 / 0, N = 0; N < pe.length; N++) {
        var L = Math.abs(pe[N].mIdx - h.mIdx);
        L < ne && (ne = L, H = pe[N]);
      }
    if (H) {
      let M = function(R, B) {
        var W = document.getElementById(R);
        W && (W.textContent = Dn(B), W.style.color = B >= 0 ? "#f04438" : "#12b76a");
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
  var u = Wr > 0 ? Wr : e[0], p = 58, f = 65, c = 25, h = 35, g = a - p - f, m = s - c - h, w = kr(Ee), v = Ee.indexOf(".HK") >= 0, d = /\.US$/.test(Ee), y = Ee === "N225" || Ee === "KS11", x = y || d ? 390 : v ? 330 : 240;
  y && (w = !0);
  var C = (!dt.length || !dt.some(function(ae) {
    return ae > 0;
  })) && (!t.length || !t.some(function(ae) {
    return ae > 0;
  })), S, T, _, b, I;
  w && C ? (T = 0, b = 0, _ = 0, I = 0, S = m) : C ? (T = m * 0.78, _ = 0, I = 0, S = m - T - 8, b = c + S + 8) : w ? (T = 0, b = 0, S = m * 0.72, _ = m * 0.28, I = c + S + 4) : (S = m * 0.54, T = m * 0.24, b = c + S + 8, _ = m * 0.22 - 14, I = b + T + 6);
  for (var k = 0, P = 0, F = 0; F < e.length; F++) {
    var ue = e[F] - u;
    ue > k && (k = ue), ue < P && (P = ue);
  }
  var H = Math.max(k, -P) * 1.15;
  H < 1e-3 && (H = u * 5e-3 || 0.01);
  var N = u - H, ne = u + H, L = c + S - (u - N) / (ne - N) * S, M = dt.length > 0 ? dt[dt.length - 1] : 0, R = Zn > 0 ? Zn : 0.01, B = document.getElementById("sparkModalTurnoverVal");
  B && (B.textContent = Zn ? Zn.toFixed(2) + "%" : "0.00%");
  var W = document.getElementById("sparkModalPriceInfo");
  if (W && e.length > 0) {
    var fe = e[e.length - 1], Q = fe - u, Y = u > 0 ? Q / u * 100 : 0;
    W.innerHTML = '<span style="color:' + (Q >= 0 ? "#f04438" : "#12b76a") + '">' + fe.toFixed(2) + " (" + (Q >= 0 ? "+" : "") + Y.toFixed(2) + "%)</span>";
  }
  he = [];
  for (var re = d ? "us" : y ? "global" : v ? "hk" : "cn", F = 0; F < e.length; F++) {
    var $ = Ec[F], se = uo($, re);
    se < 0 && (se = e.length > 1 ? Math.round(F / (e.length - 1) * x) : F);
    var Ne = M > 0 && Zn > 0 ? dt[F] / M * Zn : 0, Ce = p + se / x * g, ve = c + S - (e[F] - N) / (ne - N) * S, q = c + S - Ne / R * S * 0.85;
    he.push({ x: Ce, y: ve, yTo: q, v: e[F], toPct: Ne, amt: t[F], rawTime: $, mIdx: se });
  }
  i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1;
  for (var K = 0; K < 5; K++) {
    var J = c + K * S / 4;
    i.beginPath(), i.moveTo(p, J), i.lineTo(a - f, J), i.stroke();
  }
  if (he.length > 0) {
    var ge = c + S, we = e[e.length - 1], Le = we > u ? "rgba(239,68,68,0.12)" : we < u ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    i.beginPath(), i.moveTo(he[0].x, he[0].y);
    for (var V = 1; V < he.length; V++)
      i.lineTo(he[V].x, he[V].y);
    i.lineTo(he[he.length - 1].x, ge), i.lineTo(he[0].x, ge), i.closePath(), i.fillStyle = Le, i.fill();
  }
  i.strokeStyle = "rgba(255,255,255,.35)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(p, L), i.lineTo(a - f, L), i.stroke(), i.setLineDash([]);
  var ee = L;
  if (ee > c + S - 10 && (ee = c + S - 10), ee < c + 12 && (ee = c + 12), he.length > 1 && Zn > 0 && !Yr(Ee)) {
    i.strokeStyle = "#a855f7", i.lineWidth = 1.2, i.beginPath(), i.moveTo(he[0].x, he[0].yTo);
    for (var F = 1; F < he.length; F++)
      i.lineTo(he[F].x, he[F].yTo);
    i.stroke();
  }
  for (var F = 0; F < he.length - 1; F++) {
    var Ae = he[F].v >= u || he[F + 1].v >= u ? "#f04438" : "#12b76a";
    i.beginPath(), i.strokeStyle = Ae, i.lineWidth = 1.5, i.moveTo(he[F].x, he[F].y), i.lineTo(he[F + 1].x, he[F + 1].y), i.stroke();
  }
  var Oe = b + T / 2, je = 1e4;
  function Ve(ae) {
    return Oe - ae / je * (T / 2);
  }
  if (!w && T > 0)
    if (i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1, i.strokeRect(p, b, g, T), i.strokeStyle = "rgba(255,255,255,.28)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(p, Oe), i.lineTo(a - f, Oe), i.stroke(), i.setLineDash([]), pe && pe.length > 0) {
      let ae = function(oe, Qt, _t, Jr) {
        i.strokeStyle = Qt, i.lineWidth = _t, Jr ? i.setLineDash([5, 3]) : i.setLineDash([]), i.beginPath();
        for (var Yn = !1, En = 0; En < pe.length; En++) {
          var rn = pe[En];
          if (!(rn.mIdx < 0)) {
            var Bl = p + rn.mIdx / x * g, Qe = Ve(rn[oe]);
            Yn ? i.lineTo(Bl, Qe) : (i.moveTo(Bl, Qe), Yn = !0);
          }
        }
        i.stroke(), i.setLineDash([]);
      };
      for (var We = 0, V = 0; V < pe.length; V++) {
        var ke = pe[V];
        yt.main && Math.abs(ke.main) > We && (We = Math.abs(ke.main)), yt.super && Math.abs(ke.super) > We && (We = Math.abs(ke.super)), yt.large && Math.abs(ke.large) > We && (We = Math.abs(ke.large)), yt.mid && Math.abs(ke.mid) > We && (We = Math.abs(ke.mid)), yt.small && Math.abs(ke.small) > We && (We = Math.abs(ke.small));
      }
      We < 1e4 && (We = 1e4), je = We * 1.15, yt.small && ae("small", "#12b76a", 1.2, !1), yt.mid && ae("mid", "#38bdf8", 1.2, !1), yt.large && ae("large", "#f97316", 1.6, !1), yt.super && ae("super", "#f04438", 1.8, !1), yt.main && ae("main", "#facc15", 2.8, !0), i.textAlign = "right", i.font = "10px sans-serif", i.fillStyle = "#f04438", i.fillText("+" + Dn(je).replace("+", ""), p - 2, b + 10), i.fillStyle = "#ffffff", i.fillText("0轴", p - 2, Oe + 3), i.fillStyle = "#12b76a", i.fillText("-" + Dn(je).replace("+", ""), p - 2, b + T - 2), i.textAlign = "left", i.fillStyle = "#f04438", i.fillText("净流入", a - f + 4, b + 10), i.fillStyle = "#8b93a3", i.fillText("0.00", a - f + 4, Oe + 3), i.fillStyle = "#12b76a", i.fillText("净流出", a - f + 4, b + T - 2);
    } else {
      var l = document.getElementById("sparkFlowRetry");
      l && (l.style.display = et ? "block" : "none");
      var st = document.getElementById("sparkFlowErrText");
      st && et && (st.textContent = "资金流拉取失败: " + et), i.fillStyle = et ? "#f04438" : "#8b93a3", i.font = "11px sans-serif", i.textAlign = "center", i.fillText(et ? "资金流拉取失败" : "正在拉取主力资金流向数据...", p + g / 2, b + T / 2 + 4);
    }
  if (_ > 0) {
    for (var He = 0, rt = null, F = 0; F < t.length; F++)
      t[F] > He && (He = t[F]);
    if (!(He > 0) && dt.length) {
      rt = new Array(dt.length);
      for (var F = 0; F < dt.length; F++)
        rt[F] = dt[F] - (F ? dt[F - 1] : 0), rt[F] > He && (He = rt[F]);
    }
    if (He > 0) {
      let ae = function(oe) {
        return oe >= 1e8 ? (oe / 1e8).toFixed(1) + "亿" : oe >= 1e4 ? (oe / 1e4).toFixed(0) + "万" : String(Math.round(oe));
      };
      for (var _e = Math.max(1, g / x * 0.75), F = 0; F < he.length; F++) {
        var zt = he[F], Tt = rt ? rt[F] : zt.amt, Je = Tt / He * _ * 0.88, vt = F === 0 ? u : e[F - 1];
        i.fillStyle = zt.v >= vt ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", i.fillRect(zt.x - _e / 2, I + _ - Je, _e, Je);
      }
      i.strokeStyle = "rgba(255,255,255,.15)", i.lineWidth = 1, i.beginPath(), i.moveTo(p, I - 3), i.lineTo(a - f, I - 3), i.stroke(), i.fillStyle = "#8b93a3", i.font = "9px sans-serif", i.textAlign = "right";
      for (var de = [[1, ae(He)], [0.5, ae(He / 2)], [0, "0"]], gt = 0; gt < de.length; gt++) {
        var Vt = I + _ - de[gt][0] * _ * 0.88;
        i.fillText(de[gt][1], p - 2, Vt + 3);
      }
      i.textAlign = "left";
    }
  }
  i.textAlign = "right", i.fillStyle = "#d1d5db", i.font = "11px sans-serif";
  for (var K = 0; K < 5; K++) {
    var ie = ne - K * (ne - N) / 4, J = c + K * S / 4;
    Math.abs(J - ee) < 16 || i.fillText(ie.toFixed(2), p - 2, J + 4);
  }
  i.textAlign = "left";
  for (var Se = u > 0 ? (ne - u) / u * 100 : 0, ut = u > 0 ? (N - u) / u * 100 : 0, K = 0; K < 5; K++) {
    var Ct = Se - K * (Se - ut) / 4, J = c + K * S / 4;
    Math.abs(J - ee) < 18 || (i.fillStyle = Ct >= 0 ? "#f04438" : "#12b76a", i.fillText((Ct >= 0 ? "+" : "") + Ct.toFixed(2) + "%", a - f + 4, J + 4));
  }
  i.fillStyle = "#ffffff", i.font = "10px sans-serif", i.textAlign = "right", i.fillText("昨收", p - 2, ee - 8), i.fillText(u.toFixed(2), p - 2, ee + 4), i.textAlign = "left", i.fillText("0.00%", a - f + 4, ee + 3);
  var nn = _ > 0 ? I + _ : T > 0 ? b + T : c + S;
  i.fillStyle = "#d1d5db", i.font = "10px sans-serif", i.textAlign = "center";
  var Qn = d ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : y ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : v ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (Qn.forEach(function(ae) {
    var oe = p + ae.m / x * g;
    i.strokeStyle = "rgba(255,255,255,.15)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(oe, c), i.lineTo(oe, nn), i.stroke(), i.setLineDash([]), i.fillText(ae.l, oe, s - h + 14);
  }), n !== void 0 && n >= 0 && n < he.length) {
    var E = he[n];
    if (i.strokeStyle = "rgba(255,255,255,0.7)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(E.x, c), i.lineTo(E.x, nn), i.stroke(), i.beginPath(), i.moveTo(p, E.y), i.lineTo(a - f, E.y), i.stroke(), i.setLineDash([]), i.fillStyle = E.v >= u ? "#f04438" : "#12b76a", i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.stroke(), !w && T > 0 && pe && pe.length > 0) {
      for (var A = null, j = 0; j < pe.length; j++)
        if (pe[j].mIdx === E.mIdx) {
          A = pe[j];
          break;
        }
      if (!A)
        for (var G = 1 / 0, j = 0; j < pe.length; j++) {
          var le = Math.abs(pe[j].mIdx - E.mIdx);
          le < G && (G = le, A = pe[j]);
        }
      if (A && yt.main) {
        var ze = Ve(A.main);
        i.fillStyle = "#facc15", i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var At = "", Fo = null, Ge = [], Fn = -1, Rt = null, vn = 0, tr = 0, $l = !1, Yf = 0, Gf = 0, Ye = [];
function cg() {
  Br = !Br, localStorage.setItem("show5dVolume", Br ? "true" : "false"), Tc(), xn(Fn);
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
  if (!Qo()) {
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
          Fo || (i.ctx.fillStyle = Sr(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#f04438", i.ctx.textAlign = "center", i.ctx.fillText("未能获取到5日分时数据", i.w / 2, i.h / 2));
          return;
        }
        Fo = l, $h(l), xn(-1);
        var a = document.getElementById("modal5dUpdateTime");
        a && (a.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Lt(At) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function fg(e, t) {
  At = e, Fn = -1, Fo = null, Ge = [], tr = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Nc, n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, Cr(n), n.onclick = function(i) {
      i.target === n && Vh();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      Ii(i, r);
    }), r.addEventListener("mouseleave", function() {
      Fn = -1, document.getElementById("modal5dTooltip").style.display = "none", Fo && xn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = i.clientX - a.left, u = 58, p = 65, f = a.width - u - p, c = Math.max(0, Math.min(1, (s - u) / f)), h = Ge.length, g = h - tr, m = Math.max(0, g - vn), w = m + c * Math.max(0, g - m - 1), v = i.deltaY > 0 ? 1 : -1, d = Math.ceil(vn * 0.15) || 20, y = Math.max(40, Math.min(h, vn + v * d)), x = w - c * Math.max(0, y - 1), C = x + y;
        x < 0 && (x = 0, C = y), C > h && (C = h, x = Math.max(0, h - y)), vn = y, tr = Math.max(0, Math.round(h - C)), xn(-1), Ii(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Ge || !Ge.length) && ($l = !1, vn = Ge.length, tr = 0, Fn = -1, document.getElementById("modal5dTooltip").style.display = "none", xn(-1), Ii(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && ($l = !0, r.style.cursor = "grabbing", Yf = i.clientX, Gf = tr);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!$l || !Ge || !Ge.length)) {
        var a = r.getBoundingClientRect(), s = a.width - 58 - 65, u = s / vn, p = Math.round((i.clientX - Yf) / u);
        tr = Math.max(0, Math.min(Ge.length - vn, Gf + p)), xn(-1);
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
function $h(e) {
  var t = e.trends || [];
  if (t.length) {
    var n = {}, r = [];
    t.forEach(function(m) {
      var w = m.split(",")[0], v = w.split(" ")[0];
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
      var w = m.split(","), v = w[0].trim(), d = v.split(" "), y = d[0], x = d[1] || "", C = parseFloat(w[1]) || parseFloat(w[2]), S = parseFloat(w[2]), T = parseFloat(w[7]), _ = parseFloat(w[5]), b = parseFloat(w[6]) || 0, I = f[y] || S, k = I > 0 ? (S - I) / I * 100 : 0, P = Ca(b);
      Ge.push({
        dt: v,
        datePart: y,
        timePart: x,
        open: C,
        price: S,
        avg: isNaN(T) ? S : T,
        vol: _,
        amt: b,
        amtStr: P,
        dayPct: k
      });
    }), vn = Ge.length, tr = 0;
  }
}
function Vh() {
  Rt && (clearInterval(Rt), Rt = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), Fn = -1;
}
function Ii(e, t) {
  var n = document.getElementById("modal5dTooltip");
  if (!Ye.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    Fn !== -1 && (Fn = -1, n.style.display = "none", xn(-1));
    return;
  }
  for (var s = 0, u = 1 / 0, p = 0; p < Ye.length; p++) {
    var f = Math.abs(Ye[p].x - l);
    f < u && (u = f, s = p);
  }
  var c = Fn;
  Fn = s;
  var h = Ye[s];
  n.style.display = "block";
  var g = h.x + 15;
  g > r.width - 210 && (g = h.x - 210);
  var m = o - 65;
  m < 10 && (m = 10), n.style.left = g + "px", n.style.top = m + "px";
  var w = h.datePart ? h.datePart.substring(5) : "", v = (w ? w + " " : "") + h.timePart;
  document.getElementById("modal5dTipTime").textContent = v, document.getElementById("modal5dTipPrice").textContent = h.price.toFixed(2);
  var d = document.getElementById("modal5dTipDayPct");
  d.textContent = (h.dayPct >= 0 ? "+" : "") + h.dayPct.toFixed(2) + "%", d.style.color = h.dayPct >= 0 ? "#f04438" : "#12b76a", s !== c && (document.getElementById("modal5dTipAvg").textContent = h.avg > 0 ? h.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = h.amtStr, xn(s));
}
function xn(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !Ge || !Ge.length)) {
    var n = Un(t), r = n.ctx, l = n.w, o = n.h;
    r.fillStyle = Sr(t), r.fillRect(0, 0, l, o);
    var i = Ge.length, a = i - tr, s = Math.max(0, a - vn), u = Ge.slice(s, a);
    if (u.length) {
      for (var p = Ge[i - 1].price, f = null, c = 0; c < xe.length; c++)
        if (xe[c]._fc === At) {
          f = xe[c];
          break;
        }
      var h = Ge[0], g = h && h.open ? h.open : h ? h.price : 0, m = 0, w = g;
      f && typeof f.change_5d == "number" && f.change_5d !== 0 ? (m = f.change_5d, w = +(p / (1 + m / 100)).toFixed(2)) : g > 0 && (m = +((p - g) / g * 100).toFixed(2), w = g);
      var v = m >= 0 ? "#f04438" : "#12b76a", d = document.getElementById("modal5dPriceInfo");
      d && (d.innerHTML = '最新价：<b style="color:' + v + ';font-size:1.05em">' + p.toFixed(2) + "</b>");
      var y = document.getElementById("modal5dChange5d");
      y && (y.style.background = m >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", y.style.border = "1px solid " + (m >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), y.style.color = v, y.textContent = "5日涨跌幅：" + (m >= 0 ? "+" : "") + m.toFixed(2) + "%");
      var x = 58, C = 65, S = 30, T = 35, _ = l - x - C, b = o - S - T, I = Br, k, P, F;
      I ? (k = b * 0.72, P = b * 0.28, F = S + k + 4) : (k = b, P = 0, F = S + k);
      for (var ue = 0, H = 0, N = 0; N < u.length; N++) {
        var ne = u[N].price - w;
        ne > ue && (ue = ne), ne < H && (H = ne);
      }
      var L = Math.max(ue, -H) * 1.12;
      L < 1e-3 && (L = w * 0.01);
      var M = w - L, R = w + L, B = S + k - (w - M) / (R - M) * k;
      Ye = [];
      for (var W = u.length, N = 0; N < W; N++) {
        var fe = x + N / Math.max(1, W - 1) * _, Q = S + k - (u[N].price - M) / (R - M) * k, Y = S + k - (u[N].avg - M) / (R - M) * k, re = Object.assign({}, u[N]);
        re.x = fe, re.y = Q, re.yAvg = Y, Ye.push(re);
      }
      r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
      for (var $ = 0; $ < 5; $++) {
        var se = S + $ * k / 4;
        r.beginPath(), r.moveTo(x, se), r.lineTo(l - C, se), r.stroke();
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
        var Se = (ie.startX + ie.endX) / 2, ut = ie.dateStr ? ie.dateStr.substring(5) : "";
        r.fillText(ut, Se, S - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(x, B), r.lineTo(l - C, B), r.stroke(), r.setLineDash([]);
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
            var q = Ye[N], je = q.amt / Ae * P * 0.88, Ve = N === 0 ? w : u[N - 1].price;
            r.fillStyle = q.price >= Ve ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", r.fillRect(q.x - Oe / 2, F + P - je, Oe, je);
          }
      }
      r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
      for (var $ = 0; $ < 5; $++) {
        var We = R - $ * (R - M) / 4, se = S + $ * k / 4;
        Math.abs(se - ee) < 14 || r.fillText(We.toFixed(2), x - 4, se + 4);
      }
      r.textAlign = "left";
      for (var ke = w > 0 ? (R - w) / w * 100 : 0, st = w > 0 ? (M - w) / w * 100 : 0, $ = 0; $ < 5; $++) {
        var He = ke - $ * (ke - st) / 4, se = S + $ * k / 4;
        Math.abs(se - ee) < 14 || (r.fillStyle = He >= 0 ? "#f04438" : "#12b76a", r.fillText((He >= 0 ? "+" : "") + He.toFixed(2) + "%", l - C + 4, se + 4));
      }
      r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("5日基准", x - 4, ee - 2), r.fillText(w.toFixed(2), x - 4, ee + 10), r.textAlign = "left", r.fillText("0.00%", l - C + 4, ee + 3);
      var rt = At.indexOf(".HK") >= 0, _e = S + k + P;
      r.fillStyle = "#8b93a3", r.font = "10px sans-serif";
      var zt = vn < Ge.length * 0.75;
      if (!zt)
        J.forEach(function(ie) {
          var Se = ie.endX - ie.startX;
          if (!(Se < 35)) {
            var ut = "09:30", Ct = rt ? "12:00/13:00" : "11:30/13:00", nn = rt ? "16:00" : "15:00";
            At === "N225" ? (ut = "08:00", Ct = "10:30/11:30", nn = "14:30") : At === "KS11" ? (ut = "08:00", Ct = "11:15", nn = "14:30") : /\.US$/.test(At) && (ut = "09:30", Ct = "12:30", nn = "16:00"), r.textAlign = "left", r.fillText(ut, ie.startX + 2, _e + 16), r.textAlign = "center", r.fillText(Ct, (ie.startX + ie.endX) / 2, _e + 16), r.textAlign = "right", r.fillText(nn, ie.endX - 2, _e + 16);
          }
        });
      else
        for (var Tt = 5, Je = 0; Je < Tt; Je++) {
          var vt = Math.round(Je / (Tt - 1) * (Ye.length - 1)), de = Ye[vt];
          if (de) {
            var gt = de.timePart || "";
            (Je === 0 || Je === Tt - 1 || vt > 0 && de.datePart !== Ye[vt - 1].datePart) && (gt = (de.datePart ? de.datePart.substring(5) + " " : "") + gt), r.textAlign = Je === 0 ? "left" : Je === Tt - 1 ? "right" : "center";
            var Vt = Je === 0 ? de.x + 2 : Je === Tt - 1 ? de.x - 2 : de.x;
            r.fillText(gt, Vt, _e + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ye.length) {
        var q = Ye[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(q.x, S), r.lineTo(q.x, _e), r.stroke(), r.beginPath(), r.moveTo(x, q.y), r.lineTo(l - C, q.y), r.stroke(), r.setLineDash([]), r.fillStyle = "#8b93a3", r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var Z = [], Bn = "", xt = 999, _n = 0, bn = 0, ir = 0, Jn = !1, Xf = 0, Jf = 0, Yt = !1, ht = -1;
function Pi(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function Qh(e, t, n, r) {
  if (d0(), Bn = e, xt = 999, _n = 0, Jn = !1, Yt = !1, ht = -1, zg(e), bn = n || 0, ir = r || 0, !bn || !ir) {
    for (var l = 0; l < xe.length; l++)
      if (xe[l]._fc === e) {
        bn || (bn = xe[l].float_mcap_yi || 0), ir || (ir = xe[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Nc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, Cr(o), o.onclick = function(p) {
      p.target === o && cu();
    };
    try {
      o.querySelectorAll(".kline-btn").forEach(function(p) {
        if (!p._mfWired) {
          p._mfWired = 1;
          var f = p.textContent || "", c = f.indexOf("30") >= 0 ? 30 : f.indexOf("60") >= 0 ? 60 : f.indexOf("120") >= 0 ? 120 : 999;
          p.addEventListener("click", function(h) {
            h.stopPropagation(), n0(c, p);
          });
        }
      });
      var i = o.querySelector("button:not(.kline-btn)");
      i && !i._mfWired && (i._mfWired = 1, i.addEventListener("click", function(p) {
        p.stopPropagation(), cu();
      }));
    } catch {
    }
    var a = document.getElementById("klineConcepts");
    a.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var s = document.getElementById("klineModalCanvas");
    s.addEventListener("mousemove", function(p) {
      Jn || du(p, s);
    }), s.addEventListener("mouseleave", function() {
      Jn || (ht = -1, document.getElementById("klineTooltip").style.display = "none", Zt(Z, -1));
    }), s.addEventListener("wheel", function(p) {
      if (p.preventDefault(), !(!Z || !Z.length)) {
        var f = xt, c = ht, h = c >= 0 && c < f ? (c + 0.5) / f : 1, g = Math.ceil(f * 0.12) || 3;
        if (xt = Math.max(15, Math.min(Z.length, f + (p.deltaY > 0 ? 1 : -1) * g)), xt !== f) {
          if (h < 1) {
            var m = Z.length - _n - f + c;
            _n = Math.round(Math.max(0, Math.min(Z.length - xt, Z.length - m - (1 - h) * xt - 0.5)));
          }
          Pi(xt), Jn ? Zt(Z, -1) : (ht = -1, du(p, s));
        }
      }
    }, { passive: !1 }), s.addEventListener("dblclick", function(p) {
      p.preventDefault(), !(!Z || !Z.length) && (_n = 0, xt = 999, ht = -1, Pi(999), Zt(Z, -1));
    }), s.addEventListener("mousedown", function(p) {
      p.button !== 0 || !Z || !Z.length || (p.preventDefault(), Jn = !0, s.style.cursor = "grabbing", ht = -1, Xf = p.clientX, Jf = _n, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(p) {
      if (!(!Jn || !Z || !Z.length)) {
        var f = s.getBoundingClientRect(), c = Ic(f.width), h = c / xt, g = Math.round((p.clientX - Xf) / h);
        _n = Math.max(0, Math.min(Z.length - xt, Jf + g)), Zt(Z, -1);
      }
    }), window.addEventListener("mouseup", function() {
      Jn && (Jn = !1, s.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var u = document.getElementById("klineFlowHeader");
  u && (u.style.display = "none"), o.style.display = "flex", Tr(o), Pi(999), Yh(), Ia(e);
}
function Ia(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = Sr(t), n.fillRect(0, 0, t.width, t.height);
  }
  Z = [];
  var r = e;
  Uo(e).then(function(l) {
    if (r === Bn) {
      if (!l || !l.length) {
        Z = [];
        var o = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
        if (o && i && o.style.display === "flex") {
          var a = i.getContext("2d");
          a.clearRect(0, 0, i.width, i.height), a.fillStyle = "#1a2029", a.fillRect(0, 0, i.width, i.height), a.fillStyle = "#8b93a5", a.font = "13px sans-serif", a.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
        }
        return;
      }
      Z = l, ht = -1;
      try {
        window._mfKlineLoadTs = Date.now();
      } catch {
      }
      xt >= 999 && (xt = Z.length), r0(e, bn), Zt(Z, -1), Fh(e, function(s) {
        if (r === Bn && s && Object.keys(s).length > 0) {
          var u = !1;
          Z.forEach(function(p) {
            var f = p.date.trim(), c = s[f] || s[f.replace(/-/g, "")];
            c ? (p.mainFlow = c.main, p.superFlow = c.super, p.largeFlow = c.large, u = !0) : p.mainFlow = null;
          }), Yt = u, Zt(Z, ht >= 0 ? ht : -1);
        }
      });
    }
  }, function() {
    if (r === Bn) {
      var l = document.getElementById("klineModal"), o = document.getElementById("klineModalCanvas");
      if (l && o && l.style.display === "flex") {
        var i = o.getContext("2d");
        i.fillStyle = "#1a2029", i.fillRect(0, 0, o.width, o.height), i.fillStyle = "#8b93a5", i.font = "13px sans-serif", i.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
    }
  });
}
function cu() {
  document.getElementById("klineModal").style.display = "none", f0();
}
function Yh(e) {
  var t = document.getElementById("klineIndustry"), n = document.getElementById("klineConcepts");
  t && (t.textContent = ""), n && (n.textContent = "");
}
function dg(e) {
}
function pg() {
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
function hg() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function mg() {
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
function vg() {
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
function Gh() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return Fe.style.zoom ? (Fe.style.zoom = "", !0) : !1;
    var e = Fe && Fe.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, n = String(t);
    return Fe.style.zoom !== n ? (Fe.style.zoom = n, !0) : !1;
  } catch {
    return !1;
  }
}
function gg(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Gh() && dn();
}
var Xh = "themeMode";
function Vo() {
  return localStorage.getItem(Xh) || "dark";
}
function Cc() {
  var e = Vo();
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
  Fe && Fe.classList.toggle("theme-light", Cc() === "light"), Lg();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[Vo()]);
}
function Jh(e) {
  localStorage.setItem(Xh, e), Pa();
}
function yg() {
  var e = ["dark", "light", "auto"];
  Jh(e[(e.indexOf(Vo()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      Vo() === "auto" && Pa();
    });
  } catch {
  }
function xg() {
  kc(), dn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && pn(Ht, Kt, Ue);
  } catch {
  }
  try {
    Fo && xn(-1);
  } catch {
  }
  try {
    Z.length && Zt(Z, ht >= 0 ? ht : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  try {
    var e = document.getElementById("klineModal");
    e && e.style.display === "flex" && Z.length && Zt(Z, ht >= 0 ? ht : -1);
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
      t && t.style.display === "flex" && Bn && Date.now() - (window._mfKlineLoadTs || 0) > 6e4 && Ia(Bn);
    } catch {
    }
});
function wg(e, t) {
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
var bo = "", Rn = null, di = "", Zh = "", yn = { key: "wpct", dir: -1 }, kg = {}, Zf = {}, aa = null;
function _c() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function qh(e) {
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
function Fa() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), bo = "", Rn = null;
}
function Sg() {
  pc(Ee) && Mc(Ee, document.getElementById("sparkModalName").textContent);
}
function Eg(e) {
  yn.key === e ? yn.dir = -yn.dir : (yn.key = e, yn.dir = e === "name" ? 1 : -1), kl();
}
function el(e) {
  return yn.key !== e ? "" : yn.dir < 0 ? "▼" : "▲";
}
function e0() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + el("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + el("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + el("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + el("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + el("mcap") + "</span>";
}
function kl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = e0()), Rn === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!Rn.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = yn.key, r = yn.dir, l = Rn.slice().sort(function(w, v) {
      if (n === "name") return r * (w.name || "").localeCompare(v.name || "", "zh");
      var d = w[n] == null ? -1 / 0 : w[n], y = v[n] == null ? -1 / 0 : v[n];
      return r * (d - y);
    }), o = "", i = $n(), a = 0; a < l.length; a++) {
      var s = l[a], u = wl(s.code), p = u && i.indexOf(u) >= 0, f = s.pct == null ? "--" : (s.pct > 0 ? "+" : "") + s.pct.toFixed(2) + "%", c = s.price == null ? "--" : (+s.price).toFixed(3).replace(/\.?0+$/, ""), h = s.wpct == null ? "--" : (+s.wpct).toFixed(2) + "%", g = s.mcap == null ? "--" : (s.mcap / 1e8).toFixed(0) + "亿", m = s.pct == null ? "#8b93a5" : s.pct > 0 ? "#f04438" : s.pct < 0 ? "#12b76a" : "#8b93a5";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + s.code + "','" + zn(s.name) + "'," + (s.fmcap == null ? 0 : s.fmcap / 1e8) + "," + (s.mcap == null ? 0 : s.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + It(s.name) + hc(s.code) + ' <span style="color:#8b93a5;font-size:10px">' + s.code + "</span></span>" + (u ? `<span onclick="event.stopPropagation();toggleWatch('` + u + "','" + zn(s.name) + `')" title="` + (p ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (p ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + c + '</span><span style="width:54px;text-align:right;color:' + m + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + u + "','" + zn(s.name) + "'," + (s.lastClose || 0) + ')" title="点击查看分时图">' + f + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + h + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function t0(e) {
  var t = bo === e ? Rn : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return wl(r.code) ? zl(wl(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(Ta + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (bo === e) {
        var l = {};
        Ko(r).forEach(function(o) {
          l[o._fc] = o;
        }), Rn.forEach(function(o) {
          var i = wl(o.code), a = l[i];
          a && (o.code = i, o.price = a.price || null, o.pct = a.change_pct, o.lastClose = a.last_close || 0, o.mcap = a.mcap_yi ? a.mcap_yi * 1e8 : o.mcap, o.fmcap = a.float_mcap_yi ? a.float_mcap_yi * 1e8 : null);
        }), kl();
      }
    }).catch(function() {
    });
  }
}
function Mc(e, t) {
  Fa();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), Tr(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, a = window.innerWidth - 470 - 8;
  i > a && (i = Math.max(a, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", bo = e, Zh = t, Rn = null, di = "", yn = { key: "wpct", dir: -1 }, kl();
  var s = kg[e];
  if (s && Date.now() - s.ts < 3e5) {
    Rn = s.list, di = s.asof || "", di && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + di), kl(), t0(e);
    return;
  }
  if (Zf[e]) return;
  delete Zf[e], Rn = [], u("持仓数据需本地加速服务, 插件模式下不可用"), kl();
  function u(p) {
    var f = document.getElementById("ehRows");
    f && (f.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + p + "</div>");
  }
}
function n0(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!Z || !Z.length) && (xt = e >= 999 ? Z.length : Math.min(e, Z.length), _n = 0, Zt(Z, -1));
}
function Fi(e, t) {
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
var No = !1, Lo = 0, fu = 100, Ur = null, pl = { endIdx: -1, result: null };
function Ic(e) {
  var t = No && Lo > 0 && !!Ur;
  return e - 58 - (t ? 130 : 20);
}
function r0(e, t) {
  if (No = !1, Lo = 0, Ur = null, fu = 100, pl.endIdx = -1, pl.result = null, !(Yr(e) || e === "N225" || e === "KS11")) {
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
        Lo = l * 1e8 / o, fu = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, a = -1 / 0, r = 0; r < Z.length; r++)
          Z[r].low < i && (i = Z[r].low), Z[r].high > a && (a = Z[r].high);
        a <= i || (Ur = { pMin: i * 0.998, pMax: a * 1.002, bins: 220 }, No = !0);
      }
    }
  }
}
function l0(e) {
  if (!No || !Ur || e < 0 || e >= Z.length) return null;
  if (pl.endIdx === e) return pl.result;
  for (var t = Ur, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = Z[o], a = (i.vol || 0) * fu;
    if (!(a <= 0 || i.high <= 0)) {
      var s = Math.min(1, a / Lo);
      if (!(s <= 0)) {
        for (var u = 0; u < n; u++) l[u] *= 1 - s;
        var p, f, c, h;
        i.high <= i.low ? (c = i.close, h = 0, p = f = Math.max(0, Math.min(n - 1, Math.round((c - t.pMin) / r)))) : (c = i.amt > 0 ? i.amt / a : (i.open + i.close + i.high + i.low) / 4, c < i.low ? c = i.low : c > i.high && (c = i.high), h = i.high - i.low, p = Math.max(0, Math.floor((i.low - t.pMin) / r)), f = Math.min(n - 1, Math.ceil((i.high - t.pMin) / r)));
        for (var g = 0, u = p; u <= f; u++) {
          var m = t.pMin + (u + 0.5) * r, w = h === 0 ? 1 : 1 - Math.abs(m - c) / h;
          w > 0 && (g += w);
        }
        if (g > 0)
          for (var v = s / g, u = p; u <= f; u++) {
            var d = t.pMin + (u + 0.5) * r, y = h === 0 ? 1 : 1 - Math.abs(d - c) / h;
            y > 0 && (l[u] += y * v);
          }
      }
    }
  }
  for (var x = 0, C = 0, S = 0, T = Z[e].close, u = 0; u < n; u++)
    if (!(l[u] <= 0)) {
      x += l[u];
      var m = t.pMin + (u + 0.5) * r;
      C += l[u] * m, m <= T && (S += l[u]);
    }
  if (x <= 0) return null;
  for (var _ = 0, b = 0, I = 0, u = 0; u < n; u++)
    if (_ += l[u], b === 0 && _ >= x * 0.05 && (b = t.pMin + (u + 0.5) * r), _ >= x * 0.95) {
      I = t.pMin + (u + 0.5) * r;
      break;
    }
  var k = { dist: l, profit: S / x, avgCost: C / x, p05: b, p95: I, binW: r };
  return pl.endIdx = e, pl.result = k, k;
}
function du(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!Z || !Z.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = Ic(r.width), i = e.clientX - r.left, a = ht;
  if (i < l || i > l + o) {
    ht = -1, n.style.display = "none", a !== -1 && Zt(Z, -1);
    return;
  }
  var s = Z.length - _n, u = Math.max(0, s - xt), p = Z.slice(u, s);
  if (p.length) {
    var f = o / p.length, c = Math.floor((i - l) / f);
    c = Math.max(0, Math.min(p.length - 1, c)), ht = c, n.style.display = "block";
    var h = i - 215;
    h < 5 && (h = i + 15);
    var g = e.clientY - r.top - 80;
    if (g < 10 && (g = 10), n.style.left = h + "px", n.style.top = g + "px", c !== a) {
      var m = p[c], w = u + c, v = w > 0 ? Z[w - 1].close : m.open, d = m.close - v, y = v > 0 ? (d / v * 100).toFixed(2) : "0.00", x = m.amt || 0, C = Ca(x), S = "";
      if (Yt && m.mainFlow != null) {
        var T = m.mainFlow >= 0 ? "#f04438" : "#12b76a";
        S = '<div>主力净流入: <span style="color:' + T + ';font-weight:700">' + Dn(m.mainFlow) + "</span></div>";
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
  var a = e.length - _n, s = Math.max(0, a - xt), u = e.slice(s, a), p = Fi(5, e).slice(s, a), f = Fi(10, e).slice(s, a), c = Fi(20, e).slice(s, a), h = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < u.length) {
    var m = u[t].close;
    if (h > 0 && m > 0) {
      var w = (h - m) / m * 100;
      g && (g.style.color = w >= 0 ? "#f04438" : "#12b76a", g.textContent = (w >= 0 ? "+" : "") + w.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var v = document.getElementById("klineFlowHeader"), d = document.getElementById("klineMainFlowVal");
  if (v && (v.style.display = Yt ? "inline" : "none"), Yt && d) {
    var y = t >= 0 && t < u.length ? u[t].mainFlow : u.length ? u[u.length - 1].mainFlow : null;
    y != null ? (d.textContent = Dn(y), d.style.color = y >= 0 ? "#f04438" : "#12b76a") : (d.textContent = "-", d.style.color = "#8b93a3");
  }
  var x = 58, C = 25, S = 35, T = No && Lo > 0 && !!Ur, _ = T ? 12 : 20, b = 118, I = 0, k = 0;
  T && (I = o - _ - b + 6, k = b - 12);
  var P = o - x - _ - (T ? b : 0), F = i - C - S, ue = Bn === "N225" || Bn === "KS11";
  ue && (Yt = !1);
  for (var H = 1 / 0, N = -1 / 0, ne = 0, L = 0, M = 0; M < u.length; M++)
    if (u[M].low < H && (H = u[M].low), u[M].high > N && (N = u[M].high), u[M].amt > ne && (ne = u[M].amt), Yt && u[M].mainFlow != null) {
      var R = Math.abs(u[M].mainFlow);
      R > L && (L = R);
    }
  H === N && (H -= 1, N += 1);
  var B, W, fe, Q, Y;
  Yt ? (B = F * 0.54, W = F * 0.22, Q = C + B + 6, fe = F * 0.24 - 10, Y = Q + W + 4) : ne > 0 ? (B = F * 0.72, W = 0, Q = 0, fe = F * 0.28, Y = C + B + 4) : (B = F, W = 0, Q = 0, fe = 0, Y = 0);
  var re = fe > 0 ? Y + fe : C + B;
  function $(G) {
    return C + B - (G - H) / (N - H) * B;
  }
  l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1;
  for (var se = 0; se < 5; se++) {
    var Ne = C + se * B / 4;
    l.beginPath(), l.moveTo(x, Ne), l.lineTo(x + P, Ne), l.stroke();
  }
  l.strokeStyle = "rgba(255,255,255,.16)";
  var Ce = Yt ? Q - 3 : Y - 2;
  l.beginPath(), l.moveTo(0, Ce), l.lineTo(x + P, Ce), l.stroke(), Yt && (l.beginPath(), l.moveTo(0, Y - 2), l.lineTo(x + P, Y - 2), l.stroke());
  for (var ve = P / u.length, q = Math.max(1, ve * 0.72), M = 0; M < u.length; M++) {
    var K = u[M], J = x + M * ve + ve / 2, ge = K.close >= K.open, we = ge ? "#f04438" : "#12b76a";
    l.strokeStyle = we, l.lineWidth = 1.2, l.beginPath(), l.moveTo(J, $(K.high)), l.lineTo(J, $(K.low)), l.stroke();
    var Le = $(K.open), V = $(K.close);
    l.fillStyle = we, l.fillRect(J - q / 2, Math.min(Le, V), q, Math.max(1, Math.abs(Le - V)));
  }
  var ee = Q + W / 2, Ae = (L > 0 ? L : 1e4) * 1.15;
  function Oe(G) {
    return ee - G / Ae * (W / 2 * 0.9);
  }
  if (Yt && W > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(x, Q, P, W), l.strokeStyle = "rgba(255,255,255,.28)", l.setLineDash([4, 4]), l.beginPath(), l.moveTo(x, ee), l.lineTo(x + P, ee), l.stroke(), l.setLineDash([]);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = x + M * ve + ve / 2;
      if (K.mainFlow != null) {
        var je = Oe(K.mainFlow), Ve = K.mainFlow >= 0 ? je : ee, We = Math.max(1, Math.abs(ee - je));
        l.fillStyle = K.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Ve, q, We);
      }
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#f04438", l.fillText("+" + Dn(Ae).replace("+", ""), x - 4, Q + 10), l.fillStyle = "#ffffff", l.fillText("主力", x - 4, ee + 3), l.fillStyle = "#12b76a", l.fillText("-" + Dn(Ae).replace("+", ""), x - 4, Q + W - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("净流入", x - 4, Q + 21), l.fillText("净流出", x - 4, Q + W - 14), l.textAlign = "left", l.fillText("0", x + 4, ee + 3);
  }
  if (ne > 0 && fe > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(x, Y, P, fe);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = x + M * ve + ve / 2, ge = K.close >= K.open, ke = K.amt / ne * fe * 0.88;
      l.fillStyle = ge ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Y + fe - ke, q, ke);
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText(Ca(ne), x - 4, Y + 10), l.fillText("0", x - 4, Y + fe - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("成交额", x - 4, Y + 21);
  }
  function st(G, le) {
    l.strokeStyle = le, l.lineWidth = 1.5, l.beginPath();
    for (var ze = !1, ae = 0; ae < G.length; ae++)
      if (G[ae] != null) {
        var oe = x + ae * ve + ve / 2, Qt = $(G[ae]);
        ze ? l.lineTo(oe, Qt) : (l.moveTo(oe, Qt), ze = !0);
      }
    l.stroke();
  }
  st(p, "#eab308"), st(f, "#38bdf8"), st(c, "#a855f7"), l.textAlign = "right", l.fillStyle = "#d1d5db", l.font = "11px sans-serif";
  for (var se = 0; se < 5; se++)
    l.fillText((N - se * (N - H) / 4).toFixed(2), x - 4, C + se * B / 4 + 4);
  l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#d1d5db";
  for (var He = Math.max(1, Math.floor(u.length / 4)), M = 0; M < u.length; M += He)
    l.fillText(u[M].date, x + M * ve + ve / 2, i - S + 14);
  if (T) {
    var rt = s + (t >= 0 && t < u.length ? t : u.length - 1), _e = l0(rt);
    if (_e) {
      var zt = e[rt].close, Tt = Ur, Je = Tt.bins;
      l.fillStyle = "rgba(255,255,255,.035)", l.fillRect(I, C, k, B);
      for (var vt = 0, de = 0; de < Je; de++)
        _e.dist[de] > vt && (vt = _e.dist[de]);
      if (vt > 0)
        for (var ke = Math.max(1, B * _e.binW / (N - H)), de = 0; de < Je; de++) {
          var gt = _e.dist[de];
          if (!(gt <= 0)) {
            var Vt = Tt.pMin + (de + 0.5) * _e.binW;
            if (!(Vt < H || Vt > N)) {
              var ie = $(Vt), Se = gt / vt * (k - 4);
              l.fillStyle = Vt <= zt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", l.fillRect(I + 2, ie - ke / 2, Se, Math.max(1, ke - 0.5));
            }
          }
        }
      l.strokeStyle = "rgba(250,204,21,.75)", l.lineWidth = 1, l.setLineDash([3, 3]);
      var ut = $(_e.avgCost);
      ut >= C && ut <= C + B && (l.beginPath(), l.moveTo(I, ut), l.lineTo(I + k, ut), l.stroke(), l.textAlign = "right", l.font = "9px sans-serif", l.fillStyle = "#facc15", l.fillText("成本 " + _e.avgCost.toFixed(2), I + k - 2, ut - 3)), l.setLineDash([]), l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText("筹码分布", I + k / 2, C + 13);
      var Ct = C + B;
      l.fillStyle = "#d1d5db", l.fillText("获利 " + (_e.profit * 100).toFixed(1) + "%", I + k / 2, Ct + 15), l.fillText("成本 " + _e.avgCost.toFixed(2), I + k / 2, Ct + 30), l.font = "9px sans-serif", l.fillText("90%[" + _e.p05.toFixed(2) + "~" + _e.p95.toFixed(2) + "]", I + k / 2, Ct + 44);
    }
  }
  var nn = (T ? I + k : o - 10) - 59, Qn = C + B + 58;
  l.textAlign = "center", l.font = "9px sans-serif";
  function E(G, le) {
    Qn <= i - 6 && (l.fillStyle = le, l.fillText(G, nn, Qn)), Qn += 13;
  }
  if (ir > 0 && E("总市值 " + (ir < 1e4 ? ir.toFixed(0) + "亿" : (ir / 1e4).toFixed(2) + "万亿"), "#ffffff"), bn > 0 && E("流通市值 " + (bn < 1e4 ? bn.toFixed(0) + "亿" : (bn / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < u.length) {
    var K = u[t], J = x + t * ve + ve / 2, A = $(K.close);
    l.strokeStyle = "rgba(255,255,255,0.75)", l.lineWidth = 1, l.setLineDash([4, 4]), l.beginPath(), l.moveTo(J, C), l.lineTo(J, re), l.stroke(), l.beginPath(), l.moveTo(x, A), l.lineTo(T ? I + k : o - _, A), l.stroke(), l.setLineDash([]);
    var j = K.close >= K.open ? "#f04438" : "#12b76a";
    if (l.fillStyle = j, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 2, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.stroke(), Yt && W > 0 && K.mainFlow != null) {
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
var pi = !1;
function pu() {
  xe.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + fc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', dc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Pc() {
  if (!pi) {
    pi = !0;
    var e = $n();
    Ch(), Th(e).then(function(t) {
      if (pi = !1, zo(), !t.length) {
        pu();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), xe = [], e.forEach(function(r) {
        var l = n[r];
        l && xe.push(l);
      }), xc(), dn(), u0(), document.getElementById("stockCount").textContent = xe.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + fc() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', dc(), Lh(xe).then(function() {
        dn();
      });
    }).catch(function() {
      pi = !1, zo(), pu();
    });
  }
}
var Vl = "", Pr = null, bi = !1, hu = !1, Ni = "";
function _g() {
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
  e && (e.textContent = Ni === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function Mg(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, Cr(n), n.onclick = function(o) {
    o.target === n && o0();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", Vl = e, Pr = null, bi = !1, hu = !1, Ni = "", n.style.display = "flex", Tr(n), Ir();
  var r = _g();
  if (qf(e) && r)
    Ni = "fuyao", ed(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
      return o.json();
    }).then(function(o) {
      if (Vl !== e) return;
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
      Vl === e && (Pr = [], bi = !0, Ir());
    });
  else if (qf(e))
    hu = !0, Ir();
  else {
    Ni = "em", ed();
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
    var w = (m.date || "").split(" ")[0] || "--";
    r[w] || (r[w] = [], n.push(w)), r[w].push(m);
  });
  var l = ["日", "一", "二", "三", "四", "五", "六"];
  function o(m, w) {
    var v = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + m + " 12:00:00"), d = isNaN(v) ? "" : " 周" + l[v.getDay()];
    return It(m) + d + ' <span style="color:var(--muted);font-weight:400">' + w + "条</span>";
  }
  function i(m) {
    var w = m.type === "公告", v = m.type === "研报", d = w ? "background:rgba(56,189,248,.15);color:#38bdf8" : v ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", y = (m.date || "").split(" ")[1] || "", x = m.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + It(m.source) + "</span>" : "", C = m.url ? '<a href="' + It(m.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + It(m.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + It(m.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + d + '">' + (w ? "公告" : v ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + It(y) + "</span>" + x + "</div>" + C + "</div>";
  }
  var a = document.getElementById("newsModal"), s = a.firstElementChild;
  s.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var u = Math.ceil(t.length / 2) || 1, p = [];
  n.forEach(function(m) {
    for (var w = r[m], v = Math.max(1, Math.min(w.length, u)), d = 0; d < w.length; d += v) {
      var y = w.slice(d, d + v);
      p.push({ day: m, items: y, cnt: y.length });
    }
  });
  var f = [[], []], c = 0;
  p.forEach(function(m) {
    var w = c >= u ? 1 : 0;
    f[w].push(m), c += m.cnt;
  });
  function h(m) {
    return m.map(function(w) {
      return '<div style="text-align:center;font-size:11.5px;font-weight:700;color:#eab308;padding:2px 0 6px;position:sticky;top:-6px;background:var(--card)">' + o(w.day, w.cnt) + "</div>" + w.items.map(i).join("");
    }).join("");
  }
  function g(m, w) {
    return '<div style="flex:1 1 0;min-width:0;min-height:0;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;' + (w ? "padding-left:12px;border-left:1px solid var(--border)" : "padding-right:12px;border-right:1px solid var(--border)") + '">' + m + "</div>";
  }
  e.innerHTML = g(h(f[0]), !1) + g(h(f[1]), !0);
}
function o0() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function i0() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function a0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function Fc() {
  var e = Object.keys(Qr()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function Ig(e, t, n) {
  var r = Qr(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], cc(r), a0();
}
function Pg(e) {
  var t = Qr();
  delete t[e], cc(t), bc();
}
function Fg() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', Cr(e), e.onclick = function(t) {
    t.target === e && s0();
  }), bc(), e.style.display = "flex", Tr(e);
}
function s0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function bc() {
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
      var p = s && s.price ? s.price.toFixed(2) : "--", f = It(r[i] || i);
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + f + ' <span style="color:var(--muted);font-size:10px">' + It(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + p + '</b></span><input type="number" step="any" value="' + (a.hi || "") + `" placeholder="上限" onchange="setAlert('` + zn(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.hi && s && s.price >= a.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (a.lo || "") + `" placeholder="下限" onchange="setAlert('` + zn(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.lo && s && s.price <= a.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + zn(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function u0() {
  var e = Qr();
  if (Object.keys(e).length) {
    var t = i0(), n = [];
    xe.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && c0(n);
  }
}
var td = null;
function c0(e) {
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
Fc();
Pa();
var Ql = null;
function zo() {
  if (Ql && clearTimeout(Ql), Qo()) {
    Ql = setTimeout(zo, 2e3);
    return;
  }
  if (!Lt()) {
    Ql = setTimeout(zo, 6e4);
    return;
  }
  Ql = setTimeout(function() {
    Pc();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var gr = null, Fe = null;
function Cr(e) {
  (Fe || document.body).appendChild(e);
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
        var w = f[m];
        w && w.codes.indexOf(g) < 0 && w.codes.push(g);
      }));
    }), c.length && (Io = c), Ln = a, Pe && !Er(Pe) && (Pe = null);
  });
}
function Xr() {
  return bg().then(function() {
    $o(), dn();
  });
}
var hi = null;
function Ng() {
  if (hi) return hi;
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
  return n && (hi = { light: e, dark: t }), hi;
}
function Lg() {
  if (Fe) {
    var e = Ng(), t = e ? Cc() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var r = 0; r < n.length; r++) {
        var l = t[n[r][0]];
        l && Fe.style.setProperty(n[r][1], "hsl(" + l + ")");
      }
      t["--fg-primary"] && Fe.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && Fe.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var o = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], i = 0; i < o.length; i++) Fe.style.removeProperty(o[i]);
  }
}
var Lr = null;
function zg(e) {
  f0();
  var t = function() {
    Lr = null;
    var n = document.getElementById("klineModal");
    if (!(!n || n.style.display !== "flex" || e !== Bn)) {
      if (Qo()) {
        Lr = setTimeout(t, 3e4);
        return;
      }
      Ia(e), Lr = setTimeout(t, Lt() ? 6e5 : 36e5);
    }
  };
  Lr = setTimeout(t, Lt() ? 6e5 : 36e5);
}
function f0() {
  Lr && (clearTimeout(Lr), Lr = null);
}
var Li = null;
function Dg(e) {
  Li = e;
}
function Qo() {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    if (Li && (Li.offsetWidth === 0 || Li.offsetHeight === 0)) return !0;
  } catch {
  }
  if (!Fe) return !0;
  try {
    return Fe.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Bg = [
  ["getPriceAlerts", Qr],
  ["saveAlerts", cc],
  ["exportWatchlist", Uv],
  ["importWatchlistFile", $v],
  ["dataDateStr", fc],
  ["updTradeStatus", dc],
  ["isTradingTime", Lt],
  ["isIndexCode", Yr],
  ["isNoFlow", kr],
  ["isEtfCode", pc],
  ["formatMoneyUnit", Ca],
  ["saveSessionItem", Sn],
  ["getSessionItem", _a],
  ["themeCardBg", Sr],
  ["setupHdCanvas", Un],
  ["getList", $n],
  ["saveList", Yv],
  ["normalizeCode", wl],
  ["boardTagHtml", hc],
  ["toTQ", zl],
  ["parseQuoteText", Ko],
  ["fetchQuotes", Th],
  ["fetchMarketIndices", Ch],
  ["renderIndexBubbles", tu],
  ["openIndexModal", Gv],
  ["emJsonp", Wo],
  ["parseTxMinuteResp", nu],
  ["fetchIntraday", mc],
  ["fetch5DayTrends", _h],
  ["fetchEastmoney5DayTrends", Mh],
  ["fetchIntradayFundFlow", vc],
  ["fetchRemoteIntradayFundFlow", Ph],
  ["fetchDailyFundFlow", Fh],
  ["fetchRemoteDailyFundFlow", bh],
  ["fetchEMIndexKline", Nh],
  ["fetchEMStockKline", gc],
  ["fetchKlineProxy", yc],
  ["fetchKline", Uo],
  ["enrichMultiDayData", Lh],
  ["toggleDir", Jv],
  ["renderToggles", xc],
  ["toggleCol", Zv],
  ["toggleColDD", qv],
  ["closeColDD", la],
  ["fmt", zh],
  ["getDir", Dh],
  ["sortedData", Bh],
  ["buildGridCSS", Rh],
  ["render", dn],
  ["doSort", eg],
  ["loadGroups", tg],
  ["saveGroups", ng],
  ["tspGroupWrites", wc],
  ["tspGroupId", Dl],
  ["escHtml", It],
  ["escJs", zn],
  ["groupByName", Er],
  ["renderGroupBar", $o],
  ["updateTableH", kc],
  ["selectGroup", Ah],
  ["createGroup", rg],
  ["renameGroup", lg],
  ["deleteGroup", og],
  ["openBatchAddDialog", ig],
  ["closeBatchAdd", oa],
  ["batchToggleAll", ag],
  ["batchUpdateCount", Oh],
  ["batchAddConfirm", sg],
  ["loadSpark", jh],
  ["drawSpark", Hh],
  ["loadKlineThumb", Sc],
  ["drawKlineThumb", iu],
  ["formatFlowMoney", Dn],
  ["toggleFlowLine", Kh],
  ["updateHeaderFlowValues", Pl],
  ["getMinuteIndex", uo],
  ["refreshSparkData", ia],
  ["retrySparkFlow", Wh],
  ["bringModalFront", Tr],
  ["openSparkModal", Ma],
  ["closeSparkModal", su],
  ["onSparkHover", Uh],
  ["drawBigSpark", pn],
  ["toggle5dVolume", cg],
  ["update5dVolBtn", Tc],
  ["refresh5DayData", uu],
  ["open5DayModal", fg],
  ["parseAndPrepare5DayData", $h],
  ["close5DayModal", Vh],
  ["on5DayHover", Ii],
  ["draw5DayChart", xn],
  ["syncKlineBtnState", Pi],
  ["openKlineModal", Qh],
  ["loadKlineData", Ia],
  ["closeKlineModal", cu],
  ["loadKlineBoards", Yh],
  ["loadKlineEvents", dg],
  ["openSettingsModal", pg],
  ["closeSettingsModal", hg],
  ["saveProxyBase", mg],
  ["saveFuyaoKey", vg],
  ["applyAutoScale", Gh],
  ["toggleAutoScale", gg],
  ["getThemeMode", Vo],
  ["resolvedTheme", Cc],
  ["applyTheme", Pa],
  ["setThemeMode", Jh],
  ["cycleTheme", yg],
  ["redrawForScaleChange", xg],
  ["toggleWatch", wg],
  ["removeSparkUnderlay", _c],
  ["sparkFreezeUnderlay", qh],
  ["closeEtfHoldPop", Fa],
  ["sparkNameClick", Sg],
  ["ehSortBy", Eg],
  ["ehArrow", el],
  ["ehHeaderHtml", e0],
  ["renderEtfHoldRows", kl],
  ["applyEtfQuotes", t0],
  ["openEtfHoldPop", Mc],
  ["setKlineZoom", n0],
  ["calcMA", Fi],
  ["klineCandleAreaW", Ic],
  ["initChipDist", r0],
  ["computeChipDist", l0],
  ["onKlineHover", du],
  ["drawKlineChart", Zt],
  ["togglePin", Tg],
  ["addStock", Cg],
  ["showFetchError", pu],
  ["loadData", Pc],
  ["openNewsModal", Mg],
  ["renderNewsBody", Ir],
  ["closeNewsModal", o0],
  ["getAlertFired", i0],
  ["requestNotifyPermission", a0],
  ["updateAlertBadge", Fc],
  ["setAlert", Ig],
  ["removeAlert", Pg],
  ["openAlertModal", Fg],
  ["closeAlertModal", s0],
  ["renderAlertRows", bc],
  ["checkPriceAlerts", u0],
  ["fireAlertBanner", c0],
  ["scheduleNextRefresh", zo]
], Nc = "--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6", Rg = "#klineModal .kline-btn,#modal5d .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}#klineModal .kline-btn:hover,#klineModal .kline-btn.active,#modal5d .kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}";
function d0() {
  try {
    if (!document.getElementById("wl-charts-style")) {
      var e = document.createElement("style");
      e.id = "wl-charts-style", e.textContent = Rg, document.head.appendChild(e);
    }
  } catch {
  }
  try {
    Fe = document.body;
  } catch {
  }
  try {
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Bg.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  } catch {
  }
}
const Do = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), Ag = 12, nd = [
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
], p0 = {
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
}, h0 = {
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
  const n = e ? p0 : h0;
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
function Hg(e) {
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
function Kg(e) {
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
function m0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, a = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / a) * a, u = [];
  for (let p = s; p <= t + a * 1e-3; p += a) u.push(p);
  return u;
}
function v0(e) {
  if (!/^\d{6}$/.test(e)) return e;
  if (e.startsWith("920")) return e + ".BJ";
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function Wg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? "sh" + e : t === "4" || t === "8" ? "bj" + e : "sz" + e;
}
async function Ug(e) {
  let t = 0, n = 0;
  try {
    const r = await fetch(Do + "/astock/tencent_quote?list=" + Wg(e.code), { cache: "no-cache" }).then((o) => o.json()), l = Ko(r && r.raw || "")[0];
    l && (t = l.float_mcap_yi || 0, n = l.mcap_yi || 0);
  } catch {
  }
  try {
    Qh(v0(e.code), e.name, t, n);
  } catch (r) {
    console.error("打开日K失败", r);
  }
}
function $g(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    Ma(v0(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
  }
}
function Vg(e) {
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
    const n = Vg(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    id("/stock-analysis");
    return;
  }
  id(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function mi(e, t, n = "f62") {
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
    const l = await fetch(Do + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + Do + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function Qg(e) {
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
function Yg(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, a = X.useRef(null), s = X.useRef(null), u = X.useRef(null), p = X.useRef(null), f = X.useRef(-1), c = X.useRef([]), h = X.useRef(null), g = X.useRef(null);
  return h.current = e.onToggle || null, X.useEffect(() => {
    const m = s.current, w = u.current;
    function v() {
      const S = [];
      for (const T of n) {
        const _ = [];
        for (const b of t) {
          const I = b.data[T];
          I != null && !isNaN(I) && _.push({ t: b.t, v: I });
        }
        _.length && S.push({ code: T, name: l[T] || T, color: r[T] || "#94a3b8", pts: _ });
      }
      return S;
    }
    function d() {
      const S = s.current;
      if (!S) return;
      const T = S.getBoundingClientRect(), _ = window.devicePixelRatio || 1, b = T.width > 0 ? T.width : 860, I = T.height > 0 ? T.height : 420;
      S.width = Math.round(b * _), S.height = Math.round(I * _);
      const k = S.getContext("2d");
      k.setTransform(_, 0, 0, _, 0, 0), k.fillStyle = i.card, k.fillRect(0, 0, b, I);
      const P = v();
      if (!P.length) {
        k.fillStyle = i.muted, k.font = "13px sans-serif", k.textAlign = "center", k.textBaseline = "middle", k.fillText(o, b / 2, I / 2), p.current = null;
        return;
      }
      let F = 1 / 0, ue = -1 / 0, H = 1 / 0, N = -1 / 0;
      P.forEach((q) => q.pts.forEach((K) => {
        K.t < F && (F = K.t), K.t > ue && (ue = K.t), K.v < H && (H = K.v), K.v > N && (N = K.v);
      }));
      const ne = ue - F < 60, L = ad, M = 64, R = 16 + L, B = 16, W = 28, fe = b - M - R, Q = I - B - W;
      isFinite(H) || (H = -1e8, N = 1e8), H === N && (H -= 1e8, N += 1e8);
      const Y = (N - H) * 0.08;
      H -= Y, N += Y;
      const re = (q) => ne ? M + fe * 0.5 : M + Qg(q) / 239 * fe, $ = (q) => B + (N - q) / (N - H) * Q, se = m0(H, N, 5), Ne = se.length > 1 ? se[1] - se[0] : 1e8;
      k.font = "11px sans-serif", k.textAlign = "right", k.textBaseline = "middle", se.forEach((q) => {
        const K = $(q);
        k.strokeStyle = i.grid, k.beginPath(), k.moveTo(M, K), k.lineTo(b - R, K), k.stroke(), k.fillStyle = i.muted, k.fillText((q / 1e8).toFixed(Ne / 1e8 >= 1 ? 1 : 2), M - 8, K);
      }), H < 0 && N > 0 && (k.save(), k.setLineDash([4, 4]), k.strokeStyle = i.axisLine, k.beginPath(), k.moveTo(M, $(0)), k.lineTo(b - R, $(0)), k.stroke(), k.restore());
      const Ce = f.current, ve = Ce >= 0 && P[0] && P[0].pts[Ce] ? P[0].pts[Ce].t : null;
      if (ne)
        k.fillStyle = i.muted, k.font = "12px sans-serif", k.textAlign = "center", k.textBaseline = "top", k.fillText("交易时段每 30s 采样积累曲线 · 当前 " + os(F) + " 快照", b / 2, B + 4), k.fillText(os(F), re(F), I - W + 8);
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
            Oe = "right", je = b - R + 2;
          else if (Ae < M + 16 || Ae > b - R - 16) return;
          k.fillStyle = i.muted, k.textAlign = Oe, k.fillText(ee, je, I - W + 8), k.strokeStyle = i.gridSoft, k.beginPath(), k.moveTo(Ae, B), k.lineTo(Ae, I - W), k.stroke();
        }), k.textAlign = "center", c.current = [];
        const K = [];
        P.forEach((V) => {
          const ee = V.pts[V.pts.length - 1];
          K.push({ code: V.code, name: V.name, color: V.color, v: ee.v, ex: re(ee.t), ey: $(ee.v) });
        });
        const J = K.filter((V) => V.v >= 0).sort((V, ee) => ee.v - V.v).slice(0, 10).sort((V, ee) => V.ey - ee.ey), ge = K.filter((V) => V.v < 0).sort((V, ee) => V.v - ee.v).slice(0, 10).sort((V, ee) => V.ey - ee.ey), we = b - L + 8, Le = (V, ee, Ae) => {
          const Oe = V.length;
          if (!Oe) return;
          const je = Math.max(7.5, Math.min(8.5, (Ae - ee) / Oe - 3));
          V.forEach((Ve, We) => {
            const ke = ee + (Ae - ee) * (Oe === 1 ? 0.5 : (We + 0.5) / Oe), st = g.current === Ve.code, He = g.current != null && !st;
            k.strokeStyle = Ve.color, k.fillStyle = Ve.color, k.globalAlpha = st ? 1 : He ? 0.3 : 0.4, k.lineWidth = 1, k.beginPath(), k.moveTo(Math.min(Ve.ex + 4, we - 7), Ve.ey), k.lineTo(we - 5, ke), k.stroke();
            const _e = Ve.v >= 0 ? "#f04438" : "#12b76a";
            k.globalAlpha = He ? 0.3 : 1, k.beginPath(), k.arc(we - 3, ke, 2, 0, Math.PI * 2), k.fill(), k.font = (st ? "bold " : "") + je.toFixed(1) + "px sans-serif", k.textAlign = "left", k.textBaseline = "middle", k.fillStyle = "#ffffff", k.fillText("· " + Ve.name, we, ke);
            const zt = k.measureText("· " + Ve.name).width;
            k.fillStyle = _e, He || (k.font = "bold " + je.toFixed(1) + "px sans-serif"), k.fillText((Ve.v >= 0 ? "+" : "") + (Ve.v / 1e8).toFixed(2) + "亿", we + zt + 3, ke), k.globalAlpha = 1, c.current.push({ code: Ve.code, x: we - 8, y: ke - 8, w: L - 12, h: 16 });
          });
        };
        Le(J, B + 4, B + Q * 0.52), Le(ge, B + Q * 0.52 + 8, I - W - 2), ve != null && (k.save(), k.setLineDash([3, 3]), k.strokeStyle = i.hoverLine, k.beginPath(), k.moveTo(re(ve), B), k.lineTo(re(ve), I - W), k.stroke(), k.restore());
      }
      k.save(), k.beginPath(), k.rect(M, 0, fe, I - W), k.clip(), P.forEach((q) => {
        const K = g.current != null && g.current !== q.code;
        if (k.globalAlpha = K ? 0.3 : 1, k.strokeStyle = q.color, k.fillStyle = q.color, k.lineWidth = g.current === q.code ? 2.5 : 1.2, ne) {
          const J = q.pts[q.pts.length - 1];
          k.beginPath(), k.arc(re(J.t), $(J.v), 3.5, 0, Math.PI * 2), k.fill();
        } else if (k.beginPath(), q.pts.forEach((J, ge) => {
          const we = re(J.t), Le = $(J.v);
          ge === 0 ? k.moveTo(we, Le) : k.lineTo(we, Le);
        }), k.stroke(), ve != null) {
          let J = null, ge = 1 / 0;
          for (const we of q.pts) {
            const Le = Math.abs(we.t - ve);
            Le < ge && (ge = Le, J = we);
          }
          J && (k.beginPath(), k.arc(re(J.t), $(J.v), 3, 0, Math.PI * 2), k.fill());
        }
        k.globalAlpha = 1;
      }), k.restore(), p.current = { vis: P, X: re, single: ne };
    }
    function y(S) {
      const T = s.current, _ = T.getBoundingClientRect(), b = S.clientX - _.left, I = S.clientY - _.top;
      if (b > _.width - ad) {
        w.style.display = "none";
        const Y = c.current.find(($) => b >= $.x && b <= $.x + $.w && I >= $.y && I <= $.y + $.h), re = Y ? Y.code : null;
        re !== g.current && (g.current = re, d());
        return;
      }
      g.current && (g.current = null, d());
      const k = p.current;
      if (!k || k.single) return;
      const P = s.current, F = P.getBoundingClientRect(), ue = S.clientX - F.left, H = k.vis[0].pts;
      let N = -1, ne = 1 / 0;
      for (let Y = 0; Y < H.length; Y++) {
        const re = Math.abs(k.X(H[Y].t) - ue);
        re < ne && (ne = re, N = Y);
      }
      if (N < 0) return;
      f.current = N, d();
      const L = H[N].t, M = k.vis.map((Y) => {
        let re = null, $ = 1 / 0;
        for (const se of Y.pts) {
          const Ne = Math.abs(se.t - L);
          Ne < $ && ($ = Ne, re = se);
        }
        return re ? { name: Y.name, color: Y.color, v: re.v } : null;
      }).filter((Y) => Y != null).sort((Y, re) => re.v - Y.v);
      let R = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + os(H[N].t) + " · 累计主力净流入</div>";
      M.forEach((Y) => {
        R += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + Y.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + Y.name + '</span><span style="margin-left:auto;color:' + (Y.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Lc(Y.v) + "</span></div>";
      }), w.innerHTML = R, w.style.display = "block";
      const B = w.offsetWidth, W = w.offsetHeight;
      let fe = k.X(H[N].t) + 14;
      fe + B > F.width - 8 && (fe = k.X(H[N].t) - B - 14);
      let Q = S.clientY - F.top - W / 2;
      Q < 6 && (Q = 6), Q + W > F.height - 6 && (Q = F.height - W - 6), w.style.left = fe + "px", w.style.top = Q + "px";
    }
    function x() {
      f.current = -1, g.current = null, w.style.display = "none", d();
    }
    d(), m.addEventListener("mousemove", y), m.addEventListener("mouseleave", x);
    const C = new ResizeObserver(d);
    return C.observe(a.current), () => {
      m.removeEventListener("mousemove", y), m.removeEventListener("mouseleave", x), C.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ D.jsxs("div", { ref: a, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: U.card, border: "1px solid " + U.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsx("canvas", { ref: s, onClick: (m) => {
      const w = m.target.getBoundingClientRect(), v = m.clientX - w.left, d = m.clientY - w.top, y = c.current.find((x) => v >= x.x && v <= x.x + x.w && d >= x.y && d <= x.y + x.h);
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
  const { title: t, rows: n, metric: r, kind: l, sel: o, colors: i, onToggle: a, onOpen: s, boardMap: u } = e, p = l !== "stock", f = r === "f164", c = l === "stock", h = f ? c ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px 56px 26px" : c ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px 26px", g = (w) => w == null ? U.muted : w >= 0 ? U.up : U.down, m = {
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
      n.length === 0 ? /* @__PURE__ */ D.jsx("div", { style: { textAlign: "center", padding: 16, color: U.muted, fontSize: 12 }, children: "暂无数据" }) : n.map((w, v) => {
        const d = !!o[w.code], y = l === "stock" ? "个股" : l === "industry" ? "行业" : "概念";
        return /* @__PURE__ */ D.jsxs("div", { style: {
          display: "grid",
          gridTemplateColumns: h,
          gap: 4,
          alignItems: "center",
          padding: "4px 8px",
          fontSize: 12,
          borderBottom: "1px solid " + U.borderSoft,
          background: d ? "rgba(139,92,246,.10)" : void 0
        }, children: [
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: U.muted, fontVariantNumeric: "tabular-nums" }, children: v + 1 }),
          /* @__PURE__ */ D.jsx("span", { children: /* @__PURE__ */ D.jsx("span", { style: { width: 7, height: 7, borderRadius: "50%", display: "inline-block", background: d ? i[w.code] || "#94a3b8" : "transparent" } }) }),
          /* @__PURE__ */ D.jsxs(
            "span",
            {
              title: c ? "点击查看日K线图" : "查看" + y + "详情",
              onClick: () => c ? Ug(w) : s(w),
              style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
              onMouseEnter: (x) => {
                x.currentTarget.style.color = U.accent;
              },
              onMouseLeave: (x) => {
                x.currentTarget.style.color = "";
              },
              children: [
                w.name,
                /* @__PURE__ */ D.jsx("span", { style: { color: U.muted, fontSize: 10, marginLeft: 4, fontVariantNumeric: "tabular-nums" }, children: w.code })
              ]
            }
          ),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: Kg(w.price) }),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: g(f ? w.main5 : w.main) }, children: Lc(f ? w.main5 : w.main) }),
          !f && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(w.ratio) }, children: ld(w.ratio) }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              title: c ? "点击查看分时图" : void 0,
              onClick: c ? () => $g(w) : void 0,
              onMouseEnter: c ? (x) => {
                x.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: c ? (x) => {
                x.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(w.pct), cursor: c ? "pointer" : void 0 },
              children: ld(w.pct)
            }
          ),
          c && (() => {
            const x = u ? u.industry[w.code] : null, C = u ? u.concepts[w.code] || [] : [], S = C.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
              /* @__PURE__ */ D.jsx("span", { title: x || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: x || "--" }),
              /* @__PURE__ */ D.jsx("span", { title: C.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: S })
            ] });
          })(),
          l === "industry" && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: U.muted, fontSize: 11 }, children: w.up_cnt != null && w.dn_cnt != null ? `${w.up_cnt}/${w.dn_cnt}` : "--" }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              onClick: p ? () => a(w.code) : void 0,
              title: p ? d ? "从曲线移除" : "加入曲线" : "个股无资金曲线",
              style: {
                textAlign: "center",
                cursor: p ? "pointer" : "default",
                color: d ? U.accent : p ? U.muted : U.dim,
                fontWeight: d ? 700 : 400
              },
              children: d ? "●" : p ? "+" : "—"
            }
          )
        ] }, w.code);
      })
    ] })
  ] });
}
function Gg(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function ud(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function ss(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: a, night: s } = e, u = X.useRef(null), p = X.useRef(null), f = X.useRef(null), c = X.useRef(null), h = X.useRef(-1), g = X.useRef(i);
  return g.current = i, X.useEffect(() => {
    const m = p.current, w = f.current;
    function v() {
      const T = p.current;
      if (!T) return;
      const _ = T.getBoundingClientRect(), b = Math.max(window.devicePixelRatio || 1, 1.5), I = _.width > 0 ? _.width : 320, k = _.height > 0 ? _.height : 140;
      T.width = Math.round(I * b), T.height = Math.round(k * b);
      const P = T.getContext("2d");
      P.setTransform(b, 0, 0, b, 0, 0);
      const F = r.filter((Q) => Q.v != null && !isNaN(Q.v)), ue = 36, H = 8, N = 4, ne = 18, L = I - ue - H, M = k - N - ne, R = k - ne;
      if (c.current = F.length ? { bars: F, slot: L / F.length, padL: ue } : null, !F.length) {
        P.fillStyle = a.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", I / 2, k / 2);
        return;
      }
      const B = L / F.length, W = Math.max(...F.map((Q) => Math.abs(Q.v))) || 1, fe = (M - 13) / W;
      P.textBaseline = "middle";
      for (const Q of m0(0, W, 4)) {
        if (Q <= 0) continue;
        const Y = R - Q * fe;
        P.strokeStyle = a.gridSoft, P.beginPath(), P.moveTo(ue, Y), P.lineTo(I - H, Y), P.stroke(), P.fillStyle = a.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((Q / 1e8).toFixed(Q / 1e8 >= 10 ? 0 : 1) + "亿", ue - 4, Y);
      }
      P.strokeStyle = a.axisLine, P.beginPath(), P.moveTo(ue - 2, R + 0.5), P.lineTo(I - H, R + 0.5), P.stroke(), F.forEach((Q, Y) => {
        const re = Q.v, $ = Math.min(B * 0.62, 34), se = ue + Y * B + (B - $) / 2, Ne = Math.max(2, Math.abs(re) * fe), Ce = R - Ne, ve = re >= 0 ? U.up : U.down, q = P.createLinearGradient(0, Ce, 0, R);
        if (q.addColorStop(0, ve), q.addColorStop(1, re >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = q, ud(P, se, Ce, $, Ne, 3), P.fill(), h.current === Y && (P.strokeStyle = a.hoverStroke, P.lineWidth = 1, ud(P, se + 0.5, Ce + 0.5, $ - 1, Ne, 3), P.stroke()), P.fillStyle = ve, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(Gg(re), se + $ / 2, Ce - 7), Q.pct != null && !isNaN(Q.pct)) {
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
    function d(T) {
      const _ = c.current;
      if (!_) return -1;
      const b = p.current, I = b.getBoundingClientRect(), k = Math.floor((T.clientX - I.left - _.padL) / _.slot);
      return k >= 0 && k < _.bars.length ? k : -1;
    }
    function y(T) {
      const _ = d(T);
      if (_ !== h.current && (h.current = _, v()), _ < 0) {
        w.style.display = "none";
        return;
      }
      const b = c.current.bars[_], I = b.v, k = I >= 0 ? "#ef4444" : "#22c55e";
      w.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + b.name + '</span><span style="color:' + a.muted + ';font-size:10px">' + b.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + k + '">' + Lc(I) + (b.pct != null && !isNaN(b.pct) ? '<span style="color:' + a.muted + '"> · 涨跌幅 </span><span style="color:' + (b.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (b.pct >= 0 ? "+" : "") + b.pct.toFixed(2) + "%</span>" : "") + "</div>" + (b.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + a.muted + '">主力净流入占比 </span><span style="color:' + k + '">' + b.ratio.toFixed(2) + "%</span></div>" : ""), w.style.display = "block";
      const P = p.current, F = P.getBoundingClientRect(), ue = w.offsetWidth, H = w.offsetHeight;
      let N = T.clientX - F.left + 12, ne = T.clientY - F.top - H - 8;
      N + ue > F.width - 6 && (N = T.clientX - F.left - ue - 12), N < 4 && (N = 4), ne < 4 && (ne = T.clientY - F.top + 16), ne + H > F.height - 2 && (ne = F.height - H - 2), ne < 2 && (ne = 2), w.style.left = N + "px", w.style.top = ne + "px";
    }
    function x() {
      h.current !== -1 && (h.current = -1, v()), w.style.display = "none";
    }
    function C() {
      const T = c.current;
      T && h.current >= 0 && g.current(T.bars[h.current]);
    }
    v(), m.addEventListener("mousemove", y), m.addEventListener("mouseleave", x), m.addEventListener("click", C);
    const S = new ResizeObserver(v);
    return u.current && S.observe(u.current), () => {
      m.removeEventListener("mousemove", y), m.removeEventListener("mouseleave", x), m.removeEventListener("click", C), S.disconnect();
    };
  }, [r, l, o, a]), /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minHeight: 0, display: "flex", flexDirection: "column", background: U.card, border: "1px solid " + U.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + U.borderSoft }, children: [
      /* @__PURE__ */ D.jsx("span", { title: "红=净流入 绿=净流出", style: { width: 14, height: 8, borderRadius: 2, flex: "none", background: "linear-gradient(90deg,#ef4444 50%,#22c55e 50%)" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11.5, fontWeight: 600 }, children: t }),
      /* @__PURE__ */ D.jsx("span", { style: { marginLeft: "auto", fontSize: 10, color: U.muted }, children: n })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { ref: u, style: { position: "relative", flex: "1 1 auto", minHeight: 0 }, children: [
      /* @__PURE__ */ D.jsx("canvas", { ref: p, style: { display: "block", width: "100%", height: "100%", cursor: "pointer" } }),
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
function Xg() {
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
  }), [g, m] = X.useState({ stock: null, industry: null, concept: null }), [w, v] = X.useState("local"), [d, y] = X.useState(() => {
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
  const [x, C] = X.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}") || {};
    } catch {
      return {};
    }
  });
  X.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.curveHide", JSON.stringify(x));
    } catch {
    }
  }, [x]);
  const [S, T] = X.useState(""), [_, b] = X.useState(!1), [I, k] = X.useState(!1), P = X.useRef({}), F = X.useRef(0), ue = X.useRef(!1), H = X.useRef({ industry: null, concept: null }), N = X.useRef(null), [ne, L] = X.useState(null), [M, R] = X.useState(null), [B, W] = X.useState(() => {
    try {
      const E = localStorage.getItem("moneyflow.theme");
      if (E === "dark" || E === "light") return E;
    } catch {
    }
    return "host";
  }), fe = X.useRef(0);
  function Q(E) {
    P.current[E] || (P.current[E] = nd[F.current++ % nd.length]);
  }
  function Y(E) {
    o(E.samples), a(E.names), u(E.count), f(E.date), k(E.trading);
  }
  async function re(E, A = !1) {
    if (A) {
      const le = H.current[E];
      if (le) {
        Y(le);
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
    const j = l.length ? l[l.length - 1] : null, G = A.filter((le) => !(j && j.data[le] != null) && !Ne.current[le]);
    if (G.length) {
      G.forEach((le) => {
        Ne.current[le] = !0;
      });
      try {
        const ze = (await Promise.all(G.map(async (ae) => {
          const oe = await qr("/em/fflow?secid=90." + ae + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: ae, rows: oe && oe.rows || [] };
        }))).filter((ae) => ae.rows.length);
        if (!ze.length) return;
        o((ae) => {
          const oe = {};
          ae.forEach((_t) => {
            oe[_t.t] = { ..._t.data };
          });
          const Qt = od();
          return ze.forEach(({ code: _t, rows: Jr }) => {
            Jr.forEach((Yn) => {
              const En = String(Yn.date || "");
              if (!En.startsWith(Qt)) return;
              const rn = Math.floor(new Date(En.replace(" ", "T")).getTime() / 1e3);
              oe[rn] || (oe[rn] = {}), oe[rn][_t] = Number(Yn.main) || 0;
            });
          }), Object.keys(oe).map(Number).sort((_t, Jr) => _t - Jr).map((_t) => ({ t: _t, data: oe[_t] }));
        });
      } catch {
      }
    }
  }
  async function ve(E) {
    if ($.current) return;
    const A = [.../* @__PURE__ */ new Set([
      ...Object.keys(d).filter((le) => le.startsWith("BK")),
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
      const ae = String(ze[0].rows[ze[0].rows.length - 1].date).slice(0, 10), oe = {};
      ze.forEach(({ code: Qe, rows: Gn }) => {
        Gn.forEach((zc) => {
          const Dc = String(zc.date || "");
          if (!Dc.startsWith(ae)) return;
          const ba = Math.floor(new Date(Dc.replace(" ", "T")).getTime() / 1e3);
          oe[ba] || (oe[ba] = {}), oe[ba][Qe] = Number(zc.main) || 0;
        });
      });
      const Qt = Object.keys(oe).map(Number).sort((Qe, Gn) => Qe - Gn);
      if (!Qt.length) return;
      const _t = Qt.filter((Qe) => ze.every(({ code: Gn }) => oe[Qe][Gn] != null)), Yn = (_t.length >= 2 ? _t : Qt).map((Qe) => ({ t: Qe, data: oe[Qe] })), En = {}, rn = g[E];
      (rn ? [...rn.rowsIn, ...rn.rowsOut] : []).forEach((Qe) => {
        Qe.name && (En[Qe.code] = Qe.name);
      });
      const Bl = {
        samples: Yn,
        names: En,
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
      const le = {};
      E.forEach((ze, ae) => {
        const oe = j[ae * 2], Qt = j[ae * 2 + 1];
        le[ze] = {
          total: oe.total,
          ts: oe.ts,
          metric: G ? G(ae) : String(oe.metric || "f62"),
          rowsIn: oe.rows || [],
          rowsOut: Qt.rows || []
        };
      }), m(le);
    };
    try {
      const j = await Promise.all(E.flatMap((G) => [
        qr("/api/rank?kind=" + G + "&po=1"),
        qr("/api/rank?kind=" + G + "&po=0")
      ]));
      return A(j), k(!!j[0].trading), v("local"), "local";
    } catch {
      let G = await Promise.all(E.flatMap((le) => [mi(le, "1"), mi(le, "0")]));
      return G.every((le) => !(le.rows || []).some((ze) => ze.main != null)) && G.some((le) => (le.rows || []).some((ze) => ze.main5 != null)) ? (G = await Promise.all(E.flatMap((le) => [mi(le, "1", "f164"), mi(le, "0", "f164")])), A(G, () => "f164")) : A(G, () => "f62"), k(!1), v("jsonp"), "jsonp";
    }
  }
  const J = X.useRef(!1);
  async function ge(E = e) {
    if (!J.current) {
      J.current = !0, b(!0);
      try {
        await Promise.all([
          re(E),
          K().catch(() => {
          })
        ]), c || await q();
        const A = H.current[E];
        (!A || A.count === 0) && await ve(E).catch(() => {
        });
        {
          const j = g[E], G = [];
          j && (j.rowsIn.slice(0, 10).forEach((le) => {
            le.main != null && G.push(le.code);
          }), j.rowsOut.slice(0, 10).forEach((le) => {
            le.main != null && G.push(le.code);
          })), Object.keys(d).forEach((le) => {
            G.includes(le) || G.push(le);
          }), G.length && await Ce(E, G);
        }
        T(""), fe.current = 0;
      } catch (A) {
        fe.current = Date.now(), T(String((A == null ? void 0 : A.message) || A) + " — 请启动 moneyflow_service.py (双击 启动资金流服务.bat)");
      } finally {
        J.current = !1, b(!1);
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
  const Le = ne ?? !0, V = X.useMemo(() => B === "host" && M ? M : Le ? p0 : h0, [B, M, Le]);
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
          const le = jg(G);
          le != null && le < 0.5 === E && (A = Og(E, j));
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
    const E = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", Do);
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
  const je = ne == null ? {} : {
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
    P.current = {}, F.current = 0, ue.current = !1;
    const A = H.current[E];
    A ? (Y(A), A.count || await ve(E).catch(() => {
    }), rd() && re(E).catch(() => {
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
    if (d[E]) {
      st(E);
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
  function st(E) {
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
    background: E ? U.accent : "transparent",
    color: E ? "#fff" : U.muted,
    border: "none",
    padding: "4px 11px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }), rt = {
    background: U.card,
    border: "1px solid " + U.border,
    color: U.text,
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }, _e = Object.keys(d), zt = [], Tt = [], Je = g[e];
  Je && (Je.rowsIn.slice(0, 10).forEach((E) => {
    E.main != null && zt.push(E.code);
  }), Je.rowsOut.slice(0, 10).forEach((E) => {
    E.main != null && Tt.push(E.code);
  }));
  const vt = [];
  [...zt, ...Tt, ..._e].forEach((E) => {
    !x[E] && !vt.includes(E) && vt.push(E);
  }), vt.forEach((E) => Q(E));
  const de = g[n];
  function gt(E, A) {
    const j = g[E];
    if (!j) return [];
    const G = j.metric === "f164", le = (ae) => G ? ae.main5 : ae.main, ze = (ae) => ae.slice(0, A).map((oe) => ({ code: oe.code, name: oe.name, v: le(oe), ratio: oe.ratio, pct: oe.pct })).filter((oe) => oe.v != null && !isNaN(oe.v));
    return [...ze(j.rowsIn), ...ze(j.rowsOut)];
  }
  const Vt = (E, A) => {
    var j;
    return "净流入/净流出 前" + A + (((j = g[E]) == null ? void 0 : j.metric) === "f164" ? " · 5日" : "");
  }, ie = (E) => (A) => is({ code: A.code, name: A.name }, E), Se = S ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : de ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: U.chip, bc: U.border, fg: U.muted }, ut = { stock: "个股", industry: "行业", concept: "概念" }[n], Ct = (de == null ? void 0 : de.metric) === "f164", nn = w === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", Qn = S || (de ? _ ? "刷新中…" : `${ut} ${de.total} 个 · 曲线${p && p !== od() ? `(${p.slice(4, 6)}-${p.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (Ct ? " · 今日未生成(按5日主力)" : "") + nn : "初始化…");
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
          style: { ...rt, ...B === "host" ? { borderColor: V.accent, color: V.text, background: V.chip } : {} },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环切换 (独立于面板, 不影响面板)",
          onClick: Oe,
          children: B === "host" ? "🖥 跟随面板" : Le ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ D.jsx("button", { style: rt, title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", onClick: Ae, children: "⚙ 代理" }),
      /* @__PURE__ */ D.jsx("button", { style: rt, disabled: _, onClick: () => ge(), children: "立即刷新" })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 auto", minHeight: 0, margin: "8px 12px 0", display: "flex", gap: 8 }, children: [
      /* @__PURE__ */ D.jsx(
        Yg,
        {
          samples: l,
          selKeys: vt,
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
            bars: gt("industry", 5),
            sel: d,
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
            bars: gt("concept", 5),
            sel: d,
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
        bars: gt("stock", 15),
        sel: d,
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
          sel: d,
          colors: P.current,
          onToggle: st,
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
          sel: d,
          colors: P.current,
          onToggle: st,
          boardMap: c,
          onOpen: (E) => is(E, n)
        }
      )
    ] }) : /* @__PURE__ */ D.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + U.borderSoft, borderRadius: 10, background: U.card, color: U.muted, fontSize: 13 }, children: S ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", textAlign: "center", color: U.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ D.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Ae, children: Do }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const Jg = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = Sh(e);
        return Dg(e), t.render(/* @__PURE__ */ D.jsx(Xg, {})), () => {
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
  Jg as default
};
