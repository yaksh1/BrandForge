import { Composition } from "remotion";
import { BrandDemo } from "./BrandDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BrandDemo"
        component={BrandDemo}
        durationInFrames={150}
        fps={30}
        width={900}
        height={500}
      />
    </>
  );
};
