import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

export const API_KEY_HEADER = "x-api-key";

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

/**
 * Comprueba la API key contra CONTACT_API_KEY en tiempo constante.
 * Si la variable no está configurada se rechaza todo (fail closed).
 */
export function isValidApiKey(provided: string | null): boolean {
  const expected = process.env.CONTACT_API_KEY;
  if (!expected || !provided) return false;
  return timingSafeEqual(digest(provided), digest(expected));
}
