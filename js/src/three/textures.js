// Canvas-drawn textures for the 3D box and items: kraft card, baker's twine, printed labels.
import { CanvasTexture, SRGBColorSpace } from "three";

export const C = { forest: "#1E2A23", paper: "#FAF7F2", sand: "#EFE9DF", rust: "#B4471F", rustText: "#8A3A1A", tan: "#D9B89C", kraft: "#B4844F", kraftIn: "#8F6A42" };

export function canvasTex(w, h, draw) {
  const cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  draw(cv.getContext("2d"), w, h);
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Kraft cardboard: warm base, soft blotches, fine fibers.
export function kraft(g, w, h, base = C.kraft) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) {
    g.fillStyle = `rgba(${Math.random() < 0.5 ? "90,60,30" : "255,235,200"},${Math.random() * 0.05})`;
    g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 20 + Math.random() * 80, 0, 7); g.fill();
  }
  for (let i = 0; i < 2600; i++) {
    g.strokeStyle = `rgba(70,45,20,${Math.random() * 0.18})`;
    g.lineWidth = Math.random() * 1.2;
    const x = Math.random() * w, y = Math.random() * h, a = Math.random() * Math.PI;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6); g.stroke();
  }
}

// Red-and-white baker's twine, drawn as a twisted stripe inside a rectangle.
export function twine(g, x, y, w, h, vertical) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = "#F4EEE4"; g.fillRect(x, y, w, h);
  g.fillStyle = "#A63A25";
  const len = vertical ? h : w, th = vertical ? w : h;
  for (let s = -th; s < len + th; s += th * 1.1) {
    g.beginPath();
    if (vertical) { g.moveTo(x, y + s); g.lineTo(x + w, y + s - th * 0.9); g.lineTo(x + w, y + s - th * 0.4); g.lineTo(x, y + s + th * 0.5); }
    else { g.moveTo(x + s, y); g.lineTo(x + s + th * 0.9, y + h); g.lineTo(x + s + th * 0.4, y + h); g.lineTo(x + s - th * 0.5, y); }
    g.fill();
  }
  g.restore();
}

// A printed label: background color, then lines of [text, font, color, y]. Long lines shrink to fit.
export const label = (w, h, bg, lines) =>
  canvasTex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.textAlign = "center";
    lines.forEach(([text, font, color, y]) => {
      g.font = font; g.fillStyle = color;
      const width = g.measureText(text).width, max = w * 0.9;
      if (width > max) { g.save(); g.translate(w / 2, y); g.scale(max / width, 1); g.fillText(text, 0, 0); g.restore(); }
      else g.fillText(text, w / 2, y);
    });
  });

// Canvas text needs the web fonts loaded first.
export const fontsReady = () =>
  Promise.all([document.fonts.load("400 120px Newsreader"), document.fonts.load("700 40px Manrope")]).catch(() => {});
