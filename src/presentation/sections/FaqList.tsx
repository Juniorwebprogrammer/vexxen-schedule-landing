import { ChevronDown } from "lucide-react";
import type { Faq } from "@/domain/types";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <section id="faq" className="border-t border-line py-24 lg:py-32">
      <div className="shell grid max-w-[1148px] gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <p className="eyebrow">05 — Questions</p>
          <h2 className="display mt-7 max-w-sm text-5xl sm:text-7xl lg:text-[5rem]">
            What you might be <span className="accent-serif">wondering.</span>
          </h2>
          <p className="mt-6 text-sm text-muted">
            Still have a question?{" "}
            <a href="#contact" className="border-b-2 border-ink font-bold text-ink">
              Let&apos;s talk.
            </a>
          </p>
        </div>
        <div className="self-start border-t border-ink/15">
          {faqs.map((faq) => (
            <details key={faq.question} name="faq" className="group border-b border-ink/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-6 leading-7 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
