/**
 * 多通道合成、折射背板、bloom 与曝光
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var l0 = __roseShaders.l0
var c0 = __roseShaders.c0
var h0 = __roseShaders.h0
function u0(e, t, i) {
  let r = new Av({ canvas: e, alpha: !1, powerPreference: "high-performance" }),
    a = new Au(),
    n = new ni(31.4, 1, 0.1, 90),
    s = {
      ...i,
      time: { value: 0 },
      open: { value: 0.78 },
      peak: { value: 0 },
      charge: { value: 0 },
      light: { value: 1 },
      phase: { value: 0 },
      capture: { value: !1 },
      resolution: { value: new Ae() },
      pointer: { value: new F(-1, -1, 0) },
      lamp: { value: new F() },
      warmLamp: { value: new F() },
      backplate: { value: null },
      maskPass: { value: !1 },
      frontId: { value: null },
      behindDepth: { value: null },
      clipPlanes: { value: new Ae(n.near, n.far) },
      mineral: { value: Lv() },
      heart: { value: new Ae(0.5, 0.58) },
      heartWorld: { value: new F() },
      pulse: { value: 0 },
      gather: { value: 0 },
      inflow: { value: 0 },
      sweep: { value: 0 },
      ignite: { value: 0 },
      release: { value: 0 },
      parallax: { value: new F() },
      backlight: { value: new F() },
      crown: { value: new F() },
      breath: { value: new ut() },
      birth: { value: 6.5 },
      stemProgress: { value: 1 },
      budScale: { value: 1 },
      dissolve: { value: 0 },
      tipWorld: { value: new F() },
    }
  function o(J, k) {
    let X = new Ut(
      new Ki(2, 2),
      new mt({ uniforms: k, vertexShader: h0, fragmentShader: J, depthTest: !1, depthWrite: !1 }),
    )
    return ((X.frustumCulled = !1), X)
  }
  let l = o(l0, s)
  l.renderOrder = -100
  let c = 0.64,
    h = Nv(s),
    d = new F(0.94, 0.89, 0.94).multiplyScalar(c)
  ;((h.rotation.order = "XZY"), (h.rotation.y = -0.5))
  let u = Wt + 3.4,
    p = Wv(s, u, c),
    m = r0(s, h, p),
    _ = new Wi()
  _.add(h, p, m)
  let g = { ...s, birth: { value: 6.5 } }
  a.add(l, _, kv(s), Kv(g), $v(g, u), e0(s, u), s0(s))
  let f = new Vt(1, 1, { depthTexture: new or(1, 1) }),
    E = new Vt(1, 1, { minFilter: St, magFilter: St }),
    b = new Vt(1, 1, {
      samples: Math.min(4, r.capabilities.maxSamples),
      generateMipmaps: !0,
      minFilter: hi,
    }),
    y = o(c0, { ...s, picture: { value: b.texture } }),
    T = new Kl(-1, 1, 1, -1, 0, 1),
    A = new F(),
    v = p.o(0, new F()),
    M,
    C,
    B,
    L,
    z = 0,
    j = 0
  function P(J = 1) {
    let k = Math.max(1, e.clientWidth),
      X = Math.max(1, e.clientHeight),
      $ = Math.min(devicePixelRatio || 1, 2.5, Math.sqrt(4096e3 / (k * X))) * J
    ;(r.setSize(Math.floor(k * $), Math.floor(X * $), !1),
      s.resolution.value.set(e.width, e.height))
    let ve = k < 720 ? 0.62 : 0.76
    ;(f.setSize(Math.ceil(e.width * ve), Math.ceil(e.height * ve)),
      E.setSize(f.width, f.height),
      b.setSize(e.width, e.height),
      (n.aspect = k / X),
      n.updateProjectionMatrix(),
      R(X, t.offsetTop))
  }
  function R(J, k) {
    ;((z = j = 0),
      (M = 1 - Mt.smoothstep(n.aspect, 0.55, 0.94)),
      (C = 0.09 + 0.09 * M),
      (L = 13.02 + 1.55 * M))
    let X = Math.max(0.22, (k - 9) / J - 0.52)
    B = (C - Wt) * (n.projectionMatrix.elements[5] / (2 * X) - 0.08)
  }
  P()
  function W(J, k, X) {
    let $ = { portrait: M, u: C, minDistance: B, d: L, offsetX: z, offsetY: j },
      ve = [
        [f, 0.76],
        [E, 0.76],
        [b, 1],
      ]
    try {
      return o0(
        r,
        n,
        s.resolution.value,
        ve,
        (Z) => {
          R(1620, 1620)
          let ee = { ...J, time: 0, phase: 0, birth: 6.5, light: 1, dissolve: 0 }
          ;(uo(ee),
            I(
              ee,
              { ...k, yaw: 0, pitch: 0, zoom: 1, mx: 0, my: 0, hover: 0, orbit: 0, i: 0, n: 0 },
              Z,
            ))
        },
        X,
      )
    } finally {
      ;({ portrait: M, u: C, minDistance: B, d: L, offsetX: z, offsetY: j } = $)
    }
  }
  function I(J, k, X = null) {
    let {
        time: $,
        open: ve,
        charge: Z,
        e: ee,
        birth: me,
        stemProgress: be,
        budScale: Ee,
        dissolve: ne,
      } = J,
      Oe = $ - 1.2 * ne,
      Ge = Be(0.29, 0.98, ne),
      { yaw: Re, pitch: gt, zoom: vt, mx: st, my: et, hover: Ot } = k
    for (let K of [
      "light",
      "time",
      "open",
      "peak",
      "charge",
      "phase",
      "pulse",
      "gather",
      "inflow",
      "sweep",
      "ignite",
      "release",
    ])
      s[K].value = J[K]
    let Ct = s.grade.value
    if (
      ((s.light.value = Mt.lerp(J.light, 1 - 0.055 * Z, Ct)),
      (s.peak.value *= 1 - 0.76 * Ct),
      (s.ignite.value *= 1 - 0.7 * Ct),
      (s.birth.value = me),
      (s.dissolve.value = ne),
      (g.birth.value = me * (1 - Be(0.22, 0.92, ne))),
      (m.visible = ne > 0),
      ne > 0)
    ) {
      let K = 1 - Be(0, 0.42, ne)
      for (let se of ["peak", "ignite", "charge", "gather"]) s[se].value *= K
      s.light.value = Mt.lerp(1, s.light.value, K)
    }
    ;((s.stemProgress.value = be), (s.budScale.value = Ee))
    let rt = (ee * 2 * Math.PI) / 7.2,
      _t = Mt.smoothstep(ee, 0, 1.2) * (1 - Mt.smoothstep(Z, 0.02, 0.85)),
      Pt = Math.max(0, Math.sin(rt))
    ;(s.breath.value.set(rt, _t, _t * Math.cos(rt), _t * Pt * Pt),
      s.pointer.value.set(0.5 + 0.5 * st, 0.5 + 0.5 * et, Ot))
    let Nt = $ * 0.19 + st * 0.59
    s.lamp.value.set(0.74 * Math.cos(Nt), 0.59 + 0.24 * et, 0.72 * Math.sin(Nt) - 0.1).normalize()
    let zt = 0.32 * $ - 0.2 + 0.58 * st
    s.warmLamp.value
      .set(Math.cos(zt), 0.51 + 0.24 * Math.cos(2 * zt) + 0.15 * et, -Math.sin(zt))
      .normalize()
    let O = 0.79 + 0.14 * Math.sin(0.17 * $) + 0.05 * st
    ;(s.backlight.value.set(Math.cos(O), Math.sin(O), -0.84).normalize(),
      (_.rotation.y = Re + 0.054 * st + 0.076 * Math.sin(0.29 * Oe)))
    let Tt = s.tipWorld.value
    ;(p.o(be, Tt),
      _.localToWorld(Tt),
      (h.visible = Ee > 0.001 && ne < 0.48),
      h.scale.copy(d).multiplyScalar(Math.max(0.001, Ee)))
    let We = Math.sin(_.rotation.y)
    s.parallax.value.set(We, gt, vt - 1)
    let ct = 1 - Mt.smoothstep(ve, 0.05, 0.69),
      ue = Math.max(7.38, 9.62 - 4.2 * (1 - c) - ct * 1.48) + 0.5 * We * We,
      Xe = Math.max(B, L - ct * 0.54, ue / n.aspect) / vt,
      Me = 0.231 + gt + et * 0.017,
      Ne = Mt.smoothstep(vt, 1, 2.3),
      ot = Mt.lerp(C, u + 1.33 * c, Ne),
      w = We * Mt.lerp(M * 0.44, 0.84, Ne) * c
    if (me < 6.5) {
      let K = Bc(me, Tt.y, Wt, n.aspect),
        se = 1 - K.wide,
        le = Math.max(K.distance / vt, K.distance * 0.69)
      ;((Xe = 1 / Mt.lerp(1 / Xe, 1 / le, se)),
        (Me += K.pitch * se),
        (ot = Mt.lerp(ot, K.focus, se)),
        (w = Mt.lerp(w, 0.6 * Tt.x + We * 0.45 * Ee, se)))
    }
    Me = Mt.clamp(Me, 0.06, 1.3)
    let x = k.orbit
    if (ne > 0) {
      let K = Bc(0, Wt, Wt, n.aspect),
        se = Be(0.14, 0.95, ne)
      ;((ot = Mt.lerp(ot, K.focus, se)),
        (Xe = Mt.lerp(Xe, K.distance, Be(0.35, 1, ne))),
        (Me = Mt.lerp(Me, 0.231 + K.pitch, Ge)),
        (w = Mt.lerp(w, 0.6 * v.x, se)),
        (x = Mt.lerp(x, 0.35, Ge)))
    }
    let H = Math.cos(Me) * Xe
    ;(n.position.set(w + H * Math.sin(x), Math.sin(Me) * Xe + ot, H * Math.cos(x)),
      n.lookAt(w, ot, 0),
      (z !== k.i || j !== k.n) &&
        ((z = k.i),
        (j = k.n),
        (n.projectionMatrix.elements[8] = z),
        (n.projectionMatrix.elements[9] = -j),
        n.projectionMatrixInverse.copy(n.projectionMatrix).invert()),
      n.updateMatrixWorld(),
      (h.rotation.x = 0.492 + 0.019 * Math.sin(0.52 * Oe)),
      (h.rotation.z = 0.088),
      h.position.set(0, u + 0.016 * Math.sin(Oe * 0.87), 0),
      h.localToWorld(s.heartWorld.value.set(0, 2.13, 0)),
      s.heartWorld.value.lerp(Tt, 1 - Be(2.8, 3.24, me)).lerp(v, Ge),
      A.copy(s.heartWorld.value).project(n),
      s.heart.value.set(0.5 + 0.5 * A.x, 0.5 + 0.5 * A.y),
      h
        .localToWorld(A.set(0, 1.32, 0))
        .lerp(Tt, 1 - Be(2.8, 3.24, me))
        .lerp(v, Ge)
        .applyMatrix4(n.matrixWorldInverse))
    let ie =
      ((1 - Be(0.05, 0.46, ne)) * Ee * (0.97 - 0.3 * ct) * 0.5 * n.projectionMatrix.elements[5]) /
      -A.z
    ;(A.applyMatrix4(n.projectionMatrix),
      s.crown.value.set(0.5 + 0.5 * A.x, 0.5 + 0.5 * A.y, ie),
      (s.capture.value = !0),
      (s.backplate.value = null),
      (s.behindDepth.value = null),
      (s.maskPass.value = !0),
      (s.frontId.value = null),
      n.layers.set(1),
      r.setRenderTarget(E),
      r.render(a, n),
      n.layers.set(0),
      (s.maskPass.value = !1),
      (s.frontId.value = E.texture),
      r.setRenderTarget(f),
      r.render(a, n),
      (s.capture.value = !1),
      (s.backplate.value = f.texture),
      (s.behindDepth.value = f.depthTexture),
      r.setRenderTarget(b),
      r.render(a, n),
      r.setRenderTarget(X),
      r.render(y, T))
  }
  return { resize: P, render: I, artwork: W }
}
