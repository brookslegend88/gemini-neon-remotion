import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C } from "../tokens";
import { TopBar } from "./TopBar";
import { MediaPanel } from "./MediaPanel";
import { Phone } from "./Phone";
import { TuningPanel } from "./TuningPanel";
import { Timeline } from "./Timeline";
import { Finale } from "./Finale";

/**
 * Full editor scene. The camera subtly zooms toward the phone / tuning
 * panel during the tuning segment (211-360) and returns for the finale.
 */
export const Editor: React.FC = () => {
  const frame = useCurrentFrame();
  const finale = frame >= 361;

  const tab = frame < 145 ? "素材" : frame < 211 ? "特效" : "字幕";

  const scale = interpolate(frame, [0, 210, 240, 330, 361, 420], [1, 1.03, 1.13, 1.13, 1, 1]);
  const tx = interpolate(frame, [0, 210, 240, 330, 361, 420], [0, 0, -46, -46, 0, 0]);
  const ty = interpolate(frame, [0, 210, 240, 330, 361, 420], [0, 0, -14, -14, 0, 0]);

  // intro: yellow pencil draws along the top edge (frames 0-24)
  const pencilX = interpolate(frame, [0, 24], [60, 1020], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const dim = interpolate(frame, [361, 380], [1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: 1080, height: 1080, background: C.cream, position: "relative", overflow: "hidden", fontFamily: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif' }}>
      {/* outer frame */}
      <div style={{ position: "absolute", inset: 14, border: `3px solid ${C.ink}`, borderRadius: 24, pointerEvents: "none", zIndex: 20 }} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale}) translate(${tx}px, ${ty}px)`,
          opacity: dim,
          filter: finale ? "grayscale(0.55)" : "none",
        }}
      >
        <TopBar finale={finale} />
        <MediaPanel tab={tab} />
        {!finale && <Phone />}
        <TuningPanel />
        <Timeline />
      </div>

      {/* finale: the phone stays full-colour on top of the dimmed UI */}
      {finale && <Phone />}

      {/* intro pencil */}
      {frame < 26 && (
        <div
          style={{
            position: "absolute",
            left: pencilX,
            top: 78,
            transform: "rotate(38deg)",
            fontSize: 30,
            zIndex: 30,
          }}
        >
          ✏️
        </div>
      )}

      {finale && <Finale />}
    </div>
  );
};
