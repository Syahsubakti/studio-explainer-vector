import { Easing, interpolate } from "remotion";

export const STUDIO_FPS = 30;
export const STUDIO_WIDTH = 1920;
export const STUDIO_HEIGHT = 1080;

export const CALM_EASE = Easing.inOut(Easing.sin);
export const CALM_BEZIER = Easing.bezier(0.45, 0, 0.55, 1);

export const calmInterpolate = (
  frame: number,
  inputRange: [number, number],
  outputRange: [number, number]
): number => {
  return interpolate(frame, inputRange, outputRange, {
    easing: CALM_EASE,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};