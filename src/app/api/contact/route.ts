import { submitContact } from "@/infrastructure/contact/submit-contact";
import { API_KEY_HEADER, isValidApiKey } from "@/infrastructure/security/api-key";

/**
 * Endpoint para integraciones servidor a servidor. Exige la cabecera x-api-key con el valor de CONTACT_API_KEY. El
 * formulario de la landing no lo usa: envía a través del Server Action de app/actions/contact.ts y nunca ve la clave.
 */
export async function POST(request: Request) {
  if (!isValidApiKey(request.headers.get(API_KEY_HEADER))) {
    return Response.json({ ok: false, error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const result = await submitContact(body, request.headers.get("user-agent") ?? undefined);
  const status = result.ok ? 201 : result.reason === "validation" ? 422 : 500;
  return Response.json(result, { status });
}
