varying vec2 uvScreen;
uniform vec2 resolution,heart;
uniform sampler2D picture;
uniform float peak,charge,pulse,ignite,gather;
uniform float grade,glowLevel,exposureLevel;
uniform vec3 refractionTint,edgeTint;
uniform vec3 crown;
vec3 a(float level){
  vec2 px=.51*exp2(level)/resolution;
  return.25*(textureLod(picture,uvScreen+px,level).rgb+textureLod(picture,uvScreen-px,level).rgb+textureLod(picture,uvScreen+vec2(-px.x,px.y),level).rgb+textureLod(picture,uvScreen+vec2(px.x,-px.y),level).rgb);
}
void main(){
  vec2 p=(uvScreen-heart)*vec2(resolution.x/resolution.y,1.);
  vec3 c=texture2D(picture,uvScreen).rgb;
  vec3 d=c;
  vec3 e=refractionTint-vec3(87.,206.,255.)/255.;
  vec3 f=edgeTint-vec3(255.,210.,150.)/255.;
  float s=clamp(log2(resolution.y/900.),-.83,1.44);
  vec3 h=a(2.08+s),soft=a(4.13+s),wide=a(6.5+s);
  vec3 i=.18*h*h+.23*soft*soft+.16*wide;
  c+=(1.-c)*i*mix(.85+.32*peak+.22*charge,.51+.15*peak+.08*charge,grade);
  float j=length(p);
  float k=exp(-j/(.043+.28*crown.z));
  float l=peak*exp(-pow(abs(pulse-.12)*8.,2.));
  vec3 m=mix(vec3(.05,.70,1.)+.5*e,vec3(.82,.42,.105)+.48*f,grade);
  c+=(1.-c)*max(m,vec3(0.))*k*(.16+.09*peak+.33*charge+.15*ignite+.07*gather+.14*l);
  float n=j-(.66+.69*crown.z)*pulse;
  float o=.68*exp(-n*n*1500.)+.32*exp(-n*n*132.);
  vec3 q=mix((vec3(.18,.62,1.)+.5*e)*.34,(vec3(1.,.64,.32)+.48*f)*.14,grade);
  c+=(1.-c)*q*o*peak*smoothstep(0.,.14,pulse);
  c+=(1.-c)*vec3(.09,.40,.79)*l*exp(-j*j*16.)*.105;
  c+=(1.-c)*soft*soft*soft*.31;
  vec3 t=max(h-.50,vec3(0.))*.36+max(soft-.41,vec3(0.))*.29;
  c+=t*(vec3(1.,.77,.62)+.4*f)*(1.-.6*c);
  vec3 u=(c-d)*max(0.,glowLevel-1.);
  c=mix(d,c,min(1.,glowLevel))+u*max(vec3(0.),1.-c);
  c*=1.-.50*smoothstep(.31,.755,length(uvScreen-.5));
  c=pow(max(c,vec3(0.)),mix(vec3(1.),vec3(1.12,1.135,1.148),grade));
  float v=max(c.r,max(c.g,c.b));
  c*=exposureLevel/(1.+max(0.,exposureLevel-1.)*v);
  gl_FragColor=vec4(c,1.);
}
