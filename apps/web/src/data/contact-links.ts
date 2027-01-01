interface ContactLink {
  label: string;
  href: `https://${string}` | `mailto:${string}`;
  icon: { black: string; white: string };
}

// The GitHub and LinkedIn icons are the companies' own files. LinkedIn's is only made smaller.
export const contactLinks: readonly ContactLink[] = [
  {
    label: "Email",
    href: "mailto:hello@andrewmazariegos.dev",
    icon: {
      black: "/icons/email-black.svg",
      white: "/icons/email-white.svg",
    },
  },
  {
    label: "GitHub",
    href: "https://github.com/Andrew-Mazariegos",
    icon: {
      black: "/icons/github-black.svg",
      white: "/icons/github-white.svg",
    },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/andrew-mazariegos/",
    icon: {
      black: "/icons/linkedin-black.png",
      white: "/icons/linkedin-white.png",
    },
  },
];
