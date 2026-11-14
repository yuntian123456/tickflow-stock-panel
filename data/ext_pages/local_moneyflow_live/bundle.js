var hd = { exports: {} }, fa = {}, md = { exports: {} }, ue = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jo = Symbol.for("react.element"), w0 = Symbol.for("react.portal"), k0 = Symbol.for("react.fragment"), S0 = Symbol.for("react.strict_mode"), E0 = Symbol.for("react.profiler"), T0 = Symbol.for("react.provider"), C0 = Symbol.for("react.context"), _0 = Symbol.for("react.forward_ref"), M0 = Symbol.for("react.suspense"), I0 = Symbol.for("react.memo"), P0 = Symbol.for("react.lazy"), jc = Symbol.iterator;
function F0(e) {
  return e === null || typeof e != "object" ? null : (e = jc && e[jc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var vd = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, gd = Object.assign, yd = {};
function Ll(e, t, n) {
  this.props = e, this.context = t, this.refs = yd, this.updater = n || vd;
}
Ll.prototype.isReactComponent = {};
Ll.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Ll.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function xd() {
}
xd.prototype = Ll.prototype;
function xu(e, t, n) {
  this.props = e, this.context = t, this.refs = yd, this.updater = n || vd;
}
var wu = xu.prototype = new xd();
wu.constructor = xu;
gd(wu, Ll.prototype);
wu.isPureReactComponent = !0;
var Hc = Array.isArray, wd = Object.prototype.hasOwnProperty, ku = { current: null }, kd = { key: !0, ref: !0, __self: !0, __source: !0 };
function Sd(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) wd.call(t, r) && !kd.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var s = Array(a), u = 0; u < a; u++) s[u] = arguments[u + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in a = e.defaultProps, a) l[r] === void 0 && (l[r] = a[r]);
  return { $$typeof: jo, type: e, key: o, ref: i, props: l, _owner: ku.current };
}
function b0(e, t) {
  return { $$typeof: jo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Su(e) {
  return typeof e == "object" && e !== null && e.$$typeof === jo;
}
function N0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Kc = /\/+/g;
function Ba(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? N0("" + e.key) : t.toString(36);
}
function xi(e, t, n, r, l) {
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
        case jo:
        case w0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Ba(i, 0) : r, Hc(l) ? (n = "", e != null && (n = e.replace(Kc, "$&/") + "/"), xi(l, t, n, "", function(u) {
    return u;
  })) : l != null && (Su(l) && (l = b0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Kc, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Hc(e)) for (var a = 0; a < e.length; a++) {
    o = e[a];
    var s = r + Ba(o, a);
    i += xi(o, t, n, s, l);
  }
  else if (s = F0(e), typeof s == "function") for (e = s.call(e), a = 0; !(o = e.next()).done; ) o = o.value, s = r + Ba(o, a++), i += xi(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Zo(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return xi(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function L0(e) {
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
var Et = { current: null }, wi = { transition: null }, z0 = { ReactCurrentDispatcher: Et, ReactCurrentBatchConfig: wi, ReactCurrentOwner: ku };
function Ed() {
  throw Error("act(...) is not supported in production builds of React.");
}
ue.Children = { map: Zo, forEach: function(e, t, n) {
  Zo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Zo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Zo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Su(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
ue.Component = Ll;
ue.Fragment = k0;
ue.Profiler = E0;
ue.PureComponent = xu;
ue.StrictMode = S0;
ue.Suspense = M0;
ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = z0;
ue.act = Ed;
ue.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = gd({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = ku.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
    for (s in t) wd.call(t, s) && !kd.hasOwnProperty(s) && (r[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    a = Array(s);
    for (var u = 0; u < s; u++) a[u] = arguments[u + 2];
    r.children = a;
  }
  return { $$typeof: jo, type: e.type, key: l, ref: o, props: r, _owner: i };
};
ue.createContext = function(e) {
  return e = { $$typeof: C0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: T0, _context: e }, e.Consumer = e;
};
ue.createElement = Sd;
ue.createFactory = function(e) {
  var t = Sd.bind(null, e);
  return t.type = e, t;
};
ue.createRef = function() {
  return { current: null };
};
ue.forwardRef = function(e) {
  return { $$typeof: _0, render: e };
};
ue.isValidElement = Su;
ue.lazy = function(e) {
  return { $$typeof: P0, _payload: { _status: -1, _result: e }, _init: L0 };
};
ue.memo = function(e, t) {
  return { $$typeof: I0, type: e, compare: t === void 0 ? null : t };
};
ue.startTransition = function(e) {
  var t = wi.transition;
  wi.transition = {};
  try {
    e();
  } finally {
    wi.transition = t;
  }
};
ue.unstable_act = Ed;
ue.useCallback = function(e, t) {
  return Et.current.useCallback(e, t);
};
ue.useContext = function(e) {
  return Et.current.useContext(e);
};
ue.useDebugValue = function() {
};
ue.useDeferredValue = function(e) {
  return Et.current.useDeferredValue(e);
};
ue.useEffect = function(e, t) {
  return Et.current.useEffect(e, t);
};
ue.useId = function() {
  return Et.current.useId();
};
ue.useImperativeHandle = function(e, t, n) {
  return Et.current.useImperativeHandle(e, t, n);
};
ue.useInsertionEffect = function(e, t) {
  return Et.current.useInsertionEffect(e, t);
};
ue.useLayoutEffect = function(e, t) {
  return Et.current.useLayoutEffect(e, t);
};
ue.useMemo = function(e, t) {
  return Et.current.useMemo(e, t);
};
ue.useReducer = function(e, t, n) {
  return Et.current.useReducer(e, t, n);
};
ue.useRef = function(e) {
  return Et.current.useRef(e);
};
ue.useState = function(e) {
  return Et.current.useState(e);
};
ue.useSyncExternalStore = function(e, t, n) {
  return Et.current.useSyncExternalStore(e, t, n);
};
ue.useTransition = function() {
  return Et.current.useTransition();
};
ue.version = "18.3.1";
md.exports = ue;
var G = md.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var D0 = G, B0 = Symbol.for("react.element"), R0 = Symbol.for("react.fragment"), A0 = Object.prototype.hasOwnProperty, O0 = D0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, j0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function Td(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) A0.call(t, r) && !j0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: B0, type: e, key: o, ref: i, props: l, _owner: O0.current };
}
fa.Fragment = R0;
fa.jsx = Td;
fa.jsxs = Td;
hd.exports = fa;
var D = hd.exports, Cd = { exports: {} }, $t = {}, _d = { exports: {} }, Md = {};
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
      e: for (var B = 0, W = L.length, ce = W >>> 1; B < ce; ) {
        var Q = 2 * (B + 1) - 1, Y = L[Q], oe = Q + 1, $ = L[oe];
        if (0 > l(Y, R)) oe < W && 0 > l($, Y) ? (L[B] = $, L[oe] = R, B = oe) : (L[B] = Y, L[Q] = R, B = Q);
        else if (oe < W && 0 > l($, R)) L[B] = $, L[oe] = R, B = oe;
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
    if (g = !1, h(L), !x) if (n(s) !== null) x = !0, N(E);
    else {
      var M = n(u);
      M !== null && ne(y, M.startTime - L);
    }
  }
  function E(L, M) {
    x = !1, g && (g = !1, v(_), _ = -1), m = !0;
    var R = p;
    try {
      for (h(M), d = n(s); d !== null && (!(d.expirationTime > M) || L && !S()); ) {
        var B = d.callback;
        if (typeof B == "function") {
          d.callback = null, p = d.priorityLevel;
          var W = B(d.expirationTime <= M);
          M = e.unstable_now(), typeof W == "function" ? d.callback = W : d === n(s) && r(s), h(M);
        } else r(s);
        d = n(s);
      }
      if (d !== null) var ce = !0;
      else {
        var Q = n(u);
        Q !== null && ne(y, Q.startTime - M), ce = !1;
      }
      return ce;
    } finally {
      d = null, p = R, m = !1;
    }
  }
  var k = !1, T = null, _ = -1, b = 5, I = -1;
  function S() {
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
        M ? F() : (k = !1, T = null);
      }
    } else k = !1;
  }
  var F;
  if (typeof c == "function") F = function() {
    c(P);
  };
  else if (typeof MessageChannel < "u") {
    var se = new MessageChannel(), H = se.port2;
    se.port1.onmessage = P, F = function() {
      H.postMessage(null);
    };
  } else F = function() {
    w(P, 0);
  };
  function N(L) {
    T = L, k || (k = !0, F());
  }
  function ne(L, M) {
    _ = w(function() {
      L(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
    L.callback = null;
  }, e.unstable_continueExecution = function() {
    x || m || (x = !0, N(E));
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
    return W = R + W, L = { id: f++, callback: M, priorityLevel: L, startTime: R, expirationTime: W, sortIndex: -1 }, R > B ? (L.sortIndex = R, t(u, L), n(s) === null && L === n(u) && (g ? (v(_), _ = -1) : g = !0, ne(y, R - B))) : (L.sortIndex = W, t(s, L), x || m || (x = !0, N(E))), L;
  }, e.unstable_shouldYield = S, e.unstable_wrapCallback = function(L) {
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
})(Md);
_d.exports = Md;
var H0 = _d.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var K0 = G, Ut = H0;
function z(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Id = /* @__PURE__ */ new Set(), mo = {};
function Yr(e, t) {
  Cl(e, t), Cl(e + "Capture", t);
}
function Cl(e, t) {
  for (mo[e] = t, e = 0; e < t.length; e++) Id.add(t[e]);
}
var Hn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ps = Object.prototype.hasOwnProperty, W0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Wc = {}, Uc = {};
function U0(e) {
  return ps.call(Uc, e) ? !0 : ps.call(Wc, e) ? !1 : W0.test(e) ? Uc[e] = !0 : (Wc[e] = !0, !1);
}
function $0(e, t, n, r) {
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
function V0(e, t, n, r) {
  if (t === null || typeof t > "u" || $0(e, t, n, r)) return !0;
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
var ut = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ut[e] = new Tt(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ut[t] = new Tt(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ut[e] = new Tt(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ut[e] = new Tt(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ut[e] = new Tt(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ut[e] = new Tt(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ut[e] = new Tt(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ut[e] = new Tt(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ut[e] = new Tt(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Eu = /[\-:]([a-z])/g;
function Tu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Eu,
    Tu
  );
  ut[t] = new Tt(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Eu, Tu);
  ut[t] = new Tt(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Eu, Tu);
  ut[t] = new Tt(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ut[e] = new Tt(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ut.xlinkHref = new Tt("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ut[e] = new Tt(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Cu(e, t, n, r) {
  var l = ut.hasOwnProperty(t) ? ut[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (V0(t, n, l, r) && (n = null), r || l === null ? U0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Vn = K0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, qo = Symbol.for("react.element"), ll = Symbol.for("react.portal"), ol = Symbol.for("react.fragment"), _u = Symbol.for("react.strict_mode"), hs = Symbol.for("react.profiler"), Pd = Symbol.for("react.provider"), Fd = Symbol.for("react.context"), Mu = Symbol.for("react.forward_ref"), ms = Symbol.for("react.suspense"), vs = Symbol.for("react.suspense_list"), Iu = Symbol.for("react.memo"), er = Symbol.for("react.lazy"), bd = Symbol.for("react.offscreen"), $c = Symbol.iterator;
function jl(e) {
  return e === null || typeof e != "object" ? null : (e = $c && e[$c] || e["@@iterator"], typeof e == "function" ? e : null);
}
var je = Object.assign, Ra;
function Jl(e) {
  if (Ra === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Ra = t && t[1] || "";
  }
  return `
` + Ra + e;
}
var Aa = !1;
function Oa(e, t) {
  if (!e || Aa) return "";
  Aa = !0;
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
    Aa = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Jl(e) : "";
}
function Q0(e) {
  switch (e.tag) {
    case 5:
      return Jl(e.type);
    case 16:
      return Jl("Lazy");
    case 13:
      return Jl("Suspense");
    case 19:
      return Jl("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Oa(e.type, !1), e;
    case 11:
      return e = Oa(e.type.render, !1), e;
    case 1:
      return e = Oa(e.type, !0), e;
    default:
      return "";
  }
}
function gs(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case ol:
      return "Fragment";
    case ll:
      return "Portal";
    case hs:
      return "Profiler";
    case _u:
      return "StrictMode";
    case ms:
      return "Suspense";
    case vs:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Fd:
      return (e.displayName || "Context") + ".Consumer";
    case Pd:
      return (e._context.displayName || "Context") + ".Provider";
    case Mu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Iu:
      return t = e.displayName || null, t !== null ? t : gs(e.type) || "Memo";
    case er:
      t = e._payload, e = e._init;
      try {
        return gs(e(t));
      } catch {
      }
  }
  return null;
}
function Y0(e) {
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
      return gs(t);
    case 8:
      return t === _u ? "StrictMode" : "Mode";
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
function Nd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function G0(e) {
  var t = Nd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function ei(e) {
  e._valueTracker || (e._valueTracker = G0(e));
}
function Ld(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Nd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Ri(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ys(e, t) {
  var n = t.checked;
  return je({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Vc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = vr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function zd(e, t) {
  t = t.checked, t != null && Cu(e, "checked", t, !1);
}
function xs(e, t) {
  zd(e, t);
  var n = vr(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? ws(e, t.type, n) : t.hasOwnProperty("defaultValue") && ws(e, t.type, vr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Qc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function ws(e, t, n) {
  (t !== "number" || Ri(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Zl = Array.isArray;
function gl(e, t, n, r) {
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
function ks(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(z(91));
  return je({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Yc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(z(92));
      if (Zl(n)) {
        if (1 < n.length) throw Error(z(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: vr(n) };
}
function Dd(e, t) {
  var n = vr(t.value), r = vr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Gc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Bd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Ss(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Bd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var ti, Rd = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (ti = ti || document.createElement("div"), ti.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ti.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function vo(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var no = {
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
}, X0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(no).forEach(function(e) {
  X0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), no[t] = no[e];
  });
});
function Ad(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || no.hasOwnProperty(e) && no[e] ? ("" + t).trim() : t + "px";
}
function Od(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Ad(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var J0 = je({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Es(e, t) {
  if (t) {
    if (J0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(z(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(z(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(z(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(z(62));
  }
}
function Ts(e, t) {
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
var Cs = null;
function Pu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var _s = null, yl = null, xl = null;
function Xc(e) {
  if (e = Wo(e)) {
    if (typeof _s != "function") throw Error(z(280));
    var t = e.stateNode;
    t && (t = va(t), _s(e.stateNode, e.type, t));
  }
}
function jd(e) {
  yl ? xl ? xl.push(e) : xl = [e] : yl = e;
}
function Hd() {
  if (yl) {
    var e = yl, t = xl;
    if (xl = yl = null, Xc(e), t) for (e = 0; e < t.length; e++) Xc(t[e]);
  }
}
function Kd(e, t) {
  return e(t);
}
function Wd() {
}
var ja = !1;
function Ud(e, t, n) {
  if (ja) return e(t, n);
  ja = !0;
  try {
    return Kd(e, t, n);
  } finally {
    ja = !1, (yl !== null || xl !== null) && (Wd(), Hd());
  }
}
function go(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = va(n);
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
var Ms = !1;
if (Hn) try {
  var Hl = {};
  Object.defineProperty(Hl, "passive", { get: function() {
    Ms = !0;
  } }), window.addEventListener("test", Hl, Hl), window.removeEventListener("test", Hl, Hl);
} catch {
  Ms = !1;
}
function Z0(e, t, n, r, l, o, i, a, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (f) {
    this.onError(f);
  }
}
var ro = !1, Ai = null, Oi = !1, Is = null, q0 = { onError: function(e) {
  ro = !0, Ai = e;
} };
function em(e, t, n, r, l, o, i, a, s) {
  ro = !1, Ai = null, Z0.apply(q0, arguments);
}
function tm(e, t, n, r, l, o, i, a, s) {
  if (em.apply(this, arguments), ro) {
    if (ro) {
      var u = Ai;
      ro = !1, Ai = null;
    } else throw Error(z(198));
    Oi || (Oi = !0, Is = u);
  }
}
function Gr(e) {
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
function $d(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Jc(e) {
  if (Gr(e) !== e) throw Error(z(188));
}
function nm(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Gr(e), t === null) throw Error(z(188));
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
        if (o === n) return Jc(l), e;
        if (o === r) return Jc(l), t;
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
function Vd(e) {
  return e = nm(e), e !== null ? Qd(e) : null;
}
function Qd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Qd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Yd = Ut.unstable_scheduleCallback, Zc = Ut.unstable_cancelCallback, rm = Ut.unstable_shouldYield, lm = Ut.unstable_requestPaint, Ve = Ut.unstable_now, om = Ut.unstable_getCurrentPriorityLevel, Fu = Ut.unstable_ImmediatePriority, Gd = Ut.unstable_UserBlockingPriority, ji = Ut.unstable_NormalPriority, im = Ut.unstable_LowPriority, Xd = Ut.unstable_IdlePriority, da = null, Sn = null;
function am(e) {
  if (Sn && typeof Sn.onCommitFiberRoot == "function") try {
    Sn.onCommitFiberRoot(da, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var cn = Math.clz32 ? Math.clz32 : cm, sm = Math.log, um = Math.LN2;
function cm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (sm(e) / um | 0) | 0;
}
var ni = 64, ri = 4194304;
function ql(e) {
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
function Hi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var a = i & ~l;
    a !== 0 ? r = ql(a) : (o &= i, o !== 0 && (r = ql(o)));
  } else i = n & ~l, i !== 0 ? r = ql(i) : o !== 0 && (r = ql(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - cn(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function fm(e, t) {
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
function dm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - cn(o), a = 1 << i, s = l[i];
    s === -1 ? (!(a & n) || a & r) && (l[i] = fm(a, t)) : s <= t && (e.expiredLanes |= a), o &= ~a;
  }
}
function Ps(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Jd() {
  var e = ni;
  return ni <<= 1, !(ni & 4194240) && (ni = 64), e;
}
function Ha(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ho(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - cn(t), e[t] = n;
}
function pm(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - cn(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function bu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - cn(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var ye = 0;
function Zd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var qd, Nu, ep, tp, np, Fs = !1, li = [], sr = null, ur = null, cr = null, yo = /* @__PURE__ */ new Map(), xo = /* @__PURE__ */ new Map(), rr = [], hm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function qc(e, t) {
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
      yo.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      xo.delete(t.pointerId);
  }
}
function Kl(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Wo(t), t !== null && Nu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function mm(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return sr = Kl(sr, e, t, n, r, l), !0;
    case "dragenter":
      return ur = Kl(ur, e, t, n, r, l), !0;
    case "mouseover":
      return cr = Kl(cr, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return yo.set(o, Kl(yo.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, xo.set(o, Kl(xo.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function rp(e) {
  var t = Lr(e.target);
  if (t !== null) {
    var n = Gr(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = $d(n), t !== null) {
          e.blockedOn = t, np(e.priority, function() {
            ep(n);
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
function ki(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = bs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Cs = r, n.target.dispatchEvent(r), Cs = null;
    } else return t = Wo(n), t !== null && Nu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function ef(e, t, n) {
  ki(e) && n.delete(t);
}
function vm() {
  Fs = !1, sr !== null && ki(sr) && (sr = null), ur !== null && ki(ur) && (ur = null), cr !== null && ki(cr) && (cr = null), yo.forEach(ef), xo.forEach(ef);
}
function Wl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Fs || (Fs = !0, Ut.unstable_scheduleCallback(Ut.unstable_NormalPriority, vm)));
}
function wo(e) {
  function t(l) {
    return Wl(l, e);
  }
  if (0 < li.length) {
    Wl(li[0], e);
    for (var n = 1; n < li.length; n++) {
      var r = li[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (sr !== null && Wl(sr, e), ur !== null && Wl(ur, e), cr !== null && Wl(cr, e), yo.forEach(t), xo.forEach(t), n = 0; n < rr.length; n++) r = rr[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < rr.length && (n = rr[0], n.blockedOn === null); ) rp(n), n.blockedOn === null && rr.shift();
}
var wl = Vn.ReactCurrentBatchConfig, Ki = !0;
function gm(e, t, n, r) {
  var l = ye, o = wl.transition;
  wl.transition = null;
  try {
    ye = 1, Lu(e, t, n, r);
  } finally {
    ye = l, wl.transition = o;
  }
}
function ym(e, t, n, r) {
  var l = ye, o = wl.transition;
  wl.transition = null;
  try {
    ye = 4, Lu(e, t, n, r);
  } finally {
    ye = l, wl.transition = o;
  }
}
function Lu(e, t, n, r) {
  if (Ki) {
    var l = bs(e, t, n, r);
    if (l === null) Ja(e, t, r, Wi, n), qc(e, r);
    else if (mm(l, e, t, n, r)) r.stopPropagation();
    else if (qc(e, r), t & 4 && -1 < hm.indexOf(e)) {
      for (; l !== null; ) {
        var o = Wo(l);
        if (o !== null && qd(o), o = bs(e, t, n, r), o === null && Ja(e, t, r, Wi, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Ja(e, t, r, null, n);
  }
}
var Wi = null;
function bs(e, t, n, r) {
  if (Wi = null, e = Pu(r), e = Lr(e), e !== null) if (t = Gr(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = $d(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Wi = e, null;
}
function lp(e) {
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
      switch (om()) {
        case Fu:
          return 1;
        case Gd:
          return 4;
        case ji:
        case im:
          return 16;
        case Xd:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var or = null, zu = null, Si = null;
function op() {
  if (Si) return Si;
  var e, t = zu, n = t.length, r, l = "value" in or ? or.value : or.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return Si = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Ei(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function oi() {
  return !0;
}
function tf() {
  return !1;
}
function Vt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(o) : o[a]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? oi : tf, this.isPropagationStopped = tf, this;
  }
  return je(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = oi);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = oi);
  }, persist: function() {
  }, isPersistent: oi }), t;
}
var zl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Du = Vt(zl), Ko = je({}, zl, { view: 0, detail: 0 }), xm = Vt(Ko), Ka, Wa, Ul, pa = je({}, Ko, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Bu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Ul && (Ul && e.type === "mousemove" ? (Ka = e.screenX - Ul.screenX, Wa = e.screenY - Ul.screenY) : Wa = Ka = 0, Ul = e), Ka);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Wa;
} }), nf = Vt(pa), wm = je({}, pa, { dataTransfer: 0 }), km = Vt(wm), Sm = je({}, Ko, { relatedTarget: 0 }), Ua = Vt(Sm), Em = je({}, zl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Tm = Vt(Em), Cm = je({}, zl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), _m = Vt(Cm), Mm = je({}, zl, { data: 0 }), rf = Vt(Mm), Im = {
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
}, Pm = {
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
}, Fm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function bm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Fm[e]) ? !!t[e] : !1;
}
function Bu() {
  return bm;
}
var Nm = je({}, Ko, { key: function(e) {
  if (e.key) {
    var t = Im[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Ei(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Pm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Bu, charCode: function(e) {
  return e.type === "keypress" ? Ei(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Ei(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Lm = Vt(Nm), zm = je({}, pa, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), lf = Vt(zm), Dm = je({}, Ko, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Bu }), Bm = Vt(Dm), Rm = je({}, zl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Am = Vt(Rm), Om = je({}, pa, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), jm = Vt(Om), Hm = [9, 13, 27, 32], Ru = Hn && "CompositionEvent" in window, lo = null;
Hn && "documentMode" in document && (lo = document.documentMode);
var Km = Hn && "TextEvent" in window && !lo, ip = Hn && (!Ru || lo && 8 < lo && 11 >= lo), of = " ", af = !1;
function ap(e, t) {
  switch (e) {
    case "keyup":
      return Hm.indexOf(t.keyCode) !== -1;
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
function sp(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var il = !1;
function Wm(e, t) {
  switch (e) {
    case "compositionend":
      return sp(t);
    case "keypress":
      return t.which !== 32 ? null : (af = !0, of);
    case "textInput":
      return e = t.data, e === of && af ? null : e;
    default:
      return null;
  }
}
function Um(e, t) {
  if (il) return e === "compositionend" || !Ru && ap(e, t) ? (e = op(), Si = zu = or = null, il = !1, e) : null;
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
      return ip && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var $m = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function sf(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!$m[e.type] : t === "textarea";
}
function up(e, t, n, r) {
  jd(r), t = Ui(t, "onChange"), 0 < t.length && (n = new Du("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var oo = null, ko = null;
function Vm(e) {
  wp(e, 0);
}
function ha(e) {
  var t = ul(e);
  if (Ld(t)) return e;
}
function Qm(e, t) {
  if (e === "change") return t;
}
var cp = !1;
if (Hn) {
  var $a;
  if (Hn) {
    var Va = "oninput" in document;
    if (!Va) {
      var uf = document.createElement("div");
      uf.setAttribute("oninput", "return;"), Va = typeof uf.oninput == "function";
    }
    $a = Va;
  } else $a = !1;
  cp = $a && (!document.documentMode || 9 < document.documentMode);
}
function cf() {
  oo && (oo.detachEvent("onpropertychange", fp), ko = oo = null);
}
function fp(e) {
  if (e.propertyName === "value" && ha(ko)) {
    var t = [];
    up(t, ko, e, Pu(e)), Ud(Vm, t);
  }
}
function Ym(e, t, n) {
  e === "focusin" ? (cf(), oo = t, ko = n, oo.attachEvent("onpropertychange", fp)) : e === "focusout" && cf();
}
function Gm(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return ha(ko);
}
function Xm(e, t) {
  if (e === "click") return ha(t);
}
function Jm(e, t) {
  if (e === "input" || e === "change") return ha(t);
}
function Zm(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var dn = typeof Object.is == "function" ? Object.is : Zm;
function So(e, t) {
  if (dn(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!ps.call(t, l) || !dn(e[l], t[l])) return !1;
  }
  return !0;
}
function ff(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function df(e, t) {
  var n = ff(e);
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
    n = ff(n);
  }
}
function dp(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? dp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function pp() {
  for (var e = window, t = Ri(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Ri(e.document);
  }
  return t;
}
function Au(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function qm(e) {
  var t = pp(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && dp(n.ownerDocument.documentElement, n)) {
    if (r !== null && Au(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = df(n, o);
        var i = df(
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
var ev = Hn && "documentMode" in document && 11 >= document.documentMode, al = null, Ns = null, io = null, Ls = !1;
function pf(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ls || al == null || al !== Ri(r) || (r = al, "selectionStart" in r && Au(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), io && So(io, r) || (io = r, r = Ui(Ns, "onSelect"), 0 < r.length && (t = new Du("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = al)));
}
function ii(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var sl = { animationend: ii("Animation", "AnimationEnd"), animationiteration: ii("Animation", "AnimationIteration"), animationstart: ii("Animation", "AnimationStart"), transitionend: ii("Transition", "TransitionEnd") }, Qa = {}, hp = {};
Hn && (hp = document.createElement("div").style, "AnimationEvent" in window || (delete sl.animationend.animation, delete sl.animationiteration.animation, delete sl.animationstart.animation), "TransitionEvent" in window || delete sl.transitionend.transition);
function ma(e) {
  if (Qa[e]) return Qa[e];
  if (!sl[e]) return e;
  var t = sl[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in hp) return Qa[e] = t[n];
  return e;
}
var mp = ma("animationend"), vp = ma("animationiteration"), gp = ma("animationstart"), yp = ma("transitionend"), xp = /* @__PURE__ */ new Map(), hf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function xr(e, t) {
  xp.set(e, t), Yr(t, [e]);
}
for (var Ya = 0; Ya < hf.length; Ya++) {
  var Ga = hf[Ya], tv = Ga.toLowerCase(), nv = Ga[0].toUpperCase() + Ga.slice(1);
  xr(tv, "on" + nv);
}
xr(mp, "onAnimationEnd");
xr(vp, "onAnimationIteration");
xr(gp, "onAnimationStart");
xr("dblclick", "onDoubleClick");
xr("focusin", "onFocus");
xr("focusout", "onBlur");
xr(yp, "onTransitionEnd");
Cl("onMouseEnter", ["mouseout", "mouseover"]);
Cl("onMouseLeave", ["mouseout", "mouseover"]);
Cl("onPointerEnter", ["pointerout", "pointerover"]);
Cl("onPointerLeave", ["pointerout", "pointerover"]);
Yr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Yr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Yr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Yr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Yr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Yr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var eo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), rv = new Set("cancel close invalid load scroll toggle".split(" ").concat(eo));
function mf(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, tm(r, t, void 0, e), e.currentTarget = null;
}
function wp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var a = r[i], s = a.instance, u = a.currentTarget;
        if (a = a.listener, s !== o && l.isPropagationStopped()) break e;
        mf(l, a, u), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (a = r[i], s = a.instance, u = a.currentTarget, a = a.listener, s !== o && l.isPropagationStopped()) break e;
        mf(l, a, u), o = s;
      }
    }
  }
  if (Oi) throw e = Is, Oi = !1, Is = null, e;
}
function Pe(e, t) {
  var n = t[As];
  n === void 0 && (n = t[As] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (kp(t, e, 2, !1), n.add(r));
}
function Xa(e, t, n) {
  var r = 0;
  t && (r |= 4), kp(n, e, r, t);
}
var ai = "_reactListening" + Math.random().toString(36).slice(2);
function Eo(e) {
  if (!e[ai]) {
    e[ai] = !0, Id.forEach(function(n) {
      n !== "selectionchange" && (rv.has(n) || Xa(n, !1, e), Xa(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[ai] || (t[ai] = !0, Xa("selectionchange", !1, t));
  }
}
function kp(e, t, n, r) {
  switch (lp(t)) {
    case 1:
      var l = gm;
      break;
    case 4:
      l = ym;
      break;
    default:
      l = Lu;
  }
  n = l.bind(null, t, n, e), l = void 0, !Ms || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Ja(e, t, n, r, l) {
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
        if (i = Lr(a), i === null) return;
        if (s = i.tag, s === 5 || s === 6) {
          r = o = i;
          continue e;
        }
        a = a.parentNode;
      }
    }
    r = r.return;
  }
  Ud(function() {
    var u = o, f = Pu(n), d = [];
    e: {
      var p = xp.get(e);
      if (p !== void 0) {
        var m = Du, x = e;
        switch (e) {
          case "keypress":
            if (Ei(n) === 0) break e;
          case "keydown":
          case "keyup":
            m = Lm;
            break;
          case "focusin":
            x = "focus", m = Ua;
            break;
          case "focusout":
            x = "blur", m = Ua;
            break;
          case "beforeblur":
          case "afterblur":
            m = Ua;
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
            m = nf;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            m = km;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            m = Bm;
            break;
          case mp:
          case vp:
          case gp:
            m = Tm;
            break;
          case yp:
            m = Am;
            break;
          case "scroll":
            m = xm;
            break;
          case "wheel":
            m = jm;
            break;
          case "copy":
          case "cut":
          case "paste":
            m = _m;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            m = lf;
        }
        var g = (t & 4) !== 0, w = !g && e === "scroll", v = g ? p !== null ? p + "Capture" : null : p;
        g = [];
        for (var c = u, h; c !== null; ) {
          h = c;
          var y = h.stateNode;
          if (h.tag === 5 && y !== null && (h = y, v !== null && (y = go(c, v), y != null && g.push(To(c, y, h)))), w) break;
          c = c.return;
        }
        0 < g.length && (p = new m(p, x, null, n, f), d.push({ event: p, listeners: g }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", m = e === "mouseout" || e === "pointerout", p && n !== Cs && (x = n.relatedTarget || n.fromElement) && (Lr(x) || x[Kn])) break e;
        if ((m || p) && (p = f.window === f ? f : (p = f.ownerDocument) ? p.defaultView || p.parentWindow : window, m ? (x = n.relatedTarget || n.toElement, m = u, x = x ? Lr(x) : null, x !== null && (w = Gr(x), x !== w || x.tag !== 5 && x.tag !== 6) && (x = null)) : (m = null, x = u), m !== x)) {
          if (g = nf, y = "onMouseLeave", v = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (g = lf, y = "onPointerLeave", v = "onPointerEnter", c = "pointer"), w = m == null ? p : ul(m), h = x == null ? p : ul(x), p = new g(y, c + "leave", m, n, f), p.target = w, p.relatedTarget = h, y = null, Lr(f) === u && (g = new g(v, c + "enter", x, n, f), g.target = h, g.relatedTarget = w, y = g), w = y, m && x) t: {
            for (g = m, v = x, c = 0, h = g; h; h = el(h)) c++;
            for (h = 0, y = v; y; y = el(y)) h++;
            for (; 0 < c - h; ) g = el(g), c--;
            for (; 0 < h - c; ) v = el(v), h--;
            for (; c--; ) {
              if (g === v || v !== null && g === v.alternate) break t;
              g = el(g), v = el(v);
            }
            g = null;
          }
          else g = null;
          m !== null && vf(d, p, m, g, !1), x !== null && w !== null && vf(d, w, x, g, !0);
        }
      }
      e: {
        if (p = u ? ul(u) : window, m = p.nodeName && p.nodeName.toLowerCase(), m === "select" || m === "input" && p.type === "file") var E = Qm;
        else if (sf(p)) if (cp) E = Jm;
        else {
          E = Gm;
          var k = Ym;
        }
        else (m = p.nodeName) && m.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (E = Xm);
        if (E && (E = E(e, u))) {
          up(d, E, n, f);
          break e;
        }
        k && k(e, p, u), e === "focusout" && (k = p._wrapperState) && k.controlled && p.type === "number" && ws(p, "number", p.value);
      }
      switch (k = u ? ul(u) : window, e) {
        case "focusin":
          (sf(k) || k.contentEditable === "true") && (al = k, Ns = u, io = null);
          break;
        case "focusout":
          io = Ns = al = null;
          break;
        case "mousedown":
          Ls = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ls = !1, pf(d, n, f);
          break;
        case "selectionchange":
          if (ev) break;
        case "keydown":
        case "keyup":
          pf(d, n, f);
      }
      var T;
      if (Ru) e: {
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
      else il ? ap(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
      _ && (ip && n.locale !== "ko" && (il || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && il && (T = op()) : (or = f, zu = "value" in or ? or.value : or.textContent, il = !0)), k = Ui(u, _), 0 < k.length && (_ = new rf(_, e, null, n, f), d.push({ event: _, listeners: k }), T ? _.data = T : (T = sp(n), T !== null && (_.data = T)))), (T = Km ? Wm(e, n) : Um(e, n)) && (u = Ui(u, "onBeforeInput"), 0 < u.length && (f = new rf("onBeforeInput", "beforeinput", null, n, f), d.push({ event: f, listeners: u }), f.data = T));
    }
    wp(d, t);
  });
}
function To(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ui(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = go(e, n), o != null && r.unshift(To(e, o, l)), o = go(e, t), o != null && r.push(To(e, o, l))), e = e.return;
  }
  return r;
}
function el(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function vf(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n, s = a.alternate, u = a.stateNode;
    if (s !== null && s === r) break;
    a.tag === 5 && u !== null && (a = u, l ? (s = go(n, o), s != null && i.unshift(To(n, s, a))) : l || (s = go(n, o), s != null && i.push(To(n, s, a)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var lv = /\r\n?/g, ov = /\u0000|\uFFFD/g;
function gf(e) {
  return (typeof e == "string" ? e : "" + e).replace(lv, `
`).replace(ov, "");
}
function si(e, t, n) {
  if (t = gf(t), gf(e) !== t && n) throw Error(z(425));
}
function $i() {
}
var zs = null, Ds = null;
function Bs(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Rs = typeof setTimeout == "function" ? setTimeout : void 0, iv = typeof clearTimeout == "function" ? clearTimeout : void 0, yf = typeof Promise == "function" ? Promise : void 0, av = typeof queueMicrotask == "function" ? queueMicrotask : typeof yf < "u" ? function(e) {
  return yf.resolve(null).then(e).catch(sv);
} : Rs;
function sv(e) {
  setTimeout(function() {
    throw e;
  });
}
function Za(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), wo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  wo(t);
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
function xf(e) {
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
var Dl = Math.random().toString(36).slice(2), xn = "__reactFiber$" + Dl, Co = "__reactProps$" + Dl, Kn = "__reactContainer$" + Dl, As = "__reactEvents$" + Dl, uv = "__reactListeners$" + Dl, cv = "__reactHandles$" + Dl;
function Lr(e) {
  var t = e[xn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Kn] || n[xn]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = xf(e); e !== null; ) {
        if (n = e[xn]) return n;
        e = xf(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Wo(e) {
  return e = e[xn] || e[Kn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function ul(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(z(33));
}
function va(e) {
  return e[Co] || null;
}
var Os = [], cl = -1;
function wr(e) {
  return { current: e };
}
function Fe(e) {
  0 > cl || (e.current = Os[cl], Os[cl] = null, cl--);
}
function _e(e, t) {
  cl++, Os[cl] = e.current, e.current = t;
}
var gr = {}, gt = wr(gr), Nt = wr(!1), Hr = gr;
function _l(e, t) {
  var n = e.type.contextTypes;
  if (!n) return gr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Lt(e) {
  return e = e.childContextTypes, e != null;
}
function Vi() {
  Fe(Nt), Fe(gt);
}
function wf(e, t, n) {
  if (gt.current !== gr) throw Error(z(168));
  _e(gt, t), _e(Nt, n);
}
function Sp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(z(108, Y0(e) || "Unknown", l));
  return je({}, n, r);
}
function Qi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || gr, Hr = gt.current, _e(gt, e), _e(Nt, Nt.current), !0;
}
function kf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(z(169));
  n ? (e = Sp(e, t, Hr), r.__reactInternalMemoizedMergedChildContext = e, Fe(Nt), Fe(gt), _e(gt, e)) : Fe(Nt), _e(Nt, n);
}
var In = null, ga = !1, qa = !1;
function Ep(e) {
  In === null ? In = [e] : In.push(e);
}
function fv(e) {
  ga = !0, Ep(e);
}
function kr() {
  if (!qa && In !== null) {
    qa = !0;
    var e = 0, t = ye;
    try {
      var n = In;
      for (ye = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      In = null, ga = !1;
    } catch (l) {
      throw In !== null && (In = In.slice(e + 1)), Yd(Fu, kr), l;
    } finally {
      ye = t, qa = !1;
    }
  }
  return null;
}
var fl = [], dl = 0, Yi = null, Gi = 0, Xt = [], Jt = 0, Kr = null, Fn = 1, bn = "";
function Pr(e, t) {
  fl[dl++] = Gi, fl[dl++] = Yi, Yi = e, Gi = t;
}
function Tp(e, t, n) {
  Xt[Jt++] = Fn, Xt[Jt++] = bn, Xt[Jt++] = Kr, Kr = e;
  var r = Fn;
  e = bn;
  var l = 32 - cn(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - cn(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Fn = 1 << 32 - cn(t) + l | n << l | r, bn = o + e;
  } else Fn = 1 << o | n << l | r, bn = e;
}
function Ou(e) {
  e.return !== null && (Pr(e, 1), Tp(e, 1, 0));
}
function ju(e) {
  for (; e === Yi; ) Yi = fl[--dl], fl[dl] = null, Gi = fl[--dl], fl[dl] = null;
  for (; e === Kr; ) Kr = Xt[--Jt], Xt[Jt] = null, bn = Xt[--Jt], Xt[Jt] = null, Fn = Xt[--Jt], Xt[Jt] = null;
}
var Ht = null, jt = null, Le = !1, un = null;
function Cp(e, t) {
  var n = Zt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Sf(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ht = e, jt = fr(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ht = e, jt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Kr !== null ? { id: Fn, overflow: bn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Zt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ht = e, jt = null, !0) : !1;
    default:
      return !1;
  }
}
function js(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Hs(e) {
  if (Le) {
    var t = jt;
    if (t) {
      var n = t;
      if (!Sf(e, t)) {
        if (js(e)) throw Error(z(418));
        t = fr(n.nextSibling);
        var r = Ht;
        t && Sf(e, t) ? Cp(r, n) : (e.flags = e.flags & -4097 | 2, Le = !1, Ht = e);
      }
    } else {
      if (js(e)) throw Error(z(418));
      e.flags = e.flags & -4097 | 2, Le = !1, Ht = e;
    }
  }
}
function Ef(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ht = e;
}
function ui(e) {
  if (e !== Ht) return !1;
  if (!Le) return Ef(e), Le = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Bs(e.type, e.memoizedProps)), t && (t = jt)) {
    if (js(e)) throw _p(), Error(z(418));
    for (; t; ) Cp(e, t), t = fr(t.nextSibling);
  }
  if (Ef(e), e.tag === 13) {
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
function _p() {
  for (var e = jt; e; ) e = fr(e.nextSibling);
}
function Ml() {
  jt = Ht = null, Le = !1;
}
function Hu(e) {
  un === null ? un = [e] : un.push(e);
}
var dv = Vn.ReactCurrentBatchConfig;
function $l(e, t, n) {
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
function ci(e, t) {
  throw e = Object.prototype.toString.call(t), Error(z(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Tf(e) {
  var t = e._init;
  return t(e._payload);
}
function Mp(e) {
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
    return c === null || c.tag !== 6 ? (c = is(h, v.mode, y), c.return = v, c) : (c = l(c, h), c.return = v, c);
  }
  function s(v, c, h, y) {
    var E = h.type;
    return E === ol ? f(v, c, h.props.children, y, h.key) : c !== null && (c.elementType === E || typeof E == "object" && E !== null && E.$$typeof === er && Tf(E) === c.type) ? (y = l(c, h.props), y.ref = $l(v, c, h), y.return = v, y) : (y = Fi(h.type, h.key, h.props, null, v.mode, y), y.ref = $l(v, c, h), y.return = v, y);
  }
  function u(v, c, h, y) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== h.containerInfo || c.stateNode.implementation !== h.implementation ? (c = as(h, v.mode, y), c.return = v, c) : (c = l(c, h.children || []), c.return = v, c);
  }
  function f(v, c, h, y, E) {
    return c === null || c.tag !== 7 ? (c = Ar(h, v.mode, y, E), c.return = v, c) : (c = l(c, h), c.return = v, c);
  }
  function d(v, c, h) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = is("" + c, v.mode, h), c.return = v, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case qo:
          return h = Fi(c.type, c.key, c.props, null, v.mode, h), h.ref = $l(v, null, c), h.return = v, h;
        case ll:
          return c = as(c, v.mode, h), c.return = v, c;
        case er:
          var y = c._init;
          return d(v, y(c._payload), h);
      }
      if (Zl(c) || jl(c)) return c = Ar(c, v.mode, h, null), c.return = v, c;
      ci(v, c);
    }
    return null;
  }
  function p(v, c, h, y) {
    var E = c !== null ? c.key : null;
    if (typeof h == "string" && h !== "" || typeof h == "number") return E !== null ? null : a(v, c, "" + h, y);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case qo:
          return h.key === E ? s(v, c, h, y) : null;
        case ll:
          return h.key === E ? u(v, c, h, y) : null;
        case er:
          return E = h._init, p(
            v,
            c,
            E(h._payload),
            y
          );
      }
      if (Zl(h) || jl(h)) return E !== null ? null : f(v, c, h, y, null);
      ci(v, h);
    }
    return null;
  }
  function m(v, c, h, y, E) {
    if (typeof y == "string" && y !== "" || typeof y == "number") return v = v.get(h) || null, a(c, v, "" + y, E);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case qo:
          return v = v.get(y.key === null ? h : y.key) || null, s(c, v, y, E);
        case ll:
          return v = v.get(y.key === null ? h : y.key) || null, u(c, v, y, E);
        case er:
          var k = y._init;
          return m(v, c, h, k(y._payload), E);
      }
      if (Zl(y) || jl(y)) return v = v.get(h) || null, f(c, v, y, E, null);
      ci(c, y);
    }
    return null;
  }
  function x(v, c, h, y) {
    for (var E = null, k = null, T = c, _ = c = 0, b = null; T !== null && _ < h.length; _++) {
      T.index > _ ? (b = T, T = null) : b = T.sibling;
      var I = p(v, T, h[_], y);
      if (I === null) {
        T === null && (T = b);
        break;
      }
      e && T && I.alternate === null && t(v, T), c = o(I, c, _), k === null ? E = I : k.sibling = I, k = I, T = b;
    }
    if (_ === h.length) return n(v, T), Le && Pr(v, _), E;
    if (T === null) {
      for (; _ < h.length; _++) T = d(v, h[_], y), T !== null && (c = o(T, c, _), k === null ? E = T : k.sibling = T, k = T);
      return Le && Pr(v, _), E;
    }
    for (T = r(v, T); _ < h.length; _++) b = m(T, v, _, h[_], y), b !== null && (e && b.alternate !== null && T.delete(b.key === null ? _ : b.key), c = o(b, c, _), k === null ? E = b : k.sibling = b, k = b);
    return e && T.forEach(function(S) {
      return t(v, S);
    }), Le && Pr(v, _), E;
  }
  function g(v, c, h, y) {
    var E = jl(h);
    if (typeof E != "function") throw Error(z(150));
    if (h = E.call(h), h == null) throw Error(z(151));
    for (var k = E = null, T = c, _ = c = 0, b = null, I = h.next(); T !== null && !I.done; _++, I = h.next()) {
      T.index > _ ? (b = T, T = null) : b = T.sibling;
      var S = p(v, T, I.value, y);
      if (S === null) {
        T === null && (T = b);
        break;
      }
      e && T && S.alternate === null && t(v, T), c = o(S, c, _), k === null ? E = S : k.sibling = S, k = S, T = b;
    }
    if (I.done) return n(
      v,
      T
    ), Le && Pr(v, _), E;
    if (T === null) {
      for (; !I.done; _++, I = h.next()) I = d(v, I.value, y), I !== null && (c = o(I, c, _), k === null ? E = I : k.sibling = I, k = I);
      return Le && Pr(v, _), E;
    }
    for (T = r(v, T); !I.done; _++, I = h.next()) I = m(T, v, _, I.value, y), I !== null && (e && I.alternate !== null && T.delete(I.key === null ? _ : I.key), c = o(I, c, _), k === null ? E = I : k.sibling = I, k = I);
    return e && T.forEach(function(P) {
      return t(v, P);
    }), Le && Pr(v, _), E;
  }
  function w(v, c, h, y) {
    if (typeof h == "object" && h !== null && h.type === ol && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case qo:
          e: {
            for (var E = h.key, k = c; k !== null; ) {
              if (k.key === E) {
                if (E = h.type, E === ol) {
                  if (k.tag === 7) {
                    n(v, k.sibling), c = l(k, h.props.children), c.return = v, v = c;
                    break e;
                  }
                } else if (k.elementType === E || typeof E == "object" && E !== null && E.$$typeof === er && Tf(E) === k.type) {
                  n(v, k.sibling), c = l(k, h.props), c.ref = $l(v, k, h), c.return = v, v = c;
                  break e;
                }
                n(v, k);
                break;
              } else t(v, k);
              k = k.sibling;
            }
            h.type === ol ? (c = Ar(h.props.children, v.mode, y, h.key), c.return = v, v = c) : (y = Fi(h.type, h.key, h.props, null, v.mode, y), y.ref = $l(v, c, h), y.return = v, v = y);
          }
          return i(v);
        case ll:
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
            c = as(h, v.mode, y), c.return = v, v = c;
          }
          return i(v);
        case er:
          return k = h._init, w(v, c, k(h._payload), y);
      }
      if (Zl(h)) return x(v, c, h, y);
      if (jl(h)) return g(v, c, h, y);
      ci(v, h);
    }
    return typeof h == "string" && h !== "" || typeof h == "number" ? (h = "" + h, c !== null && c.tag === 6 ? (n(v, c.sibling), c = l(c, h), c.return = v, v = c) : (n(v, c), c = is(h, v.mode, y), c.return = v, v = c), i(v)) : n(v, c);
  }
  return w;
}
var Il = Mp(!0), Ip = Mp(!1), Xi = wr(null), Ji = null, pl = null, Ku = null;
function Wu() {
  Ku = pl = Ji = null;
}
function Uu(e) {
  var t = Xi.current;
  Fe(Xi), e._currentValue = t;
}
function Ks(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function kl(e, t) {
  Ji = e, Ku = pl = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (bt = !0), e.firstContext = null);
}
function tn(e) {
  var t = e._currentValue;
  if (Ku !== e) if (e = { context: e, memoizedValue: t, next: null }, pl === null) {
    if (Ji === null) throw Error(z(308));
    pl = e, Ji.dependencies = { lanes: 0, firstContext: e };
  } else pl = pl.next = e;
  return t;
}
var zr = null;
function $u(e) {
  zr === null ? zr = [e] : zr.push(e);
}
function Pp(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, $u(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Wn(e, r);
}
function Wn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var tr = !1;
function Vu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Fp(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Dn(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function dr(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, me & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Wn(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, $u(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Wn(e, n);
}
function Ti(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, bu(e, n);
  }
}
function Cf(e, t) {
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
function Zi(e, t, n, r) {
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
              d = je({}, d, p);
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
    Ur |= i, e.lanes = i, e.memoizedState = d;
  }
}
function _f(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(z(191, l));
      l.call(r);
    }
  }
}
var Uo = {}, En = wr(Uo), _o = wr(Uo), Mo = wr(Uo);
function Dr(e) {
  if (e === Uo) throw Error(z(174));
  return e;
}
function Qu(e, t) {
  switch (_e(Mo, t), _e(_o, e), _e(En, Uo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Ss(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ss(t, e);
  }
  Fe(En), _e(En, t);
}
function Pl() {
  Fe(En), Fe(_o), Fe(Mo);
}
function bp(e) {
  Dr(Mo.current);
  var t = Dr(En.current), n = Ss(t, e.type);
  t !== n && (_e(_o, e), _e(En, n));
}
function Yu(e) {
  _o.current === e && (Fe(En), Fe(_o));
}
var Ae = wr(0);
function qi(e) {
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
var es = [];
function Gu() {
  for (var e = 0; e < es.length; e++) es[e]._workInProgressVersionPrimary = null;
  es.length = 0;
}
var Ci = Vn.ReactCurrentDispatcher, ts = Vn.ReactCurrentBatchConfig, Wr = 0, Oe = null, et = null, rt = null, ea = !1, ao = !1, Io = 0, pv = 0;
function dt() {
  throw Error(z(321));
}
function Xu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!dn(e[n], t[n])) return !1;
  return !0;
}
function Ju(e, t, n, r, l, o) {
  if (Wr = o, Oe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ci.current = e === null || e.memoizedState === null ? gv : yv, e = n(r, l), ao) {
    o = 0;
    do {
      if (ao = !1, Io = 0, 25 <= o) throw Error(z(301));
      o += 1, rt = et = null, t.updateQueue = null, Ci.current = xv, e = n(r, l);
    } while (ao);
  }
  if (Ci.current = ta, t = et !== null && et.next !== null, Wr = 0, rt = et = Oe = null, ea = !1, t) throw Error(z(300));
  return e;
}
function Zu() {
  var e = Io !== 0;
  return Io = 0, e;
}
function gn() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return rt === null ? Oe.memoizedState = rt = e : rt = rt.next = e, rt;
}
function nn() {
  if (et === null) {
    var e = Oe.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = et.next;
  var t = rt === null ? Oe.memoizedState : rt.next;
  if (t !== null) rt = t, et = e;
  else {
    if (e === null) throw Error(z(310));
    et = e, e = { memoizedState: et.memoizedState, baseState: et.baseState, baseQueue: et.baseQueue, queue: et.queue, next: null }, rt === null ? Oe.memoizedState = rt = e : rt = rt.next = e;
  }
  return rt;
}
function Po(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ns(e) {
  var t = nn(), n = t.queue;
  if (n === null) throw Error(z(311));
  n.lastRenderedReducer = e;
  var r = et, l = r.baseQueue, o = n.pending;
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
      if ((Wr & f) === f) s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var d = {
          lane: f,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        s === null ? (a = s = d, i = r) : s = s.next = d, Oe.lanes |= f, Ur |= f;
      }
      u = u.next;
    } while (u !== null && u !== o);
    s === null ? i = r : s.next = a, dn(r, t.memoizedState) || (bt = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, Oe.lanes |= o, Ur |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function rs(e) {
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
    dn(o, t.memoizedState) || (bt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Np() {
}
function Lp(e, t) {
  var n = Oe, r = nn(), l = t(), o = !dn(r.memoizedState, l);
  if (o && (r.memoizedState = l, bt = !0), r = r.queue, qu(Bp.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || rt !== null && rt.memoizedState.tag & 1) {
    if (n.flags |= 2048, Fo(9, Dp.bind(null, n, r, l, t), void 0, null), lt === null) throw Error(z(349));
    Wr & 30 || zp(n, t, l);
  }
  return l;
}
function zp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Oe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Oe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Dp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Rp(t) && Ap(e);
}
function Bp(e, t, n) {
  return n(function() {
    Rp(t) && Ap(e);
  });
}
function Rp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !dn(e, n);
  } catch {
    return !0;
  }
}
function Ap(e) {
  var t = Wn(e, 1);
  t !== null && fn(t, e, 1, -1);
}
function Mf(e) {
  var t = gn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Po, lastRenderedState: e }, t.queue = e, e = e.dispatch = vv.bind(null, Oe, e), [t.memoizedState, e];
}
function Fo(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Oe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Oe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Op() {
  return nn().memoizedState;
}
function _i(e, t, n, r) {
  var l = gn();
  Oe.flags |= e, l.memoizedState = Fo(1 | t, n, void 0, r === void 0 ? null : r);
}
function ya(e, t, n, r) {
  var l = nn();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (et !== null) {
    var i = et.memoizedState;
    if (o = i.destroy, r !== null && Xu(r, i.deps)) {
      l.memoizedState = Fo(t, n, o, r);
      return;
    }
  }
  Oe.flags |= e, l.memoizedState = Fo(1 | t, n, o, r);
}
function If(e, t) {
  return _i(8390656, 8, e, t);
}
function qu(e, t) {
  return ya(2048, 8, e, t);
}
function jp(e, t) {
  return ya(4, 2, e, t);
}
function Hp(e, t) {
  return ya(4, 4, e, t);
}
function Kp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Wp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ya(4, 4, Kp.bind(null, t, e), n);
}
function ec() {
}
function Up(e, t) {
  var n = nn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Xu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function $p(e, t) {
  var n = nn();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Xu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Vp(e, t, n) {
  return Wr & 21 ? (dn(n, t) || (n = Jd(), Oe.lanes |= n, Ur |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, bt = !0), e.memoizedState = n);
}
function hv(e, t) {
  var n = ye;
  ye = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = ts.transition;
  ts.transition = {};
  try {
    e(!1), t();
  } finally {
    ye = n, ts.transition = r;
  }
}
function Qp() {
  return nn().memoizedState;
}
function mv(e, t, n) {
  var r = hr(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Yp(e)) Gp(t, n);
  else if (n = Pp(e, t, n, r), n !== null) {
    var l = St();
    fn(n, e, r, l), Xp(n, t, r);
  }
}
function vv(e, t, n) {
  var r = hr(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Yp(e)) Gp(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, a = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = a, dn(a, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, $u(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Pp(e, t, l, r), n !== null && (l = St(), fn(n, e, r, l), Xp(n, t, r));
  }
}
function Yp(e) {
  var t = e.alternate;
  return e === Oe || t !== null && t === Oe;
}
function Gp(e, t) {
  ao = ea = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Xp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, bu(e, n);
  }
}
var ta = { readContext: tn, useCallback: dt, useContext: dt, useEffect: dt, useImperativeHandle: dt, useInsertionEffect: dt, useLayoutEffect: dt, useMemo: dt, useReducer: dt, useRef: dt, useState: dt, useDebugValue: dt, useDeferredValue: dt, useTransition: dt, useMutableSource: dt, useSyncExternalStore: dt, useId: dt, unstable_isNewReconciler: !1 }, gv = { readContext: tn, useCallback: function(e, t) {
  return gn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: tn, useEffect: If, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, _i(
    4194308,
    4,
    Kp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return _i(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return _i(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = gn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = gn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = mv.bind(null, Oe, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = gn();
  return e = { current: e }, t.memoizedState = e;
}, useState: Mf, useDebugValue: ec, useDeferredValue: function(e) {
  return gn().memoizedState = e;
}, useTransition: function() {
  var e = Mf(!1), t = e[0];
  return e = hv.bind(null, e[1]), gn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Oe, l = gn();
  if (Le) {
    if (n === void 0) throw Error(z(407));
    n = n();
  } else {
    if (n = t(), lt === null) throw Error(z(349));
    Wr & 30 || zp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, If(Bp.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Fo(9, Dp.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = gn(), t = lt.identifierPrefix;
  if (Le) {
    var n = bn, r = Fn;
    n = (r & ~(1 << 32 - cn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Io++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = pv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, yv = {
  readContext: tn,
  useCallback: Up,
  useContext: tn,
  useEffect: qu,
  useImperativeHandle: Wp,
  useInsertionEffect: jp,
  useLayoutEffect: Hp,
  useMemo: $p,
  useReducer: ns,
  useRef: Op,
  useState: function() {
    return ns(Po);
  },
  useDebugValue: ec,
  useDeferredValue: function(e) {
    var t = nn();
    return Vp(t, et.memoizedState, e);
  },
  useTransition: function() {
    var e = ns(Po)[0], t = nn().memoizedState;
    return [e, t];
  },
  useMutableSource: Np,
  useSyncExternalStore: Lp,
  useId: Qp,
  unstable_isNewReconciler: !1
}, xv = { readContext: tn, useCallback: Up, useContext: tn, useEffect: qu, useImperativeHandle: Wp, useInsertionEffect: jp, useLayoutEffect: Hp, useMemo: $p, useReducer: rs, useRef: Op, useState: function() {
  return rs(Po);
}, useDebugValue: ec, useDeferredValue: function(e) {
  var t = nn();
  return et === null ? t.memoizedState = e : Vp(t, et.memoizedState, e);
}, useTransition: function() {
  var e = rs(Po)[0], t = nn().memoizedState;
  return [e, t];
}, useMutableSource: Np, useSyncExternalStore: Lp, useId: Qp, unstable_isNewReconciler: !1 };
function an(e, t) {
  if (e && e.defaultProps) {
    t = je({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ws(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : je({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var xa = { isMounted: function(e) {
  return (e = e._reactInternals) ? Gr(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = St(), l = hr(e), o = Dn(r, l);
  o.payload = t, n != null && (o.callback = n), t = dr(e, o, l), t !== null && (fn(t, e, l, r), Ti(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = St(), l = hr(e), o = Dn(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = dr(e, o, l), t !== null && (fn(t, e, l, r), Ti(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = St(), r = hr(e), l = Dn(n, r);
  l.tag = 2, t != null && (l.callback = t), t = dr(e, l, r), t !== null && (fn(t, e, r, n), Ti(t, e, r));
} };
function Pf(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !So(n, r) || !So(l, o) : !0;
}
function Jp(e, t, n) {
  var r = !1, l = gr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = tn(o) : (l = Lt(t) ? Hr : gt.current, r = t.contextTypes, o = (r = r != null) ? _l(e, l) : gr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = xa, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Ff(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && xa.enqueueReplaceState(t, t.state, null);
}
function Us(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Vu(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = tn(o) : (o = Lt(t) ? Hr : gt.current, l.context = _l(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ws(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && xa.enqueueReplaceState(l, l.state, null), Zi(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Fl(e, t) {
  try {
    var n = "", r = t;
    do
      n += Q0(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function ls(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function $s(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var wv = typeof WeakMap == "function" ? WeakMap : Map;
function Zp(e, t, n) {
  n = Dn(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    ra || (ra = !0, tu = r), $s(e, t);
  }, n;
}
function qp(e, t, n) {
  n = Dn(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      $s(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    $s(e, t), typeof r != "function" && (pr === null ? pr = /* @__PURE__ */ new Set([this]) : pr.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function bf(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new wv();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = zv.bind(null, e, t, n), t.then(e, e));
}
function Nf(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Lf(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Dn(-1, 1), t.tag = 2, dr(n, t, 1))), n.lanes |= 1), e);
}
var kv = Vn.ReactCurrentOwner, bt = !1;
function wt(e, t, n, r) {
  t.child = e === null ? Ip(t, null, n, r) : Il(t, e.child, n, r);
}
function zf(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return kl(t, l), r = Ju(e, t, n, r, o, l), n = Zu(), e !== null && !bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Un(e, t, l)) : (Le && n && Ou(t), t.flags |= 1, wt(e, t, r, l), t.child);
}
function Df(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !sc(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, eh(e, t, o, r, l)) : (e = Fi(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : So, n(i, r) && e.ref === t.ref) return Un(e, t, l);
  }
  return t.flags |= 1, e = mr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function eh(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (So(o, r) && e.ref === t.ref) if (bt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (bt = !0);
    else return t.lanes = e.lanes, Un(e, t, l);
  }
  return Vs(e, t, n, r, l);
}
function th(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(ml, Bt), Bt |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(ml, Bt), Bt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, _e(ml, Bt), Bt |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, _e(ml, Bt), Bt |= r;
  return wt(e, t, l, n), t.child;
}
function nh(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Vs(e, t, n, r, l) {
  var o = Lt(n) ? Hr : gt.current;
  return o = _l(t, o), kl(t, l), n = Ju(e, t, n, r, o, l), r = Zu(), e !== null && !bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Un(e, t, l)) : (Le && r && Ou(t), t.flags |= 1, wt(e, t, n, l), t.child);
}
function Bf(e, t, n, r, l) {
  if (Lt(n)) {
    var o = !0;
    Qi(t);
  } else o = !1;
  if (kl(t, l), t.stateNode === null) Mi(e, t), Jp(t, n, r), Us(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, a = t.memoizedProps;
    i.props = a;
    var s = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = tn(u) : (u = Lt(n) ? Hr : gt.current, u = _l(t, u));
    var f = n.getDerivedStateFromProps, d = typeof f == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    d || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== r || s !== u) && Ff(t, i, r, u), tr = !1;
    var p = t.memoizedState;
    i.state = p, Zi(t, r, i, l), s = t.memoizedState, a !== r || p !== s || Nt.current || tr ? (typeof f == "function" && (Ws(t, n, f, r), s = t.memoizedState), (a = tr || Pf(t, n, a, r, p, s, u)) ? (d || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = u, r = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Fp(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : an(t.type, a), i.props = u, d = t.pendingProps, p = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = tn(s) : (s = Lt(n) ? Hr : gt.current, s = _l(t, s));
    var m = n.getDerivedStateFromProps;
    (f = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== d || p !== s) && Ff(t, i, r, s), tr = !1, p = t.memoizedState, i.state = p, Zi(t, r, i, l);
    var x = t.memoizedState;
    a !== d || p !== x || Nt.current || tr ? (typeof m == "function" && (Ws(t, n, m, r), x = t.memoizedState), (u = tr || Pf(t, n, u, r, p, x, s) || !1) ? (f || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, x, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, x, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = x), i.props = r, i.state = x, i.context = s, r = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Qs(e, t, n, r, o, l);
}
function Qs(e, t, n, r, l, o) {
  nh(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && kf(t, n, !1), Un(e, t, o);
  r = t.stateNode, kv.current = t;
  var a = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Il(t, e.child, null, o), t.child = Il(t, null, a, o)) : wt(e, t, a, o), t.memoizedState = r.state, l && kf(t, n, !0), t.child;
}
function rh(e) {
  var t = e.stateNode;
  t.pendingContext ? wf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && wf(e, t.context, !1), Qu(e, t.containerInfo);
}
function Rf(e, t, n, r, l) {
  return Ml(), Hu(l), t.flags |= 256, wt(e, t, n, r), t.child;
}
var Ys = { dehydrated: null, treeContext: null, retryLane: 0 };
function Gs(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function lh(e, t, n) {
  var r = t.pendingProps, l = Ae.current, o = !1, i = (t.flags & 128) !== 0, a;
  if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), _e(Ae, l & 1), e === null)
    return Hs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Sa(i, r, 0, null), e = Ar(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Gs(n), t.memoizedState = Ys, e) : tc(t, i));
  if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return Sv(e, t, i, r, a, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, a = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = mr(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), a !== null ? o = mr(a, o) : (o = Ar(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Gs(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Ys, r;
  }
  return o = e.child, e = o.sibling, r = mr(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function tc(e, t) {
  return t = Sa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function fi(e, t, n, r) {
  return r !== null && Hu(r), Il(t, e.child, null, n), e = tc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Sv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = ls(Error(z(422))), fi(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Sa({ mode: "visible", children: r.children }, l, 0, null), o = Ar(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Il(t, e.child, null, i), t.child.memoizedState = Gs(i), t.memoizedState = Ys, o);
  if (!(t.mode & 1)) return fi(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
    return r = a, o = Error(z(419)), r = ls(o, r, void 0), fi(e, t, i, r);
  }
  if (a = (i & e.childLanes) !== 0, bt || a) {
    if (r = lt, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Wn(e, l), fn(r, e, l, -1));
    }
    return ac(), r = ls(Error(z(421))), fi(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Dv.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, jt = fr(l.nextSibling), Ht = t, Le = !0, un = null, e !== null && (Xt[Jt++] = Fn, Xt[Jt++] = bn, Xt[Jt++] = Kr, Fn = e.id, bn = e.overflow, Kr = t), t = tc(t, r.children), t.flags |= 4096, t);
}
function Af(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Ks(e.return, t, n);
}
function os(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function oh(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (wt(e, t, r.children, n), r = Ae.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Af(e, n, t);
      else if (e.tag === 19) Af(e, n, t);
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
  if (_e(Ae, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && qi(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), os(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && qi(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      os(t, !0, n, null, o);
      break;
    case "together":
      os(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Mi(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Un(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Ur |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(z(153));
  if (t.child !== null) {
    for (e = t.child, n = mr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = mr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Ev(e, t, n) {
  switch (t.tag) {
    case 3:
      rh(t), Ml();
      break;
    case 5:
      bp(t);
      break;
    case 1:
      Lt(t.type) && Qi(t);
      break;
    case 4:
      Qu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      _e(Xi, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (_e(Ae, Ae.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? lh(e, t, n) : (_e(Ae, Ae.current & 1), e = Un(e, t, n), e !== null ? e.sibling : null);
      _e(Ae, Ae.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return oh(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), _e(Ae, Ae.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, th(e, t, n);
  }
  return Un(e, t, n);
}
var ih, Xs, ah, sh;
ih = function(e, t) {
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
Xs = function() {
};
ah = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Dr(En.current);
    var o = null;
    switch (n) {
      case "input":
        l = ys(e, l), r = ys(e, r), o = [];
        break;
      case "select":
        l = je({}, l, { value: void 0 }), r = je({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = ks(e, l), r = ks(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = $i);
    }
    Es(n, r);
    var i;
    n = null;
    for (u in l) if (!r.hasOwnProperty(u) && l.hasOwnProperty(u) && l[u] != null) if (u === "style") {
      var a = l[u];
      for (i in a) a.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (mo.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var s = r[u];
      if (a = l != null ? l[u] : void 0, r.hasOwnProperty(u) && s !== a && (s != null || a != null)) if (u === "style") if (a) {
        for (i in a) !a.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && a[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        u,
        n
      )), n = s;
      else u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, a = a ? a.__html : void 0, s != null && a !== s && (o = o || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (mo.hasOwnProperty(u) ? (s != null && u === "onScroll" && Pe("scroll", e), o || a === s || (o = [])) : (o = o || []).push(u, s));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
sh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Vl(e, t) {
  if (!Le) switch (e.tailMode) {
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
function pt(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Tv(e, t, n) {
  var r = t.pendingProps;
  switch (ju(t), t.tag) {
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
      return pt(t), null;
    case 1:
      return Lt(t.type) && Vi(), pt(t), null;
    case 3:
      return r = t.stateNode, Pl(), Fe(Nt), Fe(gt), Gu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ui(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, un !== null && (lu(un), un = null))), Xs(e, t), pt(t), null;
    case 5:
      Yu(t);
      var l = Dr(Mo.current);
      if (n = t.type, e !== null && t.stateNode != null) ah(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(z(166));
          return pt(t), null;
        }
        if (e = Dr(En.current), ui(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[xn] = t, r[Co] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              Pe("cancel", r), Pe("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              Pe("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < eo.length; l++) Pe(eo[l], r);
              break;
            case "source":
              Pe("error", r);
              break;
            case "img":
            case "image":
            case "link":
              Pe(
                "error",
                r
              ), Pe("load", r);
              break;
            case "details":
              Pe("toggle", r);
              break;
            case "input":
              Vc(r, o), Pe("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, Pe("invalid", r);
              break;
            case "textarea":
              Yc(r, o), Pe("invalid", r);
          }
          Es(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var a = o[i];
            i === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && si(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && si(
              r.textContent,
              a,
              e
            ), l = ["children", "" + a]) : mo.hasOwnProperty(i) && a != null && i === "onScroll" && Pe("scroll", r);
          }
          switch (n) {
            case "input":
              ei(r), Qc(r, o, !0);
              break;
            case "textarea":
              ei(r), Gc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = $i);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Bd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[xn] = t, e[Co] = r, ih(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Ts(n, r), n) {
              case "dialog":
                Pe("cancel", e), Pe("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                Pe("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < eo.length; l++) Pe(eo[l], e);
                l = r;
                break;
              case "source":
                Pe("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                Pe(
                  "error",
                  e
                ), Pe("load", e), l = r;
                break;
              case "details":
                Pe("toggle", e), l = r;
                break;
              case "input":
                Vc(e, r), l = ys(e, r), Pe("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = je({}, r, { value: void 0 }), Pe("invalid", e);
                break;
              case "textarea":
                Yc(e, r), l = ks(e, r), Pe("invalid", e);
                break;
              default:
                l = r;
            }
            Es(n, l), a = l;
            for (o in a) if (a.hasOwnProperty(o)) {
              var s = a[o];
              o === "style" ? Od(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Rd(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && vo(e, s) : typeof s == "number" && vo(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (mo.hasOwnProperty(o) ? s != null && o === "onScroll" && Pe("scroll", e) : s != null && Cu(e, o, s, i));
            }
            switch (n) {
              case "input":
                ei(e), Qc(e, r, !1);
                break;
              case "textarea":
                ei(e), Gc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + vr(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? gl(e, !!r.multiple, o, !1) : r.defaultValue != null && gl(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = $i);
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
      return pt(t), null;
    case 6:
      if (e && t.stateNode != null) sh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(z(166));
        if (n = Dr(Mo.current), Dr(En.current), ui(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[xn] = t, (o = r.nodeValue !== n) && (e = Ht, e !== null)) switch (e.tag) {
            case 3:
              si(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && si(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[xn] = t, t.stateNode = r;
      }
      return pt(t), null;
    case 13:
      if (Fe(Ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (Le && jt !== null && t.mode & 1 && !(t.flags & 128)) _p(), Ml(), t.flags |= 98560, o = !1;
        else if (o = ui(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(z(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(z(317));
            o[xn] = t;
          } else Ml(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          pt(t), o = !1;
        } else un !== null && (lu(un), un = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Ae.current & 1 ? tt === 0 && (tt = 3) : ac())), t.updateQueue !== null && (t.flags |= 4), pt(t), null);
    case 4:
      return Pl(), Xs(e, t), e === null && Eo(t.stateNode.containerInfo), pt(t), null;
    case 10:
      return Uu(t.type._context), pt(t), null;
    case 17:
      return Lt(t.type) && Vi(), pt(t), null;
    case 19:
      if (Fe(Ae), o = t.memoizedState, o === null) return pt(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Vl(o, !1);
      else {
        if (tt !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = qi(e), i !== null) {
            for (t.flags |= 128, Vl(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return _e(Ae, Ae.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && Ve() > bl && (t.flags |= 128, r = !0, Vl(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = qi(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Vl(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !Le) return pt(t), null;
        } else 2 * Ve() - o.renderingStartTime > bl && n !== 1073741824 && (t.flags |= 128, r = !0, Vl(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ve(), t.sibling = null, n = Ae.current, _e(Ae, r ? n & 1 | 2 : n & 1), t) : (pt(t), null);
    case 22:
    case 23:
      return ic(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Bt & 1073741824 && (pt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : pt(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(z(156, t.tag));
}
function Cv(e, t) {
  switch (ju(t), t.tag) {
    case 1:
      return Lt(t.type) && Vi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Pl(), Fe(Nt), Fe(gt), Gu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Yu(t), null;
    case 13:
      if (Fe(Ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(z(340));
        Ml();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return Fe(Ae), null;
    case 4:
      return Pl(), null;
    case 10:
      return Uu(t.type._context), null;
    case 22:
    case 23:
      return ic(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var di = !1, mt = !1, _v = typeof WeakSet == "function" ? WeakSet : Set, O = null;
function hl(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    We(e, t, r);
  }
  else n.current = null;
}
function Js(e, t, n) {
  try {
    n();
  } catch (r) {
    We(e, t, r);
  }
}
var Of = !1;
function Mv(e, t) {
  if (zs = Ki, e = pp(), Au(e)) {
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
  for (Ds = { focusedElem: e, selectionRange: n }, Ki = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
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
  return x = Of, Of = !1, x;
}
function so(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Js(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function wa(e, t) {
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
function Zs(e) {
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
function uh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, uh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xn], delete t[Co], delete t[As], delete t[uv], delete t[cv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function ch(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function jf(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || ch(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function qs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = $i));
  else if (r !== 4 && (e = e.child, e !== null)) for (qs(e, t, n), e = e.sibling; e !== null; ) qs(e, t, n), e = e.sibling;
}
function eu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (eu(e, t, n), e = e.sibling; e !== null; ) eu(e, t, n), e = e.sibling;
}
var at = null, sn = !1;
function Jn(e, t, n) {
  for (n = n.child; n !== null; ) fh(e, t, n), n = n.sibling;
}
function fh(e, t, n) {
  if (Sn && typeof Sn.onCommitFiberUnmount == "function") try {
    Sn.onCommitFiberUnmount(da, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      mt || hl(n, t);
    case 6:
      var r = at, l = sn;
      at = null, Jn(e, t, n), at = r, sn = l, at !== null && (sn ? (e = at, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : at.removeChild(n.stateNode));
      break;
    case 18:
      at !== null && (sn ? (e = at, n = n.stateNode, e.nodeType === 8 ? Za(e.parentNode, n) : e.nodeType === 1 && Za(e, n), wo(e)) : Za(at, n.stateNode));
      break;
    case 4:
      r = at, l = sn, at = n.stateNode.containerInfo, sn = !0, Jn(e, t, n), at = r, sn = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!mt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Js(n, t, i), l = l.next;
        } while (l !== r);
      }
      Jn(e, t, n);
      break;
    case 1:
      if (!mt && (hl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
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
      n.mode & 1 ? (mt = (r = mt) || n.memoizedState !== null, Jn(e, t, n), mt = r) : Jn(e, t, n);
      break;
    default:
      Jn(e, t, n);
  }
}
function Hf(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new _v()), t.forEach(function(r) {
      var l = Bv.bind(null, e, r);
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
            at = a.stateNode, sn = !1;
            break e;
          case 3:
            at = a.stateNode.containerInfo, sn = !0;
            break e;
          case 4:
            at = a.stateNode.containerInfo, sn = !0;
            break e;
        }
        a = a.return;
      }
      if (at === null) throw Error(z(160));
      fh(o, i, l), at = null, sn = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (u) {
      We(l, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) dh(t, e), t = t.sibling;
}
function dh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (on(t, e), vn(e), r & 4) {
        try {
          so(3, e, e.return), wa(3, e);
        } catch (g) {
          We(e, e.return, g);
        }
        try {
          so(5, e, e.return);
        } catch (g) {
          We(e, e.return, g);
        }
      }
      break;
    case 1:
      on(t, e), vn(e), r & 512 && n !== null && hl(n, n.return);
      break;
    case 5:
      if (on(t, e), vn(e), r & 512 && n !== null && hl(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          vo(l, "");
        } catch (g) {
          We(e, e.return, g);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, a = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          a === "input" && o.type === "radio" && o.name != null && zd(l, o), Ts(a, i);
          var u = Ts(a, o);
          for (i = 0; i < s.length; i += 2) {
            var f = s[i], d = s[i + 1];
            f === "style" ? Od(l, d) : f === "dangerouslySetInnerHTML" ? Rd(l, d) : f === "children" ? vo(l, d) : Cu(l, f, d, u);
          }
          switch (a) {
            case "input":
              xs(l, o);
              break;
            case "textarea":
              Dd(l, o);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var m = o.value;
              m != null ? gl(l, !!o.multiple, m, !1) : p !== !!o.multiple && (o.defaultValue != null ? gl(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : gl(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[Co] = o;
        } catch (g) {
          We(e, e.return, g);
        }
      }
      break;
    case 6:
      if (on(t, e), vn(e), r & 4) {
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
      if (on(t, e), vn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        wo(t.containerInfo);
      } catch (g) {
        We(e, e.return, g);
      }
      break;
    case 4:
      on(t, e), vn(e);
      break;
    case 13:
      on(t, e), vn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (lc = Ve())), r & 4 && Hf(e);
      break;
    case 22:
      if (f = n !== null && n.memoizedState !== null, e.mode & 1 ? (mt = (u = mt) || f, on(t, e), mt = u) : on(t, e), vn(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !f && e.mode & 1) for (O = e, f = e.child; f !== null; ) {
          for (d = O = f; O !== null; ) {
            switch (p = O, m = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                so(4, p, p.return);
                break;
              case 1:
                hl(p, p.return);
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
                hl(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  Wf(d);
                  continue;
                }
            }
            m !== null ? (m.return = p, O = m) : Wf(d);
          }
          f = f.sibling;
        }
        e: for (f = null, d = e; ; ) {
          if (d.tag === 5) {
            if (f === null) {
              f = d;
              try {
                l = d.stateNode, u ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = d.stateNode, s = d.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, a.style.display = Ad("display", i));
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
      on(t, e), vn(e), r & 4 && Hf(e);
      break;
    case 21:
      break;
    default:
      on(
        t,
        e
      ), vn(e);
  }
}
function vn(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (ch(n)) {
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
          r.flags & 32 && (vo(l, ""), r.flags &= -33);
          var o = jf(e);
          eu(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, a = jf(e);
          qs(e, a, i);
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
function Iv(e, t, n) {
  O = e, ph(e);
}
function ph(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || di;
      if (!i) {
        var a = l.alternate, s = a !== null && a.memoizedState !== null || mt;
        a = di;
        var u = mt;
        if (di = i, (mt = s) && !u) for (O = l; O !== null; ) i = O, s = i.child, i.tag === 22 && i.memoizedState !== null ? Uf(l) : s !== null ? (s.return = i, O = s) : Uf(l);
        for (; o !== null; ) O = o, ph(o), o = o.sibling;
        O = l, di = a, mt = u;
      }
      Kf(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, O = o) : Kf(e);
  }
}
function Kf(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            mt || wa(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !mt) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : an(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && _f(t, o, r);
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
              _f(t, i, n);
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
                  d !== null && wo(d);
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
        mt || t.flags & 512 && Zs(t);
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
function Wf(e) {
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
function Uf(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            wa(4, t);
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
            Zs(t);
          } catch (s) {
            We(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Zs(t);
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
var Pv = Math.ceil, na = Vn.ReactCurrentDispatcher, nc = Vn.ReactCurrentOwner, en = Vn.ReactCurrentBatchConfig, me = 0, lt = null, Je = null, st = 0, Bt = 0, ml = wr(0), tt = 0, bo = null, Ur = 0, ka = 0, rc = 0, uo = null, Pt = null, lc = 0, bl = 1 / 0, Mn = null, ra = !1, tu = null, pr = null, pi = !1, ir = null, la = 0, co = 0, nu = null, Ii = -1, Pi = 0;
function St() {
  return me & 6 ? Ve() : Ii !== -1 ? Ii : Ii = Ve();
}
function hr(e) {
  return e.mode & 1 ? me & 2 && st !== 0 ? st & -st : dv.transition !== null ? (Pi === 0 && (Pi = Jd()), Pi) : (e = ye, e !== 0 || (e = window.event, e = e === void 0 ? 16 : lp(e.type)), e) : 1;
}
function fn(e, t, n, r) {
  if (50 < co) throw co = 0, nu = null, Error(z(185));
  Ho(e, n, r), (!(me & 2) || e !== lt) && (e === lt && (!(me & 2) && (ka |= n), tt === 4 && lr(e, st)), zt(e, r), n === 1 && me === 0 && !(t.mode & 1) && (bl = Ve() + 500, ga && kr()));
}
function zt(e, t) {
  var n = e.callbackNode;
  dm(e, t);
  var r = Hi(e, e === lt ? st : 0);
  if (r === 0) n !== null && Zc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Zc(n), t === 1) e.tag === 0 ? fv($f.bind(null, e)) : Ep($f.bind(null, e)), av(function() {
      !(me & 6) && kr();
    }), n = null;
    else {
      switch (Zd(r)) {
        case 1:
          n = Fu;
          break;
        case 4:
          n = Gd;
          break;
        case 16:
          n = ji;
          break;
        case 536870912:
          n = Xd;
          break;
        default:
          n = ji;
      }
      n = kh(n, hh.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function hh(e, t) {
  if (Ii = -1, Pi = 0, me & 6) throw Error(z(327));
  var n = e.callbackNode;
  if (Sl() && e.callbackNode !== n) return null;
  var r = Hi(e, e === lt ? st : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = oa(e, r);
  else {
    t = r;
    var l = me;
    me |= 2;
    var o = vh();
    (lt !== e || st !== t) && (Mn = null, bl = Ve() + 500, Rr(e, t));
    do
      try {
        Nv();
        break;
      } catch (a) {
        mh(e, a);
      }
    while (!0);
    Wu(), na.current = o, me = l, Je !== null ? t = 0 : (lt = null, st = 0, t = tt);
  }
  if (t !== 0) {
    if (t === 2 && (l = Ps(e), l !== 0 && (r = l, t = ru(e, l))), t === 1) throw n = bo, Rr(e, 0), lr(e, r), zt(e, Ve()), n;
    if (t === 6) lr(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Fv(l) && (t = oa(e, r), t === 2 && (o = Ps(e), o !== 0 && (r = o, t = ru(e, o))), t === 1)) throw n = bo, Rr(e, 0), lr(e, r), zt(e, Ve()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(z(345));
        case 2:
          Fr(e, Pt, Mn);
          break;
        case 3:
          if (lr(e, r), (r & 130023424) === r && (t = lc + 500 - Ve(), 10 < t)) {
            if (Hi(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              St(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Rs(Fr.bind(null, e, Pt, Mn), t);
            break;
          }
          Fr(e, Pt, Mn);
          break;
        case 4:
          if (lr(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - cn(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = Ve() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Pv(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Rs(Fr.bind(null, e, Pt, Mn), r);
            break;
          }
          Fr(e, Pt, Mn);
          break;
        case 5:
          Fr(e, Pt, Mn);
          break;
        default:
          throw Error(z(329));
      }
    }
  }
  return zt(e, Ve()), e.callbackNode === n ? hh.bind(null, e) : null;
}
function ru(e, t) {
  var n = uo;
  return e.current.memoizedState.isDehydrated && (Rr(e, t).flags |= 256), e = oa(e, t), e !== 2 && (t = Pt, Pt = n, t !== null && lu(t)), e;
}
function lu(e) {
  Pt === null ? Pt = e : Pt.push.apply(Pt, e);
}
function Fv(e) {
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
  for (t &= ~rc, t &= ~ka, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - cn(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function $f(e) {
  if (me & 6) throw Error(z(327));
  Sl();
  var t = Hi(e, 0);
  if (!(t & 1)) return zt(e, Ve()), null;
  var n = oa(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ps(e);
    r !== 0 && (t = r, n = ru(e, r));
  }
  if (n === 1) throw n = bo, Rr(e, 0), lr(e, t), zt(e, Ve()), n;
  if (n === 6) throw Error(z(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Fr(e, Pt, Mn), zt(e, Ve()), null;
}
function oc(e, t) {
  var n = me;
  me |= 1;
  try {
    return e(t);
  } finally {
    me = n, me === 0 && (bl = Ve() + 500, ga && kr());
  }
}
function $r(e) {
  ir !== null && ir.tag === 0 && !(me & 6) && Sl();
  var t = me;
  me |= 1;
  var n = en.transition, r = ye;
  try {
    if (en.transition = null, ye = 1, e) return e();
  } finally {
    ye = r, en.transition = n, me = t, !(me & 6) && kr();
  }
}
function ic() {
  Bt = ml.current, Fe(ml);
}
function Rr(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, iv(n)), Je !== null) for (n = Je.return; n !== null; ) {
    var r = n;
    switch (ju(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Vi();
        break;
      case 3:
        Pl(), Fe(Nt), Fe(gt), Gu();
        break;
      case 5:
        Yu(r);
        break;
      case 4:
        Pl();
        break;
      case 13:
        Fe(Ae);
        break;
      case 19:
        Fe(Ae);
        break;
      case 10:
        Uu(r.type._context);
        break;
      case 22:
      case 23:
        ic();
    }
    n = n.return;
  }
  if (lt = e, Je = e = mr(e.current, null), st = Bt = t, tt = 0, bo = null, rc = ka = Ur = 0, Pt = uo = null, zr !== null) {
    for (t = 0; t < zr.length; t++) if (n = zr[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    zr = null;
  }
  return e;
}
function mh(e, t) {
  do {
    var n = Je;
    try {
      if (Wu(), Ci.current = ta, ea) {
        for (var r = Oe.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        ea = !1;
      }
      if (Wr = 0, rt = et = Oe = null, ao = !1, Io = 0, nc.current = null, n === null || n.return === null) {
        tt = 1, bo = t, Je = null;
        break;
      }
      e: {
        var o = e, i = n.return, a = n, s = t;
        if (t = st, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, f = a, d = f.tag;
          if (!(f.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var p = f.alternate;
            p ? (f.updateQueue = p.updateQueue, f.memoizedState = p.memoizedState, f.lanes = p.lanes) : (f.updateQueue = null, f.memoizedState = null);
          }
          var m = Nf(i);
          if (m !== null) {
            m.flags &= -257, Lf(m, i, a, o, t), m.mode & 1 && bf(o, u, t), t = m, s = u;
            var x = t.updateQueue;
            if (x === null) {
              var g = /* @__PURE__ */ new Set();
              g.add(s), t.updateQueue = g;
            } else x.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              bf(o, u, t), ac();
              break e;
            }
            s = Error(z(426));
          }
        } else if (Le && a.mode & 1) {
          var w = Nf(i);
          if (w !== null) {
            !(w.flags & 65536) && (w.flags |= 256), Lf(w, i, a, o, t), Hu(Fl(s, a));
            break e;
          }
        }
        o = s = Fl(s, a), tt !== 4 && (tt = 2), uo === null ? uo = [o] : uo.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var v = Zp(o, s, t);
              Cf(o, v);
              break e;
            case 1:
              a = s;
              var c = o.type, h = o.stateNode;
              if (!(o.flags & 128) && (typeof c.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (pr === null || !pr.has(h)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var y = qp(o, a, t);
                Cf(o, y);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      yh(n);
    } catch (E) {
      t = E, Je === n && n !== null && (Je = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function vh() {
  var e = na.current;
  return na.current = ta, e === null ? ta : e;
}
function ac() {
  (tt === 0 || tt === 3 || tt === 2) && (tt = 4), lt === null || !(Ur & 268435455) && !(ka & 268435455) || lr(lt, st);
}
function oa(e, t) {
  var n = me;
  me |= 2;
  var r = vh();
  (lt !== e || st !== t) && (Mn = null, Rr(e, t));
  do
    try {
      bv();
      break;
    } catch (l) {
      mh(e, l);
    }
  while (!0);
  if (Wu(), me = n, na.current = r, Je !== null) throw Error(z(261));
  return lt = null, st = 0, tt;
}
function bv() {
  for (; Je !== null; ) gh(Je);
}
function Nv() {
  for (; Je !== null && !rm(); ) gh(Je);
}
function gh(e) {
  var t = wh(e.alternate, e, Bt);
  e.memoizedProps = e.pendingProps, t === null ? yh(e) : Je = t, nc.current = null;
}
function yh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Cv(n, t), n !== null) {
        n.flags &= 32767, Je = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        tt = 6, Je = null;
        return;
      }
    } else if (n = Tv(n, t, Bt), n !== null) {
      Je = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      Je = t;
      return;
    }
    Je = t = e;
  } while (t !== null);
  tt === 0 && (tt = 5);
}
function Fr(e, t, n) {
  var r = ye, l = en.transition;
  try {
    en.transition = null, ye = 1, Lv(e, t, n, r);
  } finally {
    en.transition = l, ye = r;
  }
  return null;
}
function Lv(e, t, n, r) {
  do
    Sl();
  while (ir !== null);
  if (me & 6) throw Error(z(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(z(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (pm(e, o), e === lt && (Je = lt = null, st = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || pi || (pi = !0, kh(ji, function() {
    return Sl(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = en.transition, en.transition = null;
    var i = ye;
    ye = 1;
    var a = me;
    me |= 4, nc.current = null, Mv(e, n), dh(n, e), qm(Ds), Ki = !!zs, Ds = zs = null, e.current = n, Iv(n), lm(), me = a, ye = i, en.transition = o;
  } else e.current = n;
  if (pi && (pi = !1, ir = e, la = l), o = e.pendingLanes, o === 0 && (pr = null), am(n.stateNode), zt(e, Ve()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (ra) throw ra = !1, e = tu, tu = null, e;
  return la & 1 && e.tag !== 0 && Sl(), o = e.pendingLanes, o & 1 ? e === nu ? co++ : (co = 0, nu = e) : co = 0, kr(), null;
}
function Sl() {
  if (ir !== null) {
    var e = Zd(la), t = en.transition, n = ye;
    try {
      if (en.transition = null, ye = 16 > e ? 16 : e, ir === null) var r = !1;
      else {
        if (e = ir, ir = null, la = 0, me & 6) throw Error(z(331));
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
                      so(8, f, o);
                  }
                  var d = f.child;
                  if (d !== null) d.return = f, O = d;
                  else for (; O !== null; ) {
                    f = O;
                    var p = f.sibling, m = f.return;
                    if (uh(f), f === u) {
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
                so(9, o, o.return);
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
                  wa(9, a);
              }
            } catch (E) {
              We(a, a.return, E);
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
        if (me = l, kr(), Sn && typeof Sn.onPostCommitFiberRoot == "function") try {
          Sn.onPostCommitFiberRoot(da, e);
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
function Vf(e, t, n) {
  t = Fl(n, t), t = Zp(e, t, 1), e = dr(e, t, 1), t = St(), e !== null && (Ho(e, 1, t), zt(e, t));
}
function We(e, t, n) {
  if (e.tag === 3) Vf(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Vf(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (pr === null || !pr.has(r))) {
        e = Fl(n, e), e = qp(t, e, 1), t = dr(t, e, 1), e = St(), t !== null && (Ho(t, 1, e), zt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function zv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = St(), e.pingedLanes |= e.suspendedLanes & n, lt === e && (st & n) === n && (tt === 4 || tt === 3 && (st & 130023424) === st && 500 > Ve() - lc ? Rr(e, 0) : rc |= n), zt(e, t);
}
function xh(e, t) {
  t === 0 && (e.mode & 1 ? (t = ri, ri <<= 1, !(ri & 130023424) && (ri = 4194304)) : t = 1);
  var n = St();
  e = Wn(e, t), e !== null && (Ho(e, t, n), zt(e, n));
}
function Dv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), xh(e, n);
}
function Bv(e, t) {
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
  r !== null && r.delete(t), xh(e, n);
}
var wh;
wh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Nt.current) bt = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return bt = !1, Ev(e, t, n);
    bt = !!(e.flags & 131072);
  }
  else bt = !1, Le && t.flags & 1048576 && Tp(t, Gi, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Mi(e, t), e = t.pendingProps;
      var l = _l(t, gt.current);
      kl(t, n), l = Ju(null, t, r, e, l, n);
      var o = Zu();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Lt(r) ? (o = !0, Qi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Vu(t), l.updater = xa, t.stateNode = l, l._reactInternals = t, Us(t, r, e, n), t = Qs(null, t, r, !0, o, n)) : (t.tag = 0, Le && o && Ou(t), wt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Mi(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Av(r), e = an(r, e), l) {
          case 0:
            t = Vs(null, t, r, e, n);
            break e;
          case 1:
            t = Bf(null, t, r, e, n);
            break e;
          case 11:
            t = zf(null, t, r, e, n);
            break e;
          case 14:
            t = Df(null, t, r, an(r.type, e), n);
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
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), Vs(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), Bf(e, t, r, l, n);
    case 3:
      e: {
        if (rh(t), e === null) throw Error(z(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, Fp(e, t), Zi(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Fl(Error(z(423)), t), t = Rf(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Fl(Error(z(424)), t), t = Rf(e, t, r, n, l);
          break e;
        } else for (jt = fr(t.stateNode.containerInfo.firstChild), Ht = t, Le = !0, un = null, n = Ip(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Ml(), r === l) {
            t = Un(e, t, n);
            break e;
          }
          wt(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return bp(t), e === null && Hs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Bs(r, l) ? i = null : o !== null && Bs(r, o) && (t.flags |= 32), nh(e, t), wt(e, t, i, n), t.child;
    case 6:
      return e === null && Hs(t), null;
    case 13:
      return lh(e, t, n);
    case 4:
      return Qu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Il(t, null, r, n) : wt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), zf(e, t, r, l, n);
    case 7:
      return wt(e, t, t.pendingProps, n), t.child;
    case 8:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, _e(Xi, r._currentValue), r._currentValue = i, o !== null) if (dn(o.value, i)) {
          if (o.children === l.children && !Nt.current) {
            t = Un(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var a = o.dependencies;
          if (a !== null) {
            i = o.child;
            for (var s = a.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = Dn(-1, n & -n), s.tag = 2;
                  var u = o.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var f = u.pending;
                    f === null ? s.next = s : (s.next = f.next, f.next = s), u.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Ks(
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
            i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), Ks(i, n, t), i = o.sibling;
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
      return l = t.type, r = t.pendingProps.children, kl(t, n), l = tn(l), r = r(l), t.flags |= 1, wt(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = an(r, t.pendingProps), l = an(r.type, l), Df(e, t, r, l, n);
    case 15:
      return eh(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : an(r, l), Mi(e, t), t.tag = 1, Lt(r) ? (e = !0, Qi(t)) : e = !1, kl(t, n), Jp(t, r, l), Us(t, r, l, n), Qs(null, t, r, !0, e, n);
    case 19:
      return oh(e, t, n);
    case 22:
      return th(e, t, n);
  }
  throw Error(z(156, t.tag));
};
function kh(e, t) {
  return Yd(e, t);
}
function Rv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Zt(e, t, n, r) {
  return new Rv(e, t, n, r);
}
function sc(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Av(e) {
  if (typeof e == "function") return sc(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Mu) return 11;
    if (e === Iu) return 14;
  }
  return 2;
}
function mr(e, t) {
  var n = e.alternate;
  return n === null ? (n = Zt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Fi(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") sc(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case ol:
      return Ar(n.children, l, o, t);
    case _u:
      i = 8, l |= 8;
      break;
    case hs:
      return e = Zt(12, n, t, l | 2), e.elementType = hs, e.lanes = o, e;
    case ms:
      return e = Zt(13, n, t, l), e.elementType = ms, e.lanes = o, e;
    case vs:
      return e = Zt(19, n, t, l), e.elementType = vs, e.lanes = o, e;
    case bd:
      return Sa(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Pd:
          i = 10;
          break e;
        case Fd:
          i = 9;
          break e;
        case Mu:
          i = 11;
          break e;
        case Iu:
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
function Ar(e, t, n, r) {
  return e = Zt(7, e, r, t), e.lanes = n, e;
}
function Sa(e, t, n, r) {
  return e = Zt(22, e, r, t), e.elementType = bd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function is(e, t, n) {
  return e = Zt(6, e, null, t), e.lanes = n, e;
}
function as(e, t, n) {
  return t = Zt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Ov(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ha(0), this.expirationTimes = Ha(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ha(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function uc(e, t, n, r, l, o, i, a, s) {
  return e = new Ov(e, t, n, a, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Zt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Vu(o), e;
}
function jv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: ll, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Sh(e) {
  if (!e) return gr;
  e = e._reactInternals;
  e: {
    if (Gr(e) !== e || e.tag !== 1) throw Error(z(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Lt(t.type)) {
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
    if (Lt(n)) return Sp(e, n, t);
  }
  return t;
}
function Eh(e, t, n, r, l, o, i, a, s) {
  return e = uc(n, r, !0, e, l, o, i, a, s), e.context = Sh(null), n = e.current, r = St(), l = hr(n), o = Dn(r, l), o.callback = t ?? null, dr(n, o, l), e.current.lanes = l, Ho(e, l, r), zt(e, r), e;
}
function Ea(e, t, n, r) {
  var l = t.current, o = St(), i = hr(l);
  return n = Sh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Dn(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = dr(l, t, i), e !== null && (fn(e, l, i, o), Ti(e, l, i)), i;
}
function ia(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Qf(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function cc(e, t) {
  Qf(e, t), (e = e.alternate) && Qf(e, t);
}
function Hv() {
  return null;
}
var Th = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function fc(e) {
  this._internalRoot = e;
}
Ta.prototype.render = fc.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(z(409));
  Ea(e, t, null, null);
};
Ta.prototype.unmount = fc.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    $r(function() {
      Ea(null, e, null, null);
    }), t[Kn] = null;
  }
};
function Ta(e) {
  this._internalRoot = e;
}
Ta.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = tp();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < rr.length && t !== 0 && t < rr[n].priority; n++) ;
    rr.splice(n, 0, e), n === 0 && rp(e);
  }
};
function dc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Ca(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Yf() {
}
function Kv(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = ia(i);
        o.call(u);
      };
    }
    var i = Eh(t, r, e, 0, null, !1, !1, "", Yf);
    return e._reactRootContainer = i, e[Kn] = i.current, Eo(e.nodeType === 8 ? e.parentNode : e), $r(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function() {
      var u = ia(s);
      a.call(u);
    };
  }
  var s = uc(e, 0, !1, null, null, !1, !1, "", Yf);
  return e._reactRootContainer = s, e[Kn] = s.current, Eo(e.nodeType === 8 ? e.parentNode : e), $r(function() {
    Ea(t, s, n, r);
  }), s;
}
function _a(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var a = l;
      l = function() {
        var s = ia(i);
        a.call(s);
      };
    }
    Ea(t, i, e, l);
  } else i = Kv(n, t, e, l, r);
  return ia(i);
}
qd = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = ql(t.pendingLanes);
        n !== 0 && (bu(t, n | 1), zt(t, Ve()), !(me & 6) && (bl = Ve() + 500, kr()));
      }
      break;
    case 13:
      $r(function() {
        var r = Wn(e, 1);
        if (r !== null) {
          var l = St();
          fn(r, e, 1, l);
        }
      }), cc(e, 1);
  }
};
Nu = function(e) {
  if (e.tag === 13) {
    var t = Wn(e, 134217728);
    if (t !== null) {
      var n = St();
      fn(t, e, 134217728, n);
    }
    cc(e, 134217728);
  }
};
ep = function(e) {
  if (e.tag === 13) {
    var t = hr(e), n = Wn(e, t);
    if (n !== null) {
      var r = St();
      fn(n, e, t, r);
    }
    cc(e, t);
  }
};
tp = function() {
  return ye;
};
np = function(e, t) {
  var n = ye;
  try {
    return ye = e, t();
  } finally {
    ye = n;
  }
};
_s = function(e, t, n) {
  switch (t) {
    case "input":
      if (xs(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = va(r);
            if (!l) throw Error(z(90));
            Ld(r), xs(r, l);
          }
        }
      }
      break;
    case "textarea":
      Dd(e, n);
      break;
    case "select":
      t = n.value, t != null && gl(e, !!n.multiple, t, !1);
  }
};
Kd = oc;
Wd = $r;
var Wv = { usingClientEntryPoint: !1, Events: [Wo, ul, va, jd, Hd, oc] }, Ql = { findFiberByHostInstance: Lr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Uv = { bundleType: Ql.bundleType, version: Ql.version, rendererPackageName: Ql.rendererPackageName, rendererConfig: Ql.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Vn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Vd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Ql.findFiberByHostInstance || Hv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var hi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!hi.isDisabled && hi.supportsFiber) try {
    da = hi.inject(Uv), Sn = hi;
  } catch {
  }
}
$t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Wv;
$t.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!dc(t)) throw Error(z(200));
  return jv(e, t, null, n);
};
$t.createRoot = function(e, t) {
  if (!dc(e)) throw Error(z(299));
  var n = !1, r = "", l = Th;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = uc(e, 1, !1, null, null, n, !1, r, l), e[Kn] = t.current, Eo(e.nodeType === 8 ? e.parentNode : e), new fc(t);
};
$t.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(z(188)) : (e = Object.keys(e).join(","), Error(z(268, e)));
  return e = Vd(t), e = e === null ? null : e.stateNode, e;
};
$t.flushSync = function(e) {
  return $r(e);
};
$t.hydrate = function(e, t, n) {
  if (!Ca(t)) throw Error(z(200));
  return _a(null, e, t, !0, n);
};
$t.hydrateRoot = function(e, t, n) {
  if (!dc(e)) throw Error(z(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = Th;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Eh(t, null, e, 1, n ?? null, l, !1, o, i), e[Kn] = t.current, Eo(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new Ta(t);
};
$t.render = function(e, t, n) {
  if (!Ca(t)) throw Error(z(200));
  return _a(null, e, t, !1, n);
};
$t.unmountComponentAtNode = function(e) {
  if (!Ca(e)) throw Error(z(40));
  return e._reactRootContainer ? ($r(function() {
    _a(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Kn] = null;
    });
  }), !0) : !1;
};
$t.unstable_batchedUpdates = oc;
$t.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Ca(n)) throw Error(z(200));
  if (e == null || e._reactInternals === void 0) throw Error(z(38));
  return _a(e, t, n, !1, r);
};
$t.version = "18.3.1-next-f1338f8080-20240426";
function Ch() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ch);
    } catch (e) {
      console.error(e);
    }
}
Ch(), Cd.exports = $t;
var $v = Cd.exports, _h, Gf = $v;
_h = Gf.createRoot, Gf.hydrateRoot;
var Ma = "https://qt.gtimg.cn/q=", ss = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Vv = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", $o = "b2884a393a59ad64002292a3e90d46a5", Mh = {}, te = {}, Or = localStorage.getItem("show5dVolume") !== "false", pc = "priceAlerts";
function Xr() {
  try {
    var e = JSON.parse(localStorage.getItem(pc) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function hc(e) {
  if (localStorage.setItem(pc, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  zc();
}
function Qv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: Yn(),
    groups: Bn,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: Xr()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
  n.href = URL.createObjectURL(t), n.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", n.click(), setTimeout(function() {
    URL.revokeObjectURL(n.href);
  }, 1e3);
  var r = document.getElementById("backupStatus");
  r && (r.textContent = "已导出 " + e.list.length + " 只自选股", r.style.color = "#12b76a");
}
function Yv(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        No = l.list.slice(), Array.isArray(l.groups) && (Bn = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(pc, JSON.stringify(l.alerts)), be = null, localStorage.removeItem("wlCurrentGroup");
        var o = Zr(["watchlistSet"]);
        o && Promise.resolve(o.call(yr.api, {
          symbols: No.map(function(i) {
            return { symbol: i };
          }),
          groups: Bn.map(function(i, a) {
            return { id: Al(i.name) || "imp" + a, name: i.name };
          })
        })).then(function() {
          return qr();
        }), Lc(), r && (r.textContent = "已导入 " + l.list.length + " 只自选股" + (o ? "" : "(宿主未开放写入, 仅本次会话生效)"), r.style.color = "#12b76a");
      } catch (i) {
        r && (r.textContent = "导入失败: " + (i.message || i), r.style.color = "#f04438");
      }
      e.value = "";
    }, n.readAsText(t);
  }
}
function Ia() {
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
function mc() {
  var e = document.getElementById("tradeStatus");
  if (e) {
    var t = Dt();
    e.innerHTML = '<span style="width:7px;height:7px;border-radius:999px;background:' + (t ? "#22c55e" : "#8b93a3") + ';display:inline-block"></span><span style="color:' + (t ? "var(--text)" : "var(--muted)") + '">' + (t ? "实时中" : "已收盘") + "</span>";
  }
}
function Dt(e) {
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
var Gv = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function Jr(e) {
  return e ? Gv.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function Sr(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || Jr(e) : !0;
}
function vc(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function Pa(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function Tn(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Fa(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var n = JSON.parse(t);
    return n ? n.data : null;
  } catch {
    return null;
  }
}
var fo = [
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
function Qn(e) {
  var t = e.getBoundingClientRect(), n = window.devicePixelRatio || 1, r = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, l = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(r * n), e.height = Math.round(l * n);
  var o = e.getContext("2d");
  return o.resetTransform && o.resetTransform(), o.scale(n, n), { ctx: o, w: r, h: l, dpr: n };
}
var Xv = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], No = Xv.slice(), Bl = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function Yn() {
  return No;
}
function Jv(e) {
  No = e.slice();
}
function El(e) {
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
function gc(e, t) {
  var n = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function Rl(e, t) {
  var n = String(e).split("."), r = n[0], l = n[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + r : "hk" + r : l === "US" ? "us" + r : l === "BJ" ? "bj" + r : l === "SH" ? "sh" + r : l === "SZ" ? "sz" + r : e;
}
function Vo(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var a = l.startsWith("us"), s = l.startsWith("hk") || l.startsWith("r_hk") || !a && i.length === 5, u = a ? i.split(".")[0] + ".US" : i + (s ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        a && (Mh[u] = i);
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
function Ih(e) {
  for (var t = [], n = 0; n < e.length; n += 50)
    t.push(e.slice(n, n + 50).map(function(r) {
      return Rl(r, !0);
    }).join(","));
  return Promise.all(t.map(function(r) {
    return fetch(Ma + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(l) {
      return l.arrayBuffer();
    }).then(function(l) {
      try {
        return new TextDecoder("gbk").decode(l);
      } catch {
        return new TextDecoder("utf-8").decode(l);
      }
    }).then(Vo);
  })).then(function(r) {
    return [].concat.apply([], r);
  });
}
function Ph() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(Ma + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
    fo.forEach(function(o) {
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
    }), ou();
  }).catch(function() {
    ou();
  });
}
function ou() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    fo.forEach(function(n) {
      var r = n.change_pct > 0 ? "up" : n.change_pct < 0 ? "down" : "flat", l = n.change_pct > 0 ? "+" : "", o = n.code === "000001.SH" && n.price ? n.price.toFixed(2) : "", i = n.change_pct != null && !isNaN(n.change_pct) ? l + n.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + r + `" onclick="openIndexModal('` + n.code + `')" title="` + n.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + n.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + n.code + "', '" + n.name + `')" style="cursor:pointer">` + n.shortName + '</span><span class="ib-val">' + o + '</span><span class="ib-pct" title="' + n.name + ' · 点击查看分时图">' + i + "</span></div>";
    }), e.innerHTML = t;
  }
}
function Zv(e) {
  for (var t = null, n = 0; n < fo.length; n++)
    if (fo[n].code === e) {
      t = fo[n];
      break;
    }
  t && ba(t.code, t.name, t.last_close || 0);
}
function Gn() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("moneyflow.api") || localStorage.getItem("wl.proxyBase");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var Xf = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function Qo(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= Xf.length) {
      r(null);
      return;
    }
    var i = Xf[l++], a = !1, s = null, u = document.createElement("script");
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
function iu(e, t) {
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
function yc(e, t) {
  var n = te[e];
  if (n && n.prices && n.prices.length > 0 && n.priceTs && (!Dt(e) || Date.now() - n.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(n);
  if (e === "N225" || e === "KS11") {
    let s = function(d) {
      if (!d || !d.data || !d.data.trends)
        return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
      for (var p = d.data.trends, m = [], x = [], g = [], w = [], v = +d.data.preClose || 0, c = 0; c < p.length; c++) {
        var h = p[c].split(","), y = (h[0].split(" ")[1] || "").replace(":", "");
        w.push(y), m.push(parseFloat(h[2]) || 0), x.push(parseFloat(h[6]) || 0), g.push(parseFloat(h[5]) || 0);
      }
      var E = { prices: m, amounts: x, cumVols: g, rawTimes: w, last_close: v, turnover_pct: 0 };
      return te[e] = Object.assign({}, E, { priceTs: Date.now() }), E;
    }, u = function() {
      var d = "/api/qt/stock/trends2/get?secid=" + r + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=1&iscr=0&ut=" + $o;
      return new Promise(function(p) {
        Qo(d, "cb_idx_trends_" + Date.now(), 4e3, function(m) {
          p(s(m));
        });
      });
    }, f = function() {
      var d = Gn();
      return fetch(d + "/em/trends?secid=" + r + "&ndays=1", { cache: "no-cache" }).then(function(p) {
        return p.json();
      }).then(function(p) {
        return p && p.data && p.data.trends && p.data.trends.length ? s({ data: p.data }) : qv(r).then(function(m) {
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
    return fetch(ss + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
      return d.json();
    }).then(function(d) {
      for (var p = d && d.code === 0 && d.data ? d.data[l] || {} : {}, m = (p.data || {}).data || [], x = [], g = [], w = [], v = [], c = 0, h = 0; h < m.length; h++) {
        var y = m[h].split(" ");
        if (!(y.length < 4)) {
          v.push(y[0]), x.push(+y[1]);
          var E = +y[2] || 0, k = +y[3] || 0;
          w.push(E), g.push(Math.max(0, k - c)), c = k;
        }
      }
      if (x.length) {
        var T = (p.qt || {})[l] || [], _ = { prices: x, amounts: g, cumVols: w, rawTimes: v, last_close: T.length > 4 && +T[4] || 0, turnover_pct: 0 };
        return te[e] = Object.assign({}, _, { priceTs: Date.now() }), _;
      }
      return f();
    }).catch(function() {
      return f();
    });
  }
  var o = Rl(e, !1);
  if (to[e] && Date.now() < to[e]) return Promise.resolve(i());
  function i() {
    return to[e] > Date.now() || (to[e] = Date.now() + 6e4), { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function a(s) {
    return te[e] || (te[e] = {}), Object.assign(te[e], s, { priceTs: Date.now() }), s;
  }
  return fetch(ss + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(s) {
    return s.json();
  }).then(function(s) {
    var u = iu(s, o);
    return u && u.prices.length ? a(u) : o === "sh000680" ? fetch(ss + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.json();
    }).then(function(f) {
      var d = iu(f, "sh000688");
      return d && d.prices.length ? (d.turnover_pct = 0, a(d)) : i();
    }) : i();
  });
}
function Fh(e, t) {
  if (!Dt(e) && te[e] && te[e].day5Trends) {
    t(te[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = Rl(e, !1);
  fetch(Vv + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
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
            var E = g + " " + y.substring(0, 2) + ":" + y.substring(2, 4), k = parseFloat(h[1]) || 0, T = parseFloat(h[2]) || 0, _ = c === 0 ? T : Math.max(0, T - w);
            w = T;
            var b = 0;
            if (h.length >= 4 && parseFloat(h[3]) > 0) {
              var I = parseFloat(h[3]);
              b = c === 0 ? I : Math.max(0, I - v), v = I;
            } else
              b = _ * (n ? 1 : 100) * k;
            u.push(E + "," + k + "," + k + "," + k + "," + k + "," + _ + "," + b + "," + k);
          }
        }
      }
    }), !u.length) throw new Error("trends empty");
    var f = { trends: u };
    te[e] || (te[e] = {}), te[e].day5Trends = f, Tn("trends5d_" + e, f), t(f);
  }).catch(function() {
    if (r) {
      t(te[e] && te[e].day5Trends || null);
      return;
    }
    bh(e, t);
  });
}
function bh(e, t) {
  var n = Fa("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", a = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, s = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = Gn(), f = "/api/qt/stock/trends2/get?secid=" + a + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + $o;
  fetch(u + "/em/trends?secid=" + a + "&ndays=5", { cache: "no-cache" }).then(function(d) {
    return d.json();
  }).then(function(d) {
    if (!d || !d.data || !d.data.trends) throw new Error("proxy empty");
    te[e] || (te[e] = {}), te[e].day5Trends = d.data, Tn("trends5d_" + e, d.data), t(d.data);
  }).catch(function() {
    Qo(f, s, 9e3, function(d) {
      if (!d || !d.data || !d.data.trends) {
        t(n || null);
        return;
      }
      te[e] || (te[e] = {}), te[e].day5Trends = d.data, Tn("trends5d_" + e, d.data), t(d.data);
    });
  });
}
var kt = "", po = "em", Ke = { em: 0, tdx: 0, jsonp: 0 }, xc = "";
function wc(e, t) {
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
        Tn("fflow_" + e, r);
      } catch {
      }
    }
  }
  if (!Dt(e) && te[e] && te[e].fundFlow && te[e].fundFlow.length > 0) {
    kt = "", t(te[e].fundFlow);
    return;
  }
  if (te[e] && te[e].fundFlow && te[e].flowTs && n - te[e].flowTs < 1e4) {
    t(te[e].fundFlow);
    return;
  }
  Nh(e, t);
}
function Nh(e, t) {
  var n = Fa("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + $o, f = Gn(), d = Date.now(), p = Ke.em <= d, m = Ke.tdx <= d, x = Ke.jsonp <= d, g = function() {
    kt = kt || "东财数据不可用", t(n && n.length > 0 ? n : []);
  }, w = function() {
    if (!x) {
      g();
      return;
    }
    Qo(u, s, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        Ke.jsonp = Date.now() + 18e4, g();
        return;
      }
      Ke.jsonp = 0, kt = "", po = "em";
      for (var h = [], y = c.data.klines, E = 0; E < y.length; E++) {
        var k = y[E].split(",");
        if (!(k.length < 6)) {
          var T = k[0].split(" ")[1] || k[0];
          h.push({
            time: T.replace(":", ""),
            timeFull: T,
            mIdx: ho(T, "cn"),
            main: parseFloat(k[1]) || 0,
            small: parseFloat(k[2]) || 0,
            mid: parseFloat(k[3]) || 0,
            large: parseFloat(k[4]) || 0,
            super: parseFloat(k[5]) || 0
          });
        }
      }
      te[e] || (te[e] = {}), te[e].fundFlow = h, te[e].flowTs = Date.now(), Tn("fflow_" + e, h), t(h);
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
      if (h.length < 2 || y !== Ia()) {
        Ke.tdx = Date.now() + 18e4, w();
        return;
      }
      Ke.tdx = 0, xc = y, po = "tdx";
      for (var E = [], k = 0; k < h.length; k++) {
        var T = String(h[k].date || ""), _ = T.split(" ")[1] || T;
        E.push({
          time: _.replace(":", ""),
          timeFull: _,
          mIdx: ho(_, "cn"),
          main: parseFloat(h[k].main) || 0,
          small: parseFloat(h[k].small) || 0,
          mid: parseFloat(h[k].medium) || 0,
          large: parseFloat(h[k].large) || 0,
          super: parseFloat(h[k].super) || 0,
          approx: !0
        });
      }
      kt = "", te[e] || (te[e] = {}), te[e].fundFlow = E, te[e].flowTs = Date.now(), Tn("fflow_" + e, E), t(E);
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
    Ke.em = 0, po = "em";
    for (var y = [], E = 0; E < h.length; E++) {
      var k = String(h[E].date || ""), T = k.split(" ")[1] || k;
      y.push({
        time: T.replace(":", ""),
        timeFull: T,
        mIdx: ho(T, "cn"),
        main: parseFloat(h[E].main) || 0,
        small: parseFloat(h[E].small) || 0,
        mid: parseFloat(h[E].medium) || 0,
        large: parseFloat(h[E].large) || 0,
        super: parseFloat(h[E].super) || 0
      });
    }
    kt = "", te[e] || (te[e] = {}), te[e].fundFlow = y, te[e].flowTs = Date.now(), Tn("fflow_" + e, y), t(y);
  }).catch(function() {
    Ke.em = Date.now() + 18e4, v();
  });
}
function Lh(e, t) {
  if (Sr(e)) {
    t(null);
    return;
  }
  zh(e, t);
}
function zh(e, t) {
  var n = Fa("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + $o, f = Gn(), d = Date.now(), p = Ke.em <= d, m = Ke.tdx <= d, x = Ke.jsonp <= d, g = function() {
    t(n || null);
  }, w = function() {
    if (!x) {
      g();
      return;
    }
    Qo(u, s, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        Ke.jsonp = Date.now() + 18e4, g();
        return;
      }
      Ke.jsonp = 0;
      for (var h = {}, y = 0; y < c.data.klines.length; y++) {
        var E = c.data.klines[y].split(",");
        if (!(E.length < 6)) {
          var k = E[0].trim(), T = {
            main: parseFloat(E[1]) || 0,
            small: parseFloat(E[2]) || 0,
            mid: parseFloat(E[3]) || 0,
            large: parseFloat(E[4]) || 0,
            super: parseFloat(E[5]) || 0
          };
          h[k] = T, h[k.replace(/-/g, "")] = T;
        }
      }
      Tn("dfflow_" + e, h), t(h);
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
      for (var y = {}, E = 0; E < h.length; E++) {
        var k = String(h[E].date || "").trim();
        if (k) {
          var T = {
            main: parseFloat(h[E].main) || 0,
            small: parseFloat(h[E].small) || 0,
            mid: parseFloat(h[E].medium) || 0,
            large: parseFloat(h[E].large) || 0,
            super: parseFloat(h[E].super) || 0,
            approx: !0
          };
          y[k] = T, y[k.replace(/-/g, "")] = T;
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
    for (var y = {}, E = 0; E < h.length; E++) {
      var k = String(h[E].date || "").trim();
      if (k) {
        var T = {
          main: parseFloat(h[E].main) || 0,
          small: parseFloat(h[E].small) || 0,
          mid: parseFloat(h[E].medium) || 0,
          large: parseFloat(h[E].large) || 0,
          super: parseFloat(h[E].super) || 0
        };
        y[k] = T, y[k.replace(/-/g, "")] = T;
      }
    }
    Tn("dfflow_" + e, y), t(y);
  }).catch(function() {
    Ke.em = Date.now() + 18e4, v();
  });
}
function Dh(e, t, n) {
  return kc(e, t, n || "1");
}
function kc(e, t, n) {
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
  var i = Gn();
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
              Sc(e).then(function(v) {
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
        }, g.src = p + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + n + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + $o + "&cb=" + r + "&_=" + Date.now(), _r(g);
      }
      d();
    });
  });
}
function qv(e) {
  var t = e === "100.N225" ? "^N225" : e === "100.KS11" ? "^KS11" : null;
  if (!t) return Promise.resolve(null);
  var n = Gn();
  return fetch(n + "/yahoo/kline?symbol=" + encodeURIComponent(t) + "&range=1d&interval=1m", { cache: "no-cache" }).then(function(r) {
    return r.json();
  }).then(function(r) {
    return r && r.rows && r.rows.length >= 2 ? { rows: r.rows, preClose: r.preClose || 0 } : null;
  }).catch(function() {
    return null;
  });
}
function Sc(e) {
  var t = Gn();
  return fetch(t + "/em/kline?secid=" + encodeURIComponent(e) + "&lmt=500&klt=101&fqt=1", { cache: "no-cache" }).then(function(n) {
    return n.json();
  }).then(function(n) {
    return n && n.rows || [];
  }).catch(function() {
    return [];
  });
}
function Yo(e, t) {
  t = t || "day";
  var n = Rl(e, !1), r = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), o = Jr(e);
  if (o && (e === "N225" || e === "KS11") && (n = "gz" + e), l) {
    var i = Mh[e];
    return i ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + i + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      if (!p || p.code !== 0) return [];
      var m = (p.data || {})["us" + i] || {}, x = m[t] || m["qfq" + t] || [];
      return x.map(function(g) {
        var w = +g[1], v = +g[2], c = +g[3], h = +g[4], y = +g[5] || 0, E = (w + v + c + h) / 4, k = +g[6], T = k && !isNaN(k) && k > 0 ? k : y * E;
        return { date: g[0], open: w, close: v, high: c, low: h, vol: y, amt: T };
      });
    }).catch(function() {
      return [];
    }) : fetch(Ma + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.text();
    }).then(function(p) {
      return Vo(p), Yo(e, t);
    }).catch(function() {
      return [];
    });
  }
  function a() {
    var p = e === "N225" || e === "KS11", m = p ? "100." + e : r ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], x = o ? Dh(m, "101").then(function(g) {
      return g && g.length ? g : Sc(m);
    }) : kc(m, "101", "1");
    return p ? x.then(function(g) {
      var w = Gn();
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
      var w = +g[1], v = +g[2], c = +g[3], h = +g[4], y = +g[5] || 0, E = (w + v + c + h) / 4, k = +g[6], T = k && !isNaN(k) && k > 0 ? k : y * (r ? 1 : 100) * E;
      return { date: g[0], open: w, close: v, high: c, low: h, vol: y, amt: T };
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
var Jf = {};
function Bh(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = su[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = Jf[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : Yo(t._fc).then(function(i) {
        return i && i.length && (Jf[t._fc] = { ts: Date.now(), data: i }), i;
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
var xe = [], Lo = "change_pct", Nn = !0, jr = [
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
], $n = {};
jr.forEach(function(e) {
  $n[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  $n[e] = !1;
});
function eg() {
  Nn = !Nn, document.getElementById("sortDirBtn").textContent = Nn ? "↓ 降序" : "↑ 升序", pn();
}
function Ec() {
  var e = "";
  jr.forEach(function(r) {
    var l = !!$n[r.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + r.k + `')">` + r.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var n = jr.filter(function(r) {
      return !!$n[r.k];
    }).length;
    t.innerHTML = "显示列(" + n + "/" + jr.length + ") ▾";
  }
}
function tg(e) {
  $n[e] = !$n[e], Ec(), pn();
}
function ng(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", aa);
    }, 0) : document.removeEventListener("click", aa);
  }
}
function aa() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", aa);
}
function Rh(e, t) {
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
function Ah(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function Oh() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return xe.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var a = t[Lo] || 0, s = n[Lo] || 0;
    return Nn ? s - a : a - s;
  });
}
function jh() {
  var e = ["140px", "120px"];
  return jr.forEach(function(t) {
    $n[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function pn() {
  Go();
  var e = jh(), t = Oh(), n = be ? Tr(be) : null;
  n && (t = t.filter(function(i) {
    return n.codes.indexOf(i._fc) >= 0;
  }));
  var r = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  r += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', jr.forEach(function(i) {
    if ($n[i.k]) {
      if (i.k === "kthumb") {
        r += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var a = i.k === Lo ? '<span class="smark">' + (Nn ? "▼" : "▲") + "</span>" : "";
      r += `<div class="col-cell header-cell" onclick="doSort('` + i.k + `')"` + (i.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + i.l + a + "</div>";
    }
  }), r += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var l = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), o = !1;
  t.forEach(function(i) {
    var a = i._fc, s = l.indexOf(a) >= 0;
    !o && !s && t.filter(function(u) {
      return l.indexOf(u._fc) >= 0;
    }).length > 0 && (r += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', o = !0), r += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', r += `<div class="col-name" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (i.name || i.symbol) + gc(a, ".52em") + '</div><div class="scode">' + a + "</div></div>", r += `<div class="col-spark" onclick="openSparkModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + i.symbol + '"></canvas></div>', jr.forEach(function(u) {
      if ($n[u.k]) {
        if (u.k === "kthumb") {
          r += `<div class="col-cell" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + i.symbol + '"></canvas></div>';
          return;
        }
        var f = i[u.k], d = u.k === "change_5d", p = "col-cell " + (u.c || "") + " " + Ah(u.k, f) + (d ? " col-5d-btn" : "");
        r += '<div class="' + p + '"' + (d ? ` onclick="open5DayModal('` + a + "','" + (i.name || i.symbol) + `')"` : "") + ">" + Rh(f, u.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + a + `',event)" style="cursor:pointer;color:` + (s ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + a + "','" + Rn(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var a = document.getElementById("sp_" + i.symbol);
    a && Wh(i._fc, a);
  }), t.forEach(function(i) {
    var a = document.getElementById("kt_" + i.symbol);
    a && _c(i._fc, a);
  });
}
function rg(e) {
  e !== "kthumb" && (Lo === e ? Nn = !Nn : (Lo = e, Nn = !0), document.getElementById("sortDirBtn").textContent = Nn ? "↓ 降序" : "↑ 升序", pn());
}
var Bn = [], au = {}, be = localStorage.getItem("wlCurrentGroup") || null;
Tr(be) || (be = null);
function lg() {
  return Bn;
}
function og() {
}
function Tc() {
  var e = {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function Al(e) {
  return au[e] || null;
}
function Ft(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Rn(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function Tr(e) {
  if (e == null) return null;
  for (var t = 0; t < Bn.length; t++)
    if (Bn[t].name === e) return Bn[t];
  return null;
}
function Go() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = Yn(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (be === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    Bn.forEach(function(l) {
      r += '<span class="group-chip' + (be === l.name ? " on" : "") + `" onclick="selectGroup('` + Rn(l.name) + `')">` + Ft(l.name) + " (" + n(l) + ")" + (be === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, Cc();
  }
}
function Cc() {
  var e = document.getElementById("tableWrap");
  if (e && Ne && !Jo()) {
    var t = Ne.getBoundingClientRect(), n = window.innerHeight;
    try {
      for (var r = Ne.parentElement; r && r !== document.documentElement; ) {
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
    var i = t.width && Ne.clientWidth ? t.width / Ne.clientWidth : 1;
    (!isFinite(i) || i <= 0) && (i = 1);
    var a = (n - t.top) / i - 2;
    a > 0 && Math.abs(Ne.clientHeight - a) > 2 && (Ne.style.minHeight = Math.ceil(a) + "px");
    var s = Math.max(200, Math.ceil((n - e.getBoundingClientRect().top) / i) - 2), u = parseFloat(e.style.height) || 0;
    Math.abs(u - s) > 1 && (e.style.height = s + "px");
  }
}
function Hh(e) {
  be = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), Go(), pn();
}
function ig() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (Tr(e)) {
      alert("分组「" + e + "」已存在"), Hh(e);
      return;
    }
    var t = Zr(["watchlistGroupCreate"]);
    if (!t) {
      alert(Bl);
      return;
    }
    Promise.resolve(t.call(yr.api, e)).then(function() {
      return qr();
    }).catch(function(n) {
      alert("创建失败: " + (n && n.message || n));
    });
  }
}
function ag() {
  if (!Tc()) {
    alert(Bl);
    return;
  }
  if (be) {
    var e = be, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (Tr(t)) {
        alert("已存在同名分组");
        return;
      }
      var n = Zr(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(n.call(yr.api, Al(e), t)).then(function() {
        return be = t, localStorage.setItem("wlCurrentGroup", t), qr();
      }).catch(function(r) {
        alert("重命名失败: " + (r && r.message || r));
      });
    }
  }
}
function sg() {
  if (!Tc()) {
    alert(Bl);
    return;
  }
  if (be && confirm("删除分组「" + be + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Zr(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(yr.api, Al(be))).then(function() {
      return be = null, localStorage.removeItem("wlCurrentGroup"), qr();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function ug() {
  var e = Tr(be);
  if (e) {
    var t = Yn(), n = {};
    xe.forEach(function(i) {
      n[i._fc] = i.name || i.symbol;
    });
    var r = t.filter(function(i) {
      return e.codes.indexOf(i) < 0;
    }), l = document.createElement("div");
    l.id = "batchAddOverlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var o = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    o += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + Ft(be) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', r.length ? (o += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', o += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', r.forEach(function(i) {
      var a = n[i] || i;
      o += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + i + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + Ft(a) + ' <span style="color:#8b93a5;font-size:10px">' + i + "</span></span></label>";
    }), o += "</div>", o += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : o += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', o += "</div>", l.innerHTML = o, _r(l), l.onclick = function(i) {
      i.target === l && sa();
    };
  }
}
function sa() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function cg(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), Kh();
}
function Kh() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function fg() {
  var e = Tr(be);
  if (!e) {
    sa();
    return;
  }
  var t = Zr(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(Bl);
    return;
  }
  var n = Al(be), r = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && r.indexOf(l.value) < 0 && r.push(l.value);
  }), sa(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(yr.api, n, l) : t.call(yr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return qr();
  });
}
Go();
var to = {};
function Wh(e, t) {
  yc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && Uh(t, n.prices, n.last_close);
  }).catch(function() {
    to[e] = Date.now() + 6e4;
  });
}
function Uh(e, t, n) {
  for (var r = Qn(e), l = r.ctx, o = r.w, i = r.h, a = 1 / 0, s = -1 / 0, u = 0; u < t.length; u++)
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
var su = {}, it = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, mi = {};
function dg(e) {
  it.list.push(e), uu();
}
function uu() {
  for (; it.active < it.max && it.list.length; ) {
    var e = Date.now();
    if (e < it.pauseUntil) {
      setTimeout(uu, it.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, it.last + it.gap - e), n = it.list.shift();
    it.active++, it.last = e + t, setTimeout(function() {
      n(function(r) {
        it.active--, r === !1 ? it.fails++ : it.fails = 0, it.fails >= 3 && (it.pauseUntil = Date.now() + 45e3, it.fails = 0), uu();
      });
    }, t);
  }
}
function _c(e, t, n) {
  var r = su[e];
  if (r && Date.now() - r.ts < 216e5) {
    cu(t, r.bars);
    return;
  }
  mi[e] || (mi[e] = 1, dg(function(l) {
    Yo(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete mi[e];
      var a = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(a) || !i)) {
        var s = o.slice(-60);
        su[e] = { ts: Date.now(), bars: s }, cu(a, s);
      }
    }).catch(function() {
      l(!1), delete mi[e];
      var o = n || 0;
      o < 3 && t && setTimeout(function() {
        _c(e, t, o + 1);
      }, [6e3, 18e3, 45e3][o]);
    });
  }));
}
function cu(e, t) {
  for (var n = Qn(e), r = n.ctx, l = n.w, o = n.h, i = 1 / 0, a = -1 / 0, s = 0; s < t.length; s++)
    t[s].low < i && (i = t[s].low), t[s].high > a && (a = t[s].high);
  i === a && (i -= 0.01, a += 0.01);
  for (var u = l / t.length, f = Math.max(1, u * 0.55), s = 0; s < t.length; s++) {
    var d = t[s], p = d.close >= d.open, m = u * s + u / 2, x = o - 1 - (d.high - i) / (a - i) * (o - 2), g = o - 1 - (d.low - i) / (a - i) * (o - 2), w = o - 1 - (d.open - i) / (a - i) * (o - 2), v = o - 1 - (d.close - i) / (a - i) * (o - 2), c = p ? "#f04438" : "#12b76a";
    r.strokeStyle = c, r.lineWidth = 1, r.beginPath(), r.moveTo(m, x), r.lineTo(m, g), r.stroke(), r.fillStyle = c, r.fillRect(m - f / 2, Math.min(w, v), f, Math.max(1, Math.abs(v - w)));
  }
}
var Kt = [], Wt = [], ht = [], Mc = [], pe = [], Vr = 0, qn = 0, Te = "", Rt = null, $e = -1, fe = [], yt = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function An(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function $h(e) {
  yt[e] = !yt[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = yt[e] ? "1" : "0.35", t.style.textDecoration = yt[e] ? "none" : "line-through"), hn(Kt, Wt, $e);
}
function Nl(e) {
  if (!fe || !fe.length) return;
  var t = null;
  if (e >= 0 && pe[e]) {
    for (var n = pe[e].mIdx, r = 0; r < fe.length; r++)
      if (fe[r].mIdx === n) {
        t = fe[r];
        break;
      }
    if (!t)
      for (var l = 1 / 0, r = 0; r < fe.length; r++) {
        var o = Math.abs(fe[r].mIdx - n);
        o < l && (l = o, t = fe[r]);
      }
  }
  if (t || (t = fe[fe.length - 1]), !t) return;
  function i(a, s) {
    var u = document.getElementById(a);
    u && (u.textContent = An(s), u.style.color = s >= 0 ? "#f04438" : "#12b76a");
  }
  i("val_main", t.main), i("val_super", t.super), i("val_large", t.large), i("val_mid", t.mid), i("val_small", t.small);
}
function ho(e, t) {
  if (!e) return -1;
  var n = e.replace(":", "");
  if (n.length < 4) return -1;
  var r = parseInt(n.substring(0, 2), 10) * 60 + parseInt(n.substring(2, 4), 10);
  return t === "hk" ? r <= 720 ? Math.max(0, Math.min(150, r - 570)) : Math.max(150, Math.min(330, 150 + (r - 780))) : t === "us" ? Math.max(0, Math.min(390, r - 570)) : t === "global" ? Math.max(0, Math.min(390, r - 480)) : r <= 690 ? Math.max(0, Math.min(120, r - 570)) : Math.max(120, Math.min(240, 120 + (r - 780)));
}
function ua(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    Rt && (clearInterval(Rt), Rt = null);
    return;
  }
  if (!Jo()) {
    if (!e && !Dt(Te)) {
      Rt && (clearInterval(Rt), Rt = null);
      var n = document.getElementById("sparkModalUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    for (var r = Te, l = null, o = 0; o < xe.length; o++)
      if (xe[o]._fc === Te) {
        l = xe[o];
        break;
      }
    yc(Te, 0).then(function(a) {
      if (r === Te && a.prices && a.prices.length > 0) {
        Kt = a.prices, Wt = a.amounts || [], ht = a.cumVols || [], Mc = a.rawTimes || [], qn = a.turnover_pct > 0 ? a.turnover_pct : l ? l.turnover_pct : 0, a.last_close > 0 && (Vr = a.last_close), hn(a.prices, Wt, $e);
        var s = document.getElementById("sparkModalUpdateTime");
        s && (s.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Dt(Te) ? "" : "（已停止刷新）") + (po === "tdx" ? " · 资金流:通达信近似(" + xc + ")" : ""));
      }
    }).catch(function() {
    });
    var i = Te;
    Sr(Te) || wc(Te, function(a) {
      i === Te && (a && a.length > 0 ? (fe = a, Nl($e)) : kt = kt || "东财数据不可用", hn(Kt, Wt, $e));
    });
  }
}
function Vh() {
  kt = "", fe = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), hn(Kt, Wt, $e), te[Te] && (te[Te].fundFlow = null, te[Te].flowTs = 0), Sr(Te) || wc(Te, function(t) {
    t && t.length > 0 && (fe = t, Nl($e)), hn(Kt, Wt, $e);
  });
}
var fu = 400;
function Cr(e) {
  e && (e.style.zIndex = ++fu, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++fu;
  })));
}
function ba(e, t, n) {
  m0();
  var r = document.getElementById("etfHoldPop") ? { code: Do, name: t0, lastClose: Vr } : null;
  Te = e, Vr = n || 0, $e = -1, Kt = [], Wt = [], ht = [], Mc = [], pe = [], fe = [], r && n0(r), za();
  var l = Sr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Bc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, _r(o), o.onclick = function(m) {
      m.target === o && du();
    };
    try {
      var i = function(m, x) {
        var g = o.querySelector(m);
        g && !g._mfWired && (g._mfWired = 1, g.addEventListener("click", function(w) {
          w.stopPropagation(), x();
        }));
      };
      i('button[onclick*="closeSparkModal"]', du), i("#sparkFlowRetry button", Vh), ["main", "super", "large", "mid", "small"].forEach(function(m) {
        i("#leg_" + m, function() {
          $h(m);
        });
      });
    } catch {
    }
    var a = document.getElementById("sparkModalCanvas");
    a.addEventListener("mousemove", function(m) {
      Qh(m, a);
    }), a.addEventListener("mouseleave", function() {
      $e = -1, document.getElementById("sparkTooltip").style.display = "none", Nl(-1), hn(Kt, Wt, -1);
    });
  }
  ["val_main", "val_super", "val_large", "val_mid", "val_small"].forEach(function(m) {
    var x = document.getElementById(m);
    x && (x.textContent = "--", x.style.color = "#8b93a3");
  }), kt = "", po = "em";
  try {
    xc = "";
  } catch {
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var s = document.getElementById("sparkModalName");
  vc(e) ? (s.style.cursor = "pointer", s.title = "点击查看成分股") : (s.style.cursor = "", s.title = "");
  var u = document.getElementById("sparkFlowLegends");
  u && (u.style.display = l ? "none" : "flex");
  var f = document.getElementById("sparkModalTurnoverBox");
  f && (f.style.display = Jr(e) ? "none" : "inline"), o.style.display = "flex", Cr(o);
  var d = document.getElementById("sparkModalCanvas"), p = Qn(d);
  p.ctx.fillStyle = Er(d), p.ctx.fillRect(0, 0, p.w, p.h), ua(!0), Rt && (clearInterval(Rt), Rt = null), Dt(Te) && (Rt = setInterval(function() {
    ua(!1);
  }, 3e3));
}
function du() {
  Rt && (clearInterval(Rt), Rt = null), $e = -1, za();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    Fc();
    var n = ca;
    ca = null, n && (ba(n.code, n.name, n.lastClose), bc(n.code, n.name));
  }
}
function Qh(e, t) {
  var n = document.getElementById("sparkTooltip");
  if (!pe.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    $e !== -1 && ($e = -1, n.style.display = "none", Nl(-1), hn(Kt, Wt, -1));
    return;
  }
  for (var s = 0, u = 1 / 0, f = 0; f < pe.length; f++) {
    var d = Math.abs(pe[f].x - l);
    d < u && (u = d, s = f);
  }
  var p = $e;
  $e = s;
  var m = pe[s];
  n.style.display = "block";
  var x = m.x + 15;
  x > r.width - 220 && (x = m.x - 220);
  var g = o - 80;
  g < 10 && (g = 10), n.style.left = x + "px", n.style.top = g + "px";
  var w = m.rawTime ? m.rawTime.length >= 4 ? m.rawTime.substring(0, 2) + ":" + m.rawTime.substring(2, 4) : m.rawTime : "", v = m.v, c = Vr > 0 ? Vr : Kt[0], h = c > 0 ? (v - c) / c * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = w, document.getElementById("sparkTooltipPrice").textContent = v.toFixed(2);
  var y = document.getElementById("sparkTooltipPct");
  y.textContent = (h >= 0 ? "+" : "") + h.toFixed(2) + "%", y.style.color = h >= 0 ? "#f04438" : "#12b76a";
  var E = document.getElementById("sparkTooltipExtraRow"), k = document.getElementById("sparkTooltipTurnover"), T = document.getElementById("sparkTooltipAmt"), _ = k ? k.parentElement : null, b = T ? T.parentElement : null;
  function I(M) {
    return M >= 1e8 ? (M / 1e8).toFixed(2) + "亿" : (M / 1e4).toFixed(0) + "万";
  }
  var S = Jr(Te), P = "";
  if (!S)
    _ && (_.style.display = "block"), k && (k.textContent = m.toPct ? m.toPct.toFixed(2) + "%" : "0.00%"), m.amt && (P = "成交额: " + I(m.amt));
  else if (_ && (_.style.display = "none"), m.amt)
    P = "成交额: " + I(m.amt);
  else if ($e >= 0 && ht.length > $e) {
    var F = ht[$e] - ($e ? ht[$e - 1] : 0);
    F > 0 && (P = "成交量: " + (F >= 1e8 ? (F / 1e8).toFixed(2) + "亿" : F >= 1e4 ? (F / 1e4).toFixed(1) + "万" : String(F)));
  }
  E && (E.style.display = !S || P ? "block" : "none"), b && (b.style.display = P ? "block" : "none", T && (T.textContent = P));
  var se = document.getElementById("sparkTooltipFlowBox");
  if (!Sr(Te) && fe && fe.length > 0) {
    se && (se.style.display = "block");
    for (var H = null, N = 0; N < fe.length; N++)
      if (fe[N].mIdx === m.mIdx) {
        H = fe[N];
        break;
      }
    if (!H)
      for (var ne = 1 / 0, N = 0; N < fe.length; N++) {
        var L = Math.abs(fe[N].mIdx - m.mIdx);
        L < ne && (ne = L, H = fe[N]);
      }
    if (H) {
      let M = function(R, B) {
        var W = document.getElementById(R);
        W && (W.textContent = An(B), W.style.color = B >= 0 ? "#f04438" : "#12b76a");
      };
      M("sparkTipMain", H.main), M("sparkTipSuper", H.super), M("sparkTipLarge", H.large), M("sparkTipMid", H.mid), M("sparkTipSmall", H.small);
    }
  } else
    se && (se.style.display = "none");
  s !== p && (Nl(s), hn(Kt, Wt, s));
}
function hn(e, t, n) {
  Kt = e, Wt = t || [];
  var r = document.getElementById("sparkModalCanvas");
  if (!r) return;
  var l = document.getElementById("sparkFlowRetry");
  l && (l.style.display = "none");
  var o = Qn(r), i = o.ctx, a = o.w, s = o.h;
  if (i.fillStyle = Er(r), i.fillRect(0, 0, a, s), !e || e.length < 1) return;
  var u = Vr > 0 ? Vr : e[0], f = 58, d = 65, p = 25, m = 35, x = a - f - d, g = s - p - m, w = Sr(Te), v = Te.indexOf(".HK") >= 0, c = /\.US$/.test(Te), h = Te === "N225" || Te === "KS11", y = h || c ? 390 : v ? 330 : 240;
  h && (w = !0);
  var E = (!ht.length || !ht.some(function(ee) {
    return ee > 0;
  })) && (!t.length || !t.some(function(ee) {
    return ee > 0;
  })), k, T, _, b, I;
  w && E ? (T = 0, b = 0, _ = 0, I = 0, k = g) : E ? (T = g * 0.78, _ = 0, I = 0, k = g - T - 8, b = p + k + 8) : w ? (T = 0, b = 0, k = g * 0.72, _ = g * 0.28, I = p + k + 4) : (k = g * 0.54, T = g * 0.24, b = p + k + 8, _ = g * 0.22 - 14, I = b + T + 6);
  for (var S = 0, P = 0, F = 0; F < e.length; F++) {
    var se = e[F] - u;
    se > S && (S = se), se < P && (P = se);
  }
  var H = Math.max(S, -P) * 1.15;
  H < 1e-3 && (H = u * 5e-3 || 0.01);
  var N = u - H, ne = u + H, L = p + k - (u - N) / (ne - N) * k, M = ht.length > 0 ? ht[ht.length - 1] : 0, R = qn > 0 ? qn : 0.01, B = document.getElementById("sparkModalTurnoverVal");
  B && (B.textContent = qn ? qn.toFixed(2) + "%" : "0.00%");
  var W = document.getElementById("sparkModalPriceInfo");
  if (W && e.length > 0) {
    var ce = e[e.length - 1], Q = ce - u, Y = u > 0 ? Q / u * 100 : 0;
    W.innerHTML = '<span style="color:' + (Q >= 0 ? "#f04438" : "#12b76a") + '">' + ce.toFixed(2) + " (" + (Q >= 0 ? "+" : "") + Y.toFixed(2) + "%)</span>";
  }
  pe = [];
  for (var oe = c ? "us" : h ? "global" : v ? "hk" : "cn", F = 0; F < e.length; F++) {
    var $ = Mc[F], ae = ho($, oe);
    ae < 0 && (ae = e.length > 1 ? Math.round(F / (e.length - 1) * y) : F);
    var ze = M > 0 && qn > 0 ? ht[F] / M * qn : 0, Me = f + ae / y * x, ve = p + k - (e[F] - N) / (ne - N) * k, Z = p + k - ze / R * k * 0.85;
    pe.push({ x: Me, y: ve, yTo: Z, v: e[F], toPct: ze, amt: t[F], rawTime: $, mIdx: ae });
  }
  i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1;
  for (var K = 0; K < 5; K++) {
    var X = p + K * k / 4;
    i.beginPath(), i.moveTo(f, X), i.lineTo(a - d, X), i.stroke();
  }
  if (pe.length > 0) {
    var Ce = p + k, ge = e[e.length - 1], Qe = ge > u ? "rgba(239,68,68,0.12)" : ge < u ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    i.beginPath(), i.moveTo(pe[0].x, pe[0].y);
    for (var q = 1; q < pe.length; q++)
      i.lineTo(pe[q].x, pe[q].y);
    i.lineTo(pe[pe.length - 1].x, Ce), i.lineTo(pe[0].x, Ce), i.closePath(), i.fillStyle = Qe, i.fill();
  }
  i.strokeStyle = "rgba(255,255,255,.35)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(f, L), i.lineTo(a - d, L), i.stroke(), i.setLineDash([]);
  var j = L;
  if (j > p + k - 10 && (j = p + k - 10), j < p + 12 && (j = p + 12), pe.length > 1 && qn > 0 && !Jr(Te)) {
    i.strokeStyle = "#a855f7", i.lineWidth = 1.2, i.beginPath(), i.moveTo(pe[0].x, pe[0].yTo);
    for (var F = 1; F < pe.length; F++)
      i.lineTo(pe[F].x, pe[F].yTo);
    i.stroke();
  }
  for (var F = 0; F < pe.length - 1; F++) {
    var De = pe[F].v >= u || pe[F + 1].v >= u ? "#f04438" : "#12b76a";
    i.beginPath(), i.strokeStyle = De, i.lineWidth = 1.5, i.moveTo(pe[F].x, pe[F].y), i.lineTo(pe[F + 1].x, pe[F + 1].y), i.stroke();
  }
  var Be = b + T / 2, He = 1e4;
  function Ye(ee) {
    return Be - ee / He * (T / 2);
  }
  if (!w && T > 0)
    if (i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1, i.strokeRect(f, b, x, T), i.strokeStyle = "rgba(255,255,255,.28)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(f, Be), i.lineTo(a - d, Be), i.stroke(), i.setLineDash([]), fe && fe.length > 0) {
      let ee = function(de, he, Yt, ft) {
        i.strokeStyle = he, i.lineWidth = Yt, ft ? i.setLineDash([5, 3]) : i.setLineDash([]), i.beginPath();
        for (var Ir = !1, Cn = 0; Cn < fe.length; Cn++) {
          var _n = fe[Cn];
          if (!(_n.mIdx < 0)) {
            var mn = f + _n.mIdx / y * x, Ol = Ye(_n[de]);
            Ir ? i.lineTo(mn, Ol) : (i.moveTo(mn, Ol), Ir = !0);
          }
        }
        i.stroke(), i.setLineDash([]);
      };
      for (var Ue = 0, q = 0; q < fe.length; q++) {
        var we = fe[q];
        yt.main && Math.abs(we.main) > Ue && (Ue = Math.abs(we.main)), yt.super && Math.abs(we.super) > Ue && (Ue = Math.abs(we.super)), yt.large && Math.abs(we.large) > Ue && (Ue = Math.abs(we.large)), yt.mid && Math.abs(we.mid) > Ue && (Ue = Math.abs(we.mid)), yt.small && Math.abs(we.small) > Ue && (Ue = Math.abs(we.small));
      }
      Ue < 1e4 && (Ue = 1e4), He = Ue * 1.15, yt.small && ee("small", "#12b76a", 1.2, !1), yt.mid && ee("mid", "#38bdf8", 1.2, !1), yt.large && ee("large", "#f97316", 1.6, !1), yt.super && ee("super", "#f04438", 1.8, !1), yt.main && ee("main", "#facc15", 2.8, !0), i.textAlign = "right", i.font = "10px sans-serif", i.fillStyle = "#f04438", i.fillText("+" + An(He).replace("+", ""), f - 2, b + 10), i.fillStyle = "#ffffff", i.fillText("0轴", f - 2, Be + 3), i.fillStyle = "#12b76a", i.fillText("-" + An(He).replace("+", ""), f - 2, b + T - 2), i.textAlign = "left", i.fillStyle = "#f04438", i.fillText("净流入", a - d + 4, b + 10), i.fillStyle = "#8b93a3", i.fillText("0.00", a - d + 4, Be + 3), i.fillStyle = "#12b76a", i.fillText("净流出", a - d + 4, b + T - 2);
    } else {
      var l = document.getElementById("sparkFlowRetry");
      l && (l.style.display = kt ? "block" : "none");
      var Ct = document.getElementById("sparkFlowErrText");
      Ct && kt && (Ct.textContent = "资金流拉取失败: " + kt), i.fillStyle = kt ? "#f04438" : "#8b93a3", i.font = "11px sans-serif", i.textAlign = "center", i.fillText(kt ? "资金流拉取失败" : "正在拉取主力资金流向数据...", f + x / 2, b + T / 2 + 4);
    }
  if (_ > 0) {
    for (var Re = 0, ct = null, F = 0; F < t.length; F++)
      t[F] > Re && (Re = t[F]);
    if (!(Re > 0) && ht.length) {
      ct = new Array(ht.length);
      for (var F = 0; F < ht.length; F++)
        ct[F] = ht[F] - (F ? ht[F - 1] : 0), ct[F] > Re && (Re = ct[F]);
    }
    if (Re > 0) {
      let ee = function(de) {
        return de >= 1e8 ? (de / 1e8).toFixed(1) + "亿" : de >= 1e4 ? (de / 1e4).toFixed(0) + "万" : String(Math.round(de));
      };
      for (var ke = Math.max(1, x / y * 0.75), F = 0; F < pe.length; F++) {
        var rn = pe[F], _t = ct ? ct[F] : rn.amt, Ze = _t / Re * _ * 0.88, Mt = F === 0 ? u : e[F - 1];
        i.fillStyle = rn.v >= Mt ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", i.fillRect(rn.x - ke / 2, I + _ - Ze, ke, Ze);
      }
      i.strokeStyle = "rgba(255,255,255,.15)", i.lineWidth = 1, i.beginPath(), i.moveTo(f, I - 3), i.lineTo(a - d, I - 3), i.stroke(), i.fillStyle = "#8b93a3", i.font = "9px sans-serif", i.textAlign = "right";
      for (var Se = [[1, ee(Re)], [0.5, ee(Re / 2)], [0, "0"]], Ie = 0; Ie < Se.length; Ie++) {
        var Qt = I + _ - Se[Ie][0] * _ * 0.88;
        i.fillText(Se[Ie][1], f - 2, Qt + 3);
      }
      i.textAlign = "left";
    }
  }
  i.textAlign = "right", i.fillStyle = "#d1d5db", i.font = "11px sans-serif";
  for (var K = 0; K < 5; K++) {
    var ie = ne - K * (ne - N) / 4, X = p + K * k / 4;
    Math.abs(X - j) < 16 || i.fillText(ie.toFixed(2), f - 2, X + 4);
  }
  i.textAlign = "left";
  for (var Ee = u > 0 ? (ne - u) / u * 100 : 0, nt = u > 0 ? (N - u) / u * 100 : 0, K = 0; K < 5; K++) {
    var It = Ee - K * (Ee - nt) / 4, X = p + K * k / 4;
    Math.abs(X - j) < 18 || (i.fillStyle = It >= 0 ? "#f04438" : "#12b76a", i.fillText((It >= 0 ? "+" : "") + It.toFixed(2) + "%", a - d + 4, X + 4));
  }
  i.fillStyle = "#ffffff", i.font = "10px sans-serif", i.textAlign = "right", i.fillText("昨收", f - 2, j - 8), i.fillText(u.toFixed(2), f - 2, j + 4), i.textAlign = "left", i.fillText("0.00%", a - d + 4, j + 3);
  var ln = _ > 0 ? I + _ : T > 0 ? b + T : p + k;
  i.fillStyle = "#d1d5db", i.font = "10px sans-serif", i.textAlign = "center";
  var Mr = c ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : h ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : v ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (Mr.forEach(function(ee) {
    var de = f + ee.m / y * x;
    i.strokeStyle = "rgba(255,255,255,.15)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(de, p), i.lineTo(de, ln), i.stroke(), i.setLineDash([]), i.fillText(ee.l, de, s - m + 14);
  }), n !== void 0 && n >= 0 && n < pe.length) {
    var qe = pe[n];
    if (i.strokeStyle = "rgba(255,255,255,0.7)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(qe.x, p), i.lineTo(qe.x, ln), i.stroke(), i.beginPath(), i.moveTo(f, qe.y), i.lineTo(a - d, qe.y), i.stroke(), i.setLineDash([]), i.fillStyle = qe.v >= u ? "#f04438" : "#12b76a", i.beginPath(), i.arc(qe.x, qe.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(qe.x, qe.y, 4, 0, Math.PI * 2), i.stroke(), !w && T > 0 && fe && fe.length > 0) {
      for (var C = null, A = 0; A < fe.length; A++)
        if (fe[A].mIdx === qe.mIdx) {
          C = fe[A];
          break;
        }
      if (!C)
        for (var V = 1 / 0, A = 0; A < fe.length; A++) {
          var re = Math.abs(fe[A].mIdx - qe.mIdx);
          re < V && (V = re, C = fe[A]);
        }
      if (C && yt.main) {
        var le = Ye(C.main);
        i.fillStyle = "#facc15", i.beginPath(), i.arc(qe.x, le, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(qe.x, le, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var Ot = "", zo = null, Xe = [], Ln = -1, At = null, yn = 0, nr = 0, Yl = !1, Zf = 0, qf = 0, Ge = [];
function pg() {
  Or = !Or, localStorage.setItem("show5dVolume", Or ? "true" : "false"), Ic(), kn(Ln);
}
function Ic() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Or ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Or ? "#eab308" : "#8b93a3", e.style.borderColor = Or ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function pu(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    At && (clearInterval(At), At = null);
    return;
  }
  if (!Jo()) {
    if (!e && !Dt(Ot)) {
      At && (clearInterval(At), At = null);
      var n = document.getElementById("modal5dUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    var r = Ot;
    Fh(Ot, function(l) {
      if (r === Ot) {
        var o = document.getElementById("modal5dCanvas"), i = Qn(o);
        if (!l || !l.trends || !l.trends.length) {
          zo || (i.ctx.fillStyle = Er(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#f04438", i.ctx.textAlign = "center", i.ctx.fillText("未能获取到5日分时数据", i.w / 2, i.h / 2));
          return;
        }
        zo = l, Yh(l), kn(-1);
        var a = document.getElementById("modal5dUpdateTime");
        a && (a.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (Dt(Ot) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function hg(e, t) {
  Ot = e, Ln = -1, zo = null, Xe = [], nr = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Bc, n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, _r(n), n.onclick = function(i) {
      i.target === n && Gh();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      bi(i, r);
    }), r.addEventListener("mouseleave", function() {
      Ln = -1, document.getElementById("modal5dTooltip").style.display = "none", zo && kn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Xe || !Xe.length)) {
        var a = r.getBoundingClientRect(), s = i.clientX - a.left, u = 58, f = 65, d = a.width - u - f, p = Math.max(0, Math.min(1, (s - u) / d)), m = Xe.length, x = m - nr, g = Math.max(0, x - yn), w = g + p * Math.max(0, x - g - 1), v = i.deltaY > 0 ? 1 : -1, c = Math.ceil(yn * 0.15) || 20, h = Math.max(40, Math.min(m, yn + v * c)), y = w - p * Math.max(0, h - 1), E = y + h;
        y < 0 && (y = 0, E = h), E > m && (E = m, y = Math.max(0, m - h)), yn = h, nr = Math.max(0, Math.round(m - E)), kn(-1), bi(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Xe || !Xe.length) && (Yl = !1, yn = Xe.length, nr = 0, Ln = -1, document.getElementById("modal5dTooltip").style.display = "none", kn(-1), bi(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && (Yl = !0, r.style.cursor = "grabbing", Zf = i.clientX, qf = nr);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!Yl || !Xe || !Xe.length)) {
        var a = r.getBoundingClientRect(), s = a.width - 58 - 65, u = s / yn, f = Math.round((i.clientX - Zf) / u);
        nr = Math.max(0, Math.min(Xe.length - yn, qf + f)), kn(-1);
      }
    }), window.addEventListener("mouseup", function() {
      Yl && (Yl = !1, r.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, Ic(), n.style.display = "flex", Cr(n);
  var l = document.getElementById("modal5dCanvas"), o = Qn(l);
  o.ctx.fillStyle = Er(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#8b93a3", o.ctx.font = "14px sans-serif", o.ctx.textAlign = "center", o.ctx.fillText("正在拉取 5 日分时数据...", o.w / 2, o.h / 2), pu(!0), At && (clearInterval(At), At = null), Dt(Ot) && (At = setInterval(function() {
    pu(!1);
  }, 15e3));
}
function Yh(e) {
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
      var w = g.split(","), v = w[0].trim(), c = v.split(" "), h = c[0], y = c[1] || "", E = parseFloat(w[1]) || parseFloat(w[2]), k = parseFloat(w[2]), T = parseFloat(w[7]), _ = parseFloat(w[5]), b = parseFloat(w[6]) || 0, I = d[h] || k, S = I > 0 ? (k - I) / I * 100 : 0, P = Pa(b);
      Xe.push({
        dt: v,
        datePart: h,
        timePart: y,
        open: E,
        price: k,
        avg: isNaN(T) ? k : T,
        vol: _,
        amt: b,
        amtStr: P,
        dayPct: S
      });
    }), yn = Xe.length, nr = 0;
  }
}
function Gh() {
  At && (clearInterval(At), At = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), Ln = -1;
}
function bi(e, t) {
  var n = document.getElementById("modal5dTooltip");
  if (!Ge.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    Ln !== -1 && (Ln = -1, n.style.display = "none", kn(-1));
    return;
  }
  for (var s = 0, u = 1 / 0, f = 0; f < Ge.length; f++) {
    var d = Math.abs(Ge[f].x - l);
    d < u && (u = d, s = f);
  }
  var p = Ln;
  Ln = s;
  var m = Ge[s];
  n.style.display = "block";
  var x = m.x + 15;
  x > r.width - 210 && (x = m.x - 210);
  var g = o - 65;
  g < 10 && (g = 10), n.style.left = x + "px", n.style.top = g + "px";
  var w = m.datePart ? m.datePart.substring(5) : "", v = (w ? w + " " : "") + m.timePart;
  document.getElementById("modal5dTipTime").textContent = v, document.getElementById("modal5dTipPrice").textContent = m.price.toFixed(2);
  var c = document.getElementById("modal5dTipDayPct");
  c.textContent = (m.dayPct >= 0 ? "+" : "") + m.dayPct.toFixed(2) + "%", c.style.color = m.dayPct >= 0 ? "#f04438" : "#12b76a", s !== p && (document.getElementById("modal5dTipAvg").textContent = m.avg > 0 ? m.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = m.amtStr, kn(s));
}
function kn(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !Xe || !Xe.length)) {
    var n = Qn(t), r = n.ctx, l = n.w, o = n.h;
    r.fillStyle = Er(t), r.fillRect(0, 0, l, o);
    var i = Xe.length, a = i - nr, s = Math.max(0, a - yn), u = Xe.slice(s, a);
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
      var y = 58, E = 65, k = 30, T = 35, _ = l - y - E, b = o - k - T, I = Or, S, P, F;
      I ? (S = b * 0.72, P = b * 0.28, F = k + S + 4) : (S = b, P = 0, F = k + S);
      for (var se = 0, H = 0, N = 0; N < u.length; N++) {
        var ne = u[N].price - w;
        ne > se && (se = ne), ne < H && (H = ne);
      }
      var L = Math.max(se, -H) * 1.12;
      L < 1e-3 && (L = w * 0.01);
      var M = w - L, R = w + L, B = k + S - (w - M) / (R - M) * S;
      Ge = [];
      for (var W = u.length, N = 0; N < W; N++) {
        var ce = y + N / Math.max(1, W - 1) * _, Q = k + S - (u[N].price - M) / (R - M) * S, Y = k + S - (u[N].avg - M) / (R - M) * S, oe = Object.assign({}, u[N]);
        oe.x = ce, oe.y = Q, oe.yAvg = Y, Ge.push(oe);
      }
      r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
      for (var $ = 0; $ < 5; $++) {
        var ae = k + $ * S / 4;
        r.beginPath(), r.moveTo(y, ae), r.lineTo(l - E, ae), r.stroke();
      }
      for (var ze = [], Me = [], ve = "", N = 0; N < Ge.length; N++) {
        var Z = Ge[N];
        ve && Z.datePart !== ve && (Me.length && ze.push(Me), Me = []), Me.push(Z), ve = Z.datePart;
      }
      if (Me.length && ze.push(Me), Ge.length > 0) {
        var K = k + S;
        r.fillStyle = g >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", ze.forEach(function(ie) {
          if (ie.length) {
            r.beginPath(), r.moveTo(ie[0].x, K), r.lineTo(ie[0].x, ie[0].y);
            for (var Ee = 1; Ee < ie.length; Ee++)
              r.lineTo(ie[Ee].x, ie[Ee].y);
            r.lineTo(ie[ie.length - 1].x, K), r.closePath(), r.fill();
          }
        });
      }
      for (var X = [], Ce = { dateStr: u[0].datePart, startX: Ge[0].x, endX: Ge[0].x }, N = 1; N < W; N++) {
        var ge = u[N - 1].datePart, Qe = u[N].datePart;
        if (Qe !== ge) {
          Ce.endX = Ge[N - 1].x, X.push(Ce);
          var q = Ge[N].x;
          r.strokeStyle = "rgba(234,179,8,0.45)", r.lineWidth = 1, r.setLineDash([4, 4]), r.beginPath(), r.moveTo(q, k), r.lineTo(q, k + S + P), r.stroke(), r.setLineDash([]), Ce = { dateStr: Qe, startX: q, endX: q };
        } else
          Ce.endX = Ge[N].x;
      }
      X.push(Ce), r.font = "11px sans-serif", r.textAlign = "center", r.fillStyle = "#eab308", X.forEach(function(ie) {
        var Ee = (ie.startX + ie.endX) / 2, nt = ie.dateStr ? ie.dateStr.substring(5) : "";
        r.fillText(nt, Ee, k - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(y, B), r.lineTo(l - E, B), r.stroke(), r.setLineDash([]);
      var j = B;
      if (j > k + S - 10 && (j = k + S - 10), j < k + 12 && (j = k + 12), r.strokeStyle = "#eab308", r.lineWidth = 1.2, ze.forEach(function(ie) {
        if (ie.length) {
          r.beginPath(), r.moveTo(ie[0].x, ie[0].yAvg);
          for (var Ee = 1; Ee < ie.length; Ee++)
            r.lineTo(ie[Ee].x, ie[Ee].yAvg);
          r.stroke();
        }
      }), r.strokeStyle = "#38bdf8", r.lineWidth = 1.5, ze.forEach(function(ie) {
        if (ie.length) {
          r.beginPath(), r.moveTo(ie[0].x, ie[0].y);
          for (var Ee = 1; Ee < ie.length; Ee++)
            r.lineTo(ie[Ee].x, ie[Ee].y);
          r.stroke();
        }
      }), I && P > 0) {
        for (var De = 0, N = 0; N < W; N++)
          u[N].amt > De && (De = u[N].amt);
        if (De > 0)
          for (var Be = Math.max(1, _ / W * 0.9), N = 0; N < W; N++) {
            var Z = Ge[N], He = Z.amt / De * P * 0.88, Ye = N === 0 ? w : u[N - 1].price;
            r.fillStyle = Z.price >= Ye ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", r.fillRect(Z.x - Be / 2, F + P - He, Be, He);
          }
      }
      r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
      for (var $ = 0; $ < 5; $++) {
        var Ue = R - $ * (R - M) / 4, ae = k + $ * S / 4;
        Math.abs(ae - j) < 14 || r.fillText(Ue.toFixed(2), y - 4, ae + 4);
      }
      r.textAlign = "left";
      for (var we = w > 0 ? (R - w) / w * 100 : 0, Ct = w > 0 ? (M - w) / w * 100 : 0, $ = 0; $ < 5; $++) {
        var Re = we - $ * (we - Ct) / 4, ae = k + $ * S / 4;
        Math.abs(ae - j) < 14 || (r.fillStyle = Re >= 0 ? "#f04438" : "#12b76a", r.fillText((Re >= 0 ? "+" : "") + Re.toFixed(2) + "%", l - E + 4, ae + 4));
      }
      r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("5日基准", y - 4, j - 2), r.fillText(w.toFixed(2), y - 4, j + 10), r.textAlign = "left", r.fillText("0.00%", l - E + 4, j + 3);
      var ct = Ot.indexOf(".HK") >= 0, ke = k + S + P;
      r.fillStyle = "#8b93a3", r.font = "10px sans-serif";
      var rn = yn < Xe.length * 0.75;
      if (!rn)
        X.forEach(function(ie) {
          var Ee = ie.endX - ie.startX;
          if (!(Ee < 35)) {
            var nt = "09:30", It = ct ? "12:00/13:00" : "11:30/13:00", ln = ct ? "16:00" : "15:00";
            Ot === "N225" ? (nt = "08:00", It = "10:30/11:30", ln = "14:30") : Ot === "KS11" ? (nt = "08:00", It = "11:15", ln = "14:30") : /\.US$/.test(Ot) && (nt = "09:30", It = "12:30", ln = "16:00"), r.textAlign = "left", r.fillText(nt, ie.startX + 2, ke + 16), r.textAlign = "center", r.fillText(It, (ie.startX + ie.endX) / 2, ke + 16), r.textAlign = "right", r.fillText(ln, ie.endX - 2, ke + 16);
          }
        });
      else
        for (var _t = 5, Ze = 0; Ze < _t; Ze++) {
          var Mt = Math.round(Ze / (_t - 1) * (Ge.length - 1)), Se = Ge[Mt];
          if (Se) {
            var Ie = Se.timePart || "";
            (Ze === 0 || Ze === _t - 1 || Mt > 0 && Se.datePart !== Ge[Mt - 1].datePart) && (Ie = (Se.datePart ? Se.datePart.substring(5) + " " : "") + Ie), r.textAlign = Ze === 0 ? "left" : Ze === _t - 1 ? "right" : "center";
            var Qt = Ze === 0 ? Se.x + 2 : Ze === _t - 1 ? Se.x - 2 : Se.x;
            r.fillText(Ie, Qt, ke + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ge.length) {
        var Z = Ge[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(Z.x, k), r.lineTo(Z.x, ke), r.stroke(), r.beginPath(), r.moveTo(y, Z.y), r.lineTo(l - E, Z.y), r.stroke(), r.setLineDash([]), r.fillStyle = "#8b93a3", r.beginPath(), r.arc(Z.x, Z.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(Z.x, Z.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var J = [], On = "", xt = 999, Pn = 0, zn = 0, ar = 0, Zn = !1, ed = 0, td = 0, Gt = !1, vt = -1;
function Ni(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function Xh(e, t, n, r) {
  if (m0(), On = e, xt = 999, Pn = 0, Zn = !1, Gt = !1, vt = -1, Rg(e), zn = n || 0, ar = r || 0, !zn || !ar) {
    for (var l = 0; l < xe.length; l++)
      if (xe[l]._fc === e) {
        zn || (zn = xe[l].float_mcap_yi || 0), ar || (ar = xe[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Bc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, _r(o), o.onclick = function(f) {
      f.target === o && hu();
    };
    try {
      o.querySelectorAll(".kline-btn").forEach(function(f) {
        if (!f._mfWired) {
          f._mfWired = 1;
          var d = f.textContent || "", p = d.indexOf("30") >= 0 ? 30 : d.indexOf("60") >= 0 ? 60 : d.indexOf("120") >= 0 ? 120 : 999;
          f.addEventListener("click", function(m) {
            m.stopPropagation(), o0(p, f);
          });
        }
      });
      var i = o.querySelector("button:not(.kline-btn)");
      i && !i._mfWired && (i._mfWired = 1, i.addEventListener("click", function(f) {
        f.stopPropagation(), hu();
      }));
    } catch {
    }
    var a = document.getElementById("klineConcepts");
    a.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var s = document.getElementById("klineModalCanvas");
    s.addEventListener("mousemove", function(f) {
      Zn || vu(f, s);
    }), s.addEventListener("mouseleave", function() {
      Zn || (vt = -1, document.getElementById("klineTooltip").style.display = "none", qt(J, -1));
    }), s.addEventListener("wheel", function(f) {
      if (f.preventDefault(), !(!J || !J.length)) {
        var d = xt, p = vt, m = p >= 0 && p < d ? (p + 0.5) / d : 1, x = Math.ceil(d * 0.12) || 3;
        if (xt = Math.max(15, Math.min(J.length, d + (f.deltaY > 0 ? 1 : -1) * x)), xt !== d) {
          if (m < 1) {
            var g = J.length - Pn - d + p;
            Pn = Math.round(Math.max(0, Math.min(J.length - xt, J.length - g - (1 - m) * xt - 0.5)));
          }
          Ni(xt), Zn ? qt(J, -1) : (vt = -1, vu(f, s));
        }
      }
    }, { passive: !1 }), s.addEventListener("dblclick", function(f) {
      f.preventDefault(), !(!J || !J.length) && (Pn = 0, xt = 999, vt = -1, Ni(999), qt(J, -1));
    }), s.addEventListener("mousedown", function(f) {
      f.button !== 0 || !J || !J.length || (f.preventDefault(), Zn = !0, s.style.cursor = "grabbing", vt = -1, ed = f.clientX, td = Pn, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(f) {
      if (!(!Zn || !J || !J.length)) {
        var d = s.getBoundingClientRect(), p = Nc(d.width), m = p / xt, x = Math.round((f.clientX - ed) / m);
        Pn = Math.max(0, Math.min(J.length - xt, td + x)), qt(J, -1);
      }
    }), window.addEventListener("mouseup", function() {
      Zn && (Zn = !1, s.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var u = document.getElementById("klineFlowHeader");
  u && (u.style.display = "none"), o.style.display = "flex", Cr(o), Ni(999), Jh(), Na(e);
}
function Na(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = Er(t), n.fillRect(0, 0, t.width, t.height);
  }
  J = [];
  var r = e;
  Yo(e).then(function(l) {
    if (r === On) {
      if (!l || !l.length) {
        J = [];
        var o = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
        if (o && i && o.style.display === "flex") {
          var a = i.getContext("2d");
          a.clearRect(0, 0, i.width, i.height), a.fillStyle = "#1a2029", a.fillRect(0, 0, i.width, i.height), a.fillStyle = "#8b93a5", a.font = "13px sans-serif", a.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
        }
        return;
      }
      J = l, vt = -1;
      try {
        window._mfKlineLoadTs = Date.now();
      } catch {
      }
      xt >= 999 && (xt = J.length), i0(e, zn), qt(J, -1), Lh(e, function(s) {
        if (r === On && s && Object.keys(s).length > 0) {
          var u = !1;
          J.forEach(function(f) {
            var d = f.date.trim(), p = s[d] || s[d.replace(/-/g, "")];
            p ? (f.mainFlow = p.main, f.superFlow = p.super, f.largeFlow = p.large, u = !0) : f.mainFlow = null;
          }), Gt = u, qt(J, vt >= 0 ? vt : -1);
        }
      });
    }
  }, function() {
    if (r === On) {
      var l = document.getElementById("klineModal"), o = document.getElementById("klineModalCanvas");
      if (l && o && l.style.display === "flex") {
        var i = o.getContext("2d");
        i.fillStyle = "#1a2029", i.fillRect(0, 0, o.width, o.height), i.fillStyle = "#8b93a5", i.font = "13px sans-serif", i.fillText("日K数据获取失败 (腾讯/东财均未返回数据), 请稍后重试", 24, 46);
      }
    }
  });
}
function hu() {
  document.getElementById("klineModal").style.display = "none", h0();
}
function Jh(e) {
  var t = document.getElementById("klineIndustry"), n = document.getElementById("klineConcepts");
  t && (t.textContent = ""), n && (n.textContent = "");
}
function mg(e) {
}
function vg() {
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
function gg() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function yg() {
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
function xg() {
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
function Zh() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return Ne.style.zoom ? (Ne.style.zoom = "", !0) : !1;
    var e = Ne && Ne.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, n = String(t);
    return Ne.style.zoom !== n ? (Ne.style.zoom = n, !0) : !1;
  } catch {
    return !1;
  }
}
function wg(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Zh() && pn();
}
var qh = "themeMode";
function Xo() {
  return localStorage.getItem(qh) || "dark";
}
function Pc() {
  var e = Xo();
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
function La() {
  Ne && Ne.classList.toggle("theme-light", Pc() === "light"), Bg();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[Xo()]);
}
function e0(e) {
  localStorage.setItem(qh, e), La();
}
function kg() {
  var e = ["dark", "light", "auto"];
  e0(e[(e.indexOf(Xo()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      Xo() === "auto" && La();
    });
  } catch {
  }
function Sg() {
  Cc(), pn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && hn(Kt, Wt, $e);
  } catch {
  }
  try {
    zo && kn(-1);
  } catch {
  }
  try {
    J.length && qt(J, vt >= 0 ? vt : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  try {
    var e = document.getElementById("klineModal");
    e && e.style.display === "flex" && J.length && qt(J, vt >= 0 ? vt : -1);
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
      e && e.style.display === "flex" && ua(!1);
      var t = document.getElementById("klineModal");
      t && t.style.display === "flex" && On && Date.now() - (window._mfKlineLoadTs || 0) > 6e4 && Na(On);
    } catch {
    }
});
function Eg(e, t) {
  var n = Yn().indexOf(e) < 0, r = Zr(n ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!r) {
    alert(Bl);
    return;
  }
  Promise.resolve(r.call(yr.api, e)).then(function() {
    return qr();
  }).catch(function(l) {
    alert((n ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var Do = "", jn = null, vi = "", t0 = "", wn = { key: "wpct", dir: -1 }, Tg = {}, nd = {}, ca = null;
function Fc() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function n0(e) {
  Fc(), ca = null;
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
    a.id = "sparkUnderlay", a.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (fu || 400), a.appendChild(r), _r(a), ca = e;
  }
}
function za() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), Do = "", jn = null;
}
function Cg() {
  vc(Te) && bc(Te, document.getElementById("sparkModalName").textContent);
}
function _g(e) {
  wn.key === e ? wn.dir = -wn.dir : (wn.key = e, wn.dir = e === "name" ? 1 : -1), Tl();
}
function rl(e) {
  return wn.key !== e ? "" : wn.dir < 0 ? "▼" : "▲";
}
function r0() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + rl("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + rl("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + rl("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + rl("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + rl("mcap") + "</span>";
}
function Tl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = r0()), jn === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!jn.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = wn.key, r = wn.dir, l = jn.slice().sort(function(w, v) {
      if (n === "name") return r * (w.name || "").localeCompare(v.name || "", "zh");
      var c = w[n] == null ? -1 / 0 : w[n], h = v[n] == null ? -1 / 0 : v[n];
      return r * (c - h);
    }), o = "", i = Yn(), a = 0; a < l.length; a++) {
      var s = l[a], u = El(s.code), f = u && i.indexOf(u) >= 0, d = s.pct == null ? "--" : (s.pct > 0 ? "+" : "") + s.pct.toFixed(2) + "%", p = s.price == null ? "--" : (+s.price).toFixed(3).replace(/\.?0+$/, ""), m = s.wpct == null ? "--" : (+s.wpct).toFixed(2) + "%", x = s.mcap == null ? "--" : (s.mcap / 1e8).toFixed(0) + "亿", g = s.pct == null ? "#8b93a5" : s.pct > 0 ? "#f04438" : s.pct < 0 ? "#12b76a" : "#8b93a5";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + s.code + "','" + Rn(s.name) + "'," + (s.fmcap == null ? 0 : s.fmcap / 1e8) + "," + (s.mcap == null ? 0 : s.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + Ft(s.name) + gc(s.code) + ' <span style="color:#8b93a5;font-size:10px">' + s.code + "</span></span>" + (u ? `<span onclick="event.stopPropagation();toggleWatch('` + u + "','" + Rn(s.name) + `')" title="` + (f ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (f ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + p + '</span><span style="width:54px;text-align:right;color:' + g + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + u + "','" + Rn(s.name) + "'," + (s.lastClose || 0) + ')" title="点击查看分时图">' + d + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + m + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + x + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function l0(e) {
  var t = Do === e ? jn : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return El(r.code) ? Rl(El(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(Ma + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (Do === e) {
        var l = {};
        Vo(r).forEach(function(o) {
          l[o._fc] = o;
        }), jn.forEach(function(o) {
          var i = El(o.code), a = l[i];
          a && (o.code = i, o.price = a.price || null, o.pct = a.change_pct, o.lastClose = a.last_close || 0, o.mcap = a.mcap_yi ? a.mcap_yi * 1e8 : o.mcap, o.fmcap = a.float_mcap_yi ? a.float_mcap_yi * 1e8 : null);
        }), Tl();
      }
    }).catch(function() {
    });
  }
}
function bc(e, t) {
  za();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), Cr(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, a = window.innerWidth - 470 - 8;
  i > a && (i = Math.max(a, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", Do = e, t0 = t, jn = null, vi = "", wn = { key: "wpct", dir: -1 }, Tl();
  var s = Tg[e];
  if (s && Date.now() - s.ts < 3e5) {
    jn = s.list, vi = s.asof || "", vi && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + vi), Tl(), l0(e);
    return;
  }
  if (nd[e]) return;
  delete nd[e], jn = [], u("持仓数据需本地加速服务, 插件模式下不可用"), Tl();
  function u(f) {
    var d = document.getElementById("ehRows");
    d && (d.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + f + "</div>");
  }
}
function o0(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!J || !J.length) && (xt = e >= 999 ? J.length : Math.min(e, J.length), Pn = 0, qt(J, -1));
}
function Li(e, t) {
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
var Bo = !1, Ro = 0, mu = 100, Qr = null, vl = { endIdx: -1, result: null };
function Nc(e) {
  var t = Bo && Ro > 0 && !!Qr;
  return e - 58 - (t ? 130 : 20);
}
function i0(e, t) {
  if (Bo = !1, Ro = 0, Qr = null, mu = 100, vl.endIdx = -1, vl.result = null, !(Jr(e) || e === "N225" || e === "KS11")) {
    var n = null;
    if (!(t > 0)) {
      for (var r = 0; r < xe.length; r++)
        if (xe[r]._fc === e) {
          n = xe[r];
          break;
        }
    }
    var l = t > 0 ? t : n && n.float_mcap_yi || 0;
    if (!(l <= 0 || !J.length)) {
      var o = n && n.price > 0 ? n.price : J[J.length - 1].close;
      if (!(o <= 0)) {
        Ro = l * 1e8 / o, mu = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, a = -1 / 0, r = 0; r < J.length; r++)
          J[r].low < i && (i = J[r].low), J[r].high > a && (a = J[r].high);
        a <= i || (Qr = { pMin: i * 0.998, pMax: a * 1.002, bins: 220 }, Bo = !0);
      }
    }
  }
}
function a0(e) {
  if (!Bo || !Qr || e < 0 || e >= J.length) return null;
  if (vl.endIdx === e) return vl.result;
  for (var t = Qr, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = J[o], a = (i.vol || 0) * mu;
    if (!(a <= 0 || i.high <= 0)) {
      var s = Math.min(1, a / Ro);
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
  for (var y = 0, E = 0, k = 0, T = J[e].close, u = 0; u < n; u++)
    if (!(l[u] <= 0)) {
      y += l[u];
      var g = t.pMin + (u + 0.5) * r;
      E += l[u] * g, g <= T && (k += l[u]);
    }
  if (y <= 0) return null;
  for (var _ = 0, b = 0, I = 0, u = 0; u < n; u++)
    if (_ += l[u], b === 0 && _ >= y * 0.05 && (b = t.pMin + (u + 0.5) * r), _ >= y * 0.95) {
      I = t.pMin + (u + 0.5) * r;
      break;
    }
  var S = { dist: l, profit: k / y, avgCost: E / y, p05: b, p95: I, binW: r };
  return vl.endIdx = e, vl.result = S, S;
}
function vu(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!J || !J.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = Nc(r.width), i = e.clientX - r.left, a = vt;
  if (i < l || i > l + o) {
    vt = -1, n.style.display = "none", a !== -1 && qt(J, -1);
    return;
  }
  var s = J.length - Pn, u = Math.max(0, s - xt), f = J.slice(u, s);
  if (f.length) {
    var d = o / f.length, p = Math.floor((i - l) / d);
    p = Math.max(0, Math.min(f.length - 1, p)), vt = p, n.style.display = "block";
    var m = i - 215;
    m < 5 && (m = i + 15);
    var x = e.clientY - r.top - 80;
    if (x < 10 && (x = 10), n.style.left = m + "px", n.style.top = x + "px", p !== a) {
      var g = f[p], w = u + p, v = w > 0 ? J[w - 1].close : g.open, c = g.close - v, h = v > 0 ? (c / v * 100).toFixed(2) : "0.00", y = g.amt || 0, E = Pa(y), k = "";
      if (Gt && g.mainFlow != null) {
        var T = g.mainFlow >= 0 ? "#f04438" : "#12b76a";
        k = '<div>主力净流入: <span style="color:' + T + ';font-weight:700">' + An(g.mainFlow) + "</span></div>";
      }
      n.innerHTML = "<div>日期: " + g.date + "</div><div>开盘: " + g.open.toFixed(2) + " 收盘: " + g.close.toFixed(2) + "</div><div>最高: " + g.high.toFixed(2) + " 最低: " + g.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (c >= 0 ? "#f04438" : "#12b76a") + '">' + (c >= 0 ? "+" : "") + h + "%</span></div><div>成交额: " + E + "</div>" + k, qt(J, p);
    }
  }
}
function qt(e, t) {
  var n = document.getElementById("klineModalCanvas");
  if (!n) return;
  var r = Qn(n), l = r.ctx, o = r.w, i = r.h;
  if (l.fillStyle = Er(n), l.fillRect(0, 0, o, i), !e || !e.length) return;
  var a = e.length - Pn, s = Math.max(0, a - xt), u = e.slice(s, a), f = Li(5, e).slice(s, a), d = Li(10, e).slice(s, a), p = Li(20, e).slice(s, a), m = e[e.length - 1].close, x = document.getElementById("sincePctVal");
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
    h != null ? (c.textContent = An(h), c.style.color = h >= 0 ? "#f04438" : "#12b76a") : (c.textContent = "-", c.style.color = "#8b93a3");
  }
  var y = 58, E = 25, k = 35, T = Bo && Ro > 0 && !!Qr, _ = T ? 12 : 20, b = 118, I = 0, S = 0;
  T && (I = o - _ - b + 6, S = b - 12);
  var P = o - y - _ - (T ? b : 0), F = i - E - k, se = On === "N225" || On === "KS11";
  se && (Gt = !1);
  for (var H = 1 / 0, N = -1 / 0, ne = 0, L = 0, M = 0; M < u.length; M++)
    if (u[M].low < H && (H = u[M].low), u[M].high > N && (N = u[M].high), u[M].amt > ne && (ne = u[M].amt), Gt && u[M].mainFlow != null) {
      var R = Math.abs(u[M].mainFlow);
      R > L && (L = R);
    }
  H === N && (H -= 1, N += 1);
  var B, W, ce, Q, Y;
  Gt ? (B = F * 0.54, W = F * 0.22, Q = E + B + 6, ce = F * 0.24 - 10, Y = Q + W + 4) : ne > 0 ? (B = F * 0.72, W = 0, Q = 0, ce = F * 0.28, Y = E + B + 4) : (B = F, W = 0, Q = 0, ce = 0, Y = 0);
  var oe = ce > 0 ? Y + ce : E + B;
  function $(V) {
    return E + B - (V - H) / (N - H) * B;
  }
  l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1;
  for (var ae = 0; ae < 5; ae++) {
    var ze = E + ae * B / 4;
    l.beginPath(), l.moveTo(y, ze), l.lineTo(y + P, ze), l.stroke();
  }
  l.strokeStyle = "rgba(255,255,255,.16)";
  var Me = Gt ? Q - 3 : Y - 2;
  l.beginPath(), l.moveTo(0, Me), l.lineTo(y + P, Me), l.stroke(), Gt && (l.beginPath(), l.moveTo(0, Y - 2), l.lineTo(y + P, Y - 2), l.stroke());
  for (var ve = P / u.length, Z = Math.max(1, ve * 0.72), M = 0; M < u.length; M++) {
    var K = u[M], X = y + M * ve + ve / 2, Ce = K.close >= K.open, ge = Ce ? "#f04438" : "#12b76a";
    l.strokeStyle = ge, l.lineWidth = 1.2, l.beginPath(), l.moveTo(X, $(K.high)), l.lineTo(X, $(K.low)), l.stroke();
    var Qe = $(K.open), q = $(K.close);
    l.fillStyle = ge, l.fillRect(X - Z / 2, Math.min(Qe, q), Z, Math.max(1, Math.abs(Qe - q)));
  }
  var j = Q + W / 2, De = (L > 0 ? L : 1e4) * 1.15;
  function Be(V) {
    return j - V / De * (W / 2 * 0.9);
  }
  if (Gt && W > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(y, Q, P, W), l.strokeStyle = "rgba(255,255,255,.28)", l.setLineDash([4, 4]), l.beginPath(), l.moveTo(y, j), l.lineTo(y + P, j), l.stroke(), l.setLineDash([]);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], X = y + M * ve + ve / 2;
      if (K.mainFlow != null) {
        var He = Be(K.mainFlow), Ye = K.mainFlow >= 0 ? He : j, Ue = Math.max(1, Math.abs(j - He));
        l.fillStyle = K.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(X - Z / 2, Ye, Z, Ue);
      }
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#f04438", l.fillText("+" + An(De).replace("+", ""), y - 4, Q + 10), l.fillStyle = "#ffffff", l.fillText("主力", y - 4, j + 3), l.fillStyle = "#12b76a", l.fillText("-" + An(De).replace("+", ""), y - 4, Q + W - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("净流入", y - 4, Q + 21), l.fillText("净流出", y - 4, Q + W - 14), l.textAlign = "left", l.fillText("0", y + 4, j + 3);
  }
  if (ne > 0 && ce > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(y, Y, P, ce);
    for (var M = 0; M < u.length; M++) {
      var K = u[M], X = y + M * ve + ve / 2, Ce = K.close >= K.open, we = K.amt / ne * ce * 0.88;
      l.fillStyle = Ce ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(X - Z / 2, Y + ce - we, Z, we);
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText(Pa(ne), y - 4, Y + 10), l.fillText("0", y - 4, Y + ce - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("成交额", y - 4, Y + 21);
  }
  function Ct(V, re) {
    l.strokeStyle = re, l.lineWidth = 1.5, l.beginPath();
    for (var le = !1, ee = 0; ee < V.length; ee++)
      if (V[ee] != null) {
        var de = y + ee * ve + ve / 2, he = $(V[ee]);
        le ? l.lineTo(de, he) : (l.moveTo(de, he), le = !0);
      }
    l.stroke();
  }
  Ct(f, "#eab308"), Ct(d, "#38bdf8"), Ct(p, "#a855f7"), l.textAlign = "right", l.fillStyle = "#d1d5db", l.font = "11px sans-serif";
  for (var ae = 0; ae < 5; ae++)
    l.fillText((N - ae * (N - H) / 4).toFixed(2), y - 4, E + ae * B / 4 + 4);
  l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#d1d5db";
  for (var Re = Math.max(1, Math.floor(u.length / 4)), M = 0; M < u.length; M += Re)
    l.fillText(u[M].date, y + M * ve + ve / 2, i - k + 14);
  if (T) {
    var ct = s + (t >= 0 && t < u.length ? t : u.length - 1), ke = a0(ct);
    if (ke) {
      var rn = e[ct].close, _t = Qr, Ze = _t.bins;
      l.fillStyle = "rgba(255,255,255,.035)", l.fillRect(I, E, S, B);
      for (var Mt = 0, Se = 0; Se < Ze; Se++)
        ke.dist[Se] > Mt && (Mt = ke.dist[Se]);
      if (Mt > 0)
        for (var we = Math.max(1, B * ke.binW / (N - H)), Se = 0; Se < Ze; Se++) {
          var Ie = ke.dist[Se];
          if (!(Ie <= 0)) {
            var Qt = _t.pMin + (Se + 0.5) * ke.binW;
            if (!(Qt < H || Qt > N)) {
              var ie = $(Qt), Ee = Ie / Mt * (S - 4);
              l.fillStyle = Qt <= rn ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", l.fillRect(I + 2, ie - we / 2, Ee, Math.max(1, we - 0.5));
            }
          }
        }
      l.strokeStyle = "rgba(250,204,21,.75)", l.lineWidth = 1, l.setLineDash([3, 3]);
      var nt = $(ke.avgCost);
      nt >= E && nt <= E + B && (l.beginPath(), l.moveTo(I, nt), l.lineTo(I + S, nt), l.stroke(), l.textAlign = "right", l.font = "9px sans-serif", l.fillStyle = "#facc15", l.fillText("成本 " + ke.avgCost.toFixed(2), I + S - 2, nt - 3)), l.setLineDash([]), l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText("筹码分布", I + S / 2, E + 13);
      var It = E + B;
      l.fillStyle = "#d1d5db", l.fillText("获利 " + (ke.profit * 100).toFixed(1) + "%", I + S / 2, It + 15), l.fillText("成本 " + ke.avgCost.toFixed(2), I + S / 2, It + 30), l.font = "9px sans-serif", l.fillText("90%[" + ke.p05.toFixed(2) + "~" + ke.p95.toFixed(2) + "]", I + S / 2, It + 44);
    }
  }
  var ln = (T ? I + S : o - 10) - 59, Mr = E + B + 58;
  l.textAlign = "center", l.font = "9px sans-serif";
  function qe(V, re) {
    Mr <= i - 6 && (l.fillStyle = re, l.fillText(V, ln, Mr)), Mr += 13;
  }
  if (ar > 0 && qe("总市值 " + (ar < 1e4 ? ar.toFixed(0) + "亿" : (ar / 1e4).toFixed(2) + "万亿"), "#ffffff"), zn > 0 && qe("流通市值 " + (zn < 1e4 ? zn.toFixed(0) + "亿" : (zn / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < u.length) {
    var K = u[t], X = y + t * ve + ve / 2, C = $(K.close);
    l.strokeStyle = "rgba(255,255,255,0.75)", l.lineWidth = 1, l.setLineDash([4, 4]), l.beginPath(), l.moveTo(X, E), l.lineTo(X, oe), l.stroke(), l.beginPath(), l.moveTo(y, C), l.lineTo(T ? I + S : o - _, C), l.stroke(), l.setLineDash([]);
    var A = K.close >= K.open ? "#f04438" : "#12b76a";
    if (l.fillStyle = A, l.beginPath(), l.arc(X, C, 4.5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 2, l.beginPath(), l.arc(X, C, 4.5, 0, Math.PI * 2), l.stroke(), Gt && W > 0 && K.mainFlow != null) {
      var He = Be(K.mainFlow);
      l.fillStyle = "#facc15", l.beginPath(), l.arc(X, He, 4, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 1.5, l.beginPath(), l.arc(X, He, 4, 0, Math.PI * 2), l.stroke();
    }
  }
}
function Mg(e, t) {
  t && t.stopPropagation();
  var n = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), r = n.indexOf(e);
  r >= 0 ? n.splice(r, 1) : n.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(n)), pn();
}
function Ig() {
  var e = document.getElementById("addStockInput").value, t = El(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (Yn().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var n = Zr(["watchlistAdd", "watchlistAddStock"]);
  if (!n) {
    alert(Bl);
    return;
  }
  Promise.resolve(n.call(yr.api, t, void 0, be ? Al(be) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", qr();
  }).catch(function(r) {
    alert("添加失败: " + (r && r.message || r));
  });
}
var gi = !1;
function gu() {
  xe.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + Ia() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', mc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Lc() {
  if (!gi) {
    gi = !0;
    var e = Yn();
    Ph(), Ih(e).then(function(t) {
      if (gi = !1, Ao(), !t.length) {
        gu();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), xe = [], e.forEach(function(r) {
        var l = n[r];
        l && xe.push(l);
      }), Ec(), pn(), d0(), document.getElementById("stockCount").textContent = xe.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + Ia() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', mc(), Bh(xe).then(function() {
        pn();
      });
    }).catch(function() {
      gi = !1, Ao(), gu();
    });
  }
}
var Gl = "", Nr = null, zi = !1, yu = !1, Di = "";
function Pg() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function rd(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function ld() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = Di === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function Fg(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, _r(n), n.onclick = function(o) {
    o.target === n && s0();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", Gl = e, Nr = null, zi = !1, yu = !1, Di = "", n.style.display = "flex", Cr(n), br();
  var r = Pg();
  if (rd(e) && r)
    Di = "fuyao", ld(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
      return o.json();
    }).then(function(o) {
      if (Gl !== e) return;
      var i = o && o.code === 0 && o.data || null, a = i && i.items || [];
      function s(u) {
        return ("0" + u).slice(-2);
      }
      Nr = a.map(function(u) {
        var f = u.publish_time_ms ? new Date(u.publish_time_ms) : null, d = f ? f.getFullYear() + "-" + s(f.getMonth() + 1) + "-" + s(f.getDate()) + " " + s(f.getHours()) + ":" + s(f.getMinutes()) : "";
        return {
          title: u.title || "",
          url: u.jump_url || "",
          date: d,
          source: u.source || "",
          type: u.type === 100 ? "公告" : u.type === 2 ? "研报" : "新闻"
        };
      }), br();
    }).catch(function() {
      Gl === e && (Nr = [], zi = !0, br());
    });
  else if (rd(e))
    yu = !0, br();
  else {
    Di = "em", ld();
    var l = Gn();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(o) {
      return o.json();
    }).then(function(o) {
      Gl === e && (Nr = o && o.items || [], br());
    }).catch(function() {
      Gl === e && (Nr = [], zi = !0, br());
    });
  }
}
function br() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", yu) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Nr === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (zi) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = Nr;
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
    return Ft(g) + c + ' <span style="color:var(--muted);font-weight:400">' + w + "条</span>";
  }
  function i(g) {
    var w = g.type === "公告", v = g.type === "研报", c = w ? "background:rgba(56,189,248,.15);color:#38bdf8" : v ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", h = (g.date || "").split(" ")[1] || "", y = g.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + Ft(g.source) + "</span>" : "", E = g.url ? '<a href="' + Ft(g.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + Ft(g.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + Ft(g.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + c + '">' + (w ? "公告" : v ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + Ft(h) + "</span>" + y + "</div>" + E + "</div>";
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
function s0() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function u0() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function c0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function zc() {
  var e = Object.keys(Xr()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function bg(e, t, n) {
  var r = Xr(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], hc(r), c0();
}
function Ng(e) {
  var t = Xr();
  delete t[e], hc(t), Dc();
}
function Lg() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', _r(e), e.onclick = function(t) {
    t.target === e && f0();
  }), Dc(), e.style.display = "flex", Cr(e);
}
function f0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Dc() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Xr(), n = Yn(), r = {};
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
      var f = s && s.price ? s.price.toFixed(2) : "--", d = Ft(r[i] || i);
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + d + ' <span style="color:var(--muted);font-size:10px">' + Ft(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + f + '</b></span><input type="number" step="any" value="' + (a.hi || "") + `" placeholder="上限" onchange="setAlert('` + Rn(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.hi && s && s.price >= a.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (a.lo || "") + `" placeholder="下限" onchange="setAlert('` + Rn(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.lo && s && s.price <= a.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + Rn(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function d0() {
  var e = Xr();
  if (Object.keys(e).length) {
    var t = u0(), n = [];
    xe.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && p0(n);
  }
}
var od = null;
function p0(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(n) {
    return Ft(n);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(od), od = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(n) {
    try {
      new Notification("到价提醒", { body: n });
    } catch {
    }
  });
}
zc();
La();
var Xl = null;
function Ao() {
  if (Xl && clearTimeout(Xl), Jo()) {
    Xl = setTimeout(Ao, 2e3);
    return;
  }
  if (!Dt()) {
    Xl = setTimeout(Ao, 6e4);
    return;
  }
  Xl = setTimeout(function() {
    Lc();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var yr = null, Ne = null;
function _r(e) {
  (Ne || document.body).appendChild(e);
}
function Zr(e) {
  for (var t = {}, n = 0; n < e.length; n++)
    if (typeof t[e[n]] == "function") return t[e[n]];
  return null;
}
function zg() {
  var e = {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), n = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, n]).then(function(r) {
    var l = r[0] && r[0].groups || [], o = r[1] || {}, i = o.symbols || o.list || [];
    au = {};
    var a = [], s = {};
    l.forEach(function(m) {
      !m || !m.name || (au[m.name] = m.id, s[m.name] = { name: m.name, codes: [] }, a.push(s[m.name]));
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
    }), p.length && (No = p), Bn = a, be && !Tr(be) && (be = null);
  });
}
function qr() {
  return zg().then(function() {
    Go(), pn();
  });
}
var yi = null;
function Dg() {
  if (yi) return yi;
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
  return n && (yi = { light: e, dark: t }), yi;
}
function Bg() {
  if (Ne) {
    var e = Dg(), t = e ? Pc() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var r = 0; r < n.length; r++) {
        var l = t[n[r][0]];
        l && Ne.style.setProperty(n[r][1], "hsl(" + l + ")");
      }
      t["--fg-primary"] && Ne.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && Ne.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var o = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], i = 0; i < o.length; i++) Ne.style.removeProperty(o[i]);
  }
}
var Br = null;
function Rg(e) {
  h0();
  var t = function() {
    Br = null;
    var n = document.getElementById("klineModal");
    if (!(!n || n.style.display !== "flex" || e !== On)) {
      if (Jo()) {
        Br = setTimeout(t, 3e4);
        return;
      }
      Na(e), Br = setTimeout(t, Dt() ? 6e5 : 36e5);
    }
  };
  Br = setTimeout(t, Dt() ? 6e5 : 36e5);
}
function h0() {
  Br && (clearTimeout(Br), Br = null);
}
var Bi = null;
function Ag(e) {
  Bi = e;
}
function Jo() {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    if (Bi && (Bi.offsetWidth === 0 || Bi.offsetHeight === 0)) return !0;
  } catch {
  }
  if (!Ne) return !0;
  try {
    return Ne.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Og = [
  ["getPriceAlerts", Xr],
  ["saveAlerts", hc],
  ["exportWatchlist", Qv],
  ["importWatchlistFile", Yv],
  ["dataDateStr", Ia],
  ["updTradeStatus", mc],
  ["isTradingTime", Dt],
  ["isIndexCode", Jr],
  ["isNoFlow", Sr],
  ["isEtfCode", vc],
  ["formatMoneyUnit", Pa],
  ["saveSessionItem", Tn],
  ["getSessionItem", Fa],
  ["themeCardBg", Er],
  ["setupHdCanvas", Qn],
  ["getList", Yn],
  ["saveList", Jv],
  ["normalizeCode", El],
  ["boardTagHtml", gc],
  ["toTQ", Rl],
  ["parseQuoteText", Vo],
  ["fetchQuotes", Ih],
  ["fetchMarketIndices", Ph],
  ["renderIndexBubbles", ou],
  ["openIndexModal", Zv],
  ["emJsonp", Qo],
  ["parseTxMinuteResp", iu],
  ["fetchIntraday", yc],
  ["fetch5DayTrends", Fh],
  ["fetchEastmoney5DayTrends", bh],
  ["fetchIntradayFundFlow", wc],
  ["fetchRemoteIntradayFundFlow", Nh],
  ["fetchDailyFundFlow", Lh],
  ["fetchRemoteDailyFundFlow", zh],
  ["fetchEMIndexKline", Dh],
  ["fetchEMStockKline", kc],
  ["fetchKlineProxy", Sc],
  ["fetchKline", Yo],
  ["enrichMultiDayData", Bh],
  ["toggleDir", eg],
  ["renderToggles", Ec],
  ["toggleCol", tg],
  ["toggleColDD", ng],
  ["closeColDD", aa],
  ["fmt", Rh],
  ["getDir", Ah],
  ["sortedData", Oh],
  ["buildGridCSS", jh],
  ["render", pn],
  ["doSort", rg],
  ["loadGroups", lg],
  ["saveGroups", og],
  ["tspGroupWrites", Tc],
  ["tspGroupId", Al],
  ["escHtml", Ft],
  ["escJs", Rn],
  ["groupByName", Tr],
  ["renderGroupBar", Go],
  ["updateTableH", Cc],
  ["selectGroup", Hh],
  ["createGroup", ig],
  ["renameGroup", ag],
  ["deleteGroup", sg],
  ["openBatchAddDialog", ug],
  ["closeBatchAdd", sa],
  ["batchToggleAll", cg],
  ["batchUpdateCount", Kh],
  ["batchAddConfirm", fg],
  ["loadSpark", Wh],
  ["drawSpark", Uh],
  ["loadKlineThumb", _c],
  ["drawKlineThumb", cu],
  ["formatFlowMoney", An],
  ["toggleFlowLine", $h],
  ["updateHeaderFlowValues", Nl],
  ["getMinuteIndex", ho],
  ["refreshSparkData", ua],
  ["retrySparkFlow", Vh],
  ["bringModalFront", Cr],
  ["openSparkModal", ba],
  ["closeSparkModal", du],
  ["onSparkHover", Qh],
  ["drawBigSpark", hn],
  ["toggle5dVolume", pg],
  ["update5dVolBtn", Ic],
  ["refresh5DayData", pu],
  ["open5DayModal", hg],
  ["parseAndPrepare5DayData", Yh],
  ["close5DayModal", Gh],
  ["on5DayHover", bi],
  ["draw5DayChart", kn],
  ["syncKlineBtnState", Ni],
  ["openKlineModal", Xh],
  ["loadKlineData", Na],
  ["closeKlineModal", hu],
  ["loadKlineBoards", Jh],
  ["loadKlineEvents", mg],
  ["openSettingsModal", vg],
  ["closeSettingsModal", gg],
  ["saveProxyBase", yg],
  ["saveFuyaoKey", xg],
  ["applyAutoScale", Zh],
  ["toggleAutoScale", wg],
  ["getThemeMode", Xo],
  ["resolvedTheme", Pc],
  ["applyTheme", La],
  ["setThemeMode", e0],
  ["cycleTheme", kg],
  ["redrawForScaleChange", Sg],
  ["toggleWatch", Eg],
  ["removeSparkUnderlay", Fc],
  ["sparkFreezeUnderlay", n0],
  ["closeEtfHoldPop", za],
  ["sparkNameClick", Cg],
  ["ehSortBy", _g],
  ["ehArrow", rl],
  ["ehHeaderHtml", r0],
  ["renderEtfHoldRows", Tl],
  ["applyEtfQuotes", l0],
  ["openEtfHoldPop", bc],
  ["setKlineZoom", o0],
  ["calcMA", Li],
  ["klineCandleAreaW", Nc],
  ["initChipDist", i0],
  ["computeChipDist", a0],
  ["onKlineHover", vu],
  ["drawKlineChart", qt],
  ["togglePin", Mg],
  ["addStock", Ig],
  ["showFetchError", gu],
  ["loadData", Lc],
  ["openNewsModal", Fg],
  ["renderNewsBody", br],
  ["closeNewsModal", s0],
  ["getAlertFired", u0],
  ["requestNotifyPermission", c0],
  ["updateAlertBadge", zc],
  ["setAlert", bg],
  ["removeAlert", Ng],
  ["openAlertModal", Lg],
  ["closeAlertModal", f0],
  ["renderAlertRows", Dc],
  ["checkPriceAlerts", d0],
  ["fireAlertBanner", p0],
  ["scheduleNextRefresh", Ao]
], Bc = "--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6", jg = "#klineModal .kline-btn,#modal5d .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}#klineModal .kline-btn:hover,#klineModal .kline-btn.active,#modal5d .kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}";
function m0() {
  try {
    if (!document.getElementById("wl-charts-style")) {
      var e = document.createElement("style");
      e.id = "wl-charts-style", e.textContent = jg, document.head.appendChild(e);
    }
  } catch {
  }
  try {
    Ne = document.body;
  } catch {
  }
  try {
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Og.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  } catch {
  }
}
const Oo = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), Hg = 12, id = [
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
], v0 = {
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
}, g0 = {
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
function Kg(e, t) {
  const n = e ? v0 : g0;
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
function Wg(e) {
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
function ad() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 690 || n >= 780 && n <= 905;
}
function Ug(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function Rc(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function sd(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function $g(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function ud() {
  const e = /* @__PURE__ */ new Date(), t = (n) => (n < 10 ? "0" : "") + n;
  return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}`;
}
function us(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function y0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, a = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / a) * a, u = [];
  for (let f = s; f <= t + a * 1e-3; f += a) u.push(f);
  return u;
}
function x0(e) {
  if (!/^\d{6}$/.test(e)) return e;
  if (e.startsWith("920")) return e + ".BJ";
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function Vg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? "sh" + e : t === "4" || t === "8" ? "bj" + e : "sz" + e;
}
async function Qg(e) {
  let t = 0, n = 0;
  try {
    const r = await fetch(Oo + "/astock/tencent_quote?list=" + Vg(e.code), { cache: "no-cache" }).then((o) => o.json()), l = Vo(r && r.raw || "")[0];
    l && (t = l.float_mcap_yi || 0, n = l.mcap_yi || 0);
  } catch {
  }
  try {
    Xh(x0(e.code), e.name, t, n);
  } catch (r) {
    console.error("打开日K失败", r);
  }
}
function Yg(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    ba(x0(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
  }
}
function Gg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function cd(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function cs(e, t) {
  if (t === "stock") {
    const n = Gg(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    cd("/stock-analysis");
    return;
  }
  cd(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function tl(e, t, n = "f62") {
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
async function nl(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch(Oo + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + Oo + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function Xg(e) {
  const t = new Date(e * 1e3 + 288e5), n = t.getUTCHours() * 60 + t.getUTCMinutes();
  return n <= 570 ? 0 : n <= 690 ? n - 570 : n <= 779 ? 119 : n <= 900 ? 120 + (n - 780) : 239;
}
function fs(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
const fd = 96;
function Jg(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, a = G.useRef(null), s = G.useRef(null), u = G.useRef(null), f = G.useRef(null), d = G.useRef(-1), p = G.useRef([]), m = G.useRef(null), x = G.useRef(null);
  return m.current = e.onToggle || null, G.useEffect(() => {
    const g = s.current, w = u.current;
    function v() {
      const k = [];
      for (const T of n) {
        const _ = [];
        for (const b of t) {
          const I = b.data[T];
          I != null && !isNaN(I) && _.push({ t: b.t, v: I });
        }
        _.length && k.push({ code: T, name: l[T] || T, color: r[T] || "#94a3b8", pts: _ });
      }
      return k;
    }
    function c() {
      const k = s.current;
      if (!k) return;
      const T = k.getBoundingClientRect(), _ = window.devicePixelRatio || 1, b = T.width > 0 ? T.width : 860, I = T.height > 0 ? T.height : 420;
      k.width = Math.round(b * _), k.height = Math.round(I * _);
      const S = k.getContext("2d");
      S.setTransform(_, 0, 0, _, 0, 0), S.fillStyle = i.card, S.fillRect(0, 0, b, I);
      const P = v();
      if (!P.length) {
        S.fillStyle = i.muted, S.font = "13px sans-serif", S.textAlign = "center", S.textBaseline = "middle", S.fillText(o, b / 2, I / 2), f.current = null;
        return;
      }
      let F = 1 / 0, se = -1 / 0, H = 1 / 0, N = -1 / 0;
      P.forEach((Z) => Z.pts.forEach((K) => {
        K.t < F && (F = K.t), K.t > se && (se = K.t), K.v < H && (H = K.v), K.v > N && (N = K.v);
      }));
      const ne = se - F < 60, L = fd, M = 64, R = 16 + L, B = 16, W = 28, ce = b - M - R, Q = I - B - W;
      isFinite(H) || (H = -1e8, N = 1e8), H === N && (H -= 1e8, N += 1e8);
      const Y = (N - H) * 0.08;
      H -= Y, N += Y;
      const oe = (Z) => ne ? M + ce * 0.5 : M + Xg(Z) / 239 * ce, $ = (Z) => B + (N - Z) / (N - H) * Q, ae = y0(H, N, 5), ze = ae.length > 1 ? ae[1] - ae[0] : 1e8;
      S.font = "11px sans-serif", S.textAlign = "right", S.textBaseline = "middle", ae.forEach((Z) => {
        const K = $(Z);
        S.strokeStyle = i.grid, S.beginPath(), S.moveTo(M, K), S.lineTo(b - R, K), S.stroke(), S.fillStyle = i.muted, S.fillText((Z / 1e8).toFixed(ze / 1e8 >= 1 ? 1 : 2), M - 8, K);
      }), H < 0 && N > 0 && (S.save(), S.setLineDash([4, 4]), S.strokeStyle = i.axisLine, S.beginPath(), S.moveTo(M, $(0)), S.lineTo(b - R, $(0)), S.stroke(), S.restore());
      const Me = d.current, ve = Me >= 0 && P[0] && P[0].pts[Me] ? P[0].pts[Me].t : null;
      if (ne)
        S.fillStyle = i.muted, S.font = "12px sans-serif", S.textAlign = "center", S.textBaseline = "top", S.fillText("交易时段每 30s 采样积累曲线 · 当前 " + us(F) + " 快照", b / 2, B + 4), S.fillText(us(F), oe(F), I - W + 8);
      else {
        S.textAlign = "center", S.textBaseline = "top", [
          [0, "09:30"],
          [30, "10:00"],
          [60, "10:30"],
          [90, "11:00"],
          [120, "11:30/13:00"],
          [150, "13:30"],
          [180, "14:00"],
          [210, "14:30"],
          [239, "15:00"]
        ].forEach(([q, j]) => {
          const De = M + q / 239 * ce;
          let Be = "center", He = De;
          if (q === 0)
            Be = "left", He = M - 2;
          else if (q === 239)
            Be = "right", He = b - R + 2;
          else if (De < M + 16 || De > b - R - 16) return;
          S.fillStyle = i.muted, S.textAlign = Be, S.fillText(j, He, I - W + 8), S.strokeStyle = i.gridSoft, S.beginPath(), S.moveTo(De, B), S.lineTo(De, I - W), S.stroke();
        }), S.textAlign = "center", p.current = [];
        const K = [];
        P.forEach((q) => {
          const j = q.pts[q.pts.length - 1];
          K.push({ code: q.code, name: q.name, color: q.color, v: j.v, ex: oe(j.t), ey: $(j.v) });
        });
        const X = K.filter((q) => q.v >= 0).sort((q, j) => j.v - q.v).slice(0, 10).sort((q, j) => q.ey - j.ey), Ce = K.filter((q) => q.v < 0).sort((q, j) => q.v - j.v).slice(0, 10).sort((q, j) => q.ey - j.ey), ge = b - L + 8, Qe = (q, j, De) => {
          const Be = q.length;
          if (!Be) return;
          const He = Math.max(7.5, Math.min(8.5, (De - j) / Be - 3));
          q.forEach((Ye, Ue) => {
            const we = j + (De - j) * (Be === 1 ? 0.5 : (Ue + 0.5) / Be), Ct = x.current === Ye.code, Re = x.current != null && !Ct;
            S.strokeStyle = Ye.color, S.fillStyle = Ye.color, S.globalAlpha = Ct ? 1 : Re ? 0.3 : 0.4, S.lineWidth = 1, S.beginPath(), S.moveTo(Math.min(Ye.ex + 4, ge - 7), Ye.ey), S.lineTo(ge - 5, we), S.stroke();
            const ke = Ye.v >= 0 ? "#f04438" : "#12b76a";
            S.globalAlpha = Re ? 0.3 : 1, S.beginPath(), S.arc(ge - 3, we, 2, 0, Math.PI * 2), S.fill(), S.font = (Ct ? "bold " : "") + He.toFixed(1) + "px sans-serif", S.textAlign = "left", S.textBaseline = "middle", S.fillStyle = "#ffffff", S.fillText("· " + Ye.name, ge, we);
            const rn = S.measureText("· " + Ye.name).width;
            S.fillStyle = ke, Re || (S.font = "bold " + He.toFixed(1) + "px sans-serif"), S.fillText((Ye.v >= 0 ? "+" : "") + (Ye.v / 1e8).toFixed(2) + "亿", ge + rn + 3, we), S.globalAlpha = 1, p.current.push({ code: Ye.code, x: ge - 8, y: we - 8, w: L - 12, h: 16 });
          });
        };
        Qe(X, B + 4, B + Q * 0.52), Qe(Ce, B + Q * 0.52 + 8, I - W - 2), ve != null && (S.save(), S.setLineDash([3, 3]), S.strokeStyle = i.hoverLine, S.beginPath(), S.moveTo(oe(ve), B), S.lineTo(oe(ve), I - W), S.stroke(), S.restore());
      }
      S.save(), S.beginPath(), S.rect(M, 0, ce, I - W), S.clip(), P.forEach((Z) => {
        const K = x.current != null && x.current !== Z.code;
        if (S.globalAlpha = K ? 0.3 : 1, S.strokeStyle = Z.color, S.fillStyle = Z.color, S.lineWidth = x.current === Z.code ? 2.5 : 1.2, ne) {
          const X = Z.pts[Z.pts.length - 1];
          S.beginPath(), S.arc(oe(X.t), $(X.v), 3.5, 0, Math.PI * 2), S.fill();
        } else if (S.beginPath(), Z.pts.forEach((X, Ce) => {
          const ge = oe(X.t), Qe = $(X.v);
          Ce === 0 ? S.moveTo(ge, Qe) : S.lineTo(ge, Qe);
        }), S.stroke(), ve != null) {
          let X = null, Ce = 1 / 0;
          for (const ge of Z.pts) {
            const Qe = Math.abs(ge.t - ve);
            Qe < Ce && (Ce = Qe, X = ge);
          }
          X && (S.beginPath(), S.arc(oe(X.t), $(X.v), 3, 0, Math.PI * 2), S.fill());
        }
        S.globalAlpha = 1;
      }), S.restore(), f.current = { vis: P, X: oe, single: ne };
    }
    function h(k) {
      const T = s.current, _ = T.getBoundingClientRect(), b = k.clientX - _.left, I = k.clientY - _.top;
      if (b > _.width - fd) {
        w.style.display = "none";
        const Y = p.current.find(($) => b >= $.x && b <= $.x + $.w && I >= $.y && I <= $.y + $.h), oe = Y ? Y.code : null;
        oe !== x.current && (x.current = oe, c());
        return;
      }
      x.current && (x.current = null, c());
      const S = f.current;
      if (!S || S.single) return;
      const P = s.current, F = P.getBoundingClientRect(), se = k.clientX - F.left, H = S.vis[0].pts;
      let N = -1, ne = 1 / 0;
      for (let Y = 0; Y < H.length; Y++) {
        const oe = Math.abs(S.X(H[Y].t) - se);
        oe < ne && (ne = oe, N = Y);
      }
      if (N < 0) return;
      d.current = N, c();
      const L = H[N].t, M = S.vis.map((Y) => {
        let oe = null, $ = 1 / 0;
        for (const ae of Y.pts) {
          const ze = Math.abs(ae.t - L);
          ze < $ && ($ = ze, oe = ae);
        }
        return oe ? { name: Y.name, color: Y.color, v: oe.v } : null;
      }).filter((Y) => Y != null).sort((Y, oe) => oe.v - Y.v);
      let R = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + us(H[N].t) + " · 累计主力净流入</div>";
      M.forEach((Y) => {
        R += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + Y.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + Y.name + '</span><span style="margin-left:auto;color:' + (Y.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Rc(Y.v) + "</span></div>";
      }), w.innerHTML = R, w.style.display = "block";
      const B = w.offsetWidth, W = w.offsetHeight;
      let ce = S.X(H[N].t) + 14;
      ce + B > F.width - 8 && (ce = S.X(H[N].t) - B - 14);
      let Q = k.clientY - F.top - W / 2;
      Q < 6 && (Q = 6), Q + W > F.height - 6 && (Q = F.height - W - 6), w.style.left = ce + "px", w.style.top = Q + "px";
    }
    function y() {
      d.current = -1, x.current = null, w.style.display = "none", c();
    }
    c(), g.addEventListener("mousemove", h), g.addEventListener("mouseleave", y);
    const E = new ResizeObserver(c);
    return E.observe(a.current), () => {
      g.removeEventListener("mousemove", h), g.removeEventListener("mouseleave", y), E.disconnect();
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
function dd(e) {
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
              onClick: () => p ? Qg(w) : s(w),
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
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: $g(w.price) }),
          /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: x(d ? w.main5 : w.main) }, children: Rc(d ? w.main5 : w.main) }),
          !d && /* @__PURE__ */ D.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: x(w.ratio) }, children: sd(w.ratio) }),
          /* @__PURE__ */ D.jsx(
            "span",
            {
              title: p ? "点击查看分时图" : void 0,
              onClick: p ? () => Yg(w) : void 0,
              onMouseEnter: p ? (y) => {
                y.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: p ? (y) => {
                y.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: x(w.pct), cursor: p ? "pointer" : void 0 },
              children: sd(w.pct)
            }
          ),
          p && (() => {
            const y = u ? u.industry[w.code] : null, E = u ? u.concepts[w.code] || [] : [], k = E.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
              /* @__PURE__ */ D.jsx("span", { title: y || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: y || "--" }),
              /* @__PURE__ */ D.jsx("span", { title: E.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: U.muted, fontSize: 11 }, children: k })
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
function Zg(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function pd(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function ds(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: a, night: s } = e, u = G.useRef(null), f = G.useRef(null), d = G.useRef(null), p = G.useRef(null), m = G.useRef(-1), x = G.useRef(i);
  return x.current = i, G.useEffect(() => {
    const g = f.current, w = d.current;
    function v() {
      const T = f.current;
      if (!T) return;
      const _ = T.getBoundingClientRect(), b = Math.max(window.devicePixelRatio || 1, 1.5), I = _.width > 0 ? _.width : 320, S = _.height > 0 ? _.height : 140;
      T.width = Math.round(I * b), T.height = Math.round(S * b);
      const P = T.getContext("2d");
      P.setTransform(b, 0, 0, b, 0, 0);
      const F = r.filter((Q) => Q.v != null && !isNaN(Q.v)), se = 36, H = 8, N = 4, ne = 18, L = I - se - H, M = S - N - ne, R = S - ne;
      if (p.current = F.length ? { bars: F, slot: L / F.length, padL: se } : null, !F.length) {
        P.fillStyle = a.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", I / 2, S / 2);
        return;
      }
      const B = L / F.length, W = Math.max(...F.map((Q) => Math.abs(Q.v))) || 1, ce = (M - 13) / W;
      P.textBaseline = "middle";
      for (const Q of y0(0, W, 4)) {
        if (Q <= 0) continue;
        const Y = R - Q * ce;
        P.strokeStyle = a.gridSoft, P.beginPath(), P.moveTo(se, Y), P.lineTo(I - H, Y), P.stroke(), P.fillStyle = a.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((Q / 1e8).toFixed(Q / 1e8 >= 10 ? 0 : 1) + "亿", se - 4, Y);
      }
      P.strokeStyle = a.axisLine, P.beginPath(), P.moveTo(se - 2, R + 0.5), P.lineTo(I - H, R + 0.5), P.stroke(), F.forEach((Q, Y) => {
        const oe = Q.v, $ = Math.min(B * 0.62, 34), ae = se + Y * B + (B - $) / 2, ze = Math.max(2, Math.abs(oe) * ce), Me = R - ze, ve = oe >= 0 ? U.up : U.down, Z = P.createLinearGradient(0, Me, 0, R);
        if (Z.addColorStop(0, ve), Z.addColorStop(1, oe >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = Z, pd(P, ae, Me, $, ze, 3), P.fill(), m.current === Y && (P.strokeStyle = a.hoverStroke, P.lineWidth = 1, pd(P, ae + 0.5, Me + 0.5, $ - 1, ze, 3), P.stroke()), P.fillStyle = ve, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(Zg(oe), ae + $ / 2, Me - 7), Q.pct != null && !isNaN(Q.pct)) {
          const Ce = (Q.pct >= 0 ? "+" : "") + Q.pct.toFixed(2) + "%";
          Q.pct >= 0;
          const ge = R - Me;
          ge >= 16 ? (P.fillStyle = s ? "#ffffff" : a.text, P.font = "bold 8.5px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText(Ce, ae + $ / 2, Me + ge / 2), P.textBaseline = "alphabetic") : (P.fillStyle = s ? "#ffffff" : a.text, P.font = "8.5px sans-serif", P.textAlign = "center", P.textBaseline = "alphabetic", P.fillText(Ce, ae + $ / 2, Me - 16));
        }
        P.font = "10px sans-serif", P.fillStyle = o[Q.code] || a.text;
        const K = B - 3;
        let X = Q.name;
        if (P.measureText(X).width > K) {
          for (; X.length > 1 && P.measureText(X + "…").width > K; ) X = X.slice(0, -1);
          X += "…";
        }
        P.fillText(X, ae + $ / 2, R + 12);
      });
    }
    function c(T) {
      const _ = p.current;
      if (!_) return -1;
      const b = f.current, I = b.getBoundingClientRect(), S = Math.floor((T.clientX - I.left - _.padL) / _.slot);
      return S >= 0 && S < _.bars.length ? S : -1;
    }
    function h(T) {
      const _ = c(T);
      if (_ !== m.current && (m.current = _, v()), _ < 0) {
        w.style.display = "none";
        return;
      }
      const b = p.current.bars[_], I = b.v, S = I >= 0 ? "#ef4444" : "#22c55e";
      w.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + b.name + '</span><span style="color:' + a.muted + ';font-size:10px">' + b.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + S + '">' + Rc(I) + (b.pct != null && !isNaN(b.pct) ? '<span style="color:' + a.muted + '"> · 涨跌幅 </span><span style="color:' + (b.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (b.pct >= 0 ? "+" : "") + b.pct.toFixed(2) + "%</span>" : "") + "</div>" + (b.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + a.muted + '">主力净流入占比 </span><span style="color:' + S + '">' + b.ratio.toFixed(2) + "%</span></div>" : ""), w.style.display = "block";
      const P = f.current, F = P.getBoundingClientRect(), se = w.offsetWidth, H = w.offsetHeight;
      let N = T.clientX - F.left + 12, ne = T.clientY - F.top - H - 8;
      N + se > F.width - 6 && (N = T.clientX - F.left - se - 12), N < 4 && (N = 4), ne < 4 && (ne = T.clientY - F.top + 16), ne + H > F.height - 2 && (ne = F.height - H - 2), ne < 2 && (ne = 2), w.style.left = N + "px", w.style.top = ne + "px";
    }
    function y() {
      m.current !== -1 && (m.current = -1, v()), w.style.display = "none";
    }
    function E() {
      const T = p.current;
      T && m.current >= 0 && x.current(T.bars[m.current]);
    }
    v(), g.addEventListener("mousemove", h), g.addEventListener("mouseleave", y), g.addEventListener("click", E);
    const k = new ResizeObserver(v);
    return u.current && k.observe(u.current), () => {
      g.removeEventListener("mousemove", h), g.removeEventListener("mouseleave", y), g.removeEventListener("click", E), k.disconnect();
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
function qg() {
  const [e, t] = G.useState(() => {
    try {
      const C = localStorage.getItem("moneyflow.curveKind");
      if (C === "industry" || C === "concept") return C;
    } catch {
    }
    return "industry";
  }), [n, r] = G.useState(() => {
    try {
      const C = localStorage.getItem("moneyflow.rankKind");
      if (C === "stock" || C === "industry" || C === "concept") return C;
    } catch {
    }
    return "stock";
  }), [l, o] = G.useState([]), [i, a] = G.useState({}), [s, u] = G.useState(0), [f, d] = G.useState(""), [p, m] = G.useState(() => {
    try {
      const C = JSON.parse(sessionStorage.getItem("moneyflow.boardMap") || "null");
      if (C && C.date === fs() && C.industry) return { industry: C.industry, concepts: C.concepts };
    } catch {
    }
    return null;
  }), [x, g] = G.useState({ stock: null, industry: null, concept: null }), [w, v] = G.useState("local"), [c, h] = G.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.sel") || "{}") || {};
    } catch {
      return {};
    }
  });
  G.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.sel", JSON.stringify(c));
    } catch {
    }
  }, [c]);
  const [y, E] = G.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}") || {};
    } catch {
      return {};
    }
  });
  G.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.curveHide", JSON.stringify(y));
    } catch {
    }
  }, [y]);
  const [k, T] = G.useState(""), [_, b] = G.useState(!1), [I, S] = G.useState(!1), P = G.useRef({}), F = G.useRef(0), se = G.useRef(!1), H = G.useRef({ industry: null, concept: null }), N = G.useRef(null), [ne, L] = G.useState(null), [M, R] = G.useState(null), [B, W] = G.useState(() => {
    try {
      const C = localStorage.getItem("moneyflow.theme");
      if (C === "dark" || C === "light") return C;
    } catch {
    }
    return "host";
  }), ce = G.useRef(0);
  function Q(C) {
    P.current[C] || (P.current[C] = id[F.current++ % id.length]);
  }
  function Y(C) {
    o(C.samples), a(C.names), u(C.count), d(C.date), S(C.trading);
  }
  async function oe(C, A = !1) {
    if (A) {
      const le = H.current[C];
      if (le) {
        Y(le);
        return;
      }
    }
    const V = await nl("/api/curve?kind=" + C), re = {
      samples: V.samples || [],
      names: V.names || {},
      count: V.count || 0,
      date: String(V.date || ""),
      trading: !!V.trading
    };
    H.current[C] = re, Y(re);
  }
  const $ = G.useRef(!1), ae = G.useRef({ industry: null, concept: null }), ze = G.useRef({});
  async function Me(C, A) {
    const V = l.length ? l[l.length - 1] : null, re = A.filter((le) => !(V && V.data[le] != null) && !ze.current[le]);
    if (re.length) {
      re.forEach((le) => {
        ze.current[le] = !0;
      });
      try {
        const ee = (await Promise.all(re.map(async (de) => {
          const he = await nl("/em/fflow?secid=90." + de + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: de, rows: he && he.rows || [] };
        }))).filter((de) => de.rows.length);
        if (!ee.length) return;
        o((de) => {
          const he = {};
          de.forEach((ft) => {
            he[ft.t] = { ...ft.data };
          });
          const Yt = ud();
          return ee.forEach(({ code: ft, rows: Ir }) => {
            Ir.forEach((Cn) => {
              const _n = String(Cn.date || "");
              if (!_n.startsWith(Yt)) return;
              const mn = Math.floor(new Date(_n.replace(" ", "T")).getTime() / 1e3);
              he[mn] || (he[mn] = {}), he[mn][ft] = Number(Cn.main) || 0;
            });
          }), Object.keys(he).map(Number).sort((ft, Ir) => ft - Ir).map((ft) => ({ t: ft, data: he[ft] }));
        });
      } catch {
      }
    }
  }
  async function ve(C) {
    if ($.current) return;
    const A = [.../* @__PURE__ */ new Set([
      ...Object.keys(c).filter((le) => le.startsWith("BK")),
      ..._t,
      ...Ze
    ])];
    if (!A.length) return;
    const V = A.slice().sort().join(","), re = ae.current[C];
    if (re && re.boards === V) {
      Y(re.snap);
      return;
    }
    $.current = !0;
    try {
      const ee = (await Promise.all(A.map(async (ot) => {
        const Xn = await nl("/em/fflow?secid=90." + ot + "&klt=5&lmt=200", 15e3).catch(() => null);
        return { code: ot, rows: Xn && Xn.rows || [] };
      }))).filter((ot) => ot.rows.length);
      if (!ee.length) return;
      const de = String(ee[0].rows[ee[0].rows.length - 1].date).slice(0, 10), he = {};
      ee.forEach(({ code: ot, rows: Xn }) => {
        Xn.forEach((Ac) => {
          const Oc = String(Ac.date || "");
          if (!Oc.startsWith(de)) return;
          const Da = Math.floor(new Date(Oc.replace(" ", "T")).getTime() / 1e3);
          he[Da] || (he[Da] = {}), he[Da][ot] = Number(Ac.main) || 0;
        });
      });
      const Yt = Object.keys(he).map(Number).sort((ot, Xn) => ot - Xn);
      if (!Yt.length) return;
      const ft = Yt.filter((ot) => ee.every(({ code: Xn }) => he[ot][Xn] != null)), Cn = (ft.length >= 2 ? ft : Yt).map((ot) => ({ t: ot, data: he[ot] })), _n = {}, mn = x[C];
      (mn ? [...mn.rowsIn, ...mn.rowsOut] : []).forEach((ot) => {
        ot.name && (_n[ot.code] = ot.name);
      });
      const Ol = {
        samples: Cn,
        names: _n,
        count: Cn.length,
        date: de.replace(/-/g, ""),
        trading: !1
      };
      ae.current[C] = { boards: V, snap: Ol }, Y(Ol);
    } finally {
      $.current = !1;
    }
  }
  async function Z() {
    if (!p)
      try {
        const C = await nl("/api/board-map", 3e4);
        if (C && C.date && C.industry && Object.keys(C.industry).length) {
          const A = { industry: C.industry, concepts: C.concepts || {} };
          m(A);
          try {
            sessionStorage.setItem("moneyflow.boardMap", JSON.stringify({ date: fs(), ...A }));
          } catch {
          }
        }
      } catch {
      }
  }
  async function K() {
    const C = ["stock", "industry", "concept"], A = (re, le) => {
      const ee = {};
      C.forEach((de, he) => {
        const Yt = re[he * 2], ft = re[he * 2 + 1];
        ee[de] = {
          total: Yt.total,
          ts: Yt.ts,
          metric: le ? le(he) : String(Yt.metric || "f62"),
          rowsIn: Yt.rows || [],
          rowsOut: ft.rows || []
        };
      }), g(ee);
    }, V = Date.now();
    if (X.api > V)
      try {
        let re = await Promise.all(C.flatMap((le) => [tl(le, "1"), tl(le, "0")]));
        return A(re), S(!1), v("jsonp"), "jsonp";
      } catch {
        return v("none"), "none";
      }
    try {
      const re = await Promise.all(C.flatMap((le) => [
        nl("/api/rank?kind=" + le + "&po=1"),
        nl("/api/rank?kind=" + le + "&po=0")
      ]));
      return A(re), X.api = 0, S(!!re[0].trading), v("local"), "local";
    } catch {
      X.api = Date.now() + 18e4;
      let le = await Promise.all(C.flatMap((ee) => [tl(ee, "1"), tl(ee, "0")]));
      return le.every((ee) => !(ee.rows || []).some((de) => de.main != null)) && le.some((ee) => (ee.rows || []).some((de) => de.main5 != null)) ? (le = await Promise.all(C.flatMap((ee) => [tl(ee, "1", "f164"), tl(ee, "0", "f164")])), A(le, () => "f164")) : A(le, () => "f62"), S(!1), v("jsonp"), "jsonp";
    }
  }
  const X = G.useRef({ api: 0, jsonp: 0 }), Ce = G.useRef(!1);
  async function ge(C = e) {
    if (!Ce.current) {
      Ce.current = !0, b(!0);
      try {
        await Promise.all([
          oe(C),
          K().catch(() => {
          })
        ]), p || await Z();
        const A = H.current[C];
        (!A || A.count === 0) && await ve(C).catch(() => {
        });
        {
          const V = x[C], re = [];
          V && (V.rowsIn.slice(0, 10).forEach((le) => {
            le.main != null && re.push(le.code);
          }), V.rowsOut.slice(0, 10).forEach((le) => {
            le.main != null && re.push(le.code);
          })), Object.keys(c).forEach((le) => {
            re.includes(le) || re.push(le);
          }), re.length && await Me(C, re);
        }
        T(""), ce.current = 0;
      } catch (A) {
        ce.current = Date.now(), T(String((A == null ? void 0 : A.message) || A) + " — 请启动 moneyflow_service.py (双击 启动资金流服务.bat)");
      } finally {
        Ce.current = !1, b(!1);
      }
    }
  }
  G.useEffect(() => {
    ge(e);
  }, []), G.useEffect(() => {
    if (se.current) return;
    const C = x[e];
    if (!C) return;
    const A = [...C.rowsIn.slice(0, 5), ...C.rowsOut.slice(0, 5)].map((re) => re.code);
    if (!A.length) return;
    A.forEach(Q);
    const V = {};
    A.forEach((re) => {
      V[re] = !0;
    }), se.current = !0, h(V);
  }, [x, e]);
  const Qe = G.useRef(() => {
  });
  Qe.current = () => {
    if (!Ug(N.current)) return;
    if (ad()) {
      ge();
      return;
    }
    const C = !x.stock || !x.industry || !x.concept;
    (k || C) && Date.now() - ce.current > 12e4 && ge();
  }, G.useEffect(() => {
    const C = setInterval(() => Qe.current(), 3e4), A = () => {
      document.hidden || Qe.current();
    };
    return document.addEventListener("visibilitychange", A), () => {
      clearInterval(C), document.removeEventListener("visibilitychange", A);
    };
  }, []);
  const q = ne ?? !0, j = G.useMemo(() => B === "host" && M ? M : q ? v0 : g0, [B, M, q]);
  function De() {
    let C = !0;
    try {
      const V = document.documentElement;
      V.classList.contains("dark") || document.body && document.body.classList.contains("dark") || /dark/i.test(getComputedStyle(V).colorScheme || "") ? C = !0 : C = !1;
    } catch {
    }
    let A = null;
    try {
      const V = N.current;
      if (V) {
        const re = getComputedStyle(V).getPropertyValue("--tf-bg").trim();
        if (re) {
          const le = Wg(re);
          le != null && le < 0.5 === C && (A = Kg(C, V));
        }
      }
    } catch {
    }
    return { night: C, pal: A };
  }
  G.useEffect(() => {
    if (B === "host") {
      const C = De();
      R(C.pal), L(C.night);
    } else
      R(null), L(B === "dark");
  }, [B]), G.useEffect(() => {
    if (B !== "host") return;
    let C;
    const A = new MutationObserver(() => {
      window.clearTimeout(C), C = window.setTimeout(() => {
        const V = De();
        R(V.pal), L(V.night);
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
      window.clearTimeout(C), A.disconnect();
    };
  }, [B]);
  function Be() {
    const C = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", Oo);
    if (C != null)
      try {
        const A = C.trim().replace(/\/+$/, "");
        A ? localStorage.setItem("moneyflow.api", A) : localStorage.removeItem("moneyflow.api"), location.reload();
      } catch {
      }
  }
  function He() {
    const C = B === "host" ? "dark" : B === "dark" ? "light" : "host";
    W(C);
    try {
      localStorage.setItem("moneyflow.theme", C);
    } catch {
    }
    if (C === "host") {
      const A = De();
      R(A.pal), L(A.night);
    } else
      R(null), L(C === "dark");
  }
  const Ye = ne == null ? {} : {
    "--mf-border": j.border,
    "--mf-border-soft": j.borderSoft,
    "--mf-chip": j.chip,
    "--mf-head": j.head,
    "--mf-dim": j.dim,
    "--tf-bg": j.bg,
    "--tf-surface": j.card,
    "--tf-fg": j.text,
    "--tf-muted": j.muted,
    "--accent": j.accent
  };
  async function Ue(C) {
    t(C);
    try {
      localStorage.setItem("moneyflow.curveKind", C);
    } catch {
    }
    P.current = {}, F.current = 0, se.current = !1;
    const A = H.current[C];
    A ? (Y(A), A.count || await ve(C).catch(() => {
    }), ad() && oe(C).catch(() => {
    })) : ge(C);
  }
  function we(C) {
    r(C);
    try {
      localStorage.setItem("moneyflow.rankKind", C);
    } catch {
    }
    x[C] || ge();
  }
  function Ct(C) {
    if (c[C]) {
      Re(C);
      return;
    }
    E((A) => {
      const V = { ...A, [C]: !0 };
      try {
        localStorage.setItem("moneyflow.curveHide", JSON.stringify(V));
      } catch {
      }
      return V;
    });
  }
  function Re(C) {
    h((A) => {
      const V = { ...A };
      if (V[C]) delete V[C];
      else {
        if (Object.keys(V).length >= Hg) return A;
        V[C] = !0, Q(C);
      }
      try {
        const re = JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}");
        re[C] && (delete re[C], localStorage.setItem("moneyflow.curveHide", JSON.stringify(re)));
      } catch {
      }
      return V;
    });
  }
  const ct = (C) => ({
    background: C ? U.accent : "transparent",
    color: C ? "#fff" : U.muted,
    border: "none",
    padding: "4px 11px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }), ke = {
    background: U.card,
    border: "1px solid " + U.border,
    color: U.text,
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }, rn = Object.keys(c), _t = [], Ze = [], Mt = x[e];
  Mt && (Mt.rowsIn.slice(0, 10).forEach((C) => {
    C.main != null && _t.push(C.code);
  }), Mt.rowsOut.slice(0, 10).forEach((C) => {
    C.main != null && Ze.push(C.code);
  }));
  const Se = [];
  [..._t, ...Ze, ...rn].forEach((C) => {
    !y[C] && !Se.includes(C) && Se.push(C);
  }), Se.forEach((C) => Q(C));
  const Ie = x[n];
  function Qt(C, A) {
    const V = x[C];
    if (!V) return [];
    const re = V.metric === "f164", le = (de) => re ? de.main5 : de.main, ee = (de) => de.slice(0, A).map((he) => ({ code: he.code, name: he.name, v: le(he), ratio: he.ratio, pct: he.pct })).filter((he) => he.v != null && !isNaN(he.v));
    return [...ee(V.rowsIn), ...ee(V.rowsOut)];
  }
  const ie = (C, A) => {
    var V;
    return "净流入/净流出 前" + A + (((V = x[C]) == null ? void 0 : V.metric) === "f164" ? " · 5日" : "");
  }, Ee = (C) => (A) => cs({ code: A.code, name: A.name }, C), nt = k ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : Ie ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: U.chip, bc: U.border, fg: U.muted }, It = { stock: "个股", industry: "行业", concept: "概念" }[n], ln = (Ie == null ? void 0 : Ie.metric) === "f164", Mr = w === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", qe = k || (Ie ? _ ? "刷新中…" : `${It} ${Ie.total} 个 · 曲线${f && f !== ud() ? `(${f.slice(4, 6)}-${f.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (ln ? " · 今日未生成(按5日主力)" : "") + Mr : "初始化…");
  return /* @__PURE__ */ D.jsxs("div", { ref: N, style: { ...Ye, height: "100vh", display: "flex", flexDirection: "column", background: U.bg, color: U.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ D.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: U.card, borderBottom: "1px solid " + U.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ D.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: U.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ D.jsx("span", { title: qe, style: {
        fontSize: 11,
        padding: "2px 8px",
        borderRadius: 10,
        border: "1px solid " + nt.bc,
        background: nt.bg,
        color: nt.fg,
        maxWidth: "44ch",
        overflow: "hidden",
        textOverflow: "ellipsis",
        flex: "none"
      }, children: qe }),
      Ie && !k && /* @__PURE__ */ D.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: U.text, flex: "none" }, children: [
        "数据日 ",
        fs(),
        /* @__PURE__ */ D.jsx("br", {}),
        "更新 ",
        new Date(Ie.ts * 1e3).toLocaleTimeString(),
        " · ",
        /* @__PURE__ */ D.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
          /* @__PURE__ */ D.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: I ? "#22c55e" : "#8b93a3", display: "inline-block" } }),
          /* @__PURE__ */ D.jsx("span", { style: { color: I ? U.text : U.muted }, children: I ? "实时中" : "已收盘" })
        ] })
      ] }),
      /* @__PURE__ */ D.jsx("span", { style: { flex: 1, minWidth: 8 } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11, color: U.muted, flex: "none" }, children: "曲线" }),
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + U.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["industry", "concept"].map((C) => /* @__PURE__ */ D.jsx("button", { style: ct(e === C), onClick: () => Ue(C), children: C === "industry" ? "行业" : "概念" }, C)) }),
      /* @__PURE__ */ D.jsx("span", { style: { width: 1, height: 18, background: U.border, flex: "none" } }),
      /* @__PURE__ */ D.jsx("span", { style: { fontSize: 11, color: U.muted, flex: "none" }, children: "排行" }),
      /* @__PURE__ */ D.jsx("div", { style: { display: "inline-flex", border: "1px solid " + U.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["stock", "industry", "concept"].map((C) => /* @__PURE__ */ D.jsx("button", { style: ct(n === C), onClick: () => we(C), children: C === "stock" ? "个股" : C === "industry" ? "行业" : "概念" }, C)) }),
      /* @__PURE__ */ D.jsx(
        "button",
        {
          style: { ...ke, ...B === "host" ? { borderColor: j.accent, color: j.text, background: j.chip } : {} },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环切换 (独立于面板, 不影响面板)",
          onClick: He,
          children: B === "host" ? "🖥 跟随面板" : q ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ D.jsx("button", { style: ke, title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", onClick: Be, children: "⚙ 代理" }),
      /* @__PURE__ */ D.jsx("button", { style: ke, disabled: _, onClick: () => ge(), children: "立即刷新" })
    ] }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 auto", minHeight: 0, margin: "8px 12px 0", display: "flex", gap: 8 }, children: [
      /* @__PURE__ */ D.jsx(
        Jg,
        {
          samples: l,
          selKeys: Se,
          colors: P.current,
          names: i,
          pal: j,
          onToggle: Ct,
          emptyHint: s === 0 ? I ? "交易时段 9:25 起每 30s 采样，今日曲线积累中" : "暂无最近交易日的曲线样本" : "点榜单行末「+」加入曲线（行业/概念）"
        }
      ),
      /* @__PURE__ */ D.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        /* @__PURE__ */ D.jsx(
          ds,
          {
            title: "行业资金流",
            note: ie("industry", 5),
            bars: Qt("industry", 5),
            sel: c,
            selColors: P.current,
            onOpen: Ee("industry"),
            pal: j,
            night: q
          }
        ),
        /* @__PURE__ */ D.jsx(
          ds,
          {
            title: "概念资金流",
            note: ie("concept", 5),
            bars: Qt("concept", 5),
            sel: c,
            selColors: P.current,
            onOpen: Ee("concept"),
            pal: j,
            night: q
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ D.jsx(
      ds,
      {
        title: "个股资金流",
        note: ie("stock", 15),
        bars: Qt("stock", 15),
        sel: c,
        selColors: P.current,
        onOpen: Ee("stock"),
        pal: j,
        night: q
      }
    ) }),
    /* @__PURE__ */ D.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: Ie ? /* @__PURE__ */ D.jsxs(D.Fragment, { children: [
      /* @__PURE__ */ D.jsx(
        dd,
        {
          title: "净流入榜",
          rows: Ie.rowsIn,
          metric: Ie.metric,
          kind: n,
          sel: c,
          colors: P.current,
          onToggle: Re,
          boardMap: p,
          onOpen: (C) => cs(C, n)
        }
      ),
      /* @__PURE__ */ D.jsx(
        dd,
        {
          title: "净流出榜",
          rows: Ie.rowsOut,
          metric: Ie.metric,
          kind: n,
          sel: c,
          colors: P.current,
          onToggle: Re,
          boardMap: p,
          onOpen: (C) => cs(C, n)
        }
      )
    ] }) : /* @__PURE__ */ D.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + U.borderSoft, borderRadius: 10, background: U.card, color: U.muted, fontSize: 13 }, children: k ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ D.jsxs("div", { style: { flex: "none", textAlign: "center", color: U.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ D.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Be, children: Oo }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const ey = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = _h(e);
        return Ag(e), t.render(/* @__PURE__ */ D.jsx(qg, {})), () => {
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
  ey as default
};
