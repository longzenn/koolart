import { T, scene, group, bake, line } from "./shapes.js";
import { waterSurface } from "./ripples.js";
const finish = `
#include <colorspace_fragment>
}`;
export function water(land, paving, lawn) {
  const t = { value: 0 },
    night = { value: 0 };
  const jets = group(scene, 0, 0, -7.6);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const pts = Array.from({ length: 20 }, (_, k) => {
      const u = k / 19,
        r = 0.151 + 1.142 * u;
      return [
        r * Math.cos(a),
        2.07 + 2.11 * u - 3.537 * u * u,
        r * Math.sin(a),
      ];
    });
    line(jets, "#fffefa", 0.038, pts, 30);
  }
  const stream = bake(jets);
  stream.castShadow = false;
  stream.material = new T.ShaderMaterial({
    uniforms: { t, night },
    transparent: true,
    depthWrite: false,
    vertexShader: `varying vec3 N;varying vec2 v;varying vec3 V;
 void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);V=-p.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,
    fragmentShader:
      `varying vec3 N,V;varying vec2 v;uniform float t,night;
 void main(){
 vec3 n=normalize(N);float edge=1.-abs(dot(n,normalize(V)));
 float shine=pow(max(0.,dot(n,normalize(vec3(.4,.6,.5)))),6.);
 float trail=sin(19.*v.x-t*9.+2.*sin(6.28*v.y));
 vec3 col=mix(vec3(.105,.64,.86),vec3(.82,.997,1.),.17+edge*.72+.37*shine+.061*trail);
 gl_FragColor=vec4(col*(1.-.57*night),.55+.39*edge+.19*shine);
 ` + finish,
  });
  const pool = new T.Mesh(
    new T.CircleGeometry(1.644, 64),
    new T.ShaderMaterial({
      uniforms: { t, night },
      vertexShader: `varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:
        `varying vec2 p;uniform float t,night;
 void main(){
 float r=length(p),a=atan(p.y,p.x),theta=mod(a+.392699,.785398)-.392699;
 vec2 uv=r*vec2(cos(theta),sin(theta))-vec2(1.293,0.);
 float d=length(uv);
 float s=sin(35.*d-6.*t+sin(a*8.)*.29);
 float small=sin(p.x*27.+cos(p.y*11.+t)+t)*cos(33.*p.y+sin(8.*p.x+t));
 float foam=(1.-smoothstep(.055,.239,d+.061*small+.026*s));
 float wave=pow(.5+.5*s,7.)*exp(-2.77*d);
 float reflection=pow(max(0.,cos(p.x*5.+sin(p.y*9.+t)*.5+small*.41)),6.)*.16;
 vec3 col=mix(vec3(.036,.342,.445),vec3(.087,.633,.749),.55+.242*small+.14*s);
 float tile=abs(sin(a*18.))*abs(sin(21.*r));
 col*=.86+.14*smoothstep(.02,.14,tile);
 float flash=pow(max(0.,small),10.)*.44;
 col+=flash+.68*wave+reflection+vec3(.83,.91,.94)*foam;
 col*=.83+.17*sin(2.*r);
 gl_FragColor=vec4(col*mix(vec3(1.),vec3(.17,.26,.44),night),1.);
 ` + finish,
    }),
  );
  scene.add(pool);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(0, 0.691, -7.6);
  // A single low-resolution reflection for all puddles. Ground meshes never enter layer 1.
  const reflection = new T.WebGLRenderTarget(320, 192),
    mirror = new T.PerspectiveCamera();
  mirror.layers.set(1);
  for (const m of land.children) m.layers.enable(1);
  const matrix = new T.Matrix4();
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      t,
      night,
      projection: { value: matrix },
      picture: { value: reflection.texture },
      hasMap: { value: 0 },
    },
    vertexShader: `varying vec2 v;varying vec3 pos;void main(){v=uv;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);pos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:
      `varying vec2 v;varying vec3 pos;uniform float t,night,hasMap;uniform sampler2D picture;uniform mat4 projection;
  void main(){
   vec2 p=v-.5;
   float a=atan(p.y,p.x);
   float border=length(p)+.038*sin(a*4.)+.041*sin(a*7.+pos.x);
   float mask=1.-smoothstep(.369,.479,border);
   float wave=0.;
   for(int k=0;k<4;k++){
    float j=float(k),time=t*1.19+j*.258+pos.z*.061;
    float w=fract(time),i=floor(time)+j*3.;
    vec2 center=.245*vec2(sin(i*16.),cos(i*7.));
    float d=length(p-center)-w*.254;
    wave+=exp(-1090.*d*d)*(1.-w);
   }
   vec4 q=projection*vec4(pos,1.);
   vec2 uv=.5+.5*q.xy/q.w+vec2(wave*.024,.009*sin(pos.x*18.+t*2.));
   vec3 sky=mix(vec3(.41,.56,.71),vec3(.023,.044,.091),night);
   vec3 color=mix(sky,texture2D(picture,uv).rgb,.59*hasMap)+wave*(.54-.27*night);
   gl_FragColor=vec4(color,mask*.764);
  ` + finish,
  });
  const pools = [
    [0, 3.83, 2.35, 1.26],
    [-0.49, 1.42, 1.29, 0.769],
    [0.18, -1.31, 2.12, 1.58],
    [0.23, -3.92, 1.89, 0.87],
    [-2.35, -5.61, 2.12, 1.34],
    [3.18, -5.9, 2.63, 1.17],
    [0.46, -5.22, 1.71, 0.84],
    [5.1, 3.74, 1.71, 1.25],
    [-3.68, 3.26, 1.55, 0.94],
    [-0.19, 6.1, 1.48, 1.14],
  ];
  const patches = new T.InstancedMesh(new T.PlaneGeometry(), mat, pools.length);
  const tmp = new T.Object3D();
  pools.forEach(([x, z, w, h], k) => {
    tmp.rotation.set(-Math.PI / 2, 0, Math.sin(k) * 0.45);
    tmp.scale.set(w, h, 1);
    tmp.position.set(x, 0.084, z);
    tmp.updateMatrix();
    patches.setMatrixAt(k, tmp.matrix);
  });
  scene.add(patches);
  const roads = paving.children.map((m) => {
    m.material = new T.MeshStandardMaterial({ roughness: 0.75 });
    return m.material;
  });
  const grass = new T.MeshPhongMaterial({
    map: lawn.material.map,
    shininess: 18,
  });
  lawn.material = grass;
  let stamp = -1;
  const flip = new T.Matrix4().makeScale(1, -1, 1),
    right = new T.Matrix4().makeScale(-1, 1, 1);
  flip.setPosition(0, 0.168, 0);
  function animateWater(time, wet, dark, renderer, camera, slow) {
    t.value = time;
    night.value = dark;
    patches.visible = wet;
    for (const road of roads) {
      road.color.set(wet ? "#a9b4c2" : "#ffffff");
      road.roughness = wet ? 0.245 : 0.76;
    }
    grass.color.set(wet ? "#99b7b1" : "#ffffff");
    grass.specular.set(wet ? "#799bb2" : "#080706");
    waterSurface.reflected.value = reflection.texture;
    waterSurface.mirrorUV.value = matrix;
    const byWater = camera.position.z > 8 || camera.position.x < -6;
    waterSurface.blendMirror.value = !slow && byWater ? 1 : 0;
    if (!wet && !byWater) return;
    mat.uniforms.hasMap.value = slow ? 0 : 1;
    if (slow || time - stamp < (byWater ? 0.105 : 0.22)) return;
    stamp = time;
    flip.setPosition(0, byWater ? 0.265 : 0.168, 0);
    mirror.matrixWorld
      .multiplyMatrices(flip, camera.matrixWorld)
      .multiply(right);
    mirror.matrixWorld.decompose(
      mirror.position,
      mirror.quaternion,
      mirror.scale,
    );
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    mirror.updateMatrixWorld(true);
    matrix.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    const auto = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(reflection);
    renderer.render(scene, mirror);
    renderer.setRenderTarget(null);
    renderer.shadowMap.autoUpdate = auto;
  }
  return { jets, animateWater };
}
