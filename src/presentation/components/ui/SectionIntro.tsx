import type { ReactNode } from "react";

/** Cabecera partida: titular a la izquierda y entradilla alineada abajo a la derecha. */
export function SectionIntro({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-4 max-w-xl text-5xl sm:text-7xl lg:text-[5rem]">{title}</h2>
      </div>
      <p className="max-w-lg text-lg leading-8 text-muted">{children}</p>
    </div>
  );
}
