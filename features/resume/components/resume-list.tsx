import Link from "next/link";
import { Flame } from "lucide-react";
import { RESUMES } from "../data";

export default function ResumeList() {
  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {RESUMES.map((resume) => (
        <Link
          key={resume.id}
          href={resume.route}
          className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20"
        >
          <div className="relative grid h-40 place-items-center bg-sub-card">
            <span className="absolute left-3 top-3 rounded-md bg-foreground px-1.5 py-0.5 text-[10px] font-semibold uppercase text-background">
              {resume.fileType}
            </span>
            <div className="h-28 w-20 space-y-1.5 rounded-md border border-border bg-card p-2.5 shadow-sm transition-transform duration-300 group-hover:-rotate-2 group-hover:scale-105">
              <div className="h-1.5 w-2/3 rounded-full bg-foreground/70" />
              <div className="h-1 w-full rounded-full bg-border" />
              <div className="h-1 w-5/6 rounded-full bg-border" />
              <div className="h-1 w-full rounded-full bg-border" />
              <div className="h-1 w-1/2 rounded-full bg-border" />
              <div className="h-1 w-4/5 rounded-full bg-border" />
            </div>
          </div>

          <div className="flex flex-1 flex-col p-4">
            <h2 className="truncate font-medium">{resume.title}</h2>
            <span className="mt-2 w-fit rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
              {resume.role}
            </span>

            <span className="mt-4 flex h-9 items-center justify-center gap-1.5 rounded-lg bg-sub-card text-sm font-medium transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <Flame className="size-4" />
              Start grilling
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
