import { T, scene } from "./shapes.js";
export function atmosphere() {
  const uniforms = {
    bow: { value: 0 },
    clock: { value: 0 },
    lower: { value: new T.Color() },
    upper: { value: new T.Color() },
    night: { value: 0 },
    glow: { value: 0 },
    cloud: { value: 0 },
  };
  const sky = new T.Mesh(
    new T.SphereGeometry(86, 32, 16),
    new T.ShaderMaterial({
      uniforms,
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 ray;
 uniform float bow,clock,night,glow,cloud;
 uniform vec3 upper,lower;
 float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
 void main(){
 vec3 n=normalize(ray);
 float h=smoothstep(-.06,.45,n.y);
 vec3 col=mix(lower,upper,h);
 vec2 p=vec2(n.x*5.8+clock*.022,n.y*13.2+1.5);
 float v=noise(p)*.55+noise(p*2.12)*.26+noise(p*4.3)*.13+noise(p*9.)*.06;
 float clouds=smoothstep(.49,.73,v+.17*cloud)*smoothstep(.035,.159,n.y);
 vec3 cloudColor=mix(mix(vec3(.98,.946,.9),vec3(.26,.341,.42),cloud),vec3(.061,.084,.177),night);
 col=mix(col,cloudColor,clouds*(.73-.4*night));
 if(night>.025 && n.y>.03){
   vec2 cell=n.xz/(1.+n.y)*197.;
   vec2 tile=floor(cell);
   float id=hash(tile);
   vec2 center=.2+.6*vec2(hash(tile+41.),hash(tile+13.));
   float pulse=.73+.27*sin(clock*1.8+id*600.);
   float star=1.-smoothstep(.012,.145,length(fract(cell)-center));
   col+=vec3(.8,.87,1.)*star*step(.955,id)*pulse*night*(1.-clouds)*(1.-cloud)*smoothstep(.03,.24,n.y);
 }
 float d=distance(n,normalize(vec3(-.043,.3,-1.)));
 float light=max(glow,night)*(1.-cloud);
 vec3 tint=mix(vec3(1.,.428,.106),vec3(.45,.61,1.),night);
 col+=tint*light*(.31*exp(-d*14.)+.16*exp(-d*5.5));
 vec3 core=mix(vec3(1.,.898,.57),vec3(.962,.972,1.),night);
 vec3 edge=mix(vec3(1.,.55,.201),vec3(.544,.702,.963),night);
 vec3 disc=mix(core,edge,smoothstep(.009,.053,d));
 col=mix(col,disc,light*(1.-smoothstep(.038,.05,d)));
 if(bow>.001&&n.z<0.){
  float r=length(n.xy-vec2(.07,-.15));
  float f=(.50-r)*15.;
  vec3 band=.55+.45*cos(6.283*(f*.78+vec3(0.,-.333,-.667)));
  col=mix(col,band,.48*bow*smoothstep(0.,.09,n.y)*smoothstep(-.12,.12,f)*(1.-smoothstep(.87,1.11,f)));
 }
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(hash(gl_FragCoord.xy)-.5)*.004;
 }`,
    }),
  );
  sky.layers.enable(1);
  sky.layers.enable(2);
  sky.renderOrder = -1;
  scene.add(sky);
  return (camera, t, upper, lower, dark, gold, overcast, bow) => {
    uniforms.bow.value = bow;
    sky.position.copy(camera.position);
    uniforms.clock.value = t;
    uniforms.upper.value.copy(upper);
    uniforms.lower.value.copy(lower);
    uniforms.night.value = dark * (1 - gold);
    uniforms.glow.value = gold;
    uniforms.cloud.value = +overcast;
  };
}
export function contacts(bulbs, shade) {
  const patches = [
    [0, -7.6, 5.4, 5.4],
    [-6.45, -9.04, 10, 6.2],
    [-6.45, -8.42, 8.7, 1.83],
    [6.4, -6.9, 6.84, 4.23],
    [6.5, -6.12, 5.31, 1.19],
    [-3.27, -9.29, 4.7, 4.2],
    [3.84, -10.35, 5, 5],
    [-8, 1, 5.8, 5.8],
    [8.7, 2, 6, 6],
    [-10, -5, 6, 6],
    [10, -6, 7, 7],
    [10, -14, 9, 5],
    [-4, -21, 8, 6],
  ];
  for (const side of [-1, 1]) {
    patches.push(
      [side * 3.81, 0, 7.51, 6.9],
      [side * 3.81, 2.563, 6.91, 0.62],
      [side * 3.6, -4.41, 3.13, 1.43],
      [side * 3.81, -2.93, 7.3, 1.04],
      [side * 6.59, 0, 0.8, 7.66],
    );
    for (let i = -4; i <= 4; i++) {
      patches.push(
        [side * 3.81 + i * 0.664, -2.93, 0.53, 0.42],
        [side * 6.59, i * 0.664, 0.43, 0.53],
      );
    }
  }
  const lights = [];
  for (const b of bulbs) {
    const { x, y, z } = b.position;
    if (y > 2.7 && y < 3.15) {
      patches.push([x, z, 0.921, 0.869]);
      lights.push(
        [x, z + 0.04, 5, 5],
        [x * 0.786, z + 0.39, 4.52, 3.92],
        [x, z + 0.14, 2.61, 2.61],
      );
    } else if (y < 2.61) {
      lights.push([x, z + 0.81, 2.8, 4.84], [x, z + 0.21, 1.63, 1.82]);
    }
  }
  function decals(rows, add) {
    const mat = new T.MeshBasicMaterial({
      map: shade,
      color: add ? 0xffa444 : 0x230f1a,
      transparent: true,
      opacity: add ? 0 : 0.57,
      depthWrite: false,
      blending: add ? T.AdditiveBlending : T.NormalBlending,
    });
    const mesh = new T.InstancedMesh(new T.PlaneGeometry(), mat, rows.length);
    const o = new T.Object3D();
    rows.forEach(([x, z, w, h], i) => {
      o.position.set(x, add ? 0.083 : 0.077, z);
      o.rotation.x = -Math.PI / 2;
      o.scale.set(w, h, 1);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.renderOrder = add ? -0.5 : -1;
    scene.add(mesh);
    return mat;
  }
  decals(patches, false);
  const pool = decals(lights, true);
  return (night, gold) => (pool.opacity = 0.49 * night + 0.121 * gold);
}
