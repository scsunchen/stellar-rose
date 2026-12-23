uniform float phase,time,peak,light,charge,open,gather;
uniform float grade,galaxyLevel,birth;
uniform vec3 petalTint,refractionTint,edgeTint;
uniform bool capture;
uniform vec2 resolution;
uniform vec3 pointer;
float dilation(){
  return.85*(.96+.04*open+.068*peak-.034*charge-.078*gather);
}
vec3 orbitPoint(vec2 p,float lift){
  return vec3(p.x,.33+.322*p.x+lift,p.y);
}
vec3 disc(vec2 p){
  float banks=smoothstep(.56,2.75,abs(p.x));
  float lift=.014*p.y+.105*sin(1.32*p.x+.78*p.y-.19*phase)+.077*cos(1.09*p.x-.84*p.y+.15*phase)+banks*.22*sin(.81*p.y-.34*p.x+.11*phase);
  return orbitPoint(p,lift);
}
float clearance(vec2 p){
  float nearArm=smoothstep(-.26,1.38,p.y);
  float bank=smoothstep(.48,1.95,abs(p.x));
  return mix(mix(.51,.075,nearArm),1.,bank);
}
vec2 rotateBy(vec2 p,float a){
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c)*p;
}
