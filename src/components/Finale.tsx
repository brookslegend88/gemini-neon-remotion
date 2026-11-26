import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, OUTLINE, rnd } from "../tokens";
import { Robot } from "./Robot";

const CONFETTI_COLORS = [C.teal, C.yellow, C.pink, C.purple, "#35C4E8", "#5BB8F5"];

export const Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const f = frame - 361; // 0..59
  const noteIn = interpolate(f, [2, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const noteY = interpolate(f, [2, 14], [24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // typewriter: "14 秒极速搞定，" (9 chars) types in over frames 8..30
  const typed = "14 秒极速搞定，";
  const nChars = Math.floor(interpolate(f, [8, 30], [0, typed.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const titleIn = interpolate(f, [28, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const signIn = interpolate(f, [40, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const pills = [
    { text: "✦ XHigh 深度推理", bg: C.lavender },
    { text: "</> Agentic 代码重构", bg: C.mint },
    { text: "⚡ 1M 上下文 · 省 60% Token", bg: "#FFF3D6" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", fontFamily: FONT }}>
      {/* confetti */}
      {Array.from({ length: 48 }, (_, i) => {
        const x = rnd(i * 7 + 1) * 1080;
        const delay = rnd(i * 13 + 5) * 20;
        const fall = interpolate(f - delay, [0, 70], [-40, 1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const sway = Math.sin((f + i * 9) / 8) * 24;
        const rot = rnd(i * 3 + 2) * 360 + f * 3;
        const size = 7 + rnd(i * 11 + 4) * 9;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + sway,
              top: fall,
              width: size,
              height: size * (rnd(i + 21) > 0.5 ? 0.5 : 1),
              background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              borderRadius: rnd(i + 31) > 0.6 ? "50%" : 2,
              transform: `rotate(${rot}deg)`,
              opacity: 0.95,
            }}
          />
        );
      })}

      {/* sticky note */}
      <div
        style={{
          position: "absolute",
          left: 46,
          top: 168 + noteY,
          width: 440,
          height: 470,
          background: "#fff",
          border: OUTLINE,
          borderRadius: 14,
          transform: `rotate(-2deg) scale(${0.96 + 0.04 * noteIn})`,
          opacity: noteIn,
          padding: "34px 30px",
          boxSizing: "border-box",
        }}
      >
        {/* tape */}
        <div style={{ position: "absolute", left: "50%", top: -16, transform: "translateX(-50%) rotate(-1deg)", width: 130, height: 30, background: "rgba(255, 209, 102, 0.85)", border: "1.5px solid rgba(0,0,0,0.15)" }} />
        {/* ruled lines */}
        {[86, 150, 214, 278, 342, 406].map((y) => (
          <div key={y} style={{ position: "absolute", left: 26, right: 26, top: y, height: 2, background: "#E9E2D4" }} />
        ))}
        <div style={{ fontSize: 30, fontWeight: 700, color: C.ink, minHeight: 40 }}>{typed.slice(0, nChars)}</div>
        <div style={{ marginTop: 26, opacity: titleIn }}>
          <div style={{ fontSize: 62, fontWeight: 800, fontStyle: "italic", color: C.ink, lineHeight: 1.05 }}>Gemini 4</div>
          <div style={{ fontSize: 62, fontWeight: 800, fontStyle: "italic", color: "#2E6BFF", lineHeight: 1.05 }}>Neon</div>
          <div style={{ marginTop: 6, height: 5, background: "#FF5A5A", borderRadius: 3, width: "86%" }} />
          <div style={{ marginTop: 5, height: 4, background: "#35C4E8", borderRadius: 3, width: "78%" }} />
        </div>
        <div style={{ marginTop: 44, fontSize: 26, fontWeight: 700, color: "#5A5248", opacity: signIn }}>
          — 小霓 收工 <span style={{ color: C.yellow2 }}>✦</span>
        </div>
      </div>

      {/* feature pills */}
      {pills.map((p, i) => {
        const t = interpolate(f, [34 + i * 6, 44 + i * 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div
            key={p.text}
            style={{
              position: "absolute",
              left: 46,
              top: 676 + i * 62,
              width: 440,
              background: p.bg,
              border: OUTLINE,
              borderRadius: 12,
              padding: "12px 18px",
              fontSize: 21,
              fontWeight: 800,
              color: C.ink,
              boxSizing: "border-box",
              transform: `translateX(${(1 - t) * -60}px)`,
              opacity: t,
            }}
          >
            {p.text}
          </div>
        );
      })}

      {/* mascot with wand, bottom right */}
      <div
        style={{
          position: "absolute",
          left: 690,
          top: 880,
          opacity: interpolate(f, [30, 44], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Robot size={92} sunglasses wand bob={Math.sin(frame / 5) * 4} />
      </div>
    </div>
  );
};
