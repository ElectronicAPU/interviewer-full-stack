"use client";
import { useEffect, useId } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type ModalLayoutProps = {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  maxWidth?: string;
  clickOutside?: boolean;
  showCloseButton?: boolean;
  hideScrollbar?: boolean;
  hideHeader?: boolean;
  children: React.ReactNode;
};

export function ModalLayout({
  open,
  onClose,
  title,
  description,
  actions,
  maxWidth = "max-w-xl",
  clickOutside = true,
  showCloseButton = true,
  hideScrollbar = false,
  hideHeader = false,
  children,
}: ModalLayoutProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleClickOutside = (e: React.MouseEvent) => {
    if (clickOutside && e.target === e.currentTarget) onClose();
  };

  return (
    <div
      onMouseDown={handleClickOutside}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity duration-200 starting:opacity-0"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "flex max-h-[92svh] w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xl",
          maxWidth,
        )}
      >
        {hideHeader ? (
          <h2 id={titleId} className="sr-only">{title}</h2>
        ) : (
          <div className="flex items-start justify-between gap-4 px-6 pt-6">
            <div className="min-w-0">
              <h2 id={titleId} className="truncate text-lg font-semibold">{title}</h2>
              {description && (
                <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {actions}
              {showCloseButton && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sub-card hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>
        )}

        <div className={cn("min-h-0 flex-1 overflow-y-auto p-6", hideScrollbar && "no-scrollbar")}>
          {children}
        </div>
      </div>
    </div>
  );
}
