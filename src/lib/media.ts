export const media = {
  phone: "(width < 768px)",
  desktop: "(min-width: 1024px)",
  reduced: "(width < 1024px) and (prefers-reduced-motion: reduce)",
  mouse: "(hover: hover) and (pointer: fine)",
} as const;
