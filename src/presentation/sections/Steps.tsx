import { ArrowRight } from "lucide-react";
import type { Step } from "@/domain/types";

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <section id="how-it-works" className="bg-ink py-24 text-white lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <p className="eyebrow text-accent">03 — No fuss</p>
          <h2 className="display mt-6 text-5xl sm:text-7xl lg:text-[4.8rem]">
            Open your bookings in <span className="accent-serif text-accent">three steps.</span>
          </h2>
        </div>
        <ol className="self-center border-t border-white/15">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-center gap-5 border-b border-white/15 py-8 sm:gap-10">
              <span aria-hidden className="font-mono text-xs text-mist/50">
                0{index + 1}
              </span>
              <div className="flex-1">
                <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">{step.title}</h3>
                <p className="mt-2 max-w-md leading-7 text-mist">{step.description}</p>
              </div>
              <span
                aria-hidden
                className={`hidden size-12 place-items-center rounded-full sm:grid ${index === 0 ? "bg-accent text-ink" : "border border-white/20"}`}
              >
                <ArrowRight className="size-4" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
