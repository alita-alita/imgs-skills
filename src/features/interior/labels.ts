import {
  interiorCameraAngleLabels,
  interiorLightingLabels,
  interiorSpaceTypeLabels,
  interiorStyleLabels
} from "./field-options";

export function getInteriorIndustryLabel(industry: string) {
  return industry === "interior" ? "室内设计" : industry;
}

export function getInteriorSpaceTypeLabel(spaceType: string | null | undefined) {
  if (spaceType == null) {
    return "未指定空间";
  }

  return interiorSpaceTypeLabels[spaceType as keyof typeof interiorSpaceTypeLabels] ?? spaceType;
}

export function getInteriorStyleLabel(style: string | null | undefined) {
  if (style == null) {
    return "未指定风格";
  }

  return interiorStyleLabels[style as keyof typeof interiorStyleLabels] ?? style;
}

export function getInteriorLightingLabel(lighting: string | null | undefined) {
  if (lighting == null) {
    return "未指定光线";
  }

  return interiorLightingLabels[lighting as keyof typeof interiorLightingLabels] ?? lighting;
}

export function getInteriorCameraAngleLabel(cameraAngle: string | null | undefined) {
  if (cameraAngle == null) {
    return "未指定视角";
  }

  return interiorCameraAngleLabels[cameraAngle as keyof typeof interiorCameraAngleLabels] ?? cameraAngle;
}
