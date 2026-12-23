uniform bool capture;
uniform float time,light,gather,inflow,release;
uniform float birth,stemProgress,budScale,dissolve;
uniform vec3 heartWorld,tipWorld,petalTint,refractionTint,edgeTint;
uniform vec2 resolution,heights;
attribute vec3 grain;
varying vec3 radiance;
varying float spark;
void main(){
  gl_Position=vec4(2.,2.,2.,1.);
  gl_PointSize=1.;
  spark=0.;
  bool a=grain.z<0.;
  bool b=grain.z<.5;
  bool c=release>0.&&release<1.;
  float d=smoothstep(.74,1.,dissolve);
  if(capture||(a&&birth>=3.83&&d<=0.)||(!b&& !c&&gather<=0.))return;
  float e=position.x,scatter=position.y,jitter=position.z;
  float g=grain.x,hue=grain.y;
  vec3 p;
  float i;
  if(a){
    vec3 j=mix(tipWorld,heartWorld,smoothstep(.035,.68,budScale));
    vec3 k=mix(petalTint,refractionTint,.8);
    if(grain.z< -2.5){
      float l=.87+.09*sin(9.1*birth)+.04*cos(15.*birth);
      float m=l*(1.-smoothstep(.08,.75,budScale));
      if(d>0.)j=vec3(.016,heights.x,.01);
      m=mix(m*(1.-smoothstep(0.,.31,dissolve)),.91,d);
      if(m<.001)return;
      vec4 mv=modelViewMatrix*vec4(j,1.);
      mv.z+=.083;
      gl_Position=projectionMatrix*mv;
      gl_PointSize=min(248.,resolution.y*(.15+.038*l));
      radiance=mix(k,vec3(1.),.12)*light*m;
      spark=1.;
      return;
    }
    else if(grain.z< -1.5){
      float n=smoothstep(-.48+.66*e,.56+.8*e,birth*(1.-d));
      if(n>=1.)return;
      float o=3.14159*step(.5,hue)+6.7*e+2.1*n+.24*scatter;
      float q=(1.-n)*(.66+1.53*e+.26*jitter);
      p=vec3(cos(o)*q,heights.x+.056+.15*(.5+g)*sin(n*3.14159)+.048*scatter,sin(o)*q);
      i=(.28+.49*n)*(1.-smoothstep(.64,.99,n));
    }
    else{
      float r=fract(e+.66*birth);
      float s=smoothstep(1.05,1.62,birth)*(1.-smoothstep(.05,.98,budScale));
      float o=3.14159*step(.5,hue)+7.9*r+3.6*birth+.42*scatter;
      float q=(.048+.31*r+.08*jitter)*s;
      p=j+vec3(cos(o)*q,-r*.89*s+.044*scatter,sin(o)*q);
      i=.76*s*smoothstep(0.,.16,r)*(1.-smoothstep(.56,1.,r))*smoothstep(.015,.16,p.y-heights.x);
    }
  }
  else if(b){
    float h=fract(e+time*(.082+.025*hue));
    float t=12.7*h-.46*time+.54*sin(8.*h+.28*time)+.49*scatter;
    float q=.32+.12*sin(8.*h+1.)+.09*jitter+.14*h;
    p=vec3(cos(t)*q,mix(heights.x,heights.y,h),sin(t)*q);
    p.x+=.08*sin(10.*h+2.3);
    p.y+=.084*scatter;
    float u=smoothstep(.01,.17,h)*(1.-smoothstep(.73,.995,h));
    float v=.55+.45*sin(24.*h-.78*time+scatter);
    i=u*(.28+.60*v+.16*gather);
    if(stemProgress<1.)i*=smoothstep(-.025,.16,tipWorld.y-p.y);
  }
  else if(c){
    float n=(release-.21*e)/.79;
    if(n<=0.||n>=1.||g<.065)return;
    float f=1.-pow(1.-n,2.);
    float w=grain.z+e*6.283185+.23*time+.48*f;
    float q=.32+f*(1.68+.67*jitter);
    vec3 A=vec3(cos(w)*q,scatter*(.58+1.31*f)+.32*sin(w)-.68*n,sin(w)*q);
    p=heartWorld+A;
    i=.68*smoothstep(0.,.22,n)*(1.-smoothstep(.27,.98,n));
  }
  else{
    float n=(inflow-.48*e)/.52;
    if(n<=0.||n>=1.)return;
    float f=smoothstep(0.,1.,n);
    float w=grain.z+.11*time+2.7*f+.18*scatter+.42*e;
    float q=3.08+.36*jitter;
    vec2 B=vec2(cos(w),sin(w))*q;
    vec3 j=vec3(B.x,.33+.322*B.x+.19*scatter,B.y);
    p=mix(j,heartWorld,f);
    p.y+=sin(3.14159*n)*(.38+.29*jitter);
    i=gather*1.02*smoothstep(0.,.21,n)*(1.-smoothstep(.46,.82,n));
  }
  vec4 mv=modelViewMatrix*vec4(p,1.);
  float C=.5+.5*sin(85.*e+time*(1.1+1.6*hue));
  float D=resolution.y/720.*clamp(12./ -mv.z,.48,1.85);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=max(2.1,(4.1+5.6*g+1.6*C)*D);
  vec3 E=mix(vec3(.16,.57,1.),vec3(.78,.94,1.),hue);
  vec3 F=hue>.71?vec3(1.,.75,.48):E;
  if(birth<4.2){
    vec3 G=hue>.71?edgeTint:mix(petalTint,refractionTint,.51+.58*hue);
    F=mix(G,F,smoothstep(3.35,4.2,birth));
  }
  i*=grain.z< -1.5?(1.-smoothstep(.12,.44,dissolve)+d):1.-smoothstep(.15,.62,dissolve);
  radiance=F*light*i*(.32+.68*C)*(.54+.9*g);
}
