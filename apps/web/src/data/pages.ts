interface Page {
  label: string;
  href: `/${string}`;
}

/** The pages in the main menu, in order. */
export const pages: readonly Page[] = [
  { label: "Career Journey", href: "/career" },
  { label: "Movies, music & books", href: "/media" },
  { label: "Climbing", href: "/climbing" },
  { label: "Photography", href: "/photography" },
];
