var wd = { exports: {} }, va = {}, kd = { exports: {} }, fe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qo = Symbol.for("react.element"), E0 = Symbol.for("react.portal"), T0 = Symbol.for("react.fragment"), C0 = Symbol.for("react.strict_mode"), M0 = Symbol.for("react.profiler"), _0 = Symbol.for("react.provider"), I0 = Symbol.for("react.context"), P0 = Symbol.for("react.forward_ref"), F0 = Symbol.for("react.suspense"), b0 = Symbol.for("react.memo"), D0 = Symbol.for("react.lazy"), Vc = Symbol.iterator;
function L0(e) {
  return e === null || typeof e != "object" ? null : (e = Vc && e[Vc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Sd = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Ed = Object.assign, Td = {};
function Ol(e, t, n) {
  this.props = e, this.context = t, this.refs = Td, this.updater = n || Sd;
}
Ol.prototype.isReactComponent = {};
Ol.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Ol.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Cd() {
}
Cd.prototype = Ol.prototype;
function Cu(e, t, n) {
  this.props = e, this.context = t, this.refs = Td, this.updater = n || Sd;
}
var Mu = Cu.prototype = new Cd();
Mu.constructor = Cu;
Ed(Mu, Ol.prototype);
Mu.isPureReactComponent = !0;
var $c = Array.isArray, Md = Object.prototype.hasOwnProperty, _u = { current: null }, _d = { key: !0, ref: !0, __self: !0, __source: !0 };
function Id(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) Md.call(t, r) && !_d.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) l.children = n;
  else if (1 < s) {
    for (var a = Array(s), c = 0; c < s; c++) a[c] = arguments[c + 2];
    l.children = a;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) l[r] === void 0 && (l[r] = s[r]);
  return { $$typeof: Qo, type: e, key: o, ref: i, props: l, _owner: _u.current };
}
function z0(e, t) {
  return { $$typeof: Qo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Iu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Qo;
}
function N0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Qc = /\/+/g;
function Ha(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? N0("" + e.key) : t.toString(36);
}
function Ti(e, t, n, r, l) {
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
        case Qo:
        case E0:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + Ha(i, 0) : r, $c(l) ? (n = "", e != null && (n = e.replace(Qc, "$&/") + "/"), Ti(l, t, n, "", function(c) {
    return c;
  })) : l != null && (Iu(l) && (l = z0(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Qc, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", $c(e)) for (var s = 0; s < e.length; s++) {
    o = e[s];
    var a = r + Ha(o, s);
    i += Ti(o, t, n, a, l);
  }
  else if (a = L0(e), typeof a == "function") for (e = a.call(e), s = 0; !(o = e.next()).done; ) o = o.value, a = r + Ha(o, s++), i += Ti(o, t, n, a, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function ri(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return Ti(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function B0(e) {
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
var Mt = { current: null }, Ci = { transition: null }, R0 = { ReactCurrentDispatcher: Mt, ReactCurrentBatchConfig: Ci, ReactCurrentOwner: _u };
function Pd() {
  throw Error("act(...) is not supported in production builds of React.");
}
fe.Children = { map: ri, forEach: function(e, t, n) {
  ri(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return ri(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return ri(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Iu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
fe.Component = Ol;
fe.Fragment = T0;
fe.Profiler = M0;
fe.PureComponent = Cu;
fe.StrictMode = C0;
fe.Suspense = F0;
fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = R0;
fe.act = Pd;
fe.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Ed({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = _u.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (a in t) Md.call(t, a) && !_d.hasOwnProperty(a) && (r[a] = t[a] === void 0 && s !== void 0 ? s[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    s = Array(a);
    for (var c = 0; c < a; c++) s[c] = arguments[c + 2];
    r.children = s;
  }
  return { $$typeof: Qo, type: e.type, key: l, ref: o, props: r, _owner: i };
};
fe.createContext = function(e) {
  return e = { $$typeof: I0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: _0, _context: e }, e.Consumer = e;
};
fe.createElement = Id;
fe.createFactory = function(e) {
  var t = Id.bind(null, e);
  return t.type = e, t;
};
fe.createRef = function() {
  return { current: null };
};
fe.forwardRef = function(e) {
  return { $$typeof: P0, render: e };
};
fe.isValidElement = Iu;
fe.lazy = function(e) {
  return { $$typeof: D0, _payload: { _status: -1, _result: e }, _init: B0 };
};
fe.memo = function(e, t) {
  return { $$typeof: b0, type: e, compare: t === void 0 ? null : t };
};
fe.startTransition = function(e) {
  var t = Ci.transition;
  Ci.transition = {};
  try {
    e();
  } finally {
    Ci.transition = t;
  }
};
fe.unstable_act = Pd;
fe.useCallback = function(e, t) {
  return Mt.current.useCallback(e, t);
};
fe.useContext = function(e) {
  return Mt.current.useContext(e);
};
fe.useDebugValue = function() {
};
fe.useDeferredValue = function(e) {
  return Mt.current.useDeferredValue(e);
};
fe.useEffect = function(e, t) {
  return Mt.current.useEffect(e, t);
};
fe.useId = function() {
  return Mt.current.useId();
};
fe.useImperativeHandle = function(e, t, n) {
  return Mt.current.useImperativeHandle(e, t, n);
};
fe.useInsertionEffect = function(e, t) {
  return Mt.current.useInsertionEffect(e, t);
};
fe.useLayoutEffect = function(e, t) {
  return Mt.current.useLayoutEffect(e, t);
};
fe.useMemo = function(e, t) {
  return Mt.current.useMemo(e, t);
};
fe.useReducer = function(e, t, n) {
  return Mt.current.useReducer(e, t, n);
};
fe.useRef = function(e) {
  return Mt.current.useRef(e);
};
fe.useState = function(e) {
  return Mt.current.useState(e);
};
fe.useSyncExternalStore = function(e, t, n) {
  return Mt.current.useSyncExternalStore(e, t, n);
};
fe.useTransition = function() {
  return Mt.current.useTransition();
};
fe.version = "18.3.1";
kd.exports = fe;
var Y = kd.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var A0 = Y, O0 = Symbol.for("react.element"), j0 = Symbol.for("react.fragment"), H0 = Object.prototype.hasOwnProperty, W0 = A0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, U0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function Fd(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) H0.call(t, r) && !U0.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: O0, type: e, key: o, ref: i, props: l, _owner: W0.current };
}
va.Fragment = j0;
va.jsx = Fd;
va.jsxs = Fd;
wd.exports = va;
var N = wd.exports, bd = { exports: {} }, Jt = {}, Dd = { exports: {} }, Ld = {};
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
  function t(z, I) {
    var D = z.length;
    z.push(I);
    e: for (; 0 < D; ) {
      var W = D - 1 >>> 1, $ = z[W];
      if (0 < l($, I)) z[W] = I, z[D] = $, D = W;
      else break e;
    }
  }
  function n(z) {
    return z.length === 0 ? null : z[0];
  }
  function r(z) {
    if (z.length === 0) return null;
    var I = z[0], D = z.pop();
    if (D !== I) {
      z[0] = D;
      e: for (var W = 0, $ = z.length, R = $ >>> 1; W < R; ) {
        var re = 2 * (W + 1) - 1, H = z[re], Z = re + 1, q = z[Z];
        if (0 > l(H, D)) Z < $ && 0 > l(q, H) ? (z[W] = q, z[Z] = D, W = Z) : (z[W] = H, z[re] = D, W = re);
        else if (Z < $ && 0 > l(q, D)) z[W] = q, z[Z] = D, W = Z;
        else break e;
      }
    }
    return I;
  }
  function l(z, I) {
    var D = z.sortIndex - I.sortIndex;
    return D !== 0 ? D : z.id - I.id;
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
  var a = [], c = [], u = 1, p = null, d = 3, f = !1, y = !1, v = !1, x = typeof setTimeout == "function" ? setTimeout : null, m = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function g(z) {
    for (var I = n(c); I !== null; ) {
      if (I.callback === null) r(c);
      else if (I.startTime <= z) r(c), I.sortIndex = I.expirationTime, t(a, I);
      else break;
      I = n(c);
    }
  }
  function w(z) {
    if (v = !1, g(z), !y) if (n(a) !== null) y = !0, U(_);
    else {
      var I = n(c);
      I !== null && b(w, I.startTime - z);
    }
  }
  function _(z, I) {
    y = !1, v && (v = !1, m(E), E = -1), f = !0;
    var D = d;
    try {
      for (g(I), p = n(a); p !== null && (!(p.expirationTime > I) || z && !k()); ) {
        var W = p.callback;
        if (typeof W == "function") {
          p.callback = null, d = p.priorityLevel;
          var $ = W(p.expirationTime <= I);
          I = e.unstable_now(), typeof $ == "function" ? p.callback = $ : p === n(a) && r(a), g(I);
        } else r(a);
        p = n(a);
      }
      if (p !== null) var R = !0;
      else {
        var re = n(c);
        re !== null && b(w, re.startTime - I), R = !1;
      }
      return R;
    } finally {
      p = null, d = D, f = !1;
    }
  }
  var T = !1, C = null, E = -1, M = 5, P = -1;
  function k() {
    return !(e.unstable_now() - P < M);
  }
  function F() {
    if (C !== null) {
      var z = e.unstable_now();
      P = z;
      var I = !0;
      try {
        I = C(!0, z);
      } finally {
        I ? A() : (T = !1, C = null);
      }
    } else T = !1;
  }
  var A;
  if (typeof h == "function") A = function() {
    h(F);
  };
  else if (typeof MessageChannel < "u") {
    var B = new MessageChannel(), V = B.port2;
    B.port1.onmessage = F, A = function() {
      V.postMessage(null);
    };
  } else A = function() {
    x(F, 0);
  };
  function U(z) {
    C = z, T || (T = !0, A());
  }
  function b(z, I) {
    E = x(function() {
      z(e.unstable_now());
    }, I);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(z) {
    z.callback = null;
  }, e.unstable_continueExecution = function() {
    y || f || (y = !0, U(_));
  }, e.unstable_forceFrameRate = function(z) {
    0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : M = 0 < z ? Math.floor(1e3 / z) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return d;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(z) {
    switch (d) {
      case 1:
      case 2:
      case 3:
        var I = 3;
        break;
      default:
        I = d;
    }
    var D = d;
    d = I;
    try {
      return z();
    } finally {
      d = D;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(z, I) {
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
    var D = d;
    d = z;
    try {
      return I();
    } finally {
      d = D;
    }
  }, e.unstable_scheduleCallback = function(z, I, D) {
    var W = e.unstable_now();
    switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? W + D : W) : D = W, z) {
      case 1:
        var $ = -1;
        break;
      case 2:
        $ = 250;
        break;
      case 5:
        $ = 1073741823;
        break;
      case 4:
        $ = 1e4;
        break;
      default:
        $ = 5e3;
    }
    return $ = D + $, z = { id: u++, callback: I, priorityLevel: z, startTime: D, expirationTime: $, sortIndex: -1 }, D > W ? (z.sortIndex = D, t(c, z), n(a) === null && z === n(c) && (v ? (m(E), E = -1) : v = !0, b(w, D - W))) : (z.sortIndex = $, t(a, z), y || f || (y = !0, U(_))), z;
  }, e.unstable_shouldYield = k, e.unstable_wrapCallback = function(z) {
    var I = d;
    return function() {
      var D = d;
      d = I;
      try {
        return z.apply(this, arguments);
      } finally {
        d = D;
      }
    };
  };
})(Ld);
Dd.exports = Ld;
var K0 = Dd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var V0 = Y, Yt = K0;
function L(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var zd = /* @__PURE__ */ new Set(), ko = {};
function Yr(e, t) {
  bl(e, t), bl(e + "Capture", t);
}
function bl(e, t) {
  for (ko[e] = t, e = 0; e < t.length; e++) zd.add(t[e]);
}
var Vn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), gs = Object.prototype.hasOwnProperty, $0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Gc = {}, Xc = {};
function Q0(e) {
  return gs.call(Xc, e) ? !0 : gs.call(Gc, e) ? !1 : $0.test(e) ? Xc[e] = !0 : (Gc[e] = !0, !1);
}
function G0(e, t, n, r) {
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
function X0(e, t, n, r) {
  if (t === null || typeof t > "u" || G0(e, t, n, r)) return !0;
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
function _t(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var ft = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ft[e] = new _t(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ft[t] = new _t(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ft[e] = new _t(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ft[e] = new _t(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ft[e] = new _t(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ft[e] = new _t(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ft[e] = new _t(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ft[e] = new _t(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ft[e] = new _t(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Pu = /[\-:]([a-z])/g;
function Fu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Pu,
    Fu
  );
  ft[t] = new _t(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Pu, Fu);
  ft[t] = new _t(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Pu, Fu);
  ft[t] = new _t(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ft[e] = new _t(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ft.xlinkHref = new _t("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ft[e] = new _t(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function bu(e, t, n, r) {
  var l = ft.hasOwnProperty(t) ? ft[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (X0(t, n, l, r) && (n = null), r || l === null ? Q0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Yn = V0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, li = Symbol.for("react.element"), cl = Symbol.for("react.portal"), fl = Symbol.for("react.fragment"), Du = Symbol.for("react.strict_mode"), ys = Symbol.for("react.profiler"), Nd = Symbol.for("react.provider"), Bd = Symbol.for("react.context"), Lu = Symbol.for("react.forward_ref"), xs = Symbol.for("react.suspense"), ws = Symbol.for("react.suspense_list"), zu = Symbol.for("react.memo"), or = Symbol.for("react.lazy"), Rd = Symbol.for("react.offscreen"), Yc = Symbol.iterator;
function Xl(e) {
  return e === null || typeof e != "object" ? null : (e = Yc && e[Yc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Oe = Object.assign, Wa;
function io(e) {
  if (Wa === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Wa = t && t[1] || "";
  }
  return `
` + Wa + e;
}
var Ua = !1;
function Ka(e, t) {
  if (!e || Ua) return "";
  Ua = !0;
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
              var a = `
` + l[i].replace(" at new ", " at ");
              return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
            }
          while (1 <= i && 0 <= s);
        break;
      }
    }
  } finally {
    Ua = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? io(e) : "";
}
function Y0(e) {
  switch (e.tag) {
    case 5:
      return io(e.type);
    case 16:
      return io("Lazy");
    case 13:
      return io("Suspense");
    case 19:
      return io("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Ka(e.type, !1), e;
    case 11:
      return e = Ka(e.type.render, !1), e;
    case 1:
      return e = Ka(e.type, !0), e;
    default:
      return "";
  }
}
function ks(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case fl:
      return "Fragment";
    case cl:
      return "Portal";
    case ys:
      return "Profiler";
    case Du:
      return "StrictMode";
    case xs:
      return "Suspense";
    case ws:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Bd:
      return (e.displayName || "Context") + ".Consumer";
    case Nd:
      return (e._context.displayName || "Context") + ".Provider";
    case Lu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case zu:
      return t = e.displayName || null, t !== null ? t : ks(e.type) || "Memo";
    case or:
      t = e._payload, e = e._init;
      try {
        return ks(e(t));
      } catch {
      }
  }
  return null;
}
function J0(e) {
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
      return ks(t);
    case 8:
      return t === Du ? "StrictMode" : "Mode";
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
function wr(e) {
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
function Ad(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Z0(e) {
  var t = Ad(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function oi(e) {
  e._valueTracker || (e._valueTracker = Z0(e));
}
function Od(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Ad(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Wi(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Ss(e, t) {
  var n = t.checked;
  return Oe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Jc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = wr(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function jd(e, t) {
  t = t.checked, t != null && bu(e, "checked", t, !1);
}
function Es(e, t) {
  jd(e, t);
  var n = wr(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Ts(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ts(e, t.type, wr(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Zc(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Ts(e, t, n) {
  (t !== "number" || Wi(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var ao = Array.isArray;
function El(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + wr(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Cs(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(L(91));
  return Oe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function qc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(L(92));
      if (ao(n)) {
        if (1 < n.length) throw Error(L(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: wr(n) };
}
function Hd(e, t) {
  var n = wr(t.value), r = wr(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function ef(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Wd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Ms(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Wd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var ii, Ud = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (ii = ii || document.createElement("div"), ii.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ii.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function So(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var co = {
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
}, q0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(co).forEach(function(e) {
  q0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), co[t] = co[e];
  });
});
function Kd(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || co.hasOwnProperty(e) && co[e] ? ("" + t).trim() : t + "px";
}
function Vd(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Kd(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var em = Oe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function _s(e, t) {
  if (t) {
    if (em[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(L(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(L(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(L(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(L(62));
  }
}
function Is(e, t) {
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
var Ps = null;
function Nu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Fs = null, Tl = null, Cl = null;
function tf(e) {
  if (e = Yo(e)) {
    if (typeof Fs != "function") throw Error(L(280));
    var t = e.stateNode;
    t && (t = ka(t), Fs(e.stateNode, e.type, t));
  }
}
function $d(e) {
  Tl ? Cl ? Cl.push(e) : Cl = [e] : Tl = e;
}
function Qd() {
  if (Tl) {
    var e = Tl, t = Cl;
    if (Cl = Tl = null, tf(e), t) for (e = 0; e < t.length; e++) tf(t[e]);
  }
}
function Gd(e, t) {
  return e(t);
}
function Xd() {
}
var Va = !1;
function Yd(e, t, n) {
  if (Va) return e(t, n);
  Va = !0;
  try {
    return Gd(e, t, n);
  } finally {
    Va = !1, (Tl !== null || Cl !== null) && (Xd(), Qd());
  }
}
function Eo(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ka(n);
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
var bs = !1;
if (Vn) try {
  var Yl = {};
  Object.defineProperty(Yl, "passive", { get: function() {
    bs = !0;
  } }), window.addEventListener("test", Yl, Yl), window.removeEventListener("test", Yl, Yl);
} catch {
  bs = !1;
}
function tm(e, t, n, r, l, o, i, s, a) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (u) {
    this.onError(u);
  }
}
var fo = !1, Ui = null, Ki = !1, Ds = null, nm = { onError: function(e) {
  fo = !0, Ui = e;
} };
function rm(e, t, n, r, l, o, i, s, a) {
  fo = !1, Ui = null, tm.apply(nm, arguments);
}
function lm(e, t, n, r, l, o, i, s, a) {
  if (rm.apply(this, arguments), fo) {
    if (fo) {
      var c = Ui;
      fo = !1, Ui = null;
    } else throw Error(L(198));
    Ki || (Ki = !0, Ds = c);
  }
}
function Jr(e) {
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
function Jd(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function nf(e) {
  if (Jr(e) !== e) throw Error(L(188));
}
function om(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Jr(e), t === null) throw Error(L(188));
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
        if (o === n) return nf(l), e;
        if (o === r) return nf(l), t;
        o = o.sibling;
      }
      throw Error(L(188));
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
        if (!i) throw Error(L(189));
      }
    }
    if (n.alternate !== r) throw Error(L(190));
  }
  if (n.tag !== 3) throw Error(L(188));
  return n.stateNode.current === n ? e : t;
}
function Zd(e) {
  return e = om(e), e !== null ? qd(e) : null;
}
function qd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = qd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var ep = Yt.unstable_scheduleCallback, rf = Yt.unstable_cancelCallback, im = Yt.unstable_shouldYield, am = Yt.unstable_requestPaint, $e = Yt.unstable_now, sm = Yt.unstable_getCurrentPriorityLevel, Bu = Yt.unstable_ImmediatePriority, tp = Yt.unstable_UserBlockingPriority, Vi = Yt.unstable_NormalPriority, um = Yt.unstable_LowPriority, np = Yt.unstable_IdlePriority, ga = null, Mn = null;
function cm(e) {
  if (Mn && typeof Mn.onCommitFiberRoot == "function") try {
    Mn.onCommitFiberRoot(ga, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var vn = Math.clz32 ? Math.clz32 : pm, fm = Math.log, dm = Math.LN2;
function pm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (fm(e) / dm | 0) | 0;
}
var ai = 64, si = 4194304;
function so(e) {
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
function $i(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~l;
    s !== 0 ? r = so(s) : (o &= i, o !== 0 && (r = so(o)));
  } else i = n & ~l, i !== 0 ? r = so(i) : o !== 0 && (r = so(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - vn(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function hm(e, t) {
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
function mm(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - vn(o), s = 1 << i, a = l[i];
    a === -1 ? (!(s & n) || s & r) && (l[i] = hm(s, t)) : a <= t && (e.expiredLanes |= s), o &= ~s;
  }
}
function Ls(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function rp() {
  var e = ai;
  return ai <<= 1, !(ai & 4194240) && (ai = 64), e;
}
function $a(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Go(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - vn(t), e[t] = n;
}
function vm(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - vn(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Ru(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - vn(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var Ce = 0;
function lp(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var op, Au, ip, ap, sp, zs = !1, ui = [], dr = null, pr = null, hr = null, To = /* @__PURE__ */ new Map(), Co = /* @__PURE__ */ new Map(), sr = [], gm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function lf(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      dr = null;
      break;
    case "dragenter":
    case "dragleave":
      pr = null;
      break;
    case "mouseover":
    case "mouseout":
      hr = null;
      break;
    case "pointerover":
    case "pointerout":
      To.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Co.delete(t.pointerId);
  }
}
function Jl(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Yo(t), t !== null && Au(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function ym(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return dr = Jl(dr, e, t, n, r, l), !0;
    case "dragenter":
      return pr = Jl(pr, e, t, n, r, l), !0;
    case "mouseover":
      return hr = Jl(hr, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return To.set(o, Jl(To.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, Co.set(o, Jl(Co.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function up(e) {
  var t = Nr(e.target);
  if (t !== null) {
    var n = Jr(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Jd(n), t !== null) {
          e.blockedOn = t, sp(e.priority, function() {
            ip(n);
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
function Mi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ns(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Ps = r, n.target.dispatchEvent(r), Ps = null;
    } else return t = Yo(n), t !== null && Au(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function of(e, t, n) {
  Mi(e) && n.delete(t);
}
function xm() {
  zs = !1, dr !== null && Mi(dr) && (dr = null), pr !== null && Mi(pr) && (pr = null), hr !== null && Mi(hr) && (hr = null), To.forEach(of), Co.forEach(of);
}
function Zl(e, t) {
  e.blockedOn === t && (e.blockedOn = null, zs || (zs = !0, Yt.unstable_scheduleCallback(Yt.unstable_NormalPriority, xm)));
}
function Mo(e) {
  function t(l) {
    return Zl(l, e);
  }
  if (0 < ui.length) {
    Zl(ui[0], e);
    for (var n = 1; n < ui.length; n++) {
      var r = ui[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (dr !== null && Zl(dr, e), pr !== null && Zl(pr, e), hr !== null && Zl(hr, e), To.forEach(t), Co.forEach(t), n = 0; n < sr.length; n++) r = sr[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < sr.length && (n = sr[0], n.blockedOn === null); ) up(n), n.blockedOn === null && sr.shift();
}
var Ml = Yn.ReactCurrentBatchConfig, Qi = !0;
function wm(e, t, n, r) {
  var l = Ce, o = Ml.transition;
  Ml.transition = null;
  try {
    Ce = 1, Ou(e, t, n, r);
  } finally {
    Ce = l, Ml.transition = o;
  }
}
function km(e, t, n, r) {
  var l = Ce, o = Ml.transition;
  Ml.transition = null;
  try {
    Ce = 4, Ou(e, t, n, r);
  } finally {
    Ce = l, Ml.transition = o;
  }
}
function Ou(e, t, n, r) {
  if (Qi) {
    var l = Ns(e, t, n, r);
    if (l === null) ns(e, t, r, Gi, n), lf(e, r);
    else if (ym(l, e, t, n, r)) r.stopPropagation();
    else if (lf(e, r), t & 4 && -1 < gm.indexOf(e)) {
      for (; l !== null; ) {
        var o = Yo(l);
        if (o !== null && op(o), o = Ns(e, t, n, r), o === null && ns(e, t, r, Gi, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else ns(e, t, r, null, n);
  }
}
var Gi = null;
function Ns(e, t, n, r) {
  if (Gi = null, e = Nu(r), e = Nr(e), e !== null) if (t = Jr(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Jd(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Gi = e, null;
}
function cp(e) {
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
      switch (sm()) {
        case Bu:
          return 1;
        case tp:
          return 4;
        case Vi:
        case um:
          return 16;
        case np:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var cr = null, ju = null, _i = null;
function fp() {
  if (_i) return _i;
  var e, t = ju, n = t.length, r, l = "value" in cr ? cr.value : cr.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return _i = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Ii(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function ci() {
  return !0;
}
function af() {
  return !1;
}
function Zt(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ci : af, this.isPropagationStopped = af, this;
  }
  return Oe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ci);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ci);
  }, persist: function() {
  }, isPersistent: ci }), t;
}
var jl = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Hu = Zt(jl), Xo = Oe({}, jl, { view: 0, detail: 0 }), Sm = Zt(Xo), Qa, Ga, ql, ya = Oe({}, Xo, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Wu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== ql && (ql && e.type === "mousemove" ? (Qa = e.screenX - ql.screenX, Ga = e.screenY - ql.screenY) : Ga = Qa = 0, ql = e), Qa);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Ga;
} }), sf = Zt(ya), Em = Oe({}, ya, { dataTransfer: 0 }), Tm = Zt(Em), Cm = Oe({}, Xo, { relatedTarget: 0 }), Xa = Zt(Cm), Mm = Oe({}, jl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), _m = Zt(Mm), Im = Oe({}, jl, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Pm = Zt(Im), Fm = Oe({}, jl, { data: 0 }), uf = Zt(Fm), bm = {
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
}, Dm = {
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
}, Lm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function zm(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Lm[e]) ? !!t[e] : !1;
}
function Wu() {
  return zm;
}
var Nm = Oe({}, Xo, { key: function(e) {
  if (e.key) {
    var t = bm[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Ii(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Dm[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Wu, charCode: function(e) {
  return e.type === "keypress" ? Ii(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Ii(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Bm = Zt(Nm), Rm = Oe({}, ya, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), cf = Zt(Rm), Am = Oe({}, Xo, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Wu }), Om = Zt(Am), jm = Oe({}, jl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Hm = Zt(jm), Wm = Oe({}, ya, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Um = Zt(Wm), Km = [9, 13, 27, 32], Uu = Vn && "CompositionEvent" in window, po = null;
Vn && "documentMode" in document && (po = document.documentMode);
var Vm = Vn && "TextEvent" in window && !po, dp = Vn && (!Uu || po && 8 < po && 11 >= po), ff = " ", df = !1;
function pp(e, t) {
  switch (e) {
    case "keyup":
      return Km.indexOf(t.keyCode) !== -1;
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
function hp(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var dl = !1;
function $m(e, t) {
  switch (e) {
    case "compositionend":
      return hp(t);
    case "keypress":
      return t.which !== 32 ? null : (df = !0, ff);
    case "textInput":
      return e = t.data, e === ff && df ? null : e;
    default:
      return null;
  }
}
function Qm(e, t) {
  if (dl) return e === "compositionend" || !Uu && pp(e, t) ? (e = fp(), _i = ju = cr = null, dl = !1, e) : null;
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
      return dp && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Gm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function pf(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Gm[e.type] : t === "textarea";
}
function mp(e, t, n, r) {
  $d(r), t = Xi(t, "onChange"), 0 < t.length && (n = new Hu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var ho = null, _o = null;
function Xm(e) {
  Mp(e, 0);
}
function xa(e) {
  var t = ml(e);
  if (Od(t)) return e;
}
function Ym(e, t) {
  if (e === "change") return t;
}
var vp = !1;
if (Vn) {
  var Ya;
  if (Vn) {
    var Ja = "oninput" in document;
    if (!Ja) {
      var hf = document.createElement("div");
      hf.setAttribute("oninput", "return;"), Ja = typeof hf.oninput == "function";
    }
    Ya = Ja;
  } else Ya = !1;
  vp = Ya && (!document.documentMode || 9 < document.documentMode);
}
function mf() {
  ho && (ho.detachEvent("onpropertychange", gp), _o = ho = null);
}
function gp(e) {
  if (e.propertyName === "value" && xa(_o)) {
    var t = [];
    mp(t, _o, e, Nu(e)), Yd(Xm, t);
  }
}
function Jm(e, t, n) {
  e === "focusin" ? (mf(), ho = t, _o = n, ho.attachEvent("onpropertychange", gp)) : e === "focusout" && mf();
}
function Zm(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return xa(_o);
}
function qm(e, t) {
  if (e === "click") return xa(t);
}
function ev(e, t) {
  if (e === "input" || e === "change") return xa(t);
}
function tv(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var yn = typeof Object.is == "function" ? Object.is : tv;
function Io(e, t) {
  if (yn(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!gs.call(t, l) || !yn(e[l], t[l])) return !1;
  }
  return !0;
}
function vf(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function gf(e, t) {
  var n = vf(e);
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
    n = vf(n);
  }
}
function yp(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? yp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function xp() {
  for (var e = window, t = Wi(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Wi(e.document);
  }
  return t;
}
function Ku(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function nv(e) {
  var t = xp(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && yp(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ku(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = gf(n, o);
        var i = gf(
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
var rv = Vn && "documentMode" in document && 11 >= document.documentMode, pl = null, Bs = null, mo = null, Rs = !1;
function yf(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Rs || pl == null || pl !== Wi(r) || (r = pl, "selectionStart" in r && Ku(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), mo && Io(mo, r) || (mo = r, r = Xi(Bs, "onSelect"), 0 < r.length && (t = new Hu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = pl)));
}
function fi(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var hl = { animationend: fi("Animation", "AnimationEnd"), animationiteration: fi("Animation", "AnimationIteration"), animationstart: fi("Animation", "AnimationStart"), transitionend: fi("Transition", "TransitionEnd") }, Za = {}, wp = {};
Vn && (wp = document.createElement("div").style, "AnimationEvent" in window || (delete hl.animationend.animation, delete hl.animationiteration.animation, delete hl.animationstart.animation), "TransitionEvent" in window || delete hl.transitionend.transition);
function wa(e) {
  if (Za[e]) return Za[e];
  if (!hl[e]) return e;
  var t = hl[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in wp) return Za[e] = t[n];
  return e;
}
var kp = wa("animationend"), Sp = wa("animationiteration"), Ep = wa("animationstart"), Tp = wa("transitionend"), Cp = /* @__PURE__ */ new Map(), xf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Er(e, t) {
  Cp.set(e, t), Yr(t, [e]);
}
for (var qa = 0; qa < xf.length; qa++) {
  var es = xf[qa], lv = es.toLowerCase(), ov = es[0].toUpperCase() + es.slice(1);
  Er(lv, "on" + ov);
}
Er(kp, "onAnimationEnd");
Er(Sp, "onAnimationIteration");
Er(Ep, "onAnimationStart");
Er("dblclick", "onDoubleClick");
Er("focusin", "onFocus");
Er("focusout", "onBlur");
Er(Tp, "onTransitionEnd");
bl("onMouseEnter", ["mouseout", "mouseover"]);
bl("onMouseLeave", ["mouseout", "mouseover"]);
bl("onPointerEnter", ["pointerout", "pointerover"]);
bl("onPointerLeave", ["pointerout", "pointerover"]);
Yr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Yr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Yr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Yr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Yr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Yr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var uo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), iv = new Set("cancel close invalid load scroll toggle".split(" ").concat(uo));
function wf(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, lm(r, t, void 0, e), e.currentTarget = null;
}
function Mp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], a = s.instance, c = s.currentTarget;
        if (s = s.listener, a !== o && l.isPropagationStopped()) break e;
        wf(l, s, c), o = a;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], a = s.instance, c = s.currentTarget, s = s.listener, a !== o && l.isPropagationStopped()) break e;
        wf(l, s, c), o = a;
      }
    }
  }
  if (Ki) throw e = Ds, Ki = !1, Ds = null, e;
}
function be(e, t) {
  var n = t[Ws];
  n === void 0 && (n = t[Ws] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (_p(t, e, 2, !1), n.add(r));
}
function ts(e, t, n) {
  var r = 0;
  t && (r |= 4), _p(n, e, r, t);
}
var di = "_reactListening" + Math.random().toString(36).slice(2);
function Po(e) {
  if (!e[di]) {
    e[di] = !0, zd.forEach(function(n) {
      n !== "selectionchange" && (iv.has(n) || ts(n, !1, e), ts(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[di] || (t[di] = !0, ts("selectionchange", !1, t));
  }
}
function _p(e, t, n, r) {
  switch (cp(t)) {
    case 1:
      var l = wm;
      break;
    case 4:
      l = km;
      break;
    default:
      l = Ou;
  }
  n = l.bind(null, t, n, e), l = void 0, !bs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function ns(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var s = r.stateNode.containerInfo;
      if (s === l || s.nodeType === 8 && s.parentNode === l) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var a = i.tag;
        if ((a === 3 || a === 4) && (a = i.stateNode.containerInfo, a === l || a.nodeType === 8 && a.parentNode === l)) return;
        i = i.return;
      }
      for (; s !== null; ) {
        if (i = Nr(s), i === null) return;
        if (a = i.tag, a === 5 || a === 6) {
          r = o = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  Yd(function() {
    var c = o, u = Nu(n), p = [];
    e: {
      var d = Cp.get(e);
      if (d !== void 0) {
        var f = Hu, y = e;
        switch (e) {
          case "keypress":
            if (Ii(n) === 0) break e;
          case "keydown":
          case "keyup":
            f = Bm;
            break;
          case "focusin":
            y = "focus", f = Xa;
            break;
          case "focusout":
            y = "blur", f = Xa;
            break;
          case "beforeblur":
          case "afterblur":
            f = Xa;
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
            f = sf;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            f = Tm;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            f = Om;
            break;
          case kp:
          case Sp:
          case Ep:
            f = _m;
            break;
          case Tp:
            f = Hm;
            break;
          case "scroll":
            f = Sm;
            break;
          case "wheel":
            f = Um;
            break;
          case "copy":
          case "cut":
          case "paste":
            f = Pm;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            f = cf;
        }
        var v = (t & 4) !== 0, x = !v && e === "scroll", m = v ? d !== null ? d + "Capture" : null : d;
        v = [];
        for (var h = c, g; h !== null; ) {
          g = h;
          var w = g.stateNode;
          if (g.tag === 5 && w !== null && (g = w, m !== null && (w = Eo(h, m), w != null && v.push(Fo(h, w, g)))), x) break;
          h = h.return;
        }
        0 < v.length && (d = new f(d, y, null, n, u), p.push({ event: d, listeners: v }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (d = e === "mouseover" || e === "pointerover", f = e === "mouseout" || e === "pointerout", d && n !== Ps && (y = n.relatedTarget || n.fromElement) && (Nr(y) || y[$n])) break e;
        if ((f || d) && (d = u.window === u ? u : (d = u.ownerDocument) ? d.defaultView || d.parentWindow : window, f ? (y = n.relatedTarget || n.toElement, f = c, y = y ? Nr(y) : null, y !== null && (x = Jr(y), y !== x || y.tag !== 5 && y.tag !== 6) && (y = null)) : (f = null, y = c), f !== y)) {
          if (v = sf, w = "onMouseLeave", m = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (v = cf, w = "onPointerLeave", m = "onPointerEnter", h = "pointer"), x = f == null ? d : ml(f), g = y == null ? d : ml(y), d = new v(w, h + "leave", f, n, u), d.target = x, d.relatedTarget = g, w = null, Nr(u) === c && (v = new v(m, h + "enter", y, n, u), v.target = g, v.relatedTarget = x, w = v), x = w, f && y) t: {
            for (v = f, m = y, h = 0, g = v; g; g = ol(g)) h++;
            for (g = 0, w = m; w; w = ol(w)) g++;
            for (; 0 < h - g; ) v = ol(v), h--;
            for (; 0 < g - h; ) m = ol(m), g--;
            for (; h--; ) {
              if (v === m || m !== null && v === m.alternate) break t;
              v = ol(v), m = ol(m);
            }
            v = null;
          }
          else v = null;
          f !== null && kf(p, d, f, v, !1), y !== null && x !== null && kf(p, x, y, v, !0);
        }
      }
      e: {
        if (d = c ? ml(c) : window, f = d.nodeName && d.nodeName.toLowerCase(), f === "select" || f === "input" && d.type === "file") var _ = Ym;
        else if (pf(d)) if (vp) _ = ev;
        else {
          _ = Zm;
          var T = Jm;
        }
        else (f = d.nodeName) && f.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (_ = qm);
        if (_ && (_ = _(e, c))) {
          mp(p, _, n, u);
          break e;
        }
        T && T(e, d, c), e === "focusout" && (T = d._wrapperState) && T.controlled && d.type === "number" && Ts(d, "number", d.value);
      }
      switch (T = c ? ml(c) : window, e) {
        case "focusin":
          (pf(T) || T.contentEditable === "true") && (pl = T, Bs = c, mo = null);
          break;
        case "focusout":
          mo = Bs = pl = null;
          break;
        case "mousedown":
          Rs = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Rs = !1, yf(p, n, u);
          break;
        case "selectionchange":
          if (rv) break;
        case "keydown":
        case "keyup":
          yf(p, n, u);
      }
      var C;
      if (Uu) e: {
        switch (e) {
          case "compositionstart":
            var E = "onCompositionStart";
            break e;
          case "compositionend":
            E = "onCompositionEnd";
            break e;
          case "compositionupdate":
            E = "onCompositionUpdate";
            break e;
        }
        E = void 0;
      }
      else dl ? pp(e, n) && (E = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (E = "onCompositionStart");
      E && (dp && n.locale !== "ko" && (dl || E !== "onCompositionStart" ? E === "onCompositionEnd" && dl && (C = fp()) : (cr = u, ju = "value" in cr ? cr.value : cr.textContent, dl = !0)), T = Xi(c, E), 0 < T.length && (E = new uf(E, e, null, n, u), p.push({ event: E, listeners: T }), C ? E.data = C : (C = hp(n), C !== null && (E.data = C)))), (C = Vm ? $m(e, n) : Qm(e, n)) && (c = Xi(c, "onBeforeInput"), 0 < c.length && (u = new uf("onBeforeInput", "beforeinput", null, n, u), p.push({ event: u, listeners: c }), u.data = C));
    }
    Mp(p, t);
  });
}
function Fo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Xi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = Eo(e, n), o != null && r.unshift(Fo(e, o, l)), o = Eo(e, t), o != null && r.push(Fo(e, o, l))), e = e.return;
  }
  return r;
}
function ol(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function kf(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, a = s.alternate, c = s.stateNode;
    if (a !== null && a === r) break;
    s.tag === 5 && c !== null && (s = c, l ? (a = Eo(n, o), a != null && i.unshift(Fo(n, a, s))) : l || (a = Eo(n, o), a != null && i.push(Fo(n, a, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var av = /\r\n?/g, sv = /\u0000|\uFFFD/g;
function Sf(e) {
  return (typeof e == "string" ? e : "" + e).replace(av, `
`).replace(sv, "");
}
function pi(e, t, n) {
  if (t = Sf(t), Sf(e) !== t && n) throw Error(L(425));
}
function Yi() {
}
var As = null, Os = null;
function js(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Hs = typeof setTimeout == "function" ? setTimeout : void 0, uv = typeof clearTimeout == "function" ? clearTimeout : void 0, Ef = typeof Promise == "function" ? Promise : void 0, cv = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ef < "u" ? function(e) {
  return Ef.resolve(null).then(e).catch(fv);
} : Hs;
function fv(e) {
  setTimeout(function() {
    throw e;
  });
}
function rs(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), Mo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  Mo(t);
}
function mr(e) {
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
function Tf(e) {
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
var Hl = Math.random().toString(36).slice(2), En = "__reactFiber$" + Hl, bo = "__reactProps$" + Hl, $n = "__reactContainer$" + Hl, Ws = "__reactEvents$" + Hl, dv = "__reactListeners$" + Hl, pv = "__reactHandles$" + Hl;
function Nr(e) {
  var t = e[En];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[$n] || n[En]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Tf(e); e !== null; ) {
        if (n = e[En]) return n;
        e = Tf(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Yo(e) {
  return e = e[En] || e[$n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function ml(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(L(33));
}
function ka(e) {
  return e[bo] || null;
}
var Us = [], vl = -1;
function Tr(e) {
  return { current: e };
}
function Le(e) {
  0 > vl || (e.current = Us[vl], Us[vl] = null, vl--);
}
function Pe(e, t) {
  vl++, Us[vl] = e.current, e.current = t;
}
var kr = {}, yt = Tr(kr), zt = Tr(!1), Wr = kr;
function Dl(e, t) {
  var n = e.type.contextTypes;
  if (!n) return kr;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Nt(e) {
  return e = e.childContextTypes, e != null;
}
function Ji() {
  Le(zt), Le(yt);
}
function Cf(e, t, n) {
  if (yt.current !== kr) throw Error(L(168));
  Pe(yt, t), Pe(zt, n);
}
function Ip(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(L(108, J0(e) || "Unknown", l));
  return Oe({}, n, r);
}
function Zi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || kr, Wr = yt.current, Pe(yt, e), Pe(zt, zt.current), !0;
}
function Mf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(L(169));
  n ? (e = Ip(e, t, Wr), r.__reactInternalMemoizedMergedChildContext = e, Le(zt), Le(yt), Pe(yt, e)) : Le(zt), Pe(zt, n);
}
var Dn = null, Sa = !1, ls = !1;
function Pp(e) {
  Dn === null ? Dn = [e] : Dn.push(e);
}
function hv(e) {
  Sa = !0, Pp(e);
}
function Cr() {
  if (!ls && Dn !== null) {
    ls = !0;
    var e = 0, t = Ce;
    try {
      var n = Dn;
      for (Ce = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Dn = null, Sa = !1;
    } catch (l) {
      throw Dn !== null && (Dn = Dn.slice(e + 1)), ep(Bu, Cr), l;
    } finally {
      Ce = t, ls = !1;
    }
  }
  return null;
}
var gl = [], yl = 0, qi = null, ea = 0, tn = [], nn = 0, Ur = null, zn = 1, Nn = "";
function Fr(e, t) {
  gl[yl++] = ea, gl[yl++] = qi, qi = e, ea = t;
}
function Fp(e, t, n) {
  tn[nn++] = zn, tn[nn++] = Nn, tn[nn++] = Ur, Ur = e;
  var r = zn;
  e = Nn;
  var l = 32 - vn(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - vn(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, zn = 1 << 32 - vn(t) + l | n << l | r, Nn = o + e;
  } else zn = 1 << o | n << l | r, Nn = e;
}
function Vu(e) {
  e.return !== null && (Fr(e, 1), Fp(e, 1, 0));
}
function $u(e) {
  for (; e === qi; ) qi = gl[--yl], gl[yl] = null, ea = gl[--yl], gl[yl] = null;
  for (; e === Ur; ) Ur = tn[--nn], tn[nn] = null, Nn = tn[--nn], tn[nn] = null, zn = tn[--nn], tn[nn] = null;
}
var Xt = null, Gt = null, Be = !1, pn = null;
function bp(e, t) {
  var n = rn(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function _f(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Xt = e, Gt = mr(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Xt = e, Gt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Ur !== null ? { id: zn, overflow: Nn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = rn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Xt = e, Gt = null, !0) : !1;
    default:
      return !1;
  }
}
function Ks(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Vs(e) {
  if (Be) {
    var t = Gt;
    if (t) {
      var n = t;
      if (!_f(e, t)) {
        if (Ks(e)) throw Error(L(418));
        t = mr(n.nextSibling);
        var r = Xt;
        t && _f(e, t) ? bp(r, n) : (e.flags = e.flags & -4097 | 2, Be = !1, Xt = e);
      }
    } else {
      if (Ks(e)) throw Error(L(418));
      e.flags = e.flags & -4097 | 2, Be = !1, Xt = e;
    }
  }
}
function If(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Xt = e;
}
function hi(e) {
  if (e !== Xt) return !1;
  if (!Be) return If(e), Be = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !js(e.type, e.memoizedProps)), t && (t = Gt)) {
    if (Ks(e)) throw Dp(), Error(L(418));
    for (; t; ) bp(e, t), t = mr(t.nextSibling);
  }
  if (If(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(L(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Gt = mr(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Gt = null;
    }
  } else Gt = Xt ? mr(e.stateNode.nextSibling) : null;
  return !0;
}
function Dp() {
  for (var e = Gt; e; ) e = mr(e.nextSibling);
}
function Ll() {
  Gt = Xt = null, Be = !1;
}
function Qu(e) {
  pn === null ? pn = [e] : pn.push(e);
}
var mv = Yn.ReactCurrentBatchConfig;
function eo(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(L(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(L(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var s = l.refs;
        i === null ? delete s[o] : s[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(L(284));
    if (!n._owner) throw Error(L(290, e));
  }
  return e;
}
function mi(e, t) {
  throw e = Object.prototype.toString.call(t), Error(L(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Pf(e) {
  var t = e._init;
  return t(e._payload);
}
function Lp(e) {
  function t(m, h) {
    if (e) {
      var g = m.deletions;
      g === null ? (m.deletions = [h], m.flags |= 16) : g.push(h);
    }
  }
  function n(m, h) {
    if (!e) return null;
    for (; h !== null; ) t(m, h), h = h.sibling;
    return null;
  }
  function r(m, h) {
    for (m = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? m.set(h.key, h) : m.set(h.index, h), h = h.sibling;
    return m;
  }
  function l(m, h) {
    return m = xr(m, h), m.index = 0, m.sibling = null, m;
  }
  function o(m, h, g) {
    return m.index = g, e ? (g = m.alternate, g !== null ? (g = g.index, g < h ? (m.flags |= 2, h) : g) : (m.flags |= 2, h)) : (m.flags |= 1048576, h);
  }
  function i(m) {
    return e && m.alternate === null && (m.flags |= 2), m;
  }
  function s(m, h, g, w) {
    return h === null || h.tag !== 6 ? (h = fs(g, m.mode, w), h.return = m, h) : (h = l(h, g), h.return = m, h);
  }
  function a(m, h, g, w) {
    var _ = g.type;
    return _ === fl ? u(m, h, g.props.children, w, g.key) : h !== null && (h.elementType === _ || typeof _ == "object" && _ !== null && _.$$typeof === or && Pf(_) === h.type) ? (w = l(h, g.props), w.ref = eo(m, h, g), w.return = m, w) : (w = Ni(g.type, g.key, g.props, null, m.mode, w), w.ref = eo(m, h, g), w.return = m, w);
  }
  function c(m, h, g, w) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== g.containerInfo || h.stateNode.implementation !== g.implementation ? (h = ds(g, m.mode, w), h.return = m, h) : (h = l(h, g.children || []), h.return = m, h);
  }
  function u(m, h, g, w, _) {
    return h === null || h.tag !== 7 ? (h = Or(g, m.mode, w, _), h.return = m, h) : (h = l(h, g), h.return = m, h);
  }
  function p(m, h, g) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = fs("" + h, m.mode, g), h.return = m, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case li:
          return g = Ni(h.type, h.key, h.props, null, m.mode, g), g.ref = eo(m, null, h), g.return = m, g;
        case cl:
          return h = ds(h, m.mode, g), h.return = m, h;
        case or:
          var w = h._init;
          return p(m, w(h._payload), g);
      }
      if (ao(h) || Xl(h)) return h = Or(h, m.mode, g, null), h.return = m, h;
      mi(m, h);
    }
    return null;
  }
  function d(m, h, g, w) {
    var _ = h !== null ? h.key : null;
    if (typeof g == "string" && g !== "" || typeof g == "number") return _ !== null ? null : s(m, h, "" + g, w);
    if (typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case li:
          return g.key === _ ? a(m, h, g, w) : null;
        case cl:
          return g.key === _ ? c(m, h, g, w) : null;
        case or:
          return _ = g._init, d(
            m,
            h,
            _(g._payload),
            w
          );
      }
      if (ao(g) || Xl(g)) return _ !== null ? null : u(m, h, g, w, null);
      mi(m, g);
    }
    return null;
  }
  function f(m, h, g, w, _) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return m = m.get(g) || null, s(h, m, "" + w, _);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case li:
          return m = m.get(w.key === null ? g : w.key) || null, a(h, m, w, _);
        case cl:
          return m = m.get(w.key === null ? g : w.key) || null, c(h, m, w, _);
        case or:
          var T = w._init;
          return f(m, h, g, T(w._payload), _);
      }
      if (ao(w) || Xl(w)) return m = m.get(g) || null, u(h, m, w, _, null);
      mi(h, w);
    }
    return null;
  }
  function y(m, h, g, w) {
    for (var _ = null, T = null, C = h, E = h = 0, M = null; C !== null && E < g.length; E++) {
      C.index > E ? (M = C, C = null) : M = C.sibling;
      var P = d(m, C, g[E], w);
      if (P === null) {
        C === null && (C = M);
        break;
      }
      e && C && P.alternate === null && t(m, C), h = o(P, h, E), T === null ? _ = P : T.sibling = P, T = P, C = M;
    }
    if (E === g.length) return n(m, C), Be && Fr(m, E), _;
    if (C === null) {
      for (; E < g.length; E++) C = p(m, g[E], w), C !== null && (h = o(C, h, E), T === null ? _ = C : T.sibling = C, T = C);
      return Be && Fr(m, E), _;
    }
    for (C = r(m, C); E < g.length; E++) M = f(C, m, E, g[E], w), M !== null && (e && M.alternate !== null && C.delete(M.key === null ? E : M.key), h = o(M, h, E), T === null ? _ = M : T.sibling = M, T = M);
    return e && C.forEach(function(k) {
      return t(m, k);
    }), Be && Fr(m, E), _;
  }
  function v(m, h, g, w) {
    var _ = Xl(g);
    if (typeof _ != "function") throw Error(L(150));
    if (g = _.call(g), g == null) throw Error(L(151));
    for (var T = _ = null, C = h, E = h = 0, M = null, P = g.next(); C !== null && !P.done; E++, P = g.next()) {
      C.index > E ? (M = C, C = null) : M = C.sibling;
      var k = d(m, C, P.value, w);
      if (k === null) {
        C === null && (C = M);
        break;
      }
      e && C && k.alternate === null && t(m, C), h = o(k, h, E), T === null ? _ = k : T.sibling = k, T = k, C = M;
    }
    if (P.done) return n(
      m,
      C
    ), Be && Fr(m, E), _;
    if (C === null) {
      for (; !P.done; E++, P = g.next()) P = p(m, P.value, w), P !== null && (h = o(P, h, E), T === null ? _ = P : T.sibling = P, T = P);
      return Be && Fr(m, E), _;
    }
    for (C = r(m, C); !P.done; E++, P = g.next()) P = f(C, m, E, P.value, w), P !== null && (e && P.alternate !== null && C.delete(P.key === null ? E : P.key), h = o(P, h, E), T === null ? _ = P : T.sibling = P, T = P);
    return e && C.forEach(function(F) {
      return t(m, F);
    }), Be && Fr(m, E), _;
  }
  function x(m, h, g, w) {
    if (typeof g == "object" && g !== null && g.type === fl && g.key === null && (g = g.props.children), typeof g == "object" && g !== null) {
      switch (g.$$typeof) {
        case li:
          e: {
            for (var _ = g.key, T = h; T !== null; ) {
              if (T.key === _) {
                if (_ = g.type, _ === fl) {
                  if (T.tag === 7) {
                    n(m, T.sibling), h = l(T, g.props.children), h.return = m, m = h;
                    break e;
                  }
                } else if (T.elementType === _ || typeof _ == "object" && _ !== null && _.$$typeof === or && Pf(_) === T.type) {
                  n(m, T.sibling), h = l(T, g.props), h.ref = eo(m, T, g), h.return = m, m = h;
                  break e;
                }
                n(m, T);
                break;
              } else t(m, T);
              T = T.sibling;
            }
            g.type === fl ? (h = Or(g.props.children, m.mode, w, g.key), h.return = m, m = h) : (w = Ni(g.type, g.key, g.props, null, m.mode, w), w.ref = eo(m, h, g), w.return = m, m = w);
          }
          return i(m);
        case cl:
          e: {
            for (T = g.key; h !== null; ) {
              if (h.key === T) if (h.tag === 4 && h.stateNode.containerInfo === g.containerInfo && h.stateNode.implementation === g.implementation) {
                n(m, h.sibling), h = l(h, g.children || []), h.return = m, m = h;
                break e;
              } else {
                n(m, h);
                break;
              }
              else t(m, h);
              h = h.sibling;
            }
            h = ds(g, m.mode, w), h.return = m, m = h;
          }
          return i(m);
        case or:
          return T = g._init, x(m, h, T(g._payload), w);
      }
      if (ao(g)) return y(m, h, g, w);
      if (Xl(g)) return v(m, h, g, w);
      mi(m, g);
    }
    return typeof g == "string" && g !== "" || typeof g == "number" ? (g = "" + g, h !== null && h.tag === 6 ? (n(m, h.sibling), h = l(h, g), h.return = m, m = h) : (n(m, h), h = fs(g, m.mode, w), h.return = m, m = h), i(m)) : n(m, h);
  }
  return x;
}
var zl = Lp(!0), zp = Lp(!1), ta = Tr(null), na = null, xl = null, Gu = null;
function Xu() {
  Gu = xl = na = null;
}
function Yu(e) {
  var t = ta.current;
  Le(ta), e._currentValue = t;
}
function $s(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function _l(e, t) {
  na = e, Gu = xl = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Dt = !0), e.firstContext = null);
}
function on(e) {
  var t = e._currentValue;
  if (Gu !== e) if (e = { context: e, memoizedValue: t, next: null }, xl === null) {
    if (na === null) throw Error(L(308));
    xl = e, na.dependencies = { lanes: 0, firstContext: e };
  } else xl = xl.next = e;
  return t;
}
var Br = null;
function Ju(e) {
  Br === null ? Br = [e] : Br.push(e);
}
function Np(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Ju(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Qn(e, r);
}
function Qn(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var ir = !1;
function Zu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Bp(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function On(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function vr(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, we & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Qn(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Ju(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Qn(e, n);
}
function Pi(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ru(e, n);
  }
}
function Ff(e, t) {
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
function ra(e, t, n, r) {
  var l = e.updateQueue;
  ir = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, s = l.shared.pending;
  if (s !== null) {
    l.shared.pending = null;
    var a = s, c = a.next;
    a.next = null, i === null ? o = c : i.next = c, i = a;
    var u = e.alternate;
    u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== i && (s === null ? u.firstBaseUpdate = c : s.next = c, u.lastBaseUpdate = a));
  }
  if (o !== null) {
    var p = l.baseState;
    i = 0, u = c = a = null, s = o;
    do {
      var d = s.lane, f = s.eventTime;
      if ((r & d) === d) {
        u !== null && (u = u.next = {
          eventTime: f,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var y = e, v = s;
          switch (d = t, f = n, v.tag) {
            case 1:
              if (y = v.payload, typeof y == "function") {
                p = y.call(f, p, d);
                break e;
              }
              p = y;
              break e;
            case 3:
              y.flags = y.flags & -65537 | 128;
            case 0:
              if (y = v.payload, d = typeof y == "function" ? y.call(f, p, d) : y, d == null) break e;
              p = Oe({}, p, d);
              break e;
            case 2:
              ir = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, d = l.effects, d === null ? l.effects = [s] : d.push(s));
      } else f = { eventTime: f, lane: d, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, u === null ? (c = u = f, a = p) : u = u.next = f, i |= d;
      if (s = s.next, s === null) {
        if (s = l.shared.pending, s === null) break;
        d = s, s = d.next, d.next = null, l.lastBaseUpdate = d, l.shared.pending = null;
      }
    } while (!0);
    if (u === null && (a = p), l.baseState = a, l.firstBaseUpdate = c, l.lastBaseUpdate = u, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    Vr |= i, e.lanes = i, e.memoizedState = p;
  }
}
function bf(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(L(191, l));
      l.call(r);
    }
  }
}
var Jo = {}, _n = Tr(Jo), Do = Tr(Jo), Lo = Tr(Jo);
function Rr(e) {
  if (e === Jo) throw Error(L(174));
  return e;
}
function qu(e, t) {
  switch (Pe(Lo, t), Pe(Do, e), Pe(_n, Jo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Ms(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ms(t, e);
  }
  Le(_n), Pe(_n, t);
}
function Nl() {
  Le(_n), Le(Do), Le(Lo);
}
function Rp(e) {
  Rr(Lo.current);
  var t = Rr(_n.current), n = Ms(t, e.type);
  t !== n && (Pe(Do, e), Pe(_n, n));
}
function ec(e) {
  Do.current === e && (Le(_n), Le(Do));
}
var Re = Tr(0);
function la(e) {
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
var os = [];
function tc() {
  for (var e = 0; e < os.length; e++) os[e]._workInProgressVersionPrimary = null;
  os.length = 0;
}
var Fi = Yn.ReactCurrentDispatcher, is = Yn.ReactCurrentBatchConfig, Kr = 0, Ae = null, et = null, ot = null, oa = !1, vo = !1, zo = 0, vv = 0;
function ht() {
  throw Error(L(321));
}
function nc(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!yn(e[n], t[n])) return !1;
  return !0;
}
function rc(e, t, n, r, l, o) {
  if (Kr = o, Ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Fi.current = e === null || e.memoizedState === null ? wv : kv, e = n(r, l), vo) {
    o = 0;
    do {
      if (vo = !1, zo = 0, 25 <= o) throw Error(L(301));
      o += 1, ot = et = null, t.updateQueue = null, Fi.current = Sv, e = n(r, l);
    } while (vo);
  }
  if (Fi.current = ia, t = et !== null && et.next !== null, Kr = 0, ot = et = Ae = null, oa = !1, t) throw Error(L(300));
  return e;
}
function lc() {
  var e = zo !== 0;
  return zo = 0, e;
}
function kn() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ot === null ? Ae.memoizedState = ot = e : ot = ot.next = e, ot;
}
function an() {
  if (et === null) {
    var e = Ae.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = et.next;
  var t = ot === null ? Ae.memoizedState : ot.next;
  if (t !== null) ot = t, et = e;
  else {
    if (e === null) throw Error(L(310));
    et = e, e = { memoizedState: et.memoizedState, baseState: et.baseState, baseQueue: et.baseQueue, queue: et.queue, next: null }, ot === null ? Ae.memoizedState = ot = e : ot = ot.next = e;
  }
  return ot;
}
function No(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function as(e) {
  var t = an(), n = t.queue;
  if (n === null) throw Error(L(311));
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
    var s = i = null, a = null, c = o;
    do {
      var u = c.lane;
      if ((Kr & u) === u) a !== null && (a = a.next = { lane: 0, action: c.action, hasEagerState: c.hasEagerState, eagerState: c.eagerState, next: null }), r = c.hasEagerState ? c.eagerState : e(r, c.action);
      else {
        var p = {
          lane: u,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        a === null ? (s = a = p, i = r) : a = a.next = p, Ae.lanes |= u, Vr |= u;
      }
      c = c.next;
    } while (c !== null && c !== o);
    a === null ? i = r : a.next = s, yn(r, t.memoizedState) || (Dt = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, Ae.lanes |= o, Vr |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function ss(e) {
  var t = an(), n = t.queue;
  if (n === null) throw Error(L(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    yn(o, t.memoizedState) || (Dt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Ap() {
}
function Op(e, t) {
  var n = Ae, r = an(), l = t(), o = !yn(r.memoizedState, l);
  if (o && (r.memoizedState = l, Dt = !0), r = r.queue, oc(Wp.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ot !== null && ot.memoizedState.tag & 1) {
    if (n.flags |= 2048, Bo(9, Hp.bind(null, n, r, l, t), void 0, null), it === null) throw Error(L(349));
    Kr & 30 || jp(n, t, l);
  }
  return l;
}
function jp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ae.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Hp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Up(t) && Kp(e);
}
function Wp(e, t, n) {
  return n(function() {
    Up(t) && Kp(e);
  });
}
function Up(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !yn(e, n);
  } catch {
    return !0;
  }
}
function Kp(e) {
  var t = Qn(e, 1);
  t !== null && gn(t, e, 1, -1);
}
function Df(e) {
  var t = kn();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: No, lastRenderedState: e }, t.queue = e, e = e.dispatch = xv.bind(null, Ae, e), [t.memoizedState, e];
}
function Bo(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ae.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Vp() {
  return an().memoizedState;
}
function bi(e, t, n, r) {
  var l = kn();
  Ae.flags |= e, l.memoizedState = Bo(1 | t, n, void 0, r === void 0 ? null : r);
}
function Ea(e, t, n, r) {
  var l = an();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (et !== null) {
    var i = et.memoizedState;
    if (o = i.destroy, r !== null && nc(r, i.deps)) {
      l.memoizedState = Bo(t, n, o, r);
      return;
    }
  }
  Ae.flags |= e, l.memoizedState = Bo(1 | t, n, o, r);
}
function Lf(e, t) {
  return bi(8390656, 8, e, t);
}
function oc(e, t) {
  return Ea(2048, 8, e, t);
}
function $p(e, t) {
  return Ea(4, 2, e, t);
}
function Qp(e, t) {
  return Ea(4, 4, e, t);
}
function Gp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Xp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Ea(4, 4, Gp.bind(null, t, e), n);
}
function ic() {
}
function Yp(e, t) {
  var n = an();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && nc(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Jp(e, t) {
  var n = an();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && nc(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Zp(e, t, n) {
  return Kr & 21 ? (yn(n, t) || (n = rp(), Ae.lanes |= n, Vr |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Dt = !0), e.memoizedState = n);
}
function gv(e, t) {
  var n = Ce;
  Ce = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = is.transition;
  is.transition = {};
  try {
    e(!1), t();
  } finally {
    Ce = n, is.transition = r;
  }
}
function qp() {
  return an().memoizedState;
}
function yv(e, t, n) {
  var r = yr(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, eh(e)) th(t, n);
  else if (n = Np(e, t, n, r), n !== null) {
    var l = Ct();
    gn(n, e, r, l), nh(n, t, r);
  }
}
function xv(e, t, n) {
  var r = yr(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (eh(e)) th(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, s = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = s, yn(s, i)) {
        var a = t.interleaved;
        a === null ? (l.next = l, Ju(t)) : (l.next = a.next, a.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = Np(e, t, l, r), n !== null && (l = Ct(), gn(n, e, r, l), nh(n, t, r));
  }
}
function eh(e) {
  var t = e.alternate;
  return e === Ae || t !== null && t === Ae;
}
function th(e, t) {
  vo = oa = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function nh(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ru(e, n);
  }
}
var ia = { readContext: on, useCallback: ht, useContext: ht, useEffect: ht, useImperativeHandle: ht, useInsertionEffect: ht, useLayoutEffect: ht, useMemo: ht, useReducer: ht, useRef: ht, useState: ht, useDebugValue: ht, useDeferredValue: ht, useTransition: ht, useMutableSource: ht, useSyncExternalStore: ht, useId: ht, unstable_isNewReconciler: !1 }, wv = { readContext: on, useCallback: function(e, t) {
  return kn().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: on, useEffect: Lf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, bi(
    4194308,
    4,
    Gp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return bi(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return bi(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = kn();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = kn();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = yv.bind(null, Ae, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = kn();
  return e = { current: e }, t.memoizedState = e;
}, useState: Df, useDebugValue: ic, useDeferredValue: function(e) {
  return kn().memoizedState = e;
}, useTransition: function() {
  var e = Df(!1), t = e[0];
  return e = gv.bind(null, e[1]), kn().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Ae, l = kn();
  if (Be) {
    if (n === void 0) throw Error(L(407));
    n = n();
  } else {
    if (n = t(), it === null) throw Error(L(349));
    Kr & 30 || jp(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Lf(Wp.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Bo(9, Hp.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = kn(), t = it.identifierPrefix;
  if (Be) {
    var n = Nn, r = zn;
    n = (r & ~(1 << 32 - vn(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = zo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = vv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, kv = {
  readContext: on,
  useCallback: Yp,
  useContext: on,
  useEffect: oc,
  useImperativeHandle: Xp,
  useInsertionEffect: $p,
  useLayoutEffect: Qp,
  useMemo: Jp,
  useReducer: as,
  useRef: Vp,
  useState: function() {
    return as(No);
  },
  useDebugValue: ic,
  useDeferredValue: function(e) {
    var t = an();
    return Zp(t, et.memoizedState, e);
  },
  useTransition: function() {
    var e = as(No)[0], t = an().memoizedState;
    return [e, t];
  },
  useMutableSource: Ap,
  useSyncExternalStore: Op,
  useId: qp,
  unstable_isNewReconciler: !1
}, Sv = { readContext: on, useCallback: Yp, useContext: on, useEffect: oc, useImperativeHandle: Xp, useInsertionEffect: $p, useLayoutEffect: Qp, useMemo: Jp, useReducer: ss, useRef: Vp, useState: function() {
  return ss(No);
}, useDebugValue: ic, useDeferredValue: function(e) {
  var t = an();
  return et === null ? t.memoizedState = e : Zp(t, et.memoizedState, e);
}, useTransition: function() {
  var e = ss(No)[0], t = an().memoizedState;
  return [e, t];
}, useMutableSource: Ap, useSyncExternalStore: Op, useId: qp, unstable_isNewReconciler: !1 };
function fn(e, t) {
  if (e && e.defaultProps) {
    t = Oe({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Qs(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Oe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Ta = { isMounted: function(e) {
  return (e = e._reactInternals) ? Jr(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ct(), l = yr(e), o = On(r, l);
  o.payload = t, n != null && (o.callback = n), t = vr(e, o, l), t !== null && (gn(t, e, l, r), Pi(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ct(), l = yr(e), o = On(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = vr(e, o, l), t !== null && (gn(t, e, l, r), Pi(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Ct(), r = yr(e), l = On(n, r);
  l.tag = 2, t != null && (l.callback = t), t = vr(e, l, r), t !== null && (gn(t, e, r, n), Pi(t, e, r));
} };
function zf(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Io(n, r) || !Io(l, o) : !0;
}
function rh(e, t, n) {
  var r = !1, l = kr, o = t.contextType;
  return typeof o == "object" && o !== null ? o = on(o) : (l = Nt(t) ? Wr : yt.current, r = t.contextTypes, o = (r = r != null) ? Dl(e, l) : kr), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ta, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Nf(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ta.enqueueReplaceState(t, t.state, null);
}
function Gs(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Zu(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = on(o) : (o = Nt(t) ? Wr : yt.current, l.context = Dl(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Qs(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Ta.enqueueReplaceState(l, l.state, null), ra(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Bl(e, t) {
  try {
    var n = "", r = t;
    do
      n += Y0(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function us(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Xs(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Ev = typeof WeakMap == "function" ? WeakMap : Map;
function lh(e, t, n) {
  n = On(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    sa || (sa = !0, ou = r), Xs(e, t);
  }, n;
}
function oh(e, t, n) {
  n = On(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Xs(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    Xs(e, t), typeof r != "function" && (gr === null ? gr = /* @__PURE__ */ new Set([this]) : gr.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Bf(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ev();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = Rv.bind(null, e, t, n), t.then(e, e));
}
function Rf(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Af(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, vr(n, t, 1))), n.lanes |= 1), e);
}
var Tv = Yn.ReactCurrentOwner, Dt = !1;
function Tt(e, t, n, r) {
  t.child = e === null ? zp(t, null, n, r) : zl(t, e.child, n, r);
}
function Of(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return _l(t, l), r = rc(e, t, n, r, o, l), n = lc(), e !== null && !Dt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Gn(e, t, l)) : (Be && n && Vu(t), t.flags |= 1, Tt(e, t, r, l), t.child);
}
function jf(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !hc(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, ih(e, t, o, r, l)) : (e = Ni(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Io, n(i, r) && e.ref === t.ref) return Gn(e, t, l);
  }
  return t.flags |= 1, e = xr(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function ih(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Io(o, r) && e.ref === t.ref) if (Dt = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Dt = !0);
    else return t.lanes = e.lanes, Gn(e, t, l);
  }
  return Ys(e, t, n, r, l);
}
function ah(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Pe(kl, Wt), Wt |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Pe(kl, Wt), Wt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Pe(kl, Wt), Wt |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Pe(kl, Wt), Wt |= r;
  return Tt(e, t, l, n), t.child;
}
function sh(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Ys(e, t, n, r, l) {
  var o = Nt(n) ? Wr : yt.current;
  return o = Dl(t, o), _l(t, l), n = rc(e, t, n, r, o, l), r = lc(), e !== null && !Dt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Gn(e, t, l)) : (Be && r && Vu(t), t.flags |= 1, Tt(e, t, n, l), t.child);
}
function Hf(e, t, n, r, l) {
  if (Nt(n)) {
    var o = !0;
    Zi(t);
  } else o = !1;
  if (_l(t, l), t.stateNode === null) Di(e, t), rh(t, n, r), Gs(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var a = i.context, c = n.contextType;
    typeof c == "object" && c !== null ? c = on(c) : (c = Nt(n) ? Wr : yt.current, c = Dl(t, c));
    var u = n.getDerivedStateFromProps, p = typeof u == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    p || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || a !== c) && Nf(t, i, r, c), ir = !1;
    var d = t.memoizedState;
    i.state = d, ra(t, r, i, l), a = t.memoizedState, s !== r || d !== a || zt.current || ir ? (typeof u == "function" && (Qs(t, n, u, r), a = t.memoizedState), (s = ir || zf(t, n, s, r, d, a, c)) ? (p || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), i.props = r, i.state = a, i.context = c, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Bp(e, t), s = t.memoizedProps, c = t.type === t.elementType ? s : fn(t.type, s), i.props = c, p = t.pendingProps, d = i.context, a = n.contextType, typeof a == "object" && a !== null ? a = on(a) : (a = Nt(n) ? Wr : yt.current, a = Dl(t, a));
    var f = n.getDerivedStateFromProps;
    (u = typeof f == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== p || d !== a) && Nf(t, i, r, a), ir = !1, d = t.memoizedState, i.state = d, ra(t, r, i, l);
    var y = t.memoizedState;
    s !== p || d !== y || zt.current || ir ? (typeof f == "function" && (Qs(t, n, f, r), y = t.memoizedState), (c = ir || zf(t, n, c, r, d, y, a) || !1) ? (u || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, y, a), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, y, a)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = y), i.props = r, i.state = y, i.context = a, r = c) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Js(e, t, n, r, o, l);
}
function Js(e, t, n, r, l, o) {
  sh(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && Mf(t, n, !1), Gn(e, t, o);
  r = t.stateNode, Tv.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = zl(t, e.child, null, o), t.child = zl(t, null, s, o)) : Tt(e, t, s, o), t.memoizedState = r.state, l && Mf(t, n, !0), t.child;
}
function uh(e) {
  var t = e.stateNode;
  t.pendingContext ? Cf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Cf(e, t.context, !1), qu(e, t.containerInfo);
}
function Wf(e, t, n, r, l) {
  return Ll(), Qu(l), t.flags |= 256, Tt(e, t, n, r), t.child;
}
var Zs = { dehydrated: null, treeContext: null, retryLane: 0 };
function qs(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function ch(e, t, n) {
  var r = t.pendingProps, l = Re.current, o = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Pe(Re, l & 1), e === null)
    return Vs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = _a(i, r, 0, null), e = Or(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = qs(n), t.memoizedState = Zs, e) : ac(t, i));
  if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null)) return Cv(e, t, i, r, s, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = xr(l, a), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = xr(s, o) : (o = Or(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? qs(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = Zs, r;
  }
  return o = e.child, e = o.sibling, r = xr(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function ac(e, t) {
  return t = _a({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function vi(e, t, n, r) {
  return r !== null && Qu(r), zl(t, e.child, null, n), e = ac(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Cv(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = us(Error(L(422))), vi(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = _a({ mode: "visible", children: r.children }, l, 0, null), o = Or(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && zl(t, e.child, null, i), t.child.memoizedState = qs(i), t.memoizedState = Zs, o);
  if (!(t.mode & 1)) return vi(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var s = r.dgst;
    return r = s, o = Error(L(419)), r = us(o, r, void 0), vi(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Dt || s) {
    if (r = it, r !== null) {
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
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Qn(e, l), gn(r, e, l, -1));
    }
    return pc(), r = us(Error(L(421))), vi(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Av.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Gt = mr(l.nextSibling), Xt = t, Be = !0, pn = null, e !== null && (tn[nn++] = zn, tn[nn++] = Nn, tn[nn++] = Ur, zn = e.id, Nn = e.overflow, Ur = t), t = ac(t, r.children), t.flags |= 4096, t);
}
function Uf(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), $s(e.return, t, n);
}
function cs(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function fh(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (Tt(e, t, r.children, n), r = Re.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Uf(e, n, t);
      else if (e.tag === 19) Uf(e, n, t);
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
  if (Pe(Re, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && la(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), cs(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && la(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      cs(t, !0, n, null, o);
      break;
    case "together":
      cs(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Di(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Gn(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Vr |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(L(153));
  if (t.child !== null) {
    for (e = t.child, n = xr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = xr(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Mv(e, t, n) {
  switch (t.tag) {
    case 3:
      uh(t), Ll();
      break;
    case 5:
      Rp(t);
      break;
    case 1:
      Nt(t.type) && Zi(t);
      break;
    case 4:
      qu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Pe(ta, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Pe(Re, Re.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? ch(e, t, n) : (Pe(Re, Re.current & 1), e = Gn(e, t, n), e !== null ? e.sibling : null);
      Pe(Re, Re.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return fh(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Pe(Re, Re.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, ah(e, t, n);
  }
  return Gn(e, t, n);
}
var dh, eu, ph, hh;
dh = function(e, t) {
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
eu = function() {
};
ph = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, Rr(_n.current);
    var o = null;
    switch (n) {
      case "input":
        l = Ss(e, l), r = Ss(e, r), o = [];
        break;
      case "select":
        l = Oe({}, l, { value: void 0 }), r = Oe({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = Cs(e, l), r = Cs(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Yi);
    }
    _s(n, r);
    var i;
    n = null;
    for (c in l) if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null) if (c === "style") {
      var s = l[c];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else c !== "dangerouslySetInnerHTML" && c !== "children" && c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (ko.hasOwnProperty(c) ? o || (o = []) : (o = o || []).push(c, null));
    for (c in r) {
      var a = r[c];
      if (s = l != null ? l[c] : void 0, r.hasOwnProperty(c) && a !== s && (a != null || s != null)) if (c === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || a && a.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in a) a.hasOwnProperty(i) && s[i] !== a[i] && (n || (n = {}), n[i] = a[i]);
      } else n || (o || (o = []), o.push(
        c,
        n
      )), n = a;
      else c === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, s = s ? s.__html : void 0, a != null && s !== a && (o = o || []).push(c, a)) : c === "children" ? typeof a != "string" && typeof a != "number" || (o = o || []).push(c, "" + a) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && (ko.hasOwnProperty(c) ? (a != null && c === "onScroll" && be("scroll", e), o || s === a || (o = [])) : (o = o || []).push(c, a));
    }
    n && (o = o || []).push("style", n);
    var c = o;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
hh = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function to(e, t) {
  if (!Be) switch (e.tailMode) {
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
function mt(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function _v(e, t, n) {
  var r = t.pendingProps;
  switch ($u(t), t.tag) {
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
      return mt(t), null;
    case 1:
      return Nt(t.type) && Ji(), mt(t), null;
    case 3:
      return r = t.stateNode, Nl(), Le(zt), Le(yt), tc(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (hi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, pn !== null && (su(pn), pn = null))), eu(e, t), mt(t), null;
    case 5:
      ec(t);
      var l = Rr(Lo.current);
      if (n = t.type, e !== null && t.stateNode != null) ph(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(L(166));
          return mt(t), null;
        }
        if (e = Rr(_n.current), hi(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[En] = t, r[bo] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              be("cancel", r), be("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              be("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < uo.length; l++) be(uo[l], r);
              break;
            case "source":
              be("error", r);
              break;
            case "img":
            case "image":
            case "link":
              be(
                "error",
                r
              ), be("load", r);
              break;
            case "details":
              be("toggle", r);
              break;
            case "input":
              Jc(r, o), be("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, be("invalid", r);
              break;
            case "textarea":
              qc(r, o), be("invalid", r);
          }
          _s(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var s = o[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && pi(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && pi(
              r.textContent,
              s,
              e
            ), l = ["children", "" + s]) : ko.hasOwnProperty(i) && s != null && i === "onScroll" && be("scroll", r);
          }
          switch (n) {
            case "input":
              oi(r), Zc(r, o, !0);
              break;
            case "textarea":
              oi(r), ef(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Yi);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Wd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[En] = t, e[bo] = r, dh(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Is(n, r), n) {
              case "dialog":
                be("cancel", e), be("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                be("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < uo.length; l++) be(uo[l], e);
                l = r;
                break;
              case "source":
                be("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                be(
                  "error",
                  e
                ), be("load", e), l = r;
                break;
              case "details":
                be("toggle", e), l = r;
                break;
              case "input":
                Jc(e, r), l = Ss(e, r), be("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = Oe({}, r, { value: void 0 }), be("invalid", e);
                break;
              case "textarea":
                qc(e, r), l = Cs(e, r), be("invalid", e);
                break;
              default:
                l = r;
            }
            _s(n, l), s = l;
            for (o in s) if (s.hasOwnProperty(o)) {
              var a = s[o];
              o === "style" ? Vd(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && Ud(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && So(e, a) : typeof a == "number" && So(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (ko.hasOwnProperty(o) ? a != null && o === "onScroll" && be("scroll", e) : a != null && bu(e, o, a, i));
            }
            switch (n) {
              case "input":
                oi(e), Zc(e, r, !1);
                break;
              case "textarea":
                oi(e), ef(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + wr(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? El(e, !!r.multiple, o, !1) : r.defaultValue != null && El(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Yi);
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
      return mt(t), null;
    case 6:
      if (e && t.stateNode != null) hh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(L(166));
        if (n = Rr(Lo.current), Rr(_n.current), hi(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[En] = t, (o = r.nodeValue !== n) && (e = Xt, e !== null)) switch (e.tag) {
            case 3:
              pi(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && pi(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[En] = t, t.stateNode = r;
      }
      return mt(t), null;
    case 13:
      if (Le(Re), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (Be && Gt !== null && t.mode & 1 && !(t.flags & 128)) Dp(), Ll(), t.flags |= 98560, o = !1;
        else if (o = hi(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(L(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(L(317));
            o[En] = t;
          } else Ll(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          mt(t), o = !1;
        } else pn !== null && (su(pn), pn = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Re.current & 1 ? nt === 0 && (nt = 3) : pc())), t.updateQueue !== null && (t.flags |= 4), mt(t), null);
    case 4:
      return Nl(), eu(e, t), e === null && Po(t.stateNode.containerInfo), mt(t), null;
    case 10:
      return Yu(t.type._context), mt(t), null;
    case 17:
      return Nt(t.type) && Ji(), mt(t), null;
    case 19:
      if (Le(Re), o = t.memoizedState, o === null) return mt(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) to(o, !1);
      else {
        if (nt !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = la(e), i !== null) {
            for (t.flags |= 128, to(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Pe(Re, Re.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && $e() > Rl && (t.flags |= 128, r = !0, to(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = la(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), to(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !Be) return mt(t), null;
        } else 2 * $e() - o.renderingStartTime > Rl && n !== 1073741824 && (t.flags |= 128, r = !0, to(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = $e(), t.sibling = null, n = Re.current, Pe(Re, r ? n & 1 | 2 : n & 1), t) : (mt(t), null);
    case 22:
    case 23:
      return dc(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Wt & 1073741824 && (mt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : mt(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(L(156, t.tag));
}
function Iv(e, t) {
  switch ($u(t), t.tag) {
    case 1:
      return Nt(t.type) && Ji(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Nl(), Le(zt), Le(yt), tc(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return ec(t), null;
    case 13:
      if (Le(Re), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(L(340));
        Ll();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return Le(Re), null;
    case 4:
      return Nl(), null;
    case 10:
      return Yu(t.type._context), null;
    case 22:
    case 23:
      return dc(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var gi = !1, gt = !1, Pv = typeof WeakSet == "function" ? WeakSet : Set, O = null;
function wl(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    We(e, t, r);
  }
  else n.current = null;
}
function tu(e, t, n) {
  try {
    n();
  } catch (r) {
    We(e, t, r);
  }
}
var Kf = !1;
function Fv(e, t) {
  if (As = Qi, e = xp(), Ku(e)) {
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
        var i = 0, s = -1, a = -1, c = 0, u = 0, p = e, d = null;
        t: for (; ; ) {
          for (var f; p !== n || l !== 0 && p.nodeType !== 3 || (s = i + l), p !== o || r !== 0 && p.nodeType !== 3 || (a = i + r), p.nodeType === 3 && (i += p.nodeValue.length), (f = p.firstChild) !== null; )
            d = p, p = f;
          for (; ; ) {
            if (p === e) break t;
            if (d === n && ++c === l && (s = i), d === o && ++u === r && (a = i), (f = p.nextSibling) !== null) break;
            p = d, d = p.parentNode;
          }
          p = f;
        }
        n = s === -1 || a === -1 ? null : { start: s, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Os = { focusedElem: e, selectionRange: n }, Qi = !1, O = t; O !== null; ) if (t = O, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, O = e;
  else for (; O !== null; ) {
    t = O;
    try {
      var y = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (y !== null) {
            var v = y.memoizedProps, x = y.memoizedState, m = t.stateNode, h = m.getSnapshotBeforeUpdate(t.elementType === t.type ? v : fn(t.type, v), x);
            m.__reactInternalSnapshotBeforeUpdate = h;
          }
          break;
        case 3:
          var g = t.stateNode.containerInfo;
          g.nodeType === 1 ? g.textContent = "" : g.nodeType === 9 && g.documentElement && g.removeChild(g.documentElement);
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
      We(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, O = e;
      break;
    }
    O = t.return;
  }
  return y = Kf, Kf = !1, y;
}
function go(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && tu(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Ca(e, t) {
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
function nu(e) {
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
function mh(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, mh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[En], delete t[bo], delete t[Ws], delete t[dv], delete t[pv])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function vh(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Vf(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || vh(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ru(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Yi));
  else if (r !== 4 && (e = e.child, e !== null)) for (ru(e, t, n), e = e.sibling; e !== null; ) ru(e, t, n), e = e.sibling;
}
function lu(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (lu(e, t, n), e = e.sibling; e !== null; ) lu(e, t, n), e = e.sibling;
}
var ut = null, dn = !1;
function tr(e, t, n) {
  for (n = n.child; n !== null; ) gh(e, t, n), n = n.sibling;
}
function gh(e, t, n) {
  if (Mn && typeof Mn.onCommitFiberUnmount == "function") try {
    Mn.onCommitFiberUnmount(ga, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      gt || wl(n, t);
    case 6:
      var r = ut, l = dn;
      ut = null, tr(e, t, n), ut = r, dn = l, ut !== null && (dn ? (e = ut, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ut.removeChild(n.stateNode));
      break;
    case 18:
      ut !== null && (dn ? (e = ut, n = n.stateNode, e.nodeType === 8 ? rs(e.parentNode, n) : e.nodeType === 1 && rs(e, n), Mo(e)) : rs(ut, n.stateNode));
      break;
    case 4:
      r = ut, l = dn, ut = n.stateNode.containerInfo, dn = !0, tr(e, t, n), ut = r, dn = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!gt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && tu(n, t, i), l = l.next;
        } while (l !== r);
      }
      tr(e, t, n);
      break;
    case 1:
      if (!gt && (wl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        We(n, t, s);
      }
      tr(e, t, n);
      break;
    case 21:
      tr(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (gt = (r = gt) || n.memoizedState !== null, tr(e, t, n), gt = r) : tr(e, t, n);
      break;
    default:
      tr(e, t, n);
  }
}
function $f(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Pv()), t.forEach(function(r) {
      var l = Ov.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function cn(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            ut = s.stateNode, dn = !1;
            break e;
          case 3:
            ut = s.stateNode.containerInfo, dn = !0;
            break e;
          case 4:
            ut = s.stateNode.containerInfo, dn = !0;
            break e;
        }
        s = s.return;
      }
      if (ut === null) throw Error(L(160));
      gh(o, i, l), ut = null, dn = !1;
      var a = l.alternate;
      a !== null && (a.return = null), l.return = null;
    } catch (c) {
      We(l, t, c);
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
      if (cn(t, e), wn(e), r & 4) {
        try {
          go(3, e, e.return), Ca(3, e);
        } catch (v) {
          We(e, e.return, v);
        }
        try {
          go(5, e, e.return);
        } catch (v) {
          We(e, e.return, v);
        }
      }
      break;
    case 1:
      cn(t, e), wn(e), r & 512 && n !== null && wl(n, n.return);
      break;
    case 5:
      if (cn(t, e), wn(e), r & 512 && n !== null && wl(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          So(l, "");
        } catch (v) {
          We(e, e.return, v);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, s = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          s === "input" && o.type === "radio" && o.name != null && jd(l, o), Is(s, i);
          var c = Is(s, o);
          for (i = 0; i < a.length; i += 2) {
            var u = a[i], p = a[i + 1];
            u === "style" ? Vd(l, p) : u === "dangerouslySetInnerHTML" ? Ud(l, p) : u === "children" ? So(l, p) : bu(l, u, p, c);
          }
          switch (s) {
            case "input":
              Es(l, o);
              break;
            case "textarea":
              Hd(l, o);
              break;
            case "select":
              var d = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var f = o.value;
              f != null ? El(l, !!o.multiple, f, !1) : d !== !!o.multiple && (o.defaultValue != null ? El(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : El(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[bo] = o;
        } catch (v) {
          We(e, e.return, v);
        }
      }
      break;
    case 6:
      if (cn(t, e), wn(e), r & 4) {
        if (e.stateNode === null) throw Error(L(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (v) {
          We(e, e.return, v);
        }
      }
      break;
    case 3:
      if (cn(t, e), wn(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Mo(t.containerInfo);
      } catch (v) {
        We(e, e.return, v);
      }
      break;
    case 4:
      cn(t, e), wn(e);
      break;
    case 13:
      cn(t, e), wn(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (cc = $e())), r & 4 && $f(e);
      break;
    case 22:
      if (u = n !== null && n.memoizedState !== null, e.mode & 1 ? (gt = (c = gt) || u, cn(t, e), gt = c) : cn(t, e), wn(e), r & 8192) {
        if (c = e.memoizedState !== null, (e.stateNode.isHidden = c) && !u && e.mode & 1) for (O = e, u = e.child; u !== null; ) {
          for (p = O = u; O !== null; ) {
            switch (d = O, f = d.child, d.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                go(4, d, d.return);
                break;
              case 1:
                wl(d, d.return);
                var y = d.stateNode;
                if (typeof y.componentWillUnmount == "function") {
                  r = d, n = d.return;
                  try {
                    t = r, y.props = t.memoizedProps, y.state = t.memoizedState, y.componentWillUnmount();
                  } catch (v) {
                    We(r, n, v);
                  }
                }
                break;
              case 5:
                wl(d, d.return);
                break;
              case 22:
                if (d.memoizedState !== null) {
                  Gf(p);
                  continue;
                }
            }
            f !== null ? (f.return = d, O = f) : Gf(p);
          }
          u = u.sibling;
        }
        e: for (u = null, p = e; ; ) {
          if (p.tag === 5) {
            if (u === null) {
              u = p;
              try {
                l = p.stateNode, c ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = p.stateNode, a = p.memoizedProps.style, i = a != null && a.hasOwnProperty("display") ? a.display : null, s.style.display = Kd("display", i));
              } catch (v) {
                We(e, e.return, v);
              }
            }
          } else if (p.tag === 6) {
            if (u === null) try {
              p.stateNode.nodeValue = c ? "" : p.memoizedProps;
            } catch (v) {
              We(e, e.return, v);
            }
          } else if ((p.tag !== 22 && p.tag !== 23 || p.memoizedState === null || p === e) && p.child !== null) {
            p.child.return = p, p = p.child;
            continue;
          }
          if (p === e) break e;
          for (; p.sibling === null; ) {
            if (p.return === null || p.return === e) break e;
            u === p && (u = null), p = p.return;
          }
          u === p && (u = null), p.sibling.return = p.return, p = p.sibling;
        }
      }
      break;
    case 19:
      cn(t, e), wn(e), r & 4 && $f(e);
      break;
    case 21:
      break;
    default:
      cn(
        t,
        e
      ), wn(e);
  }
}
function wn(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (vh(n)) {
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
          r.flags & 32 && (So(l, ""), r.flags &= -33);
          var o = Vf(e);
          lu(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = Vf(e);
          ru(e, s, i);
          break;
        default:
          throw Error(L(161));
      }
    } catch (a) {
      We(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function bv(e, t, n) {
  O = e, xh(e);
}
function xh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; O !== null; ) {
    var l = O, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || gi;
      if (!i) {
        var s = l.alternate, a = s !== null && s.memoizedState !== null || gt;
        s = gi;
        var c = gt;
        if (gi = i, (gt = a) && !c) for (O = l; O !== null; ) i = O, a = i.child, i.tag === 22 && i.memoizedState !== null ? Xf(l) : a !== null ? (a.return = i, O = a) : Xf(l);
        for (; o !== null; ) O = o, xh(o), o = o.sibling;
        O = l, gi = s, gt = c;
      }
      Qf(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, O = o) : Qf(e);
  }
}
function Qf(e) {
  for (; O !== null; ) {
    var t = O;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            gt || Ca(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !gt) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : fn(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && bf(t, o, r);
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
              bf(t, i, n);
            }
            break;
          case 5:
            var s = t.stateNode;
            if (n === null && t.flags & 4) {
              n = s;
              var a = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a.autoFocus && n.focus();
                  break;
                case "img":
                  a.src && (n.src = a.src);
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
                var u = c.memoizedState;
                if (u !== null) {
                  var p = u.dehydrated;
                  p !== null && Mo(p);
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
        gt || t.flags & 512 && nu(t);
      } catch (d) {
        We(t, t.return, d);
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
function Gf(e) {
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
function Xf(e) {
  for (; O !== null; ) {
    var t = O;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Ca(4, t);
          } catch (a) {
            We(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              We(t, l, a);
            }
          }
          var o = t.return;
          try {
            nu(t);
          } catch (a) {
            We(t, o, a);
          }
          break;
        case 5:
          var i = t.return;
          try {
            nu(t);
          } catch (a) {
            We(t, i, a);
          }
      }
    } catch (a) {
      We(t, t.return, a);
    }
    if (t === e) {
      O = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, O = s;
      break;
    }
    O = t.return;
  }
}
var Dv = Math.ceil, aa = Yn.ReactCurrentDispatcher, sc = Yn.ReactCurrentOwner, ln = Yn.ReactCurrentBatchConfig, we = 0, it = null, Ye = null, ct = 0, Wt = 0, kl = Tr(0), nt = 0, Ro = null, Vr = 0, Ma = 0, uc = 0, yo = null, Ft = null, cc = 0, Rl = 1 / 0, bn = null, sa = !1, ou = null, gr = null, yi = !1, fr = null, ua = 0, xo = 0, iu = null, Li = -1, zi = 0;
function Ct() {
  return we & 6 ? $e() : Li !== -1 ? Li : Li = $e();
}
function yr(e) {
  return e.mode & 1 ? we & 2 && ct !== 0 ? ct & -ct : mv.transition !== null ? (zi === 0 && (zi = rp()), zi) : (e = Ce, e !== 0 || (e = window.event, e = e === void 0 ? 16 : cp(e.type)), e) : 1;
}
function gn(e, t, n, r) {
  if (50 < xo) throw xo = 0, iu = null, Error(L(185));
  Go(e, n, r), (!(we & 2) || e !== it) && (e === it && (!(we & 2) && (Ma |= n), nt === 4 && ur(e, ct)), Bt(e, r), n === 1 && we === 0 && !(t.mode & 1) && (Rl = $e() + 500, Sa && Cr()));
}
function Bt(e, t) {
  var n = e.callbackNode;
  mm(e, t);
  var r = $i(e, e === it ? ct : 0);
  if (r === 0) n !== null && rf(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && rf(n), t === 1) e.tag === 0 ? hv(Yf.bind(null, e)) : Pp(Yf.bind(null, e)), cv(function() {
      !(we & 6) && Cr();
    }), n = null;
    else {
      switch (lp(r)) {
        case 1:
          n = Bu;
          break;
        case 4:
          n = tp;
          break;
        case 16:
          n = Vi;
          break;
        case 536870912:
          n = np;
          break;
        default:
          n = Vi;
      }
      n = _h(n, wh.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function wh(e, t) {
  if (Li = -1, zi = 0, we & 6) throw Error(L(327));
  var n = e.callbackNode;
  if (Il() && e.callbackNode !== n) return null;
  var r = $i(e, e === it ? ct : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = ca(e, r);
  else {
    t = r;
    var l = we;
    we |= 2;
    var o = Sh();
    (it !== e || ct !== t) && (bn = null, Rl = $e() + 500, Ar(e, t));
    do
      try {
        Nv();
        break;
      } catch (s) {
        kh(e, s);
      }
    while (!0);
    Xu(), aa.current = o, we = l, Ye !== null ? t = 0 : (it = null, ct = 0, t = nt);
  }
  if (t !== 0) {
    if (t === 2 && (l = Ls(e), l !== 0 && (r = l, t = au(e, l))), t === 1) throw n = Ro, Ar(e, 0), ur(e, r), Bt(e, $e()), n;
    if (t === 6) ur(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Lv(l) && (t = ca(e, r), t === 2 && (o = Ls(e), o !== 0 && (r = o, t = au(e, o))), t === 1)) throw n = Ro, Ar(e, 0), ur(e, r), Bt(e, $e()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(L(345));
        case 2:
          br(e, Ft, bn);
          break;
        case 3:
          if (ur(e, r), (r & 130023424) === r && (t = cc + 500 - $e(), 10 < t)) {
            if ($i(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              Ct(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Hs(br.bind(null, e, Ft, bn), t);
            break;
          }
          br(e, Ft, bn);
          break;
        case 4:
          if (ur(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - vn(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = $e() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Dv(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Hs(br.bind(null, e, Ft, bn), r);
            break;
          }
          br(e, Ft, bn);
          break;
        case 5:
          br(e, Ft, bn);
          break;
        default:
          throw Error(L(329));
      }
    }
  }
  return Bt(e, $e()), e.callbackNode === n ? wh.bind(null, e) : null;
}
function au(e, t) {
  var n = yo;
  return e.current.memoizedState.isDehydrated && (Ar(e, t).flags |= 256), e = ca(e, t), e !== 2 && (t = Ft, Ft = n, t !== null && su(t)), e;
}
function su(e) {
  Ft === null ? Ft = e : Ft.push.apply(Ft, e);
}
function Lv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!yn(o(), l)) return !1;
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
function ur(e, t) {
  for (t &= ~uc, t &= ~Ma, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - vn(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Yf(e) {
  if (we & 6) throw Error(L(327));
  Il();
  var t = $i(e, 0);
  if (!(t & 1)) return Bt(e, $e()), null;
  var n = ca(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ls(e);
    r !== 0 && (t = r, n = au(e, r));
  }
  if (n === 1) throw n = Ro, Ar(e, 0), ur(e, t), Bt(e, $e()), n;
  if (n === 6) throw Error(L(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, br(e, Ft, bn), Bt(e, $e()), null;
}
function fc(e, t) {
  var n = we;
  we |= 1;
  try {
    return e(t);
  } finally {
    we = n, we === 0 && (Rl = $e() + 500, Sa && Cr());
  }
}
function $r(e) {
  fr !== null && fr.tag === 0 && !(we & 6) && Il();
  var t = we;
  we |= 1;
  var n = ln.transition, r = Ce;
  try {
    if (ln.transition = null, Ce = 1, e) return e();
  } finally {
    Ce = r, ln.transition = n, we = t, !(we & 6) && Cr();
  }
}
function dc() {
  Wt = kl.current, Le(kl);
}
function Ar(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, uv(n)), Ye !== null) for (n = Ye.return; n !== null; ) {
    var r = n;
    switch ($u(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Ji();
        break;
      case 3:
        Nl(), Le(zt), Le(yt), tc();
        break;
      case 5:
        ec(r);
        break;
      case 4:
        Nl();
        break;
      case 13:
        Le(Re);
        break;
      case 19:
        Le(Re);
        break;
      case 10:
        Yu(r.type._context);
        break;
      case 22:
      case 23:
        dc();
    }
    n = n.return;
  }
  if (it = e, Ye = e = xr(e.current, null), ct = Wt = t, nt = 0, Ro = null, uc = Ma = Vr = 0, Ft = yo = null, Br !== null) {
    for (t = 0; t < Br.length; t++) if (n = Br[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    Br = null;
  }
  return e;
}
function kh(e, t) {
  do {
    var n = Ye;
    try {
      if (Xu(), Fi.current = ia, oa) {
        for (var r = Ae.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        oa = !1;
      }
      if (Kr = 0, ot = et = Ae = null, vo = !1, zo = 0, sc.current = null, n === null || n.return === null) {
        nt = 1, Ro = t, Ye = null;
        break;
      }
      e: {
        var o = e, i = n.return, s = n, a = t;
        if (t = ct, s.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var c = a, u = s, p = u.tag;
          if (!(u.mode & 1) && (p === 0 || p === 11 || p === 15)) {
            var d = u.alternate;
            d ? (u.updateQueue = d.updateQueue, u.memoizedState = d.memoizedState, u.lanes = d.lanes) : (u.updateQueue = null, u.memoizedState = null);
          }
          var f = Rf(i);
          if (f !== null) {
            f.flags &= -257, Af(f, i, s, o, t), f.mode & 1 && Bf(o, c, t), t = f, a = c;
            var y = t.updateQueue;
            if (y === null) {
              var v = /* @__PURE__ */ new Set();
              v.add(a), t.updateQueue = v;
            } else y.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              Bf(o, c, t), pc();
              break e;
            }
            a = Error(L(426));
          }
        } else if (Be && s.mode & 1) {
          var x = Rf(i);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), Af(x, i, s, o, t), Qu(Bl(a, s));
            break e;
          }
        }
        o = a = Bl(a, s), nt !== 4 && (nt = 2), yo === null ? yo = [o] : yo.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var m = lh(o, a, t);
              Ff(o, m);
              break e;
            case 1:
              s = a;
              var h = o.type, g = o.stateNode;
              if (!(o.flags & 128) && (typeof h.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (gr === null || !gr.has(g)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var w = oh(o, s, t);
                Ff(o, w);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Th(n);
    } catch (_) {
      t = _, Ye === n && n !== null && (Ye = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Sh() {
  var e = aa.current;
  return aa.current = ia, e === null ? ia : e;
}
function pc() {
  (nt === 0 || nt === 3 || nt === 2) && (nt = 4), it === null || !(Vr & 268435455) && !(Ma & 268435455) || ur(it, ct);
}
function ca(e, t) {
  var n = we;
  we |= 2;
  var r = Sh();
  (it !== e || ct !== t) && (bn = null, Ar(e, t));
  do
    try {
      zv();
      break;
    } catch (l) {
      kh(e, l);
    }
  while (!0);
  if (Xu(), we = n, aa.current = r, Ye !== null) throw Error(L(261));
  return it = null, ct = 0, nt;
}
function zv() {
  for (; Ye !== null; ) Eh(Ye);
}
function Nv() {
  for (; Ye !== null && !im(); ) Eh(Ye);
}
function Eh(e) {
  var t = Mh(e.alternate, e, Wt);
  e.memoizedProps = e.pendingProps, t === null ? Th(e) : Ye = t, sc.current = null;
}
function Th(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Iv(n, t), n !== null) {
        n.flags &= 32767, Ye = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        nt = 6, Ye = null;
        return;
      }
    } else if (n = _v(n, t, Wt), n !== null) {
      Ye = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      Ye = t;
      return;
    }
    Ye = t = e;
  } while (t !== null);
  nt === 0 && (nt = 5);
}
function br(e, t, n) {
  var r = Ce, l = ln.transition;
  try {
    ln.transition = null, Ce = 1, Bv(e, t, n, r);
  } finally {
    ln.transition = l, Ce = r;
  }
  return null;
}
function Bv(e, t, n, r) {
  do
    Il();
  while (fr !== null);
  if (we & 6) throw Error(L(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(L(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (vm(e, o), e === it && (Ye = it = null, ct = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || yi || (yi = !0, _h(Vi, function() {
    return Il(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = ln.transition, ln.transition = null;
    var i = Ce;
    Ce = 1;
    var s = we;
    we |= 4, sc.current = null, Fv(e, n), yh(n, e), nv(Os), Qi = !!As, Os = As = null, e.current = n, bv(n), am(), we = s, Ce = i, ln.transition = o;
  } else e.current = n;
  if (yi && (yi = !1, fr = e, ua = l), o = e.pendingLanes, o === 0 && (gr = null), cm(n.stateNode), Bt(e, $e()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (sa) throw sa = !1, e = ou, ou = null, e;
  return ua & 1 && e.tag !== 0 && Il(), o = e.pendingLanes, o & 1 ? e === iu ? xo++ : (xo = 0, iu = e) : xo = 0, Cr(), null;
}
function Il() {
  if (fr !== null) {
    var e = lp(ua), t = ln.transition, n = Ce;
    try {
      if (ln.transition = null, Ce = 16 > e ? 16 : e, fr === null) var r = !1;
      else {
        if (e = fr, fr = null, ua = 0, we & 6) throw Error(L(331));
        var l = we;
        for (we |= 4, O = e.current; O !== null; ) {
          var o = O, i = o.child;
          if (O.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var a = 0; a < s.length; a++) {
                var c = s[a];
                for (O = c; O !== null; ) {
                  var u = O;
                  switch (u.tag) {
                    case 0:
                    case 11:
                    case 15:
                      go(8, u, o);
                  }
                  var p = u.child;
                  if (p !== null) p.return = u, O = p;
                  else for (; O !== null; ) {
                    u = O;
                    var d = u.sibling, f = u.return;
                    if (mh(u), u === c) {
                      O = null;
                      break;
                    }
                    if (d !== null) {
                      d.return = f, O = d;
                      break;
                    }
                    O = f;
                  }
                }
              }
              var y = o.alternate;
              if (y !== null) {
                var v = y.child;
                if (v !== null) {
                  y.child = null;
                  do {
                    var x = v.sibling;
                    v.sibling = null, v = x;
                  } while (v !== null);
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
                go(9, o, o.return);
            }
            var m = o.sibling;
            if (m !== null) {
              m.return = o.return, O = m;
              break e;
            }
            O = o.return;
          }
        }
        var h = e.current;
        for (O = h; O !== null; ) {
          i = O;
          var g = i.child;
          if (i.subtreeFlags & 2064 && g !== null) g.return = i, O = g;
          else e: for (i = h; O !== null; ) {
            if (s = O, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Ca(9, s);
              }
            } catch (_) {
              We(s, s.return, _);
            }
            if (s === i) {
              O = null;
              break e;
            }
            var w = s.sibling;
            if (w !== null) {
              w.return = s.return, O = w;
              break e;
            }
            O = s.return;
          }
        }
        if (we = l, Cr(), Mn && typeof Mn.onPostCommitFiberRoot == "function") try {
          Mn.onPostCommitFiberRoot(ga, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      Ce = n, ln.transition = t;
    }
  }
  return !1;
}
function Jf(e, t, n) {
  t = Bl(n, t), t = lh(e, t, 1), e = vr(e, t, 1), t = Ct(), e !== null && (Go(e, 1, t), Bt(e, t));
}
function We(e, t, n) {
  if (e.tag === 3) Jf(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Jf(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (gr === null || !gr.has(r))) {
        e = Bl(n, e), e = oh(t, e, 1), t = vr(t, e, 1), e = Ct(), t !== null && (Go(t, 1, e), Bt(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Rv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Ct(), e.pingedLanes |= e.suspendedLanes & n, it === e && (ct & n) === n && (nt === 4 || nt === 3 && (ct & 130023424) === ct && 500 > $e() - cc ? Ar(e, 0) : uc |= n), Bt(e, t);
}
function Ch(e, t) {
  t === 0 && (e.mode & 1 ? (t = si, si <<= 1, !(si & 130023424) && (si = 4194304)) : t = 1);
  var n = Ct();
  e = Qn(e, t), e !== null && (Go(e, t, n), Bt(e, n));
}
function Av(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Ch(e, n);
}
function Ov(e, t) {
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
  r !== null && r.delete(t), Ch(e, n);
}
var Mh;
Mh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Dt = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Dt = !1, Mv(e, t, n);
    Dt = !!(e.flags & 131072);
  }
  else Dt = !1, Be && t.flags & 1048576 && Fp(t, ea, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Di(e, t), e = t.pendingProps;
      var l = Dl(t, yt.current);
      _l(t, n), l = rc(null, t, r, e, l, n);
      var o = lc();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Nt(r) ? (o = !0, Zi(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Zu(t), l.updater = Ta, t.stateNode = l, l._reactInternals = t, Gs(t, r, e, n), t = Js(null, t, r, !0, o, n)) : (t.tag = 0, Be && o && Vu(t), Tt(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Di(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Hv(r), e = fn(r, e), l) {
          case 0:
            t = Ys(null, t, r, e, n);
            break e;
          case 1:
            t = Hf(null, t, r, e, n);
            break e;
          case 11:
            t = Of(null, t, r, e, n);
            break e;
          case 14:
            t = jf(null, t, r, fn(r.type, e), n);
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
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : fn(r, l), Ys(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : fn(r, l), Hf(e, t, r, l, n);
    case 3:
      e: {
        if (uh(t), e === null) throw Error(L(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, Bp(e, t), ra(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Bl(Error(L(423)), t), t = Wf(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Bl(Error(L(424)), t), t = Wf(e, t, r, n, l);
          break e;
        } else for (Gt = mr(t.stateNode.containerInfo.firstChild), Xt = t, Be = !0, pn = null, n = zp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Ll(), r === l) {
            t = Gn(e, t, n);
            break e;
          }
          Tt(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Rp(t), e === null && Vs(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, js(r, l) ? i = null : o !== null && js(r, o) && (t.flags |= 32), sh(e, t), Tt(e, t, i, n), t.child;
    case 6:
      return e === null && Vs(t), null;
    case 13:
      return ch(e, t, n);
    case 4:
      return qu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = zl(t, null, r, n) : Tt(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : fn(r, l), Of(e, t, r, l, n);
    case 7:
      return Tt(e, t, t.pendingProps, n), t.child;
    case 8:
      return Tt(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Tt(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, Pe(ta, r._currentValue), r._currentValue = i, o !== null) if (yn(o.value, i)) {
          if (o.children === l.children && !zt.current) {
            t = Gn(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var s = o.dependencies;
          if (s !== null) {
            i = o.child;
            for (var a = s.firstContext; a !== null; ) {
              if (a.context === r) {
                if (o.tag === 1) {
                  a = On(-1, n & -n), a.tag = 2;
                  var c = o.updateQueue;
                  if (c !== null) {
                    c = c.shared;
                    var u = c.pending;
                    u === null ? a.next = a : (a.next = u.next, u.next = a), c.pending = a;
                  }
                }
                o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), $s(
                  o.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              a = a.next;
            }
          } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (i = o.return, i === null) throw Error(L(341));
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), $s(i, n, t), i = o.sibling;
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
        Tt(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, _l(t, n), l = on(l), r = r(l), t.flags |= 1, Tt(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = fn(r, t.pendingProps), l = fn(r.type, l), jf(e, t, r, l, n);
    case 15:
      return ih(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : fn(r, l), Di(e, t), t.tag = 1, Nt(r) ? (e = !0, Zi(t)) : e = !1, _l(t, n), rh(t, r, l), Gs(t, r, l, n), Js(null, t, r, !0, e, n);
    case 19:
      return fh(e, t, n);
    case 22:
      return ah(e, t, n);
  }
  throw Error(L(156, t.tag));
};
function _h(e, t) {
  return ep(e, t);
}
function jv(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function rn(e, t, n, r) {
  return new jv(e, t, n, r);
}
function hc(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Hv(e) {
  if (typeof e == "function") return hc(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Lu) return 11;
    if (e === zu) return 14;
  }
  return 2;
}
function xr(e, t) {
  var n = e.alternate;
  return n === null ? (n = rn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Ni(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") hc(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case fl:
      return Or(n.children, l, o, t);
    case Du:
      i = 8, l |= 8;
      break;
    case ys:
      return e = rn(12, n, t, l | 2), e.elementType = ys, e.lanes = o, e;
    case xs:
      return e = rn(13, n, t, l), e.elementType = xs, e.lanes = o, e;
    case ws:
      return e = rn(19, n, t, l), e.elementType = ws, e.lanes = o, e;
    case Rd:
      return _a(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Nd:
          i = 10;
          break e;
        case Bd:
          i = 9;
          break e;
        case Lu:
          i = 11;
          break e;
        case zu:
          i = 14;
          break e;
        case or:
          i = 16, r = null;
          break e;
      }
      throw Error(L(130, e == null ? e : typeof e, ""));
  }
  return t = rn(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function Or(e, t, n, r) {
  return e = rn(7, e, r, t), e.lanes = n, e;
}
function _a(e, t, n, r) {
  return e = rn(22, e, r, t), e.elementType = Rd, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function fs(e, t, n) {
  return e = rn(6, e, null, t), e.lanes = n, e;
}
function ds(e, t, n) {
  return t = rn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Wv(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = $a(0), this.expirationTimes = $a(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $a(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function mc(e, t, n, r, l, o, i, s, a) {
  return e = new Wv(e, t, n, s, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = rn(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Zu(o), e;
}
function Uv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: cl, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Ih(e) {
  if (!e) return kr;
  e = e._reactInternals;
  e: {
    if (Jr(e) !== e || e.tag !== 1) throw Error(L(170));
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
    throw Error(L(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Nt(n)) return Ip(e, n, t);
  }
  return t;
}
function Ph(e, t, n, r, l, o, i, s, a) {
  return e = mc(n, r, !0, e, l, o, i, s, a), e.context = Ih(null), n = e.current, r = Ct(), l = yr(n), o = On(r, l), o.callback = t ?? null, vr(n, o, l), e.current.lanes = l, Go(e, l, r), Bt(e, r), e;
}
function Ia(e, t, n, r) {
  var l = t.current, o = Ct(), i = yr(l);
  return n = Ih(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = vr(l, t, i), e !== null && (gn(e, l, i, o), Pi(e, l, i)), i;
}
function fa(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Zf(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function vc(e, t) {
  Zf(e, t), (e = e.alternate) && Zf(e, t);
}
function Kv() {
  return null;
}
var Fh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function gc(e) {
  this._internalRoot = e;
}
Pa.prototype.render = gc.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(L(409));
  Ia(e, t, null, null);
};
Pa.prototype.unmount = gc.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    $r(function() {
      Ia(null, e, null, null);
    }), t[$n] = null;
  }
};
function Pa(e) {
  this._internalRoot = e;
}
Pa.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = ap();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < sr.length && t !== 0 && t < sr[n].priority; n++) ;
    sr.splice(n, 0, e), n === 0 && up(e);
  }
};
function yc(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Fa(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function qf() {
}
function Vv(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var c = fa(i);
        o.call(c);
      };
    }
    var i = Ph(t, r, e, 0, null, !1, !1, "", qf);
    return e._reactRootContainer = i, e[$n] = i.current, Po(e.nodeType === 8 ? e.parentNode : e), $r(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var c = fa(a);
      s.call(c);
    };
  }
  var a = mc(e, 0, !1, null, null, !1, !1, "", qf);
  return e._reactRootContainer = a, e[$n] = a.current, Po(e.nodeType === 8 ? e.parentNode : e), $r(function() {
    Ia(t, a, n, r);
  }), a;
}
function ba(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var s = l;
      l = function() {
        var a = fa(i);
        s.call(a);
      };
    }
    Ia(t, i, e, l);
  } else i = Vv(n, t, e, l, r);
  return fa(i);
}
op = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = so(t.pendingLanes);
        n !== 0 && (Ru(t, n | 1), Bt(t, $e()), !(we & 6) && (Rl = $e() + 500, Cr()));
      }
      break;
    case 13:
      $r(function() {
        var r = Qn(e, 1);
        if (r !== null) {
          var l = Ct();
          gn(r, e, 1, l);
        }
      }), vc(e, 1);
  }
};
Au = function(e) {
  if (e.tag === 13) {
    var t = Qn(e, 134217728);
    if (t !== null) {
      var n = Ct();
      gn(t, e, 134217728, n);
    }
    vc(e, 134217728);
  }
};
ip = function(e) {
  if (e.tag === 13) {
    var t = yr(e), n = Qn(e, t);
    if (n !== null) {
      var r = Ct();
      gn(n, e, t, r);
    }
    vc(e, t);
  }
};
ap = function() {
  return Ce;
};
sp = function(e, t) {
  var n = Ce;
  try {
    return Ce = e, t();
  } finally {
    Ce = n;
  }
};
Fs = function(e, t, n) {
  switch (t) {
    case "input":
      if (Es(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = ka(r);
            if (!l) throw Error(L(90));
            Od(r), Es(r, l);
          }
        }
      }
      break;
    case "textarea":
      Hd(e, n);
      break;
    case "select":
      t = n.value, t != null && El(e, !!n.multiple, t, !1);
  }
};
Gd = fc;
Xd = $r;
var $v = { usingClientEntryPoint: !1, Events: [Yo, ml, ka, $d, Qd, fc] }, no = { findFiberByHostInstance: Nr, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Qv = { bundleType: no.bundleType, version: no.version, rendererPackageName: no.rendererPackageName, rendererConfig: no.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Yn.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Zd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: no.findFiberByHostInstance || Kv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var xi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!xi.isDisabled && xi.supportsFiber) try {
    ga = xi.inject(Qv), Mn = xi;
  } catch {
  }
}
Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $v;
Jt.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!yc(t)) throw Error(L(200));
  return Uv(e, t, null, n);
};
Jt.createRoot = function(e, t) {
  if (!yc(e)) throw Error(L(299));
  var n = !1, r = "", l = Fh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = mc(e, 1, !1, null, null, n, !1, r, l), e[$n] = t.current, Po(e.nodeType === 8 ? e.parentNode : e), new gc(t);
};
Jt.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(L(188)) : (e = Object.keys(e).join(","), Error(L(268, e)));
  return e = Zd(t), e = e === null ? null : e.stateNode, e;
};
Jt.flushSync = function(e) {
  return $r(e);
};
Jt.hydrate = function(e, t, n) {
  if (!Fa(t)) throw Error(L(200));
  return ba(null, e, t, !0, n);
};
Jt.hydrateRoot = function(e, t, n) {
  if (!yc(e)) throw Error(L(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = Fh;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Ph(t, null, e, 1, n ?? null, l, !1, o, i), e[$n] = t.current, Po(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new Pa(t);
};
Jt.render = function(e, t, n) {
  if (!Fa(t)) throw Error(L(200));
  return ba(null, e, t, !1, n);
};
Jt.unmountComponentAtNode = function(e) {
  if (!Fa(e)) throw Error(L(40));
  return e._reactRootContainer ? ($r(function() {
    ba(null, null, e, !1, function() {
      e._reactRootContainer = null, e[$n] = null;
    });
  }), !0) : !1;
};
Jt.unstable_batchedUpdates = fc;
Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Fa(n)) throw Error(L(200));
  if (e == null || e._reactInternals === void 0) throw Error(L(38));
  return ba(e, t, n, !1, r);
};
Jt.version = "18.3.1-next-f1338f8080-20240426";
function bh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bh);
    } catch (e) {
      console.error(e);
    }
}
bh(), bd.exports = Jt;
var Gv = bd.exports, Dh, ed = Gv;
Dh = ed.createRoot, ed.hydrateRoot;
var Da = "https://qt.gtimg.cn/q=", ps = "https://ifzq.gtimg.cn/appstock/app/minute/query?code=", Xv = "https://web.ifzq.gtimg.cn/appstock/app/day/query?code=", Yv = "b2884a393a59ad64002292a3e90d46a5", uu = {}, ue = {}, jr = localStorage.getItem("show5dVolume") !== "false", xc = "priceAlerts";
function Zr() {
  try {
    var e = JSON.parse(localStorage.getItem(xc) || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function wc(e) {
  if (localStorage.setItem(xc, JSON.stringify(e)), !Object.keys(e).length) {
    var t = document.getElementById("alertBanner");
    t && (t.style.display = "none");
  }
  Hc();
}
function Jv() {
  var e = {
    exported_at: (/* @__PURE__ */ new Date()).toISOString(),
    list: Zn(),
    groups: Hn,
    pins: JSON.parse(localStorage.getItem("pinnedStocks") || "[]"),
    alerts: Zr()
  }, t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), n = document.createElement("a");
  n.href = URL.createObjectURL(t), n.download = "watchlist_backup_" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".json", n.click(), setTimeout(function() {
    URL.revokeObjectURL(n.href);
  }, 1e3);
  var r = document.getElementById("backupStatus");
  r && (r.textContent = "已导出 " + e.list.length + " 只自选股", r.style.color = "#12b76a");
}
function Zv(e) {
  var t = e.files && e.files[0];
  if (t) {
    var n = new FileReader();
    n.onload = function() {
      var r = document.getElementById("backupStatus");
      try {
        var l = JSON.parse(n.result);
        if (!Array.isArray(l.list) || !l.list.length) throw new Error("文件中无自选股");
        Ao = l.list.slice(), Array.isArray(l.groups) && (Hn = l.groups), Array.isArray(l.pins) && localStorage.setItem("pinnedStocks", JSON.stringify(l.pins)), l.alerts && typeof l.alerts == "object" && localStorage.setItem(xc, JSON.stringify(l.alerts)), ze = null, localStorage.removeItem("wlCurrentGroup");
        var o = tl(["watchlistSet"]);
        o && Promise.resolve(o.call(Sr.api, {
          symbols: Ao.map(function(i) {
            return { symbol: i };
          }),
          groups: Hn.map(function(i, s) {
            return { id: Vl(i.name) || "imp" + s, name: i.name };
          })
        })).then(function() {
          return nl();
        }), jc(), r && (r.textContent = "已导入 " + l.list.length + " 只自选股" + (o ? "" : "(宿主未开放写入, 仅本次会话生效)"), r.style.color = "#12b76a");
      } catch (i) {
        r && (r.textContent = "导入失败: " + (i.message || i), r.style.color = "#f04438");
      }
      e.value = "";
    }, n.readAsText(t);
  }
}
function La() {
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
function kc() {
  var e = document.getElementById("tradeStatus");
  if (e) {
    var t = xt();
    e.innerHTML = '<span style="width:7px;height:7px;border-radius:999px;background:' + (t ? "#22c55e" : "#8b93a3") + ';display:inline-block"></span><span style="color:' + (t ? "var(--text)" : "var(--muted)") + '">' + (t ? "实时中" : "已收盘") + "</span>";
  }
}
function xt(e) {
  var t = /* @__PURE__ */ new Date(), n = t.getDay();
  if (n === 0 || n === 6) return !1;
  var r = t.getHours() * 60 + t.getMinutes();
  if (/\.US$/.test(e || "")) {
    var l = t.getFullYear(), o = new Date(l, 2, 1), i = new Date(l, 10, 1), s = new Date(l, 2, 1 + (7 - o.getDay()) % 7 + 7), a = new Date(l, 10, 1 + (7 - i.getDay()) % 7);
    return t >= s && t < a ? r >= 1290 || r <= 240 : r >= 1350 || r <= 300;
  }
  if (e === "N225")
    return r >= 480 && r <= 630 || r >= 690 && r <= 870;
  if (e === "KS11")
    return r >= 480 && r <= 870;
  var c = e ? e.indexOf(".HK") >= 0 || e.toLowerCase().startsWith("hk") : !1;
  return c ? r >= 540 && r <= 720 || r >= 780 && r <= 970 : e ? r >= 555 && r <= 690 || r >= 780 && r <= 905 : r >= 480 && r <= 975;
}
var qv = ["000001.SH", "000680.SH", "000688.SH", "000300.SH", "000016.SH", "399001.SZ", "399006.SZ", "N225", "KS11"];
function qr(e) {
  return e ? qv.indexOf(e) >= 0 || e === "N225" || e === "KS11" || e.startsWith("gz") || e.startsWith("399") && e.indexOf(".SZ") >= 0 : !1;
}
function Mr(e) {
  return e ? e.indexOf(".HK") >= 0 || e === "N225" || e === "KS11" || /\.US$/.test(e) || qr(e) : !0;
}
function Sc(e) {
  if (!e) return !1;
  var t = String(e).match(/^(\d{6})\.(SH|SZ)$/);
  return t ? /^(51|56|58)/.test(t[1]) || t[2] === "SZ" && /^1[56]/.test(t[1]) : !1;
}
function za(e) {
  return e == null || isNaN(e) || e <= 0 ? "-" : e >= 1e8 ? (e / 1e8).toFixed(2) + "亿" : e >= 1e4 ? (e / 1e4).toFixed(1) + "万" : e.toFixed(0) + "元";
}
function Qr(e, t) {
  try {
    sessionStorage.setItem(e, JSON.stringify({ ts: Date.now(), data: t }));
  } catch {
  }
}
function Na(e) {
  try {
    var t = sessionStorage.getItem(e);
    if (!t) return null;
    var n = JSON.parse(t);
    return n ? n.data : null;
  } catch {
    return null;
  }
}
var wo = [
  { id: "sh000001", code: "000001.SH", name: "上证指数", shortName: "上证指数", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sh000680", code: "000680.SH", name: "科创综指", shortName: "科创综指", altId: "sh000688", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "sz399006", code: "399006.SZ", name: "创业板指", shortName: "创指", price: 0, change_pct: 0, last_close: 0, type: "cn" },
  { id: "gzN225", code: "N225", name: "日经225", shortName: "日经225", emSecid: "100.N225", price: 0, change_pct: 0, last_close: 0, type: "global" },
  { id: "gzKS11", code: "KS11", name: "韩国首尔综合", shortName: "韩国综合", altId: "gzKOSPI", emSecid: "100.KS11", price: 0, change_pct: 0, last_close: 0, type: "global" }
];
function jn(e, t, n) {
  try {
    var r = n && n.closest && n.closest("#wl-root") || document.getElementById("wl-root") || De, l = r ? getComputedStyle(r).getPropertyValue(e).trim() : "";
    return l || t;
  } catch {
    return t;
  }
}
function In(e) {
  try {
    var t = e && e.closest ? e.closest("#wl-root") || e : null, n = t ? getComputedStyle(t).getPropertyValue("--card").trim() : "";
    return n || "#1a2029";
  } catch {
    return "#1a2029";
  }
}
function Jn(e) {
  var t = e.getBoundingClientRect(), n = window.devicePixelRatio || 1, r = t && t.width > 0 ? t.width : e.getAttribute("width") ? +e.getAttribute("width") : 860, l = t && t.height > 0 ? t.height : e.getAttribute("height") ? +e.getAttribute("height") : 450;
  e.width = Math.round(r * n), e.height = Math.round(l * n);
  var o = e.getContext("2d");
  return o.resetTransform && o.resetTransform(), o.scale(n, n), { ctx: o, w: r, h: l, dpr: n };
}
var eg = ["600519.SH", "601318.SH", "600036.SH", "00700.HK", "000001.SZ", "000858.SZ", "300750.SZ", "09988.HK"], Ao = eg.slice(), Wl = "当前宿主未开放自选写入接口, 请在面板「自选」页操作";
function Zn() {
  return Ao;
}
function tg(e) {
  Ao = e.slice();
}
function Pl(e) {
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
function Ec(e, t) {
  var n = String(e || "").replace(/\D/g, "");
  return t = t || ".68em", /^30[012]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">创</span>' : /^68[89]\d{3}$/.test(n) ? '<span style="font-size:' + t + ';color:#f5b83d;vertical-align:super">科</span>' : "";
}
function Ul(e, t) {
  var n = String(e).split("."), r = n[0], l = n[1] || "";
  return l === "HK" || e.toLowerCase().startsWith("hk") ? t ? "r_hk" + r : "hk" + r : l === "US" ? "us" + r : l === "BJ" ? "bj" + r : l === "SH" ? "sh" + r : l === "SZ" ? "sz" + r : e;
}
function Zo(e) {
  for (var t = [], n = /v_(\w+)="([^"]*)"/g, r; (r = n.exec(e)) !== null; ) {
    var l = r[1], o = r[2].split("~");
    if (!(o.length < 35 || !o[1])) {
      var i = o[2] || "";
      if (i) {
        var s = l.startsWith("us"), a = l.startsWith("hk") || l.startsWith("r_hk") || !s && i.length === 5, c = s ? i.split(".")[0] + ".US" : i + (a ? ".HK" : l.startsWith("sh") ? ".SH" : l.startsWith("bj") ? ".BJ" : ".SZ");
        s && (uu[c] = i);
        var u = +o[3] || 0, p = +o[4] || 0, d = u > 0 && p > 0 ? +(u - p).toFixed(3) : +o[31] || 0, f = u > 0 && p > 0 ? +((u - p) / p * 100).toFixed(2) : +o[32] || 0, y = parseFloat(o[45]) || 0, v = parseFloat(o[44]) || 0;
        y === 0 && (y = v);
        var x = +o[37] || 0, m = a || s ? x / 1e4 : x, h = +o[38] || 0, g = v || y;
        h === 0 && m > 0 && g > 0 && (h = +(m / (g * 100)).toFixed(2)), t.push({
          _fc: c,
          symbol: i,
          name: o[1],
          price: u,
          last_close: p,
          open: +o[5] || 0,
          change_amt: d,
          change_pct: f,
          high: +o[33] || 0,
          low: +o[34] || 0,
          volume: +o[36] || 0,
          amount_wan: m,
          turnover_pct: h,
          pe_ttm: +o[39] || 0,
          amplitude_pct: +o[43] || 0,
          mcap_yi: y,
          float_mcap_yi: v,
          float_ratio: y > 0 ? +(v / y * 100).toFixed(2) : 0,
          pb: s ? +o[41] || 0 : +o[46] || 0,
          vol_ratio: a || s ? null : +o[49] || 0,
          pe_static: +o[52] || 0,
          pe_dynamic: +o[53] || 0,
          ytd_change: a || s ? null : +o[62] || 0,
          change_5d: a || s ? null : +o[63] || 0,
          change_20d: a || s ? null : +o[70] || 0,
          change_60d: a || s ? null : +o[71] || 0,
          change_120d: a || s ? null : 0,
          dividend_yield: s ? +o[47] || 0 : +o[64] || 0,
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
function Lh(e) {
  for (var t = [], n = 0; n < e.length; n += 50)
    t.push(e.slice(n, n + 50).map(function(r) {
      return Ul(r, !0);
    }).join(","));
  return Promise.all(t.map(function(r) {
    return fetch(Da + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(l) {
      return l.arrayBuffer();
    }).then(function(l) {
      try {
        return new TextDecoder("gbk").decode(l);
      } catch {
        return new TextDecoder("utf-8").decode(l);
      }
    }).then(Zo);
  })).then(function(r) {
    return [].concat.apply([], r);
  });
}
function zh() {
  var e = "sh000001,sh000680,sh000688,sz399006,gzN225,gzKS11,gzKOSPI";
  return fetch(Da + e + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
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
    wo.forEach(function(o) {
      if (o.type === "cn") {
        var i = n[o.id] || (o.altId ? n[o.altId] : "");
        if (i) {
          var s = i.split("~");
          if (s.length >= 33) {
            var a = +s[3] || 0, c = +s[4] || 0;
            o.price = a, o.last_close = c, o.change_pct = a > 0 && c > 0 ? +((a - c) / c * 100).toFixed(2) : +s[32] || 0;
          }
        }
      } else if (o.id === "gzN225") {
        var i = n.gzN225;
        if (i) {
          var s = i.split("~");
          if (s.length >= 6) {
            o.price = +s[3] || 0, o.change_pct = +s[5] || 0;
            var u = +s[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - u).toFixed(2) : 0;
          }
        }
      } else if (o.id === "gzKS11") {
        var i = n.gzKS11 || n.gzKOSPI;
        if (i) {
          var s = i.split("~");
          if (s.length >= 6) {
            o.price = +s[3] || 0, o.change_pct = +s[5] || 0;
            var u = +s[4] || 0;
            o.last_close = o.price > 0 ? +(o.price - u).toFixed(2) : 0;
          }
        }
      }
    }), cu();
  }).catch(function() {
    cu();
  });
}
function cu() {
  var e = document.getElementById("indexBubbles");
  if (e) {
    var t = "";
    wo.forEach(function(n) {
      var r = n.change_pct > 0 ? "up" : n.change_pct < 0 ? "down" : "flat", l = n.change_pct > 0 ? "+" : "", o = n.code === "000001.SH" && n.price ? n.price.toFixed(2) : "", i = n.change_pct != null && !isNaN(n.change_pct) ? l + n.change_pct.toFixed(2) + "%" : "--%";
      t += '<div class="index-bubble ' + r + `" onclick="openIndexModal('` + n.code + `')" title="` + n.name + ' · 点击涨跌幅查看分时图"><span class="ib-name" title="' + n.name + ` · 点击查看日K图" onclick="event.stopPropagation(); openKlineModal('` + n.code + "', '" + n.name + `')" style="cursor:pointer">` + n.shortName + '</span><span class="ib-val">' + o + '</span><span class="ib-pct" title="' + n.name + ' · 点击查看分时图">' + i + "</span></div>";
    }), e.innerHTML = t;
  }
}
function ng(e) {
  for (var t = null, n = 0; n < wo.length; n++)
    if (wo[n].code === e) {
      t = wo[n];
      break;
    }
  t && Ba(t.code, t.name, t.last_close || 0);
}
function Kl() {
  var e = location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
  try {
    var t = localStorage.getItem("moneyflow.api") || localStorage.getItem("wl.proxyBase");
    t && (e = t.replace(/\/+$/, ""));
  } catch {
  }
  return e;
}
var td = ["https://push2delay.eastmoney.com", "https://push2test.eastmoney.com"];
function Nh(e, t, n, r) {
  var l = 0;
  function o() {
    if (l >= td.length) {
      r(null);
      return;
    }
    var i = td[l++], s = !1, a = null, c = document.createElement("script");
    c.id = t, c.referrerPolicy = "no-referrer";
    function u() {
      if (s) return !0;
      s = !0, clearTimeout(a);
      var p = document.getElementById(t);
      return p && p.remove(), delete window[t], !1;
    }
    a = setTimeout(function() {
      u() || o();
    }, n || 4e3), window[t] = function(p) {
      u() || r(p);
    }, c.onerror = function() {
      u() || o();
    }, c.src = i + e + "&cb=" + t + "&_=" + Date.now(), document.body.appendChild(c);
  }
  o();
}
function fu(e, t) {
  if (!e || e.code !== 0) return null;
  for (var n = (e.data || {})[t] || {}, r = (n.data || {}).data || [], l = [], o = [], i = [], s = [], a = 0, c = 0; c < r.length; c++) {
    var u = r[c].split(" ");
    if (!(u.length < 4)) {
      s.push(u[0]), l.push(+u[1]);
      var p = +u[2] || 0, d = +u[3] || 0;
      i.push(p), o.push(Math.max(0, d - a)), a = d;
    }
  }
  var f = (n.qt || {})[t] || [];
  return {
    prices: l,
    amounts: o,
    cumVols: i,
    rawTimes: s,
    last_close: f.length > 4 && +f[4] || 0,
    turnover_pct: f.length > 38 && +f[38] || 0
  };
}
function nd(e) {
  return (window.__dbg = window.__dbg || []).push("proxyMinuteRes called: " + e), fetch(Kl() + "/minute?code=" + encodeURIComponent(e) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(t) {
    return t.ok ? t.json() : null;
  }).then(function(t) {
    for (var n = t && t.rows || [], r = [], l = 0; l < n.length; l++) {
      var o = String(n[l]).split(/\s+/).filter(function(p) {
        return p;
      });
      o.length < 2 || r.push({ t: o[0], price: +o[1] || 0, v: o.length > 2 && +o[2] || 0, a: o.length > 3 && +o[3] || 0 });
    }
    if (r.length < 2) return null;
    function i(p) {
      var d = p.length;
      if (d < 8) return !1;
      for (var f = 0, y = 0, v = 1; v < d; v++)
        p[v] >= p[v - 1] && f++;
      for (v = 0; v < d; v++)
        p[v] > 0 && y++;
      return y >= d * 0.6 && f >= (d - 1) * 0.9 && p[d - 1] > p[0] * 3;
    }
    var s = i(r.map(function(p) {
      return p.v;
    })), a = i(r.map(function(p) {
      return p.a;
    }));
    if (s) for (var c = r.length - 1; c > 0; c--) r[c].v = Math.max(0, r[c].v - r[c - 1].v);
    if (a) for (c = r.length - 1; c > 0; c--) r[c].a = Math.max(0, r[c].a - r[c - 1].a);
    var u = { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: t && t.lastClose || 0, turnover_pct: 0 };
    for (l = 0; l < r.length; l++)
      u.rawTimes.push(r[l].t), u.prices.push(r[l].price), u.cumVols.push(r[l].v), u.amounts.push(r[l].a);
    return u;
  }).catch(function() {
    return null;
  });
}
function Tc(e, t) {
  if (Dr[e] && Date.now() < Dr[e]) return Promise.resolve({ prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 });
  var n = ue[e];
  if (n && n.prices && n.prices.length > 0 && n.priceTs && (!xt(e) || Date.now() - n.priceTs < (t ?? 30) * 1e3))
    return Promise.resolve(n);
  if (e === "N225" || e === "KS11") {
    let a = function() {
      return nd(r).then(function(c) {
        return c && c.prices.length && (ue[e] = Object.assign({}, c, { priceTs: Date.now() })), c;
      });
    };
    var r = "gz" + e;
    return fetch(ps + r + "&_=" + Date.now(), { cache: "no-cache" }).then(function(c) {
      return c.json();
    }).then(function(c) {
      for (var u = c && c.code === 0 && c.data ? c.data[r] || {} : {}, p = (u.data || {}).data || [], d = [], f = [], y = [], v = [], x = 0, m = 0; m < p.length; m++) {
        var h = p[m].split(" ");
        if (!(h.length < 4)) {
          v.push(h[0]), d.push(+h[1]);
          var g = +h[2] || 0, w = +h[3] || 0;
          y.push(g), f.push(Math.max(0, w - x)), x = w;
        }
      }
      if (d.length) {
        var _ = (u.qt || {})[r] || [], T = { prices: d, amounts: f, cumVols: y, rawTimes: v, last_close: _.length > 4 && +_[4] || 0, turnover_pct: 0 };
        return ue[e] = Object.assign({}, T, { priceTs: Date.now() }), T;
      }
      return a();
    }).catch(function() {
      return a();
    });
  }
  var l = Ul(e, !1);
  if (Dr[e] && Date.now() < Dr[e]) return Promise.resolve({ prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 });
  function o() {
    return Dr[e] > Date.now() || (Dr[e] = Date.now() + 6e4), { prices: [], amounts: [], cumVols: [], rawTimes: [], last_close: 0, turnover_pct: 0 };
  }
  function i(a) {
    return ue[e] || (ue[e] = {}), Object.assign(ue[e], a, { priceTs: Date.now() }), a;
  }
  function s() {
    return nd(l).then(function(a) {
      return a && a.prices.length ? i(a) : o();
    }, function() {
      return o();
    });
  }
  return fetch(ps + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(a) {
    return a.json();
  }).then(function(a) {
    var c = fu(a, l);
    return c && c.prices.length ? i(c) : l === "sh000680" ? fetch(ps + "sh000688&_=" + Date.now(), { cache: "no-cache" }).then(function(u) {
      return u.json();
    }).then(function(u) {
      var p = fu(u, "sh000688");
      return p && p.prices.length ? (p.turnover_pct = 0, i(p)) : s();
    }) : s();
  }).catch(function() {
    return s();
  });
}
function Bh(e, t) {
  if (!xt(e) && ue[e] && ue[e].day5Trends) {
    t(ue[e].day5Trends);
    return;
  }
  var n = e.indexOf(".HK") >= 0, r = /\.US$/.test(e), l = Ul(e, !1);
  fetch(Xv + l + "&_=" + Date.now(), { cache: "no-cache" }).then(function(o) {
    return o.json();
  }).then(function(o) {
    if (!o || o.code !== 0 || !o.data || !o.data[l])
      throw new Error("tx empty");
    var i = o.data[l], s = i.data, a = [];
    if (Array.isArray(s) ? s.forEach(function(p) {
      if (p) {
        var d = (p.date || "").replace(/[^\d]/g, "");
        a.push({ dateKey: d, itemObj: p });
      }
    }) : s && typeof s == "object" && Object.keys(s).forEach(function(p) {
      var d = s[p] || {}, f = (d.date || p || "").replace(/[^\d]/g, "");
      a.push({ dateKey: f, itemObj: d });
    }), !a.length) throw new Error("no dayList");
    a.sort(function(p, d) {
      return p.dateKey.localeCompare(d.dateKey);
    });
    var c = [];
    if (a.forEach(function(p) {
      for (var d = p.itemObj || {}, f = d.data || [], y = p.dateKey, v = y.length >= 8 ? y.substring(0, 4) + "-" + y.substring(4, 6) + "-" + y.substring(6, 8) : y, x = 0, m = 0, h = 0; h < f.length; h++) {
        var g = f[h].split(" ");
        if (!(g.length < 2)) {
          var w = g[0].replace(/[^\d]/g, "");
          if (w.length < 4 && (w = ("0000" + w).slice(-4)), !(!n && !r && w > "1500") && !(r && w > "1600") && !(w < "0930")) {
            var _ = v + " " + w.substring(0, 2) + ":" + w.substring(2, 4), T = parseFloat(g[1]) || 0, C = parseFloat(g[2]) || 0, E = h === 0 ? C : Math.max(0, C - x);
            x = C;
            var M = 0;
            if (g.length >= 4 && parseFloat(g[3]) > 0) {
              var P = parseFloat(g[3]);
              M = h === 0 ? P : Math.max(0, P - m), m = P;
            } else
              M = E * (n ? 1 : 100) * T;
            c.push(_ + "," + T + "," + T + "," + T + "," + T + "," + E + "," + M + "," + T);
          }
        }
      }
    }), !c.length) throw new Error("trends empty");
    var u = { trends: c };
    ue[e] || (ue[e] = {}), ue[e].day5Trends = u, Qr("trends5d_" + e, u), t(u);
  }).catch(function() {
    if (r) {
      t(ue[e] && ue[e].day5Trends || null);
      return;
    }
    Rh(e, t);
  });
}
function Rh(e, t) {
  var n = Na("trends5d_" + e), r = e.indexOf(".HK") >= 0, l = e.split("."), o = l[0], i = l[1] || "", s = r ? "116." + ("00000" + o.replace(/[^\d]/g, "")).slice(-5) : (i === "SH" || o.charAt(0) === "6" || o.charAt(0) === "9" ? "1." : "0.") + o, a = "cb_trends5d_" + Date.now() + "_" + Math.floor(Math.random() * 1e3), c = Kl(), u = "/api/qt/stock/trends2/get?secid=" + s + "&fields1=f1,f2,f3,f4,f5,f6,f7,f8,f9,f10,f11,f12,f13&fields2=f51,f52,f53,f54,f55,f56,f57,f58&ndays=5&iscr=0&ut=" + Yv;
  fetch(c + "/em/trends?secid=" + s + "&ndays=5", { cache: "no-cache" }).then(function(p) {
    return p.json();
  }).then(function(p) {
    if (!p || !p.data || !p.data.trends) throw new Error("proxy empty");
    ue[e] || (ue[e] = {}), ue[e].day5Trends = p.data, Qr("trends5d_" + e, p.data), t(p.data);
  }).catch(function() {
    Nh(u, a, 9e3, function(p) {
      if (!p || !p.data || !p.data.trends) {
        t(n || null);
        return;
      }
      ue[e] || (ue[e] = {}), ue[e].day5Trends = p.data, Qr("trends5d_" + e, p.data), t(p.data);
    });
  });
}
var $t = "", Cc = "", Bn = { px: 0 }, Mc = "";
function _c(e, t) {
  if (Mr(e)) {
    t([]);
    return;
  }
  var n = Date.now();
  if (ue[e] && ue[e].fundFlow && ue[e].fundFlow.length > 0) {
    var r = ue[e].fundFlow;
    if (r[0] && r[0].super === void 0 && r[0].sup !== void 0) {
      for (var l = 0; l < r.length; l++)
        r[l].super = r[l].sup, delete r[l].sup;
      try {
        Qr("fflow_" + e, r);
      } catch {
      }
    }
  }
  if (!xt(e) && ue[e] && ue[e].fundFlow && ue[e].fundFlow.length > 0) {
    $t = "", t(ue[e].fundFlow);
    return;
  }
  if (ue[e] && ue[e].fundFlow && ue[e].flowTs && n - ue[e].flowTs < 1e4) {
    t(ue[e].fundFlow);
    return;
  }
  Ah(e, t);
}
function Ah(e, t) {
  var n = Na("fflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", s = i + l, a = Kl(), c = function() {
    $t = $t || "资金流数据不可用", t(n && n.length > 0 ? n : []);
  };
  if (Bn.px > Date.now()) {
    c();
    return;
  }
  fetch(a + "/fflow/intraday?secid=" + s, { cache: "no-cache" }).then(function(u) {
    return u.ok ? u.json() : null;
  }).then(function(u) {
    var p = u && u.rows || [], d = !!(u && /tdx/.test(u.src || "")), f = u && u.data_date || "";
    if (p.length < 2 || d && f !== La()) {
      Bn.px = Date.now() + 18e4, c();
      return;
    }
    Bn.px = 0, Cc = u && u.src || "proxy", d && (Mc = f);
    for (var y = [], v = 0; v < p.length; v++) {
      var x = String(p[v].date || ""), m = x.split(" ")[1] || x;
      y.push({
        time: m.replace(":", ""),
        timeFull: m,
        mIdx: Lc(m, "cn"),
        main: parseFloat(p[v].main) || 0,
        small: parseFloat(p[v].small) || 0,
        mid: parseFloat(p[v].medium) || 0,
        large: parseFloat(p[v].large) || 0,
        super: parseFloat(p[v].super) || 0,
        approx: !!(u && u.approx)
      });
    }
    $t = "", ue[e] || (ue[e] = {}), ue[e].fundFlow = y, ue[e].flowTs = Date.now(), Qr("fflow_" + e, y), t(y);
  }).catch(function() {
    Bn.px = Date.now() + 18e4, c();
  });
}
function Oh(e, t) {
  if (Mr(e)) {
    t(null);
    return;
  }
  jh(e, t);
}
function jh(e, t) {
  var n = Na("dfflow_" + e), r = e.split("."), l = r[0], o = r[1] || "", i = o === "SH" || l.charAt(0) === "6" || l.charAt(0) === "9" || l.charAt(0) === "5" ? "1." : "0.", s = i + l, a = Kl(), c = function() {
    t(n || null);
  };
  if (Bn.px > Date.now()) {
    c();
    return;
  }
  fetch(a + "/fflow/daily?secid=" + s + "&days=300", { cache: "no-cache" }).then(function(u) {
    return u.ok ? u.json() : null;
  }).then(function(u) {
    var p = u && u.rows || [];
    if (!p.length) {
      Bn.px = Date.now() + 18e4, c();
      return;
    }
    Bn.px = 0;
    for (var d = {}, f = 0; f < p.length; f++) {
      var y = String(p[f].date || "").trim();
      if (y) {
        var v = {
          main: parseFloat(p[f].main) || 0,
          small: parseFloat(p[f].small) || 0,
          mid: parseFloat(p[f].medium) || 0,
          large: parseFloat(p[f].large) || 0,
          super: parseFloat(p[f].super) || 0,
          approx: !!(u && u.approx)
        };
        d[y] = v, d[y.replace(/-/g, "")] = v;
      }
    }
    Qr("dfflow_" + e, d), t(d);
  }).catch(function() {
    Bn.px = Date.now() + 18e4, c();
  });
}
var rd = { tx: 0 };
function qo(e, t) {
  t = t || "day";
  var n = Ul(e, !1), r = e.indexOf(".HK") >= 0, l = /\.US$/.test(e), o = qr(e);
  if (o && (e === "N225" || e === "KS11") && (n = "gz" + e), rd.tx > Date.now()) return s([]);
  if (l) {
    var i = uu[e];
    return i ? fetch("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=us" + i + "," + t + ",,,300,qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
      return d.json();
    }).then(function(d) {
      if (!d || d.code !== 0) return [];
      var f = (d.data || {})["us" + i] || {}, y = f[t] || f["qfq" + t] || [];
      return y.map(function(v) {
        var x = +v[1], m = +v[2], h = +v[3], g = +v[4], w = +v[5] || 0, _ = (x + m + h + g) / 4, T = +v[6], C = T && !isNaN(T) && T > 0 ? T : w * _;
        return { date: v[0], open: x, close: m, high: h, low: g, vol: w, amt: C };
      });
    }).then(function(d) {
      return d && d.length >= 250 ? d : s(d || []);
    }).catch(function() {
      return s([]);
    }) : fetch(Da + "us" + e.slice(0, -3) + "&_=" + Date.now(), { cache: "no-cache" }).then(function(d) {
      return d.text();
    }).then(function(d) {
      return Zo(d), uu[e] ? qo(e, t) : s([]);
    }).catch(function() {
      return s([]);
    });
  }
  function s(d) {
    return fetch(Kl() + "/kline?code=" + encodeURIComponent(e) + "&period=" + t + "&count=1300&adjust=qfq&_=" + Date.now(), { cache: "no-cache" }).then(function(f) {
      return f.ok ? f.json() : null;
    }).then(function(f) {
      var y = f && f.rows || [];
      return y.length > (d || []).length ? y : d || [];
    }).catch(function() {
      return d || [];
    });
  }
  function a(d) {
    if (!d || d.code !== 0) return [];
    var f = (d.data || {})[n] || {}, y = f["qfq" + t] || f["hk" + t] || f[t] || [];
    return y.map(function(v) {
      var x = +v[1], m = +v[2], h = +v[3], g = +v[4], w = +v[5] || 0, _ = (x + m + h + g) / 4, T = +v[6], C = T && !isNaN(T) && T > 0 ? T : w * (r ? 1 : 100) * _;
      return { date: v[0], open: x, close: m, high: h, low: g, vol: w, amt: C };
    });
  }
  var c = r ? ["https://web.ifzq.gtimg.cn/appstock/app/hkfqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/hkfqkline/get?param="] : ["https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=", "https://proxy.finance.qq.com/ifzqgtimg/appstock/app/fqkline/get?param=", "https://ifzq.gtimg.cn/appstock/app/fqkline/get?param="], u = 0;
  function p() {
    if (u >= c.length)
      return rd.tx = Date.now() + 18e4, s([]);
    var d = c[u++] + n + "," + t + ",,,500,qfq&_=" + Date.now(), f = typeof AbortController < "u" ? new AbortController() : null, y = f ? setTimeout(function() {
      try {
        f.abort();
      } catch {
      }
    }, 6e3) : null;
    return fetch(d, { cache: "no-cache", signal: f ? f.signal : void 0 }).then(function(v) {
      return v.json();
    }).then(function(v) {
      y && clearTimeout(y);
      var x = a(v);
      return x.length >= 250 ? x : x.length ? s(x) : p();
    }).catch(function() {
      return y && clearTimeout(y), p();
    });
  }
  return p();
}
var ld = {};
function Hh(e) {
  return Promise.all(e.map(function(t) {
    var n = t._fc.indexOf(".HK") >= 0, r = pu[t._fc];
    if (!n && !(r && r.bars && r.bars.length >= 2)) return Promise.resolve();
    var l;
    if (n) {
      var o = ld[t._fc];
      l = o && Date.now() - o.ts < 6e5 ? Promise.resolve(o.data) : qo(t._fc).then(function(i) {
        return i && i.length && (ld[t._fc] = { ts: Date.now(), data: i }), i;
      });
    } else
      l = Promise.resolve(r.bars);
    return l.then(function(i) {
      if (!(!i || i.length < 2)) {
        var s = i.length, a = t.price > 0 ? t.price : i[s - 1].close;
        if (s >= 6) {
          var c = i[s - 6].close;
          c > 0 && (t.change_5d = +((a - c) / c * 100).toFixed(2));
        } else if (s >= 2) {
          var u = i[0].close;
          u > 0 && (t.change_5d = +((a - u) / u * 100).toFixed(2));
        }
        if (s >= 21) {
          var p = i[s - 21].close;
          p > 0 && (t.change_20d = +((a - p) / p * 100).toFixed(2));
        } else if (s >= 2) {
          var u = i[0].close;
          u > 0 && (t.change_20d = +((a - u) / u * 100).toFixed(2));
        }
        if (s >= 61) {
          var d = i[s - 61].close;
          d > 0 && (t.change_60d = +((a - d) / d * 100).toFixed(2));
        } else if (s >= 2) {
          var u = i[0].close;
          u > 0 && (t.change_60d = +((a - u) / u * 100).toFixed(2));
        }
        if (s >= 121) {
          var f = i[s - 121].close;
          f > 0 && (t.change_120d = +((a - f) / f * 100).toFixed(2));
        } else if (s >= 2) {
          var u = i[0].close;
          u > 0 && (t.change_120d = +((a - u) / u * 100).toFixed(2));
        }
        for (var y = (/* @__PURE__ */ new Date()).getFullYear().toString(), v = null, x = s - 1; x >= 0; x--)
          if (i[x].date && !i[x].date.startsWith(y)) {
            v = i[x];
            break;
          }
        v && v.close > 0 && (t.ytd_change = +((a - v.close) / v.close * 100).toFixed(2));
      }
    }).catch(function() {
    });
  }));
}
var Me = [], Oo = "change_pct", Rn = !0, Hr = [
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
], Xn = {};
Hr.forEach(function(e) {
  Xn[e.k] = !0;
});
["etf_discount", "etf_iopv", "pe_static", "ddy", "ddx"].forEach(function(e) {
  Xn[e] = !1;
});
function rg() {
  Rn = !Rn, document.getElementById("sortDirBtn").textContent = Rn ? "↓ 降序" : "↑ 升序", xn();
}
function Ic() {
  var e = "";
  Hr.forEach(function(r) {
    var l = !!Xn[r.k];
    e += '<label class="col-dd-item' + (l ? " on" : "") + '"><input type="checkbox"' + (l ? " checked" : "") + ` onchange="toggleCol('` + r.k + `')">` + r.l + "</label>";
  }), document.getElementById("colToggles").innerHTML = e;
  var t = document.getElementById("colDDBtn");
  if (t) {
    var n = Hr.filter(function(r) {
      return !!Xn[r.k];
    }).length;
    t.innerHTML = "显示列(" + n + "/" + Hr.length + ") ▾";
  }
}
function lg(e) {
  Xn[e] = !Xn[e], Ic(), xn();
}
function og(e) {
  e.stopPropagation();
  var t = document.getElementById("colToggles");
  if (t) {
    var n = t.classList.toggle("open"), r = document.getElementById("colDDBtn");
    r && r.classList.toggle("on", n), n ? setTimeout(function() {
      document.addEventListener("click", da);
    }, 0) : document.removeEventListener("click", da);
  }
}
function da() {
  var e = document.getElementById("colToggles");
  e && e.classList.remove("open");
  var t = document.getElementById("colDDBtn");
  t && t.classList.remove("on"), document.removeEventListener("click", da);
}
function Wh(e, t) {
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
function Uh(e, t) {
  return e === "change_pct" || e === "change_amt" || e === "change_5d" || e === "change_20d" || e === "change_60d" || e === "change_120d" || e === "ytd_change" || e === "etf_discount" ? t > 0 ? "up" : t < 0 ? "down" : "" : "";
}
function Kh() {
  var e = JSON.parse(localStorage.getItem("pinnedStocks") || "[]");
  return Me.slice().sort(function(t, n) {
    var r = t._fc, l = n._fc, o = e.indexOf(r) >= 0, i = e.indexOf(l) >= 0;
    if (o !== i) return o ? -1 : 1;
    var s = t[Oo] || 0, a = n[Oo] || 0;
    return Rn ? a - s : s - a;
  });
}
function Vh() {
  var e = ["140px", "120px"];
  return Hr.forEach(function(t) {
    Xn[t.k] && e.push(t.w || "auto");
  }), e.push("64px"), e.join(" ");
}
function xn() {
  ei();
  var e = Vh(), t = Kh(), n = ze ? _r(ze) : null;
  n && (t = t.filter(function(i) {
    return n.codes.indexOf(i._fc) >= 0;
  }));
  var r = '<div class="grid-row header-row" style="grid-template-columns:' + e + '">';
  r += '<div class="col-cell header-cell">股票名称/代码</div><div class="col-cell header-cell">分时图</div>', Hr.forEach(function(i) {
    if (Xn[i.k]) {
      if (i.k === "kthumb") {
        r += '<div class="col-cell header-cell">日K图</div>';
        return;
      }
      var s = i.k === Oo ? '<span class="smark">' + (Rn ? "▼" : "▲") + "</span>" : "";
      r += `<div class="col-cell header-cell" onclick="doSort('` + i.k + `')"` + (i.k === "change_5d" ? ' title="点击数值查看5日分时走势"' : "") + ">" + i.l + s + "</div>";
    }
  }), r += '<div class="col-cell header-cell" style="width:64px" title="点击★置顶">置顶</div></div>';
  var l = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), o = !1;
  t.forEach(function(i) {
    var s = i._fc, a = l.indexOf(s) >= 0;
    !o && !a && t.filter(function(c) {
      return l.indexOf(c._fc) >= 0;
    }).length > 0 && (r += '<div style="grid-column:1/-1;height:0;border-bottom:1px dashed rgba(255,215,64,0.35);margin:2px 0;"></div>', o = !0), r += '<div class="grid-row stock-row" style="grid-template-columns:' + e + '">', r += `<div class="col-name" onclick="openKlineModal('` + s + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><div class="sname">' + (i.name || i.symbol) + Ec(s, ".52em") + '</div><div class="scode">' + s + "</div></div>", r += `<div class="col-spark" onclick="openSparkModal('` + s + "','" + (i.name || i.symbol) + "'," + (i.last_close || 0) + ')" title="点击查看分时图"><canvas width="120" height="32" id="sp_' + i.symbol + '"></canvas></div>', Hr.forEach(function(c) {
      if (Xn[c.k]) {
        if (c.k === "kthumb") {
          r += `<div class="col-cell" onclick="openKlineModal('` + s + "','" + (i.name || i.symbol) + "'," + (i.float_mcap_yi || 0) + "," + (i.mcap_yi || 0) + ')" title="点击查看日K线图"><canvas width="110" height="32" id="kt_' + i.symbol + '"></canvas></div>';
          return;
        }
        var u = i[c.k], p = c.k === "change_5d", d = "col-cell " + (c.c || "") + " " + Uh(c.k, u) + (p ? " col-5d-btn" : "");
        r += '<div class="' + d + '"' + (p ? ` onclick="open5DayModal('` + s + "','" + (i.name || i.symbol) + `')"` : "") + ">" + Wh(u, c.f) + "</div>";
      }
    }), r += `<div class="col-cell" style="text-align:center;white-space:nowrap"><span onclick="togglePin('` + s + `',event)" style="cursor:pointer;color:` + (a ? "#eab308" : "#8b93a3") + `;font-size:.9em" title="置顶/取消置顶">&#9733;</span><span onclick="openNewsModal('` + s + "','" + Wn(i.name || i.symbol) + `')" title="新闻·公告" style="cursor:pointer;color:var(--muted);margin-left:5px;font-size:.9em" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#8b93a3'">&#128240;</span></div>`, r += "</div>";
  }), n && (r += '<div style="grid-column:1/-1;padding:10px;text-align:center">', r += `<span onclick="openBatchAddDialog()" style="display:inline-block;background:var(--card);border:1px dashed var(--border);color:var(--muted);border-radius:14px;padding:4px 18px;font-size:.78em;cursor:pointer" onmouseover="this.style.color='var(--onchip)';this.style.borderColor='rgba(239,68,68,.5)'" onmouseout="this.style.color='';this.style.borderColor=''">＋ 从全部自选股添加</span></div>`), document.getElementById("tableWrap").innerHTML = r || '<div class="loading-text">暂无数据</div>', t.forEach(function(i) {
    var s = document.getElementById("sp_" + i.symbol);
    s && Gh(i._fc, s);
  }), t.forEach(function(i) {
    var s = document.getElementById("kt_" + i.symbol);
    s && bc(i._fc, s);
  });
}
function ig(e) {
  e !== "kthumb" && (Oo === e ? Rn = !Rn : (Oo = e, Rn = !0), document.getElementById("sortDirBtn").textContent = Rn ? "↓ 降序" : "↑ 升序", xn());
}
var Hn = [], du = {}, ze = localStorage.getItem("wlCurrentGroup") || null;
_r(ze) || (ze = null);
function ag() {
  return Hn;
}
function sg() {
}
function Pc() {
  var e = {};
  return ["watchlistGroupCreate", "watchlistGroupRename", "watchlistGroupDelete"].some(function(t) {
    return typeof e[t] == "function";
  });
}
function Vl(e) {
  return du[e] || null;
}
function bt(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function Wn(e) {
  return String(e).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
function _r(e) {
  if (e == null) return null;
  for (var t = 0; t < Hn.length; t++)
    if (Hn[t].name === e) return Hn[t];
  return null;
}
function ei() {
  var e = document.getElementById("groupBar");
  if (e) {
    var t = Zn(), n = function(l) {
      var o = 0;
      return l.codes.forEach(function(i) {
        t.indexOf(i) >= 0 && o++;
      }), o;
    }, r = '<span class="group-chip' + (ze === null ? " on" : "") + '" onclick="selectGroup(null)">全部 <span style="opacity:.6">' + t.length + "</span></span>";
    Hn.forEach(function(l) {
      r += '<span class="group-chip' + (ze === l.name ? " on" : "") + `" onclick="selectGroup('` + Wn(l.name) + `')">` + bt(l.name) + " (" + n(l) + ")" + (ze === l.name ? '<span class="gops" onclick="event.stopPropagation();renameGroup()" title="重命名">✎</span><span class="gops" onclick="event.stopPropagation();deleteGroup()" title="删除分组">🗑</span>' : "") + "</span>";
    }), r += '<span class="group-chip" onclick="createGroup()">＋ 新建分组</span>', e.innerHTML = r, Fc();
  }
}
function Fc() {
  var e = document.getElementById("tableWrap");
  if (e && De && !ni()) {
    var t = De.getBoundingClientRect(), n = window.innerHeight;
    try {
      for (var r = De.parentElement; r && r !== document.documentElement; ) {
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
    var i = t.width && De.clientWidth ? t.width / De.clientWidth : 1;
    (!isFinite(i) || i <= 0) && (i = 1);
    var s = (n - t.top) / i - 2;
    s > 0 && Math.abs(De.clientHeight - s) > 2 && (De.style.minHeight = Math.ceil(s) + "px");
    var a = Math.max(200, Math.ceil((n - e.getBoundingClientRect().top) / i) - 2), c = parseFloat(e.style.height) || 0;
    Math.abs(c - a) > 1 && (e.style.height = a + "px");
  }
}
function $h(e) {
  ze = e, e === null ? localStorage.removeItem("wlCurrentGroup") : localStorage.setItem("wlCurrentGroup", e), ei(), xn();
}
function ug() {
  var e = (prompt("输入新分组名称:") || "").trim();
  if (e) {
    if (_r(e)) {
      alert("分组「" + e + "」已存在"), $h(e);
      return;
    }
    var t = tl(["watchlistGroupCreate"]);
    if (!t) {
      alert(Wl);
      return;
    }
    Promise.resolve(t.call(Sr.api, e)).then(function() {
      return nl();
    }).catch(function(n) {
      alert("创建失败: " + (n && n.message || n));
    });
  }
}
function cg() {
  if (!Pc()) {
    alert(Wl);
    return;
  }
  if (ze) {
    var e = ze, t = (prompt("重命名分组「" + e + "」为:", e) || "").trim();
    if (!(!t || t === e)) {
      if (_r(t)) {
        alert("已存在同名分组");
        return;
      }
      var n = tl(["watchlistGroupRename", "watchlistGroupUpdate"]);
      Promise.resolve(n.call(Sr.api, Vl(e), t)).then(function() {
        return ze = t, localStorage.setItem("wlCurrentGroup", t), nl();
      }).catch(function(r) {
        alert("重命名失败: " + (r && r.message || r));
      });
    }
  }
}
function fg() {
  if (!Pc()) {
    alert(Wl);
    return;
  }
  if (ze && confirm("删除分组「" + ze + `」？
(仅删除分组, 不影响自选股列表)`)) {
    var e = tl(["watchlistGroupDelete", "watchlistGroupRemove"]);
    Promise.resolve(e.call(Sr.api, Vl(ze))).then(function() {
      return ze = null, localStorage.removeItem("wlCurrentGroup"), nl();
    }).catch(function(t) {
      alert("删除失败: " + (t && t.message || t));
    });
  }
}
function dg() {
  var e = _r(ze);
  if (e) {
    var t = Zn(), n = {};
    Me.forEach(function(i) {
      n[i._fc] = i.name || i.symbol;
    });
    var r = t.filter(function(i) {
      return e.codes.indexOf(i) < 0;
    }), l = document.createElement("div");
    l.id = "batchAddOverlay", l.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:300;display:flex;align-items:center;justify-content:center";
    var o = '<div style="background:var(--card);border:1px solid rgba(255,255,255,.15);border-radius:12px;width:340px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.5)">';
    o += '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--border)"><span style="font-weight:700;color:var(--text);font-size:13px">添加到「' + bt(ze) + '」</span><button onclick="closeBatchAdd()" style="background:none;border:none;color:#8b93a5;font-size:1.2em;cursor:pointer">&times;</button></div>', r.length ? (o += '<div style="padding:6px 14px;font-size:11px;color:#8b93a5"><span onclick="batchToggleAll(true)" style="cursor:pointer">全选</span> · <span onclick="batchToggleAll(false)" style="cursor:pointer">全不选</span></div>', o += '<div style="flex:1;overflow-y:auto;min-height:0;padding:0 8px 8px">', r.forEach(function(i) {
      var s = n[i] || i;
      o += `<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text)" onmouseover="this.style.background='#202733'" onmouseout="this.style.background=''"><input type="checkbox" class="batch-chk" value="` + i + '" onchange="batchUpdateCount()" style="accent-color:#f04438"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + bt(s) + ' <span style="color:#8b93a5;font-size:10px">' + i + "</span></span></label>";
    }), o += "</div>", o += '<div style="padding:10px 14px;border-top:1px solid var(--border)"><button id="batchAddBtn" onclick="batchAddConfirm()" style="width:100%;background:rgba(239,68,68,.85);color:#fff;border:none;border-radius:8px;padding:8px;cursor:pointer;font-size:13px">确认添加 (0)</button></div>') : o += '<div style="padding:20px;text-align:center;color:#8b93a5;font-size:12px">全部自选股已在该分组中</div>', o += "</div>", l.innerHTML = o, el(l), l.onclick = function(i) {
      i.target === l && pa();
    };
  }
}
function pa() {
  var e = document.getElementById("batchAddOverlay");
  e && e.remove();
}
function pg(e) {
  document.querySelectorAll(".batch-chk").forEach(function(t) {
    t.checked = e;
  }), Qh();
}
function Qh() {
  var e = 0;
  document.querySelectorAll(".batch-chk:checked").forEach(function() {
    e++;
  });
  var t = document.getElementById("batchAddBtn");
  t && (t.textContent = "确认添加 (" + e + ")");
}
function hg() {
  var e = _r(ze);
  if (!e) {
    pa();
    return;
  }
  var t = tl(["watchlistGroupAddMember", "watchlistAdd"]);
  if (!t) {
    alert(Wl);
    return;
  }
  var n = Vl(ze), r = [];
  document.querySelectorAll(".batch-chk:checked").forEach(function(l) {
    e.codes.indexOf(l.value) < 0 && r.indexOf(l.value) < 0 && r.push(l.value);
  }), pa(), r.length && Promise.all(r.map(function(l) {
    return Promise.resolve(n ? t.call(Sr.api, n, l) : t.call(Sr.api, l)).catch(function() {
      return null;
    });
  })).then(function() {
    return nl();
  });
}
ei();
var Dr = {};
function Gh(e, t) {
  Tc(e).then(function(n) {
    document.body.contains(t) && n.prices && n.prices.length > 1 && Xh(t, n.prices, n.last_close);
  }).catch(function() {
    Dr[e] = Date.now() + 6e4;
  });
}
function Xh(e, t, n) {
  for (var r = Jn(e), l = r.ctx, o = r.w, i = r.h, s = 1 / 0, a = -1 / 0, c = 0; c < t.length; c++)
    t[c] < s && (s = t[c]), t[c] > a && (a = t[c]);
  s === a && (s -= 0.01, a += 0.01);
  var u = t[t.length - 1], p = n > 0 ? n : t[0], d = u >= p ? "#f04438" : "#12b76a";
  l.beginPath(), l.strokeStyle = d, l.lineWidth = 1;
  for (var f = 2, y = (o - f * 2) / (t.length - 1), c = 0; c < t.length; c++) {
    var v = f + c * y, x = i - f - (t[c] - s) / (a - s) * (i - f * 2);
    c === 0 ? l.moveTo(v, x) : l.lineTo(v, x);
  }
  l.stroke();
  var m = f + (t.length - 1) * y, h = i - f - (u - s) / (a - s) * (i - f * 2);
  l.fillStyle = d, l.beginPath(), l.arc(m, h, 2, 0, Math.PI * 2), l.fill();
}
var pu = {}, st = { list: [], active: 0, max: 1, gap: 480, last: 0, fails: 0, pauseUntil: 0 }, wi = {};
function mg(e) {
  st.list.push(e), hu();
}
function hu() {
  for (; st.active < st.max && st.list.length; ) {
    var e = Date.now();
    if (e < st.pauseUntil) {
      setTimeout(hu, st.pauseUntil - e + 50);
      return;
    }
    var t = Math.max(0, st.last + st.gap - e), n = st.list.shift();
    st.active++, st.last = e + t, setTimeout(function() {
      n(function(r) {
        st.active--, r === !1 ? st.fails++ : st.fails = 0, st.fails >= 3 && (st.pauseUntil = Date.now() + 45e3, st.fails = 0), hu();
      });
    }, t);
  }
}
function bc(e, t, n) {
  var r = pu[e];
  if (r && Date.now() - r.ts < 216e5) {
    mu(t, r.bars);
    return;
  }
  wi[e] || (wi[e] = 1, mg(function(l) {
    qo(e).then(function(o) {
      var i = !!(o && o.length);
      l(i), delete wi[e];
      var s = t && t.id && document.getElementById(t.id) || t;
      if (!(!document.body.contains(s) || !i)) {
        var a = o.slice(-60);
        pu[e] = { ts: Date.now(), bars: a }, mu(s, a);
      }
    }).catch(function() {
      l(!1), delete wi[e];
      var o = n || 0;
      o < 3 && t && setTimeout(function() {
        bc(e, t, o + 1);
      }, [6e3, 18e3, 45e3][o]);
    });
  }));
}
function mu(e, t) {
  for (var n = Jn(e), r = n.ctx, l = n.w, o = n.h, i = 1 / 0, s = -1 / 0, a = 0; a < t.length; a++)
    t[a].low < i && (i = t[a].low), t[a].high > s && (s = t[a].high);
  i === s && (i -= 0.01, s += 0.01);
  for (var c = l / t.length, u = Math.max(1, c * 0.55), a = 0; a < t.length; a++) {
    var p = t[a], d = p.close >= p.open, f = c * a + c / 2, y = o - 1 - (p.high - i) / (s - i) * (o - 2), v = o - 1 - (p.low - i) / (s - i) * (o - 2), x = o - 1 - (p.open - i) / (s - i) * (o - 2), m = o - 1 - (p.close - i) / (s - i) * (o - 2), h = d ? "#f04438" : "#12b76a";
    r.strokeStyle = h, r.lineWidth = 1, r.beginPath(), r.moveTo(f, y), r.lineTo(f, v), r.stroke(), r.fillStyle = h, r.fillRect(f - u / 2, Math.min(x, m), u, Math.max(1, Math.abs(m - x)));
  }
}
var Rt = [], At = [], vt = [], Dc = [], me = [], Gr = 0, lr = 0, _e = "", Ut = null, Ue = -1, he = [], St = { main: !0, super: !0, large: !0, mid: !0, small: !0 };
function Un(e) {
  if (e == null || isNaN(e)) return "--";
  var t = Math.abs(e), n = e >= 0 ? "+" : "-";
  return t >= 1e8 ? n + (t / 1e8).toFixed(2) + "亿" : t >= 1e4 ? n + (t / 1e4).toFixed(1) + "万" : n + t.toFixed(0) + "元";
}
function Yh(e) {
  St[e] = !St[e];
  var t = document.getElementById("leg_" + e);
  t && (t.style.opacity = St[e] ? "1" : "0.35", t.style.textDecoration = St[e] ? "none" : "line-through"), sn(Rt, At, Ue);
}
function Al(e) {
  if (!he || !he.length) return;
  var t = null;
  if (e >= 0 && me[e]) {
    for (var n = me[e].mIdx, r = 0; r < he.length; r++)
      if (he[r].mIdx === n) {
        t = he[r];
        break;
      }
    if (!t)
      for (var l = 1 / 0, r = 0; r < he.length; r++) {
        var o = Math.abs(he[r].mIdx - n);
        o < l && (l = o, t = he[r]);
      }
  }
  if (t || (t = he[he.length - 1]), !t) return;
  function i(s, a) {
    var c = document.getElementById(s);
    c && (c.textContent = Un(a), c.style.color = a >= 0 ? "#f04438" : "#12b76a");
  }
  i("val_main", t.main), i("val_super", t.super), i("val_large", t.large), i("val_mid", t.mid), i("val_small", t.small);
}
function Lc(e, t) {
  if (!e) return -1;
  var n = e.replace(":", "");
  if (n.length < 4) return -1;
  var r = parseInt(n.substring(0, 2), 10) * 60 + parseInt(n.substring(2, 4), 10);
  return t === "hk" ? r <= 720 ? Math.max(0, Math.min(150, r - 570)) : Math.max(150, Math.min(330, 150 + (r - 780))) : t === "us" ? Math.max(0, Math.min(390, r - 570)) : t === "global" ? Math.max(0, Math.min(390, r - 480)) : r <= 690 ? Math.max(0, Math.min(120, r - 570)) : Math.max(120, Math.min(240, 120 + (r - 780)));
}
function ha(e) {
  var t = document.getElementById("sparkModal");
  if (!t || t.dataset.owner !== "mf" || t.style.display === "none") {
    Ut && (clearInterval(Ut), Ut = null);
    return;
  }
  if (!ni()) {
    if (!e && !xt(_e)) {
      Ut && (clearInterval(Ut), Ut = null);
      var n = document.getElementById("sparkModalUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    for (var r = _e, l = null, o = 0; o < Me.length; o++)
      if (Me[o]._fc === _e) {
        l = Me[o];
        break;
      }
    Tc(_e, 0).then(function(s) {
      if (r === _e && s.prices && s.prices.length > 0) {
        Rt = s.prices, At = s.amounts || [], vt = s.cumVols || [], Dc = s.rawTimes || [], lr = s.turnover_pct > 0 ? s.turnover_pct : l ? l.turnover_pct : 0, s.last_close > 0 && (Gr = s.last_close), sn(s.prices, At, Ue);
        var a = document.getElementById("sparkModalUpdateTime");
        a && (a.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (xt(_e) ? "" : "（已停止刷新）") + (/tdx/.test(Cc) ? " · 资金流:通达信近似(" + Mc + ")" : ""));
      }
    }).catch(function() {
    });
    var i = _e;
    Mr(_e) || _c(_e, function(s) {
      i === _e && (s && s.length > 0 ? (he = s, Al(Ue)) : $t = $t || "东财数据不可用", sn(Rt, At, Ue));
    });
  }
}
function Jh() {
  $t = "", he = [], Bn.px = 0;
  var e = document.getElementById("sparkFlowRetry"), t = e ? e.querySelector("button") : null;
  if (t && (t.textContent = "🔄 重拉中…", t.style.opacity = "0.65", t.style.pointerEvents = "none"), e && (e.style.display = "none"), sn(Rt, At, Ue), ue[_e] && (ue[_e].fundFlow = null, ue[_e].flowTs = 0), Mr(_e))
    t && (t.textContent = "🔄 重新拉取资金流", t.style.opacity = "", t.style.pointerEvents = "");
  else {
    var n = Date.now(), r = function() {
      var l = document.getElementById("sparkFlowRetry"), o = l ? l.querySelector("button") : null;
      o && (o.textContent = "🔄 重新拉取资金流", o.style.opacity = "", o.style.pointerEvents = "");
    };
    setTimeout(r, 15e3), _c(_e, function(l) {
      l && l.length > 0 && (he = l, Al(Ue)), sn(Rt, At, Ue), setTimeout(r, Math.max(0, 600 - (Date.now() - n)));
    });
  }
}
var vu = 400;
function Ir(e) {
  e && (e.style.zIndex = ++vu, e._zFront || (e._zFront = !0, e.addEventListener("mousedown", function() {
    e.style.zIndex = ++vu;
  })));
}
function Ba(e, t, n) {
  document.querySelectorAll("#sparkModal,#klineModal,#modal5d").forEach(function(f) {
    f.dataset.owner !== "mf" && f.remove();
  }), x0();
  var r = document.getElementById("etfHoldPop") ? { code: Ho, name: i0, lastClose: Gr } : null;
  _e = e, Gr = n || 0, Ue = -1, Rt = [], At = [], vt = [], Dc = [], me = [], he = [], r && a0(r), Oa();
  var l = Mr(e), o = document.getElementById("sparkModal");
  if (!o) {
    o = document.createElement("div"), o.dataset.owner = "mf", o.id = "sparkModal", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Uc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><div><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="sparkModalName" onclick="sparkNameClick()"></span><span style="font-size:.8em;color:var(--muted);margin-left:8px;font-variant-numeric:tabular-nums" id="sparkModalCode"></span><span id="sparkModalPriceInfo" style="margin-left:10px;font-size:.85em;font-weight:700"></span><span id="sparkAuctionChip" style="display:none;font-size:.72em;color:#38bdf8;margin-left:12px" title="今日集合竞价09:25撮合"></span><span id="sparkModalTurnoverBox" style="font-size:.75em;color:var(--muted);margin-left:14px">换手率 <span id="sparkModalTurnoverVal" style="color:#a855f7;font-weight:600">--%</span> <span style="color:#a855f7">■</span></span></div><button onclick="closeSparkModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div style="display:flex;justify-content:flex-end;align-items:center;margin-bottom:8px"><div id="sparkFlowLegends" style="display:flex;align-items:center;gap:12px;font-size:.74em;user-select:none"><span onclick="toggleFlowLine('main')" id="leg_main" style="cursor:pointer;color:#facc15;font-weight:700">■ 主力 <span id="val_main">--</span></span><span onclick="toggleFlowLine('super')" id="leg_super" style="cursor:pointer;color:#f04438;font-weight:600">■ 超大 <span id="val_super">--</span></span><span onclick="toggleFlowLine('large')" id="leg_large" style="cursor:pointer;color:#f97316;font-weight:600">■ 大单 <span id="val_large">--</span></span><span onclick="toggleFlowLine('mid')" id="leg_mid" style="cursor:pointer;color:#38bdf8;font-weight:600">■ 中单 <span id="val_mid">--</span></span><span onclick="toggleFlowLine('small')" id="leg_small" style="cursor:pointer;color:#12b76a;font-weight:600">■ 小单 <span id="val_small">--</span></span></div></div><div style="position:relative"><canvas id="sparkModalCanvas" width="880" height="540" style="display:block;width:100%"></canvas><div id="sparkFlowRetry" style="display:none;position:absolute;left:50%;transform:translateX(-50%);top:62%;z-index:12;text-align:center"><div id="sparkFlowErrText" style="font-size:11px;color:#f04438;margin-bottom:6px;text-shadow:0 1px 4px rgba(0,0,0,.9)"></div><button onclick="retrySparkFlow()" style="background:rgba(239,68,68,.85);color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:4px 14px;font-size:11px;cursor:pointer">🔄 重新拉取资金流</button></div><div id="sparkTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:8px 12px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,.5)"><div style="color:var(--muted);margin-bottom:3px" id="sparkTooltipTime"></div><div>价格: <span id="sparkTooltipPrice" style="color:var(--text);font-weight:700"></span> (<span id="sparkTooltipPct"></span>)</div><div id="sparkTooltipExtraRow"><div>换手率: <span id="sparkTooltipTurnover" style="color:#a855f7"></span></div><div><span id="sparkTooltipAmt" style="color:var(--text)"></span></div></div><div id="sparkTooltipFlowBox" style="margin-top:5px;padding-top:5px;border-top:1px dashed var(--border)"><div style="font-weight:700;margin-bottom:2px;color:#facc15">主力净流入: <span id="sparkTipMain"></span></div><div style="color:#f04438">超大单: <span id="sparkTipSuper"></span></div><div style="color:#f97316">大单: <span id="sparkTipLarge"></span></div><div style="color:#38bdf8">中单: <span id="sparkTipMid"></span></div><div style="color:#12b76a">小单: <span id="sparkTipSmall"></span></div></div></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">当日分时走势图 · <span id="sparkModalUpdateTime">更新时间：--:--:--</span></div></div>`, el(o), o.onclick = function(f) {
      f.target === o && gu();
    };
    try {
      var i = function(f, y) {
        var v = o.querySelector(f);
        v && !v._mfWired && (v._mfWired = 1, v.addEventListener("click", function(x) {
          x.stopPropagation(), y();
        }));
      };
      i('button[onclick*="closeSparkModal"]', gu), i("#sparkFlowRetry button", Jh), ["main", "super", "large", "mid", "small"].forEach(function(f) {
        i("#leg_" + f, function() {
          Yh(f);
        });
      });
    } catch {
    }
    var s = document.getElementById("sparkModalCanvas");
    s.addEventListener("mousemove", function(f) {
      Zh(f, s);
    }), s.addEventListener("mouseleave", function() {
      Ue = -1, document.getElementById("sparkTooltip").style.display = "none", Al(-1), sn(Rt, At, -1);
    });
  }
  ["val_main", "val_super", "val_large", "val_mid", "val_small"].forEach(function(f) {
    var y = document.getElementById(f);
    y && (y.textContent = "--", y.style.color = "#8b93a3");
  }), $t = "", Cc = "em";
  try {
    Mc = "";
  } catch {
  }
  document.getElementById("sparkModalName").textContent = t, document.getElementById("sparkModalCode").textContent = e;
  var a = document.getElementById("sparkModalName");
  Sc(e) ? (a.style.cursor = "pointer", a.title = "点击查看成分股") : (a.style.cursor = "", a.title = "");
  var c = document.getElementById("sparkFlowLegends");
  c && (c.style.display = l ? "none" : "flex");
  var u = document.getElementById("sparkModalTurnoverBox");
  u && (u.style.display = qr(e) ? "none" : "inline"), o.style.display = "flex", Ir(o);
  var p = document.getElementById("sparkModalCanvas"), d = Jn(p);
  d.ctx.fillStyle = In(p), d.ctx.fillRect(0, 0, d.w, d.h), ha(!0), Ut && (clearInterval(Ut), Ut = null), xt(_e) && (Ut = setInterval(function() {
    ha(!1);
  }, 3e3));
}
function gu() {
  Ut && (clearInterval(Ut), Ut = null), Ue = -1, Oa();
  var e = document.getElementById("sparkFlowRetry");
  e && (e.style.display = "none");
  var t = document.getElementById("sparkModal");
  t && t.dataset.owner === "mf" && (t.style.display = "none");
  var n = document.getElementById("sparkUnderlay");
  if (n) {
    Bc();
    var r = ma;
    ma = null, r && (Ba(r.code, r.name, r.lastClose), Rc(r.code, r.name));
  }
}
function Zh(e, t) {
  var n = document.getElementById("sparkTooltip");
  if (!me.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, s = 65;
  if (l < i || l > r.width - s) {
    Ue !== -1 && (Ue = -1, n.style.display = "none", Al(-1), sn(Rt, At, -1));
    return;
  }
  for (var a = 0, c = 1 / 0, u = 0; u < me.length; u++) {
    var p = Math.abs(me[u].x - l);
    p < c && (c = p, a = u);
  }
  var d = Ue;
  Ue = a;
  var f = me[a];
  n.style.display = "block";
  var y = n.offsetWidth || 210, v = f.x + 26;
  v + y > r.width - s && (v = f.x - y - 26);
  var x = o - 80;
  x < 10 && (x = 10), n.style.left = v + "px", n.style.top = x + "px";
  var m = f.rawTime ? f.rawTime.length >= 4 ? f.rawTime.substring(0, 2) + ":" + f.rawTime.substring(2, 4) : f.rawTime : "", h = f.v, g = Gr > 0 ? Gr : Rt[0], w = g > 0 ? (h - g) / g * 100 : 0;
  document.getElementById("sparkTooltipTime").textContent = m, document.getElementById("sparkTooltipPrice").textContent = h.toFixed(2);
  var _ = document.getElementById("sparkTooltipPct");
  _.textContent = (w >= 0 ? "+" : "") + w.toFixed(2) + "%", _.style.color = w >= 0 ? "#f04438" : "#12b76a";
  var T = document.getElementById("sparkTooltipExtraRow"), C = document.getElementById("sparkTooltipTurnover"), E = document.getElementById("sparkTooltipAmt"), M = C ? C.parentElement : null, P = E ? E.parentElement : null;
  function k(D) {
    return D >= 1e8 ? (D / 1e8).toFixed(2) + "亿" : (D / 1e4).toFixed(0) + "万";
  }
  var F = qr(_e), A = "";
  if (!F)
    M && (M.style.display = "block"), C && (C.textContent = f.toPct ? f.toPct.toFixed(2) + "%" : "0.00%"), f.amt && (A = "成交额: " + k(f.amt));
  else if (M && (M.style.display = "none"), f.amt)
    A = "成交额: " + k(f.amt);
  else if (Ue >= 0 && vt.length > Ue) {
    var B = vt[Ue] - (Ue ? vt[Ue - 1] : 0);
    B > 0 && (A = "成交量: " + (B >= 1e8 ? (B / 1e8).toFixed(2) + "亿" : B >= 1e4 ? (B / 1e4).toFixed(1) + "万" : String(B)));
  }
  T && (T.style.display = !F || A ? "block" : "none"), P && (P.style.display = A ? "block" : "none", E && (E.textContent = A));
  var V = document.getElementById("sparkTooltipFlowBox");
  if (!Mr(_e) && he && he.length > 0) {
    V && (V.style.display = "block");
    for (var U = null, b = 0; b < he.length; b++)
      if (he[b].mIdx === f.mIdx) {
        U = he[b];
        break;
      }
    if (!U)
      for (var z = 1 / 0, b = 0; b < he.length; b++) {
        var I = Math.abs(he[b].mIdx - f.mIdx);
        I < z && (z = I, U = he[b]);
      }
    if (U) {
      let D = function(W, $) {
        var R = document.getElementById(W);
        R && (R.textContent = Un($), R.style.color = $ >= 0 ? "#f04438" : "#12b76a");
      };
      D("sparkTipMain", U.main), D("sparkTipSuper", U.super), D("sparkTipLarge", U.large), D("sparkTipMid", U.mid), D("sparkTipSmall", U.small);
    }
  } else
    V && (V.style.display = "none");
  a !== d && (Al(a), sn(Rt, At, a));
}
function sn(e, t, n) {
  var r = jn("--text", "#d1d5db", document.getElementById("sparkModalCanvas")), l = jn("--muted", "#8b93a3", document.getElementById("sparkModalCanvas")), o = jn("--border-soft", "rgba(127,140,160,.18)", document.getElementById("sparkModalCanvas")), i = l;
  Rt = e, At = t || [];
  var s = document.getElementById("sparkModalCanvas");
  if (!s) return;
  var a = document.getElementById("sparkFlowRetry");
  a && (a.style.display = "none");
  var c = Jn(s), u = c.ctx, p = c.w, d = c.h;
  if (u.fillStyle = In(s), u.fillRect(0, 0, p, d), !e || e.length < 1) return;
  var f = Gr > 0 ? Gr : e[0], y = 58, v = 65, x = 25, m = 35, h = p - y - v, g = d - x - m, w = Mr(_e), _ = _e.indexOf(".HK") >= 0, T = /\.US$/.test(_e), C = _e === "N225" || _e === "KS11", E = C || T ? 390 : _ ? 330 : 240;
  C && (w = !0);
  var M = (!vt.length || !vt.some(function(ne) {
    return ne > 0;
  })) && (!t.length || !t.some(function(ne) {
    return ne > 0;
  })), P, k, F, A, B;
  w && M ? (k = 0, A = 0, F = 0, B = 0, P = g) : M ? (k = g * 0.78, F = 0, B = 0, P = g - k - 8, A = x + P + 8) : w ? (k = 0, A = 0, P = g * 0.72, F = g * 0.28, B = x + P + 4) : (P = g * 0.54, k = g * 0.24, A = x + P + 8, F = g * 0.22 - 14, B = A + k + 6);
  for (var V = 0, U = 0, b = 0; b < e.length; b++) {
    var z = e[b] - f;
    z > V && (V = z), z < U && (U = z);
  }
  var I = Math.max(V, -U) * 1.15;
  I < 1e-3 && (I = f * 5e-3 || 0.01);
  var D = f - I, W = f + I, $ = x + P - (f - D) / (W - D) * P, R = vt.length > 0 ? vt[vt.length - 1] : 0, re = lr > 0 ? lr : 0.01, H = document.getElementById("sparkModalTurnoverVal");
  H && (H.textContent = lr ? lr.toFixed(2) + "%" : "0.00%");
  var Z = document.getElementById("sparkModalPriceInfo");
  if (Z && e.length > 0) {
    var q = e[e.length - 1], de = q - f, ke = f > 0 ? de / f * 100 : 0;
    Z.innerHTML = '<span style="color:' + (de >= 0 ? "#f04438" : "#12b76a") + '">' + q.toFixed(2) + " (" + (de >= 0 ? "+" : "") + ke.toFixed(2) + "%)</span>";
  }
  me = [];
  for (var ve = T ? "us" : C ? "global" : _ ? "hk" : "cn", b = 0; b < e.length; b++) {
    var Se = Dc[b], ae = Lc(Se, ve);
    ae < 0 && (ae = e.length > 1 ? Math.round(b / (e.length - 1) * E) : b);
    var pe = R > 0 && lr > 0 ? vt[b] / R * lr : 0, ge = y + ae / E * h, se = x + P - (e[b] - D) / (W - D) * P, Ee = x + P - pe / re * P * 0.85;
    me.push({ x: ge, y: se, yTo: Ee, v: e[b], toPct: pe, amt: t[b], rawTime: Se, mIdx: ae });
  }
  u.strokeStyle = o, u.lineWidth = 1;
  for (var G = 0; G < 5; G++) {
    var X = x + G * P / 4;
    u.beginPath(), u.moveTo(y, X), u.lineTo(p - v, X), u.stroke();
  }
  if (me.length > 0) {
    var ye = x + P, Ke = e[e.length - 1], Fe = Ke > f ? "rgba(239,68,68,0.12)" : Ke < f ? "rgba(34,197,94,0.12)" : "rgba(139,147,163,0.18)";
    u.beginPath(), u.moveTo(me[0].x, me[0].y);
    for (var oe = 1; oe < me.length; oe++)
      u.lineTo(me[oe].x, me[oe].y);
    u.lineTo(me[me.length - 1].x, ye), u.lineTo(me[0].x, ye), u.closePath(), u.fillStyle = Fe, u.fill();
  }
  u.strokeStyle = i, u.setLineDash([4, 4]), u.beginPath(), u.moveTo(y, $), u.lineTo(p - v, $), u.stroke(), u.setLineDash([]);
  var ce = $;
  if (ce > x + P - 10 && (ce = x + P - 10), ce < x + 12 && (ce = x + 12), me.length > 1 && lr > 0 && !qr(_e)) {
    u.strokeStyle = "#a855f7", u.lineWidth = 1.2, u.beginPath(), u.moveTo(me[0].x, me[0].yTo);
    for (var b = 1; b < me.length; b++)
      u.lineTo(me[b].x, me[b].yTo);
    u.stroke();
  }
  for (var b = 0; b < me.length - 1; b++) {
    var Ot = me[b].v >= f || me[b + 1].v >= f ? "#f04438" : "#12b76a";
    u.beginPath(), u.strokeStyle = Ot, u.lineWidth = 1.5, u.moveTo(me[b].x, me[b].y), u.lineTo(me[b + 1].x, me[b + 1].y), u.stroke();
  }
  var Je = A + k / 2, rt = 1e4;
  function qt(ne) {
    return Je - ne / rt * (k / 2);
  }
  if (!w && k > 0)
    if (u.strokeStyle = o, u.lineWidth = 1, u.strokeRect(y, A, h, k), u.strokeStyle = i, u.setLineDash([4, 4]), u.beginPath(), u.moveTo(y, Je), u.lineTo(p - v, Je), u.stroke(), u.setLineDash([]), he && he.length > 0) {
      let ne = function(te, Ne, pt, ll) {
        u.strokeStyle = Ne, u.lineWidth = pt, ll ? u.setLineDash([5, 3]) : u.setLineDash([]), u.beginPath();
        for (var er = !1, Fn = 0; Fn < he.length; Fn++) {
          var un = he[Fn];
          if (!(un.mIdx < 0)) {
            var $l = y + un.mIdx / E * h, He = qt(un[te]);
            er ? u.lineTo($l, He) : (u.moveTo($l, He), er = !0);
          }
        }
        u.stroke(), u.setLineDash([]);
      };
      for (var Ve = 0, oe = 0; oe < he.length; oe++) {
        var je = he[oe];
        St.main && Math.abs(je.main) > Ve && (Ve = Math.abs(je.main)), St.super && Math.abs(je.super) > Ve && (Ve = Math.abs(je.super)), St.large && Math.abs(je.large) > Ve && (Ve = Math.abs(je.large)), St.mid && Math.abs(je.mid) > Ve && (Ve = Math.abs(je.mid)), St.small && Math.abs(je.small) > Ve && (Ve = Math.abs(je.small));
      }
      Ve < 1e4 && (Ve = 1e4), rt = Ve * 1.15, St.small && ne("small", "#12b76a", 1.2, !1), St.mid && ne("mid", "#38bdf8", 1.2, !1), St.large && ne("large", "#f97316", 1.6, !1), St.super && ne("super", "#f04438", 1.8, !1), St.main && ne("main", "#facc15", 2.8, !0), u.textAlign = "right", u.font = "10px sans-serif", u.fillStyle = "#f04438", u.fillText("+" + Un(rt).replace("+", ""), y - 2, A + 10), u.fillStyle = r, u.fillText("0轴", y - 2, Je + 3), u.fillStyle = "#12b76a", u.fillText("-" + Un(rt).replace("+", ""), y - 2, A + k - 2), u.textAlign = "left", u.fillStyle = "#f04438", u.fillText("净流入", p - v + 4, A + 10), u.fillStyle = l, u.fillText("0.00", p - v + 4, Je + 3), u.fillStyle = "#12b76a", u.fillText("净流出", p - v + 4, A + k - 2);
    } else {
      var a = document.getElementById("sparkFlowRetry");
      a && (a.style.display = $t ? "block" : "none");
      var dt = document.getElementById("sparkFlowErrText");
      dt && $t && (dt.textContent = "资金流拉取失败: " + $t), u.fillStyle = $t ? "#f04438" : l, u.font = "11px sans-serif", u.textAlign = "center", u.fillText($t ? "资金流拉取失败" : "正在拉取主力资金流向数据...", y + h / 2, A + k / 2 + 4);
    }
  if (F > 0) {
    for (var at = 0, Ze = null, b = 0; b < t.length; b++)
      t[b] > at && (at = t[b]);
    if (!(at > 0) && vt.length) {
      Ze = new Array(vt.length);
      for (var b = 0; b < vt.length; b++)
        Ze[b] = vt[b] - (b ? vt[b - 1] : 0), Ze[b] > at && (at = Ze[b]);
    }
    if (at > 0) {
      let ne = function(te) {
        return te >= 1e8 ? (te / 1e8).toFixed(1) + "亿" : te >= 1e4 ? (te / 1e4).toFixed(0) + "万" : String(Math.round(te));
      };
      for (var qe = Math.max(1, h / E * 0.75), b = 0; b < me.length; b++) {
        var wt = me[b], lt = Ze ? Ze[b] : wt.amt, jt = lt / at * F * 0.88, Qe = b === 0 ? f : e[b - 1];
        u.fillStyle = wt.v >= Qe ? "rgba(239,68,68,0.90)" : "rgba(34,197,94,0.90)", u.fillRect(wt.x - qe / 2, B + F - jt, qe, jt);
      }
      u.strokeStyle = o, u.lineWidth = 1, u.beginPath(), u.moveTo(y, B - 3), u.lineTo(p - v, B - 3), u.stroke(), u.fillStyle = l, u.font = "9px sans-serif", u.textAlign = "right";
      for (var Te = [[1, ne(at)], [0.5, ne(at / 2)], [0, "0"]], Ht = 0; Ht < Te.length; Ht++) {
        var ie = B + F - Te[Ht][0] * F * 0.88;
        u.fillText(Te[Ht][1], y - 2, ie + 3);
      }
      u.textAlign = "left";
    }
  }
  u.textAlign = "right", u.fillStyle = r, u.font = "11px sans-serif";
  for (var G = 0; G < 5; G++) {
    var Ie = W - G * (W - D) / 4, X = x + G * P / 4;
    Math.abs(X - ce) < 16 || u.fillText(Ie.toFixed(2), y - 2, X + 4);
  }
  u.textAlign = "left";
  for (var kt = f > 0 ? (W - f) / f * 100 : 0, It = f > 0 ? (D - f) / f * 100 : 0, G = 0; G < 5; G++) {
    var Pt = kt - G * (kt - It) / 4, X = x + G * P / 4;
    Math.abs(X - ce) < 18 || (u.fillStyle = Pt >= 0 ? "#f04438" : "#12b76a", u.fillText((Pt >= 0 ? "+" : "") + Pt.toFixed(2) + "%", p - v + 4, X + 4));
  }
  u.fillStyle = r, u.font = "10px sans-serif", u.textAlign = "right", u.fillText("昨收", y - 2, ce - 8), u.fillText(f.toFixed(2), y - 2, ce + 4), u.textAlign = "left", u.fillText("0.00%", p - v + 4, ce + 3);
  var rl = F > 0 ? B + F : k > 0 ? A + k : x + P;
  u.fillStyle = r, u.font = "10px sans-serif", u.textAlign = "center";
  var qn = T ? [{ m: 0, l: "09:30" }, { m: 90, l: "11:00" }, { m: 180, l: "12:00" }, { m: 270, l: "14:00" }, { m: 390, l: "16:00" }] : C ? [{ m: 0, l: "08:00" }, { m: 90, l: "09:30" }, { m: 210, l: "11:30" }, { m: 300, l: "13:00" }, { m: 390, l: "14:30" }] : _ ? [{ m: 0, l: "09:30" }, { m: 75, l: "10:45" }, { m: 150, l: "12:00/13:00" }, { m: 240, l: "14:30" }, { m: 330, l: "16:00" }] : [{ m: 0, l: "09:30" }, { m: 60, l: "10:30" }, { m: 120, l: "11:30/13:00" }, { m: 180, l: "14:00" }, { m: 240, l: "15:00" }];
  if (qn.forEach(function(ne) {
    var te = y + ne.m / E * h;
    u.strokeStyle = o, u.setLineDash([4, 4]), u.beginPath(), u.moveTo(te, x), u.lineTo(te, rl), u.stroke(), u.setLineDash([]), u.fillText(ne.l, te, d - m + 14);
  }), n !== void 0 && n >= 0 && n < me.length) {
    var S = me[n];
    if (u.strokeStyle = "REF", u.lineWidth = 1, u.setLineDash([3, 3]), u.beginPath(), u.moveTo(S.x, x), u.lineTo(S.x, rl), u.stroke(), u.beginPath(), u.moveTo(y, S.y), u.lineTo(p - v, S.y), u.stroke(), u.setLineDash([]), u.fillStyle = S.v >= f ? "#f04438" : "#12b76a", u.beginPath(), u.arc(S.x, S.y, 4, 0, Math.PI * 2), u.fill(), u.strokeStyle = r, u.lineWidth = 1.5, u.beginPath(), u.arc(S.x, S.y, 4, 0, Math.PI * 2), u.stroke(), !w && k > 0 && he && he.length > 0) {
      for (var j = null, Q = 0; Q < he.length; Q++)
        if (he[Q].mIdx === S.mIdx) {
          j = he[Q];
          break;
        }
      if (!j)
        for (var le = 1 / 0, Q = 0; Q < he.length; Q++) {
          var ee = Math.abs(he[Q].mIdx - S.mIdx);
          ee < le && (le = ee, j = he[Q]);
        }
      if (j && St.main) {
        var xe = qt(j.main);
        u.fillStyle = "#facc15", u.beginPath(), u.arc(S.x, xe, 4, 0, Math.PI * 2), u.fill(), u.strokeStyle = r, u.lineWidth = 1.5, u.beginPath(), u.arc(S.x, xe, 4, 0, Math.PI * 2), u.stroke();
      }
    }
  }
}
var Qt = "", jo = null, Xe = [], Cn = -1, Kt = null, Sn = 0, ar = 0, ro = !1, od = 0, id = 0, Ge = [];
function vg() {
  jr = !jr, localStorage.setItem("show5dVolume", jr ? "true" : "false"), zc(), hn(Cn);
}
function zc() {
  var e = document.getElementById("btnToggle5dVol");
  e && (e.textContent = jr ? "📊 成交额: 开" : "📊 成交额: 关", e.style.color = jr ? "#eab308" : "#8b93a3", e.style.borderColor = jr ? "rgba(234,179,8,.4)" : "rgba(255,255,255,.15)");
}
function yu(e) {
  var t = document.getElementById("modal5d");
  if (!t || t.dataset.owner !== "mf" || t.style.display === "none") {
    Kt && (clearInterval(Kt), Kt = null);
    return;
  }
  if (!ni()) {
    if (!e && !xt(Qt)) {
      Kt && (clearInterval(Kt), Kt = null);
      var n = document.getElementById("modal5dUpdateTime");
      n && n.textContent.indexOf("已停止刷新") < 0 && (n.textContent += "（已停止刷新）");
      return;
    }
    var r = Qt;
    Bh(Qt, function(l) {
      if (r === Qt) {
        var o = document.getElementById("modal5dCanvas"), i = Jn(o);
        if (!l || !l.trends || !l.trends.length) {
          jo || (i.ctx.fillStyle = In(o), i.ctx.fillRect(0, 0, i.w, i.h), i.ctx.fillStyle = "#f04438", i.ctx.textAlign = "center", i.ctx.fillText("未能获取到5日分时数据", i.w / 2, i.h / 2));
          return;
        }
        jo = l, qh(l), hn(-1);
        var s = document.getElementById("modal5dUpdateTime");
        s && (s.textContent = "更新时间：" + (/* @__PURE__ */ new Date()).toLocaleTimeString() + (xt(Qt) ? "" : "（已停止刷新）"));
      }
    });
  }
}
function gg(e, t) {
  document.querySelectorAll("#sparkModal,#klineModal,#modal5d").forEach(function(i) {
    i.dataset.owner !== "mf" && i.remove();
  }), Qt = e, Cn = -1, jo = null, Xe = [], ar = 0;
  var n = document.getElementById("modal5d");
  if (!n) {
    n = document.createElement("div"), n.id = "modal5d", n.dataset.owner = "mf", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Uc, n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:920px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="modal5dName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="modal5dCode"></span><span id="modal5dPriceInfo" style="font-size:.85em;font-weight:600;color:var(--text)"></span><span id="modal5dChange5d" style="font-size:.75em;padding:2px 8px;border-radius:4px;font-weight:600"></span></div><div style="display:flex;align-items:center;gap:6px"><button id="btnToggle5dVol" class="kline-btn" onclick="toggle5dVolume()" title="点击开启或关闭下方成交额柱">📊 成交额: 开</button><button onclick="close5DayModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="modal5dCanvas" width="880" height="460" style="display:block;width:100%;cursor:crosshair"></canvas><div id="modal5dTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10"><div style="color:#eab308;font-weight:600;margin-bottom:2px" id="modal5dTipTime"></div><div>价格: <span id="modal5dTipPrice" style="color:#fff;font-weight:700"></span></div><div>当日涨跌幅: <span id="modal5dTipDayPct" style="font-weight:600"></span></div><div>均价: <span id="modal5dTipAvg" style="color:#eab308"></span> | 额: <span id="modal5dTipAmt" style="color:var(--muted)"></span></div></div></div><div style="display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:.75em;margin-top:8px"><span>5日分时走势 · 滚轮缩放 · 拖拽平移 · 双击还原</span><span id="modal5dUpdateTime">更新时间：--:--:--</span></div></div>`, el(n), n.onclick = function(i) {
      i.target === n && e0();
    };
    var r = document.getElementById("modal5dCanvas");
    r.addEventListener("mousemove", function(i) {
      Bi(i, r);
    }), r.addEventListener("mouseleave", function() {
      Cn = -1, document.getElementById("modal5dTooltip").style.display = "none", jo && hn(-1);
    }), r.addEventListener("wheel", function(i) {
      if (i.preventDefault(), !(!Xe || !Xe.length)) {
        var s = r.getBoundingClientRect(), a = i.clientX - s.left, c = 58, u = 65, p = s.width - c - u, d = Math.max(0, Math.min(1, (a - c) / p)), f = Xe.length, y = f - ar, v = Math.max(0, y - Sn), x = v + d * Math.max(0, y - v - 1), m = i.deltaY > 0 ? 1 : -1, h = Math.ceil(Sn * 0.15) || 20, g = Math.max(40, Math.min(f, Sn + m * h)), w = x - d * Math.max(0, g - 1), _ = w + g;
        w < 0 && (w = 0, _ = g), _ > f && (_ = f, w = Math.max(0, f - g)), Sn = g, ar = Math.max(0, Math.round(f - _)), hn(-1), Bi(i, r);
      }
    }, { passive: !1 }), r.addEventListener("dblclick", function(i) {
      i.preventDefault(), !(!Xe || !Xe.length) && (ro = !1, Sn = Xe.length, ar = 0, Cn = -1, document.getElementById("modal5dTooltip").style.display = "none", hn(-1), Bi(i, r));
    }), r.addEventListener("mousedown", function(i) {
      i.button === 0 && (ro = !0, r.style.cursor = "grabbing", od = i.clientX, id = ar);
    }), window.addEventListener("mousemove", function(i) {
      if (!(!ro || !Xe || !Xe.length)) {
        var s = r.getBoundingClientRect(), a = s.width - 58 - 65, c = a / Sn, u = Math.round((i.clientX - od) / c);
        ar = Math.max(0, Math.min(Xe.length - Sn, id + u)), hn(-1);
      }
    }), window.addEventListener("mouseup", function() {
      ro && (ro = !1, r.style.cursor = "crosshair");
    });
  }
  document.getElementById("modal5dName").textContent = t, document.getElementById("modal5dCode").textContent = e, zc(), n.style.display = "flex", Ir(n);
  var l = document.getElementById("modal5dCanvas"), o = Jn(l);
  o.ctx.fillStyle = In(l), o.ctx.fillRect(0, 0, o.w, o.h), o.ctx.fillStyle = "#8b93a3", o.ctx.font = "14px sans-serif", o.ctx.textAlign = "center", o.ctx.fillText("正在拉取 5 日分时数据...", o.w / 2, o.h / 2), yu(!0), Kt && (clearInterval(Kt), Kt = null), xt(Qt) && (Kt = setInterval(function() {
    yu(!1);
  }, 15e3));
}
function qh(e) {
  var t = e.trends || [];
  if (t.length) {
    var n = {}, r = [];
    t.forEach(function(v) {
      var x = v.split(",")[0], m = x.split(" ")[0];
      n[m] || (n[m] = [], r.push(m)), n[m].push(v);
    });
    for (var l = t[t.length - 1].split(","), o = parseFloat(l[2]), i = t[0].split(","), s = parseFloat(i[1]) || parseFloat(i[2]), a = null, c = 0; c < Me.length; c++)
      if (Me[c]._fc === Qt) {
        a = Me[c];
        break;
      }
    var u = s;
    a && typeof a.change_5d == "number" && a.change_5d !== 0 && (u = +(o / (1 + a.change_5d / 100)).toFixed(2));
    for (var p = {}, d = 0; d < r.length; d++) {
      var f = r[d];
      if (d === 0)
        p[f] = u > 0 ? u : s;
      else {
        var y = n[r[d - 1]];
        p[f] = parseFloat(y[y.length - 1].split(",")[2]);
      }
    }
    Xe = [], t.forEach(function(v) {
      var x = v.split(","), m = x[0].trim(), h = m.split(" "), g = h[0], w = h[1] || "", _ = parseFloat(x[1]) || parseFloat(x[2]), T = parseFloat(x[2]), C = parseFloat(x[7]), E = parseFloat(x[5]), M = parseFloat(x[6]) || 0, P = p[g] || T, k = P > 0 ? (T - P) / P * 100 : 0, F = za(M);
      Xe.push({
        dt: m,
        datePart: g,
        timePart: w,
        open: _,
        price: T,
        avg: isNaN(C) ? T : C,
        vol: E,
        amt: M,
        amtStr: F,
        dayPct: k
      });
    }), Sn = Xe.length, ar = 0;
  }
}
function e0() {
  Kt && (clearInterval(Kt), Kt = null);
  var e = document.getElementById("modal5d");
  e && (e.style.display = "none"), Cn = -1;
}
function Bi(e, t) {
  var n = document.getElementById("modal5dTooltip");
  if (!Ge.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = e.clientX - r.left, o = e.clientY - r.top, i = 58, s = 65;
  if (l < i || l > r.width - s) {
    Cn !== -1 && (Cn = -1, n.style.display = "none", hn(-1));
    return;
  }
  for (var a = 0, c = 1 / 0, u = 0; u < Ge.length; u++) {
    var p = Math.abs(Ge[u].x - l);
    p < c && (c = p, a = u);
  }
  var d = Cn;
  Cn = a;
  var f = Ge[a];
  n.style.display = "block";
  var y = n.offsetWidth || 200, v = f.x + 26;
  v + y > r.width - s && (v = f.x - y - 26);
  var x = o - 65;
  x < 10 && (x = 10), n.style.left = v + "px", n.style.top = x + "px";
  var m = f.datePart ? f.datePart.substring(5) : "", h = (m ? m + " " : "") + f.timePart;
  document.getElementById("modal5dTipTime").textContent = h, document.getElementById("modal5dTipPrice").textContent = f.price.toFixed(2);
  var g = document.getElementById("modal5dTipDayPct");
  g.textContent = (f.dayPct >= 0 ? "+" : "") + f.dayPct.toFixed(2) + "%", g.style.color = f.dayPct >= 0 ? "#f04438" : "#12b76a", a !== d && (document.getElementById("modal5dTipAvg").textContent = f.avg > 0 ? f.avg.toFixed(2) : "-", document.getElementById("modal5dTipAmt").textContent = f.amtStr, hn(a));
}
function hn(e) {
  var t = jn("--text", "#d1d5db", document.getElementById("modal5dCanvas")), n = jn("--muted", "#8b93a3", document.getElementById("modal5dCanvas")), r = jn("--border-soft", "rgba(127,140,160,.18)", document.getElementById("modal5dCanvas")), l = document.getElementById("modal5dCanvas");
  if (!(!l || !Xe || !Xe.length)) {
    var o = Jn(l), i = o.ctx, s = o.w, a = o.h;
    i.fillStyle = In(l), i.fillRect(0, 0, s, a);
    var c = Xe.length, u = c - ar, p = Math.max(0, u - Sn), d = Xe.slice(p, u);
    if (d.length) {
      for (var f = Xe[c - 1].price, y = null, v = 0; v < Me.length; v++)
        if (Me[v]._fc === Qt) {
          y = Me[v];
          break;
        }
      var x = Xe[0], m = x && x.open ? x.open : x ? x.price : 0, h = 0, g = m;
      y && typeof y.change_5d == "number" && y.change_5d !== 0 ? (h = y.change_5d, g = +(f / (1 + h / 100)).toFixed(2)) : m > 0 && (h = +((f - m) / m * 100).toFixed(2), g = m);
      var w = h >= 0 ? "#f04438" : "#12b76a", _ = document.getElementById("modal5dPriceInfo");
      _ && (_.innerHTML = '最新价：<b style="color:' + w + ';font-size:1.05em">' + f.toFixed(2) + "</b>");
      var T = document.getElementById("modal5dChange5d");
      T && (T.style.background = h >= 0 ? "rgba(239,68,68,.15)" : "rgba(34,197,94,.15)", T.style.border = "1px solid " + (h >= 0 ? "rgba(239,68,68,.3)" : "rgba(34,197,94,.3)"), T.style.color = w, T.textContent = "5日涨跌幅：" + (h >= 0 ? "+" : "") + h.toFixed(2) + "%");
      var C = 58, E = 65, M = 30, P = 35, k = s - C - E, F = a - M - P, A = jr, B, V, U;
      A ? (B = F * 0.72, V = F * 0.28, U = M + B + 4) : (B = F, V = 0, U = M + B);
      for (var b = 0, z = 0, I = 0; I < d.length; I++) {
        var D = d[I].price - g;
        D > b && (b = D), D < z && (z = D);
      }
      var W = Math.max(b, -z) * 1.12;
      W < 1e-3 && (W = g * 0.01);
      var $ = g - W, R = g + W, re = M + B - (g - $) / (R - $) * B;
      Ge = [];
      for (var H = d.length, I = 0; I < H; I++) {
        var Z = C + I / Math.max(1, H - 1) * k, q = M + B - (d[I].price - $) / (R - $) * B, de = M + B - (d[I].avg - $) / (R - $) * B, ke = Object.assign({}, d[I]);
        ke.x = Z, ke.y = q, ke.yAvg = de, Ge.push(ke);
      }
      i.strokeStyle = r, i.lineWidth = 1;
      for (var ve = 0; ve < 5; ve++) {
        var Se = M + ve * B / 4;
        i.beginPath(), i.moveTo(C, Se), i.lineTo(s - E, Se), i.stroke();
      }
      for (var ae = [], pe = [], ge = "", I = 0; I < Ge.length; I++) {
        var se = Ge[I];
        ge && se.datePart !== ge && (pe.length && ae.push(pe), pe = []), pe.push(se), ge = se.datePart;
      }
      if (pe.length && ae.push(pe), Ge.length > 0) {
        var Ee = M + B;
        i.fillStyle = h >= 0 ? "rgba(239,68,68,0.12)" : "rgba(34,197,94,0.12)", ae.forEach(function(ie) {
          if (ie.length) {
            i.beginPath(), i.moveTo(ie[0].x, Ee), i.lineTo(ie[0].x, ie[0].y);
            for (var Ie = 1; Ie < ie.length; Ie++)
              i.lineTo(ie[Ie].x, ie[Ie].y);
            i.lineTo(ie[ie.length - 1].x, Ee), i.closePath(), i.fill();
          }
        });
      }
      for (var G = [], X = { dateStr: d[0].datePart, startX: Ge[0].x, endX: Ge[0].x }, I = 1; I < H; I++) {
        var ye = d[I - 1].datePart, Ke = d[I].datePart;
        if (Ke !== ye) {
          X.endX = Ge[I - 1].x, G.push(X);
          var Fe = Ge[I].x;
          i.strokeStyle = "rgba(234,179,8,0.45)", i.lineWidth = 1, i.setLineDash([4, 4]), i.beginPath(), i.moveTo(Fe, M), i.lineTo(Fe, M + B + V), i.stroke(), i.setLineDash([]), X = { dateStr: Ke, startX: Fe, endX: Fe };
        } else
          X.endX = Ge[I].x;
      }
      G.push(X), i.font = "11px sans-serif", i.textAlign = "center", i.fillStyle = "#eab308", G.forEach(function(ie) {
        var Ie = (ie.startX + ie.endX) / 2, kt = ie.dateStr ? ie.dateStr.substring(5) : "";
        i.fillText(kt, Ie, M - 8);
      }), i.strokeStyle = "rgba(255,255,255,.35)", i.setLineDash([4, 4]), i.beginPath(), i.moveTo(C, re), i.lineTo(s - E, re), i.stroke(), i.setLineDash([]);
      var oe = re;
      if (oe > M + B - 10 && (oe = M + B - 10), oe < M + 12 && (oe = M + 12), i.strokeStyle = "#eab308", i.lineWidth = 1.2, ae.forEach(function(ie) {
        if (ie.length) {
          i.beginPath(), i.moveTo(ie[0].x, ie[0].yAvg);
          for (var Ie = 1; Ie < ie.length; Ie++)
            i.lineTo(ie[Ie].x, ie[Ie].yAvg);
          i.stroke();
        }
      }), i.strokeStyle = "#38bdf8", i.lineWidth = 1.5, ae.forEach(function(ie) {
        if (ie.length) {
          i.beginPath(), i.moveTo(ie[0].x, ie[0].y);
          for (var Ie = 1; Ie < ie.length; Ie++)
            i.lineTo(ie[Ie].x, ie[Ie].y);
          i.stroke();
        }
      }), A && V > 0) {
        for (var ce = 0, I = 0; I < H; I++)
          d[I].amt > ce && (ce = d[I].amt);
        if (ce > 0)
          for (var Ot = Math.max(1, k / H * 0.9), I = 0; I < H; I++) {
            var se = Ge[I], Je = se.amt / ce * V * 0.88, rt = I === 0 ? g : d[I - 1].price;
            i.fillStyle = se.price >= rt ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", i.fillRect(se.x - Ot / 2, U + V - Je, Ot, Je);
          }
      }
      i.textAlign = "right", i.fillStyle = t, i.font = "11px sans-serif";
      for (var ve = 0; ve < 5; ve++) {
        var qt = R - ve * (R - $) / 4, Se = M + ve * B / 4;
        Math.abs(Se - oe) < 14 || i.fillText(qt.toFixed(2), C - 4, Se + 4);
      }
      i.textAlign = "left";
      for (var Ve = g > 0 ? (R - g) / g * 100 : 0, je = g > 0 ? ($ - g) / g * 100 : 0, ve = 0; ve < 5; ve++) {
        var dt = Ve - ve * (Ve - je) / 4, Se = M + ve * B / 4;
        Math.abs(Se - oe) < 14 || (i.fillStyle = dt >= 0 ? "#f04438" : "#12b76a", i.fillText((dt >= 0 ? "+" : "") + dt.toFixed(2) + "%", s - E + 4, Se + 4));
      }
      i.fillStyle = t, i.font = "10px sans-serif", i.textAlign = "right", i.fillText("5日基准", C - 4, oe - 2), i.fillText(g.toFixed(2), C - 4, oe + 10), i.textAlign = "left", i.fillText("0.00%", s - E + 4, oe + 3);
      var at = Qt.indexOf(".HK") >= 0, Ze = M + B + V;
      i.fillStyle = n, i.font = "10px sans-serif";
      var qe = Sn < Xe.length * 0.75;
      if (!qe)
        G.forEach(function(ie) {
          var Ie = ie.endX - ie.startX;
          if (!(Ie < 35)) {
            var kt = "09:30", It = at ? "12:00/13:00" : "11:30/13:00", Pt = at ? "16:00" : "15:00";
            Qt === "N225" ? (kt = "08:00", It = "10:30/11:30", Pt = "14:30") : Qt === "KS11" ? (kt = "08:00", It = "11:15", Pt = "14:30") : /\.US$/.test(Qt) && (kt = "09:30", It = "12:30", Pt = "16:00"), i.textAlign = "left", i.fillText(kt, ie.startX + 2, Ze + 16), i.textAlign = "center", i.fillText(It, (ie.startX + ie.endX) / 2, Ze + 16), i.textAlign = "right", i.fillText(Pt, ie.endX - 2, Ze + 16);
          }
        });
      else
        for (var wt = 5, lt = 0; lt < wt; lt++) {
          var jt = Math.round(lt / (wt - 1) * (Ge.length - 1)), Qe = Ge[jt];
          if (Qe) {
            var Te = Qe.timePart || "";
            (lt === 0 || lt === wt - 1 || jt > 0 && Qe.datePart !== Ge[jt - 1].datePart) && (Te = (Qe.datePart ? Qe.datePart.substring(5) + " " : "") + Te), i.textAlign = lt === 0 ? "left" : lt === wt - 1 ? "right" : "center";
            var Ht = lt === 0 ? Qe.x + 2 : lt === wt - 1 ? Qe.x - 2 : Qe.x;
            i.fillText(Te, Ht, Ze + 16);
          }
        }
      if (e !== void 0 && e >= 0 && e < Ge.length) {
        var se = Ge[e];
        i.strokeStyle = "rgba(255,255,255,0.6)", i.lineWidth = 1, i.setLineDash([3, 3]), i.beginPath(), i.moveTo(se.x, M), i.lineTo(se.x, Ze), i.stroke(), i.beginPath(), i.moveTo(C, se.y), i.lineTo(s - E, se.y), i.stroke(), i.setLineDash([]), i.fillStyle = n, i.beginPath(), i.arc(se.x, se.y, 4, 0, Math.PI * 2), i.fill(), i.strokeStyle = "#fff", i.lineWidth = 1.5, i.beginPath(), i.arc(se.x, se.y, 4, 0, Math.PI * 2), i.stroke();
      }
    }
  }
}
var J = [], sl = "", Pn = "", Et = 999, Ln = 0, mn = 0, An = 0, nr = !1, ad = 0, sd = 0, en = !1, tt = -1;
function Ri(e) {
  var t = document.getElementById("klineModal");
  t && t.querySelectorAll(".kline-btn").forEach(function(n) {
    var r = n.textContent.trim();
    e === 30 && r === "30天" || e === 60 && r === "60天" || e === 120 && r === "120天" || e >= 999 && r === "全部" ? n.classList.add("active") : n.classList.remove("active");
  });
}
function t0(e, t, n, r) {
  if (document.querySelectorAll("#sparkModal,#klineModal,#modal5d").forEach(function(u) {
    u.dataset.owner !== "mf" && u.remove();
  }), x0(), Pn = e, Et = 999, Ln = 0, nr = !1, en = !1, tt = -1, Hg(e), mn = n || 0, An = r || 0, !mn || !An) {
    for (var l = 0; l < Me.length; l++)
      if (Me[l]._fc === e) {
        mn || (mn = Me[l].float_mcap_yi || 0), An || (An = Me[l].mcap_yi || 0);
        break;
      }
  }
  var o = document.getElementById("klineModal");
  if (!o) {
    o = document.createElement("div"), o.id = "klineModal", o.dataset.owner = "mf", o.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center;" + Uc, o.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;width:90%;max-width:980px;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:1.1em;font-weight:700;color:var(--text)" id="klineModalName"></span><span style="font-size:.8em;color:var(--muted);font-variant-numeric:tabular-nums" id="klineModalCode"></span><span style="font-size:.75em;color:var(--muted)" id="klineIndustry"></span><span style="font-size:.75em;color:var(--muted);margin-left:8px">距今涨跌幅 <span id="sincePctVal" style="font-weight:600">-</span></span><span id="klineFlowHeader" style="font-size:.75em;margin-left:8px;display:none;color:var(--muted)">主力净流入: <span id="klineMainFlowVal" style="font-weight:700">-</span></span></div><div id="klineConcepts" style="font-size:.52em;color:#8b93a5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:12px"></div></div><div style="display:flex;align-items:center;gap:6px;flex-shrink:0"><button class="kline-btn" onclick="setKlineZoom(30, this)">30天</button><button class="kline-btn active" onclick="setKlineZoom(60, this)">60天</button><button class="kline-btn" onclick="setKlineZoom(120, this)">120天</button><button class="kline-btn" onclick="setKlineZoom(999, this)">全部</button><button onclick="closeKlineModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px;" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div></div><div style="position:relative"><canvas id="klineModalCanvas" width="980" height="470" style="display:block;width:100%;cursor:crosshair"></canvas><div id="klineTooltip" style="display:none;position:absolute;background:var(--card);border:1px solid var(--border);border-radius:6px;padding:6px 10px;font-size:.75em;pointer-events:none;white-space:nowrap;z-index:10;color:var(--text)"></div></div><div style="text-align:center;color:var(--muted);font-size:.75em;margin-top:8px">提示：支持滚轮缩放与鼠标拖拽平移历史 K 线 · 双击左键重置</div></div>`, el(o), o.onclick = function(u) {
      u.target === o && xu();
    };
    try {
      o.querySelectorAll(".kline-btn").forEach(function(u) {
        if (!u._mfWired) {
          u._mfWired = 1;
          var p = u.textContent || "", d = p.indexOf("30") >= 0 ? 30 : p.indexOf("60") >= 0 ? 60 : p.indexOf("120") >= 0 ? 120 : 999;
          u.addEventListener("click", function(f) {
            f.stopPropagation(), c0(d, u);
          });
        }
      });
      var i = o.querySelector("button:not(.kline-btn)");
      i && !i._mfWired && (i._mfWired = 1, i.addEventListener("click", function(u) {
        u.stopPropagation(), xu();
      }));
    } catch {
    }
    var s = document.getElementById("klineConcepts");
    s.addEventListener("mouseover", function() {
      this.title = this.scrollWidth > this.clientWidth ? this.textContent : "";
    });
    var a = document.getElementById("klineModalCanvas");
    a.addEventListener("mousemove", function(u) {
      nr || ku(u, a);
    }), a.addEventListener("mouseleave", function() {
      nr || (tt = -1, document.getElementById("klineTooltip").style.display = "none", Lt(J, -1));
    }), a.addEventListener("wheel", function(u) {
      if (u.preventDefault(), !(!J || !J.length)) {
        var p = u.deltaY * (u.deltaMode === 1 ? 33 : u.deltaMode === 2 ? 100 : 1);
        if (!(Math.abs(p) < 12)) {
          var d = Et, f = tt, y = f >= 0 && f < d ? (f + 0.5) / d : 1, v = Math.ceil(d * 0.12) || 3;
          if (Et = Math.max(15, Math.min(J.length, d + (p > 0 ? 1 : -1) * v)), Et !== d) {
            if (y < 1) {
              var x = J.length - Ln - d + f;
              Ln = Math.round(Math.max(0, Math.min(J.length - Et, J.length - x - (1 - y) * Et - 0.5)));
            }
            Ri(Et), nr ? Lt(J, -1) : (tt = -1, ku(u, a));
          }
        }
      }
    }, { passive: !1 }), a.addEventListener("dblclick", function(u) {
      u.preventDefault(), !(!J || !J.length) && (Ln = 0, Et = 999, tt = -1, Ri(999), Lt(J, -1));
    }), a.addEventListener("mousedown", function(u) {
      u.button !== 0 || !J || !J.length || (u.preventDefault(), nr = !0, a.style.cursor = "grabbing", tt = -1, ad = u.clientX, sd = Ln, document.getElementById("klineTooltip").style.display = "none");
    }), window.addEventListener("mousemove", function(u) {
      if (!(!nr || !J || !J.length)) {
        var p = a.getBoundingClientRect(), d = Ac(p.width), f = d / Et, y = Math.round((u.clientX - ad) / f);
        Ln = Math.max(0, Math.min(J.length - Et, sd + y)), Lt(J, -1);
      }
    }), window.addEventListener("mouseup", function() {
      nr && (nr = !1, a.style.cursor = "crosshair");
    });
  }
  document.getElementById("klineModalName").textContent = t, document.getElementById("klineModalCode").textContent = e;
  var c = document.getElementById("klineFlowHeader");
  c && (c.style.display = "none"), o.style.display = "flex", Ir(o), Ri(999), n0(), Ra(e);
}
function Ra(e) {
  var t = document.getElementById("klineModalCanvas");
  if (t) {
    var n = t.getContext("2d");
    n.clearRect(0, 0, t.width, t.height), n.fillStyle = In(t), n.fillRect(0, 0, t.width, t.height);
  }
  sl = sl === e ? sl : "";
  var r = e;
  qo(e).then(function(l) {
    if (r === Pn) {
      if (!l || !l.length) {
        J = [], sl = "";
        var o = document.getElementById("klineModal"), i = document.getElementById("klineModalCanvas");
        if (o && i && o.style.display === "flex") {
          var s = i.getContext("2d");
          s.clearRect(0, 0, i.width, i.height), s.fillStyle = In(i), s.fillRect(0, 0, i.width, i.height), s.fillStyle = "#8b93a3", s.font = "13px sans-serif", s.fillText("日K数据获取失败 (腾讯/代理上游暂不可用), 将每15秒自动重试", 24, 46);
        }
        Vt && clearTimeout(Vt), Vt = setTimeout(function() {
          Vo(e, xt() ? 6e5 : 36e5);
        }, 15e3);
        return;
      }
      J = l, sl = e, tt = -1;
      try {
        window._mfKlineLoadTs = Date.now();
      } catch {
      }
      Et >= 999 && (Et = J.length), Oc(e, mn), Lt(J, -1), Oh(e, function(a) {
        if (r === Pn && a && Object.keys(a).length > 0) {
          var c = !1;
          J.forEach(function(u) {
            var p = u.date.trim(), d = a[p] || a[p.replace(/-/g, "")];
            d ? (u.mainFlow = d.main, u.superFlow = d.super, u.largeFlow = d.large, c = !0) : u.mainFlow = null;
          }), en = c, Lt(J, tt >= 0 ? tt : -1);
        }
      });
    }
  }, function() {
    if (r === Pn) {
      var l = document.getElementById("klineModal"), o = document.getElementById("klineModalCanvas");
      if (l && o && l.style.display === "flex") {
        var i = o.getContext("2d");
        i.fillStyle = In(o), i.fillRect(0, 0, o.width, o.height), i.fillStyle = "#8b93a3", i.font = "13px sans-serif", i.fillText("日K数据获取失败 (腾讯/代理上游暂不可用), 将每15秒自动重试", 24, 46);
      }
      Vt && clearTimeout(Vt), Vt = setTimeout(function() {
        Vo(e, xt() ? 6e5 : 36e5);
      }, 15e3);
    }
  });
}
function xu() {
  document.getElementById("klineModal").style.display = "none", y0();
}
function n0(e) {
  var t = document.getElementById("klineIndustry"), n = document.getElementById("klineConcepts");
  t && (t.textContent = ""), n && (n.textContent = "");
}
function yg(e) {
}
function xg() {
  var e = document.getElementById("settingsModal");
  if (e) {
    e.style.display = "flex", Ir(e);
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
function wg() {
  var e = document.getElementById("settingsModal");
  e && (e.style.display = "none");
}
function kg() {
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
function Sg() {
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
function r0() {
  try {
    if (localStorage.getItem("autoScale") === "false")
      return De.style.zoom ? (De.style.zoom = "", !0) : !1;
    var e = De && De.getBoundingClientRect().width || window.innerWidth, t = Math.round(Math.min(1.25, Math.max(0.5, e / 1920)) * 100) / 100, n = String(t);
    return De.style.zoom !== n ? (De.style.zoom = n, !0) : !1;
  } catch {
    return !1;
  }
}
function Eg(e) {
  localStorage.setItem("autoScale", e ? "true" : "false"), r0() && xn();
}
var l0 = "themeMode";
function ti() {
  return localStorage.getItem(l0) || "dark";
}
function Nc() {
  var e = ti();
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
function Aa() {
  var t, n, r;
  De && De.classList.toggle("theme-light", Nc() === "light"), jg();
  var e = document.getElementById("themeBtn");
  e && (e.title = "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)", e.textContent = { dark: "🌙 夜间", light: "☀️ 白天", auto: "🖥 跟随面板" }[ti()]);
  try {
    ((t = (document.getElementById("sparkModal") || {}).style) == null ? void 0 : t.display) === "flex" && sn(Rt, At, Ue);
  } catch {
  }
  try {
    ((n = (document.getElementById("klineModal") || {}).style) == null ? void 0 : n.display) === "flex" && J.length && Lt(J, tt);
  } catch {
  }
  try {
    ((r = (document.getElementById("modal5d") || {}).style) == null ? void 0 : r.display) === "flex" && hn(Cn);
  } catch {
  }
}
function o0(e) {
  localStorage.setItem(l0, e), Aa();
}
function Tg() {
  var e = ["dark", "light", "auto"];
  o0(e[(e.indexOf(ti()) + 1) % 3]);
}
if (window.matchMedia)
  try {
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", function() {
      ti() === "auto" && Aa();
    });
  } catch {
  }
function Cg() {
  Fc(), xn();
  try {
    var e = document.getElementById("sparkModal");
    e && e.style.display === "flex" && sn(Rt, At, Ue);
  } catch {
  }
  try {
    jo && hn(-1);
  } catch {
  }
  try {
    J.length && Lt(J, tt >= 0 ? tt : -1);
  } catch {
  }
}
window.addEventListener("resize", function() {
  try {
    var e = document.getElementById("klineModal");
    e && e.style.display === "flex" && J.length && Lt(J, tt >= 0 ? tt : -1);
  } catch {
  }
  try {
    var t = document.getElementById("sparkModal");
    t && t.style.display === "flex" && sn(Rt, At, Ue);
  } catch {
  }
});
document.addEventListener("visibilitychange", function() {
  if (!document.hidden)
    try {
      var e = document.getElementById("sparkModal");
      e && e.style.display === "flex" && ha(!1);
      var t = document.getElementById("klineModal");
      t && t.style.display === "flex" && Pn && Date.now() - (window._mfKlineLoadTs || 0) > 6e4 && Ra(Pn);
    } catch {
    }
});
function Mg(e, t) {
  var n = Zn().indexOf(e) < 0, r = tl(n ? ["watchlistAdd", "watchlistAddStock"] : ["watchlistRemove", "watchlistRemoveStock"]);
  if (!r) {
    alert(Wl);
    return;
  }
  Promise.resolve(r.call(Sr.api, e)).then(function() {
    return nl();
  }).catch(function(l) {
    alert((n ? "关注失败: " : "取消关注失败: ") + (l && l.message || l));
  });
}
var Ho = "", Kn = null, ki = "", i0 = "", Tn = { key: "wpct", dir: -1 }, _g = {}, ud = {}, ma = null;
function Bc() {
  var e = document.getElementById("sparkUnderlay");
  e && e.remove();
}
function a0(e) {
  Bc(), ma = null;
  var t = document.getElementById("sparkModal"), n = t ? t.querySelector(":scope > div") : null;
  if (!(!n || t.style.display === "none")) {
    var r = n.cloneNode(!0);
    Array.prototype.forEach.call(r.querySelectorAll("[onclick],[onmouseover],[onmouseout]"), function(a) {
      a.removeAttribute("onclick"), a.removeAttribute("onmouseover"), a.removeAttribute("onmouseout");
    });
    for (var l = n.querySelectorAll("canvas"), o = r.querySelectorAll("canvas"), i = 0; i < l.length && i < o.length; i++)
      try {
        o[i].width = l[i].width, o[i].height = l[i].height, o[i].getContext("2d").drawImage(l[i], 0, 0);
      } catch {
      }
    var s = document.createElement("div");
    s.id = "sparkUnderlay", s.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:" + (vu || 400), s.appendChild(r), el(s), ma = e;
  }
}
function Oa() {
  var e = document.getElementById("etfHoldPop");
  e && e.remove(), Ho = "", Kn = null;
}
function Ig() {
  Sc(_e) && Rc(_e, document.getElementById("sparkModalName").textContent);
}
function Pg(e) {
  Tn.key === e ? Tn.dir = -Tn.dir : (Tn.key = e, Tn.dir = e === "name" ? 1 : -1), Fl();
}
function ul(e) {
  return Tn.key !== e ? "" : Tn.dir < 0 ? "▼" : "▲";
}
function s0() {
  return `<span style="flex:1;min-width:0;cursor:pointer" onclick="ehSortBy('name')">股票 ` + ul("name") + `</span><span style="width:50px;text-align:right;cursor:pointer" onclick="ehSortBy('price')">股价 ` + ul("price") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('pct')">涨跌幅 ` + ul("pct") + `</span><span style="width:54px;text-align:right;cursor:pointer" onclick="ehSortBy('wpct')">占净值 ` + ul("wpct") + `</span><span style="width:60px;text-align:right;cursor:pointer" onclick="ehSortBy('mcap')">总市值 ` + ul("mcap") + "</span>";
}
function Fl() {
  var e = document.getElementById("ehHead"), t = document.getElementById("ehRows");
  if (t) {
    if (e && (e.innerHTML = s0()), Kn === null) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">加载中...</div>';
      return;
    }
    if (!Kn.length) {
      t.innerHTML = '<div style="padding:16px;text-align:center;color:#8b93a5;font-size:12px">未获取到持仓数据</div>';
      return;
    }
    for (var n = Tn.key, r = Tn.dir, l = Kn.slice().sort(function(x, m) {
      if (n === "name") return r * (x.name || "").localeCompare(m.name || "", "zh");
      var h = x[n] == null ? -1 / 0 : x[n], g = m[n] == null ? -1 / 0 : m[n];
      return r * (h - g);
    }), o = "", i = Zn(), s = 0; s < l.length; s++) {
      var a = l[s], c = Pl(a.code), u = c && i.indexOf(c) >= 0, p = a.pct == null ? "--" : (a.pct > 0 ? "+" : "") + a.pct.toFixed(2) + "%", d = a.price == null ? "--" : (+a.price).toFixed(3).replace(/\.?0+$/, ""), f = a.wpct == null ? "--" : (+a.wpct).toFixed(2) + "%", y = a.mcap == null ? "--" : (a.mcap / 1e8).toFixed(0) + "亿", v = a.pct == null ? "#8b93a3" : a.pct > 0 ? "#f04438" : a.pct < 0 ? "#12b76a" : "#8b93a3";
      o += `<div style="display:flex;align-items:center;gap:4px;padding:4px 8px;border-bottom:1px solid var(--border-soft);font-size:12px"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);cursor:pointer" onclick="openKlineModal('` + a.code + "','" + Wn(a.name) + "'," + (a.fmcap == null ? 0 : a.fmcap / 1e8) + "," + (a.mcap == null ? 0 : a.mcap / 1e8) + `)" onmouseover="this.style.color='#f5b83d'" onmouseout="this.style.color='#e6eaf1'" title="点击查看日K图">` + bt(a.name) + Ec(a.code) + ' <span style="color:#8b93a5;font-size:10px">' + a.code + "</span></span>" + (c ? `<span onclick="event.stopPropagation();toggleWatch('` + c + "','" + Wn(a.name) + `')" title="` + (u ? "已关注·点击取消关注" : "点击加入关注") + '" style="width:22px;text-align:center;cursor:pointer;color:' + (u ? "#eab308" : "#8b93a3") + '">👁︎</span>' : '<span style="width:22px"></span>') + '<span style="width:50px;text-align:right;color:var(--text)">' + d + '</span><span style="width:54px;text-align:right;color:' + v + `;cursor:pointer" onclick="event.stopPropagation();openSparkModal('` + c + "','" + Wn(a.name) + "'," + (a.lastClose || 0) + ')" title="点击查看分时图">' + p + '</span><span style="width:54px;text-align:right;color:#c9d0da">' + f + '</span><span style="width:60px;text-align:right;color:#c9d0da">' + y + "</span></div>";
    }
    t.innerHTML = o;
  }
}
function u0(e) {
  var t = Ho === e ? Kn : null;
  if (!(!t || !t.length)) {
    var n = t.map(function(r) {
      return Pl(r.code) ? Ul(Pl(r.code), !0) : "";
    }).filter(Boolean).join(",");
    n && fetch(Da + n + "&_=" + Date.now()).then(function(r) {
      return r.text();
    }).then(function(r) {
      if (Ho === e) {
        var l = {};
        Zo(r).forEach(function(o) {
          l[o._fc] = o;
        }), Kn.forEach(function(o) {
          var i = Pl(o.code), s = l[i];
          s && (o.code = i, o.price = s.price || null, o.pct = s.change_pct, o.lastClose = s.last_close || 0, o.mcap = s.mcap_yi ? s.mcap_yi * 1e8 : o.mcap, o.fmcap = s.float_mcap_yi ? s.float_mcap_yi * 1e8 : null);
        }), Fl();
      }
    }).catch(function() {
    });
  }
}
function Rc(e, t) {
  Oa();
  var n = document.querySelector("#sparkModal > div");
  if (!n) return;
  var r = document.createElement("div");
  r.id = "etfHoldPop", r.style.cssText = "position:absolute;top:0;width:470px;background:#141925;border:1px solid rgba(255,255,255,.18);border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;z-index:20", r.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--border)"><span style="font-weight:700;font-size:13px;color:#fff">' + t + ' <span id="ehTitle" style="color:#8b93a5;font-weight:400;font-size:11px">· 成分股（点击表头切换排序）</span></span><button onclick="closeEtfHoldPop()" style="background:none;border:none;color:#8b93a5;font-size:1.3em;cursor:pointer;padding:0 4px">&times;</button></div><div id="ehHead" style="display:flex;align-items:center;gap:4px;padding:6px 8px;border-bottom:1px solid var(--border);font-size:11px;color:#8b93a5"></div><div id="ehRows" style="flex:1;overflow-y:auto;min-height:0;overscroll-behavior:contain"></div>', n.appendChild(r), Ir(r), r.style.width = "470px";
  var l = n.getBoundingClientRect(), o = l.width / n.offsetWidth || 1, i = l.right + 12, s = window.innerWidth - 470 - 8;
  i > s && (i = Math.max(s, l.left + l.width * 0.45)), r.style.left = (i - l.left) / o + "px", r.style.top = "0", r.style.bottom = "0", Ho = e, i0 = t, Kn = null, ki = "", Tn = { key: "wpct", dir: -1 }, Fl();
  var a = _g[e];
  if (a && Date.now() - a.ts < 3e5) {
    Kn = a.list, ki = a.asof || "", ki && (document.getElementById("ehTitle").textContent = "· 成分股（点击表头切换排序）· " + ki), Fl(), u0(e);
    return;
  }
  if (ud[e]) return;
  delete ud[e], Kn = [], c("持仓数据需本地加速服务, 插件模式下不可用"), Fl();
  function c(u) {
    var p = document.getElementById("ehRows");
    p && (p.innerHTML = '<div style="color:#f04438;padding:8px;font-size:11px">' + u + "</div>");
  }
}
function c0(e, t) {
  t && (t.parentNode.querySelectorAll(".kline-btn").forEach(function(n) {
    n.classList.remove("active");
  }), t.classList.add("active")), !(!J || !J.length) && (Et = e >= 999 ? J.length : Math.min(e, J.length), Ln = 0, Lt(J, -1));
}
function Ai(e, t) {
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
var Wo = !1, Uo = 0, wu = 100, Xr = null, Sl = { endIdx: -1, result: null };
function Ac(e) {
  var t = Wo && Uo > 0 && !!Xr;
  return e - 58 - (t ? 130 : 20);
}
function Fg(e, t, n) {
  Pn === e && (t > 0 && (mn = t), n > 0 && (An = n), J && J.length && (Oc(e, mn), Lt(J, tt >= 0 ? tt : -1)));
}
function Oc(e, t) {
  if (Wo = !1, Uo = 0, Xr = null, wu = 100, Sl.endIdx = -1, Sl.result = null, !(qr(e) || e === "N225" || e === "KS11")) {
    var n = null;
    if (!(t > 0)) {
      for (var r = 0; r < Me.length; r++)
        if (Me[r]._fc === e) {
          n = Me[r];
          break;
        }
    }
    var l = t > 0 ? t : n && n.float_mcap_yi || 0;
    if (!(l <= 0 || !J.length)) {
      var o = n && n.price > 0 ? n.price : J[J.length - 1].close;
      if (!(o <= 0)) {
        Uo = l * 1e8 / o, wu = e.indexOf(".HK") >= 0 ? 1 : 100;
        for (var i = 1 / 0, s = -1 / 0, r = 0; r < J.length; r++)
          J[r].low < i && (i = J[r].low), J[r].high > s && (s = J[r].high);
        s <= i || (Xr = { pMin: i * 0.998, pMax: s * 1.002, bins: 220 }, Wo = !0);
      }
    }
  }
}
function f0(e) {
  if (!Wo || !Xr || e < 0 || e >= J.length) return null;
  if (Sl.endIdx === e) return Sl.result;
  for (var t = Xr, n = t.bins, r = (t.pMax - t.pMin) / n, l = new Float32Array(n), o = 0; o <= e; o++) {
    var i = J[o], s = (i.vol || 0) * wu;
    if (!(s <= 0 || i.high <= 0)) {
      var a = Math.min(1, s / Uo);
      if (!(a <= 0)) {
        for (var c = 0; c < n; c++) l[c] *= 1 - a;
        var u, p, d, f;
        i.high <= i.low ? (d = i.close, f = 0, u = p = Math.max(0, Math.min(n - 1, Math.round((d - t.pMin) / r)))) : (d = i.amt > 0 ? i.amt / s : (i.open + i.close + i.high + i.low) / 4, d < i.low ? d = i.low : d > i.high && (d = i.high), f = i.high - i.low, u = Math.max(0, Math.floor((i.low - t.pMin) / r)), p = Math.min(n - 1, Math.ceil((i.high - t.pMin) / r)));
        for (var y = 0, c = u; c <= p; c++) {
          var v = t.pMin + (c + 0.5) * r, x = f === 0 ? 1 : 1 - Math.abs(v - d) / f;
          x > 0 && (y += x);
        }
        if (y > 0)
          for (var m = a / y, c = u; c <= p; c++) {
            var h = t.pMin + (c + 0.5) * r, g = f === 0 ? 1 : 1 - Math.abs(h - d) / f;
            g > 0 && (l[c] += g * m);
          }
      }
    }
  }
  for (var w = 0, _ = 0, T = 0, C = J[e].close, c = 0; c < n; c++)
    if (!(l[c] <= 0)) {
      w += l[c];
      var v = t.pMin + (c + 0.5) * r;
      _ += l[c] * v, v <= C && (T += l[c]);
    }
  if (w <= 0) return null;
  for (var E = 0, M = 0, P = 0, c = 0; c < n; c++)
    if (E += l[c], M === 0 && E >= w * 0.05 && (M = t.pMin + (c + 0.5) * r), E >= w * 0.95) {
      P = t.pMin + (c + 0.5) * r;
      break;
    }
  var k = { dist: l, profit: T / w, avgCost: _ / w, p05: M, p95: P, binW: r };
  return Sl.endIdx = e, Sl.result = k, k;
}
function ku(e, t) {
  var n = document.getElementById("klineTooltip");
  if (!J || !J.length) {
    n.style.display = "none";
    return;
  }
  var r = t.getBoundingClientRect(), l = 58, o = Ac(r.width), i = e.clientX - r.left, s = tt;
  if (i < l || i > l + o) {
    tt = -1, n.style.display = "none", s !== -1 && Lt(J, -1);
    return;
  }
  var a = J.length - Ln, c = Math.max(0, a - Et), u = J.slice(c, a);
  if (u.length) {
    var p = o / u.length, d = Math.floor((i - l) / p);
    d = Math.max(0, Math.min(u.length - 1, d)), tt = d, n.style.display = "block";
    var f = i - 215;
    f < 5 && (f = i + 15);
    var y = e.clientY - r.top - 80;
    if (y < 10 && (y = 10), n.style.left = f + "px", n.style.top = y + "px", d !== s) {
      var v = u[d], x = c + d, m = x > 0 ? J[x - 1].close : v.open, h = v.close - m, g = m > 0 ? (h / m * 100).toFixed(2) : "0.00", w = v.amt || 0, _ = za(w), T = "";
      if (en && v.mainFlow != null) {
        var C = v.mainFlow >= 0 ? "#f04438" : "#12b76a";
        T = '<div>主力净流入: <span style="color:' + C + ';font-weight:700">' + Un(v.mainFlow) + "</span></div>";
      }
      n.innerHTML = "<div>日期: " + v.date + "</div><div>开盘: " + v.open.toFixed(2) + " 收盘: " + v.close.toFixed(2) + "</div><div>最高: " + v.high.toFixed(2) + " 最低: " + v.low.toFixed(2) + '</div><div>涨跌: <span style="color:' + (h >= 0 ? "#f04438" : "#12b76a") + '">' + (h >= 0 ? "+" : "") + g + "%</span></div><div>成交额: " + _ + "</div>" + T, Lt(J, d);
    }
  }
}
function Lt(e, t) {
  var n = jn("--text", "#d1d5db", document.getElementById("klineModalCanvas")), r = jn("--muted", "#8b93a3", document.getElementById("klineModalCanvas")), l = jn("--border-soft", "rgba(127,140,160,.18)", document.getElementById("klineModalCanvas")), o = r, i = document.getElementById("klineModalCanvas");
  if (!i) return;
  var s = Jn(i), a = s.ctx, c = s.w, u = s.h;
  if (a.fillStyle = In(i), a.fillRect(0, 0, c, u), !e || !e.length) return;
  var p = e.length - Ln, d = Math.max(0, p - Et), f = e.slice(d, p), y = Ai(5, e).slice(d, p), v = Ai(10, e).slice(d, p), x = Ai(20, e).slice(d, p), m = e[e.length - 1].close, h = document.getElementById("sincePctVal");
  if (t >= 0 && t < f.length) {
    var g = f[t].close;
    if (m > 0 && g > 0) {
      var w = (m - g) / g * 100;
      h && (h.style.color = w >= 0 ? "#f04438" : "#12b76a", h.textContent = (w >= 0 ? "+" : "") + w.toFixed(2) + "%");
    } else h && (h.style.color = r, h.textContent = "-");
  } else
    h && (h.style.color = r, h.textContent = "-");
  var _ = document.getElementById("klineFlowHeader"), T = document.getElementById("klineMainFlowVal");
  if (_ && (_.style.display = en ? "inline" : "none"), en && T) {
    var C = t >= 0 && t < f.length ? f[t].mainFlow : f.length ? f[f.length - 1].mainFlow : null;
    C != null ? (T.textContent = Un(C), T.style.color = C >= 0 ? "#f04438" : "#12b76a") : (T.textContent = "-", T.style.color = r);
  }
  var E = 58, M = 25, P = 35, k = Wo && Uo > 0 && !!Xr, F = k ? 12 : 20, A = 118, B = 0, V = 0;
  k && (B = c - F - A + 6, V = A - 12);
  var U = c - E - F - (k ? A : 0), b = u - M - P, z = Pn === "N225" || Pn === "KS11";
  z && (en = !1);
  for (var I = 1 / 0, D = -1 / 0, W = 0, $ = 0, R = 0; R < f.length; R++)
    if (f[R].low < I && (I = f[R].low), f[R].high > D && (D = f[R].high), f[R].amt > W && (W = f[R].amt), en && f[R].mainFlow != null) {
      var re = Math.abs(f[R].mainFlow);
      re > $ && ($ = re);
    }
  I === D && (I -= 1, D += 1);
  var H, Z, q, de, ke;
  en ? (H = b * 0.54, Z = b * 0.22, de = M + H + 6, q = b * 0.24 - 10, ke = de + Z + 4) : W > 0 ? (H = b * 0.72, Z = 0, de = 0, q = b * 0.28, ke = M + H + 4) : (H = b, Z = 0, de = 0, q = 0, ke = 0);
  var ve = q > 0 ? ke + q : M + H;
  function Se(le) {
    return M + H - (le - I) / (D - I) * H;
  }
  a.strokeStyle = l, a.lineWidth = 1;
  for (var ae = 0; ae < 5; ae++) {
    var pe = M + ae * H / 4;
    a.beginPath(), a.moveTo(E, pe), a.lineTo(E + U, pe), a.stroke();
  }
  a.strokeStyle = "GRID";
  var ge = en ? de - 3 : ke - 2;
  a.beginPath(), a.moveTo(0, ge), a.lineTo(E + U, ge), a.stroke(), en && (a.beginPath(), a.moveTo(0, ke - 2), a.lineTo(E + U, ke - 2), a.stroke());
  for (var se = U / f.length, Ee = Math.max(1, se * 0.72), R = 0; R < f.length; R++) {
    var G = f[R], X = E + R * se + se / 2, ye = G.close >= G.open, Ke = ye ? "#f04438" : "#12b76a";
    a.strokeStyle = Ke, a.lineWidth = 1.2, a.beginPath(), a.moveTo(X, Se(G.high)), a.lineTo(X, Se(G.low)), a.stroke();
    var Fe = Se(G.open), oe = Se(G.close);
    a.fillStyle = Ke, a.fillRect(X - Ee / 2, Math.min(Fe, oe), Ee, Math.max(1, Math.abs(Fe - oe)));
  }
  var ce = de + Z / 2, Ot = ($ > 0 ? $ : 1e4) * 1.15;
  function Je(le) {
    return ce - le / Ot * (Z / 2 * 0.9);
  }
  if (en && Z > 0) {
    a.strokeStyle = l, a.lineWidth = 1, a.strokeRect(E, de, U, Z), a.strokeStyle = o, a.setLineDash([4, 4]), a.beginPath(), a.moveTo(E, ce), a.lineTo(E + U, ce), a.stroke(), a.setLineDash([]);
    for (var R = 0; R < f.length; R++) {
      var G = f[R], X = E + R * se + se / 2;
      if (G.mainFlow != null) {
        var rt = Je(G.mainFlow), qt = G.mainFlow >= 0 ? rt : ce, Ve = Math.max(1, Math.abs(ce - rt));
        a.fillStyle = G.mainFlow >= 0 ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", a.fillRect(X - Ee / 2, qt, Ee, Ve);
      }
    }
    a.textAlign = "right", a.font = "10px sans-serif", a.fillStyle = "#f04438", a.fillText("+" + Un(Ot).replace("+", ""), E - 4, de + 10), a.fillStyle = n, a.fillText("主力", E - 4, ce + 3), a.fillStyle = "#12b76a", a.fillText("-" + Un(Ot).replace("+", ""), E - 4, de + Z - 2), a.font = "9px sans-serif", a.textAlign = "right", a.fillStyle = r, a.fillText("净流入", E - 4, de + 21), a.fillText("净流出", E - 4, de + Z - 14), a.textAlign = "left", a.fillText("0", E + 4, ce + 3);
  }
  if (W > 0 && q > 0) {
    a.strokeStyle = l, a.lineWidth = 1, a.strokeRect(E, ke, U, q);
    for (var R = 0; R < f.length; R++) {
      var G = f[R], X = E + R * se + se / 2, ye = G.close >= G.open, je = G.amt / W * q * 0.88;
      a.fillStyle = ye ? "rgba(239,68,68,0.85)" : "rgba(34,197,94,0.85)", a.fillRect(X - Ee / 2, ke + q - je, Ee, je);
    }
    a.textAlign = "right", a.font = "10px sans-serif", a.fillStyle = r, a.fillText(za(W), E - 4, ke + 10), a.fillText("0", E - 4, ke + q - 2), a.font = "9px sans-serif", a.textAlign = "right", a.fillStyle = r, a.fillText("成交额", E - 4, ke + 21);
  }
  function dt(le, ee) {
    a.strokeStyle = ee, a.lineWidth = 1.5, a.beginPath();
    for (var xe = !1, ne = 0; ne < le.length; ne++)
      if (le[ne] != null) {
        var te = E + ne * se + se / 2, Ne = Se(le[ne]);
        xe ? a.lineTo(te, Ne) : (a.moveTo(te, Ne), xe = !0);
      }
    a.stroke();
  }
  dt(y, "#eab308"), dt(v, "#38bdf8"), dt(x, "#a855f7"), a.textAlign = "right", a.fillStyle = n, a.font = "11px sans-serif";
  for (var ae = 0; ae < 5; ae++)
    a.fillText((D - ae * (D - I) / 4).toFixed(2), E - 4, M + ae * H / 4 + 4);
  a.textAlign = "center", a.font = "10px sans-serif", a.fillStyle = n;
  for (var at = Math.max(1, Math.floor(f.length / 4)), R = 0; R < f.length; R += at)
    a.fillText(f[R].date, E + R * se + se / 2, u - P + 14);
  if (k) {
    var Ze = d + (t >= 0 && t < f.length ? t : f.length - 1), qe = f0(Ze);
    if (qe) {
      var wt = e[Ze].close, lt = Xr, jt = lt.bins;
      a.fillStyle = "GRID", a.fillRect(B, M, V, H);
      for (var Qe = 0, Te = 0; Te < jt; Te++)
        qe.dist[Te] > Qe && (Qe = qe.dist[Te]);
      if (Qe > 0)
        for (var je = Math.max(1, H * qe.binW / (D - I)), Te = 0; Te < jt; Te++) {
          var Ht = qe.dist[Te];
          if (!(Ht <= 0)) {
            var ie = lt.pMin + (Te + 0.5) * qe.binW;
            if (!(ie < I || ie > D)) {
              var Ie = Se(ie), kt = Ht / Qe * (V - 4);
              a.fillStyle = ie <= wt ? "rgba(239,68,68,.82)" : "rgba(34,197,94,.82)", a.fillRect(B + 2, Ie - je / 2, kt, Math.max(1, je - 0.5));
            }
          }
        }
      a.strokeStyle = "rgba(250,204,21,.75)", a.lineWidth = 1, a.setLineDash([3, 3]);
      var It = Se(qe.avgCost);
      It >= M && It <= M + H && (a.beginPath(), a.moveTo(B, It), a.lineTo(B + V, It), a.stroke(), a.textAlign = "right", a.font = "9px sans-serif", a.fillStyle = "#facc15", a.fillText("成本 " + qe.avgCost.toFixed(2), B + V - 2, It - 3)), a.setLineDash([]), a.textAlign = "center", a.font = "10px sans-serif", a.fillStyle = r, a.fillText("筹码分布", B + V / 2, M + 13);
      var Pt = M + H;
      a.fillStyle = n, a.fillText("获利 " + (qe.profit * 100).toFixed(1) + "%", B + V / 2, Pt + 15), a.fillText("成本 " + qe.avgCost.toFixed(2), B + V / 2, Pt + 30), a.font = "9px sans-serif", a.fillText("90%[" + qe.p05.toFixed(2) + "~" + qe.p95.toFixed(2) + "]", B + V / 2, Pt + 44);
    }
  }
  var rl = (k ? B + V : c - 10) - 59, qn = M + H + 58;
  a.textAlign = "center", a.font = "9px sans-serif";
  function S(le, ee) {
    qn <= u - 6 && (a.fillStyle = ee || r, a.fillText(le, rl, qn)), qn += 13;
  }
  if (An > 0 && S("总市值 " + (An < 1e4 ? An.toFixed(0) + "亿" : (An / 1e4).toFixed(2) + "万亿"), n), mn > 0 && S("流通市值 " + (mn < 1e4 ? mn.toFixed(0) + "亿" : (mn / 1e4).toFixed(2) + "万亿"), n), t >= 0 && t < f.length) {
    var G = f[t], X = E + t * se + se / 2, j = Se(G.close);
    a.strokeStyle = "REF", a.lineWidth = 1, a.setLineDash([4, 4]), a.beginPath(), a.moveTo(X, M), a.lineTo(X, ve), a.stroke(), a.beginPath(), a.moveTo(E, j), a.lineTo(k ? B + V : c - F, j), a.stroke(), a.setLineDash([]);
    var Q = G.close >= G.open ? "#f04438" : "#12b76a";
    if (a.fillStyle = Q, a.beginPath(), a.arc(X, j, 4.5, 0, Math.PI * 2), a.fill(), a.strokeStyle = n, a.lineWidth = 2, a.beginPath(), a.arc(X, j, 4.5, 0, Math.PI * 2), a.stroke(), en && Z > 0 && G.mainFlow != null) {
      var rt = Je(G.mainFlow);
      a.fillStyle = "#facc15", a.beginPath(), a.arc(X, rt, 4, 0, Math.PI * 2), a.fill(), a.strokeStyle = n, a.lineWidth = 1.5, a.beginPath(), a.arc(X, rt, 4, 0, Math.PI * 2), a.stroke();
    }
  }
}
function bg(e, t) {
  t && t.stopPropagation();
  var n = JSON.parse(localStorage.getItem("pinnedStocks") || "[]"), r = n.indexOf(e);
  r >= 0 ? n.splice(r, 1) : n.unshift(e), localStorage.setItem("pinnedStocks", JSON.stringify(n)), xn();
}
function Dg() {
  var e = document.getElementById("addStockInput").value, t = Pl(e);
  if (!t) {
    alert("无法识别代码: " + e);
    return;
  }
  if (Zn().indexOf(t) >= 0) {
    alert(t + " 已在自选中");
    return;
  }
  var n = tl(["watchlistAdd", "watchlistAddStock"]);
  if (!n) {
    alert(Wl);
    return;
  }
  Promise.resolve(n.call(Sr.api, t, void 0, ze ? Vl(ze) : null)).then(function() {
    return document.getElementById("addStockInput").value = "", nl();
  }).catch(function(r) {
    alert("添加失败: " + (r && r.message || r));
  });
}
var Si = !1;
function Su() {
  Me.length ? (document.getElementById("refreshTime").innerHTML = "数据日 " + La() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + '（拉取失败） <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', kc()) : document.getElementById("tableWrap").innerHTML = '<div class="loading-text">行情获取失败，请检查网络后刷新</div>';
}
function jc() {
  if (!Si) {
    Si = !0;
    var e = Zn();
    zh(), Lh(e).then(function(t) {
      if (Si = !1, Ko(), !t.length) {
        Su();
        return;
      }
      var n = {};
      t.forEach(function(r) {
        n[r._fc] = r;
      }), Me = [], e.forEach(function(r) {
        var l = n[r];
        l && Me.push(l);
      }), Ic(), xn(), v0(), document.getElementById("stockCount").textContent = Me.length + "只", document.getElementById("refreshTime").innerHTML = "数据日 " + La() + "<br>更新 " + (/* @__PURE__ */ new Date()).toLocaleTimeString() + ' <span id="tradeStatus" style="display:inline-flex;align-items:center;gap:4px"></span>', kc(), Hh(Me).then(function() {
        xn();
      });
    }).catch(function() {
      Si = !1, Ko(), Su();
    });
  }
}
var lo = "", zr = null, Oi = !1, Eu = !1, ji = "";
function Lg() {
  try {
    return (localStorage.getItem("wl.fuyaoKey") || "").trim();
  } catch {
    return "";
  }
}
function cd(e) {
  return /\.(SH|SZ|BJ)$/i.test(e || "");
}
function fd() {
  var e = document.getElementById("newsModalFoot");
  e && (e.textContent = ji === "fuyao" ? "数据来自 fuyao 分时新闻 · 点击标题跳转原文" : "数据来自东方财富 · 资讯点击标题跳转原文");
}
function zg(e, t) {
  var n = document.getElementById("newsModal");
  n || (n = document.createElement("div"), n.id = "newsModal", n.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200;background:rgba(0,0,0,.75);align-items:center;justify-content:center", n.innerHTML = `<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;max-width:96vw;max-height:84vh;display:flex;flex-direction:column;position:relative;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)" id="newsModalTitle"></span><button onclick="closeNewsModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer;padding:0 4px" onmouseover="this.style.color='var(--onchip)'" onmouseout="this.style.color='#8b93a3'">&times;</button></div><div id="newsModalBody" style="flex:1;min-height:0;font-size:12.5px"></div><div id="newsModalFoot" style="text-align:center;color:var(--muted);font-size:.7em;margin-top:6px">数据来自东方财富 · 资讯点击标题跳转原文</div></div>`, el(n), n.onclick = function(o) {
    o.target === n && d0();
  }), document.getElementById("newsModalTitle").textContent = (t || e) + " · 个股资讯", lo = e, zr = null, Oi = !1, Eu = !1, ji = "", n.style.display = "flex", Ir(n), Lr();
  var r = Lg();
  if (cd(e) && r)
    ji = "fuyao", fd(), fetch("https://fuyao.aicubes.cn/api/news/stock/timeline-list?thscode=" + encodeURIComponent(e) + "&offset=first&size=60", { cache: "no-cache", headers: { "X-api-key": r } }).then(function(o) {
      return o.json();
    }).then(function(o) {
      if (lo !== e) return;
      var i = o && o.code === 0 && o.data || null, s = i && i.items || [];
      function a(c) {
        return ("0" + c).slice(-2);
      }
      zr = s.map(function(c) {
        var u = c.publish_time_ms ? new Date(c.publish_time_ms) : null, p = u ? u.getFullYear() + "-" + a(u.getMonth() + 1) + "-" + a(u.getDate()) + " " + a(u.getHours()) + ":" + a(u.getMinutes()) : "";
        return {
          title: c.title || "",
          url: c.jump_url || "",
          date: p,
          source: c.source || "",
          type: c.type === 100 ? "公告" : c.type === 2 ? "研报" : "新闻"
        };
      }), Lr();
    }).catch(function() {
      lo === e && (zr = [], Oi = !0, Lr());
    });
  else if (cd(e))
    Eu = !0, Lr();
  else {
    ji = "em", fd();
    var l = Kl();
    fetch(l + "/astock/emnews?code=" + encodeURIComponent(e), { cache: "no-cache" }).then(function(o) {
      return o.json();
    }).then(function(o) {
      lo === e && (zr = o && o.items || [], Lr());
    }).catch(function() {
      lo === e && (zr = [], Oi = !0, Lr());
    });
  }
}
function Lr() {
  var e = document.getElementById("newsModalBody");
  if (!e) return;
  if (e.style.display = "block", Eu) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 12px;line-height:1.9">A股资讯已切换 <span style="color:#38bdf8">fuyao 分时新闻</span> 源，需配置 API Key：<br>点右上角齿轮「设置 → fuyao API Key」填入并保存<br><span style="color:#697186;font-size:11px">Key 在 fuyao.aicubes.cn 申请；未配置时港美股仍走数据代理</span></div>';
    return;
  }
  if (zr === null) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">加载中...</div>';
    return;
  }
  if (Oi) {
    e.innerHTML = '<div style="color:#f04438;text-align:center;padding:24px 0">拉取失败，请稍后重试</div>';
    return;
  }
  var t = zr;
  if (!t.length) {
    e.innerHTML = '<div style="color:var(--muted);text-align:center;padding:24px 0">暂无相关资讯</div>';
    return;
  }
  var n = [], r = {};
  t.forEach(function(v) {
    var x = (v.date || "").split(" ")[0] || "--";
    r[x] || (r[x] = [], n.push(x)), r[x].push(v);
  });
  var l = ["日", "一", "二", "三", "四", "五", "六"];
  function o(v, x) {
    var m = /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).getFullYear() + "/" + v + " 12:00:00"), h = isNaN(m) ? "" : " 周" + l[m.getDay()];
    return bt(v) + h + ' <span style="color:var(--muted);font-weight:400">' + x + "条</span>";
  }
  function i(v) {
    var x = v.type === "公告", m = v.type === "研报", h = x ? "background:rgba(56,189,248,.15);color:#38bdf8" : m ? "background:rgba(167,139,250,.15);color:#a78bfa" : "background:rgba(234,179,8,.12);color:#eab308", g = (v.date || "").split(" ")[1] || "", w = v.source ? '<span style="color:#697186;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11em">' + bt(v.source) + "</span>" : "", _ = v.url ? '<a href="' + bt(v.url) + `" target="_blank" rel="noopener" style="display:block;color:var(--text);text-decoration:none;line-height:1.45;margin-top:2px;font-size:11.5px" onmouseover="this.style.color='#38bdf8'" onmouseout="this.style.color='#e6eaf1'">` + bt(v.title) + "</a>" : '<div style="color:var(--text);line-height:1.45;margin-top:2px;font-size:11.5px">' + bt(v.title) + "</div>";
    return '<div style="padding:7px 2px;border-bottom:1px solid #1d2430"><div style="display:flex;align-items:baseline;gap:6px;min-width:0"><span style="flex:none;font-size:10px;padding:1px 6px;border-radius:8px;' + h + '">' + (x ? "公告" : m ? "研报" : "新闻") + '</span><span style="flex:none;font-size:10.5px;color:var(--muted);font-variant-numeric:tabular-nums">' + bt(g) + "</span>" + w + "</div>" + _ + "</div>";
  }
  var s = document.getElementById("newsModal"), a = s.firstElementChild;
  a.style.width = Math.min(1100, window.innerWidth * 0.96) + "px", e.style.display = "flex", e.style.gap = "12px", e.style.overflow = "hidden";
  var c = Math.ceil(t.length / 2) || 1, u = [];
  n.forEach(function(v) {
    for (var x = r[v], m = Math.max(1, Math.min(x.length, c)), h = 0; h < x.length; h += m) {
      var g = x.slice(h, h + m);
      u.push({ day: v, items: g, cnt: g.length });
    }
  });
  var p = [[], []], d = 0;
  u.forEach(function(v) {
    var x = d >= c ? 1 : 0;
    p[x].push(v), d += v.cnt;
  });
  function f(v) {
    return v.map(function(x) {
      return '<div style="text-align:center;font-size:11.5px;font-weight:700;color:#eab308;padding:2px 0 6px;position:sticky;top:-6px;background:var(--card)">' + o(x.day, x.cnt) + "</div>" + x.items.map(i).join("");
    }).join("");
  }
  function y(v, x) {
    return '<div style="flex:1 1 0;min-width:0;min-height:0;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;' + (x ? "padding-left:12px;border-left:1px solid var(--border)" : "padding-right:12px;border-right:1px solid var(--border)") + '">' + v + "</div>";
  }
  e.innerHTML = y(f(p[0]), !1) + y(f(p[1]), !0);
}
function d0() {
  var e = document.getElementById("newsModal");
  e && (e.style.display = "none");
}
function p0() {
  try {
    var e = JSON.parse(localStorage.getItem("priceAlertsFired") || "{}");
    return e && typeof e == "object" && !Array.isArray(e) ? e : {};
  } catch {
    return {};
  }
}
function h0() {
  if (window.Notification && Notification.permission === "default")
    try {
      Notification.requestPermission();
    } catch {
    }
}
function Hc() {
  var e = Object.keys(Zr()).length, t = document.getElementById("alertCnt");
  t && (t.textContent = e ? "(" + e + ")" : "");
  var n = document.getElementById("alertBtn");
  n && n.classList.toggle("on", e > 0);
}
function Ng(e, t, n) {
  var r = Zr(), l = parseFloat(n);
  r[e] || (r[e] = {}), isNaN(l) || l <= 0 ? delete r[e][t] : r[e][t] = l, !r[e].hi && !r[e].lo && delete r[e], wc(r), h0();
}
function Bg(e) {
  var t = Zr();
  delete t[e], wc(t), Wc();
}
function Rg() {
  var e = document.getElementById("alertModal");
  e || (e = document.createElement("div"), e.id = "alertModal", e.style.cssText = "display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:210;background:rgba(0,0,0,.75);align-items:center;justify-content:center", e.innerHTML = '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px 18px;width:92%;max-width:560px;max-height:80vh;display:flex;flex-direction:column;box-shadow:0 24px 80px rgba(0,0,0,.45)"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span style="font-size:1.02em;font-weight:700;color:var(--text)">🔔 到价提醒 <span style="font-size:.72em;color:var(--muted);font-weight:400">触发时横幅+浏览器通知(页面需保持打开)</span></span><button onclick="closeAlertModal()" style="background:none;border:none;color:var(--muted);font-size:1.5em;cursor:pointer">&times;</button></div><div id="alertRows" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;font-size:12px"></div></div>', el(e), e.onclick = function(t) {
    t.target === e && m0();
  }), Wc(), e.style.display = "flex", Ir(e);
}
function m0() {
  var e = document.getElementById("alertModal");
  e && (e.style.display = "none");
}
function Wc() {
  var e = document.getElementById("alertRows");
  if (e) {
    var t = Zr(), n = Zn(), r = {};
    Me.forEach(function(i) {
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
      for (var s = t[i] || {}, a = null, c = 0; c < Me.length; c++)
        if (Me[c]._fc === i) {
          a = Me[c];
          break;
        }
      var u = a && a.price ? a.price.toFixed(2) : "--", p = bt(r[i] || i);
      o += '<div style="display:flex;align-items:center;gap:6px;padding:6px 2px;border-bottom:1px solid var(--border-soft)"><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + p + ' <span style="color:var(--muted);font-size:10px">' + bt(i) + '</span> <b style="color:var(--text);font-variant-numeric:tabular-nums">' + u + '</b></span><input type="number" step="any" value="' + (s.hi || "") + `" placeholder="上限" onchange="setAlert('` + Wn(i) + `','hi',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (s.hi && a && a.price >= s.hi ? "rgba(239,68,68,.6)" : "var(--border)") + ';color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><input type="number" step="any" value="' + (s.lo || "") + `" placeholder="下限" onchange="setAlert('` + Wn(i) + `','lo',this.value)" style="width:86px;box-sizing:border-box;background:var(--card);border:1px solid ` + (s.lo && a && a.price <= s.lo ? "rgba(34,197,94,.6)" : "var(--border)") + `;color:var(--text);padding:4px 6px;border-radius:5px;font-size:11.5px;outline:none"><span onclick="removeAlert('` + Wn(i) + `')" title="删除提醒" style="width:24px;text-align:center;cursor:pointer;color:var(--muted)" onmouseover="this.style.color='#f04438'" onmouseout="this.style.color='#8b93a3'">&#10005;</span></div>`;
    }), e.innerHTML = o;
  }
}
function v0() {
  var e = Zr();
  if (Object.keys(e).length) {
    var t = p0(), n = [];
    Me.forEach(function(r) {
      var l = e[r._fc];
      !l || !r.price || (l.hi && r.price >= l.hi ? t[r._fc] !== "hi" && (t[r._fc] = "hi", n.push(r._fc + " 触及上限 " + l.hi + "（现价 " + r.price + "）")) : t[r._fc] === "hi" && r.price < l.hi && delete t[r._fc], l.lo && r.price <= l.lo ? t[r._fc] !== "lo" && (t[r._fc] = "lo", n.push(r._fc + " 跌破下限 " + l.lo + "（现价 " + r.price + "）")) : t[r._fc] === "lo" && r.price > l.lo && delete t[r._fc]);
    }), localStorage.setItem("priceAlertsFired", JSON.stringify(t)), n.length && g0(n);
  }
}
var dd = null;
function g0(e) {
  var t = document.getElementById("alertBanner");
  t || (t = document.createElement("div"), t.id = "alertBanner", t.onclick = function() {
    t.style.display = "none";
  }, document.body.appendChild(t)), t.innerHTML = "🔔 " + e.map(function(n) {
    return bt(n);
  }).join("；") + '<span style="float:right;margin-left:12px;opacity:.7">✕</span>', t.style.display = "block", clearTimeout(dd), dd = setTimeout(function() {
    t.style.display = "none";
  }, 6e4), window.Notification && Notification.permission === "granted" && e.forEach(function(n) {
    try {
      new Notification("到价提醒", { body: n });
    } catch {
    }
  });
}
Hc();
Aa();
var oo = null;
function Ko() {
  if (oo && clearTimeout(oo), ni()) {
    oo = setTimeout(Ko, 2e3);
    return;
  }
  if (!xt()) {
    oo = setTimeout(Ko, 6e4);
    return;
  }
  oo = setTimeout(function() {
    jc();
  }, 3e3 + Math.floor(Math.random() * 2001));
}
var Sr = null, De = null;
function el(e) {
  (De || document.body).appendChild(e);
}
function tl(e) {
  for (var t = {}, n = 0; n < e.length; n++)
    if (typeof t[e[n]] == "function") return t[e[n]];
  return null;
}
function Ag() {
  var e = {}, t = e.watchlistGroups ? Promise.resolve(e.watchlistGroups()).catch(function() {
    return null;
  }) : Promise.resolve(null), n = e.watchlistList ? Promise.resolve(e.watchlistList()).catch(function() {
    return null;
  }) : Promise.resolve(null);
  return Promise.all([t, n]).then(function(r) {
    var l = r[0] && r[0].groups || [], o = r[1] || {}, i = o.symbols || o.list || [];
    du = {};
    var s = [], a = {};
    l.forEach(function(f) {
      !f || !f.name || (du[f.name] = f.id, a[f.name] = { name: f.name, codes: [] }, s.push(a[f.name]));
    });
    function c(f) {
      return String(typeof f == "string" ? f : f && (f.symbol || f.code) || "").toUpperCase();
    }
    function u(f) {
      if (f && typeof f == "object") {
        if (Array.isArray(f.group_ids)) return f.group_ids.map(function(y) {
          return String(y);
        });
        if (f.group_id != null) return [String(f.group_id)];
        if (f.groupId != null) return [String(f.groupId)];
        if (f.group != null) return [String(f.group)];
      }
      return [];
    }
    var p = {};
    l.forEach(function(f) {
      f && f.id != null && (p[String(f.id)] = a[f.name]);
    });
    var d = [];
    i.forEach(function(f) {
      var y = c(f);
      !y || d.indexOf(y) >= 0 || (d.push(y), u(f).forEach(function(v) {
        var x = p[v];
        x && x.codes.indexOf(y) < 0 && x.codes.push(y);
      }));
    }), d.length && (Ao = d), Hn = s, ze && !_r(ze) && (ze = null);
  });
}
function nl() {
  return Ag().then(function() {
    ei(), xn();
  });
}
var Ei = null;
function Og() {
  if (Ei) return Ei;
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
            var s = i.selectorText, a = s === "html.dark" || s === ".dark" || s === "html.dark:root", c = s === ":root" || s === "html" || s === ":root:root" || s === "html:root";
            if (!(!a && !c))
              for (var u = 0; u < i.style.length; u++) {
                var p = i.style[u];
                p.charCodeAt(0) !== 45 || p.charCodeAt(1) !== 45 || (a ? (t[p] = i.style.getPropertyValue(p).trim(), n = !0) : e[p] = i.style.getPropertyValue(p).trim());
              }
          }
        }
    }
  } catch {
  }
  return n && (Ei = { light: e, dark: t }), Ei;
}
function jg() {
  if (De) {
    var e = Og(), t = e ? Nc() === "light" ? e.light : e.dark : null, n = [["--base", "--bg"], ["--surface", "--card"], ["--border", "--border"], ["--fg-primary", "--text"], ["--fg-muted", "--muted"], ["--bull", "--up"], ["--bear", "--down"]];
    if (t && t["--base"]) {
      for (var r = 0; r < n.length; r++) {
        var l = t[n[r][0]];
        l && De.style.setProperty(n[r][1], "hsl(" + l + ")");
      }
      t["--fg-primary"] && De.style.setProperty("--hover", "hsl(" + t["--fg-primary"] + " / 0.06)"), t["--border"] && De.style.setProperty("--border-soft", "hsl(" + t["--border"] + " / 0.55)");
    } else
      for (var o = ["--bg", "--card", "--border", "--text", "--muted", "--up", "--down", "--hover", "--border-soft"], i = 0; i < o.length; i++) De.style.removeProperty(o[i]);
  }
}
var Vt = null;
function Vo(e, t) {
  Vt = null;
  var n = document.getElementById("klineModal");
  if (!(!n || n.dataset.owner !== "mf" || n.style.display !== "flex" || e !== Pn)) {
    if (ni()) {
      Vt = setTimeout(function() {
        Vo(e, t);
      }, 3e4);
      return;
    }
    Ra(e), Vt = setTimeout(function() {
      Vo(e, t);
    }, sl === e && J.length ? t : 15e3);
  }
}
function Hg(e) {
  y0(), Vt = setTimeout(function() {
    Vo(e, xt() ? 6e5 : 36e5);
  }, xt() ? 6e5 : 36e5);
}
function y0() {
  Vt && (clearTimeout(Vt), Vt = null);
}
var Hi = null;
function Wg(e) {
  Hi = e;
}
function ni() {
  try {
    if (document.hidden) return !0;
  } catch {
  }
  try {
    if (Hi && (Hi.offsetWidth === 0 || Hi.offsetHeight === 0)) return !0;
  } catch {
  }
  if (!De) return !0;
  try {
    return De.getBoundingClientRect().width < 2;
  } catch {
    return !0;
  }
}
var Ug = [
  ["getPriceAlerts", Zr],
  ["saveAlerts", wc],
  ["exportWatchlist", Jv],
  ["importWatchlistFile", Zv],
  ["dataDateStr", La],
  ["updTradeStatus", kc],
  ["isTradingTime", xt],
  ["isIndexCode", qr],
  ["isNoFlow", Mr],
  ["isEtfCode", Sc],
  ["formatMoneyUnit", za],
  ["saveSessionItem", Qr],
  ["getSessionItem", Na],
  ["themeCardBg", In],
  ["setupHdCanvas", Jn],
  ["getList", Zn],
  ["saveList", tg],
  ["normalizeCode", Pl],
  ["boardTagHtml", Ec],
  ["toTQ", Ul],
  ["parseQuoteText", Zo],
  ["fetchQuotes", Lh],
  ["fetchMarketIndices", zh],
  ["renderIndexBubbles", cu],
  ["openIndexModal", ng],
  ["emJsonp", Nh],
  ["parseTxMinuteResp", fu],
  ["fetchIntraday", Tc],
  ["fetch5DayTrends", Bh],
  ["fetchEastmoney5DayTrends", Rh],
  ["fetchIntradayFundFlow", _c],
  ["fetchRemoteIntradayFundFlow", Ah],
  ["fetchDailyFundFlow", Oh],
  ["fetchRemoteDailyFundFlow", jh],
  ["fetchKline", qo],
  ["enrichMultiDayData", Hh],
  ["toggleDir", rg],
  ["renderToggles", Ic],
  ["toggleCol", lg],
  ["toggleColDD", og],
  ["closeColDD", da],
  ["fmt", Wh],
  ["getDir", Uh],
  ["sortedData", Kh],
  ["buildGridCSS", Vh],
  ["render", xn],
  ["doSort", ig],
  ["loadGroups", ag],
  ["saveGroups", sg],
  ["tspGroupWrites", Pc],
  ["tspGroupId", Vl],
  ["escHtml", bt],
  ["escJs", Wn],
  ["groupByName", _r],
  ["renderGroupBar", ei],
  ["updateTableH", Fc],
  ["selectGroup", $h],
  ["createGroup", ug],
  ["renameGroup", cg],
  ["deleteGroup", fg],
  ["openBatchAddDialog", dg],
  ["closeBatchAdd", pa],
  ["batchToggleAll", pg],
  ["batchUpdateCount", Qh],
  ["batchAddConfirm", hg],
  ["loadSpark", Gh],
  ["drawSpark", Xh],
  ["loadKlineThumb", bc],
  ["drawKlineThumb", mu],
  ["formatFlowMoney", Un],
  ["toggleFlowLine", Yh],
  ["updateHeaderFlowValues", Al],
  ["getMinuteIndex", Lc],
  ["refreshSparkData", ha],
  ["retrySparkFlow", Jh],
  ["bringModalFront", Ir],
  ["openSparkModal", Ba],
  ["closeSparkModal", gu],
  ["onSparkHover", Zh],
  ["drawBigSpark", sn],
  ["toggle5dVolume", vg],
  ["update5dVolBtn", zc],
  ["refresh5DayData", yu],
  ["open5DayModal", gg],
  ["parseAndPrepare5DayData", qh],
  ["close5DayModal", e0],
  ["on5DayHover", Bi],
  ["draw5DayChart", hn],
  ["syncKlineBtnState", Ri],
  ["openKlineModal", t0],
  ["loadKlineData", Ra],
  ["closeKlineModal", xu],
  ["loadKlineBoards", n0],
  ["loadKlineEvents", yg],
  ["openSettingsModal", xg],
  ["closeSettingsModal", wg],
  ["saveProxyBase", kg],
  ["saveFuyaoKey", Sg],
  ["applyAutoScale", r0],
  ["toggleAutoScale", Eg],
  ["getThemeMode", ti],
  ["resolvedTheme", Nc],
  ["applyTheme", Aa],
  ["setThemeMode", o0],
  ["cycleTheme", Tg],
  ["redrawForScaleChange", Cg],
  ["toggleWatch", Mg],
  ["removeSparkUnderlay", Bc],
  ["sparkFreezeUnderlay", a0],
  ["closeEtfHoldPop", Oa],
  ["sparkNameClick", Ig],
  ["ehSortBy", Pg],
  ["ehArrow", ul],
  ["ehHeaderHtml", s0],
  ["renderEtfHoldRows", Fl],
  ["applyEtfQuotes", u0],
  ["openEtfHoldPop", Rc],
  ["setKlineZoom", c0],
  ["calcMA", Ai],
  ["klineCandleAreaW", Ac],
  ["initChipDist", Oc],
  ["computeChipDist", f0],
  ["onKlineHover", ku],
  ["drawKlineChart", Lt],
  ["togglePin", bg],
  ["addStock", Dg],
  ["showFetchError", Su],
  ["loadData", jc],
  ["openNewsModal", zg],
  ["renderNewsBody", Lr],
  ["closeNewsModal", d0],
  ["getAlertFired", p0],
  ["requestNotifyPermission", h0],
  ["updateAlertBadge", Hc],
  ["setAlert", Ng],
  ["removeAlert", Bg],
  ["openAlertModal", Rg],
  ["closeAlertModal", m0],
  ["renderAlertRows", Wc],
  ["checkPriceAlerts", v0],
  ["fireAlertBanner", g0],
  ["scheduleNextRefresh", Ko]
], Uc = "--card:var(--tf-surface,#1a2029);--border:var(--mf-border,rgba(255,255,255,.10));--text:var(--tf-fg,#e6eaf1);--muted:var(--tf-muted,#8b93a3);--onchip:#fff;--up:#ef4444;--down:#22c55e;--accent:#8b5cf6", Kg = "#klineModal .kline-btn,#modal5d .kline-btn{background:rgba(255,255,255,.08);color:#8b93a3;border:1px solid rgba(255,255,255,.15);border-radius:4px;padding:2px 8px;font-size:.72em;cursor:pointer;transition:.15s}#klineModal .kline-btn:hover,#klineModal .kline-btn.active,#modal5d .kline-btn.active{background:#f04438;color:#fff;border-color:#f04438}";
function x0() {
  try {
    if (!document.getElementById("wl-charts-style")) {
      var e = document.createElement("style");
      e.id = "wl-charts-style", e.textContent = Kg, document.head.appendChild(e);
    }
  } catch {
  }
  try {
    De = document.body;
  } catch {
  }
  try {
    var t = { closeSparkModal: 1, toggleFlowLine: 1, retrySparkFlow: 1, sparkNameClick: 1, setKlineZoom: 1, closeKlineModal: 1 };
    Ug.forEach(function(n) {
      t[n[0]] && (window[n[0]] = n[1]);
    });
  } catch {
  }
}
const $o = (() => {
  try {
    const e = localStorage.getItem("moneyflow.api");
    if (e) return e.replace(/\/+$/, "");
  } catch {
  }
  return location.protocol + "//" + (location.hostname || "127.0.0.1") + ":8911";
})(), Vg = 12, pd = [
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
], w0 = {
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
}, k0 = {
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
function $g(e, t) {
  const n = e ? w0 : k0;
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
function Qg(e) {
  let t = 0, n = 0, r = 0;
  const l = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());
  if (l) {
    const o = l[1];
    o.length === 3 ? (t = parseInt(o[0] + o[0], 16), n = parseInt(o[1] + o[1], 16), r = parseInt(o[2] + o[2], 16)) : (t = parseInt(o.slice(0, 2), 16), n = parseInt(o.slice(2, 4), 16), r = parseInt(o.slice(4, 6), 16));
  } else {
    const o = /rgba?\(([^)]+)\)/i.exec(e);
    if (!o) return null;
    const i = o[1].split(",").map((s) => parseFloat(s));
    if (i.length < 3 || i.slice(0, 3).some((s) => isNaN(s))) return null;
    t = i[0], n = i[1], r = i[2];
  }
  return (0.2126 * t + 0.7152 * n + 0.0722 * r) / 255;
}
const K = {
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
function hd() {
  const e = /* @__PURE__ */ new Date(), t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 690 || n >= 780 && n <= 905;
}
function Gg(e) {
  return !(document.hidden || e && (e.offsetWidth === 0 || e.offsetHeight === 0));
}
function Kc(e) {
  if (e == null || isNaN(e)) return "--";
  const t = e / 1e8;
  return (t >= 0 ? "+" : "") + t.toFixed(2) + "亿";
}
function md(e) {
  return e == null || isNaN(e) ? "--" : (e >= 0 ? "+" : "") + e.toFixed(2) + "%";
}
function Xg(e) {
  return e == null || isNaN(e) ? "--" : e.toFixed(2);
}
function hs(e) {
  const t = new Date(e * 1e3), n = (r) => (r < 10 ? "0" : "") + r;
  return n(t.getHours()) + ":" + n(t.getMinutes());
}
function S0(e, t, n) {
  const r = t - e || 1, l = r / n, o = Math.pow(10, Math.floor(Math.log(l) / Math.LN10)), i = l / o, s = (i < 1.5 ? 1 : i < 3 ? 2 : i < 7 ? 5 : 10) * o, a = Math.floor(e / s) * s, c = [];
  for (let u = a; u <= t + s * 1e-3; u += s) c.push(u);
  return c;
}
function Tu(e) {
  if (!/^\d{6}$/.test(e)) return e;
  if (e.startsWith("920")) return e + ".BJ";
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? e + ".SH" : t === "4" || t === "8" ? e + ".BJ" : e + ".SZ";
}
function Yg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  return t === "6" || t === "9" || t === "5" ? "sh" + e : t === "4" || t === "8" ? "bj" + e : "sz" + e;
}
async function Jg(e) {
  try {
    t0(Tu(e.code), e.name, 0, 0);
  } catch (t) {
    console.error("打开日K失败", t);
    return;
  }
  try {
    const t = await fetch($o + "/astock/tencent_quote?list=" + Yg(e.code), { cache: "no-cache" }).then((r) => r.json()), n = Zo(t && t.raw || "")[0];
    n && (n.float_mcap_yi || n.mcap_yi) && Fg(Tu(e.code), n.float_mcap_yi || 0, n.mcap_yi || 0);
  } catch {
  }
}
function Zg(e) {
  const t = e.price && e.pct != null ? e.price / (1 + e.pct / 100) : 0;
  try {
    Ba(Tu(e.code), e.name, t);
  } catch (n) {
    console.error("打开分时失败", n);
  }
}
function qg(e) {
  if (!/^\d{6}$/.test(e)) return e;
  const t = e[0];
  let n;
  return t === "6" || t === "5" ? n = "SH" : t === "9" ? n = e.startsWith("920") ? "BJ" : "SH" : t === "4" || t === "8" ? n = "BJ" : n = "SZ", e + "." + n;
}
function vd(e) {
  try {
    window.history.pushState({}, "", e), window.dispatchEvent(new PopStateEvent("popstate"));
  } catch {
    window.location.assign(e);
  }
}
function ms(e, t) {
  if (t === "stock") {
    const n = qg(e.code);
    try {
      localStorage.setItem("last_stock:stock-analysis", JSON.stringify({ symbol: n, name: e.name }));
    } catch {
    }
    vd("/stock-analysis");
    return;
  }
  vd(t === "industry" ? "/industry-analysis" : "/concept-analysis");
}
function il(e, t, n = "f62") {
  const r = {
    stock: "m%3A0%2Bt%3A6%2Cm%3A0%2Bt%3A80%2Cm%3A1%2Bt%3A2%2Cm%3A1%2Bt%3A23",
    industry: "m%3A90%2Bt%3A2",
    concept: "m%3A90%2Bt%3A3"
  }, l = "b2884a393a59ad64002292a3e90d46a5";
  return new Promise((o, i) => {
    const s = "cbMF" + Date.now() + Math.floor(Math.random() * 1e4), a = document.createElement("script");
    a.referrerPolicy = "no-referrer", a.id = s;
    let c = !1;
    const u = () => {
      clearTimeout(p);
      const d = document.getElementById(s);
      d && d.remove();
      try {
        delete window[s];
      } catch {
      }
    }, p = setTimeout(() => {
      c || (c = !0, u(), i(new Error("push2test 超时")));
    }, 1e4);
    window[s] = (d) => {
      if (c) return;
      c = !0, u();
      const f = d && d.data || {}, y = (f.diff || []).map((v) => ({
        code: String(v.f12 || ""),
        name: String(v.f14 || ""),
        price: v.f2 === "-" ? null : +v.f2,
        pct: v.f3 === "-" ? null : +v.f3,
        main: v.f62 === "-" ? null : +v.f62,
        ratio: v.f184 === "-" ? null : +v.f184,
        main5: v.f164 === "-" ? null : +v.f164
      })).filter((v) => v.code);
      o({ total: f.total || y.length, rows: y, ts: Math.floor(Date.now() / 1e3), metric: n });
    }, a.onerror = () => {
      c || (c = !0, u(), i(new Error("push2test 网络不可达")));
    }, a.src = "https://push2test.eastmoney.com/api/qt/clist/get?pn=1&pz=100&po=" + t + "&np=1&fltt=2&invt=2&fid=" + n + "&fs=" + r[e] + "&fields=f12,f14,f2,f3,f62,f184,f164,f174&ut=" + l + "&cb=" + s + "&_=" + Date.now(), document.body.appendChild(a);
  });
}
async function al(e, t = 12e3) {
  const n = new AbortController(), r = setTimeout(() => n.abort(), t);
  try {
    const l = await fetch($o + e, { signal: n.signal, cache: "no-store" });
    if (l.status === 502) {
      const o = await l.json().catch(() => ({}));
      throw new Error(o.error || "上游不可达");
    }
    if (!l.ok) throw new Error("HTTP " + l.status);
    return await l.json();
  } catch (l) {
    throw (l == null ? void 0 : l.name) === "AbortError" || /Failed to fetch|NetworkError/i.test(String(l == null ? void 0 : l.message)) ? new Error("数据代理未启动 (" + $o + ")") : l;
  } finally {
    clearTimeout(r);
  }
}
function ey(e) {
  const t = new Date(e * 1e3 + 288e5), n = t.getUTCHours() * 60 + t.getUTCMinutes();
  return n <= 570 ? 0 : n <= 690 ? n - 570 : n <= 779 ? 119 : n <= 900 ? 120 + (n - 780) : 239;
}
function rr(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay(), n = e.getHours() * 60 + e.getMinutes(), r = new Date(e);
  if (t === 0 || t === 6 || n < 555)
    do
      r.setDate(r.getDate() - 1);
    while (r.getDay() === 0 || r.getDay() === 6);
  const l = (o) => String(o).padStart(2, "0");
  return `${r.getFullYear()}-${l(r.getMonth() + 1)}-${l(r.getDate())}`;
}
const gd = 96;
function ty(e) {
  const { samples: t, selKeys: n, colors: r, names: l, emptyHint: o, pal: i } = e, s = Y.useRef(null), a = Y.useRef(null), c = Y.useRef(null), u = Y.useRef(null), p = Y.useRef(-1), d = Y.useRef([]), f = Y.useRef(null), y = Y.useRef(null);
  return f.current = e.onToggle || null, Y.useEffect(() => {
    const v = a.current, x = c.current;
    function m() {
      const T = [];
      for (const C of n) {
        const E = [];
        for (const M of t) {
          const P = M.data[C];
          P != null && !isNaN(P) && E.push({ t: M.t, v: P });
        }
        E.length && T.push({ code: C, name: l[C] || C, color: r[C] || "#94a3b8", pts: E });
      }
      return T;
    }
    function h() {
      const T = a.current;
      if (!T) return;
      const C = T.getBoundingClientRect(), E = window.devicePixelRatio || 1, M = C.width > 0 ? C.width : 860, P = C.height > 0 ? C.height : 420;
      T.width = Math.round(M * E), T.height = Math.round(P * E);
      const k = T.getContext("2d");
      k.setTransform(E, 0, 0, E, 0, 0), k.fillStyle = i.card, k.fillRect(0, 0, M, P);
      const F = m();
      if (!F.length) {
        k.fillStyle = i.muted, k.font = "13px sans-serif", k.textAlign = "center", k.textBaseline = "middle", k.fillText(o, M / 2, P / 2), u.current = null;
        return;
      }
      let A = 1 / 0, B = -1 / 0, V = 1 / 0, U = -1 / 0;
      F.forEach((ae) => ae.pts.forEach((pe) => {
        pe.t < A && (A = pe.t), pe.t > B && (B = pe.t), pe.v < V && (V = pe.v), pe.v > U && (U = pe.v);
      }));
      const b = B - A < 60, z = gd, I = 64, D = 16 + z, W = 16, $ = 28, R = M - I - D, re = P - W - $;
      isFinite(V) || (V = -1e8, U = 1e8), V === U && (V -= 1e8, U += 1e8);
      const H = (U - V) * 0.08;
      V -= H, U += H;
      const Z = (ae) => b ? I + R * 0.5 : I + ey(ae) / 239 * R, q = (ae) => W + (U - ae) / (U - V) * re, de = S0(V, U, 5), ke = de.length > 1 ? de[1] - de[0] : 1e8;
      k.font = "11px sans-serif", k.textAlign = "right", k.textBaseline = "middle", de.forEach((ae) => {
        const pe = q(ae);
        k.strokeStyle = i.grid, k.beginPath(), k.moveTo(I, pe), k.lineTo(M - D, pe), k.stroke(), k.fillStyle = i.muted, k.fillText((ae / 1e8).toFixed(ke / 1e8 >= 1 ? 1 : 2), I - 8, pe);
      }), V < 0 && U > 0 && (k.save(), k.setLineDash([4, 4]), k.strokeStyle = i.axisLine, k.beginPath(), k.moveTo(I, q(0)), k.lineTo(M - D, q(0)), k.stroke(), k.restore());
      const ve = p.current, Se = ve >= 0 && F[0] && F[0].pts[ve] ? F[0].pts[ve].t : null;
      if (b)
        k.fillStyle = i.muted, k.font = "12px sans-serif", k.textAlign = "center", k.textBaseline = "top", k.fillText("交易时段每 30s 采样积累曲线 · 当前 " + hs(A) + " 快照", M / 2, W + 4), k.fillText(hs(A), Z(A), P - $ + 8);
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
        ].forEach(([X, ye]) => {
          const Ke = I + X / 239 * R;
          let Fe = "center", oe = Ke;
          if (X === 0)
            Fe = "left", oe = I - 2;
          else if (X === 239)
            Fe = "right", oe = M - D + 2;
          else if (Ke < I + 16 || Ke > M - D - 16) return;
          k.fillStyle = i.muted, k.textAlign = Fe, k.fillText(ye, oe, P - $ + 8), k.strokeStyle = i.gridSoft, k.beginPath(), k.moveTo(Ke, W), k.lineTo(Ke, P - $), k.stroke();
        }), k.textAlign = "center", d.current = [];
        const pe = [];
        F.forEach((X) => {
          const ye = X.pts[X.pts.length - 1];
          pe.push({ code: X.code, name: X.name, color: X.color, v: ye.v, ex: Z(ye.t), ey: q(ye.v) });
        });
        const ge = pe.filter((X) => X.v >= 0).sort((X, ye) => ye.v - X.v).slice(0, 10).sort((X, ye) => X.ey - ye.ey), se = pe.filter((X) => X.v < 0).sort((X, ye) => X.v - ye.v).slice(0, 10).sort((X, ye) => X.ey - ye.ey), Ee = M - z + 8, G = (X, ye, Ke) => {
          const Fe = X.length;
          if (!Fe) return;
          const oe = Math.max(7.5, Math.min(8.5, (Ke - ye) / Fe - 3));
          X.forEach((ce, Ot) => {
            const Je = ye + (Ke - ye) * (Fe === 1 ? 0.5 : (Ot + 0.5) / Fe), rt = y.current === ce.code, qt = y.current != null && !rt;
            k.strokeStyle = ce.color, k.fillStyle = ce.color, k.globalAlpha = rt ? 1 : qt ? 0.3 : 0.4, k.lineWidth = 1, k.beginPath(), k.moveTo(Math.min(ce.ex + 4, Ee - 7), ce.ey), k.lineTo(Ee - 5, Je), k.stroke();
            const je = ce.v >= 0 ? "#f04438" : "#12b76a";
            k.globalAlpha = qt ? 0.3 : 1, k.beginPath(), k.arc(Ee - 3, Je, 2, 0, Math.PI * 2), k.fill(), k.font = (rt ? "bold " : "") + oe.toFixed(1) + "px sans-serif", k.textAlign = "left", k.textBaseline = "middle", k.fillStyle = i.text, k.fillText("· " + ce.name, Ee, Je);
            const dt = k.measureText("· " + ce.name).width;
            k.fillStyle = je, qt || (k.font = "bold " + oe.toFixed(1) + "px sans-serif"), k.fillText((ce.v >= 0 ? "+" : "") + (ce.v / 1e8).toFixed(2) + "亿", Ee + dt + 3, Je), k.globalAlpha = 1, d.current.push({ code: ce.code, x: Ee - 8, y: Je - 8, w: z - 12, h: 16 });
          });
        };
        G(ge, W + 4, W + re * 0.52), G(se, W + re * 0.52 + 8, P - $ - 2), Se != null && (k.save(), k.setLineDash([3, 3]), k.strokeStyle = i.hoverLine, k.beginPath(), k.moveTo(Z(Se), W), k.lineTo(Z(Se), P - $), k.stroke(), k.restore());
      }
      k.save(), k.beginPath(), k.rect(I, 0, R, P - $), k.clip(), F.forEach((ae) => {
        const pe = y.current != null && y.current !== ae.code;
        if (k.globalAlpha = pe ? 0.3 : 1, k.strokeStyle = ae.color, k.fillStyle = ae.color, k.lineWidth = y.current === ae.code ? 2.5 : 1.2, b) {
          const ge = ae.pts[ae.pts.length - 1];
          k.beginPath(), k.arc(Z(ge.t), q(ge.v), 3.5, 0, Math.PI * 2), k.fill();
        } else if (k.beginPath(), ae.pts.forEach((ge, se) => {
          const Ee = Z(ge.t), G = q(ge.v);
          se === 0 ? k.moveTo(Ee, G) : k.lineTo(Ee, G);
        }), k.stroke(), Se != null) {
          let ge = null, se = 1 / 0;
          for (const Ee of ae.pts) {
            const G = Math.abs(Ee.t - Se);
            G < se && (se = G, ge = Ee);
          }
          ge && (k.beginPath(), k.arc(Z(ge.t), q(ge.v), 3, 0, Math.PI * 2), k.fill());
        }
        k.globalAlpha = 1;
      }), k.restore(), u.current = { vis: F, X: Z, single: b };
    }
    function g(T) {
      const C = a.current, E = C.getBoundingClientRect(), M = T.clientX - E.left, P = T.clientY - E.top;
      if (M > E.width - gd) {
        x.style.display = "none";
        const H = d.current.find((q) => M >= q.x && M <= q.x + q.w && P >= q.y && P <= q.y + q.h), Z = H ? H.code : null;
        Z !== y.current && (y.current = Z, h());
        return;
      }
      y.current && (y.current = null, h());
      const k = u.current;
      if (!k || k.single) return;
      const F = a.current, A = F.getBoundingClientRect(), B = T.clientX - A.left, V = k.vis[0].pts;
      let U = -1, b = 1 / 0;
      for (let H = 0; H < V.length; H++) {
        const Z = Math.abs(k.X(V[H].t) - B);
        Z < b && (b = Z, U = H);
      }
      if (U < 0) return;
      p.current = U, h();
      const z = V[U].t, I = k.vis.map((H) => {
        let Z = null, q = 1 / 0;
        for (const de of H.pts) {
          const ke = Math.abs(de.t - z);
          ke < q && (q = ke, Z = de);
        }
        return Z ? { name: H.name, color: H.color, v: Z.v } : null;
      }).filter((H) => H != null).sort((H, Z) => Z.v - H.v);
      let D = '<div style="color:' + i.muted + ';margin-bottom:2px;font-size:9px">' + hs(V[U].t) + " · 累计主力净流入</div>";
      I.forEach((H) => {
        D += '<div style="display:flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums;line-height:1.4"><span style="width:5px;height:5px;border-radius:50%;background:' + H.color + '"></span><span style="max-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + H.name + '</span><span style="margin-left:auto;color:' + (H.v >= 0 ? "#ef4444" : "#22c55e") + '">' + Kc(H.v) + "</span></div>";
      }), x.innerHTML = D, x.style.display = "block";
      const W = x.offsetWidth, $ = x.offsetHeight;
      let R = k.X(V[U].t) + 14;
      R + W > A.width - 8 && (R = k.X(V[U].t) - W - 14);
      let re = T.clientY - A.top - $ / 2;
      re < 6 && (re = 6), re + $ > A.height - 6 && (re = A.height - $ - 6), x.style.left = R + "px", x.style.top = re + "px";
    }
    function w() {
      p.current = -1, y.current = null, x.style.display = "none", h();
    }
    h(), v.addEventListener("mousemove", g), v.addEventListener("mouseleave", w);
    const _ = new ResizeObserver(h);
    return _.observe(s.current), () => {
      v.removeEventListener("mousemove", g), v.removeEventListener("mouseleave", w), _.disconnect();
    };
  }, [t, n, r, l, o, i]), /* @__PURE__ */ N.jsxs("div", { ref: s, style: { position: "relative", flex: "1.7 1 0", minWidth: 0, background: K.card, border: "1px solid " + K.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ N.jsx("canvas", { ref: a, onClick: (v) => {
      const x = v.target.getBoundingClientRect(), m = v.clientX - x.left, h = v.clientY - x.top, g = d.current.find((w) => m >= w.x && m <= w.x + w.w && h >= w.y && h <= w.y + w.h);
      g && f.current && f.current(g.code);
    }, style: { display: "block", width: "100%", height: "100%", cursor: "crosshair" } }),
    /* @__PURE__ */ N.jsx("div", { ref: c, style: {
      display: "none",
      position: "absolute",
      minWidth: 126,
      background: i.tipBg,
      border: "1px solid " + K.border,
      borderRadius: 7,
      padding: "4px 6px",
      fontSize: 9.5,
      pointerEvents: "none",
      zIndex: 10,
      boxShadow: i.tipShadow
    } })
  ] });
}
function yd(e) {
  const { title: t, rows: n, metric: r, kind: l, sel: o, colors: i, onToggle: s, onOpen: a, boardMap: c } = e, u = l !== "stock", p = r === "f164", d = l === "stock", f = p ? d ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px 56px 26px" : d ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.8fr) minmax(72px,1fr) 26px" : l === "industry" ? "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px minmax(64px,0.9fr) 26px" : "20px 10px minmax(88px,1.3fr) 56px 80px minmax(96px,1.1fr) 56px 26px", y = (x) => x == null ? K.muted : x >= 0 ? K.up : K.down, v = {
    display: "grid",
    gridTemplateColumns: f,
    gap: 4,
    alignItems: "center",
    padding: "4px 8px",
    position: "sticky",
    top: 0,
    background: K.card,
    color: K.muted,
    fontSize: 10.5,
    borderBottom: "1px solid " + K.border,
    zIndex: 2
  };
  return /* @__PURE__ */ N.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", border: "1px solid " + K.borderSoft, borderRadius: 10, background: K.card, overflow: "hidden" }, children: [
    /* @__PURE__ */ N.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + K.border, background: K.head }, children: [
      /* @__PURE__ */ N.jsx("span", { style: { fontSize: 11.5, fontWeight: 600, color: t.indexOf("流出") >= 0 ? K.down : K.up }, children: t }),
      /* @__PURE__ */ N.jsxs("span", { style: { fontSize: 10.5, color: K.muted }, children: [
        n.length,
        " 条"
      ] })
    ] }),
    /* @__PURE__ */ N.jsxs("div", { style: { flex: "1 1 auto", overflowY: "auto", minHeight: 0 }, children: [
      /* @__PURE__ */ N.jsxs("div", { style: v, children: [
        /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "#" }),
        /* @__PURE__ */ N.jsx("span", {}),
        /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "名称/代码" }),
        /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "最新价" }),
        /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center", color: p ? K.accent : K.muted, fontWeight: p ? 600 : 400 }, children: p ? "5日主力" : "主力净流入" }),
        !p && /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "主力净流入占比" }),
        /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "涨跌幅" }),
        d && /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "行业" }),
        d && /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "概念" }),
        l === "industry" && /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "涨/跌家数" }),
        /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center" }, children: "曲线" })
      ] }),
      n.length === 0 ? /* @__PURE__ */ N.jsx("div", { style: { textAlign: "center", padding: 16, color: K.muted, fontSize: 12 }, children: "暂无数据" }) : n.map((x, m) => {
        const h = !!o[x.code], g = l === "stock" ? "个股" : l === "industry" ? "行业" : "概念";
        return /* @__PURE__ */ N.jsxs("div", { style: {
          display: "grid",
          gridTemplateColumns: f,
          gap: 4,
          alignItems: "center",
          padding: "4px 8px",
          fontSize: 12,
          borderBottom: "1px solid " + K.borderSoft,
          background: h ? "rgba(139,92,246,.10)" : void 0
        }, children: [
          /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center", color: K.muted, fontVariantNumeric: "tabular-nums" }, children: m + 1 }),
          /* @__PURE__ */ N.jsx("span", { children: /* @__PURE__ */ N.jsx("span", { style: { width: 7, height: 7, borderRadius: "50%", display: "inline-block", background: h ? i[x.code] || "#94a3b8" : "transparent" } }) }),
          /* @__PURE__ */ N.jsxs(
            "span",
            {
              title: d ? "点击查看日K线图" : "查看" + g + "详情",
              onClick: () => d ? Jg(x) : a(x),
              style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", cursor: "pointer" },
              onMouseEnter: (w) => {
                w.currentTarget.style.color = K.accent;
              },
              onMouseLeave: (w) => {
                w.currentTarget.style.color = "";
              },
              children: [
                x.name,
                /^68/.test(x.code) && /* @__PURE__ */ N.jsx("span", { title: "科创板", style: { fontSize: 8, color: "#a78bfa", marginLeft: 2, verticalAlign: "super", fontWeight: 600 }, children: "科" }),
                /^30/.test(x.code) && /* @__PURE__ */ N.jsx("span", { title: "创业板", style: { fontSize: 8, color: "#38bdf8", marginLeft: 2, verticalAlign: "super", fontWeight: 600 }, children: "创" }),
                /* @__PURE__ */ N.jsx("span", { style: { color: K.muted, fontSize: 10, marginLeft: 4, fontVariantNumeric: "tabular-nums" }, children: x.code })
              ]
            }
          ),
          /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums" }, children: Xg(x.price) }),
          /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", fontWeight: 600, color: y(p ? x.main5 : x.main) }, children: Kc(p ? x.main5 : x.main) }),
          !p && /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: y(x.ratio) }, children: md(x.ratio) }),
          /* @__PURE__ */ N.jsx(
            "span",
            {
              title: d ? "点击查看分时图" : void 0,
              onClick: d ? () => Zg(x) : void 0,
              onMouseEnter: d ? (w) => {
                w.currentTarget.style.textDecoration = "underline";
              } : void 0,
              onMouseLeave: d ? (w) => {
                w.currentTarget.style.textDecoration = "";
              } : void 0,
              style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: y(x.pct), cursor: d ? "pointer" : void 0 },
              children: md(x.pct)
            }
          ),
          d && (() => {
            const w = c && c.industry[x.code] || x.industry || null, _ = c ? c.concepts[x.code] || [] : [], T = _.slice(0, 2).join("·") || "--";
            return /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
              /* @__PURE__ */ N.jsx("span", { title: w || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: K.muted, fontSize: 11 }, children: w || "--" }),
              /* @__PURE__ */ N.jsx("span", { title: _.join(" · ") || "", style: { textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: K.muted, fontSize: 11 }, children: T })
            ] });
          })(),
          l === "industry" && /* @__PURE__ */ N.jsx("span", { style: { textAlign: "center", fontVariantNumeric: "tabular-nums", color: K.muted, fontSize: 11 }, children: x.up_cnt != null && x.dn_cnt != null ? `${x.up_cnt}/${x.dn_cnt}` : "--" }),
          /* @__PURE__ */ N.jsx(
            "span",
            {
              onClick: u ? () => s(x.code) : void 0,
              title: u ? h ? "从曲线移除" : "加入曲线" : "个股无资金曲线",
              style: {
                textAlign: "center",
                cursor: u ? "pointer" : "default",
                color: h ? K.accent : u ? K.muted : K.dim,
                fontWeight: h ? 700 : 400
              },
              children: h ? "●" : u ? "+" : "—"
            }
          )
        ] }, x.code);
      })
    ] })
  ] });
}
function ny(e) {
  const t = Math.abs(e) / 1e8;
  return (t >= 100 ? t.toFixed(0) : t >= 1 ? t.toFixed(1) : t.toFixed(2)) + "亿";
}
function xd(e, t, n, r, l, o) {
  const i = Math.min(o, r / 2, l);
  e.beginPath(), e.moveTo(t, n + l), e.lineTo(t, n + i), e.arcTo(t, n, t + i, n, i), e.lineTo(t + r - i, n), e.arcTo(t + r, n, t + r, n + i, i), e.lineTo(t + r, n + l), e.closePath();
}
function vs(e) {
  const { title: t, note: n, bars: r, sel: l, selColors: o, onOpen: i, pal: s, night: a } = e, c = Y.useRef(null), u = Y.useRef(null), p = Y.useRef(null), d = Y.useRef(null), f = Y.useRef(-1), y = Y.useRef(i);
  return y.current = i, Y.useEffect(() => {
    const v = u.current, x = p.current;
    function m() {
      const C = u.current;
      if (!C) return;
      const E = C.getBoundingClientRect(), M = Math.max(window.devicePixelRatio || 1, 1.5), P = E.width > 0 ? E.width : 320, k = E.height > 0 ? E.height : 140;
      C.width = Math.round(P * M), C.height = Math.round(k * M);
      const F = C.getContext("2d");
      F.setTransform(M, 0, 0, M, 0, 0);
      const A = r.filter((re) => re.v != null && !isNaN(re.v)), B = 36, V = 8, U = 4, b = 18, z = P - B - V, I = k - U - b, D = k - b;
      if (d.current = A.length ? { bars: A, slot: z / A.length, padL: B } : null, !A.length) {
        F.fillStyle = s.muted, F.font = "12px sans-serif", F.textAlign = "center", F.textBaseline = "middle", F.fillText("暂无数据", P / 2, k / 2);
        return;
      }
      const W = z / A.length, $ = Math.max(...A.map((re) => Math.abs(re.v))) || 1, R = (I - 13) / $;
      F.textBaseline = "middle";
      for (const re of S0(0, $, 4)) {
        if (re <= 0) continue;
        const H = D - re * R;
        F.strokeStyle = s.gridSoft, F.beginPath(), F.moveTo(B, H), F.lineTo(P - V, H), F.stroke(), F.fillStyle = s.muted, F.font = "9px sans-serif", F.textAlign = "right", F.fillText((re / 1e8).toFixed(re / 1e8 >= 10 ? 0 : 1) + "亿", B - 4, H);
      }
      F.strokeStyle = s.axisLine, F.beginPath(), F.moveTo(B - 2, D + 0.5), F.lineTo(P - V, D + 0.5), F.stroke(), A.forEach((re, H) => {
        const Z = re.v, q = Math.min(W * 0.62, 34), de = B + H * W + (W - q) / 2, ke = Math.max(2, Math.abs(Z) * R), ve = D - ke, Se = Z >= 0 ? K.up : K.down, ae = F.createLinearGradient(0, ve, 0, D);
        if (ae.addColorStop(0, Se), ae.addColorStop(1, Z >= 0 ? "rgba(239,68,68,.30)" : "rgba(34,197,94,.30)"), F.fillStyle = ae, xd(F, de, ve, q, ke, 3), F.fill(), f.current === H && (F.strokeStyle = s.hoverStroke, F.lineWidth = 1, xd(F, de + 0.5, ve + 0.5, q - 1, ke, 3), F.stroke()), F.fillStyle = Se, F.font = "9.5px sans-serif", F.textAlign = "center", F.fillText(ny(Z), de + q / 2, ve - 7), re.pct != null && !isNaN(re.pct)) {
          const Ee = (re.pct >= 0 ? "+" : "") + re.pct.toFixed(2) + "%";
          re.pct >= 0;
          const G = D - ve;
          G >= 16 ? (F.fillStyle = a ? "#ffffff" : s.text, F.font = "bold 8.5px sans-serif", F.textAlign = "center", F.textBaseline = "middle", F.fillText(Ee, de + q / 2, ve + G / 2), F.textBaseline = "alphabetic") : (F.fillStyle = a ? "#ffffff" : s.text, F.font = "8.5px sans-serif", F.textAlign = "center", F.textBaseline = "alphabetic", F.fillText(Ee, de + q / 2, ve - 16));
        }
        F.font = "10px sans-serif", F.fillStyle = o[re.code] || s.text;
        const pe = W - 3;
        let ge = re.name;
        if (F.measureText(ge).width > pe) {
          for (; ge.length > 1 && F.measureText(ge + "…").width > pe; ) ge = ge.slice(0, -1);
          ge += "…";
        }
        F.fillText(ge, de + q / 2, D + 12);
        const se = /^68/.test(re.code) ? { t: "科", c: a ? "#a78bfa" : "#7c3aed" } : /^30/.test(re.code) ? { t: "创", c: a ? "#38bdf8" : "#0284c7" } : null;
        if (se) {
          const Ee = F.measureText(ge).width;
          F.font = "bold 7.5px sans-serif", F.fillStyle = se.c, F.fillText(se.t, de + q / 2 + Ee / 2 + 4, D + 12 - 4);
        }
      });
    }
    function h(C) {
      const E = d.current;
      if (!E) return -1;
      const M = u.current, P = M.getBoundingClientRect(), k = Math.floor((C.clientX - P.left - E.padL) / E.slot);
      return k >= 0 && k < E.bars.length ? k : -1;
    }
    function g(C) {
      const E = h(C);
      if (E !== f.current && (f.current = E, m()), E < 0) {
        x.style.display = "none";
        return;
      }
      const M = d.current.bars[E], P = M.v, k = P >= 0 ? "#ef4444" : "#22c55e";
      x.innerHTML = '<div style="display:flex;align-items:baseline;gap:6px;margin-bottom:3px"><span style="max-width:9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + M.name + '</span><span style="color:' + s.muted + ';font-size:10px">' + M.code + '</span></div><div style="font-variant-numeric:tabular-nums;color:' + k + '">' + Kc(P) + (M.pct != null && !isNaN(M.pct) ? '<span style="color:' + s.muted + '"> · 涨跌幅 </span><span style="color:' + (M.pct >= 0 ? "#f04438" : "#12b76a") + '">' + (M.pct >= 0 ? "+" : "") + M.pct.toFixed(2) + "%</span>" : "") + "</div>" + (M.ratio != null ? '<div style="font-variant-numeric:tabular-nums;margin-top:2px"><span style="color:' + s.muted + '">主力净流入占比 </span><span style="color:' + k + '">' + M.ratio.toFixed(2) + "%</span></div>" : ""), x.style.display = "block";
      const F = u.current, A = F.getBoundingClientRect(), B = x.offsetWidth, V = x.offsetHeight;
      let U = C.clientX - A.left + 12, b = C.clientY - A.top - V - 8;
      U + B > A.width - 6 && (U = C.clientX - A.left - B - 12), U < 4 && (U = 4), b < 4 && (b = C.clientY - A.top + 16), b + V > A.height - 2 && (b = A.height - V - 2), b < 2 && (b = 2), x.style.left = U + "px", x.style.top = b + "px";
    }
    function w() {
      f.current !== -1 && (f.current = -1, m()), x.style.display = "none";
    }
    function _() {
      const C = d.current;
      C && f.current >= 0 && y.current(C.bars[f.current]);
    }
    m(), v.addEventListener("mousemove", g), v.addEventListener("mouseleave", w), v.addEventListener("click", _);
    const T = new ResizeObserver(m);
    return c.current && T.observe(c.current), () => {
      v.removeEventListener("mousemove", g), v.removeEventListener("mouseleave", w), v.removeEventListener("click", _), T.disconnect();
    };
  }, [r, l, o, s]), /* @__PURE__ */ N.jsxs("div", { style: { flex: "1 1 0", minHeight: 0, display: "flex", flexDirection: "column", background: K.card, border: "1px solid " + K.borderSoft, borderRadius: 10, overflow: "hidden" }, children: [
    /* @__PURE__ */ N.jsxs("div", { style: { flex: "none", display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", borderBottom: "1px solid " + K.borderSoft }, children: [
      /* @__PURE__ */ N.jsx("span", { title: "红=净流入 绿=净流出", style: { width: 14, height: 8, borderRadius: 2, flex: "none", background: "linear-gradient(90deg,#ef4444 50%,#22c55e 50%)" } }),
      /* @__PURE__ */ N.jsx("span", { style: { fontSize: 11.5, fontWeight: 600 }, children: t }),
      /* @__PURE__ */ N.jsx("span", { style: { marginLeft: "auto", fontSize: 10, color: K.muted }, children: n })
    ] }),
    /* @__PURE__ */ N.jsxs("div", { ref: c, style: { position: "relative", flex: "1 1 auto", minHeight: 0 }, children: [
      /* @__PURE__ */ N.jsx("canvas", { ref: u, style: { display: "block", width: "100%", height: "100%", cursor: "pointer" } }),
      /* @__PURE__ */ N.jsx("div", { ref: p, style: {
        display: "none",
        position: "absolute",
        minWidth: 140,
        background: s.tipBg,
        border: "1px solid " + K.border,
        borderRadius: 8,
        padding: "7px 9px",
        fontSize: 12,
        pointerEvents: "none",
        zIndex: 10,
        boxShadow: s.tipShadow
      } })
    ] })
  ] });
}
function ry() {
  const [e, t] = Y.useState(() => {
    try {
      const S = localStorage.getItem("moneyflow.curveKind");
      if (S === "industry" || S === "concept") return S;
    } catch {
    }
    return "industry";
  }), [n, r] = Y.useState(() => {
    try {
      const S = localStorage.getItem("moneyflow.rankKind");
      if (S === "stock" || S === "industry" || S === "concept") return S;
    } catch {
    }
    return "stock";
  }), [l, o] = Y.useState([]), [i, s] = Y.useState({}), [a, c] = Y.useState(0), [u, p] = Y.useState(""), [d, f] = Y.useState(() => {
    try {
      const S = JSON.parse(sessionStorage.getItem("moneyflow.boardMap.v2") || "null");
      if (S && S.date === rr() && S.industry && !S.stale) return { industry: S.industry, concepts: S.concepts };
    } catch {
    }
    return null;
  }), [y, v] = Y.useState({ stock: null, industry: null, concept: null }), [x, m] = Y.useState("local"), [h, g] = Y.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.sel") || "{}") || {};
    } catch {
      return {};
    }
  });
  Y.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.sel", JSON.stringify(h));
    } catch {
    }
  }, [h]);
  const [w, _] = Y.useState(() => {
    try {
      return JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}") || {};
    } catch {
      return {};
    }
  });
  Y.useEffect(() => {
    try {
      localStorage.setItem("moneyflow.curveHide", JSON.stringify(w));
    } catch {
    }
  }, [w]);
  const [T, C] = Y.useState(""), [E, M] = Y.useState(!1), [P, k] = Y.useState(!1), [F, A] = Y.useState(!1), B = Y.useRef({}), V = Y.useRef(0), U = Y.useRef(!1), b = Y.useRef({ industry: null, concept: null }), z = Y.useRef(null), [I, D] = Y.useState(null), [W, $] = Y.useState(null), [R, re] = Y.useState(() => {
    try {
      const S = localStorage.getItem("moneyflow.theme");
      if (S === "dark" || S === "light") return S;
    } catch {
    }
    return "host";
  }), H = Y.useRef(0);
  function Z(S) {
    B.current[S] || (B.current[S] = pd[V.current++ % pd.length]);
  }
  function q(S) {
    o(S.samples), s(S.names), c(S.count), p(S.date), A(S.trading);
  }
  async function de(S, j = !1) {
    if (j) {
      const ee = b.current[S];
      if (ee) {
        q(ee);
        return;
      }
    }
    const Q = await al("/api/curve?kind=" + S), le = {
      samples: Q.samples || [],
      names: Q.names || {},
      count: Q.count || 0,
      date: String(Q.date || ""),
      trading: !!Q.trading
    };
    b.current[S] = le, q(le);
  }
  const ke = Y.useRef(!1), ve = Y.useRef(0), Se = Y.useRef({ industry: null, concept: null }), ae = Y.useRef({});
  async function pe(S, j) {
    const Q = l.length ? l[l.length - 1] : null, le = j.filter((ee) => !(Q && Q.data[ee] != null) && !ae.current[ee]);
    if (le.length)
      try {
        const xe = (await Promise.all(le.map(async (ne) => {
          const te = await al("/em/fflow?secid=90." + ne + "&klt=1&lmt=300", 15e3).catch(() => null);
          return { code: ne, rows: te && te.rows || [] };
        }))).filter((ne) => ne.rows.length);
        if (xe.forEach((ne) => {
          ae.current[ne.code] = !0;
        }), !xe.length) return;
        o((ne) => {
          const te = {};
          ne.forEach((pt) => {
            te[pt.t] = { ...pt.data };
          });
          const Ne = rr();
          return xe.forEach(({ code: pt, rows: ll }) => {
            ll.forEach((er) => {
              const Fn = String(er.date || "");
              if (!Fn.startsWith(Ne)) return;
              const un = Math.floor(new Date(Fn.replace(" ", "T")).getTime() / 1e3);
              te[un] || (te[un] = {}), te[un][pt] = Number(er.main) || 0;
            });
          }), Object.keys(te).map(Number).sort((pt, ll) => pt - ll).map((pt) => ({ t: pt, data: te[pt] }));
        });
      } catch {
      }
  }
  async function ge(S) {
    if (ke.current) return;
    const j = [.../* @__PURE__ */ new Set([
      ...Object.keys(h).filter((ee) => ee.startsWith("BK")),
      ...wt,
      ...lt
    ])];
    if (!j.length) return;
    const Q = j.slice().sort().join(","), le = Se.current[S];
    if (!(Date.now() - ve.current < 12e4)) {
      if (le && le.boards === Q && le.triedDate === rr()) {
        q(le.snap);
        return;
      }
      ke.current = !0;
      try {
        const ee = [];
        for (let He = 0; He < j.length; He += 6) {
          const Pr = await Promise.all(j.slice(He, He + 6).map(async (Ql) => {
            const Gl = await al("/em/fflow?secid=90." + Ql + "&klt=1&lmt=300", 15e3).catch(() => null);
            return { code: Ql, rows: Gl && Gl.rows || [] };
          }));
          ee.push(...Pr);
        }
        const xe = ee.filter((He) => He.rows.length);
        if (!xe.length) {
          ve.current = Date.now();
          return;
        }
        ve.current = 0;
        const ne = String(xe[0].rows[xe[0].rows.length - 1].date).slice(0, 10), te = {};
        xe.forEach(({ code: He, rows: Pr }) => {
          Pr.forEach((Ql) => {
            const Gl = String(Ql.date || "");
            if (!Gl.startsWith(ne)) return;
            const ja = Math.floor(new Date(Gl.replace(" ", "T")).getTime() / 1e3);
            te[ja] || (te[ja] = {}), te[ja][He] = Number(Ql.main) || 0;
          });
        });
        const Ne = Object.keys(te).map(Number).sort((He, Pr) => He - Pr);
        if (!Ne.length) {
          ve.current = Date.now();
          return;
        }
        const pt = Ne.filter((He) => xe.every(({ code: Pr }) => te[He][Pr] != null)), er = (pt.length >= 2 ? pt : Ne).map((He) => ({ t: He, data: te[He] })), Fn = {}, un = y[S];
        (un ? [...un.rowsIn, ...un.rowsOut] : []).forEach((He) => {
          He.name && (Fn[He.code] = He.name);
        });
        const $l = {
          samples: er,
          names: Fn,
          count: er.length,
          date: ne.replace(/-/g, ""),
          trading: !1
        };
        Se.current[S] = { boards: Q, snap: $l, triedDate: rr() }, q($l);
      } finally {
        ke.current = !1;
      }
    }
  }
  async function se() {
    if (!(d && !d.stale))
      try {
        const S = await al("/api/board-map", 3e4);
        if (S && S.date && S.industry && Object.keys(S.industry).length) {
          const j = !!S.stale, Q = { industry: S.industry, concepts: S.concepts || {}, stale: j };
          f(Q);
          try {
            j ? sessionStorage.removeItem("moneyflow.boardMap.v2") : sessionStorage.setItem("moneyflow.boardMap.v2", JSON.stringify({ date: rr(), ...Q }));
          } catch {
          }
        }
      } catch {
      }
  }
  async function Ee() {
    const S = ["stock", "industry", "concept"], j = (le, ee) => {
      const xe = {};
      S.forEach((ne, te) => {
        const Ne = le[te * 2], pt = le[te * 2 + 1];
        xe[ne] = {
          total: Ne.total,
          ts: Ne.ts,
          metric: ee ? ee(te) : String(Ne.metric || "f62"),
          rowsIn: Ne.rows || [],
          rowsOut: pt.rows || []
        };
      }), v(xe);
    }, Q = Date.now();
    if (G.api > Q)
      try {
        let le = await Promise.all(S.flatMap((ee) => [il(ee, "1"), il(ee, "0")]));
        return j(le), A(!1), m("jsonp"), "jsonp";
      } catch {
        return G.current.jsonpUntil = Date.now() + 12e4, m("none"), "none";
      }
    if (G.current.jsonpUntil && G.current.jsonpUntil > Q)
      return m("none"), "none";
    try {
      const le = await Promise.all(S.flatMap((ee) => [
        al("/api/rank?kind=" + ee + "&po=1"),
        al("/api/rank?kind=" + ee + "&po=0")
      ]));
      return j(le), G.api = 0, A(!!le[0].trading), m("local"), "local";
    } catch {
      G.api = Date.now() + 18e4;
      let ee = await Promise.all(S.flatMap((xe) => [il(xe, "1"), il(xe, "0")]));
      return ee.every((xe) => !(xe.rows || []).some((ne) => ne.main != null)) && ee.some((xe) => (xe.rows || []).some((ne) => ne.main5 != null)) ? (ee = await Promise.all(S.flatMap((xe) => [il(xe, "1", "f164"), il(xe, "0", "f164")])), j(ee, () => "f164")) : j(ee, () => "f62"), A(!1), m("jsonp"), "jsonp";
    }
  }
  const G = Y.useRef({ api: 0 }), X = Y.useRef(!1);
  async function ye(S = e, j = !1) {
    if (j && !X.current && k(!0), X.current) return;
    X.current = !0;
    const le = Date.now();
    M(!0);
    try {
      await Promise.all([
        de(S),
        Ee().catch(() => {
        })
      ]), await se();
      const ee = b.current[S], xe = !!ee && ee.count > 0 && !!ee.date && ee.date !== rr().replace(/-/g, "");
      (!ee || ee.count === 0 || xe) && await ge(S).catch(() => {
      });
      {
        const ne = y[S], te = [];
        ne && (ne.rowsIn.slice(0, 10).forEach((Ne) => {
          Ne.main != null && te.push(Ne.code);
        }), ne.rowsOut.slice(0, 10).forEach((Ne) => {
          Ne.main != null && te.push(Ne.code);
        })), Object.keys(h).forEach((Ne) => {
          te.includes(Ne) || te.push(Ne);
        }), te.length && await pe(S, te);
      }
      C(""), H.current = 0;
    } catch (ee) {
      H.current = Date.now(), C(String((ee == null ? void 0 : ee.message) || ee) + " — 请启动 moneyflow_service.py (双击 启动资金流服务.bat)");
    } finally {
      const ee = Math.max(0, 600 - (Date.now() - le));
      setTimeout(() => {
        X.current = !1, M(!1), k(!1);
      }, ee);
    }
  }
  Y.useEffect(() => {
    ye(e);
  }, []), Y.useEffect(() => {
    if (U.current) return;
    const S = y[e];
    if (!S) return;
    const j = [...S.rowsIn.slice(0, 5), ...S.rowsOut.slice(0, 5)].map((le) => le.code);
    if (!j.length) return;
    j.forEach(Z);
    const Q = {};
    j.forEach((le) => {
      Q[le] = !0;
    }), U.current = !0, g(Q);
  }, [y, e]);
  const Ke = Y.useRef(() => {
  });
  Ke.current = () => {
    if (!Gg(z.current)) return;
    if (hd()) {
      ye();
      return;
    }
    const S = !y.stock || !y.industry || !y.concept;
    (T || S) && Date.now() - H.current > 12e4 && ye();
  }, Y.useEffect(() => {
    const S = setInterval(() => Ke.current(), 3e4), j = () => {
      document.hidden || Ke.current();
    };
    return document.addEventListener("visibilitychange", j), () => {
      clearInterval(S), document.removeEventListener("visibilitychange", j);
    };
  }, []);
  const Fe = I ?? !0, oe = Y.useMemo(() => R === "host" && W ? W : Fe ? w0 : k0, [R, W, Fe]);
  function ce() {
    let S = !0;
    try {
      const Q = document.documentElement;
      Q.classList.contains("dark") || document.body && document.body.classList.contains("dark") || /dark/i.test(getComputedStyle(Q).colorScheme || "") ? S = !0 : S = !1;
    } catch {
    }
    let j = null;
    try {
      const Q = z.current;
      if (Q) {
        const le = getComputedStyle(Q).getPropertyValue("--tf-bg").trim();
        if (le) {
          const ee = Qg(le);
          ee != null && ee < 0.5 === S && (j = $g(S, Q));
        }
      }
    } catch {
    }
    return { night: S, pal: j };
  }
  Y.useEffect(() => {
    if (R === "host") {
      const S = ce();
      $(S.pal), D(S.night);
    } else
      $(null), D(R === "dark");
  }, [R]), Y.useEffect(() => {
    if (R !== "host") return;
    let S;
    const j = new MutationObserver(() => {
      window.clearTimeout(S), S = window.setTimeout(() => {
        const Q = ce();
        $(Q.pal), D(Q.night);
      }, 80);
    });
    try {
      j.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] });
    } catch {
    }
    try {
      document.body && j.observe(document.body, { attributes: !0, attributeFilter: ["class"] });
    } catch {
    }
    return () => {
      window.clearTimeout(S), j.disconnect();
    };
  }, [R]);
  function Ot() {
    const S = prompt("数据代理地址 (如 http://192.168.1.10:8911, 留空恢复默认面板主机)", $o);
    if (S != null)
      try {
        const j = S.trim().replace(/\/+$/, "");
        j ? localStorage.setItem("moneyflow.api", j) : localStorage.removeItem("moneyflow.api"), location.reload();
      } catch {
      }
  }
  function Je() {
    const S = R === "host" ? "dark" : R === "dark" ? "light" : "host";
    re(S);
    try {
      localStorage.setItem("moneyflow.theme", S);
    } catch {
    }
    if (S === "host") {
      const j = ce();
      $(j.pal), D(j.night);
    } else
      $(null), D(S === "dark");
  }
  const rt = I == null ? {} : {
    "--mf-border": oe.border,
    "--mf-border-soft": oe.borderSoft,
    "--mf-chip": oe.chip,
    "--mf-head": oe.head,
    "--mf-dim": oe.dim,
    "--tf-bg": oe.bg,
    "--tf-surface": oe.card,
    "--tf-fg": oe.text,
    "--tf-muted": oe.muted,
    "--accent": oe.accent
  };
  async function qt(S) {
    t(S);
    try {
      localStorage.setItem("moneyflow.curveKind", S);
    } catch {
    }
    B.current = {}, V.current = 0, U.current = !1;
    const j = b.current[S];
    j ? (q(j), j.count || await ge(S).catch(() => {
    }), hd() && de(S).catch(() => {
    })) : ye(S);
  }
  function Ve(S) {
    r(S);
    try {
      localStorage.setItem("moneyflow.rankKind", S);
    } catch {
    }
    y[S] || ye();
  }
  function je(S) {
    if (h[S]) {
      dt(S);
      return;
    }
    _((j) => {
      const Q = { ...j, [S]: !0 };
      try {
        localStorage.setItem("moneyflow.curveHide", JSON.stringify(Q));
      } catch {
      }
      return Q;
    });
  }
  function dt(S) {
    g((j) => {
      const Q = { ...j };
      if (Q[S]) delete Q[S];
      else {
        if (Object.keys(Q).length >= Vg) return j;
        Q[S] = !0, Z(S);
      }
      try {
        const le = JSON.parse(localStorage.getItem("moneyflow.curveHide") || "{}");
        le[S] && (delete le[S], localStorage.setItem("moneyflow.curveHide", JSON.stringify(le)));
      } catch {
      }
      return Q;
    });
  }
  const at = (S) => ({
    background: S ? K.accent : "transparent",
    color: S ? "#fff" : K.muted,
    border: "none",
    padding: "4px 11px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }), Ze = {
    background: K.card,
    border: "1px solid " + K.border,
    color: K.text,
    borderRadius: 6,
    padding: "4px 10px",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap"
  }, qe = Object.keys(h), wt = [], lt = [], jt = y[e];
  jt && (jt.rowsIn.slice(0, 10).forEach((S) => {
    S.main != null && wt.push(S.code);
  }), jt.rowsOut.slice(0, 10).forEach((S) => {
    S.main != null && lt.push(S.code);
  }));
  const Qe = [];
  [...wt, ...lt, ...qe].forEach((S) => {
    !w[S] && !Qe.includes(S) && Qe.push(S);
  }), Qe.forEach((S) => Z(S));
  const Te = y[n];
  function Ht(S, j) {
    const Q = y[S];
    if (!Q) return [];
    const le = Q.metric === "f164", ee = (ne) => le ? ne.main5 : ne.main, xe = (ne) => ne.slice(0, j).map((te) => ({ code: te.code, name: te.name, v: ee(te), ratio: te.ratio, pct: te.pct })).filter((te) => te.v != null && !isNaN(te.v));
    return [...xe(Q.rowsIn), ...xe(Q.rowsOut)];
  }
  const ie = (S, j) => {
    var Q;
    return "净流入/净流出 前" + j + (((Q = y[S]) == null ? void 0 : Q.metric) === "f164" ? " · 5日" : "");
  }, Ie = (S) => (j) => ms({ code: j.code, name: j.name }, S), kt = T ? { bg: "rgba(239,68,68,.12)", bc: "rgba(239,68,68,.4)", fg: "#ef4444" } : Te ? { bg: "rgba(34,197,94,.10)", bc: "rgba(34,197,94,.35)", fg: "#22c55e" } : { bg: K.chip, bc: K.border, fg: K.muted }, It = { stock: "个股", industry: "行业", concept: "概念" }[n], Pt = (Te == null ? void 0 : Te.metric) === "f164", rl = x === "jsonp" ? " · 浏览器直连push2test(无曲线)" : "", qn = T || (Te ? E ? "刷新中…" : `${It} ${Te.total} 个 · 曲线${u && u !== rr().replace(/-/g, "") ? `(${u.slice(4, 6)}-${u.slice(6, 8)} 历史曲线·将自动回补)` : ""} ${a} 点` + (Pt ? " · 今日未生成(按5日主力)" : "") + rl : "初始化…");
  return /* @__PURE__ */ N.jsxs("div", { ref: z, style: { ...rt, height: "100vh", display: "flex", flexDirection: "column", background: K.bg, color: K.text, overflow: "hidden", fontFamily: "inherit" }, children: [
    /* @__PURE__ */ N.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: K.card, borderBottom: "1px solid " + K.border, flex: "none", overflowX: "auto", whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ N.jsx("span", { style: { fontWeight: 700, fontSize: 15, color: K.text, flex: "none" }, children: "实时资金流" }),
      /* @__PURE__ */ N.jsx("span", { title: qn, style: {
        fontSize: 11,
        padding: "2px 8px",
        borderRadius: 10,
        border: "1px solid " + kt.bc,
        background: kt.bg,
        color: kt.fg,
        maxWidth: "44ch",
        overflow: "hidden",
        textOverflow: "ellipsis",
        flex: "none"
      }, children: qn }),
      Te && !T && /* @__PURE__ */ N.jsxs("span", { style: { fontSize: 10, lineHeight: 1.35, color: K.text, flex: "none" }, children: [
        "数据日 ",
        rr(),
        /* @__PURE__ */ N.jsx("br", {}),
        "更新 ",
        new Date(Te.ts * 1e3).toLocaleTimeString(),
        " · ",
        /* @__PURE__ */ N.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
          /* @__PURE__ */ N.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: F ? "#22c55e" : "#8b93a3", display: "inline-block" } }),
          /* @__PURE__ */ N.jsx("span", { style: { color: F ? K.text : K.muted }, children: F ? "实时中" : "已收盘" })
        ] })
      ] }),
      /* @__PURE__ */ N.jsx("span", { style: { flex: 1, minWidth: 8 } }),
      /* @__PURE__ */ N.jsx("span", { style: { fontSize: 11, color: K.muted, flex: "none" }, children: "曲线" }),
      /* @__PURE__ */ N.jsx("div", { style: { display: "inline-flex", border: "1px solid " + K.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["industry", "concept"].map((S) => /* @__PURE__ */ N.jsx("button", { style: at(e === S), onClick: () => qt(S), children: S === "industry" ? "行业" : "概念" }, S)) }),
      /* @__PURE__ */ N.jsx("span", { style: { width: 1, height: 18, background: K.border, flex: "none" } }),
      /* @__PURE__ */ N.jsx("span", { style: { fontSize: 11, color: K.muted, flex: "none" }, children: "排行" }),
      /* @__PURE__ */ N.jsx("div", { style: { display: "inline-flex", border: "1px solid " + K.border, borderRadius: 7, overflow: "hidden", flex: "none" }, children: ["stock", "industry", "concept"].map((S) => /* @__PURE__ */ N.jsx("button", { style: at(n === S), onClick: () => Ve(S), children: S === "stock" ? "个股" : S === "industry" ? "行业" : "概念" }, S)) }),
      /* @__PURE__ */ N.jsx(
        "button",
        {
          style: { ...Ze, ...R === "host" ? { borderColor: oe.accent, color: oe.text, background: oe.chip } : {} },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环切换 (独立于面板, 不影响面板)",
          onClick: Je,
          children: R === "host" ? "🖥 跟随面板" : Fe ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ N.jsx("button", { style: Ze, title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", onClick: Ot, children: "⚙ 代理" }),
      /* @__PURE__ */ N.jsx("button", { style: { ...Ze, opacity: P ? 0.6 : 1, cursor: P ? "wait" : "pointer" }, disabled: E || P, onClick: () => ye(e, !0), children: P ? "刷新中…" : "立即刷新" })
    ] }),
    /* @__PURE__ */ N.jsxs("div", { style: { flex: "1 1 auto", minHeight: 0, margin: "8px 12px 0", display: "flex", gap: 8 }, children: [
      /* @__PURE__ */ N.jsx(
        ty,
        {
          samples: l,
          selKeys: Qe,
          colors: B.current,
          names: i,
          pal: oe,
          onToggle: je,
          emptyHint: a === 0 ? F ? "交易时段 9:25 起每 30s 采样，今日曲线积累中" : "暂无最近交易日的曲线样本" : "点榜单行末「+」加入曲线（行业/概念）"
        }
      ),
      /* @__PURE__ */ N.jsxs("div", { style: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }, children: [
        /* @__PURE__ */ N.jsx(
          vs,
          {
            title: "行业资金流",
            note: ie("industry", 5),
            bars: Ht("industry", 5),
            sel: h,
            selColors: B.current,
            onOpen: Ie("industry"),
            pal: oe,
            night: Fe
          }
        ),
        /* @__PURE__ */ N.jsx(
          vs,
          {
            title: "概念资金流",
            note: ie("concept", 5),
            bars: Ht("concept", 5),
            sel: h,
            selColors: B.current,
            onOpen: Ie("concept"),
            pal: oe,
            night: Fe
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ N.jsx("div", { style: { flex: "none", height: 152, margin: "8px 12px 0", display: "flex" }, children: /* @__PURE__ */ N.jsx(
      vs,
      {
        title: "个股资金流",
        note: ie("stock", 15),
        bars: Ht("stock", 15),
        sel: h,
        selColors: B.current,
        onOpen: Ie("stock"),
        pal: oe,
        night: Fe
      }
    ) }),
    /* @__PURE__ */ N.jsx("div", { style: { flex: "none", height: "33vh", display: "flex", gap: 8, margin: "8px 12px 4px", minHeight: 0 }, children: Te ? /* @__PURE__ */ N.jsxs(N.Fragment, { children: [
      /* @__PURE__ */ N.jsx(
        yd,
        {
          title: "净流入榜",
          rows: Te.rowsIn,
          metric: Te.metric,
          kind: n,
          sel: h,
          colors: B.current,
          onToggle: dt,
          boardMap: d,
          onOpen: (S) => ms(S, n)
        }
      ),
      /* @__PURE__ */ N.jsx(
        yd,
        {
          title: "净流出榜",
          rows: Te.rowsOut,
          metric: Te.metric,
          kind: n,
          sel: h,
          colors: B.current,
          onToggle: dt,
          boardMap: d,
          onOpen: (S) => ms(S, n)
        }
      )
    ] }) : /* @__PURE__ */ N.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + K.borderSoft, borderRadius: 10, background: K.card, color: K.muted, fontSize: 13 }, children: T ? "数据不可用" : "加载中…" }) }),
    /* @__PURE__ */ N.jsxs("div", { style: { flex: "none", textAlign: "center", color: K.muted, fontSize: 10.5, padding: "3px 0 5px", opacity: 0.85 }, children: [
      "数据源: 东方财富(emdatah5 现役接口) · 板块曲线为交易时段 30s 采样 · 经数据代理",
      /* @__PURE__ */ N.jsx("span", { title: "数据代理地址 (面板与代理可分属局域网不同主机; 留空恢复默认)", style: { cursor: "pointer", textDecoration: "underline dotted" }, onClick: Ot, children: $o }),
      "礼貌取数 · 仅供个人研究, 不构成投资建议"
    ] })
  ] });
}
const ly = {
  id: "local.moneyflow.live",
  apiVersion: 1,
  routes: [
    {
      id: "moneyflow",
      path: "/moneyflow",
      mount: (e) => {
        const t = Dh(e);
        return Wg(e), t.render(/* @__PURE__ */ N.jsx(ry, {})), () => {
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
  ly as default
};
