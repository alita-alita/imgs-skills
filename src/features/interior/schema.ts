import { z } from "zod";

import {
  interiorCameraAngles,
  interiorLightingOptions,
  interiorSpaceTypes,
  interiorStyles
} from "./field-options";

export const interiorPromptSchema = z.object({
  spaceType: z.enum(interiorSpaceTypes),
  style: z.enum(interiorStyles),
  materials: z.array(z.string()).default([]),
  colorPalette: z.array(z.string()).default([]),
  lighting: z.enum(interiorLightingOptions).default("soft daylight"),
  cameraAngle: z.enum(interiorCameraAngles).default("eye level"),
  decorElements: z.array(z.string()).default([]),
  outputPurpose: z.string().default("concept render"),
  negativePrompt: z.string().default("")
});

export type InteriorPrompt = z.infer<typeof interiorPromptSchema>;
