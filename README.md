# Gemini 4 · Neon — Remotion Recreation

A Remotion (React) recreation of the flat-cartoon "video editor UI" promo for
**Gemini 4 · Neon**: a cute blue robot mascot drags clips onto a timeline,
the phone in the centre previews each clip, a right-hand "调参" panel's
sliders animate, and it ends with an export / confetti finale card.

- Composition: `GeminiNeon`
- Output: **1080×1080, 30 fps, 420 frames (14 s)**, H.264 MP4
- Everything is drawn with divs / CSS / SVG in Remotion — no external
  images, no video files, no audio. The render is **silent**: the original's
  background beat (`neon_beat_128bpm.wav`) is shown as a waveform track but
  is not reproduced as audio.

## Preview & render

```bash
npm install
npm start          # Remotion Studio — preview the GeminiNeon composition
npm run build      # render out/gemini-neon.mp4
```

## Segment map (frame ranges at 30 fps)

| Frames | Segment | What's happening |
| ------ | ------- | ---------------- |
| 0–24 | Intro | Top bar in place; yellow pencil draws the frame, left panel slides in |
| 25–78 | Clip 1 — 代码重构.ts | Robot pulls the code thumbnail onto the timeline; phone shows the code editor with "✓ 42 Tests Passed / 一次重构 · 零报错" |
| 79–144 | Clip 2 — 深度推理.ai | Phone crossfades to the dark star-network "冗长思考中.." screen; pink "咔嚓!" sticker pops; audio waveform track fades in |
| 145–210 | Clip 3 — 1M上下文.doc | Left panel switches to the 特效 tab; phone shows the mint docs screen with the "1,000,000 Tokens" pill and a cyan scan line |
| 211–324 | Clip 4 — Neon高能.mp4 + 调参 | Camera zooms toward the phone / tuning panel; sliders animate 推理深度 Mid→XHigh, 代码准确 68%→99%, Token 消耗 基准→-60%, 霓虹亮度 32%→100%; phone shows the purple disco scene with the dancing robot (sunglasses from ~frame 280); subtitle track appears |
| 325–360 | 字幕 / 卡点 | Left panel switches to the 字幕 tab; subtitle clip + "▽ 卡点" chip and beat triangles appear on the timeline |
| 361–420 | Export finale | Editor UI dims and desaturates; confetti falls; sticky note types in "14 秒极速搞定，" + "Gemini 4 / Neon — 小霓 收工 ✨"; three feature pills slide in; phone becomes a social post ("拿捏了!", 10.2w ♥, 2333 💬); mascot waves a magic wand |

## Structure

```
src/
  index.ts            # registerRoot
  RemotionRoot.tsx    # Composition GeminiNeon (1080×1080, 30fps, 420f)
  tokens.ts           # design tokens, timecode helper, deterministic rnd()
  components/
    Editor.tsx        # scene assembly, camera zoom, intro pencil, finale dimming
    TopBar.tsx        # traffic lights, title, live timecode, 导出 button
    MediaPanel.tsx    # 素材 / 特效 / 字幕 tabs + CSS thumbnail artworks
    Phone.tsx         # phone frame + 5 screens (code / thinking / docs / disco / social)
    TuningPanel.tsx   # 调参 sliders with animated values
    Timeline.tsx      # ruler, playhead, walking robot, flying thumbnails,
                      # video / audio / subtitle tracks, beat markers
    Robot.tsx         # the blue robot mascot (divs/CSS)
    Finale.tsx        # confetti, sticky note, feature pills, wand mascot
```

## Notes

- Fonts use the system rounded-sans stack
  (`"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`) — no
  external font downloads at render time.
- This is an original re-implementation built from observation of the
  reference video; it contains no copied assets.
