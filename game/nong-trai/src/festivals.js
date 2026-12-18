import {
  T,
  scene,
  group,
  line,
  box,
  ball,
  tube,
  bake,
  hoop,
} from "./shapes.js";
const red = "#ef3430",
  wood = "#8d482d",
  gold = "#ffbd28",
  cream = "#fff6cc",
  green = "#34804b";
const { sin, cos, PI } = Math;
function pot(o, x, z) {
  const p = group(o, x, 0.08, z);
  tube(p, red, 0, 0.31, 0, 0.447, 0.61, 0.29);
  hoop(p, gold, 0, 0.586, 0, 0.444, 0.041);
  for (let j = 0; j < 7; j++) {
    const a = j * 2.41,
      u = sin(a),
      v = cos(a);
    line(p, wood, 0.046, [
      [0, 0.53, 0],
      [0.06, 1.13, 0.07],
      [0.54 * u, 1.64 + 0.49 * sin(j * 3), 0.58 * v],
      [0.83 * u, 1.91 + 0.75 * cos(3 * j), 0.86 * v],
    ]);
    for (let k = 0; k < 5; k++) {
      const f = group(
        p,
        0.62 * u + 0.21 * sin(k * 5),
        1.89 + 0.57 * cos(3 * j) + 0.26 * cos(k * 5),
        0.64 * v + 0.19 * sin(k * 3),
      );
      f.rotation.z = k * 1.4;
      for (let m = 0; m < 5; m++)
        ball(
          f,
          k % 2 ? "#ffdb20" : "#ffbc00",
          0.097 * sin(m * 1.257),
          0.097 * cos(m * 1.257),
          0,
          0.079,
          0.088,
          0.054,
        );
      ball(f, "#ff7126", 0, 0, 0.043, 0.052);
      ball(f, green, 0.174, 0.114, 0, 0.065, 0.126, 0.049).rotation.z = -0.69;
    }
  }
  for (let i = 0; i < 3; i++) {
    const a = group(p, (i - 1) * 0.46, i === 1 ? 0.49 : 0.17, 0.64);
    a.rotation.y = i * 0.34;
    box(a, "#387538", 0, 0, 0, 0.58, 0.31, 0.58);
    for (const k of [-0.127, 0.127]) {
      box(a, "#f0de87", k, 0, 0, 0.033, 0.321, 0.591);
      box(a, "#f0de87", 0, 0, k, 0.591, 0.321, 0.033);
    }
  }
}
function sunflower(o, x, z, h) {
  const p = group(o, x, 0.07, z);
  p.rotation.y = -0.41 * Math.sign(x) + 0.18 * sin(z * 13);
  tube(p, green, 0, h * 0.5, 0, 0.032, h);
  for (const k of [-1, 1])
    ball(p, "#609e35", 0.16 * k, h * 0.58, 0, 0.113, 0.281, 0.071).rotation.z =
      -k * 0.91;
  for (let j = 0; j < 12; j++)
    ball(
      p,
      j % 2 ? gold : "#ffe347",
      0.232 * sin((j * PI) / 6),
      h + 0.232 * cos((j * PI) / 6),
      0,
      0.082,
      0.164,
      0.054,
    ).rotation.z = (-j * PI) / 6;
  ball(p, "#874122", 0, h, 0.046, 0.186, 0.186, 0.085);
  for (let j = 0; j < 10; j++)
    ball(
      p,
      "#d89436",
      0.123 * sin(j * 0.628),
      h + 0.123 * cos(j * 0.628),
      0.109,
      0.022,
    );
}
function squash(o, x, z, r) {
  const p = group(o, x, r * 0.69 + 0.077, z);
  p.scale.setScalar(r);
  for (let i = 0; i < 9; i++)
    ball(
      p,
      i % 2 ? "#ff821d" : "#ed6116",
      0.52 * sin(i * 0.698),
      0,
      0.52 * cos(i * 0.698),
      0.507,
      0.694,
      0.507,
    );
  tube(p, "#537338", 0, 0.73, 0, 0.098, 0.39, 0.144).rotation.z = 0.31;
}
function star(o, x, y, z, r) {
  const g = group(o, x, y, z);
  const pts = Array.from({ length: 5 }, (_, i) => [
    r * sin(i * 1.257),
    r * cos(i * 1.257),
  ]);
  const geo = new T.BufferGeometry(),
    p = [];
  for (let i = 0; i < 5; i++) {
    const [a, b] = pts[i],
      [c, d] = pts[(i + 2) % 5];
    line(g, gold, 0.022, [
      [a, b, 0],
      [(a + c) * 0.5, (b + d) * 0.5, 0.04],
      [c, d, 0],
    ]);
    p.push(a, b, 0, c, d, 0, 0, 0, 0.116);
  }
  hoop(g, gold, 0, 0, 0, r, 0.021).rotation.x = 0;
  geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
  geo.setAttribute(
    "uv",
    new T.Float32BufferAttribute(new Float32Array((p.length / 3) * 2), 2),
  );
  geo.computeVertexNormals();
  g.add(new T.Mesh(geo, new T.MeshLambertMaterial({ color: red })));
  ball(g, "#ffe567", 0, 0, 0.116, r * 0.168);
  for (let k of [-1, 1])
    tube(g, red, k * 0.59 * r, -r, 0, 0.032, 0.37 * r, 0.051);
}
function pine(o, x, z) {
  const g = group(o, x, 0.06, z);
  tube(g, wood, 0, 0.5, 0, 0.15, 1);
  for (let i = 0; i < 4; i++) {
    const r = 1.06 - i * 0.18;
    tube(
      g,
      i % 2 ? "#328164" : "#1f6750",
      0,
      1 + i * 0.65,
      0,
      0.05,
      1.29,
      r,
      14,
    );
    tube(g, "#fffaff", 0, 1.16 + i * 0.65, 0, 0.03, 1.01, r * 0.833, 14);
    for (let j = 0; j < 10; j++) {
      const a = j * 0.628 + i * 0.37;
      ball(
        g,
        [gold, red, cream][(j + i) % 3],
        r * 0.875 * sin(a),
        0.54 + 0.65 * i,
        r * 0.875 * cos(a),
        0.103,
      );
    }
  }
  star(g, 0, 3.65, 0, 0.347);
  for (let k = -1; k <= 1; k++) {
    const p = group(g, k * 0.65, 0.268, 0.78);
    p.rotation.y = k * 0.34;
    box(p, k ? red : "#4c8a9a", 0, 0, 0, 0.53, 0.54, 0.53);
    box(p, gold, 0, 0, 0, 0.087, 0.553, 0.541);
    box(p, gold, 0, 0, 0, 0.54, 0.551, 0.087);
    for (const i of [-1, 1])
      hoop(p, gold, i * 0.078, 0.35, 0, 0.09, 0.026).rotation.x = 0;
  }
}
function holiday(index) {
  const o = group(scene);
  for (const side of [-1, 1]) {
    const x = side * 3.01,
      z = -6.48;
    tube(o, wood, x, 2.24, z, 0.053, 4.48, 0.079);
    ball(o, gold, x, 4.5, z, 0.12);
    if (index === 0) pot(o, x, z + 0.23);
    if (index === 1) {
      for (let j = 0; j < 9; j++)
        sunflower(
          o,
          x + side * (j % 3) * 0.49,
          z + j * 0.23,
          1.84 - 0.127 * j + 0.35 * sin(j * 6.8),
        );
      for (let j = 0; j < 8; j++)
        sunflower(
          o,
          side * (6.87 + 0.47 * sin(j * 3)),
          j * 0.72 - 2.86,
          1.51 + 0.36 * cos(j * 2),
        );
    }
    if (index === 2) {
      star(o, x, 2.91, z + 0.135, 0.764);
      for (let j = 0; j < 5; j++)
        squash(
          o,
          x + side * (j % 3) * 0.6,
          z + 0.56 * j,
          0.53 + 0.19 * sin(j * 5),
        );
    }
    if (index === 3) pine(o, x, z + 0.25);
  }
  line(
    o,
    wood,
    0.024,
    [
      [-3.02, 4.4, -6.48],
      [0, 3.764, -6.48],
      [3.02, 4.4, -6.48],
    ],
    24,
  );
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.648,
      y = 3.78 + 0.029 * j * j,
      z = -6.48;
    if (index === 2) {
      line(o, gold, 0.015, [
        [x, y, z],
        [x, y - 0.123, z],
        [x, y - 0.23, z],
      ]);
      star(o, x, y - 0.433, z, 0.246);
    } else if (index === 0) {
      tube(o, gold, x, y - 0.311, z, 0.071, 0.61);
      ball(o, red, x, y - 0.31, z, 0.215, 0.246, 0.216);
      for (const k of [-1, 1])
        hoop(o, gold, x, y - 0.31 + 0.177 * k, z, 0.152, 0.023);
      tube(o, red, x, y - 0.719, z, 0.033, 0.245, 0.054);
    } else if (index === 1) {
      for (let k = 0; k < 5; k++)
        ball(
          o,
          j % 2 ? "#fa5869" : "#ffcc45",
          x + 0.111 * sin(k * 1.257),
          y - 0.182 + 0.111 * cos(k * 1.257),
          z,
          0.096,
        );
      ball(o, cream, x, y - 0.182, z + 0.042, 0.082);
    } else {
      tube(o, cream, x, y - 0.145, z, 0.014, 0.29);
      ball(o, j % 2 ? gold : red, x, y - 0.34, z, 0.146);
    }
  }
  if (index === 3)
    for (const [x, z, r] of [
      [-6.45, -10.95, 1.15],
      [10, -16, 1.24],
      [-4, -22, 0.79],
    ]) {
      const g = group(o, x, 0, z);
      g.scale.setScalar(r);
      for (const side of [-1, 1]) {
        box(g, "#f7fdff", 0, 4.37, 1.26 * side, 6.03, 0.253, 3.44).rotation.x =
          0.654 * side;
        for (let j = -8; j <= 8; j++)
          ball(
            g,
            "#fffafa",
            j * 0.346,
            3.34,
            side * 2.617,
            0.249,
            0.145 + 0.072 * sin(j * 4),
            0.19,
          );
      }
    }
  const mesh = bake(o, true);
  mesh.material = mesh.material.clone();
  mesh.material.side = T.DoubleSide;
  mesh.material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 outgoingLight+=diffuseColor.rgb*step(.68,diffuseColor.r)*(.21+.38*(1.-diffuseColor.b));
 #include <opaque_fragment>`,
    );
  };
  return o;
}
export function festivals(lawn, flora) {
  const models = [],
    season = { value: 0 },
    mat = lawn.material;
  mat.customProgramCacheKey = () => "meadow5";
  mat.onBeforeCompile = (s) => {
    s.uniforms.season = season;
    s.fragmentShader =
      "uniform float season;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `#include <map_fragment>
  vec2 earth=vMapUv*4.;
  vec3 under=texture2D(map,earth).rgb;
  diffuseColor.rgb*=.84+under*.46;
  vec3 m=diffuseColor.rgb;
  if(season==1.)diffuseColor.rgb=m*vec3(.85,1.08,1.12);
  if(season==2.)diffuseColor.rgb=vec3(m.g*1.41,m.g*.8,m.r*.46);
  if(season==3.)diffuseColor.rgb=vec3(.65,.77,.91)*(.74+.72*m.g);
  `,
      );
  };
  const fall = new T.Group();
  scene.add(fall);
  const field = new T.BufferGeometry(),
    pos = new Float32Array(1200 * 3);
  for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 28;
  field.setAttribute("position", new T.BufferAttribute(pos, 3));
  const snow = new T.Points(
    field,
    new T.ShaderMaterial({
      uniforms: { t: { value: 0 }, scale: { value: innerHeight } },
      vertexShader: `uniform float t,scale;void main(){vec3 p=position;p.y=mod(position.y-t*(.68+.38*sin(position.x)),11.);p.x+=.65*sin(t+p.z);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(scale*.043/-v.z,1.,8.);}`,
      fragmentShader: `void main(){gl_FragColor=vec4(.98,.99,1.,.92*(1.-smoothstep(.22,.5,length(gl_PointCoord-.5))));}`,
      transparent: true,
      depthWrite: false,
    }),
  );
  snow.frustumCulled = false;
  fall.add(snow);
  const shape = new T.Shape();
  [
    [0, -1],
    [0.1, -0.42],
    [0.67, -0.48],
    [0.49, -0.16],
    [1, 0.23],
    [0.59, 0.26],
    [0.6, 0.57],
    [0.26, 0.39],
    [0, 1],
    [-0.26, 0.39],
    [-0.6, 0.57],
    [-0.59, 0.26],
    [-1, 0.23],
    [-0.49, -0.16],
    [-0.67, -0.48],
    [-0.1, -0.42],
  ].forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  const leaves = new T.InstancedMesh(
    new T.ShapeGeometry(shape),
    new T.MeshLambertMaterial({ side: T.DoubleSide }),
    228,
  );
  const dummy = new T.Object3D();
  for (let j = 0; j < 228; j++)
    leaves.setColorAt(j, new T.Color(["#ffbb25", "#e83e18", "#ff6b1c"][j % 3]));
  fall.add(leaves);
  leaves.frustumCulled = false;
  const colors = flora.children
    .filter((m) => m.instanceColor)
    .map((m) => [m, m.instanceColor.array.slice()]);
  return (id, t, dark, slow, focus, view) => {
    if (season.value !== id || !models[id]) {
      season.value = id;
      models[id] ??= holiday(id);
      models.forEach((g, i) => (g.visible = i === id));
      const c = new T.Color();
      for (const [m, base] of colors) {
        for (let k = 0; k < base.length / 3; k++) {
          c.fromArray(base, k * 3);
          if (id === 3) c.lerp(new T.Color("#eaf6ff"), 0.76);
          if (id === 2 && c.g > c.b)
            c.set(["#f6b449", "#dd6d25", "#a74517"][k % 3]);
          m.setColorAt(k, c);
        }
        m.instanceColor.needsUpdate = true;
      }
    }
    snow.visible = id === 3;
    leaves.visible = id === 2;
    fall.position.set(
      view === 9 ? 14 : view === 11 ? -13 : focus.x,
      0,
      view === 8 ? 17 : view === 1 ? -7 : focus.z,
    );
    if (id === 3) {
      field.setDrawRange(0, slow ? 440 : 1200);
      snow.material.uniforms.t.value = t;
      snow.material.uniforms.scale.value = innerHeight;
    }
    if (id === 2) {
      leaves.count = slow ? 100 : 228;
      for (let i = 0; i < leaves.count; i++) {
        const x = pos[i * 3] * 0.8,
          z = pos[i * 3 + 2] * 0.75,
          ground = i % 3 !== 0;
        dummy.position.set(
          x + (ground ? 0 : 0.61 * cos(t + i)),
          ground ? 0.084 : (((pos[i * 3 + 1] + 6000 - t * 0.71) % 6) + 6) % 6,
          z,
        );
        dummy.rotation.set(
          ground ? -PI / 2 : t + i,
          i * 2.4,
          ground ? i : t * 0.4 + i,
        );
        if (ground) dummy.rotation.set(-PI / 2, 0, i);
        dummy.scale.setScalar(0.083 + 0.056 * (1 + sin(i)));
        dummy.updateMatrix();
        leaves.setMatrixAt(i, dummy.matrix);
      }
      leaves.instanceMatrix.needsUpdate = true;
    }
  };
}
