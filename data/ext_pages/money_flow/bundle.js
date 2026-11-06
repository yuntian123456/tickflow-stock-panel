var ra = { exports: {} }, Kl = {}, la = { exports: {} }, Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fr = Symbol.for("react.element"), Ef = Symbol.for("react.portal"), Cf = Symbol.for("react.fragment"), _f = Symbol.for("react.strict_mode"), Tf = Symbol.for("react.profiler"), Nf = Symbol.for("react.provider"), Pf = Symbol.for("react.context"), zf = Symbol.for("react.forward_ref"), Rf = Symbol.for("react.suspense"), Lf = Symbol.for("react.memo"), jf = Symbol.for("react.lazy"), $u = Symbol.iterator;
function Mf(e) {
  return e === null || typeof e != "object" ? null : (e = $u && e[$u] || e["@@iterator"], typeof e == "function" ? e : null);
}
var oa = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, ia = Object.assign, ua = {};
function Gn(e, t, n) {
  this.props = e, this.context = t, this.refs = ua, this.updater = n || oa;
}
Gn.prototype.isReactComponent = {};
Gn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Gn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function sa() {
}
sa.prototype = Gn.prototype;
function Hi(e, t, n) {
  this.props = e, this.context = t, this.refs = ua, this.updater = n || oa;
}
var Vi = Hi.prototype = new sa();
Vi.constructor = Hi;
ia(Vi, Gn.prototype);
Vi.isPureReactComponent = !0;
var Hu = Array.isArray, aa = Object.prototype.hasOwnProperty, Wi = { current: null }, ca = { key: !0, ref: !0, __self: !0, __source: !0 };
function fa(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) aa.call(t, r) && !ca.hasOwnProperty(r) && (l[r] = t[r]);
  var u = arguments.length - 2;
  if (u === 1) l.children = n;
  else if (1 < u) {
    for (var s = Array(u), c = 0; c < u; c++) s[c] = arguments[c + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in u = e.defaultProps, u) l[r] === void 0 && (l[r] = u[r]);
  return { $$typeof: Fr, type: e, key: o, ref: i, props: l, _owner: Wi.current };
}
function If(e, t) {
  return { $$typeof: Fr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Qi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Fr;
}
function Of(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Vu = /\/+/g;
function xo(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Of("" + e.key) : t.toString(36);
}
function al(e, t, n, r, l) {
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
        case Fr:
        case Ef:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + xo(i, 0) : r, Hu(l) ? (n = "", e != null && (n = e.replace(Vu, "$&/") + "/"), al(l, t, n, "", function(c) {
    return c;
  })) : l != null && (Qi(l) && (l = If(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Vu, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Hu(e)) for (var u = 0; u < e.length; u++) {
    o = e[u];
    var s = r + xo(o, u);
    i += al(o, t, n, s, l);
  }
  else if (s = Mf(e), typeof s == "function") for (e = s.call(e), u = 0; !(o = e.next()).done; ) o = o.value, s = r + xo(o, u++), i += al(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Qr(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return al(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function Df(e) {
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
var Ue = { current: null }, cl = { transition: null }, Ff = { ReactCurrentDispatcher: Ue, ReactCurrentBatchConfig: cl, ReactCurrentOwner: Wi };
function da() {
  throw Error("act(...) is not supported in production builds of React.");
}
Y.Children = { map: Qr, forEach: function(e, t, n) {
  Qr(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Qr(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Qr(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Qi(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
Y.Component = Gn;
Y.Fragment = Cf;
Y.Profiler = Tf;
Y.PureComponent = Hi;
Y.StrictMode = _f;
Y.Suspense = Rf;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ff;
Y.act = da;
Y.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = ia({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = Wi.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
    for (s in t) aa.call(t, s) && !ca.hasOwnProperty(s) && (r[s] = t[s] === void 0 && u !== void 0 ? u[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    u = Array(s);
    for (var c = 0; c < s; c++) u[c] = arguments[c + 2];
    r.children = u;
  }
  return { $$typeof: Fr, type: e.type, key: l, ref: o, props: r, _owner: i };
};
Y.createContext = function(e) {
  return e = { $$typeof: Pf, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Nf, _context: e }, e.Consumer = e;
};
Y.createElement = fa;
Y.createFactory = function(e) {
  var t = fa.bind(null, e);
  return t.type = e, t;
};
Y.createRef = function() {
  return { current: null };
};
Y.forwardRef = function(e) {
  return { $$typeof: zf, render: e };
};
Y.isValidElement = Qi;
Y.lazy = function(e) {
  return { $$typeof: jf, _payload: { _status: -1, _result: e }, _init: Df };
};
Y.memo = function(e, t) {
  return { $$typeof: Lf, type: e, compare: t === void 0 ? null : t };
};
Y.startTransition = function(e) {
  var t = cl.transition;
  cl.transition = {};
  try {
    e();
  } finally {
    cl.transition = t;
  }
};
Y.unstable_act = da;
Y.useCallback = function(e, t) {
  return Ue.current.useCallback(e, t);
};
Y.useContext = function(e) {
  return Ue.current.useContext(e);
};
Y.useDebugValue = function() {
};
Y.useDeferredValue = function(e) {
  return Ue.current.useDeferredValue(e);
};
Y.useEffect = function(e, t) {
  return Ue.current.useEffect(e, t);
};
Y.useId = function() {
  return Ue.current.useId();
};
Y.useImperativeHandle = function(e, t, n) {
  return Ue.current.useImperativeHandle(e, t, n);
};
Y.useInsertionEffect = function(e, t) {
  return Ue.current.useInsertionEffect(e, t);
};
Y.useLayoutEffect = function(e, t) {
  return Ue.current.useLayoutEffect(e, t);
};
Y.useMemo = function(e, t) {
  return Ue.current.useMemo(e, t);
};
Y.useReducer = function(e, t, n) {
  return Ue.current.useReducer(e, t, n);
};
Y.useRef = function(e) {
  return Ue.current.useRef(e);
};
Y.useState = function(e) {
  return Ue.current.useState(e);
};
Y.useSyncExternalStore = function(e, t, n) {
  return Ue.current.useSyncExternalStore(e, t, n);
};
Y.useTransition = function() {
  return Ue.current.useTransition();
};
Y.version = "18.3.1";
la.exports = Y;
var A = la.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Af = A, Bf = Symbol.for("react.element"), Uf = Symbol.for("react.fragment"), $f = Object.prototype.hasOwnProperty, Hf = Af.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Vf = { key: !0, ref: !0, __self: !0, __source: !0 };
function pa(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) $f.call(t, r) && !Vf.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Bf, type: e, key: o, ref: i, props: l, _owner: Hf.current };
}
Kl.Fragment = Uf;
Kl.jsx = pa;
Kl.jsxs = pa;
ra.exports = Kl;
var T = ra.exports, ma = { exports: {} }, et = {}, ha = { exports: {} }, va = {};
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
  function t(N, D) {
    var M = N.length;
    N.push(D);
    e: for (; 0 < M; ) {
      var U = M - 1 >>> 1, J = N[U];
      if (0 < l(J, D)) N[U] = D, N[M] = J, M = U;
      else break e;
    }
  }
  function n(N) {
    return N.length === 0 ? null : N[0];
  }
  function r(N) {
    if (N.length === 0) return null;
    var D = N[0], M = N.pop();
    if (M !== D) {
      N[0] = M;
      e: for (var U = 0, J = N.length, ge = J >>> 1; U < ge; ) {
        var V = 2 * (U + 1) - 1, W = N[V], X = V + 1, Z = N[X];
        if (0 > l(W, M)) X < J && 0 > l(Z, W) ? (N[U] = Z, N[X] = M, U = X) : (N[U] = W, N[V] = M, U = V);
        else if (X < J && 0 > l(Z, M)) N[U] = Z, N[X] = M, U = X;
        else break e;
      }
    }
    return D;
  }
  function l(N, D) {
    var M = N.sortIndex - D.sortIndex;
    return M !== 0 ? M : N.id - D.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var i = Date, u = i.now();
    e.unstable_now = function() {
      return i.now() - u;
    };
  }
  var s = [], c = [], h = 1, v = null, p = 3, S = !1, w = !1, x = !1, R = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, a = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function d(N) {
    for (var D = n(c); D !== null; ) {
      if (D.callback === null) r(c);
      else if (D.startTime <= N) r(c), D.sortIndex = D.expirationTime, t(s, D);
      else break;
      D = n(c);
    }
  }
  function y(N) {
    if (x = !1, d(N), !w) if (n(s) !== null) w = !0, G(z);
    else {
      var D = n(c);
      D !== null && re(y, D.startTime - N);
    }
  }
  function z(N, D) {
    w = !1, x && (x = !1, f(C), C = -1), S = !0;
    var M = p;
    try {
      for (d(D), v = n(s); v !== null && (!(v.expirationTime > D) || N && !g()); ) {
        var U = v.callback;
        if (typeof U == "function") {
          v.callback = null, p = v.priorityLevel;
          var J = U(v.expirationTime <= D);
          D = e.unstable_now(), typeof J == "function" ? v.callback = J : v === n(s) && r(s), d(D);
        } else r(s);
        v = n(s);
      }
      if (v !== null) var ge = !0;
      else {
        var V = n(c);
        V !== null && re(y, V.startTime - D), ge = !1;
      }
      return ge;
    } finally {
      v = null, p = M, S = !1;
    }
  }
  var _ = !1, E = null, C = -1, O = 5, L = -1;
  function g() {
    return !(e.unstable_now() - L < O);
  }
  function P() {
    if (E !== null) {
      var N = e.unstable_now();
      L = N;
      var D = !0;
      try {
        D = E(!0, N);
      } finally {
        D ? K() : (_ = !1, E = null);
      }
    } else _ = !1;
  }
  var K;
  if (typeof a == "function") K = function() {
    a(P);
  };
  else if (typeof MessageChannel < "u") {
    var pe = new MessageChannel(), q = pe.port2;
    pe.port1.onmessage = P, K = function() {
      q.postMessage(null);
    };
  } else K = function() {
    R(P, 0);
  };
  function G(N) {
    E = N, _ || (_ = !0, K());
  }
  function re(N, D) {
    C = R(function() {
      N(e.unstable_now());
    }, D);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(N) {
    N.callback = null;
  }, e.unstable_continueExecution = function() {
    w || S || (w = !0, G(z));
  }, e.unstable_forceFrameRate = function(N) {
    0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : O = 0 < N ? Math.floor(1e3 / N) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(N) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var D = 3;
        break;
      default:
        D = p;
    }
    var M = p;
    p = D;
    try {
      return N();
    } finally {
      p = M;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(N, D) {
    switch (N) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        N = 3;
    }
    var M = p;
    p = N;
    try {
      return D();
    } finally {
      p = M;
    }
  }, e.unstable_scheduleCallback = function(N, D, M) {
    var U = e.unstable_now();
    switch (typeof M == "object" && M !== null ? (M = M.delay, M = typeof M == "number" && 0 < M ? U + M : U) : M = U, N) {
      case 1:
        var J = -1;
        break;
      case 2:
        J = 250;
        break;
      case 5:
        J = 1073741823;
        break;
      case 4:
        J = 1e4;
        break;
      default:
        J = 5e3;
    }
    return J = M + J, N = { id: h++, callback: D, priorityLevel: N, startTime: M, expirationTime: J, sortIndex: -1 }, M > U ? (N.sortIndex = M, t(c, N), n(s) === null && N === n(c) && (x ? (f(C), C = -1) : x = !0, re(y, M - U))) : (N.sortIndex = J, t(s, N), w || S || (w = !0, G(z))), N;
  }, e.unstable_shouldYield = g, e.unstable_wrapCallback = function(N) {
    var D = p;
    return function() {
      var M = p;
      p = D;
      try {
        return N.apply(this, arguments);
      } finally {
        p = M;
      }
    };
  };
})(va);
ha.exports = va;
var Wf = ha.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qf = A, be = Wf;
function k(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var ga = /* @__PURE__ */ new Set(), xr = {};
function gn(e, t) {
  Hn(e, t), Hn(e + "Capture", t);
}
function Hn(e, t) {
  for (xr[e] = t, e = 0; e < t.length; e++) ga.add(t[e]);
}
var zt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Jo = Object.prototype.hasOwnProperty, Kf = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Wu = {}, Qu = {};
function Yf(e) {
  return Jo.call(Qu, e) ? !0 : Jo.call(Wu, e) ? !1 : Kf.test(e) ? Qu[e] = !0 : (Wu[e] = !0, !1);
}
function Xf(e, t, n, r) {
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
function Gf(e, t, n, r) {
  if (t === null || typeof t > "u" || Xf(e, t, n, r)) return !0;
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
var Ki = /[\-:]([a-z])/g;
function Yi(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Ki,
    Yi
  );
  Re[t] = new $e(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Ki, Yi);
  Re[t] = new $e(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Ki, Yi);
  Re[t] = new $e(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Re[e] = new $e(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Re.xlinkHref = new $e("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Re[e] = new $e(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Xi(e, t, n, r) {
  var l = Re.hasOwnProperty(t) ? Re[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Gf(t, n, l, r) && (n = null), r || l === null ? Yf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Mt = Qf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Kr = Symbol.for("react.element"), Cn = Symbol.for("react.portal"), _n = Symbol.for("react.fragment"), Gi = Symbol.for("react.strict_mode"), Zo = Symbol.for("react.profiler"), ya = Symbol.for("react.provider"), wa = Symbol.for("react.context"), Ji = Symbol.for("react.forward_ref"), qo = Symbol.for("react.suspense"), bo = Symbol.for("react.suspense_list"), Zi = Symbol.for("react.memo"), Ft = Symbol.for("react.lazy"), xa = Symbol.for("react.offscreen"), Ku = Symbol.iterator;
function bn(e) {
  return e === null || typeof e != "object" ? null : (e = Ku && e[Ku] || e["@@iterator"], typeof e == "function" ? e : null);
}
var de = Object.assign, So;
function ur(e) {
  if (So === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    So = t && t[1] || "";
  }
  return `
` + So + e;
}
var ko = !1;
function Eo(e, t) {
  if (!e || ko) return "";
  ko = !0;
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
`), i = l.length - 1, u = o.length - 1; 1 <= i && 0 <= u && l[i] !== o[u]; ) u--;
      for (; 1 <= i && 0 <= u; i--, u--) if (l[i] !== o[u]) {
        if (i !== 1 || u !== 1)
          do
            if (i--, u--, 0 > u || l[i] !== o[u]) {
              var s = `
` + l[i].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= i && 0 <= u);
        break;
      }
    }
  } finally {
    ko = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? ur(e) : "";
}
function Jf(e) {
  switch (e.tag) {
    case 5:
      return ur(e.type);
    case 16:
      return ur("Lazy");
    case 13:
      return ur("Suspense");
    case 19:
      return ur("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Eo(e.type, !1), e;
    case 11:
      return e = Eo(e.type.render, !1), e;
    case 1:
      return e = Eo(e.type, !0), e;
    default:
      return "";
  }
}
function ei(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case _n:
      return "Fragment";
    case Cn:
      return "Portal";
    case Zo:
      return "Profiler";
    case Gi:
      return "StrictMode";
    case qo:
      return "Suspense";
    case bo:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case wa:
      return (e.displayName || "Context") + ".Consumer";
    case ya:
      return (e._context.displayName || "Context") + ".Provider";
    case Ji:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Zi:
      return t = e.displayName || null, t !== null ? t : ei(e.type) || "Memo";
    case Ft:
      t = e._payload, e = e._init;
      try {
        return ei(e(t));
      } catch {
      }
  }
  return null;
}
function Zf(e) {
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
      return ei(t);
    case 8:
      return t === Gi ? "StrictMode" : "Mode";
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
function Zt(e) {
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
function Sa(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function qf(e) {
  var t = Sa(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Yr(e) {
  e._valueTracker || (e._valueTracker = qf(e));
}
function ka(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Sa(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Sl(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ti(e, t) {
  var n = t.checked;
  return de({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Yu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Zt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Ea(e, t) {
  t = t.checked, t != null && Xi(e, "checked", t, !1);
}
function ni(e, t) {
  Ea(e, t);
  var n = Zt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? ri(e, t.type, n) : t.hasOwnProperty("defaultValue") && ri(e, t.type, Zt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Xu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function ri(e, t, n) {
  (t !== "number" || Sl(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var sr = Array.isArray;
function Dn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Zt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function li(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(k(91));
  return de({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Gu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(k(92));
      if (sr(n)) {
        if (1 < n.length) throw Error(k(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Zt(n) };
}
function Ca(e, t) {
  var n = Zt(t.value), r = Zt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ju(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function _a(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function oi(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? _a(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Xr, Ta = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Xr = Xr || document.createElement("div"), Xr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Xr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Sr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var fr = {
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
}, bf = ["Webkit", "ms", "Moz", "O"];
Object.keys(fr).forEach(function(e) {
  bf.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), fr[t] = fr[e];
  });
});
function Na(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || fr.hasOwnProperty(e) && fr[e] ? ("" + t).trim() : t + "px";
}
function Pa(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Na(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var ed = de({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ii(e, t) {
  if (t) {
    if (ed[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(k(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(k(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(k(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(k(62));
  }
}
function ui(e, t) {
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
var si = null;
function qi(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var ai = null, Fn = null, An = null;
function Zu(e) {
  if (e = Ur(e)) {
    if (typeof ai != "function") throw Error(k(280));
    var t = e.stateNode;
    t && (t = Zl(t), ai(e.stateNode, e.type, t));
  }
}
function za(e) {
  Fn ? An ? An.push(e) : An = [e] : Fn = e;
}
function Ra() {
  if (Fn) {
    var e = Fn, t = An;
    if (An = Fn = null, Zu(e), t) for (e = 0; e < t.length; e++) Zu(t[e]);
  }
}
function La(e, t) {
  return e(t);
}
function ja() {
}
var Co = !1;
function Ma(e, t, n) {
  if (Co) return e(t, n);
  Co = !0;
  try {
    return La(e, t, n);
  } finally {
    Co = !1, (Fn !== null || An !== null) && (ja(), Ra());
  }
}
function kr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Zl(n);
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
  if (n && typeof n != "function") throw Error(k(231, t, typeof n));
  return n;
}
var ci = !1;
if (zt) try {
  var er = {};
  Object.defineProperty(er, "passive", { get: function() {
    ci = !0;
  } }), window.addEventListener("test", er, er), window.removeEventListener("test", er, er);
} catch {
  ci = !1;
}
function td(e, t, n, r, l, o, i, u, s) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (h) {
    this.onError(h);
  }
}
var dr = !1, kl = null, El = !1, fi = null, nd = { onError: function(e) {
  dr = !0, kl = e;
} };
function rd(e, t, n, r, l, o, i, u, s) {
  dr = !1, kl = null, td.apply(nd, arguments);
}
function ld(e, t, n, r, l, o, i, u, s) {
  if (rd.apply(this, arguments), dr) {
    if (dr) {
      var c = kl;
      dr = !1, kl = null;
    } else throw Error(k(198));
    El || (El = !0, fi = c);
  }
}
function yn(e) {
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
function Ia(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function qu(e) {
  if (yn(e) !== e) throw Error(k(188));
}
function od(e) {
  var t = e.alternate;
  if (!t) {
    if (t = yn(e), t === null) throw Error(k(188));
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
        if (o === n) return qu(l), e;
        if (o === r) return qu(l), t;
        o = o.sibling;
      }
      throw Error(k(188));
    }
    if (n.return !== r.return) n = l, r = o;
    else {
      for (var i = !1, u = l.child; u; ) {
        if (u === n) {
          i = !0, n = l, r = o;
          break;
        }
        if (u === r) {
          i = !0, r = l, n = o;
          break;
        }
        u = u.sibling;
      }
      if (!i) {
        for (u = o.child; u; ) {
          if (u === n) {
            i = !0, n = o, r = l;
            break;
          }
          if (u === r) {
            i = !0, r = o, n = l;
            break;
          }
          u = u.sibling;
        }
        if (!i) throw Error(k(189));
      }
    }
    if (n.alternate !== r) throw Error(k(190));
  }
  if (n.tag !== 3) throw Error(k(188));
  return n.stateNode.current === n ? e : t;
}
function Oa(e) {
  return e = od(e), e !== null ? Da(e) : null;
}
function Da(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Da(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Fa = be.unstable_scheduleCallback, bu = be.unstable_cancelCallback, id = be.unstable_shouldYield, ud = be.unstable_requestPaint, ve = be.unstable_now, sd = be.unstable_getCurrentPriorityLevel, bi = be.unstable_ImmediatePriority, Aa = be.unstable_UserBlockingPriority, Cl = be.unstable_NormalPriority, ad = be.unstable_LowPriority, Ba = be.unstable_IdlePriority, Yl = null, kt = null;
function cd(e) {
  if (kt && typeof kt.onCommitFiberRoot == "function") try {
    kt.onCommitFiberRoot(Yl, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var ht = Math.clz32 ? Math.clz32 : pd, fd = Math.log, dd = Math.LN2;
function pd(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (fd(e) / dd | 0) | 0;
}
var Gr = 64, Jr = 4194304;
function ar(e) {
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
function _l(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var u = i & ~l;
    u !== 0 ? r = ar(u) : (o &= i, o !== 0 && (r = ar(o)));
  } else i = n & ~l, i !== 0 ? r = ar(i) : o !== 0 && (r = ar(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - ht(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function md(e, t) {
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
function hd(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - ht(o), u = 1 << i, s = l[i];
    s === -1 ? (!(u & n) || u & r) && (l[i] = md(u, t)) : s <= t && (e.expiredLanes |= u), o &= ~u;
  }
}
function di(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Ua() {
  var e = Gr;
  return Gr <<= 1, !(Gr & 4194240) && (Gr = 64), e;
}
function _o(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ar(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ht(t), e[t] = n;
}
function vd(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - ht(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function eu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - ht(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var te = 0;
function $a(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Ha, tu, Va, Wa, Qa, pi = !1, Zr = [], Vt = null, Wt = null, Qt = null, Er = /* @__PURE__ */ new Map(), Cr = /* @__PURE__ */ new Map(), Bt = [], gd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function es(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Vt = null;
      break;
    case "dragenter":
    case "dragleave":
      Wt = null;
      break;
    case "mouseover":
    case "mouseout":
      Qt = null;
      break;
    case "pointerover":
    case "pointerout":
      Er.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Cr.delete(t.pointerId);
  }
}
function tr(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Ur(t), t !== null && tu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function yd(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return Vt = tr(Vt, e, t, n, r, l), !0;
    case "dragenter":
      return Wt = tr(Wt, e, t, n, r, l), !0;
    case "mouseover":
      return Qt = tr(Qt, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return Er.set(o, tr(Er.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, Cr.set(o, tr(Cr.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Ka(e) {
  var t = un(e.target);
  if (t !== null) {
    var n = yn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Ia(n), t !== null) {
          e.blockedOn = t, Qa(e.priority, function() {
            Va(n);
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
function fl(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = mi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      si = r, n.target.dispatchEvent(r), si = null;
    } else return t = Ur(n), t !== null && tu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function ts(e, t, n) {
  fl(e) && n.delete(t);
}
function wd() {
  pi = !1, Vt !== null && fl(Vt) && (Vt = null), Wt !== null && fl(Wt) && (Wt = null), Qt !== null && fl(Qt) && (Qt = null), Er.forEach(ts), Cr.forEach(ts);
}
function nr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, pi || (pi = !0, be.unstable_scheduleCallback(be.unstable_NormalPriority, wd)));
}
function _r(e) {
  function t(l) {
    return nr(l, e);
  }
  if (0 < Zr.length) {
    nr(Zr[0], e);
    for (var n = 1; n < Zr.length; n++) {
      var r = Zr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Vt !== null && nr(Vt, e), Wt !== null && nr(Wt, e), Qt !== null && nr(Qt, e), Er.forEach(t), Cr.forEach(t), n = 0; n < Bt.length; n++) r = Bt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Bt.length && (n = Bt[0], n.blockedOn === null); ) Ka(n), n.blockedOn === null && Bt.shift();
}
var Bn = Mt.ReactCurrentBatchConfig, Tl = !0;
function xd(e, t, n, r) {
  var l = te, o = Bn.transition;
  Bn.transition = null;
  try {
    te = 1, nu(e, t, n, r);
  } finally {
    te = l, Bn.transition = o;
  }
}
function Sd(e, t, n, r) {
  var l = te, o = Bn.transition;
  Bn.transition = null;
  try {
    te = 4, nu(e, t, n, r);
  } finally {
    te = l, Bn.transition = o;
  }
}
function nu(e, t, n, r) {
  if (Tl) {
    var l = mi(e, t, n, r);
    if (l === null) Oo(e, t, r, Nl, n), es(e, r);
    else if (yd(l, e, t, n, r)) r.stopPropagation();
    else if (es(e, r), t & 4 && -1 < gd.indexOf(e)) {
      for (; l !== null; ) {
        var o = Ur(l);
        if (o !== null && Ha(o), o = mi(e, t, n, r), o === null && Oo(e, t, r, Nl, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Oo(e, t, r, null, n);
  }
}
var Nl = null;
function mi(e, t, n, r) {
  if (Nl = null, e = qi(r), e = un(e), e !== null) if (t = yn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Ia(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Nl = e, null;
}
function Ya(e) {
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
      switch (sd()) {
        case bi:
          return 1;
        case Aa:
          return 4;
        case Cl:
        case ad:
          return 16;
        case Ba:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var $t = null, ru = null, dl = null;
function Xa() {
  if (dl) return dl;
  var e, t = ru, n = t.length, r, l = "value" in $t ? $t.value : $t.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return dl = l.slice(e, 1 < r ? 1 - r : void 0);
}
function pl(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function qr() {
  return !0;
}
function ns() {
  return !1;
}
function tt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(o) : o[u]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? qr : ns, this.isPropagationStopped = ns, this;
  }
  return de(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = qr);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = qr);
  }, persist: function() {
  }, isPersistent: qr }), t;
}
var Jn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, lu = tt(Jn), Br = de({}, Jn, { view: 0, detail: 0 }), kd = tt(Br), To, No, rr, Xl = de({}, Br, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ou, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== rr && (rr && e.type === "mousemove" ? (To = e.screenX - rr.screenX, No = e.screenY - rr.screenY) : No = To = 0, rr = e), To);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : No;
} }), rs = tt(Xl), Ed = de({}, Xl, { dataTransfer: 0 }), Cd = tt(Ed), _d = de({}, Br, { relatedTarget: 0 }), Po = tt(_d), Td = de({}, Jn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Nd = tt(Td), Pd = de({}, Jn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), zd = tt(Pd), Rd = de({}, Jn, { data: 0 }), ls = tt(Rd), Ld = {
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
}, jd = {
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
}, Md = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Id(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Md[e]) ? !!t[e] : !1;
}
function ou() {
  return Id;
}
var Od = de({}, Br, { key: function(e) {
  if (e.key) {
    var t = Ld[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = pl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? jd[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ou, charCode: function(e) {
  return e.type === "keypress" ? pl(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? pl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Dd = tt(Od), Fd = de({}, Xl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), os = tt(Fd), Ad = de({}, Br, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ou }), Bd = tt(Ad), Ud = de({}, Jn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), $d = tt(Ud), Hd = de({}, Xl, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Vd = tt(Hd), Wd = [9, 13, 27, 32], iu = zt && "CompositionEvent" in window, pr = null;
zt && "documentMode" in document && (pr = document.documentMode);
var Qd = zt && "TextEvent" in window && !pr, Ga = zt && (!iu || pr && 8 < pr && 11 >= pr), is = " ", us = !1;
function Ja(e, t) {
  switch (e) {
    case "keyup":
      return Wd.indexOf(t.keyCode) !== -1;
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
function Za(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Tn = !1;
function Kd(e, t) {
  switch (e) {
    case "compositionend":
      return Za(t);
    case "keypress":
      return t.which !== 32 ? null : (us = !0, is);
    case "textInput":
      return e = t.data, e === is && us ? null : e;
    default:
      return null;
  }
}
function Yd(e, t) {
  if (Tn) return e === "compositionend" || !iu && Ja(e, t) ? (e = Xa(), dl = ru = $t = null, Tn = !1, e) : null;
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
      return Ga && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Xd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function ss(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Xd[e.type] : t === "textarea";
}
function qa(e, t, n, r) {
  za(r), t = Pl(t, "onChange"), 0 < t.length && (n = new lu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var mr = null, Tr = null;
function Gd(e) {
  ac(e, 0);
}
function Gl(e) {
  var t = zn(e);
  if (ka(t)) return e;
}
function Jd(e, t) {
  if (e === "change") return t;
}
var ba = !1;
if (zt) {
  var zo;
  if (zt) {
    var Ro = "oninput" in document;
    if (!Ro) {
      var as = document.createElement("div");
      as.setAttribute("oninput", "return;"), Ro = typeof as.oninput == "function";
    }
    zo = Ro;
  } else zo = !1;
  ba = zo && (!document.documentMode || 9 < document.documentMode);
}
function cs() {
  mr && (mr.detachEvent("onpropertychange", ec), Tr = mr = null);
}
function ec(e) {
  if (e.propertyName === "value" && Gl(Tr)) {
    var t = [];
    qa(t, Tr, e, qi(e)), Ma(Gd, t);
  }
}
function Zd(e, t, n) {
  e === "focusin" ? (cs(), mr = t, Tr = n, mr.attachEvent("onpropertychange", ec)) : e === "focusout" && cs();
}
function qd(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Gl(Tr);
}
function bd(e, t) {
  if (e === "click") return Gl(t);
}
function ep(e, t) {
  if (e === "input" || e === "change") return Gl(t);
}
function tp(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var gt = typeof Object.is == "function" ? Object.is : tp;
function Nr(e, t) {
  if (gt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Jo.call(t, l) || !gt(e[l], t[l])) return !1;
  }
  return !0;
}
function fs(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ds(e, t) {
  var n = fs(e);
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
    n = fs(n);
  }
}
function tc(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? tc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function nc() {
  for (var e = window, t = Sl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Sl(e.document);
  }
  return t;
}
function uu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function np(e) {
  var t = nc(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && tc(n.ownerDocument.documentElement, n)) {
    if (r !== null && uu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = ds(n, o);
        var i = ds(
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
var rp = zt && "documentMode" in document && 11 >= document.documentMode, Nn = null, hi = null, hr = null, vi = !1;
function ps(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  vi || Nn == null || Nn !== Sl(r) || (r = Nn, "selectionStart" in r && uu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), hr && Nr(hr, r) || (hr = r, r = Pl(hi, "onSelect"), 0 < r.length && (t = new lu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Nn)));
}
function br(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Pn = { animationend: br("Animation", "AnimationEnd"), animationiteration: br("Animation", "AnimationIteration"), animationstart: br("Animation", "AnimationStart"), transitionend: br("Transition", "TransitionEnd") }, Lo = {}, rc = {};
zt && (rc = document.createElement("div").style, "AnimationEvent" in window || (delete Pn.animationend.animation, delete Pn.animationiteration.animation, delete Pn.animationstart.animation), "TransitionEvent" in window || delete Pn.transitionend.transition);
function Jl(e) {
  if (Lo[e]) return Lo[e];
  if (!Pn[e]) return e;
  var t = Pn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in rc) return Lo[e] = t[n];
  return e;
}
var lc = Jl("animationend"), oc = Jl("animationiteration"), ic = Jl("animationstart"), uc = Jl("transitionend"), sc = /* @__PURE__ */ new Map(), ms = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function bt(e, t) {
  sc.set(e, t), gn(t, [e]);
}
for (var jo = 0; jo < ms.length; jo++) {
  var Mo = ms[jo], lp = Mo.toLowerCase(), op = Mo[0].toUpperCase() + Mo.slice(1);
  bt(lp, "on" + op);
}
bt(lc, "onAnimationEnd");
bt(oc, "onAnimationIteration");
bt(ic, "onAnimationStart");
bt("dblclick", "onDoubleClick");
bt("focusin", "onFocus");
bt("focusout", "onBlur");
bt(uc, "onTransitionEnd");
Hn("onMouseEnter", ["mouseout", "mouseover"]);
Hn("onMouseLeave", ["mouseout", "mouseover"]);
Hn("onPointerEnter", ["pointerout", "pointerover"]);
Hn("onPointerLeave", ["pointerout", "pointerover"]);
gn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
gn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
gn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
gn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
gn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
gn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var cr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ip = new Set("cancel close invalid load scroll toggle".split(" ").concat(cr));
function hs(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, ld(r, t, void 0, e), e.currentTarget = null;
}
function ac(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var u = r[i], s = u.instance, c = u.currentTarget;
        if (u = u.listener, s !== o && l.isPropagationStopped()) break e;
        hs(l, u, c), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (u = r[i], s = u.instance, c = u.currentTarget, u = u.listener, s !== o && l.isPropagationStopped()) break e;
        hs(l, u, c), o = s;
      }
    }
  }
  if (El) throw e = fi, El = !1, fi = null, e;
}
function le(e, t) {
  var n = t[Si];
  n === void 0 && (n = t[Si] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (cc(t, e, 2, !1), n.add(r));
}
function Io(e, t, n) {
  var r = 0;
  t && (r |= 4), cc(n, e, r, t);
}
var el = "_reactListening" + Math.random().toString(36).slice(2);
function Pr(e) {
  if (!e[el]) {
    e[el] = !0, ga.forEach(function(n) {
      n !== "selectionchange" && (ip.has(n) || Io(n, !1, e), Io(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[el] || (t[el] = !0, Io("selectionchange", !1, t));
  }
}
function cc(e, t, n, r) {
  switch (Ya(t)) {
    case 1:
      var l = xd;
      break;
    case 4:
      l = Sd;
      break;
    default:
      l = nu;
  }
  n = l.bind(null, t, n, e), l = void 0, !ci || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Oo(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var u = r.stateNode.containerInfo;
      if (u === l || u.nodeType === 8 && u.parentNode === l) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var s = i.tag;
        if ((s === 3 || s === 4) && (s = i.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
        i = i.return;
      }
      for (; u !== null; ) {
        if (i = un(u), i === null) return;
        if (s = i.tag, s === 5 || s === 6) {
          r = o = i;
          continue e;
        }
        u = u.parentNode;
      }
    }
    r = r.return;
  }
  Ma(function() {
    var c = o, h = qi(n), v = [];
    e: {
      var p = sc.get(e);
      if (p !== void 0) {
        var S = lu, w = e;
        switch (e) {
          case "keypress":
            if (pl(n) === 0) break e;
          case "keydown":
          case "keyup":
            S = Dd;
            break;
          case "focusin":
            w = "focus", S = Po;
            break;
          case "focusout":
            w = "blur", S = Po;
            break;
          case "beforeblur":
          case "afterblur":
            S = Po;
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
            S = rs;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            S = Cd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            S = Bd;
            break;
          case lc:
          case oc:
          case ic:
            S = Nd;
            break;
          case uc:
            S = $d;
            break;
          case "scroll":
            S = kd;
            break;
          case "wheel":
            S = Vd;
            break;
          case "copy":
          case "cut":
          case "paste":
            S = zd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            S = os;
        }
        var x = (t & 4) !== 0, R = !x && e === "scroll", f = x ? p !== null ? p + "Capture" : null : p;
        x = [];
        for (var a = c, d; a !== null; ) {
          d = a;
          var y = d.stateNode;
          if (d.tag === 5 && y !== null && (d = y, f !== null && (y = kr(a, f), y != null && x.push(zr(a, y, d)))), R) break;
          a = a.return;
        }
        0 < x.length && (p = new S(p, w, null, n, h), v.push({ event: p, listeners: x }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", S = e === "mouseout" || e === "pointerout", p && n !== si && (w = n.relatedTarget || n.fromElement) && (un(w) || w[Rt])) break e;
        if ((S || p) && (p = h.window === h ? h : (p = h.ownerDocument) ? p.defaultView || p.parentWindow : window, S ? (w = n.relatedTarget || n.toElement, S = c, w = w ? un(w) : null, w !== null && (R = yn(w), w !== R || w.tag !== 5 && w.tag !== 6) && (w = null)) : (S = null, w = c), S !== w)) {
          if (x = rs, y = "onMouseLeave", f = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (x = os, y = "onPointerLeave", f = "onPointerEnter", a = "pointer"), R = S == null ? p : zn(S), d = w == null ? p : zn(w), p = new x(y, a + "leave", S, n, h), p.target = R, p.relatedTarget = d, y = null, un(h) === c && (x = new x(f, a + "enter", w, n, h), x.target = d, x.relatedTarget = R, y = x), R = y, S && w) t: {
            for (x = S, f = w, a = 0, d = x; d; d = kn(d)) a++;
            for (d = 0, y = f; y; y = kn(y)) d++;
            for (; 0 < a - d; ) x = kn(x), a--;
            for (; 0 < d - a; ) f = kn(f), d--;
            for (; a--; ) {
              if (x === f || f !== null && x === f.alternate) break t;
              x = kn(x), f = kn(f);
            }
            x = null;
          }
          else x = null;
          S !== null && vs(v, p, S, x, !1), w !== null && R !== null && vs(v, R, w, x, !0);
        }
      }
      e: {
        if (p = c ? zn(c) : window, S = p.nodeName && p.nodeName.toLowerCase(), S === "select" || S === "input" && p.type === "file") var z = Jd;
        else if (ss(p)) if (ba) z = ep;
        else {
          z = qd;
          var _ = Zd;
        }
        else (S = p.nodeName) && S.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (z = bd);
        if (z && (z = z(e, c))) {
          qa(v, z, n, h);
          break e;
        }
        _ && _(e, p, c), e === "focusout" && (_ = p._wrapperState) && _.controlled && p.type === "number" && ri(p, "number", p.value);
      }
      switch (_ = c ? zn(c) : window, e) {
        case "focusin":
          (ss(_) || _.contentEditable === "true") && (Nn = _, hi = c, hr = null);
          break;
        case "focusout":
          hr = hi = Nn = null;
          break;
        case "mousedown":
          vi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          vi = !1, ps(v, n, h);
          break;
        case "selectionchange":
          if (rp) break;
        case "keydown":
        case "keyup":
          ps(v, n, h);
      }
      var E;
      if (iu) e: {
        switch (e) {
          case "compositionstart":
            var C = "onCompositionStart";
            break e;
          case "compositionend":
            C = "onCompositionEnd";
            break e;
          case "compositionupdate":
            C = "onCompositionUpdate";
            break e;
        }
        C = void 0;
      }
      else Tn ? Ja(e, n) && (C = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (C = "onCompositionStart");
      C && (Ga && n.locale !== "ko" && (Tn || C !== "onCompositionStart" ? C === "onCompositionEnd" && Tn && (E = Xa()) : ($t = h, ru = "value" in $t ? $t.value : $t.textContent, Tn = !0)), _ = Pl(c, C), 0 < _.length && (C = new ls(C, e, null, n, h), v.push({ event: C, listeners: _ }), E ? C.data = E : (E = Za(n), E !== null && (C.data = E)))), (E = Qd ? Kd(e, n) : Yd(e, n)) && (c = Pl(c, "onBeforeInput"), 0 < c.length && (h = new ls("onBeforeInput", "beforeinput", null, n, h), v.push({ event: h, listeners: c }), h.data = E));
    }
    ac(v, t);
  });
}
function zr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Pl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = kr(e, n), o != null && r.unshift(zr(e, o, l)), o = kr(e, t), o != null && r.push(zr(e, o, l))), e = e.return;
  }
  return r;
}
function kn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function vs(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var u = n, s = u.alternate, c = u.stateNode;
    if (s !== null && s === r) break;
    u.tag === 5 && c !== null && (u = c, l ? (s = kr(n, o), s != null && i.unshift(zr(n, s, u))) : l || (s = kr(n, o), s != null && i.push(zr(n, s, u)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var up = /\r\n?/g, sp = /\u0000|\uFFFD/g;
function gs(e) {
  return (typeof e == "string" ? e : "" + e).replace(up, `
`).replace(sp, "");
}
function tl(e, t, n) {
  if (t = gs(t), gs(e) !== t && n) throw Error(k(425));
}
function zl() {
}
var gi = null, yi = null;
function wi(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var xi = typeof setTimeout == "function" ? setTimeout : void 0, ap = typeof clearTimeout == "function" ? clearTimeout : void 0, ys = typeof Promise == "function" ? Promise : void 0, cp = typeof queueMicrotask == "function" ? queueMicrotask : typeof ys < "u" ? function(e) {
  return ys.resolve(null).then(e).catch(fp);
} : xi;
function fp(e) {
  setTimeout(function() {
    throw e;
  });
}
function Do(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), _r(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  _r(t);
}
function Kt(e) {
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
function ws(e) {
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
var Zn = Math.random().toString(36).slice(2), St = "__reactFiber$" + Zn, Rr = "__reactProps$" + Zn, Rt = "__reactContainer$" + Zn, Si = "__reactEvents$" + Zn, dp = "__reactListeners$" + Zn, pp = "__reactHandles$" + Zn;
function un(e) {
  var t = e[St];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Rt] || n[St]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ws(e); e !== null; ) {
        if (n = e[St]) return n;
        e = ws(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Ur(e) {
  return e = e[St] || e[Rt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function zn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(k(33));
}
function Zl(e) {
  return e[Rr] || null;
}
var ki = [], Rn = -1;
function en(e) {
  return { current: e };
}
function oe(e) {
  0 > Rn || (e.current = ki[Rn], ki[Rn] = null, Rn--);
}
function ne(e, t) {
  Rn++, ki[Rn] = e.current, e.current = t;
}
var qt = {}, Oe = en(qt), We = en(!1), dn = qt;
function Vn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return qt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Qe(e) {
  return e = e.childContextTypes, e != null;
}
function Rl() {
  oe(We), oe(Oe);
}
function xs(e, t, n) {
  if (Oe.current !== qt) throw Error(k(168));
  ne(Oe, t), ne(We, n);
}
function fc(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(k(108, Zf(e) || "Unknown", l));
  return de({}, n, r);
}
function Ll(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || qt, dn = Oe.current, ne(Oe, e), ne(We, We.current), !0;
}
function Ss(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(k(169));
  n ? (e = fc(e, t, dn), r.__reactInternalMemoizedMergedChildContext = e, oe(We), oe(Oe), ne(Oe, e)) : oe(We), ne(We, n);
}
var _t = null, ql = !1, Fo = !1;
function dc(e) {
  _t === null ? _t = [e] : _t.push(e);
}
function mp(e) {
  ql = !0, dc(e);
}
function tn() {
  if (!Fo && _t !== null) {
    Fo = !0;
    var e = 0, t = te;
    try {
      var n = _t;
      for (te = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      _t = null, ql = !1;
    } catch (l) {
      throw _t !== null && (_t = _t.slice(e + 1)), Fa(bi, tn), l;
    } finally {
      te = t, Fo = !1;
    }
  }
  return null;
}
var Ln = [], jn = 0, jl = null, Ml = 0, nt = [], rt = 0, pn = null, Tt = 1, Nt = "";
function ln(e, t) {
  Ln[jn++] = Ml, Ln[jn++] = jl, jl = e, Ml = t;
}
function pc(e, t, n) {
  nt[rt++] = Tt, nt[rt++] = Nt, nt[rt++] = pn, pn = e;
  var r = Tt;
  e = Nt;
  var l = 32 - ht(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - ht(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Tt = 1 << 32 - ht(t) + l | n << l | r, Nt = o + e;
  } else Tt = 1 << o | n << l | r, Nt = e;
}
function su(e) {
  e.return !== null && (ln(e, 1), pc(e, 1, 0));
}
function au(e) {
  for (; e === jl; ) jl = Ln[--jn], Ln[jn] = null, Ml = Ln[--jn], Ln[jn] = null;
  for (; e === pn; ) pn = nt[--rt], nt[rt] = null, Nt = nt[--rt], nt[rt] = null, Tt = nt[--rt], nt[rt] = null;
}
var qe = null, Ze = null, se = !1, mt = null;
function mc(e, t) {
  var n = lt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function ks(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, qe = e, Ze = Kt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, qe = e, Ze = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = pn !== null ? { id: Tt, overflow: Nt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = lt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, qe = e, Ze = null, !0) : !1;
    default:
      return !1;
  }
}
function Ei(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ci(e) {
  if (se) {
    var t = Ze;
    if (t) {
      var n = t;
      if (!ks(e, t)) {
        if (Ei(e)) throw Error(k(418));
        t = Kt(n.nextSibling);
        var r = qe;
        t && ks(e, t) ? mc(r, n) : (e.flags = e.flags & -4097 | 2, se = !1, qe = e);
      }
    } else {
      if (Ei(e)) throw Error(k(418));
      e.flags = e.flags & -4097 | 2, se = !1, qe = e;
    }
  }
}
function Es(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  qe = e;
}
function nl(e) {
  if (e !== qe) return !1;
  if (!se) return Es(e), se = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !wi(e.type, e.memoizedProps)), t && (t = Ze)) {
    if (Ei(e)) throw hc(), Error(k(418));
    for (; t; ) mc(e, t), t = Kt(t.nextSibling);
  }
  if (Es(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(k(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ze = Kt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Ze = null;
    }
  } else Ze = qe ? Kt(e.stateNode.nextSibling) : null;
  return !0;
}
function hc() {
  for (var e = Ze; e; ) e = Kt(e.nextSibling);
}
function Wn() {
  Ze = qe = null, se = !1;
}
function cu(e) {
  mt === null ? mt = [e] : mt.push(e);
}
var hp = Mt.ReactCurrentBatchConfig;
function lr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(k(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(k(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var u = l.refs;
        i === null ? delete u[o] : u[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(k(284));
    if (!n._owner) throw Error(k(290, e));
  }
  return e;
}
function rl(e, t) {
  throw e = Object.prototype.toString.call(t), Error(k(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Cs(e) {
  var t = e._init;
  return t(e._payload);
}
function vc(e) {
  function t(f, a) {
    if (e) {
      var d = f.deletions;
      d === null ? (f.deletions = [a], f.flags |= 16) : d.push(a);
    }
  }
  function n(f, a) {
    if (!e) return null;
    for (; a !== null; ) t(f, a), a = a.sibling;
    return null;
  }
  function r(f, a) {
    for (f = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? f.set(a.key, a) : f.set(a.index, a), a = a.sibling;
    return f;
  }
  function l(f, a) {
    return f = Jt(f, a), f.index = 0, f.sibling = null, f;
  }
  function o(f, a, d) {
    return f.index = d, e ? (d = f.alternate, d !== null ? (d = d.index, d < a ? (f.flags |= 2, a) : d) : (f.flags |= 2, a)) : (f.flags |= 1048576, a);
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function u(f, a, d, y) {
    return a === null || a.tag !== 6 ? (a = Wo(d, f.mode, y), a.return = f, a) : (a = l(a, d), a.return = f, a);
  }
  function s(f, a, d, y) {
    var z = d.type;
    return z === _n ? h(f, a, d.props.children, y, d.key) : a !== null && (a.elementType === z || typeof z == "object" && z !== null && z.$$typeof === Ft && Cs(z) === a.type) ? (y = l(a, d.props), y.ref = lr(f, a, d), y.return = f, y) : (y = xl(d.type, d.key, d.props, null, f.mode, y), y.ref = lr(f, a, d), y.return = f, y);
  }
  function c(f, a, d, y) {
    return a === null || a.tag !== 4 || a.stateNode.containerInfo !== d.containerInfo || a.stateNode.implementation !== d.implementation ? (a = Qo(d, f.mode, y), a.return = f, a) : (a = l(a, d.children || []), a.return = f, a);
  }
  function h(f, a, d, y, z) {
    return a === null || a.tag !== 7 ? (a = fn(d, f.mode, y, z), a.return = f, a) : (a = l(a, d), a.return = f, a);
  }
  function v(f, a, d) {
    if (typeof a == "string" && a !== "" || typeof a == "number") return a = Wo("" + a, f.mode, d), a.return = f, a;
    if (typeof a == "object" && a !== null) {
      switch (a.$$typeof) {
        case Kr:
          return d = xl(a.type, a.key, a.props, null, f.mode, d), d.ref = lr(f, null, a), d.return = f, d;
        case Cn:
          return a = Qo(a, f.mode, d), a.return = f, a;
        case Ft:
          var y = a._init;
          return v(f, y(a._payload), d);
      }
      if (sr(a) || bn(a)) return a = fn(a, f.mode, d, null), a.return = f, a;
      rl(f, a);
    }
    return null;
  }
  function p(f, a, d, y) {
    var z = a !== null ? a.key : null;
    if (typeof d == "string" && d !== "" || typeof d == "number") return z !== null ? null : u(f, a, "" + d, y);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Kr:
          return d.key === z ? s(f, a, d, y) : null;
        case Cn:
          return d.key === z ? c(f, a, d, y) : null;
        case Ft:
          return z = d._init, p(
            f,
            a,
            z(d._payload),
            y
          );
      }
      if (sr(d) || bn(d)) return z !== null ? null : h(f, a, d, y, null);
      rl(f, d);
    }
    return null;
  }
  function S(f, a, d, y, z) {
    if (typeof y == "string" && y !== "" || typeof y == "number") return f = f.get(d) || null, u(a, f, "" + y, z);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Kr:
          return f = f.get(y.key === null ? d : y.key) || null, s(a, f, y, z);
        case Cn:
          return f = f.get(y.key === null ? d : y.key) || null, c(a, f, y, z);
        case Ft:
          var _ = y._init;
          return S(f, a, d, _(y._payload), z);
      }
      if (sr(y) || bn(y)) return f = f.get(d) || null, h(a, f, y, z, null);
      rl(a, y);
    }
    return null;
  }
  function w(f, a, d, y) {
    for (var z = null, _ = null, E = a, C = a = 0, O = null; E !== null && C < d.length; C++) {
      E.index > C ? (O = E, E = null) : O = E.sibling;
      var L = p(f, E, d[C], y);
      if (L === null) {
        E === null && (E = O);
        break;
      }
      e && E && L.alternate === null && t(f, E), a = o(L, a, C), _ === null ? z = L : _.sibling = L, _ = L, E = O;
    }
    if (C === d.length) return n(f, E), se && ln(f, C), z;
    if (E === null) {
      for (; C < d.length; C++) E = v(f, d[C], y), E !== null && (a = o(E, a, C), _ === null ? z = E : _.sibling = E, _ = E);
      return se && ln(f, C), z;
    }
    for (E = r(f, E); C < d.length; C++) O = S(E, f, C, d[C], y), O !== null && (e && O.alternate !== null && E.delete(O.key === null ? C : O.key), a = o(O, a, C), _ === null ? z = O : _.sibling = O, _ = O);
    return e && E.forEach(function(g) {
      return t(f, g);
    }), se && ln(f, C), z;
  }
  function x(f, a, d, y) {
    var z = bn(d);
    if (typeof z != "function") throw Error(k(150));
    if (d = z.call(d), d == null) throw Error(k(151));
    for (var _ = z = null, E = a, C = a = 0, O = null, L = d.next(); E !== null && !L.done; C++, L = d.next()) {
      E.index > C ? (O = E, E = null) : O = E.sibling;
      var g = p(f, E, L.value, y);
      if (g === null) {
        E === null && (E = O);
        break;
      }
      e && E && g.alternate === null && t(f, E), a = o(g, a, C), _ === null ? z = g : _.sibling = g, _ = g, E = O;
    }
    if (L.done) return n(
      f,
      E
    ), se && ln(f, C), z;
    if (E === null) {
      for (; !L.done; C++, L = d.next()) L = v(f, L.value, y), L !== null && (a = o(L, a, C), _ === null ? z = L : _.sibling = L, _ = L);
      return se && ln(f, C), z;
    }
    for (E = r(f, E); !L.done; C++, L = d.next()) L = S(E, f, C, L.value, y), L !== null && (e && L.alternate !== null && E.delete(L.key === null ? C : L.key), a = o(L, a, C), _ === null ? z = L : _.sibling = L, _ = L);
    return e && E.forEach(function(P) {
      return t(f, P);
    }), se && ln(f, C), z;
  }
  function R(f, a, d, y) {
    if (typeof d == "object" && d !== null && d.type === _n && d.key === null && (d = d.props.children), typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Kr:
          e: {
            for (var z = d.key, _ = a; _ !== null; ) {
              if (_.key === z) {
                if (z = d.type, z === _n) {
                  if (_.tag === 7) {
                    n(f, _.sibling), a = l(_, d.props.children), a.return = f, f = a;
                    break e;
                  }
                } else if (_.elementType === z || typeof z == "object" && z !== null && z.$$typeof === Ft && Cs(z) === _.type) {
                  n(f, _.sibling), a = l(_, d.props), a.ref = lr(f, _, d), a.return = f, f = a;
                  break e;
                }
                n(f, _);
                break;
              } else t(f, _);
              _ = _.sibling;
            }
            d.type === _n ? (a = fn(d.props.children, f.mode, y, d.key), a.return = f, f = a) : (y = xl(d.type, d.key, d.props, null, f.mode, y), y.ref = lr(f, a, d), y.return = f, f = y);
          }
          return i(f);
        case Cn:
          e: {
            for (_ = d.key; a !== null; ) {
              if (a.key === _) if (a.tag === 4 && a.stateNode.containerInfo === d.containerInfo && a.stateNode.implementation === d.implementation) {
                n(f, a.sibling), a = l(a, d.children || []), a.return = f, f = a;
                break e;
              } else {
                n(f, a);
                break;
              }
              else t(f, a);
              a = a.sibling;
            }
            a = Qo(d, f.mode, y), a.return = f, f = a;
          }
          return i(f);
        case Ft:
          return _ = d._init, R(f, a, _(d._payload), y);
      }
      if (sr(d)) return w(f, a, d, y);
      if (bn(d)) return x(f, a, d, y);
      rl(f, d);
    }
    return typeof d == "string" && d !== "" || typeof d == "number" ? (d = "" + d, a !== null && a.tag === 6 ? (n(f, a.sibling), a = l(a, d), a.return = f, f = a) : (n(f, a), a = Wo(d, f.mode, y), a.return = f, f = a), i(f)) : n(f, a);
  }
  return R;
}
var Qn = vc(!0), gc = vc(!1), Il = en(null), Ol = null, Mn = null, fu = null;
function du() {
  fu = Mn = Ol = null;
}
function pu(e) {
  var t = Il.current;
  oe(Il), e._currentValue = t;
}
function _i(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Un(e, t) {
  Ol = e, fu = Mn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ve = !0), e.firstContext = null);
}
function it(e) {
  var t = e._currentValue;
  if (fu !== e) if (e = { context: e, memoizedValue: t, next: null }, Mn === null) {
    if (Ol === null) throw Error(k(308));
    Mn = e, Ol.dependencies = { lanes: 0, firstContext: e };
  } else Mn = Mn.next = e;
  return t;
}
var sn = null;
function mu(e) {
  sn === null ? sn = [e] : sn.push(e);
}
function yc(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, mu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Lt(e, r);
}
function Lt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var At = !1;
function hu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function wc(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Pt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Yt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, b & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Lt(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, mu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Lt(e, n);
}
function ml(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, eu(e, n);
  }
}
function _s(e, t) {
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
function Dl(e, t, n, r) {
  var l = e.updateQueue;
  At = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, u = l.shared.pending;
  if (u !== null) {
    l.shared.pending = null;
    var s = u, c = s.next;
    s.next = null, i === null ? o = c : i.next = c, i = s;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, u = h.lastBaseUpdate, u !== i && (u === null ? h.firstBaseUpdate = c : u.next = c, h.lastBaseUpdate = s));
  }
  if (o !== null) {
    var v = l.baseState;
    i = 0, h = c = s = null, u = o;
    do {
      var p = u.lane, S = u.eventTime;
      if ((r & p) === p) {
        h !== null && (h = h.next = {
          eventTime: S,
          lane: 0,
          tag: u.tag,
          payload: u.payload,
          callback: u.callback,
          next: null
        });
        e: {
          var w = e, x = u;
          switch (p = t, S = n, x.tag) {
            case 1:
              if (w = x.payload, typeof w == "function") {
                v = w.call(S, v, p);
                break e;
              }
              v = w;
              break e;
            case 3:
              w.flags = w.flags & -65537 | 128;
            case 0:
              if (w = x.payload, p = typeof w == "function" ? w.call(S, v, p) : w, p == null) break e;
              v = de({}, v, p);
              break e;
            case 2:
              At = !0;
          }
        }
        u.callback !== null && u.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [u] : p.push(u));
      } else S = { eventTime: S, lane: p, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, h === null ? (c = h = S, s = v) : h = h.next = S, i |= p;
      if (u = u.next, u === null) {
        if (u = l.shared.pending, u === null) break;
        p = u, u = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (!0);
    if (h === null && (s = v), l.baseState = s, l.firstBaseUpdate = c, l.lastBaseUpdate = h, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    hn |= i, e.lanes = i, e.memoizedState = v;
  }
}
function Ts(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(k(191, l));
      l.call(r);
    }
  }
}
var $r = {}, Et = en($r), Lr = en($r), jr = en($r);
function an(e) {
  if (e === $r) throw Error(k(174));
  return e;
}
function vu(e, t) {
  switch (ne(jr, t), ne(Lr, e), ne(Et, $r), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : oi(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = oi(t, e);
  }
  oe(Et), ne(Et, t);
}
function Kn() {
  oe(Et), oe(Lr), oe(jr);
}
function xc(e) {
  an(jr.current);
  var t = an(Et.current), n = oi(t, e.type);
  t !== n && (ne(Lr, e), ne(Et, n));
}
function gu(e) {
  Lr.current === e && (oe(Et), oe(Lr));
}
var ce = en(0);
function Fl(e) {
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
var Ao = [];
function yu() {
  for (var e = 0; e < Ao.length; e++) Ao[e]._workInProgressVersionPrimary = null;
  Ao.length = 0;
}
var hl = Mt.ReactCurrentDispatcher, Bo = Mt.ReactCurrentBatchConfig, mn = 0, fe = null, xe = null, Ee = null, Al = !1, vr = !1, Mr = 0, vp = 0;
function je() {
  throw Error(k(321));
}
function wu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!gt(e[n], t[n])) return !1;
  return !0;
}
function xu(e, t, n, r, l, o) {
  if (mn = o, fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, hl.current = e === null || e.memoizedState === null ? xp : Sp, e = n(r, l), vr) {
    o = 0;
    do {
      if (vr = !1, Mr = 0, 25 <= o) throw Error(k(301));
      o += 1, Ee = xe = null, t.updateQueue = null, hl.current = kp, e = n(r, l);
    } while (vr);
  }
  if (hl.current = Bl, t = xe !== null && xe.next !== null, mn = 0, Ee = xe = fe = null, Al = !1, t) throw Error(k(300));
  return e;
}
function Su() {
  var e = Mr !== 0;
  return Mr = 0, e;
}
function xt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Ee === null ? fe.memoizedState = Ee = e : Ee = Ee.next = e, Ee;
}
function ut() {
  if (xe === null) {
    var e = fe.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = xe.next;
  var t = Ee === null ? fe.memoizedState : Ee.next;
  if (t !== null) Ee = t, xe = e;
  else {
    if (e === null) throw Error(k(310));
    xe = e, e = { memoizedState: xe.memoizedState, baseState: xe.baseState, baseQueue: xe.baseQueue, queue: xe.queue, next: null }, Ee === null ? fe.memoizedState = Ee = e : Ee = Ee.next = e;
  }
  return Ee;
}
function Ir(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Uo(e) {
  var t = ut(), n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = xe, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var u = i = null, s = null, c = o;
    do {
      var h = c.lane;
      if ((mn & h) === h) s !== null && (s = s.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var v = {
          lane: h,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        s === null ? (u = s = v, i = r) : s = s.next = v, fe.lanes |= h, hn |= h;
      }
      c = c.next;
    } while (c !== null && c !== o);
    s === null ? i = r : s.next = u, gt(r, t.memoizedState) || (Ve = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, fe.lanes |= o, hn |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function $o(e) {
  var t = ut(), n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    gt(o, t.memoizedState) || (Ve = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Sc() {
}
function kc(e, t) {
  var n = fe, r = ut(), l = t(), o = !gt(r.memoizedState, l);
  if (o && (r.memoizedState = l, Ve = !0), r = r.queue, ku(_c.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Ee !== null && Ee.memoizedState.tag & 1) {
    if (n.flags |= 2048, Or(9, Cc.bind(null, n, r, l, t), void 0, null), Ce === null) throw Error(k(349));
    mn & 30 || Ec(n, t, l);
  }
  return l;
}
function Ec(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = fe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, fe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Cc(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Tc(t) && Nc(e);
}
function _c(e, t, n) {
  return n(function() {
    Tc(t) && Nc(e);
  });
}
function Tc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !gt(e, n);
  } catch {
    return !0;
  }
}
function Nc(e) {
  var t = Lt(e, 1);
  t !== null && vt(t, e, 1, -1);
}
function Ns(e) {
  var t = xt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ir, lastRenderedState: e }, t.queue = e, e = e.dispatch = wp.bind(null, fe, e), [t.memoizedState, e];
}
function Or(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = fe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, fe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Pc() {
  return ut().memoizedState;
}
function vl(e, t, n, r) {
  var l = xt();
  fe.flags |= e, l.memoizedState = Or(1 | t, n, void 0, r === void 0 ? null : r);
}
function bl(e, t, n, r) {
  var l = ut();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (xe !== null) {
    var i = xe.memoizedState;
    if (o = i.destroy, r !== null && wu(r, i.deps)) {
      l.memoizedState = Or(t, n, o, r);
      return;
    }
  }
  fe.flags |= e, l.memoizedState = Or(1 | t, n, o, r);
}
function Ps(e, t) {
  return vl(8390656, 8, e, t);
}
function ku(e, t) {
  return bl(2048, 8, e, t);
}
function zc(e, t) {
  return bl(4, 2, e, t);
}
function Rc(e, t) {
  return bl(4, 4, e, t);
}
function Lc(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function jc(e, t, n) {
  return n = n != null ? n.concat([e]) : null, bl(4, 4, Lc.bind(null, t, e), n);
}
function Eu() {
}
function Mc(e, t) {
  var n = ut();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && wu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Ic(e, t) {
  var n = ut();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && wu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Oc(e, t, n) {
  return mn & 21 ? (gt(n, t) || (n = Ua(), fe.lanes |= n, hn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ve = !0), e.memoizedState = n);
}
function gp(e, t) {
  var n = te;
  te = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Bo.transition;
  Bo.transition = {};
  try {
    e(!1), t();
  } finally {
    te = n, Bo.transition = r;
  }
}
function Dc() {
  return ut().memoizedState;
}
function yp(e, t, n) {
  var r = Gt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Fc(e)) Ac(t, n);
  else if (n = yc(e, t, n, r), n !== null) {
    var l = Be();
    vt(n, e, r, l), Bc(n, t, r);
  }
}
function wp(e, t, n) {
  var r = Gt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Fc(e)) Ac(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, u = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = u, gt(u, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, mu(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = yc(e, t, l, r), n !== null && (l = Be(), vt(n, e, r, l), Bc(n, t, r));
  }
}
function Fc(e) {
  var t = e.alternate;
  return e === fe || t !== null && t === fe;
}
function Ac(e, t) {
  vr = Al = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Bc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, eu(e, n);
  }
}
var Bl = { readContext: it, useCallback: je, useContext: je, useEffect: je, useImperativeHandle: je, useInsertionEffect: je, useLayoutEffect: je, useMemo: je, useReducer: je, useRef: je, useState: je, useDebugValue: je, useDeferredValue: je, useTransition: je, useMutableSource: je, useSyncExternalStore: je, useId: je, unstable_isNewReconciler: !1 }, xp = { readContext: it, useCallback: function(e, t) {
  return xt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: it, useEffect: Ps, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, vl(
    4194308,
    4,
    Lc.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return vl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return vl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = xt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = xt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = yp.bind(null, fe, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = xt();
  return e = { current: e }, t.memoizedState = e;
}, useState: Ns, useDebugValue: Eu, useDeferredValue: function(e) {
  return xt().memoizedState = e;
}, useTransition: function() {
  var e = Ns(!1), t = e[0];
  return e = gp.bind(null, e[1]), xt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = fe, l = xt();
  if (se) {
    if (n === void 0) throw Error(k(407));
    n = n();
  } else {
    if (n = t(), Ce === null) throw Error(k(349));
    mn & 30 || Ec(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Ps(_c.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Or(9, Cc.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = xt(), t = Ce.identifierPrefix;
  if (se) {
    var n = Nt, r = Tt;
    n = (r & ~(1 << 32 - ht(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Mr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = vp++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Sp = {
  readContext: it,
  useCallback: Mc,
  useContext: it,
  useEffect: ku,
  useImperativeHandle: jc,
  useInsertionEffect: zc,
  useLayoutEffect: Rc,
  useMemo: Ic,
  useReducer: Uo,
  useRef: Pc,
  useState: function() {
    return Uo(Ir);
  },
  useDebugValue: Eu,
  useDeferredValue: function(e) {
    var t = ut();
    return Oc(t, xe.memoizedState, e);
  },
  useTransition: function() {
    var e = Uo(Ir)[0], t = ut().memoizedState;
    return [e, t];
  },
  useMutableSource: Sc,
  useSyncExternalStore: kc,
  useId: Dc,
  unstable_isNewReconciler: !1
}, kp = { readContext: it, useCallback: Mc, useContext: it, useEffect: ku, useImperativeHandle: jc, useInsertionEffect: zc, useLayoutEffect: Rc, useMemo: Ic, useReducer: $o, useRef: Pc, useState: function() {
  return $o(Ir);
}, useDebugValue: Eu, useDeferredValue: function(e) {
  var t = ut();
  return xe === null ? t.memoizedState = e : Oc(t, xe.memoizedState, e);
}, useTransition: function() {
  var e = $o(Ir)[0], t = ut().memoizedState;
  return [e, t];
}, useMutableSource: Sc, useSyncExternalStore: kc, useId: Dc, unstable_isNewReconciler: !1 };
function dt(e, t) {
  if (e && e.defaultProps) {
    t = de({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ti(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : de({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var eo = { isMounted: function(e) {
  return (e = e._reactInternals) ? yn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Be(), l = Gt(e), o = Pt(r, l);
  o.payload = t, n != null && (o.callback = n), t = Yt(e, o, l), t !== null && (vt(t, e, l, r), ml(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Be(), l = Gt(e), o = Pt(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Yt(e, o, l), t !== null && (vt(t, e, l, r), ml(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Be(), r = Gt(e), l = Pt(n, r);
  l.tag = 2, t != null && (l.callback = t), t = Yt(e, l, r), t !== null && (vt(t, e, r, n), ml(t, e, r));
} };
function zs(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Nr(n, r) || !Nr(l, o) : !0;
}
function Uc(e, t, n) {
  var r = !1, l = qt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = it(o) : (l = Qe(t) ? dn : Oe.current, r = t.contextTypes, o = (r = r != null) ? Vn(e, l) : qt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = eo, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Rs(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && eo.enqueueReplaceState(t, t.state, null);
}
function Ni(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, hu(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = it(o) : (o = Qe(t) ? dn : Oe.current, l.context = Vn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Ti(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && eo.enqueueReplaceState(l, l.state, null), Dl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Yn(e, t) {
  try {
    var n = "", r = t;
    do
      n += Jf(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Ho(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Pi(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Ep = typeof WeakMap == "function" ? WeakMap : Map;
function $c(e, t, n) {
  n = Pt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    $l || ($l = !0, Ai = r), Pi(e, t);
  }, n;
}
function Hc(e, t, n) {
  n = Pt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Pi(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Pi(e, t), typeof r != "function" && (Xt === null ? Xt = /* @__PURE__ */ new Set([this]) : Xt.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Ls(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ep();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Fp.bind(null, e, t, n), t.then(e, e));
}
function js(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ms(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Pt(-1, 1), t.tag = 2, Yt(n, t, 1))), n.lanes |= 1), e);
}
var Cp = Mt.ReactCurrentOwner, Ve = !1;
function Ae(e, t, n, r) {
  t.child = e === null ? gc(t, null, n, r) : Qn(t, e.child, n, r);
}
function Is(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return Un(t, l), r = xu(e, t, n, r, o, l), n = Su(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jt(e, t, l)) : (se && n && su(t), t.flags |= 1, Ae(e, t, r, l), t.child);
}
function Os(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Lu(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Vc(e, t, o, r, l)) : (e = xl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Nr, n(i, r) && e.ref === t.ref) return jt(e, t, l);
  }
  return t.flags |= 1, e = Jt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Vc(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Nr(o, r) && e.ref === t.ref) if (Ve = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Ve = !0);
    else return t.lanes = e.lanes, jt(e, t, l);
  }
  return zi(e, t, n, r, l);
}
function Wc(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ne(On, Je), Je |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ne(On, Je), Je |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, ne(On, Je), Je |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, ne(On, Je), Je |= r;
  return Ae(e, t, l, n), t.child;
}
function Qc(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function zi(e, t, n, r, l) {
  var o = Qe(n) ? dn : Oe.current;
  return o = Vn(t, o), Un(t, l), n = xu(e, t, n, r, o, l), r = Su(), e !== null && !Ve ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jt(e, t, l)) : (se && r && su(t), t.flags |= 1, Ae(e, t, n, l), t.child);
}
function Ds(e, t, n, r, l) {
  if (Qe(n)) {
    var o = !0;
    Ll(t);
  } else o = !1;
  if (Un(t, l), t.stateNode === null) gl(e, t), Uc(t, n, r), Ni(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, u = t.memoizedProps;
    i.props = u;
    var s = i.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = it(c) : (c = Qe(n) ? dn : Oe.current, c = Vn(t, c));
    var h = n.getDerivedStateFromProps, v = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    v || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== r || s !== c) && Rs(t, i, r, c), At = !1;
    var p = t.memoizedState;
    i.state = p, Dl(t, r, i, l), s = t.memoizedState, u !== r || p !== s || We.current || At ? (typeof h == "function" && (Ti(t, n, h, r), s = t.memoizedState), (u = At || zs(t, n, u, r, p, s, c)) ? (v || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = c, r = u) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, wc(e, t), u = t.memoizedProps, c = t.type === t.elementType ? u : dt(t.type, u), i.props = c, v = t.pendingProps, p = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = it(s) : (s = Qe(n) ? dn : Oe.current, s = Vn(t, s));
    var S = n.getDerivedStateFromProps;
    (h = typeof S == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== v || p !== s) && Rs(t, i, r, s), At = !1, p = t.memoizedState, i.state = p, Dl(t, r, i, l);
    var w = t.memoizedState;
    u !== v || p !== w || We.current || At ? (typeof S == "function" && (Ti(t, n, S, r), w = t.memoizedState), (c = At || zs(t, n, c, r, p, w, s) || !1) ? (h || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, w, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, w, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = w), i.props = r, i.state = w, i.context = s, r = c) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ri(e, t, n, r, o, l);
}
function Ri(e, t, n, r, l, o) {
  Qc(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && Ss(t, n, !1), jt(e, t, o);
  r = t.stateNode, Cp.current = t;
  var u = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Qn(t, e.child, null, o), t.child = Qn(t, null, u, o)) : Ae(e, t, u, o), t.memoizedState = r.state, l && Ss(t, n, !0), t.child;
}
function Kc(e) {
  var t = e.stateNode;
  t.pendingContext ? xs(e, t.pendingContext, t.pendingContext !== t.context) : t.context && xs(e, t.context, !1), vu(e, t.containerInfo);
}
function Fs(e, t, n, r, l) {
  return Wn(), cu(l), t.flags |= 256, Ae(e, t, n, r), t.child;
}
var Li = { dehydrated: null, treeContext: null, retryLane: 0 };
function ji(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Yc(e, t, n) {
  var r = t.pendingProps, l = ce.current, o = !1, i = (t.flags & 128) !== 0, u;
  if ((u = i) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ne(ce, l & 1), e === null)
    return Ci(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = ro(i, r, 0, null), e = fn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ji(n), t.memoizedState = Li, e) : Cu(t, i));
  if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return _p(e, t, i, r, u, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, u = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Jt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? o = Jt(u, o) : (o = fn(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? ji(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Li, r;
  }
  return o = e.child, e = o.sibling, r = Jt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Cu(e, t) {
  return t = ro({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ll(e, t, n, r) {
  return r !== null && cu(r), Qn(t, e.child, null, n), e = Cu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function _p(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Ho(Error(k(422))), ll(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = ro({ mode: "visible", children: r.children }, l, 0, null), o = fn(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Qn(t, e.child, null, i), t.child.memoizedState = ji(i), t.memoizedState = Li, o);
  if (!(t.mode & 1)) return ll(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
    return r = u, o = Error(k(419)), r = Ho(o, r, void 0), ll(e, t, i, r);
  }
  if (u = (i & e.childLanes) !== 0, Ve || u) {
    if (r = Ce, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Lt(e, l), vt(r, e, l, -1));
    }
    return Ru(), r = Ho(Error(k(421))), ll(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Ap.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Ze = Kt(l.nextSibling), qe = t, se = !0, mt = null, e !== null && (nt[rt++] = Tt, nt[rt++] = Nt, nt[rt++] = pn, Tt = e.id, Nt = e.overflow, pn = t), t = Cu(t, r.children), t.flags |= 4096, t);
}
function As(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), _i(e.return, t, n);
}
function Vo(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function Xc(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (Ae(e, t, r.children, n), r = ce.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && As(e, n, t);
      else if (e.tag === 19) As(e, n, t);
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
  if (ne(ce, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Fl(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Vo(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Fl(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      Vo(t, !0, n, null, o);
      break;
    case "together":
      Vo(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function gl(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function jt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), hn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(k(153));
  if (t.child !== null) {
    for (e = t.child, n = Jt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Jt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Tp(e, t, n) {
  switch (t.tag) {
    case 3:
      Kc(t), Wn();
      break;
    case 5:
      xc(t);
      break;
    case 1:
      Qe(t.type) && Ll(t);
      break;
    case 4:
      vu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      ne(Il, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (ne(ce, ce.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Yc(e, t, n) : (ne(ce, ce.current & 1), e = jt(e, t, n), e !== null ? e.sibling : null);
      ne(ce, ce.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Xc(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ne(ce, ce.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Wc(e, t, n);
  }
  return jt(e, t, n);
}
var Gc, Mi, Jc, Zc;
Gc = function(e, t) {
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
Mi = function() {
};
Jc = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, an(Et.current);
    var o = null;
    switch (n) {
      case "input":
        l = ti(e, l), r = ti(e, r), o = [];
        break;
      case "select":
        l = de({}, l, { value: void 0 }), r = de({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = li(e, l), r = li(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = zl);
    }
    ii(n, r);
    var i;
    n = null;
    for (c in l) if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null) if (c === "style") {
      var u = l[c];
      for (i in u) u.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (xr.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var s = r[c];
      if (u = l != null ? l[c] : void 0, r.hasOwnProperty(c) && s !== u && (s != null || u != null)) if (c === "style") if (u) {
        for (i in u) !u.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && u[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = s;
      else c === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (o = o || []).push(c, s)) : c === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(c, "" + s) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (xr.hasOwnProperty(c) ? (s != null && c === "onScroll" && le("scroll", e), o || u === s || (o = [])) : (o = o || []).push(c, s));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
Zc = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function or(e, t) {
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
function Me(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Np(e, t, n) {
  var r = t.pendingProps;
  switch (au(t), t.tag) {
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
      return Me(t), null;
    case 1:
      return Qe(t.type) && Rl(), Me(t), null;
    case 3:
      return r = t.stateNode, Kn(), oe(We), oe(Oe), yu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (nl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, mt !== null && ($i(mt), mt = null))), Mi(e, t), Me(t), null;
    case 5:
      gu(t);
      var l = an(jr.current);
      if (n = t.type, e !== null && t.stateNode != null) Jc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(k(166));
          return Me(t), null;
        }
        if (e = an(Et.current), nl(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[St] = t, r[Rr] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              le("cancel", r), le("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              le("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < cr.length; l++) le(cr[l], r);
              break;
            case "source":
              le("error", r);
              break;
            case "img":
            case "image":
            case "link":
              le(
                "error",
                r
              ), le("load", r);
              break;
            case "details":
              le("toggle", r);
              break;
            case "input":
              Yu(r, o), le("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, le("invalid", r);
              break;
            case "textarea":
              Gu(r, o), le("invalid", r);
          }
          ii(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var u = o[i];
            i === "children" ? typeof u == "string" ? r.textContent !== u && (o.suppressHydrationWarning !== !0 && tl(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (o.suppressHydrationWarning !== !0 && tl(
              r.textContent,
              u,
              e
            ), l = ["children", "" + u]) : xr.hasOwnProperty(i) && u != null && i === "onScroll" && le("scroll", r);
          }
          switch (n) {
            case "input":
              Yr(r), Xu(r, o, !0);
              break;
            case "textarea":
              Yr(r), Ju(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = zl);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = _a(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[St] = t, e[Rr] = r, Gc(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = ui(n, r), n) {
              case "dialog":
                le("cancel", e), le("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                le("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < cr.length; l++) le(cr[l], e);
                l = r;
                break;
              case "source":
                le("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                le(
                  "error",
                  e
                ), le("load", e), l = r;
                break;
              case "details":
                le("toggle", e), l = r;
                break;
              case "input":
                Yu(e, r), l = ti(e, r), le("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = de({}, r, { value: void 0 }), le("invalid", e);
                break;
              case "textarea":
                Gu(e, r), l = li(e, r), le("invalid", e);
                break;
              default:
                l = r;
            }
            ii(n, l), u = l;
            for (o in u) if (u.hasOwnProperty(o)) {
              var s = u[o];
              o === "style" ? Pa(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Ta(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && Sr(e, s) : typeof s == "number" && Sr(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (xr.hasOwnProperty(o) ? s != null && o === "onScroll" && le("scroll", e) : s != null && Xi(e, o, s, i));
            }
            switch (n) {
              case "input":
                Yr(e), Xu(e, r, !1);
                break;
              case "textarea":
                Yr(e), Ju(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Zt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Dn(e, !!r.multiple, o, !1) : r.defaultValue != null && Dn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = zl);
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
      return Me(t), null;
    case 6:
      if (e && t.stateNode != null) Zc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(k(166));
        if (n = an(jr.current), an(Et.current), nl(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[St] = t, (o = r.nodeValue !== n) && (e = qe, e !== null)) switch (e.tag) {
            case 3:
              tl(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && tl(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[St] = t, t.stateNode = r;
      }
      return Me(t), null;
    case 13:
      if (oe(ce), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (se && Ze !== null && t.mode & 1 && !(t.flags & 128)) hc(), Wn(), t.flags |= 98560, o = !1;
        else if (o = nl(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(k(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(k(317));
            o[St] = t;
          } else Wn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Me(t), o = !1;
        } else mt !== null && ($i(mt), mt = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ce.current & 1 ? Se === 0 && (Se = 3) : Ru())), t.updateQueue !== null && (t.flags |= 4), Me(t), null);
    case 4:
      return Kn(), Mi(e, t), e === null && Pr(t.stateNode.containerInfo), Me(t), null;
    case 10:
      return pu(t.type._context), Me(t), null;
    case 17:
      return Qe(t.type) && Rl(), Me(t), null;
    case 19:
      if (oe(ce), o = t.memoizedState, o === null) return Me(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) or(o, !1);
      else {
        if (Se !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Fl(e), i !== null) {
            for (t.flags |= 128, or(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return ne(ce, ce.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && ve() > Xn && (t.flags |= 128, r = !0, or(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Fl(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), or(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !se) return Me(t), null;
        } else 2 * ve() - o.renderingStartTime > Xn && n !== 1073741824 && (t.flags |= 128, r = !0, or(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = ve(), t.sibling = null, n = ce.current, ne(ce, r ? n & 1 | 2 : n & 1), t) : (Me(t), null);
    case 22:
    case 23:
      return zu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Je & 1073741824 && (Me(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Me(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(k(156, t.tag));
}
function Pp(e, t) {
  switch (au(t), t.tag) {
    case 1:
      return Qe(t.type) && Rl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Kn(), oe(We), oe(Oe), yu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return gu(t), null;
    case 13:
      if (oe(ce), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(k(340));
        Wn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return oe(ce), null;
    case 4:
      return Kn(), null;
    case 10:
      return pu(t.type._context), null;
    case 22:
    case 23:
      return zu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ol = !1, Ie = !1, zp = typeof WeakSet == "function" ? WeakSet : Set, j = null;
function In(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    me(e, t, r);
  }
  else n.current = null;
}
function Ii(e, t, n) {
  try {
    n();
  } catch (r) {
    me(e, t, r);
  }
}
var Bs = !1;
function Rp(e, t) {
  if (gi = Tl, e = nc(), uu(e)) {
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
        var i = 0, u = -1, s = -1, c = 0, h = 0, v = e, p = null;
        t: for (; ; ) {
          for (var S; v !== n || l !== 0 && v.nodeType !== 3 || (u = i + l), v !== o || r !== 0 && v.nodeType !== 3 || (s = i + r), v.nodeType === 3 && (i += v.nodeValue.length), (S = v.firstChild) !== null; )
            p = v, v = S;
          for (; ; ) {
            if (v === e) break t;
            if (p === n && ++c === l && (u = i), p === o && ++h === r && (s = i), (S = v.nextSibling) !== null) break;
            v = p, p = v.parentNode;
          }
          v = S;
        }
        n = u === -1 || s === -1 ? null : { start: u, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (yi = { focusedElem: e, selectionRange: n }, Tl = !1, j = t; j !== null; ) if (t = j, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, j = e;
  else for (; j !== null; ) {
    t = j;
    try {
      var w = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (w !== null) {
            var x = w.memoizedProps, R = w.memoizedState, f = t.stateNode, a = f.getSnapshotBeforeUpdate(t.elementType === t.type ? x : dt(t.type, x), R);
            f.__reactInternalSnapshotBeforeUpdate = a;
          }
          break;
        case 3:
          var d = t.stateNode.containerInfo;
          d.nodeType === 1 ? d.textContent = "" : d.nodeType === 9 && d.documentElement && d.removeChild(d.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(k(163));
      }
    } catch (y) {
      me(t, t.return, y);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, j = e;
      break;
    }
    j = t.return;
  }
  return w = Bs, Bs = !1, w;
}
function gr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Ii(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function to(e, t) {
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
function Oi(e) {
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
function qc(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, qc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[St], delete t[Rr], delete t[Si], delete t[dp], delete t[pp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function bc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Us(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || bc(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Di(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = zl));
  else if (r !== 4 && (e = e.child, e !== null)) for (Di(e, t, n), e = e.sibling; e !== null; ) Di(e, t, n), e = e.sibling;
}
function Fi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Fi(e, t, n), e = e.sibling; e !== null; ) Fi(e, t, n), e = e.sibling;
}
var Pe = null, pt = !1;
function Dt(e, t, n) {
  for (n = n.child; n !== null; ) ef(e, t, n), n = n.sibling;
}
function ef(e, t, n) {
  if (kt && typeof kt.onCommitFiberUnmount == "function") try {
    kt.onCommitFiberUnmount(Yl, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Ie || In(n, t);
    case 6:
      var r = Pe, l = pt;
      Pe = null, Dt(e, t, n), Pe = r, pt = l, Pe !== null && (pt ? (e = Pe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pe.removeChild(n.stateNode));
      break;
    case 18:
      Pe !== null && (pt ? (e = Pe, n = n.stateNode, e.nodeType === 8 ? Do(e.parentNode, n) : e.nodeType === 1 && Do(e, n), _r(e)) : Do(Pe, n.stateNode));
      break;
    case 4:
      r = Pe, l = pt, Pe = n.stateNode.containerInfo, pt = !0, Dt(e, t, n), Pe = r, pt = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Ie && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Ii(n, t, i), l = l.next;
        } while (l !== r);
      }
      Dt(e, t, n);
      break;
    case 1:
      if (!Ie && (In(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (u) {
        me(n, t, u);
      }
      Dt(e, t, n);
      break;
    case 21:
      Dt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Ie = (r = Ie) || n.memoizedState !== null, Dt(e, t, n), Ie = r) : Dt(e, t, n);
      break;
    default:
      Dt(e, t, n);
  }
}
function $s(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new zp()), t.forEach(function(r) {
      var l = Bp.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function ft(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, u = i;
      e: for (; u !== null; ) {
        switch (u.tag) {
          case 5:
            Pe = u.stateNode, pt = !1;
            break e;
          case 3:
            Pe = u.stateNode.containerInfo, pt = !0;
            break e;
          case 4:
            Pe = u.stateNode.containerInfo, pt = !0;
            break e;
        }
        u = u.return;
      }
      if (Pe === null) throw Error(k(160));
      ef(o, i, l), Pe = null, pt = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (c) {
      me(l, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) tf(t, e), t = t.sibling;
}
function tf(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ft(t, e), wt(e), r & 4) {
        try {
          gr(3, e, e.return), to(3, e);
        } catch (x) {
          me(e, e.return, x);
        }
        try {
          gr(5, e, e.return);
        } catch (x) {
          me(e, e.return, x);
        }
      }
      break;
    case 1:
      ft(t, e), wt(e), r & 512 && n !== null && In(n, n.return);
      break;
    case 5:
      if (ft(t, e), wt(e), r & 512 && n !== null && In(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          Sr(l, "");
        } catch (x) {
          me(e, e.return, x);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, u = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          u === "input" && o.type === "radio" && o.name != null && Ea(l, o), ui(u, i);
          var c = ui(u, o);
          for (i = 0; i < s.length; i += 2) {
            var h = s[i], v = s[i + 1];
            h === "style" ? Pa(l, v) : h === "dangerouslySetInnerHTML" ? Ta(l, v) : h === "children" ? Sr(l, v) : Xi(l, h, v, c);
          }
          switch (u) {
            case "input":
              ni(l, o);
              break;
            case "textarea":
              Ca(l, o);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var S = o.value;
              S != null ? Dn(l, !!o.multiple, S, !1) : p !== !!o.multiple && (o.defaultValue != null ? Dn(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Dn(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[Rr] = o;
        } catch (x) {
          me(e, e.return, x);
        }
      }
      break;
    case 6:
      if (ft(t, e), wt(e), r & 4) {
        if (e.stateNode === null) throw Error(k(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (x) {
          me(e, e.return, x);
        }
      }
      break;
    case 3:
      if (ft(t, e), wt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        _r(t.containerInfo);
      } catch (x) {
        me(e, e.return, x);
      }
      break;
    case 4:
      ft(t, e), wt(e);
      break;
    case 13:
      ft(t, e), wt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (Nu = ve())), r & 4 && $s(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ie = (c = Ie) || h, ft(t, e), Ie = c) : ft(t, e), wt(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !h && e.mode & 1) for (j = e, h = e.child; h !== null; ) {
          for (v = j = h; j !== null; ) {
            switch (p = j, S = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                gr(4, p, p.return);
                break;
              case 1:
                In(p, p.return);
                var w = p.stateNode;
                if (typeof w.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, w.props = t.memoizedProps, w.state = t.memoizedState, w.componentWillUnmount();
                  } catch (x) {
                    me(r, n, x);
                  }
                }
                break;
              case 5:
                In(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  Vs(v);
                  continue;
                }
            }
            S !== null ? (S.return = p, j = S) : Vs(v);
          }
          h = h.sibling;
        }
        e: for (h = null, v = e; ; ) {
          if (v.tag === 5) {
            if (h === null) {
              h = v;
              try {
                l = v.stateNode, c ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (u = v.stateNode, s = v.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = Na("display", i));
              } catch (x) {
                me(e, e.return, x);
              }
            }
          } else if (v.tag === 6) {
            if (h === null) try {
              v.stateNode.nodeValue = c ? "" : v.memoizedProps;
            } catch (x) {
              me(e, e.return, x);
            }
          } else if ((v.tag !== 22 && v.tag !== 23 || v.memoizedState === null || v === e) && v.child !== null) {
            v.child.return = v, v = v.child;
            continue;
          }
          if (v === e) break e;
          for (; v.sibling === null; ) {
            if (v.return === null || v.return === e) break e;
            h === v && (h = null), v = v.return;
          }
          h === v && (h = null), v.sibling.return = v.return, v = v.sibling;
        }
      }
      break;
    case 19:
      ft(t, e), wt(e), r & 4 && $s(e);
      break;
    case 21:
      break;
    default:
      ft(
        t,
        e
      ), wt(e);
  }
}
function wt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (bc(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(k(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (Sr(l, ""), r.flags &= -33);
          var o = Us(e);
          Fi(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, u = Us(e);
          Di(e, u, i);
          break;
        default:
          throw Error(k(161));
      }
    } catch (s) {
      me(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Lp(e, t, n) {
  j = e, nf(e);
}
function nf(e, t, n) {
  for (var r = (e.mode & 1) !== 0; j !== null; ) {
    var l = j, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || ol;
      if (!i) {
        var u = l.alternate, s = u !== null && u.memoizedState !== null || Ie;
        u = ol;
        var c = Ie;
        if (ol = i, (Ie = s) && !c) for (j = l; j !== null; ) i = j, s = i.child, i.tag === 22 && i.memoizedState !== null ? Ws(l) : s !== null ? (s.return = i, j = s) : Ws(l);
        for (; o !== null; ) j = o, nf(o), o = o.sibling;
        j = l, ol = u, Ie = c;
      }
      Hs(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, j = o) : Hs(e);
  }
}
function Hs(e) {
  for (; j !== null; ) {
    var t = j;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Ie || to(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Ie) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : dt(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && Ts(t, o, r);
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
              Ts(t, i, n);
            }
            break;
          case 5:
            var u = t.stateNode;
            if (n === null && t.flags & 4) {
              n = u;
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
              var c = t.alternate;
              if (c !== null) {
                var h = c.memoizedState;
                if (h !== null) {
                  var v = h.dehydrated;
                  v !== null && _r(v);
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
            throw Error(k(163));
        }
        Ie || t.flags & 512 && Oi(t);
      } catch (p) {
        me(t, t.return, p);
      }
    }
    if (t === e) {
      j = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, j = n;
      break;
    }
    j = t.return;
  }
}
function Vs(e) {
  for (; j !== null; ) {
    var t = j;
    if (t === e) {
      j = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, j = n;
      break;
    }
    j = t.return;
  }
}
function Ws(e) {
  for (; j !== null; ) {
    var t = j;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            to(4, t);
          } catch (s) {
            me(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              me(t, l, s);
            }
          }
          var o = t.return;
          try {
            Oi(t);
          } catch (s) {
            me(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Oi(t);
          } catch (s) {
            me(t, i, s);
          }
      }
    } catch (s) {
      me(t, t.return, s);
    }
    if (t === e) {
      j = null;
      break;
    }
    var u = t.sibling;
    if (u !== null) {
      u.return = t.return, j = u;
      break;
    }
    j = t.return;
  }
}
var jp = Math.ceil, Ul = Mt.ReactCurrentDispatcher, _u = Mt.ReactCurrentOwner, ot = Mt.ReactCurrentBatchConfig, b = 0, Ce = null, ye = null, ze = 0, Je = 0, On = en(0), Se = 0, Dr = null, hn = 0, no = 0, Tu = 0, yr = null, He = null, Nu = 0, Xn = 1 / 0, Ct = null, $l = !1, Ai = null, Xt = null, il = !1, Ht = null, Hl = 0, wr = 0, Bi = null, yl = -1, wl = 0;
function Be() {
  return b & 6 ? ve() : yl !== -1 ? yl : yl = ve();
}
function Gt(e) {
  return e.mode & 1 ? b & 2 && ze !== 0 ? ze & -ze : hp.transition !== null ? (wl === 0 && (wl = Ua()), wl) : (e = te, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ya(e.type)), e) : 1;
}
function vt(e, t, n, r) {
  if (50 < wr) throw wr = 0, Bi = null, Error(k(185));
  Ar(e, n, r), (!(b & 2) || e !== Ce) && (e === Ce && (!(b & 2) && (no |= n), Se === 4 && Ut(e, ze)), Ke(e, r), n === 1 && b === 0 && !(t.mode & 1) && (Xn = ve() + 500, ql && tn()));
}
function Ke(e, t) {
  var n = e.callbackNode;
  hd(e, t);
  var r = _l(e, e === Ce ? ze : 0);
  if (r === 0) n !== null && bu(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && bu(n), t === 1) e.tag === 0 ? mp(Qs.bind(null, e)) : dc(Qs.bind(null, e)), cp(function() {
      !(b & 6) && tn();
    }), n = null;
    else {
      switch ($a(r)) {
        case 1:
          n = bi;
          break;
        case 4:
          n = Aa;
          break;
        case 16:
          n = Cl;
          break;
        case 536870912:
          n = Ba;
          break;
        default:
          n = Cl;
      }
      n = ff(n, rf.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function rf(e, t) {
  if (yl = -1, wl = 0, b & 6) throw Error(k(327));
  var n = e.callbackNode;
  if ($n() && e.callbackNode !== n) return null;
  var r = _l(e, e === Ce ? ze : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Vl(e, r);
  else {
    t = r;
    var l = b;
    b |= 2;
    var o = of();
    (Ce !== e || ze !== t) && (Ct = null, Xn = ve() + 500, cn(e, t));
    do
      try {
        Op();
        break;
      } catch (u) {
        lf(e, u);
      }
    while (!0);
    du(), Ul.current = o, b = l, ye !== null ? t = 0 : (Ce = null, ze = 0, t = Se);
  }
  if (t !== 0) {
    if (t === 2 && (l = di(e), l !== 0 && (r = l, t = Ui(e, l))), t === 1) throw n = Dr, cn(e, 0), Ut(e, r), Ke(e, ve()), n;
    if (t === 6) Ut(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Mp(l) && (t = Vl(e, r), t === 2 && (o = di(e), o !== 0 && (r = o, t = Ui(e, o))), t === 1)) throw n = Dr, cn(e, 0), Ut(e, r), Ke(e, ve()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(k(345));
        case 2:
          on(e, He, Ct);
          break;
        case 3:
          if (Ut(e, r), (r & 130023424) === r && (t = Nu + 500 - ve(), 10 < t)) {
            if (_l(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              Be(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = xi(on.bind(null, e, He, Ct), t);
            break;
          }
          on(e, He, Ct);
          break;
        case 4:
          if (Ut(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - ht(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = ve() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * jp(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = xi(on.bind(null, e, He, Ct), r);
            break;
          }
          on(e, He, Ct);
          break;
        case 5:
          on(e, He, Ct);
          break;
        default:
          throw Error(k(329));
      }
    }
  }
  return Ke(e, ve()), e.callbackNode === n ? rf.bind(null, e) : null;
}
function Ui(e, t) {
  var n = yr;
  return e.current.memoizedState.isDehydrated && (cn(e, t).flags |= 256), e = Vl(e, t), e !== 2 && (t = He, He = n, t !== null && $i(t)), e;
}
function $i(e) {
  He === null ? He = e : He.push.apply(He, e);
}
function Mp(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!gt(o(), l)) return !1;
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
function Ut(e, t) {
  for (t &= ~Tu, t &= ~no, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - ht(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Qs(e) {
  if (b & 6) throw Error(k(327));
  $n();
  var t = _l(e, 0);
  if (!(t & 1)) return Ke(e, ve()), null;
  var n = Vl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = di(e);
    r !== 0 && (t = r, n = Ui(e, r));
  }
  if (n === 1) throw n = Dr, cn(e, 0), Ut(e, t), Ke(e, ve()), n;
  if (n === 6) throw Error(k(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, on(e, He, Ct), Ke(e, ve()), null;
}
function Pu(e, t) {
  var n = b;
  b |= 1;
  try {
    return e(t);
  } finally {
    b = n, b === 0 && (Xn = ve() + 500, ql && tn());
  }
}
function vn(e) {
  Ht !== null && Ht.tag === 0 && !(b & 6) && $n();
  var t = b;
  b |= 1;
  var n = ot.transition, r = te;
  try {
    if (ot.transition = null, te = 1, e) return e();
  } finally {
    te = r, ot.transition = n, b = t, !(b & 6) && tn();
  }
}
function zu() {
  Je = On.current, oe(On);
}
function cn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, ap(n)), ye !== null) for (n = ye.return; n !== null; ) {
    var r = n;
    switch (au(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Rl();
        break;
      case 3:
        Kn(), oe(We), oe(Oe), yu();
        break;
      case 5:
        gu(r);
        break;
      case 4:
        Kn();
        break;
      case 13:
        oe(ce);
        break;
      case 19:
        oe(ce);
        break;
      case 10:
        pu(r.type._context);
        break;
      case 22:
      case 23:
        zu();
    }
    n = n.return;
  }
  if (Ce = e, ye = e = Jt(e.current, null), ze = Je = t, Se = 0, Dr = null, Tu = no = hn = 0, He = yr = null, sn !== null) {
    for (t = 0; t < sn.length; t++) if (n = sn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    sn = null;
  }
  return e;
}
function lf(e, t) {
  do {
    var n = ye;
    try {
      if (du(), hl.current = Bl, Al) {
        for (var r = fe.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Al = !1;
      }
      if (mn = 0, Ee = xe = fe = null, vr = !1, Mr = 0, _u.current = null, n === null || n.return === null) {
        Se = 1, Dr = t, ye = null;
        break;
      }
      e: {
        var o = e, i = n.return, u = n, s = t;
        if (t = ze, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var c = s, h = u, v = h.tag;
          if (!(h.mode & 1) && (v === 0 || v === 11 || v === 15)) {
            var p = h.alternate;
            p ? (h.updateQueue = p.updateQueue, h.memoizedState = p.memoizedState, h.lanes = p.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var S = js(i);
          if (S !== null) {
            S.flags &= -257, Ms(S, i, u, o, t), S.mode & 1 && Ls(o, c, t), t = S, s = c;
            var w = t.updateQueue;
            if (w === null) {
              var x = /* @__PURE__ */ new Set();
              x.add(s), t.updateQueue = x;
            } else w.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Ls(o, c, t), Ru();
              break e;
            }
            s = Error(k(426));
          }
        } else if (se && u.mode & 1) {
          var R = js(i);
          if (R !== null) {
            !(R.flags & 65536) && (R.flags |= 256), Ms(R, i, u, o, t), cu(Yn(s, u));
            break e;
          }
        }
        o = s = Yn(s, u), Se !== 4 && (Se = 2), yr === null ? yr = [o] : yr.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var f = $c(o, s, t);
              _s(o, f);
              break e;
            case 1:
              u = s;
              var a = o.type, d = o.stateNode;
              if (!(o.flags & 128) && (typeof a.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (Xt === null || !Xt.has(d)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var y = Hc(o, u, t);
                _s(o, y);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      sf(n);
    } catch (z) {
      t = z, ye === n && n !== null && (ye = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function of() {
  var e = Ul.current;
  return Ul.current = Bl, e === null ? Bl : e;
}
function Ru() {
  (Se === 0 || Se === 3 || Se === 2) && (Se = 4), Ce === null || !(hn & 268435455) && !(no & 268435455) || Ut(Ce, ze);
}
function Vl(e, t) {
  var n = b;
  b |= 2;
  var r = of();
  (Ce !== e || ze !== t) && (Ct = null, cn(e, t));
  do
    try {
      Ip();
      break;
    } catch (l) {
      lf(e, l);
    }
  while (!0);
  if (du(), b = n, Ul.current = r, ye !== null) throw Error(k(261));
  return Ce = null, ze = 0, Se;
}
function Ip() {
  for (; ye !== null; ) uf(ye);
}
function Op() {
  for (; ye !== null && !id(); ) uf(ye);
}
function uf(e) {
  var t = cf(e.alternate, e, Je);
  e.memoizedProps = e.pendingProps, t === null ? sf(e) : ye = t, _u.current = null;
}
function sf(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Pp(n, t), n !== null) {
        n.flags &= 32767, ye = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        Se = 6, ye = null;
        return;
      }
    } else if (n = Np(n, t, Je), n !== null) {
      ye = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ye = t;
      return;
    }
    ye = t = e;
  } while (t !== null);
  Se === 0 && (Se = 5);
}
function on(e, t, n) {
  var r = te, l = ot.transition;
  try {
    ot.transition = null, te = 1, Dp(e, t, n, r);
  } finally {
    ot.transition = l, te = r;
  }
  return null;
}
function Dp(e, t, n, r) {
  do
    $n();
  while (Ht !== null);
  if (b & 6) throw Error(k(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(k(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (vd(e, o), e === Ce && (ye = Ce = null, ze = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || il || (il = !0, ff(Cl, function() {
    return $n(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = ot.transition, ot.transition = null;
    var i = te;
    te = 1;
    var u = b;
    b |= 4, _u.current = null, Rp(e, n), tf(n, e), np(yi), Tl = !!gi, yi = gi = null, e.current = n, Lp(n), ud(), b = u, te = i, ot.transition = o;
  } else e.current = n;
  if (il && (il = !1, Ht = e, Hl = l), o = e.pendingLanes, o === 0 && (Xt = null), cd(n.stateNode), Ke(e, ve()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if ($l) throw $l = !1, e = Ai, Ai = null, e;
  return Hl & 1 && e.tag !== 0 && $n(), o = e.pendingLanes, o & 1 ? e === Bi ? wr++ : (wr = 0, Bi = e) : wr = 0, tn(), null;
}
function $n() {
  if (Ht !== null) {
    var e = $a(Hl), t = ot.transition, n = te;
    try {
      if (ot.transition = null, te = 16 > e ? 16 : e, Ht === null) var r = !1;
      else {
        if (e = Ht, Ht = null, Hl = 0, b & 6) throw Error(k(331));
        var l = b;
        for (b |= 4, j = e.current; j !== null; ) {
          var o = j, i = o.child;
          if (j.flags & 16) {
            var u = o.deletions;
            if (u !== null) {
              for (var s = 0; s < u.length; s++) {
                var c = u[s];
                for (j = c; j !== null; ) {
                  var h = j;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      gr(8, h, o);
                  }
                  var v = h.child;
                  if (v !== null) v.return = h, j = v;
                  else for (; j !== null; ) {
                    h = j;
                    var p = h.sibling, S = h.return;
                    if (qc(h), h === c) {
                      j = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = S, j = p;
                      break;
                    }
                    j = S;
                  }
                }
              }
              var w = o.alternate;
              if (w !== null) {
                var x = w.child;
                if (x !== null) {
                  w.child = null;
                  do {
                    var R = x.sibling;
                    x.sibling = null, x = R;
                  } while (x !== null);
                }
              }
              j = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, j = i;
          else e: for (; j !== null; ) {
            if (o = j, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                gr(9, o, o.return);
            }
            var f = o.sibling;
            if (f !== null) {
              f.return = o.return, j = f;
              break e;
            }
            j = o.return;
          }
        }
        var a = e.current;
        for (j = a; j !== null; ) {
          i = j;
          var d = i.child;
          if (i.subtreeFlags & 2064 && d !== null) d.return = i, j = d;
          else e: for (i = a; j !== null; ) {
            if (u = j, u.flags & 2048) try {
              switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  to(9, u);
              }
            } catch (z) {
              me(u, u.return, z);
            }
            if (u === i) {
              j = null;
              break e;
            }
            var y = u.sibling;
            if (y !== null) {
              y.return = u.return, j = y;
              break e;
            }
            j = u.return;
          }
        }
        if (b = l, tn(), kt && typeof kt.onPostCommitFiberRoot == "function") try {
          kt.onPostCommitFiberRoot(Yl, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      te = n, ot.transition = t;
    }
  }
  return !1;
}
function Ks(e, t, n) {
  t = Yn(n, t), t = $c(e, t, 1), e = Yt(e, t, 1), t = Be(), e !== null && (Ar(e, 1, t), Ke(e, t));
}
function me(e, t, n) {
  if (e.tag === 3) Ks(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Ks(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Xt === null || !Xt.has(r))) {
        e = Yn(n, e), e = Hc(t, e, 1), t = Yt(t, e, 1), e = Be(), t !== null && (Ar(t, 1, e), Ke(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Fp(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Be(), e.pingedLanes |= e.suspendedLanes & n, Ce === e && (ze & n) === n && (Se === 4 || Se === 3 && (ze & 130023424) === ze && 500 > ve() - Nu ? cn(e, 0) : Tu |= n), Ke(e, t);
}
function af(e, t) {
  t === 0 && (e.mode & 1 ? (t = Jr, Jr <<= 1, !(Jr & 130023424) && (Jr = 4194304)) : t = 1);
  var n = Be();
  e = Lt(e, t), e !== null && (Ar(e, t, n), Ke(e, n));
}
function Ap(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), af(e, n);
}
function Bp(e, t) {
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
      throw Error(k(314));
  }
  r !== null && r.delete(t), af(e, n);
}
var cf;
cf = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || We.current) Ve = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ve = !1, Tp(e, t, n);
    Ve = !!(e.flags & 131072);
  }
  else Ve = !1, se && t.flags & 1048576 && pc(t, Ml, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      gl(e, t), e = t.pendingProps;
      var l = Vn(t, Oe.current);
      Un(t, n), l = xu(null, t, r, e, l, n);
      var o = Su();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Qe(r) ? (o = !0, Ll(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, hu(t), l.updater = eo, t.stateNode = l, l._reactInternals = t, Ni(t, r, e, n), t = Ri(null, t, r, !0, o, n)) : (t.tag = 0, se && o && su(t), Ae(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (gl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = $p(r), e = dt(r, e), l) {
          case 0:
            t = zi(null, t, r, e, n);
            break e;
          case 1:
            t = Ds(null, t, r, e, n);
            break e;
          case 11:
            t = Is(null, t, r, e, n);
            break e;
          case 14:
            t = Os(null, t, r, dt(r.type, e), n);
            break e;
        }
        throw Error(k(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), zi(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), Ds(e, t, r, l, n);
    case 3:
      e: {
        if (Kc(t), e === null) throw Error(k(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, wc(e, t), Dl(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Yn(Error(k(423)), t), t = Fs(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Yn(Error(k(424)), t), t = Fs(e, t, r, n, l);
          break e;
        } else for (Ze = Kt(t.stateNode.containerInfo.firstChild), qe = t, se = !0, mt = null, n = gc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Wn(), r === l) {
            t = jt(e, t, n);
            break e;
          }
          Ae(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return xc(t), e === null && Ci(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, wi(r, l) ? i = null : o !== null && wi(r, o) && (t.flags |= 32), Qc(e, t), Ae(e, t, i, n), t.child;
    case 6:
      return e === null && Ci(t), null;
    case 13:
      return Yc(e, t, n);
    case 4:
      return vu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : Ae(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), Is(e, t, r, l, n);
    case 7:
      return Ae(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ae(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ae(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, ne(Il, r._currentValue), r._currentValue = i, o !== null) if (gt(o.value, i)) {
          if (o.children === l.children && !We.current) {
            t = jt(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var u = o.dependencies;
          if (u !== null) {
            i = o.child;
            for (var s = u.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = Pt(-1, n & -n), s.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var h = c.pending;
                    h === null ? s.next = s : (s.next = h.next, h.next = s), c.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), _i(
                  o.return,
                  n,
                  t
                ), u.lanes |= n;
                break;
              }
              s = s.next;
            }
          } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (i = o.return, i === null) throw Error(k(341));
            i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), _i(i, n, t), i = o.sibling;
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
      return l = t.type, r = t.pendingProps.children, Un(t, n), l = it(l), r = r(l), t.flags |= 1, Ae(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = dt(r, t.pendingProps), l = dt(r.type, l), Os(e, t, r, l, n);
    case 15:
      return Vc(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), gl(e, t), t.tag = 1, Qe(r) ? (e = !0, Ll(t)) : e = !1, Un(t, n), Uc(t, r, l), Ni(t, r, l, n), Ri(null, t, r, !0, e, n);
    case 19:
      return Xc(e, t, n);
    case 22:
      return Wc(e, t, n);
  }
  throw Error(k(156, t.tag));
};
function ff(e, t) {
  return Fa(e, t);
}
function Up(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function lt(e, t, n, r) {
  return new Up(e, t, n, r);
}
function Lu(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function $p(e) {
  if (typeof e == "function") return Lu(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Ji) return 11;
    if (e === Zi) return 14;
  }
  return 2;
}
function Jt(e, t) {
  var n = e.alternate;
  return n === null ? (n = lt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function xl(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") Lu(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case _n:
      return fn(n.children, l, o, t);
    case Gi:
      i = 8, l |= 8;
      break;
    case Zo:
      return e = lt(12, n, t, l | 2), e.elementType = Zo, e.lanes = o, e;
    case qo:
      return e = lt(13, n, t, l), e.elementType = qo, e.lanes = o, e;
    case bo:
      return e = lt(19, n, t, l), e.elementType = bo, e.lanes = o, e;
    case xa:
      return ro(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ya:
          i = 10;
          break e;
        case wa:
          i = 9;
          break e;
        case Ji:
          i = 11;
          break e;
        case Zi:
          i = 14;
          break e;
        case Ft:
          i = 16, r = null;
          break e;
      }
      throw Error(k(130, e == null ? e : typeof e, ""));
  }
  return t = lt(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function fn(e, t, n, r) {
  return e = lt(7, e, r, t), e.lanes = n, e;
}
function ro(e, t, n, r) {
  return e = lt(22, e, r, t), e.elementType = xa, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Wo(e, t, n) {
  return e = lt(6, e, null, t), e.lanes = n, e;
}
function Qo(e, t, n) {
  return t = lt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Hp(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = _o(0), this.expirationTimes = _o(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _o(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function ju(e, t, n, r, l, o, i, u, s) {
  return e = new Hp(e, t, n, u, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = lt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, hu(o), e;
}
function Vp(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Cn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function df(e) {
  if (!e) return qt;
  e = e._reactInternals;
  e: {
    if (yn(e) !== e || e.tag !== 1) throw Error(k(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Qe(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(k(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Qe(n)) return fc(e, n, t);
  }
  return t;
}
function pf(e, t, n, r, l, o, i, u, s) {
  return e = ju(n, r, !0, e, l, o, i, u, s), e.context = df(null), n = e.current, r = Be(), l = Gt(n), o = Pt(r, l), o.callback = t ?? null, Yt(n, o, l), e.current.lanes = l, Ar(e, l, r), Ke(e, r), e;
}
function lo(e, t, n, r) {
  var l = t.current, o = Be(), i = Gt(l);
  return n = df(n), t.context === null ? t.context = n : t.pendingContext = n, t = Pt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Yt(l, t, i), e !== null && (vt(e, l, i, o), ml(e, l, i)), i;
}
function Wl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Ys(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Mu(e, t) {
  Ys(e, t), (e = e.alternate) && Ys(e, t);
}
function Wp() {
  return null;
}
var mf = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Iu(e) {
  this._internalRoot = e;
}
oo.prototype.render = Iu.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(k(409));
  lo(e, t, null, null);
};
oo.prototype.unmount = Iu.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    vn(function() {
      lo(null, e, null, null);
    }), t[Rt] = null;
  }
};
function oo(e) {
  this._internalRoot = e;
}
oo.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Wa();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Bt.length && t !== 0 && t < Bt[n].priority; n++) ;
    Bt.splice(n, 0, e), n === 0 && Ka(e);
  }
};
function Ou(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function io(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Xs() {
}
function Qp(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = Wl(i);
        o.call(c);
      };
    }
    var i = pf(t, r, e, 0, null, !1, !1, "", Xs);
    return e._reactRootContainer = i, e[Rt] = i.current, Pr(e.nodeType === 8 ? e.parentNode : e), vn(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var u = r;
    r = function() {
      var c = Wl(s);
      u.call(c);
    };
  }
  var s = ju(e, 0, !1, null, null, !1, !1, "", Xs);
  return e._reactRootContainer = s, e[Rt] = s.current, Pr(e.nodeType === 8 ? e.parentNode : e), vn(function() {
    lo(t, s, n, r);
  }), s;
}
function uo(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var u = l;
      l = function() {
        var s = Wl(i);
        u.call(s);
      };
    }
    lo(t, i, e, l);
  } else i = Qp(n, t, e, l, r);
  return Wl(i);
}
Ha = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = ar(t.pendingLanes);
        n !== 0 && (eu(t, n | 1), Ke(t, ve()), !(b & 6) && (Xn = ve() + 500, tn()));
      }
      break;
    case 13:
      vn(function() {
        var r = Lt(e, 1);
        if (r !== null) {
          var l = Be();
          vt(r, e, 1, l);
        }
      }), Mu(e, 1);
  }
};
tu = function(e) {
  if (e.tag === 13) {
    var t = Lt(e, 134217728);
    if (t !== null) {
      var n = Be();
      vt(t, e, 134217728, n);
    }
    Mu(e, 134217728);
  }
};
Va = function(e) {
  if (e.tag === 13) {
    var t = Gt(e), n = Lt(e, t);
    if (n !== null) {
      var r = Be();
      vt(n, e, t, r);
    }
    Mu(e, t);
  }
};
Wa = function() {
  return te;
};
Qa = function(e, t) {
  var n = te;
  try {
    return te = e, t();
  } finally {
    te = n;
  }
};
ai = function(e, t, n) {
  switch (t) {
    case "input":
      if (ni(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Zl(r);
            if (!l) throw Error(k(90));
            ka(r), ni(r, l);
          }
        }
      }
      break;
    case "textarea":
      Ca(e, n);
      break;
    case "select":
      t = n.value, t != null && Dn(e, !!n.multiple, t, !1);
  }
};
La = Pu;
ja = vn;
var Kp = { usingClientEntryPoint: !1, Events: [Ur, zn, Zl, za, Ra, Pu] }, ir = { findFiberByHostInstance: un, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Yp = { bundleType: ir.bundleType, version: ir.version, rendererPackageName: ir.rendererPackageName, rendererConfig: ir.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Mt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Oa(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: ir.findFiberByHostInstance || Wp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ul = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ul.isDisabled && ul.supportsFiber) try {
    Yl = ul.inject(Yp), kt = ul;
  } catch {
  }
}
et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kp;
et.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Ou(t)) throw Error(k(200));
  return Vp(e, t, null, n);
};
et.createRoot = function(e, t) {
  if (!Ou(e)) throw Error(k(299));
  var n = !1, r = "", l = mf;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ju(e, 1, !1, null, null, n, !1, r, l), e[Rt] = t.current, Pr(e.nodeType === 8 ? e.parentNode : e), new Iu(t);
};
et.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(k(188)) : (e = Object.keys(e).join(","), Error(k(268, e)));
  return e = Oa(t), e = e === null ? null : e.stateNode, e;
};
et.flushSync = function(e) {
  return vn(e);
};
et.hydrate = function(e, t, n) {
  if (!io(t)) throw Error(k(200));
  return uo(null, e, t, !0, n);
};
et.hydrateRoot = function(e, t, n) {
  if (!Ou(e)) throw Error(k(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = mf;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = pf(t, null, e, 1, n ?? null, l, !1, o, i), e[Rt] = t.current, Pr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new oo(t);
};
et.render = function(e, t, n) {
  if (!io(t)) throw Error(k(200));
  return uo(null, e, t, !1, n);
};
et.unmountComponentAtNode = function(e) {
  if (!io(e)) throw Error(k(40));
  return e._reactRootContainer ? (vn(function() {
    uo(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Rt] = null;
    });
  }), !0) : !1;
};
et.unstable_batchedUpdates = Pu;
et.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!io(n)) throw Error(k(200));
  if (e == null || e._reactInternals === void 0) throw Error(k(38));
  return uo(e, t, n, !1, r);
};
et.version = "18.3.1-next-f1338f8080-20240426";
function hf() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hf);
    } catch (e) {
      console.error(e);
    }
}
hf(), ma.exports = et;
var Xp = ma.exports, vf, Gs = Xp;
vf = Gs.createRoot, Gs.hydrateRoot;
const Ql = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), Gp = 12, Js = [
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
], gf = {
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
}, yf = {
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
function Jp(e, t) {
  const n = e ? gf : yf;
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
function Zp(e) {
  let t = 0, n = 0, r = 0;
  const l = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());
  if (l) {
    const o = l[1];
    o.length === 3 ? (t = parseInt(o[0] + o[0], 16), n = parseInt(o[1] + o[1], 16), r = parseInt(o[2] + o[2], 16)) : (t = parseInt(o.slice(0, 2), 16), n = parseInt(o.slice(2, 4), 16), r = parseInt(o.slice(4, 6), 16));
  } else {
    const o = /rgba?\(([^)]+)\)/i.exec(e);
    if (!o) return null;
    const i = o[1].split(",").map((u) => parseFloat(u));
    if (i.length < 3 || i.slice(0, 3).some((u) => isNaN(u))) return null;
    t = i[0], n = i[1], r = i[2];
  }
  return (0.2126 * t + 0.7152 * n + 0.0722 * r) / 255;
}
const I = {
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
function Zs() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 905;
}
function qp(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function Du(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function qs(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function bp(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function em() {
  const e = /* @__PURE__ */ new Date(), t = (n) => (n < 10 ? "0" : "") + n;
  return `${e.getFullYear()}${t(e.getMonth() + 1)}${t(e.getDate())}`;
}
function Ko(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function wf(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, u = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, s = Math.floor(e / u) * u, c = [];
  for (let h = s; h <= t + u * 1e-3; h += u) c.push(h);
  return c;
}
function tm(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function bs(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function Yo(e, t) {
  if (t === "stock") {
    const n = tm(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    bs("/stock-analysis");
    return;
  }
  bs(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function sl(e, t, n = "f62") {
  const r = {
    stock: "m%3A0%2Bt%3A6%2Cm%3A0%2Bt%3A80%2Cm%3A1%2Bt%3A2%2Cm%3A1%2Bt%3A23",
    industry: "m%3A90%2Bt%3A2",
    concept: "m%3A90%2Bt%3A3"
  }, l = "b2884a393a59ad64002292a3e90d46a5";
  return new Promise((o, i) => {
    const u = "cbMF" + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement("script");
    s.id = u;
    let c = !1;
    const h = () => {
      clearTimeout(v);
      const p = document.getElementById(u);
      p && p.remove();
      try {
        delete window[u];
      } catch {
      }
    }, v = setTimeout(() => {
      c || (c = !0, h(), i(new Error("push2test 超时")));
    }, 1e4);
    window[u] = (p) => {
      if (c) return;
      c = !0, h();
      const S = p && p.data || {}, w = (S.diff || []).map((x) => ({
        code: String(x.f12 || ""),
        name: String(x.f14 || ""),
        price: x.f2 === "-" ? null : +x.f2,
        pct: x.f3 === "-" ? null : +x.f3,
        main: x.f62 === "-" ? null : +x.f62,
        ratio: x.f184 === "-" ? null : +x.f184,
        main5: x.f164 === "-" ? null : +x.f164
      })).filter((x) => x.code);
      o({ total: S.total || w.length, rows: w, ts: Math.floor(Date.now() / 1e3), metric: n });
    }, s.onerror = () => {
      c || (c = !0, h(), i(new Error("push2test 网络不可达")));
    }, s.src = "https://push2test.eastmoney.com/api/qt/clist/get?pn=1&pz=100&po=" + t + "&np=1&fltt=2&invt=2&fid=" + n + "&fs=" + r[e] + "&fields=f12,f14,f2,f3,f62,f184,f164,f174&ut=" + l + "&cb=" + u + "&_=" + Date.now(), document.body.appendChild(s);
  });
}
async function En(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch(Ql + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + Ql + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function nm(e) {
  const t = new Date(e * 1e3 + 288e5), n = t.getUTCHours() * 60 + t.getUTCMinutes();
  return n <= 570 ? 0 : n <= 690 ? n - 570 : n <= 779 ? 119 : n <= 900 ? 120 + (n - 780) : 239;
}
function Xo(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
const ea = 96;
function rm(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, u = A.useRef(null), s = A.useRef(null), c = A.useRef(null), h = A.useRef(null), v = A.useRef(-1), p = A.useRef([]), S = A.useRef(null), w = A.useRef(null);
  return S.current = e.onToggle || null, A.useEffect(() => {
    const x = s.current, R = c.current;
    function f() {
      const _ = [];
      for (const E of n) {
        const C = [];
        for (const O of t) {
          const L = O.data[E];
          L != null && !isNaN(L) && C.push({ t: O.t, v: L });
        }
        C.length && _.push({ code: E, name: l[E] || E, color: r[E] || "#94a3b8", pts: C });
      }
      return _;
    }
    function a() {
      const _ = s.current;
      if (!_) return;
      const E = _.getBoundingClientRect(), C = window.devicePixelRatio || 1, O = E.width > 0 ? E.width : 860, L = E.height > 0 ? E.height : 420;
      _.width = Math.round(O * C), _.height = Math.round(L * C);
      const g = _.getContext("2d");
      g.setTransform(C, 0, 0, C, 0, 0), g.fillStyle = i.card, g.fillRect(0, 0, O, L);
      const P = f();
      if (!P.length) {
        g.fillStyle = i.muted, g.font = "13px sans-serif", g.textAlign = "center", g.textBaseline = "middle", g.fillText(o, O / 2, L / 2), h.current = null;
        return;
      }
      let K = 1 / 0, pe = -1 / 0, q = 1 / 0, G = -1 / 0;
      P.forEach((ie) => ie.pts.forEach((ae) => {
        ae.t < K && (K = ae.t), ae.t > pe && (pe = ae.t), ae.v < q && (q = ae.v), ae.v > G && (G = ae.v);
      }));
      const re = pe - K < 60, N = ea, D = 64, M = 16 + N, U = 16, J = 28, ge = O - D - M, V = L - U - J;
      isFinite(q) || (q = -1e8, G = 1e8), q === G && (q -= 1e8, G += 1e8);
      const W = (G - q) * 0.08;
      q -= W, G += W;
      const X = (ie) => re ? D + ge * 0.5 : D + nm(ie) / 239 * ge, Z = (ie) => U + (G - ie) / (G - q) * V, _e = wf(q, G, 5), st = _e.length > 1 ? _e[1] - _e[0] : 1e8;
      g.font = "11px sans-serif", g.textAlign = "right", g.textBaseline = "middle", _e.forEach((ie) => {
        const ae = Z(ie);
        g.strokeStyle = i.grid, g.beginPath(), g.moveTo(D, ae), g.lineTo(O - M, ae), g.stroke(), g.fillStyle = i.muted, g.fillText((ie / 1e8).toFixed(st / 1e8 >= 1 ? 1 : 2), D - 8, ae);
      }), q < 0 && G > 0 && (g.save(), g.setLineDash([4, 4]), g.strokeStyle = i.axisLine, g.beginPath(), g.moveTo(D, Z(0)), g.lineTo(O - M, Z(0)), g.stroke(), g.restore());
      const Ye = v.current, at = Ye >= 0 && P[0] && P[0].pts[Ye] ? P[0].pts[Ye].t : null;
      if (re)
        g.fillStyle = i.muted, g.font = "12px sans-serif", g.textAlign = "center", g.textBaseline = "top", g.fillText("交易时段每 30s 采样积累曲线 · 当前 " + Ko(K) + " 快照", O / 2, U + 4), g.fillText(Ko(K), X(K), L - J + 8);
      else {
        g.textAlign = "center", g.textBaseline = "top", [
          [0, "09:30"],
          [30, "10:00"],
          [60, "10:30"],
          [90, "11:00"],
          [120, "11:30/13:00"],
          [150, "13:30"],
          [180, "14:00"],
          [210, "14:30"],
          [239, "15:00"]
        ].forEach(([$, he]) => {
          const ct = D + $ / 239 * ge;
          let yt = "center", It = ct;
          if ($ === 0)
            yt = "left", It = D - 2;
          else if ($ === 239)
            yt = "right", It = O - M + 2;
          else if (ct < D + 16 || ct > O - M - 16) return;
          g.fillStyle = i.muted, g.textAlign = yt, g.fillText(he, It, L - J + 8), g.strokeStyle = i.gridSoft, g.beginPath(), g.moveTo(ct, U), g.lineTo(ct, L - J), g.stroke();
        }), g.textAlign = "center", p.current = [];
        const ae = [];
        P.forEach(($) => {
          const he = $.pts[$.pts.length - 1];
          ae.push({ code: $.code, name: $.name, color: $.color, v: he.v, ex: X(he.t), ey: Z(he.v) });
        });
        const ue = ae.filter(($) => $.v >= 0).sort(($, he) => he.v - $.v).slice(0, 10).sort(($, he) => $.ey - he.ey), Le = ae.filter(($) => $.v < 0).sort(($, he) => $.v - he.v).slice(0, 10).sort(($, he) => $.ey - he.ey), we = O - N + 8, De = ($, he, ct) => {
          const yt = $.length;
          if (!yt) return;
          const It = Math.max(7.5, Math.min(8.5, (ct - he) / yt - 3));
          $.forEach((Xe, so) => {
            const nn = he + (ct - he) * (yt === 1 ? 0.5 : (so + 0.5) / yt), rn = w.current === Xe.code, wn = w.current != null && !rn;
            g.strokeStyle = Xe.color, g.fillStyle = Xe.color, g.globalAlpha = rn ? 1 : wn ? 0.3 : 0.4, g.lineWidth = 1, g.beginPath(), g.moveTo(Math.min(Xe.ex + 4, we - 7), Xe.ey), g.lineTo(we - 5, nn), g.stroke();
            const ao = Xe.v >= 0 ? "#f04438" : "#12b76a";
            g.globalAlpha = wn ? 0.3 : 1, g.beginPath(), g.arc(we - 3, nn, 2, 0, Math.PI * 2), g.fill(), g.font = (rn ? "bold " : "") + It.toFixed(1) + "px sans-serif", g.textAlign = "left", g.textBaseline = "middle", g.fillStyle = "#ffffff", g.fillText("· " + Xe.name, we, nn);
            const qn = g.measureText("· " + Xe.name).width;
            g.fillStyle = ao, wn || (g.font = "bold " + It.toFixed(1) + "px sans-serif"), g.fillText((Xe.v >= 0 ? "+" : "") + (Xe.v / 1e8).toFixed(2) + "亿", we + qn + 3, nn), g.globalAlpha = 1, p.current.push({ code: Xe.code, x: we - 8, y: nn - 8, w: N - 12, h: 16 });
          });
        };
        De(ue, U + 4, U + V * 0.52), De(Le, U + V * 0.52 + 8, L - J - 2), at != null && (g.save(), g.setLineDash([3, 3]), g.strokeStyle = i.hoverLine, g.beginPath(), g.moveTo(X(at), U), g.lineTo(X(at), L - J), g.stroke(), g.restore());
      }
      g.save(), g.beginPath(), g.rect(D, 0, ge, L - J), g.clip(), P.forEach((ie) => {
        const ae = w.current != null && w.current !== ie.code;
        if (g.globalAlpha = ae ? 0.3 : 1, g.strokeStyle = ie.color, g.fillStyle = ie.color, g.lineWidth = w.current === ie.code ? 2.5 : 1.2, re) {
          const ue = ie.pts[ie.pts.length - 1];
          g.beginPath(), g.arc(X(ue.t), Z(ue.v), 3.5, 0, Math.PI * 2), g.fill();
        } else if (g.beginPath(), ie.pts.forEach((ue, Le) => {
          const we = X(ue.t), De = Z(ue.v);
          Le === 0 ? g.moveTo(we, De) : g.lineTo(we, De);
        }), g.stroke(), at != null) {
          let ue = null, Le = 1 / 0;
          for (const we of ie.pts) {
            const De = Math.abs(we.t - at);
            De < Le && (Le = De, ue = we);
          }
          ue && (g.beginPath(), g.arc(X(ue.t), Z(ue.v), 3, 0, Math.PI * 2), g.fill());
        }
        g.globalAlpha = 1;
      }), g.restore(), h.current = { vis: P, X, single: re };
    }
    function d(_) {
      const E = s.current, C = E.getBoundingClientRect(), O = _.clientX - C.left, L = _.clientY - C.top;
      if (O > C.width - ea) {
        R.style.display = "none";
        const W = p.current.find((Z) => O >= Z.x && O <= Z.x + Z.w && L >= Z.y && L <= Z.y + Z.h), X = W ? W.code : null;
        X !== w.current && (w.current = X, a());
        return;
      }
      w.current && (w.current = null, a());
      const g = h.current;
      if (!g || g.single) return;
      const P = s.current, K = P.getBoundingClientRect(), pe = _.clientX - K.left, q = g.vis[0].pts;
      let G = -1, re = 1 / 0;
      for (let W = 0; W < q.length; W++) {
        const X = Math.abs(g.X(q[W].t) - pe);
        X < re && (re = X, G = W);
      }
      if (G < 0) return;
      v.current = G, a();
      const N = q[G].t, D = g.vis.map((W) => {
        let X = null, Z = 1 / 0;
        for (const _e of W.pts) {
          const st = Math.abs(_e.t - N);
          st < Z && (Z = st, X = _e);
        }
        return X ? { name: W.name, color: W.color, v: X.v } : null;
      }).filter((W) => W != null).sort((W, X) => X.v - W.v);
      let M = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + Ko(q[G].t) + " · 累计主力净流入</div>";
      D.forEach((W) => {
        M += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + W.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + W.name + '</span><span style="margin-left:auto;color:' + (W.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Du(W.v) + "</span></div>";
      }), R.innerHTML = M, R.style.display = "block";
      const U = R.offsetWidth, J = R.offsetHeight;
      let ge = g.X(q[G].t) + 14;
      ge + U > K.width - 8 && (ge = g.X(q[G].t) - U - 14);
      let V = _.clientY - K.top - J / 2;
      V < 6 && (V = 6), V + J > K.height - 6 && (V = K.height - J - 6), R.style.left = ge + "px", R.style.top = V + "px";
    }
    function y() {
      v.current = -1, w.current = null, R.style.display = "none", a();
    }
    a(), x.addEventListener("mousemove", d), x.addEventListener("mouseleave", y);
    const z = new ResizeObserver(a);
    return z.observe(u.current), () => {
      x.removeEventListener("mousemove", d), x.removeEventListener("mouseleave", y), z.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ T.jsxs("div", { ref: u, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: I.card, border: "1px solid " + I.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ T.jsx("canvas", { ref: s, onClick: (x) => {
      const R = x.target.getBoundingClientRect(), f = x.clientX - R.left, a = x.clientY - R.top, d = p.current.find((y) => f >= y.x && f <= y.x + y.w && a >= y.y && a <= y.y + y.h);
      d && S.current && S.current(d.code);
    }, style: { display: "block", width: "100%", height: "100%", cursor: "crosshair" } }),
    /* @__PURE__ */ T.jsx("div", { ref: c, style: {
      display: "none",
      position: "absolute",
      minWidth: 126,
      background: i.tipBg,
      border: "1px solid " + I.border,
      borderRadius: 7,
      padding: "4px 6px",
      fontSize: 9.5,
      pointerEvents: "none",
      zIndex: 10,
      boxShadow: i.tipShadow
    } })
  ] });
}
function ta(e) {
  const { title: t, rows: n, metric: r, kind: l, sel: o, colors: i, onToggle: u, onOpen: s, boardMap: c } = e, h = l !== "stock", v = r === "f164", p = l === "stock", S = v ? p ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px 56px 26px" : p ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px 26px", w = (R) => R == null ? I.muted : R >= 0 ? I.up : I.down, x = {
    display: "grid",
    gridTemplateColumns: S,
    gap: 4,
    alignItems: "center",
    padding: "4px 8px",
    position: "sticky",
    top: 0,
    background: I.card,
    color: I.muted,
    fontSize: 10.5,
    borderBottom: "1px solid " + I.border,
    zIndex: 2
  };
  return /* @__PURE__ */ T.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", border: "1px solid " + I.borderSoft, borderRadius: 10, background: I.card, overflow: "hidden" }, children: [
    /* @__PURE__ */ T.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + I.border, background: I.head }, children: [
      /* @__PURE__ */ T.jsx("span", { style: { fontSize: 11.5, fontWeight: 600, color: t.indexOf("流出") >= 0 ? I.down : I.up }, children: t }),
      /* @__PURE__ */ T.jsxs("span", { style: { fontSize: 10.5, color: I.muted }, children: [
        n.length,
        " 条"
      ] })
    ] }),
    /* @__PURE__ */ T.jsxs("div", { style: { flex: "1 1 auto", overflowY: "auto", minHeight: 0 }, children: [
      /* @__PURE__ */ T.jsxs("div", { style: x, children: [
        /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "#" }),
        /* @__PURE__ */ T.jsx("span", {}),
        /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "名称/代码" }),
        /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "最新价" }),
        /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center", color: v ? I.accent : I.muted, fontWeight: v ? 600 : 400 }, children: v ? "5日主力" : "主力净流入" }),
        !v && /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "主力净流入占比" }),
        /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "涨跌幅" }),
        p && /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "行业" }),
        p && /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "概念" }),
        l === "industry" && /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "涨/跌家数" }),
        /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center" }, children: "曲线" })
      ] }),
      n.length === 0 ? /* @__PURE__ */ T.jsx("div", { style: { textAlign: "center", padding: 16, color: I.muted, fontSize: 12 }, children: "暂无数据" }) : n.map((R, f) => {
        const a = !!o[R.code], d = l === "stock" ? "个股" : l === "industry" ? "行业" : "概念";
        return /* @__PURE__ */ T.jsxs("div", { style: {
          display: "grid",
          gridTemplateColumns: S,
          gap: 4,
          alignItems: "center",
          padding: "4px 8px",
          fontSize: 12,
          borderBottom: "1px solid " + I.borderSoft,
          background: a ? "rgba(139,92,246,.10)" : void 0
        }, children: [
          /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center", color: I.muted, fontVariantNumeric: "tabular-nums" }, children: f + 1 }),
          /* @__PURE__ */ T.jsx("span", { children: /* @__PURE__ */ T.jsx("span", { style: { width: 7, height: 7, borderRadius: "50%", display: "inline-block", background: a ? i[R.code] || "#94a3b8" : "transparent" } }) }),
          /* @__PURE__ */ T.jsxs(
            "span",
            {
              title: "查看" + d + "详情",
              onClick: () => s(R),
              style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
              onMouseEnter: (y) => {
                y.currentTarget.style.color = I.accent;
              },
              onMouseLeave: (y) => {
                y.currentTarget.style.color = "";
              },
              children: [
                R.name,
                /* @__PURE__ */ T.jsx("span", { style: { color: I.muted, fontSize: 10, marginLeft: 4, fontVariantNumeric: "tabular-nums" }, children: R.code })
              ]
            }
          ),
          /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: bp(R.price) }),
          /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: w(v ? R.main5 : R.main) }, children: Du(v ? R.main5 : R.main) }),
          !v && /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: w(R.ratio) }, children: qs(R.ratio) }),
          /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: w(R.pct) }, children: qs(R.pct) }),
          p && (() => {
            const y = c ? c.industry[R.code] : null, z = c ? c.concepts[R.code] || [] : [], _ = z.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
              /* @__PURE__ */ T.jsx("span", { title: y || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: I.muted, fontSize: 11 }, children: y || "--" }),
              /* @__PURE__ */ T.jsx("span", { title: z.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: I.muted, fontSize: 11 }, children: _ })
            ] });
          })(),
          l === "industry" && /* @__PURE__ */ T.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: I.muted, fontSize: 11 }, children: R.up_cnt != null && R.dn_cnt != null ? `${R.up_cnt}/${R.dn_cnt}` : "--" }),
          /* @__PURE__ */ T.jsx(
            "span",
            {
              onClick: h ? () => u(R.code) : void 0,
              title: h ? a ? "从曲线移除" : "加入曲线" : "个股无资金曲线",
              style: {
                textAlign: "center",
                cursor: h ? "pointer" : "default",
                color: a ? I.accent : h ? I.muted : I.dim,
                fontWeight: a ? 700 : 400
              },
              children: a ? "●" : h ? "+" : "—"
            }
          )
        ] }, R.code);
      })
    ] })
  ] });
}
function lm(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function na(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function Go(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: u, night: s } = e, c = A.useRef(null), h = A.useRef(null), v = A.useRef(null), p = A.useRef(null), S = A.useRef(-1), w = A.useRef(i);
  return w.current = i, A.useEffect(() => {
    const x = h.current, R = v.current;
    function f() {
      const E = h.current;
      if (!E) return;
      const C = E.getBoundingClientRect(), O = Math.max(window.devicePixelRatio || 1, 1.5), L = C.width > 0 ? C.width : 320, g = C.height > 0 ? C.height : 140;
      E.width = Math.round(L * O), E.height = Math.round(g * O);
      const P = E.getContext("2d");
      P.setTransform(O, 0, 0, O, 0, 0);
      const K = r.filter((V) => V.v != null && !isNaN(V.v)), pe = 36, q = 8, G = 4, re = 18, N = L - pe - q, D = g - G - re, M = g - re;
      if (p.current = K.length ? { bars: K, slot: N / K.length, padL: pe } : null, !K.length) {
        P.fillStyle = u.muted, P.font = "12px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText("暂无数据", L / 2, g / 2);
        return;
      }
      const U = N / K.length, J = Math.max(...K.map((V) => Math.abs(V.v))) || 1, ge = (D - 13) / J;
      P.textBaseline = "middle";
      for (const V of wf(0, J, 4)) {
        if (V <= 0) continue;
        const W = M - V * ge;
        P.strokeStyle = u.gridSoft, P.beginPath(), P.moveTo(pe, W), P.lineTo(L - q, W), P.stroke(), P.fillStyle = u.muted, P.font = "9px sans-serif", P.textAlign = "right", P.fillText((V / 1e8).toFixed(V / 1e8 >= 10 ? 0 : 1) + "亿", pe - 4, W);
      }
      P.strokeStyle = u.axisLine, P.beginPath(), P.moveTo(pe - 2, M + 0.5), P.lineTo(L - q, M + 0.5), P.stroke(), K.forEach((V, W) => {
        const X = V.v, Z = Math.min(U * 0.62, 34), _e = pe + W * U + (U - Z) / 2, st = Math.max(2, Math.abs(X) * ge), Ye = M - st, at = X >= 0 ? I.up : I.down, ie = P.createLinearGradient(0, Ye, 0, M);
        if (ie.addColorStop(0, at), ie.addColorStop(1, X >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), P.fillStyle = ie, na(P, _e, Ye, Z, st, 3), P.fill(), S.current === W && (P.strokeStyle = u.hoverStroke, P.lineWidth = 1, na(P, _e + 0.5, Ye + 0.5, Z - 1, st, 3), P.stroke()), P.fillStyle = at, P.font = "9.5px sans-serif", P.textAlign = "center", P.fillText(lm(X), _e + Z / 2, Ye - 7), V.pct != null && !isNaN(V.pct)) {
          const Le = (V.pct >= 0 ? "+" : "") + V.pct.toFixed(2) + "%";
          V.pct >= 0;
          const we = M - Ye;
          we >= 16 ? (P.fillStyle = s ? "#ffffff" : u.text, P.font = "bold 8.5px sans-serif", P.textAlign = "center", P.textBaseline = "middle", P.fillText(Le, _e + Z / 2, Ye + we / 2), P.textBaseline = "alphabetic") : (P.fillStyle = s ? "#ffffff" : u.text, P.font = "8.5px sans-serif", P.textAlign = "center", P.textBaseline = "alphabetic", P.fillText(Le, _e + Z / 2, Ye - 16));
        }
        P.font = "10px sans-serif", P.fillStyle = o[V.code] || u.text;
        const ae = U - 3;
        let ue = V.name;
        if (P.measureText(ue).width > ae) {
          for (; ue.length > 1 && P.measureText(ue + "…").width > ae; ) ue = ue.slice(0, -1);
          ue += "…";
        }
        P.fillText(ue, _e + Z / 2, M + 12);
      });
    }
    function a(E) {
      const C = p.current;
      if (!C) return -1;
      const O = h.current, L = O.getBoundingClientRect(), g = Math.floor((E.clientX - L.left - C.padL) / C.slot);
      return g >= 0 && g < C.bars.length ? g : -1;
    }
    function d(E) {
      const C = a(E);
      if (C !== S.current && (S.current = C, f()), C < 0) {
        R.style.display = "none";
        return;
      }
      const O = p.current.bars[C], L = O.v, g = L >= 0 ? "#ef4444" : "#22c55e";
      R.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + O.name + '</span><span style="color:' + u.muted + ';font-size:10px">' + O.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + g + '">' + Du(L) + (O.pct != null && !isNaN(O.pct) ? '<span style="color:' + u.muted + '"> · 涨跌幅 </span><span style="color:' + (O.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (O.pct >= 0 ? "+" : "") + O.pct.toFixed(2) + "%</span>" : "") + "</div>" + (O.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + u.muted + '">主力净流入占比 </span><span style="color:' + g + '">' + O.ratio.toFixed(2) + "%</span></div>" : ""), R.style.display = "block";
      const P = h.current, K = P.getBoundingClientRect(), pe = R.offsetWidth, q = R.offsetHeight;
      let G = E.clientX - K.left + 12, re = E.clientY - K.top - q - 8;
      G + pe > K.width - 6 && (G = E.clientX - K.left - pe - 12), G < 4 && (G = 4), re < 4 && (re = E.clientY - K.top + 16), re + q > K.height - 2 && (re = K.height - q - 2), re < 2 && (re = 2), R.style.left = G + "px", R.style.top = re + "px";
    }
    function y() {
      S.current !== -1 && (S.current = -1, f()), R.style.display = "none";
    }
    function z() {
      const E = p.current;
      E && S.current >= 0 && w.current(E.bars[S.current]);
    }
    f(), x.addEventListener("mousemove", d), x.addEventListener("mouseleave", y), x.addEventListener("click", z);
    const _ = new ResizeObserver(f);
    return c.current && _.observe(c.current), () => {
      x.removeEventListener("mousemove", d), x.removeEventListener("mouseleave", y), x.removeEventListener("click", z), _.disconnect();
    };
  }, [r, l, o, u]), /* @__PURE__ */ T.jsxs("div", { style: { flex: "1 1 0", minHeight: 0, display: "flex", flexDirection: "column", background: I.card, border: "1px solid " + I.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ T.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + I.borderSoft }, children: [
      /* @__PURE__ */ T.jsx("span", { title: "红=净流入 绿=净流出", style: { width: 14, height: 8, borderRadius: 2, flex: "none", background: "linear-gradient(90deg,#ef4444 50%,#22c55e 50%)" } }),
      /* @__PURE__ */ T.jsx("span", { style: { fontSize: 11.5, fontWeight: 600 }, children: t }),
      /* @__PURE__ */ T.jsx("span", { style: { marginLeft: "auto", fontSize: 10, color: I.muted }, children: n })
    ] }),
    /* @__PURE__ */ T.jsxs("div", { ref: c, style: { position: "relative", flex: "1 1 auto", minHeight: 0 }, children: [
      /* @__PURE__ */ T.jsx("canvas", { ref: h, style: { display: "block", width: "100%", height: "100%", cursor: "pointer" } }),
      /* @__PURE__ */ T.jsx("div", { ref: v, style: {
        display: "none",
        position: "absolute",
        minWidth: 140,
        background: u.tipBg,
        border: "1px solid " + I.border,
        borderRadius: 8,
        padding: "7px 9px",
        fontSize: 12,
        pointerEvents: "none",
        zIndex: 10,
        boxShadow: u.tipShadow
      } })
    ] })
  ] });
}
function om() {
  const [e, t] = A.useState(() => {
    try {
      const m = localStorage.getItem("moneyflow.curveKind");
      if (m === "industry" || m === "concept") return m;
    } catch {
    }
    return "industry";
  }), [n, r] = A.useState(() => {
    try {
      const m = localStorage.getItem("moneyflow.rankKind");
      if (m === "stock" || m === "industry" || m === "concept") return m;
    } catch {
    }
    return "stock";
  }), [l, o] = A.useState([]), [i, u] = A.useState({}), [s, c] = A.useState(0), [h, v] = A.useState(""), [p, S] = A.useState(() => {
    try {
      const m = JSON.parse(sessionStorage.getItem("moneyflow.boardMap") || "null");
      if (m && m.date === Xo() && m.industry) return { industry: m.industry, concepts: m.concepts };
    } catch {
    }
    return null;
  }), [w, x] = A.useState({ stock: null, industry: null, concept: null }), [R, f] = A.useState("local"), [a, d] = A.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.sel") || "{}") || {};
    } catch {
      return {};
    }
  });
  A.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.sel", JSON.stringify(a));
    } catch {
    }
  }, [a]);
  const [y, z] = A.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}") || {};
    } catch {
      return {};
    }
  });
  A.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.curveHide", JSON.stringify(y));
    } catch {
    }
  }, [y]);
  const [_, E] = A.useState(""), [C, O] = A.useState(!1), [L, g] = A.useState(!1), P = A.useRef({}), K = A.useRef(0), pe = A.useRef(!1), q = A.useRef({ industry: null, concept: null }), G = A.useRef(null), [re, N] = A.useState(null), [D, M] = A.useState(null), [U, J] = A.useState(() => {
    try {
      const m = localStorage.getItem("moneyflow.theme");
      if (m === "dark" || m === "light") return m;
    } catch {
    }
    return "host";
  }), ge = A.useRef(0);
  function V(m) {
    P.current[m] || (P.current[m] = Js[K.current++ % Js.length]);
  }
  function W(m) {
    o(m.samples), u(m.names), c(m.count), v(m.date), g(m.trading);
  }
  async function X(m, F = !1) {
    if (F) {
      const Q = q.current[m];
      if (Q) {
        W(Q);
        return;
      }
    }
    const B = await En("/api/curve?kind=" + m), H = {
      samples: B.samples || [],
      names: B.names || {},
      count: B.count || 0,
      date: String(B.date || ""),
      trading: !!B.trading
    };
    q.current[m] = H, W(H);
  }
  const Z = A.useRef(!1), _e = A.useRef({ industry: null, concept: null }), st = A.useRef({});
  async function Ye(m, F) {
    const B = l.length ? l[l.length - 1] : null, H = F.filter((Q) => !(B && B.data[Q] != null) && !st.current[Q]);
    if (H.length) {
      H.forEach((Q) => {
        st.current[Q] = !0;
      });
      try {
        const Te = (await Promise.all(H.map(async (ke) => {
          const ee = await En("/em/fflow?secid=90." + ke + "&klt=5&lmt=200", 15e3).catch(() => null);
          return { code: ke, rows: ee && ee.rows || [] };
        }))).filter((ke) => ke.rows.length);
        if (!Te.length) return;
        o((ke) => {
          const ee = {};
          return ke.forEach((Fe) => {
            ee[Fe.t] = { ...Fe.data };
          }), Te.forEach(({ code: Fe, rows: xn }) => {
            xn.forEach((go) => {
              const Wr = String(go.date || ""), Sn = Math.floor(new Date(Wr.replace(" ", "T")).getTime() / 1e3);
              ee[Sn] || (ee[Sn] = {}), ee[Sn][Fe] = Number(go.main) || 0;
            });
          }), Object.keys(ee).map(Number).sort((Fe, xn) => Fe - xn).map((Fe) => ({ t: Fe, data: ee[Fe] }));
        });
      } catch {
      }
    }
  }
  async function at(m) {
    if (Z.current) return;
    const F = [.../* @__PURE__ */ new Set([
      ...Object.keys(a).filter((Q) => Q.startsWith("BK")),
      ...qn,
      ...co
    ])];
    if (!F.length) return;
    const B = F.slice().sort().join(","), H = _e.current[m];
    if (H && H.boards === B) {
      W(H.snap);
      return;
    }
    Z.current = !0;
    try {
      const Te = (await Promise.all(F.map(async (Ne) => {
        const Ot = await En("/em/fflow?secid=90." + Ne + "&klt=5&lmt=200", 15e3).catch(() => null);
        return { code: Ne, rows: Ot && Ot.rows || [] };
      }))).filter((Ne) => Ne.rows.length);
      if (!Te.length) return;
      const ke = String(Te[0].rows[Te[0].rows.length - 1].date).slice(0, 10), ee = {};
      Te.forEach(({ code: Ne, rows: Ot }) => {
        Ot.forEach((Bu) => {
          const Uu = String(Bu.date || "");
          if (!Uu.startsWith(ke)) return;
          const wo = Math.floor(new Date(Uu.replace(" ", "T")).getTime() / 1e3);
          ee[wo] || (ee[wo] = {}), ee[wo][Ne] = Number(Bu.main) || 0;
        });
      });
      const Fe = Object.keys(ee).map(Number).sort((Ne, Ot) => Ne - Ot);
      if (!Fe.length) return;
      const xn = Fe.filter((Ne) => Te.every(({ code: Ot }) => ee[Ne][Ot] != null)), Wr = (xn.length >= 2 ? xn : Fe).map((Ne) => ({ t: Ne, data: ee[Ne] })), Sn = {}, yo = w[m];
      (yo ? [...yo.rowsIn, ...yo.rowsOut] : []).forEach((Ne) => {
        Ne.name && (Sn[Ne.code] = Ne.name);
      });
      const Au = {
        samples: Wr,
        names: Sn,
        count: Wr.length,
        date: ke.replace(/-/g, ""),
        trading: !1
      };
      _e.current[m] = { boards: B, snap: Au }, W(Au);
    } finally {
      Z.current = !1;
    }
  }
  async function ie() {
    if (!p)
      try {
        const m = await En("/api/board-map", 3e4);
        if (m && m.date && m.industry && Object.keys(m.industry).length) {
          const F = { industry: m.industry, concepts: m.concepts || {} };
          S(F);
          try {
            sessionStorage.setItem("moneyflow.boardMap", JSON.stringify({ date: Xo(), ...F }));
          } catch {
          }
        }
      } catch {
      }
  }
  async function ae() {
    const m = ["stock", "industry", "concept"], F = (B, H) => {
      const Q = {};
      m.forEach((Te, ke) => {
        const ee = B[ke * 2], Fe = B[ke * 2 + 1];
        Q[Te] = {
          total: ee.total,
          ts: ee.ts,
          metric: H ? H(ke) : String(ee.metric || "f62"),
          rowsIn: ee.rows || [],
          rowsOut: Fe.rows || []
        };
      }), x(Q);
    };
    try {
      const B = await Promise.all(m.flatMap((H) => [
        En("/api/rank?kind=" + H + "&po=1"),
        En("/api/rank?kind=" + H + "&po=0")
      ]));
      return F(B), g(!!B[0].trading), f("local"), "local";
    } catch {
      let H = await Promise.all(m.flatMap((Q) => [sl(Q, "1"), sl(Q, "0")]));
      return H.every((Q) => !(Q.rows || []).some((Te) => Te.main != null)) && H.some((Q) => (Q.rows || []).some((Te) => Te.main5 != null)) ? (H = await Promise.all(m.flatMap((Q) => [sl(Q, "1", "f164"), sl(Q, "0", "f164")])), F(H, () => "f164")) : F(H, () => "f62"), g(!1), f("jsonp"), "jsonp";
    }
  }
  const ue = A.useRef(!1);
  async function Le(m = e) {
    if (!ue.current) {
      ue.current = !0, O(!0);
      try {
        await Promise.all([
          X(m),
          ae().catch(() => {
          })
        ]), p || await ie();
        const F = q.current[m];
        (!F || F.count === 0) && await at(m).catch(() => {
        });
        {
          const B = w[m], H = [];
          B && (B.rowsIn.slice(0, 10).forEach((Q) => {
            Q.main != null && H.push(Q.code);
          }), B.rowsOut.slice(0, 10).forEach((Q) => {
            Q.main != null && H.push(Q.code);
          })), Object.keys(a).forEach((Q) => {
            H.includes(Q) || H.push(Q);
          }), H.length && await Ye(m, H);
        }
        E(""), ge.current = 0;
      } catch (F) {
        ge.current = Date.now(), E(String((F == null ? void 0 : F.message) || F) + " — 请启动 moneyflow_service.py (双击 启动资金流服务.bat)");
      } finally {
        ue.current = !1, O(!1);
      }
    }
  }
  A.useEffect(() => {
    Le("industry");
  }, []), A.useEffect(() => {
    if (pe.current) return;
    const m = w[e];
    if (!m) return;
    const F = [...m.rowsIn.slice(0, 5), ...m.rowsOut.slice(0, 5)].map((H) => H.code);
    if (!F.length) return;
    F.forEach(V);
    const B = {};
    F.forEach((H) => {
      B[H] = !0;
    }), pe.current = !0, d(B);
  }, [w, e]);
  const we = A.useRef(() => {
  });
  we.current = () => {
    if (!qp(G.current)) return;
    if (Zs()) {
      Le();
      return;
    }
    const m = !w.stock || !w.industry || !w.concept;
    (_ || m) && Date.now() - ge.current > 12e4 && Le();
  }, A.useEffect(() => {
    const m = setInterval(() => we.current(), 3e4), F = () => {
      document.hidden || we.current();
    };
    return document.addEventListener("visibilitychange", F), () => {
      clearInterval(m), document.removeEventListener("visibilitychange", F);
    };
  }, []);
  const De = re ?? !0, $ = A.useMemo(() => U === "host" && D ? D : De ? gf : yf, [U, D, De]);
  function he() {
    let m = !0;
    try {
      const B = document.documentElement;
      B.classList.contains("dark") || document.body && document.body.classList.contains("dark") || /dark/i.test(getComputedStyle(B).colorScheme || "") ? m = !0 : m = !1;
    } catch {
    }
    let F = null;
    try {
      const B = G.current;
      if (B) {
        const H = getComputedStyle(B).getPropertyValue("--tf-bg").trim();
        if (H) {
          const Q = Zp(H);
          Q != null && Q < 0.5 === m && (F = Jp(m, B));
        }
      }
    } catch {
    }
    return { night: m, pal: F };
  }
  A.useEffect(() => {
    if (U === "host") {
      const m = he();
      M(m.pal), N(m.night);
    } else
      M(null), N(U === "dark");
  }, [U]), A.useEffect(() => {
    if (U !== "host") return;
    let m;
    const F = new MutationObserver(() => {
      window.clearTimeout(m), m = window.setTimeout(() => {
        const B = he();
        M(B.pal), N(B.night);
      }, 80);
    });
    try {
      F.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] });
    } catch {
    }
    try {
      document.body && F.observe(document.body, { attributes: !0, attributeFilter: ["class"] });
    } catch {
    }
    return () => {
      window.clearTimeout(m), F.disconnect();
    };
  }, [U]);
  function ct() {
    const m = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", Ql);
    if (m != null)
      try {
        const F = m.trim().replace(/\/+$/, "");
        F ? localStorage.setItem("moneyflow.api", F) : localStorage.removeItem("moneyflow.api"), location.reload();
      } catch {
      }
  }
  function yt() {
    const m = U === "host" ? "dark" : U === "dark" ? "light" : "host";
    J(m);
    try {
      localStorage.setItem("moneyflow.theme", m);
    } catch {
    }
    if (m === "host") {
      const F = he();
      M(F.pal), N(F.night);
    } else
      M(null), N(m === "dark");
  }
  const It = re == null ? {} : {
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
  async function Xe(m) {
    t(m);
    try {
      localStorage.setItem("moneyflow.curveKind", m);
    } catch {
    }
    P.current = {}, K.current = 0, pe.current = !1;
    const F = q.current[m];
    F ? (W(F), F.count || await at(m).catch(() => {
    }), Zs() && X(m).catch(() => {
    })) : Le(m);
  }
  function so(m) {
    r(m);
    try {
      localStorage.setItem("moneyflow.rankKind", m);
    } catch {
    }
    w[m] || Le();
  }
  function nn(m) {
    if (a[m]) {
      rn(m);
      return;
    }
    z((F) => {
      const B = { ...F, [m]: !0 };
      try {
        localStorage.setItem("moneyflow.curveHide", JSON.stringify(B));
      } catch {
      }
      return B;
    });
  }
  function rn(m) {
    d((F) => {
      const B = { ...F };
      if (B[m]) delete B[m];
      else {
        if (Object.keys(B).length >= Gp) return F;
        B[m] = !0, V(m);
      }
      try {
        const H = JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}");
        H[m] && (delete H[m], localStorage.setItem("moneyflow.curveHide", JSON.stringify(H)));
      } catch {
      }
      return B;
    });
  }
  const wn = (m) => ({
    background: m ? I.accent : "transparent",
    color: m ? "#fff" : I.muted,
    border: "none",
    padding: "4px 11px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }), Hr = {
    background: I.card,
    border: "1px solid " + I.border,
    color: I.text,
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }, ao = Object.keys(a), qn = [], co = [], fo = w[e];
  fo && (fo.rowsIn.slice(0, 10).forEach((m) => {
    m.main != null && qn.push(m.code);
  }), fo.rowsOut.slice(0, 10).forEach((m) => {
    m.main != null && co.push(m.code);
  }));
  const Vr = [];
  [...qn, ...co, ...ao].forEach((m) => {
    !y[m] && !Vr.includes(m) && Vr.push(m);
  }), Vr.forEach((m) => V(m));
  const Ge = w[n];
  function po(m, F) {
    const B = w[m];
    if (!B) return [];
    const H = B.metric === "f164", Q = (ke) => H ? ke.main5 : ke.main, Te = (ke) => ke.slice(0, F).map((ee) => ({ code: ee.code, name: ee.name, v: Q(ee), ratio: ee.ratio, pct: ee.pct })).filter((ee) => ee.v != null && !isNaN(ee.v));
    return [...Te(B.rowsIn), ...Te(B.rowsOut)];
  }
  const mo = (m, F) => {
    var B;
    return "净流入/净流出 前" + F + (((B = w[m]) == null ? void 0 : B.metric) === "f164" ? " · 5日" : "");
  }, ho = (m) => (F) => Yo({ code: F.code, name: F.name }, m), vo = _ ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : Ge ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: I.chip, bc: I.border, fg: I.muted }, xf = { stock: "个股", industry: "行业", concept: "概念" }[n], Sf = (Ge == null ? void 0 : Ge.metric) === "f164", kf = R === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", Fu = _ || (Ge ? C ? "刷新中…" : `${xf} ${Ge.total} 个 · 曲线${h && h !== em() ? `(${h.slice(4, 6)}-${h.slice(6, 8)} 上一交易日)` : ""} ${s} 点` + (Sf ? " · 今日未生成(按5日主力)" : "") + kf : "初始化…");
  return /* @__PURE__ */ T.jsxs("div", { ref: G, style: { ...It, height: "100vh", display: "flex", flexDirection: "column", background: I.bg, color: I.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ T.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: I.card, borderBottom: "1px solid " + I.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ T.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: I.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ T.jsx("span", { title: Fu, style: {
        fontSize: 11,
        padding: "2px 8px",
        borderRadius: 10,
        border: "1px solid " + vo.bc,
        background: vo.bg,
        color: vo.fg,
        maxWidth: "44ch",
        overflow: "hidden",
        textOverflow: "ellipsis",
        flex: "none"
      }, children: Fu }),
      Ge && !_ && /* @__PURE__ */ T.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: I.text, flex: "none" }, children: [
        "数据日 ",
        Xo(),
        /* @__PURE__ */ T.jsx("br", {}),
        "更新 ",
        new Date(Ge.ts * 1e3).toLocaleTimeString(),
        " · ",
        /* @__PURE__ */ T.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
          /* @__PURE__ */ T.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: L ? "#22c55e" : "#8b93a3", display: "inline-block" } }),
          /* @__PURE__ */ T.jsx("span", { style: { color: L ? I.text : I.muted }, children: L ? "实时中" : "已收盘" })
        ] })
      ] }),
      /* @__PURE__ */ T.jsx("span", { style: { flex: 1, minWidth: 8 } }),
      /* @__PURE__ */ T.jsx("span", { style: { fontSize: 11, color: I.muted, flex: "none" }, children: "曲线" }),
      /* @__PURE__ */ T.jsx("div", { style: { display: "inline-flex", border: "1px solid " + I.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["industry", "concept"].map((m) => /* @__PURE__ */ T.jsx("button", { style: wn(e === m), onClick: () => Xe(m), children: m === "industry" ? "行业" : "概念" }, m)) }),
      /* @__PURE__ */ T.jsx("span", { style: { width: 1, height: 18, background: I.border, flex: "none" } }),
      /* @__PURE__ */ T.jsx("span", { style: { fontSize: 11, color: I.muted, flex: "none" }, children: "排行" }),
      /* @__PURE__ */ T.jsx("div", { style: { display: "inline-flex", border: "1px solid " + I.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["stock", "industry", "concept"].map((m) => /* @__PURE__ */ T.jsx("button", { style: wn(n === m), onClick: () => so(m), children: m === "stock" ? "个股" : m === "industry" ? "行业" : "概念" }, m)) }),
      /* @__PURE__ */ T.jsx(
        "button",
        {
          style: { ...Hr, ...U === "host" ? { borderColor: $.accent, color: $.text, background: $.chip } : {} },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环切换 (独立于面板, 不影响面板)",
          onClick: yt,
          children: U === "host" ? "🖥 跟随面板" : De ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ T.jsx("button", { style: Hr, title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", onClick: ct, children: "⚙ 代理" }),
      /* @__PURE__ */ T.jsx("button", { style: Hr, disabled: C, onClick: () => Le(), children: "立即刷新" })
    ] }),
    /* @__PURE__ */ T.jsxs("div", { style: { flex: "1 1 auto", minHeight: 0, margin: "8px 12px 0", display: "flex", gap: 8 }, children: [
      /* @__PURE__ */ T.jsx(
        rm,
        {
          samples: l,
          selKeys: Vr,
          colors: P.current,
          names: i,
          pal: $,
          onToggle: nn,
          emptyHint: s === 0 ? L ? "交易时段 9:25 起每 30s 采样，今日曲线积累中" : "暂无最近交易日的曲线样本" : "点榜单行末「+」加入曲线（行业/概念）"
        }
      ),
      /* @__PURE__ */ T.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        /* @__PURE__ */ T.jsx(
          Go,
          {
            title: "行业资金流",
            note: mo("industry", 5),
            bars: po("industry", 5),
            sel: a,
            selColors: P.current,
            onOpen: ho("industry"),
            pal: $,
            night: De
          }
        ),
        /* @__PURE__ */ T.jsx(
          Go,
          {
            title: "概念资金流",
            note: mo("concept", 5),
            bars: po("concept", 5),
            sel: a,
            selColors: P.current,
            onOpen: ho("concept"),
            pal: $,
            night: De
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ T.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ T.jsx(
      Go,
      {
        title: "个股资金流",
        note: mo("stock", 15),
        bars: po("stock", 15),
        sel: a,
        selColors: P.current,
        onOpen: ho("stock"),
        pal: $,
        night: De
      }
    ) }),
    /* @__PURE__ */ T.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: Ge ? /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
      /* @__PURE__ */ T.jsx(
        ta,
        {
          title: "净流入榜",
          rows: Ge.rowsIn,
          metric: Ge.metric,
          kind: n,
          sel: a,
          colors: P.current,
          onToggle: rn,
          boardMap: p,
          onOpen: (m) => Yo(m, n)
        }
      ),
      /* @__PURE__ */ T.jsx(
        ta,
        {
          title: "净流出榜",
          rows: Ge.rowsOut,
          metric: Ge.metric,
          kind: n,
          sel: a,
          colors: P.current,
          onToggle: rn,
          boardMap: p,
          onOpen: (m) => Yo(m, n)
        }
      )
    ] }) : /* @__PURE__ */ T.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + I.borderSoft, borderRadius: 10, background: I.card, color: I.muted, fontSize: 13 }, children: _ ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ T.jsxs("div", { style: { flex: "none", textAlign: "center", color: I.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ T.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: ct, children: Ql }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const im = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = vf(e);
        return t.render(/* @__PURE__ */ T.jsx(om, {})), () => t.unmount();
      }
    }
  ],
  navigation: [
    { id: "moneyflow", routeId: "moneyflow", label: "实时资金流", icon: "Activity" }
  ]
};
export {
  im as default
};
