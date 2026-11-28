import { Mic, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChatInputProps } from "../types";

export default function ChatInput({
  className,
  placeholder = "Ask anything",
}: ChatInputProps) {
  return (
    <div
      className={cn(
        "w-full max-w-2xl rounded-xl bg-sub-card border border-sidebar-border p-2 flex flex-col gap-2",
        className,
      )}
    >
      <input
        placeholder={placeholder}
        aria-label="Message"
        className="outline-none bg-transparent px-2 py-1 w-full"
      />
      <div className="flex justify-between items-center">
        <label
          aria-label="Upload resume"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-muted"
        >
          <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
          <Plus className="size-5" />
        </label>

        <button
          type="button"
          aria-label="Voice input"
          className="bg-accent text-accent-foreground w-7 h-7 flex justify-center items-center rounded-md"
        >
          <Mic className="size-4" />
        </button>
      </div>
    </div>
  );
}
