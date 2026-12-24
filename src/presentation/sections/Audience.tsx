export function Audience({ audiences }: { audiences: string[] }) {
  return (
    <div className="border-y border-line bg-white">
      <div className="shell flex max-w-[1150px] flex-wrap items-center justify-center gap-x-10 gap-y-3 py-7 text-sm font-bold text-muted lg:justify-between">
        <p className="eyebrow w-full text-center text-ink lg:w-auto">For appointment-based businesses</p>
        {audiences.map((audience) => (
          <p key={audience}>{audience}</p>
        ))}
      </div>
    </div>
  );
}
