import { T, scene } from "./shapes.js";
// One gesture recognizer for the garden, the workshop and the camera.
export function orbit(canvas, camera, editor, view, pal) {
  const fingers = new Map(),
    center = new T.Vector3(),
    v = new T.Vector3();
  let yaw = 0,
    tilt = 0,
    zoom = 1,
    drag = false,
    start,
    blocked = false;
  const clamp = T.MathUtils.clamp;
  const home = document.querySelector("#home");
  function indicator() {
    home.hidden = !yaw && !tilt && zoom === 1;
    home.textContent =
      "↺ " + Number(zoom.toFixed(1)).toLocaleString("vi-VN") + "×";
  }
  function change(f) {
    if (editor.active) editor.zoom(f);
    else {
      zoom = clamp(zoom * f, 0.55, view() ? 3.4 : 3);
      indicator();
    }
  }
  function distance() {
    const [a, b] = [...fingers.values()];
    return Math.max(6, Math.hypot(a.x - b.x, a.y - b.y));
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    drag = fingers.size > 1;
    blocked = drag;
    start = [e.clientX, e.clientY];
    if (!drag && editor.active) editor.down(e);
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = fingers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y,
      d = fingers.size > 1 ? distance() : 0;
    if (!drag && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 6)
      return;
    p.x = e.clientX;
    p.y = e.clientY;
    drag = true;
    if (d) {
      change(distance() / d);
      return;
    }
    if (blocked) return;
    if (pal.patting && start[0] > innerWidth * 0.5) {
      pal.touch("pet");
      blocked = true;
      return;
    }
    if (editor.active) editor.move(e, dx, dy);
    else {
      yaw -= (dx * 2 * Math.PI) / Math.max(470, innerWidth);
      tilt = clamp(tilt + (dy * 2.1) / innerHeight, -1.2, 1.52);
      indicator();
    }
  });
  function release(e) {
    if (!fingers.delete(e.pointerId)) return;
    if (editor.active && !blocked && e.type === "pointerup" && !drag)
      editor.tap(e);
  }
  for (const key of ["pointerup", "lostpointercapture", "pointercancel"])
    canvas.addEventListener(key, release);
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      change(Math.exp(-clamp(e.deltaY, -150, 150) * 0.0016));
    },
    { passive: false },
  );
  canvas.ondblclick = (e) => e.preventDefault();
  return {
    get suppress() {
      return drag || editor.active || blocked;
    },
    get angle() {
      return yaw;
    },
    change,
    reset() {
      yaw = tilt = 0;
      zoom = 1;
      indicator();
    },
    apply(dist, girl, spin = 0) {
      yaw += spin;
      if (!yaw && !tilt && zoom === 1) return dist;
      camera.getWorldDirection(v);
      center.copy(camera.position).addScaledVector(v, dist);
      if (view() === 5 || !view()) {
        const k = T.MathUtils.smoothstep(zoom, 1, 2.15);
        center.lerp(girl.position, k);
        center.y += k * 1.16 * girl.scale.x;
      }
      const a = Math.atan2(-v.x, -v.z) + yaw;
      const phi = clamp(Math.asin(-v.y) + tilt, -0.22, 1.47);
      // Move in while retaining room around the subject at extreme zoom.
      const radius = dist / zoom;
      camera.position.set(
        center.x + radius * Math.cos(phi) * Math.sin(a),
        Math.max(0.49, center.y + radius * Math.sin(phi)),
        center.z + radius * Math.cos(phi) * Math.cos(a),
      );
      camera.lookAt(center);
      if (view() === 3 || view() === 4) {
        camera.near = clamp(radius - 1.8, 0.1, 2.6);
        camera.updateProjectionMatrix();
      }
      return radius;
    },
  };
}
// Depth-dependent blur is only rendered while using portrait mode.
export function lens(renderer, camera, optics) {
  let target;
  const post = new T.Scene(),
    flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    picture: { value: null },
    depth: { value: null },
    pixel: { value: new T.Vector2() },
    range: { value: new T.Vector2() },
    focus: { value: 1 },
    meter: { value: new T.Vector2() },
    grade: { value: 0 },
    exposure: { value: 1 },
    cinema: { value: 0 },
    haze: { value: new T.Vector3() },
  };
  post.add(
    new T.Mesh(
      new T.PlaneGeometry(2, 2),
      new T.ShaderMaterial({
        uniforms,
        vertexShader:
          "varying vec2 p; void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",
        fragmentShader: `varying vec2 p; uniform sampler2D picture, depth; uniform vec2 pixel,range; uniform float focus,exposure,grade,cinema;uniform vec2 meter;uniform vec3 haze;
 void main(){
 float z=texture2D(depth,p).x;
 float d=range.x*range.y/(range.y-z*(range.y-range.x));
 float center=focus;
 if(meter.x>=0.&&focus>0.) center=range.x*range.y/(range.y-texture2D(depth,meter).x*(range.y-range.x));
 float blur=focus>0.?7.*smoothstep(.52,3.8,abs(d-center)):0.;
 vec3 c=texture2D(picture,p).rgb;
 if(blur>.1){
 for(int i=1;i<=16;i++){float k=float(i);float a=k*2.4;c+=texture2D(picture,p+pixel*vec2(cos(a),sin(a))*sqrt(k)*.25*blur).rgb;}
 c/=17.;}
 if(cinema>.5){
 vec3 glow=vec3(0.);
 for(int i=1;i<=8;i++){
 float a=float(i)*2.4;vec2 offset=vec2(cos(a),sin(a))*pixel*(float(i)+1.);
 glow+=max(texture2D(picture,p+offset).rgb-.69,0.);
 }
 // Integrate stratified mist along each visible sight line.
 float beam=0.;
 for(int j=0;j<7;j++){
   float zEye=min(d,26.)*(float(j)+.5)/7.;
   float field=(p.x+.39*p.y)*zEye*.58+haze.z*.057;
   beam+=.48+.32*sin(field*2.1)+.18*sin(field*4.6);
 }
 float scatter=clamp(.021*beam*(1.-exp(-d*.08)),0.,.18);
 c=mix(c,vec3(.69,.76,.84),scatter*haze.y);
 c+=vec3(1.,.56,.19)*haze.x*scatter;
 c=(c+.083*glow)*(1.045-.34*dot(p-.5,p-.5));
 }
 c*=exposure;
 if(grade==1.)c=c*vec3(1.12,1.,.81)+vec3(.026,.009,.001);
 if(grade==2.)c=.81*pow(c,vec3(1.08,1.06,1.16))+vec3(.027,.031,.047);
 if(grade==3.)c=.88*c*vec3(.96,1.06,1.13)+vec3(.027,.037,.057);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
      }),
    ),
  );
  return (enabled, focus, cinema, gold, mist, t) => {
    uniforms.haze.value.set(gold, +mist, t);
    uniforms.grade.value = optics.tone;
    uniforms.exposure.value = optics.exposure;
    uniforms.cinema.value = +cinema;
    uniforms.meter.value.copy(optics.focus);
    if (!enabled && !cinema && !optics.tone && optics.exposure === 1) {
      if (target) {
        target.dispose();
        target = null;
      }
      renderer.render(scene, camera);
      return;
    }
    const { width: w, height: h } = renderer.domElement;
    if (!target || target.width !== w || target.height !== h) {
      target?.dispose();
      target = new T.WebGLRenderTarget(w, h, {
        depthTexture: new T.DepthTexture(w, h),
      });
      uniforms.picture.value = target.texture;
      uniforms.depth.value = target.depthTexture;
      uniforms.pixel.value.set(1 / w, 1 / h);
    }
    uniforms.range.value.set(camera.near, camera.far);
    uniforms.focus.value = enabled ? focus : 0;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(post, flat);
  };
}
