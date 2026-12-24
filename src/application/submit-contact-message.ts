import { ContactValidationError } from "@/domain/errors";
import type { IContactRepository } from "@/domain/repositories";
import type { ContactFieldErrors, ContactMessageInput } from "@/domain/types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  company: { max: 120 },
  message: { min: 10, max: 2000 },
} as const;

const asTrimmedString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** La misma validación en el navegador y en el servidor. */
export function validateContactMessage(raw: unknown): { input: ContactMessageInput; errors: ContactFieldErrors } {
  const data = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const input: ContactMessageInput = {
    name: asTrimmedString(data.name),
    email: asTrimmedString(data.email).toLowerCase(),
    company: asTrimmedString(data.company) || undefined,
    message: asTrimmedString(data.message),
  };

  const errors: ContactFieldErrors = {};
  const { name, email, company, message } = CONTACT_LIMITS;

  if (input.name.length < name.min) errors.name = "Please enter your name.";
  else if (input.name.length > name.max) errors.name = `Maximum ${name.max} characters.`;

  if (!EMAIL_PATTERN.test(input.email) || input.email.length > email.max) errors.email = "Please enter a valid email.";

  if (input.company && input.company.length > company.max) errors.company = `Maximum ${company.max} characters.`;

  if (input.message.length < message.min) errors.message = `Please write at least ${message.min} characters.`;
  else if (input.message.length > message.max) errors.message = `Maximum ${message.max} characters.`;

  return { input, errors };
}

export class SubmitContactMessageUseCase {
  constructor(private readonly repository: IContactRepository) {}

  async execute(raw: unknown, context: { userAgent?: string } = {}): Promise<string> {
    const { input, errors } = validateContactMessage(raw);
    if (Object.keys(errors).length > 0) throw new ContactValidationError(errors);

    return this.repository.save({ ...input, userAgent: context.userAgent?.slice(0, 300) });
  }
}
