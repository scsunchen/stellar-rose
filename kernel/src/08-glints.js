/**
 * 闪光颗粒与镜头光斑
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var t0 = `uniform bool capture;uniform float time,open,dissolve,birth,stemProgress,budScale;uniform mat4 rosePose;uniform vec3 petalTint,refractionTint,edgeTint;uniform vec2 resolution;attribute vec3 origin;attribute vec4 part,grain;varying vec3 radiance;varying float gleam;void main(){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;if(capture||dissolve<=0.||dissolve>=1.)return;const float b=${Wt};float c=grain.x,size=grain.y,hue=grain.z,phase=grain.w;float d,coverage=1.;vec3 p=position;if(part.w<0.){if(budScale<.01)return;float e=.038+.165*part.x+.018*part.y+.027*uv.y;float a=smoothstep(e,.745+.052*part.x,open);p=mix(origin,p,a*(1.-.075*part.x));p.y+=.13*a*(1.-a)*uv.y+.017*uv.y*uv.y*sin(time*.57+part.y*4.)*a;d=.01+.35*clamp(1.-p.y/2.65,0.,1.)+.071*c;p=(rosePose*vec4(p,1.)).xyz;coverage=budScale;}else{if(uv.x>5.5){coverage=budScale;p=mix(part.xyz,p,budScale);}else if(uv.x>1.5&&uv.x<3.5){if(uv.y>stemProgress)return;coverage=smoothstep(0.,.042,stemProgress-uv.y+.052*smoothstep(2.88,3.13,birth));p=mix(origin,p,coverage);}else{float f=(birth-mix(1.95,2.23,part.w))/mix(1.07,1.19,part.w);if(uv.x>3.5){coverage=smoothstep(0.,.23,f);p=mix(part.xyz,p,coverage);}else{coverage=smoothstep(.23,.92,f);float g=smoothstep(.26+.17*uv.y,.76+.24*uv.y,f);vec3 h=p-origin;p=part.xyz+coverage*(origin-part.xyz+h*(.14+.86*g));p.y+=1.04*coverage*(1.-coverage)*uv.y*uv.y+1.08*coverage*(1.-g)*length(h);}}d=.20+.46*clamp(1.-(p.y-b)/3.48,0.,1.)+.06*c;}if(coverage<.01||dissolve<=d)return;float f=(dissolve-d)/(.91+.09*phase-d);if(f>=1.)return;float i=smoothstep(.03,1.,f);float j=sin(3.141593*f);float k=f*(3.7+1.5*phase);float l=k+2.85*i+3.141593*step(.5,hue)+.77*(c-.5);vec2 m=vec2(cos(l),sin(l));vec2 n=mat2(cos(k),sin(k),-sin(k),cos(k))*p.xz;float o=(.25+.63*phase+.12*sin(11.*c))*j;p.xz=n*(1.-i)+m*o;p.xz+=vec2(sin(61.*c),cos(61.*c))*j*(.055+.29*phase*phase);p.y=mix(p.y,b+.025,i)+j*(.11+.27*c+.16*sin(phase*46.+k));vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float q=pow(.5+.5*cos(phase*85.+11.*f),3.);gleam=smoothstep(.61,1.,size)*q;float r=resolution.y/720.*clamp(10./ -mv.z,.68,1.55);gl_PointSize=max(2.,(4.2+6.8*size+7.*gleam)*r);vec3 s=hue>.72?edgeTint:mix(petalTint,refractionTint,.54+.6*hue);float t=smoothstep(0.,.068,f)*(1.-smoothstep(.57,1.,f));radiance=mix(s,vec3(1.),.15+.28*gleam)*coverage*t*(.34+.66*q)*(.41+.71*size);}`
var i0 = __roseShaders.i0
function r0(e, t, i) {
  let r = 19871,
    a = () => (r = (r * 16807) % 2147483647) / 2147483647,
    n = { position: [], origin: [], part: [], uv: [], grain: [] },
    s = new F()
  function o(h, d) {
    let { position: u, bud: p, spine: m, pivot: _, uv: g } = h.geometry.attributes,
      f = d && h.material.uniforms.blade.value,
      E = d ? u.count / 2 : u.count
    for (let b = 0; b < E; b++) {
      let y = g.getX(b),
        T = g.getY(b),
        A = d ? (0.016 + 0.029 * T) * (1 - 0.52 * f.x) : y > 5.5 ? 0.047 : y < 1.5 ? 0.032 : 0.32
      if (a() > A) continue
      let v = (M) => s.fromBufferAttribute(M, b).applyQuaternion(h.quaternion)
      ;(v(u).toArray(n.position, n.position.length),
        v(d ? p : m).toArray(n.origin, n.origin.length),
        d ? n.part.push(f.x, f.y, 0, -1) : n.part.push(_.getX(b), _.getY(b), _.getZ(b), _.getW(b)),
        n.uv.push(y, T),
        n.grain.push(a(), a() ** 2, a(), a()))
    }
  }
  for (let h of t.children) h.isMesh && o(h, !0)
  o(i, !1)
  let l = new At()
  for (let [h, d] of Object.entries({ position: 3, origin: 3, part: 4, uv: 2, grain: 4 }))
    l.setAttribute(h, new Je(n[h], d))
  let c = new ra(
    l,
    new mt({
      uniforms: { ...e, rosePose: { value: t.matrix } },
      vertexShader: t0,
      fragmentShader: i0,
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
      toneMapped: !1,
    }),
  )
  return ((c.frustumCulled = !1), (c.renderOrder = 4), c)
}
var a0 = __roseShaders.a0
var n0 = __roseShaders.n0
function s0(e) {
  let t = 36473,
    i = () => (t = (t * 16807) % 2147483647) / 2147483647,
    r = [],
    a = []
  for (let o = 0; o < 32; o++) {
    let l = o % 2 === 0 ? -1 : 1
    ;(r.push(0.5 + l * (0.23 + 0.28 * i()), i(), i()), a.push(i(), i(), i()))
  }
  let n = new At()
  ;(n.setAttribute("position", new Je(r, 3)), n.setAttribute("lens", new Je(a, 3)))
  let s = new ra(
    n,
    new mt({
      vertexShader: a0,
      fragmentShader: n0,
      uniforms: e,
      transparent: !0,
      depthWrite: !1,
      depthTest: !1,
      blending: Ti,
      toneMapped: !1,
    }),
  )
  return ((s.name = "Defocused foreground"), (s.frustumCulled = !1), (s.renderOrder = 5), s)
}
