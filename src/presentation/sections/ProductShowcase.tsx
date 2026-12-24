"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import type { ProductView } from "@/domain/types";
import { productViews } from "../components/product/ProductViews";
import { SectionIntro } from "../components/ui/SectionIntro";

const STEP: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

export function ProductShowcase({ views }: { views: ProductView[] }) {
  const [active, setActive] = useState(0);
  const view = views[active];
  const Screen = productViews[view.id];

  // Patrón de pestañas: las flechas cambian de pestaña y el tabulador salta al panel
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + views.length) % views.length;
    setActive(next);
    document.getElementById(`tab-${views[next].id}`)?.focus();
  }

  return (
    <section id="product" className="bg-white py-24 lg:py-28">
      <div className="shell">
        <SectionIntro
          eyebrow="02 — Inside the product"
          title={
            <>
              From booking <span className="accent-serif">to visit.</span>
            </>
          }
        >
          This is the calendar, the booking page, the waiting room and the client record. Screenshots of the app with a
          sample business.
        </SectionIntro>

        <div className="grid items-start gap-6 lg:grid-cols-[360px_1fr]">
          <div
            role="tablist"
            aria-label="Product views"
            onKeyDown={onKeyDown}
            className="grid grid-cols-2 gap-2 lg:block lg:border-t lg:border-line"
          >
            {views.map((item, index) => {
              const selected = index === active;
              const Arrow = selected ? ArrowUpRight : ArrowRight;
              return (
                <button
                  key={item.id}
                  id={`tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="product-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className={`flex w-full cursor-pointer items-start gap-4 rounded-xl border p-3 text-left transition-all lg:rounded-none lg:border-x-0 lg:border-t-0 lg:border-line lg:py-6 lg:pr-1 ${
                    selected ? "border-ink bg-mist lg:bg-transparent lg:pl-2.5" : "border-line lg:pl-0"
                  }`}
                >
                  <span aria-hidden className="hidden w-6 pt-1 font-mono text-xs text-muted lg:block">
                    0{index + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-extrabold lg:text-lg">{item.title}</span>
                    <span className="mt-2 hidden text-sm leading-6 text-muted lg:block">
                      {selected ? item.description : item.summary}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`hidden size-8 shrink-0 place-items-center rounded-full lg:grid ${selected ? "bg-ink text-white" : "border border-line"}`}
                  >
                    <Arrow className="size-4" />
                  </span>
                </button>
              );
            })}
          </div>

          <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${view.id}`} tabIndex={0} className="min-w-0">
            <div className="overflow-hidden rounded-3xl border border-line shadow-xl shadow-ink/5">
              <div className="relative flex items-center justify-center border-b border-line px-4 py-3">
                <div aria-hidden className="absolute left-4 hidden gap-1.5 sm:flex">
                  <span className="size-2 rounded-full bg-clay" />
                  <span className="size-2 rounded-full bg-ochre" />
                  <span className="size-2 rounded-full bg-moss" />
                </div>
                <p className="text-xs font-bold text-muted">App screenshot · {view.title}</p>
              </div>
              <div key={view.id} className="animate-rise bg-canvas">
                <Screen />
              </div>
            </div>
            <p className="mt-5 text-sm leading-6 text-muted lg:hidden">{view.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
