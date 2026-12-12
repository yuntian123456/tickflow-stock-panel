var wf = { exports: {} }, ci = {}, xf = { exports: {} }, q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bl = Symbol.for("react.element"), Ep = Symbol.for("react.portal"), _p = Symbol.for("react.fragment"), Cp = Symbol.for("react.strict_mode"), Rp = Symbol.for("react.profiler"), Tp = Symbol.for("react.provider"), zp = Symbol.for("react.context"), Pp = Symbol.for("react.forward_ref"), Np = Symbol.for("react.suspense"), Lp = Symbol.for("react.memo"), Fp = Symbol.for("react.lazy"), Fa = Symbol.iterator;
function Ip(e) {
  return e === null || typeof e != "object" ? null : (e = Fa && e[Fa] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Sf = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, kf = Object.assign, Mf = {};
function Yr(e, t, n) {
  this.props = e, this.context = t, this.refs = Mf, this.updater = n || Sf;
}
Yr.prototype.isReactComponent = {};
Yr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Yr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Ef() {
}
Ef.prototype = Yr.prototype;
function Cu(e, t, n) {
  this.props = e, this.context = t, this.refs = Mf, this.updater = n || Sf;
}
var Ru = Cu.prototype = new Ef();
Ru.constructor = Cu;
kf(Ru, Yr.prototype);
Ru.isPureReactComponent = !0;
var Ia = Array.isArray, _f = Object.prototype.hasOwnProperty, Tu = { current: null }, Cf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Rf(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) _f.call(t, r) && !Cf.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) l.children = n;
  else if (1 < s) {
    for (var u = Array(s), c = 0; c < s; c++) u[c] = arguments[c + 2];
    l.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) l[r] === void 0 && (l[r] = s[r]);
  return { $$typeof: Bl, type: e, key: o, ref: i, props: l, _owner: Tu.current };
}
function jp(e, t) {
  return { $$typeof: Bl, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function zu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Bl;
}
function Ap(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var ja = /\/+/g;
function Pi(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Ap("" + e.key) : t.toString(36);
}
function Eo(e, t, n, r, l) {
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
        case Bl:
        case Ep:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Pi(i, 0) : r, Ia(l) ? (n = "", e != null && (n = e.replace(ja, "$&/") + "/"), Eo(l, t, n, "", function(c) {
    return c;
  })) : l != null && (zu(l) && (l = jp(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(ja, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Ia(e)) for (var s = 0; s < e.length; s++) {
    o = e[s];
    var u = r + Pi(o, s);
    i += Eo(o, t, n, u, l);
  }
  else if (u = Ip(e), typeof u == "function") for (e = u.call(e), s = 0; !(o = e.next()).done; ) o = o.value, u = r + Pi(o, s++), i += Eo(o, t, n, u, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Gl(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return Eo(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function Dp(e) {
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
var De = { current: null }, _o = { transition: null }, Op = { ReactCurrentDispatcher: De, ReactCurrentBatchConfig: _o, ReactCurrentOwner: Tu };
function Tf() {
  throw Error("act(...) is not supported in production builds of React.");
}
q.Children = { map: Gl, forEach: function(e, t, n) {
  Gl(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Gl(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Gl(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!zu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
q.Component = Yr;
q.Fragment = _p;
q.Profiler = Rp;
q.PureComponent = Cu;
q.StrictMode = Cp;
q.Suspense = Np;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Op;
q.act = Tf;
q.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = kf({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = Tu.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) _f.call(t, u) && !Cf.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var c = 0; c < u; c++) s[c] = arguments[c + 2];
    r.children = s;
  }
  return { $$typeof: Bl, type: e.type, key: l, ref: o, props: r, _owner: i };
};
q.createContext = function(e) {
  return e = { $$typeof: zp, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Tp, _context: e }, e.Consumer = e;
};
q.createElement = Rf;
q.createFactory = function(e) {
  var t = Rf.bind(null, e);
  return t.type = e, t;
};
q.createRef = function() {
  return { current: null };
};
q.forwardRef = function(e) {
  return { $$typeof: Pp, render: e };
};
q.isValidElement = zu;
q.lazy = function(e) {
  return { $$typeof: Fp, _payload: { _status: -1, _result: e }, _init: Dp };
};
q.memo = function(e, t) {
  return { $$typeof: Lp, type: e, compare: t === void 0 ? null : t };
};
q.startTransition = function(e) {
  var t = _o.transition;
  _o.transition = {};
  try {
    e();
  } finally {
    _o.transition = t;
  }
};
q.unstable_act = Tf;
q.useCallback = function(e, t) {
  return De.current.useCallback(e, t);
};
q.useContext = function(e) {
  return De.current.useContext(e);
};
q.useDebugValue = function() {
};
q.useDeferredValue = function(e) {
  return De.current.useDeferredValue(e);
};
q.useEffect = function(e, t) {
  return De.current.useEffect(e, t);
};
q.useId = function() {
  return De.current.useId();
};
q.useImperativeHandle = function(e, t, n) {
  return De.current.useImperativeHandle(e, t, n);
};
q.useInsertionEffect = function(e, t) {
  return De.current.useInsertionEffect(e, t);
};
q.useLayoutEffect = function(e, t) {
  return De.current.useLayoutEffect(e, t);
};
q.useMemo = function(e, t) {
  return De.current.useMemo(e, t);
};
q.useReducer = function(e, t, n) {
  return De.current.useReducer(e, t, n);
};
q.useRef = function(e) {
  return De.current.useRef(e);
};
q.useState = function(e) {
  return De.current.useState(e);
};
q.useSyncExternalStore = function(e, t, n) {
  return De.current.useSyncExternalStore(e, t, n);
};
q.useTransition = function() {
  return De.current.useTransition();
};
q.version = "18.3.1";
xf.exports = q;
var M = xf.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $p = M, Hp = Symbol.for("react.element"), Bp = Symbol.for("react.fragment"), Up = Object.prototype.hasOwnProperty, Wp = $p.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Vp = { key: !0, ref: !0, __self: !0, __source: !0 };
function zf(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) Up.call(t, r) && !Vp.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Hp, type: e, key: o, ref: i, props: l, _owner: Wp.current };
}
ci.Fragment = Bp;
ci.jsx = zf;
ci.jsxs = zf;
wf.exports = ci;
var E = wf.exports, Pf = { exports: {} }, rt = {}, Nf = { exports: {} }, Lf = {};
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
  function t(P, O) {
    var W = P.length;
    P.push(O);
    e: for (; 0 < W; ) {
      var H = W - 1 >>> 1, ee = P[H];
      if (0 < l(ee, O)) P[H] = O, P[W] = ee, W = H;
      else break e;
    }
  }
  function n(P) {
    return P.length === 0 ? null : P[0];
  }
  function r(P) {
    if (P.length === 0) return null;
    var O = P[0], W = P.pop();
    if (W !== O) {
      P[0] = W;
      e: for (var H = 0, ee = P.length, te = ee >>> 1; H < te; ) {
        var Ee = 2 * (H + 1) - 1, ot = P[Ee], $e = Ee + 1, ht = P[$e];
        if (0 > l(ot, W)) $e < ee && 0 > l(ht, ot) ? (P[H] = ht, P[$e] = W, H = $e) : (P[H] = ot, P[Ee] = W, H = Ee);
        else if ($e < ee && 0 > l(ht, W)) P[H] = ht, P[$e] = W, H = $e;
        else break e;
      }
    }
    return O;
  }
  function l(P, O) {
    var W = P.sortIndex - O.sortIndex;
    return W !== 0 ? W : P.id - O.id;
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
    for (var O = n(c); O !== null; ) {
      if (O.callback === null) r(c);
      else if (O.startTime <= P) r(c), O.sortIndex = O.expirationTime, t(u, O);
      else break;
      O = n(c);
    }
  }
  function S(P) {
    if (p = !1, f(P), !k) if (n(u) !== null) k = !0, Y(v);
    else {
      var O = n(c);
      O !== null && K(S, O.startTime - P);
    }
  }
  function v(P, O) {
    k = !1, p && (p = !1, a(w), w = -1), y = !0;
    var W = m;
    try {
      for (f(O), g = n(u); g !== null && (!(g.expirationTime > O) || P && !I()); ) {
        var H = g.callback;
        if (typeof H == "function") {
          g.callback = null, m = g.priorityLevel;
          var ee = H(g.expirationTime <= O);
          O = e.unstable_now(), typeof ee == "function" ? g.callback = ee : g === n(u) && r(u), f(O);
        } else r(u);
        g = n(u);
      }
      if (g !== null) var te = !0;
      else {
        var Ee = n(c);
        Ee !== null && K(S, Ee.startTime - O), te = !1;
      }
      return te;
    } finally {
      g = null, m = W, y = !1;
    }
  }
  var C = !1, R = null, w = -1, z = 5, T = -1;
  function I() {
    return !(e.unstable_now() - T < z);
  }
  function b() {
    if (R !== null) {
      var P = e.unstable_now();
      T = P;
      var O = !0;
      try {
        O = R(!0, P);
      } finally {
        O ? V() : (C = !1, R = null);
      }
    } else C = !1;
  }
  var V;
  if (typeof d == "function") V = function() {
    d(b);
  };
  else if (typeof MessageChannel < "u") {
    var U = new MessageChannel(), de = U.port2;
    U.port1.onmessage = b, V = function() {
      de.postMessage(null);
    };
  } else V = function() {
    x(b, 0);
  };
  function Y(P) {
    R = P, C || (C = !0, V());
  }
  function K(P, O) {
    w = x(function() {
      P(e.unstable_now());
    }, O);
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
        var O = 3;
        break;
      default:
        O = m;
    }
    var W = m;
    m = O;
    try {
      return P();
    } finally {
      m = W;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(P, O) {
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
      return O();
    } finally {
      m = W;
    }
  }, e.unstable_scheduleCallback = function(P, O, W) {
    var H = e.unstable_now();
    switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? H + W : H) : W = H, P) {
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
    return ee = W + ee, P = { id: h++, callback: O, priorityLevel: P, startTime: W, expirationTime: ee, sortIndex: -1 }, W > H ? (P.sortIndex = W, t(c, P), n(u) === null && P === n(c) && (p ? (a(w), w = -1) : p = !0, K(S, W - H))) : (P.sortIndex = ee, t(u, P), k || y || (k = !0, Y(v))), P;
  }, e.unstable_shouldYield = I, e.unstable_wrapCallback = function(P) {
    var O = m;
    return function() {
      var W = m;
      m = O;
      try {
        return P.apply(this, arguments);
      } finally {
        m = W;
      }
    };
  };
})(Lf);
Nf.exports = Lf;
var bp = Nf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yp = M, nt = bp;
function N(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Ff = /* @__PURE__ */ new Set(), kl = {};
function sr(e, t) {
  Or(e, t), Or(e + "Capture", t);
}
function Or(e, t) {
  for (kl[e] = t, e = 0; e < t.length; e++) Ff.add(t[e]);
}
var qt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Es = Object.prototype.hasOwnProperty, Qp = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Aa = {}, Da = {};
function Xp(e) {
  return Es.call(Da, e) ? !0 : Es.call(Aa, e) ? !1 : Qp.test(e) ? Da[e] = !0 : (Aa[e] = !0, !1);
}
function Kp(e, t, n, r) {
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
function Gp(e, t, n, r) {
  if (t === null || typeof t > "u" || Kp(e, t, n, r)) return !0;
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
function Oe(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var Re = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  Re[e] = new Oe(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  Re[t] = new Oe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  Re[e] = new Oe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  Re[e] = new Oe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  Re[e] = new Oe(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  Re[e] = new Oe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  Re[e] = new Oe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  Re[e] = new Oe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  Re[e] = new Oe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Pu = /[\-:]([a-z])/g;
function Nu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Pu,
    Nu
  );
  Re[t] = new Oe(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Pu, Nu);
  Re[t] = new Oe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Pu, Nu);
  Re[t] = new Oe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Re[e] = new Oe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Re.xlinkHref = new Oe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Re[e] = new Oe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Lu(e, t, n, r) {
  var l = Re.hasOwnProperty(t) ? Re[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Gp(t, n, l, r) && (n = null), r || l === null ? Xp(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var rn = Yp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Zl = Symbol.for("react.element"), xr = Symbol.for("react.portal"), Sr = Symbol.for("react.fragment"), Fu = Symbol.for("react.strict_mode"), _s = Symbol.for("react.profiler"), If = Symbol.for("react.provider"), jf = Symbol.for("react.context"), Iu = Symbol.for("react.forward_ref"), Cs = Symbol.for("react.suspense"), Rs = Symbol.for("react.suspense_list"), ju = Symbol.for("react.memo"), fn = Symbol.for("react.lazy"), Af = Symbol.for("react.offscreen"), Oa = Symbol.iterator;
function el(e) {
  return e === null || typeof e != "object" ? null : (e = Oa && e[Oa] || e["@@iterator"], typeof e == "function" ? e : null);
}
var fe = Object.assign, Ni;
function al(e) {
  if (Ni === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Ni = t && t[1] || "";
  }
  return `
` + Ni + e;
}
var Li = !1;
function Fi(e, t) {
  if (!e || Li) return "";
  Li = !0;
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
    Li = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? al(e) : "";
}
function Zp(e) {
  switch (e.tag) {
    case 5:
      return al(e.type);
    case 16:
      return al("Lazy");
    case 13:
      return al("Suspense");
    case 19:
      return al("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Fi(e.type, !1), e;
    case 11:
      return e = Fi(e.type.render, !1), e;
    case 1:
      return e = Fi(e.type, !0), e;
    default:
      return "";
  }
}
function Ts(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Sr:
      return "Fragment";
    case xr:
      return "Portal";
    case _s:
      return "Profiler";
    case Fu:
      return "StrictMode";
    case Cs:
      return "Suspense";
    case Rs:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case jf:
      return (e.displayName || "Context") + ".Consumer";
    case If:
      return (e._context.displayName || "Context") + ".Provider";
    case Iu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case ju:
      return t = e.displayName || null, t !== null ? t : Ts(e.type) || "Memo";
    case fn:
      t = e._payload, e = e._init;
      try {
        return Ts(e(t));
      } catch {
      }
  }
  return null;
}
function Jp(e) {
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
      return Ts(t);
    case 8:
      return t === Fu ? "StrictMode" : "Mode";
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
function Tn(e) {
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
function Df(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function qp(e) {
  var t = Df(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Jl(e) {
  e._valueTracker || (e._valueTracker = qp(e));
}
function Of(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Df(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function $o(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function zs(e, t) {
  var n = t.checked;
  return fe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function $a(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Tn(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function $f(e, t) {
  t = t.checked, t != null && Lu(e, "checked", t, !1);
}
function Ps(e, t) {
  $f(e, t);
  var n = Tn(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Ns(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ns(e, t.type, Tn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Ha(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Ns(e, t, n) {
  (t !== "number" || $o(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var cl = Array.isArray;
function Lr(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Tn(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ls(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(N(91));
  return fe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Ba(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(N(92));
      if (cl(n)) {
        if (1 < n.length) throw Error(N(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Tn(n) };
}
function Hf(e, t) {
  var n = Tn(t.value), r = Tn(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ua(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Bf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Fs(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Bf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var ql, Uf = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (ql = ql || document.createElement("div"), ql.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ql.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Ml(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var hl = {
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
}, e0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(hl).forEach(function(e) {
  e0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), hl[t] = hl[e];
  });
});
function Wf(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || hl.hasOwnProperty(e) && hl[e] ? ("" + t).trim() : t + "px";
}
function Vf(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Wf(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var t0 = fe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Is(e, t) {
  if (t) {
    if (t0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(N(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(N(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(N(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(N(62));
  }
}
function js(e, t) {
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
var As = null;
function Au(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Ds = null, Fr = null, Ir = null;
function Wa(e) {
  if (e = Vl(e)) {
    if (typeof Ds != "function") throw Error(N(280));
    var t = e.stateNode;
    t && (t = mi(t), Ds(e.stateNode, e.type, t));
  }
}
function bf(e) {
  Fr ? Ir ? Ir.push(e) : Ir = [e] : Fr = e;
}
function Yf() {
  if (Fr) {
    var e = Fr, t = Ir;
    if (Ir = Fr = null, Wa(e), t) for (e = 0; e < t.length; e++) Wa(t[e]);
  }
}
function Qf(e, t) {
  return e(t);
}
function Xf() {
}
var Ii = !1;
function Kf(e, t, n) {
  if (Ii) return e(t, n);
  Ii = !0;
  try {
    return Qf(e, t, n);
  } finally {
    Ii = !1, (Fr !== null || Ir !== null) && (Xf(), Yf());
  }
}
function El(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = mi(n);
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
var Os = !1;
if (qt) try {
  var tl = {};
  Object.defineProperty(tl, "passive", { get: function() {
    Os = !0;
  } }), window.addEventListener("test", tl, tl), window.removeEventListener("test", tl, tl);
} catch {
  Os = !1;
}
function n0(e, t, n, r, l, o, i, s, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (h) {
    this.onError(h);
  }
}
var pl = !1, Ho = null, Bo = !1, $s = null, r0 = { onError: function(e) {
  pl = !0, Ho = e;
} };
function l0(e, t, n, r, l, o, i, s, u) {
  pl = !1, Ho = null, n0.apply(r0, arguments);
}
function o0(e, t, n, r, l, o, i, s, u) {
  if (l0.apply(this, arguments), pl) {
    if (pl) {
      var c = Ho;
      pl = !1, Ho = null;
    } else throw Error(N(198));
    Bo || (Bo = !0, $s = c);
  }
}
function ur(e) {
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
function Gf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Va(e) {
  if (ur(e) !== e) throw Error(N(188));
}
function i0(e) {
  var t = e.alternate;
  if (!t) {
    if (t = ur(e), t === null) throw Error(N(188));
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
        if (o === n) return Va(l), e;
        if (o === r) return Va(l), t;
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
function Zf(e) {
  return e = i0(e), e !== null ? Jf(e) : null;
}
function Jf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Jf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var qf = nt.unstable_scheduleCallback, ba = nt.unstable_cancelCallback, s0 = nt.unstable_shouldYield, u0 = nt.unstable_requestPaint, me = nt.unstable_now, a0 = nt.unstable_getCurrentPriorityLevel, Du = nt.unstable_ImmediatePriority, ed = nt.unstable_UserBlockingPriority, Uo = nt.unstable_NormalPriority, c0 = nt.unstable_LowPriority, td = nt.unstable_IdlePriority, fi = null, It = null;
function f0(e) {
  if (It && typeof It.onCommitFiberRoot == "function") try {
    It.onCommitFiberRoot(fi, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var wt = Math.clz32 ? Math.clz32 : p0, d0 = Math.log, h0 = Math.LN2;
function p0(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (d0(e) / h0 | 0) | 0;
}
var eo = 64, to = 4194304;
function fl(e) {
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
function Wo(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~l;
    s !== 0 ? r = fl(s) : (o &= i, o !== 0 && (r = fl(o)));
  } else i = n & ~l, i !== 0 ? r = fl(i) : o !== 0 && (r = fl(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - wt(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function m0(e, t) {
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
function g0(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - wt(o), s = 1 << i, u = l[i];
    u === -1 ? (!(s & n) || s & r) && (l[i] = m0(s, t)) : u <= t && (e.expiredLanes |= s), o &= ~s;
  }
}
function Hs(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function nd() {
  var e = eo;
  return eo <<= 1, !(eo & 4194240) && (eo = 64), e;
}
function ji(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Ul(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - wt(t), e[t] = n;
}
function y0(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - wt(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Ou(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - wt(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var re = 0;
function rd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var ld, $u, od, id, sd, Bs = !1, no = [], wn = null, xn = null, Sn = null, _l = /* @__PURE__ */ new Map(), Cl = /* @__PURE__ */ new Map(), pn = [], v0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Ya(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      wn = null;
      break;
    case "dragenter":
    case "dragleave":
      xn = null;
      break;
    case "mouseover":
    case "mouseout":
      Sn = null;
      break;
    case "pointerover":
    case "pointerout":
      _l.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Cl.delete(t.pointerId);
  }
}
function nl(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Vl(t), t !== null && $u(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function w0(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return wn = nl(wn, e, t, n, r, l), !0;
    case "dragenter":
      return xn = nl(xn, e, t, n, r, l), !0;
    case "mouseover":
      return Sn = nl(Sn, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return _l.set(o, nl(_l.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, Cl.set(o, nl(Cl.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function ud(e) {
  var t = Kn(e.target);
  if (t !== null) {
    var n = ur(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Gf(n), t !== null) {
          e.blockedOn = t, sd(e.priority, function() {
            od(n);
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
function Co(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Us(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      As = r, n.target.dispatchEvent(r), As = null;
    } else return t = Vl(n), t !== null && $u(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Qa(e, t, n) {
  Co(e) && n.delete(t);
}
function x0() {
  Bs = !1, wn !== null && Co(wn) && (wn = null), xn !== null && Co(xn) && (xn = null), Sn !== null && Co(Sn) && (Sn = null), _l.forEach(Qa), Cl.forEach(Qa);
}
function rl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Bs || (Bs = !0, nt.unstable_scheduleCallback(nt.unstable_NormalPriority, x0)));
}
function Rl(e) {
  function t(l) {
    return rl(l, e);
  }
  if (0 < no.length) {
    rl(no[0], e);
    for (var n = 1; n < no.length; n++) {
      var r = no[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (wn !== null && rl(wn, e), xn !== null && rl(xn, e), Sn !== null && rl(Sn, e), _l.forEach(t), Cl.forEach(t), n = 0; n < pn.length; n++) r = pn[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < pn.length && (n = pn[0], n.blockedOn === null); ) ud(n), n.blockedOn === null && pn.shift();
}
var jr = rn.ReactCurrentBatchConfig, Vo = !0;
function S0(e, t, n, r) {
  var l = re, o = jr.transition;
  jr.transition = null;
  try {
    re = 1, Hu(e, t, n, r);
  } finally {
    re = l, jr.transition = o;
  }
}
function k0(e, t, n, r) {
  var l = re, o = jr.transition;
  jr.transition = null;
  try {
    re = 4, Hu(e, t, n, r);
  } finally {
    re = l, jr.transition = o;
  }
}
function Hu(e, t, n, r) {
  if (Vo) {
    var l = Us(e, t, n, r);
    if (l === null) bi(e, t, r, bo, n), Ya(e, r);
    else if (w0(l, e, t, n, r)) r.stopPropagation();
    else if (Ya(e, r), t & 4 && -1 < v0.indexOf(e)) {
      for (; l !== null; ) {
        var o = Vl(l);
        if (o !== null && ld(o), o = Us(e, t, n, r), o === null && bi(e, t, r, bo, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else bi(e, t, r, null, n);
  }
}
var bo = null;
function Us(e, t, n, r) {
  if (bo = null, e = Au(r), e = Kn(e), e !== null) if (t = ur(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Gf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return bo = e, null;
}
function ad(e) {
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
      switch (a0()) {
        case Du:
          return 1;
        case ed:
          return 4;
        case Uo:
        case c0:
          return 16;
        case td:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var yn = null, Bu = null, Ro = null;
function cd() {
  if (Ro) return Ro;
  var e, t = Bu, n = t.length, r, l = "value" in yn ? yn.value : yn.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return Ro = l.slice(e, 1 < r ? 1 - r : void 0);
}
function To(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function ro() {
  return !0;
}
function Xa() {
  return !1;
}
function lt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ro : Xa, this.isPropagationStopped = Xa, this;
  }
  return fe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ro);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ro);
  }, persist: function() {
  }, isPersistent: ro }), t;
}
var Qr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Uu = lt(Qr), Wl = fe({}, Qr, { view: 0, detail: 0 }), M0 = lt(Wl), Ai, Di, ll, di = fe({}, Wl, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Wu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== ll && (ll && e.type === "mousemove" ? (Ai = e.screenX - ll.screenX, Di = e.screenY - ll.screenY) : Di = Ai = 0, ll = e), Ai);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Di;
} }), Ka = lt(di), E0 = fe({}, di, { dataTransfer: 0 }), _0 = lt(E0), C0 = fe({}, Wl, { relatedTarget: 0 }), Oi = lt(C0), R0 = fe({}, Qr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), T0 = lt(R0), z0 = fe({}, Qr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), P0 = lt(z0), N0 = fe({}, Qr, { data: 0 }), Ga = lt(N0), L0 = {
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
}, F0 = {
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
}, I0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function j0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = I0[e]) ? !!t[e] : !1;
}
function Wu() {
  return j0;
}
var A0 = fe({}, Wl, { key: function(e) {
  if (e.key) {
    var t = L0[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = To(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? F0[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Wu, charCode: function(e) {
  return e.type === "keypress" ? To(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? To(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), D0 = lt(A0), O0 = fe({}, di, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Za = lt(O0), $0 = fe({}, Wl, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Wu }), H0 = lt($0), B0 = fe({}, Qr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), U0 = lt(B0), W0 = fe({}, di, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), V0 = lt(W0), b0 = [9, 13, 27, 32], Vu = qt && "CompositionEvent" in window, ml = null;
qt && "documentMode" in document && (ml = document.documentMode);
var Y0 = qt && "TextEvent" in window && !ml, fd = qt && (!Vu || ml && 8 < ml && 11 >= ml), Ja = " ", qa = !1;
function dd(e, t) {
  switch (e) {
    case "keyup":
      return b0.indexOf(t.keyCode) !== -1;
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
function hd(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var kr = !1;
function Q0(e, t) {
  switch (e) {
    case "compositionend":
      return hd(t);
    case "keypress":
      return t.which !== 32 ? null : (qa = !0, Ja);
    case "textInput":
      return e = t.data, e === Ja && qa ? null : e;
    default:
      return null;
  }
}
function X0(e, t) {
  if (kr) return e === "compositionend" || !Vu && dd(e, t) ? (e = cd(), Ro = Bu = yn = null, kr = !1, e) : null;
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
      return fd && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var K0 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function ec(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!K0[e.type] : t === "textarea";
}
function pd(e, t, n, r) {
  bf(r), t = Yo(t, "onChange"), 0 < t.length && (n = new Uu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var gl = null, Tl = null;
function G0(e) {
  _d(e, 0);
}
function hi(e) {
  var t = _r(e);
  if (Of(t)) return e;
}
function Z0(e, t) {
  if (e === "change") return t;
}
var md = !1;
if (qt) {
  var $i;
  if (qt) {
    var Hi = "oninput" in document;
    if (!Hi) {
      var tc = document.createElement("div");
      tc.setAttribute("oninput", "return;"), Hi = typeof tc.oninput == "function";
    }
    $i = Hi;
  } else $i = !1;
  md = $i && (!document.documentMode || 9 < document.documentMode);
}
function nc() {
  gl && (gl.detachEvent("onpropertychange", gd), Tl = gl = null);
}
function gd(e) {
  if (e.propertyName === "value" && hi(Tl)) {
    var t = [];
    pd(t, Tl, e, Au(e)), Kf(G0, t);
  }
}
function J0(e, t, n) {
  e === "focusin" ? (nc(), gl = t, Tl = n, gl.attachEvent("onpropertychange", gd)) : e === "focusout" && nc();
}
function q0(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return hi(Tl);
}
function em(e, t) {
  if (e === "click") return hi(t);
}
function tm(e, t) {
  if (e === "input" || e === "change") return hi(t);
}
function nm(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var St = typeof Object.is == "function" ? Object.is : nm;
function zl(e, t) {
  if (St(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Es.call(t, l) || !St(e[l], t[l])) return !1;
  }
  return !0;
}
function rc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function lc(e, t) {
  var n = rc(e);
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
    n = rc(n);
  }
}
function yd(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? yd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function vd() {
  for (var e = window, t = $o(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = $o(e.document);
  }
  return t;
}
function bu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function rm(e) {
  var t = vd(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && yd(n.ownerDocument.documentElement, n)) {
    if (r !== null && bu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = lc(n, o);
        var i = lc(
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
var lm = qt && "documentMode" in document && 11 >= document.documentMode, Mr = null, Ws = null, yl = null, Vs = !1;
function oc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Vs || Mr == null || Mr !== $o(r) || (r = Mr, "selectionStart" in r && bu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), yl && zl(yl, r) || (yl = r, r = Yo(Ws, "onSelect"), 0 < r.length && (t = new Uu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Mr)));
}
function lo(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Er = { animationend: lo("Animation", "AnimationEnd"), animationiteration: lo("Animation", "AnimationIteration"), animationstart: lo("Animation", "AnimationStart"), transitionend: lo("Transition", "TransitionEnd") }, Bi = {}, wd = {};
qt && (wd = document.createElement("div").style, "AnimationEvent" in window || (delete Er.animationend.animation, delete Er.animationiteration.animation, delete Er.animationstart.animation), "TransitionEvent" in window || delete Er.transitionend.transition);
function pi(e) {
  if (Bi[e]) return Bi[e];
  if (!Er[e]) return e;
  var t = Er[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in wd) return Bi[e] = t[n];
  return e;
}
var xd = pi("animationend"), Sd = pi("animationiteration"), kd = pi("animationstart"), Md = pi("transitionend"), Ed = /* @__PURE__ */ new Map(), ic = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Pn(e, t) {
  Ed.set(e, t), sr(t, [e]);
}
for (var Ui = 0; Ui < ic.length; Ui++) {
  var Wi = ic[Ui], om = Wi.toLowerCase(), im = Wi[0].toUpperCase() + Wi.slice(1);
  Pn(om, "on" + im);
}
Pn(xd, "onAnimationEnd");
Pn(Sd, "onAnimationIteration");
Pn(kd, "onAnimationStart");
Pn("dblclick", "onDoubleClick");
Pn("focusin", "onFocus");
Pn("focusout", "onBlur");
Pn(Md, "onTransitionEnd");
Or("onMouseEnter", ["mouseout", "mouseover"]);
Or("onMouseLeave", ["mouseout", "mouseover"]);
Or("onPointerEnter", ["pointerout", "pointerover"]);
Or("onPointerLeave", ["pointerout", "pointerover"]);
sr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
sr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
sr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
sr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
sr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
sr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var dl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), sm = new Set("cancel close invalid load scroll toggle".split(" ").concat(dl));
function sc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, o0(r, t, void 0, e), e.currentTarget = null;
}
function _d(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, c = s.currentTarget;
        if (s = s.listener, u !== o && l.isPropagationStopped()) break e;
        sc(l, s, c), o = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, c = s.currentTarget, s = s.listener, u !== o && l.isPropagationStopped()) break e;
        sc(l, s, c), o = u;
      }
    }
  }
  if (Bo) throw e = $s, Bo = !1, $s = null, e;
}
function oe(e, t) {
  var n = t[Ks];
  n === void 0 && (n = t[Ks] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Cd(t, e, 2, !1), n.add(r));
}
function Vi(e, t, n) {
  var r = 0;
  t && (r |= 4), Cd(n, e, r, t);
}
var oo = "_reactListening" + Math.random().toString(36).slice(2);
function Pl(e) {
  if (!e[oo]) {
    e[oo] = !0, Ff.forEach(function(n) {
      n !== "selectionchange" && (sm.has(n) || Vi(n, !1, e), Vi(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[oo] || (t[oo] = !0, Vi("selectionchange", !1, t));
  }
}
function Cd(e, t, n, r) {
  switch (ad(t)) {
    case 1:
      var l = S0;
      break;
    case 4:
      l = k0;
      break;
    default:
      l = Hu;
  }
  n = l.bind(null, t, n, e), l = void 0, !Os || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function bi(e, t, n, r, l) {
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
        if (i = Kn(s), i === null) return;
        if (u = i.tag, u === 5 || u === 6) {
          r = o = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  Kf(function() {
    var c = o, h = Au(n), g = [];
    e: {
      var m = Ed.get(e);
      if (m !== void 0) {
        var y = Uu, k = e;
        switch (e) {
          case "keypress":
            if (To(n) === 0) break e;
          case "keydown":
          case "keyup":
            y = D0;
            break;
          case "focusin":
            k = "focus", y = Oi;
            break;
          case "focusout":
            k = "blur", y = Oi;
            break;
          case "beforeblur":
          case "afterblur":
            y = Oi;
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
            y = Ka;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = _0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = H0;
            break;
          case xd:
          case Sd:
          case kd:
            y = T0;
            break;
          case Md:
            y = U0;
            break;
          case "scroll":
            y = M0;
            break;
          case "wheel":
            y = V0;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = P0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = Za;
        }
        var p = (t & 4) !== 0, x = !p && e === "scroll", a = p ? m !== null ? m + "Capture" : null : m;
        p = [];
        for (var d = c, f; d !== null; ) {
          f = d;
          var S = f.stateNode;
          if (f.tag === 5 && S !== null && (f = S, a !== null && (S = El(d, a), S != null && p.push(Nl(d, S, f)))), x) break;
          d = d.return;
        }
        0 < p.length && (m = new y(m, k, null, n, h), g.push({ event: m, listeners: p }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", m && n !== As && (k = n.relatedTarget || n.fromElement) && (Kn(k) || k[en])) break e;
        if ((y || m) && (m = h.window === h ? h : (m = h.ownerDocument) ? m.defaultView || m.parentWindow : window, y ? (k = n.relatedTarget || n.toElement, y = c, k = k ? Kn(k) : null, k !== null && (x = ur(k), k !== x || k.tag !== 5 && k.tag !== 6) && (k = null)) : (y = null, k = c), y !== k)) {
          if (p = Ka, S = "onMouseLeave", a = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (p = Za, S = "onPointerLeave", a = "onPointerEnter", d = "pointer"), x = y == null ? m : _r(y), f = k == null ? m : _r(k), m = new p(S, d + "leave", y, n, h), m.target = x, m.relatedTarget = f, S = null, Kn(h) === c && (p = new p(a, d + "enter", k, n, h), p.target = f, p.relatedTarget = x, S = p), x = S, y && k) t: {
            for (p = y, a = k, d = 0, f = p; f; f = mr(f)) d++;
            for (f = 0, S = a; S; S = mr(S)) f++;
            for (; 0 < d - f; ) p = mr(p), d--;
            for (; 0 < f - d; ) a = mr(a), f--;
            for (; d--; ) {
              if (p === a || a !== null && p === a.alternate) break t;
              p = mr(p), a = mr(a);
            }
            p = null;
          }
          else p = null;
          y !== null && uc(g, m, y, p, !1), k !== null && x !== null && uc(g, x, k, p, !0);
        }
      }
      e: {
        if (m = c ? _r(c) : window, y = m.nodeName && m.nodeName.toLowerCase(), y === "select" || y === "input" && m.type === "file") var v = Z0;
        else if (ec(m)) if (md) v = tm;
        else {
          v = q0;
          var C = J0;
        }
        else (y = m.nodeName) && y.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (v = em);
        if (v && (v = v(e, c))) {
          pd(g, v, n, h);
          break e;
        }
        C && C(e, m, c), e === "focusout" && (C = m._wrapperState) && C.controlled && m.type === "number" && Ns(m, "number", m.value);
      }
      switch (C = c ? _r(c) : window, e) {
        case "focusin":
          (ec(C) || C.contentEditable === "true") && (Mr = C, Ws = c, yl = null);
          break;
        case "focusout":
          yl = Ws = Mr = null;
          break;
        case "mousedown":
          Vs = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Vs = !1, oc(g, n, h);
          break;
        case "selectionchange":
          if (lm) break;
        case "keydown":
        case "keyup":
          oc(g, n, h);
      }
      var R;
      if (Vu) e: {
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
      else kr ? dd(e, n) && (w = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (w = "onCompositionStart");
      w && (fd && n.locale !== "ko" && (kr || w !== "onCompositionStart" ? w === "onCompositionEnd" && kr && (R = cd()) : (yn = h, Bu = "value" in yn ? yn.value : yn.textContent, kr = !0)), C = Yo(c, w), 0 < C.length && (w = new Ga(w, e, null, n, h), g.push({ event: w, listeners: C }), R ? w.data = R : (R = hd(n), R !== null && (w.data = R)))), (R = Y0 ? Q0(e, n) : X0(e, n)) && (c = Yo(c, "onBeforeInput"), 0 < c.length && (h = new Ga("onBeforeInput", "beforeinput", null, n, h), g.push({ event: h, listeners: c }), h.data = R));
    }
    _d(g, t);
  });
}
function Nl(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Yo(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = El(e, n), o != null && r.unshift(Nl(e, o, l)), o = El(e, t), o != null && r.push(Nl(e, o, l))), e = e.return;
  }
  return r;
}
function mr(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function uc(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, c = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && c !== null && (s = c, l ? (u = El(n, o), u != null && i.unshift(Nl(n, u, s))) : l || (u = El(n, o), u != null && i.push(Nl(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var um = /\r\n?/g, am = /\u0000|\uFFFD/g;
function ac(e) {
  return (typeof e == "string" ? e : "" + e).replace(um, `
`).replace(am, "");
}
function io(e, t, n) {
  if (t = ac(t), ac(e) !== t && n) throw Error(N(425));
}
function Qo() {
}
var bs = null, Ys = null;
function Qs(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Xs = typeof setTimeout == "function" ? setTimeout : void 0, cm = typeof clearTimeout == "function" ? clearTimeout : void 0, cc = typeof Promise == "function" ? Promise : void 0, fm = typeof queueMicrotask == "function" ? queueMicrotask : typeof cc < "u" ? function(e) {
  return cc.resolve(null).then(e).catch(dm);
} : Xs;
function dm(e) {
  setTimeout(function() {
    throw e;
  });
}
function Yi(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), Rl(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  Rl(t);
}
function kn(e) {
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
function fc(e) {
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
var Xr = Math.random().toString(36).slice(2), Pt = "__reactFiber$" + Xr, Ll = "__reactProps$" + Xr, en = "__reactContainer$" + Xr, Ks = "__reactEvents$" + Xr, hm = "__reactListeners$" + Xr, pm = "__reactHandles$" + Xr;
function Kn(e) {
  var t = e[Pt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[en] || n[Pt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fc(e); e !== null; ) {
        if (n = e[Pt]) return n;
        e = fc(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Vl(e) {
  return e = e[Pt] || e[en], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function _r(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(N(33));
}
function mi(e) {
  return e[Ll] || null;
}
var Gs = [], Cr = -1;
function Nn(e) {
  return { current: e };
}
function ie(e) {
  0 > Cr || (e.current = Gs[Cr], Gs[Cr] = null, Cr--);
}
function le(e, t) {
  Cr++, Gs[Cr] = e.current, e.current = t;
}
var zn = {}, Le = Nn(zn), Ye = Nn(!1), tr = zn;
function $r(e, t) {
  var n = e.type.contextTypes;
  if (!n) return zn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Qe(e) {
  return e = e.childContextTypes, e != null;
}
function Xo() {
  ie(Ye), ie(Le);
}
function dc(e, t, n) {
  if (Le.current !== zn) throw Error(N(168));
  le(Le, t), le(Ye, n);
}
function Rd(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(N(108, Jp(e) || "Unknown", l));
  return fe({}, n, r);
}
function Ko(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || zn, tr = Le.current, le(Le, e), le(Ye, Ye.current), !0;
}
function hc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(N(169));
  n ? (e = Rd(e, t, tr), r.__reactInternalMemoizedMergedChildContext = e, ie(Ye), ie(Le), le(Le, e)) : ie(Ye), le(Ye, n);
}
var bt = null, gi = !1, Qi = !1;
function Td(e) {
  bt === null ? bt = [e] : bt.push(e);
}
function mm(e) {
  gi = !0, Td(e);
}
function Ln() {
  if (!Qi && bt !== null) {
    Qi = !0;
    var e = 0, t = re;
    try {
      var n = bt;
      for (re = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      bt = null, gi = !1;
    } catch (l) {
      throw bt !== null && (bt = bt.slice(e + 1)), qf(Du, Ln), l;
    } finally {
      re = t, Qi = !1;
    }
  }
  return null;
}
var Rr = [], Tr = 0, Go = null, Zo = 0, st = [], ut = 0, nr = null, Xt = 1, Kt = "";
function Wn(e, t) {
  Rr[Tr++] = Zo, Rr[Tr++] = Go, Go = e, Zo = t;
}
function zd(e, t, n) {
  st[ut++] = Xt, st[ut++] = Kt, st[ut++] = nr, nr = e;
  var r = Xt;
  e = Kt;
  var l = 32 - wt(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - wt(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Xt = 1 << 32 - wt(t) + l | n << l | r, Kt = o + e;
  } else Xt = 1 << o | n << l | r, Kt = e;
}
function Yu(e) {
  e.return !== null && (Wn(e, 1), zd(e, 1, 0));
}
function Qu(e) {
  for (; e === Go; ) Go = Rr[--Tr], Rr[Tr] = null, Zo = Rr[--Tr], Rr[Tr] = null;
  for (; e === nr; ) nr = st[--ut], st[ut] = null, Kt = st[--ut], st[ut] = null, Xt = st[--ut], st[ut] = null;
}
var tt = null, qe = null, ue = !1, vt = null;
function Pd(e, t) {
  var n = at(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function pc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, tt = e, qe = kn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, tt = e, qe = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = nr !== null ? { id: Xt, overflow: Kt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = at(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, tt = e, qe = null, !0) : !1;
    default:
      return !1;
  }
}
function Zs(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Js(e) {
  if (ue) {
    var t = qe;
    if (t) {
      var n = t;
      if (!pc(e, t)) {
        if (Zs(e)) throw Error(N(418));
        t = kn(n.nextSibling);
        var r = tt;
        t && pc(e, t) ? Pd(r, n) : (e.flags = e.flags & -4097 | 2, ue = !1, tt = e);
      }
    } else {
      if (Zs(e)) throw Error(N(418));
      e.flags = e.flags & -4097 | 2, ue = !1, tt = e;
    }
  }
}
function mc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  tt = e;
}
function so(e) {
  if (e !== tt) return !1;
  if (!ue) return mc(e), ue = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Qs(e.type, e.memoizedProps)), t && (t = qe)) {
    if (Zs(e)) throw Nd(), Error(N(418));
    for (; t; ) Pd(e, t), t = kn(t.nextSibling);
  }
  if (mc(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(N(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              qe = kn(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      qe = null;
    }
  } else qe = tt ? kn(e.stateNode.nextSibling) : null;
  return !0;
}
function Nd() {
  for (var e = qe; e; ) e = kn(e.nextSibling);
}
function Hr() {
  qe = tt = null, ue = !1;
}
function Xu(e) {
  vt === null ? vt = [e] : vt.push(e);
}
var gm = rn.ReactCurrentBatchConfig;
function ol(e, t, n) {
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
function uo(e, t) {
  throw e = Object.prototype.toString.call(t), Error(N(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function gc(e) {
  var t = e._init;
  return t(e._payload);
}
function Ld(e) {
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
    return a = Cn(a, d), a.index = 0, a.sibling = null, a;
  }
  function o(a, d, f) {
    return a.index = f, e ? (f = a.alternate, f !== null ? (f = f.index, f < d ? (a.flags |= 2, d) : f) : (a.flags |= 2, d)) : (a.flags |= 1048576, d);
  }
  function i(a) {
    return e && a.alternate === null && (a.flags |= 2), a;
  }
  function s(a, d, f, S) {
    return d === null || d.tag !== 6 ? (d = es(f, a.mode, S), d.return = a, d) : (d = l(d, f), d.return = a, d);
  }
  function u(a, d, f, S) {
    var v = f.type;
    return v === Sr ? h(a, d, f.props.children, S, f.key) : d !== null && (d.elementType === v || typeof v == "object" && v !== null && v.$$typeof === fn && gc(v) === d.type) ? (S = l(d, f.props), S.ref = ol(a, d, f), S.return = a, S) : (S = jo(f.type, f.key, f.props, null, a.mode, S), S.ref = ol(a, d, f), S.return = a, S);
  }
  function c(a, d, f, S) {
    return d === null || d.tag !== 4 || d.stateNode.containerInfo !== f.containerInfo || d.stateNode.implementation !== f.implementation ? (d = ts(f, a.mode, S), d.return = a, d) : (d = l(d, f.children || []), d.return = a, d);
  }
  function h(a, d, f, S, v) {
    return d === null || d.tag !== 7 ? (d = er(f, a.mode, S, v), d.return = a, d) : (d = l(d, f), d.return = a, d);
  }
  function g(a, d, f) {
    if (typeof d == "string" && d !== "" || typeof d == "number") return d = es("" + d, a.mode, f), d.return = a, d;
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case Zl:
          return f = jo(d.type, d.key, d.props, null, a.mode, f), f.ref = ol(a, null, d), f.return = a, f;
        case xr:
          return d = ts(d, a.mode, f), d.return = a, d;
        case fn:
          var S = d._init;
          return g(a, S(d._payload), f);
      }
      if (cl(d) || el(d)) return d = er(d, a.mode, f, null), d.return = a, d;
      uo(a, d);
    }
    return null;
  }
  function m(a, d, f, S) {
    var v = d !== null ? d.key : null;
    if (typeof f == "string" && f !== "" || typeof f == "number") return v !== null ? null : s(a, d, "" + f, S);
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Zl:
          return f.key === v ? u(a, d, f, S) : null;
        case xr:
          return f.key === v ? c(a, d, f, S) : null;
        case fn:
          return v = f._init, m(
            a,
            d,
            v(f._payload),
            S
          );
      }
      if (cl(f) || el(f)) return v !== null ? null : h(a, d, f, S, null);
      uo(a, f);
    }
    return null;
  }
  function y(a, d, f, S, v) {
    if (typeof S == "string" && S !== "" || typeof S == "number") return a = a.get(f) || null, s(d, a, "" + S, v);
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case Zl:
          return a = a.get(S.key === null ? f : S.key) || null, u(d, a, S, v);
        case xr:
          return a = a.get(S.key === null ? f : S.key) || null, c(d, a, S, v);
        case fn:
          var C = S._init;
          return y(a, d, f, C(S._payload), v);
      }
      if (cl(S) || el(S)) return a = a.get(f) || null, h(d, a, S, v, null);
      uo(d, S);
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
    if (w === f.length) return n(a, R), ue && Wn(a, w), v;
    if (R === null) {
      for (; w < f.length; w++) R = g(a, f[w], S), R !== null && (d = o(R, d, w), C === null ? v = R : C.sibling = R, C = R);
      return ue && Wn(a, w), v;
    }
    for (R = r(a, R); w < f.length; w++) z = y(R, a, w, f[w], S), z !== null && (e && z.alternate !== null && R.delete(z.key === null ? w : z.key), d = o(z, d, w), C === null ? v = z : C.sibling = z, C = z);
    return e && R.forEach(function(I) {
      return t(a, I);
    }), ue && Wn(a, w), v;
  }
  function p(a, d, f, S) {
    var v = el(f);
    if (typeof v != "function") throw Error(N(150));
    if (f = v.call(f), f == null) throw Error(N(151));
    for (var C = v = null, R = d, w = d = 0, z = null, T = f.next(); R !== null && !T.done; w++, T = f.next()) {
      R.index > w ? (z = R, R = null) : z = R.sibling;
      var I = m(a, R, T.value, S);
      if (I === null) {
        R === null && (R = z);
        break;
      }
      e && R && I.alternate === null && t(a, R), d = o(I, d, w), C === null ? v = I : C.sibling = I, C = I, R = z;
    }
    if (T.done) return n(
      a,
      R
    ), ue && Wn(a, w), v;
    if (R === null) {
      for (; !T.done; w++, T = f.next()) T = g(a, T.value, S), T !== null && (d = o(T, d, w), C === null ? v = T : C.sibling = T, C = T);
      return ue && Wn(a, w), v;
    }
    for (R = r(a, R); !T.done; w++, T = f.next()) T = y(R, a, w, T.value, S), T !== null && (e && T.alternate !== null && R.delete(T.key === null ? w : T.key), d = o(T, d, w), C === null ? v = T : C.sibling = T, C = T);
    return e && R.forEach(function(b) {
      return t(a, b);
    }), ue && Wn(a, w), v;
  }
  function x(a, d, f, S) {
    if (typeof f == "object" && f !== null && f.type === Sr && f.key === null && (f = f.props.children), typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Zl:
          e: {
            for (var v = f.key, C = d; C !== null; ) {
              if (C.key === v) {
                if (v = f.type, v === Sr) {
                  if (C.tag === 7) {
                    n(a, C.sibling), d = l(C, f.props.children), d.return = a, a = d;
                    break e;
                  }
                } else if (C.elementType === v || typeof v == "object" && v !== null && v.$$typeof === fn && gc(v) === C.type) {
                  n(a, C.sibling), d = l(C, f.props), d.ref = ol(a, C, f), d.return = a, a = d;
                  break e;
                }
                n(a, C);
                break;
              } else t(a, C);
              C = C.sibling;
            }
            f.type === Sr ? (d = er(f.props.children, a.mode, S, f.key), d.return = a, a = d) : (S = jo(f.type, f.key, f.props, null, a.mode, S), S.ref = ol(a, d, f), S.return = a, a = S);
          }
          return i(a);
        case xr:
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
            d = ts(f, a.mode, S), d.return = a, a = d;
          }
          return i(a);
        case fn:
          return C = f._init, x(a, d, C(f._payload), S);
      }
      if (cl(f)) return k(a, d, f, S);
      if (el(f)) return p(a, d, f, S);
      uo(a, f);
    }
    return typeof f == "string" && f !== "" || typeof f == "number" ? (f = "" + f, d !== null && d.tag === 6 ? (n(a, d.sibling), d = l(d, f), d.return = a, a = d) : (n(a, d), d = es(f, a.mode, S), d.return = a, a = d), i(a)) : n(a, d);
  }
  return x;
}
var Br = Ld(!0), Fd = Ld(!1), Jo = Nn(null), qo = null, zr = null, Ku = null;
function Gu() {
  Ku = zr = qo = null;
}
function Zu(e) {
  var t = Jo.current;
  ie(Jo), e._currentValue = t;
}
function qs(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Ar(e, t) {
  qo = e, Ku = zr = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (be = !0), e.firstContext = null);
}
function ft(e) {
  var t = e._currentValue;
  if (Ku !== e) if (e = { context: e, memoizedValue: t, next: null }, zr === null) {
    if (qo === null) throw Error(N(308));
    zr = e, qo.dependencies = { lanes: 0, firstContext: e };
  } else zr = zr.next = e;
  return t;
}
var Gn = null;
function Ju(e) {
  Gn === null ? Gn = [e] : Gn.push(e);
}
function Id(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Ju(t)) : (n.next = l.next, l.next = n), t.interleaved = n, tn(e, r);
}
function tn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var dn = !1;
function qu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function jd(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Jt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Mn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, ne & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, tn(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Ju(r)) : (t.next = l.next, l.next = t), r.interleaved = t, tn(e, n);
}
function zo(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ou(e, n);
  }
}
function yc(e, t) {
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
function ei(e, t, n, r) {
  var l = e.updateQueue;
  dn = !1;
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
              dn = !0;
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
    lr |= i, e.lanes = i, e.memoizedState = g;
  }
}
function vc(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(N(191, l));
      l.call(r);
    }
  }
}
var bl = {}, jt = Nn(bl), Fl = Nn(bl), Il = Nn(bl);
function Zn(e) {
  if (e === bl) throw Error(N(174));
  return e;
}
function ea(e, t) {
  switch (le(Il, t), le(Fl, e), le(jt, bl), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Fs(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Fs(t, e);
  }
  ie(jt), le(jt, t);
}
function Ur() {
  ie(jt), ie(Fl), ie(Il);
}
function Ad(e) {
  Zn(Il.current);
  var t = Zn(jt.current), n = Fs(t, e.type);
  t !== n && (le(Fl, e), le(jt, n));
}
function ta(e) {
  Fl.current === e && (ie(jt), ie(Fl));
}
var ae = Nn(0);
function ti(e) {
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
var Xi = [];
function na() {
  for (var e = 0; e < Xi.length; e++) Xi[e]._workInProgressVersionPrimary = null;
  Xi.length = 0;
}
var Po = rn.ReactCurrentDispatcher, Ki = rn.ReactCurrentBatchConfig, rr = 0, ce = null, we = null, ke = null, ni = !1, vl = !1, jl = 0, ym = 0;
function Te() {
  throw Error(N(321));
}
function ra(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!St(e[n], t[n])) return !1;
  return !0;
}
function la(e, t, n, r, l, o) {
  if (rr = o, ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Po.current = e === null || e.memoizedState === null ? Sm : km, e = n(r, l), vl) {
    o = 0;
    do {
      if (vl = !1, jl = 0, 25 <= o) throw Error(N(301));
      o += 1, ke = we = null, t.updateQueue = null, Po.current = Mm, e = n(r, l);
    } while (vl);
  }
  if (Po.current = ri, t = we !== null && we.next !== null, rr = 0, ke = we = ce = null, ni = !1, t) throw Error(N(300));
  return e;
}
function oa() {
  var e = jl !== 0;
  return jl = 0, e;
}
function zt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ke === null ? ce.memoizedState = ke = e : ke = ke.next = e, ke;
}
function dt() {
  if (we === null) {
    var e = ce.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = we.next;
  var t = ke === null ? ce.memoizedState : ke.next;
  if (t !== null) ke = t, we = e;
  else {
    if (e === null) throw Error(N(310));
    we = e, e = { memoizedState: we.memoizedState, baseState: we.baseState, baseQueue: we.baseQueue, queue: we.queue, next: null }, ke === null ? ce.memoizedState = ke = e : ke = ke.next = e;
  }
  return ke;
}
function Al(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Gi(e) {
  var t = dt(), n = t.queue;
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
      if ((rr & h) === h) u !== null && (u = u.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var g = {
          lane: h,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        u === null ? (s = u = g, i = r) : u = u.next = g, ce.lanes |= h, lr |= h;
      }
      c = c.next;
    } while (c !== null && c !== o);
    u === null ? i = r : u.next = s, St(r, t.memoizedState) || (be = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, ce.lanes |= o, lr |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Zi(e) {
  var t = dt(), n = t.queue;
  if (n === null) throw Error(N(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    St(o, t.memoizedState) || (be = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Dd() {
}
function Od(e, t) {
  var n = ce, r = dt(), l = t(), o = !St(r.memoizedState, l);
  if (o && (r.memoizedState = l, be = !0), r = r.queue, ia(Bd.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ke !== null && ke.memoizedState.tag & 1) {
    if (n.flags |= 2048, Dl(9, Hd.bind(null, n, r, l, t), void 0, null), Me === null) throw Error(N(349));
    rr & 30 || $d(n, t, l);
  }
  return l;
}
function $d(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Hd(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Ud(t) && Wd(e);
}
function Bd(e, t, n) {
  return n(function() {
    Ud(t) && Wd(e);
  });
}
function Ud(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !St(e, n);
  } catch {
    return !0;
  }
}
function Wd(e) {
  var t = tn(e, 1);
  t !== null && xt(t, e, 1, -1);
}
function wc(e) {
  var t = zt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Al, lastRenderedState: e }, t.queue = e, e = e.dispatch = xm.bind(null, ce, e), [t.memoizedState, e];
}
function Dl(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ce.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ce.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Vd() {
  return dt().memoizedState;
}
function No(e, t, n, r) {
  var l = zt();
  ce.flags |= e, l.memoizedState = Dl(1 | t, n, void 0, r === void 0 ? null : r);
}
function yi(e, t, n, r) {
  var l = dt();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (we !== null) {
    var i = we.memoizedState;
    if (o = i.destroy, r !== null && ra(r, i.deps)) {
      l.memoizedState = Dl(t, n, o, r);
      return;
    }
  }
  ce.flags |= e, l.memoizedState = Dl(1 | t, n, o, r);
}
function xc(e, t) {
  return No(8390656, 8, e, t);
}
function ia(e, t) {
  return yi(2048, 8, e, t);
}
function bd(e, t) {
  return yi(4, 2, e, t);
}
function Yd(e, t) {
  return yi(4, 4, e, t);
}
function Qd(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Xd(e, t, n) {
  return n = n != null ? n.concat([e]) : null, yi(4, 4, Qd.bind(null, t, e), n);
}
function sa() {
}
function Kd(e, t) {
  var n = dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ra(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Gd(e, t) {
  var n = dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ra(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Zd(e, t, n) {
  return rr & 21 ? (St(n, t) || (n = nd(), ce.lanes |= n, lr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, be = !0), e.memoizedState = n);
}
function vm(e, t) {
  var n = re;
  re = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ki.transition;
  Ki.transition = {};
  try {
    e(!1), t();
  } finally {
    re = n, Ki.transition = r;
  }
}
function Jd() {
  return dt().memoizedState;
}
function wm(e, t, n) {
  var r = _n(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, qd(e)) eh(t, n);
  else if (n = Id(e, t, n, r), n !== null) {
    var l = Ae();
    xt(n, e, r, l), th(n, t, r);
  }
}
function xm(e, t, n) {
  var r = _n(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (qd(e)) eh(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, s = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = s, St(s, i)) {
        var u = t.interleaved;
        u === null ? (l.next = l, Ju(t)) : (l.next = u.next, u.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Id(e, t, l, r), n !== null && (l = Ae(), xt(n, e, r, l), th(n, t, r));
  }
}
function qd(e) {
  var t = e.alternate;
  return e === ce || t !== null && t === ce;
}
function eh(e, t) {
  vl = ni = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function th(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ou(e, n);
  }
}
var ri = { readContext: ft, useCallback: Te, useContext: Te, useEffect: Te, useImperativeHandle: Te, useInsertionEffect: Te, useLayoutEffect: Te, useMemo: Te, useReducer: Te, useRef: Te, useState: Te, useDebugValue: Te, useDeferredValue: Te, useTransition: Te, useMutableSource: Te, useSyncExternalStore: Te, useId: Te, unstable_isNewReconciler: !1 }, Sm = { readContext: ft, useCallback: function(e, t) {
  return zt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ft, useEffect: xc, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, No(
    4194308,
    4,
    Qd.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return No(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return No(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = zt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = zt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = wm.bind(null, ce, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = zt();
  return e = { current: e }, t.memoizedState = e;
}, useState: wc, useDebugValue: sa, useDeferredValue: function(e) {
  return zt().memoizedState = e;
}, useTransition: function() {
  var e = wc(!1), t = e[0];
  return e = vm.bind(null, e[1]), zt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ce, l = zt();
  if (ue) {
    if (n === void 0) throw Error(N(407));
    n = n();
  } else {
    if (n = t(), Me === null) throw Error(N(349));
    rr & 30 || $d(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, xc(Bd.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Dl(9, Hd.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = zt(), t = Me.identifierPrefix;
  if (ue) {
    var n = Kt, r = Xt;
    n = (r & ~(1 << 32 - wt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = jl++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = ym++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, km = {
  readContext: ft,
  useCallback: Kd,
  useContext: ft,
  useEffect: ia,
  useImperativeHandle: Xd,
  useInsertionEffect: bd,
  useLayoutEffect: Yd,
  useMemo: Gd,
  useReducer: Gi,
  useRef: Vd,
  useState: function() {
    return Gi(Al);
  },
  useDebugValue: sa,
  useDeferredValue: function(e) {
    var t = dt();
    return Zd(t, we.memoizedState, e);
  },
  useTransition: function() {
    var e = Gi(Al)[0], t = dt().memoizedState;
    return [e, t];
  },
  useMutableSource: Dd,
  useSyncExternalStore: Od,
  useId: Jd,
  unstable_isNewReconciler: !1
}, Mm = { readContext: ft, useCallback: Kd, useContext: ft, useEffect: ia, useImperativeHandle: Xd, useInsertionEffect: bd, useLayoutEffect: Yd, useMemo: Gd, useReducer: Zi, useRef: Vd, useState: function() {
  return Zi(Al);
}, useDebugValue: sa, useDeferredValue: function(e) {
  var t = dt();
  return we === null ? t.memoizedState = e : Zd(t, we.memoizedState, e);
}, useTransition: function() {
  var e = Zi(Al)[0], t = dt().memoizedState;
  return [e, t];
}, useMutableSource: Dd, useSyncExternalStore: Od, useId: Jd, unstable_isNewReconciler: !1 };
function gt(e, t) {
  if (e && e.defaultProps) {
    t = fe({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function eu(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : fe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var vi = { isMounted: function(e) {
  return (e = e._reactInternals) ? ur(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ae(), l = _n(e), o = Jt(r, l);
  o.payload = t, n != null && (o.callback = n), t = Mn(e, o, l), t !== null && (xt(t, e, l, r), zo(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ae(), l = _n(e), o = Jt(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Mn(e, o, l), t !== null && (xt(t, e, l, r), zo(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Ae(), r = _n(e), l = Jt(n, r);
  l.tag = 2, t != null && (l.callback = t), t = Mn(e, l, r), t !== null && (xt(t, e, r, n), zo(t, e, r));
} };
function Sc(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !zl(n, r) || !zl(l, o) : !0;
}
function nh(e, t, n) {
  var r = !1, l = zn, o = t.contextType;
  return typeof o == "object" && o !== null ? o = ft(o) : (l = Qe(t) ? tr : Le.current, r = t.contextTypes, o = (r = r != null) ? $r(e, l) : zn), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = vi, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function kc(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && vi.enqueueReplaceState(t, t.state, null);
}
function tu(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, qu(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = ft(o) : (o = Qe(t) ? tr : Le.current, l.context = $r(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (eu(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && vi.enqueueReplaceState(l, l.state, null), ei(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Wr(e, t) {
  try {
    var n = "", r = t;
    do
      n += Zp(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Ji(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function nu(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Em = typeof WeakMap == "function" ? WeakMap : Map;
function rh(e, t, n) {
  n = Jt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    oi || (oi = !0, du = r), nu(e, t);
  }, n;
}
function lh(e, t, n) {
  n = Jt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      nu(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    nu(e, t), typeof r != "function" && (En === null ? En = /* @__PURE__ */ new Set([this]) : En.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Mc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Em();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Om.bind(null, e, t, n), t.then(e, e));
}
function Ec(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function _c(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Jt(-1, 1), t.tag = 2, Mn(n, t, 1))), n.lanes |= 1), e);
}
var _m = rn.ReactCurrentOwner, be = !1;
function Ie(e, t, n, r) {
  t.child = e === null ? Fd(t, null, n, r) : Br(t, e.child, n, r);
}
function Cc(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return Ar(t, l), r = la(e, t, n, r, o, l), n = oa(), e !== null && !be ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, nn(e, t, l)) : (ue && n && Yu(t), t.flags |= 1, Ie(e, t, r, l), t.child);
}
function Rc(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !ma(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, oh(e, t, o, r, l)) : (e = jo(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : zl, n(i, r) && e.ref === t.ref) return nn(e, t, l);
  }
  return t.flags |= 1, e = Cn(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function oh(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (zl(o, r) && e.ref === t.ref) if (be = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (be = !0);
    else return t.lanes = e.lanes, nn(e, t, l);
  }
  return ru(e, t, n, r, l);
}
function ih(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, le(Nr, Je), Je |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, le(Nr, Je), Je |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, le(Nr, Je), Je |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, le(Nr, Je), Je |= r;
  return Ie(e, t, l, n), t.child;
}
function sh(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function ru(e, t, n, r, l) {
  var o = Qe(n) ? tr : Le.current;
  return o = $r(t, o), Ar(t, l), n = la(e, t, n, r, o, l), r = oa(), e !== null && !be ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, nn(e, t, l)) : (ue && r && Yu(t), t.flags |= 1, Ie(e, t, n, l), t.child);
}
function Tc(e, t, n, r, l) {
  if (Qe(n)) {
    var o = !0;
    Ko(t);
  } else o = !1;
  if (Ar(t, l), t.stateNode === null) Lo(e, t), nh(t, n, r), tu(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = ft(c) : (c = Qe(n) ? tr : Le.current, c = $r(t, c));
    var h = n.getDerivedStateFromProps, g = typeof h == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== c) && kc(t, i, r, c), dn = !1;
    var m = t.memoizedState;
    i.state = m, ei(t, r, i, l), u = t.memoizedState, s !== r || m !== u || Ye.current || dn ? (typeof h == "function" && (eu(t, n, h, r), u = t.memoizedState), (s = dn || Sc(t, n, s, r, m, u, c)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = c, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, jd(e, t), s = t.memoizedProps, c = t.type === t.elementType ? s : gt(t.type, s), i.props = c, g = t.pendingProps, m = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = ft(u) : (u = Qe(n) ? tr : Le.current, u = $r(t, u));
    var y = n.getDerivedStateFromProps;
    (h = typeof y == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || m !== u) && kc(t, i, r, u), dn = !1, m = t.memoizedState, i.state = m, ei(t, r, i, l);
    var k = t.memoizedState;
    s !== g || m !== k || Ye.current || dn ? (typeof y == "function" && (eu(t, n, y, r), k = t.memoizedState), (c = dn || Sc(t, n, c, r, m, k, u) || !1) ? (h || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, k, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, k, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = k), i.props = r, i.state = k, i.context = u, r = c) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return lu(e, t, n, r, o, l);
}
function lu(e, t, n, r, l, o) {
  sh(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && hc(t, n, !1), nn(e, t, o);
  r = t.stateNode, _m.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Br(t, e.child, null, o), t.child = Br(t, null, s, o)) : Ie(e, t, s, o), t.memoizedState = r.state, l && hc(t, n, !0), t.child;
}
function uh(e) {
  var t = e.stateNode;
  t.pendingContext ? dc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && dc(e, t.context, !1), ea(e, t.containerInfo);
}
function zc(e, t, n, r, l) {
  return Hr(), Xu(l), t.flags |= 256, Ie(e, t, n, r), t.child;
}
var ou = { dehydrated: null, treeContext: null, retryLane: 0 };
function iu(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function ah(e, t, n) {
  var r = t.pendingProps, l = ae.current, o = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), le(ae, l & 1), e === null)
    return Js(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Si(i, r, 0, null), e = er(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = iu(n), t.memoizedState = ou, e) : ua(t, i));
  if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null)) return Cm(e, t, i, r, s, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = Cn(l, u), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = Cn(s, o) : (o = er(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? iu(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = ou, r;
  }
  return o = e.child, e = o.sibling, r = Cn(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function ua(e, t) {
  return t = Si({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ao(e, t, n, r) {
  return r !== null && Xu(r), Br(t, e.child, null, n), e = ua(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Cm(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Ji(Error(N(422))), ao(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Si({ mode: "visible", children: r.children }, l, 0, null), o = er(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Br(t, e.child, null, i), t.child.memoizedState = iu(i), t.memoizedState = ou, o);
  if (!(t.mode & 1)) return ao(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var s = r.dgst;
    return r = s, o = Error(N(419)), r = Ji(o, r, void 0), ao(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, be || s) {
    if (r = Me, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, tn(e, l), xt(r, e, l, -1));
    }
    return pa(), r = Ji(Error(N(421))), ao(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = $m.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, qe = kn(l.nextSibling), tt = t, ue = !0, vt = null, e !== null && (st[ut++] = Xt, st[ut++] = Kt, st[ut++] = nr, Xt = e.id, Kt = e.overflow, nr = t), t = ua(t, r.children), t.flags |= 4096, t);
}
function Pc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), qs(e.return, t, n);
}
function qi(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function ch(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (Ie(e, t, r.children, n), r = ae.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Pc(e, n, t);
      else if (e.tag === 19) Pc(e, n, t);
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
  if (le(ae, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ti(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), qi(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && ti(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      qi(t, !0, n, null, o);
      break;
    case "together":
      qi(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Lo(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function nn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), lr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(N(153));
  if (t.child !== null) {
    for (e = t.child, n = Cn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Cn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Rm(e, t, n) {
  switch (t.tag) {
    case 3:
      uh(t), Hr();
      break;
    case 5:
      Ad(t);
      break;
    case 1:
      Qe(t.type) && Ko(t);
      break;
    case 4:
      ea(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      le(Jo, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (le(ae, ae.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? ah(e, t, n) : (le(ae, ae.current & 1), e = nn(e, t, n), e !== null ? e.sibling : null);
      le(ae, ae.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return ch(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), le(ae, ae.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, ih(e, t, n);
  }
  return nn(e, t, n);
}
var fh, su, dh, hh;
fh = function(e, t) {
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
su = function() {
};
dh = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Zn(jt.current);
    var o = null;
    switch (n) {
      case "input":
        l = zs(e, l), r = zs(e, r), o = [];
        break;
      case "select":
        l = fe({}, l, { value: void 0 }), r = fe({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = Ls(e, l), r = Ls(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Qo);
    }
    Is(n, r);
    var i;
    n = null;
    for (c in l) if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null) if (c === "style") {
      var s = l[c];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (kl.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (s = l != null ? l[c] : void 0, r.hasOwnProperty(c) && u !== s && (u != null || s != null)) if (c === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = u;
      else c === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (o = o || []).push(c, u)) : c === "children" ? typeof u != "string" && typeof u != "number" || (o = o || []).push(c, "" + u) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (kl.hasOwnProperty(c) ? (u != null && c === "onScroll" && oe("scroll", e), o || s === u || (o = [])) : (o = o || []).push(c, u));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
hh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function il(e, t) {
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
function ze(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Tm(e, t, n) {
  var r = t.pendingProps;
  switch (Qu(t), t.tag) {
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
      return ze(t), null;
    case 1:
      return Qe(t.type) && Xo(), ze(t), null;
    case 3:
      return r = t.stateNode, Ur(), ie(Ye), ie(Le), na(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (so(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, vt !== null && (mu(vt), vt = null))), su(e, t), ze(t), null;
    case 5:
      ta(t);
      var l = Zn(Il.current);
      if (n = t.type, e !== null && t.stateNode != null) dh(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(N(166));
          return ze(t), null;
        }
        if (e = Zn(jt.current), so(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[Pt] = t, r[Ll] = o, e = (t.mode & 1) !== 0, n) {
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
              for (l = 0; l < dl.length; l++) oe(dl[l], r);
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
              $a(r, o), oe("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, oe("invalid", r);
              break;
            case "textarea":
              Ba(r, o), oe("invalid", r);
          }
          Is(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var s = o[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && io(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && io(
              r.textContent,
              s,
              e
            ), l = ["children", "" + s]) : kl.hasOwnProperty(i) && s != null && i === "onScroll" && oe("scroll", r);
          }
          switch (n) {
            case "input":
              Jl(r), Ha(r, o, !0);
              break;
            case "textarea":
              Jl(r), Ua(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Qo);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Bf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Pt] = t, e[Ll] = r, fh(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = js(n, r), n) {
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
                for (l = 0; l < dl.length; l++) oe(dl[l], e);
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
                $a(e, r), l = zs(e, r), oe("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = fe({}, r, { value: void 0 }), oe("invalid", e);
                break;
              case "textarea":
                Ba(e, r), l = Ls(e, r), oe("invalid", e);
                break;
              default:
                l = r;
            }
            Is(n, l), s = l;
            for (o in s) if (s.hasOwnProperty(o)) {
              var u = s[o];
              o === "style" ? Vf(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && Uf(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && Ml(e, u) : typeof u == "number" && Ml(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (kl.hasOwnProperty(o) ? u != null && o === "onScroll" && oe("scroll", e) : u != null && Lu(e, o, u, i));
            }
            switch (n) {
              case "input":
                Jl(e), Ha(e, r, !1);
                break;
              case "textarea":
                Jl(e), Ua(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Tn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Lr(e, !!r.multiple, o, !1) : r.defaultValue != null && Lr(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Qo);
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
      return ze(t), null;
    case 6:
      if (e && t.stateNode != null) hh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(N(166));
        if (n = Zn(Il.current), Zn(jt.current), so(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Pt] = t, (o = r.nodeValue !== n) && (e = tt, e !== null)) switch (e.tag) {
            case 3:
              io(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && io(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Pt] = t, t.stateNode = r;
      }
      return ze(t), null;
    case 13:
      if (ie(ae), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (ue && qe !== null && t.mode & 1 && !(t.flags & 128)) Nd(), Hr(), t.flags |= 98560, o = !1;
        else if (o = so(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(N(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(N(317));
            o[Pt] = t;
          } else Hr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ze(t), o = !1;
        } else vt !== null && (mu(vt), vt = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ae.current & 1 ? xe === 0 && (xe = 3) : pa())), t.updateQueue !== null && (t.flags |= 4), ze(t), null);
    case 4:
      return Ur(), su(e, t), e === null && Pl(t.stateNode.containerInfo), ze(t), null;
    case 10:
      return Zu(t.type._context), ze(t), null;
    case 17:
      return Qe(t.type) && Xo(), ze(t), null;
    case 19:
      if (ie(ae), o = t.memoizedState, o === null) return ze(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) il(o, !1);
      else {
        if (xe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = ti(e), i !== null) {
            for (t.flags |= 128, il(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return le(ae, ae.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && me() > Vr && (t.flags |= 128, r = !0, il(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = ti(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), il(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !ue) return ze(t), null;
        } else 2 * me() - o.renderingStartTime > Vr && n !== 1073741824 && (t.flags |= 128, r = !0, il(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = me(), t.sibling = null, n = ae.current, le(ae, r ? n & 1 | 2 : n & 1), t) : (ze(t), null);
    case 22:
    case 23:
      return ha(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Je & 1073741824 && (ze(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ze(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(N(156, t.tag));
}
function zm(e, t) {
  switch (Qu(t), t.tag) {
    case 1:
      return Qe(t.type) && Xo(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Ur(), ie(Ye), ie(Le), na(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return ta(t), null;
    case 13:
      if (ie(ae), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(N(340));
        Hr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return ie(ae), null;
    case 4:
      return Ur(), null;
    case 10:
      return Zu(t.type._context), null;
    case 22:
    case 23:
      return ha(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var co = !1, Pe = !1, Pm = typeof WeakSet == "function" ? WeakSet : Set, B = null;
function Pr(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    he(e, t, r);
  }
  else n.current = null;
}
function uu(e, t, n) {
  try {
    n();
  } catch (r) {
    he(e, t, r);
  }
}
var Nc = !1;
function Nm(e, t) {
  if (bs = Vo, e = vd(), bu(e)) {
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
  for (Ys = { focusedElem: e, selectionRange: n }, Vo = !1, B = t; B !== null; ) if (t = B, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, B = e;
  else for (; B !== null; ) {
    t = B;
    try {
      var k = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (k !== null) {
            var p = k.memoizedProps, x = k.memoizedState, a = t.stateNode, d = a.getSnapshotBeforeUpdate(t.elementType === t.type ? p : gt(t.type, p), x);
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
      e.return = t.return, B = e;
      break;
    }
    B = t.return;
  }
  return k = Nc, Nc = !1, k;
}
function wl(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && uu(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function wi(e, t) {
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
function au(e) {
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
function ph(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, ph(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Pt], delete t[Ll], delete t[Ks], delete t[hm], delete t[pm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function mh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Lc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || mh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function cu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Qo));
  else if (r !== 4 && (e = e.child, e !== null)) for (cu(e, t, n), e = e.sibling; e !== null; ) cu(e, t, n), e = e.sibling;
}
function fu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (fu(e, t, n), e = e.sibling; e !== null; ) fu(e, t, n), e = e.sibling;
}
var _e = null, yt = !1;
function cn(e, t, n) {
  for (n = n.child; n !== null; ) gh(e, t, n), n = n.sibling;
}
function gh(e, t, n) {
  if (It && typeof It.onCommitFiberUnmount == "function") try {
    It.onCommitFiberUnmount(fi, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Pe || Pr(n, t);
    case 6:
      var r = _e, l = yt;
      _e = null, cn(e, t, n), _e = r, yt = l, _e !== null && (yt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _e.removeChild(n.stateNode));
      break;
    case 18:
      _e !== null && (yt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? Yi(e.parentNode, n) : e.nodeType === 1 && Yi(e, n), Rl(e)) : Yi(_e, n.stateNode));
      break;
    case 4:
      r = _e, l = yt, _e = n.stateNode.containerInfo, yt = !0, cn(e, t, n), _e = r, yt = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Pe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && uu(n, t, i), l = l.next;
        } while (l !== r);
      }
      cn(e, t, n);
      break;
    case 1:
      if (!Pe && (Pr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        he(n, t, s);
      }
      cn(e, t, n);
      break;
    case 21:
      cn(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Pe = (r = Pe) || n.memoizedState !== null, cn(e, t, n), Pe = r) : cn(e, t, n);
      break;
    default:
      cn(e, t, n);
  }
}
function Fc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Pm()), t.forEach(function(r) {
      var l = Hm.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function mt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            _e = s.stateNode, yt = !1;
            break e;
          case 3:
            _e = s.stateNode.containerInfo, yt = !0;
            break e;
          case 4:
            _e = s.stateNode.containerInfo, yt = !0;
            break e;
        }
        s = s.return;
      }
      if (_e === null) throw Error(N(160));
      gh(o, i, l), _e = null, yt = !1;
      var u = l.alternate;
      u !== null && (u.return = null), l.return = null;
    } catch (c) {
      he(l, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) yh(t, e), t = t.sibling;
}
function yh(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (mt(t, e), Tt(e), r & 4) {
        try {
          wl(3, e, e.return), wi(3, e);
        } catch (p) {
          he(e, e.return, p);
        }
        try {
          wl(5, e, e.return);
        } catch (p) {
          he(e, e.return, p);
        }
      }
      break;
    case 1:
      mt(t, e), Tt(e), r & 512 && n !== null && Pr(n, n.return);
      break;
    case 5:
      if (mt(t, e), Tt(e), r & 512 && n !== null && Pr(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          Ml(l, "");
        } catch (p) {
          he(e, e.return, p);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && o.type === "radio" && o.name != null && $f(l, o), js(s, i);
          var c = js(s, o);
          for (i = 0; i < u.length; i += 2) {
            var h = u[i], g = u[i + 1];
            h === "style" ? Vf(l, g) : h === "dangerouslySetInnerHTML" ? Uf(l, g) : h === "children" ? Ml(l, g) : Lu(l, h, g, c);
          }
          switch (s) {
            case "input":
              Ps(l, o);
              break;
            case "textarea":
              Hf(l, o);
              break;
            case "select":
              var m = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var y = o.value;
              y != null ? Lr(l, !!o.multiple, y, !1) : m !== !!o.multiple && (o.defaultValue != null ? Lr(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Lr(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[Ll] = o;
        } catch (p) {
          he(e, e.return, p);
        }
      }
      break;
    case 6:
      if (mt(t, e), Tt(e), r & 4) {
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
      if (mt(t, e), Tt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Rl(t.containerInfo);
      } catch (p) {
        he(e, e.return, p);
      }
      break;
    case 4:
      mt(t, e), Tt(e);
      break;
    case 13:
      mt(t, e), Tt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (fa = me())), r & 4 && Fc(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (Pe = (c = Pe) || h, mt(t, e), Pe = c) : mt(t, e), Tt(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !h && e.mode & 1) for (B = e, h = e.child; h !== null; ) {
          for (g = B = h; B !== null; ) {
            switch (m = B, y = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                wl(4, m, m.return);
                break;
              case 1:
                Pr(m, m.return);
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
                Pr(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  jc(g);
                  continue;
                }
            }
            y !== null ? (y.return = m, B = y) : jc(g);
          }
          h = h.sibling;
        }
        e: for (h = null, g = e; ; ) {
          if (g.tag === 5) {
            if (h === null) {
              h = g;
              try {
                l = g.stateNode, c ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = Wf("display", i));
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
      mt(t, e), Tt(e), r & 4 && Fc(e);
      break;
    case 21:
      break;
    default:
      mt(
        t,
        e
      ), Tt(e);
  }
}
function Tt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (mh(n)) {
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
          r.flags & 32 && (Ml(l, ""), r.flags &= -33);
          var o = Lc(e);
          fu(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = Lc(e);
          cu(e, s, i);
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
function Lm(e, t, n) {
  B = e, vh(e);
}
function vh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; B !== null; ) {
    var l = B, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || co;
      if (!i) {
        var s = l.alternate, u = s !== null && s.memoizedState !== null || Pe;
        s = co;
        var c = Pe;
        if (co = i, (Pe = u) && !c) for (B = l; B !== null; ) i = B, u = i.child, i.tag === 22 && i.memoizedState !== null ? Ac(l) : u !== null ? (u.return = i, B = u) : Ac(l);
        for (; o !== null; ) B = o, vh(o), o = o.sibling;
        B = l, co = s, Pe = c;
      }
      Ic(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, B = o) : Ic(e);
  }
}
function Ic(e) {
  for (; B !== null; ) {
    var t = B;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Pe || wi(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Pe) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : gt(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && vc(t, o, r);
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
              vc(t, i, n);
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
                  g !== null && Rl(g);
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
        Pe || t.flags & 512 && au(t);
      } catch (m) {
        he(t, t.return, m);
      }
    }
    if (t === e) {
      B = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, B = n;
      break;
    }
    B = t.return;
  }
}
function jc(e) {
  for (; B !== null; ) {
    var t = B;
    if (t === e) {
      B = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, B = n;
      break;
    }
    B = t.return;
  }
}
function Ac(e) {
  for (; B !== null; ) {
    var t = B;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            wi(4, t);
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
            au(t);
          } catch (u) {
            he(t, o, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            au(t);
          } catch (u) {
            he(t, i, u);
          }
      }
    } catch (u) {
      he(t, t.return, u);
    }
    if (t === e) {
      B = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, B = s;
      break;
    }
    B = t.return;
  }
}
var Fm = Math.ceil, li = rn.ReactCurrentDispatcher, aa = rn.ReactCurrentOwner, ct = rn.ReactCurrentBatchConfig, ne = 0, Me = null, ve = null, Ce = 0, Je = 0, Nr = Nn(0), xe = 0, Ol = null, lr = 0, xi = 0, ca = 0, xl = null, Ve = null, fa = 0, Vr = 1 / 0, Vt = null, oi = !1, du = null, En = null, fo = !1, vn = null, ii = 0, Sl = 0, hu = null, Fo = -1, Io = 0;
function Ae() {
  return ne & 6 ? me() : Fo !== -1 ? Fo : Fo = me();
}
function _n(e) {
  return e.mode & 1 ? ne & 2 && Ce !== 0 ? Ce & -Ce : gm.transition !== null ? (Io === 0 && (Io = nd()), Io) : (e = re, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ad(e.type)), e) : 1;
}
function xt(e, t, n, r) {
  if (50 < Sl) throw Sl = 0, hu = null, Error(N(185));
  Ul(e, n, r), (!(ne & 2) || e !== Me) && (e === Me && (!(ne & 2) && (xi |= n), xe === 4 && mn(e, Ce)), Xe(e, r), n === 1 && ne === 0 && !(t.mode & 1) && (Vr = me() + 500, gi && Ln()));
}
function Xe(e, t) {
  var n = e.callbackNode;
  g0(e, t);
  var r = Wo(e, e === Me ? Ce : 0);
  if (r === 0) n !== null && ba(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && ba(n), t === 1) e.tag === 0 ? mm(Dc.bind(null, e)) : Td(Dc.bind(null, e)), fm(function() {
      !(ne & 6) && Ln();
    }), n = null;
    else {
      switch (rd(r)) {
        case 1:
          n = Du;
          break;
        case 4:
          n = ed;
          break;
        case 16:
          n = Uo;
          break;
        case 536870912:
          n = td;
          break;
        default:
          n = Uo;
      }
      n = Ch(n, wh.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function wh(e, t) {
  if (Fo = -1, Io = 0, ne & 6) throw Error(N(327));
  var n = e.callbackNode;
  if (Dr() && e.callbackNode !== n) return null;
  var r = Wo(e, e === Me ? Ce : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = si(e, r);
  else {
    t = r;
    var l = ne;
    ne |= 2;
    var o = Sh();
    (Me !== e || Ce !== t) && (Vt = null, Vr = me() + 500, qn(e, t));
    do
      try {
        Am();
        break;
      } catch (s) {
        xh(e, s);
      }
    while (!0);
    Gu(), li.current = o, ne = l, ve !== null ? t = 0 : (Me = null, Ce = 0, t = xe);
  }
  if (t !== 0) {
    if (t === 2 && (l = Hs(e), l !== 0 && (r = l, t = pu(e, l))), t === 1) throw n = Ol, qn(e, 0), mn(e, r), Xe(e, me()), n;
    if (t === 6) mn(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Im(l) && (t = si(e, r), t === 2 && (o = Hs(e), o !== 0 && (r = o, t = pu(e, o))), t === 1)) throw n = Ol, qn(e, 0), mn(e, r), Xe(e, me()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(N(345));
        case 2:
          Vn(e, Ve, Vt);
          break;
        case 3:
          if (mn(e, r), (r & 130023424) === r && (t = fa + 500 - me(), 10 < t)) {
            if (Wo(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              Ae(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Xs(Vn.bind(null, e, Ve, Vt), t);
            break;
          }
          Vn(e, Ve, Vt);
          break;
        case 4:
          if (mn(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - wt(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = me() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Fm(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Xs(Vn.bind(null, e, Ve, Vt), r);
            break;
          }
          Vn(e, Ve, Vt);
          break;
        case 5:
          Vn(e, Ve, Vt);
          break;
        default:
          throw Error(N(329));
      }
    }
  }
  return Xe(e, me()), e.callbackNode === n ? wh.bind(null, e) : null;
}
function pu(e, t) {
  var n = xl;
  return e.current.memoizedState.isDehydrated && (qn(e, t).flags |= 256), e = si(e, t), e !== 2 && (t = Ve, Ve = n, t !== null && mu(t)), e;
}
function mu(e) {
  Ve === null ? Ve = e : Ve.push.apply(Ve, e);
}
function Im(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!St(o(), l)) return !1;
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
function mn(e, t) {
  for (t &= ~ca, t &= ~xi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - wt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Dc(e) {
  if (ne & 6) throw Error(N(327));
  Dr();
  var t = Wo(e, 0);
  if (!(t & 1)) return Xe(e, me()), null;
  var n = si(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Hs(e);
    r !== 0 && (t = r, n = pu(e, r));
  }
  if (n === 1) throw n = Ol, qn(e, 0), mn(e, t), Xe(e, me()), n;
  if (n === 6) throw Error(N(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Vn(e, Ve, Vt), Xe(e, me()), null;
}
function da(e, t) {
  var n = ne;
  ne |= 1;
  try {
    return e(t);
  } finally {
    ne = n, ne === 0 && (Vr = me() + 500, gi && Ln());
  }
}
function or(e) {
  vn !== null && vn.tag === 0 && !(ne & 6) && Dr();
  var t = ne;
  ne |= 1;
  var n = ct.transition, r = re;
  try {
    if (ct.transition = null, re = 1, e) return e();
  } finally {
    re = r, ct.transition = n, ne = t, !(ne & 6) && Ln();
  }
}
function ha() {
  Je = Nr.current, ie(Nr);
}
function qn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, cm(n)), ve !== null) for (n = ve.return; n !== null; ) {
    var r = n;
    switch (Qu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Xo();
        break;
      case 3:
        Ur(), ie(Ye), ie(Le), na();
        break;
      case 5:
        ta(r);
        break;
      case 4:
        Ur();
        break;
      case 13:
        ie(ae);
        break;
      case 19:
        ie(ae);
        break;
      case 10:
        Zu(r.type._context);
        break;
      case 22:
      case 23:
        ha();
    }
    n = n.return;
  }
  if (Me = e, ve = e = Cn(e.current, null), Ce = Je = t, xe = 0, Ol = null, ca = xi = lr = 0, Ve = xl = null, Gn !== null) {
    for (t = 0; t < Gn.length; t++) if (n = Gn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    Gn = null;
  }
  return e;
}
function xh(e, t) {
  do {
    var n = ve;
    try {
      if (Gu(), Po.current = ri, ni) {
        for (var r = ce.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        ni = !1;
      }
      if (rr = 0, ke = we = ce = null, vl = !1, jl = 0, aa.current = null, n === null || n.return === null) {
        xe = 1, Ol = t, ve = null;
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
          var y = Ec(i);
          if (y !== null) {
            y.flags &= -257, _c(y, i, s, o, t), y.mode & 1 && Mc(o, c, t), t = y, u = c;
            var k = t.updateQueue;
            if (k === null) {
              var p = /* @__PURE__ */ new Set();
              p.add(u), t.updateQueue = p;
            } else k.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              Mc(o, c, t), pa();
              break e;
            }
            u = Error(N(426));
          }
        } else if (ue && s.mode & 1) {
          var x = Ec(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), _c(x, i, s, o, t), Xu(Wr(u, s));
            break e;
          }
        }
        o = u = Wr(u, s), xe !== 4 && (xe = 2), xl === null ? xl = [o] : xl.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var a = rh(o, u, t);
              yc(o, a);
              break e;
            case 1:
              s = u;
              var d = o.type, f = o.stateNode;
              if (!(o.flags & 128) && (typeof d.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (En === null || !En.has(f)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var S = lh(o, s, t);
                yc(o, S);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Mh(n);
    } catch (v) {
      t = v, ve === n && n !== null && (ve = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Sh() {
  var e = li.current;
  return li.current = ri, e === null ? ri : e;
}
function pa() {
  (xe === 0 || xe === 3 || xe === 2) && (xe = 4), Me === null || !(lr & 268435455) && !(xi & 268435455) || mn(Me, Ce);
}
function si(e, t) {
  var n = ne;
  ne |= 2;
  var r = Sh();
  (Me !== e || Ce !== t) && (Vt = null, qn(e, t));
  do
    try {
      jm();
      break;
    } catch (l) {
      xh(e, l);
    }
  while (!0);
  if (Gu(), ne = n, li.current = r, ve !== null) throw Error(N(261));
  return Me = null, Ce = 0, xe;
}
function jm() {
  for (; ve !== null; ) kh(ve);
}
function Am() {
  for (; ve !== null && !s0(); ) kh(ve);
}
function kh(e) {
  var t = _h(e.alternate, e, Je);
  e.memoizedProps = e.pendingProps, t === null ? Mh(e) : ve = t, aa.current = null;
}
function Mh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = zm(n, t), n !== null) {
        n.flags &= 32767, ve = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        xe = 6, ve = null;
        return;
      }
    } else if (n = Tm(n, t, Je), n !== null) {
      ve = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ve = t;
      return;
    }
    ve = t = e;
  } while (t !== null);
  xe === 0 && (xe = 5);
}
function Vn(e, t, n) {
  var r = re, l = ct.transition;
  try {
    ct.transition = null, re = 1, Dm(e, t, n, r);
  } finally {
    ct.transition = l, re = r;
  }
  return null;
}
function Dm(e, t, n, r) {
  do
    Dr();
  while (vn !== null);
  if (ne & 6) throw Error(N(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(N(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (y0(e, o), e === Me && (ve = Me = null, Ce = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || fo || (fo = !0, Ch(Uo, function() {
    return Dr(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = ct.transition, ct.transition = null;
    var i = re;
    re = 1;
    var s = ne;
    ne |= 4, aa.current = null, Nm(e, n), yh(n, e), rm(Ys), Vo = !!bs, Ys = bs = null, e.current = n, Lm(n), u0(), ne = s, re = i, ct.transition = o;
  } else e.current = n;
  if (fo && (fo = !1, vn = e, ii = l), o = e.pendingLanes, o === 0 && (En = null), f0(n.stateNode), Xe(e, me()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (oi) throw oi = !1, e = du, du = null, e;
  return ii & 1 && e.tag !== 0 && Dr(), o = e.pendingLanes, o & 1 ? e === hu ? Sl++ : (Sl = 0, hu = e) : Sl = 0, Ln(), null;
}
function Dr() {
  if (vn !== null) {
    var e = rd(ii), t = ct.transition, n = re;
    try {
      if (ct.transition = null, re = 16 > e ? 16 : e, vn === null) var r = !1;
      else {
        if (e = vn, vn = null, ii = 0, ne & 6) throw Error(N(331));
        var l = ne;
        for (ne |= 4, B = e.current; B !== null; ) {
          var o = B, i = o.child;
          if (B.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var c = s[u];
                for (B = c; B !== null; ) {
                  var h = B;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      wl(8, h, o);
                  }
                  var g = h.child;
                  if (g !== null) g.return = h, B = g;
                  else for (; B !== null; ) {
                    h = B;
                    var m = h.sibling, y = h.return;
                    if (ph(h), h === c) {
                      B = null;
                      break;
                    }
                    if (m !== null) {
                      m.return = y, B = m;
                      break;
                    }
                    B = y;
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
              B = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, B = i;
          else e: for (; B !== null; ) {
            if (o = B, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                wl(9, o, o.return);
            }
            var a = o.sibling;
            if (a !== null) {
              a.return = o.return, B = a;
              break e;
            }
            B = o.return;
          }
        }
        var d = e.current;
        for (B = d; B !== null; ) {
          i = B;
          var f = i.child;
          if (i.subtreeFlags & 2064 && f !== null) f.return = i, B = f;
          else e: for (i = d; B !== null; ) {
            if (s = B, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  wi(9, s);
              }
            } catch (v) {
              he(s, s.return, v);
            }
            if (s === i) {
              B = null;
              break e;
            }
            var S = s.sibling;
            if (S !== null) {
              S.return = s.return, B = S;
              break e;
            }
            B = s.return;
          }
        }
        if (ne = l, Ln(), It && typeof It.onPostCommitFiberRoot == "function") try {
          It.onPostCommitFiberRoot(fi, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      re = n, ct.transition = t;
    }
  }
  return !1;
}
function Oc(e, t, n) {
  t = Wr(n, t), t = rh(e, t, 1), e = Mn(e, t, 1), t = Ae(), e !== null && (Ul(e, 1, t), Xe(e, t));
}
function he(e, t, n) {
  if (e.tag === 3) Oc(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Oc(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (En === null || !En.has(r))) {
        e = Wr(n, e), e = lh(t, e, 1), t = Mn(t, e, 1), e = Ae(), t !== null && (Ul(t, 1, e), Xe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Om(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Ae(), e.pingedLanes |= e.suspendedLanes & n, Me === e && (Ce & n) === n && (xe === 4 || xe === 3 && (Ce & 130023424) === Ce && 500 > me() - fa ? qn(e, 0) : ca |= n), Xe(e, t);
}
function Eh(e, t) {
  t === 0 && (e.mode & 1 ? (t = to, to <<= 1, !(to & 130023424) && (to = 4194304)) : t = 1);
  var n = Ae();
  e = tn(e, t), e !== null && (Ul(e, t, n), Xe(e, n));
}
function $m(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Eh(e, n);
}
function Hm(e, t) {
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
  r !== null && r.delete(t), Eh(e, n);
}
var _h;
_h = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ye.current) be = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return be = !1, Rm(e, t, n);
    be = !!(e.flags & 131072);
  }
  else be = !1, ue && t.flags & 1048576 && zd(t, Zo, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Lo(e, t), e = t.pendingProps;
      var l = $r(t, Le.current);
      Ar(t, n), l = la(null, t, r, e, l, n);
      var o = oa();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Qe(r) ? (o = !0, Ko(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, qu(t), l.updater = vi, t.stateNode = l, l._reactInternals = t, tu(t, r, e, n), t = lu(null, t, r, !0, o, n)) : (t.tag = 0, ue && o && Yu(t), Ie(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Lo(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Um(r), e = gt(r, e), l) {
          case 0:
            t = ru(null, t, r, e, n);
            break e;
          case 1:
            t = Tc(null, t, r, e, n);
            break e;
          case 11:
            t = Cc(null, t, r, e, n);
            break e;
          case 14:
            t = Rc(null, t, r, gt(r.type, e), n);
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
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), ru(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), Tc(e, t, r, l, n);
    case 3:
      e: {
        if (uh(t), e === null) throw Error(N(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, jd(e, t), ei(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Wr(Error(N(423)), t), t = zc(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Wr(Error(N(424)), t), t = zc(e, t, r, n, l);
          break e;
        } else for (qe = kn(t.stateNode.containerInfo.firstChild), tt = t, ue = !0, vt = null, n = Fd(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Hr(), r === l) {
            t = nn(e, t, n);
            break e;
          }
          Ie(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Ad(t), e === null && Js(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Qs(r, l) ? i = null : o !== null && Qs(r, o) && (t.flags |= 32), sh(e, t), Ie(e, t, i, n), t.child;
    case 6:
      return e === null && Js(t), null;
    case 13:
      return ah(e, t, n);
    case 4:
      return ea(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Br(t, null, r, n) : Ie(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), Cc(e, t, r, l, n);
    case 7:
      return Ie(e, t, t.pendingProps, n), t.child;
    case 8:
      return Ie(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Ie(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, le(Jo, r._currentValue), r._currentValue = i, o !== null) if (St(o.value, i)) {
          if (o.children === l.children && !Ye.current) {
            t = nn(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var s = o.dependencies;
          if (s !== null) {
            i = o.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (o.tag === 1) {
                  u = Jt(-1, n & -n), u.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var h = c.pending;
                    h === null ? u.next = u : (u.next = h.next, h.next = u), c.pending = u;
                  }
                }
                o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), qs(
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
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), qs(i, n, t), i = o.sibling;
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
        Ie(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, Ar(t, n), l = ft(l), r = r(l), t.flags |= 1, Ie(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = gt(r, t.pendingProps), l = gt(r.type, l), Rc(e, t, r, l, n);
    case 15:
      return oh(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), Lo(e, t), t.tag = 1, Qe(r) ? (e = !0, Ko(t)) : e = !1, Ar(t, n), nh(t, r, l), tu(t, r, l, n), lu(null, t, r, !0, e, n);
    case 19:
      return ch(e, t, n);
    case 22:
      return ih(e, t, n);
  }
  throw Error(N(156, t.tag));
};
function Ch(e, t) {
  return qf(e, t);
}
function Bm(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function at(e, t, n, r) {
  return new Bm(e, t, n, r);
}
function ma(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Um(e) {
  if (typeof e == "function") return ma(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Iu) return 11;
    if (e === ju) return 14;
  }
  return 2;
}
function Cn(e, t) {
  var n = e.alternate;
  return n === null ? (n = at(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function jo(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") ma(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case Sr:
      return er(n.children, l, o, t);
    case Fu:
      i = 8, l |= 8;
      break;
    case _s:
      return e = at(12, n, t, l | 2), e.elementType = _s, e.lanes = o, e;
    case Cs:
      return e = at(13, n, t, l), e.elementType = Cs, e.lanes = o, e;
    case Rs:
      return e = at(19, n, t, l), e.elementType = Rs, e.lanes = o, e;
    case Af:
      return Si(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case If:
          i = 10;
          break e;
        case jf:
          i = 9;
          break e;
        case Iu:
          i = 11;
          break e;
        case ju:
          i = 14;
          break e;
        case fn:
          i = 16, r = null;
          break e;
      }
      throw Error(N(130, e == null ? e : typeof e, ""));
  }
  return t = at(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function er(e, t, n, r) {
  return e = at(7, e, r, t), e.lanes = n, e;
}
function Si(e, t, n, r) {
  return e = at(22, e, r, t), e.elementType = Af, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function es(e, t, n) {
  return e = at(6, e, null, t), e.lanes = n, e;
}
function ts(e, t, n) {
  return t = at(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Wm(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = ji(0), this.expirationTimes = ji(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ji(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function ga(e, t, n, r, l, o, i, s, u) {
  return e = new Wm(e, t, n, s, u), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = at(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, qu(o), e;
}
function Vm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: xr, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Rh(e) {
  if (!e) return zn;
  e = e._reactInternals;
  e: {
    if (ur(e) !== e || e.tag !== 1) throw Error(N(170));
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
    throw Error(N(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Qe(n)) return Rd(e, n, t);
  }
  return t;
}
function Th(e, t, n, r, l, o, i, s, u) {
  return e = ga(n, r, !0, e, l, o, i, s, u), e.context = Rh(null), n = e.current, r = Ae(), l = _n(n), o = Jt(r, l), o.callback = t ?? null, Mn(n, o, l), e.current.lanes = l, Ul(e, l, r), Xe(e, r), e;
}
function ki(e, t, n, r) {
  var l = t.current, o = Ae(), i = _n(l);
  return n = Rh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Jt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Mn(l, t, i), e !== null && (xt(e, l, i, o), zo(e, l, i)), i;
}
function ui(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function $c(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ya(e, t) {
  $c(e, t), (e = e.alternate) && $c(e, t);
}
function bm() {
  return null;
}
var zh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function va(e) {
  this._internalRoot = e;
}
Mi.prototype.render = va.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(N(409));
  ki(e, t, null, null);
};
Mi.prototype.unmount = va.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    or(function() {
      ki(null, e, null, null);
    }), t[en] = null;
  }
};
function Mi(e) {
  this._internalRoot = e;
}
Mi.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = id();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < pn.length && t !== 0 && t < pn[n].priority; n++) ;
    pn.splice(n, 0, e), n === 0 && ud(e);
  }
};
function wa(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Ei(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Hc() {
}
function Ym(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = ui(i);
        o.call(c);
      };
    }
    var i = Th(t, r, e, 0, null, !1, !1, "", Hc);
    return e._reactRootContainer = i, e[en] = i.current, Pl(e.nodeType === 8 ? e.parentNode : e), or(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var c = ui(u);
      s.call(c);
    };
  }
  var u = ga(e, 0, !1, null, null, !1, !1, "", Hc);
  return e._reactRootContainer = u, e[en] = u.current, Pl(e.nodeType === 8 ? e.parentNode : e), or(function() {
    ki(t, u, n, r);
  }), u;
}
function _i(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var s = l;
      l = function() {
        var u = ui(i);
        s.call(u);
      };
    }
    ki(t, i, e, l);
  } else i = Ym(n, t, e, l, r);
  return ui(i);
}
ld = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = fl(t.pendingLanes);
        n !== 0 && (Ou(t, n | 1), Xe(t, me()), !(ne & 6) && (Vr = me() + 500, Ln()));
      }
      break;
    case 13:
      or(function() {
        var r = tn(e, 1);
        if (r !== null) {
          var l = Ae();
          xt(r, e, 1, l);
        }
      }), ya(e, 1);
  }
};
$u = function(e) {
  if (e.tag === 13) {
    var t = tn(e, 134217728);
    if (t !== null) {
      var n = Ae();
      xt(t, e, 134217728, n);
    }
    ya(e, 134217728);
  }
};
od = function(e) {
  if (e.tag === 13) {
    var t = _n(e), n = tn(e, t);
    if (n !== null) {
      var r = Ae();
      xt(n, e, t, r);
    }
    ya(e, t);
  }
};
id = function() {
  return re;
};
sd = function(e, t) {
  var n = re;
  try {
    return re = e, t();
  } finally {
    re = n;
  }
};
Ds = function(e, t, n) {
  switch (t) {
    case "input":
      if (Ps(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = mi(r);
            if (!l) throw Error(N(90));
            Of(r), Ps(r, l);
          }
        }
      }
      break;
    case "textarea":
      Hf(e, n);
      break;
    case "select":
      t = n.value, t != null && Lr(e, !!n.multiple, t, !1);
  }
};
Qf = da;
Xf = or;
var Qm = { usingClientEntryPoint: !1, Events: [Vl, _r, mi, bf, Yf, da] }, sl = { findFiberByHostInstance: Kn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Xm = { bundleType: sl.bundleType, version: sl.version, rendererPackageName: sl.rendererPackageName, rendererConfig: sl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: rn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Zf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: sl.findFiberByHostInstance || bm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var ho = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!ho.isDisabled && ho.supportsFiber) try {
    fi = ho.inject(Xm), It = ho;
  } catch {
  }
}
rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Qm;
rt.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!wa(t)) throw Error(N(200));
  return Vm(e, t, null, n);
};
rt.createRoot = function(e, t) {
  if (!wa(e)) throw Error(N(299));
  var n = !1, r = "", l = zh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ga(e, 1, !1, null, null, n, !1, r, l), e[en] = t.current, Pl(e.nodeType === 8 ? e.parentNode : e), new va(t);
};
rt.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(N(188)) : (e = Object.keys(e).join(","), Error(N(268, e)));
  return e = Zf(t), e = e === null ? null : e.stateNode, e;
};
rt.flushSync = function(e) {
  return or(e);
};
rt.hydrate = function(e, t, n) {
  if (!Ei(t)) throw Error(N(200));
  return _i(null, e, t, !0, n);
};
rt.hydrateRoot = function(e, t, n) {
  if (!wa(e)) throw Error(N(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = zh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Th(t, null, e, 1, n ?? null, l, !1, o, i), e[en] = t.current, Pl(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new Mi(t);
};
rt.render = function(e, t, n) {
  if (!Ei(t)) throw Error(N(200));
  return _i(null, e, t, !1, n);
};
rt.unmountComponentAtNode = function(e) {
  if (!Ei(e)) throw Error(N(40));
  return e._reactRootContainer ? (or(function() {
    _i(null, null, e, !1, function() {
      e._reactRootContainer = null, e[en] = null;
    });
  }), !0) : !1;
};
rt.unstable_batchedUpdates = da;
rt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Ei(n)) throw Error(N(200));
  if (e == null || e._reactInternals === void 0) throw Error(N(38));
  return _i(e, t, n, !1, r);
};
rt.version = "18.3.1-next-f1338f8080-20240426";
function Ph() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ph);
    } catch (e) {
      console.error(e);
    }
}
Ph(), Pf.exports = rt;
var Km = Pf.exports, Nh, Bc = Km;
Nh = Bc.createRoot, Bc.hydrateRoot;
function Gm(e) {
  try {
    const t = localStorage.getItem(e);
    if (t === "dark" || t === "light") return t;
  } catch {
  }
  return "host";
}
function Zm(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function ns() {
  try {
    const e = document.documentElement;
    if (e.classList.contains("dark")) return !0;
    const t = getComputedStyle(e).colorScheme || "";
    return !!/dark/i.test(t);
  } catch {
    return !0;
  }
}
function Jm(e) {
  try {
    const t = new MutationObserver(e);
    return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }), () => t.disconnect();
  } catch {
    return () => {
    };
  }
}
function qm(e) {
  return e === "host" ? "dark" : e === "dark" ? "light" : "host";
}
const eg = "invert(1) hue-rotate(180deg)";
function po(e) {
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
const rs = window.__TSP_EXT__;
function tg(e) {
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
async function Uc(e) {
  const t = await e.marketSnapshot(), r = ((t == null ? void 0 : t.rows) || []).map(tg).filter((l) => l.pct != null || l.amount > 0);
  return { asOf: (t == null ? void 0 : t.as_of) ?? null, stocks: r };
}
const ng = /行业|industry|sector/i, rg = /概念|concept|theme/i, lg = {
  industry: "ext_hy_ths",
  concept: "ext_gn_ths"
};
function Wc(e, t) {
  if (!Array.isArray(e)) return null;
  const n = t === "industry" ? ng : rg, r = e.map((l) => {
    var i;
    const o = (i = l.fields) == null ? void 0 : i.find((s) => n.test(`${s.name} ${s.label}`));
    return o ? { id: l.id, field: o.name, label: l.label || l.id } : null;
  }).filter((l) => l != null);
  return r.length === 0 ? null : r.find((l) => l.id === lg[t]) || r[0];
}
const og = /[、,，;；|/\s]+/;
async function ig(e, t) {
  const n = /* @__PURE__ */ new Map(), r = await e.extDataRows(t.id, { limit: 2e4 }), l = (r == null ? void 0 : r.rows) || [];
  for (const o of l) {
    const i = o[t.field];
    if (i == null) continue;
    const s = String(i).split(og).map((u) => u.trim()).find(Boolean);
    if (s)
      for (const u of sg(o))
        n.set(u, s);
  }
  return n;
}
function sg(e) {
  const t = [];
  for (const n of ["symbol", "code", "股票代码", "代码"]) {
    const r = e[n];
    if (r == null) continue;
    const l = String(r).trim().toUpperCase();
    l && (t.push(l), l.includes(".") && t.push(l.split(".")[0]));
  }
  return t;
}
const ug = /[-－—–]/;
function ag(e, t, n) {
  return t ? e.map((r) => {
    const l = t.get(r.symbol) || t.get(r.bare) || null;
    let o = null, i = null;
    if (l) {
      const s = n === "industry" ? ug.exec(l) : null;
      s && s.index > 0 ? (o = l.slice(0, s.index), i = l.slice(s.index + 1)) : (o = l, i = l);
    }
    return l === r.industry && o === r.industry1 && i === r.industry2 ? r : { ...r, industry: l, industry1: o, industry2: i };
  }) : e;
}
const Vc = 1e3, gu = /* @__PURE__ */ new Map();
async function cg(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let r = 0; r < t.length; r += Vc) {
    const l = t.slice(r, r + Vc);
    try {
      const o = await e.instrumentNames(l), i = (o == null ? void 0 : o.names) || {};
      for (const [s, u] of Object.entries(i)) {
        const c = String(u || "").trim();
        c && (n.set(s, c), gu.set(s, c));
      }
    } catch {
    }
  }
  return n;
}
function fg(e) {
  return gu.size === 0 ? e : e.map((t) => {
    const n = gu.get(t.symbol);
    return n && n !== t.name ? { ...t, name: n } : t;
  });
}
function dg(e, t) {
  return e.map((n) => {
    const r = t.get(n.symbol);
    return r && r !== n.name ? { ...n, name: r } : n;
  });
}
async function bc(e) {
  try {
    return await e.overviewMarket() ?? null;
  } catch {
    return null;
  }
}
async function hg(e) {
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
const Yc = 400;
async function pg(e, t, n, r, l) {
  const o = /* @__PURE__ */ new Map();
  let i = 0, s = 0, u = 0;
  const c = [];
  for (let m = 0; m < t.length; m += Yc) c.push(t.slice(m, m + Yc));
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
function gr(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 695 || n >= 775 && n <= 905;
}
function mg(e, t) {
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
function gg(e, t, n) {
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
const yg = [
  { key: "all", label: "全部A股" },
  { key: "sh", label: "沪市" },
  { key: "sz", label: "深市" },
  { key: "main", label: "沪深主板" },
  { key: "gem", label: "创业板" },
  { key: "star", label: "科创板" },
  { key: "bse", label: "北交所" }
];
function yu(e) {
  let t = 0;
  for (const n of e) t += n.value;
  return t;
}
function vg(e) {
  return [...e].filter((t) => t.value > 0).sort((t, n) => n.value - t.value);
}
function wg(e) {
  if (e.length <= 1) return e.length;
  const t = yu(e) / 2;
  let n = 0, r = 1, l = Number.POSITIVE_INFINITY;
  for (let o = 1; o < e.length; o += 1) {
    n += e[o - 1].value;
    const i = Math.abs(t - n);
    i < l && (l = i, r = o);
  }
  return r;
}
function xg(e, t) {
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
function ls(e, t) {
  const n = Math.min(t / 2, e.width / 4, e.height / 4);
  return {
    ...e,
    x: e.x + n,
    y: e.y + n,
    width: e.width - n * 2,
    height: e.height - n * 2
  };
}
function mo(e, t, n, r, l, o = 0) {
  const i = vg(e);
  function s(u, c) {
    if (u.length === 0 || c.width <= 0 || c.height <= 0) return [];
    if (c.width <= 2 || c.height <= 2)
      return u.map(
        (a, d) => ls(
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
        ls(
          { item: u[0].item, x: c.x, y: c.y, width: c.width, height: c.height },
          o
        )
      ];
    const h = wg(u), g = u.slice(0, h), m = u.slice(h);
    if (g.length === 0 || m.length === 0)
      return u.map(
        (a, d) => ls(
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
    const y = yu(u), k = yu(g) / y, { first: p, second: x } = xg(c, k);
    return [...s(g, p), ...s(m, x)];
  }
  return s(i, { x: t, y: n, width: r, height: l });
}
function Sg(e, t, n = "全部") {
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
const vu = [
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
], br = 0.1;
function kg(e, t, n) {
  return [
    Math.round(e[0] + (t[0] - e[0]) * n),
    Math.round(e[1] + (t[1] - e[1]) * n),
    Math.round(e[2] + (t[2] - e[2]) * n)
  ];
}
function Mg(e) {
  return `rgb(${e[0]}, ${e[1]}, ${e[2]})`;
}
function Eg(e) {
  return vu.find((t) => t.id === e) || vu[0];
}
function Lh(e, t, n) {
  const r = t ?? 0;
  if (Math.abs(r) < br) return e.stops.flat;
  const l = Math.min(1, Math.max(0, Math.abs(r) / 10)), o = Math.pow(l, 0.82), i = r > 0, s = n ? i : !i, u = s ? e.stops.positiveSoft : e.stops.negativeSoft, c = s ? e.stops.positiveStrong : e.stops.negativeStrong;
  return kg(u, c, o);
}
function Fh(e, t, n) {
  return Mg(Lh(e, t, n));
}
function _g(e, t) {
  return `linear-gradient(90deg, ${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((l) => {
    const o = (l + 4) / 8 * 100;
    return `${Fh(e, l, t)} ${o.toFixed(1)}%`;
  }).join(", ")})`;
}
let Qc = "", os = /* @__PURE__ */ new Map();
function Cg(e, t) {
  const n = `${e.id}|${t ? 1 : 0}`;
  return n !== Qc && (Qc = n, os = /* @__PURE__ */ new Map()), (r) => {
    const l = r == null ? 0 : Math.round(r * 4);
    let o = os.get(l);
    return o === void 0 && (o = Fh(e, l / 4, t), os.set(l, o)), o;
  };
}
function bn(e, t) {
  return e == null || Math.abs(e) < br ? "rgba(148, 163, 184, 1)" : (t ? e > 0 : e < 0) ? "#f87171" : "#34d399";
}
function Xc(e) {
  let t = 0, n = 0, r = 0, l = 0;
  for (const o of e)
    o.pct != null && (o.pct > br ? t += 1 : o.pct < -br && (n += 1), r += o.pct * o._v, l += o._v);
  return { pct: l > 0 ? r / l : null, up: t, down: n };
}
function Rg(e, t, n, r) {
  const l = [], o = [], i = [];
  if (t <= 0 || n <= 0 || e.length === 0)
    return { stockRects: l, boardRects: o, subRects: i };
  const s = mo(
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
    const g = Xc(h);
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
        const d = mo(
          c.subs.map((f) => ({ item: f, value: f.value })),
          k,
          p,
          x,
          a,
          r ? u.width > 96 && u.height > 72 ? 2 : 1 : 0
        );
        for (const f of d) {
          const S = f.item, v = Xc(S.stocks);
          let C = f.width < 18 || f.height < 12 ? 0 : Math.max(6, Math.min(20, Math.round(Math.min(Math.max(f.height * 0.3, 6), 20)))), R = r ? f.width > 82 && f.height > 56 ? 2 : 1 : 0, w = f.x + R, z = f.y + C + R, T = Math.max(0, f.width - R * 2), I = Math.max(0, f.height - C - R * 2);
          if ((T <= 2 || I <= 2) && (R = 0, C > 0 && f.height - C > 2 ? (z = f.y + C, T = f.width, I = f.height - C) : (C = 0, z = f.y, T = f.width, I = f.height)), i.push({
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
          }), T <= 2 || I <= 2) continue;
          const b = mo(
            S.stocks.map((V) => ({ item: V, value: V._v })),
            w,
            z,
            T,
            I,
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
        const d = mo(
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
function At(e, t) {
  return `${e} ${t}px -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif`;
}
function et(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
const go = /* @__PURE__ */ new Map(), Kc = 100, Tg = 12e3;
function Ne(e, t, n, r) {
  const l = n + " " + t;
  let o = go.get(l);
  return o === void 0 && (e.font = At(n, Kc), o = e.measureText(t).width / Kc, go.size >= Tg && go.clear(), go.set(l, o)), o * r;
}
function Xn(e, t, n, r, l) {
  if (!t) return "";
  if (Ne(e, t, r, l) <= n) return t;
  let o = t;
  for (; o.length > 1; ) {
    o = o.slice(0, -1);
    const i = `${o}…`;
    if (Ne(e, i, r, l) <= n) return i;
  }
  return "";
}
function Gc(e, t, n, r, l, o, i, s) {
  e.save(), e.beginPath(), e.rect(l, o, i, s), e.clip(), e.fillText(t, n, r), e.restore();
}
function Zc(e, t, n, r, l, o) {
  let i = r;
  for (; i > l && Ne(e, t, n, i) > o; ) i -= 1;
  return i;
}
function Ih(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e12 ? `${(e / 1e12).toFixed(2)}万亿` : t >= 1e8 ? `${(e / 1e8).toFixed(t >= 1e10 ? 0 : 2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function wu(e) {
  return e == null || !Number.isFinite(e) || e <= 0 ? "—" : `${(e / 1e8).toFixed(0)}亿`;
}
function Kr(e, t = 2) {
  return e == null || !Number.isFinite(e) ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(t)}%`;
}
function jh(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 1e3 ? e.toFixed(1) : e.toFixed(2);
}
function zg(e) {
  const t = new Date(e), n = String(t.getHours()).padStart(2, "0"), r = String(t.getMinutes()).padStart(2, "0"), l = String(t.getSeconds()).padStart(2, "0");
  return `${n}:${r}:${l}`;
}
function yo(e, t, n, r, l) {
  const o = Math.min(0, e - e * n), i = Math.min(0, t - t * n);
  return {
    x: et(r, o, 0),
    y: et(l, i, 0),
    scale: n
  };
}
const hn = "rgba(247, 250, 252, 0.96)", Ah = "rgba(0, 0, 0, 0.42)", Dh = { fill: "rgba(174, 205, 240, 0.94)", stroke: "rgba(255, 255, 255, 0.45)", shadow: "rgba(0, 0, 0, 0.4)" }, Oh = { fill: "rgba(13, 17, 23, 0.74)", stroke: "rgba(247, 250, 252, 0.3)", shadow: "rgba(0, 0, 0, 0.45)" }, Pg = { items: [], shadow: 0 }, $h = { pill: null, name: null, change: null, trend: null };
function Hh(e, t, n, r) {
  const l = t.stock, o = t.width * n, i = t.height * n, s = 1 / n, u = o > 110 ? 5 : o > 54 ? 3 : 2, c = i > 56 ? 4.5 : i > 26 ? 3 : 2, h = u * s, g = c * s, m = Math.max(0, t.width - h * 2), y = Math.max(0, t.height - h * 2);
  if (o < 16 || i < 8 || m <= 2 || y <= 2) return Pg;
  const k = o >= 108 && i >= 58, p = o >= 28 && i >= 20, x = o >= 24 && i >= 10, a = r ? 800 : 700, d = t.x + t.width / 2, f = Kr(l.pct), S = [];
  if (k) {
    const v = Math.max(1, l.name.length), C = (o - u * 2) / v * 1.6, R = et(Math.floor(Math.min(Math.min(o, i) * 0.26, C)), 12, 30) * s, w = Zc(e, l.name, a, R, Math.max(9 * s, R * 0.6), m), z = Xn(e, l.name, m, a, w);
    let T = `${jh(l.price)}  ${f}`, I = Math.min(et(Math.floor(Math.min(o, i) * 0.19), 11, 23) * s, w * 1.08);
    Ne(e, T, 650, I) > m && (I = Zc(e, T, 650, I, 9 * s, m), T = Xn(e, T, m, 650, I));
    const b = t.y + t.height / 2;
    S.push(
      { text: z, weight: a, size: w, x: d, y: b - I * 0.85, align: "center", fill: hn },
      { text: T, weight: 650, size: I, x: d, y: b + I * 0.9, align: "center", fill: hn }
    );
  } else if (p) {
    const v = Math.max(1, l.name.length), C = (o - u * 2) / v, R = et(Math.floor(Math.min(i * 0.34, C)), 7, 17) * s, w = Xn(e, l.name, m, a, R);
    if (i >= 34) {
      S.push({ text: w, weight: a, size: R, x: d, y: t.y + g + R * 0.7, align: "center", fill: hn });
      const z = Math.max(7 * s, Math.min(R * 0.82, m / 5.5));
      S.push({ text: Xn(e, f, m, 650, z), weight: 650, size: z, x: d, y: t.y + t.height - g - z * 0.65, align: "center", fill: hn });
    } else
      S.push({ text: w, weight: a, size: R, x: d, y: t.y + t.height / 2, align: "center", fill: hn });
  } else if (x) {
    const v = Math.max(1, l.name.length), C = et(Math.floor(Math.min(i * 0.62, (o - u * 2) / v)), 7, 13) * s;
    S.push({ text: Xn(e, l.name, m, a, C), weight: a, size: C, x: d, y: t.y + t.height / 2, align: "center", fill: hn });
  }
  return { items: S, shadow: (i < 14 ? 0.45 : 1.2) * s };
}
function Ng(e) {
  return e == null || Math.abs(e) < 0.1 ? "rgba(203, 213, 225, 0.95)" : e > 0 ? "#ff5c5c" : "#42e08c";
}
function Bh(e, t, n, r, l, o, i) {
  const s = `↑${t}`, u = "/", c = `↓${n}`, h = Ne(e, s, o, i), g = Ne(e, u, o, i), m = r - (h + g + Ne(e, c, o, i));
  return [
    { text: s, weight: o, size: i, x: m, y: l, align: "left", fill: "rgba(252, 165, 165, 0.95)" },
    { text: u, weight: o, size: i, x: m + h, y: l, align: "left", fill: "rgba(148, 163, 184, 0.6)" },
    { text: c, weight: o, size: i, x: m + h + g, y: l, align: "left", fill: "rgba(134, 239, 172, 0.95)" }
  ];
}
function Uh(e, t, n) {
  if (t.width <= 20 || t.titleHeight <= 4) return $h;
  const r = 1 / n, l = et(t.titleHeight - 1, 5, 19), o = et(Math.round(l * 0.55), 4.5, 11.5), i = Xn(e, t.name, Math.max(0, t.width * 0.62), 700, o);
  let s = null, u = null, c = 0;
  if (i) {
    c = Ne(e, i, 700, o) + 11 * r;
    const k = t.x + 3, p = t.y + (t.titleHeight - l) / 2;
    s = { x: k, y: p, w: c, h: l, r: l / 2 }, u = { text: i, weight: 700, size: o, x: k + c / 2, y: p + l / 2 + 0.5 * r, align: "center", fill: "#17325a" };
  }
  let h = null, g = null;
  const m = t.width - c - (c ? 14 : 8) * r;
  if (m > 62) {
    const y = et(Math.round(t.titleHeight * 0.5), 6.5, 12), k = t.y + t.titleHeight / 2, p = Kr(t.pct), x = Ne(e, p, 650, y), a = Ne(e, `${t.up}/${t.down}`, 650, y), d = 7 * r, f = t.x + t.width - 8 * r;
    h = { text: p, weight: 700, size: y, x: f, y: k, align: "right", fill: Ng(t.pct) }, m > 140 * r && a + x + d < m * 0.6 && (g = Bh(e, t.up, t.down, f - x - d, k, 700, y));
  }
  return { pill: s, name: u, change: h, trend: g };
}
function Wh(e, t, n) {
  if (t.width <= 16 || t.titleHeight <= 4) return $h;
  const r = et(t.titleHeight - 1, 5, 16), l = et(Math.round(r * 0.55), 4.5, 12), o = Xn(e, t.name, Math.max(0, t.width * 0.72), 700, l), i = t.x + 2, s = t.y + (t.titleHeight - r) / 2;
  let u = null, c = null, h = 0;
  o && (h = Ne(e, o, 700, l) + 5, u = { x: i, y: s, w: h, h: r, r: Math.min(r / 2, 7) }, c = { text: o, weight: 700, size: l, x: i + h / 2, y: s + r / 2 + 0.4, align: "center", fill: "rgba(247, 250, 252, 0.97)" });
  let g = null, m = null;
  const y = t.width - h - (h ? 10 : 6);
  if (y > 58) {
    const k = et(Math.round(t.titleHeight * 0.5), 6.5, 12), p = t.y + t.titleHeight / 2, x = Kr(t.pct), a = Ne(e, x, 650, k), d = Ne(e, `${t.up}/${t.down}`, 650, k), f = t.x + t.width - 5;
    g = { text: x, weight: 650, size: k, x: f, y: p, align: "right", fill: n }, y > 92 && d + a + 6 < y * 0.62 && (m = Bh(e, t.up, t.down, f - a - 6, p, 650, k));
  }
  return { pill: u, name: c, change: g, trend: m };
}
function Lg(e, t, n, r) {
  e.save();
  const { items: l, shadow: o } = Hh(e, t, n, r);
  if (l.length > 0) {
    e.fillStyle = hn, e.shadowColor = Ah, e.shadowBlur = o, e.shadowOffsetY = 0.6 / n, e.textBaseline = "middle";
    for (const i of l)
      e.font = At(i.weight, i.size), e.textAlign = i.align, e.fillText(i.text, i.x, i.y);
  }
  e.restore();
}
function Fg(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l / 2);
  e.beginPath(), e.moveTo(t + i, n), e.arcTo(t + r, n, t + r, n + l, i), e.arcTo(t + r, n + l, t, n + l, i), e.arcTo(t, n + l, t, n, i), e.arcTo(t, n, t + r, n, i), e.closePath();
}
function Vh(e, t, n, r) {
  t.width <= 20 || t.titleHeight <= 5 || (e.fillStyle = "rgba(13, 17, 23, 0.6)", e.fillRect(t.x, t.y, t.width, t.titleHeight), e.fillStyle = r(t.pct).replace("rgb(", "rgba(").replace(")", `, ${n})`), e.fillRect(t.x, t.y, t.width, t.titleHeight));
}
function xa(e, t, n, r, l) {
  e.shadowColor = l > 0 ? n.shadow : "transparent", e.shadowBlur = l, Fg(e, t.x, t.y, t.w, t.h, t.r), e.fillStyle = n.fill, e.fill(), e.shadowColor = "transparent", e.strokeStyle = n.stroke, e.lineWidth = r, e.stroke();
}
function bh(e, t, n, r, l, o, i, s) {
  const { change: u, trend: c } = t;
  if (u && (e.textBaseline = "middle", e.textAlign = "right", e.font = At(u.weight, u.size), e.fillStyle = u.fill, e.shadowColor = "rgba(0, 0, 0, 0.55)", e.shadowBlur = n, e.shadowOffsetY = r, Gc(e, u.text, u.x, u.y, l, o, i, s), e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetY = 0, !!c)) {
    e.textAlign = "left";
    for (const h of c)
      e.font = At(h.weight, h.size), e.fillStyle = h.fill, Gc(e, h.text, h.x, h.y, l, o, i, s);
  }
}
function Ig(e, t, n, r, l, o) {
  if (t.width <= 20 || t.titleHeight <= 4) return;
  const i = 1 / n;
  Vh(e, t, t.headerAlpha, l), o && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(t.x, t.y + t.titleHeight, t.width, 1));
  const s = Uh(e, t, n);
  s.pill && s.name && (e.save(), e.textAlign = "center", e.textBaseline = "middle", xa(e, s.pill, Dh, 0.8 * i, 3 * i), e.font = At(s.name.weight, s.name.size), e.fillStyle = s.name.fill, e.fillText(s.name.text, s.name.x, s.name.y), e.restore()), bh(e, s, 2 * i, 0.5 * i, t.x + 4 * i, t.y + 2 * i, Math.max(0, t.width - 8 * i), Math.max(0, t.titleHeight - 4 * i)), r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 * i, e.strokeRect(t.x + 0.75 * i, t.y + 0.75 * i, t.width - 1.5 * i, t.height - 1.5 * i), e.restore());
}
function jg(e, t, n, r, l) {
  if (t.width <= 16 || t.titleHeight <= 4) return;
  const o = l(t.pct).replace("rgb(", "rgba(").replace(")", ", 0.5)");
  e.fillStyle = o, e.fillRect(t.x, t.y, t.width, t.titleHeight);
  const i = Wh(e, t, o);
  i.pill && i.name && (e.save(), e.textAlign = "center", e.textBaseline = "middle", xa(e, i.pill, Oh, 0.7, 2), e.font = At(i.name.weight, i.name.size), e.fillStyle = i.name.fill, e.fillText(i.name.text, i.name.x, i.name.y), e.restore()), bh(e, i, 2, 0.5, t.x + 2, t.y + 1, t.width - 4, t.titleHeight), r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 / n, e.strokeRect(t.x + 0.75 / n, t.y + 0.75 / n, t.width - 1.5 / n, t.height - 1.5 / n), e.restore());
}
function Yh(e, t) {
  const { layout: n, view: r, cssWidth: l, cssHeight: o, theme: i, redUp: s, borders: u, hoverStock: c, hoverHeader: h, selectedSymbol: g } = t, m = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.setTransform(m, 0, 0, m, 0, 0);
  const y = e.createLinearGradient(0, 0, 0, o);
  y.addColorStop(0, "#171b22"), y.addColorStop(1, "#10141b"), e.fillStyle = y, e.fillRect(0, 0, l, o);
  const k = -r.x / r.scale - 2, p = -r.y / r.scale - 2, x = k + l / r.scale + 4, a = p + o / r.scale + 4, d = (v) => v.x + v.width >= k && v.x <= x && v.y + v.height >= p && v.y <= a, f = Cg(i, s);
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
    Lg(e, v, r.scale, R || w);
  }
  for (const v of n.subRects)
    !d(v) || v.titleHeight <= 0 || (Vh(e, v, 0.62, f), u && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(v.x, v.y + v.titleHeight, v.width, 1)), jg(e, v, r.scale, (h == null ? void 0 : h.level) === 2 && h.name === v.full, f));
  for (const v of n.boardRects)
    !d(v) || v.titleHeight <= 0 || Ig(e, v, r.scale, (h == null ? void 0 : h.level) === 1 && h.name === v.name, f, u);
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
function Yn({ value: e, onChange: t, options: n, title: r }) {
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
function Jn({ label: e, title: t, onClick: n }) {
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
function Qh({ stock: e, pctLabel: t, sizeLabel: n, redUp: r, extra: l }) {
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
    /* @__PURE__ */ E.jsx(ul, { label: "现价", value: jh(e.price) }),
    /* @__PURE__ */ E.jsx(ul, { label: t, value: Kr(e.pct), color: bn(e.pct, r) }),
    /* @__PURE__ */ E.jsx(ul, { label: "成交额", value: Ih(e.amount) }),
    /* @__PURE__ */ E.jsx(ul, { label: "换手", value: e.turnover != null ? `${e.turnover.toFixed(2)}%` : "—" }),
    o && /* @__PURE__ */ E.jsx(ul, { label: o, value: wu(o === "总市值" && e.capTotal || e.cap) }),
    /* @__PURE__ */ E.jsx("div", { style: { marginTop: 3, color: "rgba(148,163,184,0.55)", fontSize: 10.5 }, children: "双击打开雪球 · 单击选中" })
  ] });
}
function ul({ label: e, value: t, color: n }) {
  return /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 16 }, children: [
    /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.85)" }, children: e }),
    /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", color: n || "#e2e8f0" }, children: t })
  ] });
}
const Xh = {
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
function Ag(e) {
  return e === "total" || e === "amount" ? e : "float";
}
function Dg(e) {
  return e === "amount" ? (t) => t.amount > 0 ? t.amount : 1 : e === "total" ? (t) => t.capTotal && t.capTotal > 0 ? t.capTotal : t.cap && t.cap > 0 ? t.cap : 1 : (t) => t.cap && t.cap > 0 ? t.cap : 1;
}
function is(e) {
  return e === "amount" ? "成交额" : e === "total" ? "总市值" : "流通市值";
}
function Og(e) {
  const t = [];
  for (const n of e) {
    const r = n.pct == null ? 0 : Math.abs(n.pct);
    r > 0 && t.push(r);
  }
  return t.length === 0 ? 5 : (t.sort((n, r) => n - r), Math.max(3, t[Math.min(t.length - 1, Math.floor(t.length * 0.95))]));
}
function $g(e, t, n) {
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
  return { boards: y, subs: k, buildings: g, bySymbol: m, world: c, halfX: (l - r) / 2, halfZ: (i - o) / 2, hMax: h, origin: { x: s, y: u } };
}
const vo = {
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
}, yr = [13 / 255, 17 / 255, 23 / 255], Kh = 0.55, Hg = -0.02, Bg = 1.1, Rn = 8, ss = Rn * 4;
function Gh(e, t) {
  const n = /* @__PURE__ */ new Map();
  return (r) => {
    const l = Math.round(r * 4);
    let o = n.get(l);
    if (!o) {
      const i = Lh(e, l / 4, t);
      o = [i[0] / 255, i[1] / 255, i[2] / 255], n.set(l, o);
    }
    return o;
  };
}
let us = new Float32Array(0);
function Ug(e, t, n) {
  const r = e.buildings;
  us.length < r.length * Rn && (us = new Float32Array(r.length * Rn));
  const l = us, o = Gh(t, n);
  let i = 0;
  for (let s = 0; s < 2; s++)
    for (let u = 0; u < r.length; u++) {
      const c = r[u];
      if (c.h < 0 != (s === 1)) continue;
      const h = o(c.pct);
      l[i] = c.x, l[i + 1] = c.z, l[i + 2] = c.x + c.w, l[i + 3] = c.z + c.d, l[i + 4] = h[0], l[i + 5] = h[1], l[i + 6] = h[2], l[i + 7] = c.h, i += Rn;
    }
  return l.subarray(0, i);
}
function Wg(e, t) {
  const n = new Float32Array(e.length * 4 * Rn);
  let r = 0;
  for (const l of e) {
    const o = Math.min(1.6, Math.max(0.5, Math.min(l.w, l.d) * 0.12)), i = l.x, s = l.x + l.w, u = l.z, c = l.z + l.d, h = [
      [i, u, s, u + o],
      [i, c - o, s, c],
      [i, u + o, i + o, c - o],
      [s - o, u + o, s, c - o]
    ];
    for (const g of h)
      n[r] = g[0], n[r + 1] = g[1], n[r + 2] = g[2], n[r + 3] = g[3], n[r + 4] = t[0], n[r + 5] = t[1], n[r + 6] = t[2], n[r + 7] = Bg, r += Rn;
  }
  return n;
}
function Vg(e, t, n) {
  const r = Gh(t, n), l = new Float32Array((e.boards.length + e.subs.length) * Rn);
  let o = 0;
  const i = (s, u) => {
    const c = r(s.pct ?? 0);
    l[o++] = s.x + 0.4, l[o++] = s.z + 0.4, l[o++] = s.x + s.w - 0.4, l[o++] = s.z + s.th - 0.4, l[o++] = yr[0] + (c[0] - yr[0]) * u, l[o++] = yr[1] + (c[1] - yr[1]) * u, l[o++] = yr[2] + (c[2] - yr[2]) * u, l[o++] = 0;
  };
  for (const s of e.boards)
    s.th < 3 || s.w < 6 || i(s, Math.max(0.42, s.alpha));
  for (const s of e.subs)
    s.th < 5 || s.w < 14 || i(s, 0.5);
  return l.subarray(0, o);
}
function bg(e, t, n, r, l) {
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
    buildings: Ug(e, t, n),
    upCount: e.buildings.reduce((h, g) => h + (g.h >= 0 ? 1 : 0), 0),
    curbs: r ? Wg(e.boards, l.curb) : new Float32Array(0),
    titles: Vg(e, t, n),
    ground: new Float32Array([o, s, i, u, c[0], c[1], c[2], 0])
  };
}
const Yg = `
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
}`, Qg = `
precision mediump float;
varying vec3 vCol;
varying float vFog;
uniform vec3 uFogColor;
uniform float uAlpha;
void main() {
  gl_FragColor = vec4(mix(vCol, uFogColor, vFog), uAlpha);
}`, Zh = [
  [[0, 1, 0], [-0.5, 1, -0.5], [0.5, 1, -0.5], [0.5, 1, 0.5], [-0.5, 1, 0.5]],
  [[0, 0, -1], [-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 1, -0.5], [-0.5, 1, -0.5]],
  [[0, 0, 1], [0.5, 0, 0.5], [-0.5, 0, 0.5], [-0.5, 1, 0.5], [0.5, 1, 0.5]],
  [[-1, 0, 0], [-0.5, 0, 0.5], [-0.5, 0, -0.5], [-0.5, 1, -0.5], [-0.5, 0, 0.5]],
  [[1, 0, 0], [0.5, 0, -0.5], [0.5, 0, 0.5], [0.5, 1, 0.5], [0.5, 1, -0.5]],
  [[0, -1, 0], [-0.5, 0, -0.5], [-0.5, 0, 0.5], [0.5, 0, 0.5], [0.5, 0, -0.5]]
], Ao = Zh.length * 6, as = 6, Qn = new Float32Array(Ao * 6);
{
  let e = 0;
  for (const [t, n, r, l, o] of Zh)
    for (const i of [n, r, l, n, l, o])
      Qn[e++] = i[0], Qn[e++] = i[1], Qn[e++] = i[2], Qn[e++] = t[0], Qn[e++] = t[1], Qn[e++] = t[2];
}
function Xg(e) {
  const t = (o, i) => {
    const s = e.createShader(o);
    return s ? (e.shaderSource(s, i), e.compileShader(s), e.getShaderParameter(s, e.COMPILE_STATUS) ? s : (e.deleteShader(s), null)) : null;
  }, n = t(e.VERTEX_SHADER, Yg), r = t(e.FRAGMENT_SHADER, Qg), l = e.createProgram();
  return !n || !r || !l ? null : (e.attachShader(l, n), e.attachShader(l, r), e.linkProgram(l), e.deleteShader(n), e.deleteShader(r), e.getProgramParameter(l, e.LINK_STATUS) ? l : (e.deleteProgram(l), null));
}
function Kg(e) {
  let t = null;
  try {
    t = e.getContext("webgl", { antialias: !0, alpha: !1, depth: !0, powerPreference: "high-performance" });
  } catch {
    t = null;
  }
  if (!t) return null;
  const n = t.getExtension("ANGLE_instanced_arrays"), r = n ? Xg(t) : null, l = t.createBuffer();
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
  o.bindBuffer(o.ARRAY_BUFFER, l), o.bufferData(o.ARRAY_BUFFER, Qn, o.STATIC_DRAW), o.enableVertexAttribArray(s.pos), o.vertexAttribPointer(s.pos, 3, o.FLOAT, !1, 24, 0), o.enableVertexAttribArray(s.nor), o.vertexAttribPointer(s.nor, 3, o.FLOAT, !1, 24, 12), n.vertexAttribDivisorANGLE(s.rect, 1), n.vertexAttribDivisorANGLE(s.col, 1), o.useProgram(r);
  const u = () => {
    const a = o.createBuffer();
    return a ? { buf: a, count: 0 } : null;
  }, c = (a, d) => {
    a && (o.bindBuffer(o.ARRAY_BUFFER, a.buf), o.bufferData(o.ARRAY_BUFFER, d, o.DYNAMIC_DRAW), a.count = d.length / Rn);
  }, h = (a, d) => {
    o.bindBuffer(o.ARRAY_BUFFER, a.buf);
    const f = d * ss;
    o.enableVertexAttribArray(s.rect), o.vertexAttribPointer(s.rect, 4, o.FLOAT, !1, ss, f), o.enableVertexAttribArray(s.col), o.vertexAttribPointer(s.col, 4, o.FLOAT, !1, ss, f + 16);
  }, g = (a, d = 0, f = Ao, S = 0, v = a ? a.count - S : 0) => {
    !a || v <= 0 || (h(a, S), n.drawArraysInstancedANGLE(o.TRIANGLES, d, f, v));
  }, m = u(), y = u(), k = u(), p = u();
  let x = 0;
  return {
    setScene(a) {
      c(m, a.buildings), c(y, a.curbs), c(k, a.titles), c(p, a.ground), x = a.upCount;
    },
    draw(a) {
      o.viewport(0, 0, a.w, a.h), o.clearColor(a.clear[0], a.clear[1], a.clear[2], 1), o.clear(o.COLOR_BUFFER_BIT | o.DEPTH_BUFFER_BIT), o.enable(o.DEPTH_TEST), o.depthFunc(o.LEQUAL), o.disable(o.CULL_FACE), o.useProgram(r), o.uniformMatrix4fv(i.mvp, !1, a.mvp), o.uniform3fv(i.eye, a.eye), o.uniform3fv(i.light, a.light), o.uniform3fv(i.fogColor, a.clear), o.uniform1f(i.fogNear, a.fogNear), o.uniform1f(i.fogFar, a.fogFar), o.uniform1f(i.fogAmt, a.fogAmt), o.uniform1f(i.yScale, a.yScale), o.uniform1f(i.alpha, 1), o.uniform1f(i.yBase, 0), o.uniform1f(i.side, a.side), o.uniform1f(i.deep, a.deep), o.uniform3fv(i.deepTint, a.deepTint), g(m, 0, Ao, 0, x), g(m, as, Ao - as, x), g(y), o.uniform1f(i.yBase, Kh), o.uniform1f(i.side, 1), g(k), o.enable(o.BLEND), o.blendFunc(o.SRC_ALPHA, o.ONE_MINUS_SRC_ALPHA), o.depthMask(!1), o.uniform1f(i.alpha, a.groundAlpha), o.uniform1f(i.yBase, Hg), g(p), o.uniform1f(i.alpha, a.capAlpha), o.uniform1f(i.yBase, 0), g(m, 0, as, x), o.depthMask(!0), o.disable(o.BLEND);
    },
    dispose() {
      for (const a of [m, y, k, p]) a && o.deleteBuffer(a.buf);
      o.deleteBuffer(l), o.deleteProgram(r);
    }
  };
}
const Ci = 0.72, Gg = 0.09, Jh = Math.PI / 2, qh = 1.2, ep = 1.5, Zg = 1.4, Jg = 1.5, Sa = 1.44, tp = 1.53, Jc = 0.32, qc = 3.2, qg = 62e-4, ey = 52e-4, ty = 13e-4, ny = 0.25, ry = 360, np = { yaw: -0.66, pitch: 0.76, dist: 1.55, tx: 0, tz: 0 }, ef = { ...np };
function ir(e, t, n) {
  const r = Math.max(0, Math.min(1, (e - t) / Math.max(1e-6, n - t)));
  return r * r * (3 - 2 * r);
}
function ai(e) {
  return e.dist * (1 - 0.355 * ir(e.pitch, 1.3, Jh));
}
function xu(e, t) {
  return [e[1] * t[2] - e[2] * t[1], e[2] * t[0] - e[0] * t[2], e[0] * t[1] - e[1] * t[0]];
}
function Su(e) {
  const t = Math.hypot(e[0], e[1], e[2]) || 1;
  return [e[0] / t, e[1] / t, e[2] / t];
}
function ku(e, t) {
  const n = e.h / 2 / Math.tan(Ci / 2) * ai(t), r = t.yaw * (1 - ir(t.pitch, qh, ep)), l = Math.cos(t.pitch), o = Math.sin(t.pitch), i = Math.sin(r), s = Math.cos(r), u = [t.tx + n * l * i, n * o, t.tz + n * l * s], c = Su([t.tx - u[0], -u[1], t.tz - u[2]]), h = [s, 0, -i];
  return { eye: u, right: h, up: xu(h, c), D: n };
}
function ly(e, t, n, r, l) {
  const o = 1 / Math.tan(t / 2);
  return e.fill(0), e[0] = o / n, e[5] = o, e[10] = (l + r) / (r - l), e[11] = -1, e[14] = 2 * l * r / (r - l), e;
}
function tf(e, t, n, r, l, o, i) {
  const s = 1 / Math.max(1e-6, n - t), u = 1 / Math.max(1e-6, l - r), c = 1 / Math.max(1e-6, i - o);
  return e.fill(0), e[0] = 2 * s, e[5] = 2 * u, e[10] = -2 * c, e[12] = -(n + t) * s, e[13] = -(l + r) * u, e[14] = -(i + o) * c, e[15] = 1, e;
}
function oy(e, t, n, r) {
  const l = Su([n[0] - t[0], n[1] - t[1], n[2] - t[2]]), o = Su(xu(l, r)), i = xu(o, l);
  return e[0] = o[0], e[1] = i[0], e[2] = -l[0], e[3] = 0, e[4] = o[1], e[5] = i[1], e[6] = -l[1], e[7] = 0, e[8] = o[2], e[9] = i[2], e[10] = -l[2], e[11] = 0, e[12] = -(o[0] * t[0] + o[1] * t[1] + o[2] * t[2]), e[13] = -(i[0] * t[0] + i[1] * t[1] + i[2] * t[2]), e[14] = l[0] * t[0] + l[1] * t[1] + l[2] * t[2], e[15] = 1, e;
}
function cs(e, t, n) {
  for (let r = 0; r < 4; r++)
    for (let l = 0; l < 4; l++)
      e[r * 4 + l] = t[l] * n[r * 4] + t[4 + l] * n[r * 4 + 1] + t[8 + l] * n[r * 4 + 2] + t[12 + l] * n[r * 4 + 3];
  return e;
}
function iy(e, t) {
  const n = t[0], r = t[1], l = t[2], o = t[3], i = t[4], s = t[5], u = t[6], c = t[7], h = t[8], g = t[9], m = t[10], y = t[11], k = t[12], p = t[13], x = t[14], a = t[15], d = n * s - r * i, f = n * u - l * i, S = n * c - o * i, v = r * u - l * s, C = r * c - o * s, R = l * c - o * u, w = h * p - g * k, z = h * x - m * k, T = h * a - y * k, I = g * x - m * p, b = g * a - y * p, V = m * a - y * x;
  let U = d * V - f * b + S * I + v * T - C * z + R * w;
  return U ? (U = 1 / U, e[0] = (s * V - u * b + c * I) * U, e[1] = (l * b - r * V - o * I) * U, e[2] = (p * R - x * C + a * v) * U, e[3] = (m * C - g * R - y * v) * U, e[4] = (u * T - i * V - c * z) * U, e[5] = (n * V - l * T + o * z) * U, e[6] = (x * S - k * R - a * f) * U, e[7] = (h * R - m * S + y * f) * U, e[8] = (i * b - s * T + c * w) * U, e[9] = (r * T - n * b - o * w) * U, e[10] = (k * C - p * S + a * d) * U, e[11] = (g * S - h * C - y * d) * U, e[12] = (s * z - i * I - u * w) * U, e[13] = (n * I - r * z + l * w) * U, e[14] = (p * f - k * v - x * d) * U, e[15] = (h * v - g * f + m * d) * U, !0) : !1;
}
const nf = new Float32Array(16), wo = new Float32Array(16), fs = new Float32Array(16), rf = new Float32Array(16), vr = new Float32Array(16), ds = new Float32Array(16);
function rp(e, t, n, r) {
  const l = t.w / Math.max(1, t.h), o = [n.tx, 0, n.tz];
  oy(wo, e.eye, o, e.up);
  const i = ir(n.pitch, Zg, Jg);
  if (i >= 1) {
    const h = t.h / 2 * ai(n), g = h * l;
    return cs(vr, tf(fs, -g, g, -h, h, -e.D * 2, e.D * 4), wo);
  }
  const s = Math.max(1, e.D * 0.02);
  if (ly(nf, Ci, l, s, e.D * 4 + r * 4), cs(vr, nf, wo), i <= 0) return vr;
  const u = t.h / 2 * ai(n), c = u * l;
  tf(fs, -c, c, -u, u, -e.D * 2, e.D * 4), cs(rf, fs, wo);
  for (let h = 0; h < 16; h++) vr[h] = vr[h] * (1 - i) + rf[h] * i;
  return vr;
}
let Nt = 0, Lt = 0, lp = 0;
function gn(e, t, n, r, l, o) {
  const i = e[3] * t + e[7] * n + e[11] * r + e[15];
  return i <= 1e-4 ? !1 : (lp = i, Nt = ((e[0] * t + e[4] * n + e[8] * r + e[12]) / i * 0.5 + 0.5) * l, Lt = (0.5 - (e[1] * t + e[5] * n + e[9] * r + e[13]) / i * 0.5) * o, !0);
}
function lf(e, t, n, r, l, o) {
  const i = n / Math.max(1, o.w) * 2 - 1, s = 1 - r / Math.max(1, o.h) * 2, u = t[3] * i + t[7] * s + t[11] * l + t[15];
  return Math.abs(u) < 1e-9 ? !1 : (e[0] = (t[0] * i + t[4] * s + t[8] * l + t[12]) / u, e[1] = (t[1] * i + t[5] * s + t[9] * l + t[13]) / u, e[2] = (t[2] * i + t[6] * s + t[10] * l + t[14]) / u, !0);
}
const je = [0, 0, 0], Gt = [0, 0, 0];
function hs(e, t, n, r, l) {
  return iy(ds, rp(ku(n, r), n, r, l)) ? lf(je, ds, e, t, -1, n) && lf(Gt, ds, e, t, 1, n) : !1;
}
let Do = 0, Mu = 0, Oo = 0;
function ps(e) {
  Do = je[0] + (Gt[0] - je[0]) * e, Mu = je[1] + (Gt[1] - je[1]) * e, Oo = je[2] + (Gt[2] - je[2]) * e;
}
function of() {
  return -je[1] / (Gt[1] - je[1]);
}
function xo(e) {
  return e >= 0 && e <= 1;
}
let $l = 0, Hl = 0;
function sy(e, t, n, r) {
  const l = 2 * e.D * Math.tan(Ci / 2) / Math.max(1, t.h), o = Math.hypot(e.up[0], e.up[2]) || 1;
  $l = (-e.right[0] * n + e.up[0] / o * r) * l, Hl = (-e.right[2] * n + e.up[2] / o * r) * l;
}
function uy(e, t) {
  const n = Math.min(t.halfX * 1.2, Math.max(-t.halfX * 1.2, e.tx + $l)), r = Math.min(t.halfZ * 1.2, Math.max(-t.halfZ * 1.2, e.tz + Hl));
  $l = n - e.tx, Hl = r - e.tz, e.tx = n, e.tz = r;
}
let op = 0;
function ay(e, t, n, r) {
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
  return op = o, l;
}
function cy(e, t, n, r, l) {
  if (!e) return;
  const { layout2d: o, cssSize: i, theme: s, redUp: u, borders: c, selectedSymbol: h } = n, g = ir(r.pitch, Sa, tp);
  if (o.stockRects.length === 0 || g <= 2e-3) {
    e.style.display !== "none" && (e.style.display = "none"), e.width !== 1 && (e.width = 1, e.height = 1), t.current = "";
    return;
  }
  e.style.display = "block", e.style.opacity = g >= 0.998 ? "1" : String(g);
  const m = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), y = Math.max(1, Math.floor(i.w * m)), k = Math.max(1, Math.floor(i.h * m)), p = 1 / Math.max(0.2, ai(r)), x = i.w / 2 - (n.layout3d.origin.x + r.tx) * p, a = i.h / 2 - (n.layout3d.origin.y + r.tz) * p, d = `${x.toFixed(2)}|${a.toFixed(2)}|${p.toFixed(4)}|${h}|${l ? l.symbol : ""}|${s.id}|${u}|${c}|${y}|${k}`;
  if (d === t.current) return;
  t.current = d, (e.width !== y || e.height !== k) && (e.width = y, e.height = k, e.style.width = `${i.w}px`, e.style.height = `${i.h}px`);
  const f = e.getContext("2d");
  f && Yh(f, {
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
const Qt = 5, sf = 800, fy = 60, dy = 320, hy = 150, py = 11, my = 1.6, ms = 240, gs = 160, gy = 6, yy = 4, vy = 24, ka = 3;
function wy(e) {
  return Math.max(1, Math.min(yy, vy / Math.max(1, e)));
}
function Ma(e, t) {
  const n = new OffscreenCanvas(Math.max(1, e), Math.max(1, t));
  return [n, n.getContext("2d")];
}
function xy(e, t, n, r, l) {
  const o = t.items;
  let i = 1 / 0, s = -1 / 0, u = 1 / 0, c = -1 / 0;
  for (let p = 0; p < n; p++) {
    const x = o[p], a = Ne(e, x.text, x.weight, x.size) / 2;
    i = Math.min(i, x.x - a), s = Math.max(s, x.x + a), u = Math.min(u, x.y - x.size * 0.6), c = Math.max(c, x.y + x.size * 0.6);
  }
  const h = ka * l, [g, m] = Ma(Math.ceil((s - i) * r) + h * 2, Math.ceil((c - u) * r) + h * 2), y = i - h / r, k = u - h / r;
  m.setTransform(r, 0, 0, r, -y * r, -k * r), m.textAlign = "center", m.textBaseline = "middle", m.fillStyle = hn, m.shadowColor = Ah, m.shadowBlur = t.shadow * l, m.shadowOffsetY = 0.6 * l;
  for (let p = 0; p < n; p++) {
    const x = o[p];
    m.font = At(x.weight, x.size), m.fillText(x.text, x.x, x.y);
  }
  return { cv: g, s: r, x0: y, y0: k, k: 1, n };
}
function Sy(e, t, n, r, l, o, i, s, u) {
  const c = ka * s, [h, g] = Ma(Math.ceil(e.w * r * i) + c * 2, Math.ceil(e.h * r * i) + c * 2), m = l + (e.x - l) * r - c / i, y = o + (e.y - o) * r - c / i;
  return g.setTransform(r * i, 0, 0, r * i, c - r * i * e.x, c - r * i * e.y), g.textAlign = "center", g.textBaseline = "middle", xa(g, e, n ? Dh : Oh, u, 0), g.font = At(t.weight, t.size), g.fillStyle = t.fill, g.fillText(t.text, t.x, t.y), { cv: h, s: i, x0: m, y0: y, k: r, n: 1 };
}
function ky(e, t, n, r, l) {
  const o = n ? t.change : null, i = t.trend;
  let s = 1 / 0, u = -1 / 0, c = 1 / 0, h = -1 / 0;
  if (o) {
    const x = Ne(e, o.text, o.weight, o.size);
    s = o.x - x, u = o.x, c = o.y - o.size * 0.6, h = o.y + o.size * 0.6;
  }
  for (let x = 0; i && x < i.length; x++) {
    const a = i[x], d = Ne(e, a.text, a.weight, a.size);
    s = Math.min(s, a.x), u = Math.max(u, a.x + d), c = Math.min(c, a.y - a.size * 0.6), h = Math.max(h, a.y + a.size * 0.6);
  }
  const g = ka * l, [m, y] = Ma(Math.ceil((u - s) * r) + g * 2, Math.ceil((h - c) * r) + g * 2), k = s - g / r, p = c - g / r;
  y.setTransform(r, 0, 0, r, -k * r, -p * r), y.textBaseline = "middle", o && (y.textAlign = o.align, y.font = At(o.weight, o.size), y.fillStyle = o.fill, y.shadowColor = "rgba(0, 0, 0, 0.55)", y.shadowBlur = 2 * l, y.shadowOffsetY = 0.5 * l, y.fillText(o.text, o.x, o.y), y.shadowColor = "transparent", y.shadowBlur = 0, y.shadowOffsetY = 0), y.textAlign = "left";
  for (let x = 0; i && x < i.length; x++) {
    const a = i[x];
    y.font = At(a.weight, a.size), y.fillStyle = a.fill, y.fillText(a.text, a.x, a.y);
  }
  return { cv: m, s: r, x0: k, y0: p, k: 1, n: (o ? 1 : 0) + (i ? i.length : 0) };
}
function ys(e, t, n, r) {
  if (!e || e.n !== r || Math.abs(n / e.k - 1) >= 0.04) return !1;
  const l = t / e.s;
  return l < 1.08 && l > 0.88;
}
function vs(e, t, n, r) {
  const l = r / t.s;
  e.setTransform(l * n.ax, l * n.ay, l * n.zx, l * n.zy, r * (n.e + n.ax * t.x0 + n.zx * t.y0), r * (n.f + n.ay * t.x0 + n.zy * t.y0)), e.drawImage(t.cv, 0, 0);
}
const uf = /* @__PURE__ */ new WeakMap(), My = /* @__PURE__ */ new WeakMap(), Ey = /* @__PURE__ */ new WeakMap(), _y = /* @__PURE__ */ new WeakMap(), Cy = /* @__PURE__ */ new WeakMap(), af = /* @__PURE__ */ new WeakMap(), cf = /* @__PURE__ */ new WeakMap(), ff = /* @__PURE__ */ new WeakMap();
function ws(e, t, n, r, l, o, i) {
  const s = n - o.x, u = r - o.y;
  if (!gn(t, s, l, u, i.w, i.h)) return !1;
  const c = Nt, h = Lt;
  if (!gn(t, s + 0.5, l, u, i.w, i.h)) return !1;
  const g = Nt, m = Lt;
  if (!gn(t, s - 0.5, l, u, i.w, i.h)) return !1;
  const y = g - Nt, k = m - Lt;
  if (!gn(t, s, l, u + 0.5, i.w, i.h)) return !1;
  const p = Nt, x = Lt;
  if (!gn(t, s, l, u - 0.5, i.w, i.h)) return !1;
  const a = p - Nt, d = x - Lt;
  return y * d - k * a <= 1e-9 ? !1 : (e.ax = y, e.ay = k, e.zx = a, e.zy = d, e.e = c - y * n - a * r, e.f = h - k * n - d * r, e.sx = Math.hypot(y, k), e.sy = Math.hypot(a, d), !0);
}
function Ry(e, t) {
  return et(py / Math.max(0.01, e * t), 1, my);
}
const Ty = {}, zy = () => ({ ax: 0, ay: 0, zx: 0, zy: 0, e: 0, f: 0, sx: 0, sy: 0 }), Ft = [];
let Yt = 0;
function xs() {
  return Ft[Yt] ?? (Ft[Yt] = { kind: 2, prio: 0, cost: 0, plane: zy(), k: 1, ax: 0, ay: 0, header: null, labels: null, key: Ty, n: 0 });
}
function df(e) {
  let t = 0;
  for (let n = 0; n < Yt; n++) Ft[n].prio >= e && (t += Ft[n].cost);
  return t;
}
const Py = (e, t) => Ft[t].prio - Ft[e].prio, wr = [], hf = Kh + 0.02;
function Ny(e, t, n, r, l, o, i, s, u, c) {
  const h = l.origin, g = (d, f) => c ? Math.abs(d - f) >= gy : d !== f, m = t.h / 2 / Math.tan(Ci / 2), y = 1 - ir(o.pitch, 1, Sa), k = t.w + ms, p = t.h + gs;
  Yt = 0;
  for (let d = 0; d < 2; d++) {
    const f = d === 0, S = f ? l.boards : l.subs;
    for (let v = 0; v < S.length; v++) {
      const C = S[v], R = C.rect, w = R.y + R.titleHeight / 2, z = R.x + R.width / 2, T = xs(), I = T.plane;
      if (!ws(I, r, z, w, hf, h, t)) continue;
      const b = I.ax * z + I.zx * w + I.e, V = I.ay * z + I.zy * w + I.f;
      if (b < -ms || b > k || V < -gs || V > p) continue;
      const U = Math.round(I.sx * 25);
      let de;
      if (f) {
        let te = af.get(C);
        (!te || g(te.q, U)) && af.set(C, te = { q: U, v: Uh(e, R, I.sx) }), de = te.v;
      } else {
        let te = cf.get(C);
        (!te || g(te.q, U)) && cf.set(C, te = { q: U, v: Wh(e, R, "") }), de = te.v;
      }
      const { pill: Y, name: K, change: P, trend: O } = de;
      if (Y && K) {
        const te = f ? Math.min(1 + (Ry(K.size, I.sx) - 1) * y, Math.max(1, (R.width - 6) / Y.w)) : 1;
        T.kind = f ? 0 : 3, T.prio = K.size * te * I.sy, T.cost = 3, T.k = te, T.ax = Y.x, T.ay = w, T.header = de, T.labels = null, T.key = C, T.n = 1, Yt++;
        const Ee = O ? O[0].x : P ? P.x - P.size * 5 : 1 / 0;
        if (te > 1 && Y.x + Y.w * te + 4 > Ee) continue;
      }
      if (f ? !P : !O) continue;
      const W = O ? (O[0].x + P.x) / 2 : P.x - P.size * 2, H = xs(), ee = H.plane;
      ws(ee, r, W, w, hf, h, t) && (H.kind = f ? 1 : 4, H.prio = (P ?? O[0]).size * ee.sy, H.cost = (f ? 1.4 : 0) + (O ? 3 : 0), H.k = 1, H.ax = 0, H.ay = 0, H.header = de, H.labels = null, H.key = C, H.n = (f ? 1 : 0) + (O ? O.length : 0), Yt++);
    }
  }
  const x = l.buildings;
  for (let d = 0; d < x.length; d++) {
    const f = x[d], S = f.rect, v = S.x + S.width / 2, C = S.y + S.height / 2, R = Math.max(0, f.h * i);
    if (!gn(r, v - h.x, R, C - h.y, t.w, t.h) || Nt < -ms || Nt > k || Lt < -gs || Lt > p || S.width * m / lp < 14) continue;
    const w = xs(), z = w.plane;
    if (!ws(z, r, v, C, R, h, t)) continue;
    const T = Math.round(z.sx * 25);
    let I = ff.get(f);
    (!I || g(I.q, T)) && ff.set(f, I = { q: T, v: Hh(e, S, z.sx, !1) });
    const b = I.v;
    if (b.items.length === 0) continue;
    let V = 0;
    for (const U of b.items) {
      const de = U.size * z.sy;
      de > V && (V = de);
    }
    w.kind = 2, w.prio = V, w.cost = b.items.length * 1.4, w.k = 1, w.ax = 0, w.ay = 0, w.header = null, w.labels = b, w.key = f, w.n = b.items.length, Yt++;
  }
  let a = s.current;
  if (df(a) > u) {
    wr.length = 0;
    for (let f = 0; f < Yt; f++) Ft[f].prio >= Qt && wr.push(f);
    wr.sort(Py);
    let d = 0;
    a = Qt;
    for (let f = 0; f < wr.length; f++)
      if (d += Ft[wr[f]].cost, d > u) {
        a = Ft[wr[f]].prio + 1e-3;
        break;
      }
  } else a > Qt && df(Math.max(Qt, a - 0.5)) <= u * 0.9 && (a = Math.max(Qt, a - 0.5));
  s.current = a;
  for (let d = 0; d < Yt; d++) {
    const f = Ft[d];
    if (f.prio < a) continue;
    const S = f.plane, v = wy(f.prio * n), C = S.sx * n * v;
    if (f.kind === 2) {
      const R = f.labels;
      let w = 0;
      for (let T = 0; T < R.items.length; T++) R.items[T].size * S.sy >= a && w++;
      if (w === 0) continue;
      let z = uf.get(f.key);
      ys(z, C, 1, w) || (z = xy(e, R, w, C, v)), uf.set(f.key, z), vs(e, z, S, n);
    } else if (f.kind === 1 || f.kind === 4) {
      const R = f.kind === 1 ? _y : Cy;
      let w = R.get(f.key);
      ys(w, C, 1, f.n) || (w = ky(e, f.header, f.kind === 1, C, v)), R.set(f.key, w), vs(e, w, S, n);
    } else {
      const R = f.kind === 0, w = R ? My : Ey;
      let z = w.get(f.key);
      ys(z, C, f.k, 1) || (z = Sy(f.header.pill, f.header.name, R, f.k, f.ax, f.ay, C, v, R ? 0.8 / S.sx : 0.7)), w.set(f.key, z), vs(e, z, S, n);
    }
  }
}
function Ly(e, t, n, r, l, o) {
  const i = (s, u, c) => {
    const h = Math.max(0, s.h * r), g = Math.min(0, s.h * r), m = s.x + s.w, y = s.z + s.d, k = [[s.x, s.z], [m, s.z], [m, y], [s.x, y]], p = [], x = [];
    for (const [a, d] of k) {
      if (!gn(n, a, h, d, t.w, t.h)) return;
      if (p.push(Nt, Lt), h > g) {
        if (!gn(n, a, g, d, t.w, t.h)) return;
        x.push(Nt, Lt);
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
const Fy = 236, Iy = 190, jy = [{ key: "0.6", label: "0.6x" }, { key: "1", label: "1x" }, { key: "1.6", label: "1.6x" }];
function Ss(e, t, n, r, l) {
  return e.width === r && e.height === l ? !1 : (e.width = r, e.height = l, e.style.width = t + "px", e.style.height = n + "px", !0);
}
const Ay = {
  layout3d: null,
  layout2d: null,
  cssSize: { w: 0, h: 0 },
  theme: null,
  redUp: !0,
  borders: !0,
  selectedSymbol: null
};
function Dy(e) {
  const { layout: t, layout2d: n, cssSize: r, theme: l, redUp: o, borders: i, isDark: s, selectedSymbol: u, onSelect: c, onOpen: h, onFallback: g, sizeLabel: m, gradient: y } = e, k = M.useRef(null), p = M.useRef(null), x = M.useRef(null), a = M.useRef(null), d = M.useRef(null), f = M.useRef(null), S = M.useRef(null), v = M.useRef({ ...ef }), C = M.useRef(null), R = M.useRef(null), w = M.useRef(null), z = M.useRef(null), T = M.useRef(null), I = M.useRef(null), b = M.useRef(0), V = M.useRef(""), U = M.useRef(Qt), de = M.useRef(!1), Y = M.useRef(-1), K = M.useRef(!1), P = M.useRef(dy), O = M.useRef(0), W = M.useRef(16.7), H = M.useRef(0), ee = M.useRef(0), te = M.useRef(0), [Ee, ot] = M.useState(0), [$e, ht] = M.useState(1), [Fn, ar] = M.useState(null), [Dt, Yl] = M.useState(!1), [ln, In] = M.useState(!1), it = M.useRef(null);
  it.current = { layout: t, layout2d: n, cssSize: r, theme: l, redUp: o, borders: i, isDark: s, selectedSymbol: u, hScale: $e };
  const pe = M.useCallback((F = !0) => {
    const A = S.current, $ = p.current, X = x.current, Z = a.current, J = it.current, se = J.cssSize;
    if (!A || !$ || !X || !Z || se.w <= 0 || se.h <= 0) return;
    const Ke = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), ge = Math.max(1, Math.floor(se.w * Ke)), Se = Math.max(1, Math.floor(se.h * Ke));
    let _t = Ss($, se.w, se.h, ge, Se);
    _t = Ss(X, se.w, se.h, ge, Se) || _t, _t = Ss(Z, se.w, se.h, ge, Se) || _t, _t && (F = !0, de.current = !1);
    const Ct = v.current;
    Object.assign(ef, Ct);
    const Ue = J.isDark ? vo.dark : vo.light, jn = ku(se, Ct), An = rp(jn, se, Ct, J.layout.world), Dn = ir(Ct.pitch, Sa, tp), Jr = Y.current, an = Jr >= 0 ? J.layout.buildings[Jr] : void 0, pr = J.selectedSymbol != null ? J.layout.bySymbol.get(J.selectedSymbol) : void 0;
    if (F) {
      Dn < 0.995 && A.draw({
        mvp: An,
        eye: jn.eye,
        clear: Ue.clear,
        light: Ue.light,
        side: Ue.side,
        fogNear: jn.D * 0.85,
        fogFar: jn.D * 2.2 + J.layout.world,
        fogAmt: Ue.fog,
        yScale: J.hScale,
        deep: J.layout.hMax * 1.7 * J.hScale,
        deepTint: Ue.deepTint,
        capAlpha: Ue.capAlpha,
        groundAlpha: Ue.groundAlpha,
        w: ge,
        h: Se
      });
      const ye = X.getContext("2d");
      if (!ye) return;
      ye.imageSmoothingQuality = "high", ye.setTransform(1, 0, 0, 1, 0, 0), ye.clearRect(0, 0, ge, Se);
      const $n = 1 - Math.min(1, Dn * 2.5);
      $n > 0.01 && (ye.globalAlpha = $n, Ny(ye, se, Ke, An, J.layout, Ct, J.hScale, U, K.current ? P.current : sf, K.current), ye.globalAlpha = 1);
    }
    const On = Dn < 0.998 && (an !== void 0 || pr !== void 0);
    if (On || de.current) {
      const ye = Z.getContext("2d");
      ye && (ye.setTransform(1, 0, 0, 1, 0, 0), ye.clearRect(0, 0, ge, Se), On && (ye.setTransform(Ke, 0, 0, Ke, 0, 0), ye.globalAlpha = 1 - Dn, Ly(ye, se, An, J.hScale, an, pr), ye.globalAlpha = 1)), de.current = On;
    }
    const Ge = Ay;
    Ge.layout3d = J.layout, Ge.layout2d = J.layout2d, Ge.cssSize = se, Ge.theme = J.theme, Ge.redUp = J.redUp, Ge.borders = J.borders, Ge.selectedSymbol = J.selectedSymbol, cy(d.current, V, Ge, Ct, (an == null ? void 0 : an.stock) ?? null);
  }, []), He = M.useCallback(() => {
    window.clearTimeout(H.current), K.current && (K.current = !1, U.current = Qt, pe());
  }, [pe]), kt = M.useCallback(() => {
    K.current || (K.current = !0, U.current = Qt, O.current = 0), window.clearTimeout(H.current), H.current = window.setTimeout(He, hy);
  }, [He]), Ot = M.useCallback((F) => {
    const A = O.current;
    if (O.current = F, !A || F - A > 250) return;
    const $ = F - A;
    $ < W.current && (W.current = $);
    const X = $ / W.current;
    X > 1.75 ? P.current = Math.max(fy, P.current * 0.55) : X < 1.35 && (P.current = Math.min(sf, P.current * 1.06 + 3));
  }, []), Mt = M.useCallback(() => {
    const F = it.current;
    return ay(F.layout, je, [Gt[0] - je[0], Gt[1] - je[1], Gt[2] - je[2]], F.hScale);
  }, []), cr = M.useCallback((F, A) => {
    const $ = it.current;
    return $.layout.buildings.length === 0 || $.cssSize.w <= 0 || $.cssSize.h <= 0 ? -1 : hs(F, A, $.cssSize, v.current, $.layout.world) ? Mt() : -1;
  }, [Mt]), $t = M.useCallback((F) => {
    var A;
    Y.current !== F && (Y.current = F, w.current = F >= 0 ? ((A = it.current.layout.buildings[F]) == null ? void 0 : A.stock.symbol) ?? null : null, pe(!1));
  }, [pe]), Et = M.useCallback(() => {
    z.current !== null && (z.current = null, ar(null));
  }, []), fr = M.useCallback((F, A) => {
    const $ = f.current;
    if (!$) return;
    const X = it.current.cssSize, Z = Math.round(Math.max(4, Math.min(F + 14, X.w - Fy))), J = Math.round(Math.max(4, Math.min(A + 14, X.h - Iy)));
    $.style.transform = `translate(${Z}px, ${J}px)`;
  }, []), Gr = M.useCallback((F) => {
    var Z;
    const A = it.current, $ = (Z = k.current) == null ? void 0 : Z.getBoundingClientRect();
    if (!$ || !hs(F.x - $.left, F.y - $.top, A.cssSize, v.current, A.layout.world)) return !1;
    const X = Mt() >= 0 ? op : of();
    return xo(X) ? (ps(X), F.gx = Do, F.gy = Mu, F.gz = Oo, !0) : !1;
  }, [Mt]), dr = M.useCallback((F, A) => {
    var se;
    const $ = C.current;
    if (!$) return;
    const X = v.current, Z = it.current, J = ir(X.pitch, qh, ep) >= 0.98;
    if ($.pan || J) {
      const Ke = $.pan ? (se = k.current) == null ? void 0 : se.getBoundingClientRect() : void 0, ge = !!Ke && hs($.x - Ke.left, $.y - Ke.top, Z.cssSize, X, Z.layout.world), Se = ge && $.grab ? ($.gy - je[1]) / (Gt[1] - je[1]) : NaN;
      xo(Se) ? (ps(Se), $l = $.gx - Do, Hl = $.gz - Oo) : sy(ku(Z.cssSize, X), Z.cssSize, F, $.pan ? A : 0), uy(X, Z.layout);
      const _t = xo(Se) ? Se : ge ? of() : NaN;
      $.grab = $.pan && xo(_t), $.grab && (ps(_t), $.gx = Do + $l, $.gy = Mu, $.gz = Oo + Hl);
    } else
      X.yaw -= F * qg, X.pitch = Math.max(Gg, Math.min(Jh, X.pitch + A * ey));
    kt(), Et(), pe();
  }, [pe, Et, kt]), on = M.useCallback((F, A) => {
    const $ = k.current;
    if (!$) return;
    const X = $.getBoundingClientRect(), Z = cr(F - X.left, A - X.top);
    $t(Z);
    const J = Z >= 0 ? it.current.layout.buildings[Z] : null;
    if (!J) {
      Et();
      return;
    }
    z.current !== J.stock.symbol && (z.current = J.stock.symbol, ar(J.stock)), fr(F - X.left, A - X.top);
  }, [Et, cr, fr, $t]), Ri = M.useCallback((F) => {
    b.current = 0;
    const A = T.current, $ = I.current;
    T.current = null, I.current = null, C.current ? A && (A.dx !== 0 || A.dy !== 0) && (dr(A.dx, A.dy), Ot(F)) : $ && on($.x, $.y);
  }, [dr, on, Ot]), sn = M.useCallback((F) => {
    te.current = 0;
    const A = ee.current;
    if (ee.current = 0, !A) return;
    const $ = v.current;
    $.dist = Math.max(Jc, Math.min(qc, $.dist * Math.exp(A * ty))), kt(), pe(), Ot(F);
  }, [pe, kt, Ot]);
  M.useEffect(() => {
    const F = p.current;
    if (!F) return;
    const A = Kg(F);
    if (!A) {
      In(!0);
      return;
    }
    S.current = A;
    const $ = (Z) => {
      Z.preventDefault(), S.current = null, In(!0);
    }, X = () => {
      In(!1), ot((Z) => Z + 1);
    };
    return F.addEventListener("webglcontextlost", $), F.addEventListener("webglcontextrestored", X), () => {
      F.removeEventListener("webglcontextlost", $), F.removeEventListener("webglcontextrestored", X), S.current === A && (S.current = null), A.dispose();
    };
  }, [Ee]), M.useEffect(() => {
    var F;
    (F = S.current) == null || F.setScene(bg(t, l, o, i, s ? vo.dark : vo.light));
  }, [t, l, o, i, s, Ee]), M.useEffect(() => {
    pe();
  }, [t, l, o, i, s, $e, r.w, r.h, Ee, pe]), M.useEffect(() => {
    const F = w.current;
    if (F == null) return;
    const A = t.bySymbol.get(F), $ = A ? t.buildings.indexOf(A) : -1;
    $t($), A && z.current === F && ar(A.stock);
  }, [t, $t]), M.useEffect(() => {
    pe(!1);
  }, [u, pe]), M.useEffect(() => {
    const F = p.current;
    if (!F) return;
    const A = ($) => {
      $.preventDefault(), ee.current += $.deltaY * ($.deltaMode === 1 ? 33 : 1), te.current || (te.current = requestAnimationFrame(sn));
    };
    return F.addEventListener("wheel", A, { passive: !1 }), () => {
      F.removeEventListener("wheel", A), cancelAnimationFrame(te.current), te.current = 0;
    };
  }, [sn]), M.useEffect(() => {
    if (!Dt) return;
    let F = 0, A = 0;
    const $ = (X) => {
      A && (v.current.yaw += Math.min(0.05, (X - A) / 1e3) * ny), A = X, kt(), pe(), Ot(X), F = requestAnimationFrame($);
    };
    return F = requestAnimationFrame($), () => {
      cancelAnimationFrame(F), He();
    };
  }, [Dt, pe, kt, Ot, He]), M.useEffect(() => () => {
    cancelAnimationFrame(b.current), window.clearTimeout(H.current);
  }, []);
  const Ql = (F) => {
    if (ln || F.button !== 0 && F.button !== 1 && F.button !== 2) return;
    F.button === 1 && F.preventDefault();
    const A = { x: F.clientX, y: F.clientY, pan: F.button !== 0 || F.shiftKey, moved: !1, grab: !1, gx: 0, gy: 0, gz: 0 };
    A.grab = A.pan && Gr(A), C.current = A, T.current = null, Et();
    try {
      F.currentTarget.setPointerCapture(F.pointerId);
    } catch {
    }
  }, Ht = (F) => {
    if (ln) return;
    const A = C.current;
    if (A) {
      const $ = F.clientX - A.x, X = F.clientY - A.y;
      A.x = F.clientX, A.y = F.clientY, Math.abs($) + Math.abs(X) > 1.5 && (A.moved = !0);
      const Z = T.current;
      T.current = Z ? { dx: Z.dx + $, dy: Z.dy + X } : { dx: $, dy: X };
    } else
      I.current = { x: F.clientX, y: F.clientY };
    b.current || (b.current = requestAnimationFrame(Ri));
  }, hr = (F) => {
    const A = C.current;
    if (C.current = null, T.current = null, A && He(), !A || A.moved || ln) return;
    const $ = k.current;
    if (!$) return;
    const X = $.getBoundingClientRect(), Z = cr(F.clientX - X.left, F.clientY - X.top);
    if (Z < 0) {
      c(null);
      return;
    }
    const J = it.current.layout.buildings[Z].stock.symbol, se = Date.now();
    if (R.current && R.current.symbol === J && se - R.current.t < ry) {
      R.current = null, h(J);
      return;
    }
    R.current = { symbol: J, t: se }, $t(Z), c(J);
  }, Be = () => {
    C.current && He(), C.current = null, T.current = null;
  }, un = () => {
    I.current = null, $t(-1), Et();
  }, Zr = (F) => {
    const A = v.current;
    A.dist = Math.max(Jc, Math.min(qc, A.dist / F)), pe();
  }, Ti = () => {
    v.current = { ...np }, U.current = Qt, ht(1), pe();
  };
  return /* @__PURE__ */ E.jsxs(
    "div",
    {
      ref: k,
      style: { position: "absolute", inset: 0, overflow: "hidden" },
      onPointerLeave: un,
      children: [
        /* @__PURE__ */ E.jsx(
          "canvas",
          {
            ref: p,
            style: { display: "block", position: "absolute", left: 0, top: 0, cursor: ln ? "default" : "grab", touchAction: "none" },
            onPointerDown: Ql,
            onPointerMove: Ht,
            onPointerUp: hr,
            onPointerCancel: Be,
            onContextMenu: (F) => F.preventDefault()
          }
        ),
        /* @__PURE__ */ E.jsx("canvas", { ref: x, style: { display: "block", position: "absolute", left: 0, top: 0, pointerEvents: "none" } }),
        /* @__PURE__ */ E.jsx("canvas", { ref: a, style: { display: "block", position: "absolute", left: 0, top: 0, pointerEvents: "none" } }),
        /* @__PURE__ */ E.jsx("canvas", { ref: d, style: { display: "none", position: "absolute", left: 0, top: 0, pointerEvents: "none", opacity: 0 } }),
        ln && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", gap: 10, alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", fontSize: 12, textAlign: "center", padding: 20 }, children: [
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
        /* @__PURE__ */ E.jsx("div", { ref: f, style: { ...Xh, left: 0, top: 0, display: Fn ? "block" : "none" }, children: Fn && /* @__PURE__ */ E.jsx(
          Qh,
          {
            stock: Fn,
            pctLabel: "涨跌幅",
            sizeLabel: m,
            redUp: o,
            extra: ` · 楼高 ${Kr(Fn.pct)}`
          }
        ) }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, top: 10, zIndex: 12, display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ E.jsx("span", { style: { fontSize: 11, color: "rgba(148,163,184,0.85)" }, children: "高度" }),
          /* @__PURE__ */ E.jsx(Yn, { value: String($e), onChange: (F) => ht(Number(F)), options: jy, title: "楼高倍率" })
        ] }),
        /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, bottom: 40, display: "flex", flexDirection: "column", gap: 6, zIndex: 10 }, children: [
          /* @__PURE__ */ E.jsx(Jn, { label: "＋", title: "放大", onClick: () => Zr(1.25) }),
          /* @__PURE__ */ E.jsx(Jn, { label: "－", title: "缩小", onClick: () => Zr(0.8) }),
          /* @__PURE__ */ E.jsx(Jn, { label: "⌂", title: "还原视图", onClick: Ti }),
          /* @__PURE__ */ E.jsx(Jn, { label: Dt ? "◼" : "⟳", title: Dt ? "停止旋转" : "自动旋转", onClick: () => Yl((F) => !F) })
        ] }),
        /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 12, bottom: 26, zIndex: 10, fontSize: 10.5, color: "rgba(148,163,184,0.7)", pointerEvents: "none" }, children: "左键旋转 · 滚轮缩放 · 右键/中键平移 · 双击开雪球" }),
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
function Oy(e) {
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
function $y(e) {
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
    Math.abs(x.left - p.left) + Math.abs(x.top - p.top) + Math.abs(x.width - p.width) + Math.abs(x.height - p.height) > 6 && (i = !0, y(), e.style.position = "relative", e.style.left = "", e.style.top = "", e.style.width = "", e.style.height = "", e.style.maxHeight = "", n = Oy(e));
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
const Ea = "#ff5c5c", _a = "#42e08c", ip = "#94a3b8", Eu = "rgba(148, 163, 184, 0.12)", Zt = "rgba(148, 163, 184, 0.95)", sp = [
  ["MA5", "#e8e8e8"],
  ["MA10", "#ffb74d"],
  ["MA20", "#ba68c8"],
  ["MA60", "#64b5f6"]
];
function _u(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e8 ? `${(e / 1e8).toFixed(2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function So(e, t) {
  const n = [];
  let r = 0;
  for (let l = 0; l < e.length; l++)
    r += e[l], l >= t && (r -= e[l - t]), n.push(l >= t - 1 ? r / t : null);
  return n;
}
function Hy(e) {
  const t = e.split(".")[1];
  return t === "SH" ? "上海A股" : t === "BJ" ? "北京A股" : "深圳A股";
}
function up(e) {
  return e == null || Math.abs(e) < 1e-3 ? ip : e > 0 ? Ea : _a;
}
function ap(e, t) {
  return t ? up((e - t) / t * 100) : ip;
}
function By(e) {
  return e == null ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(2)}%`;
}
function ks(e) {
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
function Uy(e) {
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
function cp(e) {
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
function fp(e, t, n) {
  const r = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.width = Math.floor(t * r), e.height = Math.floor(n * r), e.style.width = `${t}px`, e.style.height = `${n}px`;
  const l = e.getContext("2d");
  return l ? (l.setTransform(r, 0, 0, r, 0, 0), l.clearRect(0, 0, t, n), l) : null;
}
function dp(e, t, n) {
  const r = e + 14, l = r + t - 6;
  return { top: r, bottom: l, y: (i) => l - (t - 6) * (n > 0 ? Math.max(0, i) / n : 0) };
}
function Wy({ api: e, stock: t, index: n, total: r, onPrev: l, onNext: o, onClose: i }) {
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
        const T = (V) => ((V == null ? void 0 : V.rows) || []).map((U) => ({
          datetime: String(U.datetime || U.time || ""),
          close: Number(U.close),
          volume: Number(U.volume) || 0
        })).filter((U) => Number.isFinite(U.close) && U.close > 0);
        let I = await e.klineMinute(S).catch(() => null), b = T(I);
        b.length === 0 && z.length > 0 && (I = await e.klineMinute(S, z[z.length - 1].date).catch(() => null), b = T(I)), f || k({ rows: b, prevClose: Number(I == null ? void 0 : I.prev_close) || null, date: (I == null ? void 0 : I.date) ?? null });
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
    return [So(f, 5), So(f, 10), So(f, 20), So(f, 60)];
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
              /* @__PURE__ */ E.jsx("button", { onClick: l, disabled: n <= 0, style: ks(n <= 0), title: "上一只 (←)", children: "←" }),
              /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.9)", fontFamily: "ui-monospace, monospace" }, children: [
                n + 1,
                " / ",
                r
              ] }),
              /* @__PURE__ */ E.jsx("button", { onClick: o, disabled: n >= r - 1, style: ks(n >= r - 1), title: "下一只 (→)", children: "→" }),
              /* @__PURE__ */ E.jsx("span", { style: { flex: 1 } }),
              /* @__PURE__ */ E.jsx("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.85)" }, children: Hy(t.symbol) }),
              /* @__PURE__ */ E.jsx("button", { onClick: i, style: { ...ks(!1), width: 26 }, title: "关闭 (Esc)", children: "✕" })
            ] }),
            /* @__PURE__ */ E.jsxs("div", { style: { padding: "8px 14px 4px", flexShrink: 0 }, children: [
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }, children: [
                /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgba(148,163,184,0.9)" }, children: t.symbol }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 15 }, children: (c == null ? void 0 : c.name) || t.name }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 16 }, children: t.price > 0 ? t.price.toFixed(2) : "—" }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 13, color: up(t.pct) }, children: By(t.pct) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", fontSize: 11.5, color: "rgba(148,163,184,0.95)", marginTop: 3 }, children: [
                t.cap != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "市值 ",
                  wu(t.cap)
                ] }),
                (c == null ? void 0 : c.floatShares) != null && c.floatShares > 0 && a && /* @__PURE__ */ E.jsxs("span", { children: [
                  "流通值 ",
                  wu(c.floatShares * a.close)
                ] }),
                (a == null ? void 0 : a.volume) != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "成交量 ",
                  _u(a.volume)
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
                  [["half", "半年"], ["year", "一年"]].map(([f, S]) => /* @__PURE__ */ E.jsx("button", { onClick: () => m(f), style: Uy(g === f), children: S }, f)),
                  a && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: Zt, fontFamily: "ui-monospace, monospace" }, children: [
                    a.date,
                    " 开 ",
                    a.open.toFixed(2),
                    " 高 ",
                    a.high.toFixed(2),
                    " 低 ",
                    a.low.toFixed(2),
                    " 收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: a.close >= a.open ? Ea : _a }, children: a.close.toFixed(2) })
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { display: "flex", gap: 10, fontSize: 10.5, fontFamily: "ui-monospace, monospace", flexShrink: 0, paddingBottom: 2 }, children: sp.map(([f, S], v) => {
                  const C = d[v], R = C.length ? C[C.length - 1] : null;
                  return /* @__PURE__ */ E.jsxs("span", { style: { color: S }, children: [
                    f,
                    ": ",
                    R != null ? R.toFixed(2) : "—"
                  ] }, f);
                }) }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ E.jsx(Vy, { rows: x, mas: d, visible: p }) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0, paddingBottom: 4 }, children: [
                  /* @__PURE__ */ E.jsx("span", { style: { fontSize: 11.5, color: "rgba(148,163,184,0.9)" }, children: y != null && y.date ? `${y.date} 分时 (前复权)` : "分时" }),
                  y && y.rows.length > 0 && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: Zt, fontFamily: "ui-monospace, monospace" }, children: [
                    "收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: ap(y.rows[y.rows.length - 1].close, y.prevClose) }, children: y.rows[y.rows.length - 1].close.toFixed(2) }),
                    y.prevClose ? ` 计 ${_u(y.rows.reduce((f, S) => f + S.volume, 0))}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ E.jsx(by, { rows: (y == null ? void 0 : y.rows) || [], prevClose: (y == null ? void 0 : y.prevClose) ?? null, date: (y == null ? void 0 : y.date) ?? null }) })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function Vy({ rows: e, mas: t, visible: n }) {
  const r = M.useRef(null), l = M.useRef(null), o = cp(r), [i, s] = M.useState(null), u = M.useRef(null);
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
        let T = w - (w - f) * z, I = w + (S - w) * z;
        return T = Math.max(0, T), I = Math.min(e.length, I), I - T < 15 && (T = Math.max(0, w - 7.5), I = Math.min(e.length, T + 15)), I - T > e.length && (T = 0, I = e.length), { s: T, e: I };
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
      const x = fp(p, o.w, o.h);
      if (!x) return null;
      const a = g;
      if (a.length < 2)
        return x.fillStyle = Zt, x.font = "12px sans-serif", x.textAlign = "center", x.fillText("暂无日K数据", o.w / 2, o.h / 2), null;
      const d = Math.max(46, o.h * 0.22), f = o.h - d - 14, S = 8, C = o.w - S - 54, R = C / a.length, w = Math.max(1, Math.min(9, R * 0.66));
      let z = 1 / 0, T = -1 / 0;
      for (const Y of a)
        z = Math.min(z, Y.low), T = Math.max(T, Y.high);
      for (let Y = 0; Y < 4; Y++)
        for (let K = c; K < h; K++) {
          const P = t[Y][K];
          P != null && (z = Math.min(z, P), T = Math.max(T, P));
        }
      const I = (T - z) * 0.06;
      z -= I, T += I;
      const b = (Y) => 6 + (f - 12) * (1 - (Y - z) / (T - z));
      let V = 0;
      for (const Y of a) V = Math.max(V, Y.volume || 0);
      const U = dp(f, d, V);
      x.strokeStyle = Eu, x.fillStyle = Zt, x.font = "10px ui-monospace, monospace", x.textAlign = "left", x.lineWidth = 1;
      for (let Y = 0; Y <= 4; Y++) {
        const K = 6 + (f - 12) * Y / 4;
        x.beginPath(), x.moveTo(S, K), x.lineTo(S + C, K), x.stroke(), x.fillText((T - (T - z) * Y / 4).toFixed(2), S + C + 4, K + 3);
      }
      const de = Math.max(1, Math.ceil(a.length / 6));
      x.textAlign = "center";
      for (let Y = 0; Y < a.length; Y += de) {
        const K = S + R * (Y + 0.5);
        x.beginPath(), x.moveTo(K, 6), x.lineTo(K, f), x.strokeStyle = Eu, x.stroke(), x.fillStyle = Zt, x.fillText(a[Y].date.slice(5), K, f + 10);
      }
      for (let Y = 0; Y < a.length; Y++) {
        const K = a[Y], P = S + R * (Y + 0.5), O = K.close >= K.open, W = O ? Ea : _a;
        x.strokeStyle = W, x.fillStyle = W, x.beginPath(), x.moveTo(P, b(K.high)), x.lineTo(P, b(K.low)), x.stroke();
        const H = b(K.open), ee = b(K.close), te = Math.min(H, ee), Ee = Math.max(1, Math.abs(ee - H));
        x.fillRect(P - w / 2, te, w, Ee), x.fillStyle = O ? "rgba(255,92,92,0.55)" : "rgba(66,224,140,0.55)";
        const ot = U.y(K.volume || 0);
        x.fillRect(P - w / 2, ot, w, U.bottom - ot);
      }
      return t.forEach((Y, K) => {
        x.strokeStyle = sp[K][1], x.lineWidth = 1.2, x.beginPath();
        let P = !1;
        for (let O = 0; O < a.length; O++) {
          const W = Y[c + O];
          if (W == null) {
            P = !1;
            continue;
          }
          const H = S + R * (O + 0.5), ee = b(W);
          P ? x.lineTo(H, ee) : (x.moveTo(H, ee), P = !0);
        }
        x.stroke();
      }), x.fillStyle = Zt, x.textAlign = "left", x.fillText(_u(V), S + C + 4, U.bottom - 2), null;
    })()
  ] });
}
function by({ rows: e, prevClose: t, date: n }) {
  const r = M.useRef(null), l = M.useRef(null), o = cp(r);
  return M.useEffect(() => {
    var S, v, C, R;
    const i = l.current;
    if (!i || o.w < 60 || o.h < 60) return;
    const s = fp(i, o.w, o.h);
    if (!s) return;
    if (e.length < 2) {
      s.fillStyle = Zt, s.font = "12px sans-serif", s.textAlign = "center", s.fillText("暂无分时数据", o.w / 2, o.h / 2);
      return;
    }
    const u = t ?? e[0].close, c = Math.max(46, o.h * 0.22), h = o.h - c - 14, g = 8, y = o.w - g - 54, k = Math.max(...e.map((w) => Math.abs(w.close - u)), u * 0.015) * 1.15, p = (w) => 6 + (h - 12) * (1 - (w - (u - k)) / (2 * k));
    let x = 0;
    for (const w of e) x = Math.max(x, w.volume || 0);
    const a = dp(h, c, x), d = (w) => g + y * w / (e.length - 1);
    s.font = "10px ui-monospace, monospace", s.lineWidth = 1;
    for (let w = 0; w <= 4; w++) {
      const z = 6 + (h - 12) * w / 4, T = u + k - 2 * k * w / 4, I = u > 0 ? (T - u) / u * 100 : 0;
      s.strokeStyle = Eu, s.beginPath(), s.moveTo(g, z), s.lineTo(g + y, z), s.stroke(), s.fillStyle = ap(T, u), s.textAlign = "left", s.fillText(T.toFixed(2), g + y + 4, z + 3), s.fillStyle = Zt, s.textAlign = "right", s.fillText(`${I > 0 ? "+" : ""}${I.toFixed(2)}%`, g - 2, z + 3), s.textAlign = "left";
    }
    s.strokeStyle = "rgba(148,163,184,0.5)", s.setLineDash([4, 4]), s.beginPath(), s.moveTo(g, p(u)), s.lineTo(g + y, p(u)), s.stroke(), s.setLineDash([]);
    for (let w = 0; w < e.length; w++) {
      const z = w === 0 ? e[w].close >= u : e[w].close >= e[w - 1].close;
      s.fillStyle = z ? "rgba(255,92,92,0.6)" : "rgba(66,224,140,0.6)";
      const T = d(w), I = Math.max(1, y / e.length * 0.7), b = a.y(e[w].volume || 0);
      s.fillRect(T - I / 2, b, I, a.bottom - b);
    }
    s.strokeStyle = "#4ade80", s.lineWidth = 1.3, s.beginPath(), e.forEach((w, z) => {
      const T = d(z), I = p(w.close);
      z === 0 ? s.moveTo(T, I) : s.lineTo(T, I);
    }), s.stroke(), s.lineTo(g + y, p(u)), s.lineTo(g, p(u)), s.closePath(), s.fillStyle = "rgba(74, 222, 128, 0.08)", s.fill(), s.fillStyle = Zt, s.textAlign = "center";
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
const hp = "tsp-heatmap.";
function Yy(e, t, n) {
  const r = Wt(e, t);
  return n.indexOf(r) >= 0 ? r : t;
}
function Wt(e, t) {
  try {
    const n = localStorage.getItem(hp + e);
    return n == null ? t : JSON.parse(n);
  } catch {
    return t;
  }
}
function Ut(e, t) {
  try {
    localStorage.setItem(hp + e, JSON.stringify(t));
  } catch {
  }
}
const ko = [
  { key: "today", label: "今日", days: 0 },
  { key: "d5", label: "5日", days: 6 },
  { key: "d10", label: "10日", days: 11 },
  { key: "d30", label: "30日", days: 31 },
  { key: "y1", label: "一年", days: 250 }
], Ms = { industry: "行业", concept: "概念" }, pf = [
  { label: "全部", min: null, max: null },
  { label: "±3%", min: -3, max: 3 },
  { label: "±5%", min: -5, max: 5 },
  { label: "0~5%", min: 0, max: 5 },
  { label: "5~10%", min: 5, max: 10 },
  { label: "-5~0%", min: -5, max: 0 },
  { label: "-10~-5%", min: -10, max: -5 }
], mf = 1, gf = 8;
function yf(e) {
  const [t, n] = e.split(".");
  return `https://xueqiu.com/S/${n === "SH" ? "SH" : n === "BJ" ? "BJ" : "SZ"}${t}`;
}
function Qy({ api: e }) {
  const [t, n] = M.useState(() => Gm("heatmap.theme")), [r, l] = M.useState(() => ns());
  M.useEffect(() => {
    if (t === "host")
      return l(ns()), Jm(() => l(ns()));
  }, [t]);
  const o = t === "host" ? r : t === "dark", [i, s] = M.useState(() => Wt("scope", "all")), [u, c] = M.useState(() => Wt("dimension", "industry")), [h, g] = M.useState(() => Yy("period", "today", ko.map((_) => _.key))), [m, y] = M.useState(() => Ag(Wt("sizeMode", "float"))), [k, p] = M.useState(() => Wt("colorMode", "red_up")), [x, a] = M.useState(() => Wt("themeId", "classic")), [d, f] = M.useState(() => Wt("borders", !0)), [S, v] = M.useState(() => Wt("autoRefresh", !0)), [C, R] = M.useState(() => Wt("viewMode", "2d") === "3d"), [w, z] = M.useState({ width: 0, height: 0 }), [T, I] = M.useState("all"), [b, V] = M.useState(0), [U, de] = M.useState(null);
  M.useEffect(() => void Ut("scope", i), [i]), M.useEffect(() => void Ut("dimension", u), [u]), M.useEffect(() => void Ut("period", h), [h]), M.useEffect(() => void Ut("sizeMode", m), [m]), M.useEffect(() => void Ut("colorMode", k), [k]), M.useEffect(() => void Ut("themeId", x), [x]), M.useEffect(() => void Ut("borders", d), [d]), M.useEffect(() => void Ut("autoRefresh", S), [S]), M.useEffect(() => void Ut("viewMode", C ? "3d" : "2d"), [C]);
  const [Y, K] = M.useState(null), [P, O] = M.useState([]), W = M.useRef(0), [H, ee] = M.useState(null), [te, Ee] = M.useState(null), [ot, $e] = M.useState(!0), [ht, Fn] = M.useState(""), [ar, Dt] = M.useState(0), [Yl, ln] = M.useState(null), [In, it] = M.useState({}), [pe, He] = M.useState(""), [kt, Ot] = M.useState({}), [Mt, cr] = M.useState({}), $t = M.useRef(0), Et = M.useCallback(async () => {
    $e(!0), Fn("");
    try {
      const [_, L, D] = await Promise.all([
        Uc(e),
        bc(e),
        hg(e)
      ]);
      ee(L), Ee(D), K(_.asOf), Dt(Date.now()), W.current = Date.now(), O(_.stocks), Dt(Date.now());
      const j = _.stocks.filter((Q) => !Q.name || Q.name === Q.symbol).map((Q) => Q.symbol);
      j.length > 0 && cg(e, j).then((Q) => {
        Q.size > 0 && O((G) => dg(G, Q));
      });
    } catch (_) {
      Fn((_ == null ? void 0 : _.message) || String(_));
    } finally {
      $e(!1);
    }
    try {
      const _ = await e.extDataList(), L = _ == null ? void 0 : _.items;
      Ot({
        industry: Wc(L, "industry") ?? void 0,
        concept: Wc(L, "concept") ?? void 0
      });
    } catch {
      Ot({});
    }
  }, [e]), [fr, Gr] = M.useState("刷新"), dr = M.useRef(!1), on = M.useCallback(async () => {
    const _ = Date.now();
    if (!(_ - $t.current < 2e3)) {
      $t.current = _;
      try {
        const L = await Uc(e);
        K(L.asOf), Dt(Date.now()), W.current = Date.now(), O(fg(L.stocks)), Dt(_);
      } catch {
      }
    }
  }, [e]), Ri = M.useCallback(async () => {
    if (dr.current) return;
    dr.current = !0, Gr("刷新中…");
    const _ = Date.now();
    try {
      await on();
    } finally {
      const L = Math.max(0, 600 - (Date.now() - _));
      window.setTimeout(() => {
        Gr("✓ 已刷新 " + (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)), window.setTimeout(() => {
          dr.current = !1, Gr("刷新");
        }, 1500);
      }, L);
    }
  }, [on]), sn = pf[b], Ql = M.useMemo(
    () => ag(P, Mt[u] || null, u),
    [P, Mt, u]
  ), Ht = M.useMemo(
    () => Ql.filter((_) => gg(_.symbol, i, te)),
    [Ql, i, te]
  ), hr = h === "today" ? void 0 : In[`${h}:${i}`], Be = M.useMemo(
    () => Ht.flatMap((_) => {
      const L = h === "today" ? _.pct : (hr == null ? void 0 : hr.get(_.symbol)) ?? _.pct;
      return L == null ? [] : T === "up" && L <= br ? [] : T === "down" && L >= -br ? [] : sn.min != null && L < sn.min ? [] : sn.max != null && L > sn.max ? [] : U && (U.level === 1 ? (_.industry1 || null) !== U.name : _.industry !== U.name) ? [] : [L === _.pct ? _ : { ..._, pct: L }];
    }),
    [Ht, h, hr, T, sn, U]
  ), un = M.useMemo(() => {
    const _ = Dg(m), L = Sg(Be, _), D = L.reduce((Ze, Un) => Ze + Un.value, 0);
    if (D <= 0 || w.width <= 0) return L;
    const j = 24 * 16 / (w.width * w.height);
    if (!L.some((Ze) => Ze.value / D < j)) return L;
    const Q = /* @__PURE__ */ new Set(), G = [];
    let We = 0;
    for (const Ze of L)
      if (!(Ze.value / D >= j))
        for (const Un of Ze.subs)
          for (const Bt of Un.stocks)
            Q.has(Bt.symbol) || (Q.add(Bt.symbol), G.push(Bt), We += Bt._v);
    const Rt = {
      name: "其他",
      subs: [{ name: "其他", full: "其他", stocks: G, value: We }],
      value: We,
      nest: !1
    };
    return [...L.filter((Ze) => Ze.value / D >= j), Rt];
  }, [Be, m, w]), Zr = M.useMemo(() => un.reduce((_, L) => _ + L.subs.length, 0), [un]), Ti = M.useMemo(
    () => [...new Set(Ht.map((_) => _.industry).filter((_) => !!_))].sort(
      (_, L) => _.localeCompare(L, "zh-CN")
    ),
    [Ht]
  ), F = M.useMemo(() => {
    const _ = [...yg];
    if (te) {
      _.push({ key: "wl:__all__", label: "自选(全部)" });
      for (const L of te.groups) _.push({ key: `wl:${L.id}`, label: `自选·${L.name}` });
    }
    return _;
  }, [te]), A = kt[u], $ = Mt[u] != null;
  M.useEffect(() => {
    po(Z.current) || Et();
  }, [Et]), M.useEffect(() => {
    const _ = window.setInterval(() => {
      !po(Z.current) && gr() && bc(e).then(ee);
    }, 3e4);
    return () => window.clearInterval(_);
  }, [e]), M.useEffect(() => {
    if (!S) {
      ln(null);
      return;
    }
    let _ = 0, L = 0, D = !1;
    const Q = mg(() => {
      L || (L = window.setTimeout(() => {
        L = 0, !(D || po(Z.current)) && (!gr() && W.current || on());
      }, gr() ? 1200 : 3e5));
    }, (G) => {
      D || (ln(G), !G && !_ ? _ = window.setInterval(() => {
        !po(Z.current) && gr() && on();
      }, 15e3) : G && _ && (window.clearInterval(_), _ = 0));
    });
    return () => {
      D = !0, Q.close(), L && window.clearTimeout(L), _ && window.clearInterval(_);
    };
  }, [S, on]), M.useEffect(() => {
    if (Mt[u]) return;
    const _ = kt[u];
    if (!_) return;
    let L = !1;
    return ig(e, _).then((D) => {
      L || cr((j) => ({ ...j, [u]: D }));
    }).catch(() => {
      L || cr((D) => ({ ...D, [u]: /* @__PURE__ */ new Map() }));
    }), () => {
      L = !0;
    };
  }, [e, u, Mt, kt]);
  const X = M.useMemo(() => Ht.map((_) => _.symbol).join(","), [Ht]);
  M.useEffect(() => {
    var j;
    if (h === "today" || In[`${h}:${i}`] || Ht.length === 0) return;
    const _ = ((j = ko.find((Q) => Q.key === h)) == null ? void 0 : j.days) ?? 0;
    if (!_) return;
    const L = X ? X.split(",") : [];
    let D = !1;
    return He("加载历史行情 0%"), pg(e, L, _, (Q, G) => {
      D || He(`加载历史行情 ${Math.round(Q / Math.max(1, G) * 100)}%`);
    }, () => D).then(({ map: Q, failedChunks: G, observedBars: We }) => {
      if (!(D || G < 0)) {
        if (Q.size === 0 && G > 0) {
          He("历史行情拉取失败, 将在下轮重试");
          return;
        }
        Q.size > 0 && it((Rt) => ({ ...Rt, [`${h}:${i}`]: Q })), G > 0 ? He(`部分历史数据缺失 (${G} 批失败)`) : _ > 90 && We > 0 && We < 200 ? He(`「一年」按近 ${We} 交易日计算(接口上限)`) : He("");
      }
    }), () => {
      D = !0;
    };
  }, [e, h, In, i, X]);
  const Z = M.useRef(null), J = M.useRef(null), se = M.useRef(null), Ke = M.useRef(null), [ge, Se] = M.useState({ x: 0, y: 0, scale: 1 }), [_t, Ct] = M.useState(!1), [Ue, jn] = M.useState(null), [An, Dn] = M.useState(null), [Jr, an] = M.useState({ cx: 0, cy: 0 }), [pr, On] = M.useState(null), [Ge, ye] = M.useState(null), $n = M.useRef({ stockRects: [], boardRects: [], subRects: [] }), Hn = M.useRef({ left: 0, top: 0 }), Bn = M.useMemo(() => Rg(un, w.width, w.height, d), [un, w, d]);
  $n.current = Bn;
  const Ca = M.useMemo(
    () => C && Bn.stockRects.length > 0 ? $g(Bn, Og(Be), w) : null,
    [C, Bn, Be, w]
  ), [Ra, pp] = M.useState(1), [mp, gp] = M.useState(!1);
  M.useEffect(() => {
    var G;
    const _ = Z.current, L = J.current;
    if (!_ || !L) return;
    const D = () => {
      L.style.zoom = "1", L.style.flexWrap = "nowrap";
      const We = getComputedStyle(L), Rt = parseFloat(We.paddingLeft) + parseFloat(We.paddingRight), Ze = L.scrollWidth, Un = Math.max(50, _.clientWidth - Rt);
      let Bt = 1;
      Ze > Un + 1 && Ze > 0 && (Bt = Math.max(0.7, (Un - 4) / Ze));
      const La = Ze * Bt > Un + 1;
      L.style.zoom = String(Bt), L.style.flexWrap = La ? "wrap" : "nowrap", pp(Bt), gp(La);
    };
    D();
    const j = new ResizeObserver(() => D());
    j.observe(_);
    const Q = new MutationObserver(() => D());
    return Q.observe(L, { childList: !0, subtree: !0, characterData: !0 }), (G = document.fonts) == null || G.ready.then(() => D()).catch(() => {
    }), () => {
      j.disconnect(), Q.disconnect();
    };
  }, []), M.useEffect(() => {
    const _ = se.current;
    if (!_) return;
    const L = new ResizeObserver((D) => {
      for (const Q of D) {
        const G = Q.contentRect;
        z({ width: Math.floor(G.width), height: Math.floor(G.height) });
      }
      const j = _.getBoundingClientRect();
      Hn.current = { left: j.left, top: j.top };
    });
    return L.observe(_), () => L.disconnect();
  }, []), M.useEffect(() => {
    Se((_) => yo(w.width, w.height, _.scale, _.x, _.y));
  }, [w]), M.useEffect(() => {
    Se({ x: 0, y: 0, scale: 1 });
  }, [U, i, u]);
  const Xl = Eg(x), pt = k === "red_up";
  M.useEffect(() => {
    const _ = Ke.current;
    if (!_ || C || w.width <= 0 || w.height <= 0) return;
    const L = window.requestAnimationFrame(() => {
      const D = _.getContext("2d");
      if (!D) return;
      const j = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), Q = Math.floor(w.width * j), G = Math.floor(w.height * j);
      (_.width !== Q || _.height !== G) && (_.width = Q, _.height = G, _.style.width = `${w.width}px`, _.style.height = `${w.height}px`);
      try {
        Yh(D, {
          layout: Bn,
          view: ge,
          cssWidth: w.width,
          cssHeight: w.height,
          theme: Xl,
          redUp: pt,
          borders: d,
          hoverStock: Ue,
          hoverHeader: An,
          selectedSymbol: pr
        });
      } catch {
      }
    });
    return () => window.cancelAnimationFrame(L);
  }, [Bn, ge, w, Xl, pt, d, Ue, An, pr, C]);
  const Ta = M.useCallback(
    (_, L) => ({
      x: (_ - Hn.current.left - ge.x) / ge.scale,
      y: (L - Hn.current.top - ge.y) / ge.scale
    }),
    [ge]
  ), Kl = M.useCallback(
    (_, L) => {
      const D = Ta(_, L);
      for (const j of $n.current.stockRects)
        if (D.x >= j.x && D.x <= j.x + j.width && D.y >= j.y && D.y <= j.y + j.height)
          return { stock: j, header: null, board: j.boardName, sub: j.subName };
      for (const j of $n.current.subRects)
        if (j.titleHeight > 0 && D.x >= j.x && D.x <= j.x + j.width && D.y >= j.y && D.y <= j.y + j.titleHeight)
          return { stock: null, header: { level: 2, name: j.full }, board: j.boardName, sub: j.full };
      for (const j of $n.current.boardRects)
        if (j.titleHeight > 0 && D.x >= j.x && D.x <= j.x + j.width && D.y >= j.y && D.y <= j.y + j.titleHeight)
          return { stock: null, header: { level: 1, name: j.name }, board: j.name, sub: null };
      return { stock: null, header: null, board: null, sub: null };
    },
    [Ta]
  ), qr = M.useRef(null), zi = M.useRef(null), Fe = M.useRef(0);
  M.useEffect(() => () => {
    Fe.current && window.clearTimeout(Fe.current);
  }, []);
  const yp = M.useCallback(
    (_) => {
      var L, D;
      _.button === 0 && (qr.current = { sx: _.clientX, sy: _.clientY, vx: ge.x, vy: ge.y, moved: !1 }, Ct(!0), (D = (L = _.target).setPointerCapture) == null || D.call(L, _.pointerId));
    },
    [ge]
  ), vp = M.useCallback(
    (_) => {
      const L = qr.current;
      if (L) {
        const j = _.clientX - L.sx, Q = _.clientY - L.sy;
        Math.abs(j) + Math.abs(Q) > 3 && (L.moved = !0), Se((G) => yo(w.width, w.height, G.scale, L.vx + j, L.vy + Q));
        return;
      }
      const D = Kl(_.clientX, _.clientY);
      jn((j) => {
        var Q;
        return (j == null ? void 0 : j.stock.symbol) === ((Q = D.stock) == null ? void 0 : Q.stock.symbol) ? j : D.stock;
      }), Dn(
        (j) => j && D.header && j.level === D.header.level && j.name === D.header.name ? j : D.header
      ), an({ cx: _.clientX - Hn.current.left, cy: _.clientY - Hn.current.top });
    },
    [Kl, w]
  ), wp = M.useCallback(
    (_) => {
      const L = qr.current;
      if (qr.current = null, Ct(!1), L && L.moved) return;
      const D = Kl(_.clientX, _.clientY);
      if (D.header)
        Fe.current && (window.clearTimeout(Fe.current), Fe.current = 0), de(
          (j) => j && j.level === D.header.level && j.name === D.header.name ? null : D.header
        );
      else if (D.stock) {
        const j = D.stock.stock.symbol, Q = Date.now(), G = zi.current;
        if (G && G.symbol === j && Q - G.t < 350) {
          zi.current = null, Fe.current && (window.clearTimeout(Fe.current), Fe.current = 0), window.open(yf(j), "_blank", "noopener");
          return;
        }
        zi.current = { symbol: j, t: Q }, On(j), Fe.current && window.clearTimeout(Fe.current), Fe.current = window.setTimeout(() => {
          Fe.current = 0, ye(Be.findIndex((We) => We.symbol === j));
        }, 330);
      } else D.board || (Fe.current && (window.clearTimeout(Fe.current), Fe.current = 0), On(null));
    },
    [Kl, Be]
  ), xp = M.useCallback(() => {
    qr.current = null, Ct(!1);
  }, []), Sp = M.useCallback(() => {
    jn(null), Dn(null), an({ cx: 0, cy: 0 });
  }, []);
  M.useEffect(() => {
    const _ = Ke.current;
    if (!_) return;
    const L = (D) => {
      D.preventDefault();
      const j = D.clientX - Hn.current.left, Q = D.clientY - Hn.current.top;
      Se((G) => {
        const We = Math.exp(-D.deltaY * 15e-4), Rt = Math.max(mf, Math.min(gf, G.scale * We));
        return Rt === G.scale ? G : yo(
          w.width,
          w.height,
          Rt,
          j - (j - G.x) * Rt / G.scale,
          Q - (Q - G.y) * Rt / G.scale
        );
      });
    };
    return _.addEventListener("wheel", L, { passive: !1 }), () => _.removeEventListener("wheel", L);
  }, [w, C]);
  const kp = M.useCallback(() => Se({ x: 0, y: 0, scale: 1 }), []), za = M.useCallback((_) => {
    Se((L) => {
      const D = Math.max(mf, Math.min(gf, L.scale * _));
      if (D === L.scale) return L;
      const j = w.width / 2, Q = w.height / 2;
      return yo(w.width, w.height, D, j - (j - L.x) * D / L.scale, Q - (Q - L.y) * D / L.scale);
    });
  }, [w]), Mp = _t ? "grabbing" : Ue || An ? "pointer" : "grab", Pa = (Ue == null ? void 0 : Ue.stock) || null, Na = _g(Xl, pt);
  return /* @__PURE__ */ E.jsxs("div", { ref: Z, style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: o ? "#10141b" : "#050505", color: "#e2e8f0", fontSize: 13, overflow: "hidden", filter: o ? void 0 : eg }, children: [
    /* @__PURE__ */ E.jsxs("div", { ref: J, style: { display: "flex", flexWrap: mp ? "wrap" : "nowrap", alignItems: "center", gap: 6, padding: "8px 10px", borderBottom: "1px solid rgba(148,163,184,0.18)", background: "#141821", zoom: Ra, whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ E.jsx(Mo, { value: i, onChange: (_) => {
        s(_), de(null);
      }, options: F, title: "市场范围" }),
      /* @__PURE__ */ E.jsx(
        Yn,
        {
          value: u,
          onChange: (_) => {
            _ !== u && (c(_), de(null));
          },
          options: [{ key: "industry", label: "按行业" }, { key: "concept", label: "按概念" }]
        }
      ),
      /* @__PURE__ */ E.jsx(
        Yn,
        {
          value: C ? "3d" : "2d",
          onChange: (_) => R(_ === "3d"),
          options: [{ key: "2d", label: "二维" }, { key: "3d", label: "三维" }],
          title: "渲染模式: 二维 treemap / 三维城市视图"
        }
      ),
      /* @__PURE__ */ E.jsx(
        Mo,
        {
          value: (U == null ? void 0 : U.level) === 2 ? U.name : "",
          onChange: (_) => de(_ ? { level: 2, name: _ } : null),
          options: [{ key: "", label: U ? "返回全部板块" : "聚焦板块…" }, ...Ti.map((_) => ({ key: _, label: _ }))],
          title: "板块下钻 (二级)"
        }
      ),
      /* @__PURE__ */ E.jsx(
        Yn,
        {
          value: h,
          onChange: (_) => {
            _ !== h && (g(_), He(""));
          },
          options: ko.map((_) => ({ key: _.key, label: _.label }))
        }
      ),
      pe && /* @__PURE__ */ E.jsx("span", { style: { color: "#f6d36d", fontSize: 11, whiteSpace: "nowrap" }, children: pe }),
      /* @__PURE__ */ E.jsx(Yn, { value: m, onChange: (_) => y(_), options: [{ key: "float", label: "流通市值" }, { key: "total", label: "总市值" }, { key: "amount", label: "成交额" }], title: "面积口径" }),
      /* @__PURE__ */ E.jsx(Yn, { value: T, onChange: (_) => I(_), options: [{ key: "all", label: "全部" }, { key: "up", label: "上涨" }, { key: "down", label: "下跌" }] }),
      /* @__PURE__ */ E.jsx(Mo, { value: String(b), onChange: (_) => V(Number(_)), options: pf.map((_, L) => ({ key: String(L), label: `涨跌 ${_.label}` })), title: "涨跌幅区间" }),
      /* @__PURE__ */ E.jsx(Yn, { value: k, onChange: (_) => p(_), options: [{ key: "red_up", label: "红涨绿跌" }, { key: "green_up", label: "绿涨红跌" }] }),
      /* @__PURE__ */ E.jsx(Mo, { value: x, onChange: a, options: vu.map((_) => ({ key: _.id, label: `配色·${_.name}` })), title: "配色主题" }),
      /* @__PURE__ */ E.jsx(vf, { checked: d, onChange: f, label: "边框" }),
      /* @__PURE__ */ E.jsx(vf, { checked: S, onChange: v, label: "实时刷新" }),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => void Ri(),
          disabled: fr !== "刷新",
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer", opacity: fr !== "刷新" ? 0.6 : 1 },
          title: "立即刷新快照",
          children: fr
        }
      ),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => {
            const _ = qm(t);
            n(_), Zm("heatmap.theme", _);
          },
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer" },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)",
          children: t === "host" ? "🖥 跟随面板" : o ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#e2e8f0" }, children: [
        pe && /* @__PURE__ */ E.jsx("span", { style: { color: "#f6d36d" }, children: pe }),
        !A && /* @__PURE__ */ E.jsxs("span", { style: { color: "#f6d36d" }, children: [
          "未找到",
          Ms[u],
          "数据(平铺展示)"
        ] }),
        A && !$ && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          Ms[u],
          "加载中…"
        ] }),
        /* @__PURE__ */ E.jsx("span", { style: { fontSize: 10, lineHeight: 1.35 }, children: Y ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
          "数据日 ",
          Y,
          /* @__PURE__ */ E.jsx("br", {}),
          "更新 ",
          ar ? zg(ar) : "--",
          " · ",
          /* @__PURE__ */ E.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: gr() ? Yl === !1 ? "#f59e0b" : "#22c55e" : "#8b93a3", display: "inline-block" } }),
            gr() ? Yl === !1 ? "轮询" : "实时中" : "已收盘"
          ] })
        ] }) : "" })
      ] })
    ] }),
    (H == null ? void 0 : H.breadth) && /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, padding: "6px 12px", borderBottom: "1px solid rgba(148,163,184,0.14)", background: "#12161e", fontSize: 12, zoom: Ra }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "上涨 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: bn(1, pt) }, children: H.breadth.up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 平 ",
          H.breadth.flat,
          " / "
        ] }),
        "下跌 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: bn(-1, pt) }, children: H.breadth.down })
      ] }),
      H.amount && /* @__PURE__ */ E.jsxs("span", { children: [
        "成交额 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: "#e2e8f0" }, children: Ih(H.amount.total) })
      ] }),
      H.limit && /* @__PURE__ */ E.jsxs("span", { children: [
        "涨停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: bn(1, pt) }, children: H.limit.limit_up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 炸板 ",
          H.limit.broken,
          " / "
        ] }),
        "跌停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: bn(-1, pt) }, children: H.limit.limit_down }),
        H.limit.max_boards > 0 && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " · 最高",
          H.limit.max_boards,
          "板"
        ] })
      ] }),
      H.emotion && /* @__PURE__ */ E.jsxs("span", { children: [
        "情绪 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: bn(H.emotion.score - 50, pt) }, children: H.emotion.score }),
        " ",
        /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.8)" }, children: H.emotion.label })
      ] }),
      H.indices && H.indices.length > 0 && /* @__PURE__ */ E.jsx("span", { style: { display: "flex", gap: 10, flexWrap: "wrap" }, children: H.indices.map((_) => {
        const L = typeof _.change_pct == "number" ? _.change_pct : null;
        return /* @__PURE__ */ E.jsxs("span", { children: [
          _.name || _.symbol,
          " ",
          /* @__PURE__ */ E.jsx("b", { style: { color: bn(L, pt) }, children: L == null ? "—" : Kr(L) })
        ] }, _.symbol);
      }) })
    ] }),
    ht && /* @__PURE__ */ E.jsxs("div", { style: { margin: "10px 12px 0", padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(239,68,68,0.35)", background: "rgba(239,68,68,0.08)", color: "#fca5a5", display: "flex", gap: 10, alignItems: "center" }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "快照加载失败: ",
        ht
      ] }),
      /* @__PURE__ */ E.jsx("button", { onClick: () => void Et(), style: Ky, children: "重试" })
    ] }),
    ot && P.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.8)" }, children: "加载全市场快照…" }),
    !ot && P.length === 0 && !ht && /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 8, alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", padding: 20, textAlign: "center" }, children: [
      /* @__PURE__ */ E.jsx("div", { children: "暂无市场快照数据" }),
      /* @__PURE__ */ E.jsx("div", { style: { fontSize: 12, opacity: 0.75 }, children: "请先在面板「数据」页完成一次日线同步; 或在「设置 → 数据源」启用行情源后重试。" })
    ] }),
    /* @__PURE__ */ E.jsxs(
      "div",
      {
        ref: se,
        style: { position: "relative", flex: 1, minHeight: 200, overflow: "hidden", paddingBottom: 26 },
        onPointerLeave: Sp,
        children: [
          !C && /* @__PURE__ */ E.jsx(
            "canvas",
            {
              ref: Ke,
              style: { display: "block", width: "100%", height: "100%", cursor: Mp, touchAction: "none" },
              onPointerDown: yp,
              onPointerMove: vp,
              onPointerUp: wp,
              onPointerCancel: xp
            }
          ),
          C && Ca && /* @__PURE__ */ E.jsx(
            Dy,
            {
              layout: Ca,
              layout2d: Bn,
              cssSize: { w: w.width, h: w.height },
              theme: Xl,
              redUp: pt,
              borders: d,
              isDark: o,
              selectedSymbol: pr,
              onSelect: On,
              onOpen: (_) => window.open(yf(_), "_blank", "noopener"),
              onFallback: () => R(!1),
              sizeLabel: is(m),
              gradient: Na
            }
          ),
          !C && Pa && /* @__PURE__ */ E.jsx(
            "div",
            {
              style: {
                ...Xh,
                left: Math.min(Jr.cx + 14, Math.max(0, w.width - 230)),
                top: Math.min(Jr.cy + 14, Math.max(0, w.height - 160))
              },
              children: /* @__PURE__ */ E.jsx(
                Qh,
                {
                  stock: Pa,
                  pctLabel: ko.find((_) => _.key === h).label,
                  sizeLabel: is(m),
                  redUp: pt
                }
              )
            }
          ),
          !C && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, bottom: 40, display: "flex", flexDirection: "column", gap: 6, zIndex: 10 }, children: [
            /* @__PURE__ */ E.jsx(Jn, { label: "＋", title: "放大", onClick: () => za(1.3) }),
            /* @__PURE__ */ E.jsx(Jn, { label: "－", title: "缩小", onClick: () => za(1 / 1.3) }),
            /* @__PURE__ */ E.jsx(Jn, { label: "⌂", title: "重置视图", onClick: kp })
          ] }),
          U && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 12, top: 10, zIndex: 10, display: "flex", gap: 8, alignItems: "center" }, children: /* @__PURE__ */ E.jsxs(
            "button",
            {
              onClick: () => de(null),
              style: { height: 26, padding: "0 12px", borderRadius: 999, border: "1px solid rgba(246,211,109,0.5)", background: "rgba(246,211,109,0.12)", color: "#f6d36d", fontSize: 12, cursor: "pointer" },
              children: [
                "◀ ",
                U.name,
                " · 点击返回全部"
              ]
            }
          ) }),
          !ot && P.length > 0 && Be.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.75)", fontSize: 13, pointerEvents: "none" }, children: "当前筛选条件下无个股" }),
          !C && /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", fontSize: 10.5, color: "rgba(148,163,184,0.85)" }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "-4%" }),
            /* @__PURE__ */ E.jsx("span", { style: { flex: 1, height: 8, borderRadius: 4, background: Na, opacity: 0.9 } }),
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "+4%" }),
            /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: 10 }, children: [
              Ms[u],
              " · 面积 = ",
              is(m),
              " · 板块标题: 加权涨幅 + ",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#fca5a5" }, children: "涨" }),
              "/",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#86efac" }, children: "跌" }),
              "家数 · ",
              Be.length,
              " 只 · ",
              un.length,
              " 板",
              Zr > un.length ? ` / ${Zr} 子板块` : ""
            ] })
          ] })
        ]
      }
    ),
    Ge != null && Be[Ge] && /* @__PURE__ */ E.jsx(
      Wy,
      {
        api: e,
        stock: Be[Ge],
        index: Ge,
        total: Be.length,
        onPrev: () => ye((_) => Math.max(0, (_ ?? 0) - 1)),
        onNext: () => ye((_) => Math.min(Be.length - 1, (_ ?? 0) + 1)),
        onClose: () => ye(null)
      }
    )
  ] });
}
const Xy = {
  height: 26,
  padding: "0 6px",
  borderRadius: 6,
  border: "1px solid rgba(148,163,184,0.3)",
  background: "#1a2029",
  color: "#e2e8f0",
  fontSize: 12,
  maxWidth: 180
};
function Mo({ value: e, onChange: t, options: n, title: r }) {
  return /* @__PURE__ */ E.jsx("select", { value: e, onChange: (l) => t(l.target.value), style: Xy, title: r, children: n.map((l) => /* @__PURE__ */ E.jsx("option", { value: l.key, children: l.label }, l.key)) });
}
function vf({ checked: e, onChange: t, label: n }) {
  return /* @__PURE__ */ E.jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, cursor: "pointer", color: "rgba(226,232,240,0.85)", userSelect: "none" }, children: [
    /* @__PURE__ */ E.jsx("input", { type: "checkbox", checked: e, onChange: (r) => t(r.target.checked), style: { accentColor: "var(--accent, #3b82f6)" } }),
    n
  ] });
}
const Ky = {
  height: 24,
  padding: "0 12px",
  borderRadius: 6,
  border: "1px solid rgba(252,165,165,0.5)",
  background: "transparent",
  color: "#fca5a5",
  fontSize: 12,
  cursor: "pointer"
};
function Gy(e, t) {
  e.style.position = "relative";
  const n = $y(e), r = (t == null ? void 0 : t.api) ?? (rs == null ? void 0 : rs.api), l = Nh(e);
  return l.render(/* @__PURE__ */ E.jsx(Qy, { api: r })), () => {
    n(), l.unmount();
  };
}
const Zy = {
  id: "tickflow.heatmap",
  apiVersion: 1,
  routes: [
    {
      id: "heatmap",
      path: "/heatmap",
      mount: Gy
    }
  ],
  navigation: [
    { id: "heatmap", routeId: "heatmap", label: "热力图", icon: "Activity" }
  ]
};
export {
  Zy as default
};
