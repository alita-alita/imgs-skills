export const INDUSTRIES = {
  interior: "interior"
} as const;

export type IndustryKey = keyof typeof INDUSTRIES;
