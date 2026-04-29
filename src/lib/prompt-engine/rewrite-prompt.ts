import {
  getInteriorCameraAngleLabel,
  getInteriorLightingLabel,
  getInteriorSpaceTypeLabel,
  getInteriorStyleLabel
} from "@/features/interior/labels";
import type { InteriorPrompt } from "@/features/interior/schema";

function titleCase(value: string) {
  return value
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function joinList(items: string[]) {
  if (items.length === 0) {
    return "";
  }

  if (items.length === 1) {
    return items[0];
  }

  if (items.length === 2) {
    return `${items[0]} and ${items[1]}`;
  }

  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function dedupe(items: string[]) {
  return items
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item, index, array) => array.findIndex((candidate) => candidate.toLowerCase() === item.toLowerCase()) === index);
}

const zhGlossary: Record<string, string> = {
  oak: "橡木",
  stone: "石材",
  linen: "亚麻",
  wood: "木饰面",
  plaster: "微水泥",
  cotton: "棉麻织物",
  glass: "玻璃",
  metal: "金属",
  "polished stone": "抛光石材",
  sofa: "沙发",
  "floor lamp": "落地灯",
  "coffee table": "茶几",
  "bedside lamp": "床头灯",
  curtains: "窗帘",
  "textured rug": "肌理地毯",
  "accent chair": "单椅",
  rug: "地毯",
  "display rack": "展示架",
  signage: "品牌招牌",
  "feature lighting": "重点照明",
  "linen curtain": "亚麻窗帘",
  "warm white": "暖白",
  "stone gray": "石灰灰",
  "oak brown": "橡木棕",
  beige: "米 beige",
  walnut: "胡桃木棕",
  cream: "奶油白",
  charcoal: "炭灰",
  ivory: "象牙白",
  "metallic gray": "金属灰",
  "concept render": "概念效果图",
  "proposal render": "提案效果图"
};

function translateToZh(value: string) {
  return zhGlossary[value.trim().toLowerCase()] ?? value;
}

function joinListZh(items: string[]) {
  return items.map(translateToZh).join("、");
}

export function summarizeInteriorPrompt(prompt: InteriorPrompt) {
  return [
    prompt.spaceType.replace("-", " "),
    prompt.style.replace("-", " "),
    ...prompt.materials,
    prompt.lighting
  ]
    .filter(Boolean)
    .join(", ");
}

export function summarizeInteriorPromptZh(prompt: InteriorPrompt) {
  return [
    getInteriorSpaceTypeLabel(prompt.spaceType),
    getInteriorStyleLabel(prompt.style),
    ...prompt.materials.map(translateToZh),
    getInteriorLightingLabel(prompt.lighting)
  ]
    .filter(Boolean)
    .join("，");
}

export function rewritePrompt(prompt: InteriorPrompt) {
  const materials = dedupe(prompt.materials);
  const palette = dedupe(prompt.colorPalette);
  const decor = dedupe(prompt.decorElements);
  const detailClauses = [
    `${titleCase(prompt.style)} ${prompt.spaceType.replace("-", " ")} interior design`,
    "photorealistic interior render",
    "high-end spatial styling",
    "clean architectural lines",
    "realistic textures",
    "balanced composition"
  ];

  const descriptiveClauses = [
    `A ${prompt.spaceType.replace("-", " ")} scene designed in a ${prompt.style.replace("-", " ")} direction`,
    materials.length > 0 ? `featuring ${joinList(materials)} materials` : "",
    palette.length > 0 ? `with a ${joinList(palette)} color palette` : "",
    decor.length > 0 ? `styled with ${joinList(decor)}` : "",
    `lit by ${prompt.lighting}`,
    `captured from a ${prompt.cameraAngle} viewpoint`,
    prompt.outputPurpose ? `created as a ${prompt.outputPurpose}` : ""
  ].filter(Boolean);

  const qualityClauses = [
    "ultra detailed",
    "soft natural shadows",
    "depth and atmosphere",
    "editorial interior photography quality"
  ];

  const negativePrompt = prompt.negativePrompt.trim();
  const promptParts = [
    detailClauses.join(", "),
    descriptiveClauses.join(", "),
    qualityClauses.join(", ")
  ];

  if (negativePrompt.length > 0) {
    promptParts.push(`Negative prompt: ${negativePrompt}`);
  }

  return promptParts.join(". ");
}

export function rewritePromptZh(prompt: InteriorPrompt) {
  const materials = dedupe(prompt.materials);
  const palette = dedupe(prompt.colorPalette);
  const decor = dedupe(prompt.decorElements);
  const negativePrompt = prompt.negativePrompt.trim();
  const purpose = translateToZh(prompt.outputPurpose);

  const promptParts = [
    `${getInteriorStyleLabel(prompt.style)}${getInteriorSpaceTypeLabel(prompt.spaceType)}室内设计，写实高质量室内效果图，高级空间氛围，干净利落的建筑线条，真实材质细节，构图平衡`,
    [
      `场景类型为${getInteriorSpaceTypeLabel(prompt.spaceType)}`,
      `整体风格为${getInteriorStyleLabel(prompt.style)}`,
      materials.length > 0 ? `主要材质包含${joinListZh(materials)}` : "",
      palette.length > 0 ? `色彩以${joinListZh(palette)}为主` : "",
      decor.length > 0 ? `软装元素包含${joinListZh(decor)}` : "",
      `光线表现为${getInteriorLightingLabel(prompt.lighting)}`,
      `镜头视角为${getInteriorCameraAngleLabel(prompt.cameraAngle)}`,
      purpose ? `用于${purpose}` : ""
    ]
      .filter(Boolean)
      .join("，"),
    "强调空间层次、自然阴影、真实质感和编辑级室内摄影效果"
  ];

  if (negativePrompt.length > 0) {
    promptParts.push(`负面提示词：${negativePrompt}`);
  }

  return promptParts.join("。");
}
