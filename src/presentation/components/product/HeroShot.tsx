import agendaMobile from "../../assets/agenda-mobile.webp";
import agenda from "../../assets/agenda-hero.webp";
import nextTurn from "../../assets/next-turn.webp";
import { Shot } from "./Shot";

export function HeroShot() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[10px_10px_0_var(--color-ink)] sm:shadow-[14px_14px_0_var(--color-ink)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div aria-hidden className="flex gap-2">
            <span className="size-2.5 rounded-full bg-clay" />
            <span className="size-2.5 rounded-full bg-ochre" />
            <span className="size-2.5 rounded-full bg-moss" />
          </div>
          <p className="eyebrow text-[0.65rem] text-muted">My calendar</p>
          <span aria-hidden className="w-13" />
        </div>
        <Shot
          src={agenda}
          mobile={agendaMobile}
          alt="Vexxen Schedule calendar with the team's appointments"
          sizes="(min-width: 1024px) 660px, 100vw"
          eager
        />
      </div>

      <div className="absolute -bottom-9 left-3 w-52 overflow-hidden rounded-2xl border-2 border-ink shadow-[5px_5px_0_var(--color-ink)] sm:-left-12 sm:w-72">
        <Shot src={nextTurn} alt="Waiting room card: next ticket to call, A-002" sizes="290px" eager />
      </div>
    </div>
  );
}
