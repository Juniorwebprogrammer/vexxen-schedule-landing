import type { ReactNode } from "react";
import type { ViewId } from "@/domain/types";
import agendaMobile from "../../assets/agenda-mobile.webp";
import agenda from "../../assets/agenda.webp";
import bookingDone from "../../assets/booking-done.webp";
import bookingService from "../../assets/booking-service.webp";
import bookingTime from "../../assets/booking-time.webp";
import clientMobile from "../../assets/client-mobile.webp";
import client from "../../assets/client.webp";
import waitingMobile from "../../assets/waiting-room-mobile.webp";
import waiting from "../../assets/waiting-room.webp";
import { Shot } from "./Shot";

const WIDE = "(min-width: 1024px) 860px, 100vw";

const bookingSteps = [
  { image: bookingService, label: "Pick a service", alt: "Booking page: choosing a service and a professional" },
  { image: bookingTime, label: "Pick a time", alt: "Booking page: free times on a day" },
  { image: bookingDone, label: "Request sent", alt: "Booking page: request confirmation" },
];

/** La reserva se hace desde el móvil: tres pantallas seguidas, con desplazamiento lateral si no caben. */
function Booking() {
  return (
    <ol className="flex snap-x snap-mandatory gap-4 overflow-x-auto p-4 sm:p-6">
      {bookingSteps.map((step, index) => (
        <li key={step.label} className="w-[68%] shrink-0 snap-center sm:w-auto sm:flex-1">
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <Shot src={step.image} alt={step.alt} sizes="(min-width: 640px) 270px, 68vw" />
          </div>
          <p className="mt-3 text-center text-xs font-bold text-muted">
            {index + 1} · {step.label}
          </p>
        </li>
      ))}
    </ol>
  );
}

export const productViews: Record<ViewId, () => ReactNode> = {
  agenda: () => <Shot src={agenda} mobile={agendaMobile} alt="Weekly view of the team calendar" sizes={WIDE} />,
  booking: Booking,
  waiting: () => (
    <Shot src={waiting} mobile={waitingMobile} alt="Waiting room with the next ticket and today's queue" sizes={WIDE} />
  ),
  clients: () => (
    <Shot src={client} mobile={clientMobile} alt="Client record with visit history and notes" sizes={WIDE} />
  ),
};
