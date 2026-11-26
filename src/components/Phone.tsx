import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, OUTLINE, rnd } from "../tokens";
import { Robot } from "./Robot";

const screenWrap: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  borderRadius: 34,
  overflow: "hidden",
};

/* ---------- Screen 1: code editor ---------- */
const CodeScreen: React.FC = () => {
  const bars = [
    { w: "52%", c: "#6EC6F5" }, { w: "78%", c: "#B79CFF" }, { w: "62%", c: "#FFD166" },
    { w: "90%", c: "#FF7A7A" }, { w: "82%", c: "#5ED6A5" }, { w: "70%", c: "#5ED6A5" },
    { w: "58%", c: "#6EC6F5" }, { w: "74%", c: "#7FE3D0" }, { w: "46%", c: "#B79CFF" },
  ];
  return (
    <div style={{ ...screenWrap, background: "#232B52", padding: "18px 16px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {["#FF6B5E", "#FFC93C", "#5EC97A"].map((c) => (
          <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c }} />
        ))}
        <span style={{ color: "#CFE6FF", fontSize: 15, fontWeight: 700, marginLeft: 8 }}>agent_refactor.ts</span>
        <span style={{ marginLeft: "auto", color: C.yellow, fontSize: 16 }}>✦</span>
      </div>
      <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 13 }}>
        {bars.map((b, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "#7C8DB5", fontSize: 13, width: 12 }}>{i % 4 === 3 ? "−" : i % 3 === 1 ? "+" : ""}</span>
            <div style={{ width: b.w, height: 12, borderRadius: 6, background: b.c }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 22, right: 22, bottom: 26, background: "#D8F3E6", border: `2.5px solid ${C.ink}`, borderRadius: 14, padding: "12px 10px", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#3E9A93", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, fontWeight: 800, flexShrink: 0 }}>✓</div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, color: C.ink }}>42 Tests Passed</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#5A5248" }}>一次重构 · 零报错</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 16, bottom: 150, color: "#7FE3D0", fontSize: 14 }}>✦</div>
    </div>
  );
};

/* ---------- Screen 2: deep thinking ---------- */
const ThinkScreen: React.FC<{ frame: number }> = ({ frame }) => {
  const nodes = [
    { x: 50, y: 22 }, { x: 24, y: 40 }, { x: 76, y: 40 }, { x: 38, y: 62 }, { x: 64, y: 62 }, { x: 50, y: 84 },
  ];
  const pulse = 0.6 + 0.4 * Math.sin(frame / 6);
  return (
    <div style={{ ...screenWrap, background: "radial-gradient(circle at 50% 45%, #3A3450 0%, #1B1B2E 70%, #14141F 100%)" }}>
      {/* corner brackets */}
      {[
        { left: 26, top: 46, borderRight: "none", borderBottom: "none" },
        { right: 26, top: 46, borderLeft: "none", borderBottom: "none" },
        { left: 26, bottom: 96, borderRight: "none", borderTop: "none" },
        { right: 26, bottom: 96, borderLeft: "none", borderTop: "none" },
      ].map((p, i) => (
        <div key={i} style={{ position: "absolute", width: 34, height: 34, border: "4px solid rgba(255,255,255,0.85)", ...p } as React.CSSProperties} />
      ))}
      {/* network lines */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 300 440">
        {[[0, 1], [0, 2], [0, 3], [0, 4], [1, 3], [2, 4], [3, 5], [4, 5], [1, 5], [2, 5]].map(([a, b], i) => (
          <line key={i} x1={nodes[a].x * 3} y1={nodes[a].y * 4.4} x2={nodes[b].x * 3} y2={nodes[b].y * 4.4} stroke="rgba(160,170,255,0.35)" strokeWidth={1.5} strokeDasharray="4 4" />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <div key={i} style={{ position: "absolute", left: `${n.x}%`, top: `${n.y}%`, width: 12, height: 12, borderRadius: "50%", background: "#CFE6FF", transform: "translate(-50%,-50%)", boxShadow: "0 0 10px #8B7CF6", opacity: i === 0 ? 1 : 0.8 }} />
      ))}
      <div style={{ position: "absolute", left: "50%", top: "44%", transform: "translate(-50%,-50%)", color: "#CFE6FF", fontSize: 64, textShadow: `0 0 ${26 * pulse}px #8B7CF6`, opacity: pulse }}>✦</div>
      <div style={{ position: "absolute", left: "50%", top: "58%", transform: "translateX(-50%)", color: "#fff", fontSize: 26, fontWeight: 800, whiteSpace: "nowrap", textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>
        冗长思考中..
      </div>
      <div style={{ position: "absolute", left: "50%", bottom: 44, transform: "translateX(-50%)", width: 190, height: 34, borderRadius: 17, background: "rgba(255,255,255,0.55)", filter: "blur(1px)" }} />
    </div>
  );
};

/* ---------- Screen 3: 1M docs ---------- */
const DocScreen: React.FC<{ frame: number }> = ({ frame }) => {
  const scanY = interpolate(frame % 90, [0, 90], [60, 380]);
  const docs = [
    { label: "API", rot: -10, top: 92, left: 44, bg: "#fff" },
    { label: "PDF", rot: 6, top: 128, left: 96, bg: "#EAF6FF" },
    { label: "REPO", rot: -5, top: 168, left: 58, bg: "#F3E9FF" },
    { label: "1M", rot: 4, top: 208, left: 92, bg: "#FFF8E1" },
  ];
  return (
    <div style={{ ...screenWrap, background: "linear-gradient(180deg, #C9EFE0 0%, #D8F3E6 55%, #C2E8D2 100%)" }}>
      <div style={{ position: "absolute", left: "50%", top: 26, transform: "translateX(-50%)", background: C.ink, color: "#7FE3D0", borderRadius: 20, padding: "9px 18px", fontSize: 19, fontWeight: 800, whiteSpace: "nowrap" }}>
        1,000,000 Tokens
      </div>
      {docs.map((d) => (
        <div key={d.label} style={{ position: "absolute", top: d.top, left: d.left, width: 150, height: 92, background: d.bg, border: `2.5px solid ${C.ink}`, borderRadius: 10, transform: `rotate(${d.rot}deg)`, padding: "10px 12px", boxSizing: "border-box" }}>
          <div style={{ position: "absolute", right: 8, top: 8, background: "#7FE3D0", border: `2px solid ${C.ink}`, borderRadius: 6, fontSize: 13, fontWeight: 800, padding: "2px 7px" }}>{d.label}</div>
          <div style={{ width: "70%", height: 6, background: "#C9D2DE", borderRadius: 3, marginTop: 8 }} />
          <div style={{ width: "55%", height: 6, background: "#DDE4EC", borderRadius: 3, marginTop: 8 }} />
          <div style={{ width: "62%", height: 6, background: "#DDE4EC", borderRadius: 3, marginTop: 8 }} />
        </div>
      ))}
      {/* scan line */}
      <div style={{ position: "absolute", left: 18, right: 18, top: scanY, height: 5, background: "#35C4E8", borderRadius: 3, boxShadow: "0 0 14px #35C4E8", opacity: 0.9 }} />
      <div style={{ position: "absolute", right: 30, top: 78, color: C.pink, fontSize: 26 }}>♥</div>
      <div style={{ position: "absolute", left: 26, bottom: 96, color: C.yellow2, fontSize: 20, textShadow: "0 0 6px rgba(0,0,0,0.2)" }}>✦</div>
      <div style={{ position: "absolute", right: 34, bottom: 150, color: "#fff", fontSize: 16 }}>✦</div>
    </div>
  );
};

/* ---------- Screen 4: disco ---------- */
export const DiscoFloor: React.FC<{ frame: number }> = ({ frame }) => {
  const colors = ["#FFD166", "#8B7CF6", "#4FB3AB", "#FF8FB1", "#5BB8F5"];
  const cells = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      const idx = (r * 7 + c + Math.floor(frame / 15)) % colors.length;
      cells.push(<div key={`${r}-${c}`} style={{ background: colors[idx], opacity: r === 0 ? 0.55 : 0.95 }} />);
    }
  }
  return (
    <div style={{ position: "absolute", left: -30, right: -30, bottom: -8, height: 150, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gridTemplateRows: "repeat(4, 1fr)", transform: "perspective(300px) rotateX(42deg)", transformOrigin: "bottom center", border: `2px solid ${C.ink}` }}>
      {cells}
    </div>
  );
};

const DiscoScreen: React.FC<{ frame: number; sticker?: boolean }> = ({ frame, sticker = true }) => {
  const bob = Math.sin(frame / 5) * 6;
  const glow = 0.7 + 0.3 * Math.sin(frame / 4);
  return (
    <div style={{ ...screenWrap, background: "linear-gradient(180deg, #4A3FBF 0%, #5B4BDB 45%, #2A1B6B 100%)" }}>
      {/* light beams */}
      <div style={{ position: "absolute", left: "50%", top: 30, width: 130, height: 260, background: "linear-gradient(180deg, rgba(160,200,255,0.5), rgba(160,200,255,0))", clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", left: "50%", top: 30, width: 90, height: 260, background: "linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0))", clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)", transform: "translateX(-50%) rotate(18deg)", transformOrigin: "top center" }} />
      <div style={{ position: "absolute", left: "50%", top: 26, transform: "translateX(-50%)", color: "#CFE6FF", fontSize: 58, textShadow: `0 0 ${30 * glow}px #B79CFF` }}>✦</div>
      <div style={{ position: "absolute", left: "50%", top: 150, transform: `translateX(-50%) translateY(${bob}px)` }}>
        <Robot size={86} armUp sunglasses={frame >= 280} bob={0} />
      </div>
      <DiscoFloor frame={frame} />
      {sticker && (
        <div style={{ position: "absolute", left: "50%", bottom: 96, transform: "translateX(-50%) rotate(-2deg)", color: C.yellow, fontSize: 27, fontWeight: 800, whiteSpace: "nowrap", textShadow: "2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000" }}>
          XHigh 强推理!
        </div>
      )}
      <div style={{ position: "absolute", left: 24, top: 190, color: C.yellow, fontSize: 16 }}>✦</div>
      <div style={{ position: "absolute", right: 28, top: 150, color: "#fff", fontSize: 13 }}>✦</div>
    </div>
  );
};

/* ---------- Screen 5: social post ---------- */
const SocialScreen: React.FC<{ frame: number }> = ({ frame }) => {
  const bob = Math.sin(frame / 5) * 6;
  const nodes = [
    { x: 50, y: 34 }, { x: 26, y: 52 }, { x: 74, y: 52 }, { x: 38, y: 70 }, { x: 64, y: 70 }, { x: 50, y: 88 },
  ];
  return (
    <div style={{ ...screenWrap, background: "radial-gradient(circle at 50% 40%, #3A2A8F 0%, #241A5E 60%, #1B1445 100%)" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 300 440">
        {[[0, 1], [0, 2], [0, 3], [0, 4], [1, 3], [2, 4], [3, 5], [4, 5]].map(([a, b], i) => (
          <line key={i} x1={nodes[a].x * 3} y1={nodes[a].y * 4.4} x2={nodes[b].x * 3} y2={nodes[b].y * 4.4} stroke="rgba(160,170,255,0.3)" strokeWidth={1.5} strokeDasharray="4 4" />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <div key={i} style={{ position: "absolute", left: `${n.x}%`, top: `${n.y}%`, width: 11, height: 11, borderRadius: "50%", background: i % 2 ? C.yellow : "#7FE3D0", transform: "translate(-50%,-50%)" }} />
      ))}
      <div style={{ position: "absolute", left: "50%", top: "30%", transform: "translate(-50%,-50%)", color: "#CFE6FF", fontSize: 72, textShadow: "0 0 30px #8B7CF6" }}>✦</div>
      {/* right rail */}
      <div style={{ position: "absolute", right: 16, top: 96, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, color: "#fff", fontFamily: FONT }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: C.robot, border: `2.5px solid #fff`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>✦</div>
        <div style={{ textAlign: "center" }}>
          <div style={{ color: C.pink, fontSize: 26, lineHeight: 1 }}>♥</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>10.2w</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 22, lineHeight: 1 }}>💬</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>2333</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 22, lineHeight: 1 }}>↗</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>分享</div>
        </div>
      </div>
      {/* dancing robot + floor */}
      <div style={{ position: "absolute", left: "50%", top: 218, transform: `translateX(-50%) translateY(${bob}px)` }}>
        <Robot size={80} armUp sunglasses bob={0} />
      </div>
      <DiscoFloor frame={frame} />
      <div style={{ position: "absolute", left: "50%", top: 168, transform: "translateX(-50%) rotate(-3deg)", color: C.yellow, fontSize: 30, fontWeight: 800, whiteSpace: "nowrap", textShadow: "2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000" }}>
        拿捏了!
      </div>
      <div style={{ position: "absolute", left: 18, bottom: 66, color: "#fff", fontFamily: FONT }}>
        <div style={{ fontSize: 19, fontWeight: 800 }}>@Gemini · 4 Neon</div>
        <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4, opacity: 0.9 }}>#AI编程 #强推理 #极速出片</div>
      </div>
    </div>
  );
};

/* ---------- Phone frame ---------- */
export const Phone: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = (a: number, b: number) => interpolate(frame, [a - 6, a, b - 6, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const screen =
    frame < 79 ? 0 : frame < 145 ? 1 : frame < 211 ? 2 : frame < 361 ? 3 : 4;
  const opacities = [0, 1, 2, 3, 4].map((i) => {
    if (i === screen) return 1;
    // fade at boundaries
    const bounds = [79, 145, 211, 361];
    const near = bounds.some((b) => Math.abs(frame - b) < 8 && (i === screen - 1 || i === screen + 1));
    return near ? 0.5 : 0;
  });
  void fade;
  return (
    <div style={{ position: "absolute", left: 396, top: 92, width: 342, height: 512 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#141414",
          border: `4px solid ${C.ink}`,
          borderRadius: 44,
          boxShadow: "0 10px 0 rgba(0,0,0,0.18)",
          boxSizing: "border-box",
        }}
      />
      {/* notch */}
      <div style={{ position: "absolute", left: "50%", top: 12, transform: "translateX(-50%)", width: 104, height: 20, borderRadius: 10, background: "#000", zIndex: 5 }} />
      <div style={{ position: "absolute", left: 14, top: 14, right: 14, bottom: 14, borderRadius: 34, overflow: "hidden", background: C.navy }}>
        <div style={{ ...screenWrap, opacity: opacities[0] }}><CodeScreen /></div>
        <div style={{ ...screenWrap, opacity: opacities[1] }}><ThinkScreen frame={frame} /></div>
        <div style={{ ...screenWrap, opacity: opacities[2] }}><DocScreen frame={frame} /></div>
        <div style={{ ...screenWrap, opacity: opacities[3] }}><DiscoScreen frame={frame} /></div>
        <div style={{ ...screenWrap, opacity: opacities[4] }}><SocialScreen frame={frame} /></div>
      </div>
      {/* playback controls */}
      <div style={{ position: "absolute", left: "50%", bottom: -46, transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 16, color: "#8A8175", fontSize: 24, fontFamily: FONT }}>
        <span>|◀</span>
        <span style={{ width: 40, height: 40, borderRadius: "50%", border: `2.5px solid #8A8175`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: C.ink }}>
          {frame % 60 < 30 ? "⏸" : "▶"}
        </span>
        <span>▶|</span>
      </div>
    </div>
  );
};
