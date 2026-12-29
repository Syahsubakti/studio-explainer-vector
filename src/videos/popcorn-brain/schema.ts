import { z } from "zod";
import { calmInterpolate } from "../../core/motion";

export const popcornBrainSchema = z.object({
  topic: z.enum(["sains", "kesehatan", "sejarah"]),
  enableAudio: z.boolean(),
  audioFile: z.string(),
  audioVolume: z.number().min(0).max(1),
  scene2StartSec: z.number().min(2).max(20),
  scene3StartSec: z.number().min(15).max(60),
  scene4StartSec: z.number().min(40).max(95),
  scene5StartSec: z.number().min(75).max(120),
  scene6StartSec: z.number().min(100).max(129),
});

export type PopcornBrainProps = z.infer<typeof popcornBrainSchema>;

export const getSceneOpacity = (
  localFrame: number,
  durationInFrames: number,
  fadeFrames = 14
): number => {
  const safeFade = Math.max(1, Math.min(fadeFrames, Math.floor(durationInFrames / 3)));
  const fadeIn = calmInterpolate(localFrame, [0, safeFade], [0, 1]);
  const fadeOut = calmInterpolate(
    localFrame,
    [durationInFrames - safeFade, durationInFrames],
    [1, 0]
  );
  return Math.min(fadeIn, fadeOut);
};