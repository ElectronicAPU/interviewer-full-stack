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

export type ResumeFile = {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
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

export type ResumeItem = {
  id: string;
  title: string;
  role: string;
  createdAt: string;
  file: ResumeFile;
};

export type ResumeReq = {
  title: string;
  role: string;
  resumeId: string;
};
