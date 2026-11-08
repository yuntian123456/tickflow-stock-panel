var Za = { exports: {} }, ri = {}, Ja = { exports: {} }, W = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ur = Symbol.for("react.element"), Hd = Symbol.for("react.portal"), Ad = Symbol.for("react.fragment"), Ud = Symbol.for("react.strict_mode"), Wd = Symbol.for("react.profiler"), Bd = Symbol.for("react.provider"), Vd = Symbol.for("react.context"), Qd = Symbol.for("react.forward_ref"), Yd = Symbol.for("react.suspense"), Kd = Symbol.for("react.memo"), Xd = Symbol.for("react.lazy"), Ts = Symbol.iterator;
function Gd(e) {
  return e === null || typeof e != "object" ? null : (e = Ts && e[Ts] || e["@@iterator"], typeof e == "function" ? e : null);
}
var qa = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, ba = Object.assign, ec = {};
function Yn(e, t, n) {
  this.props = e, this.context = t, this.refs = ec, this.updater = n || qa;
}
Yn.prototype.isReactComponent = {};
Yn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Yn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function tc() {
}
tc.prototype = Yn.prototype;
function cu(e, t, n) {
  this.props = e, this.context = t, this.refs = ec, this.updater = n || qa;
}
var fu = cu.prototype = new tc();
fu.constructor = cu;
ba(fu, Yn.prototype);
fu.isPureReactComponent = !0;
var Rs = Array.isArray, nc = Object.prototype.hasOwnProperty, du = { current: null }, rc = { key: !0, ref: !0, __self: !0, __source: !0 };
function lc(e, t, n) {
  var r, l = {}, i = null, o = null;
  if (t != null) for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (i = "" + t.key), t) nc.call(t, r) && !rc.hasOwnProperty(r) && (l[r] = t[r]);
  var u = arguments.length - 2;
  if (u === 1) l.children = n;
  else if (1 < u) {
    for (var s = Array(u), a = 0; a < u; a++) s[a] = arguments[a + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in u = e.defaultProps, u) l[r] === void 0 && (l[r] = u[r]);
  return { $$typeof: Ur, type: e, key: i, ref: o, props: l, _owner: du.current };
}
function Zd(e, t) {
  return { $$typeof: Ur, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function pu(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Ur;
}
function Jd(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var zs = /\/+/g;
function ji(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Jd("" + e.key) : t.toString(36);
}
function xl(e, t, n, r, l) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else switch (i) {
    case "string":
    case "number":
      o = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case Ur:
        case Hd:
          o = !0;
      }
  }
  if (o) return o = e, l = l(o), e = r === "" ? "." + ji(o, 0) : r, Rs(l) ? (n = "", e != null && (n = e.replace(zs, "$&/") + "/"), xl(l, t, n, "", function(a) {
    return a;
  })) : l != null && (pu(l) && (l = Zd(l, n + (!l.key || o && o.key === l.key ? "" : ("" + l.key).replace(zs, "$&/") + "/") + e)), t.push(l)), 1;
  if (o = 0, r = r === "" ? "." : r + ":", Rs(e)) for (var u = 0; u < e.length; u++) {
    i = e[u];
    var s = r + ji(i, u);
    o += xl(i, t, n, s, l);
  }
  else if (s = Gd(e), typeof s == "function") for (e = s.call(e), u = 0; !(i = e.next()).done; ) i = i.value, s = r + ji(i, u++), o += xl(i, t, n, s, l);
  else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return o;
}
function qr(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return xl(e, r, "", "", function(i) {
    return t.call(n, i, l++);
  }), r;
}
function qd(e) {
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
var ke = { current: null }, kl = { transition: null }, bd = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: kl, ReactCurrentOwner: du };
function ic() {
  throw Error("act(...) is not supported in production builds of React.");
}
W.Children = { map: qr, forEach: function(e, t, n) {
  qr(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return qr(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return qr(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!pu(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
W.Component = Yn;
W.Fragment = Ad;
W.Profiler = Wd;
W.PureComponent = cu;
W.StrictMode = Ud;
W.Suspense = Yd;
W.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = bd;
W.act = ic;
W.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = ba({}, e.props), l = e.key, i = e.ref, o = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (i = t.ref, o = du.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var u = e.type.defaultProps;
    for (s in t) nc.call(t, s) && !rc.hasOwnProperty(s) && (r[s] = t[s] === void 0 && u !== void 0 ? u[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    u = Array(s);
    for (var a = 0; a < s; a++) u[a] = arguments[a + 2];
    r.children = u;
  }
  return { $$typeof: Ur, type: e.type, key: l, ref: i, props: r, _owner: o };
};
W.createContext = function(e) {
  return e = { $$typeof: Vd, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Bd, _context: e }, e.Consumer = e;
};
W.createElement = lc;
W.createFactory = function(e) {
  var t = lc.bind(null, e);
  return t.type = e, t;
};
W.createRef = function() {
  return { current: null };
};
W.forwardRef = function(e) {
  return { $$typeof: Qd, render: e };
};
W.isValidElement = pu;
W.lazy = function(e) {
  return { $$typeof: Xd, _payload: { _status: -1, _result: e }, _init: qd };
};
W.memo = function(e, t) {
  return { $$typeof: Kd, type: e, compare: t === void 0 ? null : t };
};
W.startTransition = function(e) {
  var t = kl.transition;
  kl.transition = {};
  try {
    e();
  } finally {
    kl.transition = t;
  }
};
W.unstable_act = ic;
W.useCallback = function(e, t) {
  return ke.current.useCallback(e, t);
};
W.useContext = function(e) {
  return ke.current.useContext(e);
};
W.useDebugValue = function() {
};
W.useDeferredValue = function(e) {
  return ke.current.useDeferredValue(e);
};
W.useEffect = function(e, t) {
  return ke.current.useEffect(e, t);
};
W.useId = function() {
  return ke.current.useId();
};
W.useImperativeHandle = function(e, t, n) {
  return ke.current.useImperativeHandle(e, t, n);
};
W.useInsertionEffect = function(e, t) {
  return ke.current.useInsertionEffect(e, t);
};
W.useLayoutEffect = function(e, t) {
  return ke.current.useLayoutEffect(e, t);
};
W.useMemo = function(e, t) {
  return ke.current.useMemo(e, t);
};
W.useReducer = function(e, t, n) {
  return ke.current.useReducer(e, t, n);
};
W.useRef = function(e) {
  return ke.current.useRef(e);
};
W.useState = function(e) {
  return ke.current.useState(e);
};
W.useSyncExternalStore = function(e, t, n) {
  return ke.current.useSyncExternalStore(e, t, n);
};
W.useTransition = function() {
  return ke.current.useTransition();
};
W.version = "18.3.1";
Ja.exports = W;
var M = Ja.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ep = M, tp = Symbol.for("react.element"), np = Symbol.for("react.fragment"), rp = Object.prototype.hasOwnProperty, lp = ep.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, ip = { key: !0, ref: !0, __self: !0, __source: !0 };
function oc(e, t, n) {
  var r, l = {}, i = null, o = null;
  n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (o = t.ref);
  for (r in t) rp.call(t, r) && !ip.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: tp, type: e, key: i, ref: o, props: l, _owner: lp.current };
}
ri.Fragment = np;
ri.jsx = oc;
ri.jsxs = oc;
Za.exports = ri;
var E = Za.exports, uc = { exports: {} }, De = {}, sc = { exports: {} }, ac = {};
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
  function t(j, I) {
    var $ = j.length;
    j.push(I);
    e: for (; 0 < $; ) {
      var Q = $ - 1 >>> 1, G = j[Q];
      if (0 < l(G, I)) j[Q] = I, j[$] = G, $ = Q;
      else break e;
    }
  }
  function n(j) {
    return j.length === 0 ? null : j[0];
  }
  function r(j) {
    if (j.length === 0) return null;
    var I = j[0], $ = j.pop();
    if ($ !== I) {
      j[0] = $;
      e: for (var Q = 0, G = j.length, et = G >>> 1; Q < et; ) {
        var $e = 2 * (Q + 1) - 1, tt = j[$e], nt = $e + 1, Qt = j[nt];
        if (0 > l(tt, $)) nt < G && 0 > l(Qt, tt) ? (j[Q] = Qt, j[nt] = $, Q = nt) : (j[Q] = tt, j[$e] = $, Q = $e);
        else if (nt < G && 0 > l(Qt, $)) j[Q] = Qt, j[nt] = $, Q = nt;
        else break e;
      }
    }
    return I;
  }
  function l(j, I) {
    var $ = j.sortIndex - I.sortIndex;
    return $ !== 0 ? $ : j.id - I.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function() {
      return i.now();
    };
  } else {
    var o = Date, u = o.now();
    e.unstable_now = function() {
      return o.now() - u;
    };
  }
  var s = [], a = [], p = 1, g = null, h = 3, x = !1, _ = !1, v = !1, k = typeof setTimeout == "function" ? setTimeout : null, d = typeof clearTimeout == "function" ? clearTimeout : null, f = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function c(j) {
    for (var I = n(a); I !== null; ) {
      if (I.callback === null) r(a);
      else if (I.startTime <= j) r(a), I.sortIndex = I.expirationTime, t(s, I);
      else break;
      I = n(a);
    }
  }
  function y(j) {
    if (v = !1, c(j), !_) if (n(s) !== null) _ = !0, U(m);
    else {
      var I = n(a);
      I !== null && K(y, I.startTime - j);
    }
  }
  function m(j, I) {
    _ = !1, v && (v = !1, d(C), C = -1), x = !0;
    var $ = h;
    try {
      for (c(I), g = n(s); g !== null && (!(g.expirationTime > I) || j && !O()); ) {
        var Q = g.callback;
        if (typeof Q == "function") {
          g.callback = null, h = g.priorityLevel;
          var G = Q(g.expirationTime <= I);
          I = e.unstable_now(), typeof G == "function" ? g.callback = G : g === n(s) && r(s), c(I);
        } else r(s);
        g = n(s);
      }
      if (g !== null) var et = !0;
      else {
        var $e = n(a);
        $e !== null && K(y, $e.startTime - I), et = !1;
      }
      return et;
    } finally {
      g = null, h = $, x = !1;
    }
  }
  var S = !1, T = null, C = -1, L = 5, P = -1;
  function O() {
    return !(e.unstable_now() - P < L);
  }
  function B() {
    if (T !== null) {
      var j = e.unstable_now();
      P = j;
      var I = !0;
      try {
        I = T(!0, j);
      } finally {
        I ? A() : (S = !1, T = null);
      }
    } else S = !1;
  }
  var A;
  if (typeof f == "function") A = function() {
    f(B);
  };
  else if (typeof MessageChannel < "u") {
    var fe = new MessageChannel(), pn = fe.port2;
    fe.port1.onmessage = B, A = function() {
      pn.postMessage(null);
    };
  } else A = function() {
    k(B, 0);
  };
  function U(j) {
    T = j, S || (S = !0, A());
  }
  function K(j, I) {
    C = k(function() {
      j(e.unstable_now());
    }, I);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(j) {
    j.callback = null;
  }, e.unstable_continueExecution = function() {
    _ || x || (_ = !0, U(m));
  }, e.unstable_forceFrameRate = function(j) {
    0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : L = 0 < j ? Math.floor(1e3 / j) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return h;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(j) {
    switch (h) {
      case 1:
      case 2:
      case 3:
        var I = 3;
        break;
      default:
        I = h;
    }
    var $ = h;
    h = I;
    try {
      return j();
    } finally {
      h = $;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(j, I) {
    switch (j) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        j = 3;
    }
    var $ = h;
    h = j;
    try {
      return I();
    } finally {
      h = $;
    }
  }, e.unstable_scheduleCallback = function(j, I, $) {
    var Q = e.unstable_now();
    switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? Q + $ : Q) : $ = Q, j) {
      case 1:
        var G = -1;
        break;
      case 2:
        G = 250;
        break;
      case 5:
        G = 1073741823;
        break;
      case 4:
        G = 1e4;
        break;
      default:
        G = 5e3;
    }
    return G = $ + G, j = { id: p++, callback: I, priorityLevel: j, startTime: $, expirationTime: G, sortIndex: -1 }, $ > Q ? (j.sortIndex = $, t(a, j), n(s) === null && j === n(a) && (v ? (d(C), C = -1) : v = !0, K(y, $ - Q))) : (j.sortIndex = G, t(s, j), _ || x || (_ = !0, U(m))), j;
  }, e.unstable_shouldYield = O, e.unstable_wrapCallback = function(j) {
    var I = h;
    return function() {
      var $ = h;
      h = I;
      try {
        return j.apply(this, arguments);
      } finally {
        h = $;
      }
    };
  };
})(ac);
sc.exports = ac;
var op = sc.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var up = M, Fe = op;
function R(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var cc = /* @__PURE__ */ new Set(), Er = {};
function fn(e, t) {
  $n(e, t), $n(e + "Capture", t);
}
function $n(e, t) {
  for (Er[e] = t, e = 0; e < t.length; e++) cc.add(t[e]);
}
var yt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fo = Object.prototype.hasOwnProperty, sp = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ps = {}, Ns = {};
function ap(e) {
  return fo.call(Ns, e) ? !0 : fo.call(Ps, e) ? !1 : sp.test(e) ? Ns[e] = !0 : (Ps[e] = !0, !1);
}
function cp(e, t, n, r) {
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
function fp(e, t, n, r) {
  if (t === null || typeof t > "u" || cp(e, t, n, r)) return !0;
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
function Ee(e, t, n, r, l, i, o) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = o;
}
var he = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  he[e] = new Ee(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  he[t] = new Ee(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  he[e] = new Ee(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  he[e] = new Ee(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  he[e] = new Ee(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  he[e] = new Ee(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  he[e] = new Ee(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  he[e] = new Ee(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  he[e] = new Ee(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var hu = /[\-:]([a-z])/g;
function mu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    hu,
    mu
  );
  he[t] = new Ee(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(hu, mu);
  he[t] = new Ee(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(hu, mu);
  he[t] = new Ee(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  he[e] = new Ee(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
he.xlinkHref = new Ee("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  he[e] = new Ee(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function gu(e, t, n, r) {
  var l = he.hasOwnProperty(t) ? he[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (fp(t, n, l, r) && (n = null), r || l === null ? ap(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var xt = up.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, br = Symbol.for("react.element"), Sn = Symbol.for("react.portal"), xn = Symbol.for("react.fragment"), yu = Symbol.for("react.strict_mode"), po = Symbol.for("react.profiler"), fc = Symbol.for("react.provider"), dc = Symbol.for("react.context"), vu = Symbol.for("react.forward_ref"), ho = Symbol.for("react.suspense"), mo = Symbol.for("react.suspense_list"), wu = Symbol.for("react.memo"), Mt = Symbol.for("react.lazy"), pc = Symbol.for("react.offscreen"), js = Symbol.iterator;
function bn(e) {
  return e === null || typeof e != "object" ? null : (e = js && e[js] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ne = Object.assign, Li;
function ar(e) {
  if (Li === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Li = t && t[1] || "";
  }
  return `
` + Li + e;
}
var Ii = !1;
function Fi(e, t) {
  if (!e || Ii) return "";
  Ii = !0;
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
      } catch (a) {
        var r = a;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (a) {
        r = a;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (var l = a.stack.split(`
`), i = r.stack.split(`
`), o = l.length - 1, u = i.length - 1; 1 <= o && 0 <= u && l[o] !== i[u]; ) u--;
      for (; 1 <= o && 0 <= u; o--, u--) if (l[o] !== i[u]) {
        if (o !== 1 || u !== 1)
          do
            if (o--, u--, 0 > u || l[o] !== i[u]) {
              var s = `
` + l[o].replace(" at new ", " at ");
              return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
            }
          while (1 <= o && 0 <= u);
        break;
      }
    }
  } finally {
    Ii = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? ar(e) : "";
}
function dp(e) {
  switch (e.tag) {
    case 5:
      return ar(e.type);
    case 16:
      return ar("Lazy");
    case 13:
      return ar("Suspense");
    case 19:
      return ar("SuspenseList");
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
function go(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case xn:
      return "Fragment";
    case Sn:
      return "Portal";
    case po:
      return "Profiler";
    case yu:
      return "StrictMode";
    case ho:
      return "Suspense";
    case mo:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case dc:
      return (e.displayName || "Context") + ".Consumer";
    case fc:
      return (e._context.displayName || "Context") + ".Provider";
    case vu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case wu:
      return t = e.displayName || null, t !== null ? t : go(e.type) || "Memo";
    case Mt:
      t = e._payload, e = e._init;
      try {
        return go(e(t));
      } catch {
      }
  }
  return null;
}
function pp(e) {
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
      return go(t);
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
function At(e) {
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
function hc(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function hp(e) {
  var t = hc(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var l = n.get, i = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return l.call(this);
    }, set: function(o) {
      r = "" + o, i.call(this, o);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(o) {
      r = "" + o;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function el(e) {
  e._valueTracker || (e._valueTracker = hp(e));
}
function mc(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = hc(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Ll(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function yo(e, t) {
  var n = t.checked;
  return ne({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ls(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = At(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function gc(e, t) {
  t = t.checked, t != null && gu(e, "checked", t, !1);
}
function vo(e, t) {
  gc(e, t);
  var n = At(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? wo(e, t.type, n) : t.hasOwnProperty("defaultValue") && wo(e, t.type, At(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Is(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function wo(e, t, n) {
  (t !== "number" || Ll(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var cr = Array.isArray;
function jn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + At(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function So(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(R(91));
  return ne({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Fs(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(R(92));
      if (cr(n)) {
        if (1 < n.length) throw Error(R(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: At(n) };
}
function yc(e, t) {
  var n = At(t.value), r = At(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ds(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function vc(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function xo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? vc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var tl, wc = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (tl = tl || document.createElement("div"), tl.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = tl.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Cr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var pr = {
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
}, mp = ["Webkit", "ms", "Moz", "O"];
Object.keys(pr).forEach(function(e) {
  mp.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), pr[t] = pr[e];
  });
});
function Sc(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || pr.hasOwnProperty(e) && pr[e] ? ("" + t).trim() : t + "px";
}
function xc(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Sc(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var gp = ne({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ko(e, t) {
  if (t) {
    if (gp[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(R(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(R(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(R(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(R(62));
  }
}
function Eo(e, t) {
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
var Co = null;
function Su(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var _o = null, Ln = null, In = null;
function Os(e) {
  if (e = Vr(e)) {
    if (typeof _o != "function") throw Error(R(280));
    var t = e.stateNode;
    t && (t = si(t), _o(e.stateNode, e.type, t));
  }
}
function kc(e) {
  Ln ? In ? In.push(e) : In = [e] : Ln = e;
}
function Ec() {
  if (Ln) {
    var e = Ln, t = In;
    if (In = Ln = null, Os(e), t) for (e = 0; e < t.length; e++) Os(t[e]);
  }
}
function Cc(e, t) {
  return e(t);
}
function _c() {
}
var Di = !1;
function Mc(e, t, n) {
  if (Di) return e(t, n);
  Di = !0;
  try {
    return Cc(e, t, n);
  } finally {
    Di = !1, (Ln !== null || In !== null) && (_c(), Ec());
  }
}
function _r(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = si(n);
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
  if (n && typeof n != "function") throw Error(R(231, t, typeof n));
  return n;
}
var Mo = !1;
if (yt) try {
  var er = {};
  Object.defineProperty(er, "passive", { get: function() {
    Mo = !0;
  } }), window.addEventListener("test", er, er), window.removeEventListener("test", er, er);
} catch {
  Mo = !1;
}
function yp(e, t, n, r, l, i, o, u, s) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (p) {
    this.onError(p);
  }
}
var hr = !1, Il = null, Fl = !1, To = null, vp = { onError: function(e) {
  hr = !0, Il = e;
} };
function wp(e, t, n, r, l, i, o, u, s) {
  hr = !1, Il = null, yp.apply(vp, arguments);
}
function Sp(e, t, n, r, l, i, o, u, s) {
  if (wp.apply(this, arguments), hr) {
    if (hr) {
      var a = Il;
      hr = !1, Il = null;
    } else throw Error(R(198));
    Fl || (Fl = !0, To = a);
  }
}
function dn(e) {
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
function Tc(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function $s(e) {
  if (dn(e) !== e) throw Error(R(188));
}
function xp(e) {
  var t = e.alternate;
  if (!t) {
    if (t = dn(e), t === null) throw Error(R(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var i = l.alternate;
    if (i === null) {
      if (r = l.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === i.child) {
      for (i = l.child; i; ) {
        if (i === n) return $s(l), e;
        if (i === r) return $s(l), t;
        i = i.sibling;
      }
      throw Error(R(188));
    }
    if (n.return !== r.return) n = l, r = i;
    else {
      for (var o = !1, u = l.child; u; ) {
        if (u === n) {
          o = !0, n = l, r = i;
          break;
        }
        if (u === r) {
          o = !0, r = l, n = i;
          break;
        }
        u = u.sibling;
      }
      if (!o) {
        for (u = i.child; u; ) {
          if (u === n) {
            o = !0, n = i, r = l;
            break;
          }
          if (u === r) {
            o = !0, r = i, n = l;
            break;
          }
          u = u.sibling;
        }
        if (!o) throw Error(R(189));
      }
    }
    if (n.alternate !== r) throw Error(R(190));
  }
  if (n.tag !== 3) throw Error(R(188));
  return n.stateNode.current === n ? e : t;
}
function Rc(e) {
  return e = xp(e), e !== null ? zc(e) : null;
}
function zc(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = zc(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Pc = Fe.unstable_scheduleCallback, Hs = Fe.unstable_cancelCallback, kp = Fe.unstable_shouldYield, Ep = Fe.unstable_requestPaint, le = Fe.unstable_now, Cp = Fe.unstable_getCurrentPriorityLevel, xu = Fe.unstable_ImmediatePriority, Nc = Fe.unstable_UserBlockingPriority, Dl = Fe.unstable_NormalPriority, _p = Fe.unstable_LowPriority, jc = Fe.unstable_IdlePriority, li = null, at = null;
function Mp(e) {
  if (at && typeof at.onCommitFiberRoot == "function") try {
    at.onCommitFiberRoot(li, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Je = Math.clz32 ? Math.clz32 : zp, Tp = Math.log, Rp = Math.LN2;
function zp(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Tp(e) / Rp | 0) | 0;
}
var nl = 64, rl = 4194304;
function fr(e) {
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
function Ol(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, i = e.pingedLanes, o = n & 268435455;
  if (o !== 0) {
    var u = o & ~l;
    u !== 0 ? r = fr(u) : (i &= o, i !== 0 && (r = fr(i)));
  } else o = n & ~l, o !== 0 ? r = fr(o) : i !== 0 && (r = fr(i));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Je(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function Pp(e, t) {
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
function Np(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
    var o = 31 - Je(i), u = 1 << o, s = l[o];
    s === -1 ? (!(u & n) || u & r) && (l[o] = Pp(u, t)) : s <= t && (e.expiredLanes |= u), i &= ~u;
  }
}
function Ro(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Lc() {
  var e = nl;
  return nl <<= 1, !(nl & 4194240) && (nl = 64), e;
}
function Oi(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Wr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Je(t), e[t] = n;
}
function jp(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Je(n), i = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
  }
}
function ku(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Je(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var X = 0;
function Ic(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Fc, Eu, Dc, Oc, $c, zo = !1, ll = [], jt = null, Lt = null, It = null, Mr = /* @__PURE__ */ new Map(), Tr = /* @__PURE__ */ new Map(), Rt = [], Lp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function As(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      jt = null;
      break;
    case "dragenter":
    case "dragleave":
      Lt = null;
      break;
    case "mouseover":
    case "mouseout":
      It = null;
      break;
    case "pointerover":
    case "pointerout":
      Mr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Tr.delete(t.pointerId);
  }
}
function tr(e, t, n, r, l, i) {
  return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = Vr(t), t !== null && Eu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function Ip(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return jt = tr(jt, e, t, n, r, l), !0;
    case "dragenter":
      return Lt = tr(Lt, e, t, n, r, l), !0;
    case "mouseover":
      return It = tr(It, e, t, n, r, l), !0;
    case "pointerover":
      var i = l.pointerId;
      return Mr.set(i, tr(Mr.get(i) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return i = l.pointerId, Tr.set(i, tr(Tr.get(i) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Hc(e) {
  var t = en(e.target);
  if (t !== null) {
    var n = dn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Tc(n), t !== null) {
          e.blockedOn = t, $c(e.priority, function() {
            Dc(n);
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
function El(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Po(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Co = r, n.target.dispatchEvent(r), Co = null;
    } else return t = Vr(n), t !== null && Eu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Us(e, t, n) {
  El(e) && n.delete(t);
}
function Fp() {
  zo = !1, jt !== null && El(jt) && (jt = null), Lt !== null && El(Lt) && (Lt = null), It !== null && El(It) && (It = null), Mr.forEach(Us), Tr.forEach(Us);
}
function nr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, zo || (zo = !0, Fe.unstable_scheduleCallback(Fe.unstable_NormalPriority, Fp)));
}
function Rr(e) {
  function t(l) {
    return nr(l, e);
  }
  if (0 < ll.length) {
    nr(ll[0], e);
    for (var n = 1; n < ll.length; n++) {
      var r = ll[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (jt !== null && nr(jt, e), Lt !== null && nr(Lt, e), It !== null && nr(It, e), Mr.forEach(t), Tr.forEach(t), n = 0; n < Rt.length; n++) r = Rt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Rt.length && (n = Rt[0], n.blockedOn === null); ) Hc(n), n.blockedOn === null && Rt.shift();
}
var Fn = xt.ReactCurrentBatchConfig, $l = !0;
function Dp(e, t, n, r) {
  var l = X, i = Fn.transition;
  Fn.transition = null;
  try {
    X = 1, Cu(e, t, n, r);
  } finally {
    X = l, Fn.transition = i;
  }
}
function Op(e, t, n, r) {
  var l = X, i = Fn.transition;
  Fn.transition = null;
  try {
    X = 4, Cu(e, t, n, r);
  } finally {
    X = l, Fn.transition = i;
  }
}
function Cu(e, t, n, r) {
  if ($l) {
    var l = Po(e, t, n, r);
    if (l === null) Ki(e, t, r, Hl, n), As(e, r);
    else if (Ip(l, e, t, n, r)) r.stopPropagation();
    else if (As(e, r), t & 4 && -1 < Lp.indexOf(e)) {
      for (; l !== null; ) {
        var i = Vr(l);
        if (i !== null && Fc(i), i = Po(e, t, n, r), i === null && Ki(e, t, r, Hl, n), i === l) break;
        l = i;
      }
      l !== null && r.stopPropagation();
    } else Ki(e, t, r, null, n);
  }
}
var Hl = null;
function Po(e, t, n, r) {
  if (Hl = null, e = Su(r), e = en(e), e !== null) if (t = dn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Tc(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Hl = e, null;
}
function Ac(e) {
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
      switch (Cp()) {
        case xu:
          return 1;
        case Nc:
          return 4;
        case Dl:
        case _p:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Pt = null, _u = null, Cl = null;
function Uc() {
  if (Cl) return Cl;
  var e, t = _u, n = t.length, r, l = "value" in Pt ? Pt.value : Pt.textContent, i = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === l[i - r]; r++) ;
  return Cl = l.slice(e, 1 < r ? 1 - r : void 0);
}
function _l(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function il() {
  return !0;
}
function Ws() {
  return !1;
}
function Oe(e) {
  function t(n, r, l, i, o) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = o, this.currentTarget = null;
    for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(i) : i[u]);
    return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? il : Ws, this.isPropagationStopped = Ws, this;
  }
  return ne(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = il);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = il);
  }, persist: function() {
  }, isPersistent: il }), t;
}
var Kn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Mu = Oe(Kn), Br = ne({}, Kn, { view: 0, detail: 0 }), $p = Oe(Br), $i, Hi, rr, ii = ne({}, Br, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Tu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== rr && (rr && e.type === "mousemove" ? ($i = e.screenX - rr.screenX, Hi = e.screenY - rr.screenY) : Hi = $i = 0, rr = e), $i);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Hi;
} }), Bs = Oe(ii), Hp = ne({}, ii, { dataTransfer: 0 }), Ap = Oe(Hp), Up = ne({}, Br, { relatedTarget: 0 }), Ai = Oe(Up), Wp = ne({}, Kn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Bp = Oe(Wp), Vp = ne({}, Kn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Qp = Oe(Vp), Yp = ne({}, Kn, { data: 0 }), Vs = Oe(Yp), Kp = {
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
}, Xp = {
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
}, Gp = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Zp(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Gp[e]) ? !!t[e] : !1;
}
function Tu() {
  return Zp;
}
var Jp = ne({}, Br, { key: function(e) {
  if (e.key) {
    var t = Kp[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = _l(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Xp[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Tu, charCode: function(e) {
  return e.type === "keypress" ? _l(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? _l(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), qp = Oe(Jp), bp = ne({}, ii, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Qs = Oe(bp), eh = ne({}, Br, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Tu }), th = Oe(eh), nh = ne({}, Kn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), rh = Oe(nh), lh = ne({}, ii, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), ih = Oe(lh), oh = [9, 13, 27, 32], Ru = yt && "CompositionEvent" in window, mr = null;
yt && "documentMode" in document && (mr = document.documentMode);
var uh = yt && "TextEvent" in window && !mr, Wc = yt && (!Ru || mr && 8 < mr && 11 >= mr), Ys = " ", Ks = !1;
function Bc(e, t) {
  switch (e) {
    case "keyup":
      return oh.indexOf(t.keyCode) !== -1;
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
function Vc(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var kn = !1;
function sh(e, t) {
  switch (e) {
    case "compositionend":
      return Vc(t);
    case "keypress":
      return t.which !== 32 ? null : (Ks = !0, Ys);
    case "textInput":
      return e = t.data, e === Ys && Ks ? null : e;
    default:
      return null;
  }
}
function ah(e, t) {
  if (kn) return e === "compositionend" || !Ru && Bc(e, t) ? (e = Uc(), Cl = _u = Pt = null, kn = !1, e) : null;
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
      return Wc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var ch = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Xs(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!ch[e.type] : t === "textarea";
}
function Qc(e, t, n, r) {
  kc(r), t = Al(t, "onChange"), 0 < t.length && (n = new Mu("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var gr = null, zr = null;
function fh(e) {
  nf(e, 0);
}
function oi(e) {
  var t = _n(e);
  if (mc(t)) return e;
}
function dh(e, t) {
  if (e === "change") return t;
}
var Yc = !1;
if (yt) {
  var Ui;
  if (yt) {
    var Wi = "oninput" in document;
    if (!Wi) {
      var Gs = document.createElement("div");
      Gs.setAttribute("oninput", "return;"), Wi = typeof Gs.oninput == "function";
    }
    Ui = Wi;
  } else Ui = !1;
  Yc = Ui && (!document.documentMode || 9 < document.documentMode);
}
function Zs() {
  gr && (gr.detachEvent("onpropertychange", Kc), zr = gr = null);
}
function Kc(e) {
  if (e.propertyName === "value" && oi(zr)) {
    var t = [];
    Qc(t, zr, e, Su(e)), Mc(fh, t);
  }
}
function ph(e, t, n) {
  e === "focusin" ? (Zs(), gr = t, zr = n, gr.attachEvent("onpropertychange", Kc)) : e === "focusout" && Zs();
}
function hh(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return oi(zr);
}
function mh(e, t) {
  if (e === "click") return oi(t);
}
function gh(e, t) {
  if (e === "input" || e === "change") return oi(t);
}
function yh(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var be = typeof Object.is == "function" ? Object.is : yh;
function Pr(e, t) {
  if (be(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!fo.call(t, l) || !be(e[l], t[l])) return !1;
  }
  return !0;
}
function Js(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function qs(e, t) {
  var n = Js(e);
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
    n = Js(n);
  }
}
function Xc(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Xc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Gc() {
  for (var e = window, t = Ll(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Ll(e.document);
  }
  return t;
}
function zu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function vh(e) {
  var t = Gc(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Xc(n.ownerDocument.documentElement, n)) {
    if (r !== null && zu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, i = Math.min(r.start, l);
        r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = qs(n, i);
        var o = qs(
          n,
          r
        );
        l && o && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var wh = yt && "documentMode" in document && 11 >= document.documentMode, En = null, No = null, yr = null, jo = !1;
function bs(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  jo || En == null || En !== Ll(r) || (r = En, "selectionStart" in r && zu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), yr && Pr(yr, r) || (yr = r, r = Al(No, "onSelect"), 0 < r.length && (t = new Mu("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = En)));
}
function ol(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Cn = { animationend: ol("Animation", "AnimationEnd"), animationiteration: ol("Animation", "AnimationIteration"), animationstart: ol("Animation", "AnimationStart"), transitionend: ol("Transition", "TransitionEnd") }, Bi = {}, Zc = {};
yt && (Zc = document.createElement("div").style, "AnimationEvent" in window || (delete Cn.animationend.animation, delete Cn.animationiteration.animation, delete Cn.animationstart.animation), "TransitionEvent" in window || delete Cn.transitionend.transition);
function ui(e) {
  if (Bi[e]) return Bi[e];
  if (!Cn[e]) return e;
  var t = Cn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Zc) return Bi[e] = t[n];
  return e;
}
var Jc = ui("animationend"), qc = ui("animationiteration"), bc = ui("animationstart"), ef = ui("transitionend"), tf = /* @__PURE__ */ new Map(), ea = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Wt(e, t) {
  tf.set(e, t), fn(t, [e]);
}
for (var Vi = 0; Vi < ea.length; Vi++) {
  var Qi = ea[Vi], Sh = Qi.toLowerCase(), xh = Qi[0].toUpperCase() + Qi.slice(1);
  Wt(Sh, "on" + xh);
}
Wt(Jc, "onAnimationEnd");
Wt(qc, "onAnimationIteration");
Wt(bc, "onAnimationStart");
Wt("dblclick", "onDoubleClick");
Wt("focusin", "onFocus");
Wt("focusout", "onBlur");
Wt(ef, "onTransitionEnd");
$n("onMouseEnter", ["mouseout", "mouseover"]);
$n("onMouseLeave", ["mouseout", "mouseover"]);
$n("onPointerEnter", ["pointerout", "pointerover"]);
$n("onPointerLeave", ["pointerout", "pointerover"]);
fn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var dr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), kh = new Set("cancel close invalid load scroll toggle".split(" ").concat(dr));
function ta(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Sp(r, t, void 0, e), e.currentTarget = null;
}
function nf(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t) for (var o = r.length - 1; 0 <= o; o--) {
        var u = r[o], s = u.instance, a = u.currentTarget;
        if (u = u.listener, s !== i && l.isPropagationStopped()) break e;
        ta(l, u, a), i = s;
      }
      else for (o = 0; o < r.length; o++) {
        if (u = r[o], s = u.instance, a = u.currentTarget, u = u.listener, s !== i && l.isPropagationStopped()) break e;
        ta(l, u, a), i = s;
      }
    }
  }
  if (Fl) throw e = To, Fl = !1, To = null, e;
}
function J(e, t) {
  var n = t[Oo];
  n === void 0 && (n = t[Oo] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (rf(t, e, 2, !1), n.add(r));
}
function Yi(e, t, n) {
  var r = 0;
  t && (r |= 4), rf(n, e, r, t);
}
var ul = "_reactListening" + Math.random().toString(36).slice(2);
function Nr(e) {
  if (!e[ul]) {
    e[ul] = !0, cc.forEach(function(n) {
      n !== "selectionchange" && (kh.has(n) || Yi(n, !1, e), Yi(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[ul] || (t[ul] = !0, Yi("selectionchange", !1, t));
  }
}
function rf(e, t, n, r) {
  switch (Ac(t)) {
    case 1:
      var l = Dp;
      break;
    case 4:
      l = Op;
      break;
    default:
      l = Cu;
  }
  n = l.bind(null, t, n, e), l = void 0, !Mo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function Ki(e, t, n, r, l) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var o = r.tag;
    if (o === 3 || o === 4) {
      var u = r.stateNode.containerInfo;
      if (u === l || u.nodeType === 8 && u.parentNode === l) break;
      if (o === 4) for (o = r.return; o !== null; ) {
        var s = o.tag;
        if ((s === 3 || s === 4) && (s = o.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
        o = o.return;
      }
      for (; u !== null; ) {
        if (o = en(u), o === null) return;
        if (s = o.tag, s === 5 || s === 6) {
          r = i = o;
          continue e;
        }
        u = u.parentNode;
      }
    }
    r = r.return;
  }
  Mc(function() {
    var a = i, p = Su(n), g = [];
    e: {
      var h = tf.get(e);
      if (h !== void 0) {
        var x = Mu, _ = e;
        switch (e) {
          case "keypress":
            if (_l(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = qp;
            break;
          case "focusin":
            _ = "focus", x = Ai;
            break;
          case "focusout":
            _ = "blur", x = Ai;
            break;
          case "beforeblur":
          case "afterblur":
            x = Ai;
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
            x = Bs;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = Ap;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = th;
            break;
          case Jc:
          case qc:
          case bc:
            x = Bp;
            break;
          case ef:
            x = rh;
            break;
          case "scroll":
            x = $p;
            break;
          case "wheel":
            x = ih;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = Qp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = Qs;
        }
        var v = (t & 4) !== 0, k = !v && e === "scroll", d = v ? h !== null ? h + "Capture" : null : h;
        v = [];
        for (var f = a, c; f !== null; ) {
          c = f;
          var y = c.stateNode;
          if (c.tag === 5 && y !== null && (c = y, d !== null && (y = _r(f, d), y != null && v.push(jr(f, y, c)))), k) break;
          f = f.return;
        }
        0 < v.length && (h = new x(h, _, null, n, p), g.push({ event: h, listeners: v }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (h = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", h && n !== Co && (_ = n.relatedTarget || n.fromElement) && (en(_) || _[vt])) break e;
        if ((x || h) && (h = p.window === p ? p : (h = p.ownerDocument) ? h.defaultView || h.parentWindow : window, x ? (_ = n.relatedTarget || n.toElement, x = a, _ = _ ? en(_) : null, _ !== null && (k = dn(_), _ !== k || _.tag !== 5 && _.tag !== 6) && (_ = null)) : (x = null, _ = a), x !== _)) {
          if (v = Bs, y = "onMouseLeave", d = "onMouseEnter", f = "mouse", (e === "pointerout" || e === "pointerover") && (v = Qs, y = "onPointerLeave", d = "onPointerEnter", f = "pointer"), k = x == null ? h : _n(x), c = _ == null ? h : _n(_), h = new v(y, f + "leave", x, n, p), h.target = k, h.relatedTarget = c, y = null, en(p) === a && (v = new v(d, f + "enter", _, n, p), v.target = c, v.relatedTarget = k, y = v), k = y, x && _) t: {
            for (v = x, d = _, f = 0, c = v; c; c = vn(c)) f++;
            for (c = 0, y = d; y; y = vn(y)) c++;
            for (; 0 < f - c; ) v = vn(v), f--;
            for (; 0 < c - f; ) d = vn(d), c--;
            for (; f--; ) {
              if (v === d || d !== null && v === d.alternate) break t;
              v = vn(v), d = vn(d);
            }
            v = null;
          }
          else v = null;
          x !== null && na(g, h, x, v, !1), _ !== null && k !== null && na(g, k, _, v, !0);
        }
      }
      e: {
        if (h = a ? _n(a) : window, x = h.nodeName && h.nodeName.toLowerCase(), x === "select" || x === "input" && h.type === "file") var m = dh;
        else if (Xs(h)) if (Yc) m = gh;
        else {
          m = hh;
          var S = ph;
        }
        else (x = h.nodeName) && x.toLowerCase() === "input" && (h.type === "checkbox" || h.type === "radio") && (m = mh);
        if (m && (m = m(e, a))) {
          Qc(g, m, n, p);
          break e;
        }
        S && S(e, h, a), e === "focusout" && (S = h._wrapperState) && S.controlled && h.type === "number" && wo(h, "number", h.value);
      }
      switch (S = a ? _n(a) : window, e) {
        case "focusin":
          (Xs(S) || S.contentEditable === "true") && (En = S, No = a, yr = null);
          break;
        case "focusout":
          yr = No = En = null;
          break;
        case "mousedown":
          jo = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          jo = !1, bs(g, n, p);
          break;
        case "selectionchange":
          if (wh) break;
        case "keydown":
        case "keyup":
          bs(g, n, p);
      }
      var T;
      if (Ru) e: {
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
      else kn ? Bc(e, n) && (C = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (C = "onCompositionStart");
      C && (Wc && n.locale !== "ko" && (kn || C !== "onCompositionStart" ? C === "onCompositionEnd" && kn && (T = Uc()) : (Pt = p, _u = "value" in Pt ? Pt.value : Pt.textContent, kn = !0)), S = Al(a, C), 0 < S.length && (C = new Vs(C, e, null, n, p), g.push({ event: C, listeners: S }), T ? C.data = T : (T = Vc(n), T !== null && (C.data = T)))), (T = uh ? sh(e, n) : ah(e, n)) && (a = Al(a, "onBeforeInput"), 0 < a.length && (p = new Vs("onBeforeInput", "beforeinput", null, n, p), g.push({ event: p, listeners: a }), p.data = T));
    }
    nf(g, t);
  });
}
function jr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Al(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, i = l.stateNode;
    l.tag === 5 && i !== null && (l = i, i = _r(e, n), i != null && r.unshift(jr(e, i, l)), i = _r(e, t), i != null && r.push(jr(e, i, l))), e = e.return;
  }
  return r;
}
function vn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function na(e, t, n, r, l) {
  for (var i = t._reactName, o = []; n !== null && n !== r; ) {
    var u = n, s = u.alternate, a = u.stateNode;
    if (s !== null && s === r) break;
    u.tag === 5 && a !== null && (u = a, l ? (s = _r(n, i), s != null && o.unshift(jr(n, s, u))) : l || (s = _r(n, i), s != null && o.push(jr(n, s, u)))), n = n.return;
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var Eh = /\r\n?/g, Ch = /\u0000|\uFFFD/g;
function ra(e) {
  return (typeof e == "string" ? e : "" + e).replace(Eh, `
`).replace(Ch, "");
}
function sl(e, t, n) {
  if (t = ra(t), ra(e) !== t && n) throw Error(R(425));
}
function Ul() {
}
var Lo = null, Io = null;
function Fo(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Do = typeof setTimeout == "function" ? setTimeout : void 0, _h = typeof clearTimeout == "function" ? clearTimeout : void 0, la = typeof Promise == "function" ? Promise : void 0, Mh = typeof queueMicrotask == "function" ? queueMicrotask : typeof la < "u" ? function(e) {
  return la.resolve(null).then(e).catch(Th);
} : Do;
function Th(e) {
  setTimeout(function() {
    throw e;
  });
}
function Xi(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), Rr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  Rr(t);
}
function Ft(e) {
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
function ia(e) {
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
var Xn = Math.random().toString(36).slice(2), st = "__reactFiber$" + Xn, Lr = "__reactProps$" + Xn, vt = "__reactContainer$" + Xn, Oo = "__reactEvents$" + Xn, Rh = "__reactListeners$" + Xn, zh = "__reactHandles$" + Xn;
function en(e) {
  var t = e[st];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[vt] || n[st]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ia(e); e !== null; ) {
        if (n = e[st]) return n;
        e = ia(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Vr(e) {
  return e = e[st] || e[vt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function _n(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(R(33));
}
function si(e) {
  return e[Lr] || null;
}
var $o = [], Mn = -1;
function Bt(e) {
  return { current: e };
}
function q(e) {
  0 > Mn || (e.current = $o[Mn], $o[Mn] = null, Mn--);
}
function Z(e, t) {
  Mn++, $o[Mn] = e.current, e.current = t;
}
var Ut = {}, ve = Bt(Ut), Re = Bt(!1), on = Ut;
function Hn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Ut;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, i;
  for (i in n) l[i] = t[i];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function ze(e) {
  return e = e.childContextTypes, e != null;
}
function Wl() {
  q(Re), q(ve);
}
function oa(e, t, n) {
  if (ve.current !== Ut) throw Error(R(168));
  Z(ve, t), Z(Re, n);
}
function lf(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(R(108, pp(e) || "Unknown", l));
  return ne({}, n, r);
}
function Bl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Ut, on = ve.current, Z(ve, e), Z(Re, Re.current), !0;
}
function ua(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(R(169));
  n ? (e = lf(e, t, on), r.__reactInternalMemoizedMergedChildContext = e, q(Re), q(ve), Z(ve, e)) : q(Re), Z(Re, n);
}
var dt = null, ai = !1, Gi = !1;
function of(e) {
  dt === null ? dt = [e] : dt.push(e);
}
function Ph(e) {
  ai = !0, of(e);
}
function Vt() {
  if (!Gi && dt !== null) {
    Gi = !0;
    var e = 0, t = X;
    try {
      var n = dt;
      for (X = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      dt = null, ai = !1;
    } catch (l) {
      throw dt !== null && (dt = dt.slice(e + 1)), Pc(xu, Vt), l;
    } finally {
      X = t, Gi = !1;
    }
  }
  return null;
}
var Tn = [], Rn = 0, Vl = null, Ql = 0, He = [], Ae = 0, un = null, pt = 1, ht = "";
function Jt(e, t) {
  Tn[Rn++] = Ql, Tn[Rn++] = Vl, Vl = e, Ql = t;
}
function uf(e, t, n) {
  He[Ae++] = pt, He[Ae++] = ht, He[Ae++] = un, un = e;
  var r = pt;
  e = ht;
  var l = 32 - Je(r) - 1;
  r &= ~(1 << l), n += 1;
  var i = 32 - Je(t) + l;
  if (30 < i) {
    var o = l - l % 5;
    i = (r & (1 << o) - 1).toString(32), r >>= o, l -= o, pt = 1 << 32 - Je(t) + l | n << l | r, ht = i + e;
  } else pt = 1 << i | n << l | r, ht = e;
}
function Pu(e) {
  e.return !== null && (Jt(e, 1), uf(e, 1, 0));
}
function Nu(e) {
  for (; e === Vl; ) Vl = Tn[--Rn], Tn[Rn] = null, Ql = Tn[--Rn], Tn[Rn] = null;
  for (; e === un; ) un = He[--Ae], He[Ae] = null, ht = He[--Ae], He[Ae] = null, pt = He[--Ae], He[Ae] = null;
}
var Ie = null, Le = null, b = !1, Ze = null;
function sf(e, t) {
  var n = Ue(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function sa(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Ie = e, Le = Ft(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Ie = e, Le = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = un !== null ? { id: pt, overflow: ht } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ue(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Ie = e, Le = null, !0) : !1;
    default:
      return !1;
  }
}
function Ho(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Ao(e) {
  if (b) {
    var t = Le;
    if (t) {
      var n = t;
      if (!sa(e, t)) {
        if (Ho(e)) throw Error(R(418));
        t = Ft(n.nextSibling);
        var r = Ie;
        t && sa(e, t) ? sf(r, n) : (e.flags = e.flags & -4097 | 2, b = !1, Ie = e);
      }
    } else {
      if (Ho(e)) throw Error(R(418));
      e.flags = e.flags & -4097 | 2, b = !1, Ie = e;
    }
  }
}
function aa(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  Ie = e;
}
function al(e) {
  if (e !== Ie) return !1;
  if (!b) return aa(e), b = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Fo(e.type, e.memoizedProps)), t && (t = Le)) {
    if (Ho(e)) throw af(), Error(R(418));
    for (; t; ) sf(e, t), t = Ft(t.nextSibling);
  }
  if (aa(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(R(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Le = Ft(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Le = null;
    }
  } else Le = Ie ? Ft(e.stateNode.nextSibling) : null;
  return !0;
}
function af() {
  for (var e = Le; e; ) e = Ft(e.nextSibling);
}
function An() {
  Le = Ie = null, b = !1;
}
function ju(e) {
  Ze === null ? Ze = [e] : Ze.push(e);
}
var Nh = xt.ReactCurrentBatchConfig;
function lr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(R(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(R(147, e));
      var l = r, i = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(o) {
        var u = l.refs;
        o === null ? delete u[i] : u[i] = o;
      }, t._stringRef = i, t);
    }
    if (typeof e != "string") throw Error(R(284));
    if (!n._owner) throw Error(R(290, e));
  }
  return e;
}
function cl(e, t) {
  throw e = Object.prototype.toString.call(t), Error(R(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function ca(e) {
  var t = e._init;
  return t(e._payload);
}
function cf(e) {
  function t(d, f) {
    if (e) {
      var c = d.deletions;
      c === null ? (d.deletions = [f], d.flags |= 16) : c.push(f);
    }
  }
  function n(d, f) {
    if (!e) return null;
    for (; f !== null; ) t(d, f), f = f.sibling;
    return null;
  }
  function r(d, f) {
    for (d = /* @__PURE__ */ new Map(); f !== null; ) f.key !== null ? d.set(f.key, f) : d.set(f.index, f), f = f.sibling;
    return d;
  }
  function l(d, f) {
    return d = Ht(d, f), d.index = 0, d.sibling = null, d;
  }
  function i(d, f, c) {
    return d.index = c, e ? (c = d.alternate, c !== null ? (c = c.index, c < f ? (d.flags |= 2, f) : c) : (d.flags |= 2, f)) : (d.flags |= 1048576, f);
  }
  function o(d) {
    return e && d.alternate === null && (d.flags |= 2), d;
  }
  function u(d, f, c, y) {
    return f === null || f.tag !== 6 ? (f = no(c, d.mode, y), f.return = d, f) : (f = l(f, c), f.return = d, f);
  }
  function s(d, f, c, y) {
    var m = c.type;
    return m === xn ? p(d, f, c.props.children, y, c.key) : f !== null && (f.elementType === m || typeof m == "object" && m !== null && m.$$typeof === Mt && ca(m) === f.type) ? (y = l(f, c.props), y.ref = lr(d, f, c), y.return = d, y) : (y = jl(c.type, c.key, c.props, null, d.mode, y), y.ref = lr(d, f, c), y.return = d, y);
  }
  function a(d, f, c, y) {
    return f === null || f.tag !== 4 || f.stateNode.containerInfo !== c.containerInfo || f.stateNode.implementation !== c.implementation ? (f = ro(c, d.mode, y), f.return = d, f) : (f = l(f, c.children || []), f.return = d, f);
  }
  function p(d, f, c, y, m) {
    return f === null || f.tag !== 7 ? (f = ln(c, d.mode, y, m), f.return = d, f) : (f = l(f, c), f.return = d, f);
  }
  function g(d, f, c) {
    if (typeof f == "string" && f !== "" || typeof f == "number") return f = no("" + f, d.mode, c), f.return = d, f;
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case br:
          return c = jl(f.type, f.key, f.props, null, d.mode, c), c.ref = lr(d, null, f), c.return = d, c;
        case Sn:
          return f = ro(f, d.mode, c), f.return = d, f;
        case Mt:
          var y = f._init;
          return g(d, y(f._payload), c);
      }
      if (cr(f) || bn(f)) return f = ln(f, d.mode, c, null), f.return = d, f;
      cl(d, f);
    }
    return null;
  }
  function h(d, f, c, y) {
    var m = f !== null ? f.key : null;
    if (typeof c == "string" && c !== "" || typeof c == "number") return m !== null ? null : u(d, f, "" + c, y);
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case br:
          return c.key === m ? s(d, f, c, y) : null;
        case Sn:
          return c.key === m ? a(d, f, c, y) : null;
        case Mt:
          return m = c._init, h(
            d,
            f,
            m(c._payload),
            y
          );
      }
      if (cr(c) || bn(c)) return m !== null ? null : p(d, f, c, y, null);
      cl(d, c);
    }
    return null;
  }
  function x(d, f, c, y, m) {
    if (typeof y == "string" && y !== "" || typeof y == "number") return d = d.get(c) || null, u(f, d, "" + y, m);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case br:
          return d = d.get(y.key === null ? c : y.key) || null, s(f, d, y, m);
        case Sn:
          return d = d.get(y.key === null ? c : y.key) || null, a(f, d, y, m);
        case Mt:
          var S = y._init;
          return x(d, f, c, S(y._payload), m);
      }
      if (cr(y) || bn(y)) return d = d.get(c) || null, p(f, d, y, m, null);
      cl(f, y);
    }
    return null;
  }
  function _(d, f, c, y) {
    for (var m = null, S = null, T = f, C = f = 0, L = null; T !== null && C < c.length; C++) {
      T.index > C ? (L = T, T = null) : L = T.sibling;
      var P = h(d, T, c[C], y);
      if (P === null) {
        T === null && (T = L);
        break;
      }
      e && T && P.alternate === null && t(d, T), f = i(P, f, C), S === null ? m = P : S.sibling = P, S = P, T = L;
    }
    if (C === c.length) return n(d, T), b && Jt(d, C), m;
    if (T === null) {
      for (; C < c.length; C++) T = g(d, c[C], y), T !== null && (f = i(T, f, C), S === null ? m = T : S.sibling = T, S = T);
      return b && Jt(d, C), m;
    }
    for (T = r(d, T); C < c.length; C++) L = x(T, d, C, c[C], y), L !== null && (e && L.alternate !== null && T.delete(L.key === null ? C : L.key), f = i(L, f, C), S === null ? m = L : S.sibling = L, S = L);
    return e && T.forEach(function(O) {
      return t(d, O);
    }), b && Jt(d, C), m;
  }
  function v(d, f, c, y) {
    var m = bn(c);
    if (typeof m != "function") throw Error(R(150));
    if (c = m.call(c), c == null) throw Error(R(151));
    for (var S = m = null, T = f, C = f = 0, L = null, P = c.next(); T !== null && !P.done; C++, P = c.next()) {
      T.index > C ? (L = T, T = null) : L = T.sibling;
      var O = h(d, T, P.value, y);
      if (O === null) {
        T === null && (T = L);
        break;
      }
      e && T && O.alternate === null && t(d, T), f = i(O, f, C), S === null ? m = O : S.sibling = O, S = O, T = L;
    }
    if (P.done) return n(
      d,
      T
    ), b && Jt(d, C), m;
    if (T === null) {
      for (; !P.done; C++, P = c.next()) P = g(d, P.value, y), P !== null && (f = i(P, f, C), S === null ? m = P : S.sibling = P, S = P);
      return b && Jt(d, C), m;
    }
    for (T = r(d, T); !P.done; C++, P = c.next()) P = x(T, d, C, P.value, y), P !== null && (e && P.alternate !== null && T.delete(P.key === null ? C : P.key), f = i(P, f, C), S === null ? m = P : S.sibling = P, S = P);
    return e && T.forEach(function(B) {
      return t(d, B);
    }), b && Jt(d, C), m;
  }
  function k(d, f, c, y) {
    if (typeof c == "object" && c !== null && c.type === xn && c.key === null && (c = c.props.children), typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case br:
          e: {
            for (var m = c.key, S = f; S !== null; ) {
              if (S.key === m) {
                if (m = c.type, m === xn) {
                  if (S.tag === 7) {
                    n(d, S.sibling), f = l(S, c.props.children), f.return = d, d = f;
                    break e;
                  }
                } else if (S.elementType === m || typeof m == "object" && m !== null && m.$$typeof === Mt && ca(m) === S.type) {
                  n(d, S.sibling), f = l(S, c.props), f.ref = lr(d, S, c), f.return = d, d = f;
                  break e;
                }
                n(d, S);
                break;
              } else t(d, S);
              S = S.sibling;
            }
            c.type === xn ? (f = ln(c.props.children, d.mode, y, c.key), f.return = d, d = f) : (y = jl(c.type, c.key, c.props, null, d.mode, y), y.ref = lr(d, f, c), y.return = d, d = y);
          }
          return o(d);
        case Sn:
          e: {
            for (S = c.key; f !== null; ) {
              if (f.key === S) if (f.tag === 4 && f.stateNode.containerInfo === c.containerInfo && f.stateNode.implementation === c.implementation) {
                n(d, f.sibling), f = l(f, c.children || []), f.return = d, d = f;
                break e;
              } else {
                n(d, f);
                break;
              }
              else t(d, f);
              f = f.sibling;
            }
            f = ro(c, d.mode, y), f.return = d, d = f;
          }
          return o(d);
        case Mt:
          return S = c._init, k(d, f, S(c._payload), y);
      }
      if (cr(c)) return _(d, f, c, y);
      if (bn(c)) return v(d, f, c, y);
      cl(d, c);
    }
    return typeof c == "string" && c !== "" || typeof c == "number" ? (c = "" + c, f !== null && f.tag === 6 ? (n(d, f.sibling), f = l(f, c), f.return = d, d = f) : (n(d, f), f = no(c, d.mode, y), f.return = d, d = f), o(d)) : n(d, f);
  }
  return k;
}
var Un = cf(!0), ff = cf(!1), Yl = Bt(null), Kl = null, zn = null, Lu = null;
function Iu() {
  Lu = zn = Kl = null;
}
function Fu(e) {
  var t = Yl.current;
  q(Yl), e._currentValue = t;
}
function Uo(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Dn(e, t) {
  Kl = e, Lu = zn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Te = !0), e.firstContext = null);
}
function Ve(e) {
  var t = e._currentValue;
  if (Lu !== e) if (e = { context: e, memoizedValue: t, next: null }, zn === null) {
    if (Kl === null) throw Error(R(308));
    zn = e, Kl.dependencies = { lanes: 0, firstContext: e };
  } else zn = zn.next = e;
  return t;
}
var tn = null;
function Du(e) {
  tn === null ? tn = [e] : tn.push(e);
}
function df(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, Du(t)) : (n.next = l.next, l.next = n), t.interleaved = n, wt(e, r);
}
function wt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Tt = !1;
function Ou(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function pf(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function gt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Dt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, Y & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, wt(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, Du(r)) : (t.next = l.next, l.next = t), r.interleaved = t, wt(e, n);
}
function Ml(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ku(e, n);
  }
}
function fa(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var l = null, i = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var o = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        i === null ? l = i = o : i = i.next = o, n = n.next;
      } while (n !== null);
      i === null ? l = i = t : i = i.next = t;
    } else l = i = t;
    n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Xl(e, t, n, r) {
  var l = e.updateQueue;
  Tt = !1;
  var i = l.firstBaseUpdate, o = l.lastBaseUpdate, u = l.shared.pending;
  if (u !== null) {
    l.shared.pending = null;
    var s = u, a = s.next;
    s.next = null, o === null ? i = a : o.next = a, o = s;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, u = p.lastBaseUpdate, u !== o && (u === null ? p.firstBaseUpdate = a : u.next = a, p.lastBaseUpdate = s));
  }
  if (i !== null) {
    var g = l.baseState;
    o = 0, p = a = s = null, u = i;
    do {
      var h = u.lane, x = u.eventTime;
      if ((r & h) === h) {
        p !== null && (p = p.next = {
          eventTime: x,
          lane: 0,
          tag: u.tag,
          payload: u.payload,
          callback: u.callback,
          next: null
        });
        e: {
          var _ = e, v = u;
          switch (h = t, x = n, v.tag) {
            case 1:
              if (_ = v.payload, typeof _ == "function") {
                g = _.call(x, g, h);
                break e;
              }
              g = _;
              break e;
            case 3:
              _.flags = _.flags & -65537 | 128;
            case 0:
              if (_ = v.payload, h = typeof _ == "function" ? _.call(x, g, h) : _, h == null) break e;
              g = ne({}, g, h);
              break e;
            case 2:
              Tt = !0;
          }
        }
        u.callback !== null && u.lane !== 0 && (e.flags |= 64, h = l.effects, h === null ? l.effects = [u] : h.push(u));
      } else x = { eventTime: x, lane: h, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, p === null ? (a = p = x, s = g) : p = p.next = x, o |= h;
      if (u = u.next, u === null) {
        if (u = l.shared.pending, u === null) break;
        h = u, u = h.next, h.next = null, l.lastBaseUpdate = h, l.shared.pending = null;
      }
    } while (!0);
    if (p === null && (s = g), l.baseState = s, l.firstBaseUpdate = a, l.lastBaseUpdate = p, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        o |= l.lane, l = l.next;
      while (l !== t);
    } else i === null && (l.shared.lanes = 0);
    an |= o, e.lanes = o, e.memoizedState = g;
  }
}
function da(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(R(191, l));
      l.call(r);
    }
  }
}
var Qr = {}, ct = Bt(Qr), Ir = Bt(Qr), Fr = Bt(Qr);
function nn(e) {
  if (e === Qr) throw Error(R(174));
  return e;
}
function $u(e, t) {
  switch (Z(Fr, t), Z(Ir, e), Z(ct, Qr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : xo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = xo(t, e);
  }
  q(ct), Z(ct, t);
}
function Wn() {
  q(ct), q(Ir), q(Fr);
}
function hf(e) {
  nn(Fr.current);
  var t = nn(ct.current), n = xo(t, e.type);
  t !== n && (Z(Ir, e), Z(ct, n));
}
function Hu(e) {
  Ir.current === e && (q(ct), q(Ir));
}
var ee = Bt(0);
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
var Zi = [];
function Au() {
  for (var e = 0; e < Zi.length; e++) Zi[e]._workInProgressVersionPrimary = null;
  Zi.length = 0;
}
var Tl = xt.ReactCurrentDispatcher, Ji = xt.ReactCurrentBatchConfig, sn = 0, te = null, ue = null, ae = null, Zl = !1, vr = !1, Dr = 0, jh = 0;
function me() {
  throw Error(R(321));
}
function Uu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!be(e[n], t[n])) return !1;
  return !0;
}
function Wu(e, t, n, r, l, i) {
  if (sn = i, te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Tl.current = e === null || e.memoizedState === null ? Dh : Oh, e = n(r, l), vr) {
    i = 0;
    do {
      if (vr = !1, Dr = 0, 25 <= i) throw Error(R(301));
      i += 1, ae = ue = null, t.updateQueue = null, Tl.current = $h, e = n(r, l);
    } while (vr);
  }
  if (Tl.current = Jl, t = ue !== null && ue.next !== null, sn = 0, ae = ue = te = null, Zl = !1, t) throw Error(R(300));
  return e;
}
function Bu() {
  var e = Dr !== 0;
  return Dr = 0, e;
}
function ut() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ae === null ? te.memoizedState = ae = e : ae = ae.next = e, ae;
}
function Qe() {
  if (ue === null) {
    var e = te.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ue.next;
  var t = ae === null ? te.memoizedState : ae.next;
  if (t !== null) ae = t, ue = e;
  else {
    if (e === null) throw Error(R(310));
    ue = e, e = { memoizedState: ue.memoizedState, baseState: ue.baseState, baseQueue: ue.baseQueue, queue: ue.queue, next: null }, ae === null ? te.memoizedState = ae = e : ae = ae.next = e;
  }
  return ae;
}
function Or(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function qi(e) {
  var t = Qe(), n = t.queue;
  if (n === null) throw Error(R(311));
  n.lastRenderedReducer = e;
  var r = ue, l = r.baseQueue, i = n.pending;
  if (i !== null) {
    if (l !== null) {
      var o = l.next;
      l.next = i.next, i.next = o;
    }
    r.baseQueue = l = i, n.pending = null;
  }
  if (l !== null) {
    i = l.next, r = r.baseState;
    var u = o = null, s = null, a = i;
    do {
      var p = a.lane;
      if ((sn & p) === p) s !== null && (s = s.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var g = {
          lane: p,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        s === null ? (u = s = g, o = r) : s = s.next = g, te.lanes |= p, an |= p;
      }
      a = a.next;
    } while (a !== null && a !== i);
    s === null ? o = r : s.next = u, be(r, t.memoizedState) || (Te = !0), t.memoizedState = r, t.baseState = o, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      i = l.lane, te.lanes |= i, an |= i, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function bi(e) {
  var t = Qe(), n = t.queue;
  if (n === null) throw Error(R(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, i = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var o = l = l.next;
    do
      i = e(i, o.action), o = o.next;
    while (o !== l);
    be(i, t.memoizedState) || (Te = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
  }
  return [i, r];
}
function mf() {
}
function gf(e, t) {
  var n = te, r = Qe(), l = t(), i = !be(r.memoizedState, l);
  if (i && (r.memoizedState = l, Te = !0), r = r.queue, Vu(wf.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || ae !== null && ae.memoizedState.tag & 1) {
    if (n.flags |= 2048, $r(9, vf.bind(null, n, r, l, t), void 0, null), ce === null) throw Error(R(349));
    sn & 30 || yf(n, t, l);
  }
  return l;
}
function yf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, te.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function vf(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Sf(t) && xf(e);
}
function wf(e, t, n) {
  return n(function() {
    Sf(t) && xf(e);
  });
}
function Sf(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !be(e, n);
  } catch {
    return !0;
  }
}
function xf(e) {
  var t = wt(e, 1);
  t !== null && qe(t, e, 1, -1);
}
function pa(e) {
  var t = ut();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Or, lastRenderedState: e }, t.queue = e, e = e.dispatch = Fh.bind(null, te, e), [t.memoizedState, e];
}
function $r(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = te.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, te.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function kf() {
  return Qe().memoizedState;
}
function Rl(e, t, n, r) {
  var l = ut();
  te.flags |= e, l.memoizedState = $r(1 | t, n, void 0, r === void 0 ? null : r);
}
function ci(e, t, n, r) {
  var l = Qe();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (ue !== null) {
    var o = ue.memoizedState;
    if (i = o.destroy, r !== null && Uu(r, o.deps)) {
      l.memoizedState = $r(t, n, i, r);
      return;
    }
  }
  te.flags |= e, l.memoizedState = $r(1 | t, n, i, r);
}
function ha(e, t) {
  return Rl(8390656, 8, e, t);
}
function Vu(e, t) {
  return ci(2048, 8, e, t);
}
function Ef(e, t) {
  return ci(4, 2, e, t);
}
function Cf(e, t) {
  return ci(4, 4, e, t);
}
function _f(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Mf(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ci(4, 4, _f.bind(null, t, e), n);
}
function Qu() {
}
function Tf(e, t) {
  var n = Qe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Uu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Rf(e, t) {
  var n = Qe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Uu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function zf(e, t, n) {
  return sn & 21 ? (be(n, t) || (n = Lc(), te.lanes |= n, an |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Te = !0), e.memoizedState = n);
}
function Lh(e, t) {
  var n = X;
  X = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Ji.transition;
  Ji.transition = {};
  try {
    e(!1), t();
  } finally {
    X = n, Ji.transition = r;
  }
}
function Pf() {
  return Qe().memoizedState;
}
function Ih(e, t, n) {
  var r = $t(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Nf(e)) jf(t, n);
  else if (n = df(e, t, n, r), n !== null) {
    var l = xe();
    qe(n, e, r, l), Lf(n, t, r);
  }
}
function Fh(e, t, n) {
  var r = $t(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Nf(e)) jf(t, l);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
      var o = t.lastRenderedState, u = i(o, n);
      if (l.hasEagerState = !0, l.eagerState = u, be(u, o)) {
        var s = t.interleaved;
        s === null ? (l.next = l, Du(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = df(e, t, l, r), n !== null && (l = xe(), qe(n, e, r, l), Lf(n, t, r));
  }
}
function Nf(e) {
  var t = e.alternate;
  return e === te || t !== null && t === te;
}
function jf(e, t) {
  vr = Zl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Lf(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ku(e, n);
  }
}
var Jl = { readContext: Ve, useCallback: me, useContext: me, useEffect: me, useImperativeHandle: me, useInsertionEffect: me, useLayoutEffect: me, useMemo: me, useReducer: me, useRef: me, useState: me, useDebugValue: me, useDeferredValue: me, useTransition: me, useMutableSource: me, useSyncExternalStore: me, useId: me, unstable_isNewReconciler: !1 }, Dh = { readContext: Ve, useCallback: function(e, t) {
  return ut().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Ve, useEffect: ha, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Rl(
    4194308,
    4,
    _f.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return Rl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Rl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = ut();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = ut();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Ih.bind(null, te, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = ut();
  return e = { current: e }, t.memoizedState = e;
}, useState: pa, useDebugValue: Qu, useDeferredValue: function(e) {
  return ut().memoizedState = e;
}, useTransition: function() {
  var e = pa(!1), t = e[0];
  return e = Lh.bind(null, e[1]), ut().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = te, l = ut();
  if (b) {
    if (n === void 0) throw Error(R(407));
    n = n();
  } else {
    if (n = t(), ce === null) throw Error(R(349));
    sn & 30 || yf(r, t, n);
  }
  l.memoizedState = n;
  var i = { value: n, getSnapshot: t };
  return l.queue = i, ha(wf.bind(
    null,
    r,
    i,
    e
  ), [e]), r.flags |= 2048, $r(9, vf.bind(null, r, i, n, t), void 0, null), n;
}, useId: function() {
  var e = ut(), t = ce.identifierPrefix;
  if (b) {
    var n = ht, r = pt;
    n = (r & ~(1 << 32 - Je(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Dr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = jh++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Oh = {
  readContext: Ve,
  useCallback: Tf,
  useContext: Ve,
  useEffect: Vu,
  useImperativeHandle: Mf,
  useInsertionEffect: Ef,
  useLayoutEffect: Cf,
  useMemo: Rf,
  useReducer: qi,
  useRef: kf,
  useState: function() {
    return qi(Or);
  },
  useDebugValue: Qu,
  useDeferredValue: function(e) {
    var t = Qe();
    return zf(t, ue.memoizedState, e);
  },
  useTransition: function() {
    var e = qi(Or)[0], t = Qe().memoizedState;
    return [e, t];
  },
  useMutableSource: mf,
  useSyncExternalStore: gf,
  useId: Pf,
  unstable_isNewReconciler: !1
}, $h = { readContext: Ve, useCallback: Tf, useContext: Ve, useEffect: Vu, useImperativeHandle: Mf, useInsertionEffect: Ef, useLayoutEffect: Cf, useMemo: Rf, useReducer: bi, useRef: kf, useState: function() {
  return bi(Or);
}, useDebugValue: Qu, useDeferredValue: function(e) {
  var t = Qe();
  return ue === null ? t.memoizedState = e : zf(t, ue.memoizedState, e);
}, useTransition: function() {
  var e = bi(Or)[0], t = Qe().memoizedState;
  return [e, t];
}, useMutableSource: mf, useSyncExternalStore: gf, useId: Pf, unstable_isNewReconciler: !1 };
function Xe(e, t) {
  if (e && e.defaultProps) {
    t = ne({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Wo(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : ne({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var fi = { isMounted: function(e) {
  return (e = e._reactInternals) ? dn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = xe(), l = $t(e), i = gt(r, l);
  i.payload = t, n != null && (i.callback = n), t = Dt(e, i, l), t !== null && (qe(t, e, l, r), Ml(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = xe(), l = $t(e), i = gt(r, l);
  i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Dt(e, i, l), t !== null && (qe(t, e, l, r), Ml(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = xe(), r = $t(e), l = gt(n, r);
  l.tag = 2, t != null && (l.callback = t), t = Dt(e, l, r), t !== null && (qe(t, e, r, n), Ml(t, e, r));
} };
function ma(e, t, n, r, l, i, o) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Pr(n, r) || !Pr(l, i) : !0;
}
function If(e, t, n) {
  var r = !1, l = Ut, i = t.contextType;
  return typeof i == "object" && i !== null ? i = Ve(i) : (l = ze(t) ? on : ve.current, r = t.contextTypes, i = (r = r != null) ? Hn(e, l) : Ut), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fi, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
}
function ga(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fi.enqueueReplaceState(t, t.state, null);
}
function Bo(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, Ou(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? l.context = Ve(i) : (i = ze(t) ? on : ve.current, l.context = Hn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Wo(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && fi.enqueueReplaceState(l, l.state, null), Xl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Bn(e, t) {
  try {
    var n = "", r = t;
    do
      n += dp(r), r = r.return;
    while (r);
    var l = n;
  } catch (i) {
    l = `
Error generating stack: ` + i.message + `
` + i.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function eo(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Vo(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Hh = typeof WeakMap == "function" ? WeakMap : Map;
function Ff(e, t, n) {
  n = gt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    bl || (bl = !0, eu = r), Vo(e, t);
  }, n;
}
function Df(e, t, n) {
  n = gt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Vo(e, t);
    };
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
    Vo(e, t), typeof r != "function" && (Ot === null ? Ot = /* @__PURE__ */ new Set([this]) : Ot.add(this));
    var o = t.stack;
    this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
  }), n;
}
function ya(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Hh();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = bh.bind(null, e, t, n), t.then(e, e));
}
function va(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function wa(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = gt(-1, 1), t.tag = 2, Dt(n, t, 1))), n.lanes |= 1), e);
}
var Ah = xt.ReactCurrentOwner, Te = !1;
function Se(e, t, n, r) {
  t.child = e === null ? ff(t, null, n, r) : Un(t, e.child, n, r);
}
function Sa(e, t, n, r, l) {
  n = n.render;
  var i = t.ref;
  return Dn(t, l), r = Wu(e, t, n, r, i, l), n = Bu(), e !== null && !Te ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, St(e, t, l)) : (b && n && Pu(t), t.flags |= 1, Se(e, t, r, l), t.child);
}
function xa(e, t, n, r, l) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" && !bu(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Of(e, t, i, r, l)) : (e = jl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (i = e.child, !(e.lanes & l)) {
    var o = i.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Pr, n(o, r) && e.ref === t.ref) return St(e, t, l);
  }
  return t.flags |= 1, e = Ht(i, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Of(e, t, n, r, l) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (Pr(i, r) && e.ref === t.ref) if (Te = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) e.flags & 131072 && (Te = !0);
    else return t.lanes = e.lanes, St(e, t, l);
  }
  return Qo(e, t, n, r, l);
}
function $f(e, t, n) {
  var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Z(Nn, je), je |= n;
  else {
    if (!(n & 1073741824)) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Z(Nn, je), je |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, Z(Nn, je), je |= r;
  }
  else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, Z(Nn, je), je |= r;
  return Se(e, t, l, n), t.child;
}
function Hf(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Qo(e, t, n, r, l) {
  var i = ze(n) ? on : ve.current;
  return i = Hn(t, i), Dn(t, l), n = Wu(e, t, n, r, i, l), r = Bu(), e !== null && !Te ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, St(e, t, l)) : (b && r && Pu(t), t.flags |= 1, Se(e, t, n, l), t.child);
}
function ka(e, t, n, r, l) {
  if (ze(n)) {
    var i = !0;
    Bl(t);
  } else i = !1;
  if (Dn(t, l), t.stateNode === null) zl(e, t), If(t, n, r), Bo(t, n, r, l), r = !0;
  else if (e === null) {
    var o = t.stateNode, u = t.memoizedProps;
    o.props = u;
    var s = o.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = Ve(a) : (a = ze(n) ? on : ve.current, a = Hn(t, a));
    var p = n.getDerivedStateFromProps, g = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function";
    g || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== r || s !== a) && ga(t, o, r, a), Tt = !1;
    var h = t.memoizedState;
    o.state = h, Xl(t, r, o, l), s = t.memoizedState, u !== r || h !== s || Re.current || Tt ? (typeof p == "function" && (Wo(t, n, p, r), s = t.memoizedState), (u = Tt || ma(t, n, u, r, h, s, a)) ? (g || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), o.props = r, o.state = s, o.context = a, r = u) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    o = t.stateNode, pf(e, t), u = t.memoizedProps, a = t.type === t.elementType ? u : Xe(t.type, u), o.props = a, g = t.pendingProps, h = o.context, s = n.contextType, typeof s == "object" && s !== null ? s = Ve(s) : (s = ze(n) ? on : ve.current, s = Hn(t, s));
    var x = n.getDerivedStateFromProps;
    (p = typeof x == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (u !== g || h !== s) && ga(t, o, r, s), Tt = !1, h = t.memoizedState, o.state = h, Xl(t, r, o, l);
    var _ = t.memoizedState;
    u !== g || h !== _ || Re.current || Tt ? (typeof x == "function" && (Wo(t, n, x, r), _ = t.memoizedState), (a = Tt || ma(t, n, a, r, h, _, s) || !1) ? (p || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, _, s), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, _, s)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = _), o.props = r, o.state = _, o.context = s, r = a) : (typeof o.componentDidUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && h === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Yo(e, t, n, r, i, l);
}
function Yo(e, t, n, r, l, i) {
  Hf(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return l && ua(t, n, !1), St(e, t, i);
  r = t.stateNode, Ah.current = t;
  var u = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && o ? (t.child = Un(t, e.child, null, i), t.child = Un(t, null, u, i)) : Se(e, t, u, i), t.memoizedState = r.state, l && ua(t, n, !0), t.child;
}
function Af(e) {
  var t = e.stateNode;
  t.pendingContext ? oa(e, t.pendingContext, t.pendingContext !== t.context) : t.context && oa(e, t.context, !1), $u(e, t.containerInfo);
}
function Ea(e, t, n, r, l) {
  return An(), ju(l), t.flags |= 256, Se(e, t, n, r), t.child;
}
var Ko = { dehydrated: null, treeContext: null, retryLane: 0 };
function Xo(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Uf(e, t, n) {
  var r = t.pendingProps, l = ee.current, i = !1, o = (t.flags & 128) !== 0, u;
  if ((u = o) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Z(ee, l & 1), e === null)
    return Ao(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, o = { mode: "hidden", children: o }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = o) : i = hi(o, r, 0, null), e = ln(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = Xo(n), t.memoizedState = Ko, e) : Yu(t, o));
  if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return Uh(e, t, o, r, u, l, n);
  if (i) {
    i = r.fallback, o = t.mode, l = e.child, u = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(o & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Ht(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? i = Ht(u, i) : (i = ln(i, o, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, o = e.child.memoizedState, o = o === null ? Xo(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, i.memoizedState = o, i.childLanes = e.childLanes & ~n, t.memoizedState = Ko, r;
  }
  return i = e.child, e = i.sibling, r = Ht(i, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Yu(e, t) {
  return t = hi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function fl(e, t, n, r) {
  return r !== null && ju(r), Un(t, e.child, null, n), e = Yu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Uh(e, t, n, r, l, i, o) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = eo(Error(R(422))), fl(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = hi({ mode: "visible", children: r.children }, l, 0, null), i = ln(i, l, o, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && Un(t, e.child, null, o), t.child.memoizedState = Xo(o), t.memoizedState = Ko, i);
  if (!(t.mode & 1)) return fl(e, t, o, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
    return r = u, i = Error(R(419)), r = eo(i, r, void 0), fl(e, t, o, r);
  }
  if (u = (o & e.childLanes) !== 0, Te || u) {
    if (r = ce, r !== null) {
      switch (o & -o) {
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
      l = l & (r.suspendedLanes | o) ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, wt(e, l), qe(r, e, l, -1));
    }
    return qu(), r = eo(Error(R(421))), fl(e, t, o, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = em.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, Le = Ft(l.nextSibling), Ie = t, b = !0, Ze = null, e !== null && (He[Ae++] = pt, He[Ae++] = ht, He[Ae++] = un, pt = e.id, ht = e.overflow, un = t), t = Yu(t, r.children), t.flags |= 4096, t);
}
function Ca(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Uo(e.return, t, n);
}
function to(e, t, n, r, l) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
}
function Wf(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, i = r.tail;
  if (Se(e, t, r.children, n), r = ee.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Ca(e, n, t);
      else if (e.tag === 19) Ca(e, n, t);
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
  if (Z(ee, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Gl(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), to(t, !1, l, n, i);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Gl(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      to(t, !0, n, null, i);
      break;
    case "together":
      to(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function zl(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function St(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), an |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(R(153));
  if (t.child !== null) {
    for (e = t.child, n = Ht(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Ht(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Wh(e, t, n) {
  switch (t.tag) {
    case 3:
      Af(t), An();
      break;
    case 5:
      hf(t);
      break;
    case 1:
      ze(t.type) && Bl(t);
      break;
    case 4:
      $u(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      Z(Yl, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (Z(ee, ee.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Uf(e, t, n) : (Z(ee, ee.current & 1), e = St(e, t, n), e !== null ? e.sibling : null);
      Z(ee, ee.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Wf(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Z(ee, ee.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, $f(e, t, n);
  }
  return St(e, t, n);
}
var Bf, Go, Vf, Qf;
Bf = function(e, t) {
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
Go = function() {
};
Vf = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, nn(ct.current);
    var i = null;
    switch (n) {
      case "input":
        l = yo(e, l), r = yo(e, r), i = [];
        break;
      case "select":
        l = ne({}, l, { value: void 0 }), r = ne({}, r, { value: void 0 }), i = [];
        break;
      case "textarea":
        l = So(e, l), r = So(e, r), i = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Ul);
    }
    ko(n, r);
    var o;
    n = null;
    for (a in l) if (!r.hasOwnProperty(a) && l.hasOwnProperty(a) && l[a] != null) if (a === "style") {
      var u = l[a];
      for (o in u) u.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (Er.hasOwnProperty(a) ? i || (i = []) : (i = i || []).push(a, null));
    for (a in r) {
      var s = r[a];
      if (u = l != null ? l[a] : void 0, r.hasOwnProperty(a) && s !== u && (s != null || u != null)) if (a === "style") if (u) {
        for (o in u) !u.hasOwnProperty(o) || s && s.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
        for (o in s) s.hasOwnProperty(o) && u[o] !== s[o] && (n || (n = {}), n[o] = s[o]);
      } else n || (i || (i = []), i.push(
        a,
        n
      )), n = s;
      else a === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (i = i || []).push(a, s)) : a === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(a, "" + s) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (Er.hasOwnProperty(a) ? (s != null && a === "onScroll" && J("scroll", e), i || u === s || (i = [])) : (i = i || []).push(a, s));
    }
    n && (i = i || []).push("style", n);
    var a = i;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
Qf = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function ir(e, t) {
  if (!b) switch (e.tailMode) {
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
function ge(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Bh(e, t, n) {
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
      return ge(t), null;
    case 1:
      return ze(t.type) && Wl(), ge(t), null;
    case 3:
      return r = t.stateNode, Wn(), q(Re), q(ve), Au(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (al(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ze !== null && (ru(Ze), Ze = null))), Go(e, t), ge(t), null;
    case 5:
      Hu(t);
      var l = nn(Fr.current);
      if (n = t.type, e !== null && t.stateNode != null) Vf(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(R(166));
          return ge(t), null;
        }
        if (e = nn(ct.current), al(t)) {
          r = t.stateNode, n = t.type;
          var i = t.memoizedProps;
          switch (r[st] = t, r[Lr] = i, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              J("cancel", r), J("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              J("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < dr.length; l++) J(dr[l], r);
              break;
            case "source":
              J("error", r);
              break;
            case "img":
            case "image":
            case "link":
              J(
                "error",
                r
              ), J("load", r);
              break;
            case "details":
              J("toggle", r);
              break;
            case "input":
              Ls(r, i), J("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!i.multiple }, J("invalid", r);
              break;
            case "textarea":
              Fs(r, i), J("invalid", r);
          }
          ko(n, i), l = null;
          for (var o in i) if (i.hasOwnProperty(o)) {
            var u = i[o];
            o === "children" ? typeof u == "string" ? r.textContent !== u && (i.suppressHydrationWarning !== !0 && sl(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (i.suppressHydrationWarning !== !0 && sl(
              r.textContent,
              u,
              e
            ), l = ["children", "" + u]) : Er.hasOwnProperty(o) && u != null && o === "onScroll" && J("scroll", r);
          }
          switch (n) {
            case "input":
              el(r), Is(r, i, !0);
              break;
            case "textarea":
              el(r), Ds(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = Ul);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          o = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = vc(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[st] = t, e[Lr] = r, Bf(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (o = Eo(n, r), n) {
              case "dialog":
                J("cancel", e), J("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                J("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < dr.length; l++) J(dr[l], e);
                l = r;
                break;
              case "source":
                J("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                J(
                  "error",
                  e
                ), J("load", e), l = r;
                break;
              case "details":
                J("toggle", e), l = r;
                break;
              case "input":
                Ls(e, r), l = yo(e, r), J("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = ne({}, r, { value: void 0 }), J("invalid", e);
                break;
              case "textarea":
                Fs(e, r), l = So(e, r), J("invalid", e);
                break;
              default:
                l = r;
            }
            ko(n, l), u = l;
            for (i in u) if (u.hasOwnProperty(i)) {
              var s = u[i];
              i === "style" ? xc(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && wc(e, s)) : i === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && Cr(e, s) : typeof s == "number" && Cr(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Er.hasOwnProperty(i) ? s != null && i === "onScroll" && J("scroll", e) : s != null && gu(e, i, s, o));
            }
            switch (n) {
              case "input":
                el(e), Is(e, r, !1);
                break;
              case "textarea":
                el(e), Ds(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + At(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, i = r.value, i != null ? jn(e, !!r.multiple, i, !1) : r.defaultValue != null && jn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Ul);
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
      return ge(t), null;
    case 6:
      if (e && t.stateNode != null) Qf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(R(166));
        if (n = nn(Fr.current), nn(ct.current), al(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[st] = t, (i = r.nodeValue !== n) && (e = Ie, e !== null)) switch (e.tag) {
            case 3:
              sl(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && sl(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          i && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[st] = t, t.stateNode = r;
      }
      return ge(t), null;
    case 13:
      if (q(ee), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (b && Le !== null && t.mode & 1 && !(t.flags & 128)) af(), An(), t.flags |= 98560, i = !1;
        else if (i = al(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!i) throw Error(R(318));
            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(R(317));
            i[st] = t;
          } else An(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ge(t), i = !1;
        } else Ze !== null && (ru(Ze), Ze = null), i = !0;
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ee.current & 1 ? se === 0 && (se = 3) : qu())), t.updateQueue !== null && (t.flags |= 4), ge(t), null);
    case 4:
      return Wn(), Go(e, t), e === null && Nr(t.stateNode.containerInfo), ge(t), null;
    case 10:
      return Fu(t.type._context), ge(t), null;
    case 17:
      return ze(t.type) && Wl(), ge(t), null;
    case 19:
      if (q(ee), i = t.memoizedState, i === null) return ge(t), null;
      if (r = (t.flags & 128) !== 0, o = i.rendering, o === null) if (r) ir(i, !1);
      else {
        if (se !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (o = Gl(e), o !== null) {
            for (t.flags |= 128, ir(i, !1), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, o = i.alternate, o === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = o.childLanes, i.lanes = o.lanes, i.child = o.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = o.memoizedProps, i.memoizedState = o.memoizedState, i.updateQueue = o.updateQueue, i.type = o.type, e = o.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return Z(ee, ee.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        i.tail !== null && le() > Vn && (t.flags |= 128, r = !0, ir(i, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Gl(o), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ir(i, !0), i.tail === null && i.tailMode === "hidden" && !o.alternate && !b) return ge(t), null;
        } else 2 * le() - i.renderingStartTime > Vn && n !== 1073741824 && (t.flags |= 128, r = !0, ir(i, !1), t.lanes = 4194304);
        i.isBackwards ? (o.sibling = t.child, t.child = o) : (n = i.last, n !== null ? n.sibling = o : t.child = o, i.last = o);
      }
      return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = le(), t.sibling = null, n = ee.current, Z(ee, r ? n & 1 | 2 : n & 1), t) : (ge(t), null);
    case 22:
    case 23:
      return Ju(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? je & 1073741824 && (ge(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ge(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(R(156, t.tag));
}
function Vh(e, t) {
  switch (Nu(t), t.tag) {
    case 1:
      return ze(t.type) && Wl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Wn(), q(Re), q(ve), Au(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Hu(t), null;
    case 13:
      if (q(ee), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(R(340));
        An();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return q(ee), null;
    case 4:
      return Wn(), null;
    case 10:
      return Fu(t.type._context), null;
    case 22:
    case 23:
      return Ju(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var dl = !1, ye = !1, Qh = typeof WeakSet == "function" ? WeakSet : Set, D = null;
function Pn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    re(e, t, r);
  }
  else n.current = null;
}
function Zo(e, t, n) {
  try {
    n();
  } catch (r) {
    re(e, t, r);
  }
}
var _a = !1;
function Yh(e, t) {
  if (Lo = $l, e = Gc(), zu(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var l = r.anchorOffset, i = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, i.nodeType;
        } catch {
          n = null;
          break e;
        }
        var o = 0, u = -1, s = -1, a = 0, p = 0, g = e, h = null;
        t: for (; ; ) {
          for (var x; g !== n || l !== 0 && g.nodeType !== 3 || (u = o + l), g !== i || r !== 0 && g.nodeType !== 3 || (s = o + r), g.nodeType === 3 && (o += g.nodeValue.length), (x = g.firstChild) !== null; )
            h = g, g = x;
          for (; ; ) {
            if (g === e) break t;
            if (h === n && ++a === l && (u = o), h === i && ++p === r && (s = o), (x = g.nextSibling) !== null) break;
            g = h, h = g.parentNode;
          }
          g = x;
        }
        n = u === -1 || s === -1 ? null : { start: u, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Io = { focusedElem: e, selectionRange: n }, $l = !1, D = t; D !== null; ) if (t = D, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, D = e;
  else for (; D !== null; ) {
    t = D;
    try {
      var _ = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (_ !== null) {
            var v = _.memoizedProps, k = _.memoizedState, d = t.stateNode, f = d.getSnapshotBeforeUpdate(t.elementType === t.type ? v : Xe(t.type, v), k);
            d.__reactInternalSnapshotBeforeUpdate = f;
          }
          break;
        case 3:
          var c = t.stateNode.containerInfo;
          c.nodeType === 1 ? c.textContent = "" : c.nodeType === 9 && c.documentElement && c.removeChild(c.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(R(163));
      }
    } catch (y) {
      re(t, t.return, y);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, D = e;
      break;
    }
    D = t.return;
  }
  return _ = _a, _a = !1, _;
}
function wr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var i = l.destroy;
        l.destroy = void 0, i !== void 0 && Zo(t, n, i);
      }
      l = l.next;
    } while (l !== r);
  }
}
function di(e, t) {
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
function Jo(e) {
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
function Yf(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Yf(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[st], delete t[Lr], delete t[Oo], delete t[Rh], delete t[zh])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Kf(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Ma(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Kf(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function qo(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ul));
  else if (r !== 4 && (e = e.child, e !== null)) for (qo(e, t, n), e = e.sibling; e !== null; ) qo(e, t, n), e = e.sibling;
}
function bo(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (bo(e, t, n), e = e.sibling; e !== null; ) bo(e, t, n), e = e.sibling;
}
var de = null, Ge = !1;
function Et(e, t, n) {
  for (n = n.child; n !== null; ) Xf(e, t, n), n = n.sibling;
}
function Xf(e, t, n) {
  if (at && typeof at.onCommitFiberUnmount == "function") try {
    at.onCommitFiberUnmount(li, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      ye || Pn(n, t);
    case 6:
      var r = de, l = Ge;
      de = null, Et(e, t, n), de = r, Ge = l, de !== null && (Ge ? (e = de, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : de.removeChild(n.stateNode));
      break;
    case 18:
      de !== null && (Ge ? (e = de, n = n.stateNode, e.nodeType === 8 ? Xi(e.parentNode, n) : e.nodeType === 1 && Xi(e, n), Rr(e)) : Xi(de, n.stateNode));
      break;
    case 4:
      r = de, l = Ge, de = n.stateNode.containerInfo, Ge = !0, Et(e, t, n), de = r, Ge = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!ye && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var i = l, o = i.destroy;
          i = i.tag, o !== void 0 && (i & 2 || i & 4) && Zo(n, t, o), l = l.next;
        } while (l !== r);
      }
      Et(e, t, n);
      break;
    case 1:
      if (!ye && (Pn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (u) {
        re(n, t, u);
      }
      Et(e, t, n);
      break;
    case 21:
      Et(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (ye = (r = ye) || n.memoizedState !== null, Et(e, t, n), ye = r) : Et(e, t, n);
      break;
    default:
      Et(e, t, n);
  }
}
function Ta(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Qh()), t.forEach(function(r) {
      var l = tm.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function Ke(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var i = e, o = t, u = o;
      e: for (; u !== null; ) {
        switch (u.tag) {
          case 5:
            de = u.stateNode, Ge = !1;
            break e;
          case 3:
            de = u.stateNode.containerInfo, Ge = !0;
            break e;
          case 4:
            de = u.stateNode.containerInfo, Ge = !0;
            break e;
        }
        u = u.return;
      }
      if (de === null) throw Error(R(160));
      Xf(i, o, l), de = null, Ge = !1;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (a) {
      re(l, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Gf(t, e), t = t.sibling;
}
function Gf(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Ke(t, e), ot(e), r & 4) {
        try {
          wr(3, e, e.return), di(3, e);
        } catch (v) {
          re(e, e.return, v);
        }
        try {
          wr(5, e, e.return);
        } catch (v) {
          re(e, e.return, v);
        }
      }
      break;
    case 1:
      Ke(t, e), ot(e), r & 512 && n !== null && Pn(n, n.return);
      break;
    case 5:
      if (Ke(t, e), ot(e), r & 512 && n !== null && Pn(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          Cr(l, "");
        } catch (v) {
          re(e, e.return, v);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var i = e.memoizedProps, o = n !== null ? n.memoizedProps : i, u = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          u === "input" && i.type === "radio" && i.name != null && gc(l, i), Eo(u, o);
          var a = Eo(u, i);
          for (o = 0; o < s.length; o += 2) {
            var p = s[o], g = s[o + 1];
            p === "style" ? xc(l, g) : p === "dangerouslySetInnerHTML" ? wc(l, g) : p === "children" ? Cr(l, g) : gu(l, p, g, a);
          }
          switch (u) {
            case "input":
              vo(l, i);
              break;
            case "textarea":
              yc(l, i);
              break;
            case "select":
              var h = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!i.multiple;
              var x = i.value;
              x != null ? jn(l, !!i.multiple, x, !1) : h !== !!i.multiple && (i.defaultValue != null ? jn(
                l,
                !!i.multiple,
                i.defaultValue,
                !0
              ) : jn(l, !!i.multiple, i.multiple ? [] : "", !1));
          }
          l[Lr] = i;
        } catch (v) {
          re(e, e.return, v);
        }
      }
      break;
    case 6:
      if (Ke(t, e), ot(e), r & 4) {
        if (e.stateNode === null) throw Error(R(162));
        l = e.stateNode, i = e.memoizedProps;
        try {
          l.nodeValue = i;
        } catch (v) {
          re(e, e.return, v);
        }
      }
      break;
    case 3:
      if (Ke(t, e), ot(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Rr(t.containerInfo);
      } catch (v) {
        re(e, e.return, v);
      }
      break;
    case 4:
      Ke(t, e), ot(e);
      break;
    case 13:
      Ke(t, e), ot(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Gu = le())), r & 4 && Ta(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (ye = (a = ye) || p, Ke(t, e), ye = a) : Ke(t, e), ot(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !p && e.mode & 1) for (D = e, p = e.child; p !== null; ) {
          for (g = D = p; D !== null; ) {
            switch (h = D, x = h.child, h.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                wr(4, h, h.return);
                break;
              case 1:
                Pn(h, h.return);
                var _ = h.stateNode;
                if (typeof _.componentWillUnmount == "function") {
                  r = h, n = h.return;
                  try {
                    t = r, _.props = t.memoizedProps, _.state = t.memoizedState, _.componentWillUnmount();
                  } catch (v) {
                    re(r, n, v);
                  }
                }
                break;
              case 5:
                Pn(h, h.return);
                break;
              case 22:
                if (h.memoizedState !== null) {
                  za(g);
                  continue;
                }
            }
            x !== null ? (x.return = h, D = x) : za(g);
          }
          p = p.sibling;
        }
        e: for (p = null, g = e; ; ) {
          if (g.tag === 5) {
            if (p === null) {
              p = g;
              try {
                l = g.stateNode, a ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (u = g.stateNode, s = g.memoizedProps.style, o = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = Sc("display", o));
              } catch (v) {
                re(e, e.return, v);
              }
            }
          } else if (g.tag === 6) {
            if (p === null) try {
              g.stateNode.nodeValue = a ? "" : g.memoizedProps;
            } catch (v) {
              re(e, e.return, v);
            }
          } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
            g.child.return = g, g = g.child;
            continue;
          }
          if (g === e) break e;
          for (; g.sibling === null; ) {
            if (g.return === null || g.return === e) break e;
            p === g && (p = null), g = g.return;
          }
          p === g && (p = null), g.sibling.return = g.return, g = g.sibling;
        }
      }
      break;
    case 19:
      Ke(t, e), ot(e), r & 4 && Ta(e);
      break;
    case 21:
      break;
    default:
      Ke(
        t,
        e
      ), ot(e);
  }
}
function ot(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Kf(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(R(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (Cr(l, ""), r.flags &= -33);
          var i = Ma(e);
          bo(e, i, l);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo, u = Ma(e);
          qo(e, u, o);
          break;
        default:
          throw Error(R(161));
      }
    } catch (s) {
      re(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Kh(e, t, n) {
  D = e, Zf(e);
}
function Zf(e, t, n) {
  for (var r = (e.mode & 1) !== 0; D !== null; ) {
    var l = D, i = l.child;
    if (l.tag === 22 && r) {
      var o = l.memoizedState !== null || dl;
      if (!o) {
        var u = l.alternate, s = u !== null && u.memoizedState !== null || ye;
        u = dl;
        var a = ye;
        if (dl = o, (ye = s) && !a) for (D = l; D !== null; ) o = D, s = o.child, o.tag === 22 && o.memoizedState !== null ? Pa(l) : s !== null ? (s.return = o, D = s) : Pa(l);
        for (; i !== null; ) D = i, Zf(i), i = i.sibling;
        D = l, dl = u, ye = a;
      }
      Ra(e);
    } else l.subtreeFlags & 8772 && i !== null ? (i.return = l, D = i) : Ra(e);
  }
}
function Ra(e) {
  for (; D !== null; ) {
    var t = D;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            ye || di(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !ye) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : Xe(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var i = t.updateQueue;
            i !== null && da(t, i, r);
            break;
          case 3:
            var o = t.updateQueue;
            if (o !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              da(t, o, n);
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
              var a = t.alternate;
              if (a !== null) {
                var p = a.memoizedState;
                if (p !== null) {
                  var g = p.dehydrated;
                  g !== null && Rr(g);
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
            throw Error(R(163));
        }
        ye || t.flags & 512 && Jo(t);
      } catch (h) {
        re(t, t.return, h);
      }
    }
    if (t === e) {
      D = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, D = n;
      break;
    }
    D = t.return;
  }
}
function za(e) {
  for (; D !== null; ) {
    var t = D;
    if (t === e) {
      D = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, D = n;
      break;
    }
    D = t.return;
  }
}
function Pa(e) {
  for (; D !== null; ) {
    var t = D;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            di(4, t);
          } catch (s) {
            re(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              re(t, l, s);
            }
          }
          var i = t.return;
          try {
            Jo(t);
          } catch (s) {
            re(t, i, s);
          }
          break;
        case 5:
          var o = t.return;
          try {
            Jo(t);
          } catch (s) {
            re(t, o, s);
          }
      }
    } catch (s) {
      re(t, t.return, s);
    }
    if (t === e) {
      D = null;
      break;
    }
    var u = t.sibling;
    if (u !== null) {
      u.return = t.return, D = u;
      break;
    }
    D = t.return;
  }
}
var Xh = Math.ceil, ql = xt.ReactCurrentDispatcher, Ku = xt.ReactCurrentOwner, Be = xt.ReactCurrentBatchConfig, Y = 0, ce = null, ie = null, pe = 0, je = 0, Nn = Bt(0), se = 0, Hr = null, an = 0, pi = 0, Xu = 0, Sr = null, Me = null, Gu = 0, Vn = 1 / 0, ft = null, bl = !1, eu = null, Ot = null, pl = !1, Nt = null, ei = 0, xr = 0, tu = null, Pl = -1, Nl = 0;
function xe() {
  return Y & 6 ? le() : Pl !== -1 ? Pl : Pl = le();
}
function $t(e) {
  return e.mode & 1 ? Y & 2 && pe !== 0 ? pe & -pe : Nh.transition !== null ? (Nl === 0 && (Nl = Lc()), Nl) : (e = X, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ac(e.type)), e) : 1;
}
function qe(e, t, n, r) {
  if (50 < xr) throw xr = 0, tu = null, Error(R(185));
  Wr(e, n, r), (!(Y & 2) || e !== ce) && (e === ce && (!(Y & 2) && (pi |= n), se === 4 && zt(e, pe)), Pe(e, r), n === 1 && Y === 0 && !(t.mode & 1) && (Vn = le() + 500, ai && Vt()));
}
function Pe(e, t) {
  var n = e.callbackNode;
  Np(e, t);
  var r = Ol(e, e === ce ? pe : 0);
  if (r === 0) n !== null && Hs(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Hs(n), t === 1) e.tag === 0 ? Ph(Na.bind(null, e)) : of(Na.bind(null, e)), Mh(function() {
      !(Y & 6) && Vt();
    }), n = null;
    else {
      switch (Ic(r)) {
        case 1:
          n = xu;
          break;
        case 4:
          n = Nc;
          break;
        case 16:
          n = Dl;
          break;
        case 536870912:
          n = jc;
          break;
        default:
          n = Dl;
      }
      n = ld(n, Jf.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Jf(e, t) {
  if (Pl = -1, Nl = 0, Y & 6) throw Error(R(327));
  var n = e.callbackNode;
  if (On() && e.callbackNode !== n) return null;
  var r = Ol(e, e === ce ? pe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = ti(e, r);
  else {
    t = r;
    var l = Y;
    Y |= 2;
    var i = bf();
    (ce !== e || pe !== t) && (ft = null, Vn = le() + 500, rn(e, t));
    do
      try {
        Jh();
        break;
      } catch (u) {
        qf(e, u);
      }
    while (!0);
    Iu(), ql.current = i, Y = l, ie !== null ? t = 0 : (ce = null, pe = 0, t = se);
  }
  if (t !== 0) {
    if (t === 2 && (l = Ro(e), l !== 0 && (r = l, t = nu(e, l))), t === 1) throw n = Hr, rn(e, 0), zt(e, r), Pe(e, le()), n;
    if (t === 6) zt(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !Gh(l) && (t = ti(e, r), t === 2 && (i = Ro(e), i !== 0 && (r = i, t = nu(e, i))), t === 1)) throw n = Hr, rn(e, 0), zt(e, r), Pe(e, le()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(R(345));
        case 2:
          qt(e, Me, ft);
          break;
        case 3:
          if (zt(e, r), (r & 130023424) === r && (t = Gu + 500 - le(), 10 < t)) {
            if (Ol(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              xe(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = Do(qt.bind(null, e, Me, ft), t);
            break;
          }
          qt(e, Me, ft);
          break;
        case 4:
          if (zt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var o = 31 - Je(r);
            i = 1 << o, o = t[o], o > l && (l = o), r &= ~i;
          }
          if (r = l, r = le() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Xh(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Do(qt.bind(null, e, Me, ft), r);
            break;
          }
          qt(e, Me, ft);
          break;
        case 5:
          qt(e, Me, ft);
          break;
        default:
          throw Error(R(329));
      }
    }
  }
  return Pe(e, le()), e.callbackNode === n ? Jf.bind(null, e) : null;
}
function nu(e, t) {
  var n = Sr;
  return e.current.memoizedState.isDehydrated && (rn(e, t).flags |= 256), e = ti(e, t), e !== 2 && (t = Me, Me = n, t !== null && ru(t)), e;
}
function ru(e) {
  Me === null ? Me = e : Me.push.apply(Me, e);
}
function Gh(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], i = l.getSnapshot;
        l = l.value;
        try {
          if (!be(i(), l)) return !1;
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
function zt(e, t) {
  for (t &= ~Xu, t &= ~pi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Je(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Na(e) {
  if (Y & 6) throw Error(R(327));
  On();
  var t = Ol(e, 0);
  if (!(t & 1)) return Pe(e, le()), null;
  var n = ti(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ro(e);
    r !== 0 && (t = r, n = nu(e, r));
  }
  if (n === 1) throw n = Hr, rn(e, 0), zt(e, t), Pe(e, le()), n;
  if (n === 6) throw Error(R(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, qt(e, Me, ft), Pe(e, le()), null;
}
function Zu(e, t) {
  var n = Y;
  Y |= 1;
  try {
    return e(t);
  } finally {
    Y = n, Y === 0 && (Vn = le() + 500, ai && Vt());
  }
}
function cn(e) {
  Nt !== null && Nt.tag === 0 && !(Y & 6) && On();
  var t = Y;
  Y |= 1;
  var n = Be.transition, r = X;
  try {
    if (Be.transition = null, X = 1, e) return e();
  } finally {
    X = r, Be.transition = n, Y = t, !(Y & 6) && Vt();
  }
}
function Ju() {
  je = Nn.current, q(Nn);
}
function rn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, _h(n)), ie !== null) for (n = ie.return; n !== null; ) {
    var r = n;
    switch (Nu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Wl();
        break;
      case 3:
        Wn(), q(Re), q(ve), Au();
        break;
      case 5:
        Hu(r);
        break;
      case 4:
        Wn();
        break;
      case 13:
        q(ee);
        break;
      case 19:
        q(ee);
        break;
      case 10:
        Fu(r.type._context);
        break;
      case 22:
      case 23:
        Ju();
    }
    n = n.return;
  }
  if (ce = e, ie = e = Ht(e.current, null), pe = je = t, se = 0, Hr = null, Xu = pi = an = 0, Me = Sr = null, tn !== null) {
    for (t = 0; t < tn.length; t++) if (n = tn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, i = n.pending;
      if (i !== null) {
        var o = i.next;
        i.next = l, r.next = o;
      }
      n.pending = r;
    }
    tn = null;
  }
  return e;
}
function qf(e, t) {
  do {
    var n = ie;
    try {
      if (Iu(), Tl.current = Jl, Zl) {
        for (var r = te.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Zl = !1;
      }
      if (sn = 0, ae = ue = te = null, vr = !1, Dr = 0, Ku.current = null, n === null || n.return === null) {
        se = 1, Hr = t, ie = null;
        break;
      }
      e: {
        var i = e, o = n.return, u = n, s = t;
        if (t = pe, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var a = s, p = u, g = p.tag;
          if (!(p.mode & 1) && (g === 0 || g === 11 || g === 15)) {
            var h = p.alternate;
            h ? (p.updateQueue = h.updateQueue, p.memoizedState = h.memoizedState, p.lanes = h.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var x = va(o);
          if (x !== null) {
            x.flags &= -257, wa(x, o, u, i, t), x.mode & 1 && ya(i, a, t), t = x, s = a;
            var _ = t.updateQueue;
            if (_ === null) {
              var v = /* @__PURE__ */ new Set();
              v.add(s), t.updateQueue = v;
            } else _.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              ya(i, a, t), qu();
              break e;
            }
            s = Error(R(426));
          }
        } else if (b && u.mode & 1) {
          var k = va(o);
          if (k !== null) {
            !(k.flags & 65536) && (k.flags |= 256), wa(k, o, u, i, t), ju(Bn(s, u));
            break e;
          }
        }
        i = s = Bn(s, u), se !== 4 && (se = 2), Sr === null ? Sr = [i] : Sr.push(i), i = o;
        do {
          switch (i.tag) {
            case 3:
              i.flags |= 65536, t &= -t, i.lanes |= t;
              var d = Ff(i, s, t);
              fa(i, d);
              break e;
            case 1:
              u = s;
              var f = i.type, c = i.stateNode;
              if (!(i.flags & 128) && (typeof f.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Ot === null || !Ot.has(c)))) {
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var y = Df(i, u, t);
                fa(i, y);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      td(n);
    } catch (m) {
      t = m, ie === n && n !== null && (ie = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function bf() {
  var e = ql.current;
  return ql.current = Jl, e === null ? Jl : e;
}
function qu() {
  (se === 0 || se === 3 || se === 2) && (se = 4), ce === null || !(an & 268435455) && !(pi & 268435455) || zt(ce, pe);
}
function ti(e, t) {
  var n = Y;
  Y |= 2;
  var r = bf();
  (ce !== e || pe !== t) && (ft = null, rn(e, t));
  do
    try {
      Zh();
      break;
    } catch (l) {
      qf(e, l);
    }
  while (!0);
  if (Iu(), Y = n, ql.current = r, ie !== null) throw Error(R(261));
  return ce = null, pe = 0, se;
}
function Zh() {
  for (; ie !== null; ) ed(ie);
}
function Jh() {
  for (; ie !== null && !kp(); ) ed(ie);
}
function ed(e) {
  var t = rd(e.alternate, e, je);
  e.memoizedProps = e.pendingProps, t === null ? td(e) : ie = t, Ku.current = null;
}
function td(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Vh(n, t), n !== null) {
        n.flags &= 32767, ie = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        se = 6, ie = null;
        return;
      }
    } else if (n = Bh(n, t, je), n !== null) {
      ie = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ie = t;
      return;
    }
    ie = t = e;
  } while (t !== null);
  se === 0 && (se = 5);
}
function qt(e, t, n) {
  var r = X, l = Be.transition;
  try {
    Be.transition = null, X = 1, qh(e, t, n, r);
  } finally {
    Be.transition = l, X = r;
  }
  return null;
}
function qh(e, t, n, r) {
  do
    On();
  while (Nt !== null);
  if (Y & 6) throw Error(R(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(R(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var i = n.lanes | n.childLanes;
  if (jp(e, i), e === ce && (ie = ce = null, pe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || pl || (pl = !0, ld(Dl, function() {
    return On(), null;
  })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
    i = Be.transition, Be.transition = null;
    var o = X;
    X = 1;
    var u = Y;
    Y |= 4, Ku.current = null, Yh(e, n), Gf(n, e), vh(Io), $l = !!Lo, Io = Lo = null, e.current = n, Kh(n), Ep(), Y = u, X = o, Be.transition = i;
  } else e.current = n;
  if (pl && (pl = !1, Nt = e, ei = l), i = e.pendingLanes, i === 0 && (Ot = null), Mp(n.stateNode), Pe(e, le()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (bl) throw bl = !1, e = eu, eu = null, e;
  return ei & 1 && e.tag !== 0 && On(), i = e.pendingLanes, i & 1 ? e === tu ? xr++ : (xr = 0, tu = e) : xr = 0, Vt(), null;
}
function On() {
  if (Nt !== null) {
    var e = Ic(ei), t = Be.transition, n = X;
    try {
      if (Be.transition = null, X = 16 > e ? 16 : e, Nt === null) var r = !1;
      else {
        if (e = Nt, Nt = null, ei = 0, Y & 6) throw Error(R(331));
        var l = Y;
        for (Y |= 4, D = e.current; D !== null; ) {
          var i = D, o = i.child;
          if (D.flags & 16) {
            var u = i.deletions;
            if (u !== null) {
              for (var s = 0; s < u.length; s++) {
                var a = u[s];
                for (D = a; D !== null; ) {
                  var p = D;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      wr(8, p, i);
                  }
                  var g = p.child;
                  if (g !== null) g.return = p, D = g;
                  else for (; D !== null; ) {
                    p = D;
                    var h = p.sibling, x = p.return;
                    if (Yf(p), p === a) {
                      D = null;
                      break;
                    }
                    if (h !== null) {
                      h.return = x, D = h;
                      break;
                    }
                    D = x;
                  }
                }
              }
              var _ = i.alternate;
              if (_ !== null) {
                var v = _.child;
                if (v !== null) {
                  _.child = null;
                  do {
                    var k = v.sibling;
                    v.sibling = null, v = k;
                  } while (v !== null);
                }
              }
              D = i;
            }
          }
          if (i.subtreeFlags & 2064 && o !== null) o.return = i, D = o;
          else e: for (; D !== null; ) {
            if (i = D, i.flags & 2048) switch (i.tag) {
              case 0:
              case 11:
              case 15:
                wr(9, i, i.return);
            }
            var d = i.sibling;
            if (d !== null) {
              d.return = i.return, D = d;
              break e;
            }
            D = i.return;
          }
        }
        var f = e.current;
        for (D = f; D !== null; ) {
          o = D;
          var c = o.child;
          if (o.subtreeFlags & 2064 && c !== null) c.return = o, D = c;
          else e: for (o = f; D !== null; ) {
            if (u = D, u.flags & 2048) try {
              switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  di(9, u);
              }
            } catch (m) {
              re(u, u.return, m);
            }
            if (u === o) {
              D = null;
              break e;
            }
            var y = u.sibling;
            if (y !== null) {
              y.return = u.return, D = y;
              break e;
            }
            D = u.return;
          }
        }
        if (Y = l, Vt(), at && typeof at.onPostCommitFiberRoot == "function") try {
          at.onPostCommitFiberRoot(li, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      X = n, Be.transition = t;
    }
  }
  return !1;
}
function ja(e, t, n) {
  t = Bn(n, t), t = Ff(e, t, 1), e = Dt(e, t, 1), t = xe(), e !== null && (Wr(e, 1, t), Pe(e, t));
}
function re(e, t, n) {
  if (e.tag === 3) ja(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      ja(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ot === null || !Ot.has(r))) {
        e = Bn(n, e), e = Df(t, e, 1), t = Dt(t, e, 1), e = xe(), t !== null && (Wr(t, 1, e), Pe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function bh(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = xe(), e.pingedLanes |= e.suspendedLanes & n, ce === e && (pe & n) === n && (se === 4 || se === 3 && (pe & 130023424) === pe && 500 > le() - Gu ? rn(e, 0) : Xu |= n), Pe(e, t);
}
function nd(e, t) {
  t === 0 && (e.mode & 1 ? (t = rl, rl <<= 1, !(rl & 130023424) && (rl = 4194304)) : t = 1);
  var n = xe();
  e = wt(e, t), e !== null && (Wr(e, t, n), Pe(e, n));
}
function em(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), nd(e, n);
}
function tm(e, t) {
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
      throw Error(R(314));
  }
  r !== null && r.delete(t), nd(e, n);
}
var rd;
rd = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Re.current) Te = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Te = !1, Wh(e, t, n);
    Te = !!(e.flags & 131072);
  }
  else Te = !1, b && t.flags & 1048576 && uf(t, Ql, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      zl(e, t), e = t.pendingProps;
      var l = Hn(t, ve.current);
      Dn(t, n), l = Wu(null, t, r, e, l, n);
      var i = Bu();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ze(r) ? (i = !0, Bl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ou(t), l.updater = fi, t.stateNode = l, l._reactInternals = t, Bo(t, r, e, n), t = Yo(null, t, r, !0, i, n)) : (t.tag = 0, b && i && Pu(t), Se(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (zl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = rm(r), e = Xe(r, e), l) {
          case 0:
            t = Qo(null, t, r, e, n);
            break e;
          case 1:
            t = ka(null, t, r, e, n);
            break e;
          case 11:
            t = Sa(null, t, r, e, n);
            break e;
          case 14:
            t = xa(null, t, r, Xe(r.type, e), n);
            break e;
        }
        throw Error(R(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Xe(r, l), Qo(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Xe(r, l), ka(e, t, r, l, n);
    case 3:
      e: {
        if (Af(t), e === null) throw Error(R(387));
        r = t.pendingProps, i = t.memoizedState, l = i.element, pf(e, t), Xl(t, r, null, n);
        var o = t.memoizedState;
        if (r = o.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
          l = Bn(Error(R(423)), t), t = Ea(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Bn(Error(R(424)), t), t = Ea(e, t, r, n, l);
          break e;
        } else for (Le = Ft(t.stateNode.containerInfo.firstChild), Ie = t, b = !0, Ze = null, n = ff(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (An(), r === l) {
            t = St(e, t, n);
            break e;
          }
          Se(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return hf(t), e === null && Ao(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, o = l.children, Fo(r, l) ? o = null : i !== null && Fo(r, i) && (t.flags |= 32), Hf(e, t), Se(e, t, o, n), t.child;
    case 6:
      return e === null && Ao(t), null;
    case 13:
      return Uf(e, t, n);
    case 4:
      return $u(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Un(t, null, r, n) : Se(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Xe(r, l), Sa(e, t, r, l, n);
    case 7:
      return Se(e, t, t.pendingProps, n), t.child;
    case 8:
      return Se(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Se(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, o = l.value, Z(Yl, r._currentValue), r._currentValue = o, i !== null) if (be(i.value, o)) {
          if (i.children === l.children && !Re.current) {
            t = St(e, t, n);
            break e;
          }
        } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
          var u = i.dependencies;
          if (u !== null) {
            o = i.child;
            for (var s = u.firstContext; s !== null; ) {
              if (s.context === r) {
                if (i.tag === 1) {
                  s = gt(-1, n & -n), s.tag = 2;
                  var a = i.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var p = a.pending;
                    p === null ? s.next = s : (s.next = p.next, p.next = s), a.pending = s;
                  }
                }
                i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Uo(
                  i.return,
                  n,
                  t
                ), u.lanes |= n;
                break;
              }
              s = s.next;
            }
          } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
          else if (i.tag === 18) {
            if (o = i.return, o === null) throw Error(R(341));
            o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), Uo(o, n, t), o = i.sibling;
          } else o = i.child;
          if (o !== null) o.return = i;
          else for (o = i; o !== null; ) {
            if (o === t) {
              o = null;
              break;
            }
            if (i = o.sibling, i !== null) {
              i.return = o.return, o = i;
              break;
            }
            o = o.return;
          }
          i = o;
        }
        Se(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, Dn(t, n), l = Ve(l), r = r(l), t.flags |= 1, Se(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = Xe(r, t.pendingProps), l = Xe(r.type, l), xa(e, t, r, l, n);
    case 15:
      return Of(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Xe(r, l), zl(e, t), t.tag = 1, ze(r) ? (e = !0, Bl(t)) : e = !1, Dn(t, n), If(t, r, l), Bo(t, r, l, n), Yo(null, t, r, !0, e, n);
    case 19:
      return Wf(e, t, n);
    case 22:
      return $f(e, t, n);
  }
  throw Error(R(156, t.tag));
};
function ld(e, t) {
  return Pc(e, t);
}
function nm(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ue(e, t, n, r) {
  return new nm(e, t, n, r);
}
function bu(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function rm(e) {
  if (typeof e == "function") return bu(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === vu) return 11;
    if (e === wu) return 14;
  }
  return 2;
}
function Ht(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ue(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function jl(e, t, n, r, l, i) {
  var o = 2;
  if (r = e, typeof e == "function") bu(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else e: switch (e) {
    case xn:
      return ln(n.children, l, i, t);
    case yu:
      o = 8, l |= 8;
      break;
    case po:
      return e = Ue(12, n, t, l | 2), e.elementType = po, e.lanes = i, e;
    case ho:
      return e = Ue(13, n, t, l), e.elementType = ho, e.lanes = i, e;
    case mo:
      return e = Ue(19, n, t, l), e.elementType = mo, e.lanes = i, e;
    case pc:
      return hi(n, l, i, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case fc:
          o = 10;
          break e;
        case dc:
          o = 9;
          break e;
        case vu:
          o = 11;
          break e;
        case wu:
          o = 14;
          break e;
        case Mt:
          o = 16, r = null;
          break e;
      }
      throw Error(R(130, e == null ? e : typeof e, ""));
  }
  return t = Ue(o, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
}
function ln(e, t, n, r) {
  return e = Ue(7, e, r, t), e.lanes = n, e;
}
function hi(e, t, n, r) {
  return e = Ue(22, e, r, t), e.elementType = pc, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function no(e, t, n) {
  return e = Ue(6, e, null, t), e.lanes = n, e;
}
function ro(e, t, n) {
  return t = Ue(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function lm(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Oi(0), this.expirationTimes = Oi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Oi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function es(e, t, n, r, l, i, o, u, s) {
  return e = new lm(e, t, n, u, s), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = Ue(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ou(i), e;
}
function im(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Sn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function id(e) {
  if (!e) return Ut;
  e = e._reactInternals;
  e: {
    if (dn(e) !== e || e.tag !== 1) throw Error(R(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ze(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(R(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ze(n)) return lf(e, n, t);
  }
  return t;
}
function od(e, t, n, r, l, i, o, u, s) {
  return e = es(n, r, !0, e, l, i, o, u, s), e.context = id(null), n = e.current, r = xe(), l = $t(n), i = gt(r, l), i.callback = t ?? null, Dt(n, i, l), e.current.lanes = l, Wr(e, l, r), Pe(e, r), e;
}
function mi(e, t, n, r) {
  var l = t.current, i = xe(), o = $t(l);
  return n = id(n), t.context === null ? t.context = n : t.pendingContext = n, t = gt(i, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Dt(l, t, o), e !== null && (qe(e, l, o, i), Ml(e, l, o)), o;
}
function ni(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function La(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ts(e, t) {
  La(e, t), (e = e.alternate) && La(e, t);
}
function om() {
  return null;
}
var ud = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function ns(e) {
  this._internalRoot = e;
}
gi.prototype.render = ns.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(R(409));
  mi(e, t, null, null);
};
gi.prototype.unmount = ns.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    cn(function() {
      mi(null, e, null, null);
    }), t[vt] = null;
  }
};
function gi(e) {
  this._internalRoot = e;
}
gi.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Oc();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Rt.length && t !== 0 && t < Rt[n].priority; n++) ;
    Rt.splice(n, 0, e), n === 0 && Hc(e);
  }
};
function rs(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function yi(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Ia() {
}
function um(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var i = r;
      r = function() {
        var a = ni(o);
        i.call(a);
      };
    }
    var o = od(t, r, e, 0, null, !1, !1, "", Ia);
    return e._reactRootContainer = o, e[vt] = o.current, Nr(e.nodeType === 8 ? e.parentNode : e), cn(), o;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var u = r;
    r = function() {
      var a = ni(s);
      u.call(a);
    };
  }
  var s = es(e, 0, !1, null, null, !1, !1, "", Ia);
  return e._reactRootContainer = s, e[vt] = s.current, Nr(e.nodeType === 8 ? e.parentNode : e), cn(function() {
    mi(t, s, n, r);
  }), s;
}
function vi(e, t, n, r, l) {
  var i = n._reactRootContainer;
  if (i) {
    var o = i;
    if (typeof l == "function") {
      var u = l;
      l = function() {
        var s = ni(o);
        u.call(s);
      };
    }
    mi(t, o, e, l);
  } else o = um(n, t, e, l, r);
  return ni(o);
}
Fc = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = fr(t.pendingLanes);
        n !== 0 && (ku(t, n | 1), Pe(t, le()), !(Y & 6) && (Vn = le() + 500, Vt()));
      }
      break;
    case 13:
      cn(function() {
        var r = wt(e, 1);
        if (r !== null) {
          var l = xe();
          qe(r, e, 1, l);
        }
      }), ts(e, 1);
  }
};
Eu = function(e) {
  if (e.tag === 13) {
    var t = wt(e, 134217728);
    if (t !== null) {
      var n = xe();
      qe(t, e, 134217728, n);
    }
    ts(e, 134217728);
  }
};
Dc = function(e) {
  if (e.tag === 13) {
    var t = $t(e), n = wt(e, t);
    if (n !== null) {
      var r = xe();
      qe(n, e, t, r);
    }
    ts(e, t);
  }
};
Oc = function() {
  return X;
};
$c = function(e, t) {
  var n = X;
  try {
    return X = e, t();
  } finally {
    X = n;
  }
};
_o = function(e, t, n) {
  switch (t) {
    case "input":
      if (vo(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = si(r);
            if (!l) throw Error(R(90));
            mc(r), vo(r, l);
          }
        }
      }
      break;
    case "textarea":
      yc(e, n);
      break;
    case "select":
      t = n.value, t != null && jn(e, !!n.multiple, t, !1);
  }
};
Cc = Zu;
_c = cn;
var sm = { usingClientEntryPoint: !1, Events: [Vr, _n, si, kc, Ec, Zu] }, or = { findFiberByHostInstance: en, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, am = { bundleType: or.bundleType, version: or.version, rendererPackageName: or.rendererPackageName, rendererConfig: or.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: xt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Rc(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: or.findFiberByHostInstance || om, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var hl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!hl.isDisabled && hl.supportsFiber) try {
    li = hl.inject(am), at = hl;
  } catch {
  }
}
De.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sm;
De.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!rs(t)) throw Error(R(200));
  return im(e, t, null, n);
};
De.createRoot = function(e, t) {
  if (!rs(e)) throw Error(R(299));
  var n = !1, r = "", l = ud;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = es(e, 1, !1, null, null, n, !1, r, l), e[vt] = t.current, Nr(e.nodeType === 8 ? e.parentNode : e), new ns(t);
};
De.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(R(188)) : (e = Object.keys(e).join(","), Error(R(268, e)));
  return e = Rc(t), e = e === null ? null : e.stateNode, e;
};
De.flushSync = function(e) {
  return cn(e);
};
De.hydrate = function(e, t, n) {
  if (!yi(t)) throw Error(R(200));
  return vi(null, e, t, !0, n);
};
De.hydrateRoot = function(e, t, n) {
  if (!rs(e)) throw Error(R(405));
  var r = n != null && n.hydratedSources || null, l = !1, i = "", o = ud;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = od(t, null, e, 1, n ?? null, l, !1, i, o), e[vt] = t.current, Nr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new gi(t);
};
De.render = function(e, t, n) {
  if (!yi(t)) throw Error(R(200));
  return vi(null, e, t, !1, n);
};
De.unmountComponentAtNode = function(e) {
  if (!yi(e)) throw Error(R(40));
  return e._reactRootContainer ? (cn(function() {
    vi(null, null, e, !1, function() {
      e._reactRootContainer = null, e[vt] = null;
    });
  }), !0) : !1;
};
De.unstable_batchedUpdates = Zu;
De.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!yi(n)) throw Error(R(200));
  if (e == null || e._reactInternals === void 0) throw Error(R(38));
  return vi(e, t, n, !1, r);
};
De.version = "18.3.1-next-f1338f8080-20240426";
function sd() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sd);
    } catch (e) {
      console.error(e);
    }
}
sd(), uc.exports = De;
var cm = uc.exports, ad, Fa = cm;
ad = Fa.createRoot, Fa.hydrateRoot;
function fm(e) {
  try {
    const t = localStorage.getItem(e);
    if (t === "dark" || t === "light") return t;
  } catch {
  }
  return "host";
}
function dm(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {
  }
}
function lo() {
  try {
    const e = document.documentElement;
    if (e.classList.contains("dark")) return !0;
    const t = getComputedStyle(e).colorScheme || "";
    return !!/dark/i.test(t);
  } catch {
    return !0;
  }
}
function pm(e) {
  try {
    const t = new MutationObserver(e);
    return t.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] }), () => t.disconnect();
  } catch {
    return () => {
    };
  }
}
function hm(e) {
  return e === "host" ? "dark" : e === "dark" ? "light" : "host";
}
const mm = "invert(1) hue-rotate(180deg)";
function ml(e) {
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
const io = window.__TSP_EXT__;
function gm(e) {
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
async function Da(e) {
  const t = await e.marketSnapshot(), r = ((t == null ? void 0 : t.rows) || []).map(gm).filter((l) => l.pct != null || l.amount > 0);
  return { asOf: (t == null ? void 0 : t.as_of) ?? null, stocks: r };
}
const ym = /行业|industry|sector/i, vm = /概念|concept|theme/i, wm = {
  industry: "ext_hy_ths",
  concept: "ext_gn_ths"
};
function Oa(e, t) {
  if (!Array.isArray(e)) return null;
  const n = t === "industry" ? ym : vm, r = e.map((l) => {
    var o;
    const i = (o = l.fields) == null ? void 0 : o.find((u) => n.test(`${u.name} ${u.label}`));
    return i ? { id: l.id, field: i.name, label: l.label || l.id } : null;
  }).filter((l) => l != null);
  return r.length === 0 ? null : r.find((l) => l.id === wm[t]) || r[0];
}
const Sm = /[、,，;；|/\s]+/;
async function xm(e, t) {
  const n = /* @__PURE__ */ new Map(), r = await e.extDataRows(t.id, { limit: 2e4 }), l = (r == null ? void 0 : r.rows) || [];
  for (const i of l) {
    const o = i[t.field];
    if (o == null) continue;
    const u = String(o).split(Sm).map((s) => s.trim()).find(Boolean);
    if (u)
      for (const s of km(i))
        n.set(s, u);
  }
  return n;
}
function km(e) {
  const t = [];
  for (const n of ["symbol", "code", "股票代码", "代码"]) {
    const r = e[n];
    if (r == null) continue;
    const l = String(r).trim().toUpperCase();
    l && (t.push(l), l.includes(".") && t.push(l.split(".")[0]));
  }
  return t;
}
const Em = /[-－—–]/;
function Cm(e, t, n) {
  return t ? e.map((r) => {
    const l = t.get(r.symbol) || t.get(r.bare) || null;
    let i = null, o = null;
    if (l) {
      const u = n === "industry" ? Em.exec(l) : null;
      u && u.index > 0 ? (i = l.slice(0, u.index), o = l.slice(u.index + 1)) : (i = l, o = l);
    }
    return l === r.industry && i === r.industry1 && o === r.industry2 ? r : { ...r, industry: l, industry1: i, industry2: o };
  }) : e;
}
const $a = 1e3, lu = /* @__PURE__ */ new Map();
async function _m(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (let r = 0; r < t.length; r += $a) {
    const l = t.slice(r, r + $a);
    try {
      const i = await e.instrumentNames(l), o = (i == null ? void 0 : i.names) || {};
      for (const [u, s] of Object.entries(o)) {
        const a = String(s || "").trim();
        a && (n.set(u, a), lu.set(u, a));
      }
    } catch {
    }
  }
  return n;
}
function Mm(e) {
  return lu.size === 0 ? e : e.map((t) => {
    const n = lu.get(t.symbol);
    return n && n !== t.name ? { ...t, name: n } : t;
  });
}
function Tm(e, t) {
  return e.map((n) => {
    const r = t.get(n.symbol);
    return r && r !== n.name ? { ...n, name: r } : n;
  });
}
async function Ha(e) {
  try {
    return await e.overviewMarket() ?? null;
  } catch {
    return null;
  }
}
async function Rm(e) {
  try {
    const [t, n] = await Promise.all([e.watchlistGroups(), e.watchlistList()]), r = (t == null ? void 0 : t.groups) || [], l = (n == null ? void 0 : n.symbols) || [], i = /* @__PURE__ */ new Map();
    for (const o of l) {
      const u = String(o.symbol || "").toUpperCase();
      if (!u) continue;
      const s = o.group_id || "__ungrouped__";
      let a = i.get(s);
      a || (a = /* @__PURE__ */ new Set(), i.set(s, a)), a.add(u);
    }
    return i.size === 0 ? null : { groups: r.filter((o) => i.has(o.id)), sets: i };
  } catch {
    return null;
  }
}
const Aa = 400;
async function zm(e, t, n, r, l) {
  var a, p;
  const i = /* @__PURE__ */ new Map();
  let o = 0, u = 0, s = 0;
  for (let g = 0; g < t.length; g += Aa) {
    if (l != null && l()) return { map: i, failedChunks: -1, observedBars: u };
    const h = t.slice(g, g + Aa);
    try {
      const x = await e.klineDailyBatch(h, n), _ = (x == null ? void 0 : x.data) || {};
      for (const [v, k] of Object.entries(_)) {
        if (!Array.isArray(k) || k.length < 2) continue;
        k.length > u && (u = k.length);
        const d = Number((a = k[0]) == null ? void 0 : a.close), f = Number((p = k[k.length - 1]) == null ? void 0 : p.close);
        Number.isFinite(d) && Number.isFinite(f) && d > 0 && i.set(v, (f / d - 1) * 100);
      }
    } catch {
      o += 1;
    }
    s += h.length, r == null || r(s, t.length);
  }
  return { map: i, failedChunks: o, observedBars: u };
}
function wn(e = /* @__PURE__ */ new Date()) {
  const t = e.getDay();
  if (t === 0 || t === 6) return !1;
  const n = e.getHours() * 60 + e.getMinutes();
  return n >= 555 && n <= 695 || n >= 775 && n <= 905;
}
function Pm(e, t) {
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
function Nm(e, t, n) {
  var i;
  if (t === "all") return !0;
  if (t.startsWith("wl:")) {
    const o = t.slice(3);
    if (!n) return !1;
    if (o === "__all__") {
      for (const u of n.sets.values())
        if (u.has(e)) return !0;
      return !1;
    }
    return ((i = n.sets.get(o)) == null ? void 0 : i.has(e)) ?? !1;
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
const jm = [
  { key: "all", label: "全部A股" },
  { key: "sh", label: "沪市" },
  { key: "sz", label: "深市" },
  { key: "main", label: "沪深主板" },
  { key: "gem", label: "创业板" },
  { key: "star", label: "科创板" },
  { key: "bse", label: "北交所" }
];
function iu(e) {
  let t = 0;
  for (const n of e) t += n.value;
  return t;
}
function Lm(e) {
  return [...e].filter((t) => t.value > 0).sort((t, n) => n.value - t.value);
}
function Im(e) {
  if (e.length <= 1) return e.length;
  const t = iu(e) / 2;
  let n = 0, r = 1, l = Number.POSITIVE_INFINITY;
  for (let i = 1; i < e.length; i += 1) {
    n += e[i - 1].value;
    const o = Math.abs(t - n);
    o < l && (l = o, r = i);
  }
  return r;
}
function Fm(e, t) {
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
function oo(e, t) {
  const n = Math.min(t / 2, e.width / 4, e.height / 4);
  return {
    ...e,
    x: e.x + n,
    y: e.y + n,
    width: e.width - n * 2,
    height: e.height - n * 2
  };
}
function gl(e, t, n, r, l, i = 0) {
  const o = Lm(e);
  function u(s, a) {
    if (s.length === 0 || a.width <= 0 || a.height <= 0) return [];
    if (a.width <= 2 || a.height <= 2)
      return s.map(
        (d, f) => oo(
          {
            item: d.item,
            x: a.x,
            y: a.y + a.height / s.length * f,
            width: a.width,
            height: a.height / s.length
          },
          i
        )
      );
    if (s.length === 1)
      return [
        oo(
          { item: s[0].item, x: a.x, y: a.y, width: a.width, height: a.height },
          i
        )
      ];
    const p = Im(s), g = s.slice(0, p), h = s.slice(p);
    if (g.length === 0 || h.length === 0)
      return s.map(
        (d, f) => oo(
          {
            item: d.item,
            x: a.x,
            y: a.y + a.height / s.length * f,
            width: a.width,
            height: a.height / s.length
          },
          i
        )
      );
    const x = iu(s), _ = iu(g) / x, { first: v, second: k } = Fm(a, _);
    return [...u(g, v), ...u(h, k)];
  }
  return u(o, { x: t, y: n, width: r, height: l });
}
function Dm(e, t, n = "全部") {
  const r = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.industry1 || n, u = i.industry2 || o, s = i.industry || o;
    i._v = t(i);
    let a = r.get(o);
    a || (a = { name: o, subs: [], value: 0, nest: !1 }, r.set(o, a), l.set(o, /* @__PURE__ */ new Map())), a.value += i._v;
    const p = l.get(o);
    let g = p.get(s);
    g || (g = { name: u, full: s, stocks: [], value: 0 }, p.set(s, g), a.subs.push(g)), g.stocks.push(i), g.value += i._v;
  }
  for (const i of r.values())
    i.subs.sort((o, u) => u.value - o.value), i.nest = i.subs.length > 1;
  return [...r.values()].sort((i, o) => o.value - i.value);
}
const ou = [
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
], Qn = 0.1;
function Om(e, t, n) {
  return [
    Math.round(e[0] + (t[0] - e[0]) * n),
    Math.round(e[1] + (t[1] - e[1]) * n),
    Math.round(e[2] + (t[2] - e[2]) * n)
  ];
}
function Ua(e) {
  return `rgb(${e[0]}, ${e[1]}, ${e[2]})`;
}
function $m(e) {
  return ou.find((t) => t.id === e) || ou[0];
}
function cd(e, t, n) {
  const r = t ?? 0;
  if (Math.abs(r) < Qn) return Ua(e.stops.flat);
  const l = Math.min(1, Math.max(0, Math.abs(r) / 10)), i = Math.pow(l, 0.82), o = r > 0, u = n ? o : !o, s = u ? e.stops.positiveSoft : e.stops.negativeSoft, a = u ? e.stops.positiveStrong : e.stops.negativeStrong;
  return Ua(Om(s, a, i));
}
function Hm(e, t) {
  return `linear-gradient(90deg, ${[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((l) => {
    const i = (l + 4) / 8 * 100;
    return `${cd(e, l, t)} ${i.toFixed(1)}%`;
  }).join(", ")})`;
}
let Wa = "", uo = /* @__PURE__ */ new Map();
function Am(e, t) {
  const n = `${e.id}|${t ? 1 : 0}`;
  return n !== Wa && (Wa = n, uo = /* @__PURE__ */ new Map()), (r) => {
    const l = r == null ? 0 : Math.round(r * 4);
    let i = uo.get(l);
    return i === void 0 && (i = cd(e, l / 4, t), uo.set(l, i)), i;
  };
}
function Zt(e, t) {
  return e == null || Math.abs(e) < Qn ? "rgba(148, 163, 184, 1)" : (t ? e > 0 : e < 0) ? "#f87171" : "#34d399";
}
function Ba(e) {
  let t = 0, n = 0, r = 0, l = 0;
  for (const i of e)
    i.pct != null && (i.pct > Qn ? t += 1 : i.pct < -Qn && (n += 1), r += i.pct * i._v, l += i._v);
  return { pct: l > 0 ? r / l : null, up: t, down: n };
}
function Um(e, t, n, r) {
  const l = [], i = [], o = [];
  if (t <= 0 || n <= 0 || e.length === 0)
    return { stockRects: l, boardRects: i, subRects: o };
  const u = gl(
    e.map((s) => ({ item: s, value: s.value })),
    0,
    0,
    t,
    n,
    r ? 6 : 3
  );
  for (const s of u) {
    const a = s.item, p = [];
    for (const f of a.subs) p.push(...f.stocks);
    const g = Ba(p);
    let h = s.width < 22 || s.height < 14 ? 0 : Math.max(6, Math.min(26, Math.round(Math.min(Math.max(s.height * 0.3, 6), 26)))), x = r ? s.width > 110 && s.height > 90 ? 3 : 2 : 0, _ = s.x + x, v = s.y + h + x, k = Math.max(0, s.width - x * 2), d = Math.max(0, s.height - h - x * 2);
    if ((k <= 2 || d <= 2) && (x = 0, h > 0 && s.height - h > 2 ? (v = s.y + h, k = s.width, d = s.height - h) : (h = 0, v = s.y, k = s.width, d = s.height)), i.push({
      name: a.name,
      x: s.x,
      y: s.y,
      width: s.width,
      height: s.height,
      titleHeight: h,
      pct: g.pct,
      up: g.up,
      down: g.down,
      count: p.length,
      headerAlpha: a.nest ? 0.35 : 0.62
    }), !(k <= 2 || d <= 2))
      if (a.nest) {
        const f = gl(
          a.subs.map((c) => ({ item: c, value: c.value })),
          _,
          v,
          k,
          d,
          r ? s.width > 96 && s.height > 72 ? 2 : 1 : 0
        );
        for (const c of f) {
          const y = c.item, m = Ba(y.stocks);
          let S = c.width < 18 || c.height < 12 ? 0 : Math.max(6, Math.min(20, Math.round(Math.min(Math.max(c.height * 0.3, 6), 20)))), T = r ? c.width > 82 && c.height > 56 ? 2 : 1 : 0, C = c.x + T, L = c.y + S + T, P = Math.max(0, c.width - T * 2), O = Math.max(0, c.height - S - T * 2);
          if ((P <= 2 || O <= 2) && (T = 0, S > 0 && c.height - S > 2 ? (L = c.y + S, P = c.width, O = c.height - S) : (S = 0, L = c.y, P = c.width, O = c.height)), o.push({
            name: y.name,
            full: y.full,
            boardName: a.name,
            x: c.x,
            y: c.y,
            width: c.width,
            height: c.height,
            titleHeight: S,
            pct: m.pct,
            up: m.up,
            down: m.down,
            count: y.stocks.length
          }), P <= 2 || O <= 2) continue;
          const B = gl(
            y.stocks.map((A) => ({ item: A, value: A._v })),
            C,
            L,
            P,
            O,
            r ? c.width > 56 && c.height > 38 ? 1 : 0.5 : 0
          );
          for (const A of B)
            l.push({
              stock: A.item,
              boardName: a.name,
              subName: y.name,
              x: A.x,
              y: A.y,
              width: A.width,
              height: A.height
            });
        }
      } else {
        const f = gl(
          a.subs[0].stocks.map((c) => ({ item: c, value: c._v })),
          _,
          v,
          k,
          d,
          r ? 1.5 : 0
        );
        for (const c of f)
          l.push({
            stock: c.item,
            boardName: a.name,
            subName: null,
            x: c.x,
            y: c.y,
            width: c.width,
            height: c.height
          });
      }
  }
  return { stockRects: l, boardRects: i, subRects: o };
}
function _e(e, t) {
  return `${e} ${t}px -apple-system, "Segoe UI", "Microsoft YaHei", "PingFang SC", sans-serif`;
}
function We(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function bt(e, t, n) {
  if (!t) return "";
  if (e.measureText(t).width <= n) return t;
  let r = t;
  for (; r.length > 1; ) {
    r = r.slice(0, -1);
    const l = `${r}…`;
    if (e.measureText(l).width <= n) return l;
  }
  return "";
}
function kr(e, t, n, r, l, i, o, u) {
  e.save(), e.beginPath(), e.rect(l, i, o, u), e.clip(), e.fillText(t, n, r), e.restore();
}
function Va(e, t, n, r, l, i) {
  let o = r;
  for (; o > l && (e.font = _e(n, o), !(e.measureText(t).width <= i)); )
    o -= 1;
  return o;
}
function Qa(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e12 ? `${(e / 1e12).toFixed(2)}万亿` : t >= 1e8 ? `${(e / 1e8).toFixed(t >= 1e10 ? 0 : 2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function uu(e) {
  return e == null || !Number.isFinite(e) || e <= 0 ? "—" : `${(e / 1e8).toFixed(0)}亿`;
}
function Ar(e, t = 2) {
  return e == null || !Number.isFinite(e) ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(t)}%`;
}
function fd(e) {
  return e == null || !Number.isFinite(e) ? "—" : e >= 1e3 ? e.toFixed(1) : e.toFixed(2);
}
function Wm(e) {
  const t = new Date(e), n = String(t.getHours()).padStart(2, "0"), r = String(t.getMinutes()).padStart(2, "0"), l = String(t.getSeconds()).padStart(2, "0");
  return `${n}:${r}:${l}`;
}
function yl(e, t, n, r, l) {
  const i = Math.min(0, e - e * n), o = Math.min(0, t - t * n);
  return {
    x: We(r, i, 0),
    y: We(l, o, 0),
    scale: n
  };
}
function Bm(e, t, n, r) {
  const l = t.stock, i = t.width * n, o = t.height * n, u = 1 / n, s = i > 110 ? 5 : i > 54 ? 3 : 2, a = o > 56 ? 4.5 : o > 26 ? 3 : 2, p = s * u, g = a * u, h = Math.max(0, t.width - p * 2), x = Math.max(0, t.height - p * 2);
  if (i < 16 || o < 8 || h <= 2 || x <= 2) return;
  const _ = i >= 108 && o >= 58, v = i >= 28 && o >= 20, k = i >= 24 && o >= 10, d = r ? 800 : 700;
  e.save(), e.fillStyle = "rgba(247, 250, 252, 0.96)", e.shadowColor = "rgba(0, 0, 0, 0.42)", e.shadowBlur = (o < 14 ? 0.45 : 1.2) * u, e.shadowOffsetY = 0.6 * u;
  const f = Ar(l.pct), c = t.x + t.width / 2;
  if (_) {
    const y = Math.max(1, l.name.length), m = (i - s * 2) / y * 1.6, S = We(Math.floor(Math.min(Math.min(i, o) * 0.26, m)), 12, 30) * u, T = Va(e, l.name, d, S, Math.max(9 * u, S * 0.6), h);
    e.font = _e(d, T);
    const C = bt(e, l.name, h);
    let L = `${fd(l.price)}  ${f}`, P = Math.min(We(Math.floor(Math.min(i, o) * 0.19), 11, 23) * u, T * 1.08);
    e.font = _e(650, P), e.measureText(L).width > h && (P = Va(e, L, 650, P, 9 * u, h), e.font = _e(650, P), L = bt(e, L, h));
    const O = t.y + t.height / 2;
    e.textBaseline = "middle", e.textAlign = "center", e.fillText(C, c, O - P * 0.85), e.font = _e(650, P), e.fillText(L, c, O + P * 0.9);
  } else if (v) {
    const y = Math.max(1, l.name.length), m = (i - s * 2) / y, S = We(Math.floor(Math.min(o * 0.34, m)), 7, 17) * u;
    e.textBaseline = "middle", e.textAlign = "center", e.font = _e(d, S);
    const T = bt(e, l.name, h);
    if (o >= 34) {
      e.fillText(T, c, t.y + g + S * 0.7);
      const C = Math.max(7 * u, Math.min(S * 0.82, h / 5.5));
      e.font = _e(650, C);
      const L = bt(e, f, h);
      e.fillText(L, c, t.y + t.height - g - C * 0.65);
    } else
      e.fillText(T, c, t.y + t.height / 2);
  } else if (k) {
    const y = Math.max(1, l.name.length), m = We(Math.floor(Math.min(o * 0.62, (i - s * 2) / y)), 7, 13) * u;
    e.textBaseline = "middle", e.textAlign = "center", e.font = _e(d, m);
    const S = bt(e, l.name, h);
    e.fillText(S, c, t.y + t.height / 2);
  }
  e.restore();
}
function dd(e, t, n, r, l, i) {
  const o = Math.min(i, r / 2, l / 2);
  e.beginPath(), e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + l, o), e.arcTo(t + r, n + l, t, n + l, o), e.arcTo(t, n + l, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}
function pd(e, t, n, r) {
  t.width <= 20 || t.titleHeight <= 5 || (e.fillStyle = "rgba(13, 17, 23, 0.6)", e.fillRect(t.x, t.y, t.width, t.titleHeight), e.fillStyle = r(t.pct).replace("rgb(", "rgba(").replace(")", `, ${n})`), e.fillRect(t.x, t.y, t.width, t.titleHeight));
}
function Vm(e) {
  return e == null || Math.abs(e) < 0.1 ? "rgba(203, 213, 225, 0.95)" : e > 0 ? "#ff5c5c" : "#42e08c";
}
function hd(e, t, n, r, l, i, o, u, s) {
  const a = `↑${t}`, p = "/", g = `↓${n}`, h = e.measureText(a).width, x = e.measureText(p).width, _ = e.measureText(g).width, v = r - (h + x + _);
  e.textAlign = "left", e.fillStyle = "rgba(252, 165, 165, 0.95)", kr(e, a, v, l, i, o, u, s), e.fillStyle = "rgba(148, 163, 184, 0.6)", kr(e, p, v + h, l, i, o, u, s), e.fillStyle = "rgba(134, 239, 172, 0.95)", kr(e, g, v + h + x, l, i, o, u, s);
}
function Qm(e, t, n, r, l) {
  if (t.width <= 16 || t.titleHeight <= 4) return;
  const i = 1 / n;
  e.fillStyle = l(t.pct).replace("rgb(", "rgba(").replace(")", ", 0.5)"), e.fillRect(t.x, t.y, t.width, t.titleHeight);
  const o = We(t.titleHeight - 1, 5, 16), u = We(Math.round(o * 0.55), 4.5, 12);
  e.font = _e(700, u);
  const s = Math.max(0, t.width * 0.72), a = bt(e, t.name, s);
  let p = 0;
  const g = t.x + 2, h = t.y + (t.titleHeight - o) / 2;
  a && (p = e.measureText(a).width + 5, e.save(), e.shadowColor = "rgba(0, 0, 0, 0.45)", e.shadowBlur = 2, dd(e, g, h, p, o, Math.min(o / 2, 7)), e.fillStyle = "rgba(13, 17, 23, 0.74)", e.fill(), e.shadowColor = "transparent", e.strokeStyle = "rgba(247, 250, 252, 0.3)", e.lineWidth = 0.7, e.stroke(), e.fillStyle = "rgba(247, 250, 252, 0.97)", e.textAlign = "center", e.textBaseline = "middle", e.fillText(a, g + p / 2, h + o / 2 + 0.4), e.restore());
  const x = t.width - p - (p ? 10 : 6), _ = We(Math.round(t.titleHeight * 0.5), 6.5, 12), v = t.y + t.titleHeight / 2, k = Ar(t.pct), d = `${t.up}/${t.down}`;
  e.textBaseline = "middle", e.font = _e(650, _);
  const f = e.measureText(k).width, c = e.measureText(d).width, y = 6, m = x > 58, S = x > 92 && c + f + y < x * 0.62;
  if (!m) {
    r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 * i, e.strokeRect(t.x + 0.75 * i, t.y + 0.75 * i, t.width - 1.5 * i, t.height - 1.5 * i), e.restore());
    return;
  }
  e.font = _e(650, _), e.textAlign = "right";
  const T = t.x + t.width - 5;
  e.shadowColor = "rgba(0, 0, 0, 0.55)", e.shadowBlur = 2, e.shadowOffsetY = 0.5, kr(e, k, T, v, t.x + 2, t.y + 1, t.width - 4, t.titleHeight), e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetY = 0, S && (e.fillStyle = "rgba(247, 250, 252, 0.86)", hd(e, t.up, t.down, T - f - y, v, t.x + 2, t.y + 1, t.width - 4, t.titleHeight)), r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 * i, e.strokeRect(t.x + 0.75 * i, t.y + 0.75 * i, t.width - 1.5 * i, t.height - 1.5 * i), e.restore());
}
function Ym(e, t, n, r, l, i) {
  if (t.width <= 20 || t.titleHeight <= 4) return;
  const o = 1 / n;
  pd(e, t, t.headerAlpha, l), i && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(t.x, t.y + t.titleHeight, t.width, 1));
  const u = We(t.titleHeight - 1, 5, 19), s = We(Math.round(u * 0.55), 4.5, 11.5);
  e.font = _e(700, s);
  const a = bt(e, t.name, Math.max(0, t.width * 0.62));
  let p = 0;
  const g = t.x + 3, h = t.y + (t.titleHeight - u) / 2;
  a && (p = e.measureText(a).width + 11 * o, e.save(), e.shadowColor = "rgba(0, 0, 0, 0.4)", e.shadowBlur = 3 * o, dd(e, g, h, p, u, u / 2), e.fillStyle = "rgba(174, 205, 240, 0.94)", e.fill(), e.shadowColor = "transparent", e.strokeStyle = "rgba(255, 255, 255, 0.45)", e.lineWidth = 0.8 * o, e.stroke(), e.fillStyle = "#17325a", e.textAlign = "center", e.textBaseline = "middle", e.fillText(a, g + p / 2, h + u / 2 + 0.5 * o), e.restore());
  const x = t.width - p - (p ? 14 : 8) * o;
  if (x > 62) {
    const _ = We(Math.round(t.titleHeight * 0.5), 6.5, 12), v = t.y + t.titleHeight / 2, k = t.x + 4 * o, d = t.y + 2 * o, f = Math.max(0, t.width - 8 * o), c = Math.max(0, t.titleHeight - 4 * o), y = Ar(t.pct), m = `${t.up}/${t.down}`;
    e.textBaseline = "middle", e.font = _e(650, _);
    const S = e.measureText(y).width, T = e.measureText(m).width, C = 7 * o, L = x > 140 * o && T + S + C < x * 0.6;
    e.font = _e(700, _), e.textAlign = "right", e.fillStyle = Vm(t.pct);
    const P = t.x + t.width - 8 * o;
    e.shadowColor = "rgba(0, 0, 0, 0.55)", e.shadowBlur = 2 * o, e.shadowOffsetY = 0.5 * o, kr(e, y, P, v, k, d, f, c), e.shadowColor = "transparent", e.shadowBlur = 0, e.shadowOffsetY = 0, L && hd(e, t.up, t.down, P - S - C, v, k, d, f, c);
  }
  r && (e.save(), e.strokeStyle = "rgba(246, 211, 109, 0.9)", e.lineWidth = 1.5 * o, e.strokeRect(t.x + 0.75 * o, t.y + 0.75 * o, t.width - 1.5 * o, t.height - 1.5 * o), e.restore());
}
function Km(e, t) {
  const { layout: n, view: r, cssWidth: l, cssHeight: i, theme: o, redUp: u, borders: s, hoverStock: a, hoverHeader: p, selectedSymbol: g } = t, h = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.setTransform(h, 0, 0, h, 0, 0);
  const x = e.createLinearGradient(0, 0, 0, i);
  x.addColorStop(0, "#171b22"), x.addColorStop(1, "#10141b"), e.fillStyle = x, e.fillRect(0, 0, l, i);
  const _ = -r.x / r.scale - 2, v = -r.y / r.scale - 2, k = _ + l / r.scale + 4, d = v + i / r.scale + 4, f = (m) => m.x + m.width >= _ && m.x <= k && m.y + m.height >= v && m.y <= d, c = Am(o, u);
  e.save(), e.translate(r.x, r.y), e.scale(r.scale, r.scale), e.fillStyle = "#20252d";
  for (const m of n.boardRects)
    f(m) && e.fillRect(m.x - 3, m.y - 3, m.width + 6, m.height + 6);
  for (const m of n.subRects)
    f(m) && (e.fillStyle = "rgba(30, 38, 48, 0.6)", e.fillRect(m.x - 1, m.y - 1, m.width + 2, m.height + 2));
  const y = (a == null ? void 0 : a.stock.symbol) ?? null;
  for (const m of n.stockRects) {
    if (!f(m)) continue;
    const S = m.stock, T = g != null && S.symbol === g, C = y != null && S.symbol === y;
    if (e.fillStyle = c(S.pct), e.fillRect(m.x, m.y, m.width, m.height), T) {
      e.fillStyle = "rgba(255, 255, 255, 0.14)", e.fillRect(m.x, m.y, m.width, m.height);
      const L = Math.min(11 / r.scale, m.width * 0.28, m.height * 0.28);
      L >= 2 / r.scale && (e.fillStyle = "rgba(255, 255, 255, 0.92)", e.beginPath(), e.moveTo(m.x + m.width, m.y), e.lineTo(m.x + m.width - L, m.y), e.lineTo(m.x + m.width, m.y + L), e.closePath(), e.fill());
    } else C && (e.strokeStyle = "rgba(255, 255, 255, 0.75)", e.lineWidth = 1.2 / r.scale, e.strokeRect(m.x + 0.6 / r.scale, m.y + 0.6 / r.scale, m.width - 1.2 / r.scale, m.height - 1.2 / r.scale));
    Bm(e, m, r.scale, T || C);
  }
  for (const m of n.subRects)
    !f(m) || m.titleHeight <= 0 || (pd(e, m, 0.62, c), s && (e.fillStyle = "rgba(148, 163, 184, 0.16)", e.fillRect(m.x, m.y + m.titleHeight, m.width, 1)), Qm(e, m, r.scale, (p == null ? void 0 : p.level) === 2 && p.name === m.full, c));
  for (const m of n.boardRects)
    !f(m) || m.titleHeight <= 0 || Ym(e, m, r.scale, (p == null ? void 0 : p.level) === 1 && p.name === m.name, c, s);
  if (s) {
    e.strokeStyle = "rgba(148, 163, 184, 0.22)", e.lineWidth = 1 / r.scale;
    for (const m of n.subRects)
      !f(m) || m.width < 3 || m.height < 3 || e.strokeRect(m.x + 0.5 / r.scale, m.y + 0.5 / r.scale, m.width - 1 / r.scale, m.height - 1 / r.scale);
    e.strokeStyle = "rgba(148, 163, 184, 0.4)";
    for (const m of n.boardRects)
      !f(m) || m.width < 3 || m.height < 3 || e.strokeRect(m.x + 0.5 / r.scale, m.y + 0.5 / r.scale, m.width - 1 / r.scale, m.height - 1 / r.scale);
  }
  e.restore();
}
function Xm(e) {
  const t = () => {
    let a = e.parentElement;
    for (; a; ) {
      const p = getComputedStyle(a).overflowY;
      if (p === "auto" || p === "scroll") return a;
      a = a.parentElement;
    }
    return null;
  }, n = () => {
    const a = t(), p = a ? a.clientHeight : window.innerHeight;
    p > 0 && (e.style.height = `${p}px`, e.style.maxHeight = `${p}px`, e.style.minHeight = "0px");
  };
  n();
  const r = requestAnimationFrame(n), l = requestAnimationFrame(() => requestAnimationFrame(n)), i = t();
  let o = null, u = null;
  typeof ResizeObserver < "u" && (i && (o = new ResizeObserver(n), o.observe(i)), u = new ResizeObserver(n), u.observe(e));
  const s = () => n();
  return window.addEventListener("resize", s), () => {
    cancelAnimationFrame(r), cancelAnimationFrame(l), o == null || o.disconnect(), u == null || u.disconnect(), window.removeEventListener("resize", s);
  };
}
function Gm(e) {
  let t = !1, n = null, r = 0, l = null;
  const i = [];
  let o = !1;
  const u = () => {
    let v = e.parentElement;
    for (; v; ) {
      const k = getComputedStyle(v).overflowY;
      if (k === "auto" || k === "scroll") return v;
      v = v.parentElement;
    }
    return null;
  }, s = () => {
    const v = window.innerWidth, k = window.innerHeight, d = u();
    if (!d) return { left: 0, top: 0, width: v, height: k };
    const f = d.getBoundingClientRect(), c = Math.max(f.left, 0), y = Math.max(f.top, 0), m = Math.min(f.right, v), S = Math.min(f.bottom, k);
    return m - c > 120 && S - y > 120 ? { left: c, top: y, width: m - c, height: S - y } : { left: 0, top: 0, width: v, height: k };
  }, a = (v) => parseFloat(v) || 0, p = () => {
    if (t || o) return;
    const v = s();
    e.style.left = `${v.left}px`, e.style.top = `${v.top}px`, e.style.width = `${v.width}px`, e.style.height = `${v.height}px`;
    for (let k = 0; k < 2; k++) {
      const d = e.getBoundingClientRect();
      if (d.width === 0 || d.height === 0) break;
      e.style.left = `${a(e.style.left) + v.left - d.left}px`, e.style.top = `${a(e.style.top) + v.top - d.top}px`, e.style.width = `${v.width * a(e.style.width) / d.width}px`, e.style.height = `${v.height * a(e.style.height) / d.height}px`;
    }
    h = `${Math.round(v.left)},${Math.round(v.top)},${Math.round(v.width)},${Math.round(v.height)}`;
  }, g = () => {
    if (t || o || e.offsetWidth === 0 || e.offsetHeight === 0) return;
    const v = s(), k = e.getBoundingClientRect();
    Math.abs(k.left - v.left) + Math.abs(k.top - v.top) + Math.abs(k.width - v.width) + Math.abs(k.height - v.height) > 6 && (o = !0, x(), e.style.position = "relative", e.style.left = "", e.style.top = "", e.style.width = "", e.style.height = "", e.style.maxHeight = "", n = Xm(e));
  };
  let h = "";
  const x = () => {
    t = !0, r && window.clearInterval(r), l == null || l.disconnect(), i.forEach((v) => cancelAnimationFrame(v)), window.removeEventListener("resize", p);
  };
  e.style.position = "fixed", e.style.margin = "0", e.style.minHeight = "0px", e.style.boxSizing = "border-box", e.style.zIndex = "1", p(), i.push(requestAnimationFrame(() => {
    p(), g();
  })), i.push(requestAnimationFrame(() => requestAnimationFrame(() => {
    p(), g();
  })));
  const _ = u();
  return typeof ResizeObserver < "u" && _ && (l = new ResizeObserver(() => p()), l.observe(_)), window.addEventListener("resize", p), r = window.setInterval(() => {
    if (t || o) return;
    const v = s();
    `${Math.round(v.left)},${Math.round(v.top)},${Math.round(v.width)},${Math.round(v.height)}` !== h && p();
  }, 600), () => {
    x(), n == null || n();
  };
}
const ls = "#ff5c5c", is = "#42e08c", md = "#94a3b8", su = "rgba(148, 163, 184, 0.12)", mt = "rgba(148, 163, 184, 0.95)", gd = [
  ["MA5", "#e8e8e8"],
  ["MA10", "#ffb74d"],
  ["MA20", "#ba68c8"],
  ["MA60", "#64b5f6"]
];
function au(e) {
  if (e == null || !Number.isFinite(e)) return "—";
  const t = Math.abs(e);
  return t >= 1e8 ? `${(e / 1e8).toFixed(2)}亿` : t >= 1e4 ? `${(e / 1e4).toFixed(1)}万` : e.toFixed(0);
}
function vl(e, t) {
  const n = [];
  let r = 0;
  for (let l = 0; l < e.length; l++)
    r += e[l], l >= t && (r -= e[l - t]), n.push(l >= t - 1 ? r / t : null);
  return n;
}
function Zm(e) {
  const t = e.split(".")[1];
  return t === "SH" ? "上海A股" : t === "BJ" ? "北京A股" : "深圳A股";
}
function yd(e) {
  return e == null || Math.abs(e) < 1e-3 ? md : e > 0 ? ls : is;
}
function vd(e, t) {
  return t ? yd((e - t) / t * 100) : md;
}
function Jm(e) {
  return e == null ? "—" : `${e > 0 ? "+" : ""}${e.toFixed(2)}%`;
}
function so(e) {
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
function qm(e) {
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
function wd(e) {
  const [t, n] = M.useState({ w: 0, h: 0 });
  return M.useEffect(() => {
    const r = e.current;
    if (!r) return;
    const l = new ResizeObserver((i) => {
      for (const o of i) n({ w: Math.floor(o.contentRect.width), h: Math.floor(o.contentRect.height) });
    });
    return l.observe(r), () => l.disconnect();
  }, [e]), t;
}
function Sd(e, t, n) {
  const r = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  e.width = Math.floor(t * r), e.height = Math.floor(n * r), e.style.width = `${t}px`, e.style.height = `${n}px`;
  const l = e.getContext("2d");
  return l ? (l.setTransform(r, 0, 0, r, 0, 0), l.clearRect(0, 0, t, n), l) : null;
}
function xd(e, t, n) {
  const r = e + 14, l = r + t - 6;
  return { top: r, bottom: l, y: (o) => l - (t - 6) * (n > 0 ? Math.max(0, o) / n : 0) };
}
function bm({ api: e, stock: t, index: n, total: r, onPrev: l, onNext: i, onClose: o }) {
  const [u, s] = M.useState(null), [a, p] = M.useState(null), [g, h] = M.useState("half"), [x, _] = M.useState(null);
  M.useEffect(() => {
    let c = !1;
    const y = t.symbol;
    return s(null), _(null), (async () => {
      var m, S, T;
      try {
        const C = await e.klineDaily(y, 270);
        if (c) return;
        const L = ((C == null ? void 0 : C.rows) || []).map((A) => ({
          date: String(A.date),
          open: Number(A.open),
          high: Number(A.high),
          low: Number(A.low),
          close: Number(A.close),
          volume: Number(A.volume) || 0
        })).filter((A) => Number.isFinite(A.close) && A.close > 0);
        s(L), p({
          name: ((m = C == null ? void 0 : C.stock_info) == null ? void 0 : m.name) || (C == null ? void 0 : C.name) || void 0,
          totalShares: Number((S = C == null ? void 0 : C.stock_info) == null ? void 0 : S.total_shares) || void 0,
          floatShares: Number((T = C == null ? void 0 : C.stock_info) == null ? void 0 : T.float_shares) || void 0
        });
        const P = (A) => ((A == null ? void 0 : A.rows) || []).map((fe) => ({
          datetime: String(fe.datetime || fe.time || ""),
          close: Number(fe.close),
          volume: Number(fe.volume) || 0
        })).filter((fe) => Number.isFinite(fe.close) && fe.close > 0);
        let O = await e.klineMinute(y).catch(() => null), B = P(O);
        B.length === 0 && L.length > 0 && (O = await e.klineMinute(y, L[L.length - 1].date).catch(() => null), B = P(O)), c || _({ rows: B, prevClose: Number(O == null ? void 0 : O.prev_close) || null, date: (O == null ? void 0 : O.date) ?? null });
      } catch {
      }
    })(), () => {
      c = !0;
    };
  }, [e, t.symbol]), M.useEffect(() => {
    const c = (y) => {
      y.key === "Escape" ? o() : y.key === "ArrowLeft" ? l() : y.key === "ArrowRight" && i();
    };
    return window.addEventListener("keydown", c), () => window.removeEventListener("keydown", c);
  }, [o, l, i]);
  const v = g === "half" ? 130 : 250, k = M.useMemo(() => u ? u.slice(-v) : [], [u, v]), d = k[k.length - 1] || null, f = M.useMemo(() => {
    const c = k.map((y) => y.close);
    return [vl(c, 5), vl(c, 10), vl(c, 20), vl(c, 60)];
  }, [k]);
  return /* @__PURE__ */ E.jsx(
    "div",
    {
      onClick: o,
      style: { position: "fixed", inset: 0, zIndex: 30, background: "rgba(5,8,12,0.72)", display: "flex", alignItems: "center", justifyContent: "center" },
      children: /* @__PURE__ */ E.jsxs(
        "div",
        {
          onClick: (c) => c.stopPropagation(),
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
              /* @__PURE__ */ E.jsx("button", { onClick: l, disabled: n <= 0, style: so(n <= 0), title: "上一只 (←)", children: "←" }),
              /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.9)", fontFamily: "ui-monospace, monospace" }, children: [
                n + 1,
                " / ",
                r
              ] }),
              /* @__PURE__ */ E.jsx("button", { onClick: i, disabled: n >= r - 1, style: so(n >= r - 1), title: "下一只 (→)", children: "→" }),
              /* @__PURE__ */ E.jsx("span", { style: { flex: 1 } }),
              /* @__PURE__ */ E.jsx("span", { style: { fontSize: 12, color: "rgba(148,163,184,0.85)" }, children: Zm(t.symbol) }),
              /* @__PURE__ */ E.jsx("button", { onClick: o, style: { ...so(!1), width: 26 }, title: "关闭 (Esc)", children: "✕" })
            ] }),
            /* @__PURE__ */ E.jsxs("div", { style: { padding: "8px 14px 4px", flexShrink: 0 }, children: [
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }, children: [
                /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", fontSize: 13, color: "rgba(148,163,184,0.9)" }, children: t.symbol }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 15 }, children: (a == null ? void 0 : a.name) || t.name }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 16 }, children: t.price > 0 ? t.price.toFixed(2) : "—" }),
                /* @__PURE__ */ E.jsx("b", { style: { fontSize: 13, color: yd(t.pct) }, children: Jm(t.pct) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", gap: 14, flexWrap: "wrap", fontSize: 11.5, color: "rgba(148,163,184,0.95)", marginTop: 3 }, children: [
                t.cap != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "市值 ",
                  uu(t.cap)
                ] }),
                (a == null ? void 0 : a.floatShares) != null && a.floatShares > 0 && d && /* @__PURE__ */ E.jsxs("span", { children: [
                  "流通值 ",
                  uu(a.floatShares * d.close)
                ] }),
                (d == null ? void 0 : d.volume) != null && /* @__PURE__ */ E.jsxs("span", { children: [
                  "成交量 ",
                  au(d.volume)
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
                  [["half", "半年"], ["year", "一年"]].map(([c, y]) => /* @__PURE__ */ E.jsx("button", { onClick: () => h(c), style: qm(g === c), children: y }, c)),
                  d && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: mt, fontFamily: "ui-monospace, monospace" }, children: [
                    d.date,
                    " 开 ",
                    d.open.toFixed(2),
                    " 高 ",
                    d.high.toFixed(2),
                    " 低 ",
                    d.low.toFixed(2),
                    " 收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: d.close >= d.open ? ls : is }, children: d.close.toFixed(2) })
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { display: "flex", gap: 10, fontSize: 10.5, fontFamily: "ui-monospace, monospace", flexShrink: 0, paddingBottom: 2 }, children: gd.map(([c, y], m) => {
                  const S = f[m], T = S.length ? S[S.length - 1] : null;
                  return /* @__PURE__ */ E.jsxs("span", { style: { color: y }, children: [
                    c,
                    ": ",
                    T != null ? T.toFixed(2) : "—"
                  ] }, c);
                }) }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }, children: /* @__PURE__ */ E.jsx(e0, { rows: k, mas: f, visible: v }) })
              ] }),
              /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0, paddingBottom: 4 }, children: [
                  /* @__PURE__ */ E.jsx("span", { style: { fontSize: 11.5, color: "rgba(148,163,184,0.9)" }, children: x != null && x.date ? `${x.date} 分时 (前复权)` : "分时" }),
                  x && x.rows.length > 0 && /* @__PURE__ */ E.jsxs("span", { style: { fontSize: 10.5, color: mt, fontFamily: "ui-monospace, monospace" }, children: [
                    "收 ",
                    /* @__PURE__ */ E.jsx("b", { style: { color: vd(x.rows[x.rows.length - 1].close, x.prevClose) }, children: x.rows[x.rows.length - 1].close.toFixed(2) }),
                    x.prevClose ? ` 计 ${au(x.rows.reduce((c, y) => c + y.volume, 0))}` : ""
                  ] })
                ] }),
                /* @__PURE__ */ E.jsx("div", { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ E.jsx(t0, { rows: (x == null ? void 0 : x.rows) || [], prevClose: (x == null ? void 0 : x.prevClose) ?? null, date: (x == null ? void 0 : x.date) ?? null }) })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function e0({ rows: e, mas: t, visible: n }) {
  const r = M.useRef(null), l = M.useRef(null), i = wd(r), [o, u] = M.useState(null), s = M.useRef(null);
  M.useEffect(() => {
    u(null);
  }, [e, n]);
  const a = o ? Math.max(0, Math.min(e.length - 2, Math.round(o.s))) : Math.max(0, e.length - n), p = o ? Math.max(a + 2, Math.min(e.length, Math.round(o.e))) : e.length, g = e.slice(a, p);
  M.useEffect(() => {
    const v = l.current;
    if (!v) return;
    const k = (d) => {
      d.preventDefault(), u((f) => {
        const c = f ? f.s : Math.max(0, e.length - n), y = f ? f.e : e.length, m = y - c, S = v.getBoundingClientRect(), T = Math.max(0, Math.min(1, (d.clientX - S.left - 8) / Math.max(1, S.width - 62))), C = c + m * T, L = d.deltaY > 0 ? 1.3 : 0.77;
        let P = C - (C - c) * L, O = C + (y - C) * L;
        return P = Math.max(0, P), O = Math.min(e.length, O), O - P < 15 && (P = Math.max(0, C - 7.5), O = Math.min(e.length, P + 15)), O - P > e.length && (P = 0, O = e.length), { s: P, e: O };
      });
    };
    return v.addEventListener("wheel", k, { passive: !1 }), () => v.removeEventListener("wheel", k);
  }, [e, n]);
  const h = (v) => {
    var k, d;
    (d = (k = v.target).setPointerCapture) == null || d.call(k, v.pointerId), s.current = { x: v.clientX, s: a, e: p };
  }, x = (v) => {
    const k = s.current, d = l.current;
    if (!k || !d) return;
    const f = d.getBoundingClientRect(), c = Math.max(1, f.width - 62), y = k.e - k.s, m = (v.clientX - k.x) / c * y;
    let S = k.s - m, T = k.e - m;
    S < 0 && (T -= S, S = 0), T > e.length && (S -= T - e.length, T = e.length), u({ s: S, e: T });
  }, _ = () => {
    s.current = null;
  };
  return /* @__PURE__ */ E.jsxs("div", { ref: r, style: { position: "relative", width: "100%", height: "100%" }, children: [
    /* @__PURE__ */ E.jsx(
      "canvas",
      {
        ref: l,
        onPointerDown: h,
        onPointerMove: x,
        onPointerUp: _,
        onPointerCancel: _,
        style: { display: "block", cursor: s.current ? "grabbing" : "crosshair" }
      }
    ),
    (() => {
      if (i.w < 60 || i.h < 60) return null;
      const v = l.current;
      if (!v) return null;
      const k = Sd(v, i.w, i.h);
      if (!k) return null;
      const d = g;
      if (d.length < 2)
        return k.fillStyle = mt, k.font = "12px sans-serif", k.textAlign = "center", k.fillText("暂无日K数据", i.w / 2, i.h / 2), null;
      const f = Math.max(46, i.h * 0.22), c = i.h - f - 14, y = 8, S = i.w - y - 54, T = S / d.length, C = Math.max(1, Math.min(9, T * 0.66));
      let L = 1 / 0, P = -1 / 0;
      for (const U of d)
        L = Math.min(L, U.low), P = Math.max(P, U.high);
      for (let U = 0; U < 4; U++)
        for (let K = a; K < p; K++) {
          const j = t[U][K];
          j != null && (L = Math.min(L, j), P = Math.max(P, j));
        }
      const O = (P - L) * 0.06;
      L -= O, P += O;
      const B = (U) => 6 + (c - 12) * (1 - (U - L) / (P - L));
      let A = 0;
      for (const U of d) A = Math.max(A, U.volume || 0);
      const fe = xd(c, f, A);
      k.strokeStyle = su, k.fillStyle = mt, k.font = "10px ui-monospace, monospace", k.textAlign = "left", k.lineWidth = 1;
      for (let U = 0; U <= 4; U++) {
        const K = 6 + (c - 12) * U / 4;
        k.beginPath(), k.moveTo(y, K), k.lineTo(y + S, K), k.stroke(), k.fillText((P - (P - L) * U / 4).toFixed(2), y + S + 4, K + 3);
      }
      const pn = Math.max(1, Math.ceil(d.length / 6));
      k.textAlign = "center";
      for (let U = 0; U < d.length; U += pn) {
        const K = y + T * (U + 0.5);
        k.beginPath(), k.moveTo(K, 6), k.lineTo(K, c), k.strokeStyle = su, k.stroke(), k.fillStyle = mt, k.fillText(d[U].date.slice(5), K, c + 10);
      }
      for (let U = 0; U < d.length; U++) {
        const K = d[U], j = y + T * (U + 0.5), I = K.close >= K.open, $ = I ? ls : is;
        k.strokeStyle = $, k.fillStyle = $, k.beginPath(), k.moveTo(j, B(K.high)), k.lineTo(j, B(K.low)), k.stroke();
        const Q = B(K.open), G = B(K.close), et = Math.min(Q, G), $e = Math.max(1, Math.abs(G - Q));
        k.fillRect(j - C / 2, et, C, $e), k.fillStyle = I ? "rgba(255,92,92,0.55)" : "rgba(66,224,140,0.55)";
        const tt = fe.y(K.volume || 0);
        k.fillRect(j - C / 2, tt, C, fe.bottom - tt);
      }
      return t.forEach((U, K) => {
        k.strokeStyle = gd[K][1], k.lineWidth = 1.2, k.beginPath();
        let j = !1;
        for (let I = 0; I < d.length; I++) {
          const $ = U[a + I];
          if ($ == null) {
            j = !1;
            continue;
          }
          const Q = y + T * (I + 0.5), G = B($);
          j ? k.lineTo(Q, G) : (k.moveTo(Q, G), j = !0);
        }
        k.stroke();
      }), k.fillStyle = mt, k.textAlign = "left", k.fillText(au(A), y + S + 4, fe.bottom - 2), null;
    })()
  ] });
}
function t0({ rows: e, prevClose: t, date: n }) {
  const r = M.useRef(null), l = M.useRef(null), i = wd(r);
  return M.useEffect(() => {
    var y, m, S, T;
    const o = l.current;
    if (!o || i.w < 60 || i.h < 60) return;
    const u = Sd(o, i.w, i.h);
    if (!u) return;
    if (e.length < 2) {
      u.fillStyle = mt, u.font = "12px sans-serif", u.textAlign = "center", u.fillText("暂无分时数据", i.w / 2, i.h / 2);
      return;
    }
    const s = t ?? e[0].close, a = Math.max(46, i.h * 0.22), p = i.h - a - 14, g = 8, x = i.w - g - 54, _ = Math.max(...e.map((C) => Math.abs(C.close - s)), s * 0.015) * 1.15, v = (C) => 6 + (p - 12) * (1 - (C - (s - _)) / (2 * _));
    let k = 0;
    for (const C of e) k = Math.max(k, C.volume || 0);
    const d = xd(p, a, k), f = (C) => g + x * C / (e.length - 1);
    u.font = "10px ui-monospace, monospace", u.lineWidth = 1;
    for (let C = 0; C <= 4; C++) {
      const L = 6 + (p - 12) * C / 4, P = s + _ - 2 * _ * C / 4, O = s > 0 ? (P - s) / s * 100 : 0;
      u.strokeStyle = su, u.beginPath(), u.moveTo(g, L), u.lineTo(g + x, L), u.stroke(), u.fillStyle = vd(P, s), u.textAlign = "left", u.fillText(P.toFixed(2), g + x + 4, L + 3), u.fillStyle = mt, u.textAlign = "right", u.fillText(`${O > 0 ? "+" : ""}${O.toFixed(2)}%`, g - 2, L + 3), u.textAlign = "left";
    }
    u.strokeStyle = "rgba(148,163,184,0.5)", u.setLineDash([4, 4]), u.beginPath(), u.moveTo(g, v(s)), u.lineTo(g + x, v(s)), u.stroke(), u.setLineDash([]);
    for (let C = 0; C < e.length; C++) {
      const L = C === 0 ? e[C].close >= s : e[C].close >= e[C - 1].close;
      u.fillStyle = L ? "rgba(255,92,92,0.6)" : "rgba(66,224,140,0.6)";
      const P = f(C), O = Math.max(1, x / e.length * 0.7), B = d.y(e[C].volume || 0);
      u.fillRect(P - O / 2, B, O, d.bottom - B);
    }
    u.strokeStyle = "#4ade80", u.lineWidth = 1.3, u.beginPath(), e.forEach((C, L) => {
      const P = f(L), O = v(C.close);
      L === 0 ? u.moveTo(P, O) : u.lineTo(P, O);
    }), u.stroke(), u.lineTo(g + x, v(s)), u.lineTo(g, v(s)), u.closePath(), u.fillStyle = "rgba(74, 222, 128, 0.08)", u.fill(), u.fillStyle = mt, u.textAlign = "center";
    const c = [
      [0, "09:30"],
      [Math.floor(e.length * 0.25), ((y = e[Math.floor(e.length * 0.25)]) == null ? void 0 : y.datetime.slice(-5)) || ""],
      [Math.floor(e.length * 0.5), ((m = e[Math.floor(e.length * 0.5)]) == null ? void 0 : m.datetime.slice(-5)) || ""],
      [Math.floor(e.length * 0.75), ((S = e[Math.floor(e.length * 0.75)]) == null ? void 0 : S.datetime.slice(-5)) || ""],
      [e.length - 1, ((T = e[e.length - 1]) == null ? void 0 : T.datetime.slice(-5)) || ""]
    ];
    for (const [C, L] of c)
      u.fillText(L, g + x * C / (e.length - 1), p + 10);
  }, [e, t, i, n]), /* @__PURE__ */ E.jsx("div", { ref: r, style: { position: "relative", width: "100%", height: "100%" }, children: /* @__PURE__ */ E.jsx("canvas", { ref: l, style: { display: "block" } }) });
}
const kd = "tsp-heatmap.";
function n0(e, t, n) {
  const r = _t(e, t);
  return n.indexOf(r) >= 0 ? r : t;
}
function _t(e, t) {
  try {
    const n = localStorage.getItem(kd + e);
    return n == null ? t : JSON.parse(n);
  } catch {
    return t;
  }
}
function Ct(e, t) {
  try {
    localStorage.setItem(kd + e, JSON.stringify(t));
  } catch {
  }
}
const wl = [
  { key: "today", label: "今日", days: 0 },
  { key: "d5", label: "5日", days: 6 },
  { key: "d10", label: "10日", days: 11 },
  { key: "d30", label: "30日", days: 31 },
  { key: "y1", label: "一年", days: 250 }
], ao = { industry: "行业", concept: "概念" }, Ya = [
  { label: "全部", min: null, max: null },
  { label: "±3%", min: -3, max: 3 },
  { label: "±5%", min: -5, max: 5 },
  { label: "0~5%", min: 0, max: 5 },
  { label: "5~10%", min: 5, max: 10 },
  { label: "-5~0%", min: -5, max: 0 },
  { label: "-10~-5%", min: -10, max: -5 }
], Ka = 1, Xa = 8;
function r0(e) {
  const [t, n] = e.split(".");
  return `https://xueqiu.com/S/${n === "SH" ? "SH" : n === "BJ" ? "BJ" : "SZ"}${t}`;
}
function l0({ api: e }) {
  const [t, n] = M.useState(() => fm("heatmap.theme")), [r, l] = M.useState(() => lo());
  M.useEffect(() => {
    if (t === "host")
      return l(lo()), pm(() => l(lo()));
  }, [t]);
  const i = t === "host" ? r : t === "dark", [o, u] = M.useState(() => _t("scope", "all")), [s, a] = M.useState(() => _t("dimension", "industry")), [p, g] = M.useState(() => n0("period", "today", wl.map((w) => w.key))), [h, x] = M.useState(() => _t("sizeMode", "cap")), [_, v] = M.useState(() => _t("colorMode", "red_up")), [k, d] = M.useState(() => _t("themeId", "classic")), [f, c] = M.useState(() => _t("borders", !0)), [y, m] = M.useState(() => _t("autoRefresh", !0)), [S, T] = M.useState({ width: 0, height: 0 }), [C, L] = M.useState("all"), [P, O] = M.useState(0), [B, A] = M.useState(null);
  M.useEffect(() => void Ct("scope", o), [o]), M.useEffect(() => void Ct("dimension", s), [s]), M.useEffect(() => void Ct("period", p), [p]), M.useEffect(() => void Ct("sizeMode", h), [h]), M.useEffect(() => void Ct("colorMode", _), [_]), M.useEffect(() => void Ct("themeId", k), [k]), M.useEffect(() => void Ct("borders", f), [f]), M.useEffect(() => void Ct("autoRefresh", y), [y]);
  const [fe, pn] = M.useState(null), [U, K] = M.useState([]), j = M.useRef(0), [I, $] = M.useState(null), [Q, G] = M.useState(null), [et, $e] = M.useState(!0), [tt, nt] = M.useState(""), [Qt, Yr] = M.useState(0), [os, us] = M.useState(null), [wi, s0] = M.useState({}), [ss, Yt] = M.useState(""), [Si, as] = M.useState({}), [Gn, cs] = M.useState({}), fs = M.useRef(0), xi = M.useCallback(async () => {
    $e(!0), nt("");
    try {
      const [w, z, F] = await Promise.all([
        Da(e),
        Ha(e),
        Rm(e)
      ]);
      $(z), G(F), pn(w.asOf), Yr(Date.now()), j.current = Date.now(), K(w.stocks), Yr(Date.now());
      const N = w.stocks.filter((H) => !H.name || H.name === H.symbol).map((H) => H.symbol);
      N.length > 0 && _m(e, N).then((H) => {
        H.size > 0 && K((V) => Tm(V, H));
      });
    } catch (w) {
      nt((w == null ? void 0 : w.message) || String(w));
    } finally {
      $e(!1);
    }
    try {
      const w = await e.extDataList(), z = w == null ? void 0 : w.items;
      as({
        industry: Oa(z, "industry") ?? void 0,
        concept: Oa(z, "concept") ?? void 0
      });
    } catch {
      as({});
    }
  }, [e]), [ki, Ei] = M.useState("刷新"), Ci = M.useRef(!1), Zn = M.useCallback(async () => {
    const w = Date.now();
    if (!(w - fs.current < 2e3)) {
      fs.current = w;
      try {
        const z = await Da(e);
        pn(z.asOf), Yr(Date.now()), j.current = Date.now(), K(Mm(z.stocks)), Yr(w);
      } catch {
      }
    }
  }, [e]), Ed = M.useCallback(async () => {
    if (Ci.current) return;
    Ci.current = !0, Ei("刷新中…");
    const w = Date.now();
    try {
      await Zn();
    } finally {
      const z = Math.max(0, 600 - (Date.now() - w));
      window.setTimeout(() => {
        Ei("✓ 已刷新 " + (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8)), window.setTimeout(() => {
          Ci.current = !1, Ei("刷新");
        }, 1500);
      }, z);
    }
  }, [Zn]), Jn = Ya[P], ds = M.useMemo(
    () => Cm(U, Gn[s] || null, s),
    [U, Gn, s]
  ), Kt = M.useMemo(
    () => ds.filter((w) => Nm(w.symbol, o, Q)),
    [ds, o, Q]
  ), Kr = p === "today" ? void 0 : wi[`${p}:${o}`], rt = M.useMemo(
    () => Kt.flatMap((w) => {
      const z = p === "today" ? w.pct : (Kr == null ? void 0 : Kr.get(w.symbol)) ?? w.pct;
      return z == null ? [] : C === "up" && z <= Qn ? [] : C === "down" && z >= -Qn ? [] : Jn.min != null && z < Jn.min ? [] : Jn.max != null && z > Jn.max ? [] : B && (B.level === 1 ? (w.industry1 || null) !== B.name : w.industry !== B.name) ? [] : [z === w.pct ? w : { ...w, pct: z }];
    }),
    [Kt, p, Kr, C, Jn, B]
  ), hn = M.useMemo(() => {
    const z = Dm(rt, h === "cap" ? (oe) => oe.cap && oe.cap > 0 ? oe.cap : 1 : (oe) => oe.amount > 0 ? oe.amount : 1), F = z.reduce((oe, kt) => oe + kt.value, 0);
    if (F <= 0 || S.width <= 0) return z;
    const N = 24 * 16 / (S.width * S.height);
    if (!z.some((oe) => oe.value / F < N)) return z;
    const H = /* @__PURE__ */ new Set(), V = [];
    let Ne = 0;
    for (const oe of z)
      if (!(oe.value / F >= N))
        for (const kt of oe.subs)
          for (const Gt of kt.stocks)
            H.has(Gt.symbol) || (H.add(Gt.symbol), V.push(Gt), Ne += Gt._v);
    const Ye = {
      name: "其他",
      subs: [{ name: "其他", full: "其他", stocks: V, value: Ne }],
      value: Ne,
      nest: !1
    };
    return [...z.filter((oe) => oe.value / F >= N), Ye];
  }, [rt, h, S]), ps = M.useMemo(() => hn.reduce((w, z) => w + z.subs.length, 0), [hn]), Cd = M.useMemo(
    () => [...new Set(Kt.map((w) => w.industry).filter((w) => !!w))].sort(
      (w, z) => w.localeCompare(z, "zh-CN")
    ),
    [Kt]
  ), _d = M.useMemo(() => {
    const w = [...jm];
    if (Q) {
      w.push({ key: "wl:__all__", label: "自选(全部)" });
      for (const z of Q.groups) w.push({ key: `wl:${z.id}`, label: `自选·${z.name}` });
    }
    return w;
  }, [Q]), hs = Si[s], Md = Gn[s] != null;
  M.useEffect(() => {
    ml(mn.current) || xi();
  }, [xi]), M.useEffect(() => {
    const w = window.setInterval(() => {
      !ml(mn.current) && wn() && Ha(e).then($);
    }, 3e4);
    return () => window.clearInterval(w);
  }, [e]), M.useEffect(() => {
    if (!y) {
      us(null);
      return;
    }
    let w = 0, z = 0, F = !1;
    const H = Pm(() => {
      z || (z = window.setTimeout(() => {
        z = 0, !(F || ml(mn.current)) && (!wn() && j.current || Zn());
      }, wn() ? 1200 : 3e5));
    }, (V) => {
      F || (us(V), !V && !w ? w = window.setInterval(() => {
        !ml(mn.current) && wn() && Zn();
      }, 15e3) : V && w && (window.clearInterval(w), w = 0));
    });
    return () => {
      F = !0, H.close(), z && window.clearTimeout(z), w && window.clearInterval(w);
    };
  }, [y, Zn]), M.useEffect(() => {
    if (Gn[s]) return;
    const w = Si[s];
    if (!w) return;
    let z = !1;
    return xm(e, w).then((F) => {
      z || cs((N) => ({ ...N, [s]: F }));
    }).catch(() => {
      z || cs((F) => ({ ...F, [s]: /* @__PURE__ */ new Map() }));
    }), () => {
      z = !0;
    };
  }, [e, s, Gn, Si]);
  const _i = M.useMemo(() => Kt.map((w) => w.symbol).join(","), [Kt]);
  M.useEffect(() => {
    var N;
    if (p === "today" || wi[`${p}:${o}`] || Kt.length === 0) return;
    const w = ((N = wl.find((H) => H.key === p)) == null ? void 0 : N.days) ?? 0;
    if (!w) return;
    const z = _i ? _i.split(",") : [];
    let F = !1;
    return Yt("加载历史行情 0%"), zm(e, z, w, (H, V) => {
      F || Yt(`加载历史行情 ${Math.round(H / Math.max(1, V) * 100)}%`);
    }, () => F).then(({ map: H, failedChunks: V, observedBars: Ne }) => {
      if (!(F || V < 0)) {
        if (H.size === 0 && V > 0) {
          Yt("历史行情拉取失败, 将在下轮重试");
          return;
        }
        V > 0 ? Yt(`部分历史数据缺失 (${V} 批失败)`) : w > 90 && Ne > 0 && Ne < 200 ? Yt(`「一年」按近 ${Ne} 交易日计算(接口上限)`) : Yt("");
      }
    }), () => {
      F = !0;
    };
  }, [e, p, wi, o, _i]);
  const mn = M.useRef(null), ms = M.useRef(null), gs = M.useRef(null), Mi = M.useRef(null), [lt, gn] = M.useState({ x: 0, y: 0, scale: 1 }), [Td, Ti] = M.useState(!1), [yn, ys] = M.useState(null), [Ri, vs] = M.useState(null), [ws, Ss] = M.useState({ cx: 0, cy: 0 }), [xs, ks] = M.useState(null), [Xr, Gr] = M.useState(null), Zr = M.useRef({ stockRects: [], boardRects: [], subRects: [] }), Xt = M.useRef({ left: 0, top: 0 }), Es = M.useRef(""), zi = M.useMemo(() => Um(hn, S.width, S.height, f), [hn, S, f]);
  Zr.current = zi;
  const [Cs, Rd] = M.useState(1), [zd, Pd] = M.useState(!1);
  M.useEffect(() => {
    var H;
    const w = mn.current, z = ms.current;
    if (!w || !z) return;
    const F = () => {
      z.style.zoom = "1", z.style.flexWrap = "nowrap";
      const V = getComputedStyle(z), Ne = parseFloat(V.paddingLeft) + parseFloat(V.paddingRight), Ye = z.scrollWidth, oe = Math.max(50, w.clientWidth - Ne);
      let kt = 1;
      Ye > oe + 1 && Ye > 0 && (kt = Math.max(0.7, (oe - 4) / Ye));
      const Gt = Ye * kt > oe + 1;
      z.style.zoom = String(kt), z.style.flexWrap = Gt ? "wrap" : "nowrap", Rd(kt), Pd(Gt);
    };
    F();
    const N = new ResizeObserver(() => F());
    return N.observe(w), (H = document.fonts) == null || H.ready.then(() => F()).catch(() => {
    }), () => N.disconnect();
  }, []), M.useEffect(() => {
    const w = gs.current;
    if (!w) return;
    const z = new ResizeObserver((F) => {
      for (const H of F) {
        const V = H.contentRect;
        T({ width: Math.floor(V.width), height: Math.floor(V.height) });
      }
      const N = w.getBoundingClientRect();
      Xt.current = { left: N.left, top: N.top };
    });
    return z.observe(w), () => z.disconnect();
  }, []), M.useEffect(() => {
    gn((w) => yl(S.width, S.height, w.scale, w.x, w.y));
  }, [S]), M.useEffect(() => {
    gn({ x: 0, y: 0, scale: 1 });
  }, [B, o, s]);
  const Pi = $m(k), it = _ === "red_up";
  M.useEffect(() => {
    const w = Mi.current;
    if (!w || S.width <= 0 || S.height <= 0) return;
    const z = window.requestAnimationFrame(() => {
      const F = w.getContext("2d");
      if (!F) return;
      const N = Math.max(1, Math.min(window.devicePixelRatio || 1, 2)), H = `${Math.floor(S.width * N)}x${Math.floor(S.height * N)}`;
      Es.current !== H && (w.width = Math.floor(S.width * N), w.height = Math.floor(S.height * N), w.style.width = `${S.width}px`, w.style.height = `${S.height}px`, Es.current = H);
      try {
        Km(F, {
          layout: zi,
          view: lt,
          cssWidth: S.width,
          cssHeight: S.height,
          theme: Pi,
          redUp: it,
          borders: f,
          hoverStock: yn,
          hoverHeader: Ri,
          selectedSymbol: xs
        });
      } catch {
      }
    });
    return () => window.cancelAnimationFrame(z);
  }, [zi, lt, S, Pi, it, f, yn, Ri, xs]);
  const _s = M.useCallback(
    (w, z) => ({
      x: (w - Xt.current.left - lt.x) / lt.scale,
      y: (z - Xt.current.top - lt.y) / lt.scale
    }),
    [lt]
  ), Jr = M.useCallback(
    (w, z) => {
      const F = _s(w, z);
      for (const N of Zr.current.stockRects)
        if (F.x >= N.x && F.x <= N.x + N.width && F.y >= N.y && F.y <= N.y + N.height)
          return { stock: N, header: null, board: N.boardName, sub: N.subName };
      for (const N of Zr.current.subRects)
        if (N.titleHeight > 0 && F.x >= N.x && F.x <= N.x + N.width && F.y >= N.y && F.y <= N.y + N.titleHeight)
          return { stock: null, header: { level: 2, name: N.full }, board: N.boardName, sub: N.full };
      for (const N of Zr.current.boardRects)
        if (N.titleHeight > 0 && F.x >= N.x && F.x <= N.x + N.width && F.y >= N.y && F.y <= N.y + N.titleHeight)
          return { stock: null, header: { level: 1, name: N.name }, board: N.name, sub: null };
      return { stock: null, header: null, board: null, sub: null };
    },
    [_s]
  ), qn = M.useRef(null), Ni = M.useRef(null), we = M.useRef(0);
  M.useEffect(() => () => {
    we.current && window.clearTimeout(we.current);
  }, []);
  const Nd = M.useCallback(
    (w) => {
      var z, F;
      w.button === 0 && (qn.current = { sx: w.clientX, sy: w.clientY, vx: lt.x, vy: lt.y, moved: !1 }, Ti(!0), (F = (z = w.target).setPointerCapture) == null || F.call(z, w.pointerId));
    },
    [lt]
  ), jd = M.useCallback(
    (w) => {
      const z = qn.current;
      if (z) {
        const N = w.clientX - z.sx, H = w.clientY - z.sy;
        Math.abs(N) + Math.abs(H) > 3 && (z.moved = !0), gn((V) => yl(S.width, S.height, V.scale, z.vx + N, z.vy + H));
        return;
      }
      const F = Jr(w.clientX, w.clientY);
      ys((N) => {
        var H;
        return (N == null ? void 0 : N.stock.symbol) === ((H = F.stock) == null ? void 0 : H.stock.symbol) ? N : F.stock;
      }), vs(
        (N) => N && F.header && N.level === F.header.level && N.name === F.header.name ? N : F.header
      ), Ss({ cx: w.clientX - Xt.current.left, cy: w.clientY - Xt.current.top });
    },
    [Jr, S]
  ), Ld = M.useCallback(
    (w) => {
      const z = qn.current;
      if (qn.current = null, Ti(!1), z && z.moved) return;
      const F = Jr(w.clientX, w.clientY);
      if (F.header)
        we.current && (window.clearTimeout(we.current), we.current = 0), A(
          (N) => N && N.level === F.header.level && N.name === F.header.name ? null : F.header
        );
      else if (F.stock) {
        const N = F.stock.stock.symbol, H = Date.now(), V = Ni.current;
        if (V && V.symbol === N && H - V.t < 350) {
          Ni.current = null, we.current && (window.clearTimeout(we.current), we.current = 0), window.open(r0(N), "_blank", "noopener");
          return;
        }
        Ni.current = { symbol: N, t: H }, ks(N), we.current && window.clearTimeout(we.current), we.current = window.setTimeout(() => {
          we.current = 0, Gr(rt.findIndex((Ne) => Ne.symbol === N));
        }, 330);
      } else F.board || (we.current && (window.clearTimeout(we.current), we.current = 0), ks(null));
    },
    [Jr, rt]
  ), Id = M.useCallback(() => {
    qn.current = null, Ti(!1);
  }, []), Fd = M.useCallback(() => {
    ys(null), vs(null), Ss({ cx: 0, cy: 0 });
  }, []);
  M.useEffect(() => {
    const w = Mi.current;
    if (!w) return;
    const z = (F) => {
      F.preventDefault();
      const N = F.clientX - Xt.current.left, H = F.clientY - Xt.current.top;
      gn((V) => {
        const Ne = Math.exp(-F.deltaY * 15e-4), Ye = Math.max(Ka, Math.min(Xa, V.scale * Ne));
        return Ye === V.scale ? V : yl(
          S.width,
          S.height,
          Ye,
          N - (N - V.x) * Ye / V.scale,
          H - (H - V.y) * Ye / V.scale
        );
      });
    };
    return w.addEventListener("wheel", z, { passive: !1 }), () => w.removeEventListener("wheel", z);
  }, [S]);
  const Dd = M.useCallback(() => gn({ x: 0, y: 0, scale: 1 }), []), Ms = M.useCallback((w) => {
    gn((z) => {
      const F = Math.max(Ka, Math.min(Xa, z.scale * w));
      if (F === z.scale) return z;
      const N = S.width / 2, H = S.height / 2;
      return yl(S.width, S.height, F, N - (N - z.x) * F / z.scale, H - (H - z.y) * F / z.scale);
    });
  }, [S]), Od = Td ? "grabbing" : yn || Ri ? "pointer" : "grab", Ce = (yn == null ? void 0 : yn.stock) || null, $d = Hm(Pi, it);
  return /* @__PURE__ */ E.jsxs("div", { ref: mn, style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", background: i ? "#10141b" : "#050505", color: "#e2e8f0", fontSize: 13, overflow: "hidden", filter: i ? void 0 : mm }, children: [
    /* @__PURE__ */ E.jsxs("div", { ref: ms, style: { display: "flex", flexWrap: zd ? "wrap" : "nowrap", alignItems: "center", gap: 6, padding: "8px 10px", borderBottom: "1px solid rgba(148,163,184,0.18)", background: "#141821", zoom: Cs, whiteSpace: "nowrap" }, children: [
      /* @__PURE__ */ E.jsx(Sl, { value: o, onChange: (w) => {
        u(w), A(null);
      }, options: _d, title: "市场范围" }),
      /* @__PURE__ */ E.jsx(
        sr,
        {
          value: s,
          onChange: (w) => {
            w !== s && (a(w), A(null));
          },
          options: [{ key: "industry", label: "按行业" }, { key: "concept", label: "按概念" }]
        }
      ),
      /* @__PURE__ */ E.jsx(
        Sl,
        {
          value: (B == null ? void 0 : B.level) === 2 ? B.name : "",
          onChange: (w) => A(w ? { level: 2, name: w } : null),
          options: [{ key: "", label: B ? "返回全部板块" : "聚焦板块…" }, ...Cd.map((w) => ({ key: w, label: w }))],
          title: "板块下钻 (二级)"
        }
      ),
      /* @__PURE__ */ E.jsx(
        sr,
        {
          value: p,
          onChange: (w) => {
            w !== p && (g(w), Yt(""));
          },
          options: wl.map((w) => ({ key: w.key, label: w.label }))
        }
      ),
      /* @__PURE__ */ E.jsx(sr, { value: h, onChange: (w) => x(w), options: [{ key: "cap", label: "按市值" }, { key: "amount", label: "按成交" }] }),
      /* @__PURE__ */ E.jsx(sr, { value: C, onChange: (w) => L(w), options: [{ key: "all", label: "全部" }, { key: "up", label: "上涨" }, { key: "down", label: "下跌" }] }),
      /* @__PURE__ */ E.jsx(Sl, { value: String(P), onChange: (w) => O(Number(w)), options: Ya.map((w, z) => ({ key: String(z), label: `涨跌 ${w.label}` })), title: "涨跌幅区间" }),
      /* @__PURE__ */ E.jsx(sr, { value: _, onChange: (w) => v(w), options: [{ key: "red_up", label: "红涨绿跌" }, { key: "green_up", label: "绿涨红跌" }] }),
      /* @__PURE__ */ E.jsx(Sl, { value: k, onChange: d, options: ou.map((w) => ({ key: w.id, label: `配色·${w.name}` })), title: "配色主题" }),
      /* @__PURE__ */ E.jsx(Ga, { checked: f, onChange: c, label: "边框" }),
      /* @__PURE__ */ E.jsx(Ga, { checked: y, onChange: m, label: "实时刷新" }),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => void Ed(),
          disabled: ki !== "刷新",
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer", opacity: ki !== "刷新" ? 0.6 : 1 },
          title: "立即刷新快照",
          children: ki
        }
      ),
      /* @__PURE__ */ E.jsx(
        "button",
        {
          onClick: () => {
            const w = hm(t);
            n(w), dm("heatmap.theme", w);
          },
          style: { height: 26, padding: "0 10px", borderRadius: 6, border: "1px solid rgba(148,163,184,0.3)", background: "rgba(148,163,184,0.08)", color: "#e2e8f0", fontSize: 12, cursor: "pointer" },
          title: "主题: 跟随TSP面板 → 夜间 → 白天 循环 (独立于面板, 不影响面板)",
          children: t === "host" ? "🖥 跟随面板" : i ? "🌙 夜间" : "☀️ 白天"
        }
      ),
      /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "#e2e8f0" }, children: [
        ss && /* @__PURE__ */ E.jsx("span", { style: { color: "#f6d36d" }, children: ss }),
        !hs && /* @__PURE__ */ E.jsxs("span", { style: { color: "#f6d36d" }, children: [
          "未找到",
          ao[s],
          "数据(平铺展示)"
        ] }),
        hs && !Md && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          ao[s],
          "加载中…"
        ] }),
        /* @__PURE__ */ E.jsx("span", { style: { fontSize: 10, lineHeight: 1.35 }, children: fe ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
          "数据日 ",
          fe,
          /* @__PURE__ */ E.jsx("br", {}),
          "更新 ",
          Qt ? Wm(Qt) : "--",
          " · ",
          /* @__PURE__ */ E.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 4 }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { width: 7, height: 7, borderRadius: 999, background: wn() ? os === !1 ? "#f59e0b" : "#22c55e" : "#8b93a3", display: "inline-block" } }),
            wn() ? os === !1 ? "轮询" : "实时中" : "已收盘"
          ] })
        ] }) : "" })
      ] })
    ] }),
    (I == null ? void 0 : I.breadth) && /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, padding: "6px 12px", borderBottom: "1px solid rgba(148,163,184,0.14)", background: "#12161e", fontSize: 12, zoom: Cs }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "上涨 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Zt(1, it) }, children: I.breadth.up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 平 ",
          I.breadth.flat,
          " / "
        ] }),
        "下跌 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Zt(-1, it) }, children: I.breadth.down })
      ] }),
      I.amount && /* @__PURE__ */ E.jsxs("span", { children: [
        "成交额 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: "#e2e8f0" }, children: Qa(I.amount.total) })
      ] }),
      I.limit && /* @__PURE__ */ E.jsxs("span", { children: [
        "涨停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Zt(1, it) }, children: I.limit.limit_up }),
        /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " / 炸板 ",
          I.limit.broken,
          " / "
        ] }),
        "跌停 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Zt(-1, it) }, children: I.limit.limit_down }),
        I.limit.max_boards > 0 && /* @__PURE__ */ E.jsxs("span", { style: { color: "rgba(148,163,184,0.7)" }, children: [
          " · 最高",
          I.limit.max_boards,
          "板"
        ] })
      ] }),
      I.emotion && /* @__PURE__ */ E.jsxs("span", { children: [
        "情绪 ",
        /* @__PURE__ */ E.jsx("b", { style: { color: Zt(I.emotion.score - 50, it) }, children: I.emotion.score }),
        " ",
        /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.8)" }, children: I.emotion.label })
      ] }),
      I.indices && I.indices.length > 0 && /* @__PURE__ */ E.jsx("span", { style: { display: "flex", gap: 10, flexWrap: "wrap" }, children: I.indices.map((w) => {
        const z = typeof w.change_pct == "number" ? w.change_pct : null;
        return /* @__PURE__ */ E.jsxs("span", { children: [
          w.name || w.symbol,
          " ",
          /* @__PURE__ */ E.jsx("b", { style: { color: Zt(z, it) }, children: z == null ? "—" : Ar(z) })
        ] }, w.symbol);
      }) })
    ] }),
    tt && /* @__PURE__ */ E.jsxs("div", { style: { margin: "10px 12px 0", padding: "10px 12px", borderRadius: 8, border: "1px solid rgba(239,68,68,0.35)", background: "rgba(239,68,68,0.08)", color: "#fca5a5", display: "flex", gap: 10, alignItems: "center" }, children: [
      /* @__PURE__ */ E.jsxs("span", { children: [
        "快照加载失败: ",
        tt
      ] }),
      /* @__PURE__ */ E.jsx("button", { onClick: () => void xi(), style: o0, children: "重试" })
    ] }),
    et && U.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.8)" }, children: "加载全市场快照…" }),
    !et && U.length === 0 && !tt && /* @__PURE__ */ E.jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 8, alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.85)", padding: 20, textAlign: "center" }, children: [
      /* @__PURE__ */ E.jsx("div", { children: "暂无市场快照数据" }),
      /* @__PURE__ */ E.jsx("div", { style: { fontSize: 12, opacity: 0.75 }, children: "请先在面板「数据」页完成一次日线同步; 或在「设置 → 数据源」启用行情源后重试。" })
    ] }),
    /* @__PURE__ */ E.jsxs(
      "div",
      {
        ref: gs,
        style: { position: "relative", flex: 1, minHeight: 200, overflow: "hidden", paddingBottom: 26 },
        onPointerLeave: Fd,
        children: [
          /* @__PURE__ */ E.jsx(
            "canvas",
            {
              ref: Mi,
              style: { display: "block", width: "100%", height: "100%", cursor: Od, touchAction: "none" },
              onPointerDown: Nd,
              onPointerMove: jd,
              onPointerUp: Ld,
              onPointerCancel: Id
            }
          ),
          Ce && /* @__PURE__ */ E.jsxs(
            "div",
            {
              style: {
                position: "absolute",
                left: Math.min(ws.cx + 14, Math.max(0, S.width - 230)),
                top: Math.min(ws.cy + 14, Math.max(0, S.height - 160)),
                pointerEvents: "none",
                zIndex: 20,
                minWidth: 190,
                padding: "9px 11px",
                borderRadius: 10,
                border: "1px solid rgba(148,163,184,0.35)",
                background: "rgba(10,14,20,0.92)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
                fontSize: 12,
                lineHeight: 1.7
              },
              children: [
                /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }, children: [
                  /* @__PURE__ */ E.jsx("b", { style: { fontSize: 13 }, children: Ce.name }),
                  /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", color: "rgba(148,163,184,0.9)" }, children: Ce.symbol })
                ] }),
                /* @__PURE__ */ E.jsxs("div", { style: { color: "rgba(148,163,184,0.8)", fontSize: 11 }, children: [
                  Ce.industry ? `${Ce.industry}` : "未分组",
                  Ce.limitUps > 0 ? ` · ${Ce.limitUps}连板` : ""
                ] }),
                /* @__PURE__ */ E.jsx(ur, { label: "现价", value: fd(Ce.price) }),
                /* @__PURE__ */ E.jsx(ur, { label: wl.find((w) => w.key === p).label, value: Ar(Ce.pct), color: Zt(Ce.pct, it) }),
                /* @__PURE__ */ E.jsx(ur, { label: "成交额", value: Qa(Ce.amount) }),
                /* @__PURE__ */ E.jsx(ur, { label: "换手", value: Ce.turnover != null ? `${Ce.turnover.toFixed(2)}%` : "—" }),
                /* @__PURE__ */ E.jsx(ur, { label: "流通市值", value: uu(Ce.cap) }),
                /* @__PURE__ */ E.jsx("div", { style: { marginTop: 3, color: "rgba(148,163,184,0.55)", fontSize: 10.5 }, children: "双击打开雪球 · 单击选中" })
              ]
            }
          ),
          /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", right: 12, bottom: 40, display: "flex", flexDirection: "column", gap: 6, zIndex: 10 }, children: [
            /* @__PURE__ */ E.jsx(co, { label: "＋", title: "放大", onClick: () => Ms(1.3) }),
            /* @__PURE__ */ E.jsx(co, { label: "－", title: "缩小", onClick: () => Ms(1 / 1.3) }),
            /* @__PURE__ */ E.jsx(co, { label: "⌂", title: "重置视图", onClick: Dd })
          ] }),
          B && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", left: 12, top: 10, zIndex: 10, display: "flex", gap: 8, alignItems: "center" }, children: /* @__PURE__ */ E.jsxs(
            "button",
            {
              onClick: () => A(null),
              style: { height: 26, padding: "0 12px", borderRadius: 999, border: "1px solid rgba(246,211,109,0.5)", background: "rgba(246,211,109,0.12)", color: "#f6d36d", fontSize: 12, cursor: "pointer" },
              children: [
                "◀ ",
                B.name,
                " · 点击返回全部"
              ]
            }
          ) }),
          !et && U.length > 0 && rt.length === 0 && /* @__PURE__ */ E.jsx("div", { style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(148,163,184,0.75)", fontSize: 13, pointerEvents: "none" }, children: "当前筛选条件下无个股" }),
          /* @__PURE__ */ E.jsxs("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10, display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", fontSize: 10.5, color: "rgba(148,163,184,0.85)" }, children: [
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "-4%" }),
            /* @__PURE__ */ E.jsx("span", { style: { flex: 1, height: 8, borderRadius: 4, background: $d, opacity: 0.9 } }),
            /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace" }, children: "+4%" }),
            /* @__PURE__ */ E.jsxs("span", { style: { marginLeft: 10 }, children: [
              ao[s],
              " · 面积 = ",
              h === "cap" ? "流通市值" : "成交额",
              " · 板块标题: 加权涨幅 + ",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#fca5a5" }, children: "涨" }),
              "/",
              /* @__PURE__ */ E.jsx("span", { style: { color: "#86efac" }, children: "跌" }),
              "家数 · ",
              rt.length,
              " 只 · ",
              hn.length,
              " 板",
              ps > hn.length ? ` / ${ps} 子板块` : ""
            ] })
          ] })
        ]
      }
    ),
    Xr != null && rt[Xr] && /* @__PURE__ */ E.jsx(
      bm,
      {
        api: e,
        stock: rt[Xr],
        index: Xr,
        total: rt.length,
        onPrev: () => Gr((w) => Math.max(0, (w ?? 0) - 1)),
        onNext: () => Gr((w) => Math.min(rt.length - 1, (w ?? 0) + 1)),
        onClose: () => Gr(null)
      }
    )
  ] });
}
function ur({ label: e, value: t, color: n }) {
  return /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", justifyContent: "space-between", gap: 16 }, children: [
    /* @__PURE__ */ E.jsx("span", { style: { color: "rgba(148,163,184,0.85)" }, children: e }),
    /* @__PURE__ */ E.jsx("span", { style: { fontFamily: "ui-monospace, monospace", color: n || "#e2e8f0" }, children: t })
  ] });
}
const i0 = {
  height: 26,
  padding: "0 6px",
  borderRadius: 6,
  border: "1px solid rgba(148,163,184,0.3)",
  background: "#1a2029",
  color: "#e2e8f0",
  fontSize: 12,
  maxWidth: 180
};
function Sl({ value: e, onChange: t, options: n, title: r }) {
  return /* @__PURE__ */ E.jsx("select", { value: e, onChange: (l) => t(l.target.value), style: i0, title: r, children: n.map((l) => /* @__PURE__ */ E.jsx("option", { value: l.key, children: l.label }, l.key)) });
}
function sr({ value: e, onChange: t, options: n }) {
  return /* @__PURE__ */ E.jsx("span", { style: { display: "inline-flex", alignItems: "center", gap: 2, padding: 2, borderRadius: 7, border: "1px solid rgba(148,163,184,0.35)", background: "rgba(10,14,20,0.6)" }, children: n.map((r) => {
    const l = e === r.key;
    return /* @__PURE__ */ E.jsx(
      "button",
      {
        onClick: () => t(r.key),
        style: {
          height: 24,
          padding: "0 10px",
          border: "none",
          borderRadius: 5,
          fontSize: 12,
          cursor: "pointer",
          // 选中: 强调色胶囊 + 加粗白字 + 辉光; 未选中: 暗底灰字, 对比明显
          background: l ? "var(--accent, #3b82f6)" : "rgba(148,163,184,0.08)",
          color: l ? "#ffffff" : "rgba(203,213,225,0.72)",
          fontWeight: l ? 700 : 500,
          boxShadow: l ? "0 0 10px rgba(59,130,246,0.45), inset 0 0 0 1px rgba(255,255,255,0.32)" : "none"
        },
        children: r.label
      },
      r.key
    );
  }) });
}
function Ga({ checked: e, onChange: t, label: n }) {
  return /* @__PURE__ */ E.jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, cursor: "pointer", color: "rgba(226,232,240,0.85)", userSelect: "none" }, children: [
    /* @__PURE__ */ E.jsx("input", { type: "checkbox", checked: e, onChange: (r) => t(r.target.checked), style: { accentColor: "var(--accent, #3b82f6)" } }),
    n
  ] });
}
function co({ label: e, title: t, onClick: n }) {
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
const o0 = {
  height: 24,
  padding: "0 12px",
  borderRadius: 6,
  border: "1px solid rgba(252,165,165,0.5)",
  background: "transparent",
  color: "#fca5a5",
  fontSize: 12,
  cursor: "pointer"
};
function u0(e, t) {
  e.style.position = "relative";
  const n = Gm(e), r = (t == null ? void 0 : t.api) ?? (io == null ? void 0 : io.api), l = ad(e);
  return l.render(/* @__PURE__ */ E.jsx(l0, { api: r })), () => {
    n(), l.unmount();
  };
}
const a0 = {
  id: "tickflow.heatmap",
  apiVersion: 1,
  routes: [
    {
      id: "heatmap",
      path: "/heatmap",
      mount: u0
    }
  ],
  navigation: [
    { id: "heatmap", routeId: "heatmap", label: "热力图", icon: "Activity" }
  ]
};
export {
  a0 as default
};
