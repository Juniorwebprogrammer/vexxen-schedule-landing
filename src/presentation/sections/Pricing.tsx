import { REGISTER_URL } from "@/config/site";
import type { Plan, PlanId, PlanLimit } from "@/domain/types";
import { ButtonLink } from "../components/ui/ButtonLink";

const columnStyle: Record<PlanId, string> = {
  trial: "bg-sage",
  individual: "bg-mist",
  team: "bg-mist",
  business: "bg-ink text-white",
};

const numberFormat = new Intl.NumberFormat("en-US");

const format = (value: number | boolean) =>
  typeof value === "boolean" ? (value ? "Yes" : "No") : numberFormat.format(value);

function Price({ plan }: { plan: Plan }) {
  return (
    <p className="mt-1 text-3xl font-extrabold tracking-tight">
      {plan.monthlyPrice === null ? "Free" : `€${plan.monthlyPrice}`}
      {plan.monthlyPrice !== null && <span className="ml-1 text-sm font-bold opacity-70">/month</span>}
    </p>
  );
}

function PlanButton({ plan }: { plan: Plan }) {
  // La cuenta se crea en Vexxen, que es donde se contrata el plan
  const label = plan.monthlyPrice === null ? "Try it free" : "Get started";
  return (
    <ButtonLink
      href={REGISTER_URL}
      variant={plan.id === "business" ? "accent" : "dark"}
      aria-label={`${label}: ${plan.name}`}
      className="w-full whitespace-nowrap max-lg:px-2 max-lg:text-xs"
    >
      {label}
    </ButtonLink>
  );
}

export function Pricing({ plans, limits }: { plans: Plan[]; limits: PlanLimit[] }) {
  return (
    <section id="pricing" className="bg-white py-24 lg:py-28">
      <div className="shell text-center">
        <p className="eyebrow">04 — Clear pricing</p>
        <h2 className="display mx-auto mt-5 max-w-2xl text-5xl sm:text-7xl lg:text-[5rem]">
          A plan for <span className="accent-serif">every calendar.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-7 text-muted">
          Start with a 30-day trial, or compare plans by how many people take appointments, how many you handle and what
          your front desk needs.
        </p>
      </div>

      {/* Tabla en pantallas anchas */}
      <div className="shell mt-14 hidden max-w-[1148px] md:block">
        <div className="overflow-hidden rounded-3xl border border-line">
          <table className="w-full table-fixed border-collapse text-center text-sm">
            <caption className="sr-only">Monthly price and limits of each plan</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[28%] bg-canvas px-5 py-6 text-left font-bold">
                  Plan limits
                </th>
                {plans.map((plan) => (
                  <th key={plan.id} scope="col" className={`px-3 py-6 ${columnStyle[plan.id]}`}>
                    <p className="font-bold">{plan.name}</p>
                    <Price plan={plan} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {limits.map((limit) => (
                <tr key={limit.label} className="border-t border-line">
                  <th scope="row" className="px-5 py-4 text-left font-bold">
                    {limit.label}
                  </th>
                  {plans.map((plan) => (
                    <td key={plan.id} className={`px-3 py-4 font-extrabold ${plan.id === "business" ? "bg-mist/50" : ""}`}>
                      {format(limit.values[plan.id])}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-line">
                <td />
                {plans.map((plan) => (
                  <td key={plan.id} className={`p-3 ${plan.id === "business" ? "bg-mist/50" : ""}`}>
                    <PlanButton plan={plan} />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Tarjetas en móvil: una tabla de cinco columnas no cabe */}
      <div className="shell mt-10 space-y-5 md:hidden">
        {plans.map((plan) => (
          <article key={plan.id} className="overflow-hidden rounded-3xl border border-line">
            <div className={`p-5 ${columnStyle[plan.id]}`}>
              <h3 className="font-bold">{plan.name}</h3>
              <Price plan={plan} />
              <p className="mt-1 text-sm opacity-80">{plan.audience}</p>
            </div>
            <dl className="divide-y divide-line px-5 text-sm">
              {limits.map((limit) => (
                <div key={limit.label} className="flex justify-between gap-4 py-3">
                  <dt>{limit.label}</dt>
                  <dd className="font-extrabold">{format(limit.values[plan.id])}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-line p-4">
              <PlanButton plan={plan} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
