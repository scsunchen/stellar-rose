varying vec3 tint;
varying vec2 axis;
varying float softness;
void main(){
  vec2 p=gl_PointCoord-.5;
  p.y= -p.y;
  float a=dot(p,axis);
  float r=dot(p,p)+a*a*(.28+.65*softness);
  float b=.52*exp(-18.*r);
  float c=.41*(1.-smoothstep(.012,.104,r));
  float d=.16*exp(-480.*(r-.036)*(r-.036))*smoothstep(-.1,.22,a);
  gl_FragColor=vec4(tint,b+c+d);
}
