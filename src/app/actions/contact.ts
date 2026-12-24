"use server";

import { headers } from "next/headers";
import type { ContactSubmissionResult } from "@/domain/types";
import { submitContact } from "@/infrastructure/contact/submit-contact";

/**
 * Server Action del formulario de contacto. Se ejecuta solo en el servidor y Next.js rechaza las invocaciones cuyo
 * Origin no coincide con el Host, así que no puede llamarse desde otra web.
 */
export async function sendContactMessage(input: unknown): Promise<ContactSubmissionResult> {
  const userAgent = (await headers()).get("user-agent") ?? undefined;
  return submitContact(input, userAgent);
}
