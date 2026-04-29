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
