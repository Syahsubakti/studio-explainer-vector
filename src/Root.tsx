import comicCaptionsMeta from "./videos/comic-motion/captions.json";
import { ComicMotionVideo } from "./videos/comic-motion/ComicMotionVideo";
import { comicMotionSchema, RESOLUTION_MAP } from "./videos/comic-motion/types";
import { PopcornBrain40, popcornBrain40Schema } from "./videos/popcorn-brain-40/PopcornBrain40";
import { PopcornBrainVertical } from "./videos/popcorn-brain/PopcornBrainVertical";
import { popcornBrainSchema } from "./videos/popcorn-brain/schema";
import { DemoCalmVector, demoCalmSchema } from "./videos/demo-calm-vector/DemoCalmVector";
import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";

// Each<Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ComicMotionVideo"
        component={ComicMotionVideo}
        durationInFrames={Math.ceil((Number((comicCaptionsMeta as { durationSeconds?: number }).durationSeconds) || 132) * 30)}
        fps={30}
        width={1080}
        height={1920}
        schema={comicMotionSchema}
        calculateMetadata={({ props }) => {
          const dim = RESOLUTION_MAP[props.aspectRatio];
          const durSec = Number((comicCaptionsMeta as { durationSeconds?: number }).durationSeconds) || 132;
          return {
            width: dim.width,
            height: dim.height,
            durationInFrames: Math.ceil(durSec * 30),
          };
        }}
        defaultProps={{
          aspectRatio: "9:16",
          projectFolder: "popcorn-brain",
          imageExt: "jpg",
          audioFile: "audio/popcorn-brain.mp3",
          enableAudio: true,
          enableSfx: true,
          enableCaptions: true,
        }}
      />
<Composition
        id="PopcornBrain40"
        component={PopcornBrain40}
        durationInFrames={795}
        fps={30}
        width={1080}
        height={1920}
        schema={popcornBrain40Schema}
        defaultProps={{
          topic: "kesehatan",
          enableAudio: true,
          enableSfx: true,
          audioFile: "audio/popcorn-brain.mp3",
        }}
      />
      <Composition
        id="PopcornBrainVertical"
        component={PopcornBrainVertical}
        durationInFrames={3960}
        fps={30}
        width={1080}
        height={1920}
        schema={popcornBrainSchema}
        defaultProps={{
          topic: "kesehatan",
          enableAudio: true,
          audioFile: "audio/popcorn-brain.mp3",
          audioVolume: 1,
          scene2StartSec: 6,
          scene3StartSec: 37,
          scene4StartSec: 68,
          scene5StartSec: 101,
          scene6StartSec: 121,
        }}
      />
      <Composition
        id="DemoCalmVector"
        component={DemoCalmVector}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={demoCalmSchema}
        defaultProps={{
          topic: "sains",
          title: "Siklus Air",
          subtitle: "Uji Coba Studio Calm 2D Flat Vector",
        }}
      />
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

    </>
  );
};
