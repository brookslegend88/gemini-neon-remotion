import React from "react";
import { Composition } from "remotion";
import { Editor } from "./components/Editor";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="GeminiNeon"
      component={Editor}
      durationInFrames={420}
      fps={30}
      width={1080}
      height={1080}
    />
  );
};
