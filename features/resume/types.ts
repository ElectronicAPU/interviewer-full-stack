export type ResumeExperience = {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
};

export type ResumeEducation = {
  institution: string;
  degree: string;
  startDate: string;
  endDate: string;
};

export type Resume = {
  id: string;
  title: string;
  description: string;
  role: string;
  fileType: "pdf" | "doc";
  skills: string[];
  route: string;
  experience: ResumeExperience[];
  education: ResumeEducation[];
};
