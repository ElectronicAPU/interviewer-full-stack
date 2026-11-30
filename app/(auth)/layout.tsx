import Link from "next/link";
import { Check } from "lucide-react";
import Logo from "@/components/shared/logo";
import { SectionBackground } from "@/components/shared/section-background";
import { siteConfig } from "@/config/site";
import CurrentYear from "@/components/shared/current-year";

const POINTS = [
  "Questions based on your own resume",
  "Practise anytime, as many rounds as you want",
  "Feedback on every answer",
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[6fr_4fr]">
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-background p-10 lg:flex">
        <SectionBackground variant="dots" />

        <Link href="/" className="relative">
          <Logo onDark={false} />
        </Link>

        <div className="relative max-w-xl">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">
            Get grilled before the{" "}
            <span className="rounded-lg bg-accent px-2 text-accent-foreground">
              real one.
            </span>
          </h2>
          <ul className="mt-8 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm">
                <span className="grid size-5 place-items-center rounded-full bg-accent text-accent-foreground">
                  <Check className="size-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-muted-foreground">
          © <CurrentYear /> {siteConfig.company}. All rights reserved.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center p-6">
        <Link href="/" className="mb-8 lg:hidden">
          <Logo onDark={false} />
        </Link>
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
