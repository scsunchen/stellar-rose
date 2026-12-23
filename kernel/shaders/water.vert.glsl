varying vec3 world,eye;
varying float distanceBack;
#ifdef MINERAL
uniform bool capture;
attribute vec3 ore;
varying vec3 crystal;
varying vec2 facet;
#endif
void main(){
  world=position;
  vec4 p=modelViewMatrix*vec4(position,1.);
  eye= -p.xyz;
  distanceBack= -dot(position.xz,vec2(modelViewMatrix[0][2],modelViewMatrix[2][2]));
#ifdef MINERAL
  if(capture){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  crystal=ore;
  facet=uv;
#endif
  gl_Position=projectionMatrix*p;
}
