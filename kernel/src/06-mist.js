/**
 * 薄雾与体积流光
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Zv = __roseShaders.Zv
var Jv = __roseShaders.Jv
function $v(e, t) {
  let i = new Uint8Array(32768),
    r = 921
  for (let o = 0; o < i.length; o++) i[o] = (r = (r * 16807) % 2147483647) >>> 23
  let a = new en(i, 128, 128, Ri)
  ;((a.wrapS = a.wrapT = gr), (a.minFilter = a.magFilter = wt), (a.needsUpdate = !0))
  let n = new yd().copy(new Ki(1, 1, 150, 12))
  n.instanceCount = 2
  let s = new Ut(
    n,
    new mt({
      uniforms: { ...e, vapor: { value: a } },
      vertexShader: Zv,
      fragmentShader: Jv,
      transparent: !0,
      depthWrite: !1,
      side: Yt,
      forceSinglePass: !0,
      blending: Ti,
    }),
  )
  return ((s.position.y = t), (s.renderOrder = 1), (s.frustumCulled = !1), s)
}
