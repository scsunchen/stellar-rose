/**
 * 程序化星河与星尘
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var co = __roseShaders.co
var Xv =
  co +
  "varying vec2 plane;varying float veilLight;void main(){plane=position.xy;vec2 a=plane*dilation();veilLight=clearance(a)*mix(1.,.42,smoothstep(1.18,4.08,a.y));gl_Position=capture?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(disc(a),1.);}"
var jv =
  co +
  "varying vec2 plane;varying float veilLight;uniform sampler2D cloud;vec2 e(vec2 p){vec2 f=fract(p);return texture2D(cloud,(floor(p)+f*f*(3.-2.*f)+.5)/256.).rg-.5;}float g(float x){return exp(-x*x);}void main(){float r=length(plane);if(r<1.35||r>6.35)discard;vec2 p=rotateBy(plane,-.082*phase);vec2 q=rotateBy(p,-1.32*r);vec2 a=e(q*.86+vec2(.13*time,8.));vec2 b=e(q*2.46+a*1.6-vec2(12.,.09*time));vec2 c=e(q*6.5+1.37*b);vec2 d=e(q*18.+2.1*c);float h=.37*a.x+.16*b.y+.067*c.x+.026*d.x;float i=3.*atan(p.y,p.x)-3.96*(r-3.7)+3.2*h;float j=.5+.5*cos(i);float k=.5+.5*cos(2.*i+3.8*a.y+1.7*b.x+.36*d.y);float l=g((r-3.68+h)/1.30);float m=clamp(.72+.64*a.y+.52*b.x+.34*c.y+.23*d.y,.06,1.45);float n=pow(j,3.)*(.34+.74*pow(k,4.));float o=g((r-3.57+.28*sin(i)+h)*2.7);float s=l*m*(.30+.58*n+.22*o)+.085*l;float t=smoothstep(1.35,2.23,r)*(1.-smoothstep(4.98,6.35,r));vec3 u=mix(vec3(.20,.37,.77),vec3(.55,.46,.96),smoothstep(-.4,.4,a.x));u+=vec3(.30,.26,.15)*smoothstep(.72,1.24,m)*j;float v=(.36+.086*peak+.04*charge)*light*veilLight*smoothstep(1.42,3.44,birth);u+=.35*(petalTint-vec3(40.,91.,218.)/255.);u*=mix(vec3(1.),vec3(.93,.85,.61),grade);gl_FragColor=vec4(u,s*t*v*mix(1.,.85,grade)*galaxyLevel);}"
var qv =
  co +
  "attribute vec4 style;varying vec3 color;varying vec2 sprite;void main(){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;if(capture)return;float b=style.x,size=style.y,hue=style.z,kind=style.w;float c=b*154.;float d=.5+.5*sin(time*(1.12+b*2.7)+c);vec3 p=position;float e;float f=0.;float g=0.;if(kind<.5){float h=length(position.xz);float i=phase*(.082+.008*(3.6-h)+.006*(b-.5));vec2 j=rotateBy(position.xz,i)*dilation();p=disc(j);p.y+=position.y*(.88+.34*peak)+.032*sin(c+time*.61);e=(.20+.69*sqrt(size))*(.48+.66*d);e*=smoothstep(1.25,2.28,h)*(1.-smoothstep(4.9,6.38,h));e*=(.94-.46*smoothstep(1.18,4.08,p.z))*clearance(j);g=smoothstep(.62,1.,size)*pow(d,5.);size=2.63+4.92*size+4.2*g;}else if(kind>2.5){float a=position.x+.106*phase;vec2 k=vec2(cos(a),sin(a));float l=sin(3.*a-.083*phase+.72);float m=1.1+.41*l;float h=3.37+.49*l+.24*k.x+m*position.z;vec2 j=k*h*dilation();p=orbitPoint(j,-.07-.205*j.x+.17*l+.07*j.y+m*position.y);float n=.5+.5*cos(3.*a-.173*phase+1.3*l);float o=smoothstep(.12,.82,abs(k.x));e=(.18+.55*sqrt(size))*(.46+.63*d)*(.14+.86*o)*(.4+.6*n);e*=clearance(j)*(.88-.45*smoothstep(.68,3.15,j.y));g=smoothstep(.78,1.,size)*pow(d,5.);f=smoothstep(.84,1.,b);e*=1.-.74*f;size=2.7+4.9*size+3.7*g+13.*f;}else{p.x+=.26*sin(.31*time+c);p.y+=.29*sin(.39*time+c*1.21);p.z+=.25*cos(.23*time+c);f=smoothstep(3.,5.,p.z)+.56*smoothstep(3.5,7.,-p.z);e=(.25+.83*d)*(.48+.58*size)*(1.-.60*f);size=4.4+6.*size+f*(5.+14.*size);if(kind>1.5){float q=fract(b+time*(.043+.065*style.y));p.y=4.6-10.*q;e=(.62+.46*d)*smoothstep(0.,.21,q)*(1.-smoothstep(.55,.82,q));size=18.+35.*style.y;f=0.;}}vec4 mv=modelViewMatrix*vec4(p,1.);vec4 r=projectionMatrix*mv;vec2 s=.5*(r.xy/r.w+1.)-pointer.xy;s.x*=resolution.x/resolution.y;float t=exp(-dot(s,s)*70.)*pointer.z;mv.xy+=(s+.43*vec2(-s.y,s.x))*t*3.1;gl_Position=projectionMatrix*mv;float u=clamp(10.4/ -mv.z,.5,1.75);gl_PointSize=clamp(size*resolution.y/720.*u,1.5,154.);vec3 v=mix(vec3(.19,.53,1.),vec3(.82,.91,1.),smoothstep(.04,.67,hue));vec3 A=mix(vec3(1.,.56,.39),vec3(1.,.92,.77),smoothstep(.77,1.,hue));vec3 B=hue>.73?A:v;vec3 C=hue>.54?vec3(1.,.738,.42):mix(v,vec3(.78,.8,.93),.38);vec3 D=mix(B,C,grade);if(kind>2.5)D=mix(vec3(.35,.66,1.),vec3(.88,.69,1.),hue);else if(kind>.5&&hue<.26)D=vec3(.095,.89,1.);vec3 E=hue>.54?edgeTint-vec3(255.,210.,150.)/255.:refractionTint-vec3(87.,206.,255.)/255.;D=max(vec3(0.),D+.32*E)*mix(vec3(1.),vec3(.95,.82,.72),grade);float F=smoothstep(1.42,3.44,birth);if(kind>.5&&kind<2.5)F=.27+.73*F;color=D*e*light*galaxyLevel*F*(1.+.44*peak+.19*charge+.23*t);sprite=vec2(f,kind==2.?-1.:g);}"
var Yv = __roseShaders.Yv
function Kv(e) {
  let t = new Wi()
  t.name = "Stellar river"
  let i = 731,
    r = () => (i = (i * 16807) % 2147483647) / 2147483647,
    a = () => (r() + r() + r() + r() - 2) * 1.73,
    n = new Uint8Array(256 * 256 * 2)
  for (let _ = 0; _ < n.length; _++) n[_] = r() * 256
  let s = new en(n, 256, 256, Ri)
  ;((s.wrapS = s.wrapT = gr), (s.minFilter = s.magFilter = wt), (s.needsUpdate = !0))
  let o = { ...e, cloud: { value: s } },
    l = (_, g) =>
      new mt({
        uniforms: o,
        vertexShader: _,
        fragmentShader: g,
        transparent: !0,
        depthWrite: !1,
        blending: Ti,
        toneMapped: !1,
        side: Yt,
        forceSinglePass: !0,
      }),
    c = new Ut(new Ki(12.8, 12.8, 66, 66), l(Xv, jv))
  ;((c.renderOrder = 2), (c.frustumCulled = !1), t.add(c))
  let h = [],
    d = [],
    u = Math.PI * 2
  for (let _ = 0; _ < 16400; _++) {
    let g = _ % 3,
      f = a(),
      E = 3.74 + 1.09 * a(),
      b = _ < 9300 ? (E - 3.7) * 1.32 + (g * u) / 3 + 0.148 * f : u * r(),
      y = a() * (_ < 9300 ? 0.092 : 0.29) + 0.056 * Math.sin(4 * b + 1.6 * E),
      T = _ >= 13e3
    T ? h.push(b, 0.17 * y, 0.135 * f) : h.push(E * Math.cos(b), y, E * Math.sin(b))
    let A = r() > 0.86 ? 0.73 + 0.27 * r() : 0.73 * r()
    d.push(r(), r() ** 4.3, A, T ? 3 : 0)
  }
  for (let _ = 0; _ < 555; _++) {
    let g = (r() - 0.5) * 14,
      f = Math.abs(g) < 2.45 ? -2.7 - 4 * r() : 12 * r() - 7
    ;(h.push(g, r() * 7.7 - 3, f), d.push(r(), r() ** 2, r(), 1))
  }
  for (let _ = 0; _ < 53; _++) {
    let g = (r() - 0.5) * 12,
      f = Math.abs(g) < 2.35 ? -4 * r() - 2 : r() * 6.6 - 3.8
    ;(h.push(g, 0, f), d.push(r(), r() ** 3, 0.76 + 0.2 * r(), 2))
  }
  let p = new At()
  ;(p.setAttribute("position", new Je(h, 3)), p.setAttribute("style", new Je(d, 4)))
  let m = new ra(p, l(qv, Yv))
  return ((m.renderOrder = 3), (m.frustumCulled = !1), t.add(m), t)
}
