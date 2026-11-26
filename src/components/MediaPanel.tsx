import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT, OUTLINE, panelStyle } from "../tokens";

/* ---------- tiny thumbnail artworks (pure CSS) ---------- */

const CodeThumb: React.FC = () => {
  const bars = [
    { w: "62%", c: "#6EC6F5" }, { w: "80%", c: "#B79CFF" }, { w: "55%", c: "#FFD166" },
    { w: "88%", c: "#FF7A7A" }, { w: "70%", c: "#5ED6A5" }, { w: "48%", c: "#6EC6F5" },
    { w: "76%", c: "#B79CFF" }, { w: "60%", c: "#5ED6A5" },
  ];
  return (
    <div style={{ width: "100%", height: "100%", background: "#232B52", padding: 10, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 6, justifyContent: "center" }}>
      {bars.map((b, i) => (
        <div key={i} style={{ width: b.w, height: 7, borderRadius: 4, background: b.c }} />
      ))}
    </div>
  );
};

const StarThumb: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "radial-gradient(circle at 50% 45%, #4A3FBF 0%, #2A2368 100%)", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", color: "#CFE6FF", fontSize: 46, textShadow: "0 0 18px #8B7CF6" }}>✦</div>
    {[[18, 22], [74, 18], [26, 70], [80, 66], [58, 82]].map(([x, y], i) => (
      <div key={i} style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: 7, height: 7, borderRadius: "50%", background: i % 2 ? C.yellow : "#7FE3D0" }} />
    ))}
  </div>
);

const DocThumb: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "#D8F3E6", position: "relative", overflow: "hidden" }}>
    {[
      { r: -8, t: 14, l: 14, c: "#fff" },
      { r: 5, t: 26, l: 26, c: "#EAF6FF" },
      { r: -4, t: 40, l: 20, c: "#F3E9FF" },
    ].map((d, i) => (
      <div key={i} style={{ position: "absolute", top: d.t, left: d.l, width: 72, height: 46, background: d.c, border: `2px solid ${C.ink}`, borderRadius: 6, transform: `rotate(${d.r}deg)`, padding: 6, boxSizing: "border-box" }}>
        <div style={{ width: "80%", height: 5, background: "#B9C4D6", borderRadius: 3 }} />
        <div style={{ width: "60%", height: 5, background: "#D5DEEC", borderRadius: 3, marginTop: 5 }} />
      </div>
    ))}
  </div>
);

const DiscoThumb: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #5B4BDB 0%, #3A2A8F 70%, #241A5E 100%)", position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: "50%", top: 8, transform: "translateX(-50%)", color: "#CFE6FF", fontSize: 26, textShadow: "0 0 12px #8B7CF6" }}>✦</div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 44, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gridTemplateRows: "repeat(2, 1fr)" }}>
      {["#FFD166", "#8B7CF6", "#4FB3AB", "#FF8FB1", "#5BB8F5", "#FFD166", "#4FB3AB", "#FF8FB1", "#FFD166", "#8B7CF6", "#5BB8F5", "#FFD166"].map((c, i) => (
        <div key={i} style={{ background: c, opacity: 0.9 }} />
      ))}
    </div>
    <div style={{ position: "absolute", left: "50%", top: 44, transform: "translateX(-50%)", width: 34, height: 26, borderRadius: 8, background: C.robot, border: `2px solid ${C.ink}` }} />
  </div>
);

export type Tab = "素材" | "特效" | "字幕";

const CLIPS = [
  { name: "代码重构.ts", dur: "2.2s", thumb: <CodeThumb /> },
  { name: "深度推理.ai", dur: "3.4s", thumb: <StarThumb /> },
  { name: "1M上下文.doc", dur: "2.6s", thumb: <DocThumb /> },
  { name: "Neon高能.mp4", dur: "3.8s", thumb: <DiscoThumb /> },
];

const EFFECTS = [
  { icon: "🌀", label: "旋转切", bg: "#D8F3FF" },
  { icon: "✦", label: "霓虹发光", bg: "#E4DEFF" },
  { icon: "▤", label: "翻页", bg: "#D8F3E6" },
  { icon: "🔍", label: "缩放冲击", bg: "#FFE9E4" },
  { icon: "➤", label: "光束扫过", bg: "#FFF3D6" },
  { icon: "✧", label: "星芒溶解", bg: "#F0EDE4" },
];

const SUBTITLES = [
  { text: "XHigh 强推理!", bg: "#FFF3D6", big: true },
  { text: "省 60% Token", bg: "#D8F3E6", big: false },
  { text: "GEMINI NEON", bg: "#232B52", big: true, dark: true },
];

export const MediaPanel: React.FC<{ tab: Tab }> = ({ tab }) => {
  const frame = useCurrentFrame();
  // intro slide-in
  const intro = interpolate(frame, [0, 20], [-340, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        ...panelStyle,
        position: "absolute",
        left: 30,
        top: 92,
        width: 302,
        height: 528,
        padding: 12,
        transform: `translateX(${intro}px)`,
        fontFamily: FONT,
      }}
    >
      {/* tabs */}
      <div style={{ display: "flex", gap: 8 }}>
        {(["素材", "特效", "字幕"] as Tab[]).map((t) => (
          <div
            key={t}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "7px 0",
              borderRadius: 9,
              border: `2px solid ${C.ink}`,
              background: t === tab ? C.yellow : "#EFEAE0",
              color: t === tab ? C.ink : "#8A8175",
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            {t}
          </div>
        ))}
      </div>

      {tab === "素材" && (
        <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {CLIPS.map((c) => (
            <div key={c.name}>
              <div style={{ position: "relative", height: 118, borderRadius: 12, border: `2.5px solid ${C.ink}`, overflow: "hidden" }}>
                {c.thumb}
                <div style={{ position: "absolute", right: 5, bottom: 5, background: "rgba(0,0,0,0.75)", color: "#fff", fontSize: 12, fontWeight: 700, borderRadius: 5, padding: "2px 6px" }}>
                  {c.dur}
                </div>
                {c.name === "代码重构.ts" && (
                  <div style={{ position: "absolute", left: 5, bottom: 5, background: "#D8F3E6", color: C.ink, fontSize: 11, fontWeight: 700, borderRadius: 5, padding: "2px 6px", border: `1.5px solid ${C.ink}` }}>
                    ✓ 42 Tests Passed
                  </div>
                )}
              </div>
              <div style={{ marginTop: 6, fontSize: 16, fontWeight: 700, color: C.ink, textAlign: "center" }}>{c.name}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "特效" && (
        <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {EFFECTS.map((e) => (
            <div key={e.label}>
              <div style={{ height: 102, borderRadius: 12, border: `2.5px solid ${C.ink}`, background: e.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>
                {e.icon}
              </div>
              <div style={{ marginTop: 4, fontSize: 15, fontWeight: 700, color: C.ink, textAlign: "center" }}>{e.label}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "字幕" && (
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 14 }}>
          {SUBTITLES.map((s) => (
            <div
              key={s.text}
              style={{
                borderRadius: 12,
                border: `2.5px solid ${C.ink}`,
                background: s.bg,
                color: s.dark ? "#fff" : C.ink,
                padding: "22px 14px",
                fontSize: s.big ? 26 : 22,
                fontWeight: 800,
                textAlign: "center",
              }}
            >
              {s.text}
            </div>
          ))}
          <div style={{ fontSize: 14, color: "#8A8175", fontWeight: 700, textAlign: "center" }}>点击卡片 · 拖到时间线</div>
        </div>
      )}

      {/* drop zone (only on 素材 tab) */}
      {tab === "素材" && (
        <div
          style={{
            marginTop: 14,
            border: `2.5px dashed #B9B0A0`,
            borderRadius: 12,
            padding: "16px 10px",
            textAlign: "center",
            color: "#8A8175",
            fontSize: 16,
            fontWeight: 700,
            lineHeight: 1.5,
          }}
        >
          <div style={{ fontSize: 22, color: "#B9B0A0" }}>✦</div>
          + 拖入任意代码 / 文档
          <br />
          <span style={{ fontSize: 14 }}>支持 1M Context 直出</span>
        </div>
      )}
    </div>
  );
};
