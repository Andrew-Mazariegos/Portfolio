interface ContactLink {
  label: string;
  href: `https://${string}` | `mailto:${string}`;
  icon: { black: string; white: string; width: number; height: number };
}

// The GitHub and LinkedIn icons are the companies' own files, unchanged.
export const contactLinks: readonly ContactLink[] = [
  {
    label: "Email",
    href: "mailto:hello@andrewmazariegos.dev",
    icon: {
      black: "/icons/email-black.svg",
      white: "/icons/email-white.svg",
      width: 24,
      height: 24,
    },
  },
  {
    label: "GitHub",
    href: "https://github.com/Andrew-Mazariegos",
    icon: {
      black: "/icons/github-black.svg",
      white: "/icons/github-white.svg",
      width: 98,
      height: 96,
    },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/andrew-mazariegos/",
    icon: {
      black: "/icons/linkedin-black.png",
      white: "/icons/linkedin-white.png",
      width: 840,
      height: 779,
    },
  },
];
