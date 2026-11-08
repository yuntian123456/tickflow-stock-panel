var ld = { exports: {} }, la = {}, od = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zo = Symbol.for("react.element"), c0 = Symbol.for("react.portal"), f0 = Symbol.for("react.fragment"), d0 = Symbol.for("react.strict_mode"), p0 = Symbol.for("react.profiler"), h0 = Symbol.for("react.provider"), m0 = Symbol.for("react.context"), v0 = Symbol.for("react.forward_ref"), g0 = Symbol.for("react.suspense"), y0 = Symbol.for("react.memo"), x0 = Symbol.for("react.lazy"), bc = Symbol.iterator;
function w0(e) {
  return e === null || typeof e != "object" ? null : (e = bc && e[bc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var id = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, ad = Object.assign, sd = {};
function Pl(e, t, n) {
  this.props = e, this.context = t, this.refs = sd, this.updater = n || id;
}
Pl.prototype.isReactComponent = {};
Pl.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Pl.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function ud() {
}
ud.prototype = Pl.prototype;
function fu(e, t, n) {
  this.props = e, this.context = t, this.refs = sd, this.updater = n || id;
}
var du = fu.prototype = new ud();
du.constructor = fu;
ad(du, Pl.prototype);
du.isPureReactComponent = !0;
var Fc = Array.isArray, cd = Object.prototype.hasOwnProperty, pu = { current: null }, fd = { key: !0, ref: !0, __self: !0, __source: !0 };
function dd(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) cd.call(t, r) && !fd.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var s = Array(a), u = 0; u < a; u++) s[u] = arguments[u + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in a = e.defaultProps, a) l[r] === void 0 && (l[r] = a[r]);
  return { $$typeof: zo, type: e, key: o, ref: i, props: l, _owner: pu.current };
}
function k0(e, t) {
  return { $$typeof: zo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function hu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === zo;
}
function S0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Nc = /\/+/g;
function ba(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? S0("" + e.key) : t.toString(36);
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
        case c0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + ba(i, 0) : r, Fc(l) ? (n = "", e != null && (n = e.replace(Nc, "$&/") + "/"), fi(l, t, n, "", function(u) {
    return u;
  })) : l != null && (hu(l) && (l = k0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Nc, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Fc(e)) for (var a = 0; a < e.length; a++) {
    o = e[a];
    var s = r + ba(o, a);
    i += fi(o, t, n, s, l);
  }
  else if (s = w0(e), typeof s == "function") for (e = s.call(e), a = 0; !(o = e.next()).done; ) o = o.value, s = r + ba(o, a++), i += fi(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Ko(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return fi(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function E0(e) {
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
var Et = { current: null }, di = { transition: null }, T0 = { ReactCurrentDispatcher: Et, ReactCurrentBatchConfig: di, ReactCurrentOwner: pu };
function pd() {
  throw Error("act(...) is not supported in production builds of React.");
}
ce.Children = { map: Ko, forEach: function(e, t, n) {
  Ko(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Ko(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Ko(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!hu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
ce.Component = Pl;
ce.Fragment = f0;
ce.Profiler = p0;
ce.PureComponent = fu;
ce.StrictMode = d0;
ce.Suspense = g0;
ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = T0;
ce.act = pd;
ce.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = ad({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = pu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var a = e.type.defaultProps;
    for (s in t) cd.call(t, s) && !fd.hasOwnProperty(s) && (r[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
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
  return e = { $$typeof: m0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: h0, _context: e }, e.Consumer = e;
};
ce.createElement = dd;
ce.createFactory = function(e) {
  var t = dd.bind(null, e);
  return t.type = e, t;
};
ce.createRef = function() {
  return { current: null };
};
ce.forwardRef = function(e) {
  return { $$typeof: v0, render: e };
};
ce.isValidElement = hu;
ce.lazy = function(e) {
  return { $$typeof: x0, _payload: { _status: -1, _result: e }, _init: E0 };
};
ce.memo = function(e, t) {
  return { $$typeof: y0, type: e, compare: t === void 0 ? null : t };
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
ce.unstable_act = pd;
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
od.exports = ce;
var X = od.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var C0 = X, M0 = Symbol.for("react.element"), _0 = Symbol.for("react.fragment"), I0 = Object.prototype.hasOwnProperty, P0 = C0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, b0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function hd(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) I0.call(t, r) && !b0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: M0, type: e, key: o, ref: i, props: l, _owner: P0.current };
}
la.Fragment = _0;
la.jsx = hd;
la.jsxs = hd;
ld.exports = la;
var R = ld.exports, md = { exports: {} }, Kt = {}, vd = { exports: {} }, gd = {};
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
  function t(z, _) {
    var B = z.length;
    z.push(_);
    e: for (; 0 < B; ) {
      var D = B - 1 >>> 1, K = z[D];
      if (0 < l(K, _)) z[D] = _, z[B] = K, B = D;
      else break e;
    }
  }
  function n(z) {
    return z.length === 0 ? null : z[0];
  }
  function r(z) {
    if (z.length === 0) return null;
    var _ = z[0], B = z.pop();
    if (B !== _) {
      z[0] = B;
      e: for (var D = 0, K = z.length, fe = K >>> 1; D < fe; ) {
        var Q = 2 * (D + 1) - 1, Y = z[Q], ne = Q + 1, V = z[ne];
        if (0 > l(Y, B)) ne < K && 0 > l(V, Y) ? (z[D] = V, z[ne] = B, D = ne) : (z[D] = Y, z[Q] = B, D = Q);
        else if (ne < K && 0 > l(V, B)) z[D] = V, z[ne] = B, D = ne;
        else break e;
      }
    }
    return _;
  }
  function l(z, _) {
    var B = z.sortIndex - _.sortIndex;
    return B !== 0 ? B : z.id - _.id;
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
    for (var _ = n(u); _ !== null; ) {
      if (_.callback === null) r(u);
      else if (_.startTime <= z) r(u), _.sortIndex = _.expirationTime, t(s, _);
      else break;
      _ = n(u);
    }
  }
  function w(z) {
    if (m = !1, y(z), !g) if (n(s) !== null) g = !0, N(C);
    else {
      var _ = n(u);
      _ !== null && te(w, _.startTime - z);
    }
  }
  function C(z, _) {
    g = !1, m && (m = !1, v(M), M = -1), h = !0;
    var B = f;
    try {
      for (y(_), c = n(s); c !== null && (!(c.expirationTime > _) || z && !k()); ) {
        var D = c.callback;
        if (typeof D == "function") {
          c.callback = null, f = c.priorityLevel;
          var K = D(c.expirationTime <= _);
          _ = e.unstable_now(), typeof K == "function" ? c.callback = K : c === n(s) && r(s), y(_);
        } else r(s);
        c = n(s);
      }
      if (c !== null) var fe = !0;
      else {
        var Q = n(u);
        Q !== null && te(w, Q.startTime - _), fe = !1;
      }
      return fe;
    } finally {
      c = null, f = B, h = !1;
    }
  }
  var S = !1, T = null, M = -1, F = 5, I = -1;
  function k() {
    return !(e.unstable_now() - I < F);
  }
  function P() {
    if (T !== null) {
      var z = e.unstable_now();
      I = z;
      var _ = !0;
      try {
        _ = T(!0, z);
      } finally {
        _ ? b() : (S = !1, T = null);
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
  function te(z, _) {
    M = x(function() {
      z(e.unstable_now());
    }, _);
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
        var _ = 3;
        break;
      default:
        _ = f;
    }
    var B = f;
    f = _;
    try {
      return z();
    } finally {
      f = B;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(z, _) {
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
    var B = f;
    f = z;
    try {
      return _();
    } finally {
      f = B;
    }
  }, e.unstable_scheduleCallback = function(z, _, B) {
    var D = e.unstable_now();
    switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? D + B : D) : B = D, z) {
      case 1:
        var K = -1;
        break;
      case 2:
        K = 250;
        break;
      case 5:
        K = 1073741823;
        break;
      case 4:
        K = 1e4;
        break;
      default:
        K = 5e3;
    }
    return K = B + K, z = { id: p++, callback: _, priorityLevel: z, startTime: B, expirationTime: K, sortIndex: -1 }, B > D ? (z.sortIndex = B, t(u, z), n(s) === null && z === n(u) && (m ? (v(M), M = -1) : m = !0, te(w, B - D))) : (z.sortIndex = K, t(s, z), g || h || (g = !0, N(C))), z;
  }, e.unstable_shouldYield = k, e.unstable_wrapCallback = function(z) {
    var _ = f;
    return function() {
      var B = f;
      f = _;
      try {
        return z.apply(this, arguments);
      } finally {
        f = B;
      }
    };
  };
})(gd);
vd.exports = gd;
var F0 = vd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var N0 = X, Ut = F0;
function L(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var yd = /* @__PURE__ */ new Set(), so = {};
function Kr(e, t) {
  wl(e, t), wl(e + "Capture", t);
}
function wl(e, t) {
  for (so[e] = t, e = 0; e < t.length; e++) yd.add(t[e]);
}
var Ln = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), as = Object.prototype.hasOwnProperty, z0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, zc = {}, Lc = {};
function L0(e) {
  return as.call(Lc, e) ? !0 : as.call(zc, e) ? !1 : z0.test(e) ? Lc[e] = !0 : (zc[e] = !0, !1);
}
function R0(e, t, n, r) {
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
function D0(e, t, n, r) {
  if (t === null || typeof t > "u" || R0(e, t, n, r)) return !0;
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
var mu = /[\-:]([a-z])/g;
function vu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    mu,
    vu
  );
  at[t] = new Tt(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(mu, vu);
  at[t] = new Tt(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(mu, vu);
  at[t] = new Tt(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  at[e] = new Tt(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
at.xlinkHref = new Tt("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  at[e] = new Tt(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function gu(e, t, n, r) {
  var l = at.hasOwnProperty(t) ? at[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (D0(t, n, l, r) && (n = null), r || l === null ? L0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var On = N0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Wo = Symbol.for("react.element"), Zr = Symbol.for("react.portal"), qr = Symbol.for("react.fragment"), yu = Symbol.for("react.strict_mode"), ss = Symbol.for("react.profiler"), xd = Symbol.for("react.provider"), wd = Symbol.for("react.context"), xu = Symbol.for("react.forward_ref"), us = Symbol.for("react.suspense"), cs = Symbol.for("react.suspense_list"), wu = Symbol.for("react.memo"), Gn = Symbol.for("react.lazy"), kd = Symbol.for("react.offscreen"), Rc = Symbol.iterator;
function Bl(e) {
  return e === null || typeof e != "object" ? null : (e = Rc && e[Rc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Be = Object.assign, Fa;
function Yl(e) {
  if (Fa === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Fa = t && t[1] || "";
  }
  return `
` + Fa + e;
}
var Na = !1;
function za(e, t) {
  if (!e || Na) return "";
  Na = !0;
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
    Na = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Yl(e) : "";
}
function B0(e) {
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
      return e = za(e.type, !1), e;
    case 11:
      return e = za(e.type.render, !1), e;
    case 1:
      return e = za(e.type, !0), e;
    default:
      return "";
  }
}
function fs(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case qr:
      return "Fragment";
    case Zr:
      return "Portal";
    case ss:
      return "Profiler";
    case yu:
      return "StrictMode";
    case us:
      return "Suspense";
    case cs:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case wd:
      return (e.displayName || "Context") + ".Consumer";
    case xd:
      return (e._context.displayName || "Context") + ".Provider";
    case xu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case wu:
      return t = e.displayName || null, t !== null ? t : fs(e.type) || "Memo";
    case Gn:
      t = e._payload, e = e._init;
      try {
        return fs(e(t));
      } catch {
      }
  }
  return null;
}
function A0(e) {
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
      return fs(t);
    case 8:
      return t === yu ? "StrictMode" : "Mode";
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
function fr(e) {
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
function Sd(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function O0(e) {
  var t = Sd(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
  e._valueTracker || (e._valueTracker = O0(e));
}
function Ed(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Sd(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Ii(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ds(e, t) {
  var n = t.checked;
  return Be({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Dc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = fr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Td(e, t) {
  t = t.checked, t != null && gu(e, "checked", t, !1);
}
function ps(e, t) {
  Td(e, t);
  var n = fr(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? hs(e, t.type, n) : t.hasOwnProperty("defaultValue") && hs(e, t.type, fr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Bc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function hs(e, t, n) {
  (t !== "number" || Ii(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Gl = Array.isArray;
function fl(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + fr(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function ms(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(L(91));
  return Be({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Ac(e, t) {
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
  e._wrapperState = { initialValue: fr(n) };
}
function Cd(e, t) {
  var n = fr(t.value), r = fr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Oc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Md(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function vs(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Md(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var $o, _d = function(e) {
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
}, j0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(Zl).forEach(function(e) {
  j0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Zl[t] = Zl[e];
  });
});
function Id(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Zl.hasOwnProperty(e) && Zl[e] ? ("" + t).trim() : t + "px";
}
function Pd(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Id(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var H0 = Be({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function gs(e, t) {
  if (t) {
    if (H0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(L(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(L(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(L(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(L(62));
  }
}
function ys(e, t) {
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
var xs = null;
function ku(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var ws = null, dl = null, pl = null;
function jc(e) {
  if (e = Do(e)) {
    if (typeof ws != "function") throw Error(L(280));
    var t = e.stateNode;
    t && (t = ua(t), ws(e.stateNode, e.type, t));
  }
}
function bd(e) {
  dl ? pl ? pl.push(e) : pl = [e] : dl = e;
}
function Fd() {
  if (dl) {
    var e = dl, t = pl;
    if (pl = dl = null, jc(e), t) for (e = 0; e < t.length; e++) jc(t[e]);
  }
}
function Nd(e, t) {
  return e(t);
}
function zd() {
}
var La = !1;
function Ld(e, t, n) {
  if (La) return e(t, n);
  La = !0;
  try {
    return Nd(e, t, n);
  } finally {
    La = !1, (dl !== null || pl !== null) && (zd(), Fd());
  }
}
function co(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ua(n);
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
var ks = !1;
if (Ln) try {
  var Al = {};
  Object.defineProperty(Al, "passive", { get: function() {
    ks = !0;
  } }), window.addEventListener("test", Al, Al), window.removeEventListener("test", Al, Al);
} catch {
  ks = !1;
}
function U0(e, t, n, r, l, o, i, a, s) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var ql = !1, Pi = null, bi = !1, Ss = null, K0 = { onError: function(e) {
  ql = !0, Pi = e;
} };
function W0(e, t, n, r, l, o, i, a, s) {
  ql = !1, Pi = null, U0.apply(K0, arguments);
}
function V0(e, t, n, r, l, o, i, a, s) {
  if (W0.apply(this, arguments), ql) {
    if (ql) {
      var u = Pi;
      ql = !1, Pi = null;
    } else throw Error(L(198));
    bi || (bi = !0, Ss = u);
  }
}
function Wr(e) {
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
function Rd(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Hc(e) {
  if (Wr(e) !== e) throw Error(L(188));
}
function $0(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Wr(e), t === null) throw Error(L(188));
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
        if (o === n) return Hc(l), e;
        if (o === r) return Hc(l), t;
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
function Dd(e) {
  return e = $0(e), e !== null ? Bd(e) : null;
}
function Bd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Bd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Ad = Ut.unstable_scheduleCallback, Uc = Ut.unstable_cancelCallback, Q0 = Ut.unstable_shouldYield, Y0 = Ut.unstable_requestPaint, Ve = Ut.unstable_now, G0 = Ut.unstable_getCurrentPriorityLevel, Su = Ut.unstable_ImmediatePriority, Od = Ut.unstable_UserBlockingPriority, Fi = Ut.unstable_NormalPriority, X0 = Ut.unstable_LowPriority, jd = Ut.unstable_IdlePriority, oa = null, xn = null;
function J0(e) {
  if (xn && typeof xn.onCommitFiberRoot == "function") try {
    xn.onCommitFiberRoot(oa, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var an = Math.clz32 ? Math.clz32 : em, Z0 = Math.log, q0 = Math.LN2;
function em(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Z0(e) / q0 | 0) | 0;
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
function Ni(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var a = i & ~l;
    a !== 0 ? r = Xl(a) : (o &= i, o !== 0 && (r = Xl(o)));
  } else i = n & ~l, i !== 0 ? r = Xl(i) : o !== 0 && (r = Xl(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - an(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function tm(e, t) {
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
function nm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - an(o), a = 1 << i, s = l[i];
    s === -1 ? (!(a & n) || a & r) && (l[i] = tm(a, t)) : s <= t && (e.expiredLanes |= a), o &= ~a;
  }
}
function Es(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Hd() {
  var e = Qo;
  return Qo <<= 1, !(Qo & 4194240) && (Qo = 64), e;
}
function Ra(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Lo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - an(t), e[t] = n;
}
function rm(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - an(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Eu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - an(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var ye = 0;
function Ud(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Kd, Tu, Wd, Vd, $d, Ts = !1, Go = [], rr = null, lr = null, or = null, fo = /* @__PURE__ */ new Map(), po = /* @__PURE__ */ new Map(), Zn = [], lm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Kc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      rr = null;
      break;
    case "dragenter":
    case "dragleave":
      lr = null;
      break;
    case "mouseover":
    case "mouseout":
      or = null;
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
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Do(t), t !== null && Tu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function om(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return rr = Ol(rr, e, t, n, r, l), !0;
    case "dragenter":
      return lr = Ol(lr, e, t, n, r, l), !0;
    case "mouseover":
      return or = Ol(or, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return fo.set(o, Ol(fo.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, po.set(o, Ol(po.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Qd(e) {
  var t = Pr(e.target);
  if (t !== null) {
    var n = Wr(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Rd(n), t !== null) {
          e.blockedOn = t, $d(e.priority, function() {
            Wd(n);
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
    var n = Cs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      xs = r, n.target.dispatchEvent(r), xs = null;
    } else return t = Do(n), t !== null && Tu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Wc(e, t, n) {
  pi(e) && n.delete(t);
}
function im() {
  Ts = !1, rr !== null && pi(rr) && (rr = null), lr !== null && pi(lr) && (lr = null), or !== null && pi(or) && (or = null), fo.forEach(Wc), po.forEach(Wc);
}
function jl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Ts || (Ts = !0, Ut.unstable_scheduleCallback(Ut.unstable_NormalPriority, im)));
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
  for (rr !== null && jl(rr, e), lr !== null && jl(lr, e), or !== null && jl(or, e), fo.forEach(t), po.forEach(t), n = 0; n < Zn.length; n++) r = Zn[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Zn.length && (n = Zn[0], n.blockedOn === null); ) Qd(n), n.blockedOn === null && Zn.shift();
}
var hl = On.ReactCurrentBatchConfig, zi = !0;
function am(e, t, n, r) {
  var l = ye, o = hl.transition;
  hl.transition = null;
  try {
    ye = 1, Cu(e, t, n, r);
  } finally {
    ye = l, hl.transition = o;
  }
}
function sm(e, t, n, r) {
  var l = ye, o = hl.transition;
  hl.transition = null;
  try {
    ye = 4, Cu(e, t, n, r);
  } finally {
    ye = l, hl.transition = o;
  }
}
function Cu(e, t, n, r) {
  if (zi) {
    var l = Cs(e, t, n, r);
    if (l === null) Va(e, t, r, Li, n), Kc(e, r);
    else if (om(l, e, t, n, r)) r.stopPropagation();
    else if (Kc(e, r), t & 4 && -1 < lm.indexOf(e)) {
      for (; l !== null; ) {
        var o = Do(l);
        if (o !== null && Kd(o), o = Cs(e, t, n, r), o === null && Va(e, t, r, Li, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Va(e, t, r, null, n);
  }
}
var Li = null;
function Cs(e, t, n, r) {
  if (Li = null, e = ku(r), e = Pr(e), e !== null) if (t = Wr(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Rd(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Li = e, null;
}
function Yd(e) {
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
      switch (G0()) {
        case Su:
          return 1;
        case Od:
          return 4;
        case Fi:
        case X0:
          return 16;
        case jd:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var er = null, Mu = null, hi = null;
function Gd() {
  if (hi) return hi;
  var e, t = Mu, n = t.length, r, l = "value" in er ? er.value : er.textContent, o = l.length;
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
function Vc() {
  return !1;
}
function Wt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var a in e) e.hasOwnProperty(a) && (n = e[a], this[a] = n ? n(o) : o[a]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Xo : Vc, this.isPropagationStopped = Vc, this;
  }
  return Be(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Xo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Xo);
  }, persist: function() {
  }, isPersistent: Xo }), t;
}
var bl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, _u = Wt(bl), Ro = Be({}, bl, { view: 0, detail: 0 }), um = Wt(Ro), Da, Ba, Hl, ia = Be({}, Ro, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Iu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Hl && (Hl && e.type === "mousemove" ? (Da = e.screenX - Hl.screenX, Ba = e.screenY - Hl.screenY) : Ba = Da = 0, Hl = e), Da);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Ba;
} }), $c = Wt(ia), cm = Be({}, ia, { dataTransfer: 0 }), fm = Wt(cm), dm = Be({}, Ro, { relatedTarget: 0 }), Aa = Wt(dm), pm = Be({}, bl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), hm = Wt(pm), mm = Be({}, bl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), vm = Wt(mm), gm = Be({}, bl, { data: 0 }), Qc = Wt(gm), ym = {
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
}, xm = {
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
}, wm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function km(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = wm[e]) ? !!t[e] : !1;
}
function Iu() {
  return km;
}
var Sm = Be({}, Ro, { key: function(e) {
  if (e.key) {
    var t = ym[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = mi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? xm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Iu, charCode: function(e) {
  return e.type === "keypress" ? mi(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? mi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Em = Wt(Sm), Tm = Be({}, ia, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Yc = Wt(Tm), Cm = Be({}, Ro, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Iu }), Mm = Wt(Cm), _m = Be({}, bl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Im = Wt(_m), Pm = Be({}, ia, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), bm = Wt(Pm), Fm = [9, 13, 27, 32], Pu = Ln && "CompositionEvent" in window, eo = null;
Ln && "documentMode" in document && (eo = document.documentMode);
var Nm = Ln && "TextEvent" in window && !eo, Xd = Ln && (!Pu || eo && 8 < eo && 11 >= eo), Gc = " ", Xc = !1;
function Jd(e, t) {
  switch (e) {
    case "keyup":
      return Fm.indexOf(t.keyCode) !== -1;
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
function Zd(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var el = !1;
function zm(e, t) {
  switch (e) {
    case "compositionend":
      return Zd(t);
    case "keypress":
      return t.which !== 32 ? null : (Xc = !0, Gc);
    case "textInput":
      return e = t.data, e === Gc && Xc ? null : e;
    default:
      return null;
  }
}
function Lm(e, t) {
  if (el) return e === "compositionend" || !Pu && Jd(e, t) ? (e = Gd(), hi = Mu = er = null, el = !1, e) : null;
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
      return Xd && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Rm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Jc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Rm[e.type] : t === "textarea";
}
function qd(e, t, n, r) {
  bd(r), t = Ri(t, "onChange"), 0 < t.length && (n = new _u("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var to = null, mo = null;
function Dm(e) {
  cp(e, 0);
}
function aa(e) {
  var t = rl(e);
  if (Ed(t)) return e;
}
function Bm(e, t) {
  if (e === "change") return t;
}
var ep = !1;
if (Ln) {
  var Oa;
  if (Ln) {
    var ja = "oninput" in document;
    if (!ja) {
      var Zc = document.createElement("div");
      Zc.setAttribute("oninput", "return;"), ja = typeof Zc.oninput == "function";
    }
    Oa = ja;
  } else Oa = !1;
  ep = Oa && (!document.documentMode || 9 < document.documentMode);
}
function qc() {
  to && (to.detachEvent("onpropertychange", tp), mo = to = null);
}
function tp(e) {
  if (e.propertyName === "value" && aa(mo)) {
    var t = [];
    qd(t, mo, e, ku(e)), Ld(Dm, t);
  }
}
function Am(e, t, n) {
  e === "focusin" ? (qc(), to = t, mo = n, to.attachEvent("onpropertychange", tp)) : e === "focusout" && qc();
}
function Om(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return aa(mo);
}
function jm(e, t) {
  if (e === "click") return aa(t);
}
function Hm(e, t) {
  if (e === "input" || e === "change") return aa(t);
}
function Um(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var un = typeof Object.is == "function" ? Object.is : Um;
function vo(e, t) {
  if (un(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!as.call(t, l) || !un(e[l], t[l])) return !1;
  }
  return !0;
}
function ef(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function tf(e, t) {
  var n = ef(e);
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
    n = ef(n);
  }
}
function np(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? np(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function rp() {
  for (var e = window, t = Ii(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Ii(e.document);
  }
  return t;
}
function bu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Km(e) {
  var t = rp(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && np(n.ownerDocument.documentElement, n)) {
    if (r !== null && bu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = tf(n, o);
        var i = tf(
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
var Wm = Ln && "documentMode" in document && 11 >= document.documentMode, tl = null, Ms = null, no = null, _s = !1;
function nf(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  _s || tl == null || tl !== Ii(r) || (r = tl, "selectionStart" in r && bu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), no && vo(no, r) || (no = r, r = Ri(Ms, "onSelect"), 0 < r.length && (t = new _u("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = tl)));
}
function Jo(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var nl = { animationend: Jo("Animation", "AnimationEnd"), animationiteration: Jo("Animation", "AnimationIteration"), animationstart: Jo("Animation", "AnimationStart"), transitionend: Jo("Transition", "TransitionEnd") }, Ha = {}, lp = {};
Ln && (lp = document.createElement("div").style, "AnimationEvent" in window || (delete nl.animationend.animation, delete nl.animationiteration.animation, delete nl.animationstart.animation), "TransitionEvent" in window || delete nl.transitionend.transition);
function sa(e) {
  if (Ha[e]) return Ha[e];
  if (!nl[e]) return e;
  var t = nl[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in lp) return Ha[e] = t[n];
  return e;
}
var op = sa("animationend"), ip = sa("animationiteration"), ap = sa("animationstart"), sp = sa("transitionend"), up = /* @__PURE__ */ new Map(), rf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function mr(e, t) {
  up.set(e, t), Kr(t, [e]);
}
for (var Ua = 0; Ua < rf.length; Ua++) {
  var Ka = rf[Ua], Vm = Ka.toLowerCase(), $m = Ka[0].toUpperCase() + Ka.slice(1);
  mr(Vm, "on" + $m);
}
mr(op, "onAnimationEnd");
mr(ip, "onAnimationIteration");
mr(ap, "onAnimationStart");
mr("dblclick", "onDoubleClick");
mr("focusin", "onFocus");
mr("focusout", "onBlur");
mr(sp, "onTransitionEnd");
wl("onMouseEnter", ["mouseout", "mouseover"]);
wl("onMouseLeave", ["mouseout", "mouseover"]);
wl("onPointerEnter", ["pointerout", "pointerover"]);
wl("onPointerLeave", ["pointerout", "pointerover"]);
Kr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Kr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Kr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Kr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Kr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Kr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Jl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Qm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jl));
function lf(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, V0(r, t, void 0, e), e.currentTarget = null;
}
function cp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var a = r[i], s = a.instance, u = a.currentTarget;
        if (a = a.listener, s !== o && l.isPropagationStopped()) break e;
        lf(l, a, u), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (a = r[i], s = a.instance, u = a.currentTarget, a = a.listener, s !== o && l.isPropagationStopped()) break e;
        lf(l, a, u), o = s;
      }
    }
  }
  if (bi) throw e = Ss, bi = !1, Ss = null, e;
}
function Me(e, t) {
  var n = t[Ns];
  n === void 0 && (n = t[Ns] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (fp(t, e, 2, !1), n.add(r));
}
function Wa(e, t, n) {
  var r = 0;
  t && (r |= 4), fp(n, e, r, t);
}
var Zo = "_reactListening" + Math.random().toString(36).slice(2);
function go(e) {
  if (!e[Zo]) {
    e[Zo] = !0, yd.forEach(function(n) {
      n !== "selectionchange" && (Qm.has(n) || Wa(n, !1, e), Wa(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Zo] || (t[Zo] = !0, Wa("selectionchange", !1, t));
  }
}
function fp(e, t, n, r) {
  switch (Yd(t)) {
    case 1:
      var l = am;
      break;
    case 4:
      l = sm;
      break;
    default:
      l = Cu;
  }
  n = l.bind(null, t, n, e), l = void 0, !ks || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Va(e, t, n, r, l) {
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
  Ld(function() {
    var u = o, p = ku(n), c = [];
    e: {
      var f = up.get(e);
      if (f !== void 0) {
        var h = _u, g = e;
        switch (e) {
          case "keypress":
            if (mi(n) === 0) break e;
          case "keydown":
          case "keyup":
            h = Em;
            break;
          case "focusin":
            g = "focus", h = Aa;
            break;
          case "focusout":
            g = "blur", h = Aa;
            break;
          case "beforeblur":
          case "afterblur":
            h = Aa;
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
            h = $c;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            h = fm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            h = Mm;
            break;
          case op:
          case ip:
          case ap:
            h = hm;
            break;
          case sp:
            h = Im;
            break;
          case "scroll":
            h = um;
            break;
          case "wheel":
            h = bm;
            break;
          case "copy":
          case "cut":
          case "paste":
            h = vm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            h = Yc;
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
        if (f = e === "mouseover" || e === "pointerover", h = e === "mouseout" || e === "pointerout", f && n !== xs && (g = n.relatedTarget || n.fromElement) && (Pr(g) || g[Rn])) break e;
        if ((h || f) && (f = p.window === p ? p : (f = p.ownerDocument) ? f.defaultView || f.parentWindow : window, h ? (g = n.relatedTarget || n.toElement, h = u, g = g ? Pr(g) : null, g !== null && (x = Wr(g), g !== x || g.tag !== 5 && g.tag !== 6) && (g = null)) : (h = null, g = u), h !== g)) {
          if (m = $c, w = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (m = Yc, w = "onPointerLeave", v = "onPointerEnter", d = "pointer"), x = h == null ? f : rl(h), y = g == null ? f : rl(g), f = new m(w, d + "leave", h, n, p), f.target = x, f.relatedTarget = y, w = null, Pr(p) === u && (m = new m(v, d + "enter", g, n, p), m.target = y, m.relatedTarget = x, w = m), x = w, h && g) t: {
            for (m = h, v = g, d = 0, y = m; y; y = Gr(y)) d++;
            for (y = 0, w = v; w; w = Gr(w)) y++;
            for (; 0 < d - y; ) m = Gr(m), d--;
            for (; 0 < y - d; ) v = Gr(v), y--;
            for (; d--; ) {
              if (m === v || v !== null && m === v.alternate) break t;
              m = Gr(m), v = Gr(v);
            }
            m = null;
          }
          else m = null;
          h !== null && of(c, f, h, m, !1), g !== null && x !== null && of(c, x, g, m, !0);
        }
      }
      e: {
        if (f = u ? rl(u) : window, h = f.nodeName && f.nodeName.toLowerCase(), h === "select" || h === "input" && f.type === "file") var C = Bm;
        else if (Jc(f)) if (ep) C = Hm;
        else {
          C = Om;
          var S = Am;
        }
        else (h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (C = jm);
        if (C && (C = C(e, u))) {
          qd(c, C, n, p);
          break e;
        }
        S && S(e, f, u), e === "focusout" && (S = f._wrapperState) && S.controlled && f.type === "number" && hs(f, "number", f.value);
      }
      switch (S = u ? rl(u) : window, e) {
        case "focusin":
          (Jc(S) || S.contentEditable === "true") && (tl = S, Ms = u, no = null);
          break;
        case "focusout":
          no = Ms = tl = null;
          break;
        case "mousedown":
          _s = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          _s = !1, nf(c, n, p);
          break;
        case "selectionchange":
          if (Wm) break;
        case "keydown":
        case "keyup":
          nf(c, n, p);
      }
      var T;
      if (Pu) e: {
        switch (e) {
          case "compositionstart":
            var M = "onCompositionStart";
            break e;
          case "compositionend":
            M = "onCompositionEnd";
            break e;
          case "compositionupdate":
            M = "onCompositionUpdate";
            break e;
        }
        M = void 0;
      }
      else el ? Jd(e, n) && (M = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (M = "onCompositionStart");
      M && (Xd && n.locale !== "ko" && (el || M !== "onCompositionStart" ? M === "onCompositionEnd" && el && (T = Gd()) : (er = p, Mu = "value" in er ? er.value : er.textContent, el = !0)), S = Ri(u, M), 0 < S.length && (M = new Qc(M, e, null, n, p), c.push({ event: M, listeners: S }), T ? M.data = T : (T = Zd(n), T !== null && (M.data = T)))), (T = Nm ? zm(e, n) : Lm(e, n)) && (u = Ri(u, "onBeforeInput"), 0 < u.length && (p = new Qc("onBeforeInput", "beforeinput", null, n, p), c.push({ event: p, listeners: u }), p.data = T));
    }
    cp(c, t);
  });
}
function yo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ri(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = co(e, n), o != null && r.unshift(yo(e, o, l)), o = co(e, t), o != null && r.push(yo(e, o, l))), e = e.return;
  }
  return r;
}
function Gr(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function of(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var a = n, s = a.alternate, u = a.stateNode;
    if (s !== null && s === r) break;
    a.tag === 5 && u !== null && (a = u, l ? (s = co(n, o), s != null && i.unshift(yo(n, s, a))) : l || (s = co(n, o), s != null && i.push(yo(n, s, a)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Ym = /\r\n?/g, Gm = /\u0000|\uFFFD/g;
function af(e) {
  return (typeof e == "string" ? e : "" + e).replace(Ym, `
`).replace(Gm, "");
}
function qo(e, t, n) {
  if (t = af(t), af(e) !== t && n) throw Error(L(425));
}
function Di() {
}
var Is = null, Ps = null;
function bs(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Fs = typeof setTimeout == "function" ? setTimeout : void 0, Xm = typeof clearTimeout == "function" ? clearTimeout : void 0, sf = typeof Promise == "function" ? Promise : void 0, Jm = typeof queueMicrotask == "function" ? queueMicrotask : typeof sf < "u" ? function(e) {
  return sf.resolve(null).then(e).catch(Zm);
} : Fs;
function Zm(e) {
  setTimeout(function() {
    throw e;
  });
}
function $a(e, t) {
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
function ir(e) {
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
function uf(e) {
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
var Fl = Math.random().toString(36).slice(2), vn = "__reactFiber$" + Fl, xo = "__reactProps$" + Fl, Rn = "__reactContainer$" + Fl, Ns = "__reactEvents$" + Fl, qm = "__reactListeners$" + Fl, ev = "__reactHandles$" + Fl;
function Pr(e) {
  var t = e[vn];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Rn] || n[vn]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = uf(e); e !== null; ) {
        if (n = e[vn]) return n;
        e = uf(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Do(e) {
  return e = e[vn] || e[Rn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function rl(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(L(33));
}
function ua(e) {
  return e[xo] || null;
}
var zs = [], ll = -1;
function vr(e) {
  return { current: e };
}
function _e(e) {
  0 > ll || (e.current = zs[ll], zs[ll] = null, ll--);
}
function Ee(e, t) {
  ll++, zs[ll] = e.current, e.current = t;
}
var dr = {}, mt = vr(dr), bt = vr(!1), Dr = dr;
function kl(e, t) {
  var n = e.type.contextTypes;
  if (!n) return dr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Ft(e) {
  return e = e.childContextTypes, e != null;
}
function Bi() {
  _e(bt), _e(mt);
}
function cf(e, t, n) {
  if (mt.current !== dr) throw Error(L(168));
  Ee(mt, t), Ee(bt, n);
}
function dp(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(L(108, A0(e) || "Unknown", l));
  return Be({}, n, r);
}
function Ai(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || dr, Dr = mt.current, Ee(mt, e), Ee(bt, bt.current), !0;
}
function ff(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(L(169));
  n ? (e = dp(e, t, Dr), r.__reactInternalMemoizedMergedChildContext = e, _e(bt), _e(mt), Ee(mt, e)) : _e(bt), Ee(bt, n);
}
var Sn = null, ca = !1, Qa = !1;
function pp(e) {
  Sn === null ? Sn = [e] : Sn.push(e);
}
function tv(e) {
  ca = !0, pp(e);
}
function gr() {
  if (!Qa && Sn !== null) {
    Qa = !0;
    var e = 0, t = ye;
    try {
      var n = Sn;
      for (ye = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Sn = null, ca = !1;
    } catch (l) {
      throw Sn !== null && (Sn = Sn.slice(e + 1)), Ad(Su, gr), l;
    } finally {
      ye = t, Qa = !1;
    }
  }
  return null;
}
var ol = [], il = 0, Oi = null, ji = 0, Qt = [], Yt = 0, Br = null, Tn = 1, Cn = "";
function Cr(e, t) {
  ol[il++] = ji, ol[il++] = Oi, Oi = e, ji = t;
}
function hp(e, t, n) {
  Qt[Yt++] = Tn, Qt[Yt++] = Cn, Qt[Yt++] = Br, Br = e;
  var r = Tn;
  e = Cn;
  var l = 32 - an(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - an(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Tn = 1 << 32 - an(t) + l | n << l | r, Cn = o + e;
  } else Tn = 1 << o | n << l | r, Cn = e;
}
function Fu(e) {
  e.return !== null && (Cr(e, 1), hp(e, 1, 0));
}
function Nu(e) {
  for (; e === Oi; ) Oi = ol[--il], ol[il] = null, ji = ol[--il], ol[il] = null;
  for (; e === Br; ) Br = Qt[--Yt], Qt[Yt] = null, Cn = Qt[--Yt], Qt[Yt] = null, Tn = Qt[--Yt], Qt[Yt] = null;
}
var Ot = null, At = null, be = !1, ln = null;
function mp(e, t) {
  var n = Gt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function df(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ot = e, At = ir(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ot = e, At = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Br !== null ? { id: Tn, overflow: Cn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Gt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ot = e, At = null, !0) : !1;
    default:
      return !1;
  }
}
function Ls(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Rs(e) {
  if (be) {
    var t = At;
    if (t) {
      var n = t;
      if (!df(e, t)) {
        if (Ls(e)) throw Error(L(418));
        t = ir(n.nextSibling);
        var r = Ot;
        t && df(e, t) ? mp(r, n) : (e.flags = e.flags & -4097 | 2, be = !1, Ot = e);
      }
    } else {
      if (Ls(e)) throw Error(L(418));
      e.flags = e.flags & -4097 | 2, be = !1, Ot = e;
    }
  }
}
function pf(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ot = e;
}
function ei(e) {
  if (e !== Ot) return !1;
  if (!be) return pf(e), be = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !bs(e.type, e.memoizedProps)), t && (t = At)) {
    if (Ls(e)) throw vp(), Error(L(418));
    for (; t; ) mp(e, t), t = ir(t.nextSibling);
  }
  if (pf(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(L(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              At = ir(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      At = null;
    }
  } else At = Ot ? ir(e.stateNode.nextSibling) : null;
  return !0;
}
function vp() {
  for (var e = At; e; ) e = ir(e.nextSibling);
}
function Sl() {
  At = Ot = null, be = !1;
}
function zu(e) {
  ln === null ? ln = [e] : ln.push(e);
}
var nv = On.ReactCurrentBatchConfig;
function Ul(e, t, n) {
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
function hf(e) {
  var t = e._init;
  return t(e._payload);
}
function gp(e) {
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
    return v = cr(v, d), v.index = 0, v.sibling = null, v;
  }
  function o(v, d, y) {
    return v.index = y, e ? (y = v.alternate, y !== null ? (y = y.index, y < d ? (v.flags |= 2, d) : y) : (v.flags |= 2, d)) : (v.flags |= 1048576, d);
  }
  function i(v) {
    return e && v.alternate === null && (v.flags |= 2), v;
  }
  function a(v, d, y, w) {
    return d === null || d.tag !== 6 ? (d = es(y, v.mode, w), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function s(v, d, y, w) {
    var C = y.type;
    return C === qr ? p(v, d, y.props.children, w, y.key) : d !== null && (d.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Gn && hf(C) === d.type) ? (w = l(d, y.props), w.ref = Ul(v, d, y), w.return = v, w) : (w = Si(y.type, y.key, y.props, null, v.mode, w), w.ref = Ul(v, d, y), w.return = v, w);
  }
  function u(v, d, y, w) {
    return d === null || d.tag !== 4 || d.stateNode.containerInfo !== y.containerInfo || d.stateNode.implementation !== y.implementation ? (d = ts(y, v.mode, w), d.return = v, d) : (d = l(d, y.children || []), d.return = v, d);
  }
  function p(v, d, y, w, C) {
    return d === null || d.tag !== 7 ? (d = zr(y, v.mode, w, C), d.return = v, d) : (d = l(d, y), d.return = v, d);
  }
  function c(v, d, y) {
    if (typeof d == "string" && d !== "" || typeof d == "number") return d = es("" + d, v.mode, y), d.return = v, d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Wo:
          return y = Si(d.type, d.key, d.props, null, v.mode, y), y.ref = Ul(v, null, d), y.return = v, y;
        case Zr:
          return d = ts(d, v.mode, y), d.return = v, d;
        case Gn:
          var w = d._init;
          return c(v, w(d._payload), y);
      }
      if (Gl(d) || Bl(d)) return d = zr(d, v.mode, y, null), d.return = v, d;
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
        case Zr:
          return y.key === C ? u(v, d, y, w) : null;
        case Gn:
          return C = y._init, f(
            v,
            d,
            C(y._payload),
            w
          );
      }
      if (Gl(y) || Bl(y)) return C !== null ? null : p(v, d, y, w, null);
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
        case Zr:
          return v = v.get(w.key === null ? y : w.key) || null, u(d, v, w, C);
        case Gn:
          var S = w._init;
          return h(v, d, y, S(w._payload), C);
      }
      if (Gl(w) || Bl(w)) return v = v.get(y) || null, p(d, v, w, C, null);
      ti(d, w);
    }
    return null;
  }
  function g(v, d, y, w) {
    for (var C = null, S = null, T = d, M = d = 0, F = null; T !== null && M < y.length; M++) {
      T.index > M ? (F = T, T = null) : F = T.sibling;
      var I = f(v, T, y[M], w);
      if (I === null) {
        T === null && (T = F);
        break;
      }
      e && T && I.alternate === null && t(v, T), d = o(I, d, M), S === null ? C = I : S.sibling = I, S = I, T = F;
    }
    if (M === y.length) return n(v, T), be && Cr(v, M), C;
    if (T === null) {
      for (; M < y.length; M++) T = c(v, y[M], w), T !== null && (d = o(T, d, M), S === null ? C = T : S.sibling = T, S = T);
      return be && Cr(v, M), C;
    }
    for (T = r(v, T); M < y.length; M++) F = h(T, v, M, y[M], w), F !== null && (e && F.alternate !== null && T.delete(F.key === null ? M : F.key), d = o(F, d, M), S === null ? C = F : S.sibling = F, S = F);
    return e && T.forEach(function(k) {
      return t(v, k);
    }), be && Cr(v, M), C;
  }
  function m(v, d, y, w) {
    var C = Bl(y);
    if (typeof C != "function") throw Error(L(150));
    if (y = C.call(y), y == null) throw Error(L(151));
    for (var S = C = null, T = d, M = d = 0, F = null, I = y.next(); T !== null && !I.done; M++, I = y.next()) {
      T.index > M ? (F = T, T = null) : F = T.sibling;
      var k = f(v, T, I.value, w);
      if (k === null) {
        T === null && (T = F);
        break;
      }
      e && T && k.alternate === null && t(v, T), d = o(k, d, M), S === null ? C = k : S.sibling = k, S = k, T = F;
    }
    if (I.done) return n(
      v,
      T
    ), be && Cr(v, M), C;
    if (T === null) {
      for (; !I.done; M++, I = y.next()) I = c(v, I.value, w), I !== null && (d = o(I, d, M), S === null ? C = I : S.sibling = I, S = I);
      return be && Cr(v, M), C;
    }
    for (T = r(v, T); !I.done; M++, I = y.next()) I = h(T, v, M, I.value, w), I !== null && (e && I.alternate !== null && T.delete(I.key === null ? M : I.key), d = o(I, d, M), S === null ? C = I : S.sibling = I, S = I);
    return e && T.forEach(function(P) {
      return t(v, P);
    }), be && Cr(v, M), C;
  }
  function x(v, d, y, w) {
    if (typeof y == "object" && y !== null && y.type === qr && y.key === null && (y = y.props.children), typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Wo:
          e: {
            for (var C = y.key, S = d; S !== null; ) {
              if (S.key === C) {
                if (C = y.type, C === qr) {
                  if (S.tag === 7) {
                    n(v, S.sibling), d = l(S, y.props.children), d.return = v, v = d;
                    break e;
                  }
                } else if (S.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Gn && hf(C) === S.type) {
                  n(v, S.sibling), d = l(S, y.props), d.ref = Ul(v, S, y), d.return = v, v = d;
                  break e;
                }
                n(v, S);
                break;
              } else t(v, S);
              S = S.sibling;
            }
            y.type === qr ? (d = zr(y.props.children, v.mode, w, y.key), d.return = v, v = d) : (w = Si(y.type, y.key, y.props, null, v.mode, w), w.ref = Ul(v, d, y), w.return = v, v = w);
          }
          return i(v);
        case Zr:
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
            d = ts(y, v.mode, w), d.return = v, v = d;
          }
          return i(v);
        case Gn:
          return S = y._init, x(v, d, S(y._payload), w);
      }
      if (Gl(y)) return g(v, d, y, w);
      if (Bl(y)) return m(v, d, y, w);
      ti(v, y);
    }
    return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y, d !== null && d.tag === 6 ? (n(v, d.sibling), d = l(d, y), d.return = v, v = d) : (n(v, d), d = es(y, v.mode, w), d.return = v, v = d), i(v)) : n(v, d);
  }
  return x;
}
var El = gp(!0), yp = gp(!1), Hi = vr(null), Ui = null, al = null, Lu = null;
function Ru() {
  Lu = al = Ui = null;
}
function Du(e) {
  var t = Hi.current;
  _e(Hi), e._currentValue = t;
}
function Ds(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function ml(e, t) {
  Ui = e, Lu = al = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Pt = !0), e.firstContext = null);
}
function Zt(e) {
  var t = e._currentValue;
  if (Lu !== e) if (e = { context: e, memoizedValue: t, next: null }, al === null) {
    if (Ui === null) throw Error(L(308));
    al = e, Ui.dependencies = { lanes: 0, firstContext: e };
  } else al = al.next = e;
  return t;
}
var br = null;
function Bu(e) {
  br === null ? br = [e] : br.push(e);
}
function xp(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Bu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Dn(e, r);
}
function Dn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Xn = !1;
function Au(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function wp(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Pn(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function ar(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, me & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Dn(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Bu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Dn(e, n);
}
function vi(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Eu(e, n);
  }
}
function mf(e, t) {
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
function Ki(e, t, n, r) {
  var l = e.updateQueue;
  Xn = !1;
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
              c = Be({}, c, f);
              break e;
            case 2:
              Xn = !0;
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
    Or |= i, e.lanes = i, e.memoizedState = c;
  }
}
function vf(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(L(191, l));
      l.call(r);
    }
  }
}
var Bo = {}, wn = vr(Bo), wo = vr(Bo), ko = vr(Bo);
function Fr(e) {
  if (e === Bo) throw Error(L(174));
  return e;
}
function Ou(e, t) {
  switch (Ee(ko, t), Ee(wo, e), Ee(wn, Bo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : vs(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = vs(t, e);
  }
  _e(wn), Ee(wn, t);
}
function Tl() {
  _e(wn), _e(wo), _e(ko);
}
function kp(e) {
  Fr(ko.current);
  var t = Fr(wn.current), n = vs(t, e.type);
  t !== n && (Ee(wo, e), Ee(wn, n));
}
function ju(e) {
  wo.current === e && (_e(wn), _e(wo));
}
var Le = vr(0);
function Wi(e) {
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
var Ya = [];
function Hu() {
  for (var e = 0; e < Ya.length; e++) Ya[e]._workInProgressVersionPrimary = null;
  Ya.length = 0;
}
var gi = On.ReactCurrentDispatcher, Ga = On.ReactCurrentBatchConfig, Ar = 0, De = null, qe = null, tt = null, Vi = !1, ro = !1, So = 0, rv = 0;
function ct() {
  throw Error(L(321));
}
function Uu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!un(e[n], t[n])) return !1;
  return !0;
}
function Ku(e, t, n, r, l, o) {
  if (Ar = o, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, gi.current = e === null || e.memoizedState === null ? av : sv, e = n(r, l), ro) {
    o = 0;
    do {
      if (ro = !1, So = 0, 25 <= o) throw Error(L(301));
      o += 1, tt = qe = null, t.updateQueue = null, gi.current = uv, e = n(r, l);
    } while (ro);
  }
  if (gi.current = $i, t = qe !== null && qe.next !== null, Ar = 0, tt = qe = De = null, Vi = !1, t) throw Error(L(300));
  return e;
}
function Wu() {
  var e = So !== 0;
  return So = 0, e;
}
function hn() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return tt === null ? De.memoizedState = tt = e : tt = tt.next = e, tt;
}
function qt() {
  if (qe === null) {
    var e = De.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = qe.next;
  var t = tt === null ? De.memoizedState : tt.next;
  if (t !== null) tt = t, qe = e;
  else {
    if (e === null) throw Error(L(310));
    qe = e, e = { memoizedState: qe.memoizedState, baseState: qe.baseState, baseQueue: qe.baseQueue, queue: qe.queue, next: null }, tt === null ? De.memoizedState = tt = e : tt = tt.next = e;
  }
  return tt;
}
function Eo(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Xa(e) {
  var t = qt(), n = t.queue;
  if (n === null) throw Error(L(311));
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
      var p = u.lane;
      if ((Ar & p) === p) s !== null && (s = s.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var c = {
          lane: p,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        s === null ? (a = s = c, i = r) : s = s.next = c, De.lanes |= p, Or |= p;
      }
      u = u.next;
    } while (u !== null && u !== o);
    s === null ? i = r : s.next = a, un(r, t.memoizedState) || (Pt = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, De.lanes |= o, Or |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ja(e) {
  var t = qt(), n = t.queue;
  if (n === null) throw Error(L(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    un(o, t.memoizedState) || (Pt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Sp() {
}
function Ep(e, t) {
  var n = De, r = qt(), l = t(), o = !un(r.memoizedState, l);
  if (o && (r.memoizedState = l, Pt = !0), r = r.queue, Vu(Mp.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || tt !== null && tt.memoizedState.tag & 1) {
    if (n.flags |= 2048, To(9, Cp.bind(null, n, r, l, t), void 0, null), nt === null) throw Error(L(349));
    Ar & 30 || Tp(n, t, l);
  }
  return l;
}
function Tp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Cp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, _p(t) && Ip(e);
}
function Mp(e, t, n) {
  return n(function() {
    _p(t) && Ip(e);
  });
}
function _p(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !un(e, n);
  } catch {
    return !0;
  }
}
function Ip(e) {
  var t = Dn(e, 1);
  t !== null && sn(t, e, 1, -1);
}
function gf(e) {
  var t = hn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Eo, lastRenderedState: e }, t.queue = e, e = e.dispatch = iv.bind(null, De, e), [t.memoizedState, e];
}
function To(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Pp() {
  return qt().memoizedState;
}
function yi(e, t, n, r) {
  var l = hn();
  De.flags |= e, l.memoizedState = To(1 | t, n, void 0, r === void 0 ? null : r);
}
function fa(e, t, n, r) {
  var l = qt();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (qe !== null) {
    var i = qe.memoizedState;
    if (o = i.destroy, r !== null && Uu(r, i.deps)) {
      l.memoizedState = To(t, n, o, r);
      return;
    }
  }
  De.flags |= e, l.memoizedState = To(1 | t, n, o, r);
}
function yf(e, t) {
  return yi(8390656, 8, e, t);
}
function Vu(e, t) {
  return fa(2048, 8, e, t);
}
function bp(e, t) {
  return fa(4, 2, e, t);
}
function Fp(e, t) {
  return fa(4, 4, e, t);
}
function Np(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function zp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, fa(4, 4, Np.bind(null, t, e), n);
}
function $u() {
}
function Lp(e, t) {
  var n = qt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Uu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Rp(e, t) {
  var n = qt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Uu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Dp(e, t, n) {
  return Ar & 21 ? (un(n, t) || (n = Hd(), De.lanes |= n, Or |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Pt = !0), e.memoizedState = n);
}
function lv(e, t) {
  var n = ye;
  ye = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ga.transition;
  Ga.transition = {};
  try {
    e(!1), t();
  } finally {
    ye = n, Ga.transition = r;
  }
}
function Bp() {
  return qt().memoizedState;
}
function ov(e, t, n) {
  var r = ur(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ap(e)) Op(t, n);
  else if (n = xp(e, t, n, r), n !== null) {
    var l = St();
    sn(n, e, r, l), jp(n, t, r);
  }
}
function iv(e, t, n) {
  var r = ur(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Ap(e)) Op(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, a = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = a, un(a, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, Bu(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = xp(e, t, l, r), n !== null && (l = St(), sn(n, e, r, l), jp(n, t, r));
  }
}
function Ap(e) {
  var t = e.alternate;
  return e === De || t !== null && t === De;
}
function Op(e, t) {
  ro = Vi = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function jp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Eu(e, n);
  }
}
var $i = { readContext: Zt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, av = { readContext: Zt, useCallback: function(e, t) {
  return hn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Zt, useEffect: yf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, yi(
    4194308,
    4,
    Np.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return yi(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return yi(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = hn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = hn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = ov.bind(null, De, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = hn();
  return e = { current: e }, t.memoizedState = e;
}, useState: gf, useDebugValue: $u, useDeferredValue: function(e) {
  return hn().memoizedState = e;
}, useTransition: function() {
  var e = gf(!1), t = e[0];
  return e = lv.bind(null, e[1]), hn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = De, l = hn();
  if (be) {
    if (n === void 0) throw Error(L(407));
    n = n();
  } else {
    if (n = t(), nt === null) throw Error(L(349));
    Ar & 30 || Tp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, yf(Mp.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, To(9, Cp.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = hn(), t = nt.identifierPrefix;
  if (be) {
    var n = Cn, r = Tn;
    n = (r & ~(1 << 32 - an(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = So++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = rv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, sv = {
  readContext: Zt,
  useCallback: Lp,
  useContext: Zt,
  useEffect: Vu,
  useImperativeHandle: zp,
  useInsertionEffect: bp,
  useLayoutEffect: Fp,
  useMemo: Rp,
  useReducer: Xa,
  useRef: Pp,
  useState: function() {
    return Xa(Eo);
  },
  useDebugValue: $u,
  useDeferredValue: function(e) {
    var t = qt();
    return Dp(t, qe.memoizedState, e);
  },
  useTransition: function() {
    var e = Xa(Eo)[0], t = qt().memoizedState;
    return [e, t];
  },
  useMutableSource: Sp,
  useSyncExternalStore: Ep,
  useId: Bp,
  unstable_isNewReconciler: !1
}, uv = { readContext: Zt, useCallback: Lp, useContext: Zt, useEffect: Vu, useImperativeHandle: zp, useInsertionEffect: bp, useLayoutEffect: Fp, useMemo: Rp, useReducer: Ja, useRef: Pp, useState: function() {
  return Ja(Eo);
}, useDebugValue: $u, useDeferredValue: function(e) {
  var t = qt();
  return qe === null ? t.memoizedState = e : Dp(t, qe.memoizedState, e);
}, useTransition: function() {
  var e = Ja(Eo)[0], t = qt().memoizedState;
  return [e, t];
}, useMutableSource: Sp, useSyncExternalStore: Ep, useId: Bp, unstable_isNewReconciler: !1 };
function nn(e, t) {
  if (e && e.defaultProps) {
    t = Be({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Bs(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Be({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var da = { isMounted: function(e) {
  return (e = e._reactInternals) ? Wr(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = St(), l = ur(e), o = Pn(r, l);
  o.payload = t, n != null && (o.callback = n), t = ar(e, o, l), t !== null && (sn(t, e, l, r), vi(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = St(), l = ur(e), o = Pn(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = ar(e, o, l), t !== null && (sn(t, e, l, r), vi(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = St(), r = ur(e), l = Pn(n, r);
  l.tag = 2, t != null && (l.callback = t), t = ar(e, l, r), t !== null && (sn(t, e, r, n), vi(t, e, r));
} };
function xf(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !vo(n, r) || !vo(l, o) : !0;
}
function Hp(e, t, n) {
  var r = !1, l = dr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Zt(o) : (l = Ft(t) ? Dr : mt.current, r = t.contextTypes, o = (r = r != null) ? kl(e, l) : dr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = da, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function wf(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && da.enqueueReplaceState(t, t.state, null);
}
function As(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Au(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = Zt(o) : (o = Ft(t) ? Dr : mt.current, l.context = kl(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Bs(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && da.enqueueReplaceState(l, l.state, null), Ki(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Cl(e, t) {
  try {
    var n = "", r = t;
    do
      n += B0(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Za(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Os(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var cv = typeof WeakMap == "function" ? WeakMap : Map;
function Up(e, t, n) {
  n = Pn(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Yi || (Yi = !0, Gs = r), Os(e, t);
  }, n;
}
function Kp(e, t, n) {
  n = Pn(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Os(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Os(e, t), typeof r != "function" && (sr === null ? sr = /* @__PURE__ */ new Set([this]) : sr.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function kf(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new cv();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Tv.bind(null, e, t, n), t.then(e, e));
}
function Sf(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ef(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Pn(-1, 1), t.tag = 2, ar(n, t, 1))), n.lanes |= 1), e);
}
var fv = On.ReactCurrentOwner, Pt = !1;
function wt(e, t, n, r) {
  t.child = e === null ? yp(t, null, n, r) : El(t, e.child, n, r);
}
function Tf(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return ml(t, l), r = Ku(e, t, n, r, o, l), n = Wu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Bn(e, t, l)) : (be && n && Fu(t), t.flags |= 1, wt(e, t, r, l), t.child);
}
function Cf(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !ec(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Wp(e, t, o, r, l)) : (e = Si(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : vo, n(i, r) && e.ref === t.ref) return Bn(e, t, l);
  }
  return t.flags |= 1, e = cr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Wp(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (vo(o, r) && e.ref === t.ref) if (Pt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Pt = !0);
    else return t.lanes = e.lanes, Bn(e, t, l);
  }
  return js(e, t, n, r, l);
}
function Vp(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ee(ul, Rt), Rt |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ee(ul, Rt), Rt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Ee(ul, Rt), Rt |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Ee(ul, Rt), Rt |= r;
  return wt(e, t, l, n), t.child;
}
function $p(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function js(e, t, n, r, l) {
  var o = Ft(n) ? Dr : mt.current;
  return o = kl(t, o), ml(t, l), n = Ku(e, t, n, r, o, l), r = Wu(), e !== null && !Pt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Bn(e, t, l)) : (be && r && Fu(t), t.flags |= 1, wt(e, t, n, l), t.child);
}
function Mf(e, t, n, r, l) {
  if (Ft(n)) {
    var o = !0;
    Ai(t);
  } else o = !1;
  if (ml(t, l), t.stateNode === null) xi(e, t), Hp(t, n, r), As(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, a = t.memoizedProps;
    i.props = a;
    var s = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = Zt(u) : (u = Ft(n) ? Dr : mt.current, u = kl(t, u));
    var p = n.getDerivedStateFromProps, c = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    c || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== r || s !== u) && wf(t, i, r, u), Xn = !1;
    var f = t.memoizedState;
    i.state = f, Ki(t, r, i, l), s = t.memoizedState, a !== r || f !== s || bt.current || Xn ? (typeof p == "function" && (Bs(t, n, p, r), s = t.memoizedState), (a = Xn || xf(t, n, a, r, f, s, u)) ? (c || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = u, r = a) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, wp(e, t), a = t.memoizedProps, u = t.type === t.elementType ? a : nn(t.type, a), i.props = u, c = t.pendingProps, f = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = Zt(s) : (s = Ft(n) ? Dr : mt.current, s = kl(t, s));
    var h = n.getDerivedStateFromProps;
    (p = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (a !== c || f !== s) && wf(t, i, r, s), Xn = !1, f = t.memoizedState, i.state = f, Ki(t, r, i, l);
    var g = t.memoizedState;
    a !== c || f !== g || bt.current || Xn ? (typeof h == "function" && (Bs(t, n, h, r), g = t.memoizedState), (u = Xn || xf(t, n, u, r, f, g, s) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, g, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, g, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = g), i.props = r, i.state = g, i.context = s, r = u) : (typeof i.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Hs(e, t, n, r, o, l);
}
function Hs(e, t, n, r, l, o) {
  $p(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && ff(t, n, !1), Bn(e, t, o);
  r = t.stateNode, fv.current = t;
  var a = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = El(t, e.child, null, o), t.child = El(t, null, a, o)) : wt(e, t, a, o), t.memoizedState = r.state, l && ff(t, n, !0), t.child;
}
function Qp(e) {
  var t = e.stateNode;
  t.pendingContext ? cf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && cf(e, t.context, !1), Ou(e, t.containerInfo);
}
function _f(e, t, n, r, l) {
  return Sl(), zu(l), t.flags |= 256, wt(e, t, n, r), t.child;
}
var Us = { dehydrated: null, treeContext: null, retryLane: 0 };
function Ks(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Yp(e, t, n) {
  var r = t.pendingProps, l = Le.current, o = !1, i = (t.flags & 128) !== 0, a;
  if ((a = i) || (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), a ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ee(Le, l & 1), e === null)
    return Rs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = ma(i, r, 0, null), e = zr(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Ks(n), t.memoizedState = Us, e) : Qu(t, i));
  if (l = e.memoizedState, l !== null && (a = l.dehydrated, a !== null)) return dv(e, t, i, r, a, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, a = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = cr(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), a !== null ? o = cr(a, o) : (o = zr(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? Ks(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Us, r;
  }
  return o = e.child, e = o.sibling, r = cr(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Qu(e, t) {
  return t = ma({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ni(e, t, n, r) {
  return r !== null && zu(r), El(t, e.child, null, n), e = Qu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function dv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Za(Error(L(422))), ni(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = ma({ mode: "visible", children: r.children }, l, 0, null), o = zr(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && El(t, e.child, null, i), t.child.memoizedState = Ks(i), t.memoizedState = Us, o);
  if (!(t.mode & 1)) return ni(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var a = r.dgst;
    return r = a, o = Error(L(419)), r = Za(o, r, void 0), ni(e, t, i, r);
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Dn(e, l), sn(r, e, l, -1));
    }
    return qu(), r = Za(Error(L(421))), ni(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Cv.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, At = ir(l.nextSibling), Ot = t, be = !0, ln = null, e !== null && (Qt[Yt++] = Tn, Qt[Yt++] = Cn, Qt[Yt++] = Br, Tn = e.id, Cn = e.overflow, Br = t), t = Qu(t, r.children), t.flags |= 4096, t);
}
function If(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Ds(e.return, t, n);
}
function qa(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function Gp(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (wt(e, t, r.children, n), r = Le.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && If(e, n, t);
      else if (e.tag === 19) If(e, n, t);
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
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Wi(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), qa(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Wi(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      qa(t, !0, n, null, o);
      break;
    case "together":
      qa(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function xi(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Bn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Or |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(L(153));
  if (t.child !== null) {
    for (e = t.child, n = cr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = cr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function pv(e, t, n) {
  switch (t.tag) {
    case 3:
      Qp(t), Sl();
      break;
    case 5:
      kp(t);
      break;
    case 1:
      Ft(t.type) && Ai(t);
      break;
    case 4:
      Ou(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Ee(Hi, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Ee(Le, Le.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Yp(e, t, n) : (Ee(Le, Le.current & 1), e = Bn(e, t, n), e !== null ? e.sibling : null);
      Ee(Le, Le.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Gp(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ee(Le, Le.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Vp(e, t, n);
  }
  return Bn(e, t, n);
}
var Xp, Ws, Jp, Zp;
Xp = function(e, t) {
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
Ws = function() {
};
Jp = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Fr(wn.current);
    var o = null;
    switch (n) {
      case "input":
        l = ds(e, l), r = ds(e, r), o = [];
        break;
      case "select":
        l = Be({}, l, { value: void 0 }), r = Be({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = ms(e, l), r = ms(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Di);
    }
    gs(n, r);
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
      else u === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, a = a ? a.__html : void 0, s != null && a !== s && (o = o || []).push(u, s)) : u === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(u, "" + s) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (so.hasOwnProperty(u) ? (s != null && u === "onScroll" && Me("scroll", e), o || a === s || (o = [])) : (o = o || []).push(u, s));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Zp = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Kl(e, t) {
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
function hv(e, t, n) {
  var r = t.pendingProps;
  switch (Nu(t), t.tag) {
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
      return Ft(t.type) && Bi(), ft(t), null;
    case 3:
      return r = t.stateNode, Tl(), _e(bt), _e(mt), Hu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ei(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ln !== null && (Zs(ln), ln = null))), Ws(e, t), ft(t), null;
    case 5:
      ju(t);
      var l = Fr(ko.current);
      if (n = t.type, e !== null && t.stateNode != null) Jp(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(L(166));
          return ft(t), null;
        }
        if (e = Fr(wn.current), ei(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[vn] = t, r[xo] = o, e = (t.mode & 1) !== 0, n) {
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
              Dc(r, o), Me("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, Me("invalid", r);
              break;
            case "textarea":
              Ac(r, o), Me("invalid", r);
          }
          gs(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var a = o[i];
            i === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && qo(r.textContent, a, e), l = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && qo(
              r.textContent,
              a,
              e
            ), l = ["children", "" + a]) : so.hasOwnProperty(i) && a != null && i === "onScroll" && Me("scroll", r);
          }
          switch (n) {
            case "input":
              Vo(r), Bc(r, o, !0);
              break;
            case "textarea":
              Vo(r), Oc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Di);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Md(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[vn] = t, e[xo] = r, Xp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = ys(n, r), n) {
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
                Dc(e, r), l = ds(e, r), Me("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = Be({}, r, { value: void 0 }), Me("invalid", e);
                break;
              case "textarea":
                Ac(e, r), l = ms(e, r), Me("invalid", e);
                break;
              default:
                l = r;
            }
            gs(n, l), a = l;
            for (o in a) if (a.hasOwnProperty(o)) {
              var s = a[o];
              o === "style" ? Pd(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && _d(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && uo(e, s) : typeof s == "number" && uo(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (so.hasOwnProperty(o) ? s != null && o === "onScroll" && Me("scroll", e) : s != null && gu(e, o, s, i));
            }
            switch (n) {
              case "input":
                Vo(e), Bc(e, r, !1);
                break;
              case "textarea":
                Vo(e), Oc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + fr(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? fl(e, !!r.multiple, o, !1) : r.defaultValue != null && fl(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Di);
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
      if (e && t.stateNode != null) Zp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(L(166));
        if (n = Fr(ko.current), Fr(wn.current), ei(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[vn] = t, (o = r.nodeValue !== n) && (e = Ot, e !== null)) switch (e.tag) {
            case 3:
              qo(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && qo(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[vn] = t, t.stateNode = r;
      }
      return ft(t), null;
    case 13:
      if (_e(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (be && At !== null && t.mode & 1 && !(t.flags & 128)) vp(), Sl(), t.flags |= 98560, o = !1;
        else if (o = ei(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(L(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(L(317));
            o[vn] = t;
          } else Sl(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ft(t), o = !1;
        } else ln !== null && (Zs(ln), ln = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Le.current & 1 ? et === 0 && (et = 3) : qu())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
    case 4:
      return Tl(), Ws(e, t), e === null && go(t.stateNode.containerInfo), ft(t), null;
    case 10:
      return Du(t.type._context), ft(t), null;
    case 17:
      return Ft(t.type) && Bi(), ft(t), null;
    case 19:
      if (_e(Le), o = t.memoizedState, o === null) return ft(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) Kl(o, !1);
      else {
        if (et !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Wi(e), i !== null) {
            for (t.flags |= 128, Kl(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Ee(Le, Le.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && Ve() > Ml && (t.flags |= 128, r = !0, Kl(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Wi(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Kl(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !be) return ft(t), null;
        } else 2 * Ve() - o.renderingStartTime > Ml && n !== 1073741824 && (t.flags |= 128, r = !0, Kl(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ve(), t.sibling = null, n = Le.current, Ee(Le, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
    case 22:
    case 23:
      return Zu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Rt & 1073741824 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(L(156, t.tag));
}
function mv(e, t) {
  switch (Nu(t), t.tag) {
    case 1:
      return Ft(t.type) && Bi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Tl(), _e(bt), _e(mt), Hu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return ju(t), null;
    case 13:
      if (_e(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(L(340));
        Sl();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return _e(Le), null;
    case 4:
      return Tl(), null;
    case 10:
      return Du(t.type._context), null;
    case 22:
    case 23:
      return Zu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ri = !1, pt = !1, vv = typeof WeakSet == "function" ? WeakSet : Set, O = null;
function sl(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    Ue(e, t, r);
  }
  else n.current = null;
}
function Vs(e, t, n) {
  try {
    n();
  } catch (r) {
    Ue(e, t, r);
  }
}
var Pf = !1;
function gv(e, t) {
  if (Is = zi, e = rp(), bu(e)) {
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
  for (Ps = { focusedElem: e, selectionRange: n }, zi = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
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
            var m = g.memoizedProps, x = g.memoizedState, v = t.stateNode, d = v.getSnapshotBeforeUpdate(t.elementType === t.type ? m : nn(t.type, m), x);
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
      Ue(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, O = e;
      break;
    }
    O = t.return;
  }
  return g = Pf, Pf = !1, g;
}
function lo(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Vs(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function pa(e, t) {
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
function qp(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, qp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[vn], delete t[xo], delete t[Ns], delete t[qm], delete t[ev])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function eh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function bf(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || eh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Qs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Di));
  else if (r !== 4 && (e = e.child, e !== null)) for (Qs(e, t, n), e = e.sibling; e !== null; ) Qs(e, t, n), e = e.sibling;
}
function Ys(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Ys(e, t, n), e = e.sibling; e !== null; ) Ys(e, t, n), e = e.sibling;
}
var ot = null, rn = !1;
function $n(e, t, n) {
  for (n = n.child; n !== null; ) th(e, t, n), n = n.sibling;
}
function th(e, t, n) {
  if (xn && typeof xn.onCommitFiberUnmount == "function") try {
    xn.onCommitFiberUnmount(oa, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      pt || sl(n, t);
    case 6:
      var r = ot, l = rn;
      ot = null, $n(e, t, n), ot = r, rn = l, ot !== null && (rn ? (e = ot, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ot.removeChild(n.stateNode));
      break;
    case 18:
      ot !== null && (rn ? (e = ot, n = n.stateNode, e.nodeType === 8 ? $a(e.parentNode, n) : e.nodeType === 1 && $a(e, n), ho(e)) : $a(ot, n.stateNode));
      break;
    case 4:
      r = ot, l = rn, ot = n.stateNode.containerInfo, rn = !0, $n(e, t, n), ot = r, rn = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!pt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Vs(n, t, i), l = l.next;
        } while (l !== r);
      }
      $n(e, t, n);
      break;
    case 1:
      if (!pt && (sl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (a) {
        Ue(n, t, a);
      }
      $n(e, t, n);
      break;
    case 21:
      $n(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (pt = (r = pt) || n.memoizedState !== null, $n(e, t, n), pt = r) : $n(e, t, n);
      break;
    default:
      $n(e, t, n);
  }
}
function Ff(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new vv()), t.forEach(function(r) {
      var l = Mv.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function tn(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, a = i;
      e: for (; a !== null; ) {
        switch (a.tag) {
          case 5:
            ot = a.stateNode, rn = !1;
            break e;
          case 3:
            ot = a.stateNode.containerInfo, rn = !0;
            break e;
          case 4:
            ot = a.stateNode.containerInfo, rn = !0;
            break e;
        }
        a = a.return;
      }
      if (ot === null) throw Error(L(160));
      th(o, i, l), ot = null, rn = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (u) {
      Ue(l, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) nh(t, e), t = t.sibling;
}
function nh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (tn(t, e), pn(e), r & 4) {
        try {
          lo(3, e, e.return), pa(3, e);
        } catch (m) {
          Ue(e, e.return, m);
        }
        try {
          lo(5, e, e.return);
        } catch (m) {
          Ue(e, e.return, m);
        }
      }
      break;
    case 1:
      tn(t, e), pn(e), r & 512 && n !== null && sl(n, n.return);
      break;
    case 5:
      if (tn(t, e), pn(e), r & 512 && n !== null && sl(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          uo(l, "");
        } catch (m) {
          Ue(e, e.return, m);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, a = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          a === "input" && o.type === "radio" && o.name != null && Td(l, o), ys(a, i);
          var u = ys(a, o);
          for (i = 0; i < s.length; i += 2) {
            var p = s[i], c = s[i + 1];
            p === "style" ? Pd(l, c) : p === "dangerouslySetInnerHTML" ? _d(l, c) : p === "children" ? uo(l, c) : gu(l, p, c, u);
          }
          switch (a) {
            case "input":
              ps(l, o);
              break;
            case "textarea":
              Cd(l, o);
              break;
            case "select":
              var f = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var h = o.value;
              h != null ? fl(l, !!o.multiple, h, !1) : f !== !!o.multiple && (o.defaultValue != null ? fl(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : fl(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[xo] = o;
        } catch (m) {
          Ue(e, e.return, m);
        }
      }
      break;
    case 6:
      if (tn(t, e), pn(e), r & 4) {
        if (e.stateNode === null) throw Error(L(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (m) {
          Ue(e, e.return, m);
        }
      }
      break;
    case 3:
      if (tn(t, e), pn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        ho(t.containerInfo);
      } catch (m) {
        Ue(e, e.return, m);
      }
      break;
    case 4:
      tn(t, e), pn(e);
      break;
    case 13:
      tn(t, e), pn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (Xu = Ve())), r & 4 && Ff(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (pt = (u = pt) || p, tn(t, e), pt = u) : tn(t, e), pn(e), r & 8192) {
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
                sl(f, f.return);
                var g = f.stateNode;
                if (typeof g.componentWillUnmount == "function") {
                  r = f, n = f.return;
                  try {
                    t = r, g.props = t.memoizedProps, g.state = t.memoizedState, g.componentWillUnmount();
                  } catch (m) {
                    Ue(r, n, m);
                  }
                }
                break;
              case 5:
                sl(f, f.return);
                break;
              case 22:
                if (f.memoizedState !== null) {
                  zf(c);
                  continue;
                }
            }
            h !== null ? (h.return = f, O = h) : zf(c);
          }
          p = p.sibling;
        }
        e: for (p = null, c = e; ; ) {
          if (c.tag === 5) {
            if (p === null) {
              p = c;
              try {
                l = c.stateNode, u ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = c.stateNode, s = c.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, a.style.display = Id("display", i));
              } catch (m) {
                Ue(e, e.return, m);
              }
            }
          } else if (c.tag === 6) {
            if (p === null) try {
              c.stateNode.nodeValue = u ? "" : c.memoizedProps;
            } catch (m) {
              Ue(e, e.return, m);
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
      tn(t, e), pn(e), r & 4 && Ff(e);
      break;
    case 21:
      break;
    default:
      tn(
        t,
        e
      ), pn(e);
  }
}
function pn(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (eh(n)) {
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
          var o = bf(e);
          Ys(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, a = bf(e);
          Qs(e, a, i);
          break;
        default:
          throw Error(L(161));
      }
    } catch (s) {
      Ue(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function yv(e, t, n) {
  O = e, rh(e);
}
function rh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || ri;
      if (!i) {
        var a = l.alternate, s = a !== null && a.memoizedState !== null || pt;
        a = ri;
        var u = pt;
        if (ri = i, (pt = s) && !u) for (O = l; O !== null; ) i = O, s = i.child, i.tag === 22 && i.memoizedState !== null ? Lf(l) : s !== null ? (s.return = i, O = s) : Lf(l);
        for (; o !== null; ) O = o, rh(o), o = o.sibling;
        O = l, ri = a, pt = u;
      }
      Nf(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, O = o) : Nf(e);
  }
}
function Nf(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            pt || pa(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !pt) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : nn(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && vf(t, o, r);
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
              vf(t, i, n);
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
        pt || t.flags & 512 && $s(t);
      } catch (f) {
        Ue(t, t.return, f);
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
function zf(e) {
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
function Lf(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            pa(4, t);
          } catch (s) {
            Ue(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              Ue(t, l, s);
            }
          }
          var o = t.return;
          try {
            $s(t);
          } catch (s) {
            Ue(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            $s(t);
          } catch (s) {
            Ue(t, i, s);
          }
      }
    } catch (s) {
      Ue(t, t.return, s);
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
var xv = Math.ceil, Qi = On.ReactCurrentDispatcher, Yu = On.ReactCurrentOwner, Jt = On.ReactCurrentBatchConfig, me = 0, nt = null, Je = null, it = 0, Rt = 0, ul = vr(0), et = 0, Co = null, Or = 0, ha = 0, Gu = 0, oo = null, _t = null, Xu = 0, Ml = 1 / 0, kn = null, Yi = !1, Gs = null, sr = null, li = !1, tr = null, Gi = 0, io = 0, Xs = null, wi = -1, ki = 0;
function St() {
  return me & 6 ? Ve() : wi !== -1 ? wi : wi = Ve();
}
function ur(e) {
  return e.mode & 1 ? me & 2 && it !== 0 ? it & -it : nv.transition !== null ? (ki === 0 && (ki = Hd()), ki) : (e = ye, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Yd(e.type)), e) : 1;
}
function sn(e, t, n, r) {
  if (50 < io) throw io = 0, Xs = null, Error(L(185));
  Lo(e, n, r), (!(me & 2) || e !== nt) && (e === nt && (!(me & 2) && (ha |= n), et === 4 && qn(e, it)), Nt(e, r), n === 1 && me === 0 && !(t.mode & 1) && (Ml = Ve() + 500, ca && gr()));
}
function Nt(e, t) {
  var n = e.callbackNode;
  nm(e, t);
  var r = Ni(e, e === nt ? it : 0);
  if (r === 0) n !== null && Uc(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Uc(n), t === 1) e.tag === 0 ? tv(Rf.bind(null, e)) : pp(Rf.bind(null, e)), Jm(function() {
      !(me & 6) && gr();
    }), n = null;
    else {
      switch (Ud(r)) {
        case 1:
          n = Su;
          break;
        case 4:
          n = Od;
          break;
        case 16:
          n = Fi;
          break;
        case 536870912:
          n = jd;
          break;
        default:
          n = Fi;
      }
      n = fh(n, lh.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function lh(e, t) {
  if (wi = -1, ki = 0, me & 6) throw Error(L(327));
  var n = e.callbackNode;
  if (vl() && e.callbackNode !== n) return null;
  var r = Ni(e, e === nt ? it : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Xi(e, r);
  else {
    t = r;
    var l = me;
    me |= 2;
    var o = ih();
    (nt !== e || it !== t) && (kn = null, Ml = Ve() + 500, Nr(e, t));
    do
      try {
        Sv();
        break;
      } catch (a) {
        oh(e, a);
      }
    while (!0);
    Ru(), Qi.current = o, me = l, Je !== null ? t = 0 : (nt = null, it = 0, t = et);
  }
  if (t !== 0) {
    if (t === 2 && (l = Es(e), l !== 0 && (r = l, t = Js(e, l))), t === 1) throw n = Co, Nr(e, 0), qn(e, r), Nt(e, Ve()), n;
    if (t === 6) qn(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !wv(l) && (t = Xi(e, r), t === 2 && (o = Es(e), o !== 0 && (r = o, t = Js(e, o))), t === 1)) throw n = Co, Nr(e, 0), qn(e, r), Nt(e, Ve()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(L(345));
        case 2:
          Mr(e, _t, kn);
          break;
        case 3:
          if (qn(e, r), (r & 130023424) === r && (t = Xu + 500 - Ve(), 10 < t)) {
            if (Ni(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              St(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Fs(Mr.bind(null, e, _t, kn), t);
            break;
          }
          Mr(e, _t, kn);
          break;
        case 4:
          if (qn(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - an(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = Ve() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * xv(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Fs(Mr.bind(null, e, _t, kn), r);
            break;
          }
          Mr(e, _t, kn);
          break;
        case 5:
          Mr(e, _t, kn);
          break;
        default:
          throw Error(L(329));
      }
    }
  }
  return Nt(e, Ve()), e.callbackNode === n ? lh.bind(null, e) : null;
}
function Js(e, t) {
  var n = oo;
  return e.current.memoizedState.isDehydrated && (Nr(e, t).flags |= 256), e = Xi(e, t), e !== 2 && (t = _t, _t = n, t !== null && Zs(t)), e;
}
function Zs(e) {
  _t === null ? _t = e : _t.push.apply(_t, e);
}
function wv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!un(o(), l)) return !1;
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
function qn(e, t) {
  for (t &= ~Gu, t &= ~ha, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - an(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Rf(e) {
  if (me & 6) throw Error(L(327));
  vl();
  var t = Ni(e, 0);
  if (!(t & 1)) return Nt(e, Ve()), null;
  var n = Xi(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Es(e);
    r !== 0 && (t = r, n = Js(e, r));
  }
  if (n === 1) throw n = Co, Nr(e, 0), qn(e, t), Nt(e, Ve()), n;
  if (n === 6) throw Error(L(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Mr(e, _t, kn), Nt(e, Ve()), null;
}
function Ju(e, t) {
  var n = me;
  me |= 1;
  try {
    return e(t);
  } finally {
    me = n, me === 0 && (Ml = Ve() + 500, ca && gr());
  }
}
function jr(e) {
  tr !== null && tr.tag === 0 && !(me & 6) && vl();
  var t = me;
  me |= 1;
  var n = Jt.transition, r = ye;
  try {
    if (Jt.transition = null, ye = 1, e) return e();
  } finally {
    ye = r, Jt.transition = n, me = t, !(me & 6) && gr();
  }
}
function Zu() {
  Rt = ul.current, _e(ul);
}
function Nr(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Xm(n)), Je !== null) for (n = Je.return; n !== null; ) {
    var r = n;
    switch (Nu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Bi();
        break;
      case 3:
        Tl(), _e(bt), _e(mt), Hu();
        break;
      case 5:
        ju(r);
        break;
      case 4:
        Tl();
        break;
      case 13:
        _e(Le);
        break;
      case 19:
        _e(Le);
        break;
      case 10:
        Du(r.type._context);
        break;
      case 22:
      case 23:
        Zu();
    }
    n = n.return;
  }
  if (nt = e, Je = e = cr(e.current, null), it = Rt = t, et = 0, Co = null, Gu = ha = Or = 0, _t = oo = null, br !== null) {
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
function oh(e, t) {
  do {
    var n = Je;
    try {
      if (Ru(), gi.current = $i, Vi) {
        for (var r = De.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Vi = !1;
      }
      if (Ar = 0, tt = qe = De = null, ro = !1, So = 0, Yu.current = null, n === null || n.return === null) {
        et = 1, Co = t, Je = null;
        break;
      }
      e: {
        var o = e, i = n.return, a = n, s = t;
        if (t = it, a.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var u = s, p = a, c = p.tag;
          if (!(p.mode & 1) && (c === 0 || c === 11 || c === 15)) {
            var f = p.alternate;
            f ? (p.updateQueue = f.updateQueue, p.memoizedState = f.memoizedState, p.lanes = f.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var h = Sf(i);
          if (h !== null) {
            h.flags &= -257, Ef(h, i, a, o, t), h.mode & 1 && kf(o, u, t), t = h, s = u;
            var g = t.updateQueue;
            if (g === null) {
              var m = /* @__PURE__ */ new Set();
              m.add(s), t.updateQueue = m;
            } else g.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              kf(o, u, t), qu();
              break e;
            }
            s = Error(L(426));
          }
        } else if (be && a.mode & 1) {
          var x = Sf(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), Ef(x, i, a, o, t), zu(Cl(s, a));
            break e;
          }
        }
        o = s = Cl(s, a), et !== 4 && (et = 2), oo === null ? oo = [o] : oo.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var v = Up(o, s, t);
              mf(o, v);
              break e;
            case 1:
              a = s;
              var d = o.type, y = o.stateNode;
              if (!(o.flags & 128) && (typeof d.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (sr === null || !sr.has(y)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var w = Kp(o, a, t);
                mf(o, w);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      sh(n);
    } catch (C) {
      t = C, Je === n && n !== null && (Je = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function ih() {
  var e = Qi.current;
  return Qi.current = $i, e === null ? $i : e;
}
function qu() {
  (et === 0 || et === 3 || et === 2) && (et = 4), nt === null || !(Or & 268435455) && !(ha & 268435455) || qn(nt, it);
}
function Xi(e, t) {
  var n = me;
  me |= 2;
  var r = ih();
  (nt !== e || it !== t) && (kn = null, Nr(e, t));
  do
    try {
      kv();
      break;
    } catch (l) {
      oh(e, l);
    }
  while (!0);
  if (Ru(), me = n, Qi.current = r, Je !== null) throw Error(L(261));
  return nt = null, it = 0, et;
}
function kv() {
  for (; Je !== null; ) ah(Je);
}
function Sv() {
  for (; Je !== null && !Q0(); ) ah(Je);
}
function ah(e) {
  var t = ch(e.alternate, e, Rt);
  e.memoizedProps = e.pendingProps, t === null ? sh(e) : Je = t, Yu.current = null;
}
function sh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = mv(n, t), n !== null) {
        n.flags &= 32767, Je = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        et = 6, Je = null;
        return;
      }
    } else if (n = hv(n, t, Rt), n !== null) {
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
function Mr(e, t, n) {
  var r = ye, l = Jt.transition;
  try {
    Jt.transition = null, ye = 1, Ev(e, t, n, r);
  } finally {
    Jt.transition = l, ye = r;
  }
  return null;
}
function Ev(e, t, n, r) {
  do
    vl();
  while (tr !== null);
  if (me & 6) throw Error(L(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(L(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (rm(e, o), e === nt && (Je = nt = null, it = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || li || (li = !0, fh(Fi, function() {
    return vl(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Jt.transition, Jt.transition = null;
    var i = ye;
    ye = 1;
    var a = me;
    me |= 4, Yu.current = null, gv(e, n), nh(n, e), Km(Ps), zi = !!Is, Ps = Is = null, e.current = n, yv(n), Y0(), me = a, ye = i, Jt.transition = o;
  } else e.current = n;
  if (li && (li = !1, tr = e, Gi = l), o = e.pendingLanes, o === 0 && (sr = null), J0(n.stateNode), Nt(e, Ve()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Yi) throw Yi = !1, e = Gs, Gs = null, e;
  return Gi & 1 && e.tag !== 0 && vl(), o = e.pendingLanes, o & 1 ? e === Xs ? io++ : (io = 0, Xs = e) : io = 0, gr(), null;
}
function vl() {
  if (tr !== null) {
    var e = Ud(Gi), t = Jt.transition, n = ye;
    try {
      if (Jt.transition = null, ye = 16 > e ? 16 : e, tr === null) var r = !1;
      else {
        if (e = tr, tr = null, Gi = 0, me & 6) throw Error(L(331));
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
                    if (qp(p), p === u) {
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
                  pa(9, a);
              }
            } catch (C) {
              Ue(a, a.return, C);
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
        if (me = l, gr(), xn && typeof xn.onPostCommitFiberRoot == "function") try {
          xn.onPostCommitFiberRoot(oa, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      ye = n, Jt.transition = t;
    }
  }
  return !1;
}
function Df(e, t, n) {
  t = Cl(n, t), t = Up(e, t, 1), e = ar(e, t, 1), t = St(), e !== null && (Lo(e, 1, t), Nt(e, t));
}
function Ue(e, t, n) {
  if (e.tag === 3) Df(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Df(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (sr === null || !sr.has(r))) {
        e = Cl(n, e), e = Kp(t, e, 1), t = ar(t, e, 1), e = St(), t !== null && (Lo(t, 1, e), Nt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Tv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = St(), e.pingedLanes |= e.suspendedLanes & n, nt === e && (it & n) === n && (et === 4 || et === 3 && (it & 130023424) === it && 500 > Ve() - Xu ? Nr(e, 0) : Gu |= n), Nt(e, t);
}
function uh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Yo, Yo <<= 1, !(Yo & 130023424) && (Yo = 4194304)) : t = 1);
  var n = St();
  e = Dn(e, t), e !== null && (Lo(e, t, n), Nt(e, n));
}
function Cv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), uh(e, n);
}
function Mv(e, t) {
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
  r !== null && r.delete(t), uh(e, n);
}
var ch;
ch = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || bt.current) Pt = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Pt = !1, pv(e, t, n);
    Pt = !!(e.flags & 131072);
  }
  else Pt = !1, be && t.flags & 1048576 && hp(t, ji, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      xi(e, t), e = t.pendingProps;
      var l = kl(t, mt.current);
      ml(t, n), l = Ku(null, t, r, e, l, n);
      var o = Wu();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ft(r) ? (o = !0, Ai(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Au(t), l.updater = da, t.stateNode = l, l._reactInternals = t, As(t, r, e, n), t = Hs(null, t, r, !0, o, n)) : (t.tag = 0, be && o && Fu(t), wt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (xi(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Iv(r), e = nn(r, e), l) {
          case 0:
            t = js(null, t, r, e, n);
            break e;
          case 1:
            t = Mf(null, t, r, e, n);
            break e;
          case 11:
            t = Tf(null, t, r, e, n);
            break e;
          case 14:
            t = Cf(null, t, r, nn(r.type, e), n);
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
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nn(r, l), js(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nn(r, l), Mf(e, t, r, l, n);
    case 3:
      e: {
        if (Qp(t), e === null) throw Error(L(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, wp(e, t), Ki(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Cl(Error(L(423)), t), t = _f(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Cl(Error(L(424)), t), t = _f(e, t, r, n, l);
          break e;
        } else for (At = ir(t.stateNode.containerInfo.firstChild), Ot = t, be = !0, ln = null, n = yp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Sl(), r === l) {
            t = Bn(e, t, n);
            break e;
          }
          wt(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return kp(t), e === null && Rs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, bs(r, l) ? i = null : o !== null && bs(r, o) && (t.flags |= 32), $p(e, t), wt(e, t, i, n), t.child;
    case 6:
      return e === null && Rs(t), null;
    case 13:
      return Yp(e, t, n);
    case 4:
      return Ou(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = El(t, null, r, n) : wt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nn(r, l), Tf(e, t, r, l, n);
    case 7:
      return wt(e, t, t.pendingProps, n), t.child;
    case 8:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return wt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Ee(Hi, r._currentValue), r._currentValue = i, o !== null) if (un(o.value, i)) {
          if (o.children === l.children && !bt.current) {
            t = Bn(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var a = o.dependencies;
          if (a !== null) {
            i = o.child;
            for (var s = a.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = Pn(-1, n & -n), s.tag = 2;
                  var u = o.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var p = u.pending;
                    p === null ? s.next = s : (s.next = p.next, p.next = s), u.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Ds(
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
            i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), Ds(i, n, t), i = o.sibling;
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
      return l = t.type, r = t.pendingProps.children, ml(t, n), l = Zt(l), r = r(l), t.flags |= 1, wt(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = nn(r, t.pendingProps), l = nn(r.type, l), Cf(e, t, r, l, n);
    case 15:
      return Wp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nn(r, l), xi(e, t), t.tag = 1, Ft(r) ? (e = !0, Ai(t)) : e = !1, ml(t, n), Hp(t, r, l), As(t, r, l, n), Hs(null, t, r, !0, e, n);
    case 19:
      return Gp(e, t, n);
    case 22:
      return Vp(e, t, n);
  }
  throw Error(L(156, t.tag));
};
function fh(e, t) {
  return Ad(e, t);
}
function _v(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Gt(e, t, n, r) {
  return new _v(e, t, n, r);
}
function ec(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Iv(e) {
  if (typeof e == "function") return ec(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === xu) return 11;
    if (e === wu) return 14;
  }
  return 2;
}
function cr(e, t) {
  var n = e.alternate;
  return n === null ? (n = Gt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Si(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") ec(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case qr:
      return zr(n.children, l, o, t);
    case yu:
      i = 8, l |= 8;
      break;
    case ss:
      return e = Gt(12, n, t, l | 2), e.elementType = ss, e.lanes = o, e;
    case us:
      return e = Gt(13, n, t, l), e.elementType = us, e.lanes = o, e;
    case cs:
      return e = Gt(19, n, t, l), e.elementType = cs, e.lanes = o, e;
    case kd:
      return ma(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case xd:
          i = 10;
          break e;
        case wd:
          i = 9;
          break e;
        case xu:
          i = 11;
          break e;
        case wu:
          i = 14;
          break e;
        case Gn:
          i = 16, r = null;
          break e;
      }
      throw Error(L(130, e == null ? e : typeof e, ""));
  }
  return t = Gt(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function zr(e, t, n, r) {
  return e = Gt(7, e, r, t), e.lanes = n, e;
}
function ma(e, t, n, r) {
  return e = Gt(22, e, r, t), e.elementType = kd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function es(e, t, n) {
  return e = Gt(6, e, null, t), e.lanes = n, e;
}
function ts(e, t, n) {
  return t = Gt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Pv(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ra(0), this.expirationTimes = Ra(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ra(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function tc(e, t, n, r, l, o, i, a, s) {
  return e = new Pv(e, t, n, a, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Gt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Au(o), e;
}
function bv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Zr, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function dh(e) {
  if (!e) return dr;
  e = e._reactInternals;
  e: {
    if (Wr(e) !== e || e.tag !== 1) throw Error(L(170));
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
    if (Ft(n)) return dp(e, n, t);
  }
  return t;
}
function ph(e, t, n, r, l, o, i, a, s) {
  return e = tc(n, r, !0, e, l, o, i, a, s), e.context = dh(null), n = e.current, r = St(), l = ur(n), o = Pn(r, l), o.callback = t ?? null, ar(n, o, l), e.current.lanes = l, Lo(e, l, r), Nt(e, r), e;
}
function va(e, t, n, r) {
  var l = t.current, o = St(), i = ur(l);
  return n = dh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Pn(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ar(l, t, i), e !== null && (sn(e, l, i, o), vi(e, l, i)), i;
}
function Ji(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Bf(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function nc(e, t) {
  Bf(e, t), (e = e.alternate) && Bf(e, t);
}
function Fv() {
  return null;
}
var hh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function rc(e) {
  this._internalRoot = e;
}
ga.prototype.render = rc.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(L(409));
  va(e, t, null, null);
};
ga.prototype.unmount = rc.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    jr(function() {
      va(null, e, null, null);
    }), t[Rn] = null;
  }
};
function ga(e) {
  this._internalRoot = e;
}
ga.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Vd();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Zn.length && t !== 0 && t < Zn[n].priority; n++) ;
    Zn.splice(n, 0, e), n === 0 && Qd(e);
  }
};
function lc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ya(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Af() {
}
function Nv(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = Ji(i);
        o.call(u);
      };
    }
    var i = ph(t, r, e, 0, null, !1, !1, "", Af);
    return e._reactRootContainer = i, e[Rn] = i.current, go(e.nodeType === 8 ? e.parentNode : e), jr(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function() {
      var u = Ji(s);
      a.call(u);
    };
  }
  var s = tc(e, 0, !1, null, null, !1, !1, "", Af);
  return e._reactRootContainer = s, e[Rn] = s.current, go(e.nodeType === 8 ? e.parentNode : e), jr(function() {
    va(t, s, n, r);
  }), s;
}
function xa(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var a = l;
      l = function() {
        var s = Ji(i);
        a.call(s);
      };
    }
    va(t, i, e, l);
  } else i = Nv(n, t, e, l, r);
  return Ji(i);
}
Kd = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Xl(t.pendingLanes);
        n !== 0 && (Eu(t, n | 1), Nt(t, Ve()), !(me & 6) && (Ml = Ve() + 500, gr()));
      }
      break;
    case 13:
      jr(function() {
        var r = Dn(e, 1);
        if (r !== null) {
          var l = St();
          sn(r, e, 1, l);
        }
      }), nc(e, 1);
  }
};
Tu = function(e) {
  if (e.tag === 13) {
    var t = Dn(e, 134217728);
    if (t !== null) {
      var n = St();
      sn(t, e, 134217728, n);
    }
    nc(e, 134217728);
  }
};
Wd = function(e) {
  if (e.tag === 13) {
    var t = ur(e), n = Dn(e, t);
    if (n !== null) {
      var r = St();
      sn(n, e, t, r);
    }
    nc(e, t);
  }
};
Vd = function() {
  return ye;
};
$d = function(e, t) {
  var n = ye;
  try {
    return ye = e, t();
  } finally {
    ye = n;
  }
};
ws = function(e, t, n) {
  switch (t) {
    case "input":
      if (ps(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = ua(r);
            if (!l) throw Error(L(90));
            Ed(r), ps(r, l);
          }
        }
      }
      break;
    case "textarea":
      Cd(e, n);
      break;
    case "select":
      t = n.value, t != null && fl(e, !!n.multiple, t, !1);
  }
};
Nd = Ju;
zd = jr;
var zv = { usingClientEntryPoint: !1, Events: [Do, rl, ua, bd, Fd, Ju] }, Wl = { findFiberByHostInstance: Pr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Lv = { bundleType: Wl.bundleType, version: Wl.version, rendererPackageName: Wl.rendererPackageName, rendererConfig: Wl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: On.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Dd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Wl.findFiberByHostInstance || Fv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var oi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!oi.isDisabled && oi.supportsFiber) try {
    oa = oi.inject(Lv), xn = oi;
  } catch {
  }
}
Kt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = zv;
Kt.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!lc(t)) throw Error(L(200));
  return bv(e, t, null, n);
};
Kt.createRoot = function(e, t) {
  if (!lc(e)) throw Error(L(299));
  var n = !1, r = "", l = hh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = tc(e, 1, !1, null, null, n, !1, r, l), e[Rn] = t.current, go(e.nodeType === 8 ? e.parentNode : e), new rc(t);
};
Kt.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(L(188)) : (e = Object.keys(e).join(","), Error(L(268, e)));
  return e = Dd(t), e = e === null ? null : e.stateNode, e;
};
Kt.flushSync = function(e) {
  return jr(e);
};
Kt.hydrate = function(e, t, n) {
  if (!ya(t)) throw Error(L(200));
  return xa(null, e, t, !0, n);
};
Kt.hydrateRoot = function(e, t, n) {
  if (!lc(e)) throw Error(L(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = hh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = ph(t, null, e, 1, n ?? null, l, !1, o, i), e[Rn] = t.current, go(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new ga(t);
};
Kt.render = function(e, t, n) {
  if (!ya(t)) throw Error(L(200));
  return xa(null, e, t, !1, n);
};
Kt.unmountComponentAtNode = function(e) {
  if (!ya(e)) throw Error(L(40));
  return e._reactRootContainer ? (jr(function() {
    xa(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Rn] = null;
    });
  }), !0) : !1;
};
Kt.unstable_batchedUpdates = Ju;
Kt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ya(n)) throw Error(L(200));
  if (e == null || e._reactInternals === void 0) throw Error(L(38));
  return xa(e, t, n, !1, r);
};
Kt.version = "18.3.1-next-f1338f8080-20240426";
function mh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mh);
    } catch (e) {
      console.error(e);
    }
}
mh(), md.exports = Kt;
var Rv = md.exports, vh, Of = Rv;
vh = Of.createRoot, Of.hydrateRoot;
var wa = "https://qt.gtimg.cn/q=", ns = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Dv = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", Ao = "b2884a393a59ad64002292a3e90d46a5", gh = {}, se = {}, Lr = localStorage.getItem("show5dVolume") !== "false", oc = "priceAlerts";
function Vr() {
  try {
    var e = JSON.parse(localStorage.getItem(oc) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function ic(e) {
  if (localStorage.setItem(oc, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  Cc();
}
function Bv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: Hn(),
    groups: bn,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: Vr()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
  n.href = URL.createObjectURL(t), n.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", n.click(), setTimeout(function() {
    URL.revokeObjectURL(n.href);
  }, 1e3);
  var r = document.getElementById("backupStatus");
  r && (r.textContent = "已导出 " + e.list.length + " 只自选股", r.style.color = "#12b76a");
}
function Av(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        Mo = l.list.slice(), Array.isArray(l.groups) && (bn = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(oc, JSON.stringify(l.alerts)), Ie = null, localStorage.removeItem("wlCurrentGroup");
        var o = Qr(["watchlistSet"]);
        o && Promise.resolve(o.call(hr.api, {
          symbols: Mo.map(function(i) {
            return { symbol: i };
          }),
          groups: bn.map(function(i, a) {
            return { id: Ll(i.name) || "imp" + a, name: i.name };
          })
        })).then(function() {
          return Yr();
        }), Tc(), r && (r.textContent = "已导入 " + l.list.length + " 只自选股" + (o ? "" : "(宿主未开放写入, 仅本次会话生效)"), r.style.color = "#12b76a");
      } catch (i) {
        r && (r.textContent = "导入失败: " + (i.message || i), r.style.color = "#f04438");
      }
      e.value = "";
    }, n.readAsText(t);
  }
}
function ac() {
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
function sc() {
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
var Ov = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function $r(e) {
  return e ? Ov.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function yr(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || $r(e) : !0;
}
function uc(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function ka(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function pr(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Sa(e) {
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
function xr(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, n = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return n || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function jn(e) {
  var t = e.getBoundingClientRect(), n = window.devicePixelRatio || 1, r = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, l = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(r * n), e.height = Math.round(l * n);
  var o = e.getContext("2d");
  return o.resetTransform && o.resetTransform(), o.scale(n, n), { ctx: o, w: r, h: l, dpr: n };
}
var jv = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], Mo = jv.slice(), Nl = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function Hn() {
  return Mo;
}
function Hv(e) {
  Mo = e.slice();
}
function gl(e) {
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
function cc(e, t) {
  var n = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function zl(e, t) {
  var n = String(e).split("."), r = n[0], l = n[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + r : "hk" + r : l === "US" ? "us" + r : l === "BJ" ? "bj" + r : l === "SH" ? "sh" + r : l === "SZ" ? "sz" + r : e;
}
function Ea(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var a = l.startsWith("us"), s = l.startsWith("hk") || l.startsWith("r_hk") || !a && i.length === 5, u = a ? i.split(".")[0] + ".US" : i + (s ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        a && (gh[u] = i);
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
function yh(e) {
  for (var t = [], n = 0; n < e.length; n += 50)
    t.push(e.slice(n, n + 50).map(function(r) {
      return zl(r, !0);
    }).join(","));
  return Promise.all(t.map(function(r) {
    return fetch(wa + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(l) {
      return l.arrayBuffer();
    }).then(function(l) {
      try {
        return new TextDecoder("gbk").decode(l);
      } catch {
        return new TextDecoder("utf-8").decode(l);
      }
    }).then(Ea);
  })).then(function(r) {
    return [].concat.apply([], r);
  });
}
function xh() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(wa + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
    }), qs();
  }).catch(function() {
    qs();
  });
}
function qs() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    ao.forEach(function(n) {
      var r = n.change_pct > 0 ? "up" : n.change_pct < 0 ? "down" : "flat", l = n.change_pct > 0 ? "+" : "", o = n.code === "000001.SH" && n.price ? n.price.toFixed(2) : "", i = n.change_pct != null && !isNaN(n.change_pct) ? l + n.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + r + `" onclick="openIndexModal('` + n.code + `')" title="` + n.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + n.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + n.code + "', '" + n.name + `')" style="cursor:pointer">` + n.shortName + '</span><span class="ib-val">' + o + '</span><span class="ib-pct" title="' + n.name + ' · 点击查看分时图">' + i + "</span></div>";
    }), e.innerHTML = t;
  }
}
function Uv(e) {
  for (var t = null, n = 0; n < ao.length; n++)
    if (ao[n].code === e) {
      t = ao[n];
      break;
    }
  t && Ta(t.code, t.name, t.last_close || 0);
}
function Un() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("wl.proxyBase");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var jf = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function Oo(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= jf.length) {
      r(null);
      return;
    }
    var i = jf[l++], a = !1, s = null, u = document.createElement("script");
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
function eu(e, t) {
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
function fc(e, t) {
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
      var c = Un();
      return fetch(c + "/em/trends?secid=" + r + "&ndays=1", { cache: "no-cache" }).then(function(f) {
        return f.json();
      }).then(function(f) {
        return f && f.data && f.data.trends && f.data.trends.length ? s({ data: f.data }) : Kv(r).then(function(h) {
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
    return fetch(ns + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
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
        var T = (f.qt || {})[l] || [], M = { prices: g, amounts: m, cumVols: x, rawTimes: v, last_close: T.length > 4 && +T[4] || 0, turnover_pct: 0 };
        return se[e] = Object.assign({}, M, { priceTs: Date.now() }), M;
      }
      return p();
    }).catch(function() {
      return p();
    });
  }
  var o = zl(e, !1);
  function i() {
    return { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function a(s) {
    return se[e] || (se[e] = {}), Object.assign(se[e], s, { priceTs: Date.now() }), s;
  }
  return fetch(ns + o + "&_=" + Date.now(), { cache: "no-cache" }).then(function(s) {
    return s.json();
  }).then(function(s) {
    var u = eu(s, o);
    return u && u.prices.length ? a(u) : o === "sh000680" ? fetch(ns + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(p) {
      return p.json();
    }).then(function(p) {
      var c = eu(p, "sh000688");
      return c && c.prices.length ? (c.turnover_pct = 0, a(c)) : i();
    }) : i();
  });
}
function wh(e, t) {
  if (!zt(e) && se[e] && se[e].day5Trends) {
    t(se[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = zl(e, !1);
  fetch(Dv + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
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
            var C = m + " " + w.substring(0, 2) + ":" + w.substring(2, 4), S = parseFloat(y[1]) || 0, T = parseFloat(y[2]) || 0, M = d === 0 ? T : Math.max(0, T - x);
            x = T;
            var F = 0;
            if (y.length >= 4 && parseFloat(y[3]) > 0) {
              var I = parseFloat(y[3]);
              F = d === 0 ? I : Math.max(0, I - v), v = I;
            } else
              F = M * (n ? 1 : 100) * S;
            u.push(C + "," + S + "," + S + "," + S + "," + S + "," + M + "," + F + "," + S);
          }
        }
      }
    }), !u.length) throw new Error("trends empty");
    var p = { trends: u };
    se[e] || (se[e] = {}), se[e].day5Trends = p, pr("trends5d_" + e, p), t(p);
  }).catch(function() {
    if (r) {
      t(se[e] && se[e].day5Trends || null);
      return;
    }
    kh(e, t);
  });
}
function kh(e, t) {
  var n = Sa("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", a = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, s = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = Un(), p = "/api/qt/stock/trends2/get?secid=" + a + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + Ao;
  fetch(u + "/em/trends?secid=" + a + "&ndays=5", { cache: "no-cache" }).then(function(c) {
    return c.json();
  }).then(function(c) {
    if (!c || !c.data || !c.data.trends) throw new Error("proxy empty");
    se[e] || (se[e] = {}), se[e].day5Trends = c.data, pr("trends5d_" + e, c.data), t(c.data);
  }).catch(function() {
    Oo(p, s, 9e3, function(c) {
      if (!c || !c.data || !c.data.trends) {
        t(n || null);
        return;
      }
      se[e] || (se[e] = {}), se[e].day5Trends = c.data, pr("trends5d_" + e, c.data), t(c.data);
    });
  });
}
var kt = "";
function dc(e, t) {
  if (yr(e)) {
    t([]);
    return;
  }
  var n = Date.now();
  if (!zt(e) && se[e] && se[e].fundFlow && se[e].fundFlow.length > 0) {
    kt = "", t(se[e].fundFlow);
    return;
  }
  if (se[e] && se[e].fundFlow && se[e].flowTs && n - se[e].flowTs < 1e4) {
    t(se[e].fundFlow);
    return;
  }
  Sh(e, t);
}
function Sh(e, t) {
  var n = Sa("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_fflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/kline/get?lmt=0&klt=1&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Ao, p = Un();
  fetch(p + "/em/fflow?secid=" + a + "&klt=1&lmt=0", { cache: "no-cache" }).then(function(c) {
    return c.json().then(function(f) {
      return { ok: c.ok, d: f };
    });
  }).then(function(c) {
    var f = c.d && c.d.rows || [];
    if (!f.length) {
      kt = kt || "东财数据不可用", t(n && n.length > 0 ? n : []);
      return;
    }
    for (var h = [], g = 0; g < f.length; g++) {
      var m = String(f[g].date || ""), x = m.split(" ")[1] || m;
      h.push({
        time: x.replace(":", ""),
        timeFull: x,
        mIdx: ea(x, "cn"),
        main: parseFloat(f[g].main) || 0,
        small: parseFloat(f[g].small) || 0,
        mid: parseFloat(f[g].medium) || 0,
        large: parseFloat(f[g].large) || 0,
        sup: parseFloat(f[g].super) || 0
      });
    }
    kt = "", se[e] || (se[e] = {}), se[e].fundFlow = h, se[e].flowTs = Date.now(), pr("fflow_" + e, h), t(h);
  }).catch(function() {
    Oo(u, s, 4e3, function(c) {
      if (!c || !c.data || !c.data.klines || !c.data.klines.length) {
        kt = kt || "东财数据不可用", t(n && n.length > 0 ? n : []);
        return;
      }
      kt = "";
      for (var f = [], h = c.data.klines, g = 0; g < h.length; g++) {
        var m = h[g].split(",");
        if (!(m.length < 6)) {
          var x = m[0].split(" ")[1] || m[0];
          f.push({
            time: x.replace(":", ""),
            timeFull: x,
            mIdx: ea(x, "cn"),
            main: parseFloat(m[1]) || 0,
            small: parseFloat(m[2]) || 0,
            mid: parseFloat(m[3]) || 0,
            large: parseFloat(m[4]) || 0,
            super: parseFloat(m[5]) || 0
          });
        }
      }
      se[e] || (se[e] = {}), se[e].fundFlow = f, se[e].flowTs = Date.now(), pr("fflow_" + e, f), t(f);
    });
  });
}
function Eh(e, t) {
  if (yr(e)) {
    t(null);
    return;
  }
  Th(e, t);
}
function Th(e, t) {
  var n = Sa("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", a = i + l, s = "cb_dayfflow_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), u = "/api/qt/stock/fflow/daykline/get?lmt=300&klt=101&secid=" + a + "&fields1=f1,f2,f3,f7&fields2=f51,f52,f53,f54,f55,f56&ut=" + Ao, p = Un();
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
    pr("dfflow_" + e, h), t(h);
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
      pr("dfflow_" + e, f), t(f);
    });
  });
}
function Ch(e, t, n) {
  return pc(e, t, n || "1");
}
function pc(e, t, n) {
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
  var i = Un();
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
        }, m.src = f + "/api/qt/stock/kline/get?lmt=500&klt=" + t + "&fqt=" + n + "&end=20500101&secid=" + e + "&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57&ut=" + Ao + "&cb=" + r + "&_=" + Date.now(), Sr(m);
      }
      c();
    });
  });
}
function Kv(e) {
  var t = e === "100.N225" ? "^N225" : e === "100.KS11" ? "^KS11" : null;
  if (!t) return Promise.resolve(null);
  var n = Un();
  return fetch(n + "/yahoo/kline?symbol=" + encodeURIComponent(t) + "&range=1d&interval=1m", { cache: "no-cache" }).then(function(r) {
    return r.json();
  }).then(function(r) {
    return r && r.rows && r.rows.length >= 2 ? { rows: r.rows, preClose: r.preClose || 0 } : null;
  }).catch(function() {
    return null;
  });
}
function Mh(e) {
  var t = Un();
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
  var n = zl(e, !1), r = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), o = $r(e);
  if (o && (e === "N225" || e === "KS11") && (n = "gz" + e), l) {
    var i = gh[e];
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
    }) : fetch(wa + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.text();
    }).then(function(f) {
      return Ea(f), jo(e, t);
    }).catch(function() {
      return [];
    });
  }
  function a() {
    var f = e === "N225" || e === "KS11", h = f ? "100." + e : r ? "116." + e.split(".")[0] : (e.indexOf(".SH") > 0 ? "1." : "0.") + e.split(".")[0], g = o ? Ch(h, "101").then(function(m) {
      return m && m.length ? m : Mh(h);
    }) : pc(h, "101", "1");
    return f ? g.then(function(m) {
      var x = Un();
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
var Hf = {};
function _h(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = nu[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = Hf[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : jo(t._fc).then(function(i) {
        return i && i.length && (Hf[t._fc] = { ts: Date.now(), data: i }), i;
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
var xe = [], _o = "change_pct", Mn = !0, Rr = [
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
], An = {};
Rr.forEach(function(e) {
  An[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  An[e] = !1;
});
function Wv() {
  Mn = !Mn, document.getElementById("sortDirBtn").textContent = Mn ? "↓ 降序" : "↑ 升序", cn();
}
function hc() {
  var e = "";
  Rr.forEach(function(r) {
    var l = !!An[r.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + r.k + `')">` + r.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var n = Rr.filter(function(r) {
      return !!An[r.k];
    }).length;
    t.innerHTML = "显示列(" + n + "/" + Rr.length + ") ▾";
  }
}
function Vv(e) {
  An[e] = !An[e], hc(), cn();
}
function $v(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", Zi);
    }, 0) : document.removeEventListener("click", Zi);
  }
}
function Zi() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", Zi);
}
function Ih(e, t) {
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
function Ph(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function bh() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return xe.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var a = t[_o] || 0, s = n[_o] || 0;
    return Mn ? s - a : a - s;
  });
}
function Fh() {
  var e = ["140px", "120px"];
  return Rr.forEach(function(t) {
    An[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function cn() {
  Ho();
  var e = Fh(), t = bh(), n = Ie ? wr(Ie) : null;
  n && (t = t.filter(function(i) {
    return n.codes.indexOf(i._fc) >= 0;
  }));
  var r = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  r += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Rr.forEach(function(i) {
    if (An[i.k]) {
      if (i.k === "kthumb") {
        r += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var a = i.k === _o ? '<span class="smark">' + (Mn ? "▼" : "▲") + "</span>" : "";
      r += `<div class="col-cell header-cell" onclick="doSort('` + i.k + `')"` + (i.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + i.l + a + "</div>";
    }
  }), r += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var l = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), o = !1;
  t.forEach(function(i) {
    var a = i._fc, s = l.indexOf(a) >= 0;
    !o && !s && t.filter(function(u) {
      return l.indexOf(u._fc) >= 0;
    }).length > 0 && (r += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', o = !0), r += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', r += `<div class="col-name" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (i.name || i.symbol) + cc(a, ".52em") + '</div><div class="scode">' + a + "</div></div>", r += `<div class="col-spark" onclick="openSparkModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + i.symbol + '"></canvas></div>', Rr.forEach(function(u) {
      if (An[u.k]) {
        if (u.k === "kthumb") {
          r += `<div class="col-cell" onclick="openKlineModal('` + a + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + i.symbol + '"></canvas></div>';
          return;
        }
        var p = i[u.k], c = u.k === "change_5d", f = "col-cell " + (u.c || "") + " " + Ph(u.k, p) + (c ? " col-5d-btn" : "");
        r += '<div class="' + f + '"' + (c ? ` onclick="open5DayModal('` + a + "','" + (i.name || i.symbol) + `')"` : "") + ">" + Ih(p, u.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + a + `',event)" style="cursor:pointer;color:` + (s ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + a + "','" + Fn(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var a = document.getElementById("sp_" + i.symbol);
    a && Lh(i._fc, a);
  }), t.forEach(function(i) {
    var a = document.getElementById("kt_" + i.symbol);
    a && gc(i._fc, a);
  });
}
function Qv(e) {
  e !== "kthumb" && (_o === e ? Mn = !Mn : (_o = e, Mn = !0), document.getElementById("sortDirBtn").textContent = Mn ? "↓ 降序" : "↑ 升序", cn());
}
var bn = [], tu = {}, Ie = localStorage.getItem("wlCurrentGroup") || null;
wr(Ie) || (Ie = null);
function Yv() {
  return bn;
}
function Gv() {
}
function mc() {
  var e = {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function Ll(e) {
  return tu[e] || null;
}
function It(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Fn(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function wr(e) {
  if (e == null) return null;
  for (var t = 0; t < bn.length; t++)
    if (bn[t].name === e) return bn[t];
  return null;
}
function Ho() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = Hn(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (Ie === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    bn.forEach(function(l) {
      r += '<span class="group-chip' + (Ie === l.name ? " on" : "") + `" onclick="selectGroup('` + Fn(l.name) + `')">` + It(l.name) + " (" + n(l) + ")" + (Ie === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, vc();
  }
}
function vc() {
  var e = document.getElementById("tableWrap");
  if (e && Pe && !Ia()) {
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
function Nh(e) {
  Ie = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), Ho(), cn();
}
function Xv() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (wr(e)) {
      alert("分组「" + e + "」已存在"), Nh(e);
      return;
    }
    var t = Qr(["watchlistGroupCreate"]);
    if (!t) {
      alert(Nl);
      return;
    }
    Promise.resolve(t.call(hr.api, e)).then(function() {
      return Yr();
    }).catch(function(n) {
      alert("创建失败: " + (n && n.message || n));
    });
  }
}
function Jv() {
  if (!mc()) {
    alert(Nl);
    return;
  }
  if (Ie) {
    var e = Ie, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (wr(t)) {
        alert("已存在同名分组");
        return;
      }
      var n = Qr(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(n.call(hr.api, Ll(e), t)).then(function() {
        return Ie = t, localStorage.setItem("wlCurrentGroup", t), Yr();
      }).catch(function(r) {
        alert("重命名失败: " + (r && r.message || r));
      });
    }
  }
}
function Zv() {
  if (!mc()) {
    alert(Nl);
    return;
  }
  if (Ie && confirm("删除分组「" + Ie + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = Qr(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(hr.api, Ll(Ie))).then(function() {
      return Ie = null, localStorage.removeItem("wlCurrentGroup"), Yr();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function qv() {
  var e = wr(Ie);
  if (e) {
    var t = Hn(), n = {};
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
    }), o += "</div>", o += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : o += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', o += "</div>", l.innerHTML = o, Sr(l), l.onclick = function(i) {
      i.target === l && qi();
    };
  }
}
function qi() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function eg(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), zh();
}
function zh() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function tg() {
  var e = wr(Ie);
  if (!e) {
    qi();
    return;
  }
  var t = Qr(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(Nl);
    return;
  }
  var n = Ll(Ie), r = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && r.indexOf(l.value) < 0 && r.push(l.value);
  }), qi(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(hr.api, n, l) : t.call(hr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return Yr();
  });
}
Ho();
function Lh(e, t) {
  fc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && Rh(t, n.prices, n.last_close);
  }).catch(function() {
  });
}
function Rh(e, t, n) {
  for (var r = jn(e), l = r.ctx, o = r.w, i = r.h, a = 1 / 0, s = -1 / 0, u = 0; u < t.length; u++)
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
var nu = {}, lt = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, ii = {};
function ng(e) {
  lt.list.push(e), ru();
}
function ru() {
  for (; lt.active < lt.max && lt.list.length; ) {
    var e = Date.now();
    if (e < lt.pauseUntil) {
      setTimeout(ru, lt.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, lt.last + lt.gap - e), n = lt.list.shift();
    lt.active++, lt.last = e + t, setTimeout(function() {
      n(function(r) {
        lt.active--, r === !1 ? lt.fails++ : lt.fails = 0, lt.fails >= 3 && (lt.pauseUntil = Date.now() + 45e3, lt.fails = 0), ru();
      });
    }, t);
  }
}
function gc(e, t, n) {
  var r = nu[e];
  if (r && Date.now() - r.ts < 216e5) {
    lu(t, r.bars);
    return;
  }
  ii[e] || (ii[e] = 1, ng(function(l) {
    jo(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete ii[e];
      var a = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(a) || !i)) {
        var s = o.slice(-60);
        nu[e] = { ts: Date.now(), bars: s }, lu(a, s);
      }
    }).catch(function() {
      l(!1), delete ii[e];
      var o = n || 0;
      o < 3 && t && setTimeout(function() {
        gc(e, t, o + 1);
      }, [6e3, 18e3, 45e3][o]);
    });
  }));
}
function lu(e, t) {
  for (var n = jn(e), r = n.ctx, l = n.w, o = n.h, i = 1 / 0, a = -1 / 0, s = 0; s < t.length; s++)
    t[s].low < i && (i = t[s].low), t[s].high > a && (a = t[s].high);
  i === a && (i -= 0.01, a += 0.01);
  for (var u = l / t.length, p = Math.max(1, u * 0.55), s = 0; s < t.length; s++) {
    var c = t[s], f = c.close >= c.open, h = u * s + u / 2, g = o - 1 - (c.high - i) / (a - i) * (o - 2), m = o - 1 - (c.low - i) / (a - i) * (o - 2), x = o - 1 - (c.open - i) / (a - i) * (o - 2), v = o - 1 - (c.close - i) / (a - i) * (o - 2), d = f ? "#f04438" : "#12b76a";
    r.strokeStyle = d, r.lineWidth = 1, r.beginPath(), r.moveTo(h, g), r.lineTo(h, m), r.stroke(), r.fillStyle = d, r.fillRect(h - p / 2, Math.min(x, v), p, Math.max(1, Math.abs(v - x)));
  }
}
var jt = [], Ht = [], dt = [], yc = [], he = [], Hr = 0, Yn = 0, Re = "", Dt = null, We = -1, pe = [], yt = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function Nn(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function rg(e) {
  yt[e] = !yt[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = yt[e] ? "1" : "0.35", t.style.textDecoration = yt[e] ? "none" : "line-through"), fn(jt, Ht, We);
}
function _l(e) {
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
    u && (u.textContent = Nn(s), u.style.color = s >= 0 ? "#f04438" : "#12b76a");
  }
  i("val_main", t.main), i("val_super", t.super), i("val_large", t.large), i("val_mid", t.mid), i("val_small", t.small);
}
function ea(e, t) {
  if (!e) return -1;
  var n = e.replace(":", "");
  if (n.length < 4) return -1;
  var r = parseInt(n.substring(0, 2), 10) * 60 + parseInt(n.substring(2, 4), 10);
  return t === "hk" ? r <= 720 ? Math.max(0, Math.min(150, r - 570)) : Math.max(150, Math.min(330, 150 + (r - 780))) : t === "us" ? Math.max(0, Math.min(390, r - 570)) : t === "global" ? Math.max(0, Math.min(390, r - 480)) : r <= 690 ? Math.max(0, Math.min(120, r - 570)) : Math.max(120, Math.min(240, 120 + (r - 780)));
}
function ta(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.style.display === "none") {
    Dt && (clearInterval(Dt), Dt = null);
    return;
  }
  if (!Ia()) {
    if (!e && !zt(Re)) {
      Dt && (clearInterval(Dt), Dt = null);
      var n = document.getElementById("sparkModalUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    for (var r = null, l = 0; l < xe.length; l++)
      if (xe[l]._fc === Re) {
        r = xe[l];
        break;
      }
    fc(Re, 0).then(function(o) {
      if (o.prices && o.prices.length > 0) {
        jt = o.prices, Ht = o.amounts || [], dt = o.cumVols || [], yc = o.rawTimes || [], Yn = o.turnover_pct > 0 ? o.turnover_pct : r ? r.turnover_pct : 0, o.last_close > 0 && (Hr = o.last_close), fn(o.prices, Ht, We);
        var i = document.getElementById("sparkModalUpdateTime");
        i && (i.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(Re) ? "" : "（已停止刷新）"));
      }
    }).catch(function() {
    }), yr(Re) || dc(Re, function(o) {
      o && o.length > 0 ? (pe = o, _l(We)) : kt = kt || "东财数据不可用", fn(jt, Ht, We);
    });
  }
}
function lg() {
  kt = "", pe = [];
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), fn(jt, Ht, We), se[Re] && (se[Re].fundFlow = null, se[Re].flowTs = 0), yr(Re) || dc(Re, function(t) {
    t && t.length > 0 && (pe = t, _l(We)), fn(jt, Ht, We);
  });
}
var ou = 400;
function kr(e) {
  e && (e.style.zIndex = ++ou, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++ou;
  })));
}
function Ta(e, t, n) {
  o0();
  var r = document.getElementById("etfHoldPop") ? { code: Po, name: $h, lastClose: Hr } : null;
  Re = e, Hr = n || 0, We = -1, jt = [], Ht = [], dt = [], yc = [], he = [], pe = [], r && Qh(r), _a();
  var l = yr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:#fff;font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, Sr(o), o.onclick = function(f) {
      f.target === o && Dh();
    };
    var i = document.getElementById("sparkModalCanvas");
    i.addEventListener("mousemove", function(f) {
      Bh(f, i);
    }), i.addEventListener("mouseleave", function() {
      We = -1, document.getElementById("sparkTooltip").style.display = "none", _l(-1), fn(jt, Ht, -1);
    });
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var a = document.getElementById("sparkModalName");
  uc(e) ? (a.style.cursor = "pointer", a.title = "点击查看成分股") : (a.style.cursor = "", a.title = "");
  var s = document.getElementById("sparkFlowLegends");
  s && (s.style.display = l ? "none" : "flex");
  var u = document.getElementById("sparkModalTurnoverBox");
  u && (u.style.display = $r(e) ? "none" : "inline"), o.style.display = "flex", kr(o);
  var p = document.getElementById("sparkModalCanvas"), c = jn(p);
  c.ctx.fillStyle = xr(p), c.ctx.fillRect(0, 0, c.w, c.h), ta(!0), Dt && (clearInterval(Dt), Dt = null), zt(Re) && (Dt = setInterval(function() {
    ta(!1);
  }, 3e3));
}
function Dh() {
  Dt && (clearInterval(Dt), Dt = null), We = -1, _a();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none"), document.getElementById("sparkModal").style.display = "none";
  var t = document.getElementById("sparkUnderlay");
  if (t) {
    kc();
    var n = na;
    na = null, n && (Ta(n.code, n.name, n.lastClose), Sc(n.code, n.name));
  }
}
function Bh(e, t) {
  var n = document.getElementById("sparkTooltip");
  if (!he.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    We !== -1 && (We = -1, n.style.display = "none", _l(-1), fn(jt, Ht, -1));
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
  var x = h.rawTime ? h.rawTime.length >= 4 ? h.rawTime.substring(0, 2) + ":" + h.rawTime.substring(2, 4) : h.rawTime : "", v = h.v, d = Hr > 0 ? Hr : jt[0], y = d > 0 ? (v - d) / d * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = x, document.getElementById("sparkTooltipPrice").textContent = v.toFixed(2);
  var w = document.getElementById("sparkTooltipPct");
  w.textContent = (y >= 0 ? "+" : "") + y.toFixed(2) + "%", w.style.color = y >= 0 ? "#f04438" : "#12b76a";
  var C = document.getElementById("sparkTooltipExtraRow"), S = document.getElementById("sparkTooltipTurnover"), T = document.getElementById("sparkTooltipAmt"), M = S ? S.parentElement : null, F = T ? T.parentElement : null;
  function I(_) {
    return _ >= 1e8 ? (_ / 1e8).toFixed(2) + "亿" : (_ / 1e4).toFixed(0) + "万";
  }
  var k = $r(Re), P = "";
  if (!k)
    M && (M.style.display = "block"), S && (S.textContent = h.toPct ? h.toPct.toFixed(2) + "%" : "0.00%"), h.amt && (P = "成交额: " + I(h.amt));
  else if (M && (M.style.display = "none"), h.amt)
    P = "成交额: " + I(h.amt);
  else if (We >= 0 && dt.length > We) {
    var b = dt[We] - (We ? dt[We - 1] : 0);
    b > 0 && (P = "成交量: " + (b >= 1e8 ? (b / 1e8).toFixed(2) + "亿" : b >= 1e4 ? (b / 1e4).toFixed(1) + "万" : String(b)));
  }
  C && (C.style.display = !k || P ? "block" : "none"), F && (F.style.display = P ? "block" : "none", T && (T.textContent = P));
  var ue = document.getElementById("sparkTooltipFlowBox");
  if (!yr(Re) && pe && pe.length > 0) {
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
      let _ = function(B, D) {
        var K = document.getElementById(B);
        K && (K.textContent = Nn(D), K.style.color = D >= 0 ? "#f04438" : "#12b76a");
      };
      _("sparkTipMain", H.main), _("sparkTipSuper", H.super), _("sparkTipLarge", H.large), _("sparkTipMid", H.mid), _("sparkTipSmall", H.small);
    }
  } else
    ue && (ue.style.display = "none");
  s !== f && (_l(s), fn(jt, Ht, s));
}
function fn(e, t, n) {
  jt = e, Ht = t || [];
  var r = document.getElementById("sparkModalCanvas");
  if (!r) return;
  var l = document.getElementById("sparkFlowRetry");
  l && (l.style.display = "none");
  var o = jn(r), i = o.ctx, a = o.w, s = o.h;
  if (i.fillStyle = xr(r), i.fillRect(0, 0, a, s), !e || e.length < 1) return;
  var u = Hr > 0 ? Hr : e[0], p = 58, c = 65, f = 25, h = 35, g = a - p - c, m = s - f - h, x = yr(Re), v = Re.indexOf(".HK") >= 0, d = /\.US$/.test(Re), y = Re === "N225" || Re === "KS11", w = y || d ? 390 : v ? 330 : 240;
  y && (x = !0);
  var C = (!dt.length || !dt.some(function(ie) {
    return ie > 0;
  })) && (!t.length || !t.some(function(ie) {
    return ie > 0;
  })), S, T, M, F, I;
  x && C ? (T = 0, F = 0, M = 0, I = 0, S = m) : C ? (T = m * 0.78, M = 0, I = 0, S = m - T - 8, F = f + S + 8) : x ? (T = 0, F = 0, S = m * 0.72, M = m * 0.28, I = f + S + 4) : (S = m * 0.54, T = m * 0.24, F = f + S + 8, M = m * 0.22 - 14, I = F + T + 6);
  for (var k = 0, P = 0, b = 0; b < e.length; b++) {
    var ue = e[b] - u;
    ue > k && (k = ue), ue < P && (P = ue);
  }
  var H = Math.max(k, -P) * 1.15;
  H < 1e-3 && (H = u * 5e-3 || 0.01);
  var N = u - H, te = u + H, z = f + S - (u - N) / (te - N) * S, _ = dt.length > 0 ? dt[dt.length - 1] : 0, B = Yn > 0 ? Yn : 0.01, D = document.getElementById("sparkModalTurnoverVal");
  D && (D.textContent = Yn ? Yn.toFixed(2) + "%" : "0.00%");
  var K = document.getElementById("sparkModalPriceInfo");
  if (K && e.length > 0) {
    var fe = e[e.length - 1], Q = fe - u, Y = u > 0 ? Q / u * 100 : 0;
    K.innerHTML = '<span style="color:' + (Q >= 0 ? "#f04438" : "#12b76a") + '">' + fe.toFixed(2) + " (" + (Q >= 0 ? "+" : "") + Y.toFixed(2) + "%)</span>";
  }
  he = [];
  for (var ne = d ? "us" : y ? "global" : v ? "hk" : "cn", b = 0; b < e.length; b++) {
    var V = yc[b], ae = ea(V, ne);
    ae < 0 && (ae = e.length > 1 ? Math.round(b / (e.length - 1) * w) : b);
    var Fe = _ > 0 && Yn > 0 ? dt[b] / _ * Yn : 0, Te = p + ae / w * g, ve = f + S - (e[b] - N) / (te - N) * S, q = f + S - Fe / B * S * 0.85;
    he.push({ x: Te, y: ve, yTo: q, v: e[b], toPct: Fe, amt: t[b], rawTime: V, mIdx: ae });
  }
  i.strokeStyle = "rgba(255,255,255,.08)", i.lineWidth = 1;
  for (var U = 0; U < 5; U++) {
    var J = f + U * S / 4;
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
  if (ee > f + S - 10 && (ee = f + S - 10), ee < f + 12 && (ee = f + 12), he.length > 1 && Yn > 0 && !$r(Re)) {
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
      let ie = function(le, Qe, Wn, Rl) {
        i.strokeStyle = Qe, i.lineWidth = Wn, Rl ? i.setLineDash([5, 3]) : i.setLineDash([]), i.beginPath();
        for (var Er = !1, dn = 0; dn < pe.length; dn++) {
          var Tr = pe[dn];
          if (!(Tr.mIdx < 0)) {
            var Dl = p + Tr.mIdx / w * g, Ye = $e(Tr[le]);
            Er ? i.lineTo(Dl, Ye) : (i.moveTo(Dl, Ye), Er = !0);
          }
        }
        i.stroke(), i.setLineDash([]);
      };
      for (var Ke = 0, $ = 0; $ < pe.length; $++) {
        var ke = pe[$];
        yt.main && Math.abs(ke.main) > Ke && (Ke = Math.abs(ke.main)), yt.super && Math.abs(ke.super) > Ke && (Ke = Math.abs(ke.super)), yt.large && Math.abs(ke.large) > Ke && (Ke = Math.abs(ke.large)), yt.mid && Math.abs(ke.mid) > Ke && (Ke = Math.abs(ke.mid)), yt.small && Math.abs(ke.small) > Ke && (Ke = Math.abs(ke.small));
      }
      Ke < 1e4 && (Ke = 1e4), je = Ke * 1.15, yt.small && ie("small", "#12b76a", 1.2, !1), yt.mid && ie("mid", "#38bdf8", 1.2, !1), yt.large && ie("large", "#f97316", 1.6, !1), yt.super && ie("super", "#f04438", 1.8, !1), yt.main && ie("main", "#facc15", 2.8, !0), i.textAlign = "right", i.font = "10px sans-serif", i.fillStyle = "#f04438", i.fillText("+" + Nn(je).replace("+", ""), p - 2, F + 10), i.fillStyle = "#ffffff", i.fillText("0轴", p - 2, Oe + 3), i.fillStyle = "#12b76a", i.fillText("-" + Nn(je).replace("+", ""), p - 2, F + T - 2), i.textAlign = "left", i.fillStyle = "#f04438", i.fillText("净流入", a - c + 4, F + 10), i.fillStyle = "#8b93a3", i.fillText("0.00", a - c + 4, Oe + 3), i.fillStyle = "#12b76a", i.fillText("净流出", a - c + 4, F + T - 2);
    } else {
      var l = document.getElementById("sparkFlowRetry");
      l && (l.style.display = kt ? "block" : "none");
      var st = document.getElementById("sparkFlowErrText");
      st && kt && (st.textContent = "资金流拉取失败: " + kt), i.fillStyle = kt ? "#f04438" : "#8b93a3", i.font = "11px sans-serif", i.textAlign = "center", i.fillText(kt ? "资金流拉取失败" : "正在拉取主力资金流向数据...", p + g / 2, F + T / 2 + 4);
    }
  if (M > 0) {
    for (var He = 0, rt = null, b = 0; b < t.length; b++)
      t[b] > He && (He = t[b]);
    if (!(He > 0) && dt.length) {
      rt = new Array(dt.length);
      for (var b = 0; b < dt.length; b++)
        rt[b] = dt[b] - (b ? dt[b - 1] : 0), rt[b] > He && (He = rt[b]);
    }
    if (He > 0) {
      let ie = function(le) {
        return le >= 1e8 ? (le / 1e8).toFixed(1) + "亿" : le >= 1e4 ? (le / 1e4).toFixed(0) + "万" : String(Math.round(le));
      };
      for (var Ce = Math.max(1, g / w * 0.75), b = 0; b < he.length; b++) {
        var Lt = he[b], Ct = rt ? rt[b] : Lt.amt, Ze = Ct / He * M * 0.88, vt = b === 0 ? u : e[b - 1];
        i.fillStyle = Lt.v >= vt ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", i.fillRect(Lt.x - Ce / 2, I + M - Ze, Ce, Ze);
      }
      i.strokeStyle = "rgba(255,255,255,.15)", i.lineWidth = 1, i.beginPath(), i.moveTo(p, I - 3), i.lineTo(a - c, I - 3), i.stroke(), i.fillStyle = "#8b93a3", i.font = "9px sans-serif", i.textAlign = "right";
      for (var de = [[1, ie(He)], [0.5, ie(He / 2)], [0, "0"]], gt = 0; gt < de.length; gt++) {
        var Vt = I + M - de[gt][0] * M * 0.88;
        i.fillText(de[gt][1], p - 2, Vt + 3);
      }
      i.textAlign = "left";
    }
  }
  i.textAlign = "right", i.fillStyle = "#d1d5db", i.font = "11px sans-serif";
  for (var U = 0; U < 5; U++) {
    var oe = te - U * (te - N) / 4, J = f + U * S / 4;
    Math.abs(J - ee) < 16 || i.fillText(oe.toFixed(2), p - 2, J + 4);
  }
  i.textAlign = "left";
  for (var Se = u > 0 ? (te - u) / u * 100 : 0, ut = u > 0 ? (N - u) / u * 100 : 0, U = 0; U < 5; U++) {
    var Mt = Se - U * (Se - ut) / 4, J = f + U * S / 4;
    Math.abs(J - ee) < 18 || (i.fillStyle = Mt >= 0 ? "#f04438" : "#12b76a", i.fillText((Mt >= 0 ? "+" : "") + Mt.toFixed(2) + "%", a - c + 4, J + 4));
  }
  i.fillStyle = "#ffffff", i.font = "10px sans-serif", i.textAlign = "right", i.fillText("昨收", p - 2, ee - 8), i.fillText(u.toFixed(2), p - 2, ee + 4), i.textAlign = "left", i.fillText("0.00%", a - c + 4, ee + 3);
  var en = M > 0 ? I + M : T > 0 ? F + T : f + S;
  i.fillStyle = "#d1d5db", i.font = "10px sans-serif", i.textAlign = "center";
  var Kn = d ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : y ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : v ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (Kn.forEach(function(ie) {
    var le = p + ie.m / w * g;
    i.strokeStyle = "rgba(255,255,255,.15)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(le, f), i.lineTo(le, en), i.stroke(), i.setLineDash([]), i.fillText(ie.l, le, s - h + 14);
  }), n !== void 0 && n >= 0 && n < he.length) {
    var E = he[n];
    if (i.strokeStyle = "rgba(255,255,255,0.7)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(E.x, f), i.lineTo(E.x, en), i.stroke(), i.beginPath(), i.moveTo(p, E.y), i.lineTo(a - c, E.y), i.stroke(), i.setLineDash([]), i.fillStyle = E.v >= u ? "#f04438" : "#12b76a", i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, E.y, 4, 0, Math.PI * 2), i.stroke(), !x && T > 0 && pe && pe.length > 0) {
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
      if (A && yt.main) {
        var ze = $e(A.main);
        i.fillStyle = "#facc15", i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(E.x, ze, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var on = "", Io = null, Xe = [], _n = -1, Bt = null, mn = 0, Jn = 0, Vl = !1, Uf = 0, Kf = 0, Ge = [];
function og() {
  Lr = !Lr, localStorage.setItem("show5dVolume", Lr ? "true" : "false"), xc(), yn(_n);
}
function xc() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = Lr ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = Lr ? "#eab308" : "#8b93a3", e.style.borderColor = Lr ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function iu(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.style.display === "none") {
    Bt && (clearInterval(Bt), Bt = null);
    return;
  }
  if (!e && !zt(on)) {
    Bt && (clearInterval(Bt), Bt = null);
    var n = document.getElementById("modal5dUpdateTime");
    n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
    return;
  }
  wh(on, function(r) {
    var l = document.getElementById("modal5dCanvas"), o = jn(l);
    if (!r || !r.trends || !r.trends.length) {
      Io || (o.ctx.fillStyle = xr(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#f04438", o.ctx.textAlign = "center", o.ctx.fillText("未能获取到5日分时数据", o.w / 2, o.h / 2));
      return;
    }
    Io = r, Ah(r), yn(-1);
    var i = document.getElementById("modal5dUpdateTime");
    i && (i.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (zt(on) ? "" : "（已停止刷新）"));
  });
}
function ig(e, t) {
  on = e, _n = -1, Io = null, Xe = [], Jn = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, Sr(n), n.onclick = function(i) {
      i.target === n && Oh();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      Ei(i, r);
    }), r.addEventListener("mouseleave", function() {
      _n = -1, document.getElementById("modal5dTooltip").style.display = "none", Io && yn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Xe || !Xe.length)) {
        var a = r.getBoundingClientRect(), s = i.clientX - a.left, u = 58, p = 65, c = a.width - u - p, f = Math.max(0, Math.min(1, (s - u) / c)), h = Xe.length, g = h - Jn, m = Math.max(0, g - mn), x = m + f * Math.max(0, g - m - 1), v = i.deltaY > 0 ? 1 : -1, d = Math.ceil(mn * 0.15) || 20, y = Math.max(40, Math.min(h, mn + v * d)), w = x - f * Math.max(0, y - 1), C = w + y;
        w < 0 && (w = 0, C = y), C > h && (C = h, w = Math.max(0, h - y)), mn = y, Jn = Math.max(0, Math.round(h - C)), yn(-1), Ei(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Xe || !Xe.length) && (Vl = !1, mn = Xe.length, Jn = 0, _n = -1, document.getElementById("modal5dTooltip").style.display = "none", yn(-1), Ei(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && (Vl = !0, r.style.cursor = "grabbing", Uf = i.clientX, Kf = Jn);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!Vl || !Xe || !Xe.length)) {
        var a = r.getBoundingClientRect(), s = a.width - 58 - 65, u = s / mn, p = Math.round((i.clientX - Uf) / u);
        Jn = Math.max(0, Math.min(Xe.length - mn, Kf + p)), yn(-1);
      }
    }), window.addEventListener("mouseup", function() {
      Vl && (Vl = !1, r.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, xc(), n.style.display = "flex", kr(n);
  var l = document.getElementById("modal5dCanvas"), o = jn(l);
  o.ctx.fillStyle = xr(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#8b93a3", o.ctx.font = "14px sans-serif", o.ctx.textAlign = "center", o.ctx.fillText("正在拉取 5 日分时数据...", o.w / 2, o.h / 2), iu(!0), Bt && (clearInterval(Bt), Bt = null), zt(on) && (Bt = setInterval(function() {
    iu(!1);
  }, 15e3));
}
function Ah(e) {
  var t = e.trends || [];
  if (t.length) {
    var n = {}, r = [];
    t.forEach(function(m) {
      var x = m.split(",")[0], v = x.split(" ")[0];
      n[v] || (n[v] = [], r.push(v)), n[v].push(m);
    });
    for (var l = t[t.length - 1].split(","), o = parseFloat(l[2]), i = t[0].split(","), a = parseFloat(i[1]) || parseFloat(i[2]), s = null, u = 0; u < xe.length; u++)
      if (xe[u]._fc === on) {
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
    Xe = [], t.forEach(function(m) {
      var x = m.split(","), v = x[0].trim(), d = v.split(" "), y = d[0], w = d[1] || "", C = parseFloat(x[1]) || parseFloat(x[2]), S = parseFloat(x[2]), T = parseFloat(x[7]), M = parseFloat(x[5]), F = parseFloat(x[6]) || 0, I = c[y] || S, k = I > 0 ? (S - I) / I * 100 : 0, P = ka(F);
      Xe.push({
        dt: v,
        datePart: y,
        timePart: w,
        open: C,
        price: S,
        avg: isNaN(T) ? S : T,
        vol: M,
        amt: F,
        amtStr: P,
        dayPct: k
      });
    }), mn = Xe.length, Jn = 0;
  }
}
function Oh() {
  Bt && (clearInterval(Bt), Bt = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), _n = -1;
}
function Ei(e, t) {
  var n = document.getElementById("modal5dTooltip");
  if (!Ge.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, a = 65;
  if (l < i || l > r.width - a) {
    _n !== -1 && (_n = -1, n.style.display = "none", yn(-1));
    return;
  }
  for (var s = 0, u = 1 / 0, p = 0; p < Ge.length; p++) {
    var c = Math.abs(Ge[p].x - l);
    c < u && (u = c, s = p);
  }
  var f = _n;
  _n = s;
  var h = Ge[s];
  n.style.display = "block";
  var g = h.x + 15;
  g > r.width - 210 && (g = h.x - 210);
  var m = o - 65;
  m < 10 && (m = 10), n.style.left = g + "px", n.style.top = m + "px";
  var x = h.datePart ? h.datePart.substring(5) : "", v = (x ? x + " " : "") + h.timePart;
  document.getElementById("modal5dTipTime").textContent = v, document.getElementById("modal5dTipPrice").textContent = h.price.toFixed(2);
  var d = document.getElementById("modal5dTipDayPct");
  d.textContent = (h.dayPct >= 0 ? "+" : "") + h.dayPct.toFixed(2) + "%", d.style.color = h.dayPct >= 0 ? "#f04438" : "#12b76a", s !== f && (document.getElementById("modal5dTipAvg").textContent = h.avg > 0 ? h.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = h.amtStr, yn(s));
}
function yn(e) {
  var t = document.getElementById("modal5dCanvas");
  if (!(!t || !Xe || !Xe.length)) {
    var n = jn(t), r = n.ctx, l = n.w, o = n.h;
    r.fillStyle = xr(t), r.fillRect(0, 0, l, o);
    var i = Xe.length, a = i - Jn, s = Math.max(0, a - mn), u = Xe.slice(s, a);
    if (u.length) {
      for (var p = Xe[i - 1].price, c = null, f = 0; f < xe.length; f++)
        if (xe[f]._fc === on) {
          c = xe[f];
          break;
        }
      var h = Xe[0], g = h && h.open ? h.open : h ? h.price : 0, m = 0, x = g;
      c && typeof c.change_5d == "number" && c.change_5d !== 0 ? (m = c.change_5d, x = +(p / (1 + m / 100)).toFixed(2)) : g > 0 && (m = +((p - g) / g * 100).toFixed(2), x = g);
      var v = m >= 0 ? "#f04438" : "#12b76a", d = document.getElementById("modal5dPriceInfo");
      d && (d.innerHTML = '最新价：<b style="color:' + v + ';font-size:1.05em">' + p.toFixed(2) + "</b>");
      var y = document.getElementById("modal5dChange5d");
      y && (y.style.background = m >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", y.style.border = "1px solid " + (m >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), y.style.color = v, y.textContent = "5日涨跌幅：" + (m >= 0 ? "+" : "") + m.toFixed(2) + "%");
      var w = 58, C = 65, S = 30, T = 35, M = l - w - C, F = o - S - T, I = Lr, k, P, b;
      I ? (k = F * 0.72, P = F * 0.28, b = S + k + 4) : (k = F, P = 0, b = S + k);
      for (var ue = 0, H = 0, N = 0; N < u.length; N++) {
        var te = u[N].price - x;
        te > ue && (ue = te), te < H && (H = te);
      }
      var z = Math.max(ue, -H) * 1.12;
      z < 1e-3 && (z = x * 0.01);
      var _ = x - z, B = x + z, D = S + k - (x - _) / (B - _) * k;
      Ge = [];
      for (var K = u.length, N = 0; N < K; N++) {
        var fe = w + N / Math.max(1, K - 1) * M, Q = S + k - (u[N].price - _) / (B - _) * k, Y = S + k - (u[N].avg - _) / (B - _) * k, ne = Object.assign({}, u[N]);
        ne.x = fe, ne.y = Q, ne.yAvg = Y, Ge.push(ne);
      }
      r.strokeStyle = "rgba(255,255,255,.08)", r.lineWidth = 1;
      for (var V = 0; V < 5; V++) {
        var ae = S + V * k / 4;
        r.beginPath(), r.moveTo(w, ae), r.lineTo(l - C, ae), r.stroke();
      }
      for (var Fe = [], Te = [], ve = "", N = 0; N < Ge.length; N++) {
        var q = Ge[N];
        ve && q.datePart !== ve && (Te.length && Fe.push(Te), Te = []), Te.push(q), ve = q.datePart;
      }
      if (Te.length && Fe.push(Te), Ge.length > 0) {
        var U = S + k;
        r.fillStyle = m >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", Fe.forEach(function(oe) {
          if (oe.length) {
            r.beginPath(), r.moveTo(oe[0].x, U), r.lineTo(oe[0].x, oe[0].y);
            for (var Se = 1; Se < oe.length; Se++)
              r.lineTo(oe[Se].x, oe[Se].y);
            r.lineTo(oe[oe.length - 1].x, U), r.closePath(), r.fill();
          }
        });
      }
      for (var J = [], ge = { dateStr: u[0].datePart, startX: Ge[0].x, endX: Ge[0].x }, N = 1; N < K; N++) {
        var we = u[N - 1].datePart, Ne = u[N].datePart;
        if (Ne !== we) {
          ge.endX = Ge[N - 1].x, J.push(ge);
          var $ = Ge[N].x;
          r.strokeStyle = "rgba(234,179,8,0.45)", r.lineWidth = 1, r.setLineDash([4, 4]), r.beginPath(), r.moveTo($, S), r.lineTo($, S + k + P), r.stroke(), r.setLineDash([]), ge = { dateStr: Ne, startX: $, endX: $ };
        } else
          ge.endX = Ge[N].x;
      }
      J.push(ge), r.font = "11px sans-serif", r.textAlign = "center", r.fillStyle = "#eab308", J.forEach(function(oe) {
        var Se = (oe.startX + oe.endX) / 2, ut = oe.dateStr ? oe.dateStr.substring(5) : "";
        r.fillText(ut, Se, S - 8);
      }), r.strokeStyle = "rgba(255,255,255,.35)", r.setLineDash([4, 4]), r.beginPath(), r.moveTo(w, D), r.lineTo(l - C, D), r.stroke(), r.setLineDash([]);
      var ee = D;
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
        for (var Ae = 0, N = 0; N < K; N++)
          u[N].amt > Ae && (Ae = u[N].amt);
        if (Ae > 0)
          for (var Oe = Math.max(1, M / K * 0.9), N = 0; N < K; N++) {
            var q = Ge[N], je = q.amt / Ae * P * 0.88, $e = N === 0 ? x : u[N - 1].price;
            r.fillStyle = q.price >= $e ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", r.fillRect(q.x - Oe / 2, b + P - je, Oe, je);
          }
      }
      r.textAlign = "right", r.fillStyle = "#d1d5db", r.font = "11px sans-serif";
      for (var V = 0; V < 5; V++) {
        var Ke = B - V * (B - _) / 4, ae = S + V * k / 4;
        Math.abs(ae - ee) < 14 || r.fillText(Ke.toFixed(2), w - 4, ae + 4);
      }
      r.textAlign = "left";
      for (var ke = x > 0 ? (B - x) / x * 100 : 0, st = x > 0 ? (_ - x) / x * 100 : 0, V = 0; V < 5; V++) {
        var He = ke - V * (ke - st) / 4, ae = S + V * k / 4;
        Math.abs(ae - ee) < 14 || (r.fillStyle = He >= 0 ? "#f04438" : "#12b76a", r.fillText((He >= 0 ? "+" : "") + He.toFixed(2) + "%", l - C + 4, ae + 4));
      }
      r.fillStyle = "#ffffff", r.font = "10px sans-serif", r.textAlign = "right", r.fillText("5日基准", w - 4, ee - 2), r.fillText(x.toFixed(2), w - 4, ee + 10), r.textAlign = "left", r.fillText("0.00%", l - C + 4, ee + 3);
      var rt = on.indexOf(".HK") >= 0, Ce = S + k + P;
      r.fillStyle = "#8b93a3", r.font = "10px sans-serif";
      var Lt = mn < Xe.length * 0.75;
      if (!Lt)
        J.forEach(function(oe) {
          var Se = oe.endX - oe.startX;
          if (!(Se < 35)) {
            var ut = "09:30", Mt = rt ? "12:00/13:00" : "11:30/13:00", en = rt ? "16:00" : "15:00";
            on === "N225" ? (ut = "08:00", Mt = "10:30/11:30", en = "14:30") : on === "KS11" ? (ut = "08:00", Mt = "11:15", en = "14:30") : /\.US$/.test(on) && (ut = "09:30", Mt = "12:30", en = "16:00"), r.textAlign = "left", r.fillText(ut, oe.startX + 2, Ce + 16), r.textAlign = "center", r.fillText(Mt, (oe.startX + oe.endX) / 2, Ce + 16), r.textAlign = "right", r.fillText(en, oe.endX - 2, Ce + 16);
          }
        });
      else
        for (var Ct = 5, Ze = 0; Ze < Ct; Ze++) {
          var vt = Math.round(Ze / (Ct - 1) * (Ge.length - 1)), de = Ge[vt];
          if (de) {
            var gt = de.timePart || "";
            (Ze === 0 || Ze === Ct - 1 || vt > 0 && de.datePart !== Ge[vt - 1].datePart) && (gt = (de.datePart ? de.datePart.substring(5) + " " : "") + gt), r.textAlign = Ze === 0 ? "left" : Ze === Ct - 1 ? "right" : "center";
            var Vt = Ze === 0 ? de.x + 2 : Ze === Ct - 1 ? de.x - 2 : de.x;
            r.fillText(gt, Vt, Ce + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ge.length) {
        var q = Ge[e];
        r.strokeStyle = "rgba(255,255,255,0.6)", r.lineWidth = 1, r.setLineDash([3, 3]), r.beginPath(), r.moveTo(q.x, S), r.lineTo(q.x, Ce), r.stroke(), r.beginPath(), r.moveTo(w, q.y), r.lineTo(l - C, q.y), r.stroke(), r.setLineDash([]), r.fillStyle = "#8b93a3", r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.fill(), r.strokeStyle = "#fff", r.lineWidth = 1.5, r.beginPath(), r.arc(q.x, q.y, 4, 0, Math.PI * 2), r.stroke();
      }
    }
  }
}
var Z = [], Il = "", xt = 999, En = 0, In = 0, nr = 0, Qn = !1, Wf = 0, Vf = 0, $t = !1, ht = -1;
function Ti(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function jh(e, t, n, r) {
  if (o0(), Il = e, xt = 999, En = 0, Qn = !1, $t = !1, ht = -1, bg(e), In = n || 0, nr = r || 0, !In || !nr) {
    for (var l = 0; l < xe.length; l++)
      if (xe[l]._fc === e) {
        In || (In = xe[l].float_mcap_yi || 0), nr || (nr = xe[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, Sr(o), o.onclick = function(u) {
      u.target === o && Hh();
    };
    var i = document.getElementById("klineConcepts");
    i.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var a = document.getElementById("klineModalCanvas");
    a.addEventListener("mousemove", function(u) {
      Qn || su(u, a);
    }), a.addEventListener("mouseleave", function() {
      Qn || (ht = -1, document.getElementById("klineTooltip").style.display = "none", Xt(Z, -1));
    }), a.addEventListener("wheel", function(u) {
      if (u.preventDefault(), !(!Z || !Z.length)) {
        var p = xt, c = ht, f = c >= 0 && c < p ? (c + 0.5) / p : 1, h = Math.ceil(p * 0.12) || 3;
        if (xt = Math.max(15, Math.min(Z.length, p + (u.deltaY > 0 ? 1 : -1) * h)), xt !== p) {
          if (f < 1) {
            var g = Z.length - En - p + c;
            En = Math.round(Math.max(0, Math.min(Z.length - xt, Z.length - g - (1 - f) * xt - 0.5)));
          }
          Ti(xt), Qn ? Xt(Z, -1) : (ht = -1, su(u, a));
        }
      }
    }, { passive: !1 }), a.addEventListener("dblclick", function(u) {
      u.preventDefault(), !(!Z || !Z.length) && (En = 0, xt = 999, ht = -1, Ti(999), Xt(Z, -1));
    }), a.addEventListener("mousedown", function(u) {
      u.button !== 0 || !Z || !Z.length || (u.preventDefault(), Qn = !0, a.style.cursor = "grabbing", ht = -1, Wf = u.clientX, Vf = En, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(u) {
      if (!(!Qn || !Z || !Z.length)) {
        var p = a.getBoundingClientRect(), c = Ec(p.width), f = c / xt, h = Math.round((u.clientX - Wf) / f);
        En = Math.max(0, Math.min(Z.length - xt, Vf + h)), Xt(Z, -1);
      }
    }), window.addEventListener("mouseup", function() {
      Qn && (Qn = !1, a.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var s = document.getElementById("klineFlowHeader");
  s && (s.style.display = "none"), o.style.display = "flex", kr(o), Ti(999), Uh(), Ca(e);
}
function Ca(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = xr(t), n.fillRect(0, 0, t.width, t.height);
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
    Z = r, ht = -1, xt >= 999 && (xt = Z.length), Xh(e, In), Xt(Z, -1), Eh(e, function(a) {
      if (a && Object.keys(a).length > 0) {
        var s = !1;
        Z.forEach(function(u) {
          var p = u.date.trim(), c = a[p] || a[p.replace(/-/g, "")];
          c ? (u.mainFlow = c.main, u.superFlow = c.super, u.largeFlow = c.large, s = !0) : u.mainFlow = null;
        }), $t = s, Xt(Z, ht >= 0 ? ht : -1);
      }
    });
  });
}
function Hh() {
  document.getElementById("klineModal").style.display = "none", l0();
}
function Uh(e) {
  var t = document.getElementById("klineIndustry"), n = document.getElementById("klineConcepts");
  t && (t.textContent = ""), n && (n.textContent = "");
}
function ag(e) {
}
function sg() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", kr(e);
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
function ug() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function cg() {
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
function fg() {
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
function Kh() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return Pe.style.zoom ? (Pe.style.zoom = "", !0) : !1;
    var e = Pe && Pe.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, n = String(t);
    return Pe.style.zoom !== n ? (Pe.style.zoom = n, !0) : !1;
  } catch {
    return !1;
  }
}
function dg(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), Kh() && cn();
}
var Wh = "themeMode";
function Uo() {
  return localStorage.getItem(Wh) || "dark";
}
function wc() {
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
function Ma() {
  Pe && Pe.classList.toggle("theme-light", wc() === "light"), Pg();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[Uo()]);
}
function Vh(e) {
  localStorage.setItem(Wh, e), Ma();
}
function pg() {
  var e = ["dark", "light", "auto"];
  Vh(e[(e.indexOf(Uo()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      Uo() === "auto" && Ma();
    });
  } catch {
  }
function hg() {
  vc(), cn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && fn(jt, Ht, We);
  } catch {
  }
  try {
    Io && yn(-1);
  } catch {
  }
  try {
    Z.length && Xt(Z, ht >= 0 ? ht : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  try {
    var e = document.getElementById("klineModal");
    e && e.style.display === "flex" && Z.length && Xt(Z, ht >= 0 ? ht : -1);
  } catch {
  }
  try {
    var t = document.getElementById("sparkModal");
    t && t.style.display === "flex" && fn(jt, Ht, We);
  } catch {
  }
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden)
    try {
      var e = document.getElementById("sparkModal");
      e && e.style.display === "flex" && ta(!1);
      var t = document.getElementById("klineModal");
      t && t.style.display === "flex" && Il && Ca(Il);
    } catch {
    }
});
function mg(e, t) {
  var n = Hn().indexOf(e) < 0, r = Qr(n ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!r) {
    alert(Nl);
    return;
  }
  Promise.resolve(r.call(hr.api, e)).then(function() {
    return Yr();
  }).catch(function(l) {
    alert((n ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var Po = "", zn = null, ai = "", $h = "", gn = { key: "wpct", dir: -1 }, vg = {}, $f = {}, na = null;
function kc() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function Qh(e) {
  kc(), na = null;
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
    a.id = "sparkUnderlay", a.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (ou || 400), a.appendChild(r), Sr(a), na = e;
  }
}
function _a() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), Po = "", zn = null;
}
function gg() {
  uc(Re) && Sc(Re, document.getElementById("sparkModalName").textContent);
}
function yg(e) {
  gn.key === e ? gn.dir = -gn.dir : (gn.key = e, gn.dir = e === "name" ? 1 : -1), yl();
}
function Jr(e) {
  return gn.key !== e ? "" : gn.dir < 0 ? "▼" : "▲";
}
function Yh() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + Jr("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + Jr("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + Jr("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + Jr("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + Jr("mcap") + "</span>";
}
function yl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = Yh()), zn === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!zn.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = gn.key, r = gn.dir, l = zn.slice().sort(function(x, v) {
      if (n === "name") return r * (x.name || "").localeCompare(v.name || "", "zh");
      var d = x[n] == null ? -1 / 0 : x[n], y = v[n] == null ? -1 / 0 : v[n];
      return r * (d - y);
    }), o = "", i = Hn(), a = 0; a < l.length; a++) {
      var s = l[a], u = gl(s.code), p = u && i.indexOf(u) >= 0, c = s.pct == null ? "--" : (s.pct > 0 ? "+" : "") + s.pct.toFixed(2) + "%", f = s.price == null ? "--" : (+s.price).toFixed(3).replace(/\.?0+$/, ""), h = s.wpct == null ? "--" : (+s.wpct).toFixed(2) + "%", g = s.mcap == null ? "--" : (s.mcap / 1e8).toFixed(0) + "亿", m = s.pct == null ? "#8b93a5" : s.pct > 0 ? "#f04438" : s.pct < 0 ? "#12b76a" : "#8b93a5";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + s.code + "','" + Fn(s.name) + "'," + (s.fmcap == null ? 0 : s.fmcap / 1e8) + "," + (s.mcap == null ? 0 : s.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + It(s.name) + cc(s.code) + ' <span style="color:#8b93a5;font-size:10px">' + s.code + "</span></span>" + (u ? `<span onclick="event.stopPropagation();toggleWatch('` + u + "','" + Fn(s.name) + `')" title="` + (p ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (p ? "#eab308" : "#8b93a5") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + f + '</span><span style="width:54px;text-align:right;color:' + m + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + u + "','" + Fn(s.name) + "'," + (s.lastClose || 0) + ')" title="点击查看分时图">' + c + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + h + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + g + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function Gh(e) {
  var t = Po === e ? zn : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return gl(r.code) ? zl(gl(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(wa + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (Po === e) {
        var l = {};
        Ea(r).forEach(function(o) {
          l[o._fc] = o;
        }), zn.forEach(function(o) {
          var i = gl(o.code), a = l[i];
          a && (o.code = i, o.price = a.price || null, o.pct = a.change_pct, o.lastClose = a.last_close || 0, o.mcap = a.mcap_yi ? a.mcap_yi * 1e8 : o.mcap, o.fmcap = a.float_mcap_yi ? a.float_mcap_yi * 1e8 : null);
        }), yl();
      }
    }).catch(function() {
    });
  }
}
function Sc(e, t) {
  _a();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), kr(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, a = window.innerWidth - 470 - 8;
  i > a && (i = Math.max(a, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", Po = e, $h = t, zn = null, ai = "", gn = { key: "wpct", dir: -1 }, yl();
  var s = vg[e];
  if (s && Date.now() - s.ts < 3e5) {
    zn = s.list, ai = s.asof || "", ai && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + ai), yl(), Gh(e);
    return;
  }
  if ($f[e]) return;
  delete $f[e], zn = [], u("持仓数据需本地加速服务, 插件模式下不可用"), yl();
  function u(p) {
    var c = document.getElementById("ehRows");
    c && (c.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + p + "</div>");
  }
}
function xg(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!Z || !Z.length) && (xt = e >= 999 ? Z.length : Math.min(e, Z.length), En = 0, Xt(Z, -1));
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
var bo = !1, Fo = 0, au = 100, Ur = null, cl = { endIdx: -1, result: null };
function Ec(e) {
  var t = bo && Fo > 0 && !!Ur;
  return e - 58 - (t ? 130 : 20);
}
function Xh(e, t) {
  if (bo = !1, Fo = 0, Ur = null, au = 100, cl.endIdx = -1, cl.result = null, !($r(e) || e === "N225" || e === "KS11")) {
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
        Fo = l * 1e8 / o, au = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, a = -1 / 0, r = 0; r < Z.length; r++)
          Z[r].low < i && (i = Z[r].low), Z[r].high > a && (a = Z[r].high);
        a <= i || (Ur = { pMin: i * 0.998, pMax: a * 1.002, bins: 220 }, bo = !0);
      }
    }
  }
}
function Jh(e) {
  if (!bo || !Ur || e < 0 || e >= Z.length) return null;
  if (cl.endIdx === e) return cl.result;
  for (var t = Ur, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = Z[o], a = (i.vol || 0) * au;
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
  for (var M = 0, F = 0, I = 0, u = 0; u < n; u++)
    if (M += l[u], F === 0 && M >= w * 0.05 && (F = t.pMin + (u + 0.5) * r), M >= w * 0.95) {
      I = t.pMin + (u + 0.5) * r;
      break;
    }
  var k = { dist: l, profit: S / w, avgCost: C / w, p05: F, p95: I, binW: r };
  return cl.endIdx = e, cl.result = k, k;
}
function su(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!Z || !Z.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = Ec(r.width), i = e.clientX - r.left, a = ht;
  if (i < l || i > l + o) {
    ht = -1, n.style.display = "none", a !== -1 && Xt(Z, -1);
    return;
  }
  var s = Z.length - En, u = Math.max(0, s - xt), p = Z.slice(u, s);
  if (p.length) {
    var c = o / p.length, f = Math.floor((i - l) / c);
    f = Math.max(0, Math.min(p.length - 1, f)), ht = f, n.style.display = "block";
    var h = i - 215;
    h < 5 && (h = i + 15);
    var g = e.clientY - r.top - 80;
    if (g < 10 && (g = 10), n.style.left = h + "px", n.style.top = g + "px", f !== a) {
      var m = p[f], x = u + f, v = x > 0 ? Z[x - 1].close : m.open, d = m.close - v, y = v > 0 ? (d / v * 100).toFixed(2) : "0.00", w = m.amt || 0, C = ka(w), S = "";
      if ($t && m.mainFlow != null) {
        var T = m.mainFlow >= 0 ? "#f04438" : "#12b76a";
        S = '<div>主力净流入: <span style="color:' + T + ';font-weight:700">' + Nn(m.mainFlow) + "</span></div>";
      }
      n.innerHTML = "<div>日期: " + m.date + "</div><div>开盘: " + m.open.toFixed(2) + " 收盘: " + m.close.toFixed(2) + "</div><div>最高: " + m.high.toFixed(2) + " 最低: " + m.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (d >= 0 ? "#f04438" : "#12b76a") + '">' + (d >= 0 ? "+" : "") + y + "%</span></div><div>成交额: " + C + "</div>" + S, Xt(Z, f);
    }
  }
}
function Xt(e, t) {
  var n = document.getElementById("klineModalCanvas");
  if (!n) return;
  var r = jn(n), l = r.ctx, o = r.w, i = r.h;
  if (l.fillStyle = xr(n), l.fillRect(0, 0, o, i), !e || !e.length) return;
  var a = e.length - En, s = Math.max(0, a - xt), u = e.slice(s, a), p = Ci(5, e).slice(s, a), c = Ci(10, e).slice(s, a), f = Ci(20, e).slice(s, a), h = e[e.length - 1].close, g = document.getElementById("sincePctVal");
  if (t >= 0 && t < u.length) {
    var m = u[t].close;
    if (h > 0 && m > 0) {
      var x = (h - m) / m * 100;
      g && (g.style.color = x >= 0 ? "#f04438" : "#12b76a", g.textContent = (x >= 0 ? "+" : "") + x.toFixed(2) + "%");
    } else g && (g.style.color = "#8b93a3", g.textContent = "-");
  } else
    g && (g.style.color = "#8b93a3", g.textContent = "-");
  var v = document.getElementById("klineFlowHeader"), d = document.getElementById("klineMainFlowVal");
  if (v && (v.style.display = $t ? "inline" : "none"), $t && d) {
    var y = t >= 0 && t < u.length ? u[t].mainFlow : u.length ? u[u.length - 1].mainFlow : null;
    y != null ? (d.textContent = Nn(y), d.style.color = y >= 0 ? "#f04438" : "#12b76a") : (d.textContent = "-", d.style.color = "#8b93a3");
  }
  var w = 58, C = 25, S = 35, T = bo && Fo > 0 && !!Ur, M = T ? 12 : 20, F = 118, I = 0, k = 0;
  T && (I = o - M - F + 6, k = F - 12);
  var P = o - w - M - (T ? F : 0), b = i - C - S, ue = Il === "N225" || Il === "KS11";
  ue && ($t = !1);
  for (var H = 1 / 0, N = -1 / 0, te = 0, z = 0, _ = 0; _ < u.length; _++)
    if (u[_].low < H && (H = u[_].low), u[_].high > N && (N = u[_].high), u[_].amt > te && (te = u[_].amt), $t && u[_].mainFlow != null) {
      var B = Math.abs(u[_].mainFlow);
      B > z && (z = B);
    }
  H === N && (H -= 1, N += 1);
  var D, K, fe, Q, Y;
  $t ? (D = b * 0.54, K = b * 0.22, Q = C + D + 6, fe = b * 0.24 - 10, Y = Q + K + 4) : te > 0 ? (D = b * 0.72, K = 0, Q = 0, fe = b * 0.28, Y = C + D + 4) : (D = b, K = 0, Q = 0, fe = 0, Y = 0);
  var ne = fe > 0 ? Y + fe : C + D;
  function V(G) {
    return C + D - (G - H) / (N - H) * D;
  }
  l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1;
  for (var ae = 0; ae < 5; ae++) {
    var Fe = C + ae * D / 4;
    l.beginPath(), l.moveTo(w, Fe), l.lineTo(w + P, Fe), l.stroke();
  }
  l.strokeStyle = "rgba(255,255,255,.16)";
  var Te = $t ? Q - 3 : Y - 2;
  l.beginPath(), l.moveTo(0, Te), l.lineTo(w + P, Te), l.stroke(), $t && (l.beginPath(), l.moveTo(0, Y - 2), l.lineTo(w + P, Y - 2), l.stroke());
  for (var ve = P / u.length, q = Math.max(1, ve * 0.72), _ = 0; _ < u.length; _++) {
    var U = u[_], J = w + _ * ve + ve / 2, ge = U.close >= U.open, we = ge ? "#f04438" : "#12b76a";
    l.strokeStyle = we, l.lineWidth = 1.2, l.beginPath(), l.moveTo(J, V(U.high)), l.lineTo(J, V(U.low)), l.stroke();
    var Ne = V(U.open), $ = V(U.close);
    l.fillStyle = we, l.fillRect(J - q / 2, Math.min(Ne, $), q, Math.max(1, Math.abs(Ne - $)));
  }
  var ee = Q + K / 2, Ae = (z > 0 ? z : 1e4) * 1.15;
  function Oe(G) {
    return ee - G / Ae * (K / 2 * 0.9);
  }
  if ($t && K > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(w, Q, P, K), l.strokeStyle = "rgba(255,255,255,.28)", l.setLineDash([4, 4]), l.beginPath(), l.moveTo(w, ee), l.lineTo(w + P, ee), l.stroke(), l.setLineDash([]);
    for (var _ = 0; _ < u.length; _++) {
      var U = u[_], J = w + _ * ve + ve / 2;
      if (U.mainFlow != null) {
        var je = Oe(U.mainFlow), $e = U.mainFlow >= 0 ? je : ee, Ke = Math.max(1, Math.abs(ee - je));
        l.fillStyle = U.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, $e, q, Ke);
      }
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#f04438", l.fillText("+" + Nn(Ae).replace("+", ""), w - 4, Q + 10), l.fillStyle = "#ffffff", l.fillText("主力", w - 4, ee + 3), l.fillStyle = "#12b76a", l.fillText("-" + Nn(Ae).replace("+", ""), w - 4, Q + K - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("净流入", w - 4, Q + 21), l.fillText("净流出", w - 4, Q + K - 14), l.textAlign = "left", l.fillText("0", w + 4, ee + 3);
  }
  if (te > 0 && fe > 0) {
    l.strokeStyle = "rgba(255,255,255,.08)", l.lineWidth = 1, l.strokeRect(w, Y, P, fe);
    for (var _ = 0; _ < u.length; _++) {
      var U = u[_], J = w + _ * ve + ve / 2, ge = U.close >= U.open, ke = U.amt / te * fe * 0.88;
      l.fillStyle = ge ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", l.fillRect(J - q / 2, Y + fe - ke, q, ke);
    }
    l.textAlign = "right", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText(ka(te), w - 4, Y + 10), l.fillText("0", w - 4, Y + fe - 2), l.font = "9px sans-serif", l.textAlign = "right", l.fillStyle = "#8b93a3", l.fillText("成交额", w - 4, Y + 21);
  }
  function st(G, re) {
    l.strokeStyle = re, l.lineWidth = 1.5, l.beginPath();
    for (var ze = !1, ie = 0; ie < G.length; ie++)
      if (G[ie] != null) {
        var le = w + ie * ve + ve / 2, Qe = V(G[ie]);
        ze ? l.lineTo(le, Qe) : (l.moveTo(le, Qe), ze = !0);
      }
    l.stroke();
  }
  st(p, "#eab308"), st(c, "#38bdf8"), st(f, "#a855f7"), l.textAlign = "right", l.fillStyle = "#d1d5db", l.font = "11px sans-serif";
  for (var ae = 0; ae < 5; ae++)
    l.fillText((N - ae * (N - H) / 4).toFixed(2), w - 4, C + ae * D / 4 + 4);
  l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#d1d5db";
  for (var He = Math.max(1, Math.floor(u.length / 4)), _ = 0; _ < u.length; _ += He)
    l.fillText(u[_].date, w + _ * ve + ve / 2, i - S + 14);
  if (T) {
    var rt = s + (t >= 0 && t < u.length ? t : u.length - 1), Ce = Jh(rt);
    if (Ce) {
      var Lt = e[rt].close, Ct = Ur, Ze = Ct.bins;
      l.fillStyle = "rgba(255,255,255,.035)", l.fillRect(I, C, k, D);
      for (var vt = 0, de = 0; de < Ze; de++)
        Ce.dist[de] > vt && (vt = Ce.dist[de]);
      if (vt > 0)
        for (var ke = Math.max(1, D * Ce.binW / (N - H)), de = 0; de < Ze; de++) {
          var gt = Ce.dist[de];
          if (!(gt <= 0)) {
            var Vt = Ct.pMin + (de + 0.5) * Ce.binW;
            if (!(Vt < H || Vt > N)) {
              var oe = V(Vt), Se = gt / vt * (k - 4);
              l.fillStyle = Vt <= Lt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", l.fillRect(I + 2, oe - ke / 2, Se, Math.max(1, ke - 0.5));
            }
          }
        }
      l.strokeStyle = "rgba(250,204,21,.75)", l.lineWidth = 1, l.setLineDash([3, 3]);
      var ut = V(Ce.avgCost);
      ut >= C && ut <= C + D && (l.beginPath(), l.moveTo(I, ut), l.lineTo(I + k, ut), l.stroke(), l.textAlign = "right", l.font = "9px sans-serif", l.fillStyle = "#facc15", l.fillText("成本 " + Ce.avgCost.toFixed(2), I + k - 2, ut - 3)), l.setLineDash([]), l.textAlign = "center", l.font = "10px sans-serif", l.fillStyle = "#8b93a3", l.fillText("筹码分布", I + k / 2, C + 13);
      var Mt = C + D;
      l.fillStyle = "#d1d5db", l.fillText("获利 " + (Ce.profit * 100).toFixed(1) + "%", I + k / 2, Mt + 15), l.fillText("成本 " + Ce.avgCost.toFixed(2), I + k / 2, Mt + 30), l.font = "9px sans-serif", l.fillText("90%[" + Ce.p05.toFixed(2) + "~" + Ce.p95.toFixed(2) + "]", I + k / 2, Mt + 44);
    }
  }
  var en = (T ? I + k : o - 10) - 59, Kn = C + D + 58;
  l.textAlign = "center", l.font = "9px sans-serif";
  function E(G, re) {
    Kn <= i - 6 && (l.fillStyle = re, l.fillText(G, en, Kn)), Kn += 13;
  }
  if (nr > 0 && E("总市值 " + (nr < 1e4 ? nr.toFixed(0) + "亿" : (nr / 1e4).toFixed(2) + "万亿"), "#ffffff"), In > 0 && E("流通市值 " + (In < 1e4 ? In.toFixed(0) + "亿" : (In / 1e4).toFixed(2) + "万亿"), "#ffffff"), t >= 0 && t < u.length) {
    var U = u[t], J = w + t * ve + ve / 2, A = V(U.close);
    l.strokeStyle = "rgba(255,255,255,0.75)", l.lineWidth = 1, l.setLineDash([4, 4]), l.beginPath(), l.moveTo(J, C), l.lineTo(J, ne), l.stroke(), l.beginPath(), l.moveTo(w, A), l.lineTo(T ? I + k : o - M, A), l.stroke(), l.setLineDash([]);
    var j = U.close >= U.open ? "#f04438" : "#12b76a";
    if (l.fillStyle = j, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 2, l.beginPath(), l.arc(J, A, 4.5, 0, Math.PI * 2), l.stroke(), $t && K > 0 && U.mainFlow != null) {
      var je = Oe(U.mainFlow);
      l.fillStyle = "#facc15", l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#ffffff", l.lineWidth = 1.5, l.beginPath(), l.arc(J, je, 4, 0, Math.PI * 2), l.stroke();
    }
  }
}
function wg(e, t) {
  t && t.stopPropagation();
  var n = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), r = n.indexOf(e);
  r >= 0 ? n.splice(r, 1) : n.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(n)), cn();
}
function kg() {
  var e = document.getElementById("addStockInput").value, t = gl(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (Hn().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var n = Qr(["watchlistAdd", "watchlistAddStock"]);
  if (!n) {
    alert(Nl);
    return;
  }
  Promise.resolve(n.call(hr.api, t, void 0, Ie ? Ll(Ie) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", Yr();
  }).catch(function(r) {
    alert("添加失败: " + (r && r.message || r));
  });
}
var si = !1;
function uu() {
  xe.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + ac() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', sc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function Tc() {
  if (!si) {
    si = !0;
    var e = Hn();
    xh(), yh(e).then(function(t) {
      if (si = !1, No(), !t.length) {
        uu();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), xe = [], e.forEach(function(r) {
        var l = n[r];
        l && xe.push(l);
      }), hc(), cn(), n0(), document.getElementById("stockCount").textContent = xe.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + ac() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', sc(), _h(xe).then(function() {
        cn();
      });
    }).catch(function() {
      si = !1, No(), uu();
    });
  }
}
var $l = "", Ir = null, Mi = !1, cu = !1, _i = "";
function Sg() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function Qf(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function Yf() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = _i === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function Eg(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, Sr(n), n.onclick = function(o) {
    o.target === n && Zh();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", $l = e, Ir = null, Mi = !1, cu = !1, _i = "", n.style.display = "flex", kr(n), _r();
  var r = Sg();
  if (Qf(e) && r)
    _i = "fuyao", Yf(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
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
      }), _r();
    }).catch(function() {
      $l === e && (Ir = [], Mi = !0, _r());
    });
  else if (Qf(e))
    cu = !0, _r();
  else {
    _i = "em", Yf();
    var l = Un();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(o) {
      return o.json();
    }).then(function(o) {
      $l === e && (Ir = o && o.items || [], _r());
    }).catch(function() {
      $l === e && (Ir = [], Mi = !0, _r());
    });
  }
}
function _r() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", cu) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (Ir === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (Mi) {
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
function Zh() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function qh() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function e0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function Cc() {
  var e = Object.keys(Vr()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function Tg(e, t, n) {
  var r = Vr(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], ic(r), e0();
}
function Cg(e) {
  var t = Vr();
  delete t[e], ic(t), Mc();
}
function Mg() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', Sr(e), e.onclick = function(t) {
    t.target === e && t0();
  }), Mc(), e.style.display = "flex", kr(e);
}
function t0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Mc() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Vr(), n = Hn(), r = {};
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
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + c + ' <span style="color:var(--muted);font-size:10px">' + It(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + p + '</b></span><input type="number" step="any" value="' + (a.hi || "") + `" placeholder="上限" onchange="setAlert('` + Fn(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.hi && s && s.price >= a.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (a.lo || "") + `" placeholder="下限" onchange="setAlert('` + Fn(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (a.lo && s && s.price <= a.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + Fn(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function n0() {
  var e = Vr();
  if (Object.keys(e).length) {
    var t = qh(), n = [];
    xe.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && r0(n);
  }
}
var Gf = null;
function r0(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(n) {
    return It(n);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(Gf), Gf = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(n) {
    try {
      new Notification("到价提醒", { body: n });
    } catch {
    }
  });
}
Cc();
Ma();
var Ql = null;
function No() {
  if (Ql && clearTimeout(Ql), Ia()) {
    Ql = setTimeout(No, 2e3);
    return;
  }
  if (!zt()) {
    Ql = setTimeout(No, 6e4);
    return;
  }
  Ql = setTimeout(function() {
    Tc();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var hr = null, Pe = null;
function Sr(e) {
  (Pe || document.body).appendChild(e);
}
function Qr(e) {
  for (var t = {}, n = 0; n < e.length; n++)
    if (typeof t[e[n]] == "function") return t[e[n]];
  return null;
}
function _g() {
  var e = {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), n = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, n]).then(function(r) {
    var l = r[0] && r[0].groups || [], o = r[1] || {}, i = o.symbols || o.list || [];
    tu = {};
    var a = [], s = {};
    l.forEach(function(h) {
      !h || !h.name || (tu[h.name] = h.id, s[h.name] = { name: h.name, codes: [] }, a.push(s[h.name]));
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
    }), f.length && (Mo = f), bn = a, Ie && !wr(Ie) && (Ie = null);
  });
}
function Yr() {
  return _g().then(function() {
    Ho(), cn();
  });
}
var ui = null;
function Ig() {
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
function Pg() {
  if (Pe) {
    var e = Ig(), t = e ? wc() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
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
var xl = null;
function bg(e) {
  l0();
  var t = function() {
    xl = null;
    var n = document.getElementById("klineModal");
    !n || n.style.display !== "flex" || Ia() || e !== Il || (Ca(e), xl = setTimeout(t, zt() ? 6e5 : 36e5));
  };
  xl = setTimeout(t, zt() ? 6e5 : 36e5);
}
function l0() {
  xl && (clearTimeout(xl), xl = null);
}
function Ia() {
  if (!Pe) return !0;
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    return Pe.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Fg = [
  ["getPriceAlerts", Vr],
  ["saveAlerts", ic],
  ["exportWatchlist", Bv],
  ["importWatchlistFile", Av],
  ["dataDateStr", ac],
  ["updTradeStatus", sc],
  ["isTradingTime", zt],
  ["isIndexCode", $r],
  ["isNoFlow", yr],
  ["isEtfCode", uc],
  ["formatMoneyUnit", ka],
  ["saveSessionItem", pr],
  ["getSessionItem", Sa],
  ["themeCardBg", xr],
  ["setupHdCanvas", jn],
  ["getList", Hn],
  ["saveList", Hv],
  ["normalizeCode", gl],
  ["boardTagHtml", cc],
  ["toTQ", zl],
  ["parseQuoteText", Ea],
  ["fetchQuotes", yh],
  ["fetchMarketIndices", xh],
  ["renderIndexBubbles", qs],
  ["openIndexModal", Uv],
  ["emJsonp", Oo],
  ["parseTxMinuteResp", eu],
  ["fetchIntraday", fc],
  ["fetch5DayTrends", wh],
  ["fetchEastmoney5DayTrends", kh],
  ["fetchIntradayFundFlow", dc],
  ["fetchRemoteIntradayFundFlow", Sh],
  ["fetchDailyFundFlow", Eh],
  ["fetchRemoteDailyFundFlow", Th],
  ["fetchEMIndexKline", Ch],
  ["fetchEMStockKline", pc],
  ["fetchKlineProxy", Mh],
  ["fetchKline", jo],
  ["enrichMultiDayData", _h],
  ["toggleDir", Wv],
  ["renderToggles", hc],
  ["toggleCol", Vv],
  ["toggleColDD", $v],
  ["closeColDD", Zi],
  ["fmt", Ih],
  ["getDir", Ph],
  ["sortedData", bh],
  ["buildGridCSS", Fh],
  ["render", cn],
  ["doSort", Qv],
  ["loadGroups", Yv],
  ["saveGroups", Gv],
  ["tspGroupWrites", mc],
  ["tspGroupId", Ll],
  ["escHtml", It],
  ["escJs", Fn],
  ["groupByName", wr],
  ["renderGroupBar", Ho],
  ["updateTableH", vc],
  ["selectGroup", Nh],
  ["createGroup", Xv],
  ["renameGroup", Jv],
  ["deleteGroup", Zv],
  ["openBatchAddDialog", qv],
  ["closeBatchAdd", qi],
  ["batchToggleAll", eg],
  ["batchUpdateCount", zh],
  ["batchAddConfirm", tg],
  ["loadSpark", Lh],
  ["drawSpark", Rh],
  ["loadKlineThumb", gc],
  ["drawKlineThumb", lu],
  ["formatFlowMoney", Nn],
  ["toggleFlowLine", rg],
  ["updateHeaderFlowValues", _l],
  ["getMinuteIndex", ea],
  ["refreshSparkData", ta],
  ["retrySparkFlow", lg],
  ["bringModalFront", kr],
  ["openSparkModal", Ta],
  ["closeSparkModal", Dh],
  ["onSparkHover", Bh],
  ["drawBigSpark", fn],
  ["toggle5dVolume", og],
  ["update5dVolBtn", xc],
  ["refresh5DayData", iu],
  ["open5DayModal", ig],
  ["parseAndPrepare5DayData", Ah],
  ["close5DayModal", Oh],
  ["on5DayHover", Ei],
  ["draw5DayChart", yn],
  ["syncKlineBtnState", Ti],
  ["openKlineModal", jh],
  ["loadKlineData", Ca],
  ["closeKlineModal", Hh],
  ["loadKlineBoards", Uh],
  ["loadKlineEvents", ag],
  ["openSettingsModal", sg],
  ["closeSettingsModal", ug],
  ["saveProxyBase", cg],
  ["saveFuyaoKey", fg],
  ["applyAutoScale", Kh],
  ["toggleAutoScale", dg],
  ["getThemeMode", Uo],
  ["resolvedTheme", wc],
  ["applyTheme", Ma],
  ["setThemeMode", Vh],
  ["cycleTheme", pg],
  ["redrawForScaleChange", hg],
  ["toggleWatch", mg],
  ["removeSparkUnderlay", kc],
  ["sparkFreezeUnderlay", Qh],
  ["closeEtfHoldPop", _a],
  ["sparkNameClick", gg],
  ["ehSortBy", yg],
  ["ehArrow", Jr],
  ["ehHeaderHtml", Yh],
  ["renderEtfHoldRows", yl],
  ["applyEtfQuotes", Gh],
  ["openEtfHoldPop", Sc],
  ["setKlineZoom", xg],
  ["calcMA", Ci],
  ["klineCandleAreaW", Ec],
  ["initChipDist", Xh],
  ["computeChipDist", Jh],
  ["onKlineHover", su],
  ["drawKlineChart", Xt],
  ["togglePin", wg],
  ["addStock", kg],
  ["showFetchError", uu],
  ["loadData", Tc],
  ["openNewsModal", Eg],
  ["renderNewsBody", _r],
  ["closeNewsModal", Zh],
  ["getAlertFired", qh],
  ["requestNotifyPermission", e0],
  ["updateAlertBadge", Cc],
  ["setAlert", Tg],
  ["removeAlert", Cg],
  ["openAlertModal", Mg],
  ["closeAlertModal", t0],
  ["renderAlertRows", Mc],
  ["checkPriceAlerts", n0],
  ["fireAlertBanner", r0],
  ["scheduleNextRefresh", No]
], Ng = ":root{--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6}.kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}.kline-btn:hover,.kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}", Xf = !1;
function o0() {
  if (!Xf) {
    Xf = !0;
    try {
      if (!document.getElementById("wl-charts-style")) {
        var e = document.createElement("style");
        e.id = "wl-charts-style", e.textContent = Ng, document.head.appendChild(e);
      }
    } catch {
    }
    try {
      window.addEventListener("unhandledrejection", function(n) {
        try {
          var r = n.reason;
          document.title = "MFREJ: " + (r && (r.stack || r.message) || String(r));
        } catch {
        }
      }), window.addEventListener("error", function(n) {
        try {
          document.title = "MFERR: " + (n.error && (n.error.stack || n.error.message) || n.message);
        } catch {
        }
      });
    } catch {
    }
    try {
      Pe = document.body;
    } catch {
    }
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Fg.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  }
}
const ra = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), zg = 12, Jf = [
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
], i0 = {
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
}, a0 = {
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
function Lg(e, t) {
  const n = e ? i0 : a0;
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
function Rg(e) {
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
function Zf() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 905;
}
function Dg(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function _c(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function qf(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function Bg(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function Ag() {
  const e = /* @__PURE__ */ new Date(), t = (n) => (n < 10 ? "0" : "") + n;
  return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}`;
}
function rs(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function s0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, a = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / a) * a, u = [];
  for (let p = s; p <= t + a * 1e-3; p += a) u.push(p);
  return u;
}
function u0(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function Og(e) {
  try {
    jh(u0(e.code), e.name, 0, 0);
  } catch (t) {
    console.error("打开日K失败", t);
    try {
      document.title = "MFCERR-K: " + (t == null ? void 0 : t.stack);
    } catch {
    }
  }
}
function jg(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    Ta(u0(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
    try {
      document.title = "MFCERR-S: " + (n == null ? void 0 : n.stack);
    } catch {
    }
  }
}
function Hg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function ed(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function ls(e, t) {
  if (t === "stock") {
    const n = Hg(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    ed("/stock-analysis");
    return;
  }
  ed(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function ci(e, t, n = "f62") {
  const r = {
    stock: "m%3A0%2Bt%3A6%2Cm%3A0%2Bt%3A80%2Cm%3A1%2Bt%3A2%2Cm%3A1%2Bt%3A23",
    industry: "m%3A90%2Bt%3A2",
    concept: "m%3A90%2Bt%3A3"
  }, l = "b2884a393a59ad64002292a3e90d46a5";
  return new Promise((o, i) => {
    const a = "cbMF" + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement("script");
    s.id = a;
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
async function Xr(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch(ra + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + ra + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function Ug(e) {
  const t = new Date(e * 1e3 + 288e5), n = t.getUTCHours() * 60 + t.getUTCMinutes();
  return n <= 570 ? 0 : n <= 690 ? n - 570 : n <= 779 ? 119 : n <= 900 ? 120 + (n - 780) : 239;
}
function os(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
const td = 96;
function Kg(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, a = X.useRef(null), s = X.useRef(null), u = X.useRef(null), p = X.useRef(null), c = X.useRef(-1), f = X.useRef([]), h = X.useRef(null), g = X.useRef(null);
  return h.current = e.onToggle || null, X.useEffect(() => {
    const m = s.current, x = u.current;
    function v() {
      const S = [];
      for (const T of n) {
        const M = [];
        for (const F of t) {
          const I = F.data[T];
          I != null && !isNaN(I) && M.push({ t: F.t, v: I });
        }
        M.length && S.push({ code: T, name: l[T] || T, color: r[T] || "#94a3b8", pts: M });
      }
      return S;
    }
    function d() {
      const S = s.current;
      if (!S) return;
      const T = S.getBoundingClientRect(), M = window.devicePixelRatio || 1, F = T.width > 0 ? T.width : 860, I = T.height > 0 ? T.height : 420;
      S.width = Math.round(F * M), S.height = Math.round(I * M);
      const k = S.getContext("2d");
      k.setTransform(M, 0, 0, M, 0, 0), k.fillStyle = i.card, k.fillRect(0, 0, F, I);
      const P = v();
      if (!P.length) {
        k.fillStyle = i.muted, k.font = "13px sans-serif", k.textAlign = "center", k.textBaseline = "middle", k.fillText(o, F / 2, I / 2), p.current = null;
        return;
      }
      let b = 1 / 0, ue = -1 / 0, H = 1 / 0, N = -1 / 0;
      P.forEach((q) => q.pts.forEach((U) => {
        U.t < b && (b = U.t), U.t > ue && (ue = U.t), U.v < H && (H = U.v), U.v > N && (N = U.v);
      }));
      const te = ue - b < 60, z = td, _ = 64, B = 16 + z, D = 16, K = 28, fe = F - _ - B, Q = I - D - K;
      isFinite(H) || (H = -1e8, N = 1e8), H === N && (H -= 1e8, N += 1e8);
      const Y = (N - H) * 0.08;
      H -= Y, N += Y;
      const ne = (q) => te ? _ + fe * 0.5 : _ + Ug(q) / 239 * fe, V = (q) => D + (N - q) / (N - H) * Q, ae = s0(H, N, 5), Fe = ae.length > 1 ? ae[1] - ae[0] : 1e8;
      k.font = "11px sans-serif", k.textAlign = "right", k.textBaseline = "middle", ae.forEach((q) => {
        const U = V(q);
        k.strokeStyle = i.grid, k.beginPath(), k.moveTo(_, U), k.lineTo(F - B, U), k.stroke(), k.fillStyle = i.muted, k.fillText((q / 1e8).toFixed(Fe / 1e8 >= 1 ? 1 : 2), _ - 8, U);
      }), H < 0 && N > 0 && (k.save(), k.setLineDash([4, 4]), k.strokeStyle = i.axisLine, k.beginPath(), k.moveTo(_, V(0)), k.lineTo(F - B, V(0)), k.stroke(), k.restore());
      const Te = c.current, ve = Te >= 0 && P[0] && P[0].pts[Te] ? P[0].pts[Te].t : null;
      if (te)
        k.fillStyle = i.muted, k.font = "12px sans-serif", k.textAlign = "center", k.textBaseline = "top", k.fillText("交易时段每 30s 采样积累曲线 · 当前 " + rs(b) + " 快照", F / 2, D + 4), k.fillText(rs(b), ne(b), I - K + 8);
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
          const Ae = _ + $ / 239 * fe;
          let Oe = "center", je = Ae;
          if ($ === 0)
            Oe = "left", je = _ - 2;
          else if ($ === 239)
            Oe = "right", je = F - B + 2;
          else if (Ae < _ + 16 || Ae > F - B - 16) return;
          k.fillStyle = i.muted, k.textAlign = Oe, k.fillText(ee, je, I - K + 8), k.strokeStyle = i.gridSoft, k.beginPath(), k.moveTo(Ae, D), k.lineTo(Ae, I - K), k.stroke();
        }), k.textAlign = "center", f.current = [];
        const U = [];
        P.forEach(($) => {
          const ee = $.pts[$.pts.length - 1];
          U.push({ code: $.code, name: $.name, color: $.color, v: ee.v, ex: ne(ee.t), ey: V(ee.v) });
        });
        const J = U.filter(($) => $.v >= 0).sort(($, ee) => ee.v - $.v).slice(0, 10).sort(($, ee) => $.ey - ee.ey), ge = U.filter(($) => $.v < 0).sort(($, ee) => $.v - ee.v).slice(0, 10).sort(($, ee) => $.ey - ee.ey), we = F - z + 8, Ne = ($, ee, Ae) => {
          const Oe = $.length;
          if (!Oe) return;
          const je = Math.max(7.5, Math.min(8.5, (Ae - ee) / Oe - 3));
          $.forEach(($e, Ke) => {
            const ke = ee + (Ae - ee) * (Oe === 1 ? 0.5 : (Ke + 0.5) / Oe), st = g.current === $e.code, He = g.current != null && !st;
            k.strokeStyle = $e.color, k.fillStyle = $e.color, k.globalAlpha = st ? 1 : He ? 0.3 : 0.4, k.lineWidth = 1, k.beginPath(), k.moveTo(Math.min($e.ex + 4, we - 7), $e.ey), k.lineTo(we - 5, ke), k.stroke();
            const Ce = $e.v >= 0 ? "#f04438" : "#12b76a";
            k.globalAlpha = He ? 0.3 : 1, k.beginPath(), k.arc(we - 3, ke, 2, 0, Math.PI * 2), k.fill(), k.font = (st ? "bold " : "") + je.toFixed(1) + "px sans-serif", k.textAlign = "left", k.textBaseline = "middle", k.fillStyle = "#ffffff", k.fillText("· " + $e.name, we, ke);
            const Lt = k.measureText("· " + $e.name).width;
            k.fillStyle = Ce, He || (k.font = "bold " + je.toFixed(1) + "px sans-serif"), k.fillText(($e.v >= 0 ? "+" : "") + ($e.v / 1e8).toFixed(2) + "亿", we + Lt + 3, ke), k.globalAlpha = 1, f.current.push({ code: $e.code, x: we - 8, y: ke - 8, w: z - 12, h: 16 });
          });
        };
        Ne(J, D + 4, D + Q * 0.52), Ne(ge, D + Q * 0.52 + 8, I - K - 2), ve != null && (k.save(), k.setLineDash([3, 3]), k.strokeStyle = i.hoverLine, k.beginPath(), k.moveTo(ne(ve), D), k.lineTo(ne(ve), I - K), k.stroke(), k.restore());
      }
      k.save(), k.beginPath(), k.rect(_, 0, fe, I - K), k.clip(), P.forEach((q) => {
        const U = g.current != null && g.current !== q.code;
        if (k.globalAlpha = U ? 0.3 : 1, k.strokeStyle = q.color, k.fillStyle = q.color, k.lineWidth = g.current === q.code ? 2.5 : 1.2, te) {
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
      const T = s.current, M = T.getBoundingClientRect(), F = S.clientX - M.left, I = S.clientY - M.top;
      if (F > M.width - td) {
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
      const z = H[N].t, _ = k.vis.map((Y) => {
        let ne = null, V = 1 / 0;
        for (const ae of Y.pts) {
          const Fe = Math.abs(ae.t - z);
          Fe < V && (V = Fe, ne = ae);
        }
        return ne ? { name: Y.name, color: Y.color, v: ne.v } : null;
      }).filter((Y) => Y != null).sort((Y, ne) => ne.v - Y.v);
      let B = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + rs(H[N].t) + " · 累计主力净流入</div>";
      _.forEach((Y) => {
        B += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + Y.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + Y.name + '</span><span style="margin-left:auto;color:' + (Y.v >= 0 ? "#ef4444" : "#22c55e") + '">' + _c(Y.v) + "</span></div>";
      }), x.innerHTML = B, x.style.display = "block";
      const D = x.offsetWidth, K = x.offsetHeight;
      let fe = k.X(H[N].t) + 14;
      fe + D > b.width - 8 && (fe = k.X(H[N].t) - D - 14);
      let Q = S.clientY - b.top - K / 2;
      Q < 6 && (Q = 6), Q + K > b.height - 6 && (Q = b.height - K - 6), x.style.left = fe + "px", x.style.top = Q + "px";
    }
    function w() {
      c.current = -1, g.current = null, x.style.display = "none", d();
    }
    d(), m.addEventListener("mousemove", y), m.addEventListener("mouseleave", w);
    const C = new ResizeObserver(d);
    return C.observe(a.current), () => {
      m.removeEventListener("mousemove", y), m.removeEventListener("mouseleave", w), C.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ R.jsxs("div", { ref: a, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: W.card, border: "1px solid " + W.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ R.jsx("canvas", { ref: s, onClick: (m) => {
      const x = m.target.getBoundingClientRect(), v = m.clientX - x.left, d = m.clientY - x.top, y = f.current.find((w) => v >= w.x && v <= w.x + w.w && d >= w.y && d <= w.y + w.h);
      y && h.current && h.current(y.code);
    }, style: { display: "block", width: "100%", height: "100%", cursor: "crosshair" } }),
    /* @__PURE__ */ R.jsx("div", { ref: u, style: {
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
function nd(e) {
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
  return /* @__PURE__ */ R.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", border: "1px solid " + W.borderSoft, borderRadius: 10, background: W.card, overflow: "hidden" }, children: [
    /* @__PURE__ */ R.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + W.border, background: W.head }, children: [
      /* @__PURE__ */ R.jsx("span", { style: { fontSize: 11.5, fontWeight: 600, color: t.indexOf("流出") >= 0 ? W.down : W.up }, children: t }),
      /* @__PURE__ */ R.jsxs("span", { style: { fontSize: 10.5, color: W.muted }, children: [
        n.length,
        " 条"
      ] })
    ] }),
    /* @__PURE__ */ R.jsxs("div", { style: { flex: "1 1 auto", overflowY: "auto", minHeight: 0 }, children: [
      /* @__PURE__ */ R.jsxs("div", { style: m, children: [
        /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "#" }),
        /* @__PURE__ */ R.jsx("span", {}),
        /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "名称/代码" }),
        /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "最新价" }),
        /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center", color: c ? W.accent : W.muted, fontWeight: c ? 600 : 400 }, children: c ? "5日主力" : "主力净流入" }),
        !c && /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "主力净流入占比" }),
        /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "涨跌幅" }),
        f && /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "行业" }),
        f && /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "概念" }),
        l === "industry" && /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "涨/跌家数" }),
        /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center" }, children: "曲线" })
      ] }),
      n.length === 0 ? /* @__PURE__ */ R.jsx("div", { style: { textAlign: "center", padding: 16, color: W.muted, fontSize: 12 }, children: "暂无数据" }) : n.map((x, v) => {
        const d = !!o[x.code], y = l === "stock" ? "个股" : l === "industry" ? "行业" : "概念";
        return /* @__PURE__ */ R.jsxs("div", { style: {
          display: "grid",
          gridTemplateColumns: h,
          gap: 4,
          alignItems: "center",
          padding: "4px 8px",
          fontSize: 12,
          borderBottom: "1px solid " + W.borderSoft,
          background: d ? "rgba(139,92,246,.10)" : void 0
        }, children: [
          /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center", color: W.muted, fontVariantNumeric: "tabular-nums" }, children: v + 1 }),
          /* @__PURE__ */ R.jsx("span", { children: /* @__PURE__ */ R.jsx("span", { style: { width: 7, height: 7, borderRadius: "50%", display: "inline-block", background: d ? i[x.code] || "#94a3b8" : "transparent" } }) }),
          /* @__PURE__ */ R.jsxs(
            "span",
            {
              title: f ? "点击查看日K线图" : "查看" + y + "详情",
              onClick: () => f ? Og(x) : s(x),
              style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
              onMouseEnter: (w) => {
                w.currentTarget.style.color = W.accent;
              },
              onMouseLeave: (w) => {
                w.currentTarget.style.color = "";
              },
              children: [
                x.name,
                /* @__PURE__ */ R.jsx("span", { style: { color: W.muted, fontSize: 10, marginLeft: 4, fontVariantNumeric: "tabular-nums" }, children: x.code })
              ]
            }
          ),
          /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: Bg(x.price) }),
          /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: g(c ? x.main5 : x.main) }, children: _c(c ? x.main5 : x.main) }),
          !c && /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.ratio) }, children: qf(x.ratio) }),
          /* @__PURE__ */ R.jsx(
            "span",
            {
              title: f ? "点击查看分时图" : void 0,
              onClick: f ? () => jg(x) : void 0,
              onMouseEnter: f ? (w) => {
                w.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: f ? (w) => {
                w.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: g(x.pct), cursor: f ? "pointer" : void 0 },
              children: qf(x.pct)
            }
          ),
          f && (() => {
            const w = u ? u.industry[x.code] : null, C = u ? u.concepts[x.code] || [] : [], S = C.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ R.jsxs(R.Fragment, { children: [
              /* @__PURE__ */ R.jsx("span", { title: w || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: W.muted, fontSize: 11 }, children: w || "--" }),
              /* @__PURE__ */ R.jsx("span", { title: C.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: W.muted, fontSize: 11 }, children: S })
            ] });
          })(),
          l === "industry" && /* @__PURE__ */ R.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: W.muted, fontSize: 11 }, children: x.up_cnt != null && x.dn_cnt != null ? `${x.up_cnt}/${x.dn_cnt}` : "--" }),
          /* @__PURE__ */ R.jsx(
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
function Wg(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function rd(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function is(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: a, night: s } = e, u = X.useRef(null), p = X.useRef(null), c = X.useRef(null), f = X.useRef(null), h = X.useRef(-1), g = X.useRef(i);
  return g.current = i, X.useEffect(() => {
    const m = p.current, x = c.current;
    function v() {
      const T = p.current;
      if (!T) return;
      const M = T.getBoundingClientRect(), F = Math.max(window.devicePixelRatio || 1, 1.5), I = M.width > 0 ? M.width : 320, k = M.height > 0 ? M.height : 140;
      T.width = Math.round(I * F), T.height = Math.round(k * F);
      const P = T.getContext("2d");
      P.setTransform(F, 0, 0, F, 0, 0);
      const b = r.filter((Q) => Q.v != null && !isNaN(Q.v)), ue = 36, H = 8, N = 4, te = 18, z = I - ue - H, _ = k - N - te, B = k - te;
      if (f.current = b.length ? { bars: b, slot: z / b.length, padL: ue } : null, !b.length) {
        P.fillStyle = a.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", I / 2, k / 2);
        return;
      }
      const D = z / b.length, K = Math.max(...b.map((Q) => Math.abs(Q.v))) || 1, fe = (_ - 13) / K;
      P.textBaseline = "middle";
      for (const Q of s0(0, K, 4)) {
        if (Q <= 0) continue;
        const Y = B - Q * fe;
        P.strokeStyle = a.gridSoft, P.beginPath(), P.moveTo(ue, Y), P.lineTo(I - H, Y), P.stroke(), P.fillStyle = a.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((Q / 1e8).toFixed(Q / 1e8 >= 10 ? 0 : 1) + "亿", ue - 4, Y);
      }
      P.strokeStyle = a.axisLine, P.beginPath(), P.moveTo(ue - 2, B + 0.5), P.lineTo(I - H, B + 0.5), P.stroke(), b.forEach((Q, Y) => {
        const ne = Q.v, V = Math.min(D * 0.62, 34), ae = ue + Y * D + (D - V) / 2, Fe = Math.max(2, Math.abs(ne) * fe), Te = B - Fe, ve = ne >= 0 ? W.up : W.down, q = P.createLinearGradient(0, Te, 0, B);
        if (q.addColorStop(0, ve), q.addColorStop(1, ne >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = q, rd(P, ae, Te, V, Fe, 3), P.fill(), h.current === Y && (P.strokeStyle = a.hoverStroke, P.lineWidth = 1, rd(P, ae + 0.5, Te + 0.5, V - 1, Fe, 3), P.stroke()), P.fillStyle = ve, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(Wg(ne), ae + V / 2, Te - 7), Q.pct != null && !isNaN(Q.pct)) {
          const ge = (Q.pct >= 0 ? "+" : "") + Q.pct.toFixed(2) + "%";
          Q.pct >= 0;
          const we = B - Te;
          we >= 16 ? (P.fillStyle = s ? "#ffffff" : a.text, P.font = "bold 8.5px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText(ge, ae + V / 2, Te + we / 2), P.textBaseline = "alphabetic") : (P.fillStyle = s ? "#ffffff" : a.text, P.font = "8.5px sans-serif", P.textAlign = "center", P.textBaseline = "alphabetic", P.fillText(ge, ae + V / 2, Te - 16));
        }
        P.font = "10px sans-serif", P.fillStyle = o[Q.code] || a.text;
        const U = D - 3;
        let J = Q.name;
        if (P.measureText(J).width > U) {
          for (; J.length > 1 && P.measureText(J + "…").width > U; ) J = J.slice(0, -1);
          J += "…";
        }
        P.fillText(J, ae + V / 2, B + 12);
      });
    }
    function d(T) {
      const M = f.current;
      if (!M) return -1;
      const F = p.current, I = F.getBoundingClientRect(), k = Math.floor((T.clientX - I.left - M.padL) / M.slot);
      return k >= 0 && k < M.bars.length ? k : -1;
    }
    function y(T) {
      const M = d(T);
      if (M !== h.current && (h.current = M, v()), M < 0) {
        x.style.display = "none";
        return;
      }
      const F = f.current.bars[M], I = F.v, k = I >= 0 ? "#ef4444" : "#22c55e";
      x.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + F.name + '</span><span style="color:' + a.muted + ';font-size:10px">' + F.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + k + '">' + _c(I) + (F.pct != null && !isNaN(F.pct) ? '<span style="color:' + a.muted + '"> · 涨跌幅 </span><span style="color:' + (F.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (F.pct >= 0 ? "+" : "") + F.pct.toFixed(2) + "%</span>" : "") + "</div>" + (F.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + a.muted + '">主力净流入占比 </span><span style="color:' + k + '">' + F.ratio.toFixed(2) + "%</span></div>" : ""), x.style.display = "block";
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
  }, [r, l, o, a]), /* @__PURE__ */ R.jsxs("div", { style: { flex: "1 1 0", minHeight: 0, display: "flex", flexDirection: "column", background: W.card, border: "1px solid " + W.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ R.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + W.borderSoft }, children: [
      /* @__PURE__ */ R.jsx("span", { title: "红=净流入 绿=净流出", style: { width: 14, height: 8, borderRadius: 2, flex: "none", background: "linear-gradient(90deg,#ef4444 50%,#22c55e 50%)" } }),
      /* @__PURE__ */ R.jsx("span", { style: { fontSize: 11.5, fontWeight: 600 }, children: t }),
      /* @__PURE__ */ R.jsx("span", { style: { marginLeft: "auto", fontSize: 10, color: W.muted }, children: n })
    ] }),
    /* @__PURE__ */ R.jsxs("div", { ref: u, style: { position: "relative", flex: "1 1 auto", minHeight: 0 }, children: [
      /* @__PURE__ */ R.jsx("canvas", { ref: p, style: { display: "block", width: "100%", height: "100%", cursor: "pointer" } }),
      /* @__PURE__ */ R.jsx("div", { ref: c, style: {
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
function Vg() {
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
      if (E && E.date === os() && E.industry) return { industry: E.industry, concepts: E.concepts };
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
  const [S, T] = X.useState(""), [M, F] = X.useState(!1), [I, k] = X.useState(!1), P = X.useRef({}), b = X.useRef(0), ue = X.useRef(!1), H = X.useRef({ industry: null, concept: null }), N = X.useRef(null), [te, z] = X.useState(null), [_, B] = X.useState(null), [D, K] = X.useState(() => {
    try {
      const E = localStorage.getItem("moneyflow.theme");
      if (E === "dark" || E === "light") return E;
    } catch {
    }
    return "host";
  }), fe = X.useRef(0);
  function Q(E) {
    P.current[E] || (P.current[E] = Jf[b.current++ % Jf.length]);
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
    const j = await Xr("/api/curve?kind=" + E), G = {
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
          const le = await Xr("/em/fflow?secid=90." + ie + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: ie, rows: le && le.rows || [] };
        }))).filter((ie) => ie.rows.length);
        if (!ze.length) return;
        o((ie) => {
          const le = {};
          return ie.forEach((Qe) => {
            le[Qe.t] = { ...Qe.data };
          }), ze.forEach(({ code: Qe, rows: Wn }) => {
            Wn.forEach((Rl) => {
              const Er = String(Rl.date || ""), dn = Math.floor(new Date(Er.replace(" ", "T")).getTime() / 1e3);
              le[dn] || (le[dn] = {}), le[dn][Qe] = Number(Rl.main) || 0;
            });
          }), Object.keys(le).map(Number).sort((Qe, Wn) => Qe - Wn).map((Qe) => ({ t: Qe, data: le[Qe] }));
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
      ...Ct
    ])];
    if (!A.length) return;
    const j = A.slice().sort().join(","), G = ae.current[E];
    if (G && G.boards === j) {
      Y(G.snap);
      return;
    }
    V.current = !0;
    try {
      const ze = (await Promise.all(A.map(async (Ye) => {
        const Vn = await Xr("/em/fflow?secid=90." + Ye + "&klt=5&lmt=200", 15e3).catch(() => null);
        return { code: Ye, rows: Vn && Vn.rows || [] };
      }))).filter((Ye) => Ye.rows.length);
      if (!ze.length) return;
      const ie = String(ze[0].rows[ze[0].rows.length - 1].date).slice(0, 10), le = {};
      ze.forEach(({ code: Ye, rows: Vn }) => {
        Vn.forEach((Ic) => {
          const Pc = String(Ic.date || "");
          if (!Pc.startsWith(ie)) return;
          const Pa = Math.floor(new Date(Pc.replace(" ", "T")).getTime() / 1e3);
          le[Pa] || (le[Pa] = {}), le[Pa][Ye] = Number(Ic.main) || 0;
        });
      });
      const Qe = Object.keys(le).map(Number).sort((Ye, Vn) => Ye - Vn);
      if (!Qe.length) return;
      const Wn = Qe.filter((Ye) => ze.every(({ code: Vn }) => le[Ye][Vn] != null)), Er = (Wn.length >= 2 ? Wn : Qe).map((Ye) => ({ t: Ye, data: le[Ye] })), dn = {}, Tr = g[E];
      (Tr ? [...Tr.rowsIn, ...Tr.rowsOut] : []).forEach((Ye) => {
        Ye.name && (dn[Ye.code] = Ye.name);
      });
      const Dl = {
        samples: Er,
        names: dn,
        count: Er.length,
        date: ie.replace(/-/g, ""),
        trading: !1
      };
      ae.current[E] = { boards: j, snap: Dl }, Y(Dl);
    } finally {
      V.current = !1;
    }
  }
  async function q() {
    if (!f)
      try {
        const E = await Xr("/api/board-map", 3e4);
        if (E && E.date && E.industry && Object.keys(E.industry).length) {
          const A = { industry: E.industry, concepts: E.concepts || {} };
          h(A);
          try {
            sessionStorage.setItem("moneyflow.boardMap", JSON.stringify({ date: os(), ...A }));
          } catch {
          }
        }
      } catch {
      }
  }
  async function U() {
    const E = ["stock", "industry", "concept"], A = (j, G) => {
      const re = {};
      E.forEach((ze, ie) => {
        const le = j[ie * 2], Qe = j[ie * 2 + 1];
        re[ze] = {
          total: le.total,
          ts: le.ts,
          metric: G ? G(ie) : String(le.metric || "f62"),
          rowsIn: le.rows || [],
          rowsOut: Qe.rows || []
        };
      }), m(re);
    };
    try {
      const j = await Promise.all(E.flatMap((G) => [
        Xr("/api/rank?kind=" + G + "&po=1"),
        Xr("/api/rank?kind=" + G + "&po=0")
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
          U().catch(() => {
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
    ge("industry");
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
    if (!Dg(N.current)) return;
    if (Zf()) {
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
  const Ne = te ?? !0, $ = X.useMemo(() => D === "host" && _ ? _ : Ne ? i0 : a0, [D, _, Ne]);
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
          const re = Rg(G);
          re != null && re < 0.5 === E && (A = Lg(E, j));
        }
      }
    } catch {
    }
    return { night: E, pal: A };
  }
  X.useEffect(() => {
    if (D === "host") {
      const E = ee();
      B(E.pal), z(E.night);
    } else
      B(null), z(D === "dark");
  }, [D]), X.useEffect(() => {
    if (D !== "host") return;
    let E;
    const A = new MutationObserver(() => {
      window.clearTimeout(E), E = window.setTimeout(() => {
        const j = ee();
        B(j.pal), z(j.night);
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
  }, [D]);
  function Ae() {
    const E = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", ra);
    if (E != null)
      try {
        const A = E.trim().replace(/\/+$/, "");
        A ? localStorage.setItem("moneyflow.api", A) : localStorage.removeItem("moneyflow.api"), location.reload();
      } catch {
      }
  }
  function Oe() {
    const E = D === "host" ? "dark" : D === "dark" ? "light" : "host";
    K(E);
    try {
      localStorage.setItem("moneyflow.theme", E);
    } catch {
    }
    if (E === "host") {
      const A = ee();
      B(A.pal), z(A.night);
    } else
      B(null), z(E === "dark");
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
    }), Zf() && ne(E).catch(() => {
    })) : ge(E);
  }
  function Ke(E) {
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
        if (Object.keys(j).length >= zg) return A;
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
  }), rt = {
    background: W.card,
    border: "1px solid " + W.border,
    color: W.text,
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }, Ce = Object.keys(d), Lt = [], Ct = [], Ze = g[e];
  Ze && (Ze.rowsIn.slice(0, 10).forEach((E) => {
    E.main != null && Lt.push(E.code);
  }), Ze.rowsOut.slice(0, 10).forEach((E) => {
    E.main != null && Ct.push(E.code);
  }));
  const vt = [];
  [...Lt, ...Ct, ...Ce].forEach((E) => {
    !w[E] && !vt.includes(E) && vt.push(E);
  }), vt.forEach((E) => Q(E));
  const de = g[n];
  function gt(E, A) {
    const j = g[E];
    if (!j) return [];
    const G = j.metric === "f164", re = (ie) => G ? ie.main5 : ie.main, ze = (ie) => ie.slice(0, A).map((le) => ({ code: le.code, name: le.name, v: re(le), ratio: le.ratio, pct: le.pct })).filter((le) => le.v != null && !isNaN(le.v));
    return [...ze(j.rowsIn), ...ze(j.rowsOut)];
  }
  const Vt = (E, A) => {
    var j;
    return "净流入/净流出 前" + A + (((j = g[E]) == null ? void 0 : j.metric) === "f164" ? " · 5日" : "");
  }, oe = (E) => (A) => ls({ code: A.code, name: A.name }, E), Se = S ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : de ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: W.chip, bc: W.border, fg: W.muted }, ut = { stock: "个股", industry: "行业", concept: "概念" }[n], Mt = (de == null ? void 0 : de.metric) === "f164", en = x === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", Kn = S || (de ? M ? "刷新中…" : `${ut} ${de.total} 个 · 曲线${p && p !== Ag() ? `(${p.slice(4, 6)}-${p.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (Mt ? " · 今日未生成(按5日主力)" : "") + en : "初始化…");
  return /* @__PURE__ */ R.jsxs("div", { ref: N, style: { ...je, height: "100vh", display: "flex", flexDirection: "column", background: W.bg, color: W.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ R.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: W.card, borderBottom: "1px solid " + W.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ R.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: W.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ R.jsx("span", { title: Kn, style: {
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
      }, children: Kn }),
      de && !S && /* @__PURE__ */ R.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: W.text, flex: "none" }, children: [
        "数据日 ",
        os(),
        /* @__PURE__ */ R.jsx("br", {}),
        "更新 ",
        new Date(de.ts * 1e3).toLocaleTimeString(),
        " · ",
        /* @__PURE__ */ R.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
          /* @__PURE__ */ R.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: I ? "#22c55e" : "#8b93a3", display: "inline-block" } }),
          /* @__PURE__ */ R.jsx("span", { style: { color: I ? W.text : W.muted }, children: I ? "实时中" : "已收盘" })
        ] })
      ] }),
      /* @__PURE__ */ R.jsx("span", { style: { flex: 1, minWidth: 8 } }),
      /* @__PURE__ */ R.jsx("span", { style: { fontSize: 11, color: W.muted, flex: "none" }, children: "曲线" }),
      /* @__PURE__ */ R.jsx("div", { style: { display: "inline-flex", border: "1px solid " + W.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["industry", "concept"].map((E) => /* @__PURE__ */ R.jsx("button", { style: He(e === E), onClick: () => $e(E), children: E === "industry" ? "行业" : "概念" }, E)) }),
      /* @__PURE__ */ R.jsx("span", { style: { width: 1, height: 18, background: W.border, flex: "none" } }),
      /* @__PURE__ */ R.jsx("span", { style: { fontSize: 11, color: W.muted, flex: "none" }, children: "排行" }),
      /* @__PURE__ */ R.jsx("div", { style: { display: "inline-flex", border: "1px solid " + W.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["stock", "industry", "concept"].map((E) => /* @__PURE__ */ R.jsx("button", { style: He(n === E), onClick: () => Ke(E), children: E === "stock" ? "个股" : E === "industry" ? "行业" : "概念" }, E)) }),
      /* @__PURE__ */ R.jsx(
        "button",
        {
          style: { ...rt, ...D === "host" ? { borderColor: $.accent, color: $.text, background: $.chip } : {} },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环切换 (独立于面板, 不影响面板)",
          onClick: Oe,
          children: D === "host" ? "🖥 跟随面板" : Ne ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ R.jsx("button", { style: rt, title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", onClick: Ae, children: "⚙ 代理" }),
      /* @__PURE__ */ R.jsx("button", { style: rt, disabled: M, onClick: () => ge(), children: "立即刷新" })
    ] }),
    /* @__PURE__ */ R.jsxs("div", { style: { flex: "1 1 auto", minHeight: 0, margin: "8px 12px 0", display: "flex", gap: 8 }, children: [
      /* @__PURE__ */ R.jsx(
        Kg,
        {
          samples: l,
          selKeys: vt,
          colors: P.current,
          names: i,
          pal: $,
          onToggle: ke,
          emptyHint: s === 0 ? I ? "交易时段 9:25 起每 30s 采样，今日曲线积累中" : "暂无最近交易日的曲线样本" : "点榜单行末「+」加入曲线（行业/概念）"
        }
      ),
      /* @__PURE__ */ R.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        /* @__PURE__ */ R.jsx(
          is,
          {
            title: "行业资金流",
            note: Vt("industry", 5),
            bars: gt("industry", 5),
            sel: d,
            selColors: P.current,
            onOpen: oe("industry"),
            pal: $,
            night: Ne
          }
        ),
        /* @__PURE__ */ R.jsx(
          is,
          {
            title: "概念资金流",
            note: Vt("concept", 5),
            bars: gt("concept", 5),
            sel: d,
            selColors: P.current,
            onOpen: oe("concept"),
            pal: $,
            night: Ne
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ R.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ R.jsx(
      is,
      {
        title: "个股资金流",
        note: Vt("stock", 15),
        bars: gt("stock", 15),
        sel: d,
        selColors: P.current,
        onOpen: oe("stock"),
        pal: $,
        night: Ne
      }
    ) }),
    /* @__PURE__ */ R.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: de ? /* @__PURE__ */ R.jsxs(R.Fragment, { children: [
      /* @__PURE__ */ R.jsx(
        nd,
        {
          title: "净流入榜",
          rows: de.rowsIn,
          metric: de.metric,
          kind: n,
          sel: d,
          colors: P.current,
          onToggle: st,
          boardMap: f,
          onOpen: (E) => ls(E, n)
        }
      ),
      /* @__PURE__ */ R.jsx(
        nd,
        {
          title: "净流出榜",
          rows: de.rowsOut,
          metric: de.metric,
          kind: n,
          sel: d,
          colors: P.current,
          onToggle: st,
          boardMap: f,
          onOpen: (E) => ls(E, n)
        }
      )
    ] }) : /* @__PURE__ */ R.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + W.borderSoft, borderRadius: 10, background: W.card, color: W.muted, fontSize: 13 }, children: S ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ R.jsxs("div", { style: { flex: "none", textAlign: "center", color: W.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ R.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Ae, children: ra }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const $g = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = vh(e);
        return t.render(/* @__PURE__ */ R.jsx(Vg, {})), () => t.unmount();
      }
    }
  ],
  navigation: [
    { id: "moneyflow", routeId: "moneyflow", label: "实时资金流", icon: "Activity" }
  ]
};
export {
  $g as default
};
