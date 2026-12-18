import { T, group, scene } from "./shapes.js";
import { assets } from "./materials.js";
import { waterSurface, rippleShader } from "./ripples.js";
import { grain } from "./materials.js";
export function valley(girl, arms) {
  const root = assets.valley;
  scene.add(root);
  const get = (n) => root.getObjectByName(n);
  const duck = get("Duck"),
    fir = get("Fir"),
    parasol = get("Parasol"),
    mill = get("Mill"),
    rotor = get("motion"),
    lotus = get("Lotus"),
    blossoms = get("Blooms");
  root.traverse((m) => {
    if (!m.isMesh) return;
    m.castShadow = m.receiveShadow = true;
    m.material = grain(
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.74,
        side: T.DoubleSide,
      }),
      2,
    );
  });
  mill.traverse((o) => o.layers.enable(1));
  mill.position.set(14.49, 0.17, -3.92);
  mill.rotation.y = -0.78;
  mill.scale.setScalar(1.95);
  girl.add(parasol);
  parasol.position.set(0.84, 2.48, 0.35);
  parasol.rotation.z = -0.017;
  const birds = [duck, duck.clone(), duck.clone()];
  const ripples = [];
  for (const [j, d] of birds.entries()) {
    if (j) root.add(d);
    d.scale.setScalar(j ? 0.75 : 1.17);
    const r = new T.Mesh(
      new T.RingGeometry(0.56, 0.575, 40),
      new T.MeshBasicMaterial({
        transparent: true,
        opacity: 0.7,
        color: "#fff9da",
      }),
    );
    r.rotation.x = -Math.PI / 2;
    root.add(r);
    ripples.push(r);
  }
  const mat = new T.ShaderMaterial({
    uniforms: {
      ...waterSurface,
      time: { value: 0 },
      night: { value: 0 },
      wet: { value: 0 },
    },
    vertexShader: `
 varying vec3 p;varying vec2 coord;
 void main(){coord=uv*2.-1.;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:
      rippleShader +
      `varying vec3 p;varying vec2 coord;uniform float time,night,wet;
 void main(){
 float a=sin(p.x*3.+p.z*5.+time*.85)*.05+sin(p.z*13.+time*1.76)*.026;
 float v=sin((p.z+a)*17.+time)*cos(2.*p.x+time*.43+sin(p.z*8.));
 float r=length(coord);
 vec3 color=mix(vec3(.039,.396,.47),vec3(.32,.835,.69),smoothstep(.25,1.,r+.055*a));
 color+=vec3(.15,.115,.07)*sin(p.z*2.+a*9.+time*.36)*.44;
 color+=vec3(.72,.85,.77)*(smoothstep(.89,1.,v)+.54*smoothstep(.96,.99,r));
 color*=.68+.32*smoothstep(.92,1.47,abs(p.x));
 color*=mix(vec3(1.),vec3(.093,.127,.26),night)*(1.-.26*wet);
 gl_FragColor=vec4(clearWater(p,color,time,wet,night),1.);
 #include <colorspace_fragment>
 }`,
  });
  const pond = new T.Mesh(new T.CircleGeometry(1, 96), mat);
  pond.rotation.x = -Math.PI / 2;
  pond.scale.set(8.13, 3.8, 1);
  pond.position.set(0, 0.139, 17);
  root.add(pond);
  const river = pond.clone();
  river.position.set(-13, 0.127, -1);
  river.scale.set(1.32, 11, 1);
  root.add(river);
  const extra = group(scene);
  const pines = new T.InstancedMesh(
      fir.children[0].geometry,
      fir.children[0].material,
      46,
    ),
    o = new T.Object3D();
  for (let j = 0; j < 46; j++) {
    const a = j * 2.4;
    o.position.set(Math.sin(a) * (25 + 2 * Math.sin(j)), 0, Math.cos(a) * 43);
    o.scale.setScalar(1.28 + 0.58 * Math.sin(j * 6.77));
    o.updateMatrix();
    pines.setMatrixAt(j, o.matrix);
  }
  pines.layers.enable(1);
  extra.add(pines);
  fir.visible = false;
  const hills = new T.InstancedMesh(
    new T.SphereGeometry(1, 28, 14),
    new T.MeshLambertMaterial(),
    26,
  );
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4;
    o.position.set(35 * Math.sin(a), -1, 46 * Math.cos(a));
    o.scale.set(10, 5 + 3 * Math.sin(4 * i), 9);
    o.updateMatrix();
    hills.setMatrixAt(i, o.matrix);
    hills.setColorAt(i, new T.Color(i % 2 ? "#72ae80" : "#8fbd6b"));
  }
  hills.layers.enable(1);
  scene.add(hills);
  return (t, night, rain, view, low) => {
    rotor.rotation.z = t * 0.48;
    parasol.visible = rain && (!view || view === 2 || view === 5);
    if (parasol.visible) {
      const { shoulder, elbow } = arms[1];
      shoulder.rotation.z = 0.635;
      shoulder.rotation.x = -0.384;
      elbow.rotation.x = -0.99;
      elbow.rotation.z = -0.085;
    }
    parasol.rotation.x = 0.012 * Math.sin(t * 3);
    mat.uniforms.time.value = t;
    mat.uniforms.night.value = night;
    mat.uniforms.wet.value = +rain;
    lotus.position.y = 0.016 * Math.sin(t * 1.9);
    blossoms.rotation.z = 0.0027 * Math.sin(t * 1.3);
    pines.count = low ? 21 : 46;
    birds.forEach((d, j) => {
      const a = t * 0.27 - j * 0.53;
      d.position.set(
        3.89 + 1.68 * Math.sin(a) + 0.16 * j,
        0.156 + 0.019 * Math.sin(3 * t + j),
        16.93 + 1.32 * Math.cos(a) + 0.19 * j,
      );
      d.rotation.y = a + Math.PI / 2;
      ripples[j].position.copy(d.position);
      ripples[j].position.y = 0.148;
      ripples[j].scale.setScalar((1 + 0.31 * Math.sin(t * 2 + j)) * d.scale.x);
    });
  };
}
