export const looks = ["expressive", "accessible"] as const;
export type Look = (typeof looks)[number];

export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];
