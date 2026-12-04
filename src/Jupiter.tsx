// A burning Jupiter: the cloud bands are painted once onto a seamless canvas texture that scrolls behind
// a round mask (the planet turning), with limb shading, a flaming corona and glowing keys in orbit.
import { useEffect, useState } from "react";

const BANDS: [number, string][] = [
  [0, "#3b1a10"], [0.06, "#8a4a2a"], [0.12, "#e9cfa8"], [0.2, "#c98a55"], [0.27, "#f2dcb8"], [0.34, "#9c5230"],
  [0.4, "#e6b27a"], [0.47, "#f6e3c4"], [0.53, "#d58a4c"], [0.6, "#b05a2f"], [0.66, "#f1d6ad"], [0.73, "#c47740"],
  [0.8, "#e9c493"], [0.87, "#8d4526"], [0.94, "#5a2614"], [1, "#2a0f08"],
];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function bandColor(t: number) {
  t = Math.min(1, Math.max(0, t));
  for (let i = 1; i < BANDS.length; i++) {
    if (t <= BANDS[i][0]) {
      const [a, ca] = BANDS[i - 1], [b, cb] = BANDS[i], k = (t - a) / (b - a), A = hex(ca), B = hex(cb);
      return A.map((v, j) => v + (B[j] - v) * k);
    }
  }
  return hex(BANDS[BANDS.length - 1][1]);
}

let cached: string | null = null;
/** Seamless (left-right) band texture with turbulence and the Great Red Spot, burning orange. */
function texture() {
  if (cached) return cached;
  const W = 1024, H = 512, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!, img = g.createImageData(W, H), d = img.data;
  const TAU = Math.PI * 2;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const u = x / W;
      const wob = 7 * Math.sin(TAU * 3 * u + y * 0.09) + 4 * Math.sin(TAU * 7 * u + y * 0.21) + 2.2 * Math.sin(TAU * 17 * u + y * 0.5);
      const [r, gg, b] = bandColor((y + wob) / H);
      const grain = (Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 * 10;
      const i = (y * W + x) * 4;
      d[i] = Math.min(255, r * 1.04 + grain + 12); d[i + 1] = Math.min(255, gg * 0.9 + grain); d[i + 2] = Math.min(255, b * 0.78 + grain); d[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // the Great Red Spot, glowing like an eye
  for (const dx of [0, -W]) {
    const cx = 720 + dx, cy = 318;
    const spot = g.createRadialGradient(cx, cy, 2, cx, cy, 70);
    spot.addColorStop(0, "rgba(255,226,150,1)"); spot.addColorStop(0.25, "rgba(255,120,40,0.95)");
    spot.addColorStop(0.6, "rgba(196,34,18,0.85)"); spot.addColorStop(1, "rgba(120,20,10,0)");
    g.save(); g.translate(cx, cy); g.scale(1.7, 1); g.translate(-cx, -cy);
    g.fillStyle = spot; g.beginPath(); g.arc(cx, cy, 70, 0, TAU); g.fill(); g.restore();
  }
  cached = c.toDataURL("image/jpeg", 0.86);
  return cached;
}

const Key = () => (
  <svg viewBox="0 0 64 24" width="44" height="17" aria-hidden="true">
    <circle cx="11" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="4" />
    <path d="M20 10h40v4h-6v6h-5v-6h-5v4h-5v-4H20z" fill="currentColor" />
  </svg>
);

export function Jupiter({ className = "" }: { className?: string }) {
  const [tex, setTex] = useState<string | null>(null);
  useEffect(() => { setTex(texture()); }, []);
  return (
    <div className={`jupiter-wrap ${className}`} aria-hidden="true">
      <div className="orbits">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className={`orbit o${i}`}><span className="key"><Key /></span></div>
        ))}
      </div>
      <div className="corona c1" />
      <div className="corona c2" />
      <div className="planet" style={tex ? { backgroundImage: `url(${tex})` } : undefined}>
        <div className="shade" />
      </div>
    </div>
  );
}
