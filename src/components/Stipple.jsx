import { useEffect, useRef } from "react";

// Turns a green-screen (or transparent) portrait into an ink stipple, drawn once on a canvas.
// Dot density follows the photo's light and shadow, with local contrast boosted so the eyes,
// brows and smile read clearly. The bottom dissolves into scattered dots.
const SRC = "/me/prashant.png"; // 800 × 1000
const RATIO = 800 / 1000;

function keyAlpha(r, g, b, a) {
  const key = (g - Math.max(r, b)) / 255;
  const t = Math.min(1, Math.max(0, (key - 0.06) / 0.12));
  return (1 - t * t * (3 - 2 * t)) * (a / 255);
}

export default function Stipple({ width }) {
  const ref = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.src = SRC;
    let cancelled = false;
    img.onload = () => {
      if (cancelled) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.round(width * dpr);
      const H = Math.round(W / RATIO);

      const grab = (w, h) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const x = c.getContext("2d", { willReadFrequently: true });
        x.imageSmoothingQuality = "high";
        x.drawImage(img, 0, 0, w, h);
        return x;
      };
      const d = grab(W, H).getImageData(0, 0, W, H).data;

      // Blurred copy (draw small, scale up) for local contrast.
      const bw = Math.max(8, Math.round(W / 14));
      const bh = Math.max(8, Math.round(H / 14));
      const small = grab(bw, bh).canvas;
      const bc = document.createElement("canvas");
      bc.width = W;
      bc.height = H;
      const bx = bc.getContext("2d", { willReadFrequently: true });
      bx.imageSmoothingQuality = "high";
      bx.drawImage(small, 0, 0, W, H);
      const bd = bx.getImageData(0, 0, W, H).data;

      const N = W * H;
      const lum = new Float32Array(N);
      const alpha = new Float32Array(N);
      const hist = [];
      for (let p = 0, i = 0; p < N; p++, i += 4) {
        const a = keyAlpha(d[i], d[i + 1], d[i + 2], d[i + 3]);
        alpha[p] = a;
        const l = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
        const lb = (0.299 * bd[i] + 0.587 * bd[i + 1] + 0.114 * bd[i + 2]) / 255;
        lum[p] = l + (l - lb) * 1.6; // local contrast boost
        if (a > 0.9 && p % 7 === 0) hist.push(lum[p]);
      }
      hist.sort((a, b) => a - b);
      const lo = hist[Math.floor(hist.length * 0.04)] ?? 0;
      const hi = hist[Math.floor(hist.length * 0.985)] ?? 1;

      const ctx = ref.current.getContext("2d");
      ref.current.width = W;
      ref.current.height = H;
      const out = ctx.createImageData(W, H);
      const o = out.data;
      let seed = 11;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      for (let y = 0; y < H; y++) {
        const fy = y / H;
        const fade = fy < 0.72 ? 1 : Math.max(0, 1 - (fy - 0.72) / 0.26); // dissolve the shoulders
        for (let x = 0; x < W; x++) {
          const p = y * W + x;
          const a = alpha[p];
          if (a < 0.15) continue;
          const c = Math.min(1, Math.max(0, (lum[p] - lo) / (hi - lo)));
          let prob = Math.pow(1 - c, 1.55) * 0.97 + 0.012;
          prob *= Math.pow(fade, 1.4 + rnd() * 1.2) * Math.min(1, a * 1.15);
          if (rnd() > prob) continue;
          const i = p * 4;
          o[i] = 17;
          o[i + 1] = 17;
          o[i + 2] = 19;
          o[i + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
    };
    return () => {
      cancelled = true;
    };
  }, [width]);

  return <canvas ref={ref} className="stipple" style={{ width, aspectRatio: `${RATIO}` }} role="img" aria-label="Portrait of Prashant Singh" />;
}
