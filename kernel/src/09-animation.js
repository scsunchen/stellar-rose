/**
 * 生长曲线、开放状态与镜头轨道
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Oc = (e) => Math.min(1, Math.max(0, e))
function Be(e, t, i) {
  let r = Oc((i - e) / (t - e))
  return r * r * (3 - 2 * r)
}
var ho = [
  [0, 0, 0.84],
  [1.5, 1.18, 0.68],
  [4.3, 2.88, 0.61],
  [5.55, 3.83, 0],
  [5.8, 3.83, 0],
  [8.8, 5.8, 0.63],
  [10, 6.5, 0.54],
]
function Fc(e) {
  for (let t = 1; t < ho.length; t++) {
    let [i, r, a] = ho[t]
    if (e >= i) continue
    let [n, s, o] = ho[t - 1],
      l = i - n,
      c = (e - n) / l
    return s + (r - s) * c * c * (3 - 2 * c) + l * c * (1 - c) * ((1 - c) * o - c * a)
  }
  return 6.5
}
function uo(e) {
  let t = e.birth
  ;((e.stemProgress = Be(1.18, 2.88, t)), (e.budScale = Be(2.8, 3.83, t)))
  let i = Oc((t - 3.83) / (5.8 - 3.83))
  ;((e.open = 0.485 - (0.485 - 0.025) * (1 - i) ** 1.65),
    (e.charge = 0.72 * Be(2.77, 3.68, t) * (1 - Be(3.74, 4.76, t))),
    (e.ignite = 0.78 * Be(3.22, 3.96, t) * (1 - Be(4.04, 5.27, t))),
    (e.gather = 0.82 * Be(2.42, 3.05, t) * (1 - Be(3.39, 3.92, t))),
    (e.inflow = Be(2.42, 3.89, t)),
    (e.peak = 0.63 * Be(5.14, 5.68, t) * (1 - Be(5.76, 6.47, t))),
    (e.pulse = Be(5.5, 6.5, t)),
    (e.sweep = Be(4.48, 5.97, t)),
    (e.release = Be(5.45, 6.5, t)),
    (e.e = 0))
}
function Bc(e, t, i, r) {
  let a = Be(0.84, 2.92, e),
    n = Be(2.36, 4.38, e),
    s = Be(5.08, 6.5, e),
    o = 0.7 * t + 0.3 * i + 0.05 - 0.35 * a + 1.68 * Be(2.65, 4.04, e),
    l = 4.36 + 0.69 * Be(0, 1.6, e) + 3.61 * a - 2.65 * n,
    c = Math.max(1, 0.8 / r),
    h = 0.401 - 0.41 * a + 0.415 * n
  return { focus: o, distance: l * c, pitch: h, wide: s }
}
function o0(e, t, i, r, a, n = !1) {
  let s = n ? 540 : 1080,
    o = n ? 810 : 1620,
    l = e.getRenderTarget(),
    c = t.clone(),
    h = i.clone(),
    d = r.map(([p]) => [p.width, p.height]),
    u = new Vt(s, o, { depthBuffer: !1 })
  try {
    ;(i.set(s, o), (t.aspect = s / o), t.updateProjectionMatrix())
    for (let [b, y] of r) b.setSize(Math.ceil(s * y), Math.ceil(o * y))
    a(u)
    let p = document.createElement("canvas")
    ;((p.width = s), (p.height = o))
    let m = p.getContext("2d"),
      _ = m.createImageData(s, o),
      g = new Uint8Array(_.data.buffer)
    if ((e.readRenderTargetPixels(u, 0, 0, s, o, g), !g[3])) throw new Error("未能读取花朵画面")
    let f = s * 4,
      E = new Uint8Array(f)
    for (let b = 0; b < o / 2; b++) {
      let y = b * f,
        T = (o - 1 - b) * f
      ;(E.set(g.subarray(y, y + f)), g.copyWithin(y, T, T + f), g.set(E, T))
    }
    return (m.putImageData(_, 0, 0), p)
  } finally {
    ;(e.setRenderTarget(l),
      u.dispose(),
      r.forEach(([p], m) => p.setSize(...d[m])),
      t.copy(c),
      i.copy(h))
  }
}
