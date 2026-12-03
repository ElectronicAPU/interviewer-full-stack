export type Resume = {
  id: string;
  userId: string,
  title: string;
  role: string;
  resumeId: string;
}


export type ResumeType = Omit<Resume, "id">