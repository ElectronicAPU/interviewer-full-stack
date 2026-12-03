"use client";
import { Plus } from "lucide-react";
import { useUIStore } from "@/store/ui-store";
import ResumeList from "./resume-list";
import UploadResumeModal from "./upload-resume-modal";

export default function ResumeHome() {
  const openModal = useUIStore((state) => state.openModal);

  return (
    <div className="w-full px-2 pt-14 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Your resumes</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Store all your resumes here. Pick one to get grilled by an AI
            interviewer on your own projects and experience.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal("upload-resume")}
          className="flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" />
          Upload resume
        </button>
      </div>

      <ResumeList />
      <UploadResumeModal />
    </div>
  );
}
