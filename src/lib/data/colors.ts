import type { LabId, Model } from "./types";

export const LAB_COLORS: Record<LabId, string> = {
  anthropic: "#D4A27F",
  openai: "#10A37F",
  xai: "#E8EAED",
  google: "#4285F4",
  moonshot: "#007CFF",
  deepseek: "#4D6BFE",
  zhipu: "#3D7EFF",
  alibaba: "#FF6A00",
  meta: "#0081FB",
  mistral: "#FA500F",
  reflection: "#CDE048",
  stepfun: "#00E5D8",
  xiaomi: "#FF4FA3",
  minimax: "#EB3568",
  inclusionai: "#8B5CF6",
  nanbeige: "#0E7490",
  thinkingmachines: "#EA580C",
  tencent: "#0052D9",
  baidu: "#4E6EF2",
  amazon: "#FF9900",
  sii: "#0351BC",
  subquadratic: "#0F766E",
  xingchen: "#0EA5E9",
  other: "#8EA0B0",
};

export function labColor(lab: LabId | undefined): string {
  return LAB_COLORS[lab ?? "other"];
}

export function modelColor(model: Pick<Model, "id" | "lab"> | undefined): string {
  if (!model) return LAB_COLORS.other;
  return tint(LAB_COLORS[model.lab] ?? LAB_COLORS.other, hash32(model.id));
}

function hash32(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function tint(hex: string, seed: number): string {
  const { h, s, l } = hexToHsl(hex);
  const hueShift = ((seed % 17) - 8) * 1.4;
  const lightShift = ((Math.floor(seed / 17) % 9) - 4) * 1.6;
  return hslToHex(
    (h + hueShift + 360) % 360,
    Math.min(96, Math.max(28, s)),
    Math.min(78, Math.max(42, l + lightShift)),
  );
}

function hexToHsl(hex: string): { h: number; s: number; l: number } {
  const n = hex.replace("#", "");
  const r = Number.parseInt(n.slice(0, 2), 16) / 255;
  const g = Number.parseInt(n.slice(2, 4), 16) / 255;
  const b = Number.parseInt(n.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: l * 100 };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToHex(h: number, s: number, l: number): string {
  const sl = s / 100;
  const ll = l / 100;
  const c = (1 - Math.abs(2 * ll - 1)) * sl;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ll - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const to = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${to(r)}${to(g)}${to(b)}`;
}
