varying vec3 color;
varying vec2 sprite;
void main(){
  vec2 p=gl_PointCoord-.5;
  float r=dot(p,p);
  float a;
  if(sprite.y< -.5){
    p.x+=.066*p.y;
    p.y-=.19;
    float b=dot(p*vec2(1.55,1.),p*vec2(1.55,1.));
    float c=smoothstep(-.68,.03,p.y)*(1.-smoothstep(-.02,.11,p.y));
    a=exp(-b*168.)+.32*exp(-b*36.)+c*c*(.52*exp(-p.x*p.x*1100.)+.24*exp(-p.x*p.x*141.));
  }
  else{
    float d=exp(-r*119.)+.22*exp(-r*20.);
    float e=exp(-min(abs(p.x),abs(p.y))*69.)*(1.-smoothstep(.0,.47,sqrt(r)));
    float f=.64*exp(-r*22.)+.22*(1.-smoothstep(.087,.16,r));
    a=mix(d,f,sprite.x)+sprite.y*e*.62;
  }
  gl_FragColor=vec4(color,a);
}
