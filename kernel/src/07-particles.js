/**
 * 生长粒子与花瓣流光
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Qv = __roseShaders.Qv
function e0(e, t) {
  let i = 5927,
    r = () => (i = (i * 16807) % 2147483647) / 2147483647,
    a = () => r() + r() + r() - 1.5,
    n = [],
    s = []
  for (let c = 0; c < 864; c++)
    (n.push(r(), a(), a()), s.push(r() ** 3, r(), c < 264 ? 0 : 1 + ((c % 3) * 2 * Math.PI) / 3))
  for (let c = 0; c < 241; c++)
    (n.push(r(), a(), a()), s.push(r() ** 2, r(), c === 0 ? -3 : c <= 132 ? -2 : -1))
  let o = new At()
  ;(o.setAttribute("position", new Je(n, 3)), o.setAttribute("grain", new Je(s, 3)))
  let l = new ra(
    o,
    new mt({
      uniforms: { ...e, heights: { value: new Ae(Wt, t) } },
      vertexShader: Qv,
      fragmentShader:
        "varying vec3 radiance;varying float spark;void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p);if(spark>.5){vec2 q=abs(mat2(.984,.178,-.178,.984)*p);float a=exp(-q.y*225.-q.x*7.)+.67*exp(-q.x*178.-q.y*11.);float c=exp(-r*1980.);float d=.38*exp(-r*142.)+.14*exp(-r*22.);vec3 e=mix(radiance,vec3(max(radiance.r,max(radiance.g,radiance.b))),c);gl_FragColor=vec4(e,(c+d+.6*a)*(1.-smoothstep(.33,.49,length(p))));return;}gl_FragColor=vec4(radiance,exp(-78.*r)+.24*exp(-19.*r));}",
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
      toneMapped: !1,
    }),
  )
  return ((l.frustumCulled = !1), (l.renderOrder = 3), l)
}
