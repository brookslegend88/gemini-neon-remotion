import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT, OUTLINE, timecode } from "../tokens";
import { Robot } from "./Robot";

export const TopBar: React.FC<{ finale: boolean }> = ({ finale }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: 30,
        top: 26,
        width: 1020,
        height: 52,
        background: C.panel,
        border: OUTLINE,
        borderRadius: 14,
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
        gap: 12,
        boxSizing: "border-box",
        fontFamily: FONT,
      }}
    >
      {/* traffic lights */}
      <div style={{ display: "flex", gap: 7 }}>
        {["#FF6B5E", "#FFC93C", "#5EC97A"].map((c) => (
          <div key={c} style={{ width: 15, height: 15, borderRadius: "50%", background: c, border: `2px solid ${C.ink}` }} />
        ))}
      </div>
      <div style={{ width: 36, height: 40, overflow: "hidden", flexShrink: 0 }}>
        <div style={{ transform: "scale(0.5)", transformOrigin: "top left" }}>
          <Robot size={64} />
        </div>
      </div>
      <div style={{ fontSize: 21, fontWeight: 800, color: C.ink, whiteSpace: "nowrap" }}>
        Gemini_Neon_宣传片_v4.mp4
      </div>
      <div
        style={{
          marginLeft: 14,
          background: C.ink,
          color: "#fff",
          borderRadius: 8,
          padding: "6px 14px",
          fontSize: 19,
          fontWeight: 800,
          letterSpacing: 1,
          fontFamily: "monospace",
        }}
      >
        {timecode(frame)}
      </div>
      <div style={{ fontSize: 17, color: "#8A8175", fontWeight: 700, whiteSpace: "nowrap" }}>· 1M 上下文</div>
      <div
        style={{
          marginLeft: "auto",
          border: `2px solid ${C.ink}`,
          borderRadius: 9,
          padding: "5px 12px",
          fontSize: 16,
          fontWeight: 700,
          color: C.ink,
          background: "#fff",
        }}
      >
        1080×1080
      </div>
      <div
        style={{
          background: finale ? "#8FC9B8" : C.teal,
          color: "#fff",
          border: OUTLINE,
          borderRadius: 10,
          padding: "7px 18px",
          fontSize: 19,
          fontWeight: 800,
          whiteSpace: "nowrap",
        }}
      >
        ⤓ 导出{finale ? " ✓" : ""}
      </div>
    </div>
  );
};
