var ca = { exports: {} }, ro = {}, fa = { exports: {} }, A = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Kr = Symbol.for("react.element"), Nf = Symbol.for("react.portal"), Pf = Symbol.for("react.fragment"), Tf = Symbol.for("react.strict_mode"), Lf = Symbol.for("react.profiler"), Rf = Symbol.for("react.provider"), jf = Symbol.for("react.context"), If = Symbol.for("react.forward_ref"), Df = Symbol.for("react.suspense"), Of = Symbol.for("react.memo"), Ff = Symbol.for("react.lazy"), Zu = Symbol.iterator;
function $f(e) {
  return e === null || typeof e != "object" ? null : (e = Zu && e[Zu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var da = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, pa = Object.assign, ha = {};
function qn(e, t, n) {
  this.props = e, this.context = t, this.refs = ha, this.updater = n || da;
}
qn.prototype.isReactComponent = {};
qn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
qn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function ma() {
}
ma.prototype = qn.prototype;
function Vi(e, t, n) {
  this.props = e, this.context = t, this.refs = ha, this.updater = n || da;
}
var Qi = Vi.prototype = new ma();
Qi.constructor = Vi;
pa(Qi, qn.prototype);
Qi.isPureReactComponent = !0;
var Ju = Array.isArray, ya = Object.prototype.hasOwnProperty, Ki = { current: null }, ga = { key: !0, ref: !0, __self: !0, __source: !0 };
function va(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) ya.call(t, r) && !ga.hasOwnProperty(r) && (l[r] = t[r]);
  var u = arguments.length - 2;
  if (u === 1) l.children = n;
  else if (1 < u) {
    for (var s = Array(u), c = 0; c < u; c++) s[c] = arguments[c + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in u = e.defaultProps, u) l[r] === void 0 && (l[r] = u[r]);
  return { $$typeof: Kr, type: e, key: o, ref: i, props: l, _owner: Ki.current };
}
function Uf(e, t) {
  return { $$typeof: Kr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Yi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Kr;
}
function Hf(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var qu = /\/+/g;
function ko(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Hf("" + e.key) : t.toString(36);
}
function wl(e, t, n, r, l) {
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
        case Kr:
        case Nf:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + ko(i, 0) : r, Ju(l) ? (n = "", e != null && (n = e.replace(qu, "$&/") + "/"), wl(l, t, n, "", function(c) {
    return c;
  })) : l != null && (Yi(l) && (l = Uf(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(qu, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Ju(e)) for (var u = 0; u < e.length; u++) {
    o = e[u];
    var s = r + ko(o, u);
    i += wl(o, t, n, s, l);
  }
  else if (s = $f(e), typeof s == "function") for (e = s.call(e), u = 0; !(o = e.next()).done; ) o = o.value, s = r + ko(o, u++), i += wl(o, t, n, s, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function nl(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return wl(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function Af(e) {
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
var Re = { current: null }, Sl = { transition: null }, Wf = { ReactCurrentDispatcher: Re, ReactCurrentBatchConfig: Sl, ReactCurrentOwner: Ki };
function wa() {
  throw Error("act(...) is not supported in production builds of React.");
}
A.Children = { map: nl, forEach: function(e, t, n) {
  nl(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return nl(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return nl(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Yi(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
A.Component = qn;
A.Fragment = Pf;
A.Profiler = Lf;
A.PureComponent = Vi;
A.StrictMode = Tf;
A.Suspense = Df;
A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Wf;
A.act = wa;
A.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = pa({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = Ki.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
    for (s in t) ya.call(t, s) && !ga.hasOwnProperty(s) && (r[s] = t[s] === void 0 && u !== void 0 ? u[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    u = Array(s);
    for (var c = 0; c < s; c++) u[c] = arguments[c + 2];
    r.children = u;
  }
  return { $$typeof: Kr, type: e.type, key: l, ref: o, props: r, _owner: i };
};
A.createContext = function(e) {
  return e = { $$typeof: jf, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Rf, _context: e }, e.Consumer = e;
};
A.createElement = va;
A.createFactory = function(e) {
  var t = va.bind(null, e);
  return t.type = e, t;
};
A.createRef = function() {
  return { current: null };
};
A.forwardRef = function(e) {
  return { $$typeof: If, render: e };
};
A.isValidElement = Yi;
A.lazy = function(e) {
  return { $$typeof: Ff, _payload: { _status: -1, _result: e }, _init: Af };
};
A.memo = function(e, t) {
  return { $$typeof: Of, type: e, compare: t === void 0 ? null : t };
};
A.startTransition = function(e) {
  var t = Sl.transition;
  Sl.transition = {};
  try {
    e();
  } finally {
    Sl.transition = t;
  }
};
A.unstable_act = wa;
A.useCallback = function(e, t) {
  return Re.current.useCallback(e, t);
};
A.useContext = function(e) {
  return Re.current.useContext(e);
};
A.useDebugValue = function() {
};
A.useDeferredValue = function(e) {
  return Re.current.useDeferredValue(e);
};
A.useEffect = function(e, t) {
  return Re.current.useEffect(e, t);
};
A.useId = function() {
  return Re.current.useId();
};
A.useImperativeHandle = function(e, t, n) {
  return Re.current.useImperativeHandle(e, t, n);
};
A.useInsertionEffect = function(e, t) {
  return Re.current.useInsertionEffect(e, t);
};
A.useLayoutEffect = function(e, t) {
  return Re.current.useLayoutEffect(e, t);
};
A.useMemo = function(e, t) {
  return Re.current.useMemo(e, t);
};
A.useReducer = function(e, t, n) {
  return Re.current.useReducer(e, t, n);
};
A.useRef = function(e) {
  return Re.current.useRef(e);
};
A.useState = function(e) {
  return Re.current.useState(e);
};
A.useSyncExternalStore = function(e, t, n) {
  return Re.current.useSyncExternalStore(e, t, n);
};
A.useTransition = function() {
  return Re.current.useTransition();
};
A.version = "18.3.1";
fa.exports = A;
var W = fa.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bf = W, Vf = Symbol.for("react.element"), Qf = Symbol.for("react.fragment"), Kf = Object.prototype.hasOwnProperty, Yf = Bf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Xf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Sa(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) Kf.call(t, r) && !Xf.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Vf, type: e, key: o, ref: i, props: l, _owner: Yf.current };
}
ro.Fragment = Qf;
ro.jsx = Sa;
ro.jsxs = Sa;
ca.exports = ro;
var x = ca.exports, ka = { exports: {} }, Ye = {}, xa = { exports: {} }, Ea = {};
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
  function t(C, R) {
    var I = C.length;
    C.push(R);
    e: for (; 0 < I; ) {
      var ee = I - 1 >>> 1, ie = C[ee];
      if (0 < l(ie, R)) C[ee] = R, C[I] = ie, I = ee;
      else break e;
    }
  }
  function n(C) {
    return C.length === 0 ? null : C[0];
  }
  function r(C) {
    if (C.length === 0) return null;
    var R = C[0], I = C.pop();
    if (I !== R) {
      C[0] = I;
      e: for (var ee = 0, ie = C.length, xn = ie >>> 1; ee < xn; ) {
        var U = 2 * (ee + 1) - 1, nr = C[U], Ge = U + 1, on = C[Ge];
        if (0 > l(nr, I)) Ge < ie && 0 > l(on, nr) ? (C[ee] = on, C[Ge] = I, ee = Ge) : (C[ee] = nr, C[U] = I, ee = U);
        else if (Ge < ie && 0 > l(on, I)) C[ee] = on, C[Ge] = I, ee = Ge;
        else break e;
      }
    }
    return R;
  }
  function l(C, R) {
    var I = C.sortIndex - R.sortIndex;
    return I !== 0 ? I : C.id - R.id;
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
  var s = [], c = [], p = 1, m = null, h = 3, S = !1, k = !1, g = !1, j = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, a = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function d(C) {
    for (var R = n(c); R !== null; ) {
      if (R.callback === null) r(c);
      else if (R.startTime <= C) r(c), R.sortIndex = R.expirationTime, t(s, R);
      else break;
      R = n(c);
    }
  }
  function v(C) {
    if (g = !1, d(C), !k) if (n(s) !== null) k = !0, ln(_);
    else {
      var R = n(c);
      R !== null && tr(v, R.startTime - C);
    }
  }
  function _(C, R) {
    k = !1, g && (g = !1, f(L), L = -1), S = !0;
    var I = h;
    try {
      for (d(R), m = n(s); m !== null && (!(m.expirationTime > R) || C && !de()); ) {
        var ee = m.callback;
        if (typeof ee == "function") {
          m.callback = null, h = m.priorityLevel;
          var ie = ee(m.expirationTime <= R);
          R = e.unstable_now(), typeof ie == "function" ? m.callback = ie : m === n(s) && r(s), d(R);
        } else r(s);
        m = n(s);
      }
      if (m !== null) var xn = !0;
      else {
        var U = n(c);
        U !== null && tr(v, U.startTime - R), xn = !1;
      }
      return xn;
    } finally {
      m = null, h = I, S = !1;
    }
  }
  var M = !1, N = null, L = -1, J = 5, $ = -1;
  function de() {
    return !(e.unstable_now() - $ < J);
  }
  function rn() {
    if (N !== null) {
      var C = e.unstable_now();
      $ = C;
      var R = !0;
      try {
        R = N(!0, C);
      } finally {
        R ? ft() : (M = !1, N = null);
      }
    } else M = !1;
  }
  var ft;
  if (typeof a == "function") ft = function() {
    a(rn);
  };
  else if (typeof MessageChannel < "u") {
    var kn = new MessageChannel(), Rt = kn.port2;
    kn.port1.onmessage = rn, ft = function() {
      Rt.postMessage(null);
    };
  } else ft = function() {
    j(rn, 0);
  };
  function ln(C) {
    N = C, M || (M = !0, ft());
  }
  function tr(C, R) {
    L = j(function() {
      C(e.unstable_now());
    }, R);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(C) {
    C.callback = null;
  }, e.unstable_continueExecution = function() {
    k || S || (k = !0, ln(_));
  }, e.unstable_forceFrameRate = function(C) {
    0 > C || 125 < C ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : J = 0 < C ? Math.floor(1e3 / C) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return h;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(C) {
    switch (h) {
      case 1:
      case 2:
      case 3:
        var R = 3;
        break;
      default:
        R = h;
    }
    var I = h;
    h = R;
    try {
      return C();
    } finally {
      h = I;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(C, R) {
    switch (C) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        C = 3;
    }
    var I = h;
    h = C;
    try {
      return R();
    } finally {
      h = I;
    }
  }, e.unstable_scheduleCallback = function(C, R, I) {
    var ee = e.unstable_now();
    switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? ee + I : ee) : I = ee, C) {
      case 1:
        var ie = -1;
        break;
      case 2:
        ie = 250;
        break;
      case 5:
        ie = 1073741823;
        break;
      case 4:
        ie = 1e4;
        break;
      default:
        ie = 5e3;
    }
    return ie = I + ie, C = { id: p++, callback: R, priorityLevel: C, startTime: I, expirationTime: ie, sortIndex: -1 }, I > ee ? (C.sortIndex = I, t(c, C), n(s) === null && C === n(c) && (g ? (f(L), L = -1) : g = !0, tr(v, I - ee))) : (C.sortIndex = ie, t(s, C), k || S || (k = !0, ln(_))), C;
  }, e.unstable_shouldYield = de, e.unstable_wrapCallback = function(C) {
    var R = h;
    return function() {
      var I = h;
      h = R;
      try {
        return C.apply(this, arguments);
      } finally {
        h = I;
      }
    };
  };
})(Ea);
xa.exports = Ea;
var Gf = xa.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zf = W, Ke = Gf;
function w(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var _a = /* @__PURE__ */ new Set(), Pr = {};
function wn(e, t) {
  Qn(e, t), Qn(e + "Capture", t);
}
function Qn(e, t) {
  for (Pr[e] = t, e = 0; e < t.length; e++) _a.add(t[e]);
}
var Mt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Jo = Object.prototype.hasOwnProperty, Jf = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, bu = {}, es = {};
function qf(e) {
  return Jo.call(es, e) ? !0 : Jo.call(bu, e) ? !1 : Jf.test(e) ? es[e] = !0 : (bu[e] = !0, !1);
}
function bf(e, t, n, r) {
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
function ed(e, t, n, r) {
  if (t === null || typeof t > "u" || bf(e, t, n, r)) return !0;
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
function je(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var _e = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  _e[e] = new je(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  _e[t] = new je(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  _e[e] = new je(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  _e[e] = new je(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  _e[e] = new je(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  _e[e] = new je(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  _e[e] = new je(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  _e[e] = new je(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  _e[e] = new je(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Xi = /[\-:]([a-z])/g;
function Gi(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Xi,
    Gi
  );
  _e[t] = new je(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Xi, Gi);
  _e[t] = new je(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Xi, Gi);
  _e[t] = new je(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  _e[e] = new je(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
_e.xlinkHref = new je("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  _e[e] = new je(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Zi(e, t, n, r) {
  var l = _e.hasOwnProperty(t) ? _e[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (ed(t, n, l, r) && (n = null), r || l === null ? qf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Lt = Zf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, rl = Symbol.for("react.element"), Mn = Symbol.for("react.portal"), Nn = Symbol.for("react.fragment"), Ji = Symbol.for("react.strict_mode"), qo = Symbol.for("react.profiler"), Ca = Symbol.for("react.provider"), za = Symbol.for("react.context"), qi = Symbol.for("react.forward_ref"), bo = Symbol.for("react.suspense"), ei = Symbol.for("react.suspense_list"), bi = Symbol.for("react.memo"), $t = Symbol.for("react.lazy"), Ma = Symbol.for("react.offscreen"), ts = Symbol.iterator;
function sr(e) {
  return e === null || typeof e != "object" ? null : (e = ts && e[ts] || e["@@iterator"], typeof e == "function" ? e : null);
}
var oe = Object.assign, xo;
function yr(e) {
  if (xo === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    xo = t && t[1] || "";
  }
  return `
` + xo + e;
}
var Eo = !1;
function _o(e, t) {
  if (!e || Eo) return "";
  Eo = !0;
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
    Eo = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? yr(e) : "";
}
function td(e) {
  switch (e.tag) {
    case 5:
      return yr(e.type);
    case 16:
      return yr("Lazy");
    case 13:
      return yr("Suspense");
    case 19:
      return yr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = _o(e.type, !1), e;
    case 11:
      return e = _o(e.type.render, !1), e;
    case 1:
      return e = _o(e.type, !0), e;
    default:
      return "";
  }
}
function ti(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Nn:
      return "Fragment";
    case Mn:
      return "Portal";
    case qo:
      return "Profiler";
    case Ji:
      return "StrictMode";
    case bo:
      return "Suspense";
    case ei:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case za:
      return (e.displayName || "Context") + ".Consumer";
    case Ca:
      return (e._context.displayName || "Context") + ".Provider";
    case qi:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case bi:
      return t = e.displayName || null, t !== null ? t : ti(e.type) || "Memo";
    case $t:
      t = e._payload, e = e._init;
      try {
        return ti(e(t));
      } catch {
      }
  }
  return null;
}
function nd(e) {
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
      return ti(t);
    case 8:
      return t === Ji ? "StrictMode" : "Mode";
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
function qt(e) {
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
function Na(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function rd(e) {
  var t = Na(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function ll(e) {
  e._valueTracker || (e._valueTracker = rd(e));
}
function Pa(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Na(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function jl(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function ni(e, t) {
  var n = t.checked;
  return oe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function ns(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = qt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Ta(e, t) {
  t = t.checked, t != null && Zi(e, "checked", t, !1);
}
function ri(e, t) {
  Ta(e, t);
  var n = qt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? li(e, t.type, n) : t.hasOwnProperty("defaultValue") && li(e, t.type, qt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function rs(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function li(e, t, n) {
  (t !== "number" || jl(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var gr = Array.isArray;
function Un(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + qt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function oi(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(w(91));
  return oe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function ls(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(w(92));
      if (gr(n)) {
        if (1 < n.length) throw Error(w(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: qt(n) };
}
function La(e, t) {
  var n = qt(t.value), r = qt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function os(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Ra(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ii(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Ra(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var ol, ja = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (ol = ol || document.createElement("div"), ol.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ol.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Tr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Sr = {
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
}, ld = ["Webkit", "ms", "Moz", "O"];
Object.keys(Sr).forEach(function(e) {
  ld.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Sr[t] = Sr[e];
  });
});
function Ia(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Sr.hasOwnProperty(e) && Sr[e] ? ("" + t).trim() : t + "px";
}
function Da(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Ia(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var od = oe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ui(e, t) {
  if (t) {
    if (od[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(w(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(w(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(w(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(w(62));
  }
}
function si(e, t) {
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
var ai = null;
function eu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var ci = null, Hn = null, An = null;
function is(e) {
  if (e = Gr(e)) {
    if (typeof ci != "function") throw Error(w(280));
    var t = e.stateNode;
    t && (t = so(t), ci(e.stateNode, e.type, t));
  }
}
function Oa(e) {
  Hn ? An ? An.push(e) : An = [e] : Hn = e;
}
function Fa() {
  if (Hn) {
    var e = Hn, t = An;
    if (An = Hn = null, is(e), t) for (e = 0; e < t.length; e++) is(t[e]);
  }
}
function $a(e, t) {
  return e(t);
}
function Ua() {
}
var Co = !1;
function Ha(e, t, n) {
  if (Co) return e(t, n);
  Co = !0;
  try {
    return $a(e, t, n);
  } finally {
    Co = !1, (Hn !== null || An !== null) && (Ua(), Fa());
  }
}
function Lr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = so(n);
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
  if (n && typeof n != "function") throw Error(w(231, t, typeof n));
  return n;
}
var fi = !1;
if (Mt) try {
  var ar = {};
  Object.defineProperty(ar, "passive", { get: function() {
    fi = !0;
  } }), window.addEventListener("test", ar, ar), window.removeEventListener("test", ar, ar);
} catch {
  fi = !1;
}
function id(e, t, n, r, l, o, i, u, s) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (p) {
    this.onError(p);
  }
}
var kr = !1, Il = null, Dl = !1, di = null, ud = { onError: function(e) {
  kr = !0, Il = e;
} };
function sd(e, t, n, r, l, o, i, u, s) {
  kr = !1, Il = null, id.apply(ud, arguments);
}
function ad(e, t, n, r, l, o, i, u, s) {
  if (sd.apply(this, arguments), kr) {
    if (kr) {
      var c = Il;
      kr = !1, Il = null;
    } else throw Error(w(198));
    Dl || (Dl = !0, di = c);
  }
}
function Sn(e) {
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
function Aa(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function us(e) {
  if (Sn(e) !== e) throw Error(w(188));
}
function cd(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Sn(e), t === null) throw Error(w(188));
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
        if (o === n) return us(l), e;
        if (o === r) return us(l), t;
        o = o.sibling;
      }
      throw Error(w(188));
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
        if (!i) throw Error(w(189));
      }
    }
    if (n.alternate !== r) throw Error(w(190));
  }
  if (n.tag !== 3) throw Error(w(188));
  return n.stateNode.current === n ? e : t;
}
function Wa(e) {
  return e = cd(e), e !== null ? Ba(e) : null;
}
function Ba(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Ba(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Va = Ke.unstable_scheduleCallback, ss = Ke.unstable_cancelCallback, fd = Ke.unstable_shouldYield, dd = Ke.unstable_requestPaint, ae = Ke.unstable_now, pd = Ke.unstable_getCurrentPriorityLevel, tu = Ke.unstable_ImmediatePriority, Qa = Ke.unstable_UserBlockingPriority, Ol = Ke.unstable_NormalPriority, hd = Ke.unstable_LowPriority, Ka = Ke.unstable_IdlePriority, lo = null, vt = null;
function md(e) {
  if (vt && typeof vt.onCommitFiberRoot == "function") try {
    vt.onCommitFiberRoot(lo, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var st = Math.clz32 ? Math.clz32 : vd, yd = Math.log, gd = Math.LN2;
function vd(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (yd(e) / gd | 0) | 0;
}
var il = 64, ul = 4194304;
function vr(e) {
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
function Fl(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var u = i & ~l;
    u !== 0 ? r = vr(u) : (o &= i, o !== 0 && (r = vr(o)));
  } else i = n & ~l, i !== 0 ? r = vr(i) : o !== 0 && (r = vr(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - st(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function wd(e, t) {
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
function Sd(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - st(o), u = 1 << i, s = l[i];
    s === -1 ? (!(u & n) || u & r) && (l[i] = wd(u, t)) : s <= t && (e.expiredLanes |= u), o &= ~u;
  }
}
function pi(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Ya() {
  var e = il;
  return il <<= 1, !(il & 4194240) && (il = 64), e;
}
function zo(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Yr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - st(t), e[t] = n;
}
function kd(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - st(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function nu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - st(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var G = 0;
function Xa(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Ga, ru, Za, Ja, qa, hi = !1, sl = [], Vt = null, Qt = null, Kt = null, Rr = /* @__PURE__ */ new Map(), jr = /* @__PURE__ */ new Map(), Ht = [], xd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function as(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Vt = null;
      break;
    case "dragenter":
    case "dragleave":
      Qt = null;
      break;
    case "mouseover":
    case "mouseout":
      Kt = null;
      break;
    case "pointerover":
    case "pointerout":
      Rr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      jr.delete(t.pointerId);
  }
}
function cr(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Gr(t), t !== null && ru(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function Ed(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return Vt = cr(Vt, e, t, n, r, l), !0;
    case "dragenter":
      return Qt = cr(Qt, e, t, n, r, l), !0;
    case "mouseover":
      return Kt = cr(Kt, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return Rr.set(o, cr(Rr.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, jr.set(o, cr(jr.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function ba(e) {
  var t = an(e.target);
  if (t !== null) {
    var n = Sn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Aa(n), t !== null) {
          e.blockedOn = t, qa(e.priority, function() {
            Za(n);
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
function kl(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = mi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ai = r, n.target.dispatchEvent(r), ai = null;
    } else return t = Gr(n), t !== null && ru(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function cs(e, t, n) {
  kl(e) && n.delete(t);
}
function _d() {
  hi = !1, Vt !== null && kl(Vt) && (Vt = null), Qt !== null && kl(Qt) && (Qt = null), Kt !== null && kl(Kt) && (Kt = null), Rr.forEach(cs), jr.forEach(cs);
}
function fr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, hi || (hi = !0, Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority, _d)));
}
function Ir(e) {
  function t(l) {
    return fr(l, e);
  }
  if (0 < sl.length) {
    fr(sl[0], e);
    for (var n = 1; n < sl.length; n++) {
      var r = sl[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Vt !== null && fr(Vt, e), Qt !== null && fr(Qt, e), Kt !== null && fr(Kt, e), Rr.forEach(t), jr.forEach(t), n = 0; n < Ht.length; n++) r = Ht[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Ht.length && (n = Ht[0], n.blockedOn === null); ) ba(n), n.blockedOn === null && Ht.shift();
}
var Wn = Lt.ReactCurrentBatchConfig, $l = !0;
function Cd(e, t, n, r) {
  var l = G, o = Wn.transition;
  Wn.transition = null;
  try {
    G = 1, lu(e, t, n, r);
  } finally {
    G = l, Wn.transition = o;
  }
}
function zd(e, t, n, r) {
  var l = G, o = Wn.transition;
  Wn.transition = null;
  try {
    G = 4, lu(e, t, n, r);
  } finally {
    G = l, Wn.transition = o;
  }
}
function lu(e, t, n, r) {
  if ($l) {
    var l = mi(e, t, n, r);
    if (l === null) Oo(e, t, r, Ul, n), as(e, r);
    else if (Ed(l, e, t, n, r)) r.stopPropagation();
    else if (as(e, r), t & 4 && -1 < xd.indexOf(e)) {
      for (; l !== null; ) {
        var o = Gr(l);
        if (o !== null && Ga(o), o = mi(e, t, n, r), o === null && Oo(e, t, r, Ul, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else Oo(e, t, r, null, n);
  }
}
var Ul = null;
function mi(e, t, n, r) {
  if (Ul = null, e = eu(r), e = an(e), e !== null) if (t = Sn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Aa(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Ul = e, null;
}
function ec(e) {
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
      switch (pd()) {
        case tu:
          return 1;
        case Qa:
          return 4;
        case Ol:
        case hd:
          return 16;
        case Ka:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Wt = null, ou = null, xl = null;
function tc() {
  if (xl) return xl;
  var e, t = ou, n = t.length, r, l = "value" in Wt ? Wt.value : Wt.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return xl = l.slice(e, 1 < r ? 1 - r : void 0);
}
function El(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function al() {
  return !0;
}
function fs() {
  return !1;
}
function Xe(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(o) : o[u]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? al : fs, this.isPropagationStopped = fs, this;
  }
  return oe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = al);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = al);
  }, persist: function() {
  }, isPersistent: al }), t;
}
var bn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, iu = Xe(bn), Xr = oe({}, bn, { view: 0, detail: 0 }), Md = Xe(Xr), Mo, No, dr, oo = oe({}, Xr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: uu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== dr && (dr && e.type === "mousemove" ? (Mo = e.screenX - dr.screenX, No = e.screenY - dr.screenY) : No = Mo = 0, dr = e), Mo);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : No;
} }), ds = Xe(oo), Nd = oe({}, oo, { dataTransfer: 0 }), Pd = Xe(Nd), Td = oe({}, Xr, { relatedTarget: 0 }), Po = Xe(Td), Ld = oe({}, bn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Rd = Xe(Ld), jd = oe({}, bn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Id = Xe(jd), Dd = oe({}, bn, { data: 0 }), ps = Xe(Dd), Od = {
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
}, Fd = {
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
}, $d = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Ud(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = $d[e]) ? !!t[e] : !1;
}
function uu() {
  return Ud;
}
var Hd = oe({}, Xr, { key: function(e) {
  if (e.key) {
    var t = Od[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = El(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Fd[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: uu, charCode: function(e) {
  return e.type === "keypress" ? El(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? El(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Ad = Xe(Hd), Wd = oe({}, oo, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), hs = Xe(Wd), Bd = oe({}, Xr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: uu }), Vd = Xe(Bd), Qd = oe({}, bn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Kd = Xe(Qd), Yd = oe({}, oo, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Xd = Xe(Yd), Gd = [9, 13, 27, 32], su = Mt && "CompositionEvent" in window, xr = null;
Mt && "documentMode" in document && (xr = document.documentMode);
var Zd = Mt && "TextEvent" in window && !xr, nc = Mt && (!su || xr && 8 < xr && 11 >= xr), ms = " ", ys = !1;
function rc(e, t) {
  switch (e) {
    case "keyup":
      return Gd.indexOf(t.keyCode) !== -1;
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
function lc(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Pn = !1;
function Jd(e, t) {
  switch (e) {
    case "compositionend":
      return lc(t);
    case "keypress":
      return t.which !== 32 ? null : (ys = !0, ms);
    case "textInput":
      return e = t.data, e === ms && ys ? null : e;
    default:
      return null;
  }
}
function qd(e, t) {
  if (Pn) return e === "compositionend" || !su && rc(e, t) ? (e = tc(), xl = ou = Wt = null, Pn = !1, e) : null;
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
      return nc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var bd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function gs(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!bd[e.type] : t === "textarea";
}
function oc(e, t, n, r) {
  Oa(r), t = Hl(t, "onChange"), 0 < t.length && (n = new iu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Er = null, Dr = null;
function ep(e) {
  yc(e, 0);
}
function io(e) {
  var t = Rn(e);
  if (Pa(t)) return e;
}
function tp(e, t) {
  if (e === "change") return t;
}
var ic = !1;
if (Mt) {
  var To;
  if (Mt) {
    var Lo = "oninput" in document;
    if (!Lo) {
      var vs = document.createElement("div");
      vs.setAttribute("oninput", "return;"), Lo = typeof vs.oninput == "function";
    }
    To = Lo;
  } else To = !1;
  ic = To && (!document.documentMode || 9 < document.documentMode);
}
function ws() {
  Er && (Er.detachEvent("onpropertychange", uc), Dr = Er = null);
}
function uc(e) {
  if (e.propertyName === "value" && io(Dr)) {
    var t = [];
    oc(t, Dr, e, eu(e)), Ha(ep, t);
  }
}
function np(e, t, n) {
  e === "focusin" ? (ws(), Er = t, Dr = n, Er.attachEvent("onpropertychange", uc)) : e === "focusout" && ws();
}
function rp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return io(Dr);
}
function lp(e, t) {
  if (e === "click") return io(t);
}
function op(e, t) {
  if (e === "input" || e === "change") return io(t);
}
function ip(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var ct = typeof Object.is == "function" ? Object.is : ip;
function Or(e, t) {
  if (ct(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Jo.call(t, l) || !ct(e[l], t[l])) return !1;
  }
  return !0;
}
function Ss(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ks(e, t) {
  var n = Ss(e);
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
    n = Ss(n);
  }
}
function sc(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function ac() {
  for (var e = window, t = jl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = jl(e.document);
  }
  return t;
}
function au(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function up(e) {
  var t = ac(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && sc(n.ownerDocument.documentElement, n)) {
    if (r !== null && au(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = ks(n, o);
        var i = ks(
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
var sp = Mt && "documentMode" in document && 11 >= document.documentMode, Tn = null, yi = null, _r = null, gi = !1;
function xs(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  gi || Tn == null || Tn !== jl(r) || (r = Tn, "selectionStart" in r && au(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), _r && Or(_r, r) || (_r = r, r = Hl(yi, "onSelect"), 0 < r.length && (t = new iu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Tn)));
}
function cl(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Ln = { animationend: cl("Animation", "AnimationEnd"), animationiteration: cl("Animation", "AnimationIteration"), animationstart: cl("Animation", "AnimationStart"), transitionend: cl("Transition", "TransitionEnd") }, Ro = {}, cc = {};
Mt && (cc = document.createElement("div").style, "AnimationEvent" in window || (delete Ln.animationend.animation, delete Ln.animationiteration.animation, delete Ln.animationstart.animation), "TransitionEvent" in window || delete Ln.transitionend.transition);
function uo(e) {
  if (Ro[e]) return Ro[e];
  if (!Ln[e]) return e;
  var t = Ln[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in cc) return Ro[e] = t[n];
  return e;
}
var fc = uo("animationend"), dc = uo("animationiteration"), pc = uo("animationstart"), hc = uo("transitionend"), mc = /* @__PURE__ */ new Map(), Es = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function en(e, t) {
  mc.set(e, t), wn(t, [e]);
}
for (var jo = 0; jo < Es.length; jo++) {
  var Io = Es[jo], ap = Io.toLowerCase(), cp = Io[0].toUpperCase() + Io.slice(1);
  en(ap, "on" + cp);
}
en(fc, "onAnimationEnd");
en(dc, "onAnimationIteration");
en(pc, "onAnimationStart");
en("dblclick", "onDoubleClick");
en("focusin", "onFocus");
en("focusout", "onBlur");
en(hc, "onTransitionEnd");
Qn("onMouseEnter", ["mouseout", "mouseover"]);
Qn("onMouseLeave", ["mouseout", "mouseover"]);
Qn("onPointerEnter", ["pointerout", "pointerover"]);
Qn("onPointerLeave", ["pointerout", "pointerover"]);
wn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
wn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
wn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
wn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
wn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
wn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var wr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), fp = new Set("cancel close invalid load scroll toggle".split(" ").concat(wr));
function _s(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, ad(r, t, void 0, e), e.currentTarget = null;
}
function yc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var u = r[i], s = u.instance, c = u.currentTarget;
        if (u = u.listener, s !== o && l.isPropagationStopped()) break e;
        _s(l, u, c), o = s;
      }
      else for (i = 0; i < r.length; i++) {
        if (u = r[i], s = u.instance, c = u.currentTarget, u = u.listener, s !== o && l.isPropagationStopped()) break e;
        _s(l, u, c), o = s;
      }
    }
  }
  if (Dl) throw e = di, Dl = !1, di = null, e;
}
function q(e, t) {
  var n = t[xi];
  n === void 0 && (n = t[xi] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (gc(t, e, 2, !1), n.add(r));
}
function Do(e, t, n) {
  var r = 0;
  t && (r |= 4), gc(n, e, r, t);
}
var fl = "_reactListening" + Math.random().toString(36).slice(2);
function Fr(e) {
  if (!e[fl]) {
    e[fl] = !0, _a.forEach(function(n) {
      n !== "selectionchange" && (fp.has(n) || Do(n, !1, e), Do(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[fl] || (t[fl] = !0, Do("selectionchange", !1, t));
  }
}
function gc(e, t, n, r) {
  switch (ec(t)) {
    case 1:
      var l = Cd;
      break;
    case 4:
      l = zd;
      break;
    default:
      l = lu;
  }
  n = l.bind(null, t, n, e), l = void 0, !fi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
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
        if (i = an(u), i === null) return;
        if (s = i.tag, s === 5 || s === 6) {
          r = o = i;
          continue e;
        }
        u = u.parentNode;
      }
    }
    r = r.return;
  }
  Ha(function() {
    var c = o, p = eu(n), m = [];
    e: {
      var h = mc.get(e);
      if (h !== void 0) {
        var S = iu, k = e;
        switch (e) {
          case "keypress":
            if (El(n) === 0) break e;
          case "keydown":
          case "keyup":
            S = Ad;
            break;
          case "focusin":
            k = "focus", S = Po;
            break;
          case "focusout":
            k = "blur", S = Po;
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
            S = ds;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            S = Pd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            S = Vd;
            break;
          case fc:
          case dc:
          case pc:
            S = Rd;
            break;
          case hc:
            S = Kd;
            break;
          case "scroll":
            S = Md;
            break;
          case "wheel":
            S = Xd;
            break;
          case "copy":
          case "cut":
          case "paste":
            S = Id;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            S = hs;
        }
        var g = (t & 4) !== 0, j = !g && e === "scroll", f = g ? h !== null ? h + "Capture" : null : h;
        g = [];
        for (var a = c, d; a !== null; ) {
          d = a;
          var v = d.stateNode;
          if (d.tag === 5 && v !== null && (d = v, f !== null && (v = Lr(a, f), v != null && g.push($r(a, v, d)))), j) break;
          a = a.return;
        }
        0 < g.length && (h = new S(h, k, null, n, p), m.push({ event: h, listeners: g }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (h = e === "mouseover" || e === "pointerover", S = e === "mouseout" || e === "pointerout", h && n !== ai && (k = n.relatedTarget || n.fromElement) && (an(k) || k[Nt])) break e;
        if ((S || h) && (h = p.window === p ? p : (h = p.ownerDocument) ? h.defaultView || h.parentWindow : window, S ? (k = n.relatedTarget || n.toElement, S = c, k = k ? an(k) : null, k !== null && (j = Sn(k), k !== j || k.tag !== 5 && k.tag !== 6) && (k = null)) : (S = null, k = c), S !== k)) {
          if (g = ds, v = "onMouseLeave", f = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (g = hs, v = "onPointerLeave", f = "onPointerEnter", a = "pointer"), j = S == null ? h : Rn(S), d = k == null ? h : Rn(k), h = new g(v, a + "leave", S, n, p), h.target = j, h.relatedTarget = d, v = null, an(p) === c && (g = new g(f, a + "enter", k, n, p), g.target = d, g.relatedTarget = j, v = g), j = v, S && k) t: {
            for (g = S, f = k, a = 0, d = g; d; d = Cn(d)) a++;
            for (d = 0, v = f; v; v = Cn(v)) d++;
            for (; 0 < a - d; ) g = Cn(g), a--;
            for (; 0 < d - a; ) f = Cn(f), d--;
            for (; a--; ) {
              if (g === f || f !== null && g === f.alternate) break t;
              g = Cn(g), f = Cn(f);
            }
            g = null;
          }
          else g = null;
          S !== null && Cs(m, h, S, g, !1), k !== null && j !== null && Cs(m, j, k, g, !0);
        }
      }
      e: {
        if (h = c ? Rn(c) : window, S = h.nodeName && h.nodeName.toLowerCase(), S === "select" || S === "input" && h.type === "file") var _ = tp;
        else if (gs(h)) if (ic) _ = op;
        else {
          _ = rp;
          var M = np;
        }
        else (S = h.nodeName) && S.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (_ = lp);
        if (_ && (_ = _(e, c))) {
          oc(m, _, n, p);
          break e;
        }
        M && M(e, h, c), e === "focusout" && (M = h._wrapperState) && M.controlled && h.type === "number" && li(h, "number", h.value);
      }
      switch (M = c ? Rn(c) : window, e) {
        case "focusin":
          (gs(M) || M.contentEditable === "true") && (Tn = M, yi = c, _r = null);
          break;
        case "focusout":
          _r = yi = Tn = null;
          break;
        case "mousedown":
          gi = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          gi = !1, xs(m, n, p);
          break;
        case "selectionchange":
          if (sp) break;
        case "keydown":
        case "keyup":
          xs(m, n, p);
      }
      var N;
      if (su) e: {
        switch (e) {
          case "compositionstart":
            var L = "onCompositionStart";
            break e;
          case "compositionend":
            L = "onCompositionEnd";
            break e;
          case "compositionupdate":
            L = "onCompositionUpdate";
            break e;
        }
        L = void 0;
      }
      else Pn ? rc(e, n) && (L = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (L = "onCompositionStart");
      L && (nc && n.locale !== "ko" && (Pn || L !== "onCompositionStart" ? L === "onCompositionEnd" && Pn && (N = tc()) : (Wt = p, ou = "value" in Wt ? Wt.value : Wt.textContent, Pn = !0)), M = Hl(c, L), 0 < M.length && (L = new ps(L, e, null, n, p), m.push({ event: L, listeners: M }), N ? L.data = N : (N = lc(n), N !== null && (L.data = N)))), (N = Zd ? Jd(e, n) : qd(e, n)) && (c = Hl(c, "onBeforeInput"), 0 < c.length && (p = new ps("onBeforeInput", "beforeinput", null, n, p), m.push({ event: p, listeners: c }), p.data = N));
    }
    yc(m, t);
  });
}
function $r(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Hl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = Lr(e, n), o != null && r.unshift($r(e, o, l)), o = Lr(e, t), o != null && r.push($r(e, o, l))), e = e.return;
  }
  return r;
}
function Cn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Cs(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var u = n, s = u.alternate, c = u.stateNode;
    if (s !== null && s === r) break;
    u.tag === 5 && c !== null && (u = c, l ? (s = Lr(n, o), s != null && i.unshift($r(n, s, u))) : l || (s = Lr(n, o), s != null && i.push($r(n, s, u)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var dp = /\r\n?/g, pp = /\u0000|\uFFFD/g;
function zs(e) {
  return (typeof e == "string" ? e : "" + e).replace(dp, `
`).replace(pp, "");
}
function dl(e, t, n) {
  if (t = zs(t), zs(e) !== t && n) throw Error(w(425));
}
function Al() {
}
var vi = null, wi = null;
function Si(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var ki = typeof setTimeout == "function" ? setTimeout : void 0, hp = typeof clearTimeout == "function" ? clearTimeout : void 0, Ms = typeof Promise == "function" ? Promise : void 0, mp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ms < "u" ? function(e) {
  return Ms.resolve(null).then(e).catch(yp);
} : ki;
function yp(e) {
  setTimeout(function() {
    throw e;
  });
}
function Fo(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), Ir(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  Ir(t);
}
function Yt(e) {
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
function Ns(e) {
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
var er = Math.random().toString(36).slice(2), gt = "__reactFiber$" + er, Ur = "__reactProps$" + er, Nt = "__reactContainer$" + er, xi = "__reactEvents$" + er, gp = "__reactListeners$" + er, vp = "__reactHandles$" + er;
function an(e) {
  var t = e[gt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Nt] || n[gt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ns(e); e !== null; ) {
        if (n = e[gt]) return n;
        e = Ns(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Gr(e) {
  return e = e[gt] || e[Nt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Rn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(w(33));
}
function so(e) {
  return e[Ur] || null;
}
var Ei = [], jn = -1;
function tn(e) {
  return { current: e };
}
function b(e) {
  0 > jn || (e.current = Ei[jn], Ei[jn] = null, jn--);
}
function Z(e, t) {
  jn++, Ei[jn] = e.current, e.current = t;
}
var bt = {}, Ne = tn(bt), Ue = tn(!1), hn = bt;
function Kn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return bt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function He(e) {
  return e = e.childContextTypes, e != null;
}
function Wl() {
  b(Ue), b(Ne);
}
function Ps(e, t, n) {
  if (Ne.current !== bt) throw Error(w(168));
  Z(Ne, t), Z(Ue, n);
}
function vc(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(w(108, nd(e) || "Unknown", l));
  return oe({}, n, r);
}
function Bl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || bt, hn = Ne.current, Z(Ne, e), Z(Ue, Ue.current), !0;
}
function Ts(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(w(169));
  n ? (e = vc(e, t, hn), r.__reactInternalMemoizedMergedChildContext = e, b(Ue), b(Ne), Z(Ne, e)) : b(Ue), Z(Ue, n);
}
var Et = null, ao = !1, $o = !1;
function wc(e) {
  Et === null ? Et = [e] : Et.push(e);
}
function wp(e) {
  ao = !0, wc(e);
}
function nn() {
  if (!$o && Et !== null) {
    $o = !0;
    var e = 0, t = G;
    try {
      var n = Et;
      for (G = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Et = null, ao = !1;
    } catch (l) {
      throw Et !== null && (Et = Et.slice(e + 1)), Va(tu, nn), l;
    } finally {
      G = t, $o = !1;
    }
  }
  return null;
}
var In = [], Dn = 0, Vl = null, Ql = 0, Je = [], qe = 0, mn = null, _t = 1, Ct = "";
function un(e, t) {
  In[Dn++] = Ql, In[Dn++] = Vl, Vl = e, Ql = t;
}
function Sc(e, t, n) {
  Je[qe++] = _t, Je[qe++] = Ct, Je[qe++] = mn, mn = e;
  var r = _t;
  e = Ct;
  var l = 32 - st(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - st(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, _t = 1 << 32 - st(t) + l | n << l | r, Ct = o + e;
  } else _t = 1 << o | n << l | r, Ct = e;
}
function cu(e) {
  e.return !== null && (un(e, 1), Sc(e, 1, 0));
}
function fu(e) {
  for (; e === Vl; ) Vl = In[--Dn], In[Dn] = null, Ql = In[--Dn], In[Dn] = null;
  for (; e === mn; ) mn = Je[--qe], Je[qe] = null, Ct = Je[--qe], Je[qe] = null, _t = Je[--qe], Je[qe] = null;
}
var Qe = null, Ve = null, te = !1, ut = null;
function kc(e, t) {
  var n = be(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Ls(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Qe = e, Ve = Yt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Qe = e, Ve = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = mn !== null ? { id: _t, overflow: Ct } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = be(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Qe = e, Ve = null, !0) : !1;
    default:
      return !1;
  }
}
function _i(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ci(e) {
  if (te) {
    var t = Ve;
    if (t) {
      var n = t;
      if (!Ls(e, t)) {
        if (_i(e)) throw Error(w(418));
        t = Yt(n.nextSibling);
        var r = Qe;
        t && Ls(e, t) ? kc(r, n) : (e.flags = e.flags & -4097 | 2, te = !1, Qe = e);
      }
    } else {
      if (_i(e)) throw Error(w(418));
      e.flags = e.flags & -4097 | 2, te = !1, Qe = e;
    }
  }
}
function Rs(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Qe = e;
}
function pl(e) {
  if (e !== Qe) return !1;
  if (!te) return Rs(e), te = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Si(e.type, e.memoizedProps)), t && (t = Ve)) {
    if (_i(e)) throw xc(), Error(w(418));
    for (; t; ) kc(e, t), t = Yt(t.nextSibling);
  }
  if (Rs(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(w(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ve = Yt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Ve = null;
    }
  } else Ve = Qe ? Yt(e.stateNode.nextSibling) : null;
  return !0;
}
function xc() {
  for (var e = Ve; e; ) e = Yt(e.nextSibling);
}
function Yn() {
  Ve = Qe = null, te = !1;
}
function du(e) {
  ut === null ? ut = [e] : ut.push(e);
}
var Sp = Lt.ReactCurrentBatchConfig;
function pr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(w(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(w(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var u = l.refs;
        i === null ? delete u[o] : u[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(w(284));
    if (!n._owner) throw Error(w(290, e));
  }
  return e;
}
function hl(e, t) {
  throw e = Object.prototype.toString.call(t), Error(w(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function js(e) {
  var t = e._init;
  return t(e._payload);
}
function Ec(e) {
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
  function u(f, a, d, v) {
    return a === null || a.tag !== 6 ? (a = Qo(d, f.mode, v), a.return = f, a) : (a = l(a, d), a.return = f, a);
  }
  function s(f, a, d, v) {
    var _ = d.type;
    return _ === Nn ? p(f, a, d.props.children, v, d.key) : a !== null && (a.elementType === _ || typeof _ == "object" && _ !== null && _.$$typeof === $t && js(_) === a.type) ? (v = l(a, d.props), v.ref = pr(f, a, d), v.return = f, v) : (v = Tl(d.type, d.key, d.props, null, f.mode, v), v.ref = pr(f, a, d), v.return = f, v);
  }
  function c(f, a, d, v) {
    return a === null || a.tag !== 4 || a.stateNode.containerInfo !== d.containerInfo || a.stateNode.implementation !== d.implementation ? (a = Ko(d, f.mode, v), a.return = f, a) : (a = l(a, d.children || []), a.return = f, a);
  }
  function p(f, a, d, v, _) {
    return a === null || a.tag !== 7 ? (a = pn(d, f.mode, v, _), a.return = f, a) : (a = l(a, d), a.return = f, a);
  }
  function m(f, a, d) {
    if (typeof a == "string" && a !== "" || typeof a == "number") return a = Qo("" + a, f.mode, d), a.return = f, a;
    if (typeof a == "object" && a !== null) {
      switch (a.$$typeof) {
        case rl:
          return d = Tl(a.type, a.key, a.props, null, f.mode, d), d.ref = pr(f, null, a), d.return = f, d;
        case Mn:
          return a = Ko(a, f.mode, d), a.return = f, a;
        case $t:
          var v = a._init;
          return m(f, v(a._payload), d);
      }
      if (gr(a) || sr(a)) return a = pn(a, f.mode, d, null), a.return = f, a;
      hl(f, a);
    }
    return null;
  }
  function h(f, a, d, v) {
    var _ = a !== null ? a.key : null;
    if (typeof d == "string" && d !== "" || typeof d == "number") return _ !== null ? null : u(f, a, "" + d, v);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case rl:
          return d.key === _ ? s(f, a, d, v) : null;
        case Mn:
          return d.key === _ ? c(f, a, d, v) : null;
        case $t:
          return _ = d._init, h(
            f,
            a,
            _(d._payload),
            v
          );
      }
      if (gr(d) || sr(d)) return _ !== null ? null : p(f, a, d, v, null);
      hl(f, d);
    }
    return null;
  }
  function S(f, a, d, v, _) {
    if (typeof v == "string" && v !== "" || typeof v == "number") return f = f.get(d) || null, u(a, f, "" + v, _);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case rl:
          return f = f.get(v.key === null ? d : v.key) || null, s(a, f, v, _);
        case Mn:
          return f = f.get(v.key === null ? d : v.key) || null, c(a, f, v, _);
        case $t:
          var M = v._init;
          return S(f, a, d, M(v._payload), _);
      }
      if (gr(v) || sr(v)) return f = f.get(d) || null, p(a, f, v, _, null);
      hl(a, v);
    }
    return null;
  }
  function k(f, a, d, v) {
    for (var _ = null, M = null, N = a, L = a = 0, J = null; N !== null && L < d.length; L++) {
      N.index > L ? (J = N, N = null) : J = N.sibling;
      var $ = h(f, N, d[L], v);
      if ($ === null) {
        N === null && (N = J);
        break;
      }
      e && N && $.alternate === null && t(f, N), a = o($, a, L), M === null ? _ = $ : M.sibling = $, M = $, N = J;
    }
    if (L === d.length) return n(f, N), te && un(f, L), _;
    if (N === null) {
      for (; L < d.length; L++) N = m(f, d[L], v), N !== null && (a = o(N, a, L), M === null ? _ = N : M.sibling = N, M = N);
      return te && un(f, L), _;
    }
    for (N = r(f, N); L < d.length; L++) J = S(N, f, L, d[L], v), J !== null && (e && J.alternate !== null && N.delete(J.key === null ? L : J.key), a = o(J, a, L), M === null ? _ = J : M.sibling = J, M = J);
    return e && N.forEach(function(de) {
      return t(f, de);
    }), te && un(f, L), _;
  }
  function g(f, a, d, v) {
    var _ = sr(d);
    if (typeof _ != "function") throw Error(w(150));
    if (d = _.call(d), d == null) throw Error(w(151));
    for (var M = _ = null, N = a, L = a = 0, J = null, $ = d.next(); N !== null && !$.done; L++, $ = d.next()) {
      N.index > L ? (J = N, N = null) : J = N.sibling;
      var de = h(f, N, $.value, v);
      if (de === null) {
        N === null && (N = J);
        break;
      }
      e && N && de.alternate === null && t(f, N), a = o(de, a, L), M === null ? _ = de : M.sibling = de, M = de, N = J;
    }
    if ($.done) return n(
      f,
      N
    ), te && un(f, L), _;
    if (N === null) {
      for (; !$.done; L++, $ = d.next()) $ = m(f, $.value, v), $ !== null && (a = o($, a, L), M === null ? _ = $ : M.sibling = $, M = $);
      return te && un(f, L), _;
    }
    for (N = r(f, N); !$.done; L++, $ = d.next()) $ = S(N, f, L, $.value, v), $ !== null && (e && $.alternate !== null && N.delete($.key === null ? L : $.key), a = o($, a, L), M === null ? _ = $ : M.sibling = $, M = $);
    return e && N.forEach(function(rn) {
      return t(f, rn);
    }), te && un(f, L), _;
  }
  function j(f, a, d, v) {
    if (typeof d == "object" && d !== null && d.type === Nn && d.key === null && (d = d.props.children), typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case rl:
          e: {
            for (var _ = d.key, M = a; M !== null; ) {
              if (M.key === _) {
                if (_ = d.type, _ === Nn) {
                  if (M.tag === 7) {
                    n(f, M.sibling), a = l(M, d.props.children), a.return = f, f = a;
                    break e;
                  }
                } else if (M.elementType === _ || typeof _ == "object" && _ !== null && _.$$typeof === $t && js(_) === M.type) {
                  n(f, M.sibling), a = l(M, d.props), a.ref = pr(f, M, d), a.return = f, f = a;
                  break e;
                }
                n(f, M);
                break;
              } else t(f, M);
              M = M.sibling;
            }
            d.type === Nn ? (a = pn(d.props.children, f.mode, v, d.key), a.return = f, f = a) : (v = Tl(d.type, d.key, d.props, null, f.mode, v), v.ref = pr(f, a, d), v.return = f, f = v);
          }
          return i(f);
        case Mn:
          e: {
            for (M = d.key; a !== null; ) {
              if (a.key === M) if (a.tag === 4 && a.stateNode.containerInfo === d.containerInfo && a.stateNode.implementation === d.implementation) {
                n(f, a.sibling), a = l(a, d.children || []), a.return = f, f = a;
                break e;
              } else {
                n(f, a);
                break;
              }
              else t(f, a);
              a = a.sibling;
            }
            a = Ko(d, f.mode, v), a.return = f, f = a;
          }
          return i(f);
        case $t:
          return M = d._init, j(f, a, M(d._payload), v);
      }
      if (gr(d)) return k(f, a, d, v);
      if (sr(d)) return g(f, a, d, v);
      hl(f, d);
    }
    return typeof d == "string" && d !== "" || typeof d == "number" ? (d = "" + d, a !== null && a.tag === 6 ? (n(f, a.sibling), a = l(a, d), a.return = f, f = a) : (n(f, a), a = Qo(d, f.mode, v), a.return = f, f = a), i(f)) : n(f, a);
  }
  return j;
}
var Xn = Ec(!0), _c = Ec(!1), Kl = tn(null), Yl = null, On = null, pu = null;
function hu() {
  pu = On = Yl = null;
}
function mu(e) {
  var t = Kl.current;
  b(Kl), e._currentValue = t;
}
function zi(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Bn(e, t) {
  Yl = e, pu = On = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && ($e = !0), e.firstContext = null);
}
function tt(e) {
  var t = e._currentValue;
  if (pu !== e) if (e = { context: e, memoizedValue: t, next: null }, On === null) {
    if (Yl === null) throw Error(w(308));
    On = e, Yl.dependencies = { lanes: 0, firstContext: e };
  } else On = On.next = e;
  return t;
}
var cn = null;
function yu(e) {
  cn === null ? cn = [e] : cn.push(e);
}
function Cc(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, yu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Pt(e, r);
}
function Pt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Ut = !1;
function gu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function zc(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function zt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Xt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, K & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Pt(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, yu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Pt(e, n);
}
function _l(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, nu(e, n);
  }
}
function Is(e, t) {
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
function Xl(e, t, n, r) {
  var l = e.updateQueue;
  Ut = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, u = l.shared.pending;
  if (u !== null) {
    l.shared.pending = null;
    var s = u, c = s.next;
    s.next = null, i === null ? o = c : i.next = c, i = s;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, u = p.lastBaseUpdate, u !== i && (u === null ? p.firstBaseUpdate = c : u.next = c, p.lastBaseUpdate = s));
  }
  if (o !== null) {
    var m = l.baseState;
    i = 0, p = c = s = null, u = o;
    do {
      var h = u.lane, S = u.eventTime;
      if ((r & h) === h) {
        p !== null && (p = p.next = {
          eventTime: S,
          lane: 0,
          tag: u.tag,
          payload: u.payload,
          callback: u.callback,
          next: null
        });
        e: {
          var k = e, g = u;
          switch (h = t, S = n, g.tag) {
            case 1:
              if (k = g.payload, typeof k == "function") {
                m = k.call(S, m, h);
                break e;
              }
              m = k;
              break e;
            case 3:
              k.flags = k.flags & -65537 | 128;
            case 0:
              if (k = g.payload, h = typeof k == "function" ? k.call(S, m, h) : k, h == null) break e;
              m = oe({}, m, h);
              break e;
            case 2:
              Ut = !0;
          }
        }
        u.callback !== null && u.lane !== 0 && (e.flags |= 64, h = l.effects, h === null ? l.effects = [u] : h.push(u));
      } else S = { eventTime: S, lane: h, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, p === null ? (c = p = S, s = m) : p = p.next = S, i |= h;
      if (u = u.next, u === null) {
        if (u = l.shared.pending, u === null) break;
        h = u, u = h.next, h.next = null, l.lastBaseUpdate = h, l.shared.pending = null;
      }
    } while (!0);
    if (p === null && (s = m), l.baseState = s, l.firstBaseUpdate = c, l.lastBaseUpdate = p, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    gn |= i, e.lanes = i, e.memoizedState = m;
  }
}
function Ds(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(w(191, l));
      l.call(r);
    }
  }
}
var Zr = {}, wt = tn(Zr), Hr = tn(Zr), Ar = tn(Zr);
function fn(e) {
  if (e === Zr) throw Error(w(174));
  return e;
}
function vu(e, t) {
  switch (Z(Ar, t), Z(Hr, e), Z(wt, Zr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ii(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ii(t, e);
  }
  b(wt), Z(wt, t);
}
function Gn() {
  b(wt), b(Hr), b(Ar);
}
function Mc(e) {
  fn(Ar.current);
  var t = fn(wt.current), n = ii(t, e.type);
  t !== n && (Z(Hr, e), Z(wt, n));
}
function wu(e) {
  Hr.current === e && (b(wt), b(Hr));
}
var re = tn(0);
function Gl(e) {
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
var Uo = [];
function Su() {
  for (var e = 0; e < Uo.length; e++) Uo[e]._workInProgressVersionPrimary = null;
  Uo.length = 0;
}
var Cl = Lt.ReactCurrentDispatcher, Ho = Lt.ReactCurrentBatchConfig, yn = 0, le = null, pe = null, ve = null, Zl = !1, Cr = !1, Wr = 0, kp = 0;
function Ce() {
  throw Error(w(321));
}
function ku(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!ct(e[n], t[n])) return !1;
  return !0;
}
function xu(e, t, n, r, l, o) {
  if (yn = o, le = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Cl.current = e === null || e.memoizedState === null ? Cp : zp, e = n(r, l), Cr) {
    o = 0;
    do {
      if (Cr = !1, Wr = 0, 25 <= o) throw Error(w(301));
      o += 1, ve = pe = null, t.updateQueue = null, Cl.current = Mp, e = n(r, l);
    } while (Cr);
  }
  if (Cl.current = Jl, t = pe !== null && pe.next !== null, yn = 0, ve = pe = le = null, Zl = !1, t) throw Error(w(300));
  return e;
}
function Eu() {
  var e = Wr !== 0;
  return Wr = 0, e;
}
function yt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ve === null ? le.memoizedState = ve = e : ve = ve.next = e, ve;
}
function nt() {
  if (pe === null) {
    var e = le.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = pe.next;
  var t = ve === null ? le.memoizedState : ve.next;
  if (t !== null) ve = t, pe = e;
  else {
    if (e === null) throw Error(w(310));
    pe = e, e = { memoizedState: pe.memoizedState, baseState: pe.baseState, baseQueue: pe.baseQueue, queue: pe.queue, next: null }, ve === null ? le.memoizedState = ve = e : ve = ve.next = e;
  }
  return ve;
}
function Br(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ao(e) {
  var t = nt(), n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = pe, l = r.baseQueue, o = n.pending;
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
      var p = c.lane;
      if ((yn & p) === p) s !== null && (s = s.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var m = {
          lane: p,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        s === null ? (u = s = m, i = r) : s = s.next = m, le.lanes |= p, gn |= p;
      }
      c = c.next;
    } while (c !== null && c !== o);
    s === null ? i = r : s.next = u, ct(r, t.memoizedState) || ($e = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, le.lanes |= o, gn |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Wo(e) {
  var t = nt(), n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    ct(o, t.memoizedState) || ($e = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Nc() {
}
function Pc(e, t) {
  var n = le, r = nt(), l = t(), o = !ct(r.memoizedState, l);
  if (o && (r.memoizedState = l, $e = !0), r = r.queue, _u(Rc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ve !== null && ve.memoizedState.tag & 1) {
    if (n.flags |= 2048, Vr(9, Lc.bind(null, n, r, l, t), void 0, null), we === null) throw Error(w(349));
    yn & 30 || Tc(n, t, l);
  }
  return l;
}
function Tc(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, le.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Lc(e, t, n, r) {
  t.value = n, t.getSnapshot = r, jc(t) && Ic(e);
}
function Rc(e, t, n) {
  return n(function() {
    jc(t) && Ic(e);
  });
}
function jc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !ct(e, n);
  } catch {
    return !0;
  }
}
function Ic(e) {
  var t = Pt(e, 1);
  t !== null && at(t, e, 1, -1);
}
function Os(e) {
  var t = yt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Br, lastRenderedState: e }, t.queue = e, e = e.dispatch = _p.bind(null, le, e), [t.memoizedState, e];
}
function Vr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, le.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Dc() {
  return nt().memoizedState;
}
function zl(e, t, n, r) {
  var l = yt();
  le.flags |= e, l.memoizedState = Vr(1 | t, n, void 0, r === void 0 ? null : r);
}
function co(e, t, n, r) {
  var l = nt();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (pe !== null) {
    var i = pe.memoizedState;
    if (o = i.destroy, r !== null && ku(r, i.deps)) {
      l.memoizedState = Vr(t, n, o, r);
      return;
    }
  }
  le.flags |= e, l.memoizedState = Vr(1 | t, n, o, r);
}
function Fs(e, t) {
  return zl(8390656, 8, e, t);
}
function _u(e, t) {
  return co(2048, 8, e, t);
}
function Oc(e, t) {
  return co(4, 2, e, t);
}
function Fc(e, t) {
  return co(4, 4, e, t);
}
function $c(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Uc(e, t, n) {
  return n = n != null ? n.concat([e]) : null, co(4, 4, $c.bind(null, t, e), n);
}
function Cu() {
}
function Hc(e, t) {
  var n = nt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ku(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Ac(e, t) {
  var n = nt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ku(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Wc(e, t, n) {
  return yn & 21 ? (ct(n, t) || (n = Ya(), le.lanes |= n, gn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, $e = !0), e.memoizedState = n);
}
function xp(e, t) {
  var n = G;
  G = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ho.transition;
  Ho.transition = {};
  try {
    e(!1), t();
  } finally {
    G = n, Ho.transition = r;
  }
}
function Bc() {
  return nt().memoizedState;
}
function Ep(e, t, n) {
  var r = Zt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Vc(e)) Qc(t, n);
  else if (n = Cc(e, t, n, r), n !== null) {
    var l = Le();
    at(n, e, r, l), Kc(n, t, r);
  }
}
function _p(e, t, n) {
  var r = Zt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Vc(e)) Qc(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, u = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = u, ct(u, i)) {
        var s = t.interleaved;
        s === null ? (l.next = l, yu(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Cc(e, t, l, r), n !== null && (l = Le(), at(n, e, r, l), Kc(n, t, r));
  }
}
function Vc(e) {
  var t = e.alternate;
  return e === le || t !== null && t === le;
}
function Qc(e, t) {
  Cr = Zl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Kc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, nu(e, n);
  }
}
var Jl = { readContext: tt, useCallback: Ce, useContext: Ce, useEffect: Ce, useImperativeHandle: Ce, useInsertionEffect: Ce, useLayoutEffect: Ce, useMemo: Ce, useReducer: Ce, useRef: Ce, useState: Ce, useDebugValue: Ce, useDeferredValue: Ce, useTransition: Ce, useMutableSource: Ce, useSyncExternalStore: Ce, useId: Ce, unstable_isNewReconciler: !1 }, Cp = { readContext: tt, useCallback: function(e, t) {
  return yt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: tt, useEffect: Fs, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, zl(
    4194308,
    4,
    $c.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return zl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return zl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = yt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = yt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Ep.bind(null, le, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = yt();
  return e = { current: e }, t.memoizedState = e;
}, useState: Os, useDebugValue: Cu, useDeferredValue: function(e) {
  return yt().memoizedState = e;
}, useTransition: function() {
  var e = Os(!1), t = e[0];
  return e = xp.bind(null, e[1]), yt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = le, l = yt();
  if (te) {
    if (n === void 0) throw Error(w(407));
    n = n();
  } else {
    if (n = t(), we === null) throw Error(w(349));
    yn & 30 || Tc(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Fs(Rc.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Vr(9, Lc.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = yt(), t = we.identifierPrefix;
  if (te) {
    var n = Ct, r = _t;
    n = (r & ~(1 << 32 - st(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Wr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = kp++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, zp = {
  readContext: tt,
  useCallback: Hc,
  useContext: tt,
  useEffect: _u,
  useImperativeHandle: Uc,
  useInsertionEffect: Oc,
  useLayoutEffect: Fc,
  useMemo: Ac,
  useReducer: Ao,
  useRef: Dc,
  useState: function() {
    return Ao(Br);
  },
  useDebugValue: Cu,
  useDeferredValue: function(e) {
    var t = nt();
    return Wc(t, pe.memoizedState, e);
  },
  useTransition: function() {
    var e = Ao(Br)[0], t = nt().memoizedState;
    return [e, t];
  },
  useMutableSource: Nc,
  useSyncExternalStore: Pc,
  useId: Bc,
  unstable_isNewReconciler: !1
}, Mp = { readContext: tt, useCallback: Hc, useContext: tt, useEffect: _u, useImperativeHandle: Uc, useInsertionEffect: Oc, useLayoutEffect: Fc, useMemo: Ac, useReducer: Wo, useRef: Dc, useState: function() {
  return Wo(Br);
}, useDebugValue: Cu, useDeferredValue: function(e) {
  var t = nt();
  return pe === null ? t.memoizedState = e : Wc(t, pe.memoizedState, e);
}, useTransition: function() {
  var e = Wo(Br)[0], t = nt().memoizedState;
  return [e, t];
}, useMutableSource: Nc, useSyncExternalStore: Pc, useId: Bc, unstable_isNewReconciler: !1 };
function ot(e, t) {
  if (e && e.defaultProps) {
    t = oe({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Mi(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : oe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var fo = { isMounted: function(e) {
  return (e = e._reactInternals) ? Sn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Le(), l = Zt(e), o = zt(r, l);
  o.payload = t, n != null && (o.callback = n), t = Xt(e, o, l), t !== null && (at(t, e, l, r), _l(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Le(), l = Zt(e), o = zt(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Xt(e, o, l), t !== null && (at(t, e, l, r), _l(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Le(), r = Zt(e), l = zt(n, r);
  l.tag = 2, t != null && (l.callback = t), t = Xt(e, l, r), t !== null && (at(t, e, r, n), _l(t, e, r));
} };
function $s(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Or(n, r) || !Or(l, o) : !0;
}
function Yc(e, t, n) {
  var r = !1, l = bt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = tt(o) : (l = He(t) ? hn : Ne.current, r = t.contextTypes, o = (r = r != null) ? Kn(e, l) : bt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fo, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Us(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fo.enqueueReplaceState(t, t.state, null);
}
function Ni(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, gu(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = tt(o) : (o = He(t) ? hn : Ne.current, l.context = Kn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Mi(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && fo.enqueueReplaceState(l, l.state, null), Xl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Zn(e, t) {
  try {
    var n = "", r = t;
    do
      n += td(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Bo(e, t, n) {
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
var Np = typeof WeakMap == "function" ? WeakMap : Map;
function Xc(e, t, n) {
  n = zt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    bl || (bl = !0, Ui = r), Pi(e, t);
  }, n;
}
function Gc(e, t, n) {
  n = zt(-1, n), n.tag = 3;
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
    Pi(e, t), typeof r != "function" && (Gt === null ? Gt = /* @__PURE__ */ new Set([this]) : Gt.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Hs(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Np();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Wp.bind(null, e, t, n), t.then(e, e));
}
function As(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ws(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = zt(-1, 1), t.tag = 2, Xt(n, t, 1))), n.lanes |= 1), e);
}
var Pp = Lt.ReactCurrentOwner, $e = !1;
function Te(e, t, n, r) {
  t.child = e === null ? _c(t, null, n, r) : Xn(t, e.child, n, r);
}
function Bs(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return Bn(t, l), r = xu(e, t, n, r, o, l), n = Eu(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Tt(e, t, l)) : (te && n && cu(t), t.flags |= 1, Te(e, t, r, l), t.child);
}
function Vs(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !ju(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Zc(e, t, o, r, l)) : (e = Tl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Or, n(i, r) && e.ref === t.ref) return Tt(e, t, l);
  }
  return t.flags |= 1, e = Jt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Zc(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Or(o, r) && e.ref === t.ref) if ($e = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && ($e = !0);
    else return t.lanes = e.lanes, Tt(e, t, l);
  }
  return Ti(e, t, n, r, l);
}
function Jc(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Z($n, Be), Be |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Z($n, Be), Be |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Z($n, Be), Be |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Z($n, Be), Be |= r;
  return Te(e, t, l, n), t.child;
}
function qc(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Ti(e, t, n, r, l) {
  var o = He(n) ? hn : Ne.current;
  return o = Kn(t, o), Bn(t, l), n = xu(e, t, n, r, o, l), r = Eu(), e !== null && !$e ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Tt(e, t, l)) : (te && r && cu(t), t.flags |= 1, Te(e, t, n, l), t.child);
}
function Qs(e, t, n, r, l) {
  if (He(n)) {
    var o = !0;
    Bl(t);
  } else o = !1;
  if (Bn(t, l), t.stateNode === null) Ml(e, t), Yc(t, n, r), Ni(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, u = t.memoizedProps;
    i.props = u;
    var s = i.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = tt(c) : (c = He(n) ? hn : Ne.current, c = Kn(t, c));
    var p = n.getDerivedStateFromProps, m = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    m || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== r || s !== c) && Us(t, i, r, c), Ut = !1;
    var h = t.memoizedState;
    i.state = h, Xl(t, r, i, l), s = t.memoizedState, u !== r || h !== s || Ue.current || Ut ? (typeof p == "function" && (Mi(t, n, p, r), s = t.memoizedState), (u = Ut || $s(t, n, u, r, h, s, c)) ? (m || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = c, r = u) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, zc(e, t), u = t.memoizedProps, c = t.type === t.elementType ? u : ot(t.type, u), i.props = c, m = t.pendingProps, h = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = tt(s) : (s = He(n) ? hn : Ne.current, s = Kn(t, s));
    var S = n.getDerivedStateFromProps;
    (p = typeof S == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== m || h !== s) && Us(t, i, r, s), Ut = !1, h = t.memoizedState, i.state = h, Xl(t, r, i, l);
    var k = t.memoizedState;
    u !== m || h !== k || Ue.current || Ut ? (typeof S == "function" && (Mi(t, n, S, r), k = t.memoizedState), (c = Ut || $s(t, n, c, r, h, k, s) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, k, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, k, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = k), i.props = r, i.state = k, i.context = s, r = c) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Li(e, t, n, r, o, l);
}
function Li(e, t, n, r, l, o) {
  qc(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && Ts(t, n, !1), Tt(e, t, o);
  r = t.stateNode, Pp.current = t;
  var u = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Xn(t, e.child, null, o), t.child = Xn(t, null, u, o)) : Te(e, t, u, o), t.memoizedState = r.state, l && Ts(t, n, !0), t.child;
}
function bc(e) {
  var t = e.stateNode;
  t.pendingContext ? Ps(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ps(e, t.context, !1), vu(e, t.containerInfo);
}
function Ks(e, t, n, r, l) {
  return Yn(), du(l), t.flags |= 256, Te(e, t, n, r), t.child;
}
var Ri = { dehydrated: null, treeContext: null, retryLane: 0 };
function ji(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function ef(e, t, n) {
  var r = t.pendingProps, l = re.current, o = !1, i = (t.flags & 128) !== 0, u;
  if ((u = i) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Z(re, l & 1), e === null)
    return Ci(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = mo(i, r, 0, null), e = pn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ji(n), t.memoizedState = Ri, e) : zu(t, i));
  if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return Tp(e, t, i, r, u, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, u = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Jt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? o = Jt(u, o) : (o = pn(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? ji(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Ri, r;
  }
  return o = e.child, e = o.sibling, r = Jt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function zu(e, t) {
  return t = mo({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ml(e, t, n, r) {
  return r !== null && du(r), Xn(t, e.child, null, n), e = zu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Tp(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Bo(Error(w(422))), ml(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = mo({ mode: "visible", children: r.children }, l, 0, null), o = pn(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Xn(t, e.child, null, i), t.child.memoizedState = ji(i), t.memoizedState = Ri, o);
  if (!(t.mode & 1)) return ml(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
    return r = u, o = Error(w(419)), r = Bo(o, r, void 0), ml(e, t, i, r);
  }
  if (u = (i & e.childLanes) !== 0, $e || u) {
    if (r = we, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Pt(e, l), at(r, e, l, -1));
    }
    return Ru(), r = Bo(Error(w(421))), ml(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Bp.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Ve = Yt(l.nextSibling), Qe = t, te = !0, ut = null, e !== null && (Je[qe++] = _t, Je[qe++] = Ct, Je[qe++] = mn, _t = e.id, Ct = e.overflow, mn = t), t = zu(t, r.children), t.flags |= 4096, t);
}
function Ys(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), zi(e.return, t, n);
}
function Vo(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function tf(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (Te(e, t, r.children, n), r = re.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Ys(e, n, t);
      else if (e.tag === 19) Ys(e, n, t);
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
  if (Z(re, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Gl(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Vo(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Gl(e) === null) {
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
function Ml(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Tt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), gn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(w(153));
  if (t.child !== null) {
    for (e = t.child, n = Jt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Jt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Lp(e, t, n) {
  switch (t.tag) {
    case 3:
      bc(t), Yn();
      break;
    case 5:
      Mc(t);
      break;
    case 1:
      He(t.type) && Bl(t);
      break;
    case 4:
      vu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Z(Kl, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Z(re, re.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? ef(e, t, n) : (Z(re, re.current & 1), e = Tt(e, t, n), e !== null ? e.sibling : null);
      Z(re, re.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return tf(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Z(re, re.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Jc(e, t, n);
  }
  return Tt(e, t, n);
}
var nf, Ii, rf, lf;
nf = function(e, t) {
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
Ii = function() {
};
rf = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, fn(wt.current);
    var o = null;
    switch (n) {
      case "input":
        l = ni(e, l), r = ni(e, r), o = [];
        break;
      case "select":
        l = oe({}, l, { value: void 0 }), r = oe({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = oi(e, l), r = oi(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Al);
    }
    ui(n, r);
    var i;
    n = null;
    for (c in l) if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null) if (c === "style") {
      var u = l[c];
      for (i in u) u.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (Pr.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var s = r[c];
      if (u = l != null ? l[c] : void 0, r.hasOwnProperty(c) && s !== u && (s != null || u != null)) if (c === "style") if (u) {
        for (i in u) !u.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in s) s.hasOwnProperty(i) && u[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = s;
      else c === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (o = o || []).push(c, s)) : c === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(c, "" + s) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (Pr.hasOwnProperty(c) ? (s != null && c === "onScroll" && q("scroll", e), o || u === s || (o = [])) : (o = o || []).push(c, s));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
lf = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function hr(e, t) {
  if (!te) switch (e.tailMode) {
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
function Rp(e, t, n) {
  var r = t.pendingProps;
  switch (fu(t), t.tag) {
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
      return He(t.type) && Wl(), ze(t), null;
    case 3:
      return r = t.stateNode, Gn(), b(Ue), b(Ne), Su(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (pl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ut !== null && (Wi(ut), ut = null))), Ii(e, t), ze(t), null;
    case 5:
      wu(t);
      var l = fn(Ar.current);
      if (n = t.type, e !== null && t.stateNode != null) rf(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(w(166));
          return ze(t), null;
        }
        if (e = fn(wt.current), pl(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[gt] = t, r[Ur] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              q("cancel", r), q("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              q("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < wr.length; l++) q(wr[l], r);
              break;
            case "source":
              q("error", r);
              break;
            case "img":
            case "image":
            case "link":
              q(
                "error",
                r
              ), q("load", r);
              break;
            case "details":
              q("toggle", r);
              break;
            case "input":
              ns(r, o), q("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, q("invalid", r);
              break;
            case "textarea":
              ls(r, o), q("invalid", r);
          }
          ui(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var u = o[i];
            i === "children" ? typeof u == "string" ? r.textContent !== u && (o.suppressHydrationWarning !== !0 && dl(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (o.suppressHydrationWarning !== !0 && dl(
              r.textContent,
              u,
              e
            ), l = ["children", "" + u]) : Pr.hasOwnProperty(i) && u != null && i === "onScroll" && q("scroll", r);
          }
          switch (n) {
            case "input":
              ll(r), rs(r, o, !0);
              break;
            case "textarea":
              ll(r), os(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Al);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ra(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[gt] = t, e[Ur] = r, nf(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = si(n, r), n) {
              case "dialog":
                q("cancel", e), q("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                q("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < wr.length; l++) q(wr[l], e);
                l = r;
                break;
              case "source":
                q("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                q(
                  "error",
                  e
                ), q("load", e), l = r;
                break;
              case "details":
                q("toggle", e), l = r;
                break;
              case "input":
                ns(e, r), l = ni(e, r), q("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = oe({}, r, { value: void 0 }), q("invalid", e);
                break;
              case "textarea":
                ls(e, r), l = oi(e, r), q("invalid", e);
                break;
              default:
                l = r;
            }
            ui(n, l), u = l;
            for (o in u) if (u.hasOwnProperty(o)) {
              var s = u[o];
              o === "style" ? Da(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && ja(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && Tr(e, s) : typeof s == "number" && Tr(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Pr.hasOwnProperty(o) ? s != null && o === "onScroll" && q("scroll", e) : s != null && Zi(e, o, s, i));
            }
            switch (n) {
              case "input":
                ll(e), rs(e, r, !1);
                break;
              case "textarea":
                ll(e), os(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + qt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Un(e, !!r.multiple, o, !1) : r.defaultValue != null && Un(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Al);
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
      if (e && t.stateNode != null) lf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(w(166));
        if (n = fn(Ar.current), fn(wt.current), pl(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[gt] = t, (o = r.nodeValue !== n) && (e = Qe, e !== null)) switch (e.tag) {
            case 3:
              dl(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && dl(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[gt] = t, t.stateNode = r;
      }
      return ze(t), null;
    case 13:
      if (b(re), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (te && Ve !== null && t.mode & 1 && !(t.flags & 128)) xc(), Yn(), t.flags |= 98560, o = !1;
        else if (o = pl(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(w(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(w(317));
            o[gt] = t;
          } else Yn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ze(t), o = !1;
        } else ut !== null && (Wi(ut), ut = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || re.current & 1 ? he === 0 && (he = 3) : Ru())), t.updateQueue !== null && (t.flags |= 4), ze(t), null);
    case 4:
      return Gn(), Ii(e, t), e === null && Fr(t.stateNode.containerInfo), ze(t), null;
    case 10:
      return mu(t.type._context), ze(t), null;
    case 17:
      return He(t.type) && Wl(), ze(t), null;
    case 19:
      if (b(re), o = t.memoizedState, o === null) return ze(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) hr(o, !1);
      else {
        if (he !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Gl(e), i !== null) {
            for (t.flags |= 128, hr(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Z(re, re.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && ae() > Jn && (t.flags |= 128, r = !0, hr(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Gl(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), hr(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !te) return ze(t), null;
        } else 2 * ae() - o.renderingStartTime > Jn && n !== 1073741824 && (t.flags |= 128, r = !0, hr(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = ae(), t.sibling = null, n = re.current, Z(re, r ? n & 1 | 2 : n & 1), t) : (ze(t), null);
    case 22:
    case 23:
      return Lu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Be & 1073741824 && (ze(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ze(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(w(156, t.tag));
}
function jp(e, t) {
  switch (fu(t), t.tag) {
    case 1:
      return He(t.type) && Wl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Gn(), b(Ue), b(Ne), Su(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return wu(t), null;
    case 13:
      if (b(re), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(w(340));
        Yn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return b(re), null;
    case 4:
      return Gn(), null;
    case 10:
      return mu(t.type._context), null;
    case 22:
    case 23:
      return Lu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var yl = !1, Me = !1, Ip = typeof WeakSet == "function" ? WeakSet : Set, z = null;
function Fn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    ue(e, t, r);
  }
  else n.current = null;
}
function Di(e, t, n) {
  try {
    n();
  } catch (r) {
    ue(e, t, r);
  }
}
var Xs = !1;
function Dp(e, t) {
  if (vi = $l, e = ac(), au(e)) {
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
        var i = 0, u = -1, s = -1, c = 0, p = 0, m = e, h = null;
        t: for (; ; ) {
          for (var S; m !== n || l !== 0 && m.nodeType !== 3 || (u = i + l), m !== o || r !== 0 && m.nodeType !== 3 || (s = i + r), m.nodeType === 3 && (i += m.nodeValue.length), (S = m.firstChild) !== null; )
            h = m, m = S;
          for (; ; ) {
            if (m === e) break t;
            if (h === n && ++c === l && (u = i), h === o && ++p === r && (s = i), (S = m.nextSibling) !== null) break;
            m = h, h = m.parentNode;
          }
          m = S;
        }
        n = u === -1 || s === -1 ? null : { start: u, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (wi = { focusedElem: e, selectionRange: n }, $l = !1, z = t; z !== null; ) if (t = z, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, z = e;
  else for (; z !== null; ) {
    t = z;
    try {
      var k = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (k !== null) {
            var g = k.memoizedProps, j = k.memoizedState, f = t.stateNode, a = f.getSnapshotBeforeUpdate(t.elementType === t.type ? g : ot(t.type, g), j);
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
          throw Error(w(163));
      }
    } catch (v) {
      ue(t, t.return, v);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, z = e;
      break;
    }
    z = t.return;
  }
  return k = Xs, Xs = !1, k;
}
function zr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Di(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function po(e, t) {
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
function of(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, of(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[gt], delete t[Ur], delete t[xi], delete t[gp], delete t[vp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function uf(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Gs(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || uf(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Fi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Al));
  else if (r !== 4 && (e = e.child, e !== null)) for (Fi(e, t, n), e = e.sibling; e !== null; ) Fi(e, t, n), e = e.sibling;
}
function $i(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for ($i(e, t, n), e = e.sibling; e !== null; ) $i(e, t, n), e = e.sibling;
}
var xe = null, it = !1;
function Dt(e, t, n) {
  for (n = n.child; n !== null; ) sf(e, t, n), n = n.sibling;
}
function sf(e, t, n) {
  if (vt && typeof vt.onCommitFiberUnmount == "function") try {
    vt.onCommitFiberUnmount(lo, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Me || Fn(n, t);
    case 6:
      var r = xe, l = it;
      xe = null, Dt(e, t, n), xe = r, it = l, xe !== null && (it ? (e = xe, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : xe.removeChild(n.stateNode));
      break;
    case 18:
      xe !== null && (it ? (e = xe, n = n.stateNode, e.nodeType === 8 ? Fo(e.parentNode, n) : e.nodeType === 1 && Fo(e, n), Ir(e)) : Fo(xe, n.stateNode));
      break;
    case 4:
      r = xe, l = it, xe = n.stateNode.containerInfo, it = !0, Dt(e, t, n), xe = r, it = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Me && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Di(n, t, i), l = l.next;
        } while (l !== r);
      }
      Dt(e, t, n);
      break;
    case 1:
      if (!Me && (Fn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (u) {
        ue(n, t, u);
      }
      Dt(e, t, n);
      break;
    case 21:
      Dt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Me = (r = Me) || n.memoizedState !== null, Dt(e, t, n), Me = r) : Dt(e, t, n);
      break;
    default:
      Dt(e, t, n);
  }
}
function Zs(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Ip()), t.forEach(function(r) {
      var l = Vp.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function lt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, u = i;
      e: for (; u !== null; ) {
        switch (u.tag) {
          case 5:
            xe = u.stateNode, it = !1;
            break e;
          case 3:
            xe = u.stateNode.containerInfo, it = !0;
            break e;
          case 4:
            xe = u.stateNode.containerInfo, it = !0;
            break e;
        }
        u = u.return;
      }
      if (xe === null) throw Error(w(160));
      sf(o, i, l), xe = null, it = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (c) {
      ue(l, t, c);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) af(t, e), t = t.sibling;
}
function af(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (lt(t, e), ht(e), r & 4) {
        try {
          zr(3, e, e.return), po(3, e);
        } catch (g) {
          ue(e, e.return, g);
        }
        try {
          zr(5, e, e.return);
        } catch (g) {
          ue(e, e.return, g);
        }
      }
      break;
    case 1:
      lt(t, e), ht(e), r & 512 && n !== null && Fn(n, n.return);
      break;
    case 5:
      if (lt(t, e), ht(e), r & 512 && n !== null && Fn(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          Tr(l, "");
        } catch (g) {
          ue(e, e.return, g);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, u = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          u === "input" && o.type === "radio" && o.name != null && Ta(l, o), si(u, i);
          var c = si(u, o);
          for (i = 0; i < s.length; i += 2) {
            var p = s[i], m = s[i + 1];
            p === "style" ? Da(l, m) : p === "dangerouslySetInnerHTML" ? ja(l, m) : p === "children" ? Tr(l, m) : Zi(l, p, m, c);
          }
          switch (u) {
            case "input":
              ri(l, o);
              break;
            case "textarea":
              La(l, o);
              break;
            case "select":
              var h = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var S = o.value;
              S != null ? Un(l, !!o.multiple, S, !1) : h !== !!o.multiple && (o.defaultValue != null ? Un(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Un(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[Ur] = o;
        } catch (g) {
          ue(e, e.return, g);
        }
      }
      break;
    case 6:
      if (lt(t, e), ht(e), r & 4) {
        if (e.stateNode === null) throw Error(w(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (g) {
          ue(e, e.return, g);
        }
      }
      break;
    case 3:
      if (lt(t, e), ht(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Ir(t.containerInfo);
      } catch (g) {
        ue(e, e.return, g);
      }
      break;
    case 4:
      lt(t, e), ht(e);
      break;
    case 13:
      lt(t, e), ht(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (Pu = ae())), r & 4 && Zs(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (Me = (c = Me) || p, lt(t, e), Me = c) : lt(t, e), ht(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !p && e.mode & 1) for (z = e, p = e.child; p !== null; ) {
          for (m = z = p; z !== null; ) {
            switch (h = z, S = h.child, h.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                zr(4, h, h.return);
                break;
              case 1:
                Fn(h, h.return);
                var k = h.stateNode;
                if (typeof k.componentWillUnmount == "function") {
                  r = h, n = h.return;
                  try {
                    t = r, k.props = t.memoizedProps, k.state = t.memoizedState, k.componentWillUnmount();
                  } catch (g) {
                    ue(r, n, g);
                  }
                }
                break;
              case 5:
                Fn(h, h.return);
                break;
              case 22:
                if (h.memoizedState !== null) {
                  qs(m);
                  continue;
                }
            }
            S !== null ? (S.return = h, z = S) : qs(m);
          }
          p = p.sibling;
        }
        e: for (p = null, m = e; ; ) {
          if (m.tag === 5) {
            if (p === null) {
              p = m;
              try {
                l = m.stateNode, c ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (u = m.stateNode, s = m.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = Ia("display", i));
              } catch (g) {
                ue(e, e.return, g);
              }
            }
          } else if (m.tag === 6) {
            if (p === null) try {
              m.stateNode.nodeValue = c ? "" : m.memoizedProps;
            } catch (g) {
              ue(e, e.return, g);
            }
          } else if ((m.tag !== 22 && m.tag !== 23 || m.memoizedState === null || m === e) && m.child !== null) {
            m.child.return = m, m = m.child;
            continue;
          }
          if (m === e) break e;
          for (; m.sibling === null; ) {
            if (m.return === null || m.return === e) break e;
            p === m && (p = null), m = m.return;
          }
          p === m && (p = null), m.sibling.return = m.return, m = m.sibling;
        }
      }
      break;
    case 19:
      lt(t, e), ht(e), r & 4 && Zs(e);
      break;
    case 21:
      break;
    default:
      lt(
        t,
        e
      ), ht(e);
  }
}
function ht(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (uf(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(w(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (Tr(l, ""), r.flags &= -33);
          var o = Gs(e);
          $i(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, u = Gs(e);
          Fi(e, u, i);
          break;
        default:
          throw Error(w(161));
      }
    } catch (s) {
      ue(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Op(e, t, n) {
  z = e, cf(e);
}
function cf(e, t, n) {
  for (var r = (e.mode & 1) !== 0; z !== null; ) {
    var l = z, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || yl;
      if (!i) {
        var u = l.alternate, s = u !== null && u.memoizedState !== null || Me;
        u = yl;
        var c = Me;
        if (yl = i, (Me = s) && !c) for (z = l; z !== null; ) i = z, s = i.child, i.tag === 22 && i.memoizedState !== null ? bs(l) : s !== null ? (s.return = i, z = s) : bs(l);
        for (; o !== null; ) z = o, cf(o), o = o.sibling;
        z = l, yl = u, Me = c;
      }
      Js(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, z = o) : Js(e);
  }
}
function Js(e) {
  for (; z !== null; ) {
    var t = z;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Me || po(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Me) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : ot(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && Ds(t, o, r);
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
              Ds(t, i, n);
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
                var p = c.memoizedState;
                if (p !== null) {
                  var m = p.dehydrated;
                  m !== null && Ir(m);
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
            throw Error(w(163));
        }
        Me || t.flags & 512 && Oi(t);
      } catch (h) {
        ue(t, t.return, h);
      }
    }
    if (t === e) {
      z = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, z = n;
      break;
    }
    z = t.return;
  }
}
function qs(e) {
  for (; z !== null; ) {
    var t = z;
    if (t === e) {
      z = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, z = n;
      break;
    }
    z = t.return;
  }
}
function bs(e) {
  for (; z !== null; ) {
    var t = z;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            po(4, t);
          } catch (s) {
            ue(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              ue(t, l, s);
            }
          }
          var o = t.return;
          try {
            Oi(t);
          } catch (s) {
            ue(t, o, s);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Oi(t);
          } catch (s) {
            ue(t, i, s);
          }
      }
    } catch (s) {
      ue(t, t.return, s);
    }
    if (t === e) {
      z = null;
      break;
    }
    var u = t.sibling;
    if (u !== null) {
      u.return = t.return, z = u;
      break;
    }
    z = t.return;
  }
}
var Fp = Math.ceil, ql = Lt.ReactCurrentDispatcher, Mu = Lt.ReactCurrentOwner, et = Lt.ReactCurrentBatchConfig, K = 0, we = null, fe = null, Ee = 0, Be = 0, $n = tn(0), he = 0, Qr = null, gn = 0, ho = 0, Nu = 0, Mr = null, Fe = null, Pu = 0, Jn = 1 / 0, xt = null, bl = !1, Ui = null, Gt = null, gl = !1, Bt = null, eo = 0, Nr = 0, Hi = null, Nl = -1, Pl = 0;
function Le() {
  return K & 6 ? ae() : Nl !== -1 ? Nl : Nl = ae();
}
function Zt(e) {
  return e.mode & 1 ? K & 2 && Ee !== 0 ? Ee & -Ee : Sp.transition !== null ? (Pl === 0 && (Pl = Ya()), Pl) : (e = G, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ec(e.type)), e) : 1;
}
function at(e, t, n, r) {
  if (50 < Nr) throw Nr = 0, Hi = null, Error(w(185));
  Yr(e, n, r), (!(K & 2) || e !== we) && (e === we && (!(K & 2) && (ho |= n), he === 4 && At(e, Ee)), Ae(e, r), n === 1 && K === 0 && !(t.mode & 1) && (Jn = ae() + 500, ao && nn()));
}
function Ae(e, t) {
  var n = e.callbackNode;
  Sd(e, t);
  var r = Fl(e, e === we ? Ee : 0);
  if (r === 0) n !== null && ss(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && ss(n), t === 1) e.tag === 0 ? wp(ea.bind(null, e)) : wc(ea.bind(null, e)), mp(function() {
      !(K & 6) && nn();
    }), n = null;
    else {
      switch (Xa(r)) {
        case 1:
          n = tu;
          break;
        case 4:
          n = Qa;
          break;
        case 16:
          n = Ol;
          break;
        case 536870912:
          n = Ka;
          break;
        default:
          n = Ol;
      }
      n = vf(n, ff.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function ff(e, t) {
  if (Nl = -1, Pl = 0, K & 6) throw Error(w(327));
  var n = e.callbackNode;
  if (Vn() && e.callbackNode !== n) return null;
  var r = Fl(e, e === we ? Ee : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = to(e, r);
  else {
    t = r;
    var l = K;
    K |= 2;
    var o = pf();
    (we !== e || Ee !== t) && (xt = null, Jn = ae() + 500, dn(e, t));
    do
      try {
        Hp();
        break;
      } catch (u) {
        df(e, u);
      }
    while (!0);
    hu(), ql.current = o, K = l, fe !== null ? t = 0 : (we = null, Ee = 0, t = he);
  }
  if (t !== 0) {
    if (t === 2 && (l = pi(e), l !== 0 && (r = l, t = Ai(e, l))), t === 1) throw n = Qr, dn(e, 0), At(e, r), Ae(e, ae()), n;
    if (t === 6) At(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !$p(l) && (t = to(e, r), t === 2 && (o = pi(e), o !== 0 && (r = o, t = Ai(e, o))), t === 1)) throw n = Qr, dn(e, 0), At(e, r), Ae(e, ae()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(w(345));
        case 2:
          sn(e, Fe, xt);
          break;
        case 3:
          if (At(e, r), (r & 130023424) === r && (t = Pu + 500 - ae(), 10 < t)) {
            if (Fl(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              Le(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = ki(sn.bind(null, e, Fe, xt), t);
            break;
          }
          sn(e, Fe, xt);
          break;
        case 4:
          if (At(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - st(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = ae() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Fp(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = ki(sn.bind(null, e, Fe, xt), r);
            break;
          }
          sn(e, Fe, xt);
          break;
        case 5:
          sn(e, Fe, xt);
          break;
        default:
          throw Error(w(329));
      }
    }
  }
  return Ae(e, ae()), e.callbackNode === n ? ff.bind(null, e) : null;
}
function Ai(e, t) {
  var n = Mr;
  return e.current.memoizedState.isDehydrated && (dn(e, t).flags |= 256), e = to(e, t), e !== 2 && (t = Fe, Fe = n, t !== null && Wi(t)), e;
}
function Wi(e) {
  Fe === null ? Fe = e : Fe.push.apply(Fe, e);
}
function $p(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!ct(o(), l)) return !1;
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
function At(e, t) {
  for (t &= ~Nu, t &= ~ho, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - st(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function ea(e) {
  if (K & 6) throw Error(w(327));
  Vn();
  var t = Fl(e, 0);
  if (!(t & 1)) return Ae(e, ae()), null;
  var n = to(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = pi(e);
    r !== 0 && (t = r, n = Ai(e, r));
  }
  if (n === 1) throw n = Qr, dn(e, 0), At(e, t), Ae(e, ae()), n;
  if (n === 6) throw Error(w(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, sn(e, Fe, xt), Ae(e, ae()), null;
}
function Tu(e, t) {
  var n = K;
  K |= 1;
  try {
    return e(t);
  } finally {
    K = n, K === 0 && (Jn = ae() + 500, ao && nn());
  }
}
function vn(e) {
  Bt !== null && Bt.tag === 0 && !(K & 6) && Vn();
  var t = K;
  K |= 1;
  var n = et.transition, r = G;
  try {
    if (et.transition = null, G = 1, e) return e();
  } finally {
    G = r, et.transition = n, K = t, !(K & 6) && nn();
  }
}
function Lu() {
  Be = $n.current, b($n);
}
function dn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, hp(n)), fe !== null) for (n = fe.return; n !== null; ) {
    var r = n;
    switch (fu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Wl();
        break;
      case 3:
        Gn(), b(Ue), b(Ne), Su();
        break;
      case 5:
        wu(r);
        break;
      case 4:
        Gn();
        break;
      case 13:
        b(re);
        break;
      case 19:
        b(re);
        break;
      case 10:
        mu(r.type._context);
        break;
      case 22:
      case 23:
        Lu();
    }
    n = n.return;
  }
  if (we = e, fe = e = Jt(e.current, null), Ee = Be = t, he = 0, Qr = null, Nu = ho = gn = 0, Fe = Mr = null, cn !== null) {
    for (t = 0; t < cn.length; t++) if (n = cn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    cn = null;
  }
  return e;
}
function df(e, t) {
  do {
    var n = fe;
    try {
      if (hu(), Cl.current = Jl, Zl) {
        for (var r = le.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Zl = !1;
      }
      if (yn = 0, ve = pe = le = null, Cr = !1, Wr = 0, Mu.current = null, n === null || n.return === null) {
        he = 1, Qr = t, fe = null;
        break;
      }
      e: {
        var o = e, i = n.return, u = n, s = t;
        if (t = Ee, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var c = s, p = u, m = p.tag;
          if (!(p.mode & 1) && (m === 0 || m === 11 || m === 15)) {
            var h = p.alternate;
            h ? (p.updateQueue = h.updateQueue, p.memoizedState = h.memoizedState, p.lanes = h.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var S = As(i);
          if (S !== null) {
            S.flags &= -257, Ws(S, i, u, o, t), S.mode & 1 && Hs(o, c, t), t = S, s = c;
            var k = t.updateQueue;
            if (k === null) {
              var g = /* @__PURE__ */ new Set();
              g.add(s), t.updateQueue = g;
            } else k.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Hs(o, c, t), Ru();
              break e;
            }
            s = Error(w(426));
          }
        } else if (te && u.mode & 1) {
          var j = As(i);
          if (j !== null) {
            !(j.flags & 65536) && (j.flags |= 256), Ws(j, i, u, o, t), du(Zn(s, u));
            break e;
          }
        }
        o = s = Zn(s, u), he !== 4 && (he = 2), Mr === null ? Mr = [o] : Mr.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var f = Xc(o, s, t);
              Is(o, f);
              break e;
            case 1:
              u = s;
              var a = o.type, d = o.stateNode;
              if (!(o.flags & 128) && (typeof a.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (Gt === null || !Gt.has(d)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var v = Gc(o, u, t);
                Is(o, v);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      mf(n);
    } catch (_) {
      t = _, fe === n && n !== null && (fe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function pf() {
  var e = ql.current;
  return ql.current = Jl, e === null ? Jl : e;
}
function Ru() {
  (he === 0 || he === 3 || he === 2) && (he = 4), we === null || !(gn & 268435455) && !(ho & 268435455) || At(we, Ee);
}
function to(e, t) {
  var n = K;
  K |= 2;
  var r = pf();
  (we !== e || Ee !== t) && (xt = null, dn(e, t));
  do
    try {
      Up();
      break;
    } catch (l) {
      df(e, l);
    }
  while (!0);
  if (hu(), K = n, ql.current = r, fe !== null) throw Error(w(261));
  return we = null, Ee = 0, he;
}
function Up() {
  for (; fe !== null; ) hf(fe);
}
function Hp() {
  for (; fe !== null && !fd(); ) hf(fe);
}
function hf(e) {
  var t = gf(e.alternate, e, Be);
  e.memoizedProps = e.pendingProps, t === null ? mf(e) : fe = t, Mu.current = null;
}
function mf(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = jp(n, t), n !== null) {
        n.flags &= 32767, fe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        he = 6, fe = null;
        return;
      }
    } else if (n = Rp(n, t, Be), n !== null) {
      fe = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      fe = t;
      return;
    }
    fe = t = e;
  } while (t !== null);
  he === 0 && (he = 5);
}
function sn(e, t, n) {
  var r = G, l = et.transition;
  try {
    et.transition = null, G = 1, Ap(e, t, n, r);
  } finally {
    et.transition = l, G = r;
  }
  return null;
}
function Ap(e, t, n, r) {
  do
    Vn();
  while (Bt !== null);
  if (K & 6) throw Error(w(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(w(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (kd(e, o), e === we && (fe = we = null, Ee = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || gl || (gl = !0, vf(Ol, function() {
    return Vn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = et.transition, et.transition = null;
    var i = G;
    G = 1;
    var u = K;
    K |= 4, Mu.current = null, Dp(e, n), af(n, e), up(wi), $l = !!vi, wi = vi = null, e.current = n, Op(n), dd(), K = u, G = i, et.transition = o;
  } else e.current = n;
  if (gl && (gl = !1, Bt = e, eo = l), o = e.pendingLanes, o === 0 && (Gt = null), md(n.stateNode), Ae(e, ae()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (bl) throw bl = !1, e = Ui, Ui = null, e;
  return eo & 1 && e.tag !== 0 && Vn(), o = e.pendingLanes, o & 1 ? e === Hi ? Nr++ : (Nr = 0, Hi = e) : Nr = 0, nn(), null;
}
function Vn() {
  if (Bt !== null) {
    var e = Xa(eo), t = et.transition, n = G;
    try {
      if (et.transition = null, G = 16 > e ? 16 : e, Bt === null) var r = !1;
      else {
        if (e = Bt, Bt = null, eo = 0, K & 6) throw Error(w(331));
        var l = K;
        for (K |= 4, z = e.current; z !== null; ) {
          var o = z, i = o.child;
          if (z.flags & 16) {
            var u = o.deletions;
            if (u !== null) {
              for (var s = 0; s < u.length; s++) {
                var c = u[s];
                for (z = c; z !== null; ) {
                  var p = z;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      zr(8, p, o);
                  }
                  var m = p.child;
                  if (m !== null) m.return = p, z = m;
                  else for (; z !== null; ) {
                    p = z;
                    var h = p.sibling, S = p.return;
                    if (of(p), p === c) {
                      z = null;
                      break;
                    }
                    if (h !== null) {
                      h.return = S, z = h;
                      break;
                    }
                    z = S;
                  }
                }
              }
              var k = o.alternate;
              if (k !== null) {
                var g = k.child;
                if (g !== null) {
                  k.child = null;
                  do {
                    var j = g.sibling;
                    g.sibling = null, g = j;
                  } while (g !== null);
                }
              }
              z = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, z = i;
          else e: for (; z !== null; ) {
            if (o = z, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                zr(9, o, o.return);
            }
            var f = o.sibling;
            if (f !== null) {
              f.return = o.return, z = f;
              break e;
            }
            z = o.return;
          }
        }
        var a = e.current;
        for (z = a; z !== null; ) {
          i = z;
          var d = i.child;
          if (i.subtreeFlags & 2064 && d !== null) d.return = i, z = d;
          else e: for (i = a; z !== null; ) {
            if (u = z, u.flags & 2048) try {
              switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  po(9, u);
              }
            } catch (_) {
              ue(u, u.return, _);
            }
            if (u === i) {
              z = null;
              break e;
            }
            var v = u.sibling;
            if (v !== null) {
              v.return = u.return, z = v;
              break e;
            }
            z = u.return;
          }
        }
        if (K = l, nn(), vt && typeof vt.onPostCommitFiberRoot == "function") try {
          vt.onPostCommitFiberRoot(lo, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      G = n, et.transition = t;
    }
  }
  return !1;
}
function ta(e, t, n) {
  t = Zn(n, t), t = Xc(e, t, 1), e = Xt(e, t, 1), t = Le(), e !== null && (Yr(e, 1, t), Ae(e, t));
}
function ue(e, t, n) {
  if (e.tag === 3) ta(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      ta(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Gt === null || !Gt.has(r))) {
        e = Zn(n, e), e = Gc(t, e, 1), t = Xt(t, e, 1), e = Le(), t !== null && (Yr(t, 1, e), Ae(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Wp(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Le(), e.pingedLanes |= e.suspendedLanes & n, we === e && (Ee & n) === n && (he === 4 || he === 3 && (Ee & 130023424) === Ee && 500 > ae() - Pu ? dn(e, 0) : Nu |= n), Ae(e, t);
}
function yf(e, t) {
  t === 0 && (e.mode & 1 ? (t = ul, ul <<= 1, !(ul & 130023424) && (ul = 4194304)) : t = 1);
  var n = Le();
  e = Pt(e, t), e !== null && (Yr(e, t, n), Ae(e, n));
}
function Bp(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), yf(e, n);
}
function Vp(e, t) {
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
      throw Error(w(314));
  }
  r !== null && r.delete(t), yf(e, n);
}
var gf;
gf = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ue.current) $e = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return $e = !1, Lp(e, t, n);
    $e = !!(e.flags & 131072);
  }
  else $e = !1, te && t.flags & 1048576 && Sc(t, Ql, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Ml(e, t), e = t.pendingProps;
      var l = Kn(t, Ne.current);
      Bn(t, n), l = xu(null, t, r, e, l, n);
      var o = Eu();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, He(r) ? (o = !0, Bl(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, gu(t), l.updater = fo, t.stateNode = l, l._reactInternals = t, Ni(t, r, e, n), t = Li(null, t, r, !0, o, n)) : (t.tag = 0, te && o && cu(t), Te(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Ml(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Kp(r), e = ot(r, e), l) {
          case 0:
            t = Ti(null, t, r, e, n);
            break e;
          case 1:
            t = Qs(null, t, r, e, n);
            break e;
          case 11:
            t = Bs(null, t, r, e, n);
            break e;
          case 14:
            t = Vs(null, t, r, ot(r.type, e), n);
            break e;
        }
        throw Error(w(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), Ti(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), Qs(e, t, r, l, n);
    case 3:
      e: {
        if (bc(t), e === null) throw Error(w(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, zc(e, t), Xl(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Zn(Error(w(423)), t), t = Ks(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Zn(Error(w(424)), t), t = Ks(e, t, r, n, l);
          break e;
        } else for (Ve = Yt(t.stateNode.containerInfo.firstChild), Qe = t, te = !0, ut = null, n = _c(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Yn(), r === l) {
            t = Tt(e, t, n);
            break e;
          }
          Te(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Mc(t), e === null && Ci(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Si(r, l) ? i = null : o !== null && Si(r, o) && (t.flags |= 32), qc(e, t), Te(e, t, i, n), t.child;
    case 6:
      return e === null && Ci(t), null;
    case 13:
      return ef(e, t, n);
    case 4:
      return vu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Xn(t, null, r, n) : Te(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), Bs(e, t, r, l, n);
    case 7:
      return Te(e, t, t.pendingProps, n), t.child;
    case 8:
      return Te(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Te(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Z(Kl, r._currentValue), r._currentValue = i, o !== null) if (ct(o.value, i)) {
          if (o.children === l.children && !Ue.current) {
            t = Tt(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var u = o.dependencies;
          if (u !== null) {
            i = o.child;
            for (var s = u.firstContext; s !== null; ) {
              if (s.context === r) {
                if (o.tag === 1) {
                  s = zt(-1, n & -n), s.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var p = c.pending;
                    p === null ? s.next = s : (s.next = p.next, p.next = s), c.pending = s;
                  }
                }
                o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), zi(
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
            if (i = o.return, i === null) throw Error(w(341));
            i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), zi(i, n, t), i = o.sibling;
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
        Te(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, Bn(t, n), l = tt(l), r = r(l), t.flags |= 1, Te(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = ot(r, t.pendingProps), l = ot(r.type, l), Vs(e, t, r, l, n);
    case 15:
      return Zc(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : ot(r, l), Ml(e, t), t.tag = 1, He(r) ? (e = !0, Bl(t)) : e = !1, Bn(t, n), Yc(t, r, l), Ni(t, r, l, n), Li(null, t, r, !0, e, n);
    case 19:
      return tf(e, t, n);
    case 22:
      return Jc(e, t, n);
  }
  throw Error(w(156, t.tag));
};
function vf(e, t) {
  return Va(e, t);
}
function Qp(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function be(e, t, n, r) {
  return new Qp(e, t, n, r);
}
function ju(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Kp(e) {
  if (typeof e == "function") return ju(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === qi) return 11;
    if (e === bi) return 14;
  }
  return 2;
}
function Jt(e, t) {
  var n = e.alternate;
  return n === null ? (n = be(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Tl(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") ju(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case Nn:
      return pn(n.children, l, o, t);
    case Ji:
      i = 8, l |= 8;
      break;
    case qo:
      return e = be(12, n, t, l | 2), e.elementType = qo, e.lanes = o, e;
    case bo:
      return e = be(13, n, t, l), e.elementType = bo, e.lanes = o, e;
    case ei:
      return e = be(19, n, t, l), e.elementType = ei, e.lanes = o, e;
    case Ma:
      return mo(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Ca:
          i = 10;
          break e;
        case za:
          i = 9;
          break e;
        case qi:
          i = 11;
          break e;
        case bi:
          i = 14;
          break e;
        case $t:
          i = 16, r = null;
          break e;
      }
      throw Error(w(130, e == null ? e : typeof e, ""));
  }
  return t = be(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function pn(e, t, n, r) {
  return e = be(7, e, r, t), e.lanes = n, e;
}
function mo(e, t, n, r) {
  return e = be(22, e, r, t), e.elementType = Ma, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Qo(e, t, n) {
  return e = be(6, e, null, t), e.lanes = n, e;
}
function Ko(e, t, n) {
  return t = be(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Yp(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = zo(0), this.expirationTimes = zo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = zo(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function Iu(e, t, n, r, l, o, i, u, s) {
  return e = new Yp(e, t, n, u, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = be(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, gu(o), e;
}
function Xp(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Mn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function wf(e) {
  if (!e) return bt;
  e = e._reactInternals;
  e: {
    if (Sn(e) !== e || e.tag !== 1) throw Error(w(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (He(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(w(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (He(n)) return vc(e, n, t);
  }
  return t;
}
function Sf(e, t, n, r, l, o, i, u, s) {
  return e = Iu(n, r, !0, e, l, o, i, u, s), e.context = wf(null), n = e.current, r = Le(), l = Zt(n), o = zt(r, l), o.callback = t ?? null, Xt(n, o, l), e.current.lanes = l, Yr(e, l, r), Ae(e, r), e;
}
function yo(e, t, n, r) {
  var l = t.current, o = Le(), i = Zt(l);
  return n = wf(n), t.context === null ? t.context = n : t.pendingContext = n, t = zt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Xt(l, t, i), e !== null && (at(e, l, i, o), _l(e, l, i)), i;
}
function no(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function na(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Du(e, t) {
  na(e, t), (e = e.alternate) && na(e, t);
}
function Gp() {
  return null;
}
var kf = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Ou(e) {
  this._internalRoot = e;
}
go.prototype.render = Ou.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(w(409));
  yo(e, t, null, null);
};
go.prototype.unmount = Ou.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    vn(function() {
      yo(null, e, null, null);
    }), t[Nt] = null;
  }
};
function go(e) {
  this._internalRoot = e;
}
go.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Ja();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Ht.length && t !== 0 && t < Ht[n].priority; n++) ;
    Ht.splice(n, 0, e), n === 0 && ba(e);
  }
};
function Fu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function vo(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function ra() {
}
function Zp(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = no(i);
        o.call(c);
      };
    }
    var i = Sf(t, r, e, 0, null, !1, !1, "", ra);
    return e._reactRootContainer = i, e[Nt] = i.current, Fr(e.nodeType === 8 ? e.parentNode : e), vn(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var u = r;
    r = function() {
      var c = no(s);
      u.call(c);
    };
  }
  var s = Iu(e, 0, !1, null, null, !1, !1, "", ra);
  return e._reactRootContainer = s, e[Nt] = s.current, Fr(e.nodeType === 8 ? e.parentNode : e), vn(function() {
    yo(t, s, n, r);
  }), s;
}
function wo(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var u = l;
      l = function() {
        var s = no(i);
        u.call(s);
      };
    }
    yo(t, i, e, l);
  } else i = Zp(n, t, e, l, r);
  return no(i);
}
Ga = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = vr(t.pendingLanes);
        n !== 0 && (nu(t, n | 1), Ae(t, ae()), !(K & 6) && (Jn = ae() + 500, nn()));
      }
      break;
    case 13:
      vn(function() {
        var r = Pt(e, 1);
        if (r !== null) {
          var l = Le();
          at(r, e, 1, l);
        }
      }), Du(e, 1);
  }
};
ru = function(e) {
  if (e.tag === 13) {
    var t = Pt(e, 134217728);
    if (t !== null) {
      var n = Le();
      at(t, e, 134217728, n);
    }
    Du(e, 134217728);
  }
};
Za = function(e) {
  if (e.tag === 13) {
    var t = Zt(e), n = Pt(e, t);
    if (n !== null) {
      var r = Le();
      at(n, e, t, r);
    }
    Du(e, t);
  }
};
Ja = function() {
  return G;
};
qa = function(e, t) {
  var n = G;
  try {
    return G = e, t();
  } finally {
    G = n;
  }
};
ci = function(e, t, n) {
  switch (t) {
    case "input":
      if (ri(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = so(r);
            if (!l) throw Error(w(90));
            Pa(r), ri(r, l);
          }
        }
      }
      break;
    case "textarea":
      La(e, n);
      break;
    case "select":
      t = n.value, t != null && Un(e, !!n.multiple, t, !1);
  }
};
$a = Tu;
Ua = vn;
var Jp = { usingClientEntryPoint: !1, Events: [Gr, Rn, so, Oa, Fa, Tu] }, mr = { findFiberByHostInstance: an, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, qp = { bundleType: mr.bundleType, version: mr.version, rendererPackageName: mr.rendererPackageName, rendererConfig: mr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Lt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Wa(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: mr.findFiberByHostInstance || Gp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    lo = vl.inject(qp), vt = vl;
  } catch {
  }
}
Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Jp;
Ye.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Fu(t)) throw Error(w(200));
  return Xp(e, t, null, n);
};
Ye.createRoot = function(e, t) {
  if (!Fu(e)) throw Error(w(299));
  var n = !1, r = "", l = kf;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Iu(e, 1, !1, null, null, n, !1, r, l), e[Nt] = t.current, Fr(e.nodeType === 8 ? e.parentNode : e), new Ou(t);
};
Ye.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(w(188)) : (e = Object.keys(e).join(","), Error(w(268, e)));
  return e = Wa(t), e = e === null ? null : e.stateNode, e;
};
Ye.flushSync = function(e) {
  return vn(e);
};
Ye.hydrate = function(e, t, n) {
  if (!vo(t)) throw Error(w(200));
  return wo(null, e, t, !0, n);
};
Ye.hydrateRoot = function(e, t, n) {
  if (!Fu(e)) throw Error(w(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = kf;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Sf(t, null, e, 1, n ?? null, l, !1, o, i), e[Nt] = t.current, Fr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new go(t);
};
Ye.render = function(e, t, n) {
  if (!vo(t)) throw Error(w(200));
  return wo(null, e, t, !1, n);
};
Ye.unmountComponentAtNode = function(e) {
  if (!vo(e)) throw Error(w(40));
  return e._reactRootContainer ? (vn(function() {
    wo(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Nt] = null;
    });
  }), !0) : !1;
};
Ye.unstable_batchedUpdates = Tu;
Ye.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!vo(n)) throw Error(w(200));
  if (e == null || e._reactInternals === void 0) throw Error(w(38));
  return wo(e, t, n, !1, r);
};
Ye.version = "18.3.1-next-f1338f8080-20240426";
function xf() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xf);
    } catch (e) {
      console.error(e);
    }
}
xf(), ka.exports = Ye;
var bp = ka.exports, Ef, la = bp;
Ef = la.createRoot, la.hydrateRoot;
function eh(e) {
  try {
    const t = localStorage.getItem(e);
    if (t === "dark" || t === "light") return t;
  } catch {
  }
  return "host";
}
function th(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function Yo() {
  try {
    const e = document.documentElement;
    if (e.classList.contains("dark")) return !0;
    const t = getComputedStyle(e).colorScheme || "";
    return !!/dark/i.test(t);
  } catch {
    return !0;
  }
}
function nh(e) {
  try {
    const t = new MutationObserver(e);
    return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }), () => t.disconnect();
  } catch {
    return () => {
    };
  }
}
function rh(e) {
  return e === "host" ? "dark" : e === "dark" ? "light" : "host";
}
const lh = "invert(1) hue-rotate(180deg)";
function Xo(e) {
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
const Go = window.__TSP_EXT__;
function oh(e) {
  const t = String(e.symbol || ""), n = typeof e.change_pct == "number" && Number.isFinite(e.change_pct) ? e.change_pct : null, r = typeof e.float_market_cap == "number" && e.float_market_cap > 0 ? e.float_market_cap : typeof e.market_cap == "number" && e.market_cap > 0 ? e.market_cap : null;
  return {
    symbol: t,
    bare: t.split(".")[0] || t,
    name: String(e.name || t),
    pct: n == null ? null : n * 100,
    price: typeof e.close == "number" && Number.isFinite(e.close) ? e.close : 0,
    amount: typeof e.amount == "number" && Number.isFinite(e.amount) ? e.amount : 0,
    turnover: typeof e.turnover_rate == "number" && Number.isFinite(e.turnover_rate) ? e.turnover_rate : null,
    cap: r,
    limitUps: typeof e.consecutive_limit_ups == "number" ? e.consecutive_limit_ups : 0,
    industry: null,
    industry1: null,
    industry2: null
  };
}
async function oa(e) {
  const t = await e.marketSnapshot(), r = ((t == null ? void 0 : t.rows) || []).map(oh).filter((l) => l.pct != null || l.amount > 0);
  return { asOf: (t == null ? void 0 : t.as_of) ?? null, stocks: r };
}
const ih = /行业|industry|sector/i, uh = {
  industry: "ext_hy_ths",
  concept: "ext_gn_ths"
};
function sh(e, t) {
  if (!Array.isArray(e)) return null;
  const n = ih, r = e.map((l) => {
    var i;
    const o = (i = l.fields) == null ? void 0 : i.find((u) => n.test(`${u.name} ${u.label}`));
    return o ? { id: l.id, field: o.name, label: l.label || l.id } : null;
  }).filter((l) => l != null);
  return r.length === 0 ? null : r.find((l) => l.id === uh[t]) || r[0];
}
const ah = /[、,，;；|/\s]+/;
async function ch(e, t) {
  const n = /* @__PURE__ */ new Map(), r = await e.extDataRows(t.id, { limit: 2e4 }), l = (r == null ? void 0 : r.rows) || [];
  for (const o of l) {
    const i = o[t.field];
    if (i == null) continue;
    const u = String(i).split(ah).map((s) => s.trim()).find(Boolean);
    if (u)
      for (const s of _f(o))
        n.set(s, u);
  }
  return n;
}
function _f(e) {
  const t = [];
  for (const n of ["symbol", "code", "股票代码", "代码"]) {
    const r = e[n];
    if (r == null) continue;
    const l = String(r).trim().toUpperCase();
    l && (t.push(l), l.includes(".") && t.push(l.split(".")[0]));
  }
  return t;
}
const fh = /[-－—–]/;
function Zo(e, t, n) {
  return t ? e.map((r) => {
    const l = t.get(r.symbol) || t.get(r.bare) || null;
    let o = null, i = null;
    if (l) {
      const u = fh.exec(l);
      u && u.index > 0 ? (o = l.slice(0, u.index), i = l.slice(u.index + 1)) : (o = l, i = l);
    }
    return l === r.industry && o === r.industry1 && i === r.industry2 ? r : { ...r, industry: l, industry1: o, industry2: i };
  }) : e;
}
const ia = 1e3, Bi = /* @__PURE__ */ new Map();
async function dh(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let r = 0; r < t.length; r += ia) {
    const l = t.slice(r, r + ia);
    try {
      const o = await e.instrumentNames(l), i = (o == null ? void 0 : o.names) || {};
      for (const [u, s] of Object.entries(i)) {
        const c = String(s || "").trim();
        c && (n.set(u, c), Bi.set(u, c));
      }
    } catch {
    }
  }
  return n;
}
function ph(e) {
  return Bi.size === 0 ? e : e.map((t) => {
    const n = Bi.get(t.symbol);
    return n && n !== t.name ? { ...t, name: n } : t;
  });
}
function hh(e, t) {
  return e.map((n) => {
    const r = t.get(n.symbol);
    return r && r !== n.name ? { ...n, name: r } : n;
  });
}
async function ua(e) {
  try {
    return await e.overviewMarket() ?? null;
  } catch {
    return null;
  }
}
function mh(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
function zn(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 695 || n >= 775 && n <= 905;
}
function yh(e, t) {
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
async function gh(e) {
  try {
    const t = await e.extDataSchemaAll(), n = (t == null ? void 0 : t.items) || [], r = [/主力净流入/, /净流入/, /资金流/, /主力/];
    for (const l of r)
      for (const o of n)
        for (const i of o.columns || [])
          if (/int|float|number/i.test(i.type || "") && l.test(`${i.name} ${i.label || ""}`))
            return { configId: o.id, column: i.name, label: `${o.label}·${i.label || i.name}` };
  } catch {
  }
  return null;
}
async function vh(e, t) {
  const n = /* @__PURE__ */ new Map();
  try {
    const r = await e.extDataRows(t.configId, { limit: 2e4, columns: [t.column] });
    for (const l of (r == null ? void 0 : r.rows) || []) {
      const o = Number(l[t.column]);
      if (!(!Number.isFinite(o) || o === 0))
        for (const i of _f(l)) n.set(i, o);
    }
  } catch {
  }
  return n;
}
function wh(e) {
  if (e.length === 0) return 1;
  const t = [...e].map(Math.abs).sort((r, l) => r - l), n = t[Math.floor(t.length / 2)];
  return n > 0 && n < 100 ? 1e8 : 1;
}
function Sh(e, t, n) {
  const r = (l, o) => {
    const i = /* @__PURE__ */ new Map();
    for (const s of e) {
      const c = l(s);
      if (!c) continue;
      let p = i.get(c);
      if (p || (p = { name: o(s) || c, full: c, board: s.industry1 || c, pct: null, amount: 0, flow: 0, up: 0, down: 0, count: 0, wsum: 0, wtot: 0 }, i.set(c, p)), p.count += 1, p.amount += s.amount, s.pct != null) {
        s.pct > 0.1 ? p.up += 1 : s.pct < -0.1 && (p.down += 1);
        const m = s.cap && s.cap > 0 ? s.cap : 1;
        p.wsum += s.pct * m, p.wtot += m;
      }
      if (t) {
        const m = t.get(s.symbol) ?? t.get(s.bare);
        m != null && (p.flow += m * n);
      }
    }
    const u = [];
    for (const s of i.values()) {
      s.pct = s.wtot > 0 ? s.wsum / s.wtot : null, s.flow === 0 && !t && (s.flow = null);
      const { wsum: c, wtot: p, ...m } = s;
      u.push(m);
    }
    return u.sort((s, c) => (c.pct ?? -999) - (s.pct ?? -999));
  };
  return {
    l1: r((l) => l.industry1, (l) => l.industry1),
    l2: r((l) => l.industry, (l) => l.industry2)
  };
}
function Ot(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e12 ? `${(e / 1e12).toFixed(2)}万亿` : t >= 1e8 ? `${(e / 1e8).toFixed(t >= 1e10 ? 0 : 2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function Ft(e, t = 2) {
  return e == null || !Number.isFinite(e) ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(t)}%`;
}
function kh(e) {
  const t = new Date(e), n = String(t.getHours()).padStart(2, "0"), r = String(t.getMinutes()).padStart(2, "0"), l = String(t.getSeconds()).padStart(2, "0");
  return `${n}:${r}:${l}`;
}
function xh(e) {
  const t = () => {
    let c = e.parentElement;
    for (; c; ) {
      const p = getComputedStyle(c).overflowY;
      if (p === "auto" || p === "scroll") return c;
      c = c.parentElement;
    }
    return null;
  }, n = () => {
    const c = t(), p = c ? c.clientHeight : window.innerHeight;
    p > 0 && (e.style.height = `${p}px`, e.style.maxHeight = `${p}px`, e.style.minHeight = "0px");
  };
  n();
  const r = requestAnimationFrame(n), l = requestAnimationFrame(() => requestAnimationFrame(n)), o = t();
  let i = null, u = null;
  typeof ResizeObserver < "u" && (o && (i = new ResizeObserver(n), i.observe(o)), u = new ResizeObserver(n), u.observe(e));
  const s = () => n();
  return window.addEventListener("resize", s), () => {
    cancelAnimationFrame(r), cancelAnimationFrame(l), i == null || i.disconnect(), u == null || u.disconnect(), window.removeEventListener("resize", s);
  };
}
function Eh(e) {
  let t = !1, n = null, r = 0, l = null;
  const o = [];
  let i = !1;
  const u = () => {
    let g = e.parentElement;
    for (; g; ) {
      const j = getComputedStyle(g).overflowY;
      if (j === "auto" || j === "scroll") return g;
      g = g.parentElement;
    }
    return null;
  }, s = () => {
    const g = window.innerWidth, j = window.innerHeight, f = u();
    if (!f) return { left: 0, top: 0, width: g, height: j };
    const a = f.getBoundingClientRect(), d = Math.max(a.left, 0), v = Math.max(a.top, 0), _ = Math.min(a.right, g), M = Math.min(a.bottom, j);
    return _ - d > 120 && M - v > 120 ? { left: d, top: v, width: _ - d, height: M - v } : { left: 0, top: 0, width: g, height: j };
  }, c = (g) => parseFloat(g) || 0, p = () => {
    if (t || i) return;
    const g = s();
    e.style.left = `${g.left}px`, e.style.top = `${g.top}px`, e.style.width = `${g.width}px`, e.style.height = `${g.height}px`;
    for (let j = 0; j < 2; j++) {
      const f = e.getBoundingClientRect();
      if (f.width === 0 || f.height === 0) break;
      e.style.left = `${c(e.style.left) + g.left - f.left}px`, e.style.top = `${c(e.style.top) + g.top - f.top}px`, e.style.width = `${g.width * c(e.style.width) / f.width}px`, e.style.height = `${g.height * c(e.style.height) / f.height}px`;
    }
    h = `${Math.round(g.left)},${Math.round(g.top)},${Math.round(g.width)},${Math.round(g.height)}`;
  }, m = () => {
    if (t || i || e.offsetWidth === 0 || e.offsetHeight === 0) return;
    const g = s(), j = e.getBoundingClientRect();
    Math.abs(j.left - g.left) + Math.abs(j.top - g.top) + Math.abs(j.width - g.width) + Math.abs(j.height - g.height) > 6 && (i = !0, S(), e.style.position = "relative", e.style.left = "", e.style.top = "", e.style.width = "", e.style.height = "", e.style.maxHeight = "", n = xh(e));
  };
  let h = "";
  const S = () => {
    t = !0, r && window.clearInterval(r), l == null || l.disconnect(), o.forEach((g) => cancelAnimationFrame(g)), window.removeEventListener("resize", p);
  };
  e.style.position = "fixed", e.style.margin = "0", e.style.minHeight = "0px", e.style.boxSizing = "border-box", e.style.zIndex = "1", p(), o.push(requestAnimationFrame(() => {
    p(), m();
  })), o.push(requestAnimationFrame(() => requestAnimationFrame(() => {
    p(), m();
  })));
  const k = u();
  return typeof ResizeObserver < "u" && k && (l = new ResizeObserver(() => p()), l.observe(k)), window.addEventListener("resize", p), r = window.setInterval(() => {
    if (t || i) return;
    const g = s();
    `${Math.round(g.left)},${Math.round(g.top)},${Math.round(g.width)},${Math.round(g.height)}` !== h && p();
  }, 600), () => {
    S(), n == null || n();
  };
}
const Ll = { c: "#ff5c5c", rgb: "255,92,92" }, Rl = { c: "#42e08c", rgb: "66,224,140" }, _h = { c: "#94a3b8", rgb: "148,163,184" }, sa = 60, Ch = 42, Ze = 20, St = 4, zh = 92;
function kt(e) {
  return e == null || Math.abs(e) < 0.1 ? _h : e > 0 ? Ll : Rl;
}
function aa(e) {
  return e.replace("指数", "").replace("综指", "指") || e;
}
let mt = null;
function Mh({ api: e }) {
  const [t, n] = W.useState(() => eh("sectorDaily.theme")), [r, l] = W.useState(() => Yo());
  W.useEffect(() => {
    if (t === "host")
      return l(Yo()), nh(() => l(Yo()));
  }, [t]);
  const o = t === "host" ? r : t === "dark", [i, u] = W.useState([]), [s, c] = W.useState(null), [p, m] = W.useState(null), [h, S] = W.useState("loading"), [k, g] = W.useState(!0), [j, f] = W.useState("刷新"), a = W.useRef(!1), [d, v] = W.useState(""), [_, M] = W.useState(0), [N, L] = W.useState(null), [J, $] = W.useState(null), [de, rn] = W.useState("auto"), ft = W.useRef(null), kn = W.useRef(0), Rt = W.useCallback(async () => {
    g(!0), v("");
    try {
      const [y, E] = await Promise.all([oa(e), ua(e)]);
      c(E), u(y.stocks), M(Date.now());
      const D = y.stocks.filter((O) => !O.name || O.name === O.symbol).map((O) => O.symbol);
      D.length > 0 && dh(e, D).then((O) => {
        O.size > 0 && u((me) => hh(me, O));
      });
    } catch (y) {
      v((y == null ? void 0 : y.message) || String(y));
    } finally {
      g(!1);
    }
    try {
      if (!mt) {
        const y = await e.extDataList(), E = sh(y == null ? void 0 : y.items, "industry");
        if (E) {
          const D = `${E.id}|${E.field}`, O = await ch(e, E);
          mt = { key: D, map: O };
        }
      }
      mt && u((y) => Zo(y, mt.map, "industry"));
    } catch {
    }
    S("loading");
    try {
      const y = await gh(e);
      if (y) {
        const E = await vh(e, y);
        if (E.size > 0) {
          m({ bySymbol: E, unit: wh([...E.values()]), label: y.label }), S("ok");
          return;
        }
      }
      S("none");
    } catch {
      S("none");
    }
  }, [e]), ln = W.useCallback(async () => {
    const y = Date.now();
    if (!(y - kn.current < 2e3)) {
      kn.current = y;
      try {
        const E = await oa(e);
        u(ph(Zo(E.stocks, (mt == null ? void 0 : mt.map) || null, "industry"))), M(y);
      } catch {
      }
    }
  }, [e]);
  W.useEffect(() => {
    Rt();
  }, [Rt]);
  const tr = W.useCallback(async () => {
    if (a.current) return;
    a.current = !0, f("刷新中…");
    const y = Date.now();
    try {
      await Rt();
    } finally {
      const E = Math.max(0, 600 - (Date.now() - y));
      window.setTimeout(() => {
        f("✓ 已刷新 " + (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)), window.setTimeout(() => {
          a.current = !1, f("刷新");
        }, 1500);
      }, E);
    }
  }, [Rt]);
  W.useEffect(() => {
    const y = window.setInterval(() => {
      !Xo(ft.current) && zn() && ua(e).then(c);
    }, 3e4);
    return () => window.clearInterval(y);
  }, [e]), W.useEffect(() => {
    let y = !1, E = 0, D = 0;
    const me = yh(() => {
      E || (E = window.setTimeout(() => {
        E = 0, !(y || Xo(ft.current)) && (!zn() && kn.current || ln());
      }, zn() ? 1200 : 3e5));
    }, (ye) => {
      y || (!ye && !D ? D = window.setInterval(() => {
        !Xo(ft.current) && zn() && ln();
      }, 15e3) : ye && D && (window.clearInterval(D), D = 0));
    });
    return () => {
      y = !0, me.close(), E && window.clearTimeout(E), D && window.clearInterval(D);
    };
  }, [ln]);
  const C = W.useMemo(
    () => Zo(i, (mt == null ? void 0 : mt.map) || null),
    [i]
  ), R = W.useMemo(
    () => Sh(C, (p == null ? void 0 : p.bySymbol) || null, (p == null ? void 0 : p.unit) || 1),
    [C, p]
  ), I = W.useMemo(() => {
    const y = /* @__PURE__ */ new Map();
    for (const E of R.l2) {
      if (E.name === E.board) continue;
      const D = y.get(E.board) || [];
      D.push(E), y.set(E.board, D);
    }
    return y;
  }, [R]), ee = W.useRef(null), [ie, xn] = W.useState({ width: 0, height: 0 });
  W.useEffect(() => {
    const y = ee.current;
    if (!y) return;
    const E = new ResizeObserver((D) => {
      for (const O of D) {
        const me = O.contentRect;
        xn({ width: Math.floor(me.width), height: Math.floor(me.height) });
      }
    });
    return E.observe(y), () => E.disconnect();
  }, []);
  const U = W.useMemo(() => {
    const y = ie.width, E = ie.height;
    if (de === "grid" || y < 460 || E < 380 || R.l1.length === 0) return null;
    const D = R.l1.length, O = R.l1.slice(0, Math.ceil(D / 2)), me = R.l1.slice(Math.ceil(D / 2)), ye = y / 2, Se = E / 2, dt = Math.max(140, y / 2 - 84), pt = Math.min(340, y - 40), rt = Math.max(90, Math.min(150, E - 240)), Jr = (T) => {
      for (let H = 2; H >= 0; H--) {
        const P = rt / 2 + T / 2 + H * (Ze + St) + 6, B = P + T + 14, V = Math.min(5, Math.floor((E / 2 - B - T / 2 - 8) / (Ze + St)));
        if (V >= 1) {
          const Y = E / 2 - V * (Ze + St) - T / 2 - 8, X = Y - T - 14;
          if (X >= P - 0.5) return { cOut: V, cIn: H, ryOut: Y, ryIn: X };
        }
      }
      return null;
    }, Ie = 0.07, rr = 3, $u = (T, H) => {
      const B = 2 / rr, V = (F) => T * Math.sign(Math.cos(F)) * Math.pow(Math.abs(Math.cos(F)), B), Y = (F) => H * Math.pow(Math.abs(Math.sin(F)), B), X = [], ne = [];
      let Q = 0;
      for (let F = 0; F <= 240; F++) {
        const ge = Math.PI * F / 240;
        F > 0 && (Q += Math.hypot(V(ge) - V(X[F - 1]), Y(ge) - Y(X[F - 1]))), X.push(ge), ne.push(Q);
      }
      const se = (F) => {
        let ge = 0, Oe = ne.length - 1;
        for (; ge < Oe; ) {
          const Pe = ge + Oe >> 1;
          ne[Pe] < F ? ge = Pe + 1 : Oe = Pe;
        }
        return X[ge];
      };
      return { tAt: (F) => se(F * Q), atS: (F) => ({ x: V(se(F)), y: Y(se(F)) }), total: Q };
    }, Uu = (T, H) => $u(T, H).total * (1 - 2 * Ie), Hu = Jr(sa), lr = (Hu ? Uu(dt, Hu.ryOut) / Math.ceil(Math.max(O.length, me.length) / 2) : 0) < zh, ce = lr ? Ch : sa;
    let So = Jr(ce);
    if (!So) {
      if (de === "auto") return null;
      So = { cOut: 1, cIn: 0, ryOut: Math.max(90, E / 2 - ce / 2 - 8 - (Ze + St)), ryIn: Math.max(60, E / 4) };
    }
    const { cOut: Au, cIn: Wu, ryOut: or, ryIn: ir } = So, qr = dt * ir / or, Cf = (T, H) => {
      const P = (H - 1) / 2;
      if (T === 0) return Math.round(P);
      const B = Math.ceil(T / 2);
      return Math.round(T % 2 === 1 ? P - B : P + B);
    }, Bu = (T) => {
      const H = Math.sqrt(Math.max(0, (T - 3) * (T - 3) - ce * ce));
      return Math.floor(Math.min(T * (lr ? 0.8 : 0.84), H));
    }, br = (T, H, P) => Uu(H, P) / Math.max(1, T), Vu = O.filter((T, H) => H % 2 === 0), Qu = O.filter((T, H) => H % 2 === 1), Ku = me.filter((T, H) => H % 2 === 0), Yu = me.filter((T, H) => H % 2 === 1);
    let jt = Math.min(
      Bu(Math.max(br(Vu.length, dt, or), br(Ku.length, dt, or))),
      Bu(Math.max(br(Qu.length, qr, ir), br(Yu.length, qr, ir)))
    );
    if (de === "auto" && jt < (lr ? 44 : 56)) return null;
    jt = Math.max(lr ? 40 : 52, Math.min(128, jt));
    const ur = Math.max(lr ? 56 : 66, Math.min(88, jt)), We = [], el = (T, H, P, B, V, Y) => {
      if (T.length === 0) return;
      const X = $u(H, P), ne = T.length, Q = new Array(ne).fill(0);
      for (let De = 0; De < ne; De++) {
        const F = Cf(De, ne);
        Q[F] = (Ie + (F + 0.5) / ne * (1 - 2 * Ie)) * X.total;
      }
      const se = Math.hypot(jt, ce) + 10, ke = Math.round((ne - 1) / 2);
      for (let De = 0; De < 6; De++) {
        for (let F = ke + 1; F < ne; F++) {
          const ge = X.atS(Q[F - 1]), Oe = X.atS(Q[F]), Pe = Math.hypot(Oe.x - ge.x, Oe.y - ge.y);
          Pe < se && (Q[F] += (se - Pe) * 1.4);
        }
        for (let F = ke - 1; F >= 0; F--) {
          const ge = X.atS(Q[F + 1]), Oe = X.atS(Q[F]), Pe = Math.hypot(Oe.x - ge.x, Oe.y - ge.y);
          Pe < se && (Q[F] -= (se - Pe) * 1.4);
        }
      }
      for (let De = 0; De < ne; De++) {
        const F = X.atS(Q[De]), ge = ye + F.x, Oe = Se + (B ? -1 : 1) * F.y;
        let Pe = Y;
        if (!V && Pe > 0 && Math.abs(ge - ye) < pt / 2 + ur / 2 + 6) {
          const Mf = B ? Se - rt / 2 - 4 - (Oe + ce / 2 + 4) : Oe - ce / 2 - 4 - (Se + rt / 2 + 4);
          Pe = Math.max(0, Math.min(Pe, Math.floor(Mf / (Ze + St))));
        }
        We.push({ agg: T[De], px: ge, py: Oe, hx: ge, hy: Oe, above: B, outward: V, rows: Pe, stackH: Pe * (Ze + St) });
      }
    };
    el(Vu, dt, or, !0, !0, Au), el(Qu, qr, ir, !0, !1, Wu), el(Ku, dt, or, !1, !0, Au), el(Yu, qr, ir, !1, !1, Wu);
    const tl = 8, It = jt / 2 + tl, En = (T) => ce + T.stackH + tl * 2, _n = (T) => T.py + (T.outward === T.above ? -T.stackH / 2 : T.stackH / 2), Xu = pt / 2 + tl, Gu = rt / 2 + tl;
    for (let T = 0; T < 120; T++) {
      let H = !1;
      for (let P = 0; P < We.length; P++)
        for (let B = P + 1; B < We.length; B++) {
          const V = We[P], Y = We[B], X = Y.px - V.px, ne = _n(Y) - _n(V), Q = It * 2 - Math.abs(X), se = (En(V) + En(Y)) / 2 - Math.abs(ne);
          if (Q > 0 && se > 0)
            if (H = !0, Q < se) {
              const ke = (X >= 0 ? 1 : -1) * (Q / 2);
              V.px -= ke, Y.px += ke;
            } else {
              const ke = (ne >= 0 ? 1 : -1) * (se / 2);
              V.py -= ke, Y.py += ke;
            }
        }
      for (const P of We) {
        const B = P.px - ye, V = _n(P) - Se, Y = Xu + It - Math.abs(B), X = Gu + En(P) / 2 - Math.abs(V);
        Y > 0 && X > 0 && (H = !0, Y < X ? P.px += B >= 0 ? Y : -Y : P.py += V >= 0 ? X : -X);
      }
      if (!H) break;
      for (const P of We) {
        P.px += (P.hx - P.px) * 0.05, P.py += (P.hy - P.py) * 0.05;
        const B = P.outward === P.above ? P.py - P.stackH - ce / 2 : P.py - ce / 2, V = B + ce + P.stackH;
        B < 4 && (P.py += 4 - B), V > E - 4 && (P.py -= V - (E - 4)), P.px = Math.max(It + 4, Math.min(y - It - 4, P.px));
      }
    }
    for (let T = 0; T < 200; T++) {
      let H = !1;
      for (let P = 0; P < We.length; P++)
        for (let B = P + 1; B < We.length; B++) {
          const V = We[P], Y = We[B], X = Y.px - V.px, ne = _n(Y) - _n(V), Q = It * 2 - Math.abs(X), se = (En(V) + En(Y)) / 2 - Math.abs(ne);
          if (Q > 0 && se > 0)
            if (H = !0, Q < se) {
              const ke = (X >= 0 ? 1 : -1) * (Q / 2);
              V.px -= ke, Y.px += ke;
            } else {
              const ke = (ne >= 0 ? 1 : -1) * (se / 2);
              V.py -= ke, Y.py += ke;
            }
        }
      for (const P of We) {
        const B = P.px - ye, V = _n(P) - Se, Y = Xu + It - Math.abs(B), X = Gu + En(P) / 2 - Math.abs(V);
        Y > 0 && X > 0 && (H = !0, Y < X ? P.px += B >= 0 ? Y : -Y : P.py += V >= 0 ? X : -X);
        const ne = P.outward === P.above ? P.py - P.stackH - ce / 2 : P.py - ce / 2, Q = ne + ce + P.stackH;
        ne < 4 && (P.py += 4 - ne), Q > E - 4 && (P.py -= Q - (E - 4)), P.px = Math.max(It + 4, Math.min(y - It - 4, P.px));
      }
      if (!H) break;
    }
    const zf = We.map((T) => {
      let H = T.rows;
      if (!T.outward && H > 0 && Math.abs(T.px - ye) < pt / 2 + ur / 2 + 6) {
        const Q = T.above ? Se - rt / 2 - 4 - (T.py + ce / 2 + 4) : T.py - ce / 2 - 4 - (Se + rt / 2 + 4);
        H = Math.max(0, Math.min(H, Math.floor(Q / (Ze + St))));
      }
      let B = (I.get(T.agg.full) || []).slice(0, H).map((Q, se) => ({
        agg: Q,
        x: T.px - ur / 2,
        y: T.outward === T.above ? T.py - ce / 2 - 4 - (se + 1) * (Ze + St) : T.py + ce / 2 + 4 + se * (Ze + St)
      }));
      const V = ye - pt / 2, Y = ye + pt / 2, X = Se - rt / 2, ne = Se + rt / 2;
      return B = B.filter((Q) => {
        const se = Q.x, ke = Q.x + ur, De = Q.y, F = Q.y + Ze;
        return !(se < Y - 1 && V < ke - 1 && De < ne - 1 && X < F - 1);
      }), { agg: T.agg, x: T.px - jt / 2, y: T.py - ce / 2, above: T.above, outward: T.outward, chips: B };
    });
    return { W: y, H: E, cardW: jt, cardH: ce, chipW: ur, placed: zf, cx: ye, cy: Se, centerW: pt, centerH: rt };
  }, [R, ie, I, de]), nr = W.useMemo(() => {
    if (!U) return [];
    const y = N ?? J, E = [];
    for (const D of U.placed) {
      const O = kt(D.agg.pct), me = y == null ? 0.3 : D.agg.full === y ? 0.9 : 0.12, ye = D.x + U.cardW / 2;
      if (E.push({ d: `M ${U.cx} ${U.cy} L ${ye} ${D.y + U.cardH / 2}`, color: O.rgb, alpha: me }), D.chips.length > 0) {
        const Se = D.above === D.outward, dt = Se ? D.y : D.y + U.cardH, pt = Se ? D.chips[0].y + Ze : D.chips[0].y;
        E.push({
          d: `M ${ye} ${dt} L ${D.chips[0].x + U.chipW / 2} ${pt}`,
          color: O.rgb,
          alpha: y == null ? 0.26 : D.agg.full === y ? 0.9 : 0.1
        });
      }
    }
    return E;
  }, [U, N, J]), Ge = W.useCallback((y) => {
    L((E) => E === y ? E : y);
  }, []), on = W.useCallback((y) => {
    $((E) => E === y ? null : y);
  }, []);
  return /* @__PURE__ */ x.jsxs("div", { ref: ft, style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: o ? "#0d1117" : "#050505", color: "#e2e8f0", fontSize: 13, overflow: "hidden", fontFamily: "inherit", filter: o ? void 0 : lh }, children: [
    /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "7px 14px", borderBottom: "1px solid rgba(148,163,184,0.15)", background: "rgba(13,17,23,0.9)", flexShrink: 0 }, children: [
      /* @__PURE__ */ x.jsx("b", { style: { fontSize: 14 }, children: "板块日行情" }),
      _ > 0 && /* @__PURE__ */ x.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: "#e2e8f0" }, children: [
        "数据日 ",
        mh(),
        /* @__PURE__ */ x.jsx("br", {}),
        "更新 ",
        kh(_),
        " · ",
        /* @__PURE__ */ x.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
          /* @__PURE__ */ x.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: zn() ? "#22c55e" : "#8b93a3", display: "inline-block" } }),
          zn() ? "实时中" : "已收盘"
        ] })
      ] }),
      h === "none" && /* @__PURE__ */ x.jsx("span", { style: { fontSize: 11, color: "#f6d36d" }, children: "未发现资金流扩展列 · 板块卡暂显示成交额 (可在「数据」页接入资金流数据源)" }),
      h === "ok" && p && /* @__PURE__ */ x.jsxs("span", { style: { fontSize: 11, color: "rgba(148,163,184,0.75)" }, children: [
        "净流入 · ",
        p.label
      ] }),
      /* @__PURE__ */ x.jsx(
        "button",
        {
          onClick: () => {
            const y = rh(t);
            n(y), th("sectorDaily.theme", y);
          },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)",
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer", flexShrink: 0 },
          children: t === "host" ? "🖥 跟随面板" : o ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ x.jsx("span", { style: { display: "inline-flex", alignItems: "center", gap: 2, padding: 2, borderRadius: 7, border: "1px solid rgba(148,163,184,0.35)", background: "rgba(10,14,20,0.6)" }, children: [["auto", "自动"], ["radial", "辐射"], ["grid", "网格"]].map(([y, E]) => /* @__PURE__ */ x.jsx(
        "button",
        {
          onClick: () => rn(y),
          style: {
            height: 22,
            padding: "0 10px",
            border: "none",
            borderRadius: 5,
            fontSize: 11.5,
            cursor: "pointer",
            background: de === y ? "var(--accent, #3b82f6)" : "rgba(148,163,184,0.08)",
            color: de === y ? "#fff" : "rgba(203,213,225,0.72)",
            fontWeight: de === y ? 700 : 500
          },
          children: E
        },
        y
      )) }),
      /* @__PURE__ */ x.jsx(
        "button",
        {
          onClick: () => void tr(),
          disabled: j !== "刷新",
          style: { marginLeft: "auto", height: 26, padding: "0 12px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer", opacity: j !== "刷新" ? 0.6 : 1 },
          children: j
        }
      )
    ] }),
    !U && s && /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, padding: "8px 14px", borderBottom: "1px solid rgba(148,163,184,0.12)", background: "#11161d", flexShrink: 0 }, children: [
      /* @__PURE__ */ x.jsx("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.85)" }, children: "A股全市场" }),
      (s.indices || []).slice(0, 4).map((y) => {
        const E = typeof y.change_pct == "number" ? y.change_pct : null;
        return /* @__PURE__ */ x.jsxs("span", { style: { fontSize: 12 }, children: [
          /* @__PURE__ */ x.jsxs("span", { style: { color: "rgba(148,163,184,0.85)" }, children: [
            aa(y.name || y.symbol),
            " "
          ] }),
          /* @__PURE__ */ x.jsx("b", { style: { color: kt(E).c }, children: E == null ? "—" : Ft(E) })
        ] }, y.symbol);
      }),
      s.amount && /* @__PURE__ */ x.jsxs("span", { style: { fontSize: 12 }, children: [
        /* @__PURE__ */ x.jsx("span", { style: { color: "rgba(148,163,184,0.85)" }, children: "成交额 " }),
        /* @__PURE__ */ x.jsx("b", { style: { fontSize: 13 }, children: Ot(s.amount.total) })
      ] }),
      s.breadth && /* @__PURE__ */ x.jsxs("span", { style: { fontSize: 12 }, children: [
        /* @__PURE__ */ x.jsxs("b", { style: { color: Ll.c }, children: [
          "↑",
          s.breadth.up.toLocaleString()
        ] }),
        /* @__PURE__ */ x.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " 平",
          s.breadth.flat,
          " "
        ] }),
        /* @__PURE__ */ x.jsxs("b", { style: { color: Rl.c }, children: [
          "↓",
          s.breadth.down.toLocaleString()
        ] })
      ] })
    ] }),
    /* @__PURE__ */ x.jsx(
      "div",
      {
        ref: ee,
        style: { position: "relative", flex: 1, minHeight: 0, overflowY: U ? "hidden" : "auto", padding: U ? 0 : 10 },
        children: U ? (
          /* ── 辐射模式 (宽窗口) ── */
          /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
            /* @__PURE__ */ x.jsx("svg", { width: U.W, height: U.H, style: { position: "absolute", inset: 0, pointerEvents: "none" }, children: nr.map((y, E) => /* @__PURE__ */ x.jsx("path", { d: y.d, stroke: `rgba(${y.color}, ${y.alpha})`, strokeWidth: 1, fill: "none" }, E)) }),
            s && /* @__PURE__ */ x.jsxs(
              "div",
              {
                style: {
                  position: "absolute",
                  left: U.cx - U.centerW / 2,
                  top: U.cy - U.centerH / 2,
                  width: U.centerW,
                  height: U.centerH,
                  borderRadius: 12,
                  border: "1px solid rgba(255,92,92,0.5)",
                  background: "rgba(13,17,23,0.9)",
                  boxShadow: "inset 0 0 26px rgba(255,92,92,0.25)",
                  zIndex: 4,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6
                },
                children: [
                  /* @__PURE__ */ x.jsx("b", { style: { fontSize: 15 }, children: "A股全市场行情" }),
                  /* @__PURE__ */ x.jsx("div", { style: { display: "flex", gap: 16 }, children: (s.indices || []).slice(0, 4).map((y) => {
                    const E = typeof y.change_pct == "number" ? y.change_pct : null;
                    return /* @__PURE__ */ x.jsxs("div", { style: { textAlign: "center" }, children: [
                      /* @__PURE__ */ x.jsx("div", { style: { fontSize: 11, color: "rgba(148,163,184,0.9)" }, children: aa(y.name || y.symbol) }),
                      /* @__PURE__ */ x.jsx("div", { style: { fontSize: 13.5, fontWeight: 700, color: kt(E).c }, children: E == null ? "—" : Ft(E) })
                    ] }, y.symbol);
                  }) }),
                  s.amount && /* @__PURE__ */ x.jsxs("div", { style: { fontSize: 12.5 }, children: [
                    "成交额 ",
                    /* @__PURE__ */ x.jsx("b", { style: { fontSize: 14 }, children: Ot(s.amount.total) })
                  ] }),
                  s.breadth && /* @__PURE__ */ x.jsxs("div", { style: { fontSize: 12 }, children: [
                    /* @__PURE__ */ x.jsxs("b", { style: { color: Ll.c }, children: [
                      "↑",
                      s.breadth.up.toLocaleString()
                    ] }),
                    /* @__PURE__ */ x.jsxs("span", { style: { color: "rgba(148,163,184,0.8)" }, children: [
                      " 平",
                      s.breadth.flat,
                      " "
                    ] }),
                    /* @__PURE__ */ x.jsxs("b", { style: { color: Rl.c }, children: [
                      "↓",
                      s.breadth.down.toLocaleString()
                    ] })
                  ] })
                ]
              }
            ),
            U.placed.map((y) => {
              const E = kt(y.agg.pct), D = N ?? J, O = D === y.agg.full, me = D != null && !O, ye = U.cardW < 84, Se = Math.max(0.8, Math.min(1.15, U.cardW / 108)), dt = Math.round((ye ? 10.5 : 12.5) * Se * 10) / 10, pt = Math.round((ye ? 12.5 : 14.5) * Se * 10) / 10, rt = Math.round((ye ? 9.5 : 10.5) * Se * 10) / 10, Jr = Math.round(Math.max(0.92, Math.min(1.08, U.chipW / 84)) * 10.5 * 10) / 10;
              return /* @__PURE__ */ x.jsxs("div", { style: { opacity: me ? 0.5 : 1, transition: "opacity 0.15s ease" }, children: [
                /* @__PURE__ */ x.jsxs(
                  "div",
                  {
                    onMouseEnter: () => Ge(y.agg.full),
                    onMouseLeave: () => Ge(null),
                    onClick: () => on(y.agg.full),
                    style: {
                      position: "absolute",
                      left: y.x,
                      top: y.y,
                      width: U.cardW,
                      height: U.cardH,
                      borderRadius: 8,
                      border: `${O ? 3 : 2.5}px solid rgba(${E.rgb}, ${O ? 1 : 0.75})`,
                      background: `rgba(${E.rgb}, ${O ? 0.42 : 0.15})`,
                      boxShadow: O ? `inset 0 0 0 1.5px rgba(255,255,255,0.4), inset 0 0 28px rgba(${E.rgb}, 0.9), inset 0 0 7px rgba(${E.rgb}, 0.95)` : `inset 0 0 10px rgba(${E.rgb}, 0.3)`,
                      transform: O ? "scale(1.14)" : "scale(1)",
                      transformOrigin: "center",
                      transition: "transform 0.13s ease, box-shadow 0.13s ease, background 0.13s ease",
                      zIndex: O ? 7 : 4,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1,
                      overflow: "hidden",
                      cursor: "pointer"
                    },
                    title: `${y.agg.name} · ${y.agg.count}只 · ↑${y.agg.up} ↓${y.agg.down}`,
                    children: [
                      /* @__PURE__ */ x.jsx("div", { style: { fontSize: dt, fontWeight: O ? 800 : 700, maxWidth: "100%", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", padding: "0 3px" }, children: y.agg.name }),
                      /* @__PURE__ */ x.jsx("div", { style: { fontSize: pt, fontWeight: O ? 800 : 700, color: E.c }, children: Ft(y.agg.pct) }),
                      U.cardH >= 52 && /* @__PURE__ */ x.jsx("div", { style: { fontSize: rt, color: y.agg.flow != null ? kt(y.agg.flow).c : "rgba(148,163,184,0.85)", maxWidth: "100%", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", padding: "0 3px" }, children: y.agg.flow != null ? Ot(y.agg.flow) : `额 ${Ot(y.agg.amount)}` })
                    ]
                  }
                ),
                y.chips.map((Ie) => {
                  const rr = kt(Ie.agg.pct);
                  return /* @__PURE__ */ x.jsxs(
                    "div",
                    {
                      onMouseEnter: () => Ge(y.agg.full),
                      onMouseLeave: () => Ge(null),
                      onClick: () => on(y.agg.full),
                      style: {
                        position: "absolute",
                        left: Ie.x,
                        top: Ie.y,
                        width: U.chipW,
                        height: Ze,
                        lineHeight: "18px",
                        borderRadius: 4,
                        border: `1px solid rgba(${rr.rgb}, ${O ? 0.9 : 0.5})`,
                        background: `rgba(${rr.rgb}, 0.13)`,
                        fontSize: Jr,
                        textAlign: "center",
                        color: rr.c,
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        textOverflow: "ellipsis",
                        zIndex: 4,
                        cursor: "default"
                      },
                      title: `${Ie.agg.name} ${Ft(Ie.agg.pct)}${Ie.agg.flow != null ? ` · 净流入 ${Ot(Ie.agg.flow)}` : ""}`,
                      children: [
                        Ie.agg.name,
                        " ",
                        /* @__PURE__ */ x.jsx("b", { children: Ft(Ie.agg.pct, 1) })
                      ]
                    },
                    Ie.agg.full
                  );
                })
              ] }, y.agg.full);
            }),
            (k || d || !k && i.length === 0) && /* @__PURE__ */ x.jsxs("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, zIndex: 6, background: "rgba(13,17,23,0.85)" }, children: [
              k && /* @__PURE__ */ x.jsx("div", { style: { color: "rgba(148,163,184,0.85)" }, children: "加载全市场快照…" }),
              d && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
                /* @__PURE__ */ x.jsxs("div", { style: { color: "#fca5a5" }, children: [
                  "快照加载失败: ",
                  d
                ] }),
                /* @__PURE__ */ x.jsx("button", { onClick: () => void Rt(), style: { height: 26, padding: "0 14px", borderRadius: 6, border: "1px solid rgba(252,165,165,0.5)", background: "transparent", color: "#fca5a5", fontSize: 12, cursor: "pointer" }, children: "重试" })
              ] }),
              !k && !d && i.length === 0 && /* @__PURE__ */ x.jsx("div", { style: { color: "rgba(148,163,184,0.85)", fontSize: 12.5, textAlign: "center" }, children: "暂无市场快照数据 — 请先在面板「数据」页完成日线同步" })
            ] })
          ] })
        ) : (
          /* ── 网格模式 (窄窗口) ── */
          /* @__PURE__ */ x.jsx(x.Fragment, { children: k && i.length === 0 ? /* @__PURE__ */ x.jsx("div", { style: { height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)" }, children: "加载全市场快照…" }) : d ? /* @__PURE__ */ x.jsxs("div", { style: { height: "100%", display: "flex", flexDirection: "column", gap: 8, alignItems: "center", justifyContent: "center" }, children: [
            /* @__PURE__ */ x.jsxs("span", { style: { color: "#fca5a5" }, children: [
              "快照加载失败: ",
              d
            ] }),
            /* @__PURE__ */ x.jsx("button", { onClick: () => void Rt(), style: { height: 26, padding: "0 14px", borderRadius: 6, border: "1px solid rgba(252,165,165,0.5)", background: "transparent", color: "#fca5a5", fontSize: 12, cursor: "pointer" }, children: "重试" })
          ] }) : i.length === 0 ? /* @__PURE__ */ x.jsx("div", { style: { height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", fontSize: 12.5, textAlign: "center" }, children: "暂无市场快照数据 — 请先在面板「数据」页完成日线同步" }) : /* @__PURE__ */ x.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 8 }, children: R.l1.map((y) => {
            const E = kt(y.pct), D = I.get(y.full) || [];
            return /* @__PURE__ */ x.jsxs(
              "div",
              {
                style: {
                  flex: "1 1 220px",
                  maxWidth: 330,
                  minWidth: 200,
                  borderRadius: 10,
                  border: `2px solid rgba(${E.rgb}, 0.65)`,
                  background: `rgba(${E.rgb}, 0.10)`,
                  padding: "8px 10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 5
                },
                children: [
                  /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }, children: [
                    /* @__PURE__ */ x.jsx("b", { style: { fontSize: 13.5, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }, children: y.name }),
                    /* @__PURE__ */ x.jsx("b", { style: { fontSize: 15, color: E.c, flexShrink: 0 }, children: Ft(y.pct) })
                  ] }),
                  /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", gap: 10, fontSize: 11, color: "rgba(148,163,184,0.9)" }, children: [
                    /* @__PURE__ */ x.jsx("span", { style: { color: y.flow != null ? kt(y.flow).c : void 0 }, children: y.flow != null ? `净流入 ${Ot(y.flow)}` : `额 ${Ot(y.amount)}` }),
                    /* @__PURE__ */ x.jsxs("span", { children: [
                      /* @__PURE__ */ x.jsxs("span", { style: { color: Ll.c }, children: [
                        "↑",
                        y.up
                      ] }),
                      /* @__PURE__ */ x.jsxs("span", { style: { color: Rl.c }, children: [
                        " ↓",
                        y.down
                      ] })
                    ] }),
                    /* @__PURE__ */ x.jsxs("span", { style: { marginLeft: "auto" }, children: [
                      y.count,
                      "只"
                    ] })
                  ] }),
                  D.length > 0 && /* @__PURE__ */ x.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 4, paddingTop: 2, borderTop: "1px solid rgba(148,163,184,0.14)" }, children: D.map((O) => {
                    const me = kt(O.pct);
                    return /* @__PURE__ */ x.jsxs(
                      "span",
                      {
                        title: `${O.name} ${Ft(O.pct)}${O.flow != null ? ` · 净流入 ${Ot(O.flow)}` : ""}`,
                        style: {
                          fontSize: 10.5,
                          lineHeight: "16px",
                          padding: "1px 7px",
                          borderRadius: 4,
                          border: `1px solid rgba(${me.rgb}, 0.45)`,
                          background: `rgba(${me.rgb}, 0.10)`,
                          color: me.c,
                          whiteSpace: "nowrap"
                        },
                        children: [
                          O.name,
                          " ",
                          /* @__PURE__ */ x.jsx("b", { children: Ft(O.pct, 1) })
                        ]
                      },
                      O.full
                    );
                  }) })
                ]
              },
              y.full
            );
          }) }) })
        )
      }
    )
  ] });
}
function Nh(e, t) {
  e.style.position = "relative";
  const n = Eh(e), r = (t == null ? void 0 : t.api) ?? (Go == null ? void 0 : Go.api), l = Ef(e);
  return l.render(/* @__PURE__ */ x.jsx(Mh, { api: r })), () => {
    n(), l.unmount();
  };
}
const Th = {
  id: "tickflow.sector-daily",
  apiVersion: 1,
  routes: [
    {
      id: "sector-daily",
      path: "/sector-daily",
      mount: Nh
    }
  ],
  navigation: [
    { id: "sector-daily", routeId: "sector-daily", label: "板块日行情", icon: "BarChart3" }
  ]
};
export {
  Th as default
};
