/**
 * window.$36 公共入口
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
window.$36 = function (e) {
  let t = x0(xa, fa, e),
    i = p0(Qt, t, Sn, De, yi, () => u0(Qt, oi, t.uniforms)),
    { scene: r } = i
  if (!r) return i
  fa.matches || mo()
  let a = performance.now(),
    n = a,
    s = 0,
    o = 1
  function l() {
    ;((a = n = performance.now()), (s = 0))
  }
  ;(window.addEventListener("resize", () => {
    ;(r.resize(o), l())
  }),
    document.addEventListener("visibilitychange", l))
  function c(h, d = !1) {
    let u = d ? 0 : ei((h - a) / 1e3, 0, 0.18)
    if (
      ((a = h),
      h - n > 2600 &&
        ((s * 1e3) / (h - n) < 27 &&
          o > 0.62 &&
          !document.hidden &&
          ((o = Math.max(0.62, o * 0.8)), r.resize(o)),
        (s = 0),
        (n = h)),
      s++,
      y0(u),
      t.update(h, u, yi),
      it !== "returning")
    )
      for (let m in pt) yi[m] += (pt[m] - yi[m]) * (1 - Math.exp(-u * 8))
    let p = it === "growing" ? Ei : it === "playing" ? Xt + 1.45 : null
    ;(Sn.update(u, p, it === "returning" || it === "hold"),
      r.render(De, yi),
      d || document.body.classList.toggle("in-bloom", Ei >= 8.8 && it !== "returning"))
  }
  return (xa(), i.start(c, l, e.viewer), i)
}
