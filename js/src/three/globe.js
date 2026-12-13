// A satellite globe that follows a box from city to city. Used by the homepage story and the account page.
// It loads js/globe-data.js (imagery and state lines) only when a page is about to show it.
//
//   const globe = await createGlobe(element, stops);
//   globe.draw({ dive, follow, at, close })
//     dive    0 = the whole Earth, 1 = the route in view
//     follow  0 = the route in view, 1 = the camera is down beside the box
//     at      where the box is, counted in stops (1.5 is halfway between the second and third stop)
//     close   0 to 1, the last push in on the final town
import {
  WebGLRenderer, Scene, PerspectiveCamera, Vector3, Matrix4, Mesh, Group, SphereGeometry, BoxGeometry, ShaderMaterial,
  MeshLambertMaterial, HemisphereLight, DirectionalLight, TextureLoader, BufferGeometry, Float32BufferAttribute,
  LineSegments, LineBasicMaterial, Points, PointsMaterial, BackSide, AdditiveBlending, MathUtils, ClampToEdgeWrapping,
} from "three";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";

const { clamp, lerp, smoothstep, degToRad, radToDeg } = MathUtils;
const PER_LEG = 80; // points along each arc
const FOV = 35;

// The Earth has radius 1. Longitude 0 faces +x, matching the way SphereGeometry wraps a world map.
const toPoint = (lon, lat, radius = 1) => {
  const a = degToRad(lon), b = degToRad(lat);
  return new Vector3(Math.cos(b) * Math.cos(a), Math.sin(b), -Math.cos(b) * Math.sin(a)).multiplyScalar(radius);
};
const toLonLat = (v) => [radToDeg(Math.atan2(-v.z, v.x)), radToDeg(Math.asin(v.y / v.length()))];

let loading = null;
function loadData() {
  loading = loading || new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "js/globe-data.js?v=1";
    script.onload = () => resolve(window.MARLOWBY_GLOBE);
    script.onerror = () => reject(new Error("globe-data.js did not load"));
    document.head.append(script);
  });
  return loading;
}

async function loadTexture(src, renderer) {
  const texture = await new TextureLoader().loadAsync(src);
  texture.wrapS = texture.wrapT = ClampToEdgeWrapping;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return texture;
}

// The world picture, with the sharper United States picture blended in over it and haze toward the edge.
function earth(world, us, bounds) {
  const material = new ShaderMaterial({
    uniforms: {
      world: { value: world }, us: { value: us },
      // West, south, width and height of the sharp patch, in world-map units from 0 to 1.
      patch_: { value: [(bounds.west + 180) / 360, (bounds.south + 90) / 180, (bounds.east - bounds.west) / 360, (bounds.north - bounds.south) / 180] },
    },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vP;
      void main() { vUv = uv; vN = normalize(position); vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform sampler2D world; uniform sampler2D us; uniform vec4 patch_; varying vec2 vUv; varying vec3 vN; varying vec3 vP;
      void main() {
        vec3 color = texture2D(world, vUv).rgb;
        vec2 p = (vUv - patch_.xy) / patch_.zw;
        vec3 sharp = texture2D(us, clamp(p, 0.0, 1.0)).rgb;
        vec2 edge = smoothstep(0.0, 0.08, p) * smoothstep(0.0, 0.08, 1.0 - p);
        color = mix(color, sharp, edge.x * edge.y);
        color = pow(color, vec3(0.78)) * 1.08; // lift the dark greens and browns
        float rim = 1.0 - max(dot(normalize(vN), normalize(cameraPosition - vP)), 0.0);
        color = mix(color, vec3(0.50, 0.72, 0.95), 0.7 * pow(rim, 3.5));
        gl_FragColor = vec4(color, 1.0);
      }`,
  });
  return new Mesh(new SphereGeometry(1, 256, 128), material);
}

function atmosphere() {
  const material = new ShaderMaterial({
    transparent: true, depthWrite: false, side: BackSide, blending: AdditiveBlending,
    vertexShader: `varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    // Brightness depends on how close the line of sight passes to the Earth's surface.
    fragmentShader: `varying vec3 vP;
      void main() {
        vec3 ray = normalize(vP - cameraPosition);
        float miss = length(cross(cameraPosition, ray));
        float glow = pow(clamp((1.12 - miss) / 0.12, 0.0, 1.0), 2.6);
        gl_FragColor = vec4(vec3(0.36, 0.62, 0.95) * glow * 0.85, 1.0);
      }`,
  });
  return new Mesh(new SphereGeometry(1.12, 96, 64), material);
}

function stateLines(lines) {
  const points = [];
  lines.forEach((line) => {
    for (let i = 0; i + 3 < line.length; i += 2) {
      const [x0, y0, x1, y1] = line.slice(i, i + 4);
      const pieces = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); // long straight borders must bend with the globe
      for (let n = 0; n < pieces; n++) {
        points.push(
          ...toPoint(lerp(x0, x1, n / pieces), lerp(y0, y1, n / pieces), 1.0006).toArray(),
          ...toPoint(lerp(x0, x1, (n + 1) / pieces), lerp(y0, y1, (n + 1) / pieces), 1.0006).toArray(),
        );
      }
    }
  });
  const geometry = new BufferGeometry().setAttribute("position", new Float32BufferAttribute(points, 3));
  return new LineSegments(geometry, new LineBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false }));
}

function stars() {
  const points = [];
  for (let i = 0; i < 700; i++) {
    // An even scatter that is the same on every visit.
    const y = 1 - (2 * (i + 0.5)) / 700, a = i * 2.39996 + Math.sin(i * 12.9898) * 2, r = Math.sqrt(1 - y * y);
    points.push(Math.cos(a) * r * 12, y * 12, Math.sin(a) * r * 12);
  }
  const geometry = new BufferGeometry().setAttribute("position", new Float32BufferAttribute(points, 3));
  return new Points(geometry, new PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false, transparent: true, opacity: 0.55 }));
}

// A small kraft box with a lid and twine, about one unit wide, standing on y = 0.
function parcel() {
  const box = new Group();
  const add = (w, h, d, y, color) => {
    const mesh = new Mesh(new BoxGeometry(w, h, d), new MeshLambertMaterial({ color }));
    mesh.position.y = y;
    box.add(mesh);
  };
  add(1, 0.5, 0.8, 0.25, 0xc99a5f);
  add(1.06, 0.16, 0.86, 0.56, 0xdcb27a);
  add(1.08, 0.67, 0.09, 0.33, 0xb4471f);
  add(0.09, 0.67, 0.88, 0.33, 0xb4471f);
  return box;
}

export async function createGlobe(host, stops) {
  const data = await loadData();
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setClearColor(0x070d0b);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const [world, us] = await Promise.all([loadTexture(data.world, renderer), loadTexture(data.us, renderer)]);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.01, 30);
  const borders = stateLines(data.lines);
  const light = new DirectionalLight(0xffffff, 2.2);
  scene.add(earth(world, us, data.bounds), atmosphere(), borders, stars(), new HemisphereLight(0xffffff, 0x9a8f80, 1.8), light, light.target);

  // One arc per leg, lifted off the ground in the middle.
  const ground = stops.map((s) => toPoint(...s.geo));
  const legs = ground.slice(1).map((b, i) => ({ a: ground[i], b, angle: Math.max(ground[i].angleTo(b), 1e-4) }));
  const along = (at, lift = true) => {
    const i = clamp(Math.floor(at), 0, legs.length - 1), t = clamp(at - i, 0, 1), { a, b, angle } = legs[i];
    const p = a.clone().multiplyScalar(Math.sin((1 - t) * angle)).addScaledVector(b, Math.sin(t * angle)).normalize();
    return lift ? p.multiplyScalar(1.002 + Math.sin(Math.PI * t) * angle * 0.2) : p;
  };
  const path = [];
  for (let i = 0; i <= legs.length * PER_LEG; i++) path.push(...along(Math.min(i / PER_LEG, legs.length - 1e-6)).toArray());
  const line = (options) => {
    const mesh = new Line2(new LineGeometry().setPositions(path), new LineMaterial({ transparent: true, depthWrite: false, ...options }));
    mesh.frustumCulled = false;
    scene.add(mesh);
    return mesh;
  };
  line({ color: 0xffffff, linewidth: 2, opacity: 0.45 });
  const glow = line({ color: 0xff7a3d, linewidth: 9, opacity: 0.22, blending: AdditiveBlending });
  const trail = line({ color: 0xff9a5c, linewidth: 3.5 });
  const box = parcel();
  scene.add(box);

  // City names are HTML, so they stay sharp.
  const pins = document.createElement("div");
  pins.className = "globe__pins";
  pins.setAttribute("aria-hidden", "true");
  stops.forEach((s, i) => {
    const pin = document.createElement("span");
    pin.className = "globe__pin" + (i === 0 || i === stops.length - 1 ? " globe__pin--end" : "");
    pin.append(Object.assign(document.createElement("b"), { textContent: s.name }));
    pins.append(pin);
  });
  host.append(canvas, pins);
  const pinList = [...pins.children].map((el, i) => ({ el, width: el.firstChild.offsetWidth, point: ground[i], end: i === 0 || i === stops.length - 1 }));

  // Camera poses are [lon, lat, distance, tilt]: look at a spot on the ground from that far away, leaning back by the tilt.
  const middle = ground.reduce((sum, p) => sum.add(p), new Vector3()).normalize();
  const spread = Math.max(...ground.map((p) => p.angleTo(middle)));
  const half = Math.tan(degToRad(FOV / 2));
  const sharp = ([lon, lat]) => lon > data.bounds.west && lon < data.bounds.east && lat > data.bounds.south && lat < data.bounds.north;
  let width = 1, height = 1, aspect = 1;
  const overview = () => [...toLonLat(middle), clamp((spread * 1.3) / (half * Math.min(1, aspect)), 0.5, 2.6), 0.3];
  const space = () => { const [lon, lat] = toLonLat(middle); return [lon - 50, lat - 14, 1.5 / (half * Math.min(1, aspect)) - 1, 0]; };
  const beside = (at, close) => {
    const p = new Vector3();
    for (let i = -3; i <= 3; i++) p.add(along(clamp(at + i * 0.09, 0, legs.length - 1e-6), false)); // averaged, so corners are smooth
    const spot = toLonLat(p.lerp(ground[ground.length - 1].clone().multiplyScalar(p.length()), close));
    const cruise = clamp(spread * 1.5, 0.42, 0.75);
    return [...spot, lerp(cruise, sharp(stops[stops.length - 1].geo) ? 0.3 : 0.6, close), 0.72];
  };
  const mix = (a, b, t) => a.map((v, i) => (i === 2 ? Math.exp(lerp(Math.log(v), Math.log(b[i]), t)) : lerp(v, b[i], t)));

  const up = new Vector3(), north = new Vector3(), v = new Vector3(), basis = new Matrix4();
  let pose = null, before = null, last = { dive: 1, follow: 0, at: 0, close: 0, blend: 1 };

  function draw(next) {
    last = { dive: 1, follow: 0, at: 0, close: 0, blend: 1, ...next };
    const at = clamp(last.at, 0, legs.length - 1e-6);
    pose = mix(mix(space(), overview(), last.dive), beside(at, last.close), last.follow);
    if (last.blend < 1 && before) pose = mix(before, pose, last.blend);
    const [lon, lat, distance, tilt] = pose;

    up.copy(toPoint(lon, lat));
    north.set(0, 1, 0).addScaledVector(up, -up.y).normalize();
    camera.position.copy(up).addScaledVector(up, distance * Math.cos(tilt)).addScaledVector(north, -distance * Math.sin(tilt));
    camera.up.copy(north);
    camera.lookAt(up);
    camera.updateMatrixWorld();
    light.position.copy(camera.position).addScaledVector(north, 0.6);

    borders.material.opacity = 0.5 * (1 - smoothstep(distance, 0.9, 2.4));
    trail.geometry.instanceCount = glow.geometry.instanceCount = Math.round(at * PER_LEG);
    trail.visible = glow.visible = at * PER_LEG >= 1;

    // The box keeps about the same size on screen and turns toward where it's going.
    const here = along(at), normal = here.clone().normalize();
    const ahead = along(Math.min(at + 0.02, legs.length - 1e-6)).sub(along(Math.max(at - 0.02, 0)));
    ahead.addScaledVector(normal, -ahead.dot(normal)).normalize();
    basis.makeBasis(ahead, normal, v.crossVectors(ahead, normal));
    box.quaternion.setFromRotationMatrix(basis);
    box.position.copy(here);
    box.scale.setScalar(camera.position.distanceTo(here) * 0.05);
    renderer.render(scene, camera);
    placePins(at, distance);
  }

  // Names that would overlap are left out: the two ends win, then the stop nearest the box.
  function placePins(at, distance) {
    pins.style.opacity = 1 - smoothstep(distance, 2.4, 3.3);
    const taken = [];
    pinList
      .map((pin, i) => ({ ...pin, boxHere: Math.abs(i - at) < 0.12, rank: pin.end ? -1 : Math.abs(i - at) }))
      .sort((a, b) => a.rank - b.rank)
      .forEach(({ el, width: w, point, boxHere }) => {
        el.classList.toggle("has-box", boxHere); // the box stands on the dot, so the dot goes
        const facing = v.copy(camera.position).sub(point).dot(point) > 0;
        v.copy(point).project(camera);
        const x = (v.x * 0.5 + 0.5) * width, y = (-v.y * 0.5 + 0.5) * height;
        const on = facing && x > 0 && x < width && y > 0 && y < height;
        const area = [x - w / 2 - 12, y + 4, x + w / 2 + 12, y + 38];
        const free = on && area[0] > 0 && area[2] < width && !taken.some((t) => area[0] < t[2] && area[2] > t[0] && area[1] < t[3] && area[3] > t[1]);
        if (free) taken.push(area);
        el.style.visibility = on ? "visible" : "hidden";
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        el.firstChild.style.opacity = free ? 1 : 0;
      });
  }

  function resize() {
    width = host.clientWidth; height = host.clientHeight;
    if (!width || !height) return;
    aspect = width / height;
    renderer.setSize(width, height, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    draw(last);
  }
  resize();
  new ResizeObserver(resize).observe(host);

  // The whole trip from one number, 0 to 1: move in on the box, follow it at an even speed, end close on the last stop.
  const total = legs.reduce((sum, l) => sum + l.angle, 0);
  const trip = (t) => {
    const run = smoothstep(t, 0.14, 0.9);
    let left = run * total, i = 0;
    while (i < legs.length - 1 && left > legs[i].angle) left -= legs[i++].angle;
    return { dive: 1, follow: smoothstep(t, 0, 0.2), at: i + clamp(left / legs[i].angle, 0, 1), close: smoothstep(t, 0.78, 1) };
  };

  return { draw, trip, hold: () => { before = pose; } };
}
