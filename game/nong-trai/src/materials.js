import { T } from "./shapes.js";
export const assets = {};
const fabrics = new Map();
export function cloth(o) {
  const key = o.parent.name;
  const type =
    key === "hat"
      ? 1
      : key === "torso" || key === "coat"
        ? 2
        : /plush|ear|cap|bow/.test(key)
          ? 3
          : 0;
  if (!fabrics.has(type)) {
    const mat = new T.MeshPhongMaterial({
      vertexColors: true,
      specular: type === 0 ? 0x241816 : 0x141111,
      shininess: type === 0 ? 28 : 12,
    });
    mat.customProgramCacheKey = () => "cloth" + type;
    mat.onBeforeCompile = (s) => {
      s.uniforms.fabric = { value: assets.fibres };
      s.vertexShader =
        "varying vec3 localP;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nlocalP=position;",
        );
      s.fragmentShader =
        "uniform sampler2D fabric;varying vec3 localP;\n" +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
    vec3 p=localP;
    float edge=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.65);
    float amount=1.;
    #if TYPE==1
     float a=atan(p.z,p.x)/6.283185;
     vec2 uv=vec2(a*5.,(length(p.xz)-p.y)*1.83);
     amount=1.+.75*(texture2D(fabric,uv).g-.5);
    #elif TYPE==2
     amount=1.+.43*(texture2D(fabric,vec2(atan(p.z,p.x)*.477465,p.y*1.72)).r-.5);
    #elif TYPE==3
     amount=1.+.37*(texture2D(fabric,(p.xy+p.z*vec2(.47,.56))*1.35).b-.5);
     outgoingLight+=.23*edge*diffuseColor.rgb;
    #endif
    outgoingLight*=amount;
    vec3 rim=vec3(.29,.157,.085)*edge;
    outgoingLight+=rim*(.3+.7*smoothstep(.04,.4,length(outgoingLight)));
    #include <opaque_fragment>
   `.replaceAll("TYPE", type),
        );
    };
    fabrics.set(type, mat);
  }
  o.material = fabrics.get(type);
}
export function grain(mat, kind) {
  mat.customProgramCacheKey = () => "grain" + kind;
  mat.onBeforeCompile = (s) => {
    s.uniforms.film = { value: assets.surface };
    s.vertexShader =
      "varying vec3 materialPoint;\n" +
      s.vertexShader.replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
   vec4 local=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    local=instanceMatrix*local;
   #endif
   materialPoint=(modelMatrix*local).xyz;`,
      );
    s.fragmentShader =
      "uniform sampler2D film; varying vec3 materialPoint;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
    vec3 grain=texture2D(film,(materialPoint.xy+materialPoint.z*vec2(.48,.75))*.62).rgb-.5;
    float mottling=grain.g*.46;
    #if KIND==1
     mottling=grain.b*.91;
    #elif KIND==2
     mottling=mix(.42*grain.g,.68*grain.r,step(.06,diffuseColor.r-diffuseColor.b));
    #endif
    diffuseColor.rgb*=1.+mottling;
    #if KIND==2
      float wood=smoothstep(.045,.23,diffuseColor.r-diffuseColor.b)*(1.-smoothstep(.55,.85,diffuseColor.g));
      float grainY=materialPoint.y+.04*sin(5.*materialPoint.x+materialPoint.z)+.044*grain.g;
      float fibre=sin(92.*grainY+grain.b*2.+sin(grainY*23.));
      diffuseColor.rgb*=1.+wood*(.077*fibre+.07*grain.r);
    #elif KIND==0
      diffuseColor.rgb*=.86+.14*abs(vNormal.y)+.1*grain.b;
    #endif`.replaceAll("KIND", kind),
      );
  };
  return mat;
}
