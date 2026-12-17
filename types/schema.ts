import { z } from "zod";
import { CompositionProps } from "./constants";

export const RenderRequest = z.object({
  inputProps: CompositionProps,
});

// Only Remotion's own render buckets and render IDs can be looked up, so the
// progress route cannot be pointed at other buckets in the AWS account.
export const ProgressRequest = z.object({
  bucketName: z
    .string()
    .regex(/^remotionlambda-[a-z0-9-]{1,48}$/, "Unknown render bucket."),
  id: z.string().regex(/^[a-z0-9]{1,64}$/, "Unknown render ID."),
});

export type ProgressResponse =
  | {
      type: "error";
      message: string;
    }
  | {
      type: "progress";
      progress: number;
    }
  | {
      type: "done";
      url: string;
      size: number;
    };

export type RenderStreamEvent =
  | { type: "started"; renderId: string; bucketName: string }
  | ProgressResponse;
