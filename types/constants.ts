import { z } from "zod";

export const COMP_NAME = "DynamicComp";

// The render route runs on the deployer's AWS account and anyone can call it,
// so the server enforces the same limits the settings dialog offers.
export const MAX_DURATION_IN_FRAMES = 1000;
export const MAX_FPS = 60;
export const MAX_CODE_LENGTH = 200_000;

export const CompositionProps = z.object({
  code: z.string().max(MAX_CODE_LENGTH),
  durationInFrames: z.number().int().min(1).max(MAX_DURATION_IN_FRAMES),
  fps: z.number().int().min(1).max(MAX_FPS),
});
