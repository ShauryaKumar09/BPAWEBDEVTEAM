// Simple 3D stand-ins for box contents, picked by each product's `model` in data.js.
// Labels print the product's own name and maker, so a new city needs no code changes.
import { Group, Mesh, Vector2, LatheGeometry, CylinderGeometry, CircleGeometry, PlaneGeometry, BoxGeometry, MeshStandardMaterial, MeshPhysicalMaterial } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C, canvasTex, label } from "./textures.js";
import { kraftTexture } from "./box.js";

const std = (o) => new MeshStandardMaterial(o);
const phys = (o) => new MeshPhysicalMaterial(o);
const short = (name) => name.split(",")[0];
const upper = (s) => s.toUpperCase();

const MODELS = {
  bottle(p, m) {
    const g = new Group();
    const pts = [[0, 0], [0.17, 0], [0.18, 0.03], [0.18, 0.6], [0.16, 0.68], [0.075, 0.8], [0.065, 0.98], [0, 0.98]].map(([x, y]) => new Vector2(x, y));
    g.add(new Mesh(new LatheGeometry(pts, 48), phys({ color: "#8E1F10", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08 })));
    const cap = new Mesh(new CylinderGeometry(0.08, 0.08, 0.16, 32), std({ color: "#1b1b1b", roughness: 0.5 }));
    cap.position.y = 1.04; g.add(cap);
    const lab = new Mesh(new CylinderGeometry(0.184, 0.184, 0.36, 48, 1, true),
      std({ map: label(512, 256, C.paper, [[upper(m), "700 40px Manrope", C.forest, 96], [short(p.name), "400 50px Newsreader", C.rust, 168]]), roughness: 0.7 }));
    lab.position.y = 0.32; g.add(lab);
    return g;
  },
  candle(p, m) {
    const g = new Group();
    g.add(new Mesh(new CylinderGeometry(0.33, 0.31, 0.62, 48), phys({ color: "#e9e4da", roughness: 0.08, transmission: 0.85, thickness: 0.2, transparent: true })));
    const wax = new Mesh(new CylinderGeometry(0.29, 0.28, 0.5, 48), std({ color: "#F1E7D2", roughness: 0.6 }));
    wax.position.y = -0.04; g.add(wax);
    g.add(new Mesh(new CylinderGeometry(0.335, 0.325, 0.26, 48, 1, true),
      std({ map: label(512, 160, C.forest, [[short(p.name).replace(/ (Soy )?Candle$/, ""), "400 56px Newsreader", C.paper, 78], [upper(m), "700 20px Manrope", C.tan, 120]]), roughness: 0.8 })));
    g.children.forEach((c) => (c.position.y += 0.31));
    return g;
  },
  bag(p, m) {
    const g = new Group();
    const bag = new Mesh(new RoundedBoxGeometry(0.72, 1.05, 0.34, 4, 0.06), std({ map: kraftTexture(), roughness: 0.9 }));
    bag.position.y = 0.525; g.add(bag);
    const words = short(p.name).split(" ");
    const tag = new Mesh(new PlaneGeometry(0.5, 0.55), std({ map: label(256, 280, C.paper, [[upper(m), "700 20px Manrope", C.forest, 70], [words.slice(0, 1).join(" "), "400 40px Newsreader", C.forest, 130], [words.slice(1).join(" "), "400 40px Newsreader", C.forest, 172]]), roughness: 0.8 }));
    tag.position.set(0, 0.5, 0.176); g.add(tag);
    return g;
  },
  cards(p, m) {
    const g = new Group();
    const art = canvasTex(600, 400, (c, w, h) => {
      c.fillStyle = C.sand; c.fillRect(0, 0, w, h);
      c.fillStyle = C.forest;
      for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(80 + i * 110, 150, 90, 0, 7); c.fill(); }
      c.fillStyle = C.sand; c.fillRect(0, 210, w, 200);
      c.fillStyle = C.rust; c.fillRect(270, 180, 60, 110); c.beginPath(); c.ellipse(300, 290, 130, 26, 0, 0, 7); c.fill();
      c.fillStyle = C.forest; c.font = "400 40px Newsreader"; c.textAlign = "center"; c.fillText(m, w / 2, 360);
      c.strokeStyle = C.forest; c.lineWidth = 8; c.strokeRect(14, 14, w - 28, h - 28);
    });
    const plain = std({ color: C.paper });
    for (let i = 0; i < 3; i++) {
      const card = new Mesh(new BoxGeometry(0.9, 0.012, 0.6), [plain, plain, std({ map: art, roughness: 0.85 }), plain, plain, plain]);
      card.position.set(i * 0.03, i * 0.014, -i * 0.03); card.rotation.y = i * 0.12;
      g.add(card);
    }
    return g;
  },
  tin(p, m) {
    const g = new Group();
    const tin = new Mesh(new CylinderGeometry(0.4, 0.4, 0.2, 64), std({ color: "#B87333", metalness: 0.85, roughness: 0.32 }));
    tin.position.y = 0.1; g.add(tin);
    const words = short(p.name).split(" ");
    const top = new Mesh(new CircleGeometry(0.34, 64), std({ map: label(256, 256, C.paper, [[words.slice(0, 2).join(" "), "400 38px Newsreader", C.forest, 110], [words.slice(2).join(" "), "400 38px Newsreader", C.forest, 150], [upper(m), "700 14px Manrope", C.rust, 192]]), roughness: 0.7 }));
    top.rotation.x = -Math.PI / 2; top.position.y = 0.201; g.add(top);
    return g;
  },
  jar(p, m) {
    const g = new Group();
    g.add(new Mesh(new CylinderGeometry(0.22, 0.24, 0.42, 48), phys({ color: "#C7621B", roughness: 0.1, clearcoat: 1, transmission: 0.25, thickness: 0.4 })));
    const lid = new Mesh(new CylinderGeometry(0.235, 0.235, 0.09, 48), std({ color: "#C9A227", metalness: 0.9, roughness: 0.3 }));
    lid.position.y = 0.25; g.add(lid);
    g.children.forEach((c) => (c.position.y += 0.21));
    return g;
  },
};

// Six places inside the box, and six places in an arc above it (wide and phone layouts).
const REST = [[-0.75, 0.6], [0.1, 0.6], [0.7, -0.55], [-0.1, -0.1], [-0.55, -0.6], [0.78, 0.45]];
const UP_WIDE = [[-2.55, 2.85, 0.6, 0.3], [-1.45, 3.45, 0.2, -0.2], [-0.2, 3.7, 0, 0.1], [0.5, 2.75, 1.5, 0], [1.15, 3.5, 0.2, 0.5], [2.2, 2.95, 0.5, -0.3]];
const UP_PHONE = [[-1.95, 2.75, 0.7, 0.3], [-1.2, 3.75, 0.2, -0.2], [-0.35, 2.75, 1.0, 0.1], [0.3, 3.85, 0, 0], [1.1, 2.75, 0.8, 0.5], [1.75, 3.7, 0.2, -0.3]];

// The first six products of the city that have a model, as 3D groups with rest and raised positions.
export function buildItems(products, makerName, { phone = false } = {}) {
  const up = phone ? UP_PHONE : UP_WIDE;
  return products.filter((p) => MODELS[p.model]).slice(0, 6).map((p, i) => {
    const maker = makerName(p.maker);
    const obj = MODELS[p.model](p, maker);
    if (p.model === "cards") obj.position.y += 0.02;
    obj.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    obj.position.set(REST[i][0], 0.045, REST[i][1]);
    const [x, y, z, ry] = up[i];
    return { product: p, maker, obj, rest: [REST[i][0], 0.045, REST[i][1]], up: [x, y, z], ry, rx: p.model === "cards" ? 1.15 : 0.08, show: { v: 0 } };
  });
}
