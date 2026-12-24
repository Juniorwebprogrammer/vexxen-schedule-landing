import { Check } from "lucide-react";
import { REGISTER_URL } from "@/config/site";
import { HeroShot } from "../components/product/HeroShot";
import { ButtonLink } from "../components/ui/ButtonLink";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Círculos concéntricos decorativos */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {[380, 290, 200].map((radius) => (
          <span
            key={radius}
            className="absolute right-20 top-[26rem] translate-x-1/2 -translate-y-1/2 rounded-full border border-line"
            style={{ width: radius * 2, height: radius * 2 }}
          />
        ))}
      </div>

      <div className="shell relative grid items-center gap-16 py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:py-23">
        <div className="animate-rise">
          <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-line px-3 py-2">
            <span aria-hidden className="size-2 rounded-full bg-moss" />
            Vexxen Schedule
          </p>
          <h1 className="display mt-9 text-[clamp(3.6rem,8vw,5.75rem)] leading-[0.9]">
            Your bookings. <span className="accent-serif block">All in one place.</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-8 text-muted">
            Stop jotting down appointments between calls and messages. Bring your team&apos;s calendar, online bookings and
            waiting room together in Vexxen Schedule.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={REGISTER_URL} variant="accent" arrow>
              Start your 30-day free trial
            </ButtonLink>
            <ButtonLink href="#product" variant="outline">
              See the product
            </ButtonLink>
          </div>
          <ul className="mt-7 flex flex-wrap gap-5 text-sm font-bold text-muted">
            {["24/7 online booking", "Email notifications"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden className="size-4" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-rise pb-8 pr-3 [animation-delay:120ms]">
          <HeroShot />
        </div>
      </div>
    </section>
  );
}
