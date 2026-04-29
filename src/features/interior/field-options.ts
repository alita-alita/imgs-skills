export const interiorSpaceTypes = [
  "living-room",
  "bedroom",
  "kitchen",
  "bathroom",
  "storefront-commercial"
] as const;

export const interiorSpaceTypeLabels: Record<(typeof interiorSpaceTypes)[number], string> = {
  "living-room": "客厅",
  bedroom: "卧室",
  kitchen: "厨房",
  bathroom: "卫浴",
  "storefront-commercial": "门头 / 商业空间"
};

export const interiorStyles = [
  "modern-minimal",
  "warm-natural",
  "contemporary-luxury",
  "commercial-display"
] as const;

export const interiorStyleLabels: Record<(typeof interiorStyles)[number], string> = {
  "modern-minimal": "现代极简",
  "warm-natural": "温润自然",
  "contemporary-luxury": "当代轻奢",
  "commercial-display": "商业展示"
};

export const interiorLightingOptions = [
  "soft daylight",
  "golden ambient",
  "studio contrast"
] as const;

export const interiorLightingLabels: Record<(typeof interiorLightingOptions)[number], string> = {
  "soft daylight": "柔和日光",
  "golden ambient": "暖金氛围光",
  "studio contrast": "高反差棚拍光"
};

export const interiorCameraAngles = [
  "eye level",
  "wide angle",
  "corner perspective"
] as const;

export const interiorCameraAngleLabels: Record<(typeof interiorCameraAngles)[number], string> = {
  "eye level": "平视视角",
  "wide angle": "广角空间感",
  "corner perspective": "转角透视"
};
