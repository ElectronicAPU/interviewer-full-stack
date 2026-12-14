"use client";

import { useState } from "react";
import { CloudUpload, FileText } from "lucide-react";
import { ModalLayout } from "@/components/layouts/modal-layout";
import SearchSelect from "@/components/shared/search-select";
import { useUIStore } from "@/store/ui-store";
import { RESUME_ROLES } from "../data";
import { useFileUpload, useResumeUpload } from "../api";
import { ResumeFile } from "../types";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";

export default function UploadResumeModal() {
  const modal = useUIStore((state) => state.modal);
  const closeModal = useUIStore((state) => state.closeModal);

  const [title, setTitle] = useState("");
  const [role, setRole] = useState("");
  const [file, setFile] = useState<ResumeFile | null>(null);

  const { mutate: addResume, isPending: addPending } = useResumeUpload();
  const { mutate: uploadResume, isPending: uploadPending } = useFileUpload();

  const close = () => {
    setTitle("");
    setRole("");
    setFile(null);
    closeModal();
  };

  const showError = (error: unknown) => {
    const message = isAxiosError(error) && error.response?.data?.error;
    toast.error(message || "Something went wrong");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    e.target.value = "";
    if (!selected) return;

    const formData = new FormData();
    formData.append("medias", selected);

    uploadResume(formData, {
      onSuccess: ([media]) => {
        setFile(media);
        toast.success("File uploaded.")
      },
      onError: showError,
    });
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) return;

    addResume(
      { title, role, resumeId: file.id },
      {
        onSuccess: () => {
          toast.success("Resume added");
          close();
        },
        onError: showError,
      },
    );
  };

  return (
    <ModalLayout
      open={modal === "upload-resume"}
      onClose={close}
      title="Upload resume"
      description="Grill will ask questions based on this resume."
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit}>
        <div className="space-y-5">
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
                disabled={uploadPending}
                onChange={handleFileUpload}
              />
              {uploadPending ? (
                <span className="text-sm text-muted-foreground">
                  Uploading...
                </span>
              ) : file ? (
                <>
                  <FileText className="size-6" />
                  <span className="max-w-full truncate text-sm font-medium">
                    {file.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Click to change
                  </span>
                </>
              ) : (
                <>
                  <CloudUpload className="size-6 text-muted-foreground" />
                  <span className="text-sm font-medium">
                    Click to choose a file
                  </span>
                  <span className="text-xs text-muted-foreground">
                    PDF, DOC or DOCX, up to 10 MB
                  </span>
                </>
              )}
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={!title || !role || !file || uploadPending || addPending}
          className="mt-6 h-11 w-full rounded-xl bg-foreground text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {addPending ? "Saving..." : "Submit"}
        </button>
      </form>
    </ModalLayout>
  );
}
