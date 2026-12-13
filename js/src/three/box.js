// The Marlowby shipping box: five kraft walls, a lift-off lid with twine, printed wordmark and city stamp.
import { cityMonth } from "../calendar.js";
import { Group, Mesh, BoxGeometry, PlaneGeometry, MeshStandardMaterial } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { C, canvasTex, kraft, twine, fontsReady } from "./textures.js";

export const W = 2.6, H = 1.35, D = 2.6, T = 0.045, LH = 0.34;
export const LID_REST = H - LH + T; // lid y when closed

let kraftTex;
export const kraftTexture = () => kraftTex || (kraftTex = canvasTex(1024, 1024, (g, w, h) => kraft(g, w, h)));

function decal(tex, w, h) {
  return new Mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 }));
}

export function buildBox(city) {
  const outMat = new MeshStandardMaterial({ map: kraftTexture(), roughness: 0.88 });
  const inMat = new MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => kraft(g, w, h, C.kraftIn)), roughness: 0.95 });
  // BoxGeometry face order: +x -x +y -y +z -z. The face pointing into the box gets the darker inside.
  const wall = (w, h, d, x, y, z, inside) => {
    const mats = [outMat, outMat, outMat, outMat, outMat, outMat];
    if (inside !== undefined) mats[inside] = inMat;
    const m = new Mesh(new BoxGeometry(w, h, d), mats);
    m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
    return m;
  };

  const box = new Group();
  box.add(
    wall(W, H, T, 0, H / 2, D / 2 - T / 2, 5),
    wall(W, H, T, 0, H / 2, -D / 2 + T / 2, 4),
    wall(T, H, D - 2 * T, -W / 2 + T / 2, H / 2, 0, 0),
    wall(T, H, D - 2 * T, W / 2 - T / 2, H / 2, 0, 1),
    wall(W, T, D, 0, T / 2, 0, 2),
  );

  const LW = W + 0.07, LD = D + 0.07;
  const lid = new Group();
  lid.position.y = LID_REST;
  const top = new Mesh(new RoundedBoxGeometry(LW, T * 1.4, LD, 3, 0.02), outMat);
  top.position.y = LH; top.castShadow = top.receiveShadow = true;
  lid.add(top);
  [[LW, LH, T, 0, LH / 2, LD / 2], [LW, LH, T, 0, LH / 2, -LD / 2], [T, LH, LD, LW / 2, LH / 2, 0], [T, LH, LD, -LW / 2, LH / 2, 0]]
    .forEach(([w, h, d, x, y, z]) => lid.add(wall(w, h, d, x, y, z)));
  box.add(lid);

  // Print the artwork once the fonts are ready. Text comes from the city in data.js.
  const printed = fontsReady().then(() => {
    const topArt = canvasTex(1024, 1024, (g, w, h) => {
      twine(g, w / 2 - 14, 0, 28, h, true);
      twine(g, 0, h / 2 - 14, w, 28, false);
      g.save(); g.translate(w * 0.27, h * 0.27); g.rotate(-0.12);
      g.strokeStyle = "rgba(30,42,35,.82)"; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 150, 0, 7); g.stroke();
      g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 136, 0, 7); g.stroke();
      g.fillStyle = "rgba(30,42,35,.85)"; g.textAlign = "center";
      g.font = "400 64px Newsreader"; g.fillText("Marlowby", 0, 12);
      g.font = "700 22px Manrope"; g.fillText(`BOX ${city.boxNo} · ${city.name.toUpperCase()}`, 0, 64); g.fillText("LOCAL GOODS", 0, -56);
      g.restore();
    });
    const t = decal(topArt, LW, LD);
    t.rotation.x = -Math.PI / 2; t.position.y = LH + T * 0.72;
    lid.add(t);
    const side = canvasTex(256, 128, (g, w, h) => twine(g, w / 2 - 14, 0, 28, h, true));
    [[0, LD / 2 + T / 2 + 0.002, 0], [0, -LD / 2 - T / 2 - 0.002, Math.PI], [LW / 2 + T / 2 + 0.002, 0, Math.PI / 2], [-LW / 2 - T / 2 - 0.002, 0, -Math.PI / 2]]
      .forEach(([x, z, r]) => { const s = decal(side, LW, LH); s.position.set(x, LH / 2, z); s.rotation.y = r; lid.add(s); });

    const front = canvasTex(1024, 512, (g, w, h) => {
      g.fillStyle = "rgba(30,42,35,.88)"; g.textAlign = "center";
      g.font = "400 150px Newsreader"; g.fillText("Marlowby", w / 2, h * 0.56);
      g.font = "700 30px Manrope"; g.fillText("LOCAL GOODS FROM A DIFFERENT CITY EVERY MONTH", w / 2, h * 0.74);
    });
    const f = decal(front, W * 0.92, H * 0.72);
    f.position.set(0, H * 0.42, D / 2 + 0.002);
    box.add(f);

    const stamp = canvasTex(512, 512, (g, w, h) => {
      g.translate(w / 2, h / 2); g.rotate(-0.16);
      g.strokeStyle = "rgba(138,58,26,.9)"; g.lineWidth = 10; g.strokeRect(-200, -120, 400, 240);
      g.lineWidth = 3; g.strokeRect(-184, -104, 368, 208);
      g.fillStyle = "rgba(138,58,26,.9)"; g.textAlign = "center";
      g.font = `400 ${city.name.length > 9 ? 70 : 92}px Newsreader`; g.fillText(city.name, 0, 18);
      g.font = "700 24px Manrope"; g.fillText(`${city.state} · ${cityMonth(city).toUpperCase()}`, 0, 72);
    });
    const s = decal(stamp, 1.5, 1.5);
    s.position.set(W / 2 + 0.002, H * 0.5, 0.1); s.rotation.y = Math.PI / 2;
    box.add(s);
  });

  return { box, lid, printed };
}
