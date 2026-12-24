import "server-only";

import type { IContactRepository } from "@/domain/repositories";
import type { ContactMessage } from "@/domain/types";

/** Lo que se espera a Vexxen antes de dar el envío por fallido. */
const TIMEOUT_MS = 10_000;

/**
 * Los mensajes de contacto se guardan en Vexxen (vexxen-home), junto a los de las demás landings y los del panel, y
 * se revisan desde Vexxen Administrator. La landing se identifica con su cliente de Vexxen (VEXXEN_CLIENT_ID y
 * VEXXEN_API_KEY, solo en el servidor): así Vexxen sabe de qué landing y de qué producto es cada lead.
 */
export class VexxenContactRepository implements IContactRepository {
  async save(message: ContactMessage): Promise<string> {
    const { baseUrl, clientId, apiKey } = vexxenConfig();
    const response = await fetch(`${baseUrl}/api/contact-requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-client-id": clientId, "x-api-key": apiKey },
      body: JSON.stringify({
        name: message.name,
        email: message.email,
        company: message.company || null,
        message: message.message,
        userAgent: message.userAgent ?? null,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Vexxen no ha aceptado el mensaje de contacto (${response.status})`);
    }
    const body = (await response.json()) as { id?: unknown };
    return String(body.id);
  }
}

function vexxenConfig() {
  const baseUrl = process.env.VEXXEN_BASE_URL?.replace(/\/+$/, "");
  const clientId = process.env.VEXXEN_CLIENT_ID;
  const apiKey = process.env.VEXXEN_API_KEY;
  if (!baseUrl || !clientId || !apiKey) {
    throw new Error("Faltan las variables de entorno VEXXEN_BASE_URL, VEXXEN_CLIENT_ID o VEXXEN_API_KEY");
  }
  return { baseUrl, clientId, apiKey };
}
