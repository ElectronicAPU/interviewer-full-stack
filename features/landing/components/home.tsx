import { ArrowUpRight, FileText, MessagesSquare, Sparkles } from "lucide-react";
import ChatInput from "@/features/chat/components/chat-input";
// import { getIsAuth } from "@/helpers/get-auth";

const SUGGESTIONS = [
  "Frontend developer",
  "Behavioural round",
  "System design",
  "Fresher / first job",
];

const STEPS = [
  {
    icon: FileText,
    title: "Upload your resume",
    text: "PDF or Word. Grill reads your projects, skills and experience.",
  },
  {
    icon: MessagesSquare,
    title: "Get grilled",
    text: "Answer questions an interviewer would actually ask about you.",
  },
  {
    icon: Sparkles,
    title: "Improve every answer",
    text: "See what was strong, what was vague, and how to say it better.",
  },
];

export default function Landing() {
  // const isAuth = getIsAuth()


  return (
    <section className="relative isolate flex min-h-full flex-col items-center justify-center overflow-hidden rounded-2xl px-4 py-16">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        style={{
          backgroundImage:
            "radial-gradient(var(--border) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-1/3 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl"
      />

      <div className="flex w-full max-w-2xl flex-col items-center text-center">
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-6xl">
          Get grilled before
          <br />
          the{" "}
          <span className="relative inline-block">
            <span className="relative z-10 px-1">real one.</span>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-1 -z-0 h-[45%] -rotate-1 rounded-md bg-accent"
            />
          </span>
        </h1>

        <p className="mt-5 max-w-md text-base text-muted-foreground text-pretty sm:text-lg">
          Upload your resume and practise with an AI interviewer that asks about{" "}
          <span className="text-foreground">your</span> projects, not generic
          questions.
        </p>

        <ChatInput
          className="mt-10 bg-card shadow-lg shadow-black/5"
          placeholder="Upload your resume with + or ask anything"
        />

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {SUGGESTIONS.map((label) => (
            <button
              key={label}
              type="button"
              className="group inline-flex items-center gap-1 rounded-full border border-border bg-card/60 px-3 py-1.5 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-foreground/20 hover:text-foreground"
            >
              {label}
              <ArrowUpRight className="size-3.5 opacity-0 -translate-x-1 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-20 grid w-full max-w-4xl gap-3 sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <div
            key={step.title}
            className="group rounded-2xl border border-border bg-card/70 p-5 text-left backdrop-blur transition-colors hover:border-foreground/20"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="grid size-9 place-items-center rounded-lg bg-sub-card transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <step.icon className="size-4" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                0{i + 1}
              </span>
            </div>
            <h3 className="font-medium">{step.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
