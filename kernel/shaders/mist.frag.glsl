varying vec2 flow;
varying vec3 viewPoint;
varying float weight;
uniform sampler2D vapor;
uniform float time,light,charge,peak;
uniform float grade,mistLevel,birth;
uniform vec3 refractionTint;
vec2 e(vec2 p){
  vec2 f=fract(p);
  return texture2D(vapor,(floor(p)+f*f*(3.-2.*f)+.5)/128.).rg-.5;
}
void main(){
  float s=flow.x,v=flow.y;
  vec3 g=normalize(cross(dFdx(viewPoint),dFdy(viewPoint)));
  float h=abs(dot(g,normalize(viewPoint)));
  float i=smoothstep(0.,.23,s)*(1.-smoothstep(.55,1.,s))*smoothstep(2.63,3.86,birth);
  i*=weight*(1.-smoothstep(.32,1.,abs(v)))*smoothstep(.035,.66,h);
  if(i<.002)discard;
  vec2 p=vec2(s*11.2-.31*time,v*2.6-.14*time);
  vec2 a=e(p);
  vec2 b=e(p*2.1+a*1.6+vec2(.15*time,18.));
  vec2 c=e(p*4.3+1.8*b+vec2(13.,-.12*time));
  vec2 d=e(p*9.1+1.3*c);
  float f=v+.72*a.x+.37*b.x+.16*c.x+.065*d.x;
  float j=smoothstep(-.48,.5,.84*a.y+.52*b.y+.25*c.y+.12*d.y);
  float k=exp(-4.8*f*f);
  float l=exp(-86.*f*f);
  float m=f-.24-.3*b.y;
  float n=exp(-132.*m*m);
  float o=(.43*k+.37*l+.25*n)*(.16+1.07*j);
  vec3 q=mix(vec3(.19,.41,1.),vec3(.47,.88,1.),.4+.6*j);
  q+=.55*(refractionTint-vec3(87.,206.,255.)/255.);
  q*=mix(vec3(1.),vec3(1.15,.86,.57),grade);
  gl_FragColor=vec4(q,o*i*light*mistLevel*(.45+.085*charge+.05*peak));
}
