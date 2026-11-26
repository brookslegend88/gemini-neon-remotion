import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, OUTLINE, panelStyle } from "../tokens";

const Slider: React.FC<{
  label: string;
  value: number; // 0..1 fill
  labelText: string;
  color: string;
  highlight?: boolean;
}> = ({ label, value, labelText, color, highlight }) => (
  <div style={{ marginTop: 20 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
      <span style={{ fontSize: 19, fontWeight: 800, color: C.ink }}>{label}</span>
      <span
        style={{
          fontSize: 17,
          fontWeight: 800,
          color: C.ink,
          background: highlight ? "#D8F3E6" : "transparent",
          borderRadius: 6,
          padding: "2px 8px",
        }}
      >
        {labelText}
      </span>
    </div>
    <div style={{ marginTop: 8, position: "relative", height: 14 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 7, background: "#E7E0D2", border: `2px solid ${C.ink}` }} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${value * 100}%`, borderRadius: 7, background: color, border: `2px solid ${C.ink}`, boxSizing: "border-box" }} />
      <div
        style={{
          position: "absolute",
          left: `calc(${value * 100}% - 11px)`,
          top: -5,
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: "#fff",
          border: `2.5px solid ${C.ink}`,
          boxSizing: "border-box",
        }}
      />
    </div>
  </div>
);

export const TuningPanel: React.FC = () => {
  const frame = useCurrentFrame();
  // sliders animate during the tuning segment (211-324)
  const t = interpolate(frame, [211, 324], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = t * t * (3 - 2 * t);
  const depth = interpolate(ease, [0, 1], [0.55, 0.96]);
  const accuracy = interpolate(ease, [0, 1], [0.68, 0.99]);
  const token = interpolate(ease, [0, 1], [0.9, 0.25]);
  const neon = interpolate(ease, [0, 1], [0.32, 1]);
  return (
    <div style={{ ...panelStyle, position: "absolute", left: 798, top: 92, width: 252, height: 528, padding: "16px 18px", fontFamily: FONT }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>调参 <span style={{ color: C.yellow2 }}>✦</span></span>
        <span style={{ fontSize: 14, color: "#8A8175", fontWeight: 700 }}>Neon 引擎</span>
      </div>
      <Slider label="推理深度" value={depth} labelText={ease > 0.5 ? "XHigh" : "Mid"} color={C.purple} highlight={ease > 0.5} />
      <Slider label="代码准确" value={accuracy} labelText={`${Math.round(interpolate(ease, [0, 1], [68, 99]))}%`} color={C.teal} />
      <Slider label="Token 消耗" value={token} labelText={ease > 0.5 ? "-60%" : "基准"} color="#7ED3C6" highlight={ease > 0.5} />
      <Slider label="霓虹亮度" value={neon} labelText={`${Math.round(interpolate(ease, [0, 1], [32, 100]))}%`} color="#35C4E8" />
      <div style={{ marginTop: 26, border: `2.5px solid ${C.ink}`, borderRadius: 14, padding: "14px 14px 12px", background: "#fff" }}>
        <div style={{ fontSize: 19, fontWeight: 800, color: C.ink }}>
          <span style={{ color: C.purple }}>✦</span> Gemini 4 · Neon
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#5A5248", marginTop: 4 }}>深度推理 × 极速效率</div>
        <div style={{ marginTop: 10, height: 10, borderRadius: 5, background: "linear-gradient(90deg, #7ED3C6, #8B7CF6, #5B4BDB)" }} />
      </div>
    </div>
  );
};
