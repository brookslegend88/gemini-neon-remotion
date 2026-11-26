import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, OUTLINE, panelStyle, rnd } from "../tokens";
import { Robot } from "./Robot";

/* Timeline geometry: track area x 116..1052, ruler at y ~690 */
const TRACK_X = 116;
const TRACK_W = 936;
const CLIP_W = (dur: number) => (dur / 14) * TRACK_W;

const ClipThumb: React.FC<{ kind: number }> = ({ kind }) => {
  if (kind === 0) {
    return (
      <div style={{ width: "100%", height: "100%", background: "#232B52", display: "flex", flexDirection: "column", gap: 4, justifyContent: "center", padding: 8, boxSizing: "border-box" }}>
        {["62% #6EC6F5", "80% #B79CFF", "55% #FFD166", "88% #FF7A7A"].map((s, i) => {
          const [w, c] = s.split(" ");
          return <div key={i} style={{ width: w, height: 5, borderRadius: 3, background: c }} />;
        })}
      </div>
    );
  }
  if (kind === 1) {
    return (
      <div style={{ width: "100%", height: "100%", background: "radial-gradient(circle at 50% 45%, #4A3FBF, #2A2368)", display: "flex", alignItems: "center", justifyContent: "center", color: "#CFE6FF", fontSize: 30, textShadow: "0 0 14px #8B7CF6" }}>✦</div>
    );
  }
  if (kind === 2) {
    return (
      <div style={{ width: "100%", height: "100%", background: "#D8F3E6", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 34, height: 44, background: "#fff", border: `2px solid ${C.ink}`, borderRadius: 5, transform: `rotate(${(i - 1) * 7}deg)`, padding: 4, boxSizing: "border-box" }}>
            <div style={{ width: "80%", height: 4, background: "#B9C4D6", borderRadius: 2 }} />
            <div style={{ width: "60%", height: 4, background: "#D5DEEC", borderRadius: 2, marginTop: 4 }} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #5B4BDB, #2A1B6B)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "50%", top: 6, transform: "translateX(-50%)", color: "#CFE6FF", fontSize: 18 }}>✦</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 26, display: "grid", gridTemplateColumns: "repeat(8, 1fr)" }}>
        {["#FFD166", "#8B7CF6", "#4FB3AB", "#FF8FB1", "#5BB8F5", "#FFD166", "#8B7CF6", "#4FB3AB"].map((c, i) => (
          <div key={i} style={{ background: c }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: "50%", bottom: 20, transform: "translateX(-50%)", width: 22, height: 17, borderRadius: 5, background: C.robot, border: `2px solid ${C.ink}` }} />
    </div>
  );
};

const CLIPS = [
  { name: "代码重构.ts", dur: 2.2, kind: 0, appear: 62 },
  { name: "深度推理.ai", dur: 3.4, kind: 1, appear: 128 },
  { name: "1M上下文.doc", dur: 2.6, kind: 2, appear: 196 },
  { name: "Neon高能.mp4", dur: 3.8, kind: 3, appear: 262 },
];

export const Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const playheadX = TRACK_X + (frame / 420) * TRACK_W;
  const robotBob = Math.abs(Math.sin(frame / 4)) * 4;

  // flying thumbnails: each clip flies from the media panel to its timeline slot
  const flyWindows: Array<{ start: number; end: number; from: [number, number]; to: [number, number]; kind: number }> = [
    { start: 30, end: 62, from: [120, 130], to: [TRACK_X, 742], kind: 0 },
    { start: 88, end: 128, from: [250, 130], to: [TRACK_X + CLIP_W(2.2), 742], kind: 1 },
    { start: 158, end: 196, from: [120, 268], to: [TRACK_X + CLIP_W(2.2) + CLIP_W(3.4), 742], kind: 2 },
    { start: 226, end: 262, from: [250, 268], to: [TRACK_X + CLIP_W(2.2) + CLIP_W(3.4) + CLIP_W(2.6), 742], kind: 3 },
  ];
  const activeFly = flyWindows.find((w) => frame >= w.start && frame <= w.end);

  const pop = spring({ frame: frame - 108, fps, config: { damping: 12, stiffness: 200 } });

  let clipX = TRACK_X;
  return (
    <div style={{ ...panelStyle, position: "absolute", left: 30, top: 640, width: 1020, height: 368, fontFamily: FONT, overflow: "hidden" }}>
      {/* ruler */}
      <div style={{ position: "absolute", left: TRACK_X, right: 28, top: 18, height: 34 }}>
        {Array.from({ length: 15 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: `${(i / 14) * 100}%`, top: 0, fontSize: 14, fontWeight: 700, color: "#8A8175", transform: "translateX(-50%)" }}>
            {`0:${String(i).padStart(2, "0")}`}
          </div>
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 24, height: 2, background: "#C9C0B0" }} />
        {Array.from({ length: 71 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: `${(i / 70) * 100}%`, top: 24, width: 1.5, height: i % 5 === 0 ? 10 : 5, background: "#B9B0A0" }} />
        ))}
      </div>

      {/* left rail */}
      <div style={{ position: "absolute", left: 14, top: 66, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ width: 52, height: 44, borderRadius: 10, border: `2.5px solid ${C.ink}`, background: "#FFF3D6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800 }}>T</div>
        <div style={{ width: 52, height: 96, borderRadius: 10, border: `2.5px solid ${C.ink}`, background: "#D8F3E6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>▶</div>
        <div style={{ width: 52, height: 96, borderRadius: 10, border: `2.5px solid ${C.ink}`, background: "#E4DEFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>♪</div>
      </div>

      {/* video track */}
      <div style={{ position: "absolute", left: TRACK_X, top: 66, width: TRACK_W, height: 96, background: "#EFEAE0", borderRadius: 10, border: `2px solid #D8D0C0` }}>
        {CLIPS.map((c) => {
          const w = CLIP_W(c.dur);
          const x = clipX;
          clipX += w;
          if (frame < c.appear) return null;
          return (
            <div key={c.name} style={{ position: "absolute", left: x - TRACK_X, top: 0, width: w, height: "100%", border: `2.5px solid ${C.ink}`, borderRadius: 8, overflow: "hidden", boxSizing: "border-box", background: "#fff" }}>
              <div style={{ position: "absolute", left: 0, top: 0, zIndex: 2, background: "rgba(255,255,255,0.92)", border: `1.5px solid ${C.ink}`, borderRadius: 6, fontSize: 13, fontWeight: 800, padding: "2px 7px", margin: 4 }}>{c.name}</div>
              <ClipThumb kind={c.kind} />
            </div>
          );
        })}
      </div>

      {/* audio track */}
      {frame >= 150 && (
        <div style={{ position: "absolute", left: TRACK_X, top: 174, width: TRACK_W, height: 96, background: "#E4DEFF", borderRadius: 10, border: `2px solid #C9BDF5`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 8, top: 6, fontSize: 13, fontWeight: 700, color: "#6B5FC7", zIndex: 2 }}>♪ neon_beat_128bpm.wav</div>
          <div style={{ position: "absolute", left: 8, right: 8, top: 30, bottom: 10, display: "flex", alignItems: "center", gap: 2 }}>
            {Array.from({ length: 150 }, (_, i) => {
              const h = 8 + rnd(i * 3 + 7) * 44;
              return <div key={i} style={{ flex: 1, height: h, background: "#8B7CF6", borderRadius: 2, opacity: 0.75 }} />;
            })}
          </div>
        </div>
      )}

      {/* subtitle track */}
      {frame >= 300 && (
        <div style={{ position: "absolute", left: TRACK_X + CLIP_W(2.2) + CLIP_W(3.4) + 10, top: 282, width: 300, height: 40, background: C.yellow, border: `2.5px solid ${C.ink}`, borderRadius: 8, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 16, fontWeight: 800, boxSizing: "border-box" }}>
          T XHigh 强推理!
        </div>
      )}

      {/* beat triangles + 卡点 chip */}
      {frame >= 325 && (
        <>
          <div style={{ position: "absolute", left: TRACK_X, right: 28, top: 330, display: "flex", justifyContent: "space-between" }}>
            {Array.from({ length: 24 }, (_, i) => (
              <div key={i} style={{ width: 0, height: 0, borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderTop: `12px solid ${i % 6 === 0 ? "#35C4E8" : C.yellow2}` }} />
            ))}
          </div>
          <div style={{ position: "absolute", right: 40, top: 282, background: C.yellow, border: `2.5px solid ${C.ink}`, borderRadius: 8, padding: "8px 14px", fontSize: 17, fontWeight: 800 }}>▽ 卡点</div>
        </>
      )}

      {/* bottom bar */}
      <div style={{ position: "absolute", left: 20, bottom: 12, display: "flex", alignItems: "center", gap: 8, color: "#8A8175", fontSize: 18, fontWeight: 700 }}>
        <span>−</span>
        <span style={{ width: 120, height: 6, borderRadius: 3, background: "#D8D0C0", position: "relative" }}>
          <span style={{ position: "absolute", left: "40%", top: -4, width: 14, height: 14, borderRadius: "50%", background: "#fff", border: `2px solid #8A8175` }} />
        </span>
        <span>+</span>
      </div>
      <div style={{ position: "absolute", right: 24, bottom: 12, fontSize: 15, color: "#8A8175", fontWeight: 700 }}>
        片段 4 · 1080×1080 · 总时长 0:14.0s
      </div>

      {/* flying thumbnail + blue line */}
      {activeFly && (
        <>
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} viewBox="0 0 1020 368">
            <line
              x1={playheadX}
              y1={60}
              x2={interpolate(frame, [activeFly.start, activeFly.end], [activeFly.from[0] + 60, activeFly.to[0] + 60]) - 30}
              y2={interpolate(frame, [activeFly.start, activeFly.end], [activeFly.from[1] + 40, activeFly.to[1] + 40]) - 640}
              stroke="#3D7EC4"
              strokeWidth={7}
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: interpolate(frame, [activeFly.start, activeFly.end], [activeFly.from[0], activeFly.to[0]]) - 30,
              top: interpolate(frame, [activeFly.start, activeFly.end], [activeFly.from[1], activeFly.to[1]]) - 640,
              width: 84,
              height: 96,
              border: `3px solid ${C.ink}`,
              borderRadius: 10,
              overflow: "hidden",
              transform: `rotate(${interpolate(frame, [activeFly.start, activeFly.end], [-6, 4])}deg)`,
              zIndex: 5,
              background: "#fff",
            }}
          >
            <ClipThumb kind={activeFly.kind} />
          </div>
        </>
      )}

      {/* 咔嚓! sticker */}
      {frame >= 108 && frame <= 152 && (
        <div
          style={{
            position: "absolute",
            left: playheadX + 10,
            top: 96,
            transform: `scale(${pop}) rotate(-8deg)`,
            background: "#fff",
            border: `2.5px solid ${C.ink}`,
            borderRadius: 12,
            padding: "6px 12px",
            fontSize: 24,
            fontWeight: 800,
            color: C.pink,
            zIndex: 6,
            boxShadow: "3px 3px 0 rgba(0,0,0,0.25)",
          }}
        >
          咔嚓!
        </div>
      )}

      {/* playhead */}
      <div style={{ position: "absolute", left: playheadX - 1, top: 8, bottom: 8, width: 3, background: "#FF5A7A", zIndex: 4 }}>
        <div style={{ position: "absolute", top: 0, left: -8, width: 0, height: 0, borderLeft: "9px solid transparent", borderRight: "9px solid transparent", borderTop: "14px solid #FF5A7A" }} />
      </div>

      {/* robot on the ruler */}
      <div style={{ position: "absolute", left: playheadX - 32, top: 34, zIndex: 5 }}>
        <Robot size={64} sunglasses={frame >= 280} bob={-robotBob} />
      </div>
    </div>
  );
};
