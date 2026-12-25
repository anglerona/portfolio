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
  description: string;
  github: string;
  liveSite?: string;
  /** Shown in Styled mode. */
  technologies?: string[];
}

/** Coding projects. Cards with links for now; write-up pages can be added later. */
export const CODE_PROJECTS: CodeProject[] = [
  {
    name: "SASA-LELE",
    description:
      "Full-stack, user-authenticated platform for sales and inventory management with interactive data visualizations.",
    github: "https://github.com/anglerona/sasa-lele",
    liveSite: "https://sasa-lele.vercel.app/",
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Django", "MongoDB"],
  },
  {
    name: "Portfolio Website",
    description: "The site you're on: a developer and design portfolio.",
    github: "https://github.com/anglerona/portfolio",
    liveSite: "https://anglerona.vercel.app/",
    technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "BulbasaurBot",
    description:
      "Self-driving Arduino robot with a sunlight-seeking system and a screen that displays plant stats.",
    github: "https://github.com/anglerona/bulbasaurBot",
    technologies: ["C++", "Arduino"],
  },
];
