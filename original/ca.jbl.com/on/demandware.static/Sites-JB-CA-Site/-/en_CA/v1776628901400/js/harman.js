(!(function () {
  "use strict";
  function t(t, e) {
    (e
      ? ((d[0] =
          d[16] =
          d[1] =
          d[2] =
          d[3] =
          d[4] =
          d[5] =
          d[6] =
          d[7] =
          d[8] =
          d[9] =
          d[10] =
          d[11] =
          d[12] =
          d[13] =
          d[14] =
          d[15] =
            0),
        (this.blocks = d))
      : (this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
      t
        ? ((this.h0 = 3238371032),
          (this.h1 = 914150663),
          (this.h2 = 812702999),
          (this.h3 = 4144912697),
          (this.h4 = 4290775857),
          (this.h5 = 1750603025),
          (this.h6 = 1694076839),
          (this.h7 = 3204075428))
        : ((this.h0 = 1779033703),
          (this.h1 = 3144134277),
          (this.h2 = 1013904242),
          (this.h3 = 2773480762),
          (this.h4 = 1359893119),
          (this.h5 = 2600822924),
          (this.h6 = 528734635),
          (this.h7 = 1541459225)),
      (this.block = this.start = this.bytes = this.hBytes = 0),
      (this.finalized = this.hashed = !1),
      (this.first = !0),
      (this.is224 = t));
  }
  function i(e, i, o) {
    var n,
      s = typeof e;
    if ("string" === s) {
      var a,
        r = [],
        l = e.length,
        d = 0;
      for (n = 0; n < l; ++n)
        (a = e.charCodeAt(n)) < 128
          ? (r[d++] = a)
          : a < 2048
            ? ((r[d++] = 192 | (a >> 6)), (r[d++] = 128 | (63 & a)))
            : a < 55296 || a >= 57344
              ? ((r[d++] = 224 | (a >> 12)),
                (r[d++] = 128 | ((a >> 6) & 63)),
                (r[d++] = 128 | (63 & a)))
              : ((a =
                  65536 + (((1023 & a) << 10) | (1023 & e.charCodeAt(++n)))),
                (r[d++] = 240 | (a >> 18)),
                (r[d++] = 128 | ((a >> 12) & 63)),
                (r[d++] = 128 | ((a >> 6) & 63)),
                (r[d++] = 128 | (63 & a)));
      e = r;
    } else {
      if ("object" !== s) throw new Error(h);
      if (null === e) throw new Error(h);
      if (f && e.constructor === ArrayBuffer) e = new Uint8Array(e);
      else if (!(Array.isArray(e) || (f && ArrayBuffer.isView(e))))
        throw new Error(h);
    }
    e.length > 64 && (e = new t(i, !0).update(e).array());
    var c = [],
      u = [];
    for (n = 0; n < 64; ++n) {
      var p = e[n] || 0;
      ((c[n] = 92 ^ p), (u[n] = 54 ^ p));
    }
    (t.call(this, i, o),
      this.update(u),
      (this.oKeyPad = c),
      (this.inner = !0),
      (this.sharedMemory = o));
  }
  var h = "input is invalid type",
    r = "object" == typeof window,
    s = r ? window : {};
  s.JS_SHA256_NO_WINDOW && (r = !1);
  var e = !r && "object" == typeof self,
    n =
      !s.JS_SHA256_NO_NODE_JS &&
      "object" == typeof process &&
      process.versions &&
      process.versions.node;
  n ? (s = global) : e && (s = self);
  var o =
      !s.JS_SHA256_NO_COMMON_JS && "object" == typeof module && module.exports,
    a = "function" == typeof define && define.amd,
    f = !s.JS_SHA256_NO_ARRAY_BUFFER && "undefined" != typeof ArrayBuffer,
    u = "0123456789abcdef".split(""),
    c = [-2147483648, 8388608, 32768, 128],
    y = [24, 16, 8, 0],
    p = [
      1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993,
      2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987,
      1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774,
      264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
      2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711,
      113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291,
      1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411,
      3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
      430227734, 506948616, 659060556, 883997877, 958139571, 1322822218,
      1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424,
      2428436474, 2756734187, 3204031479, 3329325298,
    ],
    l = ["hex", "array", "digest", "arrayBuffer"],
    d = [];
  ((!s.JS_SHA256_NO_NODE_JS && Array.isArray) ||
    (Array.isArray = function (t) {
      return "[object Array]" === Object.prototype.toString.call(t);
    }),
    !f ||
      (!s.JS_SHA256_NO_ARRAY_BUFFER_IS_VIEW && ArrayBuffer.isView) ||
      (ArrayBuffer.isView = function (t) {
        return (
          "object" == typeof t &&
          t.buffer &&
          t.buffer.constructor === ArrayBuffer
        );
      }));
  var A = function (e, i) {
      return function (o) {
        return new t(i, !0).update(o)[e]();
      };
    },
    w = function (e) {
      var i = A("hex", e);
      (n && (i = b(i, e)),
        (i.create = function () {
          return new t(e);
        }),
        (i.update = function (t) {
          return i.create().update(t);
        }));
      for (var o = 0; o < l.length; ++o) {
        var s = l[o];
        i[s] = A(s, e);
      }
      return i;
    },
    b = function (t, i) {
      var r = eval("require('crypto')"),
        s = eval("require('buffer').Buffer"),
        e = i ? "sha224" : "sha256",
        n = function (i) {
          if ("string" == typeof i)
            return r.createHash(e).update(i, "utf8").digest("hex");
          if (null === i || void 0 === i) throw new Error(h);
          return (
            i.constructor === ArrayBuffer && (i = new Uint8Array(i)),
            Array.isArray(i) || ArrayBuffer.isView(i) || i.constructor === s
              ? r.createHash(e).update(new s(i)).digest("hex")
              : t(i)
          );
        };
      return n;
    },
    v = function (t, e) {
      return function (o, n) {
        return new i(o, e, !0).update(n)[t]();
      };
    },
    _ = function (t) {
      var e = v("hex", t);
      ((e.create = function (e) {
        return new i(e, t);
      }),
        (e.update = function (t, i) {
          return e.create(t).update(i);
        }));
      for (var o = 0; o < l.length; ++o) {
        var n = l[o];
        e[n] = v(n, t);
      }
      return e;
    };
  ((t.prototype.update = function (t) {
    if (!this.finalized) {
      var e,
        i = typeof t;
      if ("string" !== i) {
        if ("object" !== i) throw new Error(h);
        if (null === t) throw new Error(h);
        if (f && t.constructor === ArrayBuffer) t = new Uint8Array(t);
        else if (!(Array.isArray(t) || (f && ArrayBuffer.isView(t))))
          throw new Error(h);
        e = !0;
      }
      for (var o, n, s = 0, a = t.length, r = this.blocks; s < a; ) {
        if (
          (this.hashed &&
            ((this.hashed = !1),
            (r[0] = this.block),
            (r[16] =
              r[1] =
              r[2] =
              r[3] =
              r[4] =
              r[5] =
              r[6] =
              r[7] =
              r[8] =
              r[9] =
              r[10] =
              r[11] =
              r[12] =
              r[13] =
              r[14] =
              r[15] =
                0)),
          e)
        )
          for (n = this.start; s < a && n < 64; ++s)
            r[n >> 2] |= t[s] << y[3 & n++];
        else
          for (n = this.start; s < a && n < 64; ++s)
            (o = t.charCodeAt(s)) < 128
              ? (r[n >> 2] |= o << y[3 & n++])
              : o < 2048
                ? ((r[n >> 2] |= (192 | (o >> 6)) << y[3 & n++]),
                  (r[n >> 2] |= (128 | (63 & o)) << y[3 & n++]))
                : o < 55296 || o >= 57344
                  ? ((r[n >> 2] |= (224 | (o >> 12)) << y[3 & n++]),
                    (r[n >> 2] |= (128 | ((o >> 6) & 63)) << y[3 & n++]),
                    (r[n >> 2] |= (128 | (63 & o)) << y[3 & n++]))
                  : ((o =
                      65536 +
                      (((1023 & o) << 10) | (1023 & t.charCodeAt(++s)))),
                    (r[n >> 2] |= (240 | (o >> 18)) << y[3 & n++]),
                    (r[n >> 2] |= (128 | ((o >> 12) & 63)) << y[3 & n++]),
                    (r[n >> 2] |= (128 | ((o >> 6) & 63)) << y[3 & n++]),
                    (r[n >> 2] |= (128 | (63 & o)) << y[3 & n++]));
        ((this.lastByteIndex = n),
          (this.bytes += n - this.start),
          n >= 64
            ? ((this.block = r[16]),
              (this.start = n - 64),
              this.hash(),
              (this.hashed = !0))
            : (this.start = n));
      }
      return (
        this.bytes > 4294967295 &&
          ((this.hBytes += (this.bytes / 4294967296) << 0),
          (this.bytes = this.bytes % 4294967296)),
        this
      );
    }
  }),
    (t.prototype.finalize = function () {
      if (!this.finalized) {
        this.finalized = !0;
        var t = this.blocks,
          e = this.lastByteIndex;
        ((t[16] = this.block),
          (t[e >> 2] |= c[3 & e]),
          (this.block = t[16]),
          e >= 56 &&
            (this.hashed || this.hash(),
            (t[0] = this.block),
            (t[16] =
              t[1] =
              t[2] =
              t[3] =
              t[4] =
              t[5] =
              t[6] =
              t[7] =
              t[8] =
              t[9] =
              t[10] =
              t[11] =
              t[12] =
              t[13] =
              t[14] =
              t[15] =
                0)),
          (t[14] = (this.hBytes << 3) | (this.bytes >>> 29)),
          (t[15] = this.bytes << 3),
          this.hash());
      }
    }),
    (t.prototype.hash = function () {
      var t,
        e,
        i,
        o,
        n,
        s,
        a,
        r,
        l,
        d = this.h0,
        c = this.h1,
        u = this.h2,
        h = this.h3,
        f = this.h4,
        g = this.h5,
        m = this.h6,
        v = this.h7,
        y = this.blocks;
      for (t = 16; t < 64; ++t)
        ((e =
          (((n = y[t - 15]) >>> 7) | (n << 25)) ^
          ((n >>> 18) | (n << 14)) ^
          (n >>> 3)),
          (i =
            (((n = y[t - 2]) >>> 17) | (n << 15)) ^
            ((n >>> 19) | (n << 13)) ^
            (n >>> 10)),
          (y[t] = (y[t - 16] + e + y[t - 7] + i) << 0));
      for (l = c & u, t = 0; t < 64; t += 4)
        (this.first
          ? (this.is224
              ? ((s = 300032),
                (v = ((n = y[0] - 1413257819) - 150054599) << 0),
                (h = (n + 24177077) << 0))
              : ((s = 704751109),
                (v = ((n = y[0] - 210244248) - 1521486534) << 0),
                (h = (n + 143694565) << 0)),
            (this.first = !1))
          : ((e =
              ((d >>> 2) | (d << 30)) ^
              ((d >>> 13) | (d << 19)) ^
              ((d >>> 22) | (d << 10))),
            (o = (s = d & c) ^ (d & u) ^ l),
            (v =
              (h +
                (n =
                  v +
                  (i =
                    ((f >>> 6) | (f << 26)) ^
                    ((f >>> 11) | (f << 21)) ^
                    ((f >>> 25) | (f << 7))) +
                  ((f & g) ^ (~f & m)) +
                  p[t] +
                  y[t])) <<
              0),
            (h = (n + (e + o)) << 0)),
          (e =
            ((h >>> 2) | (h << 30)) ^
            ((h >>> 13) | (h << 19)) ^
            ((h >>> 22) | (h << 10))),
          (o = (a = h & d) ^ (h & c) ^ s),
          (m =
            (u +
              (n =
                m +
                (i =
                  ((v >>> 6) | (v << 26)) ^
                  ((v >>> 11) | (v << 21)) ^
                  ((v >>> 25) | (v << 7))) +
                ((v & f) ^ (~v & g)) +
                p[t + 1] +
                y[t + 1])) <<
            0),
          (e =
            (((u = (n + (e + o)) << 0) >>> 2) | (u << 30)) ^
            ((u >>> 13) | (u << 19)) ^
            ((u >>> 22) | (u << 10))),
          (o = (r = u & h) ^ (u & d) ^ a),
          (g =
            (c +
              (n =
                g +
                (i =
                  ((m >>> 6) | (m << 26)) ^
                  ((m >>> 11) | (m << 21)) ^
                  ((m >>> 25) | (m << 7))) +
                ((m & v) ^ (~m & f)) +
                p[t + 2] +
                y[t + 2])) <<
            0),
          (e =
            (((c = (n + (e + o)) << 0) >>> 2) | (c << 30)) ^
            ((c >>> 13) | (c << 19)) ^
            ((c >>> 22) | (c << 10))),
          (o = (l = c & u) ^ (c & h) ^ r),
          (f =
            (d +
              (n =
                f +
                (i =
                  ((g >>> 6) | (g << 26)) ^
                  ((g >>> 11) | (g << 21)) ^
                  ((g >>> 25) | (g << 7))) +
                ((g & m) ^ (~g & v)) +
                p[t + 3] +
                y[t + 3])) <<
            0),
          (d = (n + (e + o)) << 0));
      ((this.h0 = (this.h0 + d) << 0),
        (this.h1 = (this.h1 + c) << 0),
        (this.h2 = (this.h2 + u) << 0),
        (this.h3 = (this.h3 + h) << 0),
        (this.h4 = (this.h4 + f) << 0),
        (this.h5 = (this.h5 + g) << 0),
        (this.h6 = (this.h6 + m) << 0),
        (this.h7 = (this.h7 + v) << 0));
    }),
    (t.prototype.hex = function () {
      this.finalize();
      var t = this.h0,
        e = this.h1,
        i = this.h2,
        o = this.h3,
        n = this.h4,
        s = this.h5,
        a = this.h6,
        r = this.h7,
        l =
          u[(t >> 28) & 15] +
          u[(t >> 24) & 15] +
          u[(t >> 20) & 15] +
          u[(t >> 16) & 15] +
          u[(t >> 12) & 15] +
          u[(t >> 8) & 15] +
          u[(t >> 4) & 15] +
          u[15 & t] +
          u[(e >> 28) & 15] +
          u[(e >> 24) & 15] +
          u[(e >> 20) & 15] +
          u[(e >> 16) & 15] +
          u[(e >> 12) & 15] +
          u[(e >> 8) & 15] +
          u[(e >> 4) & 15] +
          u[15 & e] +
          u[(i >> 28) & 15] +
          u[(i >> 24) & 15] +
          u[(i >> 20) & 15] +
          u[(i >> 16) & 15] +
          u[(i >> 12) & 15] +
          u[(i >> 8) & 15] +
          u[(i >> 4) & 15] +
          u[15 & i] +
          u[(o >> 28) & 15] +
          u[(o >> 24) & 15] +
          u[(o >> 20) & 15] +
          u[(o >> 16) & 15] +
          u[(o >> 12) & 15] +
          u[(o >> 8) & 15] +
          u[(o >> 4) & 15] +
          u[15 & o] +
          u[(n >> 28) & 15] +
          u[(n >> 24) & 15] +
          u[(n >> 20) & 15] +
          u[(n >> 16) & 15] +
          u[(n >> 12) & 15] +
          u[(n >> 8) & 15] +
          u[(n >> 4) & 15] +
          u[15 & n] +
          u[(s >> 28) & 15] +
          u[(s >> 24) & 15] +
          u[(s >> 20) & 15] +
          u[(s >> 16) & 15] +
          u[(s >> 12) & 15] +
          u[(s >> 8) & 15] +
          u[(s >> 4) & 15] +
          u[15 & s] +
          u[(a >> 28) & 15] +
          u[(a >> 24) & 15] +
          u[(a >> 20) & 15] +
          u[(a >> 16) & 15] +
          u[(a >> 12) & 15] +
          u[(a >> 8) & 15] +
          u[(a >> 4) & 15] +
          u[15 & a];
      return (
        this.is224 ||
          (l +=
            u[(r >> 28) & 15] +
            u[(r >> 24) & 15] +
            u[(r >> 20) & 15] +
            u[(r >> 16) & 15] +
            u[(r >> 12) & 15] +
            u[(r >> 8) & 15] +
            u[(r >> 4) & 15] +
            u[15 & r]),
        l
      );
    }),
    (t.prototype.toString = t.prototype.hex),
    (t.prototype.digest = function () {
      this.finalize();
      var t = this.h0,
        e = this.h1,
        i = this.h2,
        o = this.h3,
        n = this.h4,
        s = this.h5,
        a = this.h6,
        r = this.h7,
        l = [
          (t >> 24) & 255,
          (t >> 16) & 255,
          (t >> 8) & 255,
          255 & t,
          (e >> 24) & 255,
          (e >> 16) & 255,
          (e >> 8) & 255,
          255 & e,
          (i >> 24) & 255,
          (i >> 16) & 255,
          (i >> 8) & 255,
          255 & i,
          (o >> 24) & 255,
          (o >> 16) & 255,
          (o >> 8) & 255,
          255 & o,
          (n >> 24) & 255,
          (n >> 16) & 255,
          (n >> 8) & 255,
          255 & n,
          (s >> 24) & 255,
          (s >> 16) & 255,
          (s >> 8) & 255,
          255 & s,
          (a >> 24) & 255,
          (a >> 16) & 255,
          (a >> 8) & 255,
          255 & a,
        ];
      return (
        this.is224 ||
          l.push((r >> 24) & 255, (r >> 16) & 255, (r >> 8) & 255, 255 & r),
        l
      );
    }),
    (t.prototype.array = t.prototype.digest),
    (t.prototype.arrayBuffer = function () {
      this.finalize();
      var t = new ArrayBuffer(this.is224 ? 28 : 32),
        e = new DataView(t);
      return (
        e.setUint32(0, this.h0),
        e.setUint32(4, this.h1),
        e.setUint32(8, this.h2),
        e.setUint32(12, this.h3),
        e.setUint32(16, this.h4),
        e.setUint32(20, this.h5),
        e.setUint32(24, this.h6),
        this.is224 || e.setUint32(28, this.h7),
        t
      );
    }),
    (i.prototype = new t()),
    (i.prototype.finalize = function () {
      if ((t.prototype.finalize.call(this), this.inner)) {
        this.inner = !1;
        var e = this.array();
        (t.call(this, this.is224, this.sharedMemory),
          this.update(this.oKeyPad),
          this.update(e),
          t.prototype.finalize.call(this));
      }
    }));
  var B = w();
  ((B.sha256 = B),
    (B.sha224 = w(!0)),
    (B.sha256.hmac = _()),
    (B.sha224.hmac = _(!0)),
    o
      ? (module.exports = B)
      : ((s.sha256 = B.sha256),
        (s.sha224 = B.sha224),
        a &&
          define(function () {
            return B;
          })));
})(),
  (function (t) {
    var e = t(window);
    t.fn.visible = function (t, i, o) {
      if (!(this.length < 1)) {
        var n = this.length > 1 ? this.eq(0) : this,
          s = n.get(0),
          a = e.width(),
          r = e.height(),
          l = ((o = o || "both"), !0 !== i || s.offsetWidth * s.offsetHeight);
        if ("function" == typeof s.getBoundingClientRect) {
          var d = s.getBoundingClientRect(),
            c = d.top >= 0 && d.top < r,
            u = d.bottom > 0 && d.bottom <= r,
            p = d.left >= 0 && d.left < a,
            h = d.right > 0 && d.right <= a,
            f = t ? c || u : c && u,
            g = t ? p || h : p && h;
          if ("both" === o) return l && f && g;
          if ("vertical" === o) return l && f;
          if ("horizontal" === o) return l && g;
        } else {
          var m = e.scrollTop(),
            v = m + r,
            y = e.scrollLeft(),
            b = y + a,
            w = n.offset(),
            $ = w.top,
            T = $ + n.height(),
            k = w.left,
            C = k + n.width(),
            S = !0 === t ? T : $,
            x = !0 === t ? $ : T,
            E = !0 === t ? C : k,
            F = !0 === t ? k : C;
          if ("both" === o) return !!l && v >= x && S >= m && b >= F && E >= y;
          if ("vertical" === o) return !!l && v >= x && S >= m;
          if ("horizontal" === o) return !!l && b >= F && E >= y;
        }
      }
    };
  })(jQuery),
  function () {
    var t = this,
      e = t._,
      i = {},
      o = Array.prototype,
      n = Object.prototype,
      s = Function.prototype,
      a = o.push,
      r = o.slice,
      l = o.concat,
      d = n.toString,
      c = n.hasOwnProperty,
      u = o.forEach,
      p = o.map,
      h = o.reduce,
      f = o.reduceRight,
      g = o.filter,
      m = o.every,
      v = o.some,
      y = o.indexOf,
      b = o.lastIndexOf,
      w = Array.isArray,
      $ = Object.keys,
      T = s.bind,
      k = function (t) {
        return t instanceof k
          ? t
          : this instanceof k
            ? void (this._wrapped = t)
            : new k(t);
      };
    ("undefined" != typeof exports
      ? ("undefined" != typeof module &&
          module.exports &&
          (exports = module.exports = k),
        (exports._ = k))
      : (t._ = k),
      (k.VERSION = "1.5.2"));
    var C =
      (k.each =
      k.forEach =
        function (t, e, o) {
          if (null != t)
            if (u && t.forEach === u) t.forEach(e, o);
            else if (t.length === +t.length) {
              for (var n = 0, s = t.length; s > n; n++)
                if (e.call(o, t[n], n, t) === i) return;
            } else {
              var a = k.keys(t);
              for (n = 0, s = a.length; s > n; n++)
                if (e.call(o, t[a[n]], a[n], t) === i) return;
            }
        });
    k.map = k.collect = function (t, e, i) {
      var o = [];
      return null == t
        ? o
        : p && t.map === p
          ? t.map(e, i)
          : (C(t, function (t, n, s) {
              o.push(e.call(i, t, n, s));
            }),
            o);
    };
    var S = "Reduce of empty array with no initial value";
    ((k.reduce =
      k.foldl =
      k.inject =
        function (t, e, i, o) {
          var n = arguments.length > 2;
          if ((null == t && (t = []), h && t.reduce === h))
            return (o && (e = k.bind(e, o)), n ? t.reduce(e, i) : t.reduce(e));
          if (
            (C(t, function (t, s, a) {
              n ? (i = e.call(o, i, t, s, a)) : ((i = t), (n = !0));
            }),
            !n)
          )
            throw new TypeError(S);
          return i;
        }),
      (k.reduceRight = k.foldr =
        function (t, e, i, o) {
          var n = arguments.length > 2;
          if ((null == t && (t = []), f && t.reduceRight === f))
            return (
              o && (e = k.bind(e, o)),
              n ? t.reduceRight(e, i) : t.reduceRight(e)
            );
          var s = t.length;
          if (s !== +s) {
            var a = k.keys(t);
            s = a.length;
          }
          if (
            (C(t, function (r, l, d) {
              ((l = a ? a[--s] : --s),
                n ? (i = e.call(o, i, t[l], l, d)) : ((i = t[l]), (n = !0)));
            }),
            !n)
          )
            throw new TypeError(S);
          return i;
        }),
      (k.find = k.detect =
        function (t, e, i) {
          var o;
          return (
            x(t, function (t, n, s) {
              return e.call(i, t, n, s) ? ((o = t), !0) : void 0;
            }),
            o
          );
        }),
      (k.filter = k.select =
        function (t, e, i) {
          var o = [];
          return null == t
            ? o
            : g && t.filter === g
              ? t.filter(e, i)
              : (C(t, function (t, n, s) {
                  e.call(i, t, n, s) && o.push(t);
                }),
                o);
        }),
      (k.reject = function (t, e, i) {
        return k.filter(
          t,
          function (t, o, n) {
            return !e.call(i, t, o, n);
          },
          i,
        );
      }),
      (k.every = k.all =
        function (t, e, o) {
          e || (e = k.identity);
          var n = !0;
          return null == t
            ? n
            : m && t.every === m
              ? t.every(e, o)
              : (C(t, function (t, s, a) {
                  return (n = n && e.call(o, t, s, a)) ? void 0 : i;
                }),
                !!n);
        }));
    var x =
      (k.some =
      k.any =
        function (t, e, o) {
          e || (e = k.identity);
          var n = !1;
          return null == t
            ? n
            : v && t.some === v
              ? t.some(e, o)
              : (C(t, function (t, s, a) {
                  return n || (n = e.call(o, t, s, a)) ? i : void 0;
                }),
                !!n);
        });
    ((k.contains = k.include =
      function (t, e) {
        return (
          null != t &&
          (y && t.indexOf === y
            ? -1 != t.indexOf(e)
            : x(t, function (t) {
                return t === e;
              }))
        );
      }),
      (k.invoke = function (t, e) {
        var i = r.call(arguments, 2),
          o = k.isFunction(e);
        return k.map(t, function (t) {
          return (o ? e : t[e]).apply(t, i);
        });
      }),
      (k.pluck = function (t, e) {
        return k.map(t, function (t) {
          return t[e];
        });
      }),
      (k.where = function (t, e, i) {
        return k.isEmpty(e)
          ? i
            ? void 0
            : []
          : k[i ? "find" : "filter"](t, function (t) {
              for (var i in e) if (e[i] !== t[i]) return !1;
              return !0;
            });
      }),
      (k.findWhere = function (t, e) {
        return k.where(t, e, !0);
      }),
      (k.max = function (t, e, i) {
        if (!e && k.isArray(t) && t[0] === +t[0] && t.length < 65535)
          return Math.max.apply(Math, t);
        if (!e && k.isEmpty(t)) return -1 / 0;
        var o = { computed: -1 / 0, value: -1 / 0 };
        return (
          C(t, function (t, n, s) {
            var a = e ? e.call(i, t, n, s) : t;
            a > o.computed && (o = { value: t, computed: a });
          }),
          o.value
        );
      }),
      (k.min = function (t, e, i) {
        if (!e && k.isArray(t) && t[0] === +t[0] && t.length < 65535)
          return Math.min.apply(Math, t);
        if (!e && k.isEmpty(t)) return 1 / 0;
        var o = { computed: 1 / 0, value: 1 / 0 };
        return (
          C(t, function (t, n, s) {
            var a = e ? e.call(i, t, n, s) : t;
            a < o.computed && (o = { value: t, computed: a });
          }),
          o.value
        );
      }),
      (k.shuffle = function (t) {
        var e,
          i = 0,
          o = [];
        return (
          C(t, function (t) {
            ((e = k.random(i++)), (o[i - 1] = o[e]), (o[e] = t));
          }),
          o
        );
      }),
      (k.sample = function (t, e, i) {
        return arguments.length < 2 || i
          ? t[k.random(t.length - 1)]
          : k.shuffle(t).slice(0, Math.max(0, e));
      }));
    var E = function (t) {
      return k.isFunction(t)
        ? t
        : function (e) {
            return e[t];
          };
    };
    k.sortBy = function (t, e, i) {
      var o = E(e);
      return k.pluck(
        k
          .map(t, function (t, e, n) {
            return { value: t, index: e, criteria: o.call(i, t, e, n) };
          })
          .sort(function (t, e) {
            var i = t.criteria,
              o = e.criteria;
            if (i !== o) {
              if (i > o || void 0 === i) return 1;
              if (o > i || void 0 === o) return -1;
            }
            return t.index - e.index;
          }),
        "value",
      );
    };
    var F = function (t) {
      return function (e, i, o) {
        var n = {},
          s = null == i ? k.identity : E(i);
        return (
          C(e, function (i, a) {
            var r = s.call(o, i, a, e);
            t(n, r, i);
          }),
          n
        );
      };
    };
    ((k.groupBy = F(function (t, e, i) {
      (k.has(t, e) ? t[e] : (t[e] = [])).push(i);
    })),
      (k.indexBy = F(function (t, e, i) {
        t[e] = i;
      })),
      (k.countBy = F(function (t, e) {
        k.has(t, e) ? t[e]++ : (t[e] = 1);
      })),
      (k.sortedIndex = function (t, e, i, o) {
        for (
          var n = (i = null == i ? k.identity : E(i)).call(o, e),
            s = 0,
            a = t.length;
          a > s;
        ) {
          var r = (s + a) >>> 1;
          i.call(o, t[r]) < n ? (s = r + 1) : (a = r);
        }
        return s;
      }),
      (k.toArray = function (t) {
        return t
          ? k.isArray(t)
            ? r.call(t)
            : t.length === +t.length
              ? k.map(t, k.identity)
              : k.values(t)
          : [];
      }),
      (k.size = function (t) {
        return null == t
          ? 0
          : t.length === +t.length
            ? t.length
            : k.keys(t).length;
      }),
      (k.first =
        k.head =
        k.take =
          function (t, e, i) {
            return null == t ? void 0 : null == e || i ? t[0] : r.call(t, 0, e);
          }),
      (k.initial = function (t, e, i) {
        return r.call(t, 0, t.length - (null == e || i ? 1 : e));
      }),
      (k.last = function (t, e, i) {
        return null == t
          ? void 0
          : null == e || i
            ? t[t.length - 1]
            : r.call(t, Math.max(t.length - e, 0));
      }),
      (k.rest =
        k.tail =
        k.drop =
          function (t, e, i) {
            return r.call(t, null == e || i ? 1 : e);
          }),
      (k.compact = function (t) {
        return k.filter(t, k.identity);
      }));
    var D = function (t, e, i) {
      return e && k.every(t, k.isArray)
        ? l.apply(i, t)
        : (C(t, function (t) {
            k.isArray(t) || k.isArguments(t)
              ? e
                ? a.apply(i, t)
                : D(t, e, i)
              : i.push(t);
          }),
          i);
    };
    ((k.flatten = function (t, e) {
      return D(t, e, []);
    }),
      (k.without = function (t) {
        return k.difference(t, r.call(arguments, 1));
      }),
      (k.uniq = k.unique =
        function (t, e, i, o) {
          k.isFunction(e) && ((o = i), (i = e), (e = !1));
          var n = i ? k.map(t, i, o) : t,
            s = [],
            a = [];
          return (
            C(n, function (i, o) {
              (e ? o && a[a.length - 1] === i : k.contains(a, i)) ||
                (a.push(i), s.push(t[o]));
            }),
            s
          );
        }),
      (k.union = function () {
        return k.uniq(k.flatten(arguments, !0));
      }),
      (k.intersection = function (t) {
        var e = r.call(arguments, 1);
        return k.filter(k.uniq(t), function (t) {
          return k.every(e, function (e) {
            return k.indexOf(e, t) >= 0;
          });
        });
      }),
      (k.difference = function (t) {
        var e = l.apply(o, r.call(arguments, 1));
        return k.filter(t, function (t) {
          return !k.contains(e, t);
        });
      }),
      (k.zip = function () {
        for (
          var t = k.max(k.pluck(arguments, "length").concat(0)),
            e = new Array(t),
            i = 0;
          t > i;
          i++
        )
          e[i] = k.pluck(arguments, "" + i);
        return e;
      }),
      (k.object = function (t, e) {
        if (null == t) return {};
        for (var i = {}, o = 0, n = t.length; n > o; o++)
          e ? (i[t[o]] = e[o]) : (i[t[o][0]] = t[o][1]);
        return i;
      }),
      (k.indexOf = function (t, e, i) {
        if (null == t) return -1;
        var o = 0,
          n = t.length;
        if (i) {
          if ("number" != typeof i)
            return t[(o = k.sortedIndex(t, e))] === e ? o : -1;
          o = 0 > i ? Math.max(0, n + i) : i;
        }
        if (y && t.indexOf === y) return t.indexOf(e, i);
        for (; n > o; o++) if (t[o] === e) return o;
        return -1;
      }),
      (k.lastIndexOf = function (t, e, i) {
        if (null == t) return -1;
        var o = null != i;
        if (b && t.lastIndexOf === b)
          return o ? t.lastIndexOf(e, i) : t.lastIndexOf(e);
        for (var n = o ? i : t.length; n--; ) if (t[n] === e) return n;
        return -1;
      }),
      (k.range = function (t, e, i) {
        (arguments.length <= 1 && ((e = t || 0), (t = 0)),
          (i = arguments[2] || 1));
        for (
          var o = Math.max(Math.ceil((e - t) / i), 0), n = 0, s = new Array(o);
          o > n;
        )
          ((s[n++] = t), (t += i));
        return s;
      }));
    var A = function () {};
    ((k.bind = function (t, e) {
      var i, o;
      if (T && t.bind === T) return T.apply(t, r.call(arguments, 1));
      if (!k.isFunction(t)) throw new TypeError();
      return (
        (i = r.call(arguments, 2)),
        (o = function () {
          if (!(this instanceof o))
            return t.apply(e, i.concat(r.call(arguments)));
          A.prototype = t.prototype;
          var n = new A();
          A.prototype = null;
          var s = t.apply(n, i.concat(r.call(arguments)));
          return Object(s) === s ? s : n;
        })
      );
    }),
      (k.partial = function (t) {
        var e = r.call(arguments, 1);
        return function () {
          return t.apply(this, e.concat(r.call(arguments)));
        };
      }),
      (k.bindAll = function (t) {
        var e = r.call(arguments, 1);
        if (0 === e.length)
          throw new Error("bindAll must be passed function names");
        return (
          C(e, function (e) {
            t[e] = k.bind(t[e], t);
          }),
          t
        );
      }),
      (k.memoize = function (t, e) {
        var i = {};
        return (
          e || (e = k.identity),
          function () {
            var o = e.apply(this, arguments);
            return k.has(i, o) ? i[o] : (i[o] = t.apply(this, arguments));
          }
        );
      }),
      (k.delay = function (t, e) {
        var i = r.call(arguments, 2);
        return setTimeout(function () {
          return t.apply(null, i);
        }, e);
      }),
      (k.defer = function (t) {
        return k.delay.apply(k, [t, 1].concat(r.call(arguments, 1)));
      }),
      (k.throttle = function (t, e, i) {
        var o,
          n,
          s,
          a = null,
          r = 0;
        i || (i = {});
        var l = function () {
          ((r = !1 === i.leading ? 0 : new Date()),
            (a = null),
            (s = t.apply(o, n)));
        };
        return function () {
          var d = new Date();
          r || !1 !== i.leading || (r = d);
          var c = e - (d - r);
          return (
            (o = this),
            (n = arguments),
            0 >= c
              ? (clearTimeout(a), (a = null), (r = d), (s = t.apply(o, n)))
              : a || !1 === i.trailing || (a = setTimeout(l, c)),
            s
          );
        };
      }),
      (k.debounce = function (t, e, i) {
        var o, n, s, a, r;
        return function () {
          ((s = this), (n = arguments), (a = new Date()));
          var l = function () {
              var d = new Date() - a;
              e > d
                ? (o = setTimeout(l, e - d))
                : ((o = null), i || (r = t.apply(s, n)));
            },
            d = i && !o;
          return (o || (o = setTimeout(l, e)), d && (r = t.apply(s, n)), r);
        };
      }),
      (k.once = function (t) {
        var e,
          i = !1;
        return function () {
          return i
            ? e
            : ((i = !0), (e = t.apply(this, arguments)), (t = null), e);
        };
      }),
      (k.wrap = function (t, e) {
        return function () {
          var i = [t];
          return (a.apply(i, arguments), e.apply(this, i));
        };
      }),
      (k.compose = function () {
        var t = arguments;
        return function () {
          for (var e = arguments, i = t.length - 1; i >= 0; i--)
            e = [t[i].apply(this, e)];
          return e[0];
        };
      }),
      (k.after = function (t, e) {
        return function () {
          return --t < 1 ? e.apply(this, arguments) : void 0;
        };
      }),
      (k.keys =
        $ ||
        function (t) {
          if (t !== Object(t)) throw new TypeError("Invalid object");
          var e = [];
          for (var i in t) k.has(t, i) && e.push(i);
          return e;
        }),
      (k.values = function (t) {
        for (
          var e = k.keys(t), i = e.length, o = new Array(i), n = 0;
          i > n;
          n++
        )
          o[n] = t[e[n]];
        return o;
      }),
      (k.pairs = function (t) {
        for (
          var e = k.keys(t), i = e.length, o = new Array(i), n = 0;
          i > n;
          n++
        )
          o[n] = [e[n], t[e[n]]];
        return o;
      }),
      (k.invert = function (t) {
        for (var e = {}, i = k.keys(t), o = 0, n = i.length; n > o; o++)
          e[t[i[o]]] = i[o];
        return e;
      }),
      (k.functions = k.methods =
        function (t) {
          var e = [];
          for (var i in t) k.isFunction(t[i]) && e.push(i);
          return e.sort();
        }),
      (k.extend = function (t) {
        return (
          C(r.call(arguments, 1), function (e) {
            if (e) for (var i in e) t[i] = e[i];
          }),
          t
        );
      }),
      (k.pick = function (t) {
        var e = {},
          i = l.apply(o, r.call(arguments, 1));
        return (
          C(i, function (i) {
            i in t && (e[i] = t[i]);
          }),
          e
        );
      }),
      (k.omit = function (t) {
        var e = {},
          i = l.apply(o, r.call(arguments, 1));
        for (var n in t) k.contains(i, n) || (e[n] = t[n]);
        return e;
      }),
      (k.defaults = function (t) {
        return (
          C(r.call(arguments, 1), function (e) {
            if (e) for (var i in e) void 0 === t[i] && (t[i] = e[i]);
          }),
          t
        );
      }),
      (k.clone = function (t) {
        return k.isObject(t) ? (k.isArray(t) ? t.slice() : k.extend({}, t)) : t;
      }),
      (k.tap = function (t, e) {
        return (e(t), t);
      }));
    var O = function (t, e, i, o) {
      if (t === e) return 0 !== t || 1 / t == 1 / e;
      if (null == t || null == e) return t === e;
      (t instanceof k && (t = t._wrapped), e instanceof k && (e = e._wrapped));
      var n = d.call(t);
      if (n != d.call(e)) return !1;
      switch (n) {
        case "[object String]":
          return t == String(e);
        case "[object Number]":
          return t != +t ? e != +e : 0 == t ? 1 / t == 1 / e : t == +e;
        case "[object Date]":
        case "[object Boolean]":
          return +t == +e;
        case "[object RegExp]":
          return (
            t.source == e.source &&
            t.global == e.global &&
            t.multiline == e.multiline &&
            t.ignoreCase == e.ignoreCase
          );
      }
      if ("object" != typeof t || "object" != typeof e) return !1;
      for (var s = i.length; s--; ) if (i[s] == t) return o[s] == e;
      var a = t.constructor,
        r = e.constructor;
      if (
        a !== r &&
        !(
          k.isFunction(a) &&
          a instanceof a &&
          k.isFunction(r) &&
          r instanceof r
        )
      )
        return !1;
      (i.push(t), o.push(e));
      var l = 0,
        c = !0;
      if ("[object Array]" == n) {
        if ((c = (l = t.length) == e.length))
          for (; l-- && (c = O(t[l], e[l], i, o)); );
      } else {
        for (var u in t)
          if (k.has(t, u) && (l++, !(c = k.has(e, u) && O(t[u], e[u], i, o))))
            break;
        if (c) {
          for (u in e) if (k.has(e, u) && !l--) break;
          c = !l;
        }
      }
      return (i.pop(), o.pop(), c);
    };
    ((k.isEqual = function (t, e) {
      return O(t, e, [], []);
    }),
      (k.isEmpty = function (t) {
        if (null == t) return !0;
        if (k.isArray(t) || k.isString(t)) return 0 === t.length;
        for (var e in t) if (k.has(t, e)) return !1;
        return !0;
      }),
      (k.isElement = function (t) {
        return !(!t || 1 !== t.nodeType);
      }),
      (k.isArray =
        w ||
        function (t) {
          return "[object Array]" == d.call(t);
        }),
      (k.isObject = function (t) {
        return t === Object(t);
      }),
      C(
        ["Arguments", "Function", "String", "Number", "Date", "RegExp"],
        function (t) {
          k["is" + t] = function (e) {
            return d.call(e) == "[object " + t + "]";
          };
        },
      ),
      k.isArguments(arguments) ||
        (k.isArguments = function (t) {
          return !(!t || !k.has(t, "callee"));
        }),
      "function" != typeof /./ &&
        (k.isFunction = function (t) {
          return "function" == typeof t;
        }),
      (k.isFinite = function (t) {
        return isFinite(t) && !isNaN(parseFloat(t));
      }),
      (k.isNaN = function (t) {
        return k.isNumber(t) && t != +t;
      }),
      (k.isBoolean = function (t) {
        return !0 === t || !1 === t || "[object Boolean]" == d.call(t);
      }),
      (k.isNull = function (t) {
        return null === t;
      }),
      (k.isUndefined = function (t) {
        return void 0 === t;
      }),
      (k.has = function (t, e) {
        return c.call(t, e);
      }),
      (k.noConflict = function () {
        return ((t._ = e), this);
      }),
      (k.identity = function (t) {
        return t;
      }),
      (k.times = function (t, e, i) {
        for (var o = Array(Math.max(0, t)), n = 0; t > n; n++)
          o[n] = e.call(i, n);
        return o;
      }),
      (k.random = function (t, e) {
        return (
          null == e && ((e = t), (t = 0)),
          t + Math.floor(Math.random() * (e - t + 1))
        );
      }));
    var M = {
      escape: {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#x27;",
      },
    };
    M.unescape = k.invert(M.escape);
    var I = {
      escape: new RegExp("[" + k.keys(M.escape).join("") + "]", "g"),
      unescape: new RegExp("(" + k.keys(M.unescape).join("|") + ")", "g"),
    };
    (k.each(["escape", "unescape"], function (t) {
      k[t] = function (e) {
        return null == e
          ? ""
          : ("" + e).replace(I[t], function (e) {
              return M[t][e];
            });
      };
    }),
      (k.result = function (t, e) {
        if (null != t) {
          var i = t[e];
          return k.isFunction(i) ? i.call(t) : i;
        }
      }),
      (k.mixin = function (t) {
        C(k.functions(t), function (e) {
          var i = (k[e] = t[e]);
          k.prototype[e] = function () {
            var t = [this._wrapped];
            return (a.apply(t, arguments), N.call(this, i.apply(k, t)));
          };
        });
      }));
    var z = 0;
    ((k.uniqueId = function (t) {
      var e = ++z + "";
      return t ? t + e : e;
    }),
      (k.templateSettings = {
        evaluate: /<%([\s\S]+?)%>/g,
        interpolate: /<%=([\s\S]+?)%>/g,
        escape: /<%-([\s\S]+?)%>/g,
      }));
    var P = /(.)^/,
      _ = {
        "'": "'",
        "\\": "\\",
        "\r": "r",
        "\n": "n",
        "\t": "t",
        "\u2028": "u2028",
        "\u2029": "u2029",
      },
      j = /\\|'|\r|\n|\t|\u2028|\u2029/g;
    ((k.template = function (t, e, i) {
      var o;
      i = k.defaults({}, i, k.templateSettings);
      var n = new RegExp(
          [
            (i.escape || P).source,
            (i.interpolate || P).source,
            (i.evaluate || P).source,
          ].join("|") + "|$",
          "g",
        ),
        s = 0,
        a = "__p+='";
      (t.replace(n, function (e, i, o, n, r) {
        return (
          (a += t.slice(s, r).replace(j, function (t) {
            return "\\" + _[t];
          })),
          i && (a += "'+\n((__t=(" + i + "))==null?'':_.escape(__t))+\n'"),
          o && (a += "'+\n((__t=(" + o + "))==null?'':__t)+\n'"),
          n && (a += "';\n" + n + "\n__p+='"),
          (s = r + e.length),
          e
        );
      }),
        (a += "';\n"),
        i.variable || (a = "with(obj||{}){\n" + a + "}\n"),
        (a =
          "var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};\n" +
          a +
          "return __p;\n"));
      try {
        o = new Function(i.variable || "obj", "_", a);
      } catch (t) {
        throw ((t.source = a), t);
      }
      if (e) return o(e, k);
      var r = function (t) {
        return o.call(this, t, k);
      };
      return (
        (r.source = "function(" + (i.variable || "obj") + "){\n" + a + "}"),
        r
      );
    }),
      (k.chain = function (t) {
        return k(t).chain();
      }));
    var N = function (t) {
      return this._chain ? k(t).chain() : t;
    };
    (k.mixin(k),
      C(
        ["pop", "push", "reverse", "shift", "sort", "splice", "unshift"],
        function (t) {
          var e = o[t];
          k.prototype[t] = function () {
            var i = this._wrapped;
            return (
              e.apply(i, arguments),
              ("shift" != t && "splice" != t) || 0 !== i.length || delete i[0],
              N.call(this, i)
            );
          };
        },
      ),
      C(["concat", "join", "slice"], function (t) {
        var e = o[t];
        k.prototype[t] = function () {
          return N.call(this, e.apply(this._wrapped, arguments));
        };
      }),
      k.extend(k.prototype, {
        chain: function () {
          return ((this._chain = !0), this);
        },
        value: function () {
          return this._wrapped;
        },
      }));
  }.call(this),
  (function (t) {
    "use strict";
    var e = function (i, o) {
      ((this.options = t.extend({}, e.DEFAULTS, o)),
        (this.$target = t(this.options.target)
          .on("scroll.bs.affix.data-api", t.proxy(this.checkPosition, this))
          .on(
            "click.bs.affix.data-api",
            t.proxy(this.checkPositionWithEventLoop, this),
          )),
        (this.$element = t(i)),
        (this.affixed = this.unpin = this.pinnedOffset = null),
        this.checkPosition());
    };
    function i(i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.affix"),
          s = "object" == typeof i && i;
        (n || o.data("bs.affix", (n = new e(this, s))),
          "string" == typeof i && n[i]());
      });
    }
    ((e.VERSION = "3.3.2"),
      (e.RESET = "affix affix-top affix-bottom"),
      (e.DEFAULTS = { offset: 0, target: window }),
      (e.prototype.getState = function (t, e, i, o) {
        var n = this.$target.scrollTop(),
          s = this.$element.offset(),
          a = this.$target.height();
        if (null != i && "top" == this.affixed) return n < i && "top";
        if ("bottom" == this.affixed)
          return null != i
            ? !(n + this.unpin <= s.top) && "bottom"
            : !(n + a <= t - o) && "bottom";
        var r = null == this.affixed,
          l = r ? n : s.top;
        return null != i && n <= i
          ? "top"
          : null != o && l + (r ? a : e) >= t - o && "bottom";
      }),
      (e.prototype.getPinnedOffset = function () {
        if (this.pinnedOffset) return this.pinnedOffset;
        this.$element.removeClass(e.RESET).addClass("affix");
        var t = this.$target.scrollTop(),
          i = this.$element.offset();
        return (this.pinnedOffset = i.top - t);
      }),
      (e.prototype.checkPositionWithEventLoop = function () {
        setTimeout(t.proxy(this.checkPosition, this), 1);
      }),
      (e.prototype.checkPosition = function () {
        if (this.$element.is(":visible")) {
          var i = this.$element.height(),
            o = this.options.offset,
            n = o.top,
            s = o.bottom,
            a = t("body").height();
          ("object" != typeof o && (s = n = o),
            "function" == typeof n && (n = o.top(this.$element)),
            "function" == typeof s && (s = o.bottom(this.$element)));
          var r = this.getState(a, i, n, s);
          if (this.affixed != r) {
            null != this.unpin && this.$element.css("top", "");
            var l = "affix" + (r ? "-" + r : ""),
              d = t.Event(l + ".bs.affix");
            if ((this.$element.trigger(d), d.isDefaultPrevented())) return;
            ((this.affixed = r),
              (this.unpin = "bottom" == r ? this.getPinnedOffset() : null),
              this.$element
                .removeClass(e.RESET)
                .addClass(l)
                .trigger(l.replace("affix", "affixed") + ".bs.affix"));
          }
          "bottom" == r && this.$element.offset({ top: a - i - s });
        }
      }));
    var o = t.fn.affix;
    ((t.fn.affix = i),
      (t.fn.affix.Constructor = e),
      (t.fn.affix.noConflict = function () {
        return ((t.fn.affix = o), this);
      }),
      t(window).on("load", function () {
        t('[data-spy="affix"]').each(function () {
          var e = t(this),
            o = e.data();
          ((o.offset = o.offset || {}),
            null != o.offsetBottom && (o.offset.bottom = o.offsetBottom),
            null != o.offsetTop && (o.offset.top = o.offsetTop),
            i.call(e, o));
        });
      }));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = '[data-dismiss="alert"]',
      i = function (i) {
        t(i).on("click", e, this.close);
      };
    ((i.VERSION = "3.2.0"),
      (i.prototype.close = function (e) {
        var i = t(this),
          o = i.attr("data-target");
        o || (o = (o = i.attr("href")) && o.replace(/.*(?=#[^\s]*$)/, ""));
        var n = t(o);
        function s() {
          n.detach().trigger("closed.bs.alert").remove();
        }
        (e && e.preventDefault(),
          n.length || (n = i.hasClass("alert") ? i : i.parent()),
          n.trigger((e = t.Event("close.bs.alert"))),
          e.isDefaultPrevented() ||
            (n.removeClass("in"),
            t.support.transition && n.hasClass("fade")
              ? n.one("bsTransitionEnd", s).emulateTransitionEnd(150)
              : s()));
      }));
    var o = t.fn.alert;
    ((t.fn.alert = function (e) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.alert");
        (n || o.data("bs.alert", (n = new i(this))),
          "string" == typeof e && n[e].call(o));
      });
    }),
      (t.fn.alert.Constructor = i),
      (t.fn.alert.noConflict = function () {
        return ((t.fn.alert = o), this);
      }),
      t(document).on("click.bs.alert.data-api", e, i.prototype.close));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = function (i, o) {
      ((this.$element = t(i)),
        (this.options = t.extend({}, e.DEFAULTS, o)),
        (this.isLoading = !1));
    };
    function i(i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.button"),
          s = "object" == typeof i && i;
        (n || o.data("bs.button", (n = new e(this, s))),
          "toggle" == i ? n.toggle() : i && n.setState(i));
      });
    }
    ((e.VERSION = "3.2.0"),
      (e.DEFAULTS = { loadingText: "loading..." }),
      (e.prototype.setState = function (e) {
        var i = "disabled",
          o = this.$element,
          n = o.is("input") ? "val" : "html",
          s = o.data();
        ((e += "Text"),
          null == s.resetText && o.data("resetText", o[n]()),
          o[n](null == s[e] ? this.options[e] : s[e]),
          setTimeout(
            t.proxy(function () {
              "loadingText" == e
                ? ((this.isLoading = !0), o.addClass(i).attr(i, i))
                : this.isLoading &&
                  ((this.isLoading = !1), o.removeClass(i).removeAttr(i));
            }, this),
            0,
          ));
      }),
      (e.prototype.toggle = function () {
        var t = !0,
          e = this.$element.closest('[data-toggle="buttons"]');
        if (e.length) {
          var i = this.$element.find("input");
          ("radio" == i.prop("type") &&
            (i.prop("checked") && this.$element.hasClass("active")
              ? (t = !1)
              : e.find(".active").removeClass("active")),
            t &&
              i
                .prop("checked", !this.$element.hasClass("active"))
                .trigger("change"));
        }
        t && this.$element.toggleClass("active");
      }));
    var o = t.fn.button;
    ((t.fn.button = i),
      (t.fn.button.Constructor = e),
      (t.fn.button.noConflict = function () {
        return ((t.fn.button = o), this);
      }),
      t(document).on(
        "click.bs.button.data-api",
        '[data-toggle^="button"]',
        function (e) {
          var o = t(e.target);
          (o.hasClass("btn") || (o = o.closest(".btn")),
            i.call(o, "toggle"),
            e.preventDefault());
        },
      ));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = function (e, i) {
      ((this.$element = t(e).on(
        "keydown.bs.carousel",
        t.proxy(this.keydown, this),
      )),
        (this.$indicators = this.$element.find(".carousel-indicators")),
        (this.options = i),
        (this.paused =
          this.sliding =
          this.interval =
          this.$active =
          this.$items =
            null),
        "hover" == this.options.pause &&
          this.$element
            .on("mouseenter.bs.carousel", t.proxy(this.pause, this))
            .on("mouseleave.bs.carousel", t.proxy(this.cycle, this)));
    };
    function i(i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.carousel"),
          s = t.extend({}, e.DEFAULTS, o.data(), "object" == typeof i && i),
          a = "string" == typeof i ? i : s.slide;
        (n || o.data("bs.carousel", (n = new e(this, s))),
          "number" == typeof i
            ? n.to(i)
            : a
              ? n[a]()
              : s.interval && n.pause().cycle());
      });
    }
    ((e.VERSION = "3.2.0"),
      (e.DEFAULTS = { interval: 5e3, pause: "hover", wrap: !0 }),
      (e.prototype.keydown = function (t) {
        switch (t.which) {
          case 37:
            this.prev();
            break;
          case 39:
            this.next();
            break;
          default:
            return;
        }
        t.preventDefault();
      }),
      (e.prototype.cycle = function (e) {
        return (
          e || (this.paused = !1),
          this.interval && clearInterval(this.interval),
          this.options.interval &&
            !this.paused &&
            (this.interval = setInterval(
              t.proxy(this.next, this),
              this.options.interval,
            )),
          this
        );
      }),
      (e.prototype.getItemIndex = function (t) {
        return (
          (this.$items = t.parent().children(".item")),
          this.$items.index(t || this.$active)
        );
      }),
      (e.prototype.to = function (e) {
        var i = this,
          o = this.getItemIndex(
            (this.$active = this.$element.find(".item.active")),
          );
        if (!(e > this.$items.length - 1 || e < 0))
          return this.sliding
            ? this.$element.one("slid.bs.carousel", function () {
                i.to(e);
              })
            : o == e
              ? this.pause().cycle()
              : this.slide(e > o ? "next" : "prev", t(this.$items[e]));
      }),
      (e.prototype.pause = function (e) {
        return (
          e || (this.paused = !0),
          this.$element.find(".next, .prev").length &&
            t.support.transition &&
            (this.$element.trigger(t.support.transition.end), this.cycle(!0)),
          (this.interval = clearInterval(this.interval)),
          this
        );
      }),
      (e.prototype.next = function () {
        if (!this.sliding) return this.slide("next");
      }),
      (e.prototype.prev = function () {
        if (!this.sliding) return this.slide("prev");
      }),
      (e.prototype.slide = function (e, i) {
        var o = this.$element.find(".item.active"),
          n = i || o[e](),
          s = this.interval,
          a = "next" == e ? "left" : "right",
          r = "next" == e ? "first" : "last",
          l = this;
        if (!n.length) {
          if (!this.options.wrap) return;
          n = this.$element.find(".item")[r]();
        }
        if (n.hasClass("active")) return (this.sliding = !1);
        var d = n[0],
          c = t.Event("slide.bs.carousel", { relatedTarget: d, direction: a });
        if ((this.$element.trigger(c), !c.isDefaultPrevented())) {
          if (
            ((this.sliding = !0), s && this.pause(), this.$indicators.length)
          ) {
            this.$indicators.find(".active").removeClass("active");
            var u = t(this.$indicators.children()[this.getItemIndex(n)]);
            u && u.addClass("active");
          }
          var p = t.Event("slid.bs.carousel", {
            relatedTarget: d,
            direction: a,
          });
          return (
            t.support.transition && this.$element.hasClass("slide")
              ? (n.addClass(e),
                n[0].offsetWidth,
                o.addClass(a),
                n.addClass(a),
                o
                  .one("bsTransitionEnd", function () {
                    (n.removeClass([e, a].join(" ")).addClass("active"),
                      o.removeClass(["active", a].join(" ")),
                      (l.sliding = !1),
                      setTimeout(function () {
                        l.$element.trigger(p);
                      }, 0));
                  })
                  .emulateTransitionEnd(
                    1e3 * o.css("transition-duration").slice(0, -1),
                  ))
              : (o.removeClass("active"),
                n.addClass("active"),
                (this.sliding = !1),
                this.$element.trigger(p)),
            s && this.cycle(),
            this
          );
        }
      }));
    var o = t.fn.carousel;
    ((t.fn.carousel = i),
      (t.fn.carousel.Constructor = e),
      (t.fn.carousel.noConflict = function () {
        return ((t.fn.carousel = o), this);
      }),
      t(document).on(
        "click.bs.carousel.data-api",
        "[data-slide], [data-slide-to]",
        function (e) {
          var o,
            n = t(this),
            s = t(
              n.attr("data-target") ||
                ((o = n.attr("href")) && o.replace(/.*(?=#[^\s]+$)/, "")),
            );
          if (s.hasClass("carousel")) {
            var a = t.extend({}, s.data(), n.data()),
              r = n.attr("data-slide-to");
            (r && (a.interval = !1),
              i.call(s, a),
              r && s.data("bs.carousel").to(r),
              e.preventDefault());
          }
        },
      ),
      t(window).on("load", function () {
        t('[data-ride="carousel"]').each(function () {
          var e = t(this);
          i.call(e, e.data());
        });
      }));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = function (i, o) {
      ((this.$element = t(i)),
        (this.options = t.extend({}, e.DEFAULTS, o)),
        (this.transitioning = null),
        this.options.parent && (this.$parent = t(this.options.parent)),
        this.options.toggle && this.toggle());
    };
    function i(i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.collapse"),
          s = t.extend({}, e.DEFAULTS, o.data(), "object" == typeof i && i);
        (!n && s.toggle && "show" == i && (i = !i),
          n || o.data("bs.collapse", (n = new e(this, s))),
          "string" == typeof i && n[i]());
      });
    }
    ((e.VERSION = "3.2.0"),
      (e.DEFAULTS = { toggle: !0 }),
      (e.prototype.dimension = function () {
        return this.$element.hasClass("width") ? "width" : "height";
      }),
      (e.prototype.show = function () {
        if (!this.transitioning && !this.$element.hasClass("in")) {
          var e = t.Event("show.bs.collapse");
          if ((this.$element.trigger(e), !e.isDefaultPrevented())) {
            var o = this.$parent && this.$parent.find("> .panel > .in");
            if (o && o.length) {
              var n = o.data("bs.collapse");
              if (n && n.transitioning) return;
              (i.call(o, "hide"), n || o.data("bs.collapse", null));
            }
            var s = this.dimension();
            (this.$element.removeClass("collapse").addClass("collapsing")[s](0),
              (this.transitioning = 1));
            var a = function () {
              (this.$element
                .removeClass("collapsing")
                .addClass("collapse in")
                [s](""),
                (this.transitioning = 0),
                this.$element.trigger("shown.bs.collapse"));
            };
            if (!t.support.transition) return a.call(this);
            var r = t.camelCase(["scroll", s].join("-"));
            this.$element
              .one("bsTransitionEnd", t.proxy(a, this))
              .emulateTransitionEnd(350)
              [s](this.$element[0][r]);
          }
        }
      }),
      (e.prototype.hide = function () {
        if (!this.transitioning && this.$element.hasClass("in")) {
          var e = t.Event("hide.bs.collapse");
          if ((this.$element.trigger(e), !e.isDefaultPrevented())) {
            var i = this.dimension();
            (this.$element[i](this.$element[i]())[0].offsetHeight,
              this.$element
                .addClass("collapsing")
                .removeClass("collapse")
                .removeClass("in"),
              (this.transitioning = 1));
            var o = function () {
              ((this.transitioning = 0),
                this.$element
                  .trigger("hidden.bs.collapse")
                  .removeClass("collapsing")
                  .addClass("collapse"));
            };
            if (!t.support.transition) return o.call(this);
            this.$element[i](0)
              .one("bsTransitionEnd", t.proxy(o, this))
              .emulateTransitionEnd(350);
          }
        }
      }),
      (e.prototype.toggle = function () {
        this[this.$element.hasClass("in") ? "hide" : "show"]();
      }));
    var o = t.fn.collapse;
    ((t.fn.collapse = i),
      (t.fn.collapse.Constructor = e),
      (t.fn.collapse.noConflict = function () {
        return ((t.fn.collapse = o), this);
      }),
      t(document).on(
        "click.bs.collapse.data-api",
        '[data-toggle="collapse"]',
        function (e) {
          var o,
            n = t(this),
            s =
              n.attr("data-target") ||
              e.preventDefault() ||
              ((o = n.attr("href")) && o.replace(/.*(?=#[^\s]+$)/, "")),
            a = t(s),
            r = a.data("bs.collapse"),
            l = r ? "toggle" : n.data(),
            d = n.attr("data-parent"),
            c = d && t(d);
          ((r && r.transitioning) ||
            (c &&
              c
                .find('[data-toggle="collapse"][data-parent="' + d + '"]')
                .not(n)
                .addClass("collapsed"),
            n[a.hasClass("in") ? "addClass" : "removeClass"]("collapsed")),
            i.call(a, l));
        },
      ));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = ".dropdown-backdrop",
      i = '[data-toggle="dropdown"]',
      o = function (e) {
        t(e).on("click.bs.dropdown", this.toggle);
      };
    function n(o) {
      (o && 3 === o.which) ||
        (t(e).remove(),
        t(i).each(function () {
          var e = s(t(this)),
            i = { relatedTarget: this };
          e.hasClass("open") &&
            (e.trigger((o = t.Event("hide.bs.dropdown", i))),
            o.isDefaultPrevented() ||
              e.removeClass("open").trigger("hidden.bs.dropdown", i));
        }));
    }
    function s(e) {
      var i = e.attr("data-target");
      i ||
        (i =
          (i = e.attr("href")) &&
          /#[A-Za-z]/.test(i) &&
          i.replace(/.*(?=#[^\s]*$)/, ""));
      var o = i && t(i);
      return o && o.length ? o : e.parent();
    }
    ((o.VERSION = "3.2.0"),
      (o.prototype.toggle = function (e) {
        var i = t(this);
        if (!i.is(".disabled, :disabled")) {
          var o = s(i),
            a = o.hasClass("open");
          if ((n(), !a)) {
            "ontouchstart" in document.documentElement &&
              !o.closest(".navbar-nav").length &&
              t('<div class="dropdown-backdrop"/>')
                .insertAfter(t(this))
                .on("click", n);
            var r = { relatedTarget: this };
            if (
              (o.trigger((e = t.Event("show.bs.dropdown", r))),
              e.isDefaultPrevented())
            )
              return;
            (i.trigger("focus"),
              o.toggleClass("open").trigger("shown.bs.dropdown", r));
          }
          return !1;
        }
      }),
      (o.prototype.keydown = function (e) {
        if (/(38|40|27)/.test(e.keyCode)) {
          var o = t(this);
          if (
            (e.preventDefault(),
            e.stopPropagation(),
            !o.is(".disabled, :disabled"))
          ) {
            var n = s(o),
              a = n.hasClass("open");
            if (!a || (a && 27 == e.keyCode))
              return (
                27 == e.which && n.find(i).trigger("focus"),
                o.trigger("click")
              );
            var r = " li:not(.divider):visible a",
              l = n.find('[role="menu"]' + r + ', [role="listbox"]' + r);
            if (l.length) {
              var d = l.index(l.filter(":focus"));
              (38 == e.keyCode && d > 0 && d--,
                40 == e.keyCode && d < l.length - 1 && d++,
                ~d || (d = 0),
                l.eq(d).trigger("focus"));
            }
          }
        }
      }));
    var a = t.fn.dropdown;
    ((t.fn.dropdown = function (e) {
      return this.each(function () {
        var i = t(this),
          n = i.data("bs.dropdown");
        (n || i.data("bs.dropdown", (n = new o(this))),
          "string" == typeof e && n[e].call(i));
      });
    }),
      (t.fn.dropdown.Constructor = o),
      (t.fn.dropdown.noConflict = function () {
        return ((t.fn.dropdown = a), this);
      }),
      t(document)
        .on("click.bs.dropdown.data-api", n)
        .on("click.bs.dropdown.data-api", ".dropdown form", function (t) {
          t.stopPropagation();
        })
        .on("click.bs.dropdown.data-api", i, o.prototype.toggle)
        .on(
          "keydown.bs.dropdown.data-api",
          i + ', [role="menu"], [role="listbox"]',
          o.prototype.keydown,
        ));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = function (e) {
      this.element = t(e);
    };
    function i(i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.tab");
        (n || o.data("bs.tab", (n = new e(this))),
          "string" == typeof i && n[i]());
      });
    }
    ((e.VERSION = "3.2.0"),
      (e.prototype.show = function () {
        var e = this.element,
          i = e.closest("ul:not(.dropdown-menu)"),
          o = e.data("target");
        if (
          (o || (o = (o = e.attr("href")) && o.replace(/.*(?=#[^\s]*$)/, "")),
          !e.parent("li").hasClass("active"))
        ) {
          var n = i.find(".active:last a")[0],
            s = t.Event("show.bs.tab", { relatedTarget: n });
          if ((e.trigger(s), !s.isDefaultPrevented())) {
            var a = t(o);
            (this.activate(e.closest("li"), i),
              this.activate(a, a.parent(), function () {
                e.trigger({ type: "shown.bs.tab", relatedTarget: n });
              }));
          }
        }
      }),
      (e.prototype.activate = function (e, i, o) {
        var n = i.find("> .active"),
          s = o && t.support.transition && n.hasClass("fade");
        function a() {
          (n
            .removeClass("active")
            .find("> .dropdown-menu > .active")
            .removeClass("active"),
            e.addClass("active"),
            s ? (e[0].offsetWidth, e.addClass("in")) : e.removeClass("fade"),
            e.parent(".dropdown-menu") &&
              e.closest("li.dropdown").addClass("active"),
            o && o());
        }
        (s ? n.one("bsTransitionEnd", a).emulateTransitionEnd(150) : a(),
          n.removeClass("in"));
      }));
    var o = t.fn.tab;
    ((t.fn.tab = i),
      (t.fn.tab.Constructor = e),
      (t.fn.tab.noConflict = function () {
        return ((t.fn.tab = o), this);
      }),
      t(document).on(
        "click.bs.tab.data-api",
        '[data-toggle="tab"], [data-toggle="pill"]',
        function (e) {
          (e.preventDefault(), i.call(t(this), "show"));
        },
      ));
  })(jQuery),
  (function (t) {
    "use strict";
    ((t.fn.emulateTransitionEnd = function (e) {
      var i = !1,
        o = this;
      t(this).one("bsTransitionEnd", function () {
        i = !0;
      });
      return (
        setTimeout(function () {
          i || t(o).trigger(t.support.transition.end);
        }, e),
        this
      );
    }),
      t(function () {
        ((t.support.transition = (function () {
          var t = document.createElement("bootstrap"),
            e = {
              WebkitTransition: "webkitTransitionEnd",
              MozTransition: "transitionend",
              OTransition: "oTransitionEnd otransitionend",
              transition: "transitionend",
            };
          for (var i in e) if (void 0 !== t.style[i]) return { end: e[i] };
          return !1;
        })()),
          t.support.transition &&
            (t.event.special.bsTransitionEnd = {
              bindType: t.support.transition.end,
              delegateType: t.support.transition.end,
              handle: function (e) {
                if (t(e.target).is(this))
                  return e.handleObj.handler.apply(this, arguments);
              },
            }));
      }));
  })(jQuery),
  (function (t) {
    "use strict";
    function e(i, o) {
      var n = t.proxy(this.process, this);
      ((this.$body = t("body")),
        (this.$scrollElement = t(i).is("body") ? t(window) : t(i)),
        (this.options = t.extend({}, e.DEFAULTS, o)),
        (this.selector = (this.options.target || "") + " .nav li > a"),
        (this.offsets = []),
        (this.targets = []),
        (this.activeTarget = null),
        (this.scrollHeight = 0),
        this.$scrollElement.on("scroll.bs.scrollspy", n),
        this.refresh(),
        this.process());
    }
    function i(i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.scrollspy"),
          s = "object" == typeof i && i;
        (n || o.data("bs.scrollspy", (n = new e(this, s))),
          "string" == typeof i && n[i]());
      });
    }
    ((e.VERSION = "3.2.0"),
      (e.DEFAULTS = { offset: 10 }),
      (e.prototype.getScrollHeight = function () {
        return (
          this.$scrollElement[0].scrollHeight ||
          Math.max(
            this.$body[0].scrollHeight,
            document.documentElement.scrollHeight,
          )
        );
      }),
      (e.prototype.refresh = function () {
        var e = "offset",
          i = 0;
        (t.isWindow(this.$scrollElement[0]) ||
          ((e = "position"), (i = this.$scrollElement.scrollTop())),
          (this.offsets = []),
          (this.targets = []),
          (this.scrollHeight = this.getScrollHeight()));
        var o = this;
        this.$body
          .find(this.selector)
          .map(function () {
            var o = t(this),
              n = o.data("target") || o.attr("href"),
              s = /^#./.test(n) && t(n);
            return (
              (s && s.length && s.is(":visible") && [[s[e]().top + i, n]]) ||
              null
            );
          })
          .sort(function (t, e) {
            return t[0] - e[0];
          })
          .each(function () {
            (o.offsets.push(this[0]), o.targets.push(this[1]));
          });
      }),
      (e.prototype.process = function () {
        var t,
          e = this.$scrollElement.scrollTop() + this.options.offset,
          i = this.getScrollHeight(),
          o = this.options.offset + i - this.$scrollElement.height(),
          n = this.offsets,
          s = this.targets,
          a = this.activeTarget;
        if ((this.scrollHeight != i && this.refresh(), e >= o))
          return a != (t = s[s.length - 1]) && this.activate(t);
        if (a && e <= n[0]) return a != (t = s[0]) && this.activate(t);
        for (t = n.length; t--; )
          a != s[t] &&
            e >= n[t] &&
            (!n[t + 1] || e <= n[t + 1]) &&
            this.activate(s[t]);
      }),
      (e.prototype.activate = function (e) {
        ((this.activeTarget = e),
          t(this.selector)
            .parentsUntil(this.options.target, ".active")
            .removeClass("active"));
        var i =
            this.selector +
            '[data-target="' +
            e +
            '"],' +
            this.selector +
            '[href="' +
            e +
            '"]',
          o = t(i).parents("li").addClass("active");
        (o.parent(".dropdown-menu").length &&
          (o = o.closest("li.dropdown").addClass("active")),
          o.trigger("activate.bs.scrollspy"));
      }));
    var o = t.fn.scrollspy;
    ((t.fn.scrollspy = i),
      (t.fn.scrollspy.Constructor = e),
      (t.fn.scrollspy.noConflict = function () {
        return ((t.fn.scrollspy = o), this);
      }),
      t(window).on("load.bs.scrollspy.data-api", function () {
        t('[data-spy="scroll"]').each(function () {
          var e = t(this);
          i.call(e, e.data());
        });
      }));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = function (e, i) {
      ((this.options = i),
        (this.$body = t(document.body)),
        (this.$element = t(e)),
        (this.$backdrop = this.isShown = null),
        (this.scrollbarWidth = 0),
        this.options.remote &&
          this.$element.find(".modal-content").load(
            this.options.remote,
            t.proxy(function () {
              this.$element.trigger("loaded.bs.modal");
            }, this),
          ));
    };
    function i(i, o) {
      return this.each(function () {
        var n = t(this),
          s = n.data("bs.modal"),
          a = t.extend({}, e.DEFAULTS, n.data(), "object" == typeof i && i);
        (s || n.data("bs.modal", (s = new e(this, a))),
          "string" == typeof i ? s[i](o) : a.show && s.show(o));
      });
    }
    ((e.VERSION = "3.2.0"),
      (e.DEFAULTS = { backdrop: !0, keyboard: !0, show: !0 }),
      (e.prototype.toggle = function (t) {
        return this.isShown ? this.hide() : this.show(t);
      }),
      (e.prototype.show = function (e) {
        var i = this,
          o = t.Event("show.bs.modal", { relatedTarget: e });
        (this.$element.trigger(o),
          this.isShown ||
            o.isDefaultPrevented() ||
            ((this.isShown = !0),
            this.checkScrollbar(),
            this.$body.addClass("modal-open"),
            this.setScrollbar(),
            this.escape(),
            this.$element.on(
              "click.dismiss.bs.modal",
              '[data-dismiss="modal"]',
              t.proxy(this.hide, this),
            ),
            this.backdrop(function () {
              var o = t.support.transition && i.$element.hasClass("fade");
              (i.$element.parent().length || i.$element.appendTo(i.$body),
                i.$element.show().scrollTop(0),
                o && i.$element[0].offsetWidth,
                i.$element.addClass("in").attr("aria-hidden", !1),
                i.enforceFocus());
              var n = t.Event("shown.bs.modal", { relatedTarget: e });
              o
                ? i.$element
                    .find(".modal-dialog")
                    .one("bsTransitionEnd", function () {
                      i.$element.trigger("focus").trigger(n);
                    })
                    .emulateTransitionEnd(300)
                : i.$element.trigger("focus").trigger(n);
            })));
      }),
      (e.prototype.hide = function (e) {
        (e && e.preventDefault(),
          (e = t.Event("hide.bs.modal")),
          this.$element.trigger(e),
          this.isShown &&
            !e.isDefaultPrevented() &&
            ((this.isShown = !1),
            this.$body.removeClass("modal-open"),
            this.resetScrollbar(),
            this.escape(),
            t(document).off("focusin.bs.modal"),
            this.$element
              .removeClass("in")
              .attr("aria-hidden", !0)
              .off("click.dismiss.bs.modal"),
            t.support.transition && this.$element.hasClass("fade")
              ? this.$element
                  .one("bsTransitionEnd", t.proxy(this.hideModal, this))
                  .emulateTransitionEnd(300)
              : this.hideModal()));
      }),
      (e.prototype.enforceFocus = function () {
        t(document)
          .off("focusin.bs.modal")
          .on(
            "focusin.bs.modal",
            t.proxy(function (t) {
              this.$element[0] === t.target ||
                this.$element.has(t.target).length ||
                this.$element.trigger("focus");
            }, this),
          );
      }),
      (e.prototype.escape = function () {
        this.isShown && this.options.keyboard
          ? this.$element.on(
              "keyup.dismiss.bs.modal",
              t.proxy(function (t) {
                27 == t.which && this.hide();
              }, this),
            )
          : this.isShown || this.$element.off("keyup.dismiss.bs.modal");
      }),
      (e.prototype.hideModal = function () {
        var t = this;
        (this.$element.hide(),
          this.backdrop(function () {
            t.$element.trigger("hidden.bs.modal");
          }));
      }),
      (e.prototype.removeBackdrop = function () {
        (this.$backdrop && this.$backdrop.remove(), (this.$backdrop = null));
      }),
      (e.prototype.backdrop = function (e) {
        var i = this,
          o = this.$element.hasClass("fade") ? "fade" : "";
        if (this.isShown && this.options.backdrop) {
          var n = t.support.transition && o;
          if (
            ((this.$backdrop = t(
              '<div class="modal-backdrop ' + o + '" />',
            ).appendTo(this.$body)),
            this.$element.on(
              "click.dismiss.bs.modal",
              t.proxy(function (t) {
                t.target === t.currentTarget &&
                  ("static" == this.options.backdrop
                    ? this.$element[0].focus.call(this.$element[0])
                    : this.hide.call(this));
              }, this),
            ),
            n && this.$backdrop[0].offsetWidth,
            this.$backdrop.addClass("in"),
            !e)
          )
            return;
          n
            ? this.$backdrop.one("bsTransitionEnd", e).emulateTransitionEnd(150)
            : e();
        } else if (!this.isShown && this.$backdrop) {
          this.$backdrop.removeClass("in");
          var s = function () {
            (i.removeBackdrop(), e && e());
          };
          t.support.transition && this.$element.hasClass("fade")
            ? this.$backdrop.one("bsTransitionEnd", s).emulateTransitionEnd(150)
            : s();
        } else e && e();
      }),
      (e.prototype.checkScrollbar = function () {
        document.body.clientWidth >= window.innerWidth ||
          (this.scrollbarWidth =
            this.scrollbarWidth || this.measureScrollbar());
      }),
      (e.prototype.setScrollbar = function () {
        var t = parseInt(this.$body.css("padding-right") || 0, 10);
        this.scrollbarWidth &&
          this.$body.css("padding-right", t + this.scrollbarWidth);
      }),
      (e.prototype.resetScrollbar = function () {
        this.$body.css("padding-right", "");
      }),
      (e.prototype.measureScrollbar = function () {
        var t = document.createElement("div");
        ((t.className = "modal-scrollbar-measure"), this.$body.append(t));
        var e = t.offsetWidth - t.clientWidth;
        return (this.$body[0].removeChild(t), e);
      }));
    var o = t.fn.modal;
    ((t.fn.modal = i),
      (t.fn.modal.Constructor = e),
      (t.fn.modal.noConflict = function () {
        return ((t.fn.modal = o), this);
      }),
      t(document).on(
        "click.bs.modal.data-api",
        '[data-toggle="modal"]',
        function (e) {
          var o = t(this),
            n = o.attr("href"),
            s = t(
              o.attr("data-target") || (n && n.replace(/.*(?=#[^\s]+$)/, "")),
            ),
            a = s.data("bs.modal")
              ? "toggle"
              : t.extend({ remote: !/#/.test(n) && n }, s.data(), o.data());
          (o.is("a") && e.preventDefault(),
            s.one("show.bs.modal", function (t) {
              t.isDefaultPrevented() ||
                s.one("hidden.bs.modal", function () {
                  o.is(":visible") && o.trigger("focus");
                });
            }),
            i.call(s, a, this));
        },
      ));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = function (t, e) {
      ((this.type =
        this.options =
        this.enabled =
        this.timeout =
        this.hoverState =
        this.$element =
          null),
        this.init("tooltip", t, e));
    };
    ((e.VERSION = "3.2.0"),
      (e.DEFAULTS = {
        animation: !0,
        placement: "top",
        selector: !1,
        template:
          '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
        trigger: "hover focus",
        title: "",
        delay: 0,
        html: !1,
        container: !1,
        viewport: { selector: "body", padding: 0 },
      }),
      (e.prototype.init = function (e, i, o) {
        ((this.enabled = !0),
          (this.type = e),
          (this.$element = t(i)),
          (this.options = this.getOptions(o)),
          (this.$viewport =
            this.options.viewport &&
            t(this.options.viewport.selector || this.options.viewport)));
        for (var n = this.options.trigger.split(" "), s = n.length; s--; ) {
          var a = n[s];
          if ("click" == a)
            this.$element.on(
              "click." + this.type,
              this.options.selector,
              t.proxy(this.toggle, this),
            );
          else if ("manual" != a) {
            var r = "hover" == a ? "mouseenter" : "focusin",
              l = "hover" == a ? "mouseleave" : "focusout";
            (this.$element.on(
              r + "." + this.type,
              this.options.selector,
              t.proxy(this.enter, this),
            ),
              this.$element.on(
                l + "." + this.type,
                this.options.selector,
                t.proxy(this.leave, this),
              ));
          }
        }
        this.options.selector
          ? (this._options = t.extend({}, this.options, {
              trigger: "manual",
              selector: "",
            }))
          : this.fixTitle();
      }),
      (e.prototype.getDefaults = function () {
        return e.DEFAULTS;
      }),
      (e.prototype.getOptions = function (e) {
        return (
          (e = t.extend({}, this.getDefaults(), this.$element.data(), e))
            .delay &&
            "number" == typeof e.delay &&
            (e.delay = { show: e.delay, hide: e.delay }),
          e
        );
      }),
      (e.prototype.getDelegateOptions = function () {
        var e = {},
          i = this.getDefaults();
        return (
          this._options &&
            t.each(this._options, function (t, o) {
              i[t] != o && (e[t] = o);
            }),
          e
        );
      }),
      (e.prototype.enter = function (e) {
        var i =
          e instanceof this.constructor
            ? e
            : t(e.currentTarget).data("bs." + this.type);
        if (
          (i ||
            ((i = new this.constructor(
              e.currentTarget,
              this.getDelegateOptions(),
            )),
            t(e.currentTarget).data("bs." + this.type, i)),
          clearTimeout(i.timeout),
          (i.hoverState = "in"),
          !i.options.delay || !i.options.delay.show)
        )
          return i.show();
        i.timeout = setTimeout(function () {
          "in" == i.hoverState && i.show();
        }, i.options.delay.show);
      }),
      (e.prototype.leave = function (e) {
        var i =
          e instanceof this.constructor
            ? e
            : t(e.currentTarget).data("bs." + this.type);
        if (
          (i ||
            ((i = new this.constructor(
              e.currentTarget,
              this.getDelegateOptions(),
            )),
            t(e.currentTarget).data("bs." + this.type, i)),
          clearTimeout(i.timeout),
          (i.hoverState = "out"),
          !i.options.delay || !i.options.delay.hide)
        )
          return i.hide();
        i.timeout = setTimeout(function () {
          "out" == i.hoverState && i.hide();
        }, i.options.delay.hide);
      }),
      (e.prototype.show = function () {
        var e = t.Event("show.bs." + this.type);
        if (this.hasContent() && this.enabled) {
          this.$element.trigger(e);
          var i = t.contains(document.documentElement, this.$element[0]);
          if (e.isDefaultPrevented() || !i) return;
          var o = this,
            n = this.tip(),
            s = this.getUID(this.type);
          (this.setContent(),
            n.attr("id", s),
            this.$element.attr("aria-describedby", s),
            this.options.animation && n.addClass("fade"));
          var a =
              "function" == typeof this.options.placement
                ? this.options.placement.call(this, n[0], this.$element[0])
                : this.options.placement,
            r = /\s?auto?\s?/i,
            l = r.test(a);
          (l && (a = a.replace(r, "") || "top"),
            n
              .detach()
              .css({ top: 0, left: 0, display: "block" })
              .addClass(a)
              .data("bs." + this.type, this),
            this.options.container
              ? n.appendTo(this.options.container)
              : n.insertAfter(this.$element));
          var d = this.getPosition(),
            c = n[0].offsetWidth,
            u = n[0].offsetHeight;
          if (l) {
            var p = a,
              h = this.$element.parent(),
              f = this.getPosition(h);
            ((a =
              "bottom" == a && d.top + d.height + u - f.scroll > f.height
                ? "top"
                : "top" == a && d.top - f.scroll - u < 0
                  ? "bottom"
                  : "right" == a && d.right + c > f.width
                    ? "left"
                    : "left" == a && d.left - c < f.left
                      ? "right"
                      : a),
              n.removeClass(p).addClass(a));
          }
          var g = this.getCalculatedOffset(a, d, c, u);
          this.applyPlacement(g, a);
          var m = function () {
            (o.$element.trigger("shown.bs." + o.type), (o.hoverState = null));
          };
          t.support.transition && this.$tip.hasClass("fade")
            ? n.one("bsTransitionEnd", m).emulateTransitionEnd(150)
            : m();
        }
      }),
      (e.prototype.applyPlacement = function (e, i) {
        var o = this.tip(),
          n = o[0].offsetWidth,
          s = o[0].offsetHeight,
          a = parseInt(o.css("margin-top"), 10),
          r = parseInt(o.css("margin-left"), 10);
        (isNaN(a) && (a = 0),
          isNaN(r) && (r = 0),
          (e.top = e.top + a),
          (e.left = e.left + r),
          t.offset.setOffset(
            o[0],
            t.extend(
              {
                using: function (t) {
                  o.css({ top: Math.round(t.top), left: Math.round(t.left) });
                },
              },
              e,
            ),
            0,
          ),
          o.addClass("in"));
        var l = o[0].offsetWidth,
          d = o[0].offsetHeight;
        "top" == i && d != s && (e.top = e.top + s - d);
        var c = this.getViewportAdjustedDelta(i, e, l, d);
        c.left ? (e.left += c.left) : (e.top += c.top);
        var u = c.left ? 2 * c.left - n + l : 2 * c.top - s + d,
          p = c.left ? "left" : "top",
          h = c.left ? "offsetWidth" : "offsetHeight";
        (o.offset(e), this.replaceArrow(u, o[0][h], p));
      }),
      (e.prototype.replaceArrow = function (t, e, i) {
        this.arrow().css(i, t ? 50 * (1 - t / e) + "%" : "");
      }),
      (e.prototype.setContent = function () {
        var t = this.tip(),
          e = this.getTitle();
        (t.find(".tooltip-inner")[this.options.html ? "html" : "text"](e),
          t.removeClass("fade in top bottom left right"));
      }),
      (e.prototype.hide = function () {
        var e = this,
          i = this.tip(),
          o = t.Event("hide.bs." + this.type);
        function n() {
          ("in" != e.hoverState && i.detach(),
            e.$element.trigger("hidden.bs." + e.type));
        }
        if (
          (this.$element.removeAttr("aria-describedby"),
          this.$element.trigger(o),
          !o.isDefaultPrevented())
        )
          return (
            i.removeClass("in"),
            t.support.transition && this.$tip.hasClass("fade")
              ? i.one("bsTransitionEnd", n).emulateTransitionEnd(150)
              : n(),
            (this.hoverState = null),
            this
          );
      }),
      (e.prototype.fixTitle = function () {
        var t = this.$element;
        (t.attr("title") || "string" != typeof t.attr("data-original-title")) &&
          t
            .attr("data-original-title", t.attr("title") || "")
            .attr("title", "");
      }),
      (e.prototype.hasContent = function () {
        return this.getTitle();
      }),
      (e.prototype.getPosition = function (e) {
        var i = (e = e || this.$element)[0],
          o = "BODY" == i.tagName;
        return t.extend(
          {},
          "function" == typeof i.getBoundingClientRect
            ? i.getBoundingClientRect()
            : null,
          {
            scroll: o
              ? document.documentElement.scrollTop || document.body.scrollTop
              : e.scrollTop(),
            width: o ? t(window).width() : e.outerWidth(),
            height: o ? t(window).height() : e.outerHeight(),
          },
          o ? { top: 0, left: 0 } : e.offset(),
        );
      }),
      (e.prototype.getCalculatedOffset = function (t, e, i, o) {
        return "bottom" == t
          ? { top: e.top + e.height, left: e.left + e.width / 2 - i / 2 }
          : "top" == t
            ? { top: e.top - o, left: e.left + e.width / 2 - i / 2 }
            : "left" == t
              ? { top: e.top + e.height / 2 - o / 2, left: e.left - i }
              : { top: e.top + e.height / 2 - o / 2, left: e.left + e.width };
      }),
      (e.prototype.getViewportAdjustedDelta = function (t, e, i, o) {
        var n = { top: 0, left: 0 };
        if (!this.$viewport) return n;
        var s = (this.options.viewport && this.options.viewport.padding) || 0,
          a = this.getPosition(this.$viewport);
        if (/right|left/.test(t)) {
          var r = e.top - s - a.scroll,
            l = e.top + s - a.scroll + o;
          r < a.top
            ? (n.top = a.top - r)
            : l > a.top + a.height && (n.top = a.top + a.height - l);
        } else {
          var d = e.left - s,
            c = e.left + s + i;
          d < a.left
            ? (n.left = a.left - d)
            : c > a.width && (n.left = a.left + a.width - c);
        }
        return n;
      }),
      (e.prototype.getTitle = function () {
        var t = this.$element,
          e = this.options;
        return (
          t.attr("data-original-title") ||
          ("function" == typeof e.title ? e.title.call(t[0]) : e.title)
        );
      }),
      (e.prototype.getUID = function (t) {
        do {
          t += ~~(1e6 * Math.random());
        } while (document.getElementById(t));
        return t;
      }),
      (e.prototype.tip = function () {
        return (this.$tip = this.$tip || t(this.options.template));
      }),
      (e.prototype.arrow = function () {
        return (this.$arrow = this.$arrow || this.tip().find(".tooltip-arrow"));
      }),
      (e.prototype.validate = function () {
        this.$element[0].parentNode ||
          (this.hide(), (this.$element = null), (this.options = null));
      }),
      (e.prototype.enable = function () {
        this.enabled = !0;
      }),
      (e.prototype.disable = function () {
        this.enabled = !1;
      }),
      (e.prototype.toggleEnabled = function () {
        this.enabled = !this.enabled;
      }),
      (e.prototype.toggle = function (e) {
        var i = this;
        (e &&
          ((i = t(e.currentTarget).data("bs." + this.type)) ||
            ((i = new this.constructor(
              e.currentTarget,
              this.getDelegateOptions(),
            )),
            t(e.currentTarget).data("bs." + this.type, i))),
          i.tip().hasClass("in") ? i.leave(i) : i.enter(i));
      }),
      (e.prototype.destroy = function () {
        (clearTimeout(this.timeout),
          this.hide()
            .$element.off("." + this.type)
            .removeData("bs." + this.type));
      }));
    var i = t.fn.tooltip;
    ((t.fn.tooltip = function (i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.tooltip"),
          s = "object" == typeof i && i;
        (n || "destroy" != i) &&
          (n || o.data("bs.tooltip", (n = new e(this, s))),
          "string" == typeof i && n[i]());
      });
    }),
      (t.fn.tooltip.Constructor = e),
      (t.fn.tooltip.noConflict = function () {
        return ((t.fn.tooltip = i), this);
      }));
  })(jQuery),
  (function (t) {
    "use strict";
    var e = function (t, e) {
      this.init("popover", t, e);
    };
    if (!t.fn.tooltip) throw new Error("Popover requires tooltip.js");
    ((e.VERSION = "3.2.0"),
      (e.DEFAULTS = t.extend({}, t.fn.tooltip.Constructor.DEFAULTS, {
        placement: "right",
        trigger: "click",
        content: "",
        template:
          '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>',
      })),
      (e.prototype = t.extend({}, t.fn.tooltip.Constructor.prototype)),
      (e.prototype.constructor = e),
      (e.prototype.getDefaults = function () {
        return e.DEFAULTS;
      }),
      (e.prototype.setContent = function () {
        var t = this.tip(),
          e = this.getTitle(),
          i = this.getContent();
        (t.find(".popover-title")[this.options.html ? "html" : "text"](e),
          t
            .find(".popover-content")
            .empty()
            [
              this.options.html
                ? "string" == typeof i
                  ? "html"
                  : "append"
                : "text"
            ](i),
          t.removeClass("fade top bottom left right in"),
          t.find(".popover-title").html() || t.find(".popover-title").hide());
      }),
      (e.prototype.hasContent = function () {
        return this.getTitle() || this.getContent();
      }),
      (e.prototype.getContent = function () {
        var t = this.$element,
          e = this.options;
        return (
          t.attr("data-content") ||
          ("function" == typeof e.content ? e.content.call(t[0]) : e.content)
        );
      }),
      (e.prototype.arrow = function () {
        return (this.$arrow = this.$arrow || this.tip().find(".arrow"));
      }),
      (e.prototype.tip = function () {
        return (this.$tip || (this.$tip = t(this.options.template)), this.$tip);
      }));
    var i = t.fn.popover;
    ((t.fn.popover = function (i) {
      return this.each(function () {
        var o = t(this),
          n = o.data("bs.popover"),
          s = "object" == typeof i && i;
        (n || "destroy" != i) &&
          (n || o.data("bs.popover", (n = new e(this, s))),
          "string" == typeof i && n[i]());
      });
    }),
      (t.fn.popover.Constructor = e),
      (t.fn.popover.noConflict = function () {
        return ((t.fn.popover = i), this);
      }));
  })(jQuery));
var BootstrapDialog = null;
function notifyInstockButton() {
  $("#product-content .not-available-msg").length > 0
    ? $(".notifyinstock-btn").length > 0 &&
      ($(".notifyinstock-btn").show(),
      $(".whybuy .content-asset").hide(),
      $(".pdpForm").hide(),
      $(".stock-messaging").show(),
      $("#product-content .not-available-msg").addClass("special-class"))
    : ($(".notifyinstock-btn").length > 0 && $(".notifyinstock-btn").hide(),
      $(".whybuy .content-asset").show(),
      $(".pdpForm").show(),
      $("#product-content .not-available-msg").removeClass("special-class"));
}
function enablePasswordResetBtn() {
  document.getElementById("resetButtonRecapcha").disabled = !1;
}
function disablePasswordResetBtn() {
  document.getElementById("resetButtonRecapcha").disabled = !0;
}
function ongRECAPTCHAloadCallback() {
  var t = $("#grecaptcha").data("sitekey");
  grecaptcha.render("grecaptcha", { sitekey: t });
}
(!(function (t) {
  "use strict";
  (((BootstrapDialog = function (t) {
    ((this.defaultOptions = {
      type: BootstrapDialog.TYPE_PRIMARY,
      size: BootstrapDialog.SIZE_NORMAL,
      title: null,
      message: null,
      buttons: [],
      closable: !0,
      spinicon: BootstrapDialog.ICON_SPINNER,
      data: {},
      onshow: null,
      onshown: null,
      onhide: null,
      autodestroy: !0,
      remote: !1,
    }),
      (this.indexedButtons = {}),
      (this.realized = !1),
      this.initOptions(t));
  }).NAMESPACE = "bootstrap-dialog"),
    (BootstrapDialog.TYPE_DEFAULT = "type-default"),
    (BootstrapDialog.TYPE_INFO = "type-info"),
    (BootstrapDialog.TYPE_PRIMARY = "type-primary"),
    (BootstrapDialog.TYPE_SUCCESS = "type-success"),
    (BootstrapDialog.TYPE_WARNING = "type-warning"),
    (BootstrapDialog.TYPE_DANGER = "type-danger"),
    (BootstrapDialog.DEFAULT_TEXTS = {}),
    (BootstrapDialog.DEFAULT_TEXTS[BootstrapDialog.TYPE_DEFAULT] =
      "Information"),
    (BootstrapDialog.DEFAULT_TEXTS[BootstrapDialog.TYPE_INFO] = "Information"),
    (BootstrapDialog.DEFAULT_TEXTS[BootstrapDialog.TYPE_PRIMARY] =
      "Information"),
    (BootstrapDialog.DEFAULT_TEXTS[BootstrapDialog.TYPE_SUCCESS] = "Success"),
    (BootstrapDialog.DEFAULT_TEXTS[BootstrapDialog.TYPE_WARNING] = "Warning"),
    (BootstrapDialog.DEFAULT_TEXTS[BootstrapDialog.TYPE_DANGER] = "Danger"),
    (BootstrapDialog.SIZE_NORMAL = "size-normal"),
    (BootstrapDialog.SIZE_LARGE = "size-large"),
    (BootstrapDialog.BUTTON_SIZES = {}),
    (BootstrapDialog.BUTTON_SIZES[BootstrapDialog.SIZE_NORMAL] = ""),
    (BootstrapDialog.BUTTON_SIZES[BootstrapDialog.SIZE_LARGE] = "btn-lg"),
    (BootstrapDialog.ICON_SPINNER = "glyphicon glyphicon-asterisk"),
    (BootstrapDialog.prototype = {
      constructor: BootstrapDialog,
      initOptions: function (e) {
        return ((this.options = t.extend(!0, this.defaultOptions, e)), this);
      },
      initModalStuff: function () {
        return (
          this.setModal(this.createModal())
            .setModalDialog(this.createModalDialog())
            .setModalContent(this.createModalContent())
            .setModalHeader(this.createModalHeader())
            .setModalBody(this.createModalBody())
            .setModalFooter(this.createModalFooter()),
          this.getModal().append(this.getModalDialog()),
          this.getModalDialog().append(this.getModalContent()),
          this.getModalContent()
            .append(this.getModalHeader())
            .append(this.getModalBody())
            .append(this.getModalFooter()),
          this
        );
      },
      createModal: function () {
        return t('<div class="modal fade" tabindex="-1"></div>');
      },
      getModal: function () {
        return this.$modal;
      },
      setModal: function (t) {
        return ((this.$modal = t), this);
      },
      createModalDialog: function () {
        return t('<div class="modal-dialog"></div>');
      },
      getModalDialog: function () {
        return this.$modalDialog;
      },
      setModalDialog: function (t) {
        return ((this.$modalDialog = t), this);
      },
      createModalContent: function () {
        return t('<div class="modal-content"></div>');
      },
      getModalContent: function () {
        return this.$modalContent;
      },
      setModalContent: function (t) {
        return ((this.$modalContent = t), this);
      },
      createModalHeader: function () {
        return t('<div class="modal-header"></div>');
      },
      getModalHeader: function () {
        return this.$modalHeader;
      },
      setModalHeader: function (t) {
        return ((this.$modalHeader = t), this);
      },
      createModalBody: function () {
        return t('<div class="modal-body"></div>');
      },
      getModalBody: function () {
        return this.$modalBody;
      },
      setModalBody: function (t) {
        return ((this.$modalBody = t), this);
      },
      createModalFooter: function () {
        return t('<div class="modal-footer"></div>');
      },
      getModalFooter: function () {
        return this.$modaFooter;
      },
      setModalFooter: function (t) {
        return ((this.$modaFooter = t), this);
      },
      createDynamicContent: function (t) {
        return "function" === typeof t ? t.call(t, this) : t;
      },
      setData: function (t, e) {
        return ((this.options.data[t] = e), this);
      },
      getData: function (t) {
        return this.options.data[t];
      },
      getType: function () {
        return this.options.type;
      },
      setType: function (t) {
        return ((this.options.type = t), this);
      },
      getSize: function () {
        return this.options.size;
      },
      setSize: function (t) {
        return ((this.options.size = t), this);
      },
      getTitle: function () {
        return this.options.title;
      },
      setTitle: function (t) {
        return ((this.options.title = t), this);
      },
      getMessage: function () {
        return this.options.message;
      },
      setMessage: function (t) {
        return ((this.options.message = t), this);
      },
      isClosable: function () {
        return this.options.closable;
      },
      setClosable: function (t) {
        return ((this.options.closable = t), this.updateClosable(), this);
      },
      getSpinicon: function () {
        return this.options.spinicon;
      },
      setSpinicon: function (t) {
        return ((this.options.spinicon = t), this);
      },
      addButton: function (t) {
        return (this.options.buttons.push(t), this);
      },
      addButtons: function (e) {
        var i = this;
        return (
          t.each(e, function (t, e) {
            i.addButton(e);
          }),
          this
        );
      },
      getButtons: function () {
        return this.options.buttons;
      },
      setButtons: function (t) {
        return ((this.options.buttons = t), this);
      },
      getButton: function (t) {
        return void 0 !== this.indexedButtons[t]
          ? this.indexedButtons[t]
          : null;
      },
      getButtonSize: function () {
        return void 0 !== BootstrapDialog.BUTTON_SIZES[this.getSize()]
          ? BootstrapDialog.BUTTON_SIZES[this.getSize()]
          : "";
      },
      isAutodestroy: function () {
        return this.options.autodestroy;
      },
      setAutodestroy: function (t) {
        this.options.autodestroy = t;
      },
      getDefaultText: function () {
        return BootstrapDialog.DEFAULT_TEXTS[this.getType()];
      },
      getNamespace: function (t) {
        return BootstrapDialog.NAMESPACE + "-" + t;
      },
      createHeaderContent: function () {
        var e = t("<div></div>");
        return (
          e.addClass(this.getNamespace("header")),
          e.append(this.createTitleContent()),
          e.append(this.createCloseButton()),
          e
        );
      },
      createTitleContent: function () {
        var e = t("<div></div>");
        return (
          e.addClass(this.getNamespace("title")),
          e.append(
            null !== this.getTitle()
              ? this.createDynamicContent(this.getTitle())
              : this.getDefaultText(),
          ),
          e
        );
      },
      createCloseButton: function () {
        var e = t("<div></div>");
        e.addClass(this.getNamespace("close-button"));
        var i = t('<button class="close">×</button>');
        return (
          e.append(i),
          e.on("click", { dialog: this }, function (t) {
            t.data.dialog.close();
          }),
          e
        );
      },
      createBodyContent: function () {
        var e = t("<div></div>");
        return (
          e.addClass(this.getNamespace("body")),
          e.append(this.createMessageContent()),
          e
        );
      },
      createMessageContent: function () {
        var e = t("<div></div>");
        return (
          e.addClass(this.getNamespace("message")),
          e.append(this.createDynamicContent(this.getMessage())),
          e
        );
      },
      createFooterContent: function () {
        var e = t("<div></div>");
        return (
          e.addClass(this.getNamespace("footer")),
          e.append(this.createFooterButtons()),
          e
        );
      },
      createFooterButtons: function () {
        var e = this,
          i = t("<div></div>");
        return (
          i.addClass(this.getNamespace("footer-buttons")),
          (this.indexedButtons = {}),
          t.each(this.options.buttons, function (t, o) {
            var n = e.createButton(o);
            (void 0 !== o.id && (e.indexedButtons[o.id] = n), i.append(n));
          }),
          i
        );
      },
      createButton: function (e) {
        var i = t('<button class="btn"></button>');
        return (
          i.addClass(this.getButtonSize()),
          void 0 !== typeof e.icon &&
            "" !== t.trim(e.icon) &&
            i.append(this.createButtonIcon(e.icon)),
          void 0 !== typeof e.label && i.append(e.label),
          void 0 !== typeof e.cssClass && "" !== t.trim(e.cssClass)
            ? i.addClass(e.cssClass)
            : i.addClass("btn-default"),
          i.on("click", { dialog: this, button: e }, function (e) {
            var i = e.data.dialog,
              o = e.data.button;
            if (
              ("function" == typeof o.action && o.action.call(this, i),
              o.autospin)
            ) {
              var n = t(this);
              (n.find("." + i.getNamespace("button-icon")).remove(),
                n.prepend(
                  i.createButtonIcon(i.getSpinicon()).addClass("icon-spin"),
                ));
            }
          }),
          i
        );
      },
      createButtonIcon: function (e) {
        var i = t("<span></span>");
        return (i.addClass(this.getNamespace("button-icon")).addClass(e), i);
      },
      enableButtons: function (t) {
        return (
          this.getModalFooter()
            .find(".btn")
            .prop("disabled", !t)
            .toggleClass("disabled", !t),
          this
        );
      },
      updateClosable: function () {
        if (this.isRealized()) {
          var t = this.getModal();
          (t.off("click").on("click", { dialog: this }, function (t) {
            t.target === this &&
              t.data.dialog.isClosable() &&
              t.data.dialog.close();
          }),
            this.getModalHeader()
              .find("." + this.getNamespace("close-button"))
              .toggle(this.isClosable()),
            t.off("keyup").on("keyup", { dialog: this }, function (t) {
              27 === t.which &&
                t.data.dialog.isClosable() &&
                t.data.dialog.close();
            }));
        }
        return this;
      },
      onShow: function (t) {
        return ((this.options.onshow = t), this);
      },
      onShown: function (t) {
        return ((this.options.onshown = t), this);
      },
      onHide: function (t) {
        return ((this.options.onhide = t), this);
      },
      isRealized: function () {
        return this.realized;
      },
      setRealized: function (t) {
        return ((this.realized = t), this);
      },
      handleModalEvents: function () {
        return (
          this.getModal().on("show.bs.modal", { dialog: this }, function (t) {
            var e = t.data.dialog;
            "function" == typeof e.options.onshow && e.options.onshow(e);
          }),
          this.getModal().on("shown.bs.modal", { dialog: this }, function (t) {
            var e = t.data.dialog;
            "function" == typeof e.options.onshown && e.options.onshown(e);
          }),
          this.getModal().on("hide.bs.modal", { dialog: this }, function (t) {
            var e = t.data.dialog;
            "function" == typeof e.options.onhide && e.options.onhide(e);
          }),
          this.getModal().on("hidden.bs.modal", { dialog: this }, function (e) {
            e.data.dialog.isAutodestroy() && t(this).remove();
          }),
          this
        );
      },
      realize: function () {
        return (
          this.initModalStuff(),
          this.getModal()
            .addClass(BootstrapDialog.NAMESPACE)
            .addClass(this.getType())
            .addClass(this.getSize()),
          this.getModalHeader().append(this.createHeaderContent()),
          this.getModalBody().append(this.createBodyContent()),
          this.getModalFooter().append(this.createFooterContent()),
          this.getModal().modal({
            backdrop: "static",
            keyboard: !1,
            show: !1,
            remote: this.defaultOptions.remote,
          }),
          this.handleModalEvents(),
          this.setRealized(!0),
          this
        );
      },
      open: function () {
        return (
          !this.isRealized() && this.realize(),
          this.updateClosable(),
          this.getModal().modal("show"),
          this
        );
      },
      close: function () {
        return (this.getModal().modal("hide"), this);
      },
    }),
    (BootstrapDialog.show = function (t) {
      new BootstrapDialog(t).open();
    }),
    (BootstrapDialog.alert = function (t, e) {
      new BootstrapDialog({
        message: t,
        data: { callback: e },
        closable: !1,
        buttons: [
          {
            label: "OK",
            action: function (t) {
              ("function" == typeof t.getData("callback") &&
                t.getData("callback")(!0),
                t.close());
            },
          },
        ],
      }).open();
    }),
    (BootstrapDialog.confirm = function (t, e) {
      new BootstrapDialog({
        title: "Confirmation",
        message: t,
        closable: !1,
        data: { callback: e },
        buttons: [
          {
            label: "Cancel",
            action: function (t) {
              ("function" == typeof t.getData("callback") &&
                t.getData("callback")(!1),
                t.close());
            },
          },
          {
            label: "OK",
            cssClass: "btn-primary",
            action: function (t) {
              ("function" == typeof t.getData("callback") &&
                t.getData("callback")(!0),
                t.close());
            },
          },
        ],
      }).open();
    }));
})(window.jQuery),
  (function (t) {
    "use strict";
    var e = function (t) {
      ((this.messages = {
        defaultMessage: "This value seems to be invalid.",
        type: {
          email: "This value should be a valid email.",
          url: "This value should be a valid url.",
          urlstrict: "This value should be a valid url.",
          number: "This value should be a valid number.",
          digits: "This value should be digits.",
          dateIso: "This value should be a valid date (YYYY-MM-DD).",
          alphanum: app.resources.ALPHA_NUMERIC,
          phone: "This value should be a valid phone number.",
        },
        notnull: "This value should not be null.",
        notblank: "This value should not be blank.",
        required: "This value is required.",
        regexp: "This value seems to be invalid.",
        min: "This value should be greater than or equal to %s.",
        max: "This value should be lower than or equal to %s.",
        range: "This value should be between %s and %s.",
        minlength:
          "This value is too short. It should have %s characters or more.",
        maxlength:
          "This value is too long. It should have %s characters or less.",
        rangelength:
          "This value length is invalid. It should be between %s and %s characters long.",
        mincheck: "You must select at least %s choices.",
        maxcheck: "You must select %s choices or less.",
        rangecheck: "You must select between %s and %s choices.",
        equalto: "This value should be the same.",
        minwords: "This value should have %s words at least.",
        maxwords: "This value should have %s words maximum.",
        rangewords: "This value should have between %s and %s words.",
        greaterthan: "This value should be greater than %s.",
        lessthan: "This value should be less than %s.",
        beforedate: "This date should be before %s.",
        afterdate: "This date should be after %s.",
        americandate: "This value should be a valid date (MM/DD/YYYY).",
      }),
        this.init(t));
    };
    e.prototype = {
      constructor: e,
      validators: {
        notnull: function () {
          return {
            validate: function (t) {
              return t.length > 0;
            },
            priority: 2,
          };
        },
        notblank: function () {
          return {
            validate: function (t) {
              return (
                "string" == typeof t &&
                "" !== t.replace(/^\s+/g, "").replace(/\s+$/g, "")
              );
            },
            priority: 2,
          };
        },
        required: function () {
          var t = this;
          return {
            validate: function (e) {
              if ("object" == typeof e) {
                for (var i in e) if (t.required().validate(e[i])) return !0;
                return !1;
              }
              return t.notnull().validate(e) && t.notblank().validate(e);
            },
            priority: 512,
          };
        },
        type: function () {
          return {
            validate: function (t, e) {
              var i;
              switch (e) {
                case "number":
                  i = /^-?(?:\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d+)?$/;
                  break;
                case "digits":
                  i = /^\d+$/;
                  break;
                case "alphanum":
                  i = /^\w+$/;
                  break;
                case "email":
                  i =
                    /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))){2,6}$/i;
                  break;
                case "url":
                  t = new RegExp("(https?|s?ftp|git)", "i").test(t)
                    ? t
                    : "http://" + t;
                case "urlstrict":
                  i =
                    /^(https?|s?ftp|git):\/\/(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i;
                  break;
                case "dateIso":
                  i = /^(\d{4})\D?(0[1-9]|1[0-2])\D?([12]\d|0[1-9]|3[01])$/;
                  break;
                case "phone":
                  i =
                    /^((\+\d{1,3}(-| )?\(?\d\)?(-| )?\d{1,5})|(\(?\d{2,6}\)?))(-| )?(\d{3,4})(-| )?(\d{4})(( x| ext)\d{1,5}){0,1}$/;
                  break;
                default:
                  return !1;
              }
              return "" !== t && i.test(t);
            },
            priority: 256,
          };
        },
        regexp: function () {
          return {
            validate: function (t, e, i) {
              return new RegExp(e, i.options.regexpFlag || "").test(t);
            },
            priority: 64,
          };
        },
        minlength: function () {
          return {
            validate: function (t, e) {
              return t.length >= e;
            },
            priority: 32,
          };
        },
        maxlength: function () {
          return {
            validate: function (t, e) {
              return t.length <= e;
            },
            priority: 32,
          };
        },
        rangelength: function () {
          var t = this;
          return {
            validate: function (e, i) {
              return (
                t.minlength().validate(e, i[0]) &&
                t.maxlength().validate(e, i[1])
              );
            },
            priority: 32,
          };
        },
        min: function () {
          return {
            validate: function (t, e) {
              return Number(t) >= e;
            },
            priority: 32,
          };
        },
        max: function () {
          return {
            validate: function (t, e) {
              return Number(t) <= e;
            },
            priority: 32,
          };
        },
        range: function () {
          var t = this;
          return {
            validate: function (e, i) {
              return t.min().validate(e, i[0]) && t.max().validate(e, i[1]);
            },
            priority: 32,
          };
        },
        equalto: function () {
          return {
            validate: function (e, i, o) {
              return ((o.options.validateIfUnchanged = !0), e === t(i).val());
            },
            priority: 64,
          };
        },
        remote: function () {
          return {
            validate: function (e, i, o) {
              var n = {},
                s = {};
              ((n[o.$element.attr("name")] = e),
                void 0 !== o.options.remoteDatatype &&
                  (s = { dataType: o.options.remoteDatatype }));
              var a = function (e, i) {
                  (void 0 !== i &&
                    void 0 !== o.Validator.messages.remote &&
                    i !== o.Validator.messages.remote &&
                    t(o.UI.ulError + " .remote").remove(),
                    o.updtConstraint({ name: "remote", valid: e }, i),
                    o.manageValidationResult());
                },
                r = function (e) {
                  if ("object" == typeof e) return e;
                  try {
                    e = t.parseJSON(e);
                  } catch (t) {}
                  return e;
                },
                l = function (t) {
                  return "object" == typeof t && null !== t
                    ? void 0 !== t.error
                      ? t.error
                      : void 0 !== t.message
                        ? t.message
                        : null
                    : null;
                };
              return (
                t.ajax(
                  t.extend(
                    {},
                    {
                      url: i,
                      data: n,
                      type: o.options.remoteMethod || "GET",
                      success: function (t) {
                        ((t = r(t)),
                          a(
                            1 === t ||
                              !0 === t ||
                              ("object" == typeof t &&
                                null !== t &&
                                void 0 !== t.success),
                            l(t),
                          ));
                      },
                      error: function (t) {
                        ((t = r(t)), a(!1, l(t)));
                      },
                    },
                    s,
                  ),
                ),
                null
              );
            },
            priority: 64,
          };
        },
        mincheck: function () {
          var t = this;
          return {
            validate: function (e, i) {
              return t.minlength().validate(e, i);
            },
            priority: 32,
          };
        },
        maxcheck: function () {
          var t = this;
          return {
            validate: function (e, i) {
              return t.maxlength().validate(e, i);
            },
            priority: 32,
          };
        },
        rangecheck: function () {
          var t = this;
          return {
            validate: function (e, i) {
              return t.rangelength().validate(e, i);
            },
            priority: 32,
          };
        },
      },
      init: function (t) {
        var e,
          i = t.validators,
          o = t.messages;
        for (e in i) this.addValidator(e, i[e]);
        for (e in o) this.addMessage(e, o[e]);
      },
      formatMesssage: function (t, e) {
        if ("object" == typeof e) {
          for (var i in e) t = this.formatMesssage(t, e[i]);
          return t;
        }
        return "string" == typeof t ? t.replace(new RegExp("%s", "i"), e) : "";
      },
      addValidator: function (t, e) {
        this.validators[t] = e;
      },
      addMessage: function (t, e, i) {
        if (void 0 === i || !0 !== i)
          if ("type" !== t) this.messages[t] = e;
          else for (var o in e) this.messages.type[o] = e[o];
        else this.messages.type[t] = e;
      },
    };
    var i = function (t) {
      this.init(t);
    };
    i.prototype = {
      constructor: i,
      init: function (t) {
        ((this.ParsleyInstance = t),
          (this.hash = t.hash),
          (this.options = this.ParsleyInstance.options),
          (this.errorClassHandler =
            this.options.errors.classHandler(
              this.ParsleyInstance.element,
              this.ParsleyInstance.isRadioOrCheckbox,
            ) || this.ParsleyInstance.$element),
          this.ulErrorManagement());
      },
      ulErrorManagement: function () {
        ((this.ulError = "#" + this.hash),
          (this.ulTemplate = t(this.options.errors.errorsWrapper)
            .attr("id", this.hash)
            .addClass("parsley-error-list")));
      },
      removeError: function (e) {
        var i = this.ulError + " ." + e,
          o = this;
        this.options.animate
          ? t(i).fadeOut(this.options.animateDuration, function () {
              (t(this).remove(),
                o.ulError &&
                  0 === t(o.ulError).children().length &&
                  o.removeErrors());
            })
          : t(i).remove();
      },
      addError: function (e) {
        for (var i in e) {
          var o = t(this.options.errors.errorElem).addClass(i);
          t(this.ulError).append(
            this.options.animate
              ? t(o).html(e[i]).hide().fadeIn(this.options.animateDuration)
              : t(o).html(e[i]),
          );
        }
      },
      removeErrors: function () {
        this.options.animate
          ? t(this.ulError).fadeOut(this.options.animateDuration, function () {
              t(this).remove();
            })
          : t(this.ulError).remove();
      },
      reset: function () {
        for (var t in ((this.ParsleyInstance.valid = null),
        this.removeErrors(),
        (this.ParsleyInstance.validatedOnce = !1),
        this.errorClassHandler
          .removeClass(this.options.successClass)
          .removeClass(this.options.errorClass),
        this.constraints))
          this.constraints[t].valid = null;
        return this;
      },
      manageError: function (e) {
        if (
          (t(this.ulError).length || this.manageErrorContainer(),
          !(
            "required" === e.name &&
            null !== this.ParsleyInstance.getVal() &&
            this.ParsleyInstance.getVal().length > 0
          ))
        )
          if (
            !this.ParsleyInstance.isRequired ||
            "required" === e.name ||
            (null !== this.ParsleyInstance.getVal() &&
              0 !== this.ParsleyInstance.getVal().length)
          ) {
            var i = e.name,
              o = !1 !== this.options.errorMessage ? "custom-error-message" : i,
              n = {},
              s =
                !1 !== this.options.errorMessage
                  ? this.options.errorMessage
                  : "type" === e.name
                    ? this.ParsleyInstance.Validator.messages[i][e.requirements]
                    : void 0 === this.ParsleyInstance.Validator.messages[i]
                      ? this.ParsleyInstance.Validator.messages.defaultMessage
                      : this.ParsleyInstance.Validator.formatMesssage(
                          this.ParsleyInstance.Validator.messages[i],
                          e.requirements,
                        );
            t(this.ulError + " ." + o).length || ((n[o] = s), this.addError(n));
          } else this.removeError(e.name);
      },
      manageErrorContainer: function () {
        var e =
            this.options.errorContainer ||
            this.options.errors.container(
              this.ParsleyInstance.element,
              this.ParsleyInstance.isRadioOrCheckbox,
            ),
          i = this.options.animate ? this.ulTemplate.show() : this.ulTemplate;
        void 0 === e
          ? this.ParsleyInstance.isRadioOrCheckbox
            ? this.ParsleyInstance.$element.parent().after(i)
            : this.ParsleyInstance.$element.after(i)
          : t(e).append(i);
      },
    };
    var o = function (t, e, i) {
      if (((this.options = e), "ParsleyFieldMultiple" === i)) return this;
      this.init(t, i || "ParsleyField");
    };
    o.prototype = {
      constructor: o,
      init: function (o, n) {
        ((this.type = n),
          (this.valid = !0),
          (this.element = o),
          (this.validatedOnce = !1),
          (this.$element = t(o)),
          (this.val = this.$element.val()),
          (this.Validator = new e(this.options)),
          (this.isRequired = !1),
          (this.constraints = {}),
          void 0 === this.isRadioOrCheckbox &&
            ((this.isRadioOrCheckbox = !1), (this.hash = this.generateHash())),
          (this.UI = new i(this)),
          this.bindHtml5Constraints(),
          this.addConstraints(),
          this.hasConstraints() && this.bindValidationEvents());
      },
      setParent: function (e) {
        this.$parent = t(e);
      },
      getParent: function () {
        return this.$parent;
      },
      bindHtml5Constraints: function () {
        ((this.$element.hasClass("required") ||
          this.$element.prop("required")) &&
          (this.options.required = !0),
          void 0 !== this.$element.attr("type") &&
            new RegExp(this.$element.attr("type"), "i").test(
              "email url number range",
            ) &&
            ((this.options.type = this.$element.attr("type")),
            new RegExp(this.options.type, "i").test("number range") &&
              ((this.options.type = "number"),
              void 0 !== this.$element.attr("min") &&
                this.$element.attr("min").length &&
                (this.options.min = this.$element.attr("min")),
              void 0 !== this.$element.attr("max") &&
                this.$element.attr("max").length &&
                (this.options.max = this.$element.attr("max")))),
          "string" == typeof this.$element.attr("pattern") &&
            this.$element.attr("pattern").length &&
            (this.options.regexp = this.$element.attr("pattern")));
      },
      addConstraints: function () {
        for (var t in this.options) {
          var e = {};
          ((e[t] = this.options[t]), this.addConstraint(e, !0, !1));
        }
      },
      addConstraint: function (t, e, i) {
        for (var o in t)
          ((o = o.toLowerCase()),
            "function" == typeof this.Validator.validators[o] &&
              ((this.constraints[o] = {
                name: o,
                requirements: t[o],
                valid: null,
              }),
              "required" === o && (this.isRequired = !0),
              this.addCustomConstraintMessage(o)));
        void 0 === e && this.bindValidationEvents();
      },
      updateConstraint: function (t, e) {
        for (var i in t)
          this.updtConstraint({ name: i, requirements: t[i], valid: null }, e);
      },
      updtConstraint: function (e, i) {
        ((this.constraints[e.name] = t.extend(!0, this.constraints[e.name], e)),
          "string" == typeof i && (this.Validator.messages[e.name] = i),
          this.bindValidationEvents());
      },
      removeConstraint: function (t) {
        t = t.toLowerCase();
        if (
          (delete this.constraints[t],
          "required" === t && (this.isRequired = !1),
          !this.hasConstraints())
        )
          return "ParsleyForm" == typeof this.getParent()
            ? void this.getParent().removeItem(this.$element)
            : void this.destroy();
        this.bindValidationEvents();
      },
      addCustomConstraintMessage: function (t) {
        var e =
          t +
          ("type" === t && void 0 !== this.options[t]
            ? this.options[t].charAt(0).toUpperCase() +
              this.options[t].substr(1)
            : "") +
          "Message";
        void 0 !== this.options[e] &&
          this.Validator.addMessage(
            "type" === t ? this.options[t] : t,
            this.options[e],
            "type" === t,
          );
      },
      bindValidationEvents: function () {
        ((this.valid = null),
          this.$element.addClass("parsley-validated"),
          this.$element.off("." + this.type),
          this.options.remote &&
            !new RegExp("change", "i").test(this.options.trigger) &&
            (this.options.trigger = this.options.trigger
              ? " change"
              : "change"));
        var e =
          (this.options.trigger ? this.options.trigger : "") +
          (new RegExp("key", "i").test(this.options.trigger) ? "" : " keyup");
        (this.$element.is("select") &&
          (e += new RegExp("change", "i").test(e) ? "" : " change"),
          (e = e.replace(/^\s+/g, "").replace(/\s+$/g, "")),
          this.$element.on(
            (e + " ").split(" ").join("." + this.type + " "),
            !1,
            t.proxy(this.eventValidation, this),
          ));
      },
      generateHash: function () {
        return "parsley-" + (Math.random() + "").substring(2);
      },
      getHash: function () {
        return this.hash;
      },
      getVal: function () {
        return void 0 !== this.$element.domApi().value
          ? this.$element.domApi().value
          : this.$element.val();
      },
      eventValidation: function (t) {
        var e = this.getVal();
        return (
          ("keyup" === t.type &&
            !/keyup/i.test(this.options.trigger) &&
            !this.validatedOnce) ||
          ("change" === t.type &&
            !/change/i.test(this.options.trigger) &&
            !this.validatedOnce) ||
          (!this.isRadioOrCheckbox &&
            this.getLength(e) < this.options.validationMinlength &&
            !this.validatedOnce) ||
          void this.validate()
        );
      },
      getLength: function (t) {
        return t && t.hasOwnProperty("length") ? t.length : 0;
      },
      isValid: function () {
        return this.validate(!1);
      },
      hasConstraints: function () {
        for (var t in this.constraints) return !0;
        return !1;
      },
      validate: function (t) {
        var e,
          i = this.getVal();
        return this.hasConstraints()
          ? this.$element.is(this.options.excluded)
            ? null
            : this.options.listeners.onFieldValidate(this.element, this) ||
                ("" === i && !this.isRequired)
              ? (this.UI.reset(), null)
              : this.needsValidation(i)
                ? ((e = this.applyValidators()),
                  (void 0 !== t ? t : this.options.showErrors) &&
                    this.manageValidationResult(),
                  e)
                : this.valid
          : null;
      },
      needsValidation: function (t) {
        return (
          !(
            !this.options.validateIfUnchanged &&
            null !== this.valid &&
            this.val === t &&
            this.validatedOnce
          ) && ((this.val = t), (this.validatedOnce = !0))
        );
      },
      applyValidators: function () {
        var t = null;
        for (var e in this.constraints) {
          var i = this.Validator.validators[
            this.constraints[e].name
          ]().validate(this.val, this.constraints[e].requirements, this);
          !1 === i
            ? ((t = !1), (this.constraints[e].valid = t))
            : !0 === i && ((this.constraints[e].valid = !0), (t = !1 !== t));
        }
        return (
          !1 === t
            ? this.options.listeners.onFieldError(
                this.element,
                this.constraints,
                this,
              )
            : !0 === t &&
              !1 ===
                this.options.listeners.onFieldSuccess(
                  this.element,
                  this.constraints,
                  this,
                ) &&
              (t = !1),
          t
        );
      },
      manageValidationResult: function () {
        var e = null,
          i = [];
        for (var o in this.constraints)
          !1 === this.constraints[o].valid
            ? (i.push(this.constraints[o]), (e = !1))
            : !0 === this.constraints[o].valid &&
              (this.UI.removeError(this.constraints[o].name), (e = !1 !== e));
        if (((this.valid = e), !0 === this.valid))
          return (
            this.UI.removeErrors(),
            this.UI.errorClassHandler
              .removeClass(this.options.errorClass)
              .addClass(this.options.successClass),
            !0
          );
        if (!1 === this.valid) {
          if (!0 === this.options.priorityEnabled) {
            for (var n = 0; n < i.length; n++)
              this.Validator.validators[i[n].name]().priority > 0 && (o = i[n]);
            this.UI.manageError(o);
          } else for (n = 0; n < i.length; n++) this.UI.manageError(i[n]);
          return (
            this.UI.errorClassHandler
              .removeClass(this.options.successClass)
              .addClass(this.options.errorClass),
            !1
          );
        }
        return (
          this.UI.ulError &&
            0 === t(this.ulError).children().length &&
            this.UI.removeErrors(),
          e
        );
      },
      addListener: function (t) {
        for (var e in t) this.options.listeners[e] = t[e];
      },
      destroy: function () {
        (this.$element.removeClass("parsley-validated"),
          this.UI.reset(),
          this.$element.off("." + this.type).removeData(this.type));
      },
    };
    var n = function (t, i, o) {
      (this.initMultiple(t, i),
        this.inherit(t, i),
        (this.Validator = new e(i)),
        this.init(t, o || "ParsleyFieldMultiple"));
    };
    n.prototype = {
      constructor: n,
      initMultiple: function (e, i) {
        ((this.element = e),
          (this.$element = t(e)),
          (this.group = i.group || !1),
          (this.hash = this.getName()),
          (this.siblings = this.group
            ? '[parsley-group="' + this.group + '"]'
            : 'input[name="' + this.$element.attr("name") + '"]'),
          (this.isRadioOrCheckbox = !0),
          (this.isRadio = this.$element.is("input[type=radio]")),
          (this.isCheckbox = this.$element.is("input[type=checkbox]")),
          (this.errorClassHandler =
            i.errors.classHandler(e, this.isRadioOrCheckbox) ||
            this.$element.parent()));
      },
      inherit: function (t, e) {
        var i = new o(t, e, "ParsleyFieldMultiple");
        for (var n in i) void 0 === this[n] && (this[n] = i[n]);
      },
      getName: function () {
        if (this.group) return "parsley-" + this.group;
        if (void 0 === this.$element.attr("name"))
          throw "A radio / checkbox input must have a parsley-group attribute or a name to be Parsley validated !";
        return (
          "parsley-" + this.$element.attr("name").replace(/(:|\.|\[|\])/g, "")
        );
      },
      getVal: function () {
        if (this.isRadio) return t(this.siblings + ":checked").val() || "";
        if (this.isCheckbox) {
          var e = [];
          return (
            t(this.siblings + ":checked").each(function () {
              e.push(t(this).val());
            }),
            e
          );
        }
      },
      bindValidationEvents: function () {
        ((this.valid = null),
          this.$element.addClass("parsley-validated"),
          this.$element.off("." + this.type));
        var e = this,
          i =
            (this.options.trigger ? this.options.trigger : "") +
            (new RegExp("change", "i").test(this.options.trigger)
              ? ""
              : " change");
        ((i = i.replace(/^\s+/g, "").replace(/\s+$/g, "")),
          t(this.siblings).each(function () {
            t(this).on(
              i.split(" ").join("." + e.type + " "),
              !1,
              t.proxy(e.eventValidation, e),
            );
          }));
      },
    };
    var s = function (t, e, i) {
      this.init(t, e, i || "parsleyForm");
    };
    ((s.prototype = {
      constructor: s,
      init: function (e, i, o) {
        ((this.type = o),
          (this.items = []),
          (this.$element = t(e)),
          (this.options = i));
        var n = this;
        (this.$element.find(i.inputs).each(function () {
          n.addItem(this);
        }),
          this.$element.on(
            "submit." + this.type,
            !1,
            t.proxy(this.validate, this),
          ));
      },
      addListener: function (t) {
        for (var e in t)
          if (new RegExp("Field").test(e))
            for (var i = 0; i < this.items.length; i++)
              this.items[i].addListener(t);
          else this.options.listeners[e] = t[e];
      },
      addItem: function (e) {
        if (t(e).is(this.options.excluded)) return !1;
        var i = t(e).parsley(this.options);
        (i.setParent(this), this.items.push(i));
      },
      removeItem: function (e) {
        for (var i = t(e).parsley(), o = 0; o < this.items.length; o++)
          if (this.items[o].hash === i.hash)
            return (this.items[o].destroy(), this.items.splice(o, 1), !0);
        return !1;
      },
      validate: function (e) {
        var i = !0;
        this.focusedField = !1;
        for (var o = 0; o < this.items.length; o++)
          void 0 !== this.items[o] &&
            !1 === this.items[o].validate() &&
            ((i = !1),
            ((!this.focusedField && "first" === this.options.focus) ||
              "last" === this.options.focus) &&
              (this.focusedField = this.items[o].$element));
        if (this.focusedField && !i)
          if (this.options.scrollDuration > 0) {
            var n = this,
              s = this.focusedField.offset().top - t(window).height() / 2;
            t("html, body").animate(
              { scrollTop: s },
              this.options.scrollDuration,
              function () {
                n.focusedField.focus();
              },
            );
          } else this.focusedField.focus();
        var a = this.options.listeners.onFormValidate(i, e, this);
        return void 0 !== a ? a : i;
      },
      isValid: function () {
        for (var t = 0; t < this.items.length; t++)
          if (!1 === this.items[t].isValid()) return !1;
        return !0;
      },
      removeErrors: function () {
        for (var t = 0; t < this.items.length; t++)
          this.items[t].parsley("reset");
      },
      destroy: function () {
        for (var t = 0; t < this.items.length; t++) this.items[t].destroy();
        this.$element.off("." + this.type).removeData(this.type);
      },
      reset: function () {
        for (var t = 0; t < this.items.length; t++) this.items[t].UI.reset();
      },
    }),
      (t.fn.parsley = function (e, i) {
        var a = t.extend(
            !0,
            {},
            t.fn.parsley.defaults,
            void 0 !== window.ParsleyConfig ? window.ParsleyConfig : {},
            e,
            this.domApi(),
          ),
          r = null;
        function l(r, l) {
          var d = t(r).data(l);
          if (!d) {
            switch (l) {
              case "parsleyForm":
                d = new s(r, a, "parsleyForm");
                break;
              case "parsleyField":
                d = new o(r, a, "parsleyField");
                break;
              case "parsleyFieldMultiple":
                d = new n(r, a, "parsleyFieldMultiple");
                break;
              default:
                return;
            }
            t(r).data(l, d);
          }
          if ("string" == typeof e && "function" == typeof d[e]) {
            var c = d[e](i);
            return void 0 !== c ? c : t(r);
          }
          return d;
        }
        return (
          t(this).is("form") || void 0 !== t(this).domApi().bind
            ? (r = l(t(this), "parsleyForm"))
            : t(this).is(a.inputs) &&
              (r = l(
                t(this),
                t(this).is("input[type=radio], input[type=checkbox]")
                  ? "parsleyFieldMultiple"
                  : "parsleyField",
              )),
          "function" == typeof i ? i() : r
        );
      }),
      (t.fn.parsley.Constructor = s),
      t(window).on("load", function () {
        t("[parsley-validate]").each(function () {
          t(this).parsley();
        });
      }),
      (t.fn.domApi = function () {
        var e = {};
        return (
          t.each(this[0].attributes, function () {
            this.specified &&
              /^parsley-/i.test(this.name) &&
              (e[r(this.name.replace("parsley-", ""))] = a(this.value));
          }),
          e
        );
      }));
    var a = function (e) {
        var i;
        try {
          return e
            ? "true" == e ||
                ("false" != e &&
                  ("null" == e
                    ? null
                    : isNaN((i = Number(e)))
                      ? /^[\[\{]/.test(e)
                        ? t.parseJSON(e)
                        : e
                      : i))
            : e;
        } catch (t) {
          return e;
        }
      },
      r = function (t) {
        return t.replace(/-+(.)?/g, function (t, e) {
          return e ? e.toUpperCase() : "";
        });
      };
    t.fn.parsley.defaults = {
      inputs: "input, textarea, select",
      excluded: "input[type=hidden], input[type=file], :disabled",
      priorityEnabled: !0,
      trigger: !1,
      animate: !0,
      animateDuration: 300,
      scrollDuration: 500,
      focus: "first",
      validationMinlength: 3,
      successClass: "parsley-success",
      errorClass: "parsley-error",
      errorMessage: !1,
      validators: {},
      showErrors: !0,
      messages: {},
      validateIfUnchanged: !1,
      errors: {
        classHandler: function (t, e) {},
        container: function (t, e) {},
        errorsWrapper: "<ul></ul>",
        errorElem: "<li></li>",
      },
      listeners: {
        onFieldValidate: function (t, e) {
          return !1;
        },
        onFormValidate: function (t, e, i) {},
        onFieldError: function (t, e, i) {},
        onFieldSuccess: function (t, e, i) {},
      },
    };
  })(window.jQuery || window.Zepto),
  (function (t) {
    "use strict";
    for (
      var e,
        i,
        o = {},
        n = function () {},
        s = "memory".split(","),
        a =
          "assert,clear,count,debug,dir,dirxml,error,exception,group,groupCollapsed,groupEnd,info,log,markTimeline,profile,profiles,profileEnd,show,table,time,timeEnd,timeline,timelineEnd,timeStamp,trace,warn".split(
            ",",
          );
      (e = s.pop());
    )
      t[e] = t[e] || o;
    for (; (i = a.pop()); ) t[i] = t[i] || n;
  })((this.console = this.console || {})),
  window.matchMedia ||
    (window.matchMedia = (function () {
      "use strict";
      var t = window.styleMedia || window.media;
      if (!t) {
        var e,
          i = document.createElement("style"),
          o = document.getElementsByTagName("script")[0];
        ((i.type = "text/css"),
          (i.id = "matchmediajs-test"),
          o.parentNode.insertBefore(i, o),
          (e =
            ("getComputedStyle" in window &&
              window.getComputedStyle(i, null)) ||
            i.currentStyle),
          (t = {
            matchMedium: function (t) {
              var o = "@media " + t + "{ #matchmediajs-test { width: 1px; } }";
              return (
                i.styleSheet ? (i.styleSheet.cssText = o) : (i.textContent = o),
                "1px" === e.width
              );
            },
          }));
      }
      return function (e) {
        return { matches: t.matchMedium(e || "all"), media: e || "all" };
      };
    })()),
  (function () {
    if (window.matchMedia && window.matchMedia("all").addListener) return !1;
    var t = window.matchMedia,
      e = t("only all").matches,
      i = !1,
      o = 0,
      n = [],
      s = function (e) {
        (clearTimeout(o),
          (o = setTimeout(function () {
            for (var e = 0, i = n.length; e < i; e++) {
              var o = n[e].mql,
                s = n[e].listeners || [],
                a = t(o.media).matches;
              if (a !== o.matches) {
                o.matches = a;
                for (var r = 0, l = s.length; r < l; r++) s[r].call(window, o);
              }
            }
          }, 30)));
      };
    window.matchMedia = function (o) {
      var a = t(o),
        r = [],
        l = 0;
      return (
        (a.addListener = function (t) {
          e &&
            (i || ((i = !0), window.addEventListener("resize", s, !0)),
            0 === l && (l = n.push({ mql: a, listeners: r })),
            r.push(t));
        }),
        (a.removeListener = function (t) {
          for (var e = 0, i = r.length; e < i; e++)
            r[e] === t && r.splice(e, 1);
        }),
        a
      );
    };
  })(),
  (function (t, e, i) {
    var o = window.matchMedia;
    "undefined" != typeof module && module.exports
      ? (module.exports = i(o))
      : "function" == typeof define && define.amd
        ? define(function () {
            return (e[t] = i(o));
          })
        : (e[t] = i(o));
  })("enquire", this, function (t) {
    "use strict";
    function e(t, e) {
      for (var i = 0, o = t.length; o > i && !1 !== e(t[i], i); i++);
    }
    function i(t) {
      return "function" == typeof t;
    }
    function o(t) {
      ((this.options = t), !t.deferSetup && this.setup());
    }
    function n(e, i) {
      ((this.query = e),
        (this.isUnconditional = i),
        (this.handlers = []),
        (this.mql = t(e)));
      var o = this;
      ((this.listener = function (t) {
        ((o.mql = t), o.assess());
      }),
        this.mql.addListener(this.listener));
    }
    function s() {
      if (!t)
        throw new Error(
          "matchMedia not present, legacy browsers require a polyfill",
        );
      ((this.queries = {}), (this.browserIsIncapable = !t("only all").matches));
    }
    return (
      (o.prototype = {
        setup: function () {
          (this.options.setup && this.options.setup(), (this.initialised = !0));
        },
        on: function () {
          (!this.initialised && this.setup(),
            this.options.match && this.options.match());
        },
        off: function () {
          this.options.unmatch && this.options.unmatch();
        },
        destroy: function () {
          this.options.destroy ? this.options.destroy() : this.off();
        },
        equals: function (t) {
          return this.options === t || this.options.match === t;
        },
      }),
      (n.prototype = {
        addHandler: function (t) {
          var e = new o(t);
          (this.handlers.push(e), this.matches() && e.on());
        },
        removeHandler: function (t) {
          var i = this.handlers;
          e(i, function (e, o) {
            return e.equals(t) ? (e.destroy(), !i.splice(o, 1)) : void 0;
          });
        },
        matches: function () {
          return this.mql.matches || this.isUnconditional;
        },
        clear: function () {
          (e(this.handlers, function (t) {
            t.destroy();
          }),
            this.mql.removeListener(this.listener),
            (this.handlers.length = 0));
        },
        assess: function () {
          var t = this.matches() ? "on" : "off";
          e(this.handlers, function (e) {
            e[t]();
          });
        },
      }),
      (s.prototype = {
        register: function (t, o, s) {
          var a = this.queries,
            r = s && this.browserIsIncapable;
          return (
            a[t] || (a[t] = new n(t, r)),
            i(o) && (o = { match: o }),
            (function (t) {
              return "[object Array]" === Object.prototype.toString.apply(t);
            })(o) || (o = [o]),
            e(o, function (e) {
              (i(e) && (e = { match: e }), a[t].addHandler(e));
            }),
            this
          );
        },
        unregister: function (t, e) {
          var i = this.queries[t];
          return (
            i && (e ? i.removeHandler(e) : (i.clear(), delete this.queries[t])),
            this
          );
        },
      }),
      new s()
    );
  }),
  (function (t) {
    t.fn.extend({
      customSelect: function (e) {
        if (void 0 === document.body.style.maxHeight) return this;
        var i = (e = t.extend(
            { customClass: "customSelect", mapClass: !0, mapStyle: !0 },
            e,
          )).customClass,
          o = function (e, i) {
            var o = e.find(":selected"),
              s = i.children(":first"),
              a = o.html() || "&nbsp;";
            (s.html(a),
              o.attr("disabled")
                ? i.addClass(n("DisabledOption"))
                : i.removeClass(n("DisabledOption")),
              setTimeout(function () {
                (i.removeClass(n("Open")),
                  t(document).off("mouseup.customSelect"));
              }, 60));
          },
          n = function (t) {
            return i + t;
          };
        return this.each(function () {
          var s = t(this),
            a = t("<span />").addClass(n("Inner")),
            r = t("<span />");
          (s.after(r.append(a)),
            r.addClass(i),
            e.mapClass && r.addClass(s.attr("class")),
            e.mapStyle && r.attr("style", s.attr("style")),
            s
              .addClass("hasCustomSelect")
              .on("render.customSelect", function () {
                (o(s, r), s.css("width", ""));
                var t =
                  parseInt(s.outerWidth(), 10) -
                  (parseInt(r.outerWidth(), 10) - parseInt(r.width(), 10));
                r.css({ display: "inline-block" });
                var e = r.outerHeight();
                (s.attr("disabled")
                  ? r.addClass(n("Disabled"))
                  : r.removeClass(n("Disabled")),
                  a.css({ width: t, display: "inline-block" }),
                  s.css({
                    "-webkit-appearance": "menulist-button",
                    width: r.outerWidth(),
                    position: "absolute",
                    opacity: 0,
                    height: e,
                    fontSize: r.css("font-size"),
                  }));
              })
              .on("change.customSelect", function () {
                (r.addClass(n("Changed")), o(s, r));
              })
              .on("keyup.customSelect", function (t) {
                r.hasClass(n("Open"))
                  ? (13 != t.which && 27 != t.which) || o(s, r)
                  : (s.trigger("blur.customSelect"),
                    s.trigger("focus.customSelect"));
              })
              .on("mousedown.customSelect", function () {
                r.removeClass(n("Changed"));
              })
              .on("mouseup.customSelect", function (e) {
                r.hasClass(n("Open")) ||
                  (t("." + n("Open")).not(r).length > 0 &&
                  "undefined" != typeof InstallTrigger
                    ? s.trigger("focus.customSelect")
                    : (r.addClass(n("Open")),
                      e.stopPropagation(),
                      t(document).one("mouseup.customSelect", function (e) {
                        e.target != s.get(0) &&
                        t.inArray(e.target, s.find("*").get()) < 0
                          ? s.trigger("blur.customSelect")
                          : o(s, r);
                      })));
              })
              .on("focus.customSelect", function () {
                r.removeClass(n("Changed")).addClass(n("Focus"));
              })
              .on("blur.customSelect", function () {
                r.removeClass(n("Focus") + " " + n("Open"));
              })
              .on("mouseenter.customSelect", function () {
                r.addClass(n("Hover"));
              })
              .on("mouseleave.customSelect", function () {
                r.removeClass(n("Hover"));
              })
              .trigger("render.customSelect"));
        });
      },
    });
  })(jQuery),
  (function (t) {
    "use strict";
    "function" == typeof define && define.amd
      ? define(["jquery"], t)
      : "undefined" != typeof exports
        ? (module.exports = t(require("jquery")))
        : t(jQuery);
  })(function (t) {
    "use strict";
    var e = window.Slick || {};
    (((e = (function () {
      var e = 0;
      return function (i, o) {
        var n,
          s = this;
        ((s.defaults = {
          accessibility: !0,
          adaptiveHeight: !1,
          appendArrows: t(i),
          appendDots: t(i),
          arrows: !0,
          asNavFor: null,
          prevArrow:
            '<button type="button" data-role="none" class="slick-prev"><i class="icon-angle-left"></i>Previous</button>',
          nextArrow:
            '<button type="button" data-role="none" class="slick-next"><i class="icon-angle-right"></i>Next</button>',
          autoplay: !1,
          autoplaySpeed: 3e3,
          centerMode: !1,
          centerPadding: "50px",
          cssEase: "ease",
          customPaging: function (e, i) {
            return t('<button type="button" />').text(i + 1);
          },
          dots: !1,
          dotsClass: "slick-dots",
          draggable: !0,
          easing: "linear",
          edgeFriction: 0.35,
          fade: !1,
          focusOnSelect: !1,
          focusOnChange: !1,
          infinite: !0,
          initialSlide: 0,
          lazyLoad: "ondemand",
          mobileFirst: !1,
          pauseOnHover: !0,
          pauseOnFocus: !0,
          pauseOnDotsHover: !1,
          respondTo: "window",
          responsive: null,
          rows: 1,
          rtl: !1,
          slide: "",
          slidesPerRow: 1,
          slidesToShow: 1,
          slidesToScroll: 1,
          speed: 500,
          swipe: !0,
          swipeToSlide: !1,
          touchMove: !0,
          touchThreshold: 5,
          useCSS: !0,
          useTransform: !0,
          variableWidth: !1,
          vertical: !1,
          verticalSwiping: !1,
          waitForAnimate: !0,
          zIndex: 1e3,
        }),
          (s.initials = {
            animating: !1,
            dragging: !1,
            autoPlayTimer: null,
            currentDirection: 0,
            currentLeft: null,
            currentSlide: 0,
            direction: 1,
            $dots: null,
            listWidth: null,
            listHeight: null,
            loadIndex: 0,
            $nextArrow: null,
            $prevArrow: null,
            scrolling: !1,
            slideCount: null,
            slideWidth: null,
            $slideTrack: null,
            $slides: null,
            sliding: !1,
            slideOffset: 0,
            swipeLeft: null,
            swiping: !1,
            $list: null,
            touchObject: {},
            transformsEnabled: !1,
            unslicked: !1,
          }),
          t.extend(s, s.initials),
          (s.activeBreakpoint = null),
          (s.animType = null),
          (s.animProp = null),
          (s.breakpoints = []),
          (s.breakpointSettings = []),
          (s.cssTransitions = !1),
          (s.focussed = !1),
          (s.interrupted = !1),
          (s.hidden = "hidden"),
          (s.paused = !0),
          (s.positionProp = null),
          (s.respondTo = null),
          (s.rowCount = 1),
          (s.shouldClick = !0),
          (s.$slider = t(i)),
          (s.$slidesCache = null),
          (s.transformType = null),
          (s.transitionType = null),
          (s.visibilityChange = "visibilitychange"),
          (s.windowWidth = 0),
          (s.windowTimer = null),
          (n = t(i).data("slick") || {}),
          (s.options = t.extend({}, s.defaults, o, n)),
          (s.currentSlide = s.options.initialSlide),
          (s.originalSettings = s.options),
          void 0 !== document.mozHidden
            ? ((s.hidden = "mozHidden"),
              (s.visibilityChange = "mozvisibilitychange"))
            : void 0 !== document.webkitHidden &&
              ((s.hidden = "webkitHidden"),
              (s.visibilityChange = "webkitvisibilitychange")),
          (s.autoPlay = t.proxy(s.autoPlay, s)),
          (s.autoPlayClear = t.proxy(s.autoPlayClear, s)),
          (s.autoPlayIterator = t.proxy(s.autoPlayIterator, s)),
          (s.changeSlide = t.proxy(s.changeSlide, s)),
          (s.clickHandler = t.proxy(s.clickHandler, s)),
          (s.selectHandler = t.proxy(s.selectHandler, s)),
          (s.setPosition = t.proxy(s.setPosition, s)),
          (s.swipeHandler = t.proxy(s.swipeHandler, s)),
          (s.dragHandler = t.proxy(s.dragHandler, s)),
          (s.keyHandler = t.proxy(s.keyHandler, s)),
          (s.instanceUid = e++),
          (s.htmlExpr = /^(?:\s*(<[\w\W]+>)[^>]*)$/),
          s.registerBreakpoints(),
          s.init(!0));
      };
    })()).prototype.activateADA = function () {
      this.$slideTrack
        .find(".slick-active")
        .attr({ "aria-hidden": "false" })
        .find("a, input, button, select")
        .attr({ tabindex: "0" });
    }),
      (e.prototype.addSlide = e.prototype.slickAdd =
        function (e, i, o) {
          var n = this;
          if ("boolean" == typeof i) ((o = i), (i = null));
          else if (i < 0 || i >= n.slideCount) return !1;
          (n.unload(),
            "number" == typeof i
              ? 0 === i && 0 === n.$slides.length
                ? t(e).appendTo(n.$slideTrack)
                : o
                  ? t(e).insertBefore(n.$slides.eq(i))
                  : t(e).insertAfter(n.$slides.eq(i))
              : !0 === o
                ? t(e).prependTo(n.$slideTrack)
                : t(e).appendTo(n.$slideTrack),
            (n.$slides = n.$slideTrack.children(this.options.slide)),
            n.$slideTrack.children(this.options.slide).detach(),
            n.$slideTrack.append(n.$slides),
            n.$slides.each(function (e, i) {
              t(i).attr("data-slick-index", e);
            }),
            (n.$slidesCache = n.$slides),
            n.reinit());
        }),
      (e.prototype.animateHeight = function () {
        var t = this;
        if (
          1 === t.options.slidesToShow &&
          !0 === t.options.adaptiveHeight &&
          !1 === t.options.vertical
        ) {
          var e = t.$slides.eq(t.currentSlide).outerHeight(!0);
          t.$list.animate({ height: e }, t.options.speed);
        }
      }),
      (e.prototype.animateSlide = function (e, i) {
        var o = {},
          n = this;
        (n.animateHeight(),
          !0 === n.options.rtl && !1 === n.options.vertical && (e = -e),
          !1 === n.transformsEnabled
            ? !1 === n.options.vertical
              ? n.$slideTrack.animate(
                  { left: e },
                  n.options.speed,
                  n.options.easing,
                  i,
                )
              : n.$slideTrack.animate(
                  { top: e },
                  n.options.speed,
                  n.options.easing,
                  i,
                )
            : !1 === n.cssTransitions
              ? (!0 === n.options.rtl && (n.currentLeft = -n.currentLeft),
                t({ animStart: n.currentLeft }).animate(
                  { animStart: e },
                  {
                    duration: n.options.speed,
                    easing: n.options.easing,
                    step: function (t) {
                      ((t = Math.ceil(t)),
                        !1 === n.options.vertical
                          ? ((o[n.animType] = "translate(" + t + "px, 0px)"),
                            n.$slideTrack.css(o))
                          : ((o[n.animType] = "translate(0px," + t + "px)"),
                            n.$slideTrack.css(o)));
                    },
                    complete: function () {
                      i && i.call();
                    },
                  },
                ))
              : (n.applyTransition(),
                (e = Math.ceil(e)),
                !1 === n.options.vertical
                  ? (o[n.animType] = "translate3d(" + e + "px, 0px, 0px)")
                  : (o[n.animType] = "translate3d(0px," + e + "px, 0px)"),
                n.$slideTrack.css(o),
                i &&
                  setTimeout(function () {
                    (n.disableTransition(), i.call());
                  }, n.options.speed)));
      }),
      (e.prototype.getNavTarget = function () {
        var e = this.options.asNavFor;
        return (e && null !== e && (e = t(e).not(this.$slider)), e);
      }),
      (e.prototype.asNavFor = function (e) {
        var i = this.getNavTarget();
        null !== i &&
          "object" == typeof i &&
          i.each(function () {
            var i = t(this).slick("getSlick");
            i.unslicked || i.slideHandler(e, !0);
          });
      }),
      (e.prototype.applyTransition = function (t) {
        var e = this,
          i = {};
        (!1 === e.options.fade
          ? (i[e.transitionType] =
              e.transformType +
              " " +
              e.options.speed +
              "ms " +
              e.options.cssEase)
          : (i[e.transitionType] =
              "opacity " + e.options.speed + "ms " + e.options.cssEase),
          !1 === e.options.fade
            ? e.$slideTrack.css(i)
            : e.$slides.eq(t).css(i));
      }),
      (e.prototype.autoPlay = function () {
        var t = this;
        (t.autoPlayClear(),
          t.slideCount > t.options.slidesToShow &&
            (t.autoPlayTimer = setInterval(
              t.autoPlayIterator,
              t.options.autoplaySpeed,
            )));
      }),
      (e.prototype.autoPlayClear = function () {
        this.autoPlayTimer && clearInterval(this.autoPlayTimer);
      }),
      (e.prototype.autoPlayIterator = function () {
        var t = this,
          e = t.currentSlide + t.options.slidesToScroll;
        t.paused ||
          t.interrupted ||
          t.focussed ||
          (!1 === t.options.infinite &&
            (1 === t.direction && t.currentSlide + 1 === t.slideCount - 1
              ? (t.direction = 0)
              : 0 === t.direction &&
                ((e = t.currentSlide - t.options.slidesToScroll),
                t.currentSlide - 1 == 0 && (t.direction = 1))),
          t.slideHandler(e));
      }),
      (e.prototype.buildArrows = function () {
        var e = this;
        !0 === e.options.arrows &&
          ((e.$prevArrow = t(e.options.prevArrow).addClass("slick-arrow")),
          (e.$nextArrow = t(e.options.nextArrow).addClass("slick-arrow")),
          e.slideCount > e.options.slidesToShow
            ? (e.$prevArrow
                .removeClass("slick-hidden")
                .removeAttr("aria-hidden tabindex"),
              e.$nextArrow
                .removeClass("slick-hidden")
                .removeAttr("aria-hidden tabindex"),
              e.htmlExpr.test(e.options.prevArrow) &&
                e.$prevArrow.prependTo(e.options.appendArrows),
              e.htmlExpr.test(e.options.nextArrow) &&
                e.$nextArrow.appendTo(e.options.appendArrows),
              !0 !== e.options.infinite &&
                e.$prevArrow
                  .addClass("slick-disabled")
                  .attr("aria-disabled", "true"))
            : e.$prevArrow
                .add(e.$nextArrow)
                .addClass("slick-hidden")
                .attr({ "aria-disabled": "true", tabindex: "-1" }));
      }),
      (e.prototype.buildDots = function () {
        var e,
          i,
          o = this;
        if (!0 === o.options.dots) {
          for (
            o.$slider.addClass("slick-dotted"),
              i = t("<ul />").addClass(o.options.dotsClass),
              e = 0;
            e <= o.getDotCount();
            e += 1
          )
            i.append(
              t("<li />").append(o.options.customPaging.call(this, o, e)),
            );
          ((o.$dots = i.appendTo(o.options.appendDots)),
            o.$dots.find("li").first().addClass("slick-active"));
        }
      }),
      (e.prototype.buildOut = function () {
        var e = this;
        ((e.$slides = e.$slider
          .children(e.options.slide + ":not(.slick-cloned)")
          .addClass("slick-slide")),
          (e.slideCount = e.$slides.length),
          e.$slides.each(function (e, i) {
            t(i)
              .attr("data-slick-index", e)
              .data("originalStyling", t(i).attr("style") || "");
          }),
          e.$slider.addClass("slick-slider"),
          (e.$slideTrack =
            0 === e.slideCount
              ? t('<div class="slick-track"/>').appendTo(e.$slider)
              : e.$slides.wrapAll('<div class="slick-track"/>').parent()),
          (e.$list = e.$slideTrack.wrap('<div class="slick-list"/>').parent()),
          e.$slideTrack.css("opacity", 0),
          (!0 !== e.options.centerMode && !0 !== e.options.swipeToSlide) ||
            (e.options.slidesToScroll = 1),
          t("img[data-lazy]", e.$slider).not("[src]").addClass("slick-loading"),
          e.setupInfinite(),
          e.buildArrows(),
          e.buildDots(),
          e.updateDots(),
          e.setSlideClasses(
            "number" == typeof e.currentSlide ? e.currentSlide : 0,
          ),
          !0 === e.options.draggable && e.$list.addClass("draggable"));
      }),
      (e.prototype.buildRows = function () {
        var t,
          e,
          i,
          o,
          n,
          s,
          a,
          r = this;
        if (
          ((o = document.createDocumentFragment()),
          (s = r.$slider.children()),
          r.options.rows > 1)
        ) {
          for (
            a = r.options.slidesPerRow * r.options.rows,
              n = Math.ceil(s.length / a),
              t = 0;
            t < n;
            t++
          ) {
            var l = document.createElement("div");
            for (e = 0; e < r.options.rows; e++) {
              var d = document.createElement("div");
              for (i = 0; i < r.options.slidesPerRow; i++) {
                var c = t * a + (e * r.options.slidesPerRow + i);
                s.get(c) && d.appendChild(s.get(c));
              }
              l.appendChild(d);
            }
            o.appendChild(l);
          }
          (r.$slider.empty().append(o),
            r.$slider
              .children()
              .children()
              .children()
              .css({
                width: 100 / r.options.slidesPerRow + "%",
                display: "inline-block",
              }));
        }
      }),
      (e.prototype.checkResponsive = function (e, i) {
        var o,
          n,
          s,
          a = this,
          r = !1,
          l = a.$slider.width(),
          d = window.innerWidth || t(window).width();
        if (
          ("window" === a.respondTo
            ? (s = d)
            : "slider" === a.respondTo
              ? (s = l)
              : "min" === a.respondTo && (s = Math.min(d, l)),
          a.options.responsive &&
            a.options.responsive.length &&
            null !== a.options.responsive)
        ) {
          for (o in ((n = null), a.breakpoints))
            a.breakpoints.hasOwnProperty(o) &&
              (!1 === a.originalSettings.mobileFirst
                ? s < a.breakpoints[o] && (n = a.breakpoints[o])
                : s > a.breakpoints[o] && (n = a.breakpoints[o]));
          (null !== n
            ? null !== a.activeBreakpoint
              ? (n !== a.activeBreakpoint || i) &&
                ((a.activeBreakpoint = n),
                "unslick" === a.breakpointSettings[n]
                  ? a.unslick(n)
                  : ((a.options = t.extend(
                      {},
                      a.originalSettings,
                      a.breakpointSettings[n],
                    )),
                    !0 === e && (a.currentSlide = a.options.initialSlide),
                    a.refresh(e)),
                (r = n))
              : ((a.activeBreakpoint = n),
                "unslick" === a.breakpointSettings[n]
                  ? a.unslick(n)
                  : ((a.options = t.extend(
                      {},
                      a.originalSettings,
                      a.breakpointSettings[n],
                    )),
                    !0 === e && (a.currentSlide = a.options.initialSlide),
                    a.refresh(e)),
                (r = n))
            : null !== a.activeBreakpoint &&
              ((a.activeBreakpoint = null),
              (a.options = a.originalSettings),
              !0 === e && (a.currentSlide = a.options.initialSlide),
              a.refresh(e),
              (r = n)),
            e || !1 === r || a.$slider.trigger("breakpoint", [a, r]));
        }
      }),
      (e.prototype.changeSlide = function (e, i) {
        var o,
          n,
          s = this,
          a = t(e.currentTarget);
        switch (
          (a.is("a") && e.preventDefault(),
          a.is("li") || (a = a.closest("li")),
          (o =
            s.slideCount % s.options.slidesToScroll != 0
              ? 0
              : (s.slideCount - s.currentSlide) % s.options.slidesToScroll),
          e.data.message)
        ) {
          case "previous":
            ((n =
              0 === o ? s.options.slidesToScroll : s.options.slidesToShow - o),
              s.slideCount > s.options.slidesToShow &&
                s.slideHandler(s.currentSlide - n, !1, i));
            break;
          case "next":
            ((n = 0 === o ? s.options.slidesToScroll : o),
              s.slideCount > s.options.slidesToShow &&
                s.slideHandler(s.currentSlide + n, !1, i));
            break;
          case "index":
            var r =
              0 === e.data.index
                ? 0
                : e.data.index || a.index() * s.options.slidesToScroll;
            (s.slideHandler(s.checkNavigable(r), !1, i),
              a.children().trigger("focus"));
            break;
          default:
            return;
        }
      }),
      (e.prototype.checkNavigable = function (t) {
        var e, i;
        if (((i = 0), t > (e = this.getNavigableIndexes())[e.length - 1]))
          t = e[e.length - 1];
        else
          for (var o in e) {
            if (t < e[o]) {
              t = i;
              break;
            }
            i = e[o];
          }
        return t;
      }),
      (e.prototype.cleanUpEvents = function () {
        var e = this;
        (e.options.dots &&
          null !== e.$dots &&
          (t("li", e.$dots)
            .off("click.slick", e.changeSlide)
            .off("mouseenter.slick", t.proxy(e.interrupt, e, !0))
            .off("mouseleave.slick", t.proxy(e.interrupt, e, !1)),
          !0 === e.options.accessibility &&
            e.$dots.off("keydown.slick", e.keyHandler)),
          e.$slider.off("focus.slick blur.slick"),
          !0 === e.options.arrows &&
            e.slideCount > e.options.slidesToShow &&
            (e.$prevArrow && e.$prevArrow.off("click.slick", e.changeSlide),
            e.$nextArrow && e.$nextArrow.off("click.slick", e.changeSlide),
            !0 === e.options.accessibility &&
              (e.$prevArrow && e.$prevArrow.off("keydown.slick", e.keyHandler),
              e.$nextArrow && e.$nextArrow.off("keydown.slick", e.keyHandler))),
          e.$list.off("touchstart.slick mousedown.slick", e.swipeHandler),
          e.$list.off("touchmove.slick mousemove.slick", e.swipeHandler),
          e.$list.off("touchend.slick mouseup.slick", e.swipeHandler),
          e.$list.off("touchcancel.slick mouseleave.slick", e.swipeHandler),
          e.$list.off("click.slick", e.clickHandler),
          t(document).off(e.visibilityChange, e.visibility),
          e.cleanUpSlideEvents(),
          !0 === e.options.accessibility &&
            e.$list.off("keydown.slick", e.keyHandler),
          !0 === e.options.focusOnSelect &&
            t(e.$slideTrack).children().off("click.slick", e.selectHandler),
          t(window).off(
            "orientationchange.slick.slick-" + e.instanceUid,
            e.orientationChange,
          ),
          t(window).off("resize.slick.slick-" + e.instanceUid, e.resize),
          t("[draggable!=true]", e.$slideTrack).off(
            "dragstart",
            e.preventDefault,
          ),
          t(window).off("load.slick.slick-" + e.instanceUid, e.setPosition));
      }),
      (e.prototype.cleanUpSlideEvents = function () {
        var e = this;
        (e.$list.off("mouseenter.slick", t.proxy(e.interrupt, e, !0)),
          e.$list.off("mouseleave.slick", t.proxy(e.interrupt, e, !1)));
      }),
      (e.prototype.cleanUpRows = function () {
        var t,
          e = this;
        e.options.rows > 1 &&
          ((t = e.$slides.children().children()).removeAttr("style"),
          e.$slider.empty().append(t));
      }),
      (e.prototype.clickHandler = function (t) {
        !1 === this.shouldClick &&
          (t.stopImmediatePropagation(),
          t.stopPropagation(),
          t.preventDefault());
      }),
      (e.prototype.destroy = function (e) {
        var i = this;
        (i.autoPlayClear(),
          (i.touchObject = {}),
          i.cleanUpEvents(),
          t(".slick-cloned", i.$slider).detach(),
          i.$dots && i.$dots.remove(),
          i.$prevArrow &&
            i.$prevArrow.length &&
            (i.$prevArrow
              .removeClass("slick-disabled slick-arrow slick-hidden")
              .removeAttr("aria-hidden aria-disabled tabindex")
              .css("display", ""),
            i.htmlExpr.test(i.options.prevArrow) && i.$prevArrow.remove()),
          i.$nextArrow &&
            i.$nextArrow.length &&
            (i.$nextArrow
              .removeClass("slick-disabled slick-arrow slick-hidden")
              .removeAttr("aria-hidden aria-disabled tabindex")
              .css("display", ""),
            i.htmlExpr.test(i.options.nextArrow) && i.$nextArrow.remove()),
          i.$slides &&
            (i.$slides
              .removeClass(
                "slick-slide slick-active slick-center slick-visible slick-current",
              )
              .removeAttr("aria-hidden")
              .removeAttr("data-slick-index")
              .each(function () {
                t(this).attr("style", t(this).data("originalStyling"));
              }),
            i.$slideTrack.children(this.options.slide).detach(),
            i.$slideTrack.detach(),
            i.$list.detach(),
            i.$slider.append(i.$slides)),
          i.cleanUpRows(),
          i.$slider.removeClass("slick-slider"),
          i.$slider.removeClass("slick-initialized"),
          i.$slider.removeClass("slick-dotted"),
          (i.unslicked = !0),
          e || i.$slider.trigger("destroy", [i]));
      }),
      (e.prototype.disableTransition = function (t) {
        var e = this,
          i = {};
        ((i[e.transitionType] = ""),
          !1 === e.options.fade
            ? e.$slideTrack.css(i)
            : e.$slides.eq(t).css(i));
      }),
      (e.prototype.fadeSlide = function (t, e) {
        var i = this;
        !1 === i.cssTransitions
          ? (i.$slides.eq(t).css({ zIndex: i.options.zIndex }),
            i.$slides
              .eq(t)
              .animate({ opacity: 1 }, i.options.speed, i.options.easing, e))
          : (i.applyTransition(t),
            i.$slides.eq(t).css({ opacity: 1, zIndex: i.options.zIndex }),
            e &&
              setTimeout(function () {
                (i.disableTransition(t), e.call());
              }, i.options.speed));
      }),
      (e.prototype.fadeSlideOut = function (t) {
        var e = this;
        !1 === e.cssTransitions
          ? e.$slides
              .eq(t)
              .animate(
                { opacity: 0, zIndex: e.options.zIndex - 2 },
                e.options.speed,
                e.options.easing,
              )
          : (e.applyTransition(t),
            e.$slides.eq(t).css({ opacity: 0, zIndex: e.options.zIndex - 2 }));
      }),
      (e.prototype.filterSlides = e.prototype.slickFilter =
        function (t) {
          var e = this;
          null !== t &&
            ((e.$slidesCache = e.$slides),
            e.unload(),
            e.$slideTrack.children(this.options.slide).detach(),
            e.$slidesCache.filter(t).appendTo(e.$slideTrack),
            e.reinit());
        }),
      (e.prototype.focusHandler = function () {
        var e = this;
        e.$slider
          .off("focus.slick blur.slick")
          .on("focus.slick blur.slick", "*", function (i) {
            i.stopImmediatePropagation();
            var o = t(this);
            setTimeout(function () {
              e.options.pauseOnFocus &&
                ((e.focussed = o.is(":focus")), e.autoPlay());
            }, 0);
          });
      }),
      (e.prototype.getCurrent = e.prototype.slickCurrentSlide =
        function () {
          return this.currentSlide;
        }),
      (e.prototype.getDotCount = function () {
        var t = this,
          e = 0,
          i = 0,
          o = 0;
        if (!0 === t.options.infinite)
          if (t.slideCount <= t.options.slidesToShow) ++o;
          else
            for (; e < t.slideCount; )
              (++o,
                (e = i + t.options.slidesToScroll),
                (i +=
                  t.options.slidesToScroll <= t.options.slidesToShow
                    ? t.options.slidesToScroll
                    : t.options.slidesToShow));
        else if (!0 === t.options.centerMode) o = t.slideCount;
        else if (t.options.asNavFor)
          for (; e < t.slideCount; )
            (++o,
              (e = i + t.options.slidesToScroll),
              (i +=
                t.options.slidesToScroll <= t.options.slidesToShow
                  ? t.options.slidesToScroll
                  : t.options.slidesToShow));
        else
          o =
            1 +
            Math.ceil(
              (t.slideCount - t.options.slidesToShow) /
                t.options.slidesToScroll,
            );
        return o - 1;
      }),
      (e.prototype.getLeft = function (t) {
        var e,
          i,
          o,
          n,
          s = this,
          a = 0;
        return (
          (s.slideOffset = 0),
          (i = s.$slides.first().outerHeight(!0)),
          !0 === s.options.infinite
            ? (s.slideCount > s.options.slidesToShow &&
                ((s.slideOffset = s.slideWidth * s.options.slidesToShow * -1),
                (n = -1),
                !0 === s.options.vertical &&
                  !0 === s.options.centerMode &&
                  (2 === s.options.slidesToShow
                    ? (n = -1.5)
                    : 1 === s.options.slidesToShow && (n = -2)),
                (a = i * s.options.slidesToShow * n)),
              s.slideCount % s.options.slidesToScroll != 0 &&
                t + s.options.slidesToScroll > s.slideCount &&
                s.slideCount > s.options.slidesToShow &&
                (t > s.slideCount
                  ? ((s.slideOffset =
                      (s.options.slidesToShow - (t - s.slideCount)) *
                      s.slideWidth *
                      -1),
                    (a =
                      (s.options.slidesToShow - (t - s.slideCount)) * i * -1))
                  : ((s.slideOffset =
                      (s.slideCount % s.options.slidesToScroll) *
                      s.slideWidth *
                      -1),
                    (a = (s.slideCount % s.options.slidesToScroll) * i * -1))))
            : t + s.options.slidesToShow > s.slideCount &&
              ((s.slideOffset =
                (t + s.options.slidesToShow - s.slideCount) * s.slideWidth),
              (a = (t + s.options.slidesToShow - s.slideCount) * i)),
          s.slideCount <= s.options.slidesToShow &&
            ((s.slideOffset = 0), (a = 0)),
          !0 === s.options.centerMode && s.slideCount <= s.options.slidesToShow
            ? (s.slideOffset =
                (s.slideWidth * Math.floor(s.options.slidesToShow)) / 2 -
                (s.slideWidth * s.slideCount) / 2)
            : !0 === s.options.centerMode && !0 === s.options.infinite
              ? (s.slideOffset +=
                  s.slideWidth * Math.floor(s.options.slidesToShow / 2) -
                  s.slideWidth)
              : !0 === s.options.centerMode &&
                ((s.slideOffset = 0),
                (s.slideOffset +=
                  s.slideWidth * Math.floor(s.options.slidesToShow / 2))),
          (e =
            !1 === s.options.vertical
              ? t * s.slideWidth * -1 + s.slideOffset
              : t * i * -1 + a),
          !0 === s.options.variableWidth &&
            ((o =
              s.slideCount <= s.options.slidesToShow ||
              !1 === s.options.infinite
                ? s.$slideTrack.children(".slick-slide").eq(t)
                : s.$slideTrack
                    .children(".slick-slide")
                    .eq(t + s.options.slidesToShow)),
            (e =
              !0 === s.options.rtl
                ? o[0]
                  ? -1 * (s.$slideTrack.width() - o[0].offsetLeft - o.width())
                  : 0
                : o[0]
                  ? -1 * o[0].offsetLeft
                  : 0),
            !0 === s.options.centerMode &&
              ((o =
                s.slideCount <= s.options.slidesToShow ||
                !1 === s.options.infinite
                  ? s.$slideTrack.children(".slick-slide").eq(t)
                  : s.$slideTrack
                      .children(".slick-slide")
                      .eq(t + s.options.slidesToShow + 1)),
              (e =
                !0 === s.options.rtl
                  ? o[0]
                    ? -1 * (s.$slideTrack.width() - o[0].offsetLeft - o.width())
                    : 0
                  : o[0]
                    ? -1 * o[0].offsetLeft
                    : 0),
              (e += (s.$list.width() - o.outerWidth()) / 2))),
          e
        );
      }),
      (e.prototype.getOption = e.prototype.slickGetOption =
        function (t) {
          return this.options[t];
        }),
      (e.prototype.getNavigableIndexes = function () {
        var t,
          e = this,
          i = 0,
          o = 0,
          n = [];
        for (
          !1 === e.options.infinite
            ? (t = e.slideCount)
            : ((i = -1 * e.options.slidesToScroll),
              (o = -1 * e.options.slidesToScroll),
              (t = 2 * e.slideCount));
          i < t;
        )
          (n.push(i),
            (i = o + e.options.slidesToScroll),
            (o +=
              e.options.slidesToScroll <= e.options.slidesToShow
                ? e.options.slidesToScroll
                : e.options.slidesToShow));
        return n;
      }),
      (e.prototype.getSlick = function () {
        return this;
      }),
      (e.prototype.getSlideCount = function () {
        var e,
          i,
          o = this;
        return (
          (i =
            !0 === o.options.centerMode
              ? o.slideWidth * Math.floor(o.options.slidesToShow / 2)
              : 0),
          !0 === o.options.swipeToSlide
            ? (o.$slideTrack.find(".slick-slide").each(function (n, s) {
                if (s.offsetLeft - i + t(s).outerWidth() / 2 > -1 * o.swipeLeft)
                  return ((e = s), !1);
              }),
              Math.abs(t(e).attr("data-slick-index") - o.currentSlide) || 1)
            : o.options.slidesToScroll
        );
      }),
      (e.prototype.goTo = e.prototype.slickGoTo =
        function (t, e) {
          this.changeSlide(
            { data: { message: "index", index: parseInt(t) } },
            e,
          );
        }),
      (e.prototype.init = function (e) {
        var i = this;
        (t(i.$slider).hasClass("slick-initialized") ||
          (t(i.$slider).addClass("slick-initialized"),
          t("#firstSlide_heroSlider").css("display", "none"),
          t(".slick-pdpImages-custom").css("display", "block"),
          t(".firstSlideImage").css("display", "none"),
          t("#pdp_youmayLike").css("display", "block"),
          t("#recomm-slider").css("overflow-x", "inherit"),
          t(".first_slide_Hero").css("display", "none"),
          t(".hero--carousel").css("display", "block"),
          i.buildRows(),
          i.buildOut(),
          i.setProps(),
          i.startLoad(),
          i.loadSlider(),
          i.initializeEvents(),
          i.updateArrows(),
          i.updateDots(),
          i.checkResponsive(!0),
          i.focusHandler()),
          e && i.$slider.trigger("init", [i]),
          !0 === i.options.accessibility && i.initADA(),
          i.options.autoplay && ((i.paused = !1), i.autoPlay()));
      }),
      (e.prototype.initADA = function () {
        var e = this,
          i = Math.ceil(e.slideCount / e.options.slidesToShow),
          o = e.getNavigableIndexes().filter(function (t) {
            return t >= 0 && t < e.slideCount;
          });
        (e.$slides
          .add(e.$slideTrack.find(".slick-cloned"))
          .attr({ "aria-hidden": "true", tabindex: "-1" })
          .find("a, input, button, select")
          .attr({ tabindex: "-1" }),
          null !== e.$dots &&
            (e.$slides
              .not(e.$slideTrack.find(".slick-cloned"))
              .each(function (i) {
                o.indexOf(i);
                t(this).attr({
                  role: "tabpanel",
                  id: "slick-slide" + e.instanceUid + i,
                  tabindex: -1,
                });
              }),
            e.$dots
              .attr("role", "tablist")
              .find("li")
              .each(function (n) {
                var s = o[n];
                (t(this).attr({ role: "presentation" }),
                  t(this)
                    .find("button")
                    .first()
                    .attr({
                      role: "tab",
                      id: "slick-slide-control" + e.instanceUid + n,
                      "aria-controls": "slick-slide" + e.instanceUid + s,
                      "aria-label": n + 1 + " of " + i,
                      "aria-selected": null,
                      tabindex: "-1",
                    }));
              })
              .eq(e.currentSlide)
              .find("button")
              .attr({ "aria-selected": "true", tabindex: "0" })
              .end()));
        for (var n = e.currentSlide, s = n + e.options.slidesToShow; n < s; n++)
          e.$slides.eq(n).attr("tabindex", 0);
        e.activateADA();
      }),
      (e.prototype.initArrowEvents = function () {
        var t = this;
        !0 === t.options.arrows &&
          t.slideCount > t.options.slidesToShow &&
          (t.$prevArrow
            .off("click.slick")
            .on("click.slick", { message: "previous" }, t.changeSlide),
          t.$nextArrow
            .off("click.slick")
            .on("click.slick", { message: "next" }, t.changeSlide),
          !0 === t.options.accessibility &&
            (t.$prevArrow.on("keydown.slick", t.keyHandler),
            t.$nextArrow.on("keydown.slick", t.keyHandler)));
      }),
      (e.prototype.initDotEvents = function () {
        var e = this;
        (!0 === e.options.dots &&
          (t("li", e.$dots).on(
            "click.slick",
            { message: "index" },
            e.changeSlide,
          ),
          !0 === e.options.accessibility &&
            e.$dots.on("keydown.slick", e.keyHandler)),
          !0 === e.options.dots &&
            !0 === e.options.pauseOnDotsHover &&
            t("li", e.$dots)
              .on("mouseenter.slick", t.proxy(e.interrupt, e, !0))
              .on("mouseleave.slick", t.proxy(e.interrupt, e, !1)));
      }),
      (e.prototype.initSlideEvents = function () {
        var e = this;
        e.options.pauseOnHover &&
          (e.$list.on("mouseenter.slick", t.proxy(e.interrupt, e, !0)),
          e.$list.on("mouseleave.slick", t.proxy(e.interrupt, e, !1)));
      }),
      (e.prototype.initializeEvents = function () {
        var e = this;
        (e.initArrowEvents(),
          e.initDotEvents(),
          e.initSlideEvents(),
          e.$list.on(
            "touchstart.slick mousedown.slick",
            { action: "start" },
            e.swipeHandler,
          ),
          e.$list.on(
            "touchmove.slick mousemove.slick",
            { action: "move" },
            e.swipeHandler,
          ),
          e.$list.on(
            "touchend.slick mouseup.slick",
            { action: "end" },
            e.swipeHandler,
          ),
          e.$list.on(
            "touchcancel.slick mouseleave.slick",
            { action: "end" },
            e.swipeHandler,
          ),
          e.$list.on("click.slick", e.clickHandler),
          t(document).on(e.visibilityChange, t.proxy(e.visibility, e)),
          !0 === e.options.accessibility &&
            e.$list.on("keydown.slick", e.keyHandler),
          !0 === e.options.focusOnSelect &&
            t(e.$slideTrack).children().on("click.slick", e.selectHandler),
          t(window).on(
            "orientationchange.slick.slick-" + e.instanceUid,
            t.proxy(e.orientationChange, e),
          ),
          t(window).on(
            "resize.slick.slick-" + e.instanceUid,
            t.proxy(e.resize, e),
          ),
          t("[draggable!=true]", e.$slideTrack).on(
            "dragstart",
            e.preventDefault,
          ),
          t(window).on("load.slick.slick-" + e.instanceUid, e.setPosition),
          t(e.setPosition));
      }),
      (e.prototype.initUI = function () {
        var t = this;
        (!0 === t.options.arrows &&
          t.slideCount > t.options.slidesToShow &&
          (t.$prevArrow.show(), t.$nextArrow.show()),
          !0 === t.options.dots &&
            t.slideCount > t.options.slidesToShow &&
            t.$dots.show());
      }),
      (e.prototype.keyHandler = function (t) {
        var e = this;
        t.target.tagName.match("TEXTAREA|INPUT|SELECT") ||
          (37 === t.keyCode && !0 === e.options.accessibility
            ? e.changeSlide({
                data: { message: !0 === e.options.rtl ? "next" : "previous" },
              })
            : 39 === t.keyCode &&
              !0 === e.options.accessibility &&
              e.changeSlide({
                data: { message: !0 === e.options.rtl ? "previous" : "next" },
              }));
      }),
      (e.prototype.lazyLoad = function () {
        var e,
          i,
          o,
          n = this;
        function s(e) {
          t("img[data-lazy]", e).each(function () {
            var e = t(this),
              i = t(this).attr("data-lazy"),
              o = t(this).attr("data-srcset"),
              s = t(this).attr("data-sizes") || n.$slider.attr("data-sizes"),
              a = document.createElement("img");
            ((a.onload = function () {
              e.animate({ opacity: 0 }, 100, function () {
                (o && (e.attr("srcset", o), s && e.attr("sizes", s)),
                  e.attr("src", i).animate({ opacity: 1 }, 200, function () {
                    e.removeAttr(
                      "data-lazy data-srcset data-sizes",
                    ).removeClass("slick-loading");
                  }),
                  n.$slider.trigger("lazyLoaded", [n, e, i]));
              });
            }),
              (a.onerror = function () {
                (e
                  .removeAttr("data-lazy")
                  .removeClass("slick-loading")
                  .addClass("slick-lazyload-error"),
                  n.$slider.trigger("lazyLoadError", [n, e, i]));
              }),
              (a.src = i));
          });
        }
        if (
          (!0 === n.options.centerMode
            ? !0 === n.options.infinite
              ? (o =
                  (i = n.currentSlide + (n.options.slidesToShow / 2 + 1)) +
                  n.options.slidesToShow +
                  2)
              : ((i = Math.max(
                  0,
                  n.currentSlide - (n.options.slidesToShow / 2 + 1),
                )),
                (o = n.options.slidesToShow / 2 + 1 + 2 + n.currentSlide))
            : ((i = n.options.infinite
                ? n.options.slidesToShow + n.currentSlide
                : n.currentSlide),
              (o = Math.ceil(i + n.options.slidesToShow)),
              !0 === n.options.fade &&
                (i > 0 && i--, o <= n.slideCount && o++)),
          (e = n.$slider.find(".slick-slide").slice(i, o)),
          "anticipated" === n.options.lazyLoad)
        )
          for (
            var a = i - 1, r = o, l = n.$slider.find(".slick-slide"), d = 0;
            d < n.options.slidesToScroll;
            d++
          )
            (a < 0 && (a = n.slideCount - 1),
              (e = (e = e.add(l.eq(a))).add(l.eq(r))),
              a--,
              r++);
        (s(e),
          n.slideCount <= n.options.slidesToShow
            ? s(n.$slider.find(".slick-slide"))
            : n.currentSlide >= n.slideCount - n.options.slidesToShow
              ? s(
                  n.$slider
                    .find(".slick-cloned")
                    .slice(0, n.options.slidesToShow),
                )
              : 0 === n.currentSlide &&
                s(
                  n.$slider
                    .find(".slick-cloned")
                    .slice(-1 * n.options.slidesToShow),
                ));
      }),
      (e.prototype.loadSlider = function () {
        var t = this;
        (t.setPosition(),
          t.$slideTrack.css({ opacity: 1 }),
          t.$slider.removeClass("slick-loading"),
          t.initUI(),
          "progressive" === t.options.lazyLoad && t.progressiveLazyLoad());
      }),
      (e.prototype.next = e.prototype.slickNext =
        function () {
          this.changeSlide({ data: { message: "next" } });
        }),
      (e.prototype.orientationChange = function () {
        (this.checkResponsive(), this.setPosition());
      }),
      (e.prototype.pause = e.prototype.slickPause =
        function () {
          (this.autoPlayClear(), (this.paused = !0));
        }),
      (e.prototype.play = e.prototype.slickPlay =
        function () {
          var t = this;
          (t.autoPlay(),
            (t.options.autoplay = !0),
            (t.paused = !1),
            (t.focussed = !1),
            (t.interrupted = !1));
        }),
      (e.prototype.postSlide = function (e) {
        var i = this;
        i.unslicked ||
          (i.$slider.trigger("afterChange", [i, e]),
          (i.animating = !1),
          i.slideCount > i.options.slidesToShow && i.setPosition(),
          (i.swipeLeft = null),
          i.options.autoplay && i.autoPlay(),
          !0 === i.options.accessibility &&
            (i.initADA(),
            i.options.focusOnChange &&
              t(i.$slides.get(i.currentSlide)).attr("tabindex", 0).focus()));
      }),
      (e.prototype.prev = e.prototype.slickPrev =
        function () {
          this.changeSlide({ data: { message: "previous" } });
        }),
      (e.prototype.preventDefault = function (t) {
        t.preventDefault();
      }),
      (e.prototype.progressiveLazyLoad = function (e) {
        e = e || 1;
        var i,
          o,
          n,
          s,
          a,
          r = this,
          l = t("img[data-lazy]", r.$slider);
        l.length
          ? ((i = l.first()),
            (o = i.attr("data-lazy")),
            (n = i.attr("data-srcset")),
            (s = i.attr("data-sizes") || r.$slider.attr("data-sizes")),
            ((a = document.createElement("img")).onload = function () {
              (n && (i.attr("srcset", n), s && i.attr("sizes", s)),
                i
                  .attr("src", o)
                  .removeAttr("data-lazy data-srcset data-sizes")
                  .removeClass("slick-loading"),
                !0 === r.options.adaptiveHeight && r.setPosition(),
                r.$slider.trigger("lazyLoaded", [r, i, o]),
                r.progressiveLazyLoad());
            }),
            (a.onerror = function () {
              e < 3
                ? setTimeout(function () {
                    r.progressiveLazyLoad(e + 1);
                  }, 500)
                : (i
                    .removeAttr("data-lazy")
                    .removeClass("slick-loading")
                    .addClass("slick-lazyload-error"),
                  r.$slider.trigger("lazyLoadError", [r, i, o]),
                  r.progressiveLazyLoad());
            }),
            (a.src = o))
          : r.$slider.trigger("allImagesLoaded", [r]);
      }),
      (e.prototype.refresh = function (e) {
        var i,
          o,
          n = this;
        ((o = n.slideCount - n.options.slidesToShow),
          !n.options.infinite && n.currentSlide > o && (n.currentSlide = o),
          n.slideCount <= n.options.slidesToShow && (n.currentSlide = 0),
          (i = n.currentSlide),
          n.destroy(!0),
          t.extend(n, n.initials, { currentSlide: i }),
          n.init(),
          e || n.changeSlide({ data: { message: "index", index: i } }, !1));
      }),
      (e.prototype.registerBreakpoints = function () {
        var e,
          i,
          o,
          n = this,
          s = n.options.responsive || null;
        if ("array" === t.type(s) && s.length) {
          for (e in ((n.respondTo = n.options.respondTo || "window"), s))
            if (((o = n.breakpoints.length - 1), s.hasOwnProperty(e))) {
              for (i = s[e].breakpoint; o >= 0; )
                (n.breakpoints[o] &&
                  n.breakpoints[o] === i &&
                  n.breakpoints.splice(o, 1),
                  o--);
              (n.breakpoints.push(i),
                (n.breakpointSettings[i] = s[e].settings));
            }
          n.breakpoints.sort(function (t, e) {
            return n.options.mobileFirst ? t - e : e - t;
          });
        }
      }),
      (e.prototype.reinit = function () {
        var e = this;
        ((e.$slides = e.$slideTrack
          .children(e.options.slide)
          .addClass("slick-slide")),
          (e.slideCount = e.$slides.length),
          e.currentSlide >= e.slideCount &&
            0 !== e.currentSlide &&
            (e.currentSlide = e.currentSlide - e.options.slidesToScroll),
          e.slideCount <= e.options.slidesToShow && (e.currentSlide = 0),
          e.registerBreakpoints(),
          e.setProps(),
          e.setupInfinite(),
          e.buildArrows(),
          e.updateArrows(),
          e.initArrowEvents(),
          e.buildDots(),
          e.updateDots(),
          e.initDotEvents(),
          e.cleanUpSlideEvents(),
          e.initSlideEvents(),
          e.checkResponsive(!1, !0),
          !0 === e.options.focusOnSelect &&
            t(e.$slideTrack).children().on("click.slick", e.selectHandler),
          e.setSlideClasses(
            "number" == typeof e.currentSlide ? e.currentSlide : 0,
          ),
          e.setPosition(),
          e.focusHandler(),
          (e.paused = !e.options.autoplay),
          e.autoPlay(),
          e.$slider.trigger("reInit", [e]));
      }),
      (e.prototype.resize = function () {
        var e = this;
        t(window).width() !== e.windowWidth &&
          (clearTimeout(e.windowDelay),
          (e.windowDelay = window.setTimeout(function () {
            ((e.windowWidth = t(window).width()),
              e.checkResponsive(),
              e.unslicked || e.setPosition());
          }, 50)));
      }),
      (e.prototype.removeSlide = e.prototype.slickRemove =
        function (t, e, i) {
          var o = this;
          if (
            ((t =
              "boolean" == typeof t
                ? !0 === (e = t)
                  ? 0
                  : o.slideCount - 1
                : !0 === e
                  ? --t
                  : t),
            o.slideCount < 1 || t < 0 || t > o.slideCount - 1)
          )
            return !1;
          (o.unload(),
            !0 === i
              ? o.$slideTrack.children().remove()
              : o.$slideTrack.children(this.options.slide).eq(t).remove(),
            (o.$slides = o.$slideTrack.children(this.options.slide)),
            o.$slideTrack.children(this.options.slide).detach(),
            o.$slideTrack.append(o.$slides),
            (o.$slidesCache = o.$slides),
            o.reinit());
        }),
      (e.prototype.setCSS = function (t) {
        var e,
          i,
          o = this,
          n = {};
        (!0 === o.options.rtl && (t = -t),
          (e = "left" == o.positionProp ? Math.ceil(t) + "px" : "0px"),
          (i = "top" == o.positionProp ? Math.ceil(t) + "px" : "0px"),
          (n[o.positionProp] = t),
          !1 === o.transformsEnabled
            ? o.$slideTrack.css(n)
            : ((n = {}),
              !1 === o.cssTransitions
                ? ((n[o.animType] = "translate(" + e + ", " + i + ")"),
                  o.$slideTrack.css(n))
                : ((n[o.animType] = "translate3d(" + e + ", " + i + ", 0px)"),
                  o.$slideTrack.css(n))));
      }),
      (e.prototype.setDimensions = function () {
        var t = this;
        (!1 === t.options.vertical
          ? !0 === t.options.centerMode &&
            t.$list.css({ padding: "0px " + t.options.centerPadding })
          : (t.$list.height(
              t.$slides.first().outerHeight(!0) * t.options.slidesToShow,
            ),
            !0 === t.options.centerMode &&
              t.$list.css({ padding: t.options.centerPadding + " 0px" })),
          (t.listWidth = t.$list.width()),
          (t.listHeight = t.$list.height()),
          !1 === t.options.vertical && !1 === t.options.variableWidth
            ? ((t.slideWidth = Math.ceil(t.listWidth / t.options.slidesToShow)),
              t.$slideTrack.width(
                Math.ceil(
                  t.slideWidth * t.$slideTrack.children(".slick-slide").length,
                ),
              ))
            : !0 === t.options.variableWidth
              ? t.$slideTrack.width(5e3 * t.slideCount)
              : ((t.slideWidth = Math.ceil(t.listWidth)),
                t.$slideTrack.height(
                  Math.ceil(
                    t.$slides.first().outerHeight(!0) *
                      t.$slideTrack.children(".slick-slide").length,
                  ),
                )));
        var e = t.$slides.first().outerWidth(!0) - t.$slides.first().width();
        !1 === t.options.variableWidth &&
          t.$slideTrack.children(".slick-slide").width(t.slideWidth - e);
      }),
      (e.prototype.setFade = function () {
        var e,
          i = this;
        (i.$slides.each(function (o, n) {
          ((e = i.slideWidth * o * -1),
            !0 === i.options.rtl
              ? t(n).css({
                  position: "relative",
                  right: e,
                  top: 0,
                  zIndex: i.options.zIndex - 2,
                  opacity: 0,
                })
              : t(n).css({
                  position: "relative",
                  left: e,
                  top: 0,
                  zIndex: i.options.zIndex - 2,
                  opacity: 0,
                }));
        }),
          i.$slides
            .eq(i.currentSlide)
            .css({ zIndex: i.options.zIndex - 1, opacity: 1 }));
      }),
      (e.prototype.setHeight = function () {
        var t = this;
        if (
          1 === t.options.slidesToShow &&
          !0 === t.options.adaptiveHeight &&
          !1 === t.options.vertical
        ) {
          var e = t.$slides.eq(t.currentSlide).outerHeight(!0);
          t.$list.css("height", e);
        }
      }),
      (e.prototype.setOption = e.prototype.slickSetOption =
        function () {
          var e,
            i,
            o,
            n,
            s,
            a = this,
            r = !1;
          if (
            ("object" === t.type(arguments[0])
              ? ((o = arguments[0]), (r = arguments[1]), (s = "multiple"))
              : "string" === t.type(arguments[0]) &&
                ((o = arguments[0]),
                (n = arguments[1]),
                (r = arguments[2]),
                "responsive" === arguments[0] &&
                "array" === t.type(arguments[1])
                  ? (s = "responsive")
                  : void 0 !== arguments[1] && (s = "single")),
            "single" === s)
          )
            a.options[o] = n;
          else if ("multiple" === s)
            t.each(o, function (t, e) {
              a.options[t] = e;
            });
          else if ("responsive" === s)
            for (i in n)
              if ("array" !== t.type(a.options.responsive))
                a.options.responsive = [n[i]];
              else {
                for (e = a.options.responsive.length - 1; e >= 0; )
                  (a.options.responsive[e].breakpoint === n[i].breakpoint &&
                    a.options.responsive.splice(e, 1),
                    e--);
                a.options.responsive.push(n[i]);
              }
          r && (a.unload(), a.reinit());
        }),
      (e.prototype.setPosition = function () {
        var t = this;
        (t.setDimensions(),
          t.setHeight(),
          !1 === t.options.fade
            ? t.setCSS(t.getLeft(t.currentSlide))
            : t.setFade(),
          t.$slider.trigger("setPosition", [t]));
      }),
      (e.prototype.setProps = function () {
        var t = this,
          e = document.body.style;
        ((t.positionProp = !0 === t.options.vertical ? "top" : "left"),
          "top" === t.positionProp
            ? t.$slider.addClass("slick-vertical")
            : t.$slider.removeClass("slick-vertical"),
          (void 0 === e.WebkitTransition &&
            void 0 === e.MozTransition &&
            void 0 === e.msTransition) ||
            (!0 === t.options.useCSS && (t.cssTransitions = !0)),
          t.options.fade &&
            ("number" == typeof t.options.zIndex
              ? t.options.zIndex < 3 && (t.options.zIndex = 3)
              : (t.options.zIndex = t.defaults.zIndex)),
          void 0 !== e.OTransform &&
            ((t.animType = "OTransform"),
            (t.transformType = "-o-transform"),
            (t.transitionType = "OTransition"),
            void 0 === e.perspectiveProperty &&
              void 0 === e.webkitPerspective &&
              (t.animType = !1)),
          void 0 !== e.MozTransform &&
            ((t.animType = "MozTransform"),
            (t.transformType = "-moz-transform"),
            (t.transitionType = "MozTransition"),
            void 0 === e.perspectiveProperty &&
              void 0 === e.MozPerspective &&
              (t.animType = !1)),
          void 0 !== e.webkitTransform &&
            ((t.animType = "webkitTransform"),
            (t.transformType = "-webkit-transform"),
            (t.transitionType = "webkitTransition"),
            void 0 === e.perspectiveProperty &&
              void 0 === e.webkitPerspective &&
              (t.animType = !1)),
          void 0 !== e.msTransform &&
            ((t.animType = "msTransform"),
            (t.transformType = "-ms-transform"),
            (t.transitionType = "msTransition"),
            void 0 === e.msTransform && (t.animType = !1)),
          void 0 !== e.transform &&
            !1 !== t.animType &&
            ((t.animType = "transform"),
            (t.transformType = "transform"),
            (t.transitionType = "transition")),
          (t.transformsEnabled =
            t.options.useTransform &&
            null !== t.animType &&
            !1 !== t.animType));
      }),
      (e.prototype.setSlideClasses = function (t) {
        var e,
          i,
          o,
          n,
          s = this;
        if (
          ((i = s.$slider
            .find(".slick-slide")
            .removeClass("slick-active slick-center slick-current")
            .attr("aria-hidden", "true")),
          s.$slides.eq(t).addClass("slick-current"),
          !0 === s.options.centerMode)
        ) {
          var a = s.options.slidesToShow % 2 == 0 ? 1 : 0;
          ((e = Math.floor(s.options.slidesToShow / 2)),
            !0 === s.options.infinite &&
              (t >= e && t <= s.slideCount - 1 - e
                ? s.$slides
                    .slice(t - e + a, t + e + 1)
                    .addClass("slick-active")
                    .attr("aria-hidden", "false")
                : ((o = s.options.slidesToShow + t),
                  i
                    .slice(o - e + 1 + a, o + e + 2)
                    .addClass("slick-active")
                    .attr("aria-hidden", "false")),
              0 === t
                ? i
                    .eq(i.length - 1 - s.options.slidesToShow)
                    .addClass("slick-center")
                : t === s.slideCount - 1 &&
                  i.eq(s.options.slidesToShow).addClass("slick-center")),
            s.$slides.eq(t).addClass("slick-center"));
        } else
          t >= 0 && t <= s.slideCount - s.options.slidesToShow
            ? s.$slides
                .slice(t, t + s.options.slidesToShow)
                .addClass("slick-active")
                .attr("aria-hidden", "false")
            : i.length <= s.options.slidesToShow
              ? i.addClass("slick-active").attr("aria-hidden", "false")
              : ((n = s.slideCount % s.options.slidesToShow),
                (o =
                  !0 === s.options.infinite ? s.options.slidesToShow + t : t),
                s.options.slidesToShow == s.options.slidesToScroll &&
                s.slideCount - t < s.options.slidesToShow
                  ? i
                      .slice(o - (s.options.slidesToShow - n), o + n)
                      .addClass("slick-active")
                      .attr("aria-hidden", "false")
                  : i
                      .slice(o, o + s.options.slidesToShow)
                      .addClass("slick-active")
                      .attr("aria-hidden", "false"));
        ("ondemand" !== s.options.lazyLoad &&
          "anticipated" !== s.options.lazyLoad) ||
          s.lazyLoad();
      }),
      (e.prototype.setupInfinite = function () {
        var e,
          i,
          o,
          n = this;
        if (
          (!0 === n.options.fade && (n.options.centerMode = !1),
          !0 === n.options.infinite &&
            !1 === n.options.fade &&
            ((i = null), n.slideCount > n.options.slidesToShow))
        ) {
          for (
            o =
              !0 === n.options.centerMode
                ? n.options.slidesToShow + 1
                : n.options.slidesToShow,
              e = n.slideCount;
            e > n.slideCount - o;
            e -= 1
          )
            ((i = e - 1),
              t(n.$slides[i])
                .clone(!0)
                .attr("id", "")
                .attr("data-slick-index", i - n.slideCount)
                .prependTo(n.$slideTrack)
                .addClass("slick-cloned"));
          for (e = 0; e < o + n.slideCount; e += 1)
            ((i = e),
              t(n.$slides[i])
                .clone(!0)
                .attr("id", "")
                .attr("data-slick-index", i + n.slideCount)
                .appendTo(n.$slideTrack)
                .addClass("slick-cloned"));
          n.$slideTrack
            .find(".slick-cloned")
            .find("[id]")
            .each(function () {
              t(this).attr("id", "");
            });
        }
      }),
      (e.prototype.interrupt = function (t) {
        (t || this.autoPlay(), (this.interrupted = t));
      }),
      (e.prototype.selectHandler = function (e) {
        var i = this,
          o = t(e.target).is(".slick-slide")
            ? t(e.target)
            : t(e.target).parents(".slick-slide"),
          n = parseInt(o.attr("data-slick-index"));
        (n || (n = 0),
          i.slideCount <= i.options.slidesToShow
            ? i.slideHandler(n, !1, !0)
            : i.slideHandler(n));
      }),
      (e.prototype.slideHandler = function (t, e, i) {
        var o,
          n,
          s,
          a,
          r,
          l,
          d = this;
        if (
          ((e = e || !1),
          !(
            (!0 === d.animating && !0 === d.options.waitForAnimate) ||
            (!0 === d.options.fade && d.currentSlide === t)
          ))
        )
          if (
            (!1 === e && d.asNavFor(t),
            (o = t),
            (r = d.getLeft(o)),
            (a = d.getLeft(d.currentSlide)),
            (d.currentLeft = null === d.swipeLeft ? a : d.swipeLeft),
            !1 === d.options.infinite &&
              !1 === d.options.centerMode &&
              (t < 0 || t > d.getDotCount() * d.options.slidesToScroll))
          )
            !1 === d.options.fade &&
              ((o = d.currentSlide),
              !0 !== i
                ? d.animateSlide(a, function () {
                    d.postSlide(o);
                  })
                : d.postSlide(o));
          else if (
            !1 === d.options.infinite &&
            !0 === d.options.centerMode &&
            (t < 0 || t > d.slideCount - d.options.slidesToScroll)
          )
            !1 === d.options.fade &&
              ((o = d.currentSlide),
              !0 !== i
                ? d.animateSlide(a, function () {
                    d.postSlide(o);
                  })
                : d.postSlide(o));
          else {
            if (
              (d.options.autoplay && clearInterval(d.autoPlayTimer),
              (n =
                o < 0
                  ? d.slideCount % d.options.slidesToScroll != 0
                    ? d.slideCount - (d.slideCount % d.options.slidesToScroll)
                    : d.slideCount + o
                  : o >= d.slideCount
                    ? d.slideCount % d.options.slidesToScroll != 0
                      ? 0
                      : o - d.slideCount
                    : o),
              (d.animating = !0),
              d.$slider.trigger("beforeChange", [d, d.currentSlide, n]),
              (s = d.currentSlide),
              (d.currentSlide = n),
              d.setSlideClasses(d.currentSlide),
              d.options.asNavFor &&
                (l = (l = d.getNavTarget()).slick("getSlick")).slideCount <=
                  l.options.slidesToShow &&
                l.setSlideClasses(d.currentSlide),
              d.updateDots(),
              d.updateArrows(),
              !0 === d.options.fade)
            )
              return (
                !0 !== i
                  ? (d.fadeSlideOut(s),
                    d.fadeSlide(n, function () {
                      d.postSlide(n);
                    }))
                  : d.postSlide(n),
                void d.animateHeight()
              );
            !0 !== i
              ? d.animateSlide(r, function () {
                  d.postSlide(n);
                })
              : d.postSlide(n);
          }
      }),
      (e.prototype.startLoad = function () {
        var t = this;
        (!0 === t.options.arrows &&
          t.slideCount > t.options.slidesToShow &&
          (t.$prevArrow.hide(), t.$nextArrow.hide()),
          !0 === t.options.dots &&
            t.slideCount > t.options.slidesToShow &&
            t.$dots.hide(),
          t.$slider.addClass("slick-loading"));
      }),
      (e.prototype.swipeDirection = function () {
        var t,
          e,
          i,
          o,
          n = this;
        return (
          (t = n.touchObject.startX - n.touchObject.curX),
          (e = n.touchObject.startY - n.touchObject.curY),
          (i = Math.atan2(e, t)),
          (o = Math.round((180 * i) / Math.PI)) < 0 && (o = 360 - Math.abs(o)),
          o <= 45 && o >= 0
            ? !1 === n.options.rtl
              ? "left"
              : "right"
            : o <= 360 && o >= 315
              ? !1 === n.options.rtl
                ? "left"
                : "right"
              : o >= 135 && o <= 225
                ? !1 === n.options.rtl
                  ? "right"
                  : "left"
                : !0 === n.options.verticalSwiping
                  ? o >= 35 && o <= 135
                    ? "down"
                    : "up"
                  : "vertical"
        );
      }),
      (e.prototype.swipeEnd = function (t) {
        var e,
          i,
          o = this;
        if (((o.dragging = !1), (o.swiping = !1), o.scrolling))
          return ((o.scrolling = !1), !1);
        if (
          ((o.interrupted = !1),
          (o.shouldClick = !(o.touchObject.swipeLength > 10)),
          void 0 === o.touchObject.curX)
        )
          return !1;
        if (
          (!0 === o.touchObject.edgeHit &&
            o.$slider.trigger("edge", [o, o.swipeDirection()]),
          o.touchObject.swipeLength >= o.touchObject.minSwipe)
        ) {
          switch ((i = o.swipeDirection())) {
            case "left":
            case "down":
              ((e = o.options.swipeToSlide
                ? o.checkNavigable(o.currentSlide + o.getSlideCount())
                : o.currentSlide + o.getSlideCount()),
                (o.currentDirection = 0));
              break;
            case "right":
            case "up":
              ((e = o.options.swipeToSlide
                ? o.checkNavigable(o.currentSlide - o.getSlideCount())
                : o.currentSlide - o.getSlideCount()),
                (o.currentDirection = 1));
          }
          "vertical" != i &&
            (o.slideHandler(e),
            (o.touchObject = {}),
            o.$slider.trigger("swipe", [o, i]));
        } else
          o.touchObject.startX !== o.touchObject.curX &&
            (o.slideHandler(o.currentSlide), (o.touchObject = {}));
      }),
      (e.prototype.swipeHandler = function (t) {
        var e = this;
        if (
          !(
            !1 === e.options.swipe ||
            ("ontouchend" in document && !1 === e.options.swipe) ||
            (!1 === e.options.draggable && -1 !== t.type.indexOf("mouse"))
          )
        )
          switch (
            ((e.touchObject.fingerCount =
              t.originalEvent && void 0 !== t.originalEvent.touches
                ? t.originalEvent.touches.length
                : 1),
            (e.touchObject.minSwipe = e.listWidth / e.options.touchThreshold),
            !0 === e.options.verticalSwiping &&
              (e.touchObject.minSwipe =
                e.listHeight / e.options.touchThreshold),
            t.data.action)
          ) {
            case "start":
              e.swipeStart(t);
              break;
            case "move":
              e.swipeMove(t);
              break;
            case "end":
              e.swipeEnd(t);
          }
      }),
      (e.prototype.swipeMove = function (t) {
        var e,
          i,
          o,
          n,
          s,
          a,
          r = this;
        return (
          (s = void 0 !== t.originalEvent ? t.originalEvent.touches : null),
          !(!r.dragging || r.scrolling || (s && 1 !== s.length)) &&
            ((e = r.getLeft(r.currentSlide)),
            (r.touchObject.curX = void 0 !== s ? s[0].pageX : t.clientX),
            (r.touchObject.curY = void 0 !== s ? s[0].pageY : t.clientY),
            (r.touchObject.swipeLength = Math.round(
              Math.sqrt(Math.pow(r.touchObject.curX - r.touchObject.startX, 2)),
            )),
            (a = Math.round(
              Math.sqrt(Math.pow(r.touchObject.curY - r.touchObject.startY, 2)),
            )),
            !r.options.verticalSwiping && !r.swiping && a > 4
              ? ((r.scrolling = !0), !1)
              : (!0 === r.options.verticalSwiping &&
                  (r.touchObject.swipeLength = a),
                (i = r.swipeDirection()),
                void 0 !== t.originalEvent &&
                  r.touchObject.swipeLength > 4 &&
                  ((r.swiping = !0), t.preventDefault()),
                (n =
                  (!1 === r.options.rtl ? 1 : -1) *
                  (r.touchObject.curX > r.touchObject.startX ? 1 : -1)),
                !0 === r.options.verticalSwiping &&
                  (n = r.touchObject.curY > r.touchObject.startY ? 1 : -1),
                (o = r.touchObject.swipeLength),
                (r.touchObject.edgeHit = !1),
                !1 === r.options.infinite &&
                  ((0 === r.currentSlide && "right" === i) ||
                    (r.currentSlide >= r.getDotCount() && "left" === i)) &&
                  ((o = r.touchObject.swipeLength * r.options.edgeFriction),
                  (r.touchObject.edgeHit = !0)),
                !1 === r.options.vertical
                  ? (r.swipeLeft = e + o * n)
                  : (r.swipeLeft =
                      e + o * (r.$list.height() / r.listWidth) * n),
                !0 === r.options.verticalSwiping && (r.swipeLeft = e + o * n),
                !0 !== r.options.fade &&
                  !1 !== r.options.touchMove &&
                  (!0 === r.animating
                    ? ((r.swipeLeft = null), !1)
                    : void r.setCSS(r.swipeLeft))))
        );
      }),
      (e.prototype.swipeStart = function (t) {
        var e,
          i = this;
        if (
          ((i.interrupted = !0),
          1 !== i.touchObject.fingerCount ||
            i.slideCount <= i.options.slidesToShow)
        )
          return ((i.touchObject = {}), !1);
        (void 0 !== t.originalEvent &&
          void 0 !== t.originalEvent.touches &&
          (e = t.originalEvent.touches[0]),
          (i.touchObject.startX = i.touchObject.curX =
            void 0 !== e ? e.pageX : t.clientX),
          (i.touchObject.startY = i.touchObject.curY =
            void 0 !== e ? e.pageY : t.clientY),
          (i.dragging = !0));
      }),
      (e.prototype.unfilterSlides = e.prototype.slickUnfilter =
        function () {
          var t = this;
          null !== t.$slidesCache &&
            (t.unload(),
            t.$slideTrack.children(this.options.slide).detach(),
            t.$slidesCache.appendTo(t.$slideTrack),
            t.reinit());
        }),
      (e.prototype.unload = function () {
        var e = this;
        (t(".slick-cloned", e.$slider).remove(),
          e.$dots && e.$dots.remove(),
          e.$prevArrow &&
            e.htmlExpr.test(e.options.prevArrow) &&
            e.$prevArrow.remove(),
          e.$nextArrow &&
            e.htmlExpr.test(e.options.nextArrow) &&
            e.$nextArrow.remove(),
          e.$slides
            .removeClass("slick-slide slick-active slick-visible slick-current")
            .attr("aria-hidden", "true")
            .css("width", ""));
      }),
      (e.prototype.unslick = function (t) {
        var e = this;
        (e.$slider.trigger("unslick", [e, t]), e.destroy());
      }),
      (e.prototype.updateArrows = function () {
        var t = this;
        (Math.floor(t.options.slidesToShow / 2),
          !0 === t.options.arrows &&
            t.slideCount > t.options.slidesToShow &&
            !t.options.infinite &&
            (t.$prevArrow
              .removeClass("slick-disabled")
              .attr("aria-disabled", "false"),
            t.$nextArrow
              .removeClass("slick-disabled")
              .attr("aria-disabled", "false"),
            0 === t.currentSlide
              ? (t.$prevArrow
                  .addClass("slick-disabled")
                  .attr("aria-disabled", "true"),
                t.$nextArrow
                  .removeClass("slick-disabled")
                  .attr("aria-disabled", "false"))
              : t.currentSlide >= t.slideCount - t.options.slidesToShow &&
                  !1 === t.options.centerMode
                ? (t.$nextArrow
                    .addClass("slick-disabled")
                    .attr("aria-disabled", "true"),
                  t.$prevArrow
                    .removeClass("slick-disabled")
                    .attr("aria-disabled", "false"))
                : t.currentSlide >= t.slideCount - 1 &&
                  !0 === t.options.centerMode &&
                  (t.$nextArrow
                    .addClass("slick-disabled")
                    .attr("aria-disabled", "true"),
                  t.$prevArrow
                    .removeClass("slick-disabled")
                    .attr("aria-disabled", "false"))));
      }),
      (e.prototype.updateDots = function () {
        var t = this;
        null !== t.$dots &&
          (t.$dots.find("li").removeClass("slick-active").end(),
          t.$dots
            .find("li")
            .eq(Math.floor(t.currentSlide / t.options.slidesToScroll))
            .addClass("slick-active"));
      }),
      (e.prototype.visibility = function () {
        var t = this;
        t.options.autoplay &&
          (document[t.hidden] ? (t.interrupted = !0) : (t.interrupted = !1));
      }),
      (t.fn.slick = function () {
        var t,
          i,
          o = this,
          n = arguments[0],
          s = Array.prototype.slice.call(arguments, 1),
          a = o.length;
        for (t = 0; t < a; t++)
          if (
            ("object" == typeof n || void 0 === n
              ? (o[t].slick = new e(o[t], n))
              : (i = o[t].slick[n].apply(o[t].slick, s)),
            void 0 !== i)
          )
            return i;
        return o;
      }));
  }),
  (function (t, e, i) {
    "$:nomunge";
    var o,
      n = "hashchange",
      s = document,
      a = t.event.special,
      r = s.documentMode,
      l = "on" + n in e && (void 0 === r || r > 7);
    function d(t) {
      return "#" + (t = t || location.href).replace(/^[^#]*#?(.*)$/, "$1");
    }
    ((t.fn[n] = function (t) {
      return t ? this.bind(n, t) : this.trigger(n);
    }),
      (t.fn[n].delay = 50),
      (a[n] = t.extend(a[n], {
        setup: function () {
          if (l) return !1;
          t(o.start);
        },
        teardown: function () {
          if (l) return !1;
          t(o.stop);
        },
      })),
      (o = (function () {
        var i,
          o = {},
          s = d(),
          a = function (t) {
            return t;
          },
          r = a,
          l = a;
        function c() {
          var o = d(),
            a = l(s);
          (o !== s
            ? (r((s = o), a), t(e).trigger(n))
            : a !== s && (location.href = location.href.replace(/#.*/, "") + a),
            (i = setTimeout(c, t.fn[n].delay)));
        }
        return (
          (o.start = function () {
            i || c();
          }),
          (o.stop = function () {
            (i && clearTimeout(i), (i = void 0));
          }),
          o
        );
      })()));
  })(jQuery, this),
  (function (t) {
    "function" == typeof define && define.amd && define.amd.jQuery
      ? define(["jquery"], t)
      : t(jQuery);
  })(function (t) {
    var e = "left",
      i = "right",
      o = "up",
      n = "down",
      s = "in",
      a = "out",
      r = "none",
      l = "auto",
      d = "swipe",
      c = "pinch",
      u = "tap",
      p = "doubletap",
      h = "longtap",
      f = "horizontal",
      g = "vertical",
      m = "all",
      v = 10,
      y = "start",
      b = "move",
      w = "end",
      $ = "cancel",
      T = "ontouchstart" in window,
      k = window.navigator.msPointerEnabled && !window.navigator.pointerEnabled,
      C = window.navigator.pointerEnabled || window.navigator.msPointerEnabled,
      S = "TouchSwipe";
    ((t.fn.swipe = function (x) {
      var E = t(this),
        F = E.data(S);
      if (F && "string" == typeof x) {
        if (F[x])
          return F[x].apply(this, Array.prototype.slice.call(arguments, 1));
        t.error("Method " + x + " does not exist on jQuery.swipe");
      } else if (!(F || ("object" != typeof x && x)))
        return function (x) {
          !x ||
            void 0 !== x.allowPageScroll ||
            (void 0 === x.swipe && void 0 === x.swipeStatus) ||
            (x.allowPageScroll = r);
          void 0 !== x.click && void 0 === x.tap && (x.tap = x.click);
          x || (x = {});
          return (
            (x = t.extend({}, t.fn.swipe.defaults, x)),
            this.each(function () {
              var E = t(this),
                F = E.data(S);
              F ||
                ((F = new (function (x, E) {
                  var F = T || C || !E.fallbackToMouseEvents,
                    D = F
                      ? C
                        ? k
                          ? "MSPointerDown"
                          : "pointerdown"
                        : "touchstart"
                      : "mousedown",
                    A = F
                      ? C
                        ? k
                          ? "MSPointerMove"
                          : "pointermove"
                        : "touchmove"
                      : "mousemove",
                    O = F
                      ? C
                        ? k
                          ? "MSPointerUp"
                          : "pointerup"
                        : "touchend"
                      : "mouseup",
                    M = F ? null : "mouseleave",
                    I = C
                      ? k
                        ? "MSPointerCancel"
                        : "pointercancel"
                      : "touchcancel",
                    z = 0,
                    P = null,
                    _ = 0,
                    j = 0,
                    N = 0,
                    B = 1,
                    H = 0,
                    L = 0,
                    R = null,
                    U = t(x),
                    q = "start",
                    W = 0,
                    V = null,
                    Y = 0,
                    X = 0,
                    Q = 0,
                    J = 0,
                    Z = 0,
                    G = null,
                    K = null;
                  try {
                    (U.bind(D, tt), U.bind(I, ot));
                  } catch (e) {
                    t.error(
                      "events not supported " +
                        D +
                        "," +
                        I +
                        " on jQuery.swipe",
                    );
                  }
                  function tt(s) {
                    if (
                      !0 !== U.data(S + "_intouch") &&
                      !(t(s.target).closest(E.excludedElements, U).length > 0)
                    ) {
                      var a,
                        r = s.originalEvent ? s.originalEvent : s,
                        l = r.touches,
                        d = l ? l[0] : r;
                      return (
                        (q = y),
                        l ? (W = l.length) : s.preventDefault(),
                        (z = 0),
                        (P = null),
                        (L = null),
                        (_ = 0),
                        (j = 0),
                        (N = 0),
                        (B = 1),
                        (H = 0),
                        (V = (function () {
                          for (var t = [], e = 0; e <= 5; e++)
                            t.push({
                              start: { x: 0, y: 0 },
                              end: { x: 0, y: 0 },
                              identifier: 0,
                            });
                          return t;
                        })()),
                        (R = (function () {
                          var t = {};
                          return (
                            (t[e] = Dt(e)),
                            (t[i] = Dt(i)),
                            (t[o] = Dt(o)),
                            (t[n] = Dt(n)),
                            t
                          );
                        })()),
                        kt(),
                        !l || W === E.fingers || E.fingers === m || ht()
                          ? (xt(0, d),
                            (Y = Mt()),
                            2 == W &&
                              (xt(1, l[1]),
                              (j = N = Ot(V[0].start, V[1].start))),
                            (E.swipeStatus || E.pinchStatus) && (a = rt(r, q)))
                          : (a = !1),
                        !1 === a
                          ? (rt(r, (q = $)), a)
                          : (E.hold &&
                              (K = setTimeout(
                                t.proxy(function () {
                                  (U.trigger("hold", [r.target]),
                                    E.hold &&
                                      (a = E.hold.call(U, r, r.target)));
                                }, this),
                                E.longTapThreshold,
                              )),
                            St(!0),
                            null)
                      );
                    }
                  }
                  function et(d) {
                    var c = d.originalEvent ? d.originalEvent : d;
                    if (q !== w && q !== $ && !Ct()) {
                      var u,
                        p = c.touches,
                        h = p ? p[0] : c,
                        v = Et(h);
                      if (
                        ((X = Mt()),
                        p && (W = p.length),
                        E.hold && clearTimeout(K),
                        (q = b),
                        2 == W &&
                          (0 == j
                            ? (xt(1, p[1]),
                              (j = N = Ot(V[0].start, V[1].start)))
                            : (Et(p[1]),
                              (N = Ot(V[0].end, V[1].end)),
                              V[0].end,
                              V[1].end,
                              (L = B < 1 ? a : s)),
                          (B = (function (t, e) {
                            return ((e / t) * 1).toFixed(2);
                          })(j, N)),
                          (H = Math.abs(j - N))),
                        W === E.fingers || E.fingers === m || !p || ht())
                      ) {
                        if (
                          ((P = (function (t, s) {
                            var a = (function (t, e) {
                              var i = t.x - e.x,
                                o = e.y - t.y,
                                n = Math.atan2(o, i),
                                s = Math.round((180 * n) / Math.PI);
                              return (s < 0 && (s = 360 - Math.abs(s)), s);
                            })(t, s);
                            return a <= 45 && a >= 0
                              ? e
                              : a <= 360 && a >= 315
                                ? e
                                : a >= 135 && a <= 225
                                  ? i
                                  : a > 45 && a < 135
                                    ? n
                                    : o;
                          })(v.start, v.end)),
                          (function (t, s) {
                            if (!1 !== E.preventDefaultEvents)
                              if (E.allowPageScroll === r) t.preventDefault();
                              else {
                                var a = E.allowPageScroll === l;
                                switch (s) {
                                  case e:
                                    ((E.swipeLeft && a) ||
                                      (!a && E.allowPageScroll != f)) &&
                                      t.preventDefault();
                                    break;
                                  case i:
                                    ((E.swipeRight && a) ||
                                      (!a && E.allowPageScroll != f)) &&
                                      t.preventDefault();
                                    break;
                                  case o:
                                    ((E.swipeUp && a) ||
                                      (!a && E.allowPageScroll != g)) &&
                                      t.preventDefault();
                                    break;
                                  case n:
                                    ((E.swipeDown && a) ||
                                      (!a && E.allowPageScroll != g)) &&
                                      t.preventDefault();
                                }
                              }
                          })(d, P),
                          (z = (function (t, e) {
                            return Math.round(
                              Math.sqrt(
                                Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2),
                              ),
                            );
                          })(v.start, v.end)),
                          (_ = At()),
                          (function (t, e) {
                            ((e = Math.max(e, Ft(t))), (R[t].distance = e));
                          })(P, z),
                          (E.swipeStatus || E.pinchStatus) && (u = rt(c, q)),
                          !E.triggerOnTouchEnd || E.triggerOnTouchLeave)
                        ) {
                          var y = !0;
                          if (E.triggerOnTouchLeave) {
                            var T = (function (e) {
                              var i = (e = t(e)).offset();
                              return {
                                left: i.left,
                                right: i.left + e.outerWidth(),
                                top: i.top,
                                bottom: i.top + e.outerHeight(),
                              };
                            })(this);
                            y = (function (t, e) {
                              return (
                                t.x > e.left &&
                                t.x < e.right &&
                                t.y > e.top &&
                                t.y < e.bottom
                              );
                            })(v.end, T);
                          }
                          (!E.triggerOnTouchEnd && y
                            ? (q = at(b))
                            : E.triggerOnTouchLeave && !y && (q = at(w)),
                            (q != $ && q != w) || rt(c, q));
                        }
                      } else rt(c, (q = $));
                      !1 === u && rt(c, (q = $));
                    }
                  }
                  function it(t) {
                    var e = t.originalEvent ? t.originalEvent : t,
                      i = e.touches;
                    return i && i.length
                      ? ((Q = Mt()), (J = event.touches.length + 1), !0)
                      : (Ct() && (W = J),
                        (X = Mt()),
                        (_ = At()),
                        ct() || !dt()
                          ? rt(e, (q = $))
                          : E.triggerOnTouchEnd ||
                              (0 == E.triggerOnTouchEnd && q === b)
                            ? (t.preventDefault(), rt(e, (q = w)))
                            : !E.triggerOnTouchEnd && wt()
                              ? lt(e, (q = w), u)
                              : q === b && rt(e, (q = $)),
                        St(!1),
                        null);
                  }
                  function ot() {
                    ((W = 0),
                      (X = 0),
                      (Y = 0),
                      (j = 0),
                      (N = 0),
                      (B = 1),
                      kt(),
                      St(!1));
                  }
                  function nt(t) {
                    var e = t.originalEvent ? t.originalEvent : t;
                    E.triggerOnTouchLeave && ((q = at(w)), rt(e, q));
                  }
                  function st() {
                    (U.unbind(D, tt),
                      U.unbind(I, ot),
                      U.unbind(A, et),
                      U.unbind(O, it),
                      M && U.unbind(M, nt),
                      St(!1));
                  }
                  function at(t) {
                    var e = t,
                      i = ut(),
                      o = dt(),
                      n = ct();
                    return (
                      !i || n
                        ? (e = $)
                        : !o ||
                            t != b ||
                            (E.triggerOnTouchEnd && !E.triggerOnTouchLeave)
                          ? !o && t == w && E.triggerOnTouchLeave && (e = $)
                          : (e = w),
                      e
                    );
                  }
                  function rt(t, e) {
                    var i,
                      o = t.touches;
                    return (
                      vt() || mt() || ft() || ht()
                        ? ((vt() || mt()) && (i = lt(t, e, d)),
                          (ft() || ht()) && !1 !== i && (i = lt(t, e, c)))
                        : Tt() && $t() && !1 !== i
                          ? (i = lt(t, e, p))
                          : _ > E.longTapThreshold &&
                              z < v &&
                              E.longTap &&
                              !1 !== i
                            ? (i = lt(t, e, h))
                            : (1 !== W && T) ||
                              !(isNaN(z) || z < E.threshold) ||
                              !wt() ||
                              !1 === i ||
                              (i = lt(t, e, u)),
                      e === $ && ot(),
                      e === w && ((o && o.length) || ot()),
                      i
                    );
                  }
                  function lt(r, l, f) {
                    var g;
                    if (f == d) {
                      if (
                        (U.trigger("swipeStatus", [
                          l,
                          P || null,
                          z || 0,
                          _ || 0,
                          W,
                          V,
                        ]),
                        E.swipeStatus &&
                          !1 ===
                            (g = E.swipeStatus.call(
                              U,
                              r,
                              l,
                              P || null,
                              z || 0,
                              _ || 0,
                              W,
                              V,
                            )))
                      )
                        return !1;
                      if (l == w && gt()) {
                        if (
                          (U.trigger("swipe", [P, z, _, W, V]),
                          E.swipe &&
                            !1 === (g = E.swipe.call(U, r, P, z, _, W, V)))
                        )
                          return !1;
                        switch (P) {
                          case e:
                            (U.trigger("swipeLeft", [P, z, _, W, V]),
                              E.swipeLeft &&
                                (g = E.swipeLeft.call(U, r, P, z, _, W, V)));
                            break;
                          case i:
                            (U.trigger("swipeRight", [P, z, _, W, V]),
                              E.swipeRight &&
                                (g = E.swipeRight.call(U, r, P, z, _, W, V)));
                            break;
                          case o:
                            (U.trigger("swipeUp", [P, z, _, W, V]),
                              E.swipeUp &&
                                (g = E.swipeUp.call(U, r, P, z, _, W, V)));
                            break;
                          case n:
                            (U.trigger("swipeDown", [P, z, _, W, V]),
                              E.swipeDown &&
                                (g = E.swipeDown.call(U, r, P, z, _, W, V)));
                        }
                      }
                    }
                    if (f == c) {
                      if (
                        (U.trigger("pinchStatus", [
                          l,
                          L || null,
                          H || 0,
                          _ || 0,
                          W,
                          B,
                          V,
                        ]),
                        E.pinchStatus &&
                          !1 ===
                            (g = E.pinchStatus.call(
                              U,
                              r,
                              l,
                              L || null,
                              H || 0,
                              _ || 0,
                              W,
                              B,
                              V,
                            )))
                      )
                        return !1;
                      if (l == w && pt())
                        switch (L) {
                          case s:
                            (U.trigger("pinchIn", [
                              L || null,
                              H || 0,
                              _ || 0,
                              W,
                              B,
                              V,
                            ]),
                              E.pinchIn &&
                                (g = E.pinchIn.call(
                                  U,
                                  r,
                                  L || null,
                                  H || 0,
                                  _ || 0,
                                  W,
                                  B,
                                  V,
                                )));
                            break;
                          case a:
                            (U.trigger("pinchOut", [
                              L || null,
                              H || 0,
                              _ || 0,
                              W,
                              B,
                              V,
                            ]),
                              E.pinchOut &&
                                (g = E.pinchOut.call(
                                  U,
                                  r,
                                  L || null,
                                  H || 0,
                                  _ || 0,
                                  W,
                                  B,
                                  V,
                                )));
                        }
                    }
                    return (
                      f == u
                        ? (l !== $ && l !== w) ||
                          (clearTimeout(G),
                          clearTimeout(K),
                          $t() && !Tt()
                            ? ((Z = Mt()),
                              (G = setTimeout(
                                t.proxy(function () {
                                  ((Z = null),
                                    U.trigger("tap", [r.target]),
                                    E.tap && (g = E.tap.call(U, r, r.target)));
                                }, this),
                                E.doubleTapThreshold,
                              )))
                            : ((Z = null),
                              U.trigger("tap", [r.target]),
                              E.tap && (g = E.tap.call(U, r, r.target))))
                        : f == p
                          ? (l !== $ && l !== w) ||
                            (clearTimeout(G),
                            (Z = null),
                            U.trigger("doubletap", [r.target]),
                            E.doubleTap &&
                              (g = E.doubleTap.call(U, r, r.target)))
                          : f == h &&
                            ((l !== $ && l !== w) ||
                              (clearTimeout(G),
                              (Z = null),
                              U.trigger("longtap", [r.target]),
                              E.longTap &&
                                (g = E.longTap.call(U, r, r.target)))),
                      g
                    );
                  }
                  function dt() {
                    var t = !0;
                    return (null !== E.threshold && (t = z >= E.threshold), t);
                  }
                  function ct() {
                    var t = !1;
                    return (
                      null !== E.cancelThreshold &&
                        null !== P &&
                        (t = Ft(P) - z >= E.cancelThreshold),
                      t
                    );
                  }
                  function ut() {
                    return !(E.maxTimeThreshold && _ >= E.maxTimeThreshold);
                  }
                  function pt() {
                    var t = yt(),
                      e = bt(),
                      i = null === E.pinchThreshold || H >= E.pinchThreshold;
                    return t && e && i;
                  }
                  function ht() {
                    return !!(E.pinchStatus || E.pinchIn || E.pinchOut);
                  }
                  function ft() {
                    return !(!pt() || !ht());
                  }
                  function gt() {
                    var t = ut(),
                      e = dt(),
                      i = yt(),
                      o = bt(),
                      n = ct(),
                      s = !n && o && i && e && t;
                    return s;
                  }
                  function mt() {
                    return !!(
                      E.swipe ||
                      E.swipeStatus ||
                      E.swipeLeft ||
                      E.swipeRight ||
                      E.swipeUp ||
                      E.swipeDown
                    );
                  }
                  function vt() {
                    return !(!gt() || !mt());
                  }
                  function yt() {
                    return W === E.fingers || E.fingers === m || !T;
                  }
                  function bt() {
                    return 0 !== V[0].end.x;
                  }
                  function wt() {
                    return !!E.tap;
                  }
                  function $t() {
                    return !!E.doubleTap;
                  }
                  function Tt() {
                    if (null == Z) return !1;
                    var t = Mt();
                    return $t() && t - Z <= E.doubleTapThreshold;
                  }
                  function kt() {
                    ((Q = 0), (J = 0));
                  }
                  function Ct() {
                    var t = !1;
                    if (Q) {
                      var e = Mt() - Q;
                      e <= E.fingerReleaseThreshold && (t = !0);
                    }
                    return t;
                  }
                  function St(t) {
                    (!0 === t
                      ? (U.bind(A, et), U.bind(O, it), M && U.bind(M, nt))
                      : (U.unbind(A, et, !1),
                        U.unbind(O, it, !1),
                        M && U.unbind(M, nt, !1)),
                      U.data(S + "_intouch", !0 === t));
                  }
                  function xt(t, e) {
                    var i = void 0 !== e.identifier ? e.identifier : 0;
                    return (
                      (V[t].identifier = i),
                      (V[t].start.x = V[t].end.x = e.pageX || e.clientX),
                      (V[t].start.y = V[t].end.y = e.pageY || e.clientY),
                      V[t]
                    );
                  }
                  function Et(t) {
                    var e = void 0 !== t.identifier ? t.identifier : 0,
                      i = (function (t) {
                        for (var e = 0; e < V.length; e++)
                          if (V[e].identifier == t) return V[e];
                      })(e);
                    return (
                      (i.end.x = t.pageX || t.clientX),
                      (i.end.y = t.pageY || t.clientY),
                      i
                    );
                  }
                  function Ft(t) {
                    if (R[t]) return R[t].distance;
                  }
                  function Dt(t) {
                    return { direction: t, distance: 0 };
                  }
                  function At() {
                    return X - Y;
                  }
                  function Ot(t, e) {
                    var i = Math.abs(t.x - e.x),
                      o = Math.abs(t.y - e.y);
                    return Math.round(Math.sqrt(i * i + o * o));
                  }
                  function Mt() {
                    var t = new Date();
                    return t.getTime();
                  }
                  ((this.enable = function () {
                    return (U.bind(D, tt), U.bind(I, ot), U);
                  }),
                    (this.disable = function () {
                      return (st(), U);
                    }),
                    (this.destroy = function () {
                      (st(), U.data(S, null), (U = null));
                    }),
                    (this.option = function (e, i) {
                      if (void 0 !== E[e]) {
                        if (void 0 === i) return E[e];
                        E[e] = i;
                      } else
                        t.error(
                          "Option " +
                            e +
                            " does not exist on jQuery.swipe.options",
                        );
                      return null;
                    }));
                })(this, x)),
                E.data(S, F));
            })
          );
        }.apply(this, arguments);
      return E;
    }),
      (t.fn.swipe.version = "1.6.9"),
      (t.fn.swipe.defaults = {
        fingers: 1,
        threshold: 75,
        cancelThreshold: null,
        pinchThreshold: 20,
        maxTimeThreshold: null,
        fingerReleaseThreshold: 250,
        longTapThreshold: 500,
        doubleTapThreshold: 200,
        swipe: null,
        swipeLeft: null,
        swipeRight: null,
        swipeUp: null,
        swipeDown: null,
        swipeStatus: null,
        pinchIn: null,
        pinchOut: null,
        pinchStatus: null,
        click: null,
        tap: null,
        doubleTap: null,
        longTap: null,
        hold: null,
        triggerOnTouchEnd: !0,
        triggerOnTouchLeave: !1,
        allowPageScroll: "auto",
        fallbackToMouseEvents: !0,
        excludedElements: "label, button, input, select, textarea, a, .noSwipe",
        preventDefaultEvents: !0,
      }),
      (t.fn.swipe.phases = {
        PHASE_START: y,
        PHASE_MOVE: b,
        PHASE_END: w,
        PHASE_CANCEL: $,
      }),
      (t.fn.swipe.directions = {
        LEFT: e,
        RIGHT: i,
        UP: o,
        DOWN: n,
        IN: s,
        OUT: a,
      }),
      (t.fn.swipe.pageScroll = {
        NONE: r,
        HORIZONTAL: f,
        VERTICAL: g,
        AUTO: l,
      }),
      (t.fn.swipe.fingers = { ONE: 1, TWO: 2, THREE: 3, ALL: m }));
  }),
  (function ($) {
    var isIE6 = !1,
      body = $(document.body),
      window = $(window),
      jqzoompluging_disabled = !1;
    (($.fn.jqzoom = function (t) {
      return this.each(function () {
        "a" == this.nodeName.toLowerCase() && new jqzoom(this, t);
      });
    }),
      (jqzoom = function (el, options) {
        var api = null;
        if (((api = $(el).data("jqzoom")), api)) return api;
        var obj = this,
          settings = $.extend({}, $.jqzoom.defaults, options || {});
        ((obj.el = el),
          (el.rel = $(el).attr("rel")),
          (el.zoom_active = !1),
          (el.zoom_disabled = !1),
          (el.largeimageloading = !1),
          (el.largeimageloaded = !1),
          (el.scale = {}),
          (el.timer = null),
          (el.mousepos = {}),
          (el.mouseDown = !1),
          $(el).css({ "outline-style": "none", "text-decoration": "none" }));
        var img = $("img:eq(0)", el);
        ((el.title = $(el).attr("title")), (el.imagetitle = img.attr("title")));
        var zoomtitle = $.trim(el.title).length > 0 ? el.title : el.imagetitle,
          smallimage = new Smallimage(img),
          lens = new Lens(),
          stage = new Stage(),
          largeimage = new Largeimage(),
          loader = new Loader();
        $(el).bind("click", function (t) {
          return (t.preventDefault(), !1);
        });
        var zoomtypes = ["standard", "drag", "innerzoom", "reverse"];
        function Smallimage(image) {
          var $obj = this;
          return (
            (this.node = image[0]),
            (this.findborder = function () {
              var bordertop = 0;
              ((bordertop = image.css("border-top-width").replace("px", "")),
                (btop = ""));
              var borderleft = 0;
              if (
                ((borderleft =
                  parseFloat(image.css("border-left-width").replace("px", "")) +
                  parseFloat(image.css("margin-left").replace("px", ""))),
                (borderleft = borderleft.toString()),
                (bleft = ""),
                bordertop)
              )
                for (i = 0; i < 3; i++) {
                  var x = [];
                  if (((x = bordertop.substr(i, 1)), 0 != isNaN(x))) break;
                  btop = btop + "" + bordertop.substr(i, 1);
                }
              if (borderleft)
                for (i = 0; i < 3 && !isNaN(borderleft.substr(i, 1)); i++)
                  bleft += borderleft.substr(i, 1);
              (($obj.btop = btop.length > 0 ? eval(btop) : 0),
                ($obj.bleft = bleft.length > 0 ? eval(bleft) : 0));
            }),
            (this.fetchdata = function () {
              ($obj.findborder(),
                ($obj.w = image.width()),
                ($obj.h = image.height()),
                ($obj.ow = image.outerWidth()),
                ($obj.oh = image.outerHeight()),
                ($obj.pos = image.offset()),
                ($obj.pos.l =
                  image.offset().left -
                  $obj.bleft -
                  parseFloat(image.css("border-left-width").replace("px", "")) +
                  parseFloat(image.css("margin-left").replace("px", ""))),
                ($obj.pos.t = image.offset().top + $obj.btop),
                ($obj.pos.r = $obj.w + $obj.pos.l),
                ($obj.pos.b = $obj.h + $obj.pos.t),
                ($obj.rightlimit = image.offset().left + $obj.ow),
                ($obj.bottomlimit = image.offset().top + $obj.oh));
            }),
            (this.node.onerror = function () {
              throw (
                alert("Problems while loading image."),
                "Problems while loading image."
              );
            }),
            (this.node.onload = function () {
              ($obj.fetchdata(), 0 == $(".zoomPad", el).length && obj.create());
            }),
            $obj
          );
        }
        function Loader() {
          return (
            (this.append = function () {
              ((this.node = $("<div/>")
                .addClass("zoomPreload")
                .css("visibility", "hidden")
                .html(settings.preloadText)),
                $(".zoomPad", el).append(this.node));
            }),
            (this.show = function () {
              ((this.node.top = (smallimage.oh - this.node.height()) / 2),
                (this.node.left = (smallimage.ow - this.node.width()) / 2),
                this.node.css({
                  top: this.node.top,
                  left: this.node.left,
                  position: "absolute",
                  visibility: "visible",
                }));
            }),
            (this.hide = function () {
              this.node.css("visibility", "hidden");
            }),
            this
          );
        }
        function Lens() {
          var t = this;
          return (
            (this.node = $("<div/>").addClass("zoomPup")),
            (this.append = function () {
              ($(".zoomPad", el).append($(this.node).hide()),
                "reverse" == settings.zoomType &&
                  ((this.image = new Image()),
                  (this.image.src = smallimage.node.src),
                  $(this.node).empty().append(this.image)));
            }),
            (this.setdimensions = function () {
              ((this.node.w =
                parseInt(settings.zoomWidth / el.scale.x) > smallimage.w
                  ? smallimage.w
                  : parseInt(settings.zoomWidth / el.scale.x)),
                (this.node.h =
                  parseInt(settings.zoomHeight / el.scale.y) > smallimage.h
                    ? smallimage.h
                    : parseInt(settings.zoomHeight / el.scale.y)),
                (this.node.top = (smallimage.oh - this.node.h - 2) / 2),
                (this.node.left = (smallimage.ow - this.node.w - 2) / 2),
                this.node.css({
                  top: 0,
                  left: 0,
                  width: this.node.w + "px",
                  height: this.node.h + "px",
                  position: "absolute",
                  display: "none",
                  borderWidth: "1px",
                }),
                "reverse" == settings.zoomType &&
                  ((this.image.src = smallimage.node.src),
                  $(this.node).css({ opacity: 1 }),
                  $(this.image).css({
                    position: "absolute",
                    display: "block",
                    left: -(this.node.left + 1 - smallimage.bleft) + "px",
                    top: -(this.node.top + 1 - smallimage.btop) + "px",
                  })));
            }),
            (this.setcenter = function () {
              ((this.node.top = (smallimage.oh - this.node.h - 2) / 2),
                (this.node.left = (smallimage.ow - this.node.w - 2) / 2),
                this.node.css({ top: this.node.top, left: this.node.left }),
                "reverse" == settings.zoomType &&
                  $(this.image).css({
                    position: "absolute",
                    display: "block",
                    left: -(this.node.left + 1 - smallimage.bleft) + "px",
                    top: -(this.node.top + 1 - smallimage.btop) + "px",
                  }),
                largeimage.setposition());
            }),
            (this.setposition = function (t) {
              ((el.mousepos.x = t.pageX), (el.mousepos.y = t.pageY));
              var e,
                i = 0,
                o = 0;
              ((i =
                el.mousepos.x +
                smallimage.bleft -
                smallimage.pos.l -
                (this.node.w + 2) / 2),
                (o =
                  el.mousepos.y +
                  smallimage.btop -
                  smallimage.pos.t -
                  (this.node.h + 2) / 2),
                (e = this.node),
                el.mousepos.x - e.w / 2 < smallimage.pos.l
                  ? (i = smallimage.bleft - 1)
                  : (function (t) {
                      return el.mousepos.x + t.w / 2 > smallimage.pos.r;
                    })(this.node) &&
                    (i = smallimage.w + smallimage.bleft - this.node.w - 1),
                !(function (t) {
                  return el.mousepos.y - t.h / 2 < smallimage.pos.t;
                })(this.node)
                  ? (function (t) {
                      return el.mousepos.y + t.h / 2 > smallimage.pos.b;
                    })(this.node) &&
                    (o = smallimage.h + smallimage.btop - this.node.h - 1)
                  : (o = smallimage.btop - 1),
                (this.node.left = i),
                (this.node.top = o),
                this.node.css({ left: i + "px", top: o + "px" }),
                "reverse" == settings.zoomType &&
                  ($.browser.msie &&
                    $.browser.version > 7 &&
                    $(this.node).empty().append(this.image),
                  $(this.image).css({
                    position: "absolute",
                    display: "block",
                    left: -(this.node.left + 1 - smallimage.bleft) + "px",
                    top: -(this.node.top + 1 - smallimage.btop) + "px",
                  })),
                largeimage.setposition());
            }),
            (this.hide = function () {
              (img.css({ opacity: 1 }), this.node.hide());
            }),
            (this.show = function () {
              ("innerzoom" == settings.zoomType ||
                (!settings.lens && "drag" != settings.zoomType) ||
                this.node.show(),
                "reverse" == settings.zoomType &&
                  img.css({ opacity: settings.imageOpacity }));
            }),
            (this.getoffset = function () {
              var e = {};
              return ((e.left = t.node.left), (e.top = t.node.top), e);
            }),
            this
          );
        }
        function Stage() {
          var t = this;
          ((this.node = $(
            "<div class='zoomWindow'><div class='zoomWrapper'><div class='zoomWrapperTitle'></div><div class='zoomWrapperImage'></div></div></div>",
          )),
            (this.ieframe = $(
              '<iframe class="zoomIframe" src="javascript:\'\';" marginwidth="0" marginheight="0" align="bottom" scrolling="no" frameborder="0" ></iframe>',
            )),
            (this.setposition = function () {
              if (
                ((this.node.leftpos = 0),
                (this.node.toppos = 0),
                "innerzoom" != settings.zoomType)
              )
                switch (settings.position) {
                  case "left":
                    ((this.node.leftpos =
                      smallimage.pos.l -
                        smallimage.bleft -
                        Math.abs(settings.xOffset) -
                        settings.zoomWidth >
                      0
                        ? 0 - settings.zoomWidth - Math.abs(settings.xOffset)
                        : smallimage.ow + Math.abs(settings.xOffset)),
                      (this.node.toppos = Math.abs(settings.yOffset)));
                    break;
                  case "top":
                    ((this.node.leftpos = Math.abs(settings.xOffset)),
                      (this.node.toppos =
                        smallimage.pos.t -
                          smallimage.btop -
                          Math.abs(settings.yOffset) -
                          settings.zoomHeight >
                        0
                          ? 0 - settings.zoomHeight - Math.abs(settings.yOffset)
                          : smallimage.oh + Math.abs(settings.yOffset)));
                    break;
                  case "bottom":
                    ((this.node.leftpos = Math.abs(settings.xOffset)),
                      (this.node.toppos =
                        smallimage.pos.t -
                          smallimage.btop +
                          smallimage.oh +
                          Math.abs(settings.yOffset) +
                          settings.zoomHeight <
                        screen.height
                          ? smallimage.oh + Math.abs(settings.yOffset)
                          : 0 -
                            settings.zoomHeight -
                            Math.abs(settings.yOffset)));
                    break;
                  default:
                    ((this.node.leftpos =
                      smallimage.rightlimit +
                        Math.abs(settings.xOffset) +
                        settings.zoomWidth <
                      screen.width
                        ? smallimage.ow + Math.abs(settings.xOffset)
                        : 0 - settings.zoomWidth - Math.abs(settings.xOffset)),
                      (this.node.toppos = Math.abs(settings.yOffset)));
                }
              return (
                this.node.css({
                  left: this.node.leftpos + "px",
                  top: this.node.toppos + "px",
                }),
                this
              );
            }),
            (this.append = function () {
              if (
                ($(".zoomPad", el).append(this.node),
                this.node.css({
                  position: "absolute",
                  display: "none",
                  zIndex: 5001,
                }),
                "innerzoom" == settings.zoomType)
              ) {
                this.node.css({ cursor: "default" });
                var e = 0 == smallimage.bleft ? 1 : smallimage.bleft;
                $(".zoomWrapper", this.node).css({ borderWidth: e + "px" });
              }
              ($(".zoomWrapper", this.node).css({
                width: Math.round(settings.zoomWidth) + "px",
                borderWidth: e + "px",
              }),
                $(".zoomWrapperImage", this.node).css({
                  width: "100%",
                  height: Math.round(settings.zoomHeight) + "px",
                }),
                $(".zoomWrapperTitle", this.node).css({
                  width: "100%",
                  position: "absolute",
                }),
                $(".zoomWrapperTitle", this.node).hide(),
                settings.title &&
                  zoomtitle.length > 0 &&
                  $(".zoomWrapperTitle", this.node).html(zoomtitle).show(),
                t.setposition());
            }),
            (this.hide = function () {
              switch (settings.hideEffect) {
                case "fadeout":
                  this.node.fadeOut(settings.fadeoutSpeed, function () {});
                  break;
                default:
                  this.node.hide();
              }
              this.ieframe.hide();
            }),
            (this.show = function () {
              switch (settings.showEffect) {
                case "fadein":
                  (this.node.fadeIn(),
                    this.node.fadeIn(settings.fadeinSpeed, function () {}));
                  break;
                default:
                  this.node.show();
              }
              isIE6 &&
                "innerzoom" != settings.zoomType &&
                ((this.ieframe.width = this.node.width()),
                (this.ieframe.height = this.node.height()),
                (this.ieframe.left = this.node.leftpos),
                (this.ieframe.top = this.node.toppos),
                this.ieframe.css({
                  display: "block",
                  position: "absolute",
                  left: this.ieframe.left,
                  top: this.ieframe.top,
                  zIndex: 99,
                  width: this.ieframe.width + "px",
                  height: this.ieframe.height + "px",
                }),
                $(".zoomPad", el).append(this.ieframe),
                this.ieframe.show());
            }));
        }
        function Largeimage() {
          var t = this;
          return (
            (this.node = new Image()),
            (this.loadimage = function (t) {
              (loader.show(),
                (this.url = t),
                (this.node.style.position = "absolute"),
                (this.node.style.border = "0px"),
                (this.node.style.display = "none"),
                (this.node.style.left = "-5000px"),
                (this.node.style.top = "0px"),
                document.body.appendChild(this.node),
                (this.node.src = t),
                (this.node.alt = "Zoom Image"));
            }),
            (this.fetchdata = function () {
              var e = $(this.node),
                i = {};
              ((this.node.style.display = "block"),
                (t.w = e.width()),
                (t.h = e.height()),
                (t.pos = e.offset()),
                (t.pos.l = e.offset().left),
                (t.pos.t = e.offset().top),
                (t.pos.r = t.w + t.pos.l),
                (t.pos.b = t.h + t.pos.t),
                (i.x = t.w / smallimage.w),
                (i.y = t.h / smallimage.h),
                (el.scale = i),
                document.body.removeChild(this.node),
                $(".zoomWrapperImage", el).empty().append(this.node),
                lens.setdimensions());
            }),
            (this.node.onerror = function () {
              loader.hide();
            }),
            (this.node.onload = function () {
              (t.fetchdata(),
                loader.hide(),
                (el.largeimageloading = !1),
                (el.largeimageloaded = !0),
                ("drag" == settings.zoomType || settings.alwaysOn) &&
                  (lens.show(), stage.show(), lens.setcenter()));
            }),
            (this.setposition = function () {
              var t =
                  -el.scale.x * (lens.getoffset().left - smallimage.bleft + 1),
                e = -el.scale.y * (lens.getoffset().top - smallimage.btop + 1);
              $(this.node).css({ left: t + "px", top: e + "px" });
            }),
            this
          );
        }
        ($.inArray($.trim(settings.zoomType), zoomtypes) < 0 &&
          (settings.zoomType = "standard"),
          $.extend(obj, {
            create: function () {
              (0 == $(".zoomPad", el).length &&
                ((el.zoomPad = $("<div/>").addClass("zoomPad")),
                img.wrap(el.zoomPad)),
                "innerzoom" == settings.zoomType &&
                  ((settings.zoomWidth = smallimage.w),
                  (settings.zoomHeight = smallimage.h)),
                0 == $(".zoomPup", el).length && lens.append(),
                0 == $(".zoomWindow", el).length && stage.append(),
                0 == $(".zoomPreload", el).length && loader.append(),
                (settings.preloadImages ||
                  "drag" == settings.zoomType ||
                  settings.alwaysOn) &&
                  obj.load(),
                obj.init());
            },
            init: function () {
              ("drag" == settings.zoomType &&
                ($(".zoomPad", el).mousedown(function () {
                  el.mouseDown = !0;
                }),
                $(".zoomPad", el).mouseup(function () {
                  el.mouseDown = !1;
                }),
                (document.body.ondragstart = function () {
                  return !1;
                }),
                $(".zoomPad", el).css({ cursor: "default" }),
                $(".zoomPup", el).css({ cursor: "move" })),
                "innerzoom" == settings.zoomType &&
                  $(".zoomWrapper", el).css({ cursor: "crosshair" }),
                $(".zoomPad", el).bind("mouseenter mouseover", function (t) {
                  (img.attr("title", ""),
                    $(el).attr("title", ""),
                    (el.zoom_active = !0),
                    smallimage.fetchdata(),
                    el.largeimageloaded ? obj.activate(t) : obj.load());
                }),
                $(".zoomPad", el).bind("mouseleave", function (t) {
                  obj.deactivate();
                }),
                $(".zoomPad", el).bind("mousemove", function (t) {
                  if (
                    t.pageX >
                      smallimage.pos.r +
                        parseFloat(
                          $(el).find("img:eq(0)").css("margin-right"),
                        ) ||
                    t.pageX <
                      smallimage.pos.l -
                        parseFloat(
                          $(el).find("img:eq(0)").css("margin-left"),
                        ) ||
                    t.pageY < smallimage.pos.t ||
                    t.pageY > smallimage.pos.b
                  )
                    return (lens.setcenter(), !1);
                  ((el.zoom_active = !0),
                    el.largeimageloaded &&
                      !$(".zoomWindow", el).is(":visible") &&
                      obj.activate(t),
                    el.largeimageloaded &&
                      ("drag" != settings.zoomType ||
                        ("drag" == settings.zoomType && el.mouseDown)) &&
                      lens.setposition(t));
                }));
              var thumb_preload = new Array(),
                i = 0,
                thumblist = new Array();
              if (
                ((thumblist = $("a").filter(function () {
                  var t = new RegExp(
                      "gallery[\\s]*:[\\s]*'" + $.trim(el.rel) + "'",
                      "i",
                    ),
                    e = $(this).attr("rel");
                  if (t.test(e)) return this;
                })),
                thumblist.length > 0)
              ) {
                var first = thumblist.splice(0, 1);
                thumblist.push(first);
              }
              thumblist.each(function () {
                if (settings.preloadImages) {
                  var thumb_options = $.extend(
                    {},
                    eval("(" + $.trim($(this).attr("rel")) + ")"),
                  );
                  ((thumb_preload[i] = new Image()),
                    (thumb_preload[i].src = thumb_options.largeimage),
                    i++);
                }
                $(this).click(function (t) {
                  return (
                    !$(this).hasClass("zoomThumbActive") &&
                    (thumblist.each(function () {
                      $(this).removeClass("zoomThumbActive");
                    }),
                    t.preventDefault(),
                    obj.swapimage(this),
                    !1)
                  );
                });
              });
            },
            load: function () {
              if (0 == el.largeimageloaded && 0 == el.largeimageloading) {
                var t = $(el).attr("href");
                ((el.largeimageloading = !0), largeimage.loadimage(t));
              }
            },
            activate: function (t) {
              (clearTimeout(el.timer), lens.show(), stage.show());
            },
            deactivate: function (t) {
              switch (settings.zoomType) {
                case "drag":
                  break;
                default:
                  (img.attr("title", el.imagetitle),
                    $(el).attr("title", el.title),
                    settings.alwaysOn
                      ? lens.setcenter()
                      : (stage.hide(), lens.hide()));
              }
              el.zoom_active = !1;
            },
            swapimage: function (link) {
              ((el.largeimageloading = !1), (el.largeimageloaded = !1));
              var options = new Object();
              if (
                ((options = $.extend(
                  {},
                  eval("(" + $.trim($(link).attr("rel")) + ")"),
                )),
                !options.smallimage || !options.largeimage)
              )
                throw (
                  alert(
                    "ERROR :: Missing parameter for largeimage or smallimage.",
                  ),
                  "ERROR :: Missing parameter for largeimage or smallimage."
                );
              var smallimage = options.smallimage,
                largeimage = options.largeimage;
              return (
                $(link).addClass("zoomThumbActive"),
                $(el).attr("href", largeimage),
                img.attr("src", smallimage),
                lens.hide(),
                stage.hide(),
                obj.load(),
                !1
              );
            },
          }),
          img[0].complete &&
            (smallimage.fetchdata(),
            0 == $(".zoomPad", el).length && obj.create()),
          $(el).data("jqzoom", obj));
      }),
      ($.jqzoom = {
        defaults: {
          zoomType: "standard",
          zoomWidth: 300,
          zoomHeight: 300,
          xOffset: 10,
          yOffset: 0,
          position: "right",
          preloadImages: !0,
          preloadText: "Loading zoom",
          title: !0,
          lens: !0,
          imageOpacity: 0.4,
          alwaysOn: !1,
          showEffect: "show",
          hideEffect: "hide",
          fadeinSpeed: "slow",
          fadeoutSpeed: "2000",
        },
        disable: function (t) {
          return ($(t).data("jqzoom").disable(), !1);
        },
        enable: function (t) {
          return ($(t).data("jqzoom").enable(), !1);
        },
        disableAll: function (t) {
          jqzoompluging_disabled = !0;
        },
        enableAll: function (t) {
          jqzoompluging_disabled = !1;
        },
      }));
  })(jQuery),
  (function (t, e, i) {
    var o = /\+/g;
    function n(t) {
      return t;
    }
    function s(t) {
      return decodeURIComponent(t.replace(o, " "));
    }
    ((t.cookie = function (i, o, a) {
      if (void 0 !== o && !/Object/.test(Object.prototype.toString.call(o))) {
        if (
          ((a = t.extend({}, t.cookie.defaults, a)),
          null === o && (a.expires = -1),
          "number" == typeof a.expires)
        ) {
          var r = a.expires,
            l = (a.expires = new Date());
          l.setDate(l.getDate() + r);
        }
        return (
          (o = String(o)),
          (e.cookie = [
            encodeURIComponent(i),
            "=",
            a.raw ? o : encodeURIComponent(o),
            a.expires ? "; expires=" + a.expires.toUTCString() : "",
            (a.path, "; path=/"),
            a.domain ? "; domain=" + a.domain : "",
            a.secure ? "; secure" : "",
          ].join(""))
        );
      }
      for (
        var d,
          c = (a = o || t.cookie.defaults || {}).raw ? n : s,
          u = e.cookie.split("; "),
          p = 0;
        (d = u[p] && u[p].split("="));
        p++
      )
        if (c(d.shift()) === i) return c(d.join("="));
      return null;
    }),
      (t.cookie.defaults = {}),
      (t.removeCookie = function (e, i) {
        return null !== t.cookie(e, i) && (t.cookie(e, null, i), !0);
      }));
  })(jQuery, document),
  (function (t) {
    var e = navigator.userAgent;
    if (
      /iPhone|iPad|iPod/.test(navigator.platform) &&
      /OS [1-5]_[0-9_]* like Mac OS X/i.test(e) &&
      e.indexOf("AppleWebKit") > -1
    ) {
      var i = t.document;
      if (i.querySelector) {
        var o,
          n,
          s,
          a,
          r = i.querySelector("meta[name=viewport]"),
          l = r && r.getAttribute("content"),
          d = l + ",maximum-scale=1",
          c = l + ",maximum-scale=10",
          u = !0;
        r &&
          (t.addEventListener("orientationchange", p, !1),
          t.addEventListener(
            "devicemotion",
            function (e) {
              ((a = e.accelerationIncludingGravity),
                (o = Math.abs(a.x)),
                (n = Math.abs(a.y)),
                (s = Math.abs(a.z)),
                (t.orientation && 180 !== t.orientation) ||
                !(o > 7 || (((s > 6 && n < 8) || (s < 8 && n > 6)) && o > 5))
                  ? u || p()
                  : u && (r.setAttribute("content", d), (u = !1)));
            },
            !1,
          ));
      }
    }
    function p() {
      (r.setAttribute("content", c), (u = !0));
    }
  })(this),
  (function () {
    "use strict";
    if (!window.$ || !window._)
      return (
        window.console &&
        console.log &&
        console.log("Requires: JQuery & Underscore")
      );
    var t = $(window),
      e = $(document),
      i =
        ($("body"),
        function (t, e) {
          return (
            (e = e || o),
            function () {
              return t && "apply" in t && t.apply(e, arguments || []);
            }
          );
        }),
      o = {
        namespace: ".global ",
        init: function () {
          return this.bind().caller("init");
        },
        ready: function () {
          return this.caller("ready");
        },
        load: function () {
          return this.caller("load");
        },
        caller: function (t) {
          var e,
            i = this && t in this && this[t];
          for (var o in i)
            i.hasOwnProperty(o) &&
              "call" in i[o] &&
              !1 !== (e = i[o].call(i)) &&
              console.log(e || o);
          return this;
        },
        bind: function () {
          var o = this.namespace,
            n = i(this.ready),
            s = i(this.load);
          return (
            e.off(o).on("ready" + o, n),
            t.off(o).on("load" + o, s),
            this
          );
        },
      };
    ($.extend(o.init, {}), (window.global = o.init()));
  })(),
  (function () {
    "use strict";
    var t;
    $(".navigation-table") &&
      ($(".navigation-table").find("li.highlight").removeClass("highlight"),
      $(".breadcrumb div")[2] && (t = $($(".breadcrumb div")[2]).text().trim()),
      t && (t = t.replace("&amp;", "&")),
      $("li[data-foritem*='" + t + "']").length > 0
        ? $($("li[data-foritem*='" + t + "']")).addClass("highlight")
        : ((t = $($(".breadcrumb div")[1]).text().trim()) &&
            (t = t.replace("&amp;", "&")),
          $("li[data-foritem*='" + t + "']") &&
            $($("li[data-foritem*='" + t + "']")).addClass("highlight")));
    var e = setInterval(function () {
      var t = $(".pp-legacy__pixel");
      "checkoutstep1" == window.pageType || "cart" == window.pageType
        ? t.length > 0 &&
          ($(".pp-legacy__pixel").attr("alt", ""), clearInterval(e))
        : clearInterval(e);
    }, 1e3);
    ($("#securityChat").length > 0 &&
      ($("#securityChat").find("img").attr("alt", ""),
      $("#securityChat").find("a > img").attr("alt", "Chat Button")),
      $(window).width() >= 1100
        ? $("#securityChat").length > 0 &&
          $("#securityChat").children().appendTo($("#chatButtonDesktop"))
        : $("#securityChat").length > 0 &&
          $("#securityChat").children().appendTo($("#chatButtonMobile")));
    var i,
      o = $("#header"),
      n = $("#main");
    (0 == o.length && (o = $("#nav-desktop")),
      (i = $(window).width()),
      $("#productDetailsFixedHeader").length > 0 &&
        ($("#productDetailsFixedHeader").css("position", "relative"),
        $("#productDetailsFixedHeader").css("top", $("#header").height())),
      i < 600 && o.hasClass("checkout-header") && o.hasClass("fixed")
        ? (o.removeClass("fixed"), n.css("margin-top", 0))
        : o.hasClass("fixed") &&
          n.css({ "margin-top": o.outerHeight() - 1 + "px" }));
    var s = $(window);
    ($(document), $("body"));
    ($(document).on("click", ".promo_model_close", function (t) {
      (t.stopPropagation(),
        $(this).closest(".promotion_container").removeClass("active"));
    }),
      $(document).on("click", ".promo_more", function (t) {
        (t.stopPropagation(),
          $(this).closest(".promotion_container").addClass("active"));
      }),
      $(document).on("click", ".btn-notifyme", function () {
        ($("#notificationModel").show(),
          $(".notification_image_container").empty(),
          $(".notification_image_container").prepend(
            $(".product-image-container div[data-slick-index=0] img").clone(),
          ),
          $("#notificationModel .selectedcolor_title").html(
            $("h1.headline").text(),
          ),
          userprofile.email && $("#notify-email").val(userprofile.email));
      }),
      $(document).on("click", ".close-notification,.got-it-btn", function () {
        ($("#notificationModel").fadeOut(),
          $(".notification-wrapper-form").show(),
          $(".notification-wrapper-success-active").remove(),
          $(".notification_image_container img").remove(),
          $(".color-container a").remove());
      }),
      $(document).on("submit", "#notificationModel form", function (t) {
        if (
          (t.preventDefault(),
          !$(this).parsley().isValid() || 0 == $("#notify-email").val().length)
        )
          return !1;
        var e = $($(".product-number span")[0]).text();
        "" == e &&
          (e = $("#product-content .swatches .selected").data("variantid"));
        var i = {
            skuAndEmail: e + $("#notify-email").val(),
            EmailAddress: $("#notify-email").val(),
            BrandId: utag_data_dynamic.site,
            ContentId: "NotifyOnStockSignUp",
            SiteId: utag_data_dynamic.site,
            SiteLocaleId: "",
            Sku: e,
            Source: "NotifyOnStock",
            CountryCode: utag_data_dynamic.countryCode,
            Language: "",
            ProductImageUrl: $($(".product-image-container img")[0]).attr(
              "src",
            ),
            ProductName: "",
            ProductPageUrl: location.href,
            ProductShortDesc: "",
            CategoryId: "",
            MarketingOptIn: !!$("#marketOptin:checked").prop("checked"),
          },
          o = {
            type: "POST",
            dataType: "json",
            data: JSON.stringify(i),
            pid: e,
          },
          n = app.util.appendParamsToUrl(app.urls.NotifyInstock, o);
        app.ajax.load({
          url: n,
          callback: function (t) {
            if ("Success" == $(t).text()) {
              var e = $(".notification-wrapper-success")
                .clone()
                .addClass("notification-wrapper-success-active");
              ($("#notificationModel").append(e),
                $(".email-address-notify").html($("#notify-email").val()),
                $(".notification-wrapper-form").fadeOut(),
                $(".notification-wrapper-success").fadeIn(),
                $("#notify-email").val(""),
                $("#marketOptin").prop("checked", !1),
                $("#marketOptin").trigger("change"));
            }
          },
        });
      }),
      $(document).on("submit", "#subscriptionModel form", function (t) {
        t.preventDefault();
        var e = $(this);
        if (!e.parsley().isValid() || 0 == $("#email").val().length) return !1;
        ((document.cookie =
          "gtmemail1=" + sha256($("#email").val().toLowerCase())),
          (document.cookie =
            "gtmemail3=" + sha256($("#email").val().toLowerCase())));
        var i =
          $(this).attr("action") + "?" + e.serialize() + "&welcomepopup=true";
        app.ajax.load({
          url: i,
          callback: function (t) {
            $("#subscriptionModel .form-containor").html(t);
            var e = new Date().getTime();
            localStorage.setItem("isSubscriptionModel", e);
          },
        });
      }),
      $(document).on("click", ".dialogify-close", function () {
        if (!localStorage.getItem("isSubscriptionModel")) {
          var t = new Date().getTime();
          localStorage.setItem("isSubscriptionModel", t);
        }
        $("#subscriptionModel").hide();
      }),
      $(document).on(
        "click",
        "#subscriptionModel  .close1, #subscriptionModel  .close-newsletter",
        function (t) {
          if (
            (t.preventDefault(), !localStorage.getItem("isSubscriptionModel"))
          ) {
            var e = new Date().getTime();
            localStorage.setItem("isSubscriptionModel", e);
          }
          $("#subscriptionModel").hide();
        },
      ),
      $(document).on("click", "#subscriptionModel #email", function () {
        $(this).siblings("label").addClass("active");
      }),
      $(document).on("focusin", "#subscriptionModel #email", function () {
        $(this).siblings("label").addClass("active");
      }),
      (window.global = window.global || {}),
      (global.ready = global.ready || function () {}),
      $(function () {
        $("#faqIframe").each(function () {
          var t = $(this);
          (t.width(t.closest(".support-container, .tab-content").width() - 16),
            s.resize(function () {
              t.width(
                t.closest(".support-container, .tab-content").width() - 16,
              );
            }));
        });
      }),
      $.extend(global.ready, {
        "activate-tooltips": function () {
          $("[data-toggle='tooltip']").tooltip({ html: !0 });
        },
        "activate-custom-select": function () {
          $("select.form-control").customSelect();
        },
        "form-auto-validation-parsley": function () {
          var t = $('form:not(.no-validation):not([data-validate="false"])');
          if (0 === t.length)
            return "DOM does not contain form elements to validate.";
          function e(t) {
            return (
              t.length >= 1 &&
              t.length <= 35 &&
              new RegExp("^([À-ſ-a-zA-Z]| )+$").test(t)
            );
          }
          function i(t) {
            return (
              t.length >= 0 &&
              t.length <= 35 &&
              new RegExp("^(À-ſ\\w| |.)+$").test(t)
            );
          }
          t.each(function () {
            $(this).parsley({
              excluded:
                " :input[readonly], :input[disabled], input.has-placeholder, :input.ignore",
              successClass: "has-success",
              errorClass: "has-error",
              trigger: "focusin focusout change",
              priorityEnabled: !1,
              validationMinlength: 1,
              validateIfUnchanged: !0,
              errors: {
                classHandler: function (t, e) {
                  return t && t.parent();
                },
                container: function (t, e) {
                  return e ? t : t.parent();
                },
              },
              listeners: {
                onFieldValidate: function (t, e) {
                  t.next(".server-error-list").remove();
                  var i = t.next(".bootstrap-select");
                  return (i = i.length ? i : t).is(":hidden");
                },
              },
              validators: {
                matchemail: function () {
                  return {
                    validate: function (t, e, i) {
                      return (
                        (i.options.validateIfUnchanged = !0),
                        t === $(e).val()
                      );
                    },
                    priority: 64,
                  };
                },
                matchpass: function () {
                  return {
                    validate: function (t, e, i) {
                      return (
                        (i.options.validateIfUnchanged = !0),
                        t === $(e).val()
                      );
                    },
                    priority: 64,
                  };
                },
                phonenorthamerica: function () {
                  return {
                    validate: function (t) {
                      return new RegExp(app.constants.PHONE_REG).test(t);
                    },
                    priority: 20,
                  };
                },
                phonecolumbia: function () {
                  return {
                    validate: function (t) {
                      return new RegExp("^[0-9]{10}$").test(t);
                    },
                    priority: 20,
                  };
                },
                phonechile: function () {
                  return {
                    validate: function (t) {
                      return new RegExp("^[0-9]{9}$").test(t);
                    },
                    priority: 20,
                  };
                },
                checkdob: function () {
                  return {
                    validate: function (t) {
                      return new RegExp(app.constants.DOB_REG).test(t);
                    },
                    priority: 20,
                  };
                },
                firstnameeurope: function () {
                  return {
                    validate: function (t) {
                      return e(t);
                    },
                    priority: 20,
                  };
                },
                lastnameeurope: function () {
                  return {
                    validate: function (t) {
                      return e(t);
                    },
                    priority: 20,
                  };
                },
                companyeurope: function () {
                  return {
                    validate: function (t) {
                      return i(t);
                    },
                    priority: 20,
                  };
                },
                housenoeurope: function () {
                  return {
                    validate: function (t) {
                      return i(t);
                    },
                    priority: 20,
                  };
                },
                cityeurope: function () {
                  return {
                    validate: function (t) {
                      return i(t);
                    },
                    priority: 20,
                  };
                },
                postalcodeus: function () {
                  return {
                    validate: function (t) {
                      var e,
                        i = new RegExp(app.constants.POSTAL_CODE_PATTERN),
                        o = !0,
                        n = !!t.match(i),
                        s = app.resources.INVALID_ZIP;
                      return (
                        app.constants.EXCLUDED_POST_CODES &&
                          ((o = !_.find(
                            app.constants.EXCLUDED_POST_CODES.split(","),
                            function (e) {
                              return e === t.substr(0, e.length).toLowerCase();
                            },
                          )) ||
                            (s = app.resources.EXCLUDED_ZIP)),
                        !(e = n && o) &&
                          $("[parsley-postalcodeus]")
                            .parent()
                            .find("li.postalcodeus")
                            .text(s),
                        e
                      );
                    },
                    priority: 21,
                  };
                },
                nomultiplewhitespace: function () {
                  return {
                    validate: function (t) {
                      return null === t.match(/\s{2,}/g);
                    },
                    priority: 64,
                  };
                },
                addressemea: function () {
                  return {
                    validate: function (t) {
                      return $("[houseNo]").val().length + t.length <= 34;
                    },
                    priority: 64,
                  };
                },
                nameemea: function () {
                  return {
                    validate: function (t) {
                      return $("[firstname]").val().length + t.length <= 34;
                    },
                    priority: 64,
                  };
                },
                brazilcpf: function () {
                  return {
                    validate: function (t, e, i) {
                      return /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/g.test(t);
                    },
                  };
                },
              },
              messages: {
                phonenorthamerica: app.resources.INVALID_PHONE,
                checkdob: app.resources.INVALID_DOB,
                postalcodeus: app.resources.INVALID_ZIP,
                companyeurope: app.resources.ENTER_COMPANY,
                housenoeurope: app.resources.ENTER_HOUSENO,
                cityeurope: app.resources.ENTER_CITY,
                firstnameeurope: app.resources.ENTER_FIRST_NAME,
                lastnameeurope: app.resources.ENTER_LAST_NAME,
                matchemail: app.resources.NOT_MATCH_EMAIL,
                matchpass: app.resources.NOT_MATCH_PASS,
                addressemea: app.resources.ADDRESS_MAX_LENGTH,
                nameemea: app.resources.NAME_MAX_LENGTH,
                brazilcpf: app.resources.BRAZIL_CPF,
              },
            });
          });
        },
        "scroll-to-top": function () {
          var t = ".to-top ",
            e = $(t);
          if (!e.length) return !1;
          e.off(t).on("click" + t, function () {
            $("body, html").stop().animate({ scrollTop: 0 }, 1e3);
          });
        },
        smoothScrolling: function () {
          $(window);
          var t = $(document.body).find("> header"),
            e = $("#main"),
            i = $(".special-link");
          e.css("margin-top", t.outerHeight());
          (i.on("click", function () {
            $("body, html").stop().animate({ scrollTop: 0 }, 500);
          }),
            $(document).on(
              "click.onpage",
              ".link-onpage, .link-onpage-hook",
              function () {
                if (
                  location.pathname.replace(/^\//, "") ===
                    this.pathname.replace(/^\//, "") ||
                  location.hostname === this.hostname
                ) {
                  var t = $(this.hash);
                  if (
                    (t = t.length ? t : $("[id=" + this.hash.slice(1) + "]"))
                      .length
                  ) {
                    $("html, body").animate(
                      {
                        scrollTop:
                          t.offset().top -
                          ((i = $("body > header.fixed")),
                          i.length ? i.outerHeight() : 0),
                      },
                      400,
                    );
                    var e = !1;
                    return (
                      !(function (t) {
                        return t && "href" in t && -1 !== t.href.indexOf("#");
                      })(t[0])
                        ? t.data("onpage-hook") &&
                          (e = $(t.data("onpage-hook")))
                        : (e = t),
                      e && e.click(),
                      !1
                    );
                  }
                }
                var i;
              },
            ));
        },
        hashchange: function () {
          window.location.hash && $(window).trigger("hashchange");
        },
      }),
      $.extend(global.ready, {
        "activate-product-tiles": function () {
          app.product.tile.init();
        },
      }),
      $.extend(global.ready, {
        "copy-mobile-hide": function () {
          $(window).width() < 600 &&
            $(".bannerCopy").length > 0 &&
            (1 == $(".bannerCopy").data("show")
              ? ($(".bannerContainer").find(".copy").length > 0 &&
                  $(".bannerContainer").find(".copy").removeClass("hidden-xs"),
                $(".bannerContainer").find(".subheadline").length > 0 &&
                  $(".bannerContainer")
                    .find(".subheadline")
                    .removeClass("hidden-xs"),
                $(".hero-carousel .slide-text-content").find(".subheadline")
                  .length > 0 &&
                  $(".hero-carousel .slide-text-content")
                    .find(".subheadline")
                    .removeClass("hidden-xs"),
                $(".hero-carousel .slide-text-content").find(".copy").length >
                  0 &&
                  $(".hero-carousel .slide-text-content")
                    .find(".copy")
                    .removeClass("hidden-xs"))
              : ($(".bannerContainer").find(".copy").length > 0 &&
                  $(".bannerContainer").find(".copy").addClass("hidden-xs"),
                $(".bannerContainer").find(".subheadline").length > 0 &&
                  $(".bannerContainer")
                    .find(".subheadline")
                    .addClass("hidden-xs"),
                $(".hero-carousel .slide-text-content").find(".subheadline")
                  .length > 0 &&
                  $(".hero-carousel .slide-text-content")
                    .find(".subheadline")
                    .addClass("hidden-xs"),
                $(".hero-carousel .slide-text-content").find(".copy").length >
                  0 &&
                  $(".hero-carousel .slide-text-content")
                    .find(".copy")
                    .addClass("hidden-xs")));
        },
      }),
      $.extend(global.ready, {
        "account-session-expire": function () {
          var t,
            e,
            i = new Date().getTime(),
            o = 6e4,
            n = 30,
            s = 5,
            a = !0;
          function r() {
            var t,
              e =
                ((t = new Date(+$.cookie("account-session-expire"))),
                (new Date() - t) / o),
              i = e >= n;
            if (e < n - s) return (l((n - s - e) * o), void d((n - e) * o));
            e = Math.floor(e);
            var a = { title: "&nbsp;", closable: !1 };
            a.buttons = i
              ? [
                  {
                    label: app.resources.ACCOUNT_EXPIRE_SIGNIN,
                    action: function (t) {
                      window.location = app.urls.accountShow;
                    },
                  },
                ]
              : [
                  {
                    label: app.resources.ACCOUNT_EXPIRE_CONTINUE,
                    action: function (t) {
                      t.close();
                    },
                  },
                ];
            var r = new BootstrapDialog(a);
            (r.realize(), r.getModal().addClass("vip-popup"));
            var c = r.getModalBody().find(".bootstrap-dialog-message").first();
            return (
              c.append(
                $("<h1></h1>")
                  .addClass("h2 heading-soft heading-accent-color")
                  .append(
                    i
                      ? app.resources.ACCOUNT_EXPIRE_EXPIRED
                      : app.resources.ACCOUNT_EXPIRE_ABOUTTOEXPIRE,
                  ),
              ),
              c.append(
                i
                  ? app.resources.ACCOUNT_EXPIRE_EXPIRED_DESC
                  : app.resources.ACCOUNT_EXPIRE_ABOUTTOEXPIRE_DESC.replace(
                      "{0}",
                      e +
                        " " +
                        (1 == e
                          ? app.resources.ACCOUNT_EXPIRE_MINUTE
                          : app.resources.ACCOUNT_EXPIRE_MINUTES),
                    ),
              ),
              r.open(),
              i ||
                setTimeout(
                  function () {
                    r.close();
                  },
                  (s / 2) * o,
                ),
              r
            );
          }
          function l(t) {
            s > 0 && (clearTimeout(e), (e = setTimeout(r, t)));
          }
          function d(e) {
            a && (clearTimeout(t), (t = setTimeout(r, e)));
          }
          ($.cookie("account-session-expire", new Date().getTime(), {
            expires: new Date(i + n * o),
            path: "/",
          }),
            $(".vipUserLogged").first().data("vipuserlogged") &&
              (l((n - s) * o), d(n * o)));
        },
      }),
      $.extend(global.ready, {
        "email-signup-form": function () {
          $("form.footer-email-signup-form, .fs-email-signup-form").submit(
            function (t) {
              t.preventDefault();
              var e = $(this);
              if (!e.parsley().isValid()) return !1;
              var i = $(this).attr("action") + "?" + e.serialize();
              app.ajax.load({
                url: i,
                callback: function (t) {
                  (BootstrapDialog.show({
                    title: "",
                    size: "signup-modal",
                    message: t,
                  }),
                    e.find("input[name=email]").trigger("blur").val(""),
                    e.parsley().reset());
                },
              });
            },
          );
        },
      }),
      $.extend(global.ready, {
        neuraflash: function () {
          var t = window.app.preferences.thirdPartyScriptsTreatment,
            e = window.app.preferences.neuraflashEnabled;
          t ||
            ($("#chatBotContainer").length > 0 &&
              e &&
              setTimeout(function () {
                "undefined" == typeof userprofile
                  ? ((nfChatPageContext.firstName = ""),
                    (nfChatPageContext.lastName = ""),
                    (nfChatPageContext.email = ""))
                  : ((nfChatPageContext.firstName = userprofile.firstname),
                    (nfChatPageContext.lastName = userprofile.lastname),
                    (nfChatPageContext.email = userprofile.email));
                var t = document.createElement("script"),
                  e = communityUrl + "/resource/JBLBOT/scripts/bot.js";
                (t.setAttribute("type", "text/javascript"),
                  t.setAttribute("src", e + "?t=" + Date.now()),
                  document.getElementsByTagName("head")[0].appendChild(t));
              }, 3e3));
        },
      }),
      $.extend(global.ready, {
        topStripTimer: function () {
          if (0 != $(".topstripTimer").length) {
            var t = $(".topstripTimer").data("dontshowtimerdevice");
            ("Mobile" == t
              ? $(".promo-item__info").append(
                  "<div class='topstriptimer   hidden-xs'><div class='topstripdays'><span class='topstripdaysval'>0</span><span class='dayslabel'></span></div><div class='topstriphours'><span class='topstriphoursval'>0</span><span class='hourslabel'></span></div><div class='topstripminutes'><span class='topstripminutesval'>0</span><span class='minuteslabel'></span></div><div class='topstripseconds'><span class='topstripsecondsval'>0</span><span class='secondslabel'></span></div></div>",
                )
              : "Desktop" == t
                ? $(".promo-item__info").append(
                    "<div class='topstriptimer  hidden-sm hidden-md hidden-lg'><div class='topstripdays'><span class='topstripdaysval'>0</span><span class='dayslabel'></span></div><div class='topstriphours'><span class='topstriphoursval'>0</span><span class='hourslabel'></span></div><div class='topstripminutes'><span class='topstripminutesval'>0</span><span class='minuteslabel'></span></div><div class='topstripseconds'><span class='topstripsecondsval'>0</span><span class='secondslabel'></span></div></div>",
                  )
                : $(".promo-item__info").append(
                    "<div class='topstriptimer'><div class='topstripdays'><span class='topstripdaysval'>0</span><span class='dayslabel'></span></div><div class='topstriphours'><span class='topstriphoursval'>0</span><span class='hourslabel'></span></div><div class='topstripminutes'><span class='topstripminutesval'>0</span><span class='minuteslabel'></span></div><div class='topstripseconds'><span class='topstripsecondsval'>0</span><span class='secondslabel'></span></div></div>",
                  ),
              $(".dayslabel").text($(".topstripTimer").data("daylabel")),
              $(".hourslabel").text($(".topstripTimer").data("hourslabel")),
              $(".minuteslabel").text($(".topstripTimer").data("minuteslabel")),
              $(".secondslabel").text(
                $(".topstripTimer").data("secondslabel"),
              ));
          }
          var e = setInterval(function () {
            var t = new Date();
            if (0 != $(".topstripTimer").length) {
              var i = $(".topstripTimer").data("timerobj");
              t = new Date(
                parseInt(i.timerYear),
                parseInt(i.timerMonth),
                parseInt(i.timerDate),
                parseInt(i.timerHour),
                parseInt(i.timerMin),
                parseInt(i.timerSec),
              );
              var o = new Date(t),
                n = new Date(),
                s =
                  (o - new Date(n.valueOf() + 6e4 * n.getTimezoneOffset())) /
                  1e3,
                a = (s = Math.floor(s)) / 60;
              s %= 60;
              var r = (a = Math.floor(a)) / 60;
              a %= 60;
              var l = (r = Math.floor(r)) / 24;
              ((r %= 24),
                (l = Math.floor(l)),
                $(".topstripdaysval").text(l),
                $(".topstriphoursval").text(r),
                $(".topstripminutesval").text(a),
                $(".topstripsecondsval").text(s),
                0 == l &&
                  0 == r &&
                  0 == a &&
                  0 == s &&
                  ($(".promo-item__info").hide(), clearInterval(e)));
            }
          }, 1e3);
        },
      }),
      $.extend(global.ready, {
        backtoTop: function () {
          ($("#header"), $("#main"));
          ($(window).scroll(function () {
            $(this).scrollTop() > 50
              ? $("#back-to-top").fadeIn()
              : $("#back-to-top").fadeOut();
          }),
            $("#back-to-top").click(function () {
              return (
                $("#back-to-top").tooltip("hide"),
                $("body,html").animate({ scrollTop: 0 }, 800),
                !1
              );
            }));
        },
      }),
      $(document).on("ready", function () {
        notifyInstockButton();
        var t = $("[parsley-brazilcpf]");
        t.length &&
          t.on("input", function (t) {
            var e = $(this),
              i = e.val().replace(/[^0-9]+/g, ""),
              o = i.length,
              n = i.slice(0, 3) + ".",
              s = i.slice(3, 6) + ".",
              a = i.slice(6, 9) + "-";
            o < 4
              ? e.val(i)
              : o >= 4 && o < 7
                ? e.val(n + i.slice(3))
                : o >= 7 && o < 10
                  ? e.val(n + s + i.slice(6))
                  : o >= 10 && o < 12
                    ? e.val(n + s + a + i.slice(9))
                    : o >= 12 && e.val(n + s + a + i.slice(9, 11));
          });
      }),
      $(document).on(
        "click",
        "#dwfrm_newslettersubscription_submit",
        function (t) {
          (t.preventDefault(),
            (document.cookie =
              "gtmemail1=" +
              sha256(
                $(t.currentTarget)
                  .parent()
                  .find("input[type='email']")
                  .val()
                  .toLowerCase(),
              )),
            (document.cookie =
              "gtmemail3=" +
              sha256(
                $(t.currentTarget)
                  .parent()
                  .find("input[type='email']")
                  .val()
                  .toLowerCase(),
              )),
            "button" == this.type
              ? (grecaptcha.render("dwfrm_newslettersubscription_submit", {
                  sitekey: window.app.preferences.getReCaptchaSiteKey,
                  callback: onSubmit,
                }),
                grecaptcha.execute())
              : "submit" == this.type &&
                ($(this).parents("#dwfrm_newslettersubscription").submit(),
                $("#dwfrm_newslettersubscription_emailAddress").val("")));
        },
      ));
  })(),
  (function () {
    "use strict";
    ($(window), $(document), $("body, html"), $(document.body));
    ((window.global = window.global || {}),
      (global.load = global.load || function () {}),
      $.extend(global.load, {
        "subscription-popup": function () {
          if ($("#subscriptionModel").length > 0) {
            var t = new Date().getTime(),
              e = localStorage.getItem("isSubscriptionModel");
            if (null == e) {
              var i = $("#delayTime"),
                o = 0;
              i.length > 0 && (o = parseInt(i.data("delay")));
              var n = setInterval(function () {
                ($("#subscriptionModel").show(),
                  newsletterPopupGTM(),
                  clearInterval(n));
              }, o);
            } else
              "true" === e
                ? localStorage.removeItem("isSubscriptionModel")
                : t - e > 5184e6 &&
                  localStorage.removeItem("isSubscriptionModel");
          }
        },
        "get-fixed-header-height": function () {
          var t = $("#header"),
            e = $("#main");
          (t.hasClass("fixed") &&
            e.css({ "margin-top": t.outerHeight() - 1 + "px" }),
            app.product && app.product.tile && app.product.tile.init());
        },
        "homepage-hero-carousel": function () {
          var t = $(".module-hero-slides"),
            e = ($(".homepage-hero-container").find(".hero-carousel"), "focus");
          ($(".hero-carousel").on(
            "click",
            ".slick-next,.slick-prev",
            function () {
              e = "click";
            },
          ),
            t.length > 0 &&
              ($(".hero-carousel").show(),
              $(".hero-carousel").slick({
                autoplay: !0,
                autoplaySpeed: 8e3,
                dots: !0,
                customPaging: function (t, e) {
                  return (
                    '<div class="tab ' +
                    $(t.$slides[e]).data("slide") +
                    '"></div>'
                  );
                },
                slidesToScroll: 1,
                onAfterChange: function () {
                  if ("hidden" != document.visibilityState) {
                    if (
                      ((i = ".hero-carousel"),
                      (o = $(window).scrollTop()),
                      (n = o + $(window).height()),
                      (s = $(i).offset().top),
                      (a = s + $(i).height()),
                      s <= n && a >= o)
                    ) {
                      var t = $(
                        ".hero-carousel .slick-slide.slick-active",
                      ).data("slide");
                      utag.link({
                        capture_method: e,
                        site_event: "homepage slider impression",
                        internal_campaign: t,
                      });
                    }
                    e = "focus";
                  }
                  var i, o, n, s, a;
                },
              })));
        },
        "pdp-video-carousel": function () {
          var t = $(".module-video-slides"),
            e = ($(".pdp-video-container").find(".video-carousel"), !1);
          ($(window).width() > 600 && (e = !0),
            $(".video-carousel").on(
              "click",
              ".slick-next,.slick-prev",
              function () {
                ("click");
              },
            ),
            t.length > 0 &&
              ($(".video-carousel").show(),
              $(".video-carousel").slick({
                autoplay: !1,
                autoplaySpeed: 8e3,
                dots: !0,
                arrows: !1,
                draggable: !1,
                swipe: !1,
                twoWaySlider: e,
                responsive: [{ breakpoint: 600, settings: { swipe: !0 } }],
                customPaging: function (t, e) {
                  return (
                    '<div class="tab ' +
                    $(t.$slides[e]).data("slide") +
                    '"></div>'
                  );
                },
                slidesToScroll: 1,
                onAfterChange: function () {
                  if ("hidden" != document.visibilityState) {
                    if (
                      ((t = ".video-carousel"),
                      (e = $(window).scrollTop()),
                      (i = e + $(window).height()),
                      (o = $(t).offset().top),
                      (n = o + $(t).height()),
                      o <= i && n >= e)
                    )
                      $(".video-carousel .slick-slide.slick-active").data(
                        "slide",
                      );
                    ("focus");
                  }
                  var t, e, i, o, n;
                },
              })));
        },
        "slick-carousel-one": function () {
          var t = $(".slick-carousel-one:not(.slick-initialized)");
          t.length > 0 &&
            t.slick({
              slidesToShow: 1,
              responsive: [{ breakpoint: 600, settings: { slidesToShow: 1 } }],
            });
        },
        "slick-carousel-three": function () {
          var t = $(".slick-carousel-three:not(.slick-initialized)");
          t.length > 0 &&
            t.slick({
              slidesToShow: 3,
              arrows: !0,
              dots: !1,
              responsive: [
                { breakpoint: 600, settings: { slidesToShow: 1 } },
                { breakpoint: 1100, settings: { slidesToShow: 2 } },
              ],
            });
        },
        "slick-carousel": function () {
          var t = $(".slick-carousel");
          t.length > 0 &&
            t.slick({
              slidesToShow: 2,
              responsive: [{ breakpoint: 600, settings: { slidesToShow: 1 } }],
            });
        },
        "slick-carousel-narrow": function () {
          var t = $(".slick-carousel-narrow");
          t.length > 0 &&
            (-1 ==
            $($(".slick-carousel-narrow")[0])
              .attr("class")
              .indexOf("slideNoCount")
              ? t.slick({
                  slidesToShow: 2,
                  responsive: [
                    { breakpoint: 800, settings: { slidesToShow: 1 } },
                  ],
                })
              : t.slick({
                  slidesToShow: 1,
                  responsive: [
                    { breakpoint: 800, settings: { slidesToShow: 1 } },
                  ],
                }));
        },
        "slick-carousel-custom": function () {
          var t = $(".slick-carousel-custom");
          if (0 !== t.length) {
            var e = JSON.parse(t.attr("data-carousel")) || "";
            t.length > 0 && "object" == typeof e && t.slick(e);
          }
        },
        "slick-carousel-custom-feature": function () {
          var t = $(".slick-carousel-custom-feature");
          if (0 !== t.length) {
            var e = JSON.parse(t.attr("data-carousel")) || "";
            t.length > 0 && "object" == typeof e && t.slick(e);
          }
        },
        "js-feature-slider": function () {
          var t = $(".js-feature-slider");
          0 !== t.length &&
            t.each(function () {
              var t = JSON.parse(
                $(this).attr("data-carousel")
                  ? $(this).attr("data-carousel")
                  : {},
              );
              "object" == typeof t && $(this).slick(t);
            });
        },
        "slick-pdpImages-custom": function () {
          var t = $(".slick-pdpImages-custom:not(.slick-initialized)");
          if (0 !== t.length) {
            var e = JSON.parse(t.attr("data-carousel")) || "";
            t.length > 0 && "object" == typeof e && t.slick(e);
          }
        },
        "slick-pdp-slider": function () {
          $(".js_v_slick:not(.slick-initialized)").slick({
            vertical: !0,
            verticalSwiping: !0,
            slidesToShow: 6,
            accessibility: !1,
          });
        },
        "slick-pdp-slider-video": function () {
          $(".js_v_slick-videos:not(.slick-initialized)").slick({
            vertical: !0,
            verticalSwiping: !0,
            slidesToShow: 5,
            accessibility: !1,
            infinite: !1,
            responsive: [
              { breakpoint: 1100, settings: { slidesToShow: 4 } },
              { breakpoint: 800, settings: { slidesToShow: 3 } },
            ],
          });
        },
        "slick-pdp-slider-jb": function () {
          $(".js_v_slick_jb:not(.slick-initialized)").slick({
            vertical: !0,
            verticalSwiping: !0,
            slidesToShow: 4,
            accessibility: !0,
          });
        },
        "plp-grid-reload": function () {
          $(document).bind("grid-update", function () {
            ($(".sort-by select").each(function (t) {
              $(this).hasClass("hasCustomSelect") || $(this).customSelect();
            }),
              $('[data-toggle="tooltip"]').tooltip());
          });
        },
        salesForceChatBot: function () {
          if (
            window.app.preferences.salesForceChatEnabled &&
            !$.isEmptyObject(app.chatSetting)
          ) {
            new URLSearchParams(window.location.search);
            ((window.chatOptions = {}),
              (chatOptions.countryCode = window.app.constants.COUNTRYCODE),
              "homepage" == window.pageType
                ? ((chatOptions.pageType = "ECommerce Home"),
                  (chatOptions.displayChatDelay =
                    window.app.chatSetting.homeChatDelay))
                : window.app.chatSetting.categoryType &&
                    "product" != window.pageType
                  ? ((chatOptions.pageType =
                      window.app.chatSetting.categoryType),
                    (chatOptions.displayChatDelay =
                      window.app.chatSetting.categoryChatDelay))
                  : ((chatOptions.pageType = "Other"),
                    (chatOptions.displayChatDelay =
                      window.app.chatSetting.otherChatDelay)),
              (chatOptions.language = window.app.chatSetting.chatLocale),
              (chatOptions.userFirstName = window.app.chatSetting.firstName),
              (chatOptions.userLastName = window.app.chatSetting.lastName),
              (chatOptions.userEmail = window.app.chatSetting.email),
              "undefined" != typeof initChatBot && initChatBot(chatOptions));
          }
        },
        neuraflash: function () {
          var t = window.app.preferences.thirdPartyScriptsTreatment,
            e = window.app.preferences.neuraflashEnabled;
          t &&
            $("#chatBotContainer").length > 0 &&
            e &&
            setTimeout(function () {
              "undefined" == typeof userprofile
                ? ((nfChatPageContext.firstName = ""),
                  (nfChatPageContext.lastName = ""),
                  (nfChatPageContext.email = ""))
                : ((nfChatPageContext.firstName = userprofile.firstname),
                  (nfChatPageContext.lastName = userprofile.lastname),
                  (nfChatPageContext.email = userprofile.email));
              var t = document.createElement("script"),
                e = communityUrl;
              (t.setAttribute("type", "text/javascript"),
                t.setAttribute("src", app.coValues.neuraflashLightningUrl),
                document.getElementsByTagName("head")[0].appendChild(t));
              var i = document.createElement("script");
              e = communityUrl + "/resource/JBLBOT/scripts/bot.js";
              (i.setAttribute("type", "text/javascript"),
                i.setAttribute("src", e + "?t=" + Date.now()),
                document.getElementsByTagName("head")[0].appendChild(i));
            }, 5e3);
        },
      }));
  })());
