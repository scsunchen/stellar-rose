varying vec2 offset;
uniform float birth,dissolve;
void main(){
  float d=dot(offset,offset);
  gl_FragColor=vec4(.044,.047,.15,.49*exp(-3.7*d)*(1.-smoothstep(.66,1.,d))*smoothstep(1.16,2.09,birth)*(1.-smoothstep(.39,.86,dissolve)));
}
