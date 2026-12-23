uniform float time,peak;
uniform vec4 breath;
uniform bool capture;
varying vec2 flow;
varying vec3 viewPoint;
varying float weight;
void main(){
  float k=float(gl_InstanceID);
  float s=uv.x,v=uv.y*2.-1.;
  float t=time*(.25-.046*k);
  float a=5.8*s+3.02*k+t+.22*sin(9.*s-.83*t+2.*k);
  float b=sin(11.*s-1.6*t+k)+.38*sin(19.*s-1.7*t+4.*k);
  float c=.12+1.62*pow(s,1.46)+.063*b+.045*peak;
  c*=1.+.049*breath.z*smoothstep(.06,.58,s);
  float d=.16+.31*sin(8.*s-t+k);
  float e=(.22+.28*s)*v*(1.+.035*breath.z);
  c+=e*sin(d);
  float h= -.79+.86*s+.117*b+.065*k+e*cos(d);
  vec3 p=vec3(c*cos(a),h,c*sin(a));
  flow=vec2(s,v);
  weight=(1.-.21*k)*(1.-smoothstep(.02,.25,h))*smoothstep(-.93,-.62,h);
  viewPoint=(modelViewMatrix*vec4(p,1.)).xyz;
  gl_Position=capture?vec4(2.,2.,2.,1.):projectionMatrix*vec4(viewPoint,1.);
}
