varying vec3 radiance;
varying float gleam;
void main(){
  vec2 p=gl_PointCoord-.5;
  float r=dot(p,p);
  vec2 q=abs(mat2(.984,.178,-.178,.984)*p);
  float a=exp(-min(q.x,q.y)*85.)*(1.-smoothstep(.0,.48,sqrt(r)));
  gl_FragColor=vec4(radiance,exp(-r*91.)+.22*exp(-r*21.)+.52*gleam*a);
}
