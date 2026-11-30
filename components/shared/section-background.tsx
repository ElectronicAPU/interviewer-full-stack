type SectionBackgroundProps = {
  variant: "grid" | "dots" | "columns" | "diagonal" | "rings" | "crosshatch";
};

const PATTERNS = {
  grid: {
    className: "absolute inset-0 opacity-[0.10]",
    style: {
      backgroundImage:
        "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
      backgroundSize: "64px 64px",
    },
    fade: "radial-gradient(ellipse at 50% 0%, transparent 25%, var(--color-background) 80%)",
  },
  dots: {
    className: "absolute inset-0 opacity-[0.16]",
    style: {
      backgroundImage:
        "radial-gradient(var(--color-primary) 1px, transparent 1px)",
      backgroundSize: "26px 26px",
    },
    fade: "radial-gradient(ellipse at 80% 15%, transparent 15%, var(--color-background) 72%)",
  },
  columns: {
    className: "absolute inset-0 opacity-[0.12]",
    style: {
      backgroundImage:
        "repeating-linear-gradient(90deg, var(--color-primary) 0 1px, transparent 1px 120px)",
    },
    fade: "linear-gradient(180deg, var(--color-background) 0%, transparent 25%, transparent 75%, var(--color-background) 100%)",
  },
  diagonal: {
    className: "absolute inset-0 opacity-[0.09]",
    style: {
      backgroundImage:
        "repeating-linear-gradient(45deg, var(--color-primary) 0 1px, transparent 1px 14px)",
    },
    fade: "linear-gradient(180deg, var(--color-background) 0%, transparent 30%, transparent 70%, var(--color-background) 100%)",
  },
  rings: {
    className:
      "absolute top-1/2 left-1/2 h-[70rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.13]",
    style: {
      backgroundImage:
        "repeating-radial-gradient(circle, var(--color-primary) 0 1px, transparent 1px 72px)",
    },
    fade: "radial-gradient(ellipse at 50% 50%, transparent 20%, var(--color-background) 74%)",
  },
  crosshatch: {
    className: "absolute inset-0 opacity-[0.08]",
    style: {
      backgroundImage:
        "repeating-linear-gradient(45deg, var(--color-primary) 0 1px, transparent 1px 22px), repeating-linear-gradient(-45deg, var(--color-primary) 0 1px, transparent 1px 22px)",
    },
    fade: "radial-gradient(ellipse at 30% 40%, transparent 18%, var(--color-background) 76%)",
  },
};

export function SectionBackground({ variant }: SectionBackgroundProps) {
  const pattern = PATTERNS[variant];

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className={pattern.className} style={pattern.style} />
      <div className="absolute inset-0" style={{ background: pattern.fade }} />
    </div>
  );
}
