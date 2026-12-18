import { T } from "./shapes.js";
// The pond, stream and rain puddles share one planar reflection pass.
export const waterSurface = {
  mirrorUV: { value: new T.Matrix4() },
  reflected: { value: null },
  blendMirror: { value: 0 },
};
export const rippleShader = `
uniform mat4 mirrorUV;
uniform sampler2D reflected;
uniform float blendMirror;
vec3 clearWater(vec3 pos,vec3 original,float clock,float weather,float night){
 vec2 p=pos.xz;
 vec2 slope=vec2(sin(dot(p,vec2(7.1,4.3))+clock*1.5),cos(p.y*14.+p.x*2.-clock*2.));
 slope+=.46*vec2(cos(23.*p.y+clock),sin(21.*p.x+clock*1.3));
 if(weather>.5){
  vec2 cell=floor(p*2.);
  float t=fract(clock*1.36+fract(dot(cell,vec2(.732,.271))));
  vec2 c=fract(p*2.)-.5;
  slope+=c*12.*(1.-t)*exp(-1200.*pow(abs(length(c)-.44*t),2.));
 }
 vec2 sand=p+slope*.029;
 float caustic=pow(1.-abs(.5*sin(dot(sand,vec2(5.2,8.5))+clock)+.5*cos(dot(sand,vec2(-9.2,3.1))-clock*.6)),12.);
 vec3 bed=original*(.91+.08*sin(12.*sand.y+sin(6.*sand.x)))+vec3(.13,.19,.095)*caustic*(1.-night);
 vec4 q=mirrorUV*vec4(pos,1.);
 vec2 uv=clamp(.5+.5*q.xy/max(.01,q.w)+slope*.008,.002,.998);
 float rim=pow(1.-clamp(normalize(cameraPosition-pos).y,0.,1.),3.);
 vec3 sky=mix(vec3(.41,.77,1.),vec3(.055,.105,.21),night);
 vec3 reflectedLight=mix(sky,texture2D(reflected,uv).rgb,blendMirror);
 float glint=smoothstep(1.33,1.46,slope.x)*smoothstep(.44,1.42,slope.y);
 return mix(bed,reflectedLight,.16+.53*rim)+glint*vec3(.69,.64,.37)*(1.-.8*night);
}
`;
