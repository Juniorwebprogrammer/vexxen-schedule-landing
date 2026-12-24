import type { ContactFieldErrors } from "./types";

export class ContactValidationError extends Error {
  constructor(readonly fieldErrors: ContactFieldErrors) {
    super("Invalid contact message");
    this.name = "ContactValidationError";
  }
}
