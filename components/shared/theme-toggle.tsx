import { type LucideIcon, Moon, MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type Theme = {
  value: string;
  icon: LucideIcon;
  label: string;
  active?: string;
};

const THEMES: Theme[] = [
  {
    value: "light",
    icon: Sun,
    label: "Light",
    active:
      "in-[.light]:bg-card in-[.light]:text-foreground in-[.light]:shadow-xs",
  },
  {
    value: "dark",
    icon: Moon,
    label: "Dark",
    active:
      "in-[.dark]:bg-card in-[.dark]:text-foreground in-[.dark]:shadow-xs",
  },
  {
    value: "dim",
    icon: MoonStar,
    label: "Dim",
    active: "in-[.dim]:bg-card in-[.dim]:text-foreground in-[.dim]:shadow-xs",
  },
] as const;

export default function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme();

  return (
    <>
      <div className={className}>
        <div className="flex gap-2 bg-sub-card py-1 px-1 rounded-lg">
          {THEMES.map((theme) => (
            <button
              key={theme.value}
              onClick={() => setTheme(theme.value)}
              className={cn(
                "grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:text-foreground",
                theme.active,
              )}
            >
              <theme.icon className="text-muted-foreground w-4 h-4" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
