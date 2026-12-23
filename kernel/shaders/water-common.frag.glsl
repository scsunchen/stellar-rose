uniform sampler2D strata;
uniform float time,light,charge,peak,open;
uniform float grade,birth,dissolve;
uniform vec3 edgeTint,petalTint;
varying vec3 world,eye;
varying float distanceBack;
float noiseAt(vec2 p){
  return texture2D(strata,p/128.).r;
}
float haze(){
  float high=smoothstep(.28,.74,viewMatrix[1][2]);
  return smoothstep(.23,4.5+1.7*high,distanceBack);
}
vec3 horizonTint(){
  return mix(vec3(.59,.55,.75),vec3(.13,.112,.121),grade);
}
vec3 reflectedEdge(){
  return mix(vec3(1.,.72,.55),vec3(1.,.66,.32),grade)+.5*(edgeTint-vec3(255.,210.,150.)/255.);
}
vec3 soften(vec3 c){
  float excess=max(max(c.r,c.g),c.b)-.46;
  return c/(1.+.99*max(0.,excess));
}
