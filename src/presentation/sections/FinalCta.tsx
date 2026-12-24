import { REGISTER_URL } from "@/config/site";
import { ButtonLink } from "../components/ui/ButtonLink";

export function FinalCta() {
  return (
    <section className="px-4 pt-4">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-accent px-5 py-24 text-center lg:py-32">
        <span aria-hidden className="absolute -left-40 -top-96 size-[68rem] rounded-full border border-ink/15" />
        <span aria-hidden className="absolute -right-60 top-10 size-[74rem] rounded-full border border-ink/15" />
        <div className="relative">
          <p className="eyebrow">Your time starts here</p>
          <h2 className="display mx-auto mt-7 max-w-4xl text-5xl sm:text-7xl lg:text-[7rem] lg:leading-[0.9]">
            Less time juggling appointments.
          </h2>
          <p className="mx-auto mt-8 max-w-lg leading-7 text-ink/70">
            Give your clients a place to book and your team a calendar to serve them from.
          </p>
          <ButtonLink href={REGISTER_URL} arrow className="mt-10">
            Start your free trial
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
