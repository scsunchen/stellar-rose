varying vec2 uvScreen;
uniform float light,time,peak,charge,gather;
uniform float grade;
uniform vec3 petalTint,refractionTint;
uniform vec2 resolution,heart;
uniform vec3 crown,backlight;
float a(vec2 p){
  vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float e(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(a(i),a(i+vec2(1.,0.)),u.x),mix(a(i+vec2(0.,1.)),a(i+1.),u.x),u.y);
}
float f(vec2 p){
  float c=0.;
  for(int i=0; i<5; i++){
    c+=e(p)*exp2(float(-i)-1.);
    p=mat2(1.72,-1.13,1.13,1.72)*p+6.21;
  }
  return c;
}
vec3 g(vec2 d,float dust){
  vec2 h=normalize(backlight.xy);
  float j=dot(h,d);
  float l=dot(vec2(-h.y,h.x),d);
  float m=crown.z;
  float n=.79+m;
  float o=(l+.11*m)/max(.12,n-j);
  float q=.132+.19*m;
  float r=o/q;
  float s=exp(-1.23*r*r)*smoothstep(-.42,.06,j)*(1.-smoothstep(.22,.71,j-m));
  float t=e(vec2(7.*r+.046*time,.035*time+8.));
  float w=e(vec2(36.*r-.075*time,5.+.032*time));
  float A=.27+.88*t*t+.17*w;
  vec2 B=(d-h*m*.89)/(.072+.59*m);
  float C=exp(-dot(B,B)*1.48);
  float D=s*A*(.43+1.09*dust);
  return(vec3(.10,.27,.47)*C+vec3(.105,.24,.46)*D)*(.82+.14*gather+.22*peak-.21*charge);
}
void main(){
  float E=resolution.x/resolution.y;
  vec2 p=(uvScreen-.5)*vec2(E,1.);
  float k=uvScreen.y;
  float F=f(p*3.+vec2(.009*time,1.));
  float G=f(p*vec2(4.8,9.)+vec2(-.014*time,F*1.8));
  float H=exp(-pow(abs(k-.274+.1*(F-.5))*4.35,2.));
  float I=exp(-p.x*p.x*2.25);
  vec3 J=mix(vec3(.005,.013,.048),vec3(.037,.072,.18),F);
  J+=vec3(.12,.15,.37)*H*(F+G*.6);
  J+=vec3(.53,.31,.46)*exp(-pow(abs(k-.095)*4.3,2.))*I;
  J+=vec3(.25,.32,.49)*H*G*I;
  J+=vec3(.13,.095,.18)*exp(-length(p-vec2(.08,.045))*3.6);
  float x=(uvScreen.x-.5)*max(.96,E);
  float K=.023*time;
  float L=k-.635+x*(.15-.26*x)+.26*(F-.5)+.096*(G-.5);
  float M=e(vec2(15.*x+2.*G-K,26.*L+K));
  float N=L+.025*(M-.5);
  float O=exp(-60.*N*N)*smoothstep(.25,.76,.68*G+.32*M);
  float P=N-.054+.105*(G-.5);
  float Q=exp(-510.*P*P)*(.17+.83*M);
  vec3 R=mix(vec3(.125,.062,.245),vec3(.031,.17,.27),smoothstep(.22,.74,F-.18*x));
  vec2 S=(uvScreen-heart)*vec2(max(E,.72),1.);
  float T=smoothstep(.085,.33,length(S));
  J+=R*(O+.39*Q)*(.55+.68*M)*T*smoothstep(.40,.65,k);
  J+=vec3(.06,.20,.43)*exp(-length(p)*5.)*(peak+.5*charge);
  J=mix(J,J*vec3(.18,.17,.16)+vec3(.044,.027,.009)*H*G,grade);
  J+=.32*J.b*(petalTint-vec3(40.,91.,218.)/255.);
  vec3 U=mix(vec3(1.),vec3(.73,.405,.285),grade);
  U+=.22*(refractionTint-vec3(87.,206.,255.)/255.);
  J+=U*g((uvScreen-crown.xy)*vec2(E,1.),G);
  J*=1.-.15*smoothstep(.27,.58,length(uvScreen-.5));
  J*=mix(.62,1.,light)*(1.-.13*charge-.055*gather);
  J+=(a(gl_FragCoord.xy)-.5)/255.;
  gl_FragColor=vec4(J,1.);
}
