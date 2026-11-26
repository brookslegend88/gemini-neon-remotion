import React from "react";
import { C, OUTLINE } from "../tokens";

/**
 * The cute blue robot mascot. Pure divs/CSS.
 * size = body width in px. sunglasses adds the black shades.
 * armUp raises both arms (dancing), wand renders a blue magic wand
 * in the right hand.
 */
export const Robot: React.FC<{
  size?: number;
  sunglasses?: boolean;
  armUp?: boolean;
  wand?: boolean;
  bob?: number; // vertical bob offset in px
}> = ({ size = 64, sunglasses = false, armUp = false, wand = false, bob = 0 }) => {
  const s = size / 64; // scale factor
  return (
    <div
      style={{
        position: "relative",
        width: 64 * s,
        height: 78 * s,
        transform: `translateY(${bob}px)`,
      }}
    >
      {/* antenna */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -8 * s,
          width: 4 * s,
          height: 12 * s,
          background: C.ink,
          transform: "translateX(-50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: -14 * s,
          width: 10 * s,
          height: 10 * s,
          borderRadius: "50%",
          background: C.yellow,
          border: `2px solid ${C.ink}`,
          transform: "translateX(-50%)",
        }}
      />
      {/* left arm */}
      <div
        style={{
          position: "absolute",
          left: -10 * s,
          top: armUp ? 2 * s : 16 * s,
          width: 10 * s,
          height: 30 * s,
          borderRadius: 6 * s,
          background: C.robot,
          border: `2.5px solid ${C.ink}`,
          transform: armUp ? `rotate(${-55}deg)` : "rotate(12deg)",
          transformOrigin: "top center",
        }}
      />
      {/* right arm / wand */}
      {wand ? (
        <div
          style={{
            position: "absolute",
            right: -34 * s,
            top: -6 * s,
            width: 6 * s,
            height: 52 * s,
            borderRadius: 4 * s,
            background: C.robotDark,
            border: `2.5px solid ${C.ink}`,
            transform: "rotate(-38deg)",
            transformOrigin: "bottom center",
          }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            right: -10 * s,
            top: armUp ? 2 * s : 16 * s,
            width: 10 * s,
            height: 30 * s,
            borderRadius: 6 * s,
            background: C.robot,
            border: `2.5px solid ${C.ink}`,
            transform: armUp ? "rotate(55deg)" : "rotate(-12deg)",
            transformOrigin: "top center",
          }}
        />
      )}
      {/* body / head */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 64 * s,
          height: 52 * s,
          borderRadius: 14 * s,
          background: `linear-gradient(180deg, #7CC8F8 0%, ${C.robot} 55%, #4AA8E8 100%)`,
          border: OUTLINE,
          boxSizing: "border-box",
        }}
      >
        {/* forehead star */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 3 * s,
            transform: "translateX(-50%)",
            color: C.yellow,
            fontSize: 13 * s,
            lineHeight: 1,
            textShadow: `0 0 4px ${C.yellow}`,
          }}
        >
          ✦
        </div>
        {sunglasses ? (
          <div
            style={{
              position: "absolute",
              left: 6 * s,
              top: 16 * s,
              width: 52 * s,
              height: 14 * s,
              borderRadius: 4 * s,
              background: C.ink,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            <div style={{ width: 18 * s, height: 8 * s, background: "#4A5568", borderRadius: 3 * s }} />
            <div style={{ width: 18 * s, height: 8 * s, background: "#4A5568", borderRadius: 3 * s }} />
          </div>
        ) : (
          <>
            {/* happy closed eyes */}
            <div
              style={{
                position: "absolute",
                left: 12 * s,
                top: 20 * s,
                width: 12 * s,
                height: 7 * s,
                borderTop: `${3 * s}px solid ${C.ink}`,
                borderRadius: "50%",
              }}
            />
            <div
              style={{
                position: "absolute",
                right: 12 * s,
                top: 20 * s,
                width: 12 * s,
                height: 7 * s,
                borderTop: `${3 * s}px solid ${C.ink}`,
                borderRadius: "50%",
              }}
            />
          </>
        )}
        {/* smile */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 30 * s,
            width: 14 * s,
            height: 8 * s,
            borderBottom: `${3 * s}px solid ${C.ink}`,
            borderRadius: "50%",
            transform: "translateX(-50%)",
          }}
        />
        {/* cheeks */}
        <div style={{ position: "absolute", left: 5 * s, top: 30 * s, width: 10 * s, height: 7 * s, borderRadius: "50%", background: C.pink, opacity: 0.85 }} />
        <div style={{ position: "absolute", right: 5 * s, top: 30 * s, width: 10 * s, height: 7 * s, borderRadius: "50%", background: C.pink, opacity: 0.85 }} />
      </div>
      {/* legs */}
      <div style={{ position: "absolute", left: 14 * s, top: 52 * s, width: 8 * s, height: 22 * s, background: C.robotDark, border: `2.5px solid ${C.ink}`, borderTop: "none", borderRadius: "0 0 4px 4px" }} />
      <div style={{ position: "absolute", right: 14 * s, top: 52 * s, width: 8 * s, height: 22 * s, background: C.robotDark, border: `2.5px solid ${C.ink}`, borderTop: "none", borderRadius: "0 0 4px 4px" }} />
      {/* wand sparkles */}
      {wand && (
        <>
          <div style={{ position: "absolute", right: -52 * s, top: -26 * s, color: C.yellow, fontSize: 22 * s }}>✦</div>
          <div style={{ position: "absolute", right: -38 * s, top: -34 * s, color: C.pink, fontSize: 14 * s }}>✦</div>
        </>
      )}
    </div>
  );
};
