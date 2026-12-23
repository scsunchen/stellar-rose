/**
 * 花茎、叶片、萼片与花心光晕
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
function vn(e, t, i = 0, r) {
  let { position: a, uv: n } = e.attributes,
    s = new Je(new Float32Array(a.count * 3), 3),
    o = new Je(new Float32Array(a.count * 4), 4),
    l = t,
    c = -1
  for (let h = 0; h < a.count; h++) {
    let d = n.getY(h)
    ;(r && d !== c && (l = r(d)),
      (c = d),
      s.setXYZ(h, l.x, l.y, l.z),
      o.setXYZW(h, t.x, t.y, t.z, i))
  }
  return (e.setAttribute("spine", s), e.setAttribute("pivot", o), e)
}
function Ic(e, t, i) {
  let r = t > 0.05,
    a = new td(e, r ? 52 : 14, 1, r ? 10 : 7),
    { position: n, normal: s, uv: o } = a.attributes,
    l = new F()
  for (let c = 0; c < n.count; c++) {
    let h = o.getX(c),
      d = o.getY(c),
      u = (r ? 2.15 : 0.84) * h + 0.17 * Math.sin(9 * h),
      p =
        1 + 0.052 * Math.sin(6 * Math.PI * d + 15 * h) + 0.04 * Math.cos(14 * Math.PI * d - 9 * h),
      m = r ? 0.038 * Mt.smoothstep(h, 0.88, 0.98) : 0,
      _ = (t * (1 - h) + i * h + m) * p
    ;(l.fromBufferAttribute(s, c).applyAxisAngle(e.getTangentAt(h), u),
      s.setXYZ(c, l.x, l.y, l.z),
      l.multiplyScalar(_).add(e.getPointAt(h)),
      n.setXYZ(c, l.x, l.y, l.z),
      o.setXY(c, d + (r ? 2 : 4), h))
  }
  return a
}
function Uc(e, t, i, r, a = !1) {
  let n = new Ki(1, 1, a ? 10 : 24, a ? 24 : 112),
    { position: s, uv: o } = n.attributes
  for (let l = 0; l < s.count; l++) {
    let c = o.getX(l) * 2 - 1,
      h = o.getY(l),
      d = e.getPoint(h),
      u = e.getTangent(h),
      p = (0.002 + Math.sin(h * Math.PI) ** 0.83) * t * (a ? 1.55 - 1.35 * h : 1.43 - 0.89 * h),
      m = a ? 0.32 * h : 0.16 + 0.49 * h - 0.26 * Math.sin(5.8 * h),
      _ = r
        .clone()
        .cross(u)
        .normalize()
        .applyAxisAngle(u, i * m),
      g = u.clone().cross(_),
      f = 2 * Math.PI * (13 * h + 0.24 * Math.sin(7 * h) + 0.11 * c),
      E = a ? 0 : c ** 4 * (0.029 * Math.sin(f) - 0.012 * Math.sin(2 * f)),
      b = 0.28 * Math.abs(c) - 0.11 * c * c + 0.125 * c ** 4 * Math.sin(9 * h + i)
    ;(d.addScaledVector(_, c * p * (1 + E + 0.09 * c * Math.sin(7 * h + i))),
      d.addScaledVector(g, p * (b + 0.04 * c * c * Math.sin(17 * h + i * c))),
      s.setXYZ(l, d.x, d.y, d.z),
      a && o.setX(l, o.getX(l) + 6))
  }
  return (n.computeVertexNormals(), n)
}
var Gv = `attribute vec3 spine;attribute vec4 pivot;uniform float birth,stemProgress,budScale;varying vec3 gaze,N;varying vec2 tex;varying float height,front;void main(){vec3 p=position;float t=uv.y;front=0.;if(birth<3.84){if(uv.x>5.5){p=pivot.xyz+(position-pivot.xyz)*budScale;front=budScale*1.94-.22-t;}else if(uv.x>1.5&&uv.x<3.5){float a=stemProgress-t;float b=smoothstep(0.,.042,a+.052*smoothstep(2.88,3.13,birth));p=mix(spine,position,b);front=a;}else{float c=(birth-mix(1.95,2.23,pivot.w))/mix(1.07,1.19,pivot.w);if(uv.x>3.5){float d=smoothstep(0.,.23,c);p=pivot.xyz+(position-pivot.xyz)*d;front=c/.23-t;}else{float d=smoothstep(.23,.92,c);float e=smoothstep(.26+.17*t,.76+.24*t,c);vec3 f=position-spine;p=pivot.xyz+d*(spine-pivot.xyz+f*(.14+.86*e));p.y+=1.04*d*(1.-d)*t*t+1.08*d*(1.-e)*length(f);front=(c-.25)*1.78-t;}}}vec4 mv=modelViewMatrix*vec4(p,1.);gaze= -mv.xyz;N=normalMatrix*normal;tex=uv;height=p.y-(${Wt});gl_Position=projectionMatrix*mv;}`
var Hv = __roseShaders.Hv
function Vv(e) {
  let t = new Ki(1.9, 1.9),
    i = new mt({
      uniforms: e,
      transparent: !0,
      depthWrite: !1,
      blending: Ti,
      vertexShader:
        "varying vec2 p;void main(){p=2.*uv-1.;vec4 a=modelViewMatrix*vec4(0.,0.,0.,1.);a.xy+=position.xy*vec2(1.,.24+.76*abs(viewMatrix[1][2]));a.z+=.12;gl_Position=projectionMatrix*a;}",
      fragmentShader:
        "varying vec2 p;uniform float light,peak,charge,grade,birth,dissolve;uniform vec3 edgeTint;void main(){float d=dot(p,p);vec3 c=vec3(.19,.104,.056)*exp(-5.*d)+vec3(.28,.19,.14)*exp(-32.*d);c+=vec3(.34,.23,.135)*exp(-6.*p.x*p.x-144.*p.y*p.y);c+=.45*c.r*(edgeTint-vec3(255.,210.,150.)/255.);c*=mix(1.,.52,grade)*mix(.3,1.,smoothstep(1.14,2.7,birth));c*=1.-.7*smoothstep(.55,.94,dissolve);gl_FragColor=vec4(c*light*(1.+.23*peak+.15*charge),1.);}",
    }),
    r = new Ut(t, i)
  return (r.position.set(0.016, Wt, 0.01), (r.renderOrder = -13), r)
}
function Wv(e, t, i) {
  let r = gn([
      [0.016, Wt, 0.01],
      [-0.084, -1.87, -0.072],
      [0.126, -0.9, 0.062],
      [-0.04, t - 0.49, -0.022],
      [0, t + 0.09, 0],
    ]),
    a = [vn(Ic(r, 0.087, 0.058), r.getPointAt(0), 0, (l) => r.getPointAt(l))],
    n = 0.86
  for (let [l, c, h] of [
    [0.245, -1, 0.33],
    [0.514, 1, 0.51],
  ]) {
    let d = r.getPointAt(l),
      u = new Hi().setFromAxisAngle(lr(0, 1, 0), -c * h),
      p = (y, T, A) =>
        d
          .clone()
          .add(lr(y * c, T, A).applyQuaternion(u))
          .toArray(),
      m = c < 0,
      _ = p(0.34, m ? 0.24 : 0.3, -0.045),
      g = gn([p(0, 0, 0), p(0.14, 0.15, -0.01), _])
    a.push(vn(Ic(g, 0.032, 0.016), d, m ? 0 : 1))
    let f = gn(
        m
          ? [
              _,
              p(0.65, 0.34, -0.09),
              p(1.02, 0.31, -0.02),
              p(1.29, 0.23, 0.04),
              p(1.52, 0.26, 0.08),
            ]
          : [_, p(0.63, 0.5, -0.07), p(0.96, 0.64, -0.06), p(1.22, 0.7, 0.01), p(1.43, 0.84, 0.07)],
      ),
      E = Uc(f, m ? 0.228 : 0.207, m ? -1.04 : 0.72, lr(0, 0, 1).applyQuaternion(u)),
      b = lr(..._)
    ;(E.translate(-b.x, -b.y, -b.z)
      .scale(n, n, n)
      .translate(..._),
      a.push(vn(E, b, m ? 0 : 1, (y) => f.getPoint(y).lerp(b, 1 - n))))
  }
  for (let l = 0; l < 5; l++) {
    let c = (2 * Math.PI * l) / 5 + 0.17,
      h = (p, m) => [
        Math.cos(c) * p * i,
        t + (m - 0.43 * Math.sin(c) * p) * i,
        Math.sin(c) * p * i,
      ],
      d = 1.03 + 0.11 * Math.sin(3 * c),
      u = gn([h(0.035, -0.21), h(0.22, -0.097), h(0.62, 0.004), h(d, 0.27 + 0.08 * Math.cos(c))])
    a.push(vn(Uc(u, 0.126 * i, 0.86, lr(0, 1, 0), !0), lr(0, t, 0)))
  }
  let s = new mt({ side: Yt, uniforms: e, vertexShader: Gv, fragmentShader: Hv }),
    o = new Ut(Dv(a), s)
  return ((o.o = (l, c) => r.getPointAt(l, c)), o.add(Vv(e)), o)
}
