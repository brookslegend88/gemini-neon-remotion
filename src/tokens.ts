export const C = {
  cream: "#F6F1E7",
  panel: "#FBF8F1",
  ink: "#2B2620",
  teal: "#4FB3AB",
  tealDark: "#3E9A93",
  purple: "#8B7CF6",
  disco: "#5B4BDB",
  yellow: "#FFD166",
  yellow2: "#FFC93C",
  pink: "#FF8FB1",
  robot: "#5BB8F5",
  robotDark: "#3D7EC4",
  navy: "#1B2340",
  navy2: "#232B52",
  mint: "#CDEFE0",
  lavender: "#E4DEFF",
  red: "#FF5A5A",
};

export const FONT =
  '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Heiti SC", sans-serif';

export const OUTLINE = `3px solid ${C.ink}`;

export const panelStyle: React.CSSProperties = {
  background: C.panel,
  border: OUTLINE,
  borderRadius: 20,
  boxSizing: "border-box",
};

/** Deterministic pseudo-random in [0,1) from an integer seed. */
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Format the in-video clock as 00:00:SS:FF (30fps). */
export const timecode = (frame: number) => {
  const s = Math.floor(frame / 30);
  const ff = frame % 30;
  return `00:00:${String(s).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;
};
