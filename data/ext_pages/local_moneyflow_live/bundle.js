var pd = { exports: {} }, ca = {}, hd = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ao = Symbol.for("react.element"), x0 = Symbol.for("react.portal"), w0 = Symbol.for("react.fragment"), k0 = Symbol.for("react.strict_mode"), S0 = Symbol.for("react.profiler"), E0 = Symbol.for("react.provider"), T0 = Symbol.for("react.context"), C0 = Symbol.for("react.forward_ref"), _0 = Symbol.for("react.suspense"), M0 = Symbol.for("react.memo"), I0 = Symbol.for("react.lazy"), Oc = Symbol.iterator;
function P0(e) {
  return e === null || typeof e != "object" ? null : (e = Oc && e[Oc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var md = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, vd = Object.assign, gd = {};
function bl(e, t, n) {
  this.props = e, this.context = t, this.refs = gd, this.updater = n || md;
}
bl.prototype.isReactComponent = {};
bl.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
bl.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function yd() {
}
yd.prototype = bl.prototype;
function yu(e, t, n) {
  this.props = e, this.context = t, this.refs = gd, this.updater = n || md;
}
var xu = yu.prototype = new yd();
xu.constructor = yu;
vd(xu, bl.prototype);
xu.isPureReactComponent = !0;
var jc = Array.isArray, xd = Object.prototype.hasOwnProperty, wu = { current: null }, wd = { key: !0, ref: !0, __self: !0, __source: !0 };
function kd(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) xd.call(t, r) && !wd.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var s = Array(a), u = 0; u < a; u++) s[u] = arguments[u + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in a = e.defaultProps, a) l[r] === void 0 && (l[r] = a[r]);
  return { $$typeof: Ao, type: e, key: o, ref: i, props: l, _owner: wu.current };
}
function F0(e, t) {
  return { $$typeof: Ao, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function ku(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Ao;
}
function b0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Hc = /\/+/g;
function Da(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? b0("" + e.key) : t.toString(36);
}
function yi(e, t, n, r, l) {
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
        case Ao:
        case x0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Da(i, 0) : r, jc(l) ? (n = "", e != null && (n = e.replace(Hc, "$&/") + "/"), yi(l, t, n, "", function(u) {
    return u;
  })) : l != null && (ku(l) && (l = F0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Hc, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", jc(e)) for (var a = 0; a < e.length; a++) {
    o = e[a];
    var s = r + Da(o, a);
    i += yi(o, t, n, s, l);
  }
  else if (s = P0(e), typeof s == "function") for (e = s.call(e), a = 0; !(o = e.next()).done; ) o = o.value, s = r + Da(o, a++), i += yi(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Xo(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return yi(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function N0(e) {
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
var Et = { current: null }, xi = { transition: null }, L0 = { ReactCurrentDispatcher: Et, ReactCurrentBatchConfig: xi, ReactCurrentOwner: wu };
function Sd() {
  throw Error("act(...) is not supported in production builds of React.");
}
ce.Children = { map: Xo, forEach: function(e, t, n) {
  Xo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Xo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Xo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!ku(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
ce.Component = bl;
ce.Fragment = w0;
ce.Profiler = S0;
ce.PureComponent = yu;
ce.StrictMode = k0;
ce.Suspense = _0;
ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = L0;
ce.act = Sd;
ce.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = vd({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = wu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
    for (s in t) xd.call(t, s) && !wd.hasOwnProperty(s) && (r[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    a = Array(s);
    for (var u = 0; u < s; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: Ao, type: e.type, key: l, ref: o, props: r, _owner: i };
};
ce.createContext = function(e) {
  return e = { $$typeof: T0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: E0, _context: e }, e.Consumer = e;
};
ce.createElement = kd;
ce.createFactory = function(e) {
  var t = kd.bind(null, e);
  return t.type = e, t;
};
ce.createRef = function() {
  return { current: null };
};
ce.forwardRef = function(e) {
  return { $$typeof: C0, render: e };
};
ce.isValidElement = ku;
ce.lazy = function(e) {
  return { $$typeof: I0, _payload: { _status: -1, _result: e }, _init: N0 };
};
ce.memo = function(e, t) {
  return { $$typeof: M0, type: e, compare: t === void 0 ? null : t };
};
ce.startTransition = function(e) {
  var t = xi.transition;
  xi.transition = {};
  try {
    e();
  } finally {
    xi.transition = t;
  }
};
ce.unstable_act = Sd;
ce.useCallback = function(e, t) {
  return Et.current.useCallback(e, t);
};
ce.useContext = function(e) {
  return Et.current.useContext(e);
};
ce.useDebugValue = function() {
};
ce.useDeferredValue = function(e) {
  return Et.current.useDeferredValue(e);
};
ce.useEffect = function(e, t) {
  return Et.current.useEffect(e, t);
};
ce.useId = function() {
  return Et.current.useId();
};
ce.useImperativeHandle = function(e, t, n) {
  return Et.current.useImperativeHandle(e, t, n);
};
ce.useInsertionEffect = function(e, t) {
  return Et.current.useInsertionEffect(e, t);
};
ce.useLayoutEffect = function(e, t) {
  return Et.current.useLayoutEffect(e, t);
};
ce.useMemo = function(e, t) {
  return Et.current.useMemo(e, t);
};
ce.useReducer = function(e, t, n) {
  return Et.current.useReducer(e, t, n);
};
ce.useRef = function(e) {
  return Et.current.useRef(e);
};
ce.useState = function(e) {
  return Et.current.useState(e);
};
ce.useSyncExternalStore = function(e, t, n) {
  return Et.current.useSyncExternalStore(e, t, n);
};
ce.useTransition = function() {
  return Et.current.useTransition();
};
ce.version = "18.3.1";
hd.exports = ce;
var X = hd.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var z0 = X, D0 = Symbol.for("react.element"), B0 = Symbol.for("react.fragment"), R0 = Object.prototype.hasOwnProperty, A0 = z0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, O0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ed(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) R0.call(t, r) && !O0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: D0, type: e, key: o, ref: i, props: l, _owner: A0.current };
}
ca.Fragment = B0;
ca.jsx = Ed;
ca.jsxs = Ed;
pd.exports = ca;
var D = pd.exports, Td = { exports: {} }, $t = {}, Cd = { exports: {} }, _d = {};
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
  var s = [], u = [], f = 1, d = null, p = 3, m = !1, x = !1, g = !1, w = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function h(L) {
    for (var M = n(u); M !== null; ) {
      if (M.callback === null) r(u);
      else if (M.startTime <= L) r(u), M.sortIndex = M.expirationTime, t(s, M);
      else break;
      M = n(u);
    }
  }
  function y(L) {
    if (g = !1, h(L), !x) if (n(s) !== null) x = !0, N(S);
    else {
      var M = n(u);
      M !== null && ne(y, M.startTime - L);
    }
  }
  function S(L, M) {
    x = !1, g && (g = !1, v(_), _ = -1), m = !0;
    var R = p;
    try {
      for (h(M), d = n(s); d !== null && (!(d.expirationTime > M) || L && !E()); ) {
        var B = d.callback;
        if (typeof B == "function") {
          d.callback = null, p = d.priorityLevel;
          var W = B(d.expirationTime <= M);
          M = e.unstable_now(), typeof W == "function" ? d.callback = W : d === n(s) && r(s), h(M);
        } else r(s);
        d = n(s);
      }
      if (d !== null) var fe = !0;
      else {
        var Q = n(u);
        Q !== null && ne(y, Q.startTime - M), fe = !1;
      }
      return fe;
    } finally {
      d = null, p = R, m = !1;
    }
  }
  var k = !1, C = null, _ = -1, b = 5, I = -1;
  function E() {
    return !(e.unstable_now() - I < b);
  }
  function P() {
    if (C !== null) {
      var L = e.unstable_now();
      I = L;
      var M = !0;
      try {
        M = C(!0, L);
      } finally {
        M ? F() : (k = !1, C = null);
      }
    } else k = !1;
  }
  var F;
  if (typeof c == "function") F = function() {
    c(P);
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
    C = L, k || (k = !0, F());
  }
  function ne(L, M) {
    _ = w(function() {
      L(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
    L.callback = null;
  }, e.unstable_continueExecution = function() {
    x || m || (x = !0, N(S));
  }, e.unstable_forceFrameRate = function(L) {
    0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : b = 0 < L ? Math.floor(1e3 / L) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(L) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var M = 3;
        break;
      default:
        M = p;
    }
    var R = p;
    p = M;
    try {
      return L();
    } finally {
      p = R;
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
    var R = p;
    p = L;
    try {
      return M();
    } finally {
      p = R;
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
    return W = R + W, L = { id: f++, callback: M, priorityLevel: L, startTime: R, expirationTime: W, sortIndex: -1 }, R > B ? (L.sortIndex = R, t(u, L), n(s) === null && L === n(u) && (g ? (v(_), _ = -1) : g = !0, ne(y, R - B))) : (L.sortIndex = W, t(s, L), x || m || (x = !0, N(S))), L;
  }, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(L) {
    var M = p;
    return function() {
      var R = p;
      p = M;
      try {
        return L.apply(this, arguments);
      } finally {
        p = R;
      }
    };
  };
})(_d);
Cd.exports = _d;
var j0 = Cd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var H0 = X, Ut = j0;
function z(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Md = /* @__PURE__ */ new Set(), po = {};
function Vr(e, t) {
  El(e, t), El(e + "Capture", t);
}
function El(e, t) {
  for (po[e] = t, e = 0; e < t.length; e++) Md.add(t[e]);
}
var On = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ds = Object.prototype.hasOwnProperty, K0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Kc = {}, Wc = {};
function W0(e) {
  return ds.call(Wc, e) ? !0 : ds.call(Kc, e) ? !1 : K0.test(e) ? Wc[e] = !0 : (Kc[e] = !0, !1);
}
function U0(e, t, n, r) {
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
function $0(e, t, n, r) {
  if (t === null || typeof t > "u" || U0(e, t, n, r)) return !0;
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
function Tt(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var at = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  at[e] = new Tt(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  at[t] = new Tt(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  at[e] = new Tt(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  at[e] = new Tt(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  at[e] = new Tt(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  at[e] = new Tt(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  at[e] = new Tt(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  at[e] = new Tt(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  at[e] = new Tt(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Su = /[\-:]([a-z])/g;
function Eu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Su,
    Eu
  );
  at[t] = new Tt(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Su, Eu);
  at[t] = new Tt(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Su, Eu);
  at[t] = new Tt(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  at[e] = new Tt(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
at.xlinkHref = new Tt("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  at[e] = new Tt(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Tu(e, t, n, r) {
  var l = at.hasOwnProperty(t) ? at[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && ($0(t, n, l, r) && (n = null), r || l === null ? W0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Un = H0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Jo = Symbol.for("react.element"), nl = Symbol.for("react.portal"), rl = Symbol.for("react.fragment"), Cu = Symbol.for("react.strict_mode"), ps = Symbol.for("react.profiler"), Id = Symbol.for("react.provider"), Pd = Symbol.for("react.context"), _u = Symbol.for("react.forward_ref"), hs = Symbol.for("react.suspense"), ms = Symbol.for("react.suspense_list"), Mu = Symbol.for("react.memo"), er = Symbol.for("react.lazy"), Fd = Symbol.for("react.offscreen"), Uc = Symbol.iterator;
function Al(e) {
  return e === null || typeof e != "object" ? null : (e = Uc && e[Uc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Re = Object.assign, Ba;
function Gl(e) {
  if (Ba === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Ba = t && t[1] || "";
  }
  return `
` + Ba + e;
}
var Ra = !1;
function Aa(e, t) {
  if (!e || Ra) return "";
  Ra = !0;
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
    Ra = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Gl(e) : "";
}
function V0(e) {
  switch (e.tag) {
    case 5:
      return Gl(e.type);
    case 16:
      return Gl("Lazy");
    case 13:
      return Gl("Suspense");
    case 19:
      return Gl("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Aa(e.type, !1), e;
    case 11:
      return e = Aa(e.type.render, !1), e;
    case 1:
      return e = Aa(e.type, !0), e;
    default:
      return "";
  }
}
function vs(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case rl:
      return "Fragment";
    case nl:
      return "Portal";
    case ps:
      return "Profiler";
    case Cu:
      return "StrictMode";
    case hs:
      return "Suspense";
    case ms:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Pd:
      return (e.displayName || "Context") + ".Consumer";
    case Id:
      return (e._context.displayName || "Context") + ".Provider";
    case _u:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Mu:
      return t = e.displayName || null, t !== null ? t : vs(e.type) || "Memo";
    case er:
      t = e._payload, e = e._init;
      try {
        return vs(e(t));
      } catch {
      }
  }
  return null;
}
function Q0(e) {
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
      return vs(t);
    case 8:
      return t === Cu ? "StrictMode" : "Mode";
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
function vr(e) {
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
function bd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Y0(e) {
  var t = bd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Zo(e) {
  e._valueTracker || (e._valueTracker = Y0(e));
}
function Nd(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = bd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Bi(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function gs(e, t) {
  var n = t.checked;
  return Re({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function $c(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = vr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Ld(e, t) {
  t = t.checked, t != null && Tu(e, "checked", t, !1);
}
function ys(e, t) {
  Ld(e, t);
  var n = vr(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? xs(e, t.type, n) : t.hasOwnProperty("defaultValue") && xs(e, t.type, vr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Vc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function xs(e, t, n) {
  (t !== "number" || Bi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Xl = Array.isArray;
function ml(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + vr(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function ws(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(z(91));
  return Re({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Qc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(z(92));
      if (Xl(n)) {
        if (1 < n.length) throw Error(z(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: vr(n) };
}
function zd(e, t) {
  var n = vr(t.value), r = vr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Yc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Dd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ks(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Dd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var qo, Bd = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (qo = qo || document.createElement("div"), qo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = qo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function ho(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var eo = {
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
}, G0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(eo).forEach(function(e) {
  G0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), eo[t] = eo[e];
  });
});
function Rd(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || eo.hasOwnProperty(e) && eo[e] ? ("" + t).trim() : t + "px";
}
function Ad(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Rd(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var X0 = Re({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Ss(e, t) {
  if (t) {
    if (X0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(z(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(z(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(z(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(z(62));
  }
}
function Es(e, t) {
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
function Iu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Cs = null, vl = null, gl = null;
function Gc(e) {
  if (e = Ho(e)) {
    if (typeof Cs != "function") throw Error(z(280));
    var t = e.stateNode;
    t && (t = ma(t), Cs(e.stateNode, e.type, t));
  }
}
function Od(e) {
  vl ? gl ? gl.push(e) : gl = [e] : vl = e;
}
function jd() {
  if (vl) {
    var e = vl, t = gl;
    if (gl = vl = null, Gc(e), t) for (e = 0; e < t.length; e++) Gc(t[e]);
  }
}
function Hd(e, t) {
  return e(t);
}
function Kd() {
}
var Oa = !1;
function Wd(e, t, n) {
  if (Oa) return e(t, n);
  Oa = !0;
  try {
    return Hd(e, t, n);
  } finally {
    Oa = !1, (vl !== null || gl !== null) && (Kd(), jd());
  }
}
function mo(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ma(n);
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
var _s = !1;
if (On) try {
  var Ol = {};
  Object.defineProperty(Ol, "passive", { get: function() {
    _s = !0;
  } }), window.addEventListener("test", Ol, Ol), window.removeEventListener("test", Ol, Ol);
} catch {
  _s = !1;
}
function J0(e, t, n, r, l, o, i, a, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (f) {
    this.onError(f);
  }
}
var to = !1, Ri = null, Ai = !1, Ms = null, Z0 = { onError: function(e) {
  to = !0, Ri = e;
} };
function q0(e, t, n, r, l, o, i, a, s) {
  to = !1, Ri = null, J0.apply(Z0, arguments);
}
function em(e, t, n, r, l, o, i, a, s) {
  if (q0.apply(this, arguments), to) {
    if (to) {
      var u = Ri;
      to = !1, Ri = null;
    } else throw Error(z(198));
    Ai || (Ai = !0, Ms = u);
  }
}
function Qr(e) {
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
function Ud(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Xc(e) {
  if (Qr(e) !== e) throw Error(z(188));
}
function tm(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Qr(e), t === null) throw Error(z(188));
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
        if (o === n) return Xc(l), e;
        if (o === r) return Xc(l), t;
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
function $d(e) {
  return e = tm(e), e !== null ? Vd(e) : null;
}
function Vd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Vd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Qd = Ut.unstable_scheduleCallback, Jc = Ut.unstable_cancelCallback, nm = Ut.unstable_shouldYield, rm = Ut.unstable_requestPaint, Ve = Ut.unstable_now, lm = Ut.unstable_getCurrentPriorityLevel, Pu = Ut.unstable_ImmediatePriority, Yd = Ut.unstable_UserBlockingPriority, Oi = Ut.unstable_NormalPriority, om = Ut.unstable_LowPriority, Gd = Ut.unstable_IdlePriority, fa = null, kn = null;
function im(e) {
  if (kn && typeof kn.onCommitFiberRoot == "function") try {
    kn.onCommitFiberRoot(fa, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var cn = Math.clz32 ? Math.clz32 : um, am = Math.log, sm = Math.LN2;
function um(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (am(e) / sm | 0) | 0;
}
var ei = 64, ti = 4194304;
function Jl(e) {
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
function ji(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var a = i & ~l;
    a !== 0 ? r = Jl(a) : (o &= i, o !== 0 && (r = Jl(o)));
  } else i = n & ~l, i !== 0 ? r = Jl(i) : o !== 0 && (r = Jl(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - cn(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function cm(e, t) {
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
function fm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - cn(o), a = 1 << i, s = l[i];
    s === -1 ? (!(a & n) || a & r) && (l[i] = cm(a, t)) : s <= t && (e.expiredLanes |= a), o &= ~a;
  }
}
function Is(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Xd() {
  var e = ei;
  return ei <<= 1, !(ei & 4194240) && (ei = 64), e;
}
function ja(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Oo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - cn(t), e[t] = n;
}
function dm(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - cn(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Fu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - cn(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var ye = 0;
function Jd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Zd, bu, qd, ep, tp, Ps = !1, ni = [], sr = null, ur = null, cr = null, vo = /* @__PURE__ */ new Map(), go = /* @__PURE__ */ new Map(), rr = [], pm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Zc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      sr = null;
      break;
    case "dragenter":
    case "dragleave":
      ur = null;
      break;
    case "mouseover":
    case "mouseout":
      cr = null;
      break;
    case "pointerover":
    case "pointerout":
      vo.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      go.delete(t.pointerId);
  }
}
function jl(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Ho(t), t !== null && bu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function hm(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return sr = jl(sr, e, t, n, r, l), !0;
    case "dragenter":
      return ur = jl(ur, e, t, n, r, l), !0;
    case "mouseover":
      return cr = jl(cr, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return vo.set(o, jl(vo.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, go.set(o, jl(go.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function np(e) {
  var t = br(e.target);
  if (t !== null) {
    var n = Qr(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Ud(n), t !== null) {
          e.blockedOn = t, tp(e.priority, function() {
            qd(n);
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
function wi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Fs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Ts = r, n.target.dispatchEvent(r), Ts = null;
    } else return t = Ho(n), t !== null && bu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function qc(e, t, n) {
  wi(e) && n.delete(t);
}
function mm() {
  Ps = !1, sr !== null && wi(sr) && (sr = null), ur !== null && wi(ur) && (ur = null), cr !== null && wi(cr) && (cr = null), vo.forEach(qc), go.forEach(qc);
}
function Hl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Ps || (Ps = !0, Ut.unstable_scheduleCallback(Ut.unstable_NormalPriority, mm)));
}
function yo(e) {
  function t(l) {
    return Hl(l, e);
  }
  if (0 < ni.length) {
    Hl(ni[0], e);
    for (var n = 1; n < ni.length; n++) {
      var r = ni[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (sr !== null && Hl(sr, e), ur !== null && Hl(ur, e), cr !== null && Hl(cr, e), vo.forEach(t), go.forEach(t), n = 0; n < rr.length; n++) r = rr[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < rr.length && (n = rr[0], n.blockedOn === null); ) np(n), n.blockedOn === null && rr.shift();
}
var yl = Un.ReactCurrentBatchConfig, Hi = !0;
function vm(e, t, n, r) {
  var l = ye, o = yl.transition;
  yl.transition = null;
  try {
    ye = 1, Nu(e, t, n, r);
  } finally {
    ye = l, yl.transition = o;
  }
}
function gm(e, t, n, r) {
  var l = ye, o = yl.transition;
  yl.transition = null;
  try {
    ye = 4, Nu(e, t, n, r);
  } finally {
    ye = l, yl.transition = o;
  }
}
function Nu(e, t, n, r) {
  if (Hi) {
    var l = Fs(e, t, n, r);
    if (l === null) Xa(e, t, r, Ki, n), Zc(e, r);
    else if (hm(l, e, t, n, r)) r.stopPropagation();
    else if (Zc(e, r), t & 4 && -1 < pm.indexOf(e)) {
      for (; l !== null; ) {
        var o = Ho(l);
        if (o !== null && Zd(o), o = Fs(e, t, n, r), o === null && Xa(e, t, r, Ki, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Xa(e, t, r, null, n);
  }
}
var Ki = null;
function Fs(e, t, n, r) {
  if (Ki = null, e = Iu(r), e = br(e), e !== null) if (t = Qr(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Ud(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Ki = e, null;
}
function rp(e) {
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
      switch (lm()) {
        case Pu:
          return 1;
        case Yd:
          return 4;
        case Oi:
        case om:
          return 16;
        case Gd:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var or = null, Lu = null, ki = null;
function lp() {
  if (ki) return ki;
  var e, t = Lu, n = t.length, r, l = "value" in or ? or.value : or.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return ki = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Si(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function ri() {
  return !0;
}
function ef() {
  return !1;
}
function Vt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(o) : o[a]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ri : ef, this.isPropagationStopped = ef, this;
  }
  return Re(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ri);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ri);
  }, persist: function() {
  }, isPersistent: ri }), t;
}
var Nl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, zu = Vt(Nl), jo = Re({}, Nl, { view: 0, detail: 0 }), ym = Vt(jo), Ha, Ka, Kl, da = Re({}, jo, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Du, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Kl && (Kl && e.type === "mousemove" ? (Ha = e.screenX - Kl.screenX, Ka = e.screenY - Kl.screenY) : Ka = Ha = 0, Kl = e), Ha);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Ka;
} }), tf = Vt(da), xm = Re({}, da, { dataTransfer: 0 }), wm = Vt(xm), km = Re({}, jo, { relatedTarget: 0 }), Wa = Vt(km), Sm = Re({}, Nl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Em = Vt(Sm), Tm = Re({}, Nl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Cm = Vt(Tm), _m = Re({}, Nl, { data: 0 }), nf = Vt(_m), Mm = {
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
}, Im = {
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
}, Pm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Fm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Pm[e]) ? !!t[e] : !1;
}
function Du() {
  return Fm;
}
var bm = Re({}, jo, { key: function(e) {
  if (e.key) {
    var t = Mm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Si(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Im[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Du, charCode: function(e) {
  return e.type === "keypress" ? Si(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Si(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Nm = Vt(bm), Lm = Re({}, da, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), rf = Vt(Lm), zm = Re({}, jo, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Du }), Dm = Vt(zm), Bm = Re({}, Nl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Rm = Vt(Bm), Am = Re({}, da, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Om = Vt(Am), jm = [9, 13, 27, 32], Bu = On && "CompositionEvent" in window, no = null;
On && "documentMode" in document && (no = document.documentMode);
var Hm = On && "TextEvent" in window && !no, op = On && (!Bu || no && 8 < no && 11 >= no), lf = " ", of = !1;
function ip(e, t) {
  switch (e) {
    case "keyup":
      return jm.indexOf(t.keyCode) !== -1;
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
function ap(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var ll = !1;
function Km(e, t) {
  switch (e) {
    case "compositionend":
      return ap(t);
    case "keypress":
      return t.which !== 32 ? null : (of = !0, lf);
    case "textInput":
      return e = t.data, e === lf && of ? null : e;
    default:
      return null;
  }
}
function Wm(e, t) {
  if (ll) return e === "compositionend" || !Bu && ip(e, t) ? (e = lp(), ki = Lu = or = null, ll = !1, e) : null;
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
      return op && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Um = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function af(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Um[e.type] : t === "textarea";
}
function sp(e, t, n, r) {
  Od(r), t = Wi(t, "onChange"), 0 < t.length && (n = new zu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var ro = null, xo = null;
function $m(e) {
  xp(e, 0);
}
function pa(e) {
  var t = al(e);
  if (Nd(t)) return e;
}
function Vm(e, t) {
  if (e === "change") return t;
}
var up = !1;
if (On) {
  var Ua;
  if (On) {
    var $a = "oninput" in document;
    if (!$a) {
      var sf = document.createElement("div");
      sf.setAttribute("oninput", "return;"), $a = typeof sf.oninput == "function";
    }
    Ua = $a;
  } else Ua = !1;
  up = Ua && (!document.documentMode || 9 < document.documentMode);
}
function uf() {
  ro && (ro.detachEvent("onpropertychange", cp), xo = ro = null);
}
function cp(e) {
  if (e.propertyName === "value" && pa(xo)) {
    var t = [];
    sp(t, xo, e, Iu(e)), Wd($m, t);
  }
}
function Qm(e, t, n) {
  e === "focusin" ? (uf(), ro = t, xo = n, ro.attachEvent("onpropertychange", cp)) : e === "focusout" && uf();
}
function Ym(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return pa(xo);
}
function Gm(e, t) {
  if (e === "click") return pa(t);
}
function Xm(e, t) {
  if (e === "input" || e === "change") return pa(t);
}
function Jm(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var dn = typeof Object.is == "function" ? Object.is : Jm;
function wo(e, t) {
  if (dn(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!ds.call(t, l) || !dn(e[l], t[l])) return !1;
  }
  return !0;
}
function cf(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ff(e, t) {
  var n = cf(e);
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
    n = cf(n);
  }
}
function fp(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? fp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function dp() {
  for (var e = window, t = Bi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Bi(e.document);
  }
  return t;
}
function Ru(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Zm(e) {
  var t = dp(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && fp(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ru(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = ff(n, o);
        var i = ff(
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
var qm = On && "documentMode" in document && 11 >= document.documentMode, ol = null, bs = null, lo = null, Ns = !1;
function df(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ns || ol == null || ol !== Bi(r) || (r = ol, "selectionStart" in r && Ru(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), lo && wo(lo, r) || (lo = r, r = Wi(bs, "onSelect"), 0 < r.length && (t = new zu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = ol)));
}
function li(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var il = { animationend: li("Animation", "AnimationEnd"), animationiteration: li("Animation", "AnimationIteration"), animationstart: li("Animation", "AnimationStart"), transitionend: li("Transition", "TransitionEnd") }, Va = {}, pp = {};
On && (pp = document.createElement("div").style, "AnimationEvent" in window || (delete il.animationend.animation, delete il.animationiteration.animation, delete il.animationstart.animation), "TransitionEvent" in window || delete il.transitionend.transition);
function ha(e) {
  if (Va[e]) return Va[e];
  if (!il[e]) return e;
  var t = il[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in pp) return Va[e] = t[n];
  return e;
}
var hp = ha("animationend"), mp = ha("animationiteration"), vp = ha("animationstart"), gp = ha("transitionend"), yp = /* @__PURE__ */ new Map(), pf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function xr(e, t) {
  yp.set(e, t), Vr(t, [e]);
}
for (var Qa = 0; Qa < pf.length; Qa++) {
  var Ya = pf[Qa], ev = Ya.toLowerCase(), tv = Ya[0].toUpperCase() + Ya.slice(1);
  xr(ev, "on" + tv);
}
xr(hp, "onAnimationEnd");
xr(mp, "onAnimationIteration");
xr(vp, "onAnimationStart");
xr("dblclick", "onDoubleClick");
xr("focusin", "onFocus");
xr("focusout", "onBlur");
xr(gp, "onTransitionEnd");
El("onMouseEnter", ["mouseout", "mouseover"]);
El("onMouseLeave", ["mouseout", "mouseover"]);
El("onPointerEnter", ["pointerout", "pointerover"]);
El("onPointerLeave", ["pointerout", "pointerover"]);
Vr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Vr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Vr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Vr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Vr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Vr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Zl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), nv = new Set("cancel close invalid load scroll toggle".split(" ").concat(Zl));
function hf(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, em(r, t, void 0, e), e.currentTarget = null;
}
function xp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var a = r[i], s = a.instance, u = a.currentTarget;
        if (a = a.listener, s !== o && l.isPropagationStopped()) break e;
        hf(l, a, u), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (a = r[i], s = a.instance, u = a.currentTarget, a = a.listener, s !== o && l.isPropagationStopped()) break e;
        hf(l, a, u), o = s;
      }
    }
  }
  if (Ai) throw e = Ms, Ai = !1, Ms = null, e;
}
function Me(e, t) {
  var n = t[Rs];
  n === void 0 && (n = t[Rs] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (wp(t, e, 2, !1), n.add(r));
}
function Ga(e, t, n) {
  var r = 0;
  t && (r |= 4), wp(n, e, r, t);
}
var oi = "_reactListening" + Math.random().toString(36).slice(2);
function ko(e) {
  if (!e[oi]) {
    e[oi] = !0, Md.forEach(function(n) {
      n !== "selectionchange" && (nv.has(n) || Ga(n, !1, e), Ga(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[oi] || (t[oi] = !0, Ga("selectionchange", !1, t));
  }
}
function wp(e, t, n, r) {
  switch (rp(t)) {
    case 1:
      var l = vm;
      break;
    case 4:
      l = gm;
      break;
    default:
      l = Nu;
  }
  n = l.bind(null, t, n, e), l = void 0, !_s || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Xa(e, t, n, r, l) {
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
  Wd(function() {
    var u = o, f = Iu(n), d = [];
    e: {
      var p = yp.get(e);
      if (p !== void 0) {
        var m = zu, x = e;
        switch (e) {
          case "keypress":
            if (Si(n) === 0) break e;
          case "keydown":
          case "keyup":
            m = Nm;
            break;
          case "focusin":
            x = "focus", m = Wa;
            break;
          case "focusout":
            x = "blur", m = Wa;
            break;
          case "beforeblur":
          case "afterblur":
            m = Wa;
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
            m = tf;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            m = wm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            m = Dm;
            break;
          case hp:
          case mp:
          case vp:
            m = Em;
            break;
          case gp:
            m = Rm;
            break;
          case "scroll":
            m = ym;
            break;
          case "wheel":
            m = Om;
            break;
          case "copy":
          case "cut":
          case "paste":
            m = Cm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            m = rf;
        }
        var g = (t & 4) !== 0, w = !g && e === "scroll", v = g ? p !== null ? p + "Capture" : null : p;
        g = [];
        for (var c = u, h; c !== null; ) {
          h = c;
          var y = h.stateNode;
          if (h.tag === 5 && y !== null && (h = y, v !== null && (y = mo(c, v), y != null && g.push(So(c, y, h)))), w) break;
          c = c.return;
        }
        0 < g.length && (p = new m(p, x, null, n, f), d.push({ event: p, listeners: g }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", p && n !== Ts && (x = n.relatedTarget || n.fromElement) && (br(x) || x[jn])) break e;
        if ((m || p) && (p = f.window === f ? f : (p = f.ownerDocument) ? p.defaultView || p.parentWindow : window, m ? (x = n.relatedTarget || n.toElement, m = u, x = x ? br(x) : null, x !== null && (w = Qr(x), x !== w || x.tag !== 5 && x.tag !== 6) && (x = null)) : (m = null, x = u), m !== x)) {
          if (g = tf, y = "onMouseLeave", v = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (g = rf, y = "onPointerLeave", v = "onPointerEnter", c = "pointer"), w = m == null ? p : al(m), h = x == null ? p : al(x), p = new g(y, c + "leave", m, n, f), p.target = w, p.relatedTarget = h, y = null, br(f) === u && (g = new g(v, c + "enter", x, n, f), g.target = h, g.relatedTarget = w, y = g), w = y, m && x) t: {
            for (g = m, v = x, c = 0, h = g; h; h = qr(h)) c++;
            for (h = 0, y = v; y; y = qr(y)) h++;
            for (; 0 < c - h; ) g = qr(g), c--;
            for (; 0 < h - c; ) v = qr(v), h--;
            for (; c--; ) {
              if (g === v || v !== null && g === v.alternate) break t;
              g = qr(g), v = qr(v);
            }
            g = null;
          }
          else g = null;
          m !== null && mf(d, p, m, g, !1), x !== null && w !== null && mf(d, w, x, g, !0);
        }
      }
      e: {
        if (p = u ? al(u) : window, m = p.nodeName && p.nodeName.toLowerCase(), m === "select" || m === "input" && p.type === "file") var S = Vm;
        else if (af(p)) if (up) S = Xm;
        else {
          S = Ym;
          var k = Qm;
        }
        else (m = p.nodeName) && m.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (S = Gm);
        if (S && (S = S(e, u))) {
          sp(d, S, n, f);
          break e;
        }
        k && k(e, p, u), e === "focusout" && (k = p._wrapperState) && k.controlled && p.type === "number" && xs(p, "number", p.value);
      }
      switch (k = u ? al(u) : window, e) {
        case "focusin":
          (af(k) || k.contentEditable === "true") && (ol = k, bs = u, lo = null);
          break;
        case "focusout":
          lo = bs = ol = null;
          break;
        case "mousedown":
          Ns = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ns = !1, df(d, n, f);
          break;
        case "selectionchange":
          if (qm) break;
        case "keydown":
        case "keyup":
          df(d, n, f);
      }
      var C;
      if (Bu) e: {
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
      else ll ? ip(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
      _ && (op && n.locale !== "ko" && (ll || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && ll && (C = lp()) : (or = f, Lu = "value" in or ? or.value : or.textContent, ll = !0)), k = Wi(u, _), 0 < k.length && (_ = new nf(_, e, null, n, f), d.push({ event: _, listeners: k }), C ? _.data = C : (C = ap(n), C !== null && (_.data = C)))), (C = Hm ? Km(e, n) : Wm(e, n)) && (u = Wi(u, "onBeforeInput"), 0 < u.length && (f = new nf("onBeforeInput", "beforeinput", null, n, f), d.push({ event: f, listeners: u }), f.data = C));
    }
    xp(d, t);
  });
}
function So(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Wi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = mo(e, n), o != null && r.unshift(So(e, o, l)), o = mo(e, t), o != null && r.push(So(e, o, l))), e = e.return;
  }
  return r;
}
function qr(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function mf(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n, s = a.alternate, u = a.stateNode;
    if (s !== null && s === r) break;
    a.tag === 5 && u !== null && (a = u, l ? (s = mo(n, o), s != null && i.unshift(So(n, s, a))) : l || (s = mo(n, o), s != null && i.push(So(n, s, a)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var rv = /\r\n?/g, lv = /\u0000|\uFFFD/g;
function vf(e) {
  return (typeof e == "string" ? e : "" + e).replace(rv, `
`).replace(lv, "");
}
function ii(e, t, n) {
  if (t = vf(t), vf(e) !== t && n) throw Error(z(425));
}
function Ui() {
}
var Ls = null, zs = null;
function Ds(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Bs = typeof setTimeout == "function" ? setTimeout : void 0, ov = typeof clearTimeout == "function" ? clearTimeout : void 0, gf = typeof Promise == "function" ? Promise : void 0, iv = typeof queueMicrotask == "function" ? queueMicrotask : typeof gf < "u" ? function(e) {
  return gf.resolve(null).then(e).catch(av);
} : Bs;
function av(e) {
  setTimeout(function() {
    throw e;
  });
}
function Ja(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), yo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  yo(t);
}
function fr(e) {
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
function yf(e) {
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
var Ll = Math.random().toString(36).slice(2), yn = "__reactFiber$" + Ll, Eo = "__reactProps$" + Ll, jn = "__reactContainer$" + Ll, Rs = "__reactEvents$" + Ll, sv = "__reactListeners$" + Ll, uv = "__reactHandles$" + Ll;
function br(e) {
  var t = e[yn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[jn] || n[yn]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = yf(e); e !== null; ) {
        if (n = e[yn]) return n;
        e = yf(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Ho(e) {
  return e = e[yn] || e[jn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function al(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(z(33));
}
function ma(e) {
  return e[Eo] || null;
}
var As = [], sl = -1;
function wr(e) {
  return { current: e };
}
function Ie(e) {
  0 > sl || (e.current = As[sl], As[sl] = null, sl--);
}
function Te(e, t) {
  sl++, As[sl] = e.current, e.current = t;
}
var gr = {}, mt = wr(gr), bt = wr(!1), Or = gr;
function Tl(e, t) {
  var n = e.type.contextTypes;
  if (!n) return gr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Nt(e) {
  return e = e.childContextTypes, e != null;
}
function $i() {
  Ie(bt), Ie(mt);
}
function xf(e, t, n) {
  if (mt.current !== gr) throw Error(z(168));
  Te(mt, t), Te(bt, n);
}
function kp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(z(108, Q0(e) || "Unknown", l));
  return Re({}, n, r);
}
function Vi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || gr, Or = mt.current, Te(mt, e), Te(bt, bt.current), !0;
}
function wf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(z(169));
  n ? (e = kp(e, t, Or), r.__reactInternalMemoizedMergedChildContext = e, Ie(bt), Ie(mt), Te(mt, e)) : Ie(bt), Te(bt, n);
}
var _n = null, va = !1, Za = !1;
function Sp(e) {
  _n === null ? _n = [e] : _n.push(e);
}
function cv(e) {
  va = !0, Sp(e);
}
function kr() {
  if (!Za && _n !== null) {
    Za = !0;
    var e = 0, t = ye;
    try {
      var n = _n;
      for (ye = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      _n = null, va = !1;
    } catch (l) {
      throw _n !== null && (_n = _n.slice(e + 1)), Qd(Pu, kr), l;
    } finally {
      ye = t, Za = !1;
    }
  }
  return null;
}
var ul = [], cl = 0, Qi = null, Yi = 0, Xt = [], Jt = 0, jr = null, In = 1, Pn = "";
function Mr(e, t) {
  ul[cl++] = Yi, ul[cl++] = Qi, Qi = e, Yi = t;
}
function Ep(e, t, n) {
  Xt[Jt++] = In, Xt[Jt++] = Pn, Xt[Jt++] = jr, jr = e;
  var r = In;
  e = Pn;
  var l = 32 - cn(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - cn(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, In = 1 << 32 - cn(t) + l | n << l | r, Pn = o + e;
  } else In = 1 << o | n << l | r, Pn = e;
}
function Au(e) {
  e.return !== null && (Mr(e, 1), Ep(e, 1, 0));
}
function Ou(e) {
  for (; e === Qi; ) Qi = ul[--cl], ul[cl] = null, Yi = ul[--cl], ul[cl] = null;
  for (; e === jr; ) jr = Xt[--Jt], Xt[Jt] = null, Pn = Xt[--Jt], Xt[Jt] = null, In = Xt[--Jt], Xt[Jt] = null;
}
var Ht = null, jt = null, be = !1, un = null;
function Tp(e, t) {
  var n = Zt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function kf(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ht = e, jt = fr(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ht = e, jt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = jr !== null ? { id: In, overflow: Pn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Zt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ht = e, jt = null, !0) : !1;
    default:
      return !1;
  }
}
function Os(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function js(e) {
  if (be) {
    var t = jt;
    if (t) {
      var n = t;
      if (!kf(e, t)) {
        if (Os(e)) throw Error(z(418));
        t = fr(n.nextSibling);
        var r = Ht;
        t && kf(e, t) ? Tp(r, n) : (e.flags = e.flags & -4097 | 2, be = !1, Ht = e);
      }
    } else {
      if (Os(e)) throw Error(z(418));
      e.flags = e.flags & -4097 | 2, be = !1, Ht = e;
    }
  }
}
function Sf(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ht = e;
}
function ai(e) {
  if (e !== Ht) return !1;
  if (!be) return Sf(e), be = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ds(e.type, e.memoizedProps)), t && (t = jt)) {
    if (Os(e)) throw Cp(), Error(z(418));
    for (; t; ) Tp(e, t), t = fr(t.nextSibling);
  }
  if (Sf(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(z(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              jt = fr(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      jt = null;
    }
  } else jt = Ht ? fr(e.stateNode.nextSibling) : null;
  return !0;
}
function Cp() {
  for (var e = jt; e; ) e = fr(e.nextSibling);
}
function Cl() {
  jt = Ht = null, be = !1;
}
function ju(e) {
  un === null ? un = [e] : un.push(e);
}
var fv = Un.ReactCurrentBatchConfig;
function Wl(e, t, n) {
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
function si(e, t) {
  throw e = Object.prototype.toString.call(t), Error(z(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Ef(e) {
  var t = e._init;
  return t(e._payload);
}
function _p(e) {
  function t(v, c) {
    if (e) {
      var h = v.deletions;
      h === null ? (v.deletions = [c], v.flags |= 16) : h.push(c);
    }
  }
  function n(v, c) {
    if (!e) return null;
    for (; c !== null; ) t(v, c), c = c.sibling;
    return null;
  }
  function r(v, c) {
    for (v = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? v.set(c.key, c) : v.set(c.index, c), c = c.sibling;
    return v;
  }
  function l(v, c) {
    return v = mr(v, c), v.index = 0, v.sibling = null, v;
  }
  function o(v, c, h) {
    return v.index = h, e ? (h = v.alternate, h !== null ? (h = h.index, h < c ? (v.flags |= 2, c) : h) : (v.flags |= 2, c)) : (v.flags |= 1048576, c);
  }
  function i(v) {
    return e && v.alternate === null && (v.flags |= 2), v;
  }
  function a(v, c, h, y) {
    return c === null || c.tag !== 6 ? (c = os(h, v.mode, y), c.return = v, c) : (c = l(c, h), c.return = v, c);
  }
  function s(v, c, h, y) {
    var S = h.type;
    return S === rl ? f(v, c, h.props.children, y, h.key) : c !== null && (c.elementType === S || typeof S == "object" && S !== null && S.$$typeof === er && Ef(S) === c.type) ? (y = l(c, h.props), y.ref = Wl(v, c, h), y.return = v, y) : (y = Pi(h.type, h.key, h.props, null, v.mode, y), y.ref = Wl(v, c, h), y.return = v, y);
  }
  function u(v, c, h, y) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== h.containerInfo || c.stateNode.implementation !== h.implementation ? (c = is(h, v.mode, y), c.return = v, c) : (c = l(c, h.children || []), c.return = v, c);
  }
  function f(v, c, h, y, S) {
    return c === null || c.tag !== 7 ? (c = Br(h, v.mode, y, S), c.return = v, c) : (c = l(c, h), c.return = v, c);
  }
  function d(v, c, h) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = os("" + c, v.mode, h), c.return = v, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case Jo:
          return h = Pi(c.type, c.key, c.props, null, v.mode, h), h.ref = Wl(v, null, c), h.return = v, h;
        case nl:
          return c = is(c, v.mode, h), c.return = v, c;
        case er:
          var y = c._init;
          return d(v, y(c._payload), h);
      }
      if (Xl(c) || Al(c)) return c = Br(c, v.mode, h, null), c.return = v, c;
      si(v, c);
    }
    return null;
  }
  function p(v, c, h, y) {
    var S = c !== null ? c.key : null;
    if (typeof h == "string" && h !== "" || typeof h == "number") return S !== null ? null : a(v, c, "" + h, y);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Jo:
          return h.key === S ? s(v, c, h, y) : null;
        case nl:
          return h.key === S ? u(v, c, h, y) : null;
        case er:
          return S = h._init, p(
            v,
            c,
            S(h._payload),
            y
          );
      }
      if (Xl(h) || Al(h)) return S !== null ? null : f(v, c, h, y, null);
      si(v, h);
    }
    return null;
  }
  function m(v, c, h, y, S) {
    if (typeof y == "string" && y !== "" || typeof y == "number") return v = v.get(h) || null, a(c, v, "" + y, S);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Jo:
          return v = v.get(y.key === null ? h : y.key) || null, s(c, v, y, S);
        case nl:
          return v = v.get(y.key === null ? h : y.key) || null, u(c, v, y, S);
        case er:
          var k = y._init;
          return m(v, c, h, k(y._payload), S);
      }
      if (Xl(y) || Al(y)) return v = v.get(h) || null, f(c, v, y, S, null);
      si(c, y);
    }
    return null;
  }
  function x(v, c, h, y) {
    for (var S = null, k = null, C = c, _ = c = 0, b = null; C !== null && _ < h.length; _++) {
      C.index > _ ? (b = C, C = null) : b = C.sibling;
      var I = p(v, C, h[_], y);
      if (I === null) {
        C === null && (C = b);
        break;
      }
      e && C && I.alternate === null && t(v, C), c = o(I, c, _), k === null ? S = I : k.sibling = I, k = I, C = b;
    }
    if (_ === h.length) return n(v, C), be && Mr(v, _), S;
    if (C === null) {
      for (; _ < h.length; _++) C = d(v, h[_], y), C !== null && (c = o(C, c, _), k === null ? S = C : k.sibling = C, k = C);
      return be && Mr(v, _), S;
    }
    for (C = r(v, C); _ < h.length; _++) b = m(C, v, _, h[_], y), b !== null && (e && b.alternate !== null && C.delete(b.key === null ? _ : b.key), c = o(b, c, _), k === null ? S = b : k.sibling = b, k = b);
    return e && C.forEach(function(E) {
      return t(v, E);
    }), be && Mr(v, _), S;
  }
  function g(v, c, h, y) {
    var S = Al(h);
    if (typeof S != "function") throw Error(z(150));
    if (h = S.call(h), h == null) throw Error(z(151));
    for (var k = S = null, C = c, _ = c = 0, b = null, I = h.next(); C !== null && !I.done; _++, I = h.next()) {
      C.index > _ ? (b = C, C = null) : b = C.sibling;
      var E = p(v, C, I.value, y);
      if (E === null) {
        C === null && (C = b);
        break;
      }
      e && C && E.alternate === null && t(v, C), c = o(E, c, _), k === null ? S = E : k.sibling = E, k = E, C = b;
    }
    if (I.done) return n(
      v,
      C
    ), be && Mr(v, _), S;
    if (C === null) {
      for (; !I.done; _++, I = h.next()) I = d(v, I.value, y), I !== null && (c = o(I, c, _), k === null ? S = I : k.sibling = I, k = I);
      return be && Mr(v, _), S;
    }
    for (C = r(v, C); !I.done; _++, I = h.next()) I = m(C, v, _, I.value, y), I !== null && (e && I.alternate !== null && C.delete(I.key === null ? _ : I.key), c = o(I, c, _), k === null ? S = I : k.sibling = I, k = I);
    return e && C.forEach(function(P) {
      return t(v, P);
    }), be && Mr(v, _), S;
  }
  function w(v, c, h, y) {
    if (typeof h == "object" && h !== null && h.type === rl && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Jo:
          e: {
            for (var S = h.key, k = c; k !== null; ) {
              if (k.key === S) {
                if (S = h.type, S === rl) {
                  if (k.tag === 7) {
                    n(v, k.sibling), c = l(k, h.props.children), c.return = v, v = c;
                    break e;
                  }
                } else if (k.elementType === S || typeof S == "object" && S !== null && S.$$typeof === er && Ef(S) === k.type) {
                  n(v, k.sibling), c = l(k, h.props), c.ref = Wl(v, k, h), c.return = v, v = c;
                  break e;
                }
                n(v, k);
                break;
              } else t(v, k);
              k = k.sibling;
            }
            h.type === rl ? (c = Br(h.props.children, v.mode, y, h.key), c.return = v, v = c) : (y = Pi(h.type, h.key, h.props, null, v.mode, y), y.ref = Wl(v, c, h), y.return = v, v = y);
          }
          return i(v);
        case nl:
          e: {
            for (k = h.key; c !== null; ) {
              if (c.key === k) if (c.tag === 4 && c.stateNode.containerInfo === h.containerInfo && c.stateNode.implementation === h.implementation) {
                n(v, c.sibling), c = l(c, h.children || []), c.return = v, v = c;
                break e;
              } else {
                n(v, c);
                break;
              }
              else t(v, c);
              c = c.sibling;
            }
            c = is(h, v.mode, y), c.return = v, v = c;
          }
          return i(v);
        case er:
          return k = h._init, w(v, c, k(h._payload), y);
      }
      if (Xl(h)) return x(v, c, h, y);
      if (Al(h)) return g(v, c, h, y);
      si(v, h);
    }
    return typeof h == "string" && h !== "" || typeof h == "number" ? (h = "" + h, c !== null && c.tag === 6 ? (n(v, c.sibling), c = l(c, h), c.return = v, v = c) : (n(v, c), c = os(h, v.mode, y), c.return = v, v = c), i(v)) : n(v, c);
  }
  return w;
}
var _l = _p(!0), Mp = _p(!1), Gi = wr(null), Xi = null, fl = null, Hu = null;
function Ku() {
  Hu = fl = Xi = null;
}
function Wu(e) {
  var t = Gi.current;
  Ie(Gi), e._currentValue = t;
}
function Hs(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function xl(e, t) {
  Xi = e, Hu = fl = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ft = !0), e.firstContext = null);
}
function tn(e) {
  var t = e._currentValue;
  if (Hu !== e) if (e = { context: e, memoizedValue: t, next: null }, fl === null) {
    if (Xi === null) throw Error(z(308));
    fl = e, Xi.dependencies = { lanes: 0, firstContext: e };
  } else fl = fl.next = e;
  return t;
}
var Nr = null;
function Uu(e) {
  Nr === null ? Nr = [e] : Nr.push(e);
}
function Ip(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Uu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Hn(e, r);
}
function Hn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var tr = !1;
function $u(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Pp(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Ln(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function dr(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, me & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Hn(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Uu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Hn(e, n);
}
function Ei(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Fu(e, n);
  }
}
function Tf(e, t) {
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
function Ji(e, t, n, r) {
  var l = e.updateQueue;
  tr = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, a = l.shared.pending;
  if (a !== null) {
    l.shared.pending = null;
    var s = a, u = s.next;
    s.next = null, i === null ? o = u : i.next = u, i = s;
    var f = e.alternate;
    f !== null && (f = f.updateQueue, a = f.lastBaseUpdate, a !== i && (a === null ? f.firstBaseUpdate = u : a.next = u, f.lastBaseUpdate = s));
  }
  if (o !== null) {
    var d = l.baseState;
    i = 0, f = u = s = null, a = o;
    do {
      var p = a.lane, m = a.eventTime;
      if ((r & p) === p) {
        f !== null && (f = f.next = {
          eventTime: m,
          lane: 0,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null
        });
        e: {
          var x = e, g = a;
          switch (p = t, m = n, g.tag) {
            case 1:
              if (x = g.payload, typeof x == "function") {
                d = x.call(m, d, p);
                break e;
              }
              d = x;
              break e;
            case 3:
              x.flags = x.flags & -65537 | 128;
            case 0:
              if (x = g.payload, p = typeof x == "function" ? x.call(m, d, p) : x, p == null) break e;
              d = Re({}, d, p);
              break e;
            case 2:
              tr = !0;
          }
        }
        a.callback !== null && a.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [a] : p.push(a));
      } else m = { eventTime: m, lane: p, tag: a.tag, payload: a.payload, callback: a.callback, next: null }, f === null ? (u = f = m, s = d) : f = f.next = m, i |= p;
      if (a = a.next, a === null) {
        if (a = l.shared.pending, a === null) break;
        p = a, a = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (!0);
    if (f === null && (s = d), l.baseState = s, l.firstBaseUpdate = u, l.lastBaseUpdate = f, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    Kr |= i, e.lanes = i, e.memoizedState = d;
  }
}
function Cf(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(z(191, l));
      l.call(r);
    }
  }
}
var Ko = {}, Sn = wr(Ko), To = wr(Ko), Co = wr(Ko);
function Lr(e) {
  if (e === Ko) throw Error(z(174));
  return e;
}
function Vu(e, t) {
  switch (Te(Co, t), Te(To, e), Te(Sn, Ko), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ks(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ks(t, e);
  }
  Ie(Sn), Te(Sn, t);
}
function Ml() {
  Ie(Sn), Ie(To), Ie(Co);
}
function Fp(e) {
  Lr(Co.current);
  var t = Lr(Sn.current), n = ks(t, e.type);
  t !== n && (Te(To, e), Te(Sn, n));
}
function Qu(e) {
  To.current === e && (Ie(Sn), Ie(To));
}
var De = wr(0);
function Zi(e) {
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
var qa = [];
function Yu() {
  for (var e = 0; e < qa.length; e++) qa[e]._workInProgressVersionPrimary = null;
  qa.length = 0;
}
var Ti = Un.ReactCurrentDispatcher, es = Un.ReactCurrentBatchConfig, Hr = 0, Be = null, qe = null, tt = null, qi = !1, oo = !1, _o = 0, dv = 0;
function ct() {
  throw Error(z(321));
}
function Gu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!dn(e[n], t[n])) return !1;
  return !0;
}
function Xu(e, t, n, r, l, o) {
  if (Hr = o, Be = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ti.current = e === null || e.memoizedState === null ? vv : gv, e = n(r, l), oo) {
    o = 0;
    do {
      if (oo = !1, _o = 0, 25 <= o) throw Error(z(301));
      o += 1, tt = qe = null, t.updateQueue = null, Ti.current = yv, e = n(r, l);
    } while (oo);
  }
  if (Ti.current = ea, t = qe !== null && qe.next !== null, Hr = 0, tt = qe = Be = null, qi = !1, t) throw Error(z(300));
  return e;
}
function Ju() {
  var e = _o !== 0;
  return _o = 0, e;
}
function vn() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return tt === null ? Be.memoizedState = tt = e : tt = tt.next = e, tt;
}
function nn() {
  if (qe === null) {
    var e = Be.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = qe.next;
  var t = tt === null ? Be.memoizedState : tt.next;
  if (t !== null) tt = t, qe = e;
  else {
    if (e === null) throw Error(z(310));
    qe = e, e = { memoizedState: qe.memoizedState, baseState: qe.baseState, baseQueue: qe.baseQueue, queue: qe.queue, next: null }, tt === null ? Be.memoizedState = tt = e : tt = tt.next = e;
  }
  return tt;
}
function Mo(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ts(e) {
  var t = nn(), n = t.queue;
  if (n === null) throw Error(z(311));
  n.lastRenderedReducer = e;
  var r = qe, l = r.baseQueue, o = n.pending;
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
      var f = u.lane;
      if ((Hr & f) === f) s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var d = {
          lane: f,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        s === null ? (a = s = d, i = r) : s = s.next = d, Be.lanes |= f, Kr |= f;
      }
      u = u.next;
    } while (u !== null && u !== o);
    s === null ? i = r : s.next = a, dn(r, t.memoizedState) || (Ft = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, Be.lanes |= o, Kr |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function ns(e) {
  var t = nn(), n = t.queue;
  if (n === null) throw Error(z(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    dn(o, t.memoizedState) || (Ft = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function bp() {
}
function Np(e, t) {
  var n = Be, r = nn(), l = t(), o = !dn(r.memoizedState, l);
  if (o && (r.memoizedState = l, Ft = !0), r = r.queue, Zu(Dp.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || tt !== null && tt.memoizedState.tag & 1) {
    if (n.flags |= 2048, Io(9, zp.bind(null, n, r, l, t), void 0, null), nt === null) throw Error(z(349));
    Hr & 30 || Lp(n, t, l);
  }
  return l;
}
function Lp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function zp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Bp(t) && Rp(e);
}
function Dp(e, t, n) {
  return n(function() {
    Bp(t) && Rp(e);
  });
}
function Bp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !dn(e, n);
  } catch {
    return !0;
  }
}
function Rp(e) {
  var t = Hn(e, 1);
  t !== null && fn(t, e, 1, -1);
}
function _f(e) {
  var t = vn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Mo, lastRenderedState: e }, t.queue = e, e = e.dispatch = mv.bind(null, Be, e), [t.memoizedState, e];
}
function Io(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Be.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Be.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Ap() {
  return nn().memoizedState;
}
function Ci(e, t, n, r) {
  var l = vn();
  Be.flags |= e, l.memoizedState = Io(1 | t, n, void 0, r === void 0 ? null : r);
}
function ga(e, t, n, r) {
  var l = nn();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (qe !== null) {
    var i = qe.memoizedState;
    if (o = i.destroy, r !== null && Gu(r, i.deps)) {
      l.memoizedState = Io(t, n, o, r);
      return;
    }
  }
  Be.flags |= e, l.memoizedState = Io(1 | t, n, o, r);
}
function Mf(e, t) {
  return Ci(8390656, 8, e, t);
}
function Zu(e, t) {
  return ga(2048, 8, e, t);
}
function Op(e, t) {
  return ga(4, 2, e, t);
}
function jp(e, t) {
  return ga(4, 4, e, t);
}
function Hp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Kp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ga(4, 4, Hp.bind(null, t, e), n);
}
function qu() {
}
function Wp(e, t) {
  var n = nn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Gu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Up(e, t) {
  var n = nn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Gu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function $p(e, t, n) {
  return Hr & 21 ? (dn(n, t) || (n = Xd(), Be.lanes |= n, Kr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ft = !0), e.memoizedState = n);
}
function pv(e, t) {
  var n = ye;
  ye = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = es.transition;
  es.transition = {};
  try {
    e(!1), t();
  } finally {
    ye = n, es.transition = r;
  }
}
function Vp() {
  return nn().memoizedState;
}
function hv(e, t, n) {
  var r = hr(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Qp(e)) Yp(t, n);
  else if (n = Ip(e, t, n, r), n !== null) {
    var l = St();
    fn(n, e, r, l), Gp(n, t, r);
  }
}
function mv(e, t, n) {
  var r = hr(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Qp(e)) Yp(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, a = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = a, dn(a, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, Uu(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Ip(e, t, l, r), n !== null && (l = St(), fn(n, e, r, l), Gp(n, t, r));
  }
}
function Qp(e) {
  var t = e.alternate;
  return e === Be || t !== null && t === Be;
}
function Yp(e, t) {
  oo = qi = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Gp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Fu(e, n);
  }
}
var ea = { readContext: tn, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, vv = { readContext: tn, useCallback: function(e, t) {
  return vn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: tn, useEffect: Mf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Ci(
    4194308,
    4,
    Hp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Ci(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Ci(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = vn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = vn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = hv.bind(null, Be, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = vn();
  return e = { current: e }, t.memoizedState = e;
}, useState: _f, useDebugValue: qu, useDeferredValue: function(e) {
  return vn().memoizedState = e;
}, useTransition: function() {
  var e = _f(!1), t = e[0];
  return e = pv.bind(null, e[1]), vn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Be, l = vn();
  if (be) {
    if (n === void 0) throw Error(z(407));
    n = n();
  } else {
    if (n = t(), nt === null) throw Error(z(349));
    Hr & 30 || Lp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Mf(Dp.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Io(9, zp.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = vn(), t = nt.identifierPrefix;
  if (be) {
    var n = Pn, r = In;
    n = (r & ~(1 << 32 - cn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = _o++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = dv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, gv = {
  readContext: tn,
  useCallback: Wp,
  useContext: tn,
  useEffect: Zu,
  useImperativeHandle: Kp,
  useInsertionEffect: Op,
  useLayoutEffect: jp,
  useMemo: Up,
  useReducer: ts,
  useRef: Ap,
  useState: function() {
    return ts(Mo);
  },
  useDebugValue: qu,
  useDeferredValue: function(e) {
    var t = nn();
    return $p(t, qe.memoizedState, e);
  },
  useTransition: function() {
    var e = ts(Mo)[0], t = nn().memoizedState;
    return [e, t];
  },
  useMutableSource: bp,
  useSyncExternalStore: Np,
  useId: Vp,
  unstable_isNewReconciler: !1
}, yv = { readContext: tn, useCallback: Wp, useContext: tn, useEffect: Zu, useImperativeHandle: Kp, useInsertionEffect: Op, useLayoutEffect: jp, useMemo: Up, useReducer: ns, useRef: Ap, useState: function() {
  return ns(Mo);
}, useDebugValue: qu, useDeferredValue: function(e) {
  var t = nn();
  return qe === null ? t.memoizedState = e : $p(t, qe.memoizedState, e);
}, useTransition: function() {
  var e = ns(Mo)[0], t = nn().memoizedState;
  return [e, t];
}, useMutableSource: bp, useSyncExternalStore: Np, useId: Vp, unstable_isNewReconciler: !1 };
function an(e, t) {
  if (e && e.defaultProps) {
    t = Re({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ks(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Re({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ya = { isMounted: function(e) {
  return (e = e._reactInternals) ? Qr(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = St(), l = hr(e), o = Ln(r, l);
  o.payload = t, n != null && (o.callback = n), t = dr(e, o, l), t !== null && (fn(t, e, l, r), Ei(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = St(), l = hr(e), o = Ln(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = dr(e, o, l), t !== null && (fn(t, e, l, r), Ei(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = St(), r = hr(e), l = Ln(n, r);
  l.tag = 2, t != null && (l.callback = t), t = dr(e, l, r), t !== null && (fn(t, e, r, n), Ei(t, e, r));
} };
function If(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !wo(n, r) || !wo(l, o) : !0;
}
function Xp(e, t, n) {
  var r = !1, l = gr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = tn(o) : (l = Nt(t) ? Or : mt.current, r = t.contextTypes, o = (r = r != null) ? Tl(e, l) : gr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ya, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Pf(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ya.enqueueReplaceState(t, t.state, null);
}
function Ws(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, $u(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = tn(o) : (o = Nt(t) ? Or : mt.current, l.context = Tl(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ks(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ya.enqueueReplaceState(l, l.state, null), Ji(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Il(e, t) {
  try {
    var n = "", r = t;
    do
      n += V0(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function rs(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Us(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var xv = typeof WeakMap == "function" ? WeakMap : Map;
function Jp(e, t, n) {
  n = Ln(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    na || (na = !0, eu = r), Us(e, t);
  }, n;
}
function Zp(e, t, n) {
  n = Ln(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Us(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Us(e, t), typeof r != "function" && (pr === null ? pr = /* @__PURE__ */ new Set([this]) : pr.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Ff(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new xv();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Lv.bind(null, e, t, n), t.then(e, e));
}
function bf(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Nf(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ln(-1, 1), t.tag = 2, dr(n, t, 1))), n.lanes |= 1), e);
}
var wv = Un.ReactCurrentOwner, Ft = !1;
function wt(e, t, n, r) {
  t.child = e === null ? Mp(t, null, n, r) : _l(t, e.child, n, r);
}
function Lf(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return xl(t, l), r = Xu(e, t, n, r, o, l), n = Ju(), e !== null && !Ft ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Kn(e, t, l)) : (be && n && Au(t), t.flags |= 1, wt(e, t, r, l), t.child);
}
function zf(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !ac(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, qp(e, t, o, r, l)) : (e = Pi(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : wo, n(i, r) && e.ref === t.ref) return Kn(e, t, l);
  }
  return t.flags |= 1, e = mr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function qp(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (wo(o, r) && e.ref === t.ref) if (Ft = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Ft = !0);
    else return t.lanes = e.lanes, Kn(e, t, l);
  }
  return $s(e, t, n, r, l);
}
function eh(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Te(pl, Bt), Bt |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Te(pl, Bt), Bt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Te(pl, Bt), Bt |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Te(pl, Bt), Bt |= r;
  return wt(e, t, l, n), t.child;
}
function th(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function $s(e, t, n, r, l) {
  var o = Nt(n) ? Or : mt.current;
  return o = Tl(t, o), xl(t, l), n = Xu(e, t, n, r, o, l), r = Ju(), e !== null && !Ft ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Kn(e, t, l)) : (be && r && Au(t), t.flags |= 1, wt(e, t, n, l), t.child);
}
function Df(e, t, n, r, l) {
  if (Nt(n)) {
    var o = !0;
    Vi(t);
  } else o = !1;
  if (xl(t, l), t.stateNode === null) _i(e, t), Xp(t, n, r), Ws(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, a = t.memoizedProps;
    i.props = a;
    var s = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = tn(u) : (u = Nt(n) ? Or : mt.current, u = Tl(t, u));
    var f = n.getDerivedStateFromProps, d = typeof f == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    d || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== r || s !== u) && Pf(t, i, r, u), tr = !1;
    var p = t.memoizedState;
    i.state = p, Ji(t, r, i, l), s = t.memoizedState, a !== r || p !== s || bt.current || tr ? (typeof f == "function" && (Ks(t, n, f, r), s = t.memoizedState), (a = tr || If(t, n, a, r, p, s, u)) ? (d || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = u, r = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Pp(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : an(t.type, a), i.props = u, d = t.pendingProps, p = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = tn(s) : (s = Nt(n) ? Or : mt.current, s = Tl(t, s));
    var m = n.getDerivedStateFromProps;
    (f = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== d || p !== s) && Pf(t, i, r, s), tr = !1, p = t.memoizedState, i.state = p, Ji(t, r, i, l);
    var x = t.memoizedState;
    a !== d || p !== x || bt.current || tr ? (typeof m == "function" && (Ks(t, n, m, r), x = t.memoizedState), (u = tr || If(t, n, u, r, p, x, s) || !1) ? (f || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, x, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, x, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = x), i.props = r, i.state = x, i.context = s, r = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Vs(e, t, n, r, o, l);
}
function Vs(e, t, n, r, l, o) {
  th(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && wf(t, n, !1), Kn(e, t, o);
  r = t.stateNode, wv.current = t;
  var a = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = _l(t, e.child, null, o), t.child = _l(t, null, a, o)) : wt(e, t, a, o), t.memoizedState = r.state, l && wf(t, n, !0), t.child;
}
function nh(e) {
  var t = e.stateNode;
  t.pendingContext ? xf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && xf(e, t.context, !1), Vu(e, t.containerInfo);
}
function Bf(e, t, n, r, l) {
  return Cl(), ju(l), t.flags |= 256, wt(e, t, n, r), t.child;
}
var Qs = { dehydrated: null, treeContext: null, retryLane: 0 };
function Ys(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function rh(e, t, n) {
  var r = t.pendingProps, l = De.current, o = !1, i = (t.flags & 128) !== 0, a;
  if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Te(De, l & 1), e === null)
    return js(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = ka(i, r, 0, null), e = Br(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Ys(n), t.memoizedState = Qs, e) : ec(t, i));
  if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return kv(e, t, i, r, a, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, a = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = mr(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), a !== null ? o = mr(a, o) : (o = Br(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Ys(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Qs, r;
  }
  return o = e.child, e = o.sibling, r = mr(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function ec(e, t) {
  return t = ka({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ui(e, t, n, r) {
  return r !== null && ju(r), _l(t, e.child, null, n), e = ec(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function kv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = rs(Error(z(422))), ui(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = ka({ mode: "visible", children: r.children }, l, 0, null), o = Br(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && _l(t, e.child, null, i), t.child.memoizedState = Ys(i), t.memoizedState = Qs, o);
  if (!(t.mode & 1)) return ui(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
    return r = a, o = Error(z(419)), r = rs(o, r, void 0), ui(e, t, i, r);
  }
  if (a = (i & e.childLanes) !== 0, Ft || a) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Hn(e, l), fn(r, e, l, -1));
    }
    return ic(), r = rs(Error(z(421))), ui(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = zv.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, jt = fr(l.nextSibling), Ht = t, be = !0, un = null, e !== null && (Xt[Jt++] = In, Xt[Jt++] = Pn, Xt[Jt++] = jr, In = e.id, Pn = e.overflow, jr = t), t = ec(t, r.children), t.flags |= 4096, t);
}
function Rf(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Hs(e.return, t, n);
}
function ls(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function lh(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (wt(e, t, r.children, n), r = De.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Rf(e, n, t);
      else if (e.tag === 19) Rf(e, n, t);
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
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Zi(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ls(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Zi(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      ls(t, !0, n, null, o);
      break;
    case "together":
      ls(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function _i(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Kn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Kr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(z(153));
  if (t.child !== null) {
    for (e = t.child, n = mr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = mr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Sv(e, t, n) {
  switch (t.tag) {
    case 3:
      nh(t), Cl();
      break;
    case 5:
      Fp(t);
      break;
    case 1:
      Nt(t.type) && Vi(t);
      break;
    case 4:
      Vu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Te(Gi, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Te(De, De.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? rh(e, t, n) : (Te(De, De.current & 1), e = Kn(e, t, n), e !== null ? e.sibling : null);
      Te(De, De.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return lh(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Te(De, De.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, eh(e, t, n);
  }
  return Kn(e, t, n);
}
var oh, Gs, ih, ah;
oh = function(e, t) {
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
Gs = function() {
};
ih = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Lr(Sn.current);
    var o = null;
    switch (n) {
      case "input":
        l = gs(e, l), r = gs(e, r), o = [];
        break;
      case "select":
        l = Re({}, l, { value: void 0 }), r = Re({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = ws(e, l), r = ws(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ui);
    }
    Ss(n, r);
    var i;
    n = null;
    for (u in l) if (!r.hasOwnProperty(u) && l.hasOwnProperty(u) && l[u] != null) if (u === "style") {
      var a = l[u];
      for (i in a) a.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (po.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var s = r[u];
      if (a = l != null ? l[u] : void 0, r.hasOwnProperty(u) && s !== a && (s != null || a != null)) if (u === "style") if (a) {
        for (i in a) !a.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && a[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        u,
        n
      )), n = s;
      else u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, a = a ? a.__html : void 0, s != null && a !== s && (o = o || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (po.hasOwnProperty(u) ? (s != null && u === "onScroll" && Me("scroll", e), o || a === s || (o = [])) : (o = o || []).push(u, s));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
ah = function(e, t, n, r) {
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
function ft(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Ev(e, t, n) {
  var r = t.pendingProps;
  switch (Ou(t), t.tag) {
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
      return Nt(t.type) && $i(), ft(t), null;
    case 3:
      return r = t.stateNode, Ml(), Ie(bt), Ie(mt), Yu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ai(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, un !== null && (ru(un), un = null))), Gs(e, t), ft(t), null;
    case 5:
      Qu(t);
      var l = Lr(Co.current);
      if (n = t.type, e !== null && t.stateNode != null) ih(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(z(166));
          return ft(t), null;
        }
        if (e = Lr(Sn.current), ai(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[yn] = t, r[Eo] = o, e = (t.mode & 1) !== 0, n) {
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
              for (l = 0; l < Zl.length; l++) Me(Zl[l], r);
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
              $c(r, o), Me("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, Me("invalid", r);
              break;
            case "textarea":
              Qc(r, o), Me("invalid", r);
          }
          Ss(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var a = o[i];
            i === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && ii(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && ii(
              r.textContent,
              a,
              e
            ), l = ["children", "" + a]) : po.hasOwnProperty(i) && a != null && i === "onScroll" && Me("scroll", r);
          }
          switch (n) {
            case "input":
              Zo(r), Vc(r, o, !0);
              break;
            case "textarea":
              Zo(r), Yc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Ui);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Dd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[yn] = t, e[Eo] = r, oh(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Es(n, r), n) {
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
                for (l = 0; l < Zl.length; l++) Me(Zl[l], e);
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
                $c(e, r), l = gs(e, r), Me("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = Re({}, r, { value: void 0 }), Me("invalid", e);
                break;
              case "textarea":
                Qc(e, r), l = ws(e, r), Me("invalid", e);
                break;
              default:
                l = r;
            }
            Ss(n, l), a = l;
            for (o in a) if (a.hasOwnProperty(o)) {
              var s = a[o];
              o === "style" ? Ad(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Bd(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && ho(e, s) : typeof s == "number" && ho(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (po.hasOwnProperty(o) ? s != null && o === "onScroll" && Me("scroll", e) : s != null && Tu(e, o, s, i));
            }
            switch (n) {
              case "input":
                Zo(e), Vc(e, r, !1);
                break;
              case "textarea":
                Zo(e), Yc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + vr(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? ml(e, !!r.multiple, o, !1) : r.defaultValue != null && ml(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Ui);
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
      if (e && t.stateNode != null) ah(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(z(166));
        if (n = Lr(Co.current), Lr(Sn.current), ai(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[yn] = t, (o = r.nodeValue !== n) && (e = Ht, e !== null)) switch (e.tag) {
            case 3:
              ii(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && ii(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[yn] = t, t.stateNode = r;
      }
      return ft(t), null;
    case 13:
      if (Ie(De), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (be && jt !== null && t.mode & 1 && !(t.flags & 128)) Cp(), Cl(), t.flags |= 98560, o = !1;
        else if (o = ai(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(z(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(z(317));
            o[yn] = t;
          } else Cl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ft(t), o = !1;
        } else un !== null && (ru(un), un = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || De.current & 1 ? et === 0 && (et = 3) : ic())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
    case 4:
      return Ml(), Gs(e, t), e === null && ko(t.stateNode.containerInfo), ft(t), null;
    case 10:
      return Wu(t.type._context), ft(t), null;
    case 17:
      return Nt(t.type) && $i(), ft(t), null;
    case 19:
      if (Ie(De), o = t.memoizedState, o === null) return ft(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Ul(o, !1);
      else {
        if (et !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Zi(e), i !== null) {
            for (t.flags |= 128, Ul(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Te(De, De.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && Ve() > Pl && (t.flags |= 128, r = !0, Ul(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Zi(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ul(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !be) return ft(t), null;
        } else 2 * Ve() - o.renderingStartTime > Pl && n !== 1073741824 && (t.flags |= 128, r = !0, Ul(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ve(), t.sibling = null, n = De.current, Te(De, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
    case 22:
    case 23:
      return oc(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Bt & 1073741824 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(z(156, t.tag));
}
function Tv(e, t) {
  switch (Ou(t), t.tag) {
    case 1:
      return Nt(t.type) && $i(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Ml(), Ie(bt), Ie(mt), Yu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Qu(t), null;
    case 13:
      if (Ie(De), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(z(340));
        Cl();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return Ie(De), null;
    case 4:
      return Ml(), null;
    case 10:
      return Wu(t.type._context), null;
    case 22:
    case 23:
      return oc(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ci = !1, pt = !1, Cv = typeof WeakSet == "function" ? WeakSet : Set, O = null;
function dl(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    We(e, t, r);
  }
  else n.current = null;
}
function Xs(e, t, n) {
  try {
    n();
  } catch (r) {
    We(e, t, r);
  }
}
var Af = !1;
function _v(e, t) {
  if (Ls = Hi, e = dp(), Ru(e)) {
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
        var i = 0, a = -1, s = -1, u = 0, f = 0, d = e, p = null;
        t: for (; ; ) {
          for (var m; d !== n || l !== 0 && d.nodeType !== 3 || (a = i + l), d !== o || r !== 0 && d.nodeType !== 3 || (s = i + r), d.nodeType === 3 && (i += d.nodeValue.length), (m = d.firstChild) !== null; )
            p = d, d = m;
          for (; ; ) {
            if (d === e) break t;
            if (p === n && ++u === l && (a = i), p === o && ++f === r && (s = i), (m = d.nextSibling) !== null) break;
            d = p, p = d.parentNode;
          }
          d = m;
        }
        n = a === -1 || s === -1 ? null : { start: a, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (zs = { focusedElem: e, selectionRange: n }, Hi = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
  else for (; O !== null; ) {
    t = O;
    try {
      var x = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (x !== null) {
            var g = x.memoizedProps, w = x.memoizedState, v = t.stateNode, c = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : an(t.type, g), w);
            v.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var h = t.stateNode.containerInfo;
          h.nodeType === 1 ? h.textContent = "" : h.nodeType === 9 && h.documentElement && h.removeChild(h.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(z(163));
      }
    } catch (y) {
      We(t, t.return, y);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, O = e;
      break;
    }
    O = t.return;
  }
  return x = Af, Af = !1, x;
}
function io(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Xs(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function xa(e, t) {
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
function Js(e) {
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
function sh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, sh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[yn], delete t[Eo], delete t[Rs], delete t[sv], delete t[uv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function uh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Of(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || uh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Zs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ui));
  else if (r !== 4 && (e = e.child, e !== null)) for (Zs(e, t, n), e = e.sibling; e !== null; ) Zs(e, t, n), e = e.sibling;
}
function qs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (qs(e, t, n), e = e.sibling; e !== null; ) qs(e, t, n), e = e.sibling;
}
var ot = null, sn = !1;
function Jn(e, t, n) {
  for (n = n.child; n !== null; ) ch(e, t, n), n = n.sibling;
}
function ch(e, t, n) {
  if (kn && typeof kn.onCommitFiberUnmount == "function") try {
    kn.onCommitFiberUnmount(fa, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      pt || dl(n, t);
    case 6:
      var r = ot, l = sn;
      ot = null, Jn(e, t, n), ot = r, sn = l, ot !== null && (sn ? (e = ot, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ot.removeChild(n.stateNode));
      break;
    case 18:
      ot !== null && (sn ? (e = ot, n = n.stateNode, e.nodeType === 8 ? Ja(e.parentNode, n) : e.nodeType === 1 && Ja(e, n), yo(e)) : Ja(ot, n.stateNode));
      break;
    case 4:
      r = ot, l = sn, ot = n.stateNode.containerInfo, sn = !0, Jn(e, t, n), ot = r, sn = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!pt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Xs(n, t, i), l = l.next;
        } while (l !== r);
      }
      Jn(e, t, n);
      break;
    case 1:
      if (!pt && (dl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (a) {
        We(n, t, a);
      }
      Jn(e, t, n);
      break;
    case 21:
      Jn(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (pt = (r = pt) || n.memoizedState !== null, Jn(e, t, n), pt = r) : Jn(e, t, n);
      break;
    default:
      Jn(e, t, n);
  }
}
function jf(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Cv()), t.forEach(function(r) {
      var l = Dv.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function on(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, a = i;
      e: for (; a !== null; ) {
        switch (a.tag) {
          case 5:
            ot = a.stateNode, sn = !1;
            break e;
          case 3:
            ot = a.stateNode.containerInfo, sn = !0;
            break e;
          case 4:
            ot = a.stateNode.containerInfo, sn = !0;
            break e;
        }
        a = a.return;
      }
      if (ot === null) throw Error(z(160));
      ch(o, i, l), ot = null, sn = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (u) {
      We(l, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) fh(t, e), t = t.sibling;
}
function fh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (on(t, e), mn(e), r & 4) {
        try {
          io(3, e, e.return), xa(3, e);
        } catch (g) {
          We(e, e.return, g);
        }
        try {
          io(5, e, e.return);
        } catch (g) {
          We(e, e.return, g);
        }
      }
      break;
    case 1:
      on(t, e), mn(e), r & 512 && n !== null && dl(n, n.return);
      break;
    case 5:
      if (on(t, e), mn(e), r & 512 && n !== null && dl(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          ho(l, "");
        } catch (g) {
          We(e, e.return, g);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, a = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          a === "input" && o.type === "radio" && o.name != null && Ld(l, o), Es(a, i);
          var u = Es(a, o);
          for (i = 0; i < s.length; i += 2) {
            var f = s[i], d = s[i + 1];
            f === "style" ? Ad(l, d) : f === "dangerouslySetInnerHTML" ? Bd(l, d) : f === "children" ? ho(l, d) : Tu(l, f, d, u);
          }
          switch (a) {
            case "input":
              ys(l, o);
              break;
            case "textarea":
              zd(l, o);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var m = o.value;
              m != null ? ml(l, !!o.multiple, m, !1) : p !== !!o.multiple && (o.defaultValue != null ? ml(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : ml(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[Eo] = o;
        } catch (g) {
          We(e, e.return, g);
        }
      }
      break;
    case 6:
      if (on(t, e), mn(e), r & 4) {
        if (e.stateNode === null) throw Error(z(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (g) {
          We(e, e.return, g);
        }
      }
      break;
    case 3:
      if (on(t, e), mn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        yo(t.containerInfo);
      } catch (g) {
        We(e, e.return, g);
      }
      break;
    case 4:
      on(t, e), mn(e);
      break;
    case 13:
      on(t, e), mn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (rc = Ve())), r & 4 && jf(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (pt = (u = pt) || f, on(t, e), pt = u) : on(t, e), mn(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !f && e.mode & 1) for (O = e, f = e.child; f !== null; ) {
          for (d = O = f; O !== null; ) {
            switch (p = O, m = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                io(4, p, p.return);
                break;
              case 1:
                dl(p, p.return);
                var x = p.stateNode;
                if (typeof x.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, x.props = t.memoizedProps, x.state = t.memoizedState, x.componentWillUnmount();
                  } catch (g) {
                    We(r, n, g);
                  }
                }
                break;
              case 5:
                dl(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  Kf(d);
                  continue;
                }
            }
            m !== null ? (m.return = p, O = m) : Kf(d);
          }
          f = f.sibling;
        }
        e: for (f = null, d = e; ; ) {
          if (d.tag === 5) {
            if (f === null) {
              f = d;
              try {
                l = d.stateNode, u ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = d.stateNode, s = d.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, a.style.display = Rd("display", i));
              } catch (g) {
                We(e, e.return, g);
              }
            }
          } else if (d.tag === 6) {
            if (f === null) try {
              d.stateNode.nodeValue = u ? "" : d.memoizedProps;
            } catch (g) {
              We(e, e.return, g);
            }
          } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
            d.child.return = d, d = d.child;
            continue;
          }
          if (d === e) break e;
          for (; d.sibling === null; ) {
            if (d.return === null || d.return === e) break e;
            f === d && (f = null), d = d.return;
          }
          f === d && (f = null), d.sibling.return = d.return, d = d.sibling;
        }
      }
      break;
    case 19:
      on(t, e), mn(e), r & 4 && jf(e);
      break;
    case 21:
      break;
    default:
      on(
        t,
        e
      ), mn(e);
  }
}
function mn(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (uh(n)) {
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
          r.flags & 32 && (ho(l, ""), r.flags &= -33);
          var o = Of(e);
          qs(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, a = Of(e);
          Zs(e, a, i);
          break;
        default:
          throw Error(z(161));
      }
    } catch (s) {
      We(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Mv(e, t, n) {
  O = e, dh(e);
}
function dh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || ci;
      if (!i) {
        var a = l.alternate, s = a !== null && a.memoizedState !== null || pt;
        a = ci;
        var u = pt;
        if (ci = i, (pt = s) && !u) for (O = l; O !== null; ) i = O, s = i.child, i.tag === 22 && i.memoizedState !== null ? Wf(l) : s !== null ? (s.return = i, O = s) : Wf(l);
        for (; o !== null; ) O = o, dh(o), o = o.sibling;
        O = l, ci = a, pt = u;
      }
      Hf(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, O = o) : Hf(e);
  }
}
function Hf(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            pt || xa(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !pt) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : an(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && Cf(t, o, r);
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
              Cf(t, i, n);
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
                var f = u.memoizedState;
                if (f !== null) {
                  var d = f.dehydrated;
                  d !== null && yo(d);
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
        pt || t.flags & 512 && Js(t);
      } catch (p) {
        We(t, t.return, p);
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
function Kf(e) {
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
function Wf(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            xa(4, t);
          } catch (s) {
            We(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              We(t, l, s);
            }
          }
          var o = t.return;
          try {
            Js(t);
          } catch (s) {
            We(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Js(t);
          } catch (s) {
            We(t, i, s);
          }
      }
    } catch (s) {
      We(t, t.return, s);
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
var Iv = Math.ceil, ta = Un.ReactCurrentDispatcher, tc = Un.ReactCurrentOwner, en = Un.ReactCurrentBatchConfig, me = 0, nt = null, Je = null, it = 0, Bt = 0, pl = wr(0), et = 0, Po = null, Kr = 0, wa = 0, nc = 0, ao = null, It = null, rc = 0, Pl = 1 / 0, Cn = null, na = !1, eu = null, pr = null, fi = !1, ir = null, ra = 0, so = 0, tu = null, Mi = -1, Ii = 0;
function St() {
  return me & 6 ? Ve() : Mi !== -1 ? Mi : Mi = Ve();
}
function hr(e) {
  return e.mode & 1 ? me & 2 && it !== 0 ? it & -it : fv.transition !== null ? (Ii === 0 && (Ii = Xd()), Ii) : (e = ye, e !== 0 || (e = window.event, e = e === void 0 ? 16 : rp(e.type)), e) : 1;
}
function fn(e, t, n, r) {
  if (50 < so) throw so = 0, tu = null, Error(z(185));
  Oo(e, n, r), (!(me & 2) || e !== nt) && (e === nt && (!(me & 2) && (wa |= n), et === 4 && lr(e, it)), Lt(e, r), n === 1 && me === 0 && !(t.mode & 1) && (Pl = Ve() + 500, va && kr()));
}
function Lt(e, t) {
  var n = e.callbackNode;
  fm(e, t);
  var r = ji(e, e === nt ? it : 0);
  if (r === 0) n !== null && Jc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Jc(n), t === 1) e.tag === 0 ? cv(Uf.bind(null, e)) : Sp(Uf.bind(null, e)), iv(function() {
      !(me & 6) && kr();
    }), n = null;
    else {
      switch (Jd(r)) {
        case 1:
          n = Pu;
          break;
        case 4:
          n = Yd;
          break;
        case 16:
          n = Oi;
          break;
        case 536870912:
          n = Gd;
          break;
        default:
          n = Oi;
      }
      n = wh(n, ph.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ph(e, t) {
  if (Mi = -1, Ii = 0, me & 6) throw Error(z(327));
  var n = e.callbackNode;
  if (wl() && e.callbackNode !== n) return null;
  var r = ji(e, e === nt ? it : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = la(e, r);
  else {
    t = r;
    var l = me;
    me |= 2;
    var o = mh();
    (nt !== e || it !== t) && (Cn = null, Pl = Ve() + 500, Dr(e, t));
    do
      try {
        bv();
        break;
      } catch (a) {
        hh(e, a);
      }
    while (!0);
    Ku(), ta.current = o, me = l, Je !== null ? t = 0 : (nt = null, it = 0, t = et);
  }
  if (t !== 0) {
    if (t === 2 && (l = Is(e), l !== 0 && (r = l, t = nu(e, l))), t === 1) throw n = Po, Dr(e, 0), lr(e, r), Lt(e, Ve()), n;
    if (t === 6) lr(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Pv(l) && (t = la(e, r), t === 2 && (o = Is(e), o !== 0 && (r = o, t = nu(e, o))), t === 1)) throw n = Po, Dr(e, 0), lr(e, r), Lt(e, Ve()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(z(345));
        case 2:
          Ir(e, It, Cn);
          break;
        case 3:
          if (lr(e, r), (r & 130023424) === r && (t = rc + 500 - Ve(), 10 < t)) {
            if (ji(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              St(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Bs(Ir.bind(null, e, It, Cn), t);
            break;
          }
          Ir(e, It, Cn);
          break;
        case 4:
          if (lr(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - cn(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = Ve() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Iv(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Bs(Ir.bind(null, e, It, Cn), r);
            break;
          }
          Ir(e, It, Cn);
          break;
        case 5:
          Ir(e, It, Cn);
          break;
        default:
          throw Error(z(329));
      }
    }
  }
  return Lt(e, Ve()), e.callbackNode === n ? ph.bind(null, e) : null;
}
function nu(e, t) {
  var n = ao;
  return e.current.memoizedState.isDehydrated && (Dr(e, t).flags |= 256), e = la(e, t), e !== 2 && (t = It, It = n, t !== null && ru(t)), e;
}
function ru(e) {
  It === null ? It = e : It.push.apply(It, e);
}
function Pv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!dn(o(), l)) return !1;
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
function lr(e, t) {
  for (t &= ~nc, t &= ~wa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - cn(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Uf(e) {
  if (me & 6) throw Error(z(327));
  wl();
  var t = ji(e, 0);
  if (!(t & 1)) return Lt(e, Ve()), null;
  var n = la(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Is(e);
    r !== 0 && (t = r, n = nu(e, r));
  }
  if (n === 1) throw n = Po, Dr(e, 0), lr(e, t), Lt(e, Ve()), n;
  if (n === 6) throw Error(z(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ir(e, It, Cn), Lt(e, Ve()), null;
}
function lc(e, t) {
  var n = me;
  me |= 1;
  try {
    return e(t);
  } finally {
    me = n, me === 0 && (Pl = Ve() + 500, va && kr());
  }
}
function Wr(e) {
  ir !== null && ir.tag === 0 && !(me & 6) && wl();
  var t = me;
  me |= 1;
  var n = en.transition, r = ye;
  try {
    if (en.transition = null, ye = 1, e) return e();
  } finally {
    ye = r, en.transition = n, me = t, !(me & 6) && kr();
  }
}
function oc() {
  Bt = pl.current, Ie(pl);
}
function Dr(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, ov(n)), Je !== null) for (n = Je.return; n !== null; ) {
    var r = n;
    switch (Ou(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && $i();
        break;
      case 3:
        Ml(), Ie(bt), Ie(mt), Yu();
        break;
      case 5:
        Qu(r);
        break;
      case 4:
        Ml();
        break;
      case 13:
        Ie(De);
        break;
      case 19:
        Ie(De);
        break;
      case 10:
        Wu(r.type._context);
        break;
      case 22:
      case 23:
        oc();
    }
    n = n.return;
  }
  if (nt = e, Je = e = mr(e.current, null), it = Bt = t, et = 0, Po = null, nc = wa = Kr = 0, It = ao = null, Nr !== null) {
    for (t = 0; t < Nr.length; t++) if (n = Nr[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    Nr = null;
  }
  return e;
}
function hh(e, t) {
  do {
    var n = Je;
    try {
      if (Ku(), Ti.current = ea, qi) {
        for (var r = Be.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        qi = !1;
      }
      if (Hr = 0, tt = qe = Be = null, oo = !1, _o = 0, tc.current = null, n === null || n.return === null) {
        et = 1, Po = t, Je = null;
        break;
      }
      e: {
        var o = e, i = n.return, a = n, s = t;
        if (t = it, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, f = a, d = f.tag;
          if (!(f.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var p = f.alternate;
            p ? (f.updateQueue = p.updateQueue, f.memoizedState = p.memoizedState, f.lanes = p.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var m = bf(i);
          if (m !== null) {
            m.flags &= -257, Nf(m, i, a, o, t), m.mode & 1 && Ff(o, u, t), t = m, s = u;
            var x = t.updateQueue;
            if (x === null) {
              var g = /* @__PURE__ */ new Set();
              g.add(s), t.updateQueue = g;
            } else x.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Ff(o, u, t), ic();
              break e;
            }
            s = Error(z(426));
          }
        } else if (be && a.mode & 1) {
          var w = bf(i);
          if (w !== null) {
            !(w.flags & 65536) && (w.flags |= 256), Nf(w, i, a, o, t), ju(Il(s, a));
            break e;
          }
        }
        o = s = Il(s, a), et !== 4 && (et = 2), ao === null ? ao = [o] : ao.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var v = Jp(o, s, t);
              Tf(o, v);
              break e;
            case 1:
              a = s;
              var c = o.type, h = o.stateNode;
              if (!(o.flags & 128) && (typeof c.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (pr === null || !pr.has(h)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var y = Zp(o, a, t);
                Tf(o, y);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      gh(n);
    } catch (S) {
      t = S, Je === n && n !== null && (Je = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function mh() {
  var e = ta.current;
  return ta.current = ea, e === null ? ea : e;
}
function ic() {
  (et === 0 || et === 3 || et === 2) && (et = 4), nt === null || !(Kr & 268435455) && !(wa & 268435455) || lr(nt, it);
}
function la(e, t) {
  var n = me;
  me |= 2;
  var r = mh();
  (nt !== e || it !== t) && (Cn = null, Dr(e, t));
  do
    try {
      Fv();
      break;
    } catch (l) {
      hh(e, l);
    }
  while (!0);
  if (Ku(), me = n, ta.current = r, Je !== null) throw Error(z(261));
  return nt = null, it = 0, et;
}
function Fv() {
  for (; Je !== null; ) vh(Je);
}
function bv() {
  for (; Je !== null && !nm(); ) vh(Je);
}
function vh(e) {
  var t = xh(e.alternate, e, Bt);
  e.memoizedProps = e.pendingProps, t === null ? gh(e) : Je = t, tc.current = null;
}
function gh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Tv(n, t), n !== null) {
        n.flags &= 32767, Je = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        et = 6, Je = null;
        return;
      }
    } else if (n = Ev(n, t, Bt), n !== null) {
      Je = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      Je = t;
      return;
    }
    Je = t = e;
  } while (t !== null);
  et === 0 && (et = 5);
}
function Ir(e, t, n) {
  var r = ye, l = en.transition;
  try {
    en.transition = null, ye = 1, Nv(e, t, n, r);
  } finally {
    en.transition = l, ye = r;
  }
  return null;
}
function Nv(e, t, n, r) {
  do
    wl();
  while (ir !== null);
  if (me & 6) throw Error(z(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(z(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (dm(e, o), e === nt && (Je = nt = null, it = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || fi || (fi = !0, wh(Oi, function() {
    return wl(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = en.transition, en.transition = null;
    var i = ye;
    ye = 1;
    var a = me;
    me |= 4, tc.current = null, _v(e, n), fh(n, e), Zm(zs), Hi = !!Ls, zs = Ls = null, e.current = n, Mv(n), rm(), me = a, ye = i, en.transition = o;
  } else e.current = n;
  if (fi && (fi = !1, ir = e, ra = l), o = e.pendingLanes, o === 0 && (pr = null), im(n.stateNode), Lt(e, Ve()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (na) throw na = !1, e = eu, eu = null, e;
  return ra & 1 && e.tag !== 0 && wl(), o = e.pendingLanes, o & 1 ? e === tu ? so++ : (so = 0, tu = e) : so = 0, kr(), null;
}
function wl() {
  if (ir !== null) {
    var e = Jd(ra), t = en.transition, n = ye;
    try {
      if (en.transition = null, ye = 16 > e ? 16 : e, ir === null) var r = !1;
      else {
        if (e = ir, ir = null, ra = 0, me & 6) throw Error(z(331));
        var l = me;
        for (me |= 4, O = e.current; O !== null; ) {
          var o = O, i = o.child;
          if (O.flags & 16) {
            var a = o.deletions;
            if (a !== null) {
              for (var s = 0; s < a.length; s++) {
                var u = a[s];
                for (O = u; O !== null; ) {
                  var f = O;
                  switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      io(8, f, o);
                  }
                  var d = f.child;
                  if (d !== null) d.return = f, O = d;
                  else for (; O !== null; ) {
                    f = O;
                    var p = f.sibling, m = f.return;
                    if (sh(f), f === u) {
                      O = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = m, O = p;
                      break;
                    }
                    O = m;
                  }
                }
              }
              var x = o.alternate;
              if (x !== null) {
                var g = x.child;
                if (g !== null) {
                  x.child = null;
                  do {
                    var w = g.sibling;
                    g.sibling = null, g = w;
                  } while (g !== null);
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
                io(9, o, o.return);
            }
            var v = o.sibling;
            if (v !== null) {
              v.return = o.return, O = v;
              break e;
            }
            O = o.return;
          }
        }
        var c = e.current;
        for (O = c; O !== null; ) {
          i = O;
          var h = i.child;
          if (i.subtreeFlags & 2064 && h !== null) h.return = i, O = h;
          else e: for (i = c; O !== null; ) {
            if (a = O, a.flags & 2048) try {
              switch (a.tag) {
                case 0:
                case 11:
                case 15:
                  xa(9, a);
              }
            } catch (S) {
              We(a, a.return, S);
            }
            if (a === i) {
              O = null;
              break e;
            }
            var y = a.sibling;
            if (y !== null) {
              y.return = a.return, O = y;
              break e;
            }
            O = a.return;
          }
        }
        if (me = l, kr(), kn && typeof kn.onPostCommitFiberRoot == "function") try {
          kn.onPostCommitFiberRoot(fa, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      ye = n, en.transition = t;
    }
  }
  return !1;
}
function $f(e, t, n) {
  t = Il(n, t), t = Jp(e, t, 1), e = dr(e, t, 1), t = St(), e !== null && (Oo(e, 1, t), Lt(e, t));
}
function We(e, t, n) {
  if (e.tag === 3) $f(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      $f(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (pr === null || !pr.has(r))) {
        e = Il(n, e), e = Zp(t, e, 1), t = dr(t, e, 1), e = St(), t !== null && (Oo(t, 1, e), Lt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Lv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = St(), e.pingedLanes |= e.suspendedLanes & n, nt === e && (it & n) === n && (et === 4 || et === 3 && (it & 130023424) === it && 500 > Ve() - rc ? Dr(e, 0) : nc |= n), Lt(e, t);
}
function yh(e, t) {
  t === 0 && (e.mode & 1 ? (t = ti, ti <<= 1, !(ti & 130023424) && (ti = 4194304)) : t = 1);
  var n = St();
  e = Hn(e, t), e !== null && (Oo(e, t, n), Lt(e, n));
}
function zv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), yh(e, n);
}
function Dv(e, t) {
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
  r !== null && r.delete(t), yh(e, n);
}
var xh;
xh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || bt.current) Ft = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ft = !1, Sv(e, t, n);
    Ft = !!(e.flags & 131072);
  }
  else Ft = !1, be && t.flags & 1048576 && Ep(t, Yi, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      _i(e, t), e = t.pendingProps;
      var l = Tl(t, mt.current);
      xl(t, n), l = Xu(null, t, r, e, l, n);
      var o = Ju();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Nt(r) ? (o = !0, Vi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, $u(t), l.updater = ya, t.stateNode = l, l._reactInternals = t, Ws(t, r, e, n), t = Vs(null, t, r, !0, o, n)) : (t.tag = 0, be && o && Au(t), wt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (_i(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Rv(r), e = an(r, e), l) {
          case 0:
            t = $s(null, t, r, e, n);
            break e;
          case 1:
            t = Df(null, t, r, e, n);
            break e;
          case 11:
            t = Lf(null, t, r, e, n);
            break e;
          case 14:
            t = zf(null, t, r, an(r.type, e), n);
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
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), $s(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), Df(e, t, r, l, n);
    case 3:
      e: {
        if (nh(t), e === null) throw Error(z(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, Pp(e, t), Ji(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Il(Error(z(423)), t), t = Bf(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Il(Error(z(424)), t), t = Bf(e, t, r, n, l);
          break e;
        } else for (jt = fr(t.stateNode.containerInfo.firstChild), Ht = t, be = !0, un = null, n = Mp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Cl(), r === l) {
            t = Kn(e, t, n);
            break e;
          }
          wt(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Fp(t), e === null && js(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Ds(r, l) ? i = null : o !== null && Ds(r, o) && (t.flags |= 32), th(e, t), wt(e, t, i, n), t.child;
    case 6:
      return e === null && js(t), null;
    case 13:
      return rh(e, t, n);
    case 4:
      return Vu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _l(t, null, r, n) : wt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), Lf(e, t, r, l, n);
    case 7:
      return wt(e, t, t.pendingProps, n), t.child;
    case 8:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Te(Gi, r._currentValue), r._currentValue = i, o !== null) if (dn(o.value, i)) {
          if (o.children === l.children && !bt.current) {
            t = Kn(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var a = o.dependencies;
          if (a !== null) {
            i = o.child;
            for (var s = a.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = Ln(-1, n & -n), s.tag = 2;
                  var u = o.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var f = u.pending;
                    f === null ? s.next = s : (s.next = f.next, f.next = s), u.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Hs(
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
            i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), Hs(i, n, t), i = o.sibling;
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
      return l = t.type, r = t.pendingProps.children, xl(t, n), l = tn(l), r = r(l), t.flags |= 1, wt(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = an(r, t.pendingProps), l = an(r.type, l), zf(e, t, r, l, n);
    case 15:
      return qp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), _i(e, t), t.tag = 1, Nt(r) ? (e = !0, Vi(t)) : e = !1, xl(t, n), Xp(t, r, l), Ws(t, r, l, n), Vs(null, t, r, !0, e, n);
    case 19:
      return lh(e, t, n);
    case 22:
      return eh(e, t, n);
  }
  throw Error(z(156, t.tag));
};
function wh(e, t) {
  return Qd(e, t);
}
function Bv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Zt(e, t, n, r) {
  return new Bv(e, t, n, r);
}
function ac(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Rv(e) {
  if (typeof e == "function") return ac(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === _u) return 11;
    if (e === Mu) return 14;
  }
  return 2;
}
function mr(e, t) {
  var n = e.alternate;
  return n === null ? (n = Zt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Pi(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") ac(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case rl:
      return Br(n.children, l, o, t);
    case Cu:
      i = 8, l |= 8;
      break;
    case ps:
      return e = Zt(12, n, t, l | 2), e.elementType = ps, e.lanes = o, e;
    case hs:
      return e = Zt(13, n, t, l), e.elementType = hs, e.lanes = o, e;
    case ms:
      return e = Zt(19, n, t, l), e.elementType = ms, e.lanes = o, e;
    case Fd:
      return ka(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Id:
          i = 10;
          break e;
        case Pd:
          i = 9;
          break e;
        case _u:
          i = 11;
          break e;
        case Mu:
          i = 14;
          break e;
        case er:
          i = 16, r = null;
          break e;
      }
      throw Error(z(130, e == null ? e : typeof e, ""));
  }
  return t = Zt(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Br(e, t, n, r) {
  return e = Zt(7, e, r, t), e.lanes = n, e;
}
function ka(e, t, n, r) {
  return e = Zt(22, e, r, t), e.elementType = Fd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function os(e, t, n) {
  return e = Zt(6, e, null, t), e.lanes = n, e;
}
function is(e, t, n) {
  return t = Zt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Av(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ja(0), this.expirationTimes = ja(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ja(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function sc(e, t, n, r, l, o, i, a, s) {
  return e = new Av(e, t, n, a, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Zt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, $u(o), e;
}
function Ov(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: nl, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function kh(e) {
  if (!e) return gr;
  e = e._reactInternals;
  e: {
    if (Qr(e) !== e || e.tag !== 1) throw Error(z(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Nt(t.type)) {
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
    if (Nt(n)) return kp(e, n, t);
  }
  return t;
}
function Sh(e, t, n, r, l, o, i, a, s) {
  return e = sc(n, r, !0, e, l, o, i, a, s), e.context = kh(null), n = e.current, r = St(), l = hr(n), o = Ln(r, l), o.callback = t ?? null, dr(n, o, l), e.current.lanes = l, Oo(e, l, r), Lt(e, r), e;
}
function Sa(e, t, n, r) {
  var l = t.current, o = St(), i = hr(l);
  return n = kh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ln(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = dr(l, t, i), e !== null && (fn(e, l, i, o), Ei(e, l, i)), i;
}
function oa(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Vf(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function uc(e, t) {
  Vf(e, t), (e = e.alternate) && Vf(e, t);
}
function jv() {
  return null;
}
var Eh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function cc(e) {
  this._internalRoot = e;
}
Ea.prototype.render = cc.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(z(409));
  Sa(e, t, null, null);
};
Ea.prototype.unmount = cc.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Wr(function() {
      Sa(null, e, null, null);
    }), t[jn] = null;
  }
};
function Ea(e) {
  this._internalRoot = e;
}
Ea.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = ep();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < rr.length && t !== 0 && t < rr[n].priority; n++) ;
    rr.splice(n, 0, e), n === 0 && np(e);
  }
};
function fc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Ta(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Qf() {
}
function Hv(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = oa(i);
        o.call(u);
      };
    }
    var i = Sh(t, r, e, 0, null, !1, !1, "", Qf);
    return e._reactRootContainer = i, e[jn] = i.current, ko(e.nodeType === 8 ? e.parentNode : e), Wr(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function() {
      var u = oa(s);
      a.call(u);
    };
  }
  var s = sc(e, 0, !1, null, null, !1, !1, "", Qf);
  return e._reactRootContainer = s, e[jn] = s.current, ko(e.nodeType === 8 ? e.parentNode : e), Wr(function() {
    Sa(t, s, n, r);
  }), s;
}
function Ca(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var a = l;
      l = function() {
        var s = oa(i);
        a.call(s);
      };
    }
    Sa(t, i, e, l);
  } else i = Hv(n, t, e, l, r);
  return oa(i);
}
Zd = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Jl(t.pendingLanes);
        n !== 0 && (Fu(t, n | 1), Lt(t, Ve()), !(me & 6) && (Pl = Ve() + 500, kr()));
      }
      break;
    case 13:
      Wr(function() {
        var r = Hn(e, 1);
        if (r !== null) {
          var l = St();
          fn(r, e, 1, l);
        }
      }), uc(e, 1);
  }
};
bu = function(e) {
  if (e.tag === 13) {
    var t = Hn(e, 134217728);
    if (t !== null) {
      var n = St();
      fn(t, e, 134217728, n);
    }
    uc(e, 134217728);
  }
};
qd = function(e) {
  if (e.tag === 13) {
    var t = hr(e), n = Hn(e, t);
    if (n !== null) {
      var r = St();
      fn(n, e, t, r);
    }
    uc(e, t);
  }
};
ep = function() {
  return ye;
};
tp = function(e, t) {
  var n = ye;
  try {
    return ye = e, t();
  } finally {
    ye = n;
  }
};
Cs = function(e, t, n) {
  switch (t) {
    case "input":
      if (ys(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = ma(r);
            if (!l) throw Error(z(90));
            Nd(r), ys(r, l);
          }
        }
      }
      break;
    case "textarea":
      zd(e, n);
      break;
    case "select":
      t = n.value, t != null && ml(e, !!n.multiple, t, !1);
  }
};
Hd = lc;
Kd = Wr;
var Kv = { usingClientEntryPoint: !1, Events: [Ho, al, ma, Od, jd, lc] }, $l = { findFiberByHostInstance: br, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Wv = { bundleType: $l.bundleType, version: $l.version, rendererPackageName: $l.rendererPackageName, rendererConfig: $l.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Un.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = $d(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: $l.findFiberByHostInstance || jv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var di = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!di.isDisabled && di.supportsFiber) try {
    fa = di.inject(Wv), kn = di;
  } catch {
  }
}
$t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kv;
$t.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!fc(t)) throw Error(z(200));
  return Ov(e, t, null, n);
};
$t.createRoot = function(e, t) {
  if (!fc(e)) throw Error(z(299));
  var n = !1, r = "", l = Eh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = sc(e, 1, !1, null, null, n, !1, r, l), e[jn] = t.current, ko(e.nodeType === 8 ? e.parentNode : e), new cc(t);
};
$t.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(z(188)) : (e = Object.keys(e).join(","), Error(z(268, e)));
  return e = $d(t), e = e === null ? null : e.stateNode, e;
};
$t.flushSync = function(e) {
  return Wr(e);
};
$t.hydrate = function(e, t, n) {
  if (!Ta(t)) throw Error(z(200));
  return Ca(null, e, t, !0, n);
};
$t.hydrateRoot = function(e, t, n) {
  if (!fc(e)) throw Error(z(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = Eh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Sh(t, null, e, 1, n ?? null, l, !1, o, i), e[jn] = t.current, ko(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new Ea(t);
};
$t.render = function(e, t, n) {
  if (!Ta(t)) throw Error(z(200));
  return Ca(null, e, t, !1, n);
};
$t.unmountComponentAtNode = function(e) {
  if (!Ta(e)) throw Error(z(40));
  return e._reactRootContainer ? (Wr(function() {
    Ca(null, null, e, !1, function() {
      e._reactRootContainer = null, e[jn] = null;
    });
  }), !0) : !1;
};
$t.unstable_batchedUpdates = lc;
$t.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Ta(n)) throw Error(z(200));
  if (e == null || e._reactInternals === void 0) throw Error(z(38));
  return Ca(e, t, n, !1, r);
};
$t.version = "18.3.1-next-f1338f8080-20240426";
function Th() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Th);
    } catch (e) {
      console.error(e);
    }
}
Th(), Td.exports = $t;
var Uv = Td.exports, Ch, Yf = Uv;
Ch = Yf.createRoot, Yf.hydrateRoot;
var _a = "https://qt.gtimg.cn/q=", as = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", $v = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", Wo = "b2884a393a59ad64002292a3e90d46a5", _h = {}, te = {}, Rr = localStorage.getItem("show5dVolume") !== "false", dc = "priceAlerts";
function Yr() {
  try {
    var e = JSON.parse(localStorage.getItem(dc) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function pc(e) {
  if (localStorage.setItem(dc, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  Lc();
}
function Vv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: Vn(),
    groups: zn,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: Yr()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
  n.href = URL.createObjectURL(t), n.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", n.click(), setTimeout(function() {
    URL.revokeObjectURL(n.href);
  }, 1e3);
  var r = document.getElementById("backupStatus");
  r && (r.textContent = "已导出 " + e.list.length + " 只自选股", r.style.color = "#12b76a");
}
function Qv(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        Fo = l.list.slice(), Array.isArray(l.groups) && (zn = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(dc, JSON.stringify(l.alerts)), Pe = null, localStorage.removeItem("wlCurrentGroup");
        var o = Xr(["watchlistSet"]);
        o && Promise.resolve(o.call(yr.api, {
          symbols: Fo.map(function(i) {
            return { symbol: i };
          }),
          groups: zn.map(function(i, a) {
            return { id: Bl(i.name) || "imp" + a, name: i.name };
          })
        })).then(function() {
          return Jr();
        }), Nc(), r && (r.textContent = "已导入 " + l.list.length + " 只自选股" + (o ? "" : "(宿主未开放写入, 仅本次会话生效)"), r.style.color = "#12b76a");
      } catch (i) {
        r && (r.textContent = "导入失败: " + (i.message || i), r.style.color = "#f04438");
      }
      e.value = "";
    }, n.readAsText(t);
  }
}
function Ma() {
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
function hc() {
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
var Yv = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Gr(e) {
  return e ? Yv.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function Sr(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Gr(e) : !0;
}
function mc(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Ia(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function En(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Pa(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var n = JSON.parse(t);
    return n ? n.data : null;
  } catch {
    return null;
  }
}
var uo = [
  { id: "sh000001", code: "000001.SH", name: "上证指数", shortName: "上证指数", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sh000680", code: "000680.SH", name: "科创综指", shortName: "科创综指", altId: "sh000688", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sz399006", code: "399006.SZ", name: "创业板指", shortName: "创指", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "gzN225", code: "N225", name: "日经225", shortName: "日经225", emSecid: "100.N225", price: 0, change_pct: 0, last_close: 0, type: "global" },
  { id: "gzKS11", code: "KS11", name: "韩国首尔综合", shortName: "韩国综合", altId: "gzKOSPI", emSecid: "100.KS11", price: 0, change_pct: 0, last_close: 0, type: "global" }
];
function Er(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, n = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return n || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function $n(e) {
  var t = e.getBoundingClientRect(), n = window.devicePixelRatio || 1, r = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, l = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(r * n), e.height = Math.round(l * n);
  var o = e.getContext("2d");
  return o.resetTransform && o.resetTransform(), o.scale(n, n), { ctx: o, w: r, h: l, dpr: n };
}
var Gv = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], Fo = Gv.slice(), zl = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function Vn() {
  return Fo;
}
function Xv(e) {
  Fo = e.slice();
}
function kl(e) {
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
function vc(e, t) {
  var n = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function Dl(e, t) {
  var n = String(e).split("."), r = n[0], l = n[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + r : "hk" + r : l === "US" ? "us" + r : l === "BJ" ? "bj" + r : l === "SH" ? "sh" + r : l === "SZ" ? "sz" + r : e;
}
function Uo(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var a = l.startsWith("us"), s = l.startsWith("hk") || l.startsWith("r_hk") || !a && i.length === 5, u = a ? i.split(".")[0] + ".US" : i + (s ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        a && (_h[u] = i);
        var f = +o[3] || 0, d = +o[4] || 0, p = f > 0 && d > 0 ? +(f - d).toFixed(3) : +o[31] || 0, m = f > 0 && d > 0 ? +((f - d) / d * 100).toFixed(2) : +o[32] || 0, x = parseFloat(o[45]) || 0, g = parseFloat(o[44]) || 0;
        x === 0 && (x = g);
        var w = +o[37] || 0, v = s || a ? w / 1e4 : w, c = +o[38] || 0, h = g || x;
        c === 0 && v > 0 && h > 0 && (c = +(v / (h * 100)).toFixed(2)), t.push({
          _fc: u,
          symbol: i,
          name: o[1],
          price: f,
          last_close: d,
          open: +o[5] || 0,
          change_amt: p,
          change_pct: m,
          high: +o[33] || 0,
          low: +o[34] || 0,
          volume: +o[36] || 0,
          amount_wan: v,
          turnover_pct: c,
          pe_ttm: +o[39] || 0,
          amplitude_pct: +o[43] || 0,
          mcap_yi: x,
          float_mcap_yi: g,
          float_ratio: x > 0 ? +(g / x * 100).toFixed(2) : 0,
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
function Mh(e) {
  for (var t = [], n = 0; n < e.length; n += 50)
    t.push(e.slice(n, n + 50).map(function(r) {
      return Dl(r, !0);
    }).join(","));
  return Promise.all(t.map(function(r) {
    return fetch(_a + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(l) {
      return l.arrayBuffer();
    }).then(function(l) {
      try {
        return new TextDecoder("gbk").decode(l);
      } catch {
        return new TextDecoder("utf-8").decode(l);
      }
    }).then(Uo);
  })).then(function(r) {
    return [].concat.apply([], r);
  });
}
function Ih() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(_a + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
    uo.forEach(function(o) {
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
            var f = +a[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - f).toFixed(2) : 0;
          }
        }
      } else if (o.id === "gzKS11") {
        var i = n.gzKS11 || n.gzKOSPI;
        if (i) {
          var a = i.split("~");
          if (a.length >= 6) {
            o.price = +a[3] || 0, o.change_pct = +a[5] || 0;
            var f = +a[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - f).toFixed(2) : 0;
          }
        }
      }
    }), lu();
  }).catch(function() {
    lu();
  });
}
function lu() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    uo.forEach(function(n) {
      var r = n.change_pct > 0 ? "up" : n.change_pct < 0 ? "down" : "flat", l = n.change_pct > 0 ? "+" : "", o = n.code === "000001.SH" && n.price ? n.price.toFixed(2) : "", i = n.change_pct != null && !isNaN(n.change_pct) ? l + n.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + r + `" onclick="openIndexModal('` + n.code + `')" title="` + n.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + n.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + n.code + "', '" + n.name + `')" style="cursor:pointer">` + n.shortName + '</span><span class="ib-val">' + o + '</span><span class="ib-pct" title="' + n.name + ' · 点击查看分时图">' + i + "</span></div>";
    }), e.innerHTML = t;
  }
}
function Jv(e) {
  for (var t = null, n = 0; n < uo.length; n++)
    if (uo[n].code === e) {
      t = uo[n];
      break;
    }
  t && Fa(t.code, t.name, t.last_close || 0);
}
function Qn() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("moneyflow.api") || localStorage.getItem("wl.proxyBase");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var Gf = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function $o(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= Gf.length) {
      r(null);
      return;
    }
    var i = Gf[l++], a = !1, s = null, u = document.createElement("script");
    u.id = t, u.referrerPolicy = "no-referrer";
    function f() {
      if (a) return !0;
      a = !0, clearTimeout(s);
      var d = document.getElementById(t);
      return d && d.remove(), delete window[t], !1;
    }
    s = setTimeout(function() {
      f() || o();
    }, n || 4e3), window[t] = function(d) {
      f() || r(d);
    }, u.onerror = function() {
      f() || o();
    }, u.src = i + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(u);
  }
  o();
}
function ou(e, t) {
  if (!e || e.code !== 0) return null;
  for (var n = (e.data || {})[t] || {}, r = (n.data || {}).data || [], l = [], o = [], i = [], a = [], s = 0, u = 0; u < r.length; u++) {
    var f = r[u].split(" ");
    if (!(f.length < 4)) {
      a.push(f[0]), l.push(+f[1]);
      var d = +f[2] || 0, p = +f[3] || 0;
      i.push(d), o.push(Math.max(0, p - s)), s = p;
    }
  }
  var m = (n.qt || {})[t] || [];
  return {
    prices: l,
    amounts: o,
    cumVols: i,
    rawTimes: a,
    last_close: m.length > 4 && +m[4] || 0,
    turnover_pct: m.length > 38 && +m[38] || 0
  };
}
function gc(e, t) {
  var n = te[e];
  if (n && n.prices && n.prices.length > 0 && n.priceTs && (!zt(e) || Date.now() - n.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(n);
  if (e === "N225" || e === "KS11") {
    let s = function(d) {
      if (!d || !d.data || !d.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var p = d.data.trends, m = [], x = [], g = [], w = [], v = +d.data.preClose || 0, c = 0; c < p.length; c++) {
        var h = p[c].split(","), y = (h[0].split(" ")[1] || "").replace(":", "");
        w.push(y), m.push(parseFloat(h[2]) || 0), x.push(parseFloat(h[6]) || 0), g.push(parseFloat(h[5]) || 0);
      }
      var S = { prices: m, amounts: x, cumVols: g, rawTimes: w, last_close: v, turnover_pct: 0 };
      return te[e] = Object.assign({}, S, { priceTs: Date.now() }), S;
    }, u = function() {
      var d = "/api/qt/stock/trends2/get?secid=" + r + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + Wo;
      return new Promise(function(p) {
        $o(d, "cb_idx_trends_" + Date.now(), 4e3, function(m) {
          p(s(m));
        });
      });
    }, f = function() {
      var d = Qn();
      return fetch(d + "/em/trends?secid=" + r + "&ndays=1", { cache: "no-cache" }).then(function(p) {
        return p.json();
      }).then(function(p) {
        return p && p.data && p.data.trends && p.data.trends.length ? s({ data: p.data }) : Zv(r).then(function(m) {
          if (m && m.rows && m.rows.length >= 2) {
            var x = [], g = [];
            return m.rows.forEach(function(w) {
              var v = ("0" + new Date(w.t * 1e3).getUTCHours()).slice(-2) + ("0" + new Date(w.t * 1e3).getUTCMinutes()).slice(-2);
              g.push(v), x.push(w.price);
            }), { prices: x, amounts: [], cumVols: [], rawTimes: g, last_close: m.preClose, turnover_pct: 0 };
          }
          return u();
        });
      }).catch(function() {
        return u();
      });
    };
    var r = e === "N225" ? "100.N225" : "100.KS11", l = "gz" + e;
    return fetch(as + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
      return d.json();
    }).then(function(d) {
      for (var p = d && d.code === 0 && d.data ? d.data[l] || {} : {}, m = (p.data || {}).data || [], x = [], g = [], w = [], v = [], c = 0, h = 0; h < m.length; h++) {
        var y = m[h].split(" ");
        if (!(y.length < 4)) {
          v.push(y[0]), x.push(+y[1]);
          var S = +y[2] || 0, k = +y[3] || 0;
          w.push(S), g.push(Math.max(0, k - c)), c = k;
        }
      }
      if (x.length) {
        var C = (p.qt || {})[l] || [], _ = { prices: x, amounts: g, cumVols: w, rawTimes: v, last_close: C.length > 4 && +C[4] || 0, turnover_pct: 0 };
        return te[e] = Object.assign({}, _, { priceTs: Date.now() }), _;
      }
      return f();
    }).catch(function() {
      return f();
    });
  }
  var o = Dl(e, !1);
  if (ql[e] && Date.now() < ql[e]) return Promise.resolve(i());
  function i() {
    return ql[e] > Date.now() || (ql[e] = Date.now() + 6e4), { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function a(s) {
    return te[e] || (te[e] = {}), Object.assign(te[e], s, { priceTs: Date.now() }), s;
  }
  return fetch(as + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(s) {
    return s.json();
  }).then(function(s) {
    var u = ou(s, o);
    return u && u.prices.length ? a(u) : o === "sh000680" ? fetch(as + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.json();
    }).then(function(f) {
      var d = ou(f, "sh000688");
      return d && d.prices.length ? (d.turnover_pct = 0, a(d)) : i();
    }) : i();
  });
}
function Ph(e, t) {
  if (!zt(e) && te[e] && te[e].day5Trends) {
    t(te[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = Dl(e, !1);
  fetch($v + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
    return o.json();
  }).then(function(o) {
    if (!o || o.code !== 0 || !o.data || !o.data[l])
      throw new Error("tx empty");
    var i = o.data[l], a = i.data, s = [];
    if (Array.isArray(a) ? a.forEach(function(d) {
      if (d) {
        var p = (d.date || "").replace(/[^\d]/g, "");
        s.push({ dateKey: p, itemObj: d });
      }
    }) : a && typeof a == "object" && Object.keys(a).forEach(function(d) {
      var p = a[d] || {}, m = (p.date || d || "").replace(/[^\d]/g, "");
      s.push({ dateKey: m, itemObj: p });
    }), !s.length) throw new Error("no dayList");
    s.sort(function(d, p) {
      return d.dateKey.localeCompare(p.dateKey);
    });
    var u = [];
    if (s.forEach(function(d) {
      for (var p = d.itemObj || {}, m = p.data || [], x = d.dateKey, g = x.length >= 8 ? x.substring(0, 4) + "-" + x.substring(4, 6) + "-" + x.substring(6, 8) : x, w = 0, v = 0, c = 0; c < m.length; c++) {
        var h = m[c].split(" ");
        if (!(h.length < 2)) {
          var y = h[0].replace(/[^\d]/g, "");
          if (y.length < 4 && (y = ("0000" + y).slice(-4)), !(!n && !r && y > "1500") && !(r && y > "1600") && !(y < "0930")) {
            var S = g + " " + y.substring(0, 2) + ":" + y.substring(2, 4), k = parseFloat(h[1]) || 0, C = parseFloat(h[2]) || 0, _ = c === 0 ? C : Math.max(0, C - w);
            w = C;
            var b = 0;
            if (h.length >= 4 && parseFloat(h[3]) > 0) {
              var I = parseFloat(h[3]);
              b = c === 0 ? I : Math.max(0, I - v), v = I;
            } else
              b = _ * (n ? 1 : 100) * k;
            u.push(S + "," + k + "," + k + "," + k + "," + k + "," + _ + "," + b + "," + k);
          }
        }
      }
    }), !u.length) throw new Error("trends empty");
    var f = { trends: u };
    te[e] || (te[e] = {}), te[e].day5Trends = f, En("trends5d_" + e, f), t(f);
  }).catch(function() {
    if (r) {
      t(te[e] && te[e].day5Trends || null);
      return;
    }
    Fh(e, t);
  });
}
function Fh(e, t) {
  var n = Pa("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", a = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, s = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = Qn(), f = "/api/qt/stock/trends2/get?secid=" + a + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + Wo;
  fetch(u + "/em/trends?secid=" + a + "&ndays=5", { cache: "no-cache" }).then(function(d) {
    return d.json();
  }).then(function(d) {
    if (!d || !d.data || !d.data.trends) throw new Error("proxy empty");
    te[e] || (te[e] = {}), te[e].day5Trends = d.data, En("trends5d_" + e, d.data), t(d.data);
  }).catch(function() {
    $o(f, s, 9e3, function(d) {
      if (!d || !d.data || !d.data.trends) {
        t(n || null);
        return;
      }
      te[e] || (te[e] = {}), te[e].day5Trends = d.data, En("trends5d_" + e, d.data), t(d.data);
    });
  });
}
var kt = "", co = "em", Ke = { em: 0, tdx: 0, jsonp: 0 }, yc = "";
function xc(e, t) {
  if (Sr(e)) {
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
        En("fflow_" + e, r);
      } catch {
      }
    }
  }
  if (!zt(e) && te[e] && te[e].fundFlow && te[e].fundFlow.length > 0) {
    kt = "", t(te[e].fundFlow);
    return;
  }
  if (te[e] && te[e].fundFlow && te[e].flowTs && n - te[e].flowTs < 1e4) {
    t(te[e].fundFlow);
    return;
  }
  bh(e, t);
}
function bh(e, t) {
  var n = Pa("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Wo, f = Qn(), d = Date.now(), p = Ke.em <= d, m = Ke.tdx <= d, x = Ke.jsonp <= d, g = function() {
    kt = kt || "东财数据不可用", t(n && n.length > 0 ? n : []);
  }, w = function() {
    if (!x) {
      g();
      return;
    }
    $o(u, s, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        Ke.jsonp = Date.now() + 18e4, g();
        return;
      }
      Ke.jsonp = 0, kt = "", co = "em";
      for (var h = [], y = c.data.klines, S = 0; S < y.length; S++) {
        var k = y[S].split(",");
        if (!(k.length < 6)) {
          var C = k[0].split(" ")[1] || k[0];
          h.push({
            time: C.replace(":", ""),
            timeFull: C,
            mIdx: fo(C, "cn"),
            main: parseFloat(k[1]) || 0,
            small: parseFloat(k[2]) || 0,
            mid: parseFloat(k[3]) || 0,
            large: parseFloat(k[4]) || 0,
            super: parseFloat(k[5]) || 0
          });
        }
      }
      te[e] || (te[e] = {}), te[e].fundFlow = h, te[e].flowTs = Date.now(), En("fflow_" + e, h), t(h);
    });
  }, v = function() {
    if (!m) {
      w();
      return;
    }
    fetch(f + "/tdx/fflow/intraday?secid=" + a, { cache: "no-cache" }).then(function(c) {
      return c.ok ? c.json() : null;
    }).then(function(c) {
      var h = c && c.rows || [], y = c && c.data_date || "";
      if (h.length < 2 || y !== Ma()) {
        Ke.tdx = Date.now() + 18e4, w();
        return;
      }
      Ke.tdx = 0, yc = y, co = "tdx";
      for (var S = [], k = 0; k < h.length; k++) {
        var C = String(h[k].date || ""), _ = C.split(" ")[1] || C;
        S.push({
          time: _.replace(":", ""),
          timeFull: _,
          mIdx: fo(_, "cn"),
          main: parseFloat(h[k].main) || 0,
          small: parseFloat(h[k].small) || 0,
          mid: parseFloat(h[k].medium) || 0,
          large: parseFloat(h[k].large) || 0,
          super: parseFloat(h[k].super) || 0,
          approx: !0
        });
      }
      kt = "", te[e] || (te[e] = {}), te[e].fundFlow = S, te[e].flowTs = Date.now(), En("fflow_" + e, S), t(S);
    }).catch(function() {
      Ke.tdx = Date.now() + 18e4, w();
    });
  };
  if (!p) {
    v();
    return;
  }
  fetch(f + "/em/fflow?secid=" + a + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(h) {
      return { ok: c.ok, d: h };
    });
  }).then(function(c) {
    var h = c.d && c.d.rows || [];
    if (!h.length) {
      Ke.em = Date.now() + 18e4, v();
      return;
    }
    Ke.em = 0, co = "em";
    for (var y = [], S = 0; S < h.length; S++) {
      var k = String(h[S].date || ""), C = k.split(" ")[1] || k;
      y.push({
        time: C.replace(":", ""),
        timeFull: C,
        mIdx: fo(C, "cn"),
        main: parseFloat(h[S].main) || 0,
        small: parseFloat(h[S].small) || 0,
        mid: parseFloat(h[S].medium) || 0,
        large: parseFloat(h[S].large) || 0,
        super: parseFloat(h[S].super) || 0
      });
    }
    kt = "", te[e] || (te[e] = {}), te[e].fundFlow = y, te[e].flowTs = Date.now(), En("fflow_" + e, y), t(y);
  }).catch(function() {
    Ke.em = Date.now() + 18e4, v();
  });
}
function Nh(e, t) {
  if (Sr(e)) {
    t(null);
    return;
  }
  Lh(e, t);
}
function Lh(e, t) {
  var n = Pa("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Wo, f = Qn(), d = Date.now(), p = Ke.em <= d, m = Ke.tdx <= d, x = Ke.jsonp <= d, g = function() {
    t(n || null);
  }, w = function() {
    if (!x) {
      g();
      return;
    }
    $o(u, s, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        Ke.jsonp = Date.now() + 18e4, g();
        return;
      }
      Ke.jsonp = 0;
      for (var h = {}, y = 0; y < c.data.klines.length; y++) {
        var S = c.data.klines[y].split(",");
        if (!(S.length < 6)) {
          var k = S[0].trim(), C = {
            main: parseFloat(S[1]) || 0,
            small: parseFloat(S[2]) || 0,
            mid: parseFloat(S[3]) || 0,
            large: parseFloat(S[4]) || 0,
            super: parseFloat(S[5]) || 0
          };
          h[k] = C, h[k.replace(/-/g, "")] = C;
        }
      }
      En("dfflow_" + e, h), t(h);
    });
  }, v = function() {
    if (!m) {
      w();
      return;
    }
    fetch(f + "/tdx/fflow/daily?secid=" + a + "&days=20", { cache: "no-cache" }).then(function(c) {
      return c.ok ? c.json() : null;
    }).then(function(c) {
      var h = c && c.rows || [];
      if (!h.length) {
        Ke.tdx = Date.now() + 18e4, w();
        return;
      }
      Ke.tdx = 0;
      for (var y = {}, S = 0; S < h.length; S++) {
        var k = String(h[S].date || "").trim();
        if (k) {
          var C = {
            main: parseFloat(h[S].main) || 0,
            small: parseFloat(h[S].small) || 0,
            mid: parseFloat(h[S].medium) || 0,
            large: parseFloat(h[S].large) || 0,
            super: parseFloat(h[S].super) || 0,
            approx: !0
          };
          y[k] = C, y[k.replace(/-/g, "")] = C;
        }
      }
      t(y);
    }).catch(function() {
      Ke.tdx = Date.now() + 18e4, w();
    });
  };
  if (!p) {
    v();
    return;
  }
  fetch(f + "/em/fflow?secid=" + a + "&klt=101&lmt=300", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(h) {
      return { ok: c.ok, d: h };
    });
  }).then(function(c) {
    var h = c.d && c.d.rows || [];
    if (!h.length) {
      Ke.em = Date.now() + 18e4, v();
      return;
    }
    Ke.em = 0;
    for (var y = {}, S = 0; S < h.length; S++) {
      var k = String(h[S].date || "").trim();
      if (k) {
        var C = {
          main: parseFloat(h[S].main) || 0,
          small: parseFloat(h[S].small) || 0,
          mid: parseFloat(h[S].medium) || 0,
          large: parseFloat(h[S].large) || 0,
          super: parseFloat(h[S].super) || 0
        };
        y[k] = C, y[k.replace(/-/g, "")] = C;
      }
    }
    En("dfflow_" + e, y), t(y);
  }).catch(function() {
    Ke.em = Date.now() + 18e4, v();
  });
}
function zh(e, t, n) {
  return wc(e, t, n || "1");
}
function wc(e, t, n) {
  t = t || "101", n = n || "1";
  var r = "cb_emskline_" + Date.now() + "_" + Math.floor(Math.random() * 1e3);
  function l(a) {
    for (var s = a && a.data && a.data.klines || [], u = [], f = 0; f < s.length; f++) {
      var d = s[f].split(",");
      if (!(d.length < 7)) {
        var p = +d[1], m = +d[2], x = +d[3], g = +d[4];
        !(p > 0) || !(m > 0) || !(x > 0) || !(g > 0) || x < g || u.push({ date: d[0].trim(), open: p, close: m, high: x, low: g, vol: +d[5] || 0, amt: +d[6] || 0 });
      }
    }
    return u;
  }
  function o(a) {
    if (a.length < 60) return !1;
    var s = (new Date(a[a.length - 1].date) - new Date(a[0].date)) / 864e5;
    return a.length >= s * 0.55;
  }
  var i = Qn();
  return fetch(i + "/em/kline?secid=" + e + "&klt=" + t + "&fqt=" + n + "&lmt=500", { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    var s = a && a.rows || [];
    if (s.length && o(s)) return s;
    throw new Error("proxy rows insufficient");
  }).catch(function() {
    return new Promise(function(a) {
      var s = 0, u = ["https://push2his.eastmoney.com", "https://push2test.eastmoney.com", "https://push2delay.eastmoney.com"], f = null;
      function d() {
        if (s >= u.length) {
          if (f)
            a(f);
          else
            try {
              kc(e).then(function(v) {
                a(v || []);
              }, function() {
                a([]);
              });
            } catch {
              a([]);
            }
          return;
        }
        var p = u[s++], m = !1, x = null, g = document.createElement("script");
        g.id = r, g.referrerPolicy = "no-referrer";
        function w() {
          if (m) return !0;
          m = !0, clearTimeout(x);
          var v = document.getElementById(r);
          return v && v.remove(), delete window[r], !1;
        }
        x = setTimeout(function() {
          w() || d();
        }, 5e3), window[r] = function(v) {
          if (!w()) {
            var c = l(v);
            o(c) ? (a(c), w()) : (c.length && (!f || c.length > f.length) && (f = c), d());
          }
        }, g.onerror = function() {
          w() || d();
        }, g.src = p + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + n + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + Wo + "&cb=" + r + "&_=" + Date.now(), _r(g);
      }
      d();
    });
  });
}
function Zv(e) {
  var t = e === "100.N225" ? "^N225" : e === "100.KS11" ? "^KS11" : null;
  if (!t) return Promise.resolve(null);
  var n = Qn();
  return fetch(n + "/yahoo/kline?symbol=" + encodeURIComponent(t) + "&range=1d&interval=1m", { cache: "no-cache" }).then(function(r) {
    return r.json();
  }).then(function(r) {
    return r && r.rows && r.rows.length >= 2 ? { rows: r.rows, preClose: r.preClose || 0 } : null;
  }).catch(function() {
    return null;
  });
}
function kc(e) {
  var t = Qn();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(n) {
    return n.json();
  }).then(function(n) {
    return n && n.rows || [];
  }).catch(function() {
    return [];
  });
}
function Vo(e, t) {
  t = t || "day";
  var n = Dl(e, !1), r = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), o = Gr(e);
  if (o && (e === "N225" || e === "KS11") && (n = "gz" + e), l) {
    var i = _h[e];
    return i ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + i + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      if (!p || p.code !== 0) return [];
      var m = (p.data || {})["us" + i] || {}, x = m[t] || m["qfq" + t] || [];
      return x.map(function(g) {
        var w = +g[1], v = +g[2], c = +g[3], h = +g[4], y = +g[5] || 0, S = (w + v + c + h) / 4, k = +g[6], C = k && !isNaN(k) && k > 0 ? k : y * S;
        return { date: g[0], open: w, close: v, high: c, low: h, vol: y, amt: C };
      });
    }).catch(function() {
      return [];
    }) : fetch(_a + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.text();
    }).then(function(p) {
      return Uo(p), Vo(e, t);
    }).catch(function() {
      return [];
    });
  }
  function a() {
    var p = e === "N225" || e === "KS11", m = p ? "100." + e : r ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], x = o ? zh(m, "101").then(function(g) {
      return g && g.length ? g : kc(m);
    }) : wc(m, "101", "1");
    return p ? x.then(function(g) {
      var w = Qn();
      return fetch(w + "/yahoo/kline?symbol=" + encodeURIComponent(e === "N225" ? "^N225" : "^KS11") + "&range=5y", { cache: "no-cache" }).then(function(v) {
        return v.json();
      }).then(function(v) {
        var c = v && v.rows || [];
        return c.length > (g || []).length ? c : g || [];
      }).catch(function() {
        return g || [];
      });
    }) : x;
  }
  function s(p) {
    if (!p || p.code !== 0) return [];
    var m = (p.data || {})[n] || {}, x = m["qfq" + t] || m["hk" + t] || m[t] || [];
    return x.map(function(g) {
      var w = +g[1], v = +g[2], c = +g[3], h = +g[4], y = +g[5] || 0, S = (w + v + c + h) / 4, k = +g[6], C = k && !isNaN(k) && k > 0 ? k : y * (r ? 1 : 100) * S;
      return { date: g[0], open: w, close: v, high: c, low: h, vol: y, amt: C };
    });
  }
  var u = r ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], f = 0;
  function d() {
    if (f >= u.length) return a();
    var p = u[f++] + n + "," + t + ",,,500,qfq&_=" + Date.now(), m = typeof AbortController < "u" ? new AbortController() : null, x = m ? setTimeout(function() {
      try {
        m.abort();
      } catch {
      }
    }, 6e3) : null;
    return fetch(p, { cache: "no-cache", signal: m ? m.signal : void 0 }).then(function(g) {
      return g.json();
    }).then(function(g) {
      x && clearTimeout(x);
      var w = s(g);
      return w.length >= 250 ? w : w.length ? a().then(function(v) {
        return v && v.length > w.length ? v : w;
      }) : d();
    }).catch(function() {
      return x && clearTimeout(x), d();
    });
  }
  return d();
}
var Xf = {};
function Dh(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = au[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = Xf[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : Vo(t._fc).then(function(i) {
        return i && i.length && (Xf[t._fc] = { ts: Date.now(), data: i }), i;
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
          var f = i[0].close;
          f > 0 && (t.change_5d = +((s - f) / f * 100).toFixed(2));
        }
        if (a >= 21) {
          var d = i[a - 21].close;
          d > 0 && (t.change_20d = +((s - d) / d * 100).toFixed(2));
        } else if (a >= 2) {
          var f = i[0].close;
          f > 0 && (t.change_20d = +((s - f) / f * 100).toFixed(2));
        }
        if (a >= 61) {
          var p = i[a - 61].close;
          p > 0 && (t.change_60d = +((s - p) / p * 100).toFixed(2));
        } else if (a >= 2) {
          var f = i[0].close;
          f > 0 && (t.change_60d = +((s - f) / f * 100).toFixed(2));
        }
        if (a >= 121) {
          var m = i[a - 121].close;
          m > 0 && (t.change_120d = +((s - m) / m * 100).toFixed(2));
        } else if (a >= 2) {
          var f = i[0].close;
          f > 0 && (t.change_120d = +((s - f) / f * 100).toFixed(2));
        }
        for (var x = (/* @__PURE__ */ new Date()).getFullYear().toString(), g = null, w = a - 1; w >= 0; w--)
          if (i[w].date && !i[w].date.startsWith(x)) {
            g = i[w];
            break;
          }
        g && g.close > 0 && (t.ytd_change = +((s - g.close) / g.close * 100).toFixed(2));
      }
    }).catch(function() {
    });
  }));
}
var xe = [], bo = "change_pct", Fn = !0, Ar = [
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
], Wn = {};
Ar.forEach(function(e) {
  Wn[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  Wn[e] = !1;
});
function qv() {
  Fn = !Fn, document.getElementById("sortDirBtn").textContent = Fn ? "↓ 降序" : "↑ 升序", pn();
}
function Sc() {
  var e = "";
  Ar.forEach(function(r) {
    var l = !!Wn[r.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + r.k + `')">` + r.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var n = Ar.filter(function(r) {
      return !!Wn[r.k];
    }).length;
    t.innerHTML = "显示列(" + n + "/" + Ar.length + ") ▾";
  }
}
function eg(e) {
  Wn[e] = !Wn[e], Sc(), pn();
}
function tg(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", ia);
    }, 0) : document.removeEventListener("click", ia);
  }
}
function ia() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", ia);
}
function Bh(e, t) {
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
function Rh(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function Ah() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return xe.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var a = t[bo] || 0, s = n[bo] || 0;
    return Fn ? s - a : a - s;
  });
}
function Oh() {
  var e = ["140px", "120px"];
  return Ar.forEach(function(t) {
    Wn[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function pn() {
  Qo();
  var e = Oh(), t = Ah(), n = Pe ? Tr(Pe) : null;
  n && (t = t.filter(function(i) {
    return n.codes.indexOf(i._fc) >= 0;
  }));
  var r = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  r += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Ar.forEach(function(i) {
    if (Wn[i.k]) {
      if (i.k === "kthumb") {
        r += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var a = i.k === bo ? '<span class="smark">' + (Fn ? "▼" : "▲") + "</span>" : "";
      r += `<div class="col-cell header-cell" onclick="doSort('` + i.k + `')"` + (i.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + i.l + a + "</div>";
    }
  }), r += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var l = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), o = !1;
  t.forEach(function(i) {
    var a = i._fc, s = l.indexOf(a) >= 0;
    !o && !s && t.filter(function(u) {
      return l.indexOf(u._fc) >= 0;
    }).length > 0 && (r += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', o = !0), r += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', r += `<div class="col-name" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (i.name || i.symbol) + vc(a, ".52em") + '</div><div class="scode">' + a + "</div></div>", r += `<div class="col-spark" onclick="openSparkModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + i.symbol + '"></canvas></div>', Ar.forEach(function(u) {
      if (Wn[u.k]) {
        if (u.k === "kthumb") {
          r += `<div class="col-cell" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + i.symbol + '"></canvas></div>';
          return;
        }
        var f = i[u.k], d = u.k === "change_5d", p = "col-cell " + (u.c || "") + " " + Rh(u.k, f) + (d ? " col-5d-btn" : "");
        r += '<div class="' + p + '"' + (d ? ` onclick="open5DayModal('` + a + "','" + (i.name || i.symbol) + `')"` : "") + ">" + Bh(f, u.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + a + `',event)" style="cursor:pointer;color:` + (s ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + a + "','" + Dn(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var a = document.getElementById("sp_" + i.symbol);
    a && Kh(i._fc, a);
  }), t.forEach(function(i) {
    var a = document.getElementById("kt_" + i.symbol);
    a && Cc(i._fc, a);
  });
}
function ng(e) {
  e !== "kthumb" && (bo === e ? Fn = !Fn : (bo = e, Fn = !0), document.getElementById("sortDirBtn").textContent = Fn ? "↓ 降序" : "↑ 升序", pn());
}
var zn = [], iu = {}, Pe = localStorage.getItem("wlCurrentGroup") || null;
Tr(Pe) || (Pe = null);
function rg() {
  return zn;
}
function lg() {
}
function Ec() {
  var e = {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function Bl(e) {
  return iu[e] || null;
}
function Pt(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Dn(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Tr(e) {
  if (e == null) return null;
  for (var t = 0; t < zn.length; t++)
    if (zn[t].name === e) return zn[t];
  return null;
}
function Qo() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = Vn(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (Pe === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    zn.forEach(function(l) {
      r += '<span class="group-chip' + (Pe === l.name ? " on" : "") + `" onclick="selectGroup('` + Dn(l.name) + `')">` + Pt(l.name) + " (" + n(l) + ")" + (Pe === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, Tc();
  }
}
function Tc() {
  var e = document.getElementById("tableWrap");
  if (e && Fe && !Go()) {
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
function jh(e) {
  Pe = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), Qo(), pn();
}
function og() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Tr(e)) {
      alert("分组「" + e + "」已存在"), jh(e);
      return;
    }
    var t = Xr(["watchlistGroupCreate"]);
    if (!t) {
      alert(zl);
      return;
    }
    Promise.resolve(t.call(yr.api, e)).then(function() {
      return Jr();
    }).catch(function(n) {
      alert("创建失败: " + (n && n.message || n));
    });
  }
}
function ig() {
  if (!Ec()) {
    alert(zl);
    return;
  }
  if (Pe) {
    var e = Pe, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Tr(t)) {
        alert("已存在同名分组");
        return;
      }
      var n = Xr(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(n.call(yr.api, Bl(e), t)).then(function() {
        return Pe = t, localStorage.setItem("wlCurrentGroup", t), Jr();
      }).catch(function(r) {
        alert("重命名失败: " + (r && r.message || r));
      });
    }
  }
}
function ag() {
  if (!Ec()) {
    alert(zl);
    return;
  }
  if (Pe && confirm("删除分组「" + Pe + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Xr(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(yr.api, Bl(Pe))).then(function() {
      return Pe = null, localStorage.removeItem("wlCurrentGroup"), Jr();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function sg() {
  var e = Tr(Pe);
  if (e) {
    var t = Vn(), n = {};
    xe.forEach(function(i) {
      n[i._fc] = i.name || i.symbol;
    });
    var r = t.filter(function(i) {
      return e.codes.indexOf(i) < 0;
    }), l = document.createElement("div");
    l.id = "batchAddOverlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var o = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    o += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + Pt(Pe) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', r.length ? (o += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', o += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', r.forEach(function(i) {
      var a = n[i] || i;
      o += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + i + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + Pt(a) + ' <span style="color:#8b93a5;font-size:10px">' + i + "</span></span></label>";
    }), o += "</div>", o += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : o += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', o += "</div>", l.innerHTML = o, _r(l), l.onclick = function(i) {
      i.target === l && aa();
    };
  }
}
function aa() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function ug(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), Hh();
}
function Hh() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function cg() {
  var e = Tr(Pe);
  if (!e) {
    aa();
    return;
  }
  var t = Xr(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(zl);
    return;
  }
  var n = Bl(Pe), r = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && r.indexOf(l.value) < 0 && r.push(l.value);
  }), aa(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(yr.api, n, l) : t.call(yr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return Jr();
  });
}
Qo();
var ql = {};
function Kh(e, t) {
  gc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && Wh(t, n.prices, n.last_close);
  }).catch(function() {
    ql[e] = Date.now() + 6e4;
  });
}
function Wh(e, t, n) {
  for (var r = $n(e), l = r.ctx, o = r.w, i = r.h, a = 1 / 0, s = -1 / 0, u = 0; u < t.length; u++)
    t[u] < a && (a = t[u]), t[u] > s && (s = t[u]);
  a === s && (a -= 0.01, s += 0.01);
  var f = t[t.length - 1], d = n > 0 ? n : t[0], p = f >= d ? "#f04438" : "#12b76a";
  l.beginPath(), l.strokeStyle = p, l.lineWidth = 1;
  for (var m = 2, x = (o - m * 2) / (t.length - 1), u = 0; u < t.length; u++) {
    var g = m + u * x, w = i - m - (t[u] - a) / (s - a) * (i - m * 2);
    u === 0 ? l.moveTo(g, w) : l.lineTo(g, w);
  }
  l.stroke();
  var v = m + (t.length - 1) * x, c = i - m - (f - a) / (s - a) * (i - m * 2);
  l.fillStyle = p, l.beginPath(), l.arc(v, c, 2, 0, Math.PI * 2), l.fill();
}
var au = {}, lt = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, pi = {};
function fg(e) {
  lt.list.push(e), su();
}
function su() {
  for (; lt.active < lt.max && lt.list.length; ) {
    var e = Date.now();
    if (e < lt.pauseUntil) {
      setTimeout(su, lt.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, lt.last + lt.gap - e), n = lt.list.shift();
    lt.active++, lt.last = e + t, setTimeout(function() {
      n(function(r) {
        lt.active--, r === !1 ? lt.fails++ : lt.fails = 0, lt.fails >= 3 && (lt.pauseUntil = Date.now() + 45e3, lt.fails = 0), su();
      });
    }, t);
  }
}
function Cc(e, t, n) {
  var r = au[e];
  if (r && Date.now() - r.ts < 216e5) {
    uu(t, r.bars);
    return;
  }
  pi[e] || (pi[e] = 1, fg(function(l) {
    Vo(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete pi[e];
      var a = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(a) || !i)) {
        var s = o.slice(-60);
        au[e] = { ts: Date.now(), bars: s }, uu(a, s);
      }
    }).catch(function() {
      l(!1), delete pi[e];
      var o = n || 0;
      o < 3 && t && setTimeout(function() {
        Cc(e, t, o + 1);
      }, [6e3, 18e3, 45e3][o]);
    });
  }));
}
function uu(e, t) {
  for (var n = $n(e), r = n.ctx, l = n.w, o = n.h, i = 1 / 0, a = -1 / 0, s = 0; s < t.length; s++)
    t[s].low < i && (i = t[s].low), t[s].high > a && (a = t[s].high);
  i === a && (i -= 0.01, a += 0.01);
  for (var u = l / t.length, f = Math.max(1, u * 0.55), s = 0; s < t.length; s++) {
    var d = t[s], p = d.close >= d.open, m = u * s + u / 2, x = o - 1 - (d.high - i) / (a - i) * (o - 2), g = o - 1 - (d.low - i) / (a - i) * (o - 2), w = o - 1 - (d.open - i) / (a - i) * (o - 2), v = o - 1 - (d.close - i) / (a - i) * (o - 2), c = p ? "#f04438" : "#12b76a";
    r.strokeStyle = c, r.lineWidth = 1, r.beginPath(), r.moveTo(m, x), r.lineTo(m, g), r.stroke(), r.fillStyle = c, r.fillRect(m - f / 2, Math.min(w, v), f, Math.max(1, Math.abs(v - w)));
  }
}
var Kt = [], Wt = [], dt = [], _c = [], he = [], Ur = 0, qn = 0, Ee = "", Rt = null, $e = -1, pe = [], yt = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function Bn(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function Uh(e) {
  yt[e] = !yt[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = yt[e] ? "1" : "0.35", t.style.textDecoration = yt[e] ? "none" : "line-through"), hn(Kt, Wt, $e);
}
function Fl(e) {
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
    u && (u.textContent = Bn(s), u.style.color = s >= 0 ? "#f04438" : "#12b76a");
  }
  i("val_main", t.main), i("val_super", t.super), i("val_large", t.large), i("val_mid", t.mid), i("val_small", t.small);
}
function fo(e, t) {
  if (!e) return -1;
  var n = e.replace(":", "");
  if (n.length < 4) return -1;
  var r = parseInt(n.substring(0, 2), 10) * 60 + parseInt(n.substring(2, 4), 10);
  return t === "hk" ? r <= 720 ? Math.max(0, Math.min(150, r - 570)) : Math.max(150, Math.min(330, 150 + (r - 780))) : t === "us" ? Math.max(0, Math.min(390, r - 570)) : t === "global" ? Math.max(0, Math.min(390, r - 480)) : r <= 690 ? Math.max(0, Math.min(120, r - 570)) : Math.max(120, Math.min(240, 120 + (r - 780)));
}
function sa(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    Rt && (clearInterval(Rt), Rt = null);
    return;
  }
  if (!Go()) {
    if (!e && !zt(Ee)) {
      Rt && (clearInterval(Rt), Rt = null);
      var n = document.getElementById("sparkModalUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    for (var r = Ee, l = null, o = 0; o < xe.length; o++)
      if (xe[o]._fc === Ee) {
        l = xe[o];
        break;
      }
    gc(Ee, 0).then(function(a) {
      if (r === Ee && a.prices && a.prices.length > 0) {
        Kt = a.prices, Wt = a.amounts || [], dt = a.cumVols || [], _c = a.rawTimes || [], qn = a.turnover_pct > 0 ? a.turnover_pct : l ? l.turnover_pct : 0, a.last_close > 0 && (Ur = a.last_close), hn(a.prices, Wt, $e);
        var s = document.getElementById("sparkModalUpdateTime");
        s && (s.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(Ee) ? "" : "（已停止刷新）") + (co === "tdx" ? " · 资金流:通达信近似(" + yc + ")" : ""));
      }
    }).catch(function() {
    });
    var i = Ee;
    Sr(Ee) || xc(Ee, function(a) {
      i === Ee && (a && a.length > 0 ? (pe = a, Fl($e)) : kt = kt || "东财数据不可用", hn(Kt, Wt, $e));
    });
  }
}
function $h() {
  kt = "", pe = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), hn(Kt, Wt, $e), te[Ee] && (te[Ee].fundFlow = null, te[Ee].flowTs = 0), Sr(Ee) || xc(Ee, function(t) {
    t && t.length > 0 && (pe = t, Fl($e)), hn(Kt, Wt, $e);
  });
}
var cu = 400;
function Cr(e) {
  e && (e.style.zIndex = ++cu, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++cu;
  })));
}
function Fa(e, t, n) {
  h0();
  var r = document.getElementById("etfHoldPop") ? { code: Lo, name: e0, lastClose: Ur } : null;
  Ee = e, Ur = n || 0, $e = -1, Kt = [], Wt = [], dt = [], _c = [], he = [], pe = [], r && t0(r), La();
  var l = Sr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Dc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, _r(o), o.onclick = function(m) {
      m.target === o && fu();
    };
    try {
      var i = function(m, x) {
        var g = o.querySelector(m);
        g && !g._mfWired && (g._mfWired = 1, g.addEventListener("click", function(w) {
          w.stopPropagation(), x();
        }));
      };
      i('button[onclick*="closeSparkModal"]', fu), i("#sparkFlowRetry button", $h), ["main", "super", "large", "mid", "small"].forEach(function(m) {
        i("#leg_" + m, function() {
          Uh(m);
        });
      });
    } catch {
    }
    var a = document.getElementById("sparkModalCanvas");
    a.addEventListener("mousemove", function(m) {
      Vh(m, a);
    }), a.addEventListener("mouseleave", function() {
      $e = -1, document.getElementById("sparkTooltip").style.display = "none", Fl(-1), hn(Kt, Wt, -1);
    });
  }
  ["val_main", "val_super", "val_large", "val_mid", "val_small"].forEach(function(m) {
    var x = document.getElementById(m);
    x && (x.textContent = "--", x.style.color = "#8b93a3");
  }), kt = "", co = "em";
  try {
    yc = "";
  } catch {
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var s = document.getElementById("sparkModalName");
  mc(e) ? (s.style.cursor = "pointer", s.title = "点击查看成分股") : (s.style.cursor = "", s.title = "");
  var u = document.getElementById("sparkFlowLegends");
  u && (u.style.display = l ? "none" : "flex");
  var f = document.getElementById("sparkModalTurnoverBox");
  f && (f.style.display = Gr(e) ? "none" : "inline"), o.style.display = "flex", Cr(o);
  var d = document.getElementById("sparkModalCanvas"), p = $n(d);
  p.ctx.fillStyle = Er(d), p.ctx.fillRect(0, 0, p.w, p.h), sa(!0), Rt && (clearInterval(Rt), Rt = null), zt(Ee) && (Rt = setInterval(function() {
    sa(!1);
  }, 3e3));
}
function fu() {
  Rt && (clearInterval(Rt), Rt = null), $e = -1, La();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    Pc();
    var n = ua;
    ua = null, n && (Fa(n.code, n.name, n.lastClose), Fc(n.code, n.name));
  }
}
function Vh(e, t) {
  var n = document.getElementById("sparkTooltip");
  if (!he.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    $e !== -1 && ($e = -1, n.style.display = "none", Fl(-1), hn(Kt, Wt, -1));
    return;
  }
  for (var s = 0, u = 1 / 0, f = 0; f < he.length; f++) {
    var d = Math.abs(he[f].x - l);
    d < u && (u = d, s = f);
  }
  var p = $e;
  $e = s;
  var m = he[s];
  n.style.display = "block";
  var x = m.x + 15;
  x > r.width - 220 && (x = m.x - 220);
  var g = o - 80;
  g < 10 && (g = 10), n.style.left = x + "px", n.style.top = g + "px";
  var w = m.rawTime ? m.rawTime.length >= 4 ? m.rawTime.substring(0, 2) + ":" + m.rawTime.substring(2, 4) : m.rawTime : "", v = m.v, c = Ur > 0 ? Ur : Kt[0], h = c > 0 ? (v - c) / c * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = w, document.getElementById("sparkTooltipPrice").textContent = v.toFixed(2);
  var y = document.getElementById("sparkTooltipPct");
  y.textContent = (h >= 0 ? "+" : "") + h.toFixed(2) + "%", y.style.color = h >= 0 ? "#f04438" : "#12b76a";
  var S = document.getElementById("sparkTooltipExtraRow"), k = document.getElementById("sparkTooltipTurnover"), C = document.getElementById("sparkTooltipAmt"), _ = k ? k.parentElement : null, b = C ? C.parentElement : null;
  function I(M) {
    return M >= 1e8 ? (M / 1e8).toFixed(2) + "亿" : (M / 1e4).toFixed(0) + "万";
  }
  var E = Gr(Ee), P = "";
  if (!E)
    _ && (_.style.display = "block"), k && (k.textContent = m.toPct ? m.toPct.toFixed(2) + "%" : "0.00%"), m.amt && (P = "成交额: " + I(m.amt));
  else if (_ && (_.style.display = "none"), m.amt)
    P = "成交额: " + I(m.amt);
  else if ($e >= 0 && dt.length > $e) {
    var F = dt[$e] - ($e ? dt[$e - 1] : 0);
    F > 0 && (P = "成交量: " + (F >= 1e8 ? (F / 1e8).toFixed(2) + "亿" : F >= 1e4 ? (F / 1e4).toFixed(1) + "万" : String(F)));
  }
  S && (S.style.display = !E || P ? "block" : "none"), b && (b.style.display = P ? "block" : "none", C && (C.textContent = P));
  var ue = document.getElementById("sparkTooltipFlowBox");
  if (!Sr(Ee) && pe && pe.length > 0) {
    ue && (ue.style.display = "block");
    for (var H = null, N = 0; N < pe.length; N++)
      if (pe[N].mIdx === m.mIdx) {
        H = pe[N];
        break;
      }
    if (!H)
      for (var ne = 1 / 0, N = 0; N < pe.length; N++) {
        var L = Math.abs(pe[N].mIdx - m.mIdx);
        L < ne && (ne = L, H = pe[N]);
      }
    if (H) {
      let M = function(R, B) {
        var W = document.getElementById(R);
        W && (W.textContent = Bn(B), W.style.color = B >= 0 ? "#f04438" : "#12b76a");
      };
      M("sparkTipMain", H.main), M("sparkTipSuper", H.super), M("sparkTipLarge", H.large), M("sparkTipMid", H.mid), M("sparkTipSmall", H.small);
    }
  } else
    ue && (ue.style.display = "none");
  s !== p && (Fl(s), hn(Kt, Wt, s));
}
function hn(e, t, n) {
  Kt = e, Wt = t || [];
  var r = document.getElementById("sparkModalCanvas");
  if (!r) return;
  var l = document.getElementById("sparkFlowRetry");
  l && (l.style.display = "none");
  var o = $n(r), i = o.ctx, a = o.w, s = o.h;
  if (i.fillStyle = Er(r), i.fillRect(0, 0, a, s), !e || e.length < 1) return;
  var u = Ur > 0 ? Ur : e[0], f = 58, d = 65, p = 25, m = 35, x = a - f - d, g = s - p - m, w = Sr(Ee), v = Ee.indexOf(".HK") >= 0, c = /\.US$/.test(Ee), h = Ee === "N225" || Ee === "KS11", y = h || c ? 390 : v ? 330 : 240;
  h && (w = !0);
  var S = (!dt.length || !dt.some(function(ae) {
    return ae > 0;
  })) && (!t.length || !t.some(function(ae) {
    return ae > 0;
  })), k, C, _, b, I;
  w && S ? (C = 0, b = 0, _ = 0, I = 0, k = g) : S ? (C = g * 0.78, _ = 0, I = 0, k = g - C - 8, b = p + k + 8) : w ? (C = 0, b = 0, k = g * 0.72, _ = g * 0.28, I = p + k + 4) : (k = g * 0.54, C = g * 0.24, b = p + k + 8, _ = g * 0.22 - 14, I = b + C + 6);
  for (var E = 0, P = 0, F = 0; F < e.length; F++) {
    var ue = e[F] - u;
    ue > E && (E = ue), ue < P && (P = ue);
  }
  var H = Math.max(E, -P) * 1.15;
  H < 1e-3 && (H = u * 5e-3 || 0.01);
  var N = u - H, ne = u + H, L = p + k - (u - N) / (ne - N) * k, M = dt.length > 0 ? dt[dt.length - 1] : 0, R = qn > 0 ? qn : 0.01, B = document.getElementById("sparkModalTurnoverVal");
  B && (B.textContent = qn ? qn.toFixed(2) + "%" : "0.00%");
  var W = document.getElementById("sparkModalPriceInfo");
  if (W && e.length > 0) {
    var fe = e[e.length - 1], Q = fe - u, Y = u > 0 ? Q / u * 100 : 0;
    W.innerHTML = '<span style="color:' + (Q >= 0 ? "#f04438" : "#12b76a") + '">' + fe.toFixed(2) + " (" + (Q >= 0 ? "+" : "") + Y.toFixed(2) + "%)</span>";
  }
  he = [];
  for (var re = c ? "us" : h ? "global" : v ? "hk" : "cn", F = 0; F < e.length; F++) {
    var $ = _c[F], se = fo($, re);
    se < 0 && (se = e.length > 1 ? Math.round(F / (e.length - 1) * y) : F);
    var Ne = M > 0 && qn > 0 ? dt[F] / M * qn : 0, Ce = f + se / y * x, ve = p + k - (e[F] - N) / (ne - N) * k, q = p + k - Ne / R * k * 0.85;
    he.push({ x: Ce, y: ve, yTo: q, v: e[F], toPct: Ne, amt: t[F], rawTime: $, mIdx: se });
  }
  i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1;
  for (var K = 0; K < 5; K++) {
    var J = p + K * k / 4;
    i.beginPath(), i.moveTo(f, J), i.lineTo(a - d, J), i.stroke();
  }
  if (he.length > 0) {
    var ge = p + k, we = e[e.length - 1], Le = we > u ? "rgba(239,68,68,0.12)" : we < u ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    i.beginPath(), i.moveTo(he[0].x, he[0].y);
    for (var V = 1; V < he.length; V++)
      i.lineTo(he[V].x, he[V].y);
    i.lineTo(he[he.length - 1].x, ge), i.lineTo(he[0].x, ge), i.closePath(), i.fillStyle = Le, i.fill();
  }
  i.strokeStyle = "rgba(255,255,255,.35)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(f, L), i.lineTo(a - d, L), i.stroke(), i.setLineDash([]);
  var ee = L;
  if (ee > p + k - 10 && (ee = p + k - 10), ee < p + 12 && (ee = p + 12), he.length > 1 && qn > 0 && !Gr(Ee)) {
    i.strokeStyle = "#a855f7", i.lineWidth = 1.2, i.beginPath(), i.moveTo(he[0].x, he[0].yTo);
    for (var F = 1; F < he.length; F++)
      i.lineTo(he[F].x, he[F].yTo);
    i.stroke();
  }
  for (var F = 0; F < he.length - 1; F++) {
    var Ae = he[F].v >= u || he[F + 1].v >= u ? "#f04438" : "#12b76a";
    i.beginPath(), i.strokeStyle = Ae, i.lineWidth = 1.5, i.moveTo(he[F].x, he[F].y), i.lineTo(he[F + 1].x, he[F + 1].y), i.stroke();
  }
  var Oe = b + C / 2, je = 1e4;
  function Qe(ae) {
    return Oe - ae / je * (C / 2);
  }
  if (!w && C > 0)
    if (i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1, i.strokeRect(f, b, x, C), i.strokeStyle = "rgba(255,255,255,.28)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(f, Oe), i.lineTo(a - d, Oe), i.stroke(), i.setLineDash([]), pe && pe.length > 0) {
      let ae = function(oe, Yt, Mt, Zr) {
        i.strokeStyle = Yt, i.lineWidth = Mt, Zr ? i.setLineDash([5, 3]) : i.setLineDash([]), i.beginPath();
        for (var Gn = !1, Tn = 0; Tn < pe.length; Tn++) {
          var ln = pe[Tn];
          if (!(ln.mIdx < 0)) {
            var Rl = f + ln.mIdx / y * x, Ye = Qe(ln[oe]);
            Gn ? i.lineTo(Rl, Ye) : (i.moveTo(Rl, Ye), Gn = !0);
          }
        }
        i.stroke(), i.setLineDash([]);
      };
      for (var Ue = 0, V = 0; V < pe.length; V++) {
        var ke = pe[V];
        yt.main && Math.abs(ke.main) > Ue && (Ue = Math.abs(ke.main)), yt.super && Math.abs(ke.super) > Ue && (Ue = Math.abs(ke.super)), yt.large && Math.abs(ke.large) > Ue && (Ue = Math.abs(ke.large)), yt.mid && Math.abs(ke.mid) > Ue && (Ue = Math.abs(ke.mid)), yt.small && Math.abs(ke.small) > Ue && (Ue = Math.abs(ke.small));
      }
      Ue < 1e4 && (Ue = 1e4), je = Ue * 1.15, yt.small && ae("small", "#12b76a", 1.2, !1), yt.mid && ae("mid", "#38bdf8", 1.2, !1), yt.large && ae("large", "#f97316", 1.6, !1), yt.super && ae("super", "#f04438", 1.8, !1), yt.main && ae("main", "#facc15", 2.8, !0), i.textAlign = "right", i.font = "10px sans-serif", i.fillStyle = "#f04438", i.fillText("+" + Bn(je).replace("+", ""), f - 2, b + 10), i.fillStyle = "#ffffff", i.fillText("0轴", f - 2, Oe + 3), i.fillStyle = "#12b76a", i.fillText("-" + Bn(je).replace("+", ""), f - 2, b + C - 2), i.textAlign = "left", i.fillStyle = "#f04438", i.fillText("净流入", a - d + 4, b + 10), i.fillStyle = "#8b93a3", i.fillText("0.00", a - d + 4, Oe + 3), i.fillStyle = "#12b76a", i.fillText("净流出", a - d + 4, b + C - 2);
    } else {
      var l = document.getElementById("sparkFlowRetry");
      l && (l.style.display = kt ? "block" : "none");
      var st = document.getElementById("sparkFlowErrText");
      st && kt && (st.textContent = "资金流拉取失败: " + kt), i.fillStyle = kt ? "#f04438" : "#8b93a3", i.font = "11px sans-serif", i.textAlign = "center", i.fillText(kt ? "资金流拉取失败" : "正在拉取主力资金流向数据...", f + x / 2, b + C / 2 + 4);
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
      for (var _e = Math.max(1, x / y * 0.75), F = 0; F < he.length; F++) {
        var Dt = he[F], Ct = rt ? rt[F] : Dt.amt, Ze = Ct / He * _ * 0.88, vt = F === 0 ? u : e[F - 1];
        i.fillStyle = Dt.v >= vt ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", i.fillRect(Dt.x - _e / 2, I + _ - Ze, _e, Ze);
      }
      i.strokeStyle = "rgba(255,255,255,.15)", i.lineWidth = 1, i.beginPath(), i.moveTo(f, I - 3), i.lineTo(a - d, I - 3), i.stroke(), i.fillStyle = "#8b93a3", i.font = "9px sans-serif", i.textAlign = "right";
      for (var de = [[1, ae(He)], [0.5, ae(He / 2)], [0, "0"]], gt = 0; gt < de.length; gt++) {
        var Qt = I + _ - de[gt][0] * _ * 0.88;
        i.fillText(de[gt][1], f - 2, Qt + 3);
      }
      i.textAlign = "left";
    }
  }
  i.textAlign = "right", i.fillStyle = "#d1d5db", i.font = "11px sans-serif";
  for (var K = 0; K < 5; K++) {
    var ie = ne - K * (ne - N) / 4, J = p + K * k / 4;
    Math.abs(J - ee) < 16 || i.fillText(ie.toFixed(2), f - 2, J + 4);
  }
  i.textAlign = "left";
  for (var Se = u > 0 ? (ne - u) / u * 100 : 0, ut = u > 0 ? (N - u) / u * 100 : 0, K = 0; K < 5; K++) {
    var _t = Se - K * (Se - ut) / 4, J = p + K * k / 4;
    Math.abs(J - ee) < 18 || (i.fillStyle = _t >= 0 ? "#f04438" : "#12b76a", i.fillText((_t >= 0 ? "+" : "") + _t.toFixed(2) + "%", a - d + 4, J + 4));
  }
  i.fillStyle = "#ffffff", i.font = "10px sans-serif", i.textAlign = "right", i.fillText("昨收", f - 2, ee - 8), i.fillText(u.toFixed(2), f - 2, ee + 4), i.textAlign = "left", i.fillText("0.00%", a - d + 4, ee + 3);
  var rn = _ > 0 ? I + _ : C > 0 ? b + C : p + k;
  i.fillStyle = "#d1d5db", i.font = "10px sans-serif", i.textAlign = "center";
  var Yn = c ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : h ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : v ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (Yn.forEach(function(ae) {
    var oe = f + ae.m / y * x;
    i.strokeStyle = "rgba(255,255,255,.15)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(oe, p), i.lineTo(oe, rn), i.stroke(), i.setLineDash([]), i.fillText(ae.l, oe, s - m + 14);
  }), n !== void 0 && n >= 0 && n < he.length) {
    var T = he[n];
    if (i.strokeStyle = "rgba(255,255,255,0.7)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(T.x, p), i.lineTo(T.x, rn), i.stroke(), i.beginPath(), i.moveTo(f, T.y), i.lineTo(a - d, T.y), i.stroke(), i.setLineDash([]), i.fillStyle = T.v >= u ? "#f04438" : "#12b76a", i.beginPath(), i.arc(T.x, T.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(T.x, T.y, 4, 0, Math.PI * 2), i.stroke(), !w && C > 0 && pe && pe.length > 0) {
      for (var A = null, j = 0; j < pe.length; j++)
        if (pe[j].mIdx === T.mIdx) {
          A = pe[j];
          break;
        }
      if (!A)
        for (var G = 1 / 0, j = 0; j < pe.length; j++) {
          var le = Math.abs(pe[j].mIdx - T.mIdx);
          le < G && (G = le, A = pe[j]);
        }
      if (A && yt.main) {
        var ze = Qe(A.main);
        i.fillStyle = "#facc15", i.beginPath(), i.arc(T.x, ze, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(T.x, ze, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var Ot = "", No = null, Xe = [], bn = -1, At = null, gn = 0, nr = 0, Vl = !1, Jf = 0, Zf = 0, Ge = [];
function dg() {
  Rr = !Rr, localStorage.setItem("show5dVolume", Rr ? "true" : "false"), Mc(), wn(bn);
}
function Mc() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Rr ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Rr ? "#eab308" : "#8b93a3", e.style.borderColor = Rr ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function du(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    At && (clearInterval(At), At = null);
    return;
  }
  if (!Go()) {
    if (!e && !zt(Ot)) {
      At && (clearInterval(At), At = null);
      var n = document.getElementById("modal5dUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    var r = Ot;
    Ph(Ot, function(l) {
      if (r === Ot) {
        var o = document.getElementById("modal5dCanvas"), i = $n(o);
        if (!l || !l.trends || !l.trends.length) {
          No || (i.ctx.fillStyle = Er(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#f04438", i.ctx.textAlign = "center", i.ctx.fillText("未能获取到5日分时数据", i.w / 2, i.h / 2));
          return;
        }
        No = l, Qh(l), wn(-1);
        var a = document.getElementById("modal5dUpdateTime");
        a && (a.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(Ot) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function pg(e, t) {
  Ot = e, bn = -1, No = null, Xe = [], nr = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Dc, n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, _r(n), n.onclick = function(i) {
      i.target === n && Yh();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      Fi(i, r);
    }), r.addEventListener("mouseleave", function() {
      bn = -1, document.getElementById("modal5dTooltip").style.display = "none", No && wn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Xe || !Xe.length)) {
        var a = r.getBoundingClientRect(), s = i.clientX - a.left, u = 58, f = 65, d = a.width - u - f, p = Math.max(0, Math.min(1, (s - u) / d)), m = Xe.length, x = m - nr, g = Math.max(0, x - gn), w = g + p * Math.max(0, x - g - 1), v = i.deltaY > 0 ? 1 : -1, c = Math.ceil(gn * 0.15) || 20, h = Math.max(40, Math.min(m, gn + v * c)), y = w - p * Math.max(0, h - 1), S = y + h;
        y < 0 && (y = 0, S = h), S > m && (S = m, y = Math.max(0, m - h)), gn = h, nr = Math.max(0, Math.round(m - S)), wn(-1), Fi(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Xe || !Xe.length) && (Vl = !1, gn = Xe.length, nr = 0, bn = -1, document.getElementById("modal5dTooltip").style.display = "none", wn(-1), Fi(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && (Vl = !0, r.style.cursor = "grabbing", Jf = i.clientX, Zf = nr);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!Vl || !Xe || !Xe.length)) {
        var a = r.getBoundingClientRect(), s = a.width - 58 - 65, u = s / gn, f = Math.round((i.clientX - Jf) / u);
        nr = Math.max(0, Math.min(Xe.length - gn, Zf + f)), wn(-1);
      }
    }), window.addEventListener("mouseup", function() {
      Vl && (Vl = !1, r.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, Mc(), n.style.display = "flex", Cr(n);
  var l = document.getElementById("modal5dCanvas"), o = $n(l);
  o.ctx.fillStyle = Er(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#8b93a3", o.ctx.font = "14px sans-serif", o.ctx.textAlign = "center", o.ctx.fillText("正在拉取 5 日分时数据...", o.w / 2, o.h / 2), du(!0), At && (clearInterval(At), At = null), zt(Ot) && (At = setInterval(function() {
    du(!1);
  }, 15e3));
}
function Qh(e) {
  var t = e.trends || [];
  if (t.length) {
    var n = {}, r = [];
    t.forEach(function(g) {
      var w = g.split(",")[0], v = w.split(" ")[0];
      n[v] || (n[v] = [], r.push(v)), n[v].push(g);
    });
    for (var l = t[t.length - 1].split(","), o = parseFloat(l[2]), i = t[0].split(","), a = parseFloat(i[1]) || parseFloat(i[2]), s = null, u = 0; u < xe.length; u++)
      if (xe[u]._fc === Ot) {
        s = xe[u];
        break;
      }
    var f = a;
    s && typeof s.change_5d == "number" && s.change_5d !== 0 && (f = +(o / (1 + s.change_5d / 100)).toFixed(2));
    for (var d = {}, p = 0; p < r.length; p++) {
      var m = r[p];
      if (p === 0)
        d[m] = f > 0 ? f : a;
      else {
        var x = n[r[p - 1]];
        d[m] = parseFloat(x[x.length - 1].split(",")[2]);
      }
    }
    Xe = [], t.forEach(function(g) {
      var w = g.split(","), v = w[0].trim(), c = v.split(" "), h = c[0], y = c[1] || "", S = parseFloat(w[1]) || parseFloat(w[2]), k = parseFloat(w[2]), C = parseFloat(w[7]), _ = parseFloat(w[5]), b = parseFloat(w[6]) || 0, I = d[h] || k, E = I > 0 ? (k - I) / I * 100 : 0, P = Ia(b);
      Xe.push({
        dt: v,
        datePart: h,
        timePart: y,
        open: S,
        price: k,
        avg: isNaN(C) ? k : C,
        vol: _,
        amt: b,
        amtStr: P,
        dayPct: E
      });
    }), gn = Xe.length, nr = 0;
  }
}
function Yh() {
  At && (clearInterval(At), At = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), bn = -1;
}
function Fi(e, t) {
  var n = document.getElementById("modal5dTooltip");
  if (!Ge.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    bn !== -1 && (bn = -1, n.style.display = "none", wn(-1));
    return;
  }
  for (var s = 0, u = 1 / 0, f = 0; f < Ge.length; f++) {
    var d = Math.abs(Ge[f].x - l);
    d < u && (u = d, s = f);
  }
  var p = bn;
  bn = s;
  var m = Ge[s];
  n.style.display = "block";
  var x = m.x + 15;
  x > r.width - 210 && (x = m.x - 210);
  var g = o - 65;
  g < 10 && (g = 10), n.style.left = x + "px", n.style.top = g + "px";
  var w = m.datePart ? m.datePart.substring(5) : "", v = (w ? w + " " : "") + m.timePart;
  document.getElementById("modal5dTipTime").textContent = v, document.getElementById("modal5dTipPrice").textContent = m.price.toFixed(2);
  var c = document.getElementById("modal5dTipDayPct");
  c.textContent = (m.dayPct >= 0 ? "+" : "") + m.dayPct.toFixed(2) + "%", c.style.color = m.dayPct >= 0 ? "#f04438" : "#12b76a", s !== p && (document.getElementById("modal5dTipAvg").textContent = m.avg > 0 ? m.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = m.amtStr, wn(s));
}
function wn(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !Xe || !Xe.length)) {
    var n = $n(t), r = n.ctx, l = n.w, o = n.h;
    r.fillStyle = Er(t), r.fillRect(0, 0, l, o);
    var i = Xe.length, a = i - nr, s = Math.max(0, a - gn), u = Xe.slice(s, a);
    if (u.length) {
      for (var f = Xe[i - 1].price, d = null, p = 0; p < xe.length; p++)
        if (xe[p]._fc === Ot) {
          d = xe[p];
          break;
        }
      var m = Xe[0], x = m && m.open ? m.open : m ? m.price : 0, g = 0, w = x;
      d && typeof d.change_5d == "number" && d.change_5d !== 0 ? (g = d.change_5d, w = +(f / (1 + g / 100)).toFixed(2)) : x > 0 && (g = +((f - x) / x * 100).toFixed(2), w = x);
      var v = g >= 0 ? "#f04438" : "#12b76a", c = document.getElementById("modal5dPriceInfo");
      c && (c.innerHTML = '最新价：<b style="color:' + v + ';font-size:1.05em">' + f.toFixed(2) + "</b>");
      var h = document.getElementById("modal5dChange5d");
      h && (h.style.background = g >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", h.style.border = "1px solid " + (g >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), h.style.color = v, h.textContent = "5日涨跌幅：" + (g >= 0 ? "+" : "") + g.toFixed(2) + "%");
      var y = 58, S = 65, k = 30, C = 35, _ = l - y - S, b = o - k - C, I = Rr, E, P, F;
      I ? (E = b * 0.72, P = b * 0.28, F = k + E + 4) : (E = b, P = 0, F = k + E);
      for (var ue = 0, H = 0, N = 0; N < u.length; N++) {
        var ne = u[N].price - w;
        ne > ue && (ue = ne), ne < H && (H = ne);
      }
      var L = Math.max(ue, -H) * 1.12;
      L < 1e-3 && (L = w * 0.01);
      var M = w - L, R = w + L, B = k + E - (w - M) / (R - M) * E;
      Ge = [];
      for (var W = u.length, N = 0; N < W; N++) {
        var fe = y + N / Math.max(1, W - 1) * _, Q = k + E - (u[N].price - M) / (R - M) * E, Y = k + E - (u[N].avg - M) / (R - M) * E, re = Object.assign({}, u[N]);
        re.x = fe, re.y = Q, re.yAvg = Y, Ge.push(re);
      }
      r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
      for (var $ = 0; $ < 5; $++) {
        var se = k + $ * E / 4;
        r.beginPath(), r.moveTo(y, se), r.lineTo(l - S, se), r.stroke();
      }
      for (var Ne = [], Ce = [], ve = "", N = 0; N < Ge.length; N++) {
        var q = Ge[N];
        ve && q.datePart !== ve && (Ce.length && Ne.push(Ce), Ce = []), Ce.push(q), ve = q.datePart;
      }
      if (Ce.length && Ne.push(Ce), Ge.length > 0) {
        var K = k + E;
        r.fillStyle = g >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Ne.forEach(function(ie) {
          if (ie.length) {
            r.beginPath(), r.moveTo(ie[0].x, K), r.lineTo(ie[0].x, ie[0].y);
            for (var Se = 1; Se < ie.length; Se++)
              r.lineTo(ie[Se].x, ie[Se].y);
            r.lineTo(ie[ie.length - 1].x, K), r.closePath(), r.fill();
          }
        });
      }
      for (var J = [], ge = { dateStr: u[0].datePart, startX: Ge[0].x, endX: Ge[0].x }, N = 1; N < W; N++) {
        var we = u[N - 1].datePart, Le = u[N].datePart;
        if (Le !== we) {
          ge.endX = Ge[N - 1].x, J.push(ge);
          var V = Ge[N].x;
          r.strokeStyle = "rgba(234,179,8,0.45)", r.lineWidth = 1, r.setLineDash([4, 4]), r.beginPath(), r.moveTo(V, k), r.lineTo(V, k + E + P), r.stroke(), r.setLineDash([]), ge = { dateStr: Le, startX: V, endX: V };
        } else
          ge.endX = Ge[N].x;
      }
      J.push(ge), r.font = "11px sans-serif", r.textAlign = "center", r.fillStyle = "#eab308", J.forEach(function(ie) {
        var Se = (ie.startX + ie.endX) / 2, ut = ie.dateStr ? ie.dateStr.substring(5) : "";
        r.fillText(ut, Se, k - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(y, B), r.lineTo(l - S, B), r.stroke(), r.setLineDash([]);
      var ee = B;
      if (ee > k + E - 10 && (ee = k + E - 10), ee < k + 12 && (ee = k + 12), r.strokeStyle = "#eab308", r.lineWidth = 1.2, Ne.forEach(function(ie) {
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
            var q = Ge[N], je = q.amt / Ae * P * 0.88, Qe = N === 0 ? w : u[N - 1].price;
            r.fillStyle = q.price >= Qe ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", r.fillRect(q.x - Oe / 2, F + P - je, Oe, je);
          }
      }
      r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
      for (var $ = 0; $ < 5; $++) {
        var Ue = R - $ * (R - M) / 4, se = k + $ * E / 4;
        Math.abs(se - ee) < 14 || r.fillText(Ue.toFixed(2), y - 4, se + 4);
      }
      r.textAlign = "left";
      for (var ke = w > 0 ? (R - w) / w * 100 : 0, st = w > 0 ? (M - w) / w * 100 : 0, $ = 0; $ < 5; $++) {
        var He = ke - $ * (ke - st) / 4, se = k + $ * E / 4;
        Math.abs(se - ee) < 14 || (r.fillStyle = He >= 0 ? "#f04438" : "#12b76a", r.fillText((He >= 0 ? "+" : "") + He.toFixed(2) + "%", l - S + 4, se + 4));
      }
      r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("5日基准", y - 4, ee - 2), r.fillText(w.toFixed(2), y - 4, ee + 10), r.textAlign = "left", r.fillText("0.00%", l - S + 4, ee + 3);
      var rt = Ot.indexOf(".HK") >= 0, _e = k + E + P;
      r.fillStyle = "#8b93a3", r.font = "10px sans-serif";
      var Dt = gn < Xe.length * 0.75;
      if (!Dt)
        J.forEach(function(ie) {
          var Se = ie.endX - ie.startX;
          if (!(Se < 35)) {
            var ut = "09:30", _t = rt ? "12:00/13:00" : "11:30/13:00", rn = rt ? "16:00" : "15:00";
            Ot === "N225" ? (ut = "08:00", _t = "10:30/11:30", rn = "14:30") : Ot === "KS11" ? (ut = "08:00", _t = "11:15", rn = "14:30") : /\.US$/.test(Ot) && (ut = "09:30", _t = "12:30", rn = "16:00"), r.textAlign = "left", r.fillText(ut, ie.startX + 2, _e + 16), r.textAlign = "center", r.fillText(_t, (ie.startX + ie.endX) / 2, _e + 16), r.textAlign = "right", r.fillText(rn, ie.endX - 2, _e + 16);
          }
        });
      else
        for (var Ct = 5, Ze = 0; Ze < Ct; Ze++) {
          var vt = Math.round(Ze / (Ct - 1) * (Ge.length - 1)), de = Ge[vt];
          if (de) {
            var gt = de.timePart || "";
            (Ze === 0 || Ze === Ct - 1 || vt > 0 && de.datePart !== Ge[vt - 1].datePart) && (gt = (de.datePart ? de.datePart.substring(5) + " " : "") + gt), r.textAlign = Ze === 0 ? "left" : Ze === Ct - 1 ? "right" : "center";
            var Qt = Ze === 0 ? de.x + 2 : Ze === Ct - 1 ? de.x - 2 : de.x;
            r.fillText(gt, Qt, _e + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ge.length) {
        var q = Ge[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(q.x, k), r.lineTo(q.x, _e), r.stroke(), r.beginPath(), r.moveTo(y, q.y), r.lineTo(l - S, q.y), r.stroke(), r.setLineDash([]), r.fillStyle = "#8b93a3", r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var Z = [], Rn = "", xt = 999, Mn = 0, Nn = 0, ar = 0, Zn = !1, qf = 0, ed = 0, Gt = !1, ht = -1;
function bi(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function Gh(e, t, n, r) {
  if (h0(), Rn = e, xt = 999, Mn = 0, Zn = !1, Gt = !1, ht = -1, Bg(e), Nn = n || 0, ar = r || 0, !Nn || !ar) {
    for (var l = 0; l < xe.length; l++)
      if (xe[l]._fc === e) {
        Nn || (Nn = xe[l].float_mcap_yi || 0), ar || (ar = xe[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Dc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, _r(o), o.onclick = function(f) {
      f.target === o && pu();
    };
    try {
      o.querySelectorAll(".kline-btn").forEach(function(f) {
        if (!f._mfWired) {
          f._mfWired = 1;
          var d = f.textContent || "", p = d.indexOf("30") >= 0 ? 30 : d.indexOf("60") >= 0 ? 60 : d.indexOf("120") >= 0 ? 120 : 999;
          f.addEventListener("click", function(m) {
            m.stopPropagation(), l0(p, f);
          });
        }
      });
      var i = o.querySelector("button:not(.kline-btn)");
      i && !i._mfWired && (i._mfWired = 1, i.addEventListener("click", function(f) {
        f.stopPropagation(), pu();
      }));
    } catch {
    }
    var a = document.getElementById("klineConcepts");
    a.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var s = document.getElementById("klineModalCanvas");
    s.addEventListener("mousemove", function(f) {
      Zn || mu(f, s);
    }), s.addEventListener("mouseleave", function() {
      Zn || (ht = -1, document.getElementById("klineTooltip").style.display = "none", qt(Z, -1));
    }), s.addEventListener("wheel", function(f) {
      if (f.preventDefault(), !(!Z || !Z.length)) {
        var d = xt, p = ht, m = p >= 0 && p < d ? (p + 0.5) / d : 1, x = Math.ceil(d * 0.12) || 3;
        if (xt = Math.max(15, Math.min(Z.length, d + (f.deltaY > 0 ? 1 : -1) * x)), xt !== d) {
          if (m < 1) {
            var g = Z.length - Mn - d + p;
            Mn = Math.round(Math.max(0, Math.min(Z.length - xt, Z.length - g - (1 - m) * xt - 0.5)));
          }
          bi(xt), Zn ? qt(Z, -1) : (ht = -1, mu(f, s));
        }
      }
    }, { passive: !1 }), s.addEventListener("dblclick", function(f) {
      f.preventDefault(), !(!Z || !Z.length) && (Mn = 0, xt = 999, ht = -1, bi(999), qt(Z, -1));
    }), s.addEventListener("mousedown", function(f) {
      f.button !== 0 || !Z || !Z.length || (f.preventDefault(), Zn = !0, s.style.cursor = "grabbing", ht = -1, qf = f.clientX, ed = Mn, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(f) {
      if (!(!Zn || !Z || !Z.length)) {
        var d = s.getBoundingClientRect(), p = bc(d.width), m = p / xt, x = Math.round((f.clientX - qf) / m);
        Mn = Math.max(0, Math.min(Z.length - xt, ed + x)), qt(Z, -1);
      }
    }), window.addEventListener("mouseup", function() {
      Zn && (Zn = !1, s.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var u = document.getElementById("klineFlowHeader");
  u && (u.style.display = "none"), o.style.display = "flex", Cr(o), bi(999), Xh(), ba(e);
}
function ba(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = Er(t), n.fillRect(0, 0, t.width, t.height);
  }
  Z = [];
  var r = e;
  Vo(e).then(function(l) {
    if (r === Rn) {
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
      xt >= 999 && (xt = Z.length), o0(e, Nn), qt(Z, -1), Nh(e, function(s) {
        if (r === Rn && s && Object.keys(s).length > 0) {
          var u = !1;
          Z.forEach(function(f) {
            var d = f.date.trim(), p = s[d] || s[d.replace(/-/g, "")];
            p ? (f.mainFlow = p.main, f.superFlow = p.super, f.largeFlow = p.large, u = !0) : f.mainFlow = null;
          }), Gt = u, qt(Z, ht >= 0 ? ht : -1);
        }
      });
    }
  }, function() {
    if (r === Rn) {
      var l = document.getElementById("klineModal"), o = document.getElementById("klineModalCanvas");
      if (l && o && l.style.display === "flex") {
        var i = o.getContext("2d");
        i.fillStyle = "#1a2029", i.fillRect(0, 0, o.width, o.height), i.fillStyle = "#8b93a5", i.font = "13px sans-serif", i.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
    }
  });
}
function pu() {
  document.getElementById("klineModal").style.display = "none", p0();
}
function Xh(e) {
  var t = document.getElementById("klineIndustry"), n = document.getElementById("klineConcepts");
  t && (t.textContent = ""), n && (n.textContent = "");
}
function hg(e) {
}
function mg() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", Cr(e);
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
function vg() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function gg() {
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
function yg() {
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
function Jh() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return Fe.style.zoom ? (Fe.style.zoom = "", !0) : !1;
    var e = Fe && Fe.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, n = String(t);
    return Fe.style.zoom !== n ? (Fe.style.zoom = n, !0) : !1;
  } catch {
    return !1;
  }
}
function xg(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Jh() && pn();
}
var Zh = "themeMode";
function Yo() {
  return localStorage.getItem(Zh) || "dark";
}
function Ic() {
  var e = Yo();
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
function Na() {
  Fe && Fe.classList.toggle("theme-light", Ic() === "light"), Dg();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[Yo()]);
}
function qh(e) {
  localStorage.setItem(Zh, e), Na();
}
function wg() {
  var e = ["dark", "light", "auto"];
  qh(e[(e.indexOf(Yo()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      Yo() === "auto" && Na();
    });
  } catch {
  }
function kg() {
  Tc(), pn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && hn(Kt, Wt, $e);
  } catch {
  }
  try {
    No && wn(-1);
  } catch {
  }
  try {
    Z.length && qt(Z, ht >= 0 ? ht : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  try {
    var e = document.getElementById("klineModal");
    e && e.style.display === "flex" && Z.length && qt(Z, ht >= 0 ? ht : -1);
  } catch {
  }
  try {
    var t = document.getElementById("sparkModal");
    t && t.style.display === "flex" && hn(Kt, Wt, $e);
  } catch {
  }
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden)
    try {
      var e = document.getElementById("sparkModal");
      e && e.style.display === "flex" && sa(!1);
      var t = document.getElementById("klineModal");
      t && t.style.display === "flex" && Rn && Date.now() - (window._mfKlineLoadTs || 0) > 6e4 && ba(Rn);
    } catch {
    }
});
function Sg(e, t) {
  var n = Vn().indexOf(e) < 0, r = Xr(n ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!r) {
    alert(zl);
    return;
  }
  Promise.resolve(r.call(yr.api, e)).then(function() {
    return Jr();
  }).catch(function(l) {
    alert((n ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var Lo = "", An = null, hi = "", e0 = "", xn = { key: "wpct", dir: -1 }, Eg = {}, td = {}, ua = null;
function Pc() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function t0(e) {
  Pc(), ua = null;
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
    a.id = "sparkUnderlay", a.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (cu || 400), a.appendChild(r), _r(a), ua = e;
  }
}
function La() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), Lo = "", An = null;
}
function Tg() {
  mc(Ee) && Fc(Ee, document.getElementById("sparkModalName").textContent);
}
function Cg(e) {
  xn.key === e ? xn.dir = -xn.dir : (xn.key = e, xn.dir = e === "name" ? 1 : -1), Sl();
}
function tl(e) {
  return xn.key !== e ? "" : xn.dir < 0 ? "▼" : "▲";
}
function n0() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + tl("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + tl("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + tl("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + tl("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + tl("mcap") + "</span>";
}
function Sl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = n0()), An === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!An.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = xn.key, r = xn.dir, l = An.slice().sort(function(w, v) {
      if (n === "name") return r * (w.name || "").localeCompare(v.name || "", "zh");
      var c = w[n] == null ? -1 / 0 : w[n], h = v[n] == null ? -1 / 0 : v[n];
      return r * (c - h);
    }), o = "", i = Vn(), a = 0; a < l.length; a++) {
      var s = l[a], u = kl(s.code), f = u && i.indexOf(u) >= 0, d = s.pct == null ? "--" : (s.pct > 0 ? "+" : "") + s.pct.toFixed(2) + "%", p = s.price == null ? "--" : (+s.price).toFixed(3).replace(/\.?0+$/, ""), m = s.wpct == null ? "--" : (+s.wpct).toFixed(2) + "%", x = s.mcap == null ? "--" : (s.mcap / 1e8).toFixed(0) + "亿", g = s.pct == null ? "#8b93a5" : s.pct > 0 ? "#f04438" : s.pct < 0 ? "#12b76a" : "#8b93a5";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + s.code + "','" + Dn(s.name) + "'," + (s.fmcap == null ? 0 : s.fmcap / 1e8) + "," + (s.mcap == null ? 0 : s.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + Pt(s.name) + vc(s.code) + ' <span style="color:#8b93a5;font-size:10px">' + s.code + "</span></span>" + (u ? `<span onclick="event.stopPropagation();toggleWatch('` + u + "','" + Dn(s.name) + `')" title="` + (f ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (f ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + p + '</span><span style="width:54px;text-align:right;color:' + g + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + u + "','" + Dn(s.name) + "'," + (s.lastClose || 0) + ')" title="点击查看分时图">' + d + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + m + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + x + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function r0(e) {
  var t = Lo === e ? An : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return kl(r.code) ? Dl(kl(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(_a + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (Lo === e) {
        var l = {};
        Uo(r).forEach(function(o) {
          l[o._fc] = o;
        }), An.forEach(function(o) {
          var i = kl(o.code), a = l[i];
          a && (o.code = i, o.price = a.price || null, o.pct = a.change_pct, o.lastClose = a.last_close || 0, o.mcap = a.mcap_yi ? a.mcap_yi * 1e8 : o.mcap, o.fmcap = a.float_mcap_yi ? a.float_mcap_yi * 1e8 : null);
        }), Sl();
      }
    }).catch(function() {
    });
  }
}
function Fc(e, t) {
  La();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), Cr(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, a = window.innerWidth - 470 - 8;
  i > a && (i = Math.max(a, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", Lo = e, e0 = t, An = null, hi = "", xn = { key: "wpct", dir: -1 }, Sl();
  var s = Eg[e];
  if (s && Date.now() - s.ts < 3e5) {
    An = s.list, hi = s.asof || "", hi && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + hi), Sl(), r0(e);
    return;
  }
  if (td[e]) return;
  delete td[e], An = [], u("持仓数据需本地加速服务, 插件模式下不可用"), Sl();
  function u(f) {
    var d = document.getElementById("ehRows");
    d && (d.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + f + "</div>");
  }
}
function l0(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!Z || !Z.length) && (xt = e >= 999 ? Z.length : Math.min(e, Z.length), Mn = 0, qt(Z, -1));
}
function Ni(e, t) {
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
var zo = !1, Do = 0, hu = 100, $r = null, hl = { endIdx: -1, result: null };
function bc(e) {
  var t = zo && Do > 0 && !!$r;
  return e - 58 - (t ? 130 : 20);
}
function o0(e, t) {
  if (zo = !1, Do = 0, $r = null, hu = 100, hl.endIdx = -1, hl.result = null, !(Gr(e) || e === "N225" || e === "KS11")) {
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
        Do = l * 1e8 / o, hu = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, a = -1 / 0, r = 0; r < Z.length; r++)
          Z[r].low < i && (i = Z[r].low), Z[r].high > a && (a = Z[r].high);
        a <= i || ($r = { pMin: i * 0.998, pMax: a * 1.002, bins: 220 }, zo = !0);
      }
    }
  }
}
function i0(e) {
  if (!zo || !$r || e < 0 || e >= Z.length) return null;
  if (hl.endIdx === e) return hl.result;
  for (var t = $r, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = Z[o], a = (i.vol || 0) * hu;
    if (!(a <= 0 || i.high <= 0)) {
      var s = Math.min(1, a / Do);
      if (!(s <= 0)) {
        for (var u = 0; u < n; u++) l[u] *= 1 - s;
        var f, d, p, m;
        i.high <= i.low ? (p = i.close, m = 0, f = d = Math.max(0, Math.min(n - 1, Math.round((p - t.pMin) / r)))) : (p = i.amt > 0 ? i.amt / a : (i.open + i.close + i.high + i.low) / 4, p < i.low ? p = i.low : p > i.high && (p = i.high), m = i.high - i.low, f = Math.max(0, Math.floor((i.low - t.pMin) / r)), d = Math.min(n - 1, Math.ceil((i.high - t.pMin) / r)));
        for (var x = 0, u = f; u <= d; u++) {
          var g = t.pMin + (u + 0.5) * r, w = m === 0 ? 1 : 1 - Math.abs(g - p) / m;
          w > 0 && (x += w);
        }
        if (x > 0)
          for (var v = s / x, u = f; u <= d; u++) {
            var c = t.pMin + (u + 0.5) * r, h = m === 0 ? 1 : 1 - Math.abs(c - p) / m;
            h > 0 && (l[u] += h * v);
          }
      }
    }
  }
  for (var y = 0, S = 0, k = 0, C = Z[e].close, u = 0; u < n; u++)
    if (!(l[u] <= 0)) {
      y += l[u];
      var g = t.pMin + (u + 0.5) * r;
      S += l[u] * g, g <= C && (k += l[u]);
    }
  if (y <= 0) return null;
  for (var _ = 0, b = 0, I = 0, u = 0; u < n; u++)
    if (_ += l[u], b === 0 && _ >= y * 0.05 && (b = t.pMin + (u + 0.5) * r), _ >= y * 0.95) {
      I = t.pMin + (u + 0.5) * r;
      break;
    }
  var E = { dist: l, profit: k / y, avgCost: S / y, p05: b, p95: I, binW: r };
  return hl.endIdx = e, hl.result = E, E;
}
function mu(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!Z || !Z.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = bc(r.width), i = e.clientX - r.left, a = ht;
  if (i < l || i > l + o) {
    ht = -1, n.style.display = "none", a !== -1 && qt(Z, -1);
    return;
  }
  var s = Z.length - Mn, u = Math.max(0, s - xt), f = Z.slice(u, s);
  if (f.length) {
    var d = o / f.length, p = Math.floor((i - l) / d);
    p = Math.max(0, Math.min(f.length - 1, p)), ht = p, n.style.display = "block";
    var m = i - 215;
    m < 5 && (m = i + 15);
    var x = e.clientY - r.top - 80;
    if (x < 10 && (x = 10), n.style.left = m + "px", n.style.top = x + "px", p !== a) {
      var g = f[p], w = u + p, v = w > 0 ? Z[w - 1].close : g.open, c = g.close - v, h = v > 0 ? (c / v * 100).toFixed(2) : "0.00", y = g.amt || 0, S = Ia(y), k = "";
      if (Gt && g.mainFlow != null) {
        var C = g.mainFlow >= 0 ? "#f04438" : "#12b76a";
        k = '<div>主力净流入: <span style="color:' + C + ';font-weight:700">' + Bn(g.mainFlow) + "</span></div>";
      }
      n.innerHTML = "<div>日期: " + g.date + "</div><div>开盘: " + g.open.toFixed(2) + " 收盘: " + g.close.toFixed(2) + "</div><div>最高: " + g.high.toFixed(2) + " 最低: " + g.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (c >= 0 ? "#f04438" : "#12b76a") + '">' + (c >= 0 ? "+" : "") + h + "%</span></div><div>成交额: " + S + "</div>" + k, qt(Z, p);
    }
  }
}
function qt(e, t) {
  var n = document.getElementById("klineModalCanvas");
  if (!n) return;
  var r = $n(n), l = r.ctx, o = r.w, i = r.h;
  if (l.fillStyle = Er(n), l.fillRect(0, 0, o, i), !e || !e.length) return;
  var a = e.length - Mn, s = Math.max(0, a - xt), u = e.slice(s, a), f = Ni(5, e).slice(s, a), d = Ni(10, e).slice(s, a), p = Ni(20, e).slice(s, a), m = e[e.length - 1].close, x = document.getElementById("sincePctVal");
  if (t >= 0 && t < u.length) {
    var g = u[t].close;
    if (m > 0 && g > 0) {
      var w = (m - g) / g * 100;
      x && (x.style.color = w >= 0 ? "#f04438" : "#12b76a", x.textContent = (w >= 0 ? "+" : "") + w.toFixed(2) + "%");
    } else x && (x.style.color = "#8b93a3", x.textContent = "-");
  } else
    x && (x.style.color = "#8b93a3", x.textContent = "-");
  var v = document.getElementById("klineFlowHeader"), c = document.getElementById("klineMainFlowVal");
  if (v && (v.style.display = Gt ? "inline" : "none"), Gt && c) {
    var h = t >= 0 && t < u.length ? u[t].mainFlow : u.length ? u[u.length - 1].mainFlow : null;
    h != null ? (c.textContent = Bn(h), c.style.color = h >= 0 ? "#f04438" : "#12b76a") : (c.textContent = "-", c.style.color = "#8b93a3");
  }
  var y = 58, S = 25, k = 35, C = zo && Do > 0 && !!$r, _ = C ? 12 : 20, b = 118, I = 0, E = 0;
  C && (I = o - _ - b + 6, E = b - 12);
  var P = o - y - _ - (C ? b : 0), F = i - S - k, ue = Rn === "N225" || Rn === "KS11";
  ue && (Gt = !1);
  for (var H = 1 / 0, N = -1 / 0, ne = 0, L = 0, M = 0; M < u.length; M++)
    if (u[M].low < H && (H = u[M].low), u[M].high > N && (N = u[M].high), u[M].amt > ne && (ne = u[M].amt), Gt && u[M].mainFlow != null) {
      var R = Math.abs(u[M].mainFlow);
      R > L && (L = R);
    }
  H === N && (H -= 1, N += 1);
  var B, W, fe, Q, Y;
  Gt ? (B = F * 0.54, W = F * 0.22, Q = S + B + 6, fe = F * 0.24 - 10, Y = Q + W + 4) : ne > 0 ? (B = F * 0.72, W = 0, Q = 0, fe = F * 0.28, Y = S + B + 4) : (B = F, W = 0, Q = 0, fe = 0, Y = 0);
  var re = fe > 0 ? Y + fe : S + B;
  function $(G) {
    return S + B - (G - H) / (N - H) * B;
  }
  l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1;
  for (var se = 0; se < 5; se++) {
    var Ne = S + se * B / 4;
    l.beginPath(), l.moveTo(y, Ne), l.lineTo(y + P, Ne), l.stroke();
  }
  l.strokeStyle = "rgba(255,255,255,.16)";
  var Ce = Gt ? Q - 3 : Y - 2;
  l.beginPath(), l.moveTo(0, Ce), l.lineTo(y + P, Ce), l.stroke(), Gt && (l.beginPath(), l.moveTo(0, Y - 2), l.lineTo(y + P, Y - 2), l.stroke());
  for (var ve = P / u.length, q = Math.max(1, ve * 0.72), M = 0; M < u.length; M++) {
    var K = u[M], J = y + M * ve + ve / 2, ge = K.close >= K.open, we = ge ? "#f04438" : "#12b76a";
    l.strokeStyle = we, l.lineWidth = 1.2, l.beginPath(), l.moveTo(J, $(K.high)), l.lineTo(J, $(K.low)), l.stroke();
    var Le = $(K.open), V = $(K.close);
    l.fillStyle = we, l.fillRect(J - q / 2, Math.min(Le, V), q, Math.max(1, Math.abs(Le - V)));
  }
  var ee = Q + W / 2, Ae = (L > 0 ? L : 1e4) * 1.15;
  function Oe(G) {
    return ee - G / Ae * (W / 2 * 0.9);
  }
  if (Gt && W > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(y, Q, P, W), l.strokeStyle = "rgba(255,255,255,.28)", l.setLineDash([4, 4]), l.beginPath(), l.moveTo(y, ee), l.lineTo(y + P, ee), l.stroke(), l.setLineDash([]);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = y + M * ve + ve / 2;
      if (K.mainFlow != null) {
        var je = Oe(K.mainFlow), Qe = K.mainFlow >= 0 ? je : ee, Ue = Math.max(1, Math.abs(ee - je));
        l.fillStyle = K.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Qe, q, Ue);
      }
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#f04438", l.fillText("+" + Bn(Ae).replace("+", ""), y - 4, Q + 10), l.fillStyle = "#ffffff", l.fillText("主力", y - 4, ee + 3), l.fillStyle = "#12b76a", l.fillText("-" + Bn(Ae).replace("+", ""), y - 4, Q + W - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("净流入", y - 4, Q + 21), l.fillText("净流出", y - 4, Q + W - 14), l.textAlign = "left", l.fillText("0", y + 4, ee + 3);
  }
  if (ne > 0 && fe > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(y, Y, P, fe);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], J = y + M * ve + ve / 2, ge = K.close >= K.open, ke = K.amt / ne * fe * 0.88;
      l.fillStyle = ge ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Y + fe - ke, q, ke);
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText(Ia(ne), y - 4, Y + 10), l.fillText("0", y - 4, Y + fe - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("成交额", y - 4, Y + 21);
  }
  function st(G, le) {
    l.strokeStyle = le, l.lineWidth = 1.5, l.beginPath();
    for (var ze = !1, ae = 0; ae < G.length; ae++)
      if (G[ae] != null) {
        var oe = y + ae * ve + ve / 2, Yt = $(G[ae]);
        ze ? l.lineTo(oe, Yt) : (l.moveTo(oe, Yt), ze = !0);
      }
    l.stroke();
  }
  st(f, "#eab308"), st(d, "#38bdf8"), st(p, "#a855f7"), l.textAlign = "right", l.fillStyle = "#d1d5db", l.font = "11px sans-serif";
  for (var se = 0; se < 5; se++)
    l.fillText((N - se * (N - H) / 4).toFixed(2), y - 4, S + se * B / 4 + 4);
  l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#d1d5db";
  for (var He = Math.max(1, Math.floor(u.length / 4)), M = 0; M < u.length; M += He)
    l.fillText(u[M].date, y + M * ve + ve / 2, i - k + 14);
  if (C) {
    var rt = s + (t >= 0 && t < u.length ? t : u.length - 1), _e = i0(rt);
    if (_e) {
      var Dt = e[rt].close, Ct = $r, Ze = Ct.bins;
      l.fillStyle = "rgba(255,255,255,.035)", l.fillRect(I, S, E, B);
      for (var vt = 0, de = 0; de < Ze; de++)
        _e.dist[de] > vt && (vt = _e.dist[de]);
      if (vt > 0)
        for (var ke = Math.max(1, B * _e.binW / (N - H)), de = 0; de < Ze; de++) {
          var gt = _e.dist[de];
          if (!(gt <= 0)) {
            var Qt = Ct.pMin + (de + 0.5) * _e.binW;
            if (!(Qt < H || Qt > N)) {
              var ie = $(Qt), Se = gt / vt * (E - 4);
              l.fillStyle = Qt <= Dt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", l.fillRect(I + 2, ie - ke / 2, Se, Math.max(1, ke - 0.5));
            }
          }
        }
      l.strokeStyle = "rgba(250,204,21,.75)", l.lineWidth = 1, l.setLineDash([3, 3]);
      var ut = $(_e.avgCost);
      ut >= S && ut <= S + B && (l.beginPath(), l.moveTo(I, ut), l.lineTo(I + E, ut), l.stroke(), l.textAlign = "right", l.font = "9px sans-serif", l.fillStyle = "#facc15", l.fillText("成本 " + _e.avgCost.toFixed(2), I + E - 2, ut - 3)), l.setLineDash([]), l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText("筹码分布", I + E / 2, S + 13);
      var _t = S + B;
      l.fillStyle = "#d1d5db", l.fillText("获利 " + (_e.profit * 100).toFixed(1) + "%", I + E / 2, _t + 15), l.fillText("成本 " + _e.avgCost.toFixed(2), I + E / 2, _t + 30), l.font = "9px sans-serif", l.fillText("90%[" + _e.p05.toFixed(2) + "~" + _e.p95.toFixed(2) + "]", I + E / 2, _t + 44);
    }
  }
  var rn = (C ? I + E : o - 10) - 59, Yn = S + B + 58;
  l.textAlign = "center", l.font = "9px sans-serif";
  function T(G, le) {
    Yn <= i - 6 && (l.fillStyle = le, l.fillText(G, rn, Yn)), Yn += 13;
  }
  if (ar > 0 && T("总市值 " + (ar < 1e4 ? ar.toFixed(0) + "亿" : (ar / 1e4).toFixed(2) + "万亿"), "#ffffff"), Nn > 0 && T("流通市值 " + (Nn < 1e4 ? Nn.toFixed(0) + "亿" : (Nn / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < u.length) {
    var K = u[t], J = y + t * ve + ve / 2, A = $(K.close);
    l.strokeStyle = "rgba(255,255,255,0.75)", l.lineWidth = 1, l.setLineDash([4, 4]), l.beginPath(), l.moveTo(J, S), l.lineTo(J, re), l.stroke(), l.beginPath(), l.moveTo(y, A), l.lineTo(C ? I + E : o - _, A), l.stroke(), l.setLineDash([]);
    var j = K.close >= K.open ? "#f04438" : "#12b76a";
    if (l.fillStyle = j, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 2, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.stroke(), Gt && W > 0 && K.mainFlow != null) {
      var je = Oe(K.mainFlow);
      l.fillStyle = "#facc15", l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 1.5, l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.stroke();
    }
  }
}
function _g(e, t) {
  t && t.stopPropagation();
  var n = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), r = n.indexOf(e);
  r >= 0 ? n.splice(r, 1) : n.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(n)), pn();
}
function Mg() {
  var e = document.getElementById("addStockInput").value, t = kl(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (Vn().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var n = Xr(["watchlistAdd", "watchlistAddStock"]);
  if (!n) {
    alert(zl);
    return;
  }
  Promise.resolve(n.call(yr.api, t, void 0, Pe ? Bl(Pe) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", Jr();
  }).catch(function(r) {
    alert("添加失败: " + (r && r.message || r));
  });
}
var mi = !1;
function vu() {
  xe.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + Ma() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', hc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Nc() {
  if (!mi) {
    mi = !0;
    var e = Vn();
    Ih(), Mh(e).then(function(t) {
      if (mi = !1, Bo(), !t.length) {
        vu();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), xe = [], e.forEach(function(r) {
        var l = n[r];
        l && xe.push(l);
      }), Sc(), pn(), f0(), document.getElementById("stockCount").textContent = xe.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + Ma() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', hc(), Dh(xe).then(function() {
        pn();
      });
    }).catch(function() {
      mi = !1, Bo(), vu();
    });
  }
}
var Ql = "", Fr = null, Li = !1, gu = !1, zi = "";
function Ig() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function nd(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function rd() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = zi === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function Pg(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, _r(n), n.onclick = function(o) {
    o.target === n && a0();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", Ql = e, Fr = null, Li = !1, gu = !1, zi = "", n.style.display = "flex", Cr(n), Pr();
  var r = Ig();
  if (nd(e) && r)
    zi = "fuyao", rd(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
      return o.json();
    }).then(function(o) {
      if (Ql !== e) return;
      var i = o && o.code === 0 && o.data || null, a = i && i.items || [];
      function s(u) {
        return ("0" + u).slice(-2);
      }
      Fr = a.map(function(u) {
        var f = u.publish_time_ms ? new Date(u.publish_time_ms) : null, d = f ? f.getFullYear() + "-" + s(f.getMonth() + 1) + "-" + s(f.getDate()) + " " + s(f.getHours()) + ":" + s(f.getMinutes()) : "";
        return {
          title: u.title || "",
          url: u.jump_url || "",
          date: d,
          source: u.source || "",
          type: u.type === 100 ? "公告" : u.type === 2 ? "研报" : "新闻"
        };
      }), Pr();
    }).catch(function() {
      Ql === e && (Fr = [], Li = !0, Pr());
    });
  else if (nd(e))
    gu = !0, Pr();
  else {
    zi = "em", rd();
    var l = Qn();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(o) {
      return o.json();
    }).then(function(o) {
      Ql === e && (Fr = o && o.items || [], Pr());
    }).catch(function() {
      Ql === e && (Fr = [], Li = !0, Pr());
    });
  }
}
function Pr() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", gu) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Fr === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (Li) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = Fr;
  if (!t.length) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">暂无相关资讯</div>';
    return;
  }
  var n = [], r = {};
  t.forEach(function(g) {
    var w = (g.date || "").split(" ")[0] || "--";
    r[w] || (r[w] = [], n.push(w)), r[w].push(g);
  });
  var l = ["日", "一", "二", "三", "四", "五", "六"];
  function o(g, w) {
    var v = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + g + " 12:00:00"), c = isNaN(v) ? "" : " 周" + l[v.getDay()];
    return Pt(g) + c + ' <span style="color:var(--muted);font-weight:400">' + w + "条</span>";
  }
  function i(g) {
    var w = g.type === "公告", v = g.type === "研报", c = w ? "background:rgba(56,189,248,.15);color:#38bdf8" : v ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", h = (g.date || "").split(" ")[1] || "", y = g.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + Pt(g.source) + "</span>" : "", S = g.url ? '<a href="' + Pt(g.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + Pt(g.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + Pt(g.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + c + '">' + (w ? "公告" : v ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + Pt(h) + "</span>" + y + "</div>" + S + "</div>";
  }
  var a = document.getElementById("newsModal"), s = a.firstElementChild;
  s.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var u = Math.ceil(t.length / 2) || 1, f = [];
  n.forEach(function(g) {
    for (var w = r[g], v = Math.max(1, Math.min(w.length, u)), c = 0; c < w.length; c += v) {
      var h = w.slice(c, c + v);
      f.push({ day: g, items: h, cnt: h.length });
    }
  });
  var d = [[], []], p = 0;
  f.forEach(function(g) {
    var w = p >= u ? 1 : 0;
    d[w].push(g), p += g.cnt;
  });
  function m(g) {
    return g.map(function(w) {
      return '<div style="text-align:center;font-size:11.5px;font-weight:700;color:#eab308;padding:2px 0 6px;position:sticky;top:-6px;background:var(--card)">' + o(w.day, w.cnt) + "</div>" + w.items.map(i).join("");
    }).join("");
  }
  function x(g, w) {
    return '<div style="flex:1 1 0;min-width:0;min-height:0;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;' + (w ? "padding-left:12px;border-left:1px solid var(--border)" : "padding-right:12px;border-right:1px solid var(--border)") + '">' + g + "</div>";
  }
  e.innerHTML = x(m(d[0]), !1) + x(m(d[1]), !0);
}
function a0() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function s0() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function u0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function Lc() {
  var e = Object.keys(Yr()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function Fg(e, t, n) {
  var r = Yr(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], pc(r), u0();
}
function bg(e) {
  var t = Yr();
  delete t[e], pc(t), zc();
}
function Ng() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', _r(e), e.onclick = function(t) {
    t.target === e && c0();
  }), zc(), e.style.display = "flex", Cr(e);
}
function c0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function zc() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Yr(), n = Vn(), r = {};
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
      var f = s && s.price ? s.price.toFixed(2) : "--", d = Pt(r[i] || i);
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + d + ' <span style="color:var(--muted);font-size:10px">' + Pt(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + f + '</b></span><input type="number" step="any" value="' + (a.hi || "") + `" placeholder="上限" onchange="setAlert('` + Dn(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.hi && s && s.price >= a.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (a.lo || "") + `" placeholder="下限" onchange="setAlert('` + Dn(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.lo && s && s.price <= a.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + Dn(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function f0() {
  var e = Yr();
  if (Object.keys(e).length) {
    var t = s0(), n = [];
    xe.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && d0(n);
  }
}
var ld = null;
function d0(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(n) {
    return Pt(n);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(ld), ld = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(n) {
    try {
      new Notification("到价提醒", { body: n });
    } catch {
    }
  });
}
Lc();
Na();
var Yl = null;
function Bo() {
  if (Yl && clearTimeout(Yl), Go()) {
    Yl = setTimeout(Bo, 2e3);
    return;
  }
  if (!zt()) {
    Yl = setTimeout(Bo, 6e4);
    return;
  }
  Yl = setTimeout(function() {
    Nc();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var yr = null, Fe = null;
function _r(e) {
  (Fe || document.body).appendChild(e);
}
function Xr(e) {
  for (var t = {}, n = 0; n < e.length; n++)
    if (typeof t[e[n]] == "function") return t[e[n]];
  return null;
}
function Lg() {
  var e = {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), n = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, n]).then(function(r) {
    var l = r[0] && r[0].groups || [], o = r[1] || {}, i = o.symbols || o.list || [];
    iu = {};
    var a = [], s = {};
    l.forEach(function(m) {
      !m || !m.name || (iu[m.name] = m.id, s[m.name] = { name: m.name, codes: [] }, a.push(s[m.name]));
    });
    function u(m) {
      return String(typeof m == "string" ? m : m && (m.symbol || m.code) || "").toUpperCase();
    }
    function f(m) {
      if (m && typeof m == "object") {
        if (Array.isArray(m.group_ids)) return m.group_ids.map(function(x) {
          return String(x);
        });
        if (m.group_id != null) return [String(m.group_id)];
        if (m.groupId != null) return [String(m.groupId)];
        if (m.group != null) return [String(m.group)];
      }
      return [];
    }
    var d = {};
    l.forEach(function(m) {
      m && m.id != null && (d[String(m.id)] = s[m.name]);
    });
    var p = [];
    i.forEach(function(m) {
      var x = u(m);
      !x || p.indexOf(x) >= 0 || (p.push(x), f(m).forEach(function(g) {
        var w = d[g];
        w && w.codes.indexOf(x) < 0 && w.codes.push(x);
      }));
    }), p.length && (Fo = p), zn = a, Pe && !Tr(Pe) && (Pe = null);
  });
}
function Jr() {
  return Lg().then(function() {
    Qo(), pn();
  });
}
var vi = null;
function zg() {
  if (vi) return vi;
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
              for (var f = 0; f < i.style.length; f++) {
                var d = i.style[f];
                d.charCodeAt(0) !== 45 || d.charCodeAt(1) !== 45 || (s ? (t[d] = i.style.getPropertyValue(d).trim(), n = !0) : e[d] = i.style.getPropertyValue(d).trim());
              }
          }
        }
    }
  } catch {
  }
  return n && (vi = { light: e, dark: t }), vi;
}
function Dg() {
  if (Fe) {
    var e = zg(), t = e ? Ic() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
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
var zr = null;
function Bg(e) {
  p0();
  var t = function() {
    zr = null;
    var n = document.getElementById("klineModal");
    if (!(!n || n.style.display !== "flex" || e !== Rn)) {
      if (Go()) {
        zr = setTimeout(t, 3e4);
        return;
      }
      ba(e), zr = setTimeout(t, zt() ? 6e5 : 36e5);
    }
  };
  zr = setTimeout(t, zt() ? 6e5 : 36e5);
}
function p0() {
  zr && (clearTimeout(zr), zr = null);
}
var Di = null;
function Rg(e) {
  Di = e;
}
function Go() {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    if (Di && (Di.offsetWidth === 0 || Di.offsetHeight === 0)) return !0;
  } catch {
  }
  if (!Fe) return !0;
  try {
    return Fe.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Ag = [
  ["getPriceAlerts", Yr],
  ["saveAlerts", pc],
  ["exportWatchlist", Vv],
  ["importWatchlistFile", Qv],
  ["dataDateStr", Ma],
  ["updTradeStatus", hc],
  ["isTradingTime", zt],
  ["isIndexCode", Gr],
  ["isNoFlow", Sr],
  ["isEtfCode", mc],
  ["formatMoneyUnit", Ia],
  ["saveSessionItem", En],
  ["getSessionItem", Pa],
  ["themeCardBg", Er],
  ["setupHdCanvas", $n],
  ["getList", Vn],
  ["saveList", Xv],
  ["normalizeCode", kl],
  ["boardTagHtml", vc],
  ["toTQ", Dl],
  ["parseQuoteText", Uo],
  ["fetchQuotes", Mh],
  ["fetchMarketIndices", Ih],
  ["renderIndexBubbles", lu],
  ["openIndexModal", Jv],
  ["emJsonp", $o],
  ["parseTxMinuteResp", ou],
  ["fetchIntraday", gc],
  ["fetch5DayTrends", Ph],
  ["fetchEastmoney5DayTrends", Fh],
  ["fetchIntradayFundFlow", xc],
  ["fetchRemoteIntradayFundFlow", bh],
  ["fetchDailyFundFlow", Nh],
  ["fetchRemoteDailyFundFlow", Lh],
  ["fetchEMIndexKline", zh],
  ["fetchEMStockKline", wc],
  ["fetchKlineProxy", kc],
  ["fetchKline", Vo],
  ["enrichMultiDayData", Dh],
  ["toggleDir", qv],
  ["renderToggles", Sc],
  ["toggleCol", eg],
  ["toggleColDD", tg],
  ["closeColDD", ia],
  ["fmt", Bh],
  ["getDir", Rh],
  ["sortedData", Ah],
  ["buildGridCSS", Oh],
  ["render", pn],
  ["doSort", ng],
  ["loadGroups", rg],
  ["saveGroups", lg],
  ["tspGroupWrites", Ec],
  ["tspGroupId", Bl],
  ["escHtml", Pt],
  ["escJs", Dn],
  ["groupByName", Tr],
  ["renderGroupBar", Qo],
  ["updateTableH", Tc],
  ["selectGroup", jh],
  ["createGroup", og],
  ["renameGroup", ig],
  ["deleteGroup", ag],
  ["openBatchAddDialog", sg],
  ["closeBatchAdd", aa],
  ["batchToggleAll", ug],
  ["batchUpdateCount", Hh],
  ["batchAddConfirm", cg],
  ["loadSpark", Kh],
  ["drawSpark", Wh],
  ["loadKlineThumb", Cc],
  ["drawKlineThumb", uu],
  ["formatFlowMoney", Bn],
  ["toggleFlowLine", Uh],
  ["updateHeaderFlowValues", Fl],
  ["getMinuteIndex", fo],
  ["refreshSparkData", sa],
  ["retrySparkFlow", $h],
  ["bringModalFront", Cr],
  ["openSparkModal", Fa],
  ["closeSparkModal", fu],
  ["onSparkHover", Vh],
  ["drawBigSpark", hn],
  ["toggle5dVolume", dg],
  ["update5dVolBtn", Mc],
  ["refresh5DayData", du],
  ["open5DayModal", pg],
  ["parseAndPrepare5DayData", Qh],
  ["close5DayModal", Yh],
  ["on5DayHover", Fi],
  ["draw5DayChart", wn],
  ["syncKlineBtnState", bi],
  ["openKlineModal", Gh],
  ["loadKlineData", ba],
  ["closeKlineModal", pu],
  ["loadKlineBoards", Xh],
  ["loadKlineEvents", hg],
  ["openSettingsModal", mg],
  ["closeSettingsModal", vg],
  ["saveProxyBase", gg],
  ["saveFuyaoKey", yg],
  ["applyAutoScale", Jh],
  ["toggleAutoScale", xg],
  ["getThemeMode", Yo],
  ["resolvedTheme", Ic],
  ["applyTheme", Na],
  ["setThemeMode", qh],
  ["cycleTheme", wg],
  ["redrawForScaleChange", kg],
  ["toggleWatch", Sg],
  ["removeSparkUnderlay", Pc],
  ["sparkFreezeUnderlay", t0],
  ["closeEtfHoldPop", La],
  ["sparkNameClick", Tg],
  ["ehSortBy", Cg],
  ["ehArrow", tl],
  ["ehHeaderHtml", n0],
  ["renderEtfHoldRows", Sl],
  ["applyEtfQuotes", r0],
  ["openEtfHoldPop", Fc],
  ["setKlineZoom", l0],
  ["calcMA", Ni],
  ["klineCandleAreaW", bc],
  ["initChipDist", o0],
  ["computeChipDist", i0],
  ["onKlineHover", mu],
  ["drawKlineChart", qt],
  ["togglePin", _g],
  ["addStock", Mg],
  ["showFetchError", vu],
  ["loadData", Nc],
  ["openNewsModal", Pg],
  ["renderNewsBody", Pr],
  ["closeNewsModal", a0],
  ["getAlertFired", s0],
  ["requestNotifyPermission", u0],
  ["updateAlertBadge", Lc],
  ["setAlert", Fg],
  ["removeAlert", bg],
  ["openAlertModal", Ng],
  ["closeAlertModal", c0],
  ["renderAlertRows", zc],
  ["checkPriceAlerts", f0],
  ["fireAlertBanner", d0],
  ["scheduleNextRefresh", Bo]
], Dc = "--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6", Og = "#klineModal .kline-btn,#modal5d .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}#klineModal .kline-btn:hover,#klineModal .kline-btn.active,#modal5d .kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}";
function h0() {
  try {
    if (!document.getElementById("wl-charts-style")) {
      var e = document.createElement("style");
      e.id = "wl-charts-style", e.textContent = Og, document.head.appendChild(e);
    }
  } catch {
  }
  try {
    Fe = document.body;
  } catch {
  }
  try {
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Ag.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  } catch {
  }
}
const Ro = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), jg = 12, od = [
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
], m0 = {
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
}, v0 = {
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
function Hg(e, t) {
  const n = e ? m0 : v0;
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
function Kg(e) {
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
function id() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 690 || n >= 780 && n <= 905;
}
function Wg(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function Bc(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function ad(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function Ug(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function sd() {
  const e = /* @__PURE__ */ new Date(), t = (n) => (n < 10 ? "0" : "") + n;
  return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}`;
}
function ss(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function g0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, a = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / a) * a, u = [];
  for (let f = s; f <= t + a * 1e-3; f += a) u.push(f);
  return u;
}
function y0(e) {
  if (!/^\d{6}$/.test(e)) return e;
  if (e.startsWith("920")) return e + ".BJ";
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function $g(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? "sh" + e : t === "4" || t === "8" ? "bj" + e : "sz" + e;
}
async function Vg(e) {
  let t = 0, n = 0;
  try {
    const r = await fetch(Ro + "/astock/tencent_quote?list=" + $g(e.code), { cache: "no-cache" }).then((o) => o.json()), l = Uo(r && r.raw || "")[0];
    l && (t = l.float_mcap_yi || 0, n = l.mcap_yi || 0);
  } catch {
  }
  try {
    Gh(y0(e.code), e.name, t, n);
  } catch (r) {
    console.error("打开日K失败", r);
  }
}
function Qg(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    Fa(y0(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
  }
}
function Yg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function ud(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function us(e, t) {
  if (t === "stock") {
    const n = Yg(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    ud("/stock-analysis");
    return;
  }
  ud(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function gi(e, t, n = "f62") {
  const r = {
    stock: "m%3A0%2Bt%3A6%2Cm%3A0%2Bt%3A80%2Cm%3A1%2Bt%3A2%2Cm%3A1%2Bt%3A23",
    industry: "m%3A90%2Bt%3A2",
    concept: "m%3A90%2Bt%3A3"
  }, l = "b2884a393a59ad64002292a3e90d46a5";
  return new Promise((o, i) => {
    const a = "cbMF" + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement("script");
    s.referrerPolicy = "no-referrer", s.id = a;
    let u = !1;
    const f = () => {
      clearTimeout(d);
      const p = document.getElementById(a);
      p && p.remove();
      try {
        delete window[a];
      } catch {
      }
    }, d = setTimeout(() => {
      u || (u = !0, f(), i(new Error("push2test 超时")));
    }, 1e4);
    window[a] = (p) => {
      if (u) return;
      u = !0, f();
      const m = p && p.data || {}, x = (m.diff || []).map((g) => ({
        code: String(g.f12 || ""),
        name: String(g.f14 || ""),
        price: g.f2 === "-" ? null : +g.f2,
        pct: g.f3 === "-" ? null : +g.f3,
        main: g.f62 === "-" ? null : +g.f62,
        ratio: g.f184 === "-" ? null : +g.f184,
        main5: g.f164 === "-" ? null : +g.f164
      })).filter((g) => g.code);
      o({ total: m.total || x.length, rows: x, ts: Math.floor(Date.now() / 1e3), metric: n });
    }, s.onerror = () => {
      u || (u = !0, f(), i(new Error("push2test 网络不可达")));
    }, s.src = "https://push2test.eastmoney.com/api/qt/clist/get?pn=1&pz=100&po=" + t + "&np=1&fltt=2&invt=2&fid=" + n + "&fs=" + r[e] + "&fields=f12,f14,f2,f3,f62,f184,f164,f174&ut=" + l + "&cb=" + a + "&_=" + Date.now(), document.body.appendChild(s);
  });
}
async function el(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch(Ro + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + Ro + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function Gg(e) {
  const t = new Date(e * 1e3 + 288e5), n = t.getUTCHours() * 60 + t.getUTCMinutes();
  return n <= 570 ? 0 : n <= 690 ? n - 570 : n <= 779 ? 119 : n <= 900 ? 120 + (n - 780) : 239;
}
function cs(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
const cd = 96;
function Xg(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, a = X.useRef(null), s = X.useRef(null), u = X.useRef(null), f = X.useRef(null), d = X.useRef(-1), p = X.useRef([]), m = X.useRef(null), x = X.useRef(null);
  return m.current = e.onToggle || null, X.useEffect(() => {
    const g = s.current, w = u.current;
    function v() {
      const k = [];
      for (const C of n) {
        const _ = [];
        for (const b of t) {
          const I = b.data[C];
          I != null && !isNaN(I) && _.push({ t: b.t, v: I });
        }
        _.length && k.push({ code: C, name: l[C] || C, color: r[C] || "#94a3b8", pts: _ });
      }
      return k;
    }
    function c() {
      const k = s.current;
      if (!k) return;
      const C = k.getBoundingClientRect(), _ = window.devicePixelRatio || 1, b = C.width > 0 ? C.width : 860, I = C.height > 0 ? C.height : 420;
      k.width = Math.round(b * _), k.height = Math.round(I * _);
      const E = k.getContext("2d");
      E.setTransform(_, 0, 0, _, 0, 0), E.fillStyle = i.card, E.fillRect(0, 0, b, I);
      const P = v();
      if (!P.length) {
        E.fillStyle = i.muted, E.font = "13px sans-serif", E.textAlign = "center", E.textBaseline = "middle", E.fillText(o, b / 2, I / 2), f.current = null;
        return;
      }
      let F = 1 / 0, ue = -1 / 0, H = 1 / 0, N = -1 / 0;
      P.forEach((q) => q.pts.forEach((K) => {
        K.t < F && (F = K.t), K.t > ue && (ue = K.t), K.v < H && (H = K.v), K.v > N && (N = K.v);
      }));
      const ne = ue - F < 60, L = cd, M = 64, R = 16 + L, B = 16, W = 28, fe = b - M - R, Q = I - B - W;
      isFinite(H) || (H = -1e8, N = 1e8), H === N && (H -= 1e8, N += 1e8);
      const Y = (N - H) * 0.08;
      H -= Y, N += Y;
      const re = (q) => ne ? M + fe * 0.5 : M + Gg(q) / 239 * fe, $ = (q) => B + (N - q) / (N - H) * Q, se = g0(H, N, 5), Ne = se.length > 1 ? se[1] - se[0] : 1e8;
      E.font = "11px sans-serif", E.textAlign = "right", E.textBaseline = "middle", se.forEach((q) => {
        const K = $(q);
        E.strokeStyle = i.grid, E.beginPath(), E.moveTo(M, K), E.lineTo(b - R, K), E.stroke(), E.fillStyle = i.muted, E.fillText((q / 1e8).toFixed(Ne / 1e8 >= 1 ? 1 : 2), M - 8, K);
      }), H < 0 && N > 0 && (E.save(), E.setLineDash([4, 4]), E.strokeStyle = i.axisLine, E.beginPath(), E.moveTo(M, $(0)), E.lineTo(b - R, $(0)), E.stroke(), E.restore());
      const Ce = d.current, ve = Ce >= 0 && P[0] && P[0].pts[Ce] ? P[0].pts[Ce].t : null;
      if (ne)
        E.fillStyle = i.muted, E.font = "12px sans-serif", E.textAlign = "center", E.textBaseline = "top", E.fillText("交易时段每 30s 采样积累曲线 · 当前 " + ss(F) + " 快照", b / 2, B + 4), E.fillText(ss(F), re(F), I - W + 8);
      else {
        E.textAlign = "center", E.textBaseline = "top", [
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
          E.fillStyle = i.muted, E.textAlign = Oe, E.fillText(ee, je, I - W + 8), E.strokeStyle = i.gridSoft, E.beginPath(), E.moveTo(Ae, B), E.lineTo(Ae, I - W), E.stroke();
        }), E.textAlign = "center", p.current = [];
        const K = [];
        P.forEach((V) => {
          const ee = V.pts[V.pts.length - 1];
          K.push({ code: V.code, name: V.name, color: V.color, v: ee.v, ex: re(ee.t), ey: $(ee.v) });
        });
        const J = K.filter((V) => V.v >= 0).sort((V, ee) => ee.v - V.v).slice(0, 10).sort((V, ee) => V.ey - ee.ey), ge = K.filter((V) => V.v < 0).sort((V, ee) => V.v - ee.v).slice(0, 10).sort((V, ee) => V.ey - ee.ey), we = b - L + 8, Le = (V, ee, Ae) => {
          const Oe = V.length;
          if (!Oe) return;
          const je = Math.max(7.5, Math.min(8.5, (Ae - ee) / Oe - 3));
          V.forEach((Qe, Ue) => {
            const ke = ee + (Ae - ee) * (Oe === 1 ? 0.5 : (Ue + 0.5) / Oe), st = x.current === Qe.code, He = x.current != null && !st;
            E.strokeStyle = Qe.color, E.fillStyle = Qe.color, E.globalAlpha = st ? 1 : He ? 0.3 : 0.4, E.lineWidth = 1, E.beginPath(), E.moveTo(Math.min(Qe.ex + 4, we - 7), Qe.ey), E.lineTo(we - 5, ke), E.stroke();
            const _e = Qe.v >= 0 ? "#f04438" : "#12b76a";
            E.globalAlpha = He ? 0.3 : 1, E.beginPath(), E.arc(we - 3, ke, 2, 0, Math.PI * 2), E.fill(), E.font = (st ? "bold " : "") + je.toFixed(1) + "px sans-serif", E.textAlign = "left", E.textBaseline = "middle", E.fillStyle = "#ffffff", E.fillText("· " + Qe.name, we, ke);
            const Dt = E.measureText("· " + Qe.name).width;
            E.fillStyle = _e, He || (E.font = "bold " + je.toFixed(1) + "px sans-serif"), E.fillText((Qe.v >= 0 ? "+" : "") + (Qe.v / 1e8).toFixed(2) + "亿", we + Dt + 3, ke), E.globalAlpha = 1, p.current.push({ code: Qe.code, x: we - 8, y: ke - 8, w: L - 12, h: 16 });
          });
        };
        Le(J, B + 4, B + Q * 0.52), Le(ge, B + Q * 0.52 + 8, I - W - 2), ve != null && (E.save(), E.setLineDash([3, 3]), E.strokeStyle = i.hoverLine, E.beginPath(), E.moveTo(re(ve), B), E.lineTo(re(ve), I - W), E.stroke(), E.restore());
      }
      E.save(), E.beginPath(), E.rect(M, 0, fe, I - W), E.clip(), P.forEach((q) => {
        const K = x.current != null && x.current !== q.code;
        if (E.globalAlpha = K ? 0.3 : 1, E.strokeStyle = q.color, E.fillStyle = q.color, E.lineWidth = x.current === q.code ? 2.5 : 1.2, ne) {
          const J = q.pts[q.pts.length - 1];
          E.beginPath(), E.arc(re(J.t), $(J.v), 3.5, 0, Math.PI * 2), E.fill();
        } else if (E.beginPath(), q.pts.forEach((J, ge) => {
          const we = re(J.t), Le = $(J.v);
          ge === 0 ? E.moveTo(we, Le) : E.lineTo(we, Le);
        }), E.stroke(), ve != null) {
          let J = null, ge = 1 / 0;
          for (const we of q.pts) {
            const Le = Math.abs(we.t - ve);
            Le < ge && (ge = Le, J = we);
          }
          J && (E.beginPath(), E.arc(re(J.t), $(J.v), 3, 0, Math.PI * 2), E.fill());
        }
        E.globalAlpha = 1;
      }), E.restore(), f.current = { vis: P, X: re, single: ne };
    }
    function h(k) {
      const C = s.current, _ = C.getBoundingClientRect(), b = k.clientX - _.left, I = k.clientY - _.top;
      if (b > _.width - cd) {
        w.style.display = "none";
        const Y = p.current.find(($) => b >= $.x && b <= $.x + $.w && I >= $.y && I <= $.y + $.h), re = Y ? Y.code : null;
        re !== x.current && (x.current = re, c());
        return;
      }
      x.current && (x.current = null, c());
      const E = f.current;
      if (!E || E.single) return;
      const P = s.current, F = P.getBoundingClientRect(), ue = k.clientX - F.left, H = E.vis[0].pts;
      let N = -1, ne = 1 / 0;
      for (let Y = 0; Y < H.length; Y++) {
        const re = Math.abs(E.X(H[Y].t) - ue);
        re < ne && (ne = re, N = Y);
      }
      if (N < 0) return;
      d.current = N, c();
      const L = H[N].t, M = E.vis.map((Y) => {
        let re = null, $ = 1 / 0;
        for (const se of Y.pts) {
          const Ne = Math.abs(se.t - L);
          Ne < $ && ($ = Ne, re = se);
        }
        return re ? { name: Y.name, color: Y.color, v: re.v } : null;
      }).filter((Y) => Y != null).sort((Y, re) => re.v - Y.v);
      let R = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + ss(H[N].t) + " · 累计主力净流入</div>";
      M.forEach((Y) => {
        R += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + Y.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + Y.name + '</span><span style="margin-left:auto;color:' + (Y.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Bc(Y.v) + "</span></div>";
      }), w.innerHTML = R, w.style.display = "block";
      const B = w.offsetWidth, W = w.offsetHeight;
      let fe = E.X(H[N].t) + 14;
      fe + B > F.width - 8 && (fe = E.X(H[N].t) - B - 14);
      let Q = k.clientY - F.top - W / 2;
      Q < 6 && (Q = 6), Q + W > F.height - 6 && (Q = F.height - W - 6), w.style.left = fe + "px", w.style.top = Q + "px";
    }
    function y() {
      d.current = -1, x.current = null, w.style.display = "none", c();
    }
    c(), g.addEventListener("mousemove", h), g.addEventListener("mouseleave", y);
    const S = new ResizeObserver(c);
    return S.observe(a.current), () => {
      g.removeEventListener("mousemove", h), g.removeEventListener("mouseleave", y), S.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ D.jsxs("div", { ref: a, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: U.card, border: "1px solid " + U.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsx("canvas", { ref: s, onClick: (g) => {
      const w = g.target.getBoundingClientRect(), v = g.clientX - w.left, c = g.clientY - w.top, h = p.current.find((y) => v >= y.x && v <= y.x + y.w && c >= y.y && c <= y.y + y.h);
      h && m.current && m.current(h.code);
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
function fd(e) {
  const { title: t, rows: n, metric: r, kind: l, sel: o, colors: i, onToggle: a, onOpen: s, boardMap: u } = e, f = l !== "stock", d = r === "f164", p = l === "stock", m = d ? p ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px 56px 26px" : p ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px 26px", x = (w) => w == null ? U.muted : w >= 0 ? U.up : U.down, g = {
    display: "grid",
    gridTemplateColumns: m,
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
      /* @__PURE__ */ D.jsxs("div", { style: g, children: [
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "#" }),
        /* @__PURE__ */ D.jsx("span", {}),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "名称/代码" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "最新价" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: d ? U.accent : U.muted, fontWeight: d ? 600 : 400 }, children: d ? "5日主力" : "主力净流入" }),
        !d && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "主力净流入占比" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "涨跌幅" }),
        p && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "行业" }),
        p && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "概念" }),
        l === "industry" && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "涨/跌家数" }),
        /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center" }, children: "曲线" })
      ] }),
      n.length === 0 ? /* @__PURE__ */ D.jsx("div", { style: { textAlign: "center", padding: 16, color: U.muted, fontSize: 12 }, children: "暂无数据" }) : n.map((w, v) => {
        const c = !!o[w.code], h = l === "stock" ? "个股" : l === "industry" ? "行业" : "概念";
        return /* @__PURE__ */ D.jsxs("div", { style: {
          display: "grid",
          gridTemplateColumns: m,
          gap: 4,
          alignItems: "center",
          padding: "4px 8px",
          fontSize: 12,
          borderBottom: "1px solid " + U.borderSoft,
          background: c ? "rgba(139,92,246,.10)" : void 0
        }, children: [
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", color: U.muted, fontVariantNumeric: "tabular-nums" }, children: v + 1 }),
          /* @__PURE__ */ D.jsx("span", { children: /* @__PURE__ */ D.jsx("span", { style: { width: 7, height: 7, borderRadius: "50%", display: "inline-block", background: c ? i[w.code] || "#94a3b8" : "transparent" } }) }),
          /* @__PURE__ */ D.jsxs(
            "span",
            {
              title: p ? "点击查看日K线图" : "查看" + h + "详情",
              onClick: () => p ? Vg(w) : s(w),
              style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
              onMouseEnter: (y) => {
                y.currentTarget.style.color = U.accent;
              },
              onMouseLeave: (y) => {
                y.currentTarget.style.color = "";
              },
              children: [
                w.name,
                /* @__PURE__ */ D.jsx("span", { style: { color: U.muted, fontSize: 10, marginLeft: 4, fontVariantNumeric: "tabular-nums" }, children: w.code })
              ]
            }
          ),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: Ug(w.price) }),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: x(d ? w.main5 : w.main) }, children: Bc(d ? w.main5 : w.main) }),
          !d && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: x(w.ratio) }, children: ad(w.ratio) }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              title: p ? "点击查看分时图" : void 0,
              onClick: p ? () => Qg(w) : void 0,
              onMouseEnter: p ? (y) => {
                y.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: p ? (y) => {
                y.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: x(w.pct), cursor: p ? "pointer" : void 0 },
              children: ad(w.pct)
            }
          ),
          p && (() => {
            const y = u ? u.industry[w.code] : null, S = u ? u.concepts[w.code] || [] : [], k = S.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
              /* @__PURE__ */ D.jsx("span", { title: y || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: y || "--" }),
              /* @__PURE__ */ D.jsx("span", { title: S.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: k })
            ] });
          })(),
          l === "industry" && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: U.muted, fontSize: 11 }, children: w.up_cnt != null && w.dn_cnt != null ? `${w.up_cnt}/${w.dn_cnt}` : "--" }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              onClick: f ? () => a(w.code) : void 0,
              title: f ? c ? "从曲线移除" : "加入曲线" : "个股无资金曲线",
              style: {
                textAlign: "center",
                cursor: f ? "pointer" : "default",
                color: c ? U.accent : f ? U.muted : U.dim,
                fontWeight: c ? 700 : 400
              },
              children: c ? "●" : f ? "+" : "—"
            }
          )
        ] }, w.code);
      })
    ] })
  ] });
}
function Jg(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function dd(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function fs(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: a, night: s } = e, u = X.useRef(null), f = X.useRef(null), d = X.useRef(null), p = X.useRef(null), m = X.useRef(-1), x = X.useRef(i);
  return x.current = i, X.useEffect(() => {
    const g = f.current, w = d.current;
    function v() {
      const C = f.current;
      if (!C) return;
      const _ = C.getBoundingClientRect(), b = Math.max(window.devicePixelRatio || 1, 1.5), I = _.width > 0 ? _.width : 320, E = _.height > 0 ? _.height : 140;
      C.width = Math.round(I * b), C.height = Math.round(E * b);
      const P = C.getContext("2d");
      P.setTransform(b, 0, 0, b, 0, 0);
      const F = r.filter((Q) => Q.v != null && !isNaN(Q.v)), ue = 36, H = 8, N = 4, ne = 18, L = I - ue - H, M = E - N - ne, R = E - ne;
      if (p.current = F.length ? { bars: F, slot: L / F.length, padL: ue } : null, !F.length) {
        P.fillStyle = a.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", I / 2, E / 2);
        return;
      }
      const B = L / F.length, W = Math.max(...F.map((Q) => Math.abs(Q.v))) || 1, fe = (M - 13) / W;
      P.textBaseline = "middle";
      for (const Q of g0(0, W, 4)) {
        if (Q <= 0) continue;
        const Y = R - Q * fe;
        P.strokeStyle = a.gridSoft, P.beginPath(), P.moveTo(ue, Y), P.lineTo(I - H, Y), P.stroke(), P.fillStyle = a.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((Q / 1e8).toFixed(Q / 1e8 >= 10 ? 0 : 1) + "亿", ue - 4, Y);
      }
      P.strokeStyle = a.axisLine, P.beginPath(), P.moveTo(ue - 2, R + 0.5), P.lineTo(I - H, R + 0.5), P.stroke(), F.forEach((Q, Y) => {
        const re = Q.v, $ = Math.min(B * 0.62, 34), se = ue + Y * B + (B - $) / 2, Ne = Math.max(2, Math.abs(re) * fe), Ce = R - Ne, ve = re >= 0 ? U.up : U.down, q = P.createLinearGradient(0, Ce, 0, R);
        if (q.addColorStop(0, ve), q.addColorStop(1, re >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = q, dd(P, se, Ce, $, Ne, 3), P.fill(), m.current === Y && (P.strokeStyle = a.hoverStroke, P.lineWidth = 1, dd(P, se + 0.5, Ce + 0.5, $ - 1, Ne, 3), P.stroke()), P.fillStyle = ve, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(Jg(re), se + $ / 2, Ce - 7), Q.pct != null && !isNaN(Q.pct)) {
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
    function c(C) {
      const _ = p.current;
      if (!_) return -1;
      const b = f.current, I = b.getBoundingClientRect(), E = Math.floor((C.clientX - I.left - _.padL) / _.slot);
      return E >= 0 && E < _.bars.length ? E : -1;
    }
    function h(C) {
      const _ = c(C);
      if (_ !== m.current && (m.current = _, v()), _ < 0) {
        w.style.display = "none";
        return;
      }
      const b = p.current.bars[_], I = b.v, E = I >= 0 ? "#ef4444" : "#22c55e";
      w.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + b.name + '</span><span style="color:' + a.muted + ';font-size:10px">' + b.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + E + '">' + Bc(I) + (b.pct != null && !isNaN(b.pct) ? '<span style="color:' + a.muted + '"> · 涨跌幅 </span><span style="color:' + (b.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (b.pct >= 0 ? "+" : "") + b.pct.toFixed(2) + "%</span>" : "") + "</div>" + (b.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + a.muted + '">主力净流入占比 </span><span style="color:' + E + '">' + b.ratio.toFixed(2) + "%</span></div>" : ""), w.style.display = "block";
      const P = f.current, F = P.getBoundingClientRect(), ue = w.offsetWidth, H = w.offsetHeight;
      let N = C.clientX - F.left + 12, ne = C.clientY - F.top - H - 8;
      N + ue > F.width - 6 && (N = C.clientX - F.left - ue - 12), N < 4 && (N = 4), ne < 4 && (ne = C.clientY - F.top + 16), ne + H > F.height - 2 && (ne = F.height - H - 2), ne < 2 && (ne = 2), w.style.left = N + "px", w.style.top = ne + "px";
    }
    function y() {
      m.current !== -1 && (m.current = -1, v()), w.style.display = "none";
    }
    function S() {
      const C = p.current;
      C && m.current >= 0 && x.current(C.bars[m.current]);
    }
    v(), g.addEventListener("mousemove", h), g.addEventListener("mouseleave", y), g.addEventListener("click", S);
    const k = new ResizeObserver(v);
    return u.current && k.observe(u.current), () => {
      g.removeEventListener("mousemove", h), g.removeEventListener("mouseleave", y), g.removeEventListener("click", S), k.disconnect();
    };
  }, [r, l, o, a]), /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minHeight: 0, display: "flex", flexDirection: "column", background: U.card, border: "1px solid " + U.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + U.borderSoft }, children: [
      /* @__PURE__ */ D.jsx("span", { title: "红=净流入 绿=净流出", style: { width: 14, height: 8, borderRadius: 2, flex: "none", background: "linear-gradient(90deg,#ef4444 50%,#22c55e 50%)" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11.5, fontWeight: 600 }, children: t }),
      /* @__PURE__ */ D.jsx("span", { style: { marginLeft: "auto", fontSize: 10, color: U.muted }, children: n })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { ref: u, style: { position: "relative", flex: "1 1 auto", minHeight: 0 }, children: [
      /* @__PURE__ */ D.jsx("canvas", { ref: f, style: { display: "block", width: "100%", height: "100%", cursor: "pointer" } }),
      /* @__PURE__ */ D.jsx("div", { ref: d, style: {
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
function Zg() {
  const [e, t] = X.useState(() => {
    try {
      const T = localStorage.getItem("moneyflow.curveKind");
      if (T === "industry" || T === "concept") return T;
    } catch {
    }
    return "industry";
  }), [n, r] = X.useState(() => {
    try {
      const T = localStorage.getItem("moneyflow.rankKind");
      if (T === "stock" || T === "industry" || T === "concept") return T;
    } catch {
    }
    return "stock";
  }), [l, o] = X.useState([]), [i, a] = X.useState({}), [s, u] = X.useState(0), [f, d] = X.useState(""), [p, m] = X.useState(() => {
    try {
      const T = JSON.parse(sessionStorage.getItem("moneyflow.boardMap") || "null");
      if (T && T.date === cs() && T.industry) return { industry: T.industry, concepts: T.concepts };
    } catch {
    }
    return null;
  }), [x, g] = X.useState({ stock: null, industry: null, concept: null }), [w, v] = X.useState("local"), [c, h] = X.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.sel") || "{}") || {};
    } catch {
      return {};
    }
  });
  X.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.sel", JSON.stringify(c));
    } catch {
    }
  }, [c]);
  const [y, S] = X.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}") || {};
    } catch {
      return {};
    }
  });
  X.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.curveHide", JSON.stringify(y));
    } catch {
    }
  }, [y]);
  const [k, C] = X.useState(""), [_, b] = X.useState(!1), [I, E] = X.useState(!1), P = X.useRef({}), F = X.useRef(0), ue = X.useRef(!1), H = X.useRef({ industry: null, concept: null }), N = X.useRef(null), [ne, L] = X.useState(null), [M, R] = X.useState(null), [B, W] = X.useState(() => {
    try {
      const T = localStorage.getItem("moneyflow.theme");
      if (T === "dark" || T === "light") return T;
    } catch {
    }
    return "host";
  }), fe = X.useRef(0);
  function Q(T) {
    P.current[T] || (P.current[T] = od[F.current++ % od.length]);
  }
  function Y(T) {
    o(T.samples), a(T.names), u(T.count), d(T.date), E(T.trading);
  }
  async function re(T, A = !1) {
    if (A) {
      const le = H.current[T];
      if (le) {
        Y(le);
        return;
      }
    }
    const j = await el("/api/curve?kind=" + T), G = {
      samples: j.samples || [],
      names: j.names || {},
      count: j.count || 0,
      date: String(j.date || ""),
      trading: !!j.trading
    };
    H.current[T] = G, Y(G);
  }
  const $ = X.useRef(!1), se = X.useRef({ industry: null, concept: null }), Ne = X.useRef({});
  async function Ce(T, A) {
    const j = l.length ? l[l.length - 1] : null, G = A.filter((le) => !(j && j.data[le] != null) && !Ne.current[le]);
    if (G.length) {
      G.forEach((le) => {
        Ne.current[le] = !0;
      });
      try {
        const ze = (await Promise.all(G.map(async (ae) => {
          const oe = await el("/em/fflow?secid=90." + ae + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: ae, rows: oe && oe.rows || [] };
        }))).filter((ae) => ae.rows.length);
        if (!ze.length) return;
        o((ae) => {
          const oe = {};
          ae.forEach((Mt) => {
            oe[Mt.t] = { ...Mt.data };
          });
          const Yt = sd();
          return ze.forEach(({ code: Mt, rows: Zr }) => {
            Zr.forEach((Gn) => {
              const Tn = String(Gn.date || "");
              if (!Tn.startsWith(Yt)) return;
              const ln = Math.floor(new Date(Tn.replace(" ", "T")).getTime() / 1e3);
              oe[ln] || (oe[ln] = {}), oe[ln][Mt] = Number(Gn.main) || 0;
            });
          }), Object.keys(oe).map(Number).sort((Mt, Zr) => Mt - Zr).map((Mt) => ({ t: Mt, data: oe[Mt] }));
        });
      } catch {
      }
    }
  }
  async function ve(T) {
    if ($.current) return;
    const A = [.../* @__PURE__ */ new Set([
      ...Object.keys(c).filter((le) => le.startsWith("BK")),
      ...Dt,
      ...Ct
    ])];
    if (!A.length) return;
    const j = A.slice().sort().join(","), G = se.current[T];
    if (G && G.boards === j) {
      Y(G.snap);
      return;
    }
    $.current = !0;
    try {
      const ze = (await Promise.all(A.map(async (Ye) => {
        const Xn = await el("/em/fflow?secid=90." + Ye + "&klt=5&lmt=200", 15e3).catch(() => null);
        return { code: Ye, rows: Xn && Xn.rows || [] };
      }))).filter((Ye) => Ye.rows.length);
      if (!ze.length) return;
      const ae = String(ze[0].rows[ze[0].rows.length - 1].date).slice(0, 10), oe = {};
      ze.forEach(({ code: Ye, rows: Xn }) => {
        Xn.forEach((Rc) => {
          const Ac = String(Rc.date || "");
          if (!Ac.startsWith(ae)) return;
          const za = Math.floor(new Date(Ac.replace(" ", "T")).getTime() / 1e3);
          oe[za] || (oe[za] = {}), oe[za][Ye] = Number(Rc.main) || 0;
        });
      });
      const Yt = Object.keys(oe).map(Number).sort((Ye, Xn) => Ye - Xn);
      if (!Yt.length) return;
      const Mt = Yt.filter((Ye) => ze.every(({ code: Xn }) => oe[Ye][Xn] != null)), Gn = (Mt.length >= 2 ? Mt : Yt).map((Ye) => ({ t: Ye, data: oe[Ye] })), Tn = {}, ln = x[T];
      (ln ? [...ln.rowsIn, ...ln.rowsOut] : []).forEach((Ye) => {
        Ye.name && (Tn[Ye.code] = Ye.name);
      });
      const Rl = {
        samples: Gn,
        names: Tn,
        count: Gn.length,
        date: ae.replace(/-/g, ""),
        trading: !1
      };
      se.current[T] = { boards: j, snap: Rl }, Y(Rl);
    } finally {
      $.current = !1;
    }
  }
  async function q() {
    if (!p)
      try {
        const T = await el("/api/board-map", 3e4);
        if (T && T.date && T.industry && Object.keys(T.industry).length) {
          const A = { industry: T.industry, concepts: T.concepts || {} };
          m(A);
          try {
            sessionStorage.setItem("moneyflow.boardMap", JSON.stringify({ date: cs(), ...A }));
          } catch {
          }
        }
      } catch {
      }
  }
  async function K() {
    const T = ["stock", "industry", "concept"], A = (j, G) => {
      const le = {};
      T.forEach((ze, ae) => {
        const oe = j[ae * 2], Yt = j[ae * 2 + 1];
        le[ze] = {
          total: oe.total,
          ts: oe.ts,
          metric: G ? G(ae) : String(oe.metric || "f62"),
          rowsIn: oe.rows || [],
          rowsOut: Yt.rows || []
        };
      }), g(le);
    };
    try {
      const j = await Promise.all(T.flatMap((G) => [
        el("/api/rank?kind=" + G + "&po=1"),
        el("/api/rank?kind=" + G + "&po=0")
      ]));
      return A(j), E(!!j[0].trading), v("local"), "local";
    } catch {
      let G = await Promise.all(T.flatMap((le) => [gi(le, "1"), gi(le, "0")]));
      return G.every((le) => !(le.rows || []).some((ze) => ze.main != null)) && G.some((le) => (le.rows || []).some((ze) => ze.main5 != null)) ? (G = await Promise.all(T.flatMap((le) => [gi(le, "1", "f164"), gi(le, "0", "f164")])), A(G, () => "f164")) : A(G, () => "f62"), E(!1), v("jsonp"), "jsonp";
    }
  }
  const J = X.useRef(!1);
  async function ge(T = e) {
    if (!J.current) {
      J.current = !0, b(!0);
      try {
        await Promise.all([
          re(T),
          K().catch(() => {
          })
        ]), p || await q();
        const A = H.current[T];
        (!A || A.count === 0) && await ve(T).catch(() => {
        });
        {
          const j = x[T], G = [];
          j && (j.rowsIn.slice(0, 10).forEach((le) => {
            le.main != null && G.push(le.code);
          }), j.rowsOut.slice(0, 10).forEach((le) => {
            le.main != null && G.push(le.code);
          })), Object.keys(c).forEach((le) => {
            G.includes(le) || G.push(le);
          }), G.length && await Ce(T, G);
        }
        C(""), fe.current = 0;
      } catch (A) {
        fe.current = Date.now(), C(String((A == null ? void 0 : A.message) || A) + " — 请启动 moneyflow_service.py (双击 启动资金流服务.bat)");
      } finally {
        J.current = !1, b(!1);
      }
    }
  }
  X.useEffect(() => {
    ge(e);
  }, []), X.useEffect(() => {
    if (ue.current) return;
    const T = x[e];
    if (!T) return;
    const A = [...T.rowsIn.slice(0, 5), ...T.rowsOut.slice(0, 5)].map((G) => G.code);
    if (!A.length) return;
    A.forEach(Q);
    const j = {};
    A.forEach((G) => {
      j[G] = !0;
    }), ue.current = !0, h(j);
  }, [x, e]);
  const we = X.useRef(() => {
  });
  we.current = () => {
    if (!Wg(N.current)) return;
    if (id()) {
      ge();
      return;
    }
    const T = !x.stock || !x.industry || !x.concept;
    (k || T) && Date.now() - fe.current > 12e4 && ge();
  }, X.useEffect(() => {
    const T = setInterval(() => we.current(), 3e4), A = () => {
      document.hidden || we.current();
    };
    return document.addEventListener("visibilitychange", A), () => {
      clearInterval(T), document.removeEventListener("visibilitychange", A);
    };
  }, []);
  const Le = ne ?? !0, V = X.useMemo(() => B === "host" && M ? M : Le ? m0 : v0, [B, M, Le]);
  function ee() {
    let T = !0;
    try {
      const j = document.documentElement;
      j.classList.contains("dark") || document.body && document.body.classList.contains("dark") || /dark/i.test(getComputedStyle(j).colorScheme || "") ? T = !0 : T = !1;
    } catch {
    }
    let A = null;
    try {
      const j = N.current;
      if (j) {
        const G = getComputedStyle(j).getPropertyValue("--tf-bg").trim();
        if (G) {
          const le = Kg(G);
          le != null && le < 0.5 === T && (A = Hg(T, j));
        }
      }
    } catch {
    }
    return { night: T, pal: A };
  }
  X.useEffect(() => {
    if (B === "host") {
      const T = ee();
      R(T.pal), L(T.night);
    } else
      R(null), L(B === "dark");
  }, [B]), X.useEffect(() => {
    if (B !== "host") return;
    let T;
    const A = new MutationObserver(() => {
      window.clearTimeout(T), T = window.setTimeout(() => {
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
      window.clearTimeout(T), A.disconnect();
    };
  }, [B]);
  function Ae() {
    const T = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", Ro);
    if (T != null)
      try {
        const A = T.trim().replace(/\/+$/, "");
        A ? localStorage.setItem("moneyflow.api", A) : localStorage.removeItem("moneyflow.api"), location.reload();
      } catch {
      }
  }
  function Oe() {
    const T = B === "host" ? "dark" : B === "dark" ? "light" : "host";
    W(T);
    try {
      localStorage.setItem("moneyflow.theme", T);
    } catch {
    }
    if (T === "host") {
      const A = ee();
      R(A.pal), L(A.night);
    } else
      R(null), L(T === "dark");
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
  async function Qe(T) {
    t(T);
    try {
      localStorage.setItem("moneyflow.curveKind", T);
    } catch {
    }
    P.current = {}, F.current = 0, ue.current = !1;
    const A = H.current[T];
    A ? (Y(A), A.count || await ve(T).catch(() => {
    }), id() && re(T).catch(() => {
    })) : ge(T);
  }
  function Ue(T) {
    r(T);
    try {
      localStorage.setItem("moneyflow.rankKind", T);
    } catch {
    }
    x[T] || ge();
  }
  function ke(T) {
    if (c[T]) {
      st(T);
      return;
    }
    S((A) => {
      const j = { ...A, [T]: !0 };
      try {
        localStorage.setItem("moneyflow.curveHide", JSON.stringify(j));
      } catch {
      }
      return j;
    });
  }
  function st(T) {
    h((A) => {
      const j = { ...A };
      if (j[T]) delete j[T];
      else {
        if (Object.keys(j).length >= jg) return A;
        j[T] = !0, Q(T);
      }
      try {
        const G = JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}");
        G[T] && (delete G[T], localStorage.setItem("moneyflow.curveHide", JSON.stringify(G)));
      } catch {
      }
      return j;
    });
  }
  const He = (T) => ({
    background: T ? U.accent : "transparent",
    color: T ? "#fff" : U.muted,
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
  }, _e = Object.keys(c), Dt = [], Ct = [], Ze = x[e];
  Ze && (Ze.rowsIn.slice(0, 10).forEach((T) => {
    T.main != null && Dt.push(T.code);
  }), Ze.rowsOut.slice(0, 10).forEach((T) => {
    T.main != null && Ct.push(T.code);
  }));
  const vt = [];
  [...Dt, ...Ct, ..._e].forEach((T) => {
    !y[T] && !vt.includes(T) && vt.push(T);
  }), vt.forEach((T) => Q(T));
  const de = x[n];
  function gt(T, A) {
    const j = x[T];
    if (!j) return [];
    const G = j.metric === "f164", le = (ae) => G ? ae.main5 : ae.main, ze = (ae) => ae.slice(0, A).map((oe) => ({ code: oe.code, name: oe.name, v: le(oe), ratio: oe.ratio, pct: oe.pct })).filter((oe) => oe.v != null && !isNaN(oe.v));
    return [...ze(j.rowsIn), ...ze(j.rowsOut)];
  }
  const Qt = (T, A) => {
    var j;
    return "净流入/净流出 前" + A + (((j = x[T]) == null ? void 0 : j.metric) === "f164" ? " · 5日" : "");
  }, ie = (T) => (A) => us({ code: A.code, name: A.name }, T), Se = k ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : de ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: U.chip, bc: U.border, fg: U.muted }, ut = { stock: "个股", industry: "行业", concept: "概念" }[n], _t = (de == null ? void 0 : de.metric) === "f164", rn = w === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", Yn = k || (de ? _ ? "刷新中…" : `${ut} ${de.total} 个 · 曲线${f && f !== sd() ? `(${f.slice(4, 6)}-${f.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (_t ? " · 今日未生成(按5日主力)" : "") + rn : "初始化…");
  return /* @__PURE__ */ D.jsxs("div", { ref: N, style: { ...je, height: "100vh", display: "flex", flexDirection: "column", background: U.bg, color: U.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: U.card, borderBottom: "1px solid " + U.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ D.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: U.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ D.jsx("span", { title: Yn, style: {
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
      }, children: Yn }),
      de && !k && /* @__PURE__ */ D.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: U.text, flex: "none" }, children: [
        "数据日 ",
        cs(),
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
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + U.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["industry", "concept"].map((T) => /* @__PURE__ */ D.jsx("button", { style: He(e === T), onClick: () => Qe(T), children: T === "industry" ? "行业" : "概念" }, T)) }),
      /* @__PURE__ */ D.jsx("span", { style: { width: 1, height: 18, background: U.border, flex: "none" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11, color: U.muted, flex: "none" }, children: "排行" }),
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + U.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["stock", "industry", "concept"].map((T) => /* @__PURE__ */ D.jsx("button", { style: He(n === T), onClick: () => Ue(T), children: T === "stock" ? "个股" : T === "industry" ? "行业" : "概念" }, T)) }),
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
        Xg,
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
          fs,
          {
            title: "行业资金流",
            note: Qt("industry", 5),
            bars: gt("industry", 5),
            sel: c,
            selColors: P.current,
            onOpen: ie("industry"),
            pal: V,
            night: Le
          }
        ),
        /* @__PURE__ */ D.jsx(
          fs,
          {
            title: "概念资金流",
            note: Qt("concept", 5),
            bars: gt("concept", 5),
            sel: c,
            selColors: P.current,
            onOpen: ie("concept"),
            pal: V,
            night: Le
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ D.jsx(
      fs,
      {
        title: "个股资金流",
        note: Qt("stock", 15),
        bars: gt("stock", 15),
        sel: c,
        selColors: P.current,
        onOpen: ie("stock"),
        pal: V,
        night: Le
      }
    ) }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: de ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
      /* @__PURE__ */ D.jsx(
        fd,
        {
          title: "净流入榜",
          rows: de.rowsIn,
          metric: de.metric,
          kind: n,
          sel: c,
          colors: P.current,
          onToggle: st,
          boardMap: p,
          onOpen: (T) => us(T, n)
        }
      ),
      /* @__PURE__ */ D.jsx(
        fd,
        {
          title: "净流出榜",
          rows: de.rowsOut,
          metric: de.metric,
          kind: n,
          sel: c,
          colors: P.current,
          onToggle: st,
          boardMap: p,
          onOpen: (T) => us(T, n)
        }
      )
    ] }) : /* @__PURE__ */ D.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + U.borderSoft, borderRadius: 10, background: U.card, color: U.muted, fontSize: 13 }, children: k ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", textAlign: "center", color: U.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ D.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Ae, children: Ro }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const qg = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = Ch(e);
        return Rg(e), t.render(/* @__PURE__ */ D.jsx(Zg, {})), () => {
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
  qg as default
};
