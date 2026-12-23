varying vec2 uvScreen;
void main(){
  uvScreen=uv;
  gl_Position=vec4(position.xy,0.,1.);
}
