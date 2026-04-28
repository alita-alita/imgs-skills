import type { InteriorPrompt } from "@/features/interior/schema";

export function rewritePrompt(prompt: InteriorPrompt) {
  return [
    prompt.spaceType.replace("-", " "),
    prompt.style.replace("-", " "),
    ...prompt.materials,
    prompt.lighting,
    ...prompt.decorElements
  ].join(", ");
}
