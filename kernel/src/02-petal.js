/**
 * 花瓣几何、20 片装配、矿脉纹与几何合并
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Nc = __roseShaders.Nc
var Rv = __roseShaders.Rv
var { sin: Rt, cos: oo, abs: lo, PI: Ji } = Math
var Cv = 2 * Ji
var fn = [
  [4, 2.36, 1.78, 1.02, 0.21, 1.9],
  [4, 1.8, 2.04, 1.1, 0.89, 1.8],
  [3, 1.34, 2.32, 1.42, 0.07, 1.62],
  [3, 1.04, 2.51, 1.51, 1.04, 1.37],
  [3, 0.76, 2.61, 1.64, 0.15, 1.13],
  [2, 0.45, 2.69, 2.26, 1.44, 0.81],
  [1, 0.23, 2.76, 3.48, 0.21, 0.5],
]
var Oi = 44
var Fi = 42
var Mi = Oi + 1
var si = Mi * (Fi + 1)
var mn = (e, t, i, r, a) =>
  e * (1 - a) ** 3 + 3 * t * a * (1 - a) ** 2 + 3 * i * a * a * (1 - a) + r * a ** 3
function Pv(e, t, i) {
  let [, r, a, n, , s] = fn[e],
    o = e / (fn.length - 1),
    l = 1 + 0.06 * i(),
    c = (0.144 - 0.105 * o) * i(),
    h = 0.13 * i(),
    d = 0.16 * i(),
    u = Ji * i(),
    p = Math.max(0, oo(t + 0.14 + d)),
    m = 0.24 + 0.09 * i(),
    _ = new At(),
    g = [],
    f = []
  for (let T = 0; T <= Fi; T++)
    for (let A = 0; A <= Oi; A++) {
      let v = T === 0 || A === 0 || T === Fi || A === Oi,
        M = (A + (v ? 0 : 0.24 * i())) / Oi,
        C = (T + (v ? 0 : 0.24 * i())) / Fi
      if ((g.push(M, C), T === Fi || A === Oi)) continue
      let B = T * Mi + A,
        L = B + 1,
        z = B + Mi,
        j = z + 1
      i() > 0.03 ? f.push(B, L, z, z, L, j) : f.push(B, L, j, B, j, z)
    }
  ;(_.setIndex(f), _.setAttribute("uv", new Je(g.concat(g), 2)))
  function E(T) {
    let A = new gi(new Float32Array(6 * si), 3)
    for (let M = 0; M < si; M++) {
      let C = 2 * g[2 * M] - 1,
        B = g[2 * M + 1],
        L = lo(C),
        z = B ** 5,
        j = o ** 1.4,
        P = 1 - (0.973 - 0.94 * o) * B ** 2.82,
        R =
          n * C * (0.74 + 0.35 * Rt(Ji * 0.73 * B)) * P +
          (o * 0.91 + 0.19 + d) * B +
          0.19 * Rt(B * Ji) +
          h * z,
        W = (0.031 * Rt(C * 5 + u) * B * B + 0.028 * Rt(11 * B + 3 * C + u) * B) * (1 - 0.55 * o),
        I = 0.079 * lo(C - 0.26 * Rt(B * 5 + u)) * Rt(Ji * B),
        J = Rt(Ji * B) * L ** 3,
        k,
        X
      if (T === 0) {
        let $ = 1 - o * 0.87
        ;((k = mn(0.11 * $, 1.24 * $, 1.17 * $, 0.035 + $ * 0.033, B)),
          (X = mn(0.05 * o, 0.42, 1.84, 2.77 + c - 0.28 * o, B)),
          (k += W * 0.5 + C * 0.19 * $ * Rt(Ji * B)))
      } else {
        let $ = r * l,
          ve = a + c - p * 0.084 * (1 - j),
          Z = lo(C - 0.14 * h),
          ee = B ** 3 * L ** 2
        ;((k = mn(0.052 + 0.086 * (1 - o), s * 0.62, s * 1.14, $, B)),
          (k += C * B * (0.32 - 0.12 * o) * P + W + m * (1 - o) * z),
          (k -= L ** 2 * B * (0.32 - 0.24 * o) * P),
          (k += 0.062 * Rt(Ji * B) * (1 - o) * Rt(C * 3 + u) + 0.12 * J * Rt(C * 2.3 + u)),
          (k += I + 0.092 * ee * (1 - o)),
          (X = mn(0.04 * o, 0.14 + o * 0.67, ve * (0.56 + 0.24 * o), ve, B)),
          (X += z * (0.14 + 0.07 * Rt(u)) * (1 - j)),
          (X -= B * B * (0.24 * L * L + 0.2 * Z) * P * (1 - 0.84 * j)),
          (X += (0.28 - 0.4 * o) * C * B * B * P + W),
          (X += 0.1 * z * (1 - o) * Rt(u) + 0.048 * Rt(4 * C + u) * B * B),
          (X += 0.05 * J * oo(u + 8 * B) + 0.066 * ee * (1 - j)))
        let me = (1 - Math.min(1, 4 * o)) * z
        ;((X += me * (0.066 - 0.16 * L - 0.065 * Rt(4 * C + u))), (k += me * (0.11 - 0.145 * L)))
      }
      A.setXYZ(M, k * Rt(R), X, k * oo(R))
    }
    ;(_.setAttribute("position", A), _.computeVertexNormals())
    let v = _.getAttribute("normal")
    for (let M = 0; M < si; M++) {
      let C = g[2 * M + 1],
        B = g[2 * M] * 2 - 1,
        L = (0.004 + 0.051 * (1 - C ** 2) * (0.96 - 0.72 * B * B)) * (1 - 0.52 * o)
      ;(A.setXYZ(
        M + si,
        A.getX(M) - L * v.getX(M),
        A.getY(M) - L * v.getY(M),
        A.getZ(M) - L * v.getZ(M),
      ),
        v.setXYZ(M + si, -v.getX(M), -v.getY(M), -v.getZ(M)))
    }
    return (_.deleteAttribute("normal"), [A, v])
  }
  for (let [T, A, v] of [
    [0, "bud", "budN"],
    [1, "position", "normal"],
  ]) {
    let [M, C] = E(T)
    ;(_.setAttribute(A, M), _.setAttribute(v, C))
  }
  let b = f.concat(f.map((T) => T + si).reverse()),
    y = (T, A) => b.push(T, T + si, A, A, T + si, A + si)
  for (let T = 0; T < Oi; T++) (y(T, T + 1), y(Fi * Mi + T + 1, Fi * Mi + T))
  for (let T = 0; T < Fi; T++) (y((T + 1) * Mi, T * Mi), y(T * Mi + Oi, (T + 1) * Mi + Oi))
  return (
    _.setIndex(b),
    _.setAttribute("sideCode", new gi(new Float32Array(2 * si).fill(1, si), 1)),
    _
  )
}
function Nv(e) {
  let t = new Wi(),
    i = { position: [], bud: [], normal: [], budN: [], uv: [], blade: [] },
    r = new F(),
    a = 631,
    n = () => (a = (a * 16807) % 2147483647) / 1073741824 - 1
  fn.forEach(([l, , , , c], h) => {
    for (let d = 0; d < l; d++) {
      let u = {
          ...e,
          blade: { value: new Ae(h / (fn.length - 1), n()) },
          petalId: { value: t.children.length + 1 },
        },
        p = new mt({ uniforms: u, vertexShader: Nc, fragmentShader: Rv }),
        m = c + ((d + 0.048 * n()) * Cv) / l,
        _ = new Ut(Pv(h, m, n), p)
      if (
        (_.layers.enable(1),
        (_.rotation.y = m),
        (_.frustumCulled = !1),
        t.add(_),
        h < 3 || (h === 3 && d === 0))
      ) {
        let g = _.geometry.attributes,
          f = Fi * Mi + Math.round(Oi * (0.5 + 0.23 * Rt(7 * d + 4 * h)))
        for (let E of ["position", "bud", "normal", "budN"])
          (r.fromBufferAttribute(g[E], f).applyQuaternion(_.quaternion), i[E].push(r.x, r.y, r.z))
        ;(i.uv.push(g.uv.getX(f), g.uv.getY(f)), i.blade.push(...u.blade.value))
      }
    }
  })
  let s = new At()
  for (let [l, c] of Object.entries(i))
    s.setAttribute(l, new Je(c, ["uv", "blade"].includes(l) ? 2 : 3))
  let o = new ra(
    s,
    new mt({
      vertexShader: Nc,
      defines: { SPARK: 1, GLINT_COUNT: s.attributes.position.count },
      uniforms: e,
      fragmentShader:
        "varying vec3 gleam;void main(){vec2 p=gl_PointCoord-.5;vec2 a=abs(mat2(.951,.309,-.309,.951)*p);float b=(exp(-a.y*90.)+.32*exp(-a.x*105.))*(1.-smoothstep(.01,.46,length(p)));gl_FragColor=vec4(gleam*(.65*b+.42*exp(-length(p)*10.)+1.7*exp(-dot(p,p)*510.)),1.);}",
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
    }),
  )
  return ((o.frustumCulled = !1), (o.renderOrder = 4), t.add(o), t)
}
function Lv() {
  let e = document.createElement("canvas"),
    t = 1536
  e.width = e.height = t
  let i = e.getContext("2d"),
    r = 809,
    a = () => (r = (r * 16807) % 2147483647) / 2147483647,
    n = () => 2 * a() - 1
  ;((i.fillStyle = "#000"), i.fillRect(0, 0, t, t), (i.globalCompositeOperation = "lighter"))
  function s(l, c, h, d, u, p, m) {
    let _ = [[l, c]],
      g = m ? 10 : 6
    for (let f = 0; f < g; f++) {
      let E = h + n() * 0.32,
        b = (d * (1 + n() * 0.59)) / g
      ;((l += Math.cos(E) * b),
        (c += Math.sin(E) * b),
        _.push([l, c]),
        m &&
          a() < 0.22 &&
          s(
            l,
            c,
            h + Math.sign(n()) * (0.21 + 0.64 * a()),
            d * (0.06 + 0.38 * a()),
            u * 0.62,
            p * 0.81,
            m - 1,
          ))
    }
    for (let f = 1; f <= g; f++) {
      let [E, b] = _[f - 1],
        [y, T] = _[f],
        A = Math.sin((Math.PI * (f - 0.45)) / g) ** 0.5,
        v = u * (0.4 + a()) * A
      if (
        (i.beginPath(),
        i.moveTo(E, b),
        i.lineTo(y, T),
        (i.lineWidth = 0.48 + v),
        (i.strokeStyle = `rgba(255,0,0,${p * A * (0.42 + 0.58 * a())})`),
        i.stroke(),
        f < g && m > 0)
      ) {
        let M = v * (0.6 + a() * 4) * Math.sign(n())
        ;(i.beginPath(),
          i.moveTo(E, b),
          i.lineTo(y, T),
          i.lineTo(y - M * Math.sin(h), T + M * Math.cos(h)),
          (i.fillStyle = `rgba(0,255,0,${p * 0.5})`),
          i.fill())
      }
    }
  }
  for (let l = 0; l < 105; l++) {
    let c = a() * t,
      h = a() * t,
      d = 1.57 + n() * 1.08,
      u = 55 + 385 * a() ** 2
    s(c, h, d, u, 0.8 + 1.38 * a(), 0.56 + 0.4 * a(), 2)
    for (let p = 0; p < 9; p++) {
      let m = a() * u,
        _ = c + Math.cos(d) * m + n() * 22,
        g = h + Math.sin(d) * m + n() * 22
      s(_, g, d + n() * 0.14, a() * u * 0.37, 0.47, 0.37, 0)
    }
    for (let p = 0; p < 64; p++) {
      let m = a() * u,
        _ = n() * n() * 68,
        g = c + m * Math.cos(d) - _ * Math.sin(d),
        f = h + m * Math.sin(d) + _ * Math.cos(d)
      ;(i.beginPath(),
        i.ellipse(g, f, 0.43 + a() ** 3 * 2.18, 0.51 + a() ** 3 * 1.17, d, 0, 2 * Math.PI),
        (i.fillStyle = `rgba(0,0,255,${0.18 + 0.82 * a()})`),
        i.fill())
    }
  }
  for (let l = 0; l < 390; l++) {
    let c = a() * Math.PI,
      h = a() * t,
      d = a() * t,
      u = 22 + 220 * a() ** 2,
      p = u * (0.062 + 0.38 * a()),
      m = Math.cos(c),
      _ = Math.sin(c)
    ;(i.beginPath(),
      i.moveTo(h, d),
      i.lineTo(h + u * m, d + u * _),
      i.lineTo(h + u * 0.6 * m - p * _, d + u * 0.6 * _ + p * m))
    let g = i.createLinearGradient(h, d, h - p * _, d + p * m)
    ;(g.addColorStop(0, `rgba(0,255,0,${0.12 + 0.64 * a() ** 3})`),
      g.addColorStop(1, "rgba(0,0,0,0)"),
      (i.fillStyle = g),
      i.fill())
  }
  let o = new zu(e)
  return ((o.anisotropy = 4), o)
}
function Dv(e, t = !1) {
  let i = e[0].index !== null,
    r = new Set(Object.keys(e[0].attributes)),
    a = new Set(Object.keys(e[0].morphAttributes)),
    n = {},
    s = {},
    o = e[0].morphTargetsRelative,
    l = new At()
  l.morphTargetsRelative = o
  let c = 0
  for (let h = 0; h < e.length; ++h) {
    let d = e[h],
      u = 0,
      p = 0
    if (i !== (d.index !== null))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.",
        ),
        null
      )
    for (let m in d.attributes) {
      if (!r.has(m))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              '. All geometries must have compatible attributes; make sure "' +
              m +
              '" attribute exists among all geometries, or in none of them.',
          ),
          null
        )
      ;(n[m] === void 0 && (n[m] = []), n[m].push(d.attributes[m]), u++)
    }
    if (u !== r.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". Make sure all geometries have the same number of attributes.",
        ),
        null
      )
    if (o !== d.morphTargetsRelative)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". .morphTargetsRelative must be consistent throughout all geometries.",
        ),
        null
      )
    for (let m in d.morphAttributes) {
      if (!a.has(m))
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ".  .morphAttributes must be consistent throughout all geometries.",
          ),
          null
        )
      if (d.morphAttributes[m].length !== e[0].morphAttributes[m].length)
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              '. All geometries must have the same number of morph targets for the "' +
              m +
              '" morph attribute.',
          ),
          null
        )
      ;(s[m] === void 0 && (s[m] = []), s[m].push(d.morphAttributes[m]), p++)
    }
    if (p !== a.size)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
            h +
            ". Make sure all geometries have the same number of morph attributes.",
        ),
        null
      )
    if (t) {
      let m
      if (i) m = d.index.count
      else if (d.attributes.position !== void 0) m = d.attributes.position.count
      else
        return (
          console.error(
            "THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " +
              h +
              ". The geometry must have either an index or a position attribute",
          ),
          null
        )
      ;(l.addGroup(c, m, h), (c += m))
    }
  }
  if (i) {
    let h = 0,
      d = []
    for (let u = 0; u < e.length; ++u) {
      let p = e[u].index
      for (let m = 0; m < p.count; ++m) d.push(p.getX(m) + h)
      h += e[u].attributes.position.count
    }
    l.setIndex(d)
  }
  for (let h in n) {
    let d = Lc(n[h])
    if (!d)
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
            h +
            " attribute.",
        ),
        null
      )
    l.setAttribute(h, d)
  }
  for (let h in s) {
    let d = s[h][0].length
    if (d !== 0) {
      ;((l.morphAttributes = l.morphAttributes || {}), (l.morphAttributes[h] = []))
      for (let u = 0; u < d; ++u) {
        let p = []
        for (let _ = 0; _ < s[h].length; ++_) p.push(s[h][_][u])
        let m = Lc(p)
        if (!m)
          return (
            console.error(
              "THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " +
                h +
                " morphAttribute.",
            ),
            null
          )
        l.morphAttributes[h].push(m)
      }
    }
  }
  return l
}
function Lc(e) {
  let t,
    i,
    r,
    a = -1,
    n = 0
  for (let c = 0; c < e.length; ++c) {
    let h = e[c]
    if ((t === void 0 && (t = h.array.constructor), t !== h.array.constructor))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.",
        ),
        null
      )
    if ((i === void 0 && (i = h.itemSize), i !== h.itemSize))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.",
        ),
        null
      )
    if ((r === void 0 && (r = h.normalized), r !== h.normalized))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.",
        ),
        null
      )
    if ((a === -1 && (a = h.gpuType), a !== h.gpuType))
      return (
        console.error(
          "THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.",
        ),
        null
      )
    n += h.count * i
  }
  let s = new t(n),
    o = new gi(s, i, r),
    l = 0
  for (let c = 0; c < e.length; ++c) {
    let h = e[c]
    if (h.isInterleavedBufferAttribute) {
      let d = l / i
      for (let u = 0, p = h.count; u < p; u++)
        for (let m = 0; m < i; m++) {
          let _ = h.getComponent(u, m)
          o.setComponent(u + d, m, _)
        }
    } else s.set(h.array, l)
    l += h.count * i
  }
  return (a !== void 0 && (o.gpuType = a), o)
}
var Wt = -2.48
