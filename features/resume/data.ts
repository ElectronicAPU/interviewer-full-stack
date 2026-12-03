import { Resume } from "./types";

export const RESUME_ROLES = [
  "Frontend",
  "Backend",
  "Full Stack",
  "Mobile",
  "DevOps",
  "Data Engineer",
  "Data Scientist",
  "Machine Learning",
  "QA / Testing",
  "UI / UX Designer",
  "Product Manager",
  "Cloud Engineer",
  "Cybersecurity",
  "Game Developer",
];

export const RESUMES: Resume[] = [
  {
    id: "resume-002",
    title: "Frontend Resume 2026",
    description: "React and Next.js focused resume.",
    role: "Frontend",
    fileType: "pdf",
    skills: ["React", "Next.js", "Tailwind CSS"],
    route: "/chat/resume-002",
    experience: [],
    education: [],
  },
  {
    id: "resume-003",
    title: "Backend Resume",
    description: "Node.js, Express and PostgreSQL experience.",
    role: "Backend",
    fileType: "doc",
    skills: ["Node.js", "Express", "PostgreSQL"],
    route: "/chat/resume-003",
    experience: [],
    education: [],
  },
  {
    id: "resume-001",
    title: "Software Engineer Resume",
    description: "A comprehensive resume for a software engineer position.",
    role: "Full Stack",
    fileType: "pdf",
    skills: ["JavaScript", "TypeScript", "React", "Node.js", "SQL"],
    route: "/chat/resume-001",
    experience: [
      {
        company: "Tech Solutions Inc.",
        position: "Frontend Developer",
        startDate: "2020-01-01",
        endDate: "2022-06-30",
        responsibilities: [
          "Developed and maintained web applications using React and TypeScript.",
          "Collaborated with backend developers to integrate RESTful APIs.",
          "Implemented responsive design and ensured cross-browser compatibility.",
        ],
      },
      {
        company: "Innovatech LLC",
        position: "Full Stack Developer",
        startDate: "2018-05-01",
        endDate: "2019-12-31",
        responsibilities: [
          "Built and deployed full-stack applications using Node.js and Express.",
          "Designed and optimized SQL databases for performance and scalability.",
          "Worked closely with product managers to define project requirements and deliverables.",
        ],
      },
    ],
    education: [
      {
        institution: "University of Technology",
        degree: "Bachelor of Science in Computer Science",
        startDate: "2014-09-01",
        endDate: "2018-05-31",
      },
    ],
  },
];
