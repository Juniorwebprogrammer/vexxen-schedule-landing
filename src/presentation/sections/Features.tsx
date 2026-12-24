import { CalendarDays, Mail, Sparkle, Users, type LucideIcon } from "lucide-react";
import type { StaticImageData } from "next/image";
import type { Feature, FeatureId } from "@/domain/types";
import emailConfirmation from "../assets/email-confirmation.webp";
import publicScreen from "../assets/public-screen.webp";
import team from "../assets/team.webp";
import timeSlots from "../assets/time-slots.webp";
import { Shot } from "../components/product/Shot";
import { SectionIntro } from "../components/ui/SectionIntro";

interface Look {
  icon: LucideIcon;
  card: string;
  iconBox: string;
  text: string;
  /** Un trozo real de la app que ilustra la tarjeta. */
  shot: { image: StaticImageData; alt: string; frame: string };
}

const looks: Record<FeatureId, Look> = {
  booking: {
    icon: CalendarDays,
    card: "bg-ink-soft text-white lg:col-span-7",
    iconBox: "bg-accent text-ink",
    text: "text-mist",
    shot: { image: timeSlots, alt: "Time slots on the booking page", frame: "max-w-sm bg-white p-4" },
  },
  emails: {
    icon: Mail,
    card: "bg-mist border border-ink/10 lg:col-span-5",
    iconBox: "bg-white/60",
    text: "text-muted",
    shot: {
      image: emailConfirmation,
      alt: "Appointment confirmed email with a button to change or cancel it",
      frame: "mx-auto max-w-72",
    },
  },
  team: {
    icon: Users,
    card: "bg-sand border border-ink/10 lg:col-span-5",
    iconBox: "bg-white/60",
    text: "text-muted",
    shot: { image: team, alt: "Team list with each person's role", frame: "bg-white" },
  },
  reception: {
    icon: Sparkle,
    card: "bg-sage border border-ink/10 lg:col-span-7",
    iconBox: "bg-accent",
    text: "text-muted",
    shot: { image: publicScreen, alt: "Public waiting room screen showing ticket numbers", frame: "max-w-lg" },
  },
};

export function Features({ features }: { features: Feature[] }) {
  return (
    <section id="features" className="shell py-24 lg:py-36">
      <SectionIntro
        eyebrow="01 — Everything in its place"
        title={
          <>
            Your calendar shouldn&apos;t <span className="accent-serif">give you work.</span>
          </>
        }
      >
        From the moment a client picks a slot to the moment you call them at the desk. Your team knows what&apos;s booked,
        who has arrived and who&apos;s next.
      </SectionIntro>

      <div className="grid gap-4 lg:grid-cols-12">
        {features.map((feature, index) => {
          const look = looks[feature.id];
          const Icon = look.icon;
          return (
            <article key={feature.id} className={`relative flex flex-col rounded-3xl p-7 sm:p-8 ${look.card}`}>
              <span aria-hidden className="absolute right-7 top-7 font-mono text-xs opacity-50">
                0{index + 1}
              </span>
              <span className={`grid size-11 place-items-center rounded-xl ${look.iconBox}`}>
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-6 max-w-md text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl">{feature.title}</h3>
              <p className={`mt-4 max-w-md text-sm leading-6 ${look.text}`}>{feature.description}</p>
              <div className="mt-auto pt-8">
                <div className={`overflow-hidden rounded-2xl border border-ink/10 ${look.shot.frame}`}>
                  <Shot src={look.shot.image} alt={look.shot.alt} sizes="(min-width: 1024px) 520px, 90vw" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
