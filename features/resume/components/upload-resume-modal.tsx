"use client";
import { useEffect, useState } from "react";
import { CloudUpload, FileText, X } from "lucide-react";
import SearchSelect from "@/components/shared/search-select";
import { useUIStore } from "@/store/ui-store";
import { RESUME_ROLES } from "../data";

export default function UploadResumeModal() {
  const modal = useUIStore((state) => state.modal);
  const closeModal = useUIStore((state) => state.closeModal);

  const [title, setTitle] = useState("");
  const [role, setRole] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const open = modal === "upload-resume";

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeModal]);

  if (!open) return null;

  const close = () => {
    setTitle("");
    setRole("");
    setFile(null);
    closeModal();
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    close();
  };

  return (
    <div
      onClick={close}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-resume-title"
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="upload-resume-title" className="text-lg font-semibold">
              Upload resume
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Grill will ask questions based on this resume.
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sub-card hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="resume-title" className="text-sm font-medium">
              Resume title
            </label>
            <input
              id="resume-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Frontend Resume 2026"
              required
              className="h-11 w-full rounded-xl border border-input bg-transparent px-4 text-sm outline-none transition-colors focus:border-foreground"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-sm font-medium">Role</p>
            <SearchSelect
              options={RESUME_ROLES}
              value={role}
              onChange={setRole}
              placeholder="Select a role"
              searchPlaceholder="Search roles..."
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-sm font-medium">Resume file</p>
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-input px-4 py-8 text-center transition-colors hover:border-foreground/40 hover:bg-sub-card">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
              {file ? (
                <>
                  <FileText className="size-6" />
                  <span className="max-w-full truncate text-sm font-medium">{file.name}</span>
                  <span className="text-xs text-muted-foreground">Click to change</span>
                </>
              ) : (
                <>
                  <CloudUpload className="size-6 text-muted-foreground" />
                  <span className="text-sm font-medium">Click to choose a file</span>
                  <span className="text-xs text-muted-foreground">PDF, DOC or DOCX, up to 10 MB</span>
                </>
              )}
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={!title || !role || !file}
          className="mt-6 h-11 w-full rounded-xl bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
