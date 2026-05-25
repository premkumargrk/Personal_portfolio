export type SectionId =
  | "home"
  | "work_experience"
  | "education"
  | "projects"
  | "profiles"
  | "about"
  | "contact";

export type Experience = {
  company: string;
  title: string;
  location?: string;
  start: string;
  end: string;
  highlights: string[];
  tech: string[];
};

export type Education = {
  school: string;
  degree: string;
  start: string;
  end: string;
  details?: string[];
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  links?: { label: string; href: string }[];
};

export type ProfileLink = {
  label: string;
  href: string;
  icon?: "github" | "linkedin" | "x" | "leetcode" | "website";
};

export const portfolio = {
  person: {
    name: "Your Name",
    role: "Full‑Stack Developer",
    location: "India",
    tagline:
      "I build clean, fast web apps with great UX — React, Node, and modern tooling.",
    email: "you@example.com",
    resumeUrl: "#",
  },
  sections: [
    { id: "home" as const, label: "Home" },
    { id: "work_experience" as const, label: "Work" },
    { id: "education" as const, label: "Education" },
    { id: "projects" as const, label: "Projects" },
    { id: "profiles" as const, label: "Profiles" },
    { id: "about" as const, label: "About" },
    { id: "contact" as const, label: "Contact" },
  ],
  skills: ["React", "TypeScript", "Material UI", "Node.js", "Supabase"],
  experience: [
    {
      company: "Company Name",
      title: "Software Developer",
      start: "2025",
      end: "Present",
      highlights: [
        "Built a modern SPA with performance and accessibility in mind.",
        "Collaborated with designers to ship clean UI with consistent systems.",
        "Improved API reliability and reduced page load time.",
      ],
      tech: ["React", "TypeScript", "MUI"],
    },
  ] satisfies Experience[],
  education: [
    {
      school: "University Name",
      degree: "B.Tech / B.Sc in Computer Science",
      start: "2021",
      end: "2025",
      details: ["Relevant coursework: DS&A, DBMS, OS, Networks"],
    },
  ] satisfies Education[],
  projects: [
    {
      name: "Project One",
      description: "A product-ready web app with auth, dashboard, and payments.",
      tech: ["React", "Node.js", "PostgreSQL"],
      links: [
        { label: "GitHub", href: "#" },
        { label: "Live demo", href: "#" },
      ],
    },
    {
      name: "Project Two",
      description: "A clean landing page + CMS workflow.",
      tech: ["React", "MUI", "Supabase"],
      links: [{ label: "Case study", href: "#" }],
    },
  ] satisfies Project[],
  profiles: [
    { label: "GitHub", href: "#", icon: "github" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
    { label: "LeetCode", href: "#", icon: "leetcode" },
  ] satisfies ProfileLink[],
  about: {
    title: "About me",
    paragraphs: [
      "I’m a developer who loves building UI that feels simple and premium.",
      "I focus on performance, accessibility, and maintainable code.",
      "Open to freelance and full‑time opportunities.",
    ],
  },
} as const;

