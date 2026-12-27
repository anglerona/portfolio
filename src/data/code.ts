export interface Experience {
  company: string;
  role: string;
  dates: string;
  /** What I did there, from the resume. Shown when a job is opened in Styled mode. */
  highlights?: string[];
  technologies?: string[];
}

/** Co-op terms, most recent first. */
export const EXPERIENCE: Experience[] = [
  {
    company: "Clio",
    role: "Software Developer Intern",
    dates: "Jan – Aug 2026",
    highlights: [
      "Implemented full-stack changes to a production SaaS platform to support multiple clients per record, modifying backend data models and updating web and mobile applications.",
      "Developed features by building UI components, adding event tracking, fixing bugs, and writing tests across frontend and backend systems.",
    ],
    technologies: ["Ruby", "Angular", "React Native", "TypeScript"],
  },
  {
    company: "Qualifacts",
    role: "Full Stack Developer Intern",
    dates: "May – Aug 2025",
    highlights: [
      "Worked on components for patient data restrictions and summary of care exports in a modular React/Django codebase.",
      "Fixed bugs including accessibility issues, filtering and loading issues, email link tracking, and frontend improvements.",
      "Wrote unit and end-to-end tests for API endpoints and internal functions to ensure reliability and prevent regressions.",
    ],
    technologies: ["React", "JavaScript", "Django"],
  },
  {
    company: "Genellipse",
    role: "Full Stack Developer Intern",
    dates: "Sep – Dec 2024",
    highlights: [
      "Built and maintained the UI component library for an insurance platform, prioritizing responsiveness and accessibility.",
      "Integrated backend data via FastAPI and created interactive visualizations for data analysis and management.",
      "Optimized web app build time by 17% through code splitting, image optimization, and reusable components.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI"],
  },
  {
    company: "Applied AI",
    role: "Junior Full Stack Developer Intern",
    dates: "Jan – Apr 2024",
    highlights: [
      "Developed a multi-step loan application API in Laravel with MySQL for efficient data storage and retrieval.",
      "Created UI components with HTML, CSS, and JavaScript to improve form usability and interactivity.",
      "Implemented custom form validations with error messages, enhancing accessibility and accurate user input.",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "HTML/CSS"],
  },
  {
    company: "OpenText",
    role: "Software Developer Intern",
    dates: "Jan – Apr 2023",
    highlights: [
      "Built React and Redux components for import/export, filtering, and validation in a case management dashboard.",
      "Enhanced internal React components library for greater reusability, customizability, and accessibility.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Java Spring"],
  },
  { company: "OpenText", role: "Software Developer Intern", dates: "May – Aug 2022" },
];

export interface CodeProject {
  name: string;
  /** Shown in brackets after the name. */
  note?: string;
  description: string;
  /** Leave out while the repository is private. */
  github?: string;
  liveSite?: string;
  /** A 1200 x 750 picture from public/projects/. Shown in Styled mode. */
  image?: { src: string; alt: string };
  /** Shown in Styled mode. */
  technologies?: string[];
}

/** Coding projects. Cards with links for now; write-up pages can be added later. */
export const CODE_PROJECTS: CodeProject[] = [
  {
    name: "DocuDrafter",
    note: "Capstone Project",
    description:
      "Document drafting for an accounting firm, starting with engagement letters. Pick a template, answer a few questions, and download a finished Word document, with client details never leaving the browser.",
    image: { src: "/projects/docudrafter.webp", alt: "The Create a template page, with a template name, a document type, and a choice to upload a Word document or start from scratch" },
    technologies: ["TypeScript", "React", "Vite", "Node.js", "Hono", "SQLite", "Drizzle"],
  },
  {
    name: "Tiao Qi",
    description:
      "Chinese checkers for the browser. Play solo, with a friend on the same computer, or online in real time with a room code.",
    github: "https://github.com/anglerona/tiao-qi",
    liveSite: "https://tiao-qi.vercel.app/",
    image: { src: "/projects/tiao-qi.webp", alt: "A star-shaped Chinese checkers board with green and purple pieces, with the game controls along the bottom" },
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Python", "FastAPI", "WebSockets"],
  },
  {
    name: "Portfolio Website",
    description: "The site you're on: a developer and design portfolio.",
    github: "https://github.com/anglerona/portfolio",
    liveSite: "https://anglerona.vercel.app/",
    image: { src: "/projects/portfolio-styled.webp", alt: "The Styled home menu, with a blue-haired character hanging upside down" },
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Alonatanuki",
    description: "My art portfolio: a gallery of illustrations, stickers, charms and animated profile pictures.",
    github: "https://github.com/anglerona/alonatanuki",
    liveSite: "https://alonatanuki.vercel.app/",
    image: { src: "/projects/alonatanuki.webp", alt: "The pink home page of alonatanuki, with a chibi profile picture" },
    technologies: ["JavaScript", "React", "Vite", "CSS"],
  },
  {
    name: "BulbasaurBot",
    description:
      "Self-driving Arduino robot with a sunlight-seeking system and a screen that displays plant stats.",
    github: "https://github.com/anglerona/bulbasaurBot",
    technologies: ["C++", "Arduino"],
  },
];
