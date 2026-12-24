export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
      <span
        aria-hidden
        className={`grid size-8 -rotate-6 place-items-center rounded-lg text-sm ${
          inverted ? "bg-accent text-ink" : "bg-ink text-accent"
        }`}
      >
        V
      </span>
      vexxen
    </span>
  );
}
