import "server-only";
import { ContactValidationError } from "@/domain/errors";
import type { ContactSubmissionResult } from "@/domain/types";
import { submitContactMessageUseCase } from "@/infrastructure/server-container";

// Campo trampa: está oculto en el formulario, así que solo lo rellenan bots.
const HONEYPOT_FIELD = "website";

/** Punto único de entrada del servidor para guardar un mensaje de contacto. */
export async function submitContact(body: unknown, userAgent?: string): Promise<ContactSubmissionResult> {
  // A un bot se le responde como si todo fuera bien, para no darle pistas.
  if (body && typeof body === "object" && (body as Record<string, unknown>)[HONEYPOT_FIELD]) return { ok: true };

  try {
    await submitContactMessageUseCase.execute(body, { userAgent });
    return { ok: true };
  } catch (error) {
    if (error instanceof ContactValidationError) {
      return { ok: false, reason: "validation", error: "Please check the form fields.", fieldErrors: error.fieldErrors };
    }
    console.error("Error al guardar el mensaje de contacto", error);
    return { ok: false, reason: "server", error: "We couldn't send your message. Please try again in a few minutes." };
  }
}
