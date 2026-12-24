import "server-only";

// Aparte de container.ts para que la API key de Vexxen nunca llegue al bundle del cliente.
import { SubmitContactMessageUseCase } from "@/application/submit-contact-message";
import { VexxenContactRepository } from "./vexxen-contact.repository";

export const submitContactMessageUseCase = new SubmitContactMessageUseCase(new VexxenContactRepository());
