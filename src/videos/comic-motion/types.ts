import { z } from "zod";

export const aspectRatioSchema = z.enum(["9:16", "16:9", "4:5", "1:1"]);
export type AspectRatio = z.infer<typeof aspectRatioSchema>;

export const RESOLUTION_MAP: Record<AspectRatio, { width: number; height: number }> = {
  "9:16": { width: 1080, height: 1920 },
  "16:9": { width: 1920, height: 1080 },
  "4:5": { width: 1080, height: 1350 },
  "1:1": { width: 1080, height: 1080 },
};

export const comicMotionSchema = z.object({
  aspectRatio: aspectRatioSchema,
  projectFolder: z.string(),
  imageExt: z.enum(["png", "jpg", "jpeg", "webp"]),
  audioFile: z.string(),
  enableAudio: z.boolean(),
  enableSfx: z.boolean(),
  enableCaptions: z.boolean(),
});

export type ComicMotionProps = z.infer<typeof comicMotionSchema>;

export interface ComicSceneItem {
  index: number;
  startSec: number;
  endSec: number;
  caption: string;
  highlight?: string;
  camera: "crash-zoom" | "push-in" | "pull-out" | "pan-left" | "pan-right" | "dutch-tilt";
  transition: "punch-cut" | "zoom-through" | "whip-left" | "whip-up" | "curtain-wipe" | "iris-circle";
  fx: "none" | "shock-flash" | "speed-lines" | "zap-bolt" | "starburst" | "halftone";
  callout?: string;
  sfx?: "whoosh" | "ting" | "pop" | "zap" | "click" | "tick" | "impact" | "chime";
}