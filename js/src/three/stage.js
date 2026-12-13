// Shared WebGL stage: renderer, camera, studio lighting, a shadow-catching floor,
// a "rig" group that tilts with the mouse, and a render loop that pauses off screen.
import {
  WebGLRenderer, Scene, PerspectiveCamera, PMREMGenerator, DirectionalLight, HemisphereLight,
  Mesh, PlaneGeometry, ShadowMaterial, Group, Vector3, SRGBColorSpace, ACESFilmicToneMapping, PCFShadowMap, VSMShadowMap,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) { return false; }
}

export function createStage(canvas, host, { fov = 32, small = false } = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 900 ? 2 : 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  // iPhone Safari can draw the PCF shadow as one grey slab across the floor; VSM doesn't use the feature behind that.
  const phone = window.innerWidth < 900;
  renderer.shadowMap.type = phone ? VSMShadowMap : PCFShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new PerspectiveCamera(fov, 1, 0.1, 100);
  const target = new Vector3(0, 1.2, 0);
  camera.position.set(0, 4.2, 9.5);

  const key = new DirectionalLight(0xfff1dc, 2.4);
  key.position.set(4, 8, 5);
  key.castShadow = true;
  const size = small || window.innerWidth < 900 ? 1024 : 2048;
  key.shadow.mapSize.set(size, size);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  key.shadow.radius = 6; key.shadow.bias = -0.0005;
  scene.add(key, new HemisphereLight(0xfff6ea, 0x8a7a66, 0.6));

  const rig = new Group();
  scene.add(rig);
  const ground = new Mesh(new PlaneGeometry(40, 40), new ShadowMaterial({ opacity: 0.16 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  rig.add(ground);

  const stage = { renderer, scene, camera, target, rig, onResize: null, onFrame: null };

  stage.resize = () => {
    // Measure the canvas, not the host: in the still layout the host grows taller than the canvas.
    const w = canvas.clientWidth || host.clientWidth, h = canvas.clientHeight || host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (stage.onResize) stage.onResize(w, h);
    camera.updateProjectionMatrix();
  };
  window.addEventListener("resize", () => { stage.resize(); stage.render(); });

  stage.render = () => {
    camera.lookAt(target);
    renderer.render(scene, camera);
  };

  // Animate only while the stage is on screen.
  let visible = true, running = false;
  const tick = (t) => {
    if (!visible || !stage.animate) { running = false; return; }
    if (stage.onFrame) stage.onFrame(t / 1000);
    stage.render();
    requestAnimationFrame(tick);
  };
  stage.animate = false;
  stage.start = () => {
    stage.animate = true;
    if (!running && visible) { running = true; requestAnimationFrame(tick); }
  };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible && stage.animate) stage.start();
    }).observe(host);
  }

  stage.resize();
  if ("ResizeObserver" in window) new ResizeObserver(() => { stage.resize(); stage.render(); }).observe(canvas);
  return stage;
}
