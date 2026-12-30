import type { AboutPhoto } from "@/lib/about";

/**
 * The Projects page. Everything here is a prompt for BJ, not a fact.
 *
 * To fill something in, put BJ's words in `text` and drop `isPlaceholder`. The marks on the
 * page go away one by one, and search engines can list the page once none are left.
 *
 * Keep IP addresses, network names, exact software versions and anything that shows how to
 * get in out of the words and pictures: this page is public.
 */
export type ProjectText = { text: string; isPlaceholder?: boolean };

export const homeLab: {
  photo: AboutPhoto;
  summary: ProjectText;
  details: ({ title: string } & ProjectText)[];
} = {
  photo: { idea: "Your home lab: the desk, the rack or the machines", shape: "landscape", alt: "" },
  summary: {
    text: "Two or three sentences on what your home lab is and why you built it.",
    isPlaceholder: true,
  },
  details: [
    { title: "What’s in it", text: "The hardware and software you run.", isPlaceholder: true },
    { title: "What I use it for", text: "What you test, break or practice there.", isPlaceholder: true },
    { title: "What’s next", text: "The next thing you want to add or try.", isPlaceholder: true },
  ],
};

export type Project = {
  name: string;
  /** Where it stands, such as "In progress". */
  status: string;
  summary: string;
  photo: AboutPhoto;
  link?: { href: string; label: string };
  isPlaceholder?: boolean;
};

const emptyProject = (name: string): Project => ({
  name,
  status: "Where it stands",
  summary: "One or two sentences on what you’re making and why.",
  photo: { idea: "A photo or screenshot", shape: "landscape", alt: "" },
  isPlaceholder: true,
});

/** Add or remove as many as needed. */
export const projects: Project[] = [
  emptyProject("Project one"),
  emptyProject("Project two"),
  emptyProject("Project three"),
];

export const hasPlaceholders =
  [homeLab.summary, ...homeLab.details, ...projects].some((item) => item.isPlaceholder) ||
  [homeLab.photo, ...projects.map((project) => project.photo)].some((photo) => !photo.src);
