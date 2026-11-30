export const siteConfig = {
  name: "Grill",
  company: "Grill",
  title: "Grill - AI Mock Interviews From Your Resume",
  description:
    "Upload your resume and practise with an AI interviewer that asks questions about your own projects and experience.",
  shortDescription:
    "Upload your resume and get grilled by an AI interviewer before the real one.",
  keywords: [
    "mock interview",
    "AI interview practice",
    "resume interview questions",
    "interview preparation",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
