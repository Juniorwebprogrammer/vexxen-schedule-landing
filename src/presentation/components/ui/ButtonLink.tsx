import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

const variants = {
  dark: "bg-ink text-white hover:bg-ink-soft",
  accent: "bg-accent text-ink hover:bg-accent-strong",
  outline: "border border-ink/20 text-ink hover:border-ink",
};

type Props = ComponentProps<"a"> & { variant?: keyof typeof variants; arrow?: boolean };

export function ButtonLink({ variant = "dark", arrow = false, className = "", children, ...props }: Props) {
  return (
    <a
      className={`group inline-flex min-h-11.5 items-center justify-center gap-3 rounded-full px-5 text-sm font-bold transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </a>
  );
}
