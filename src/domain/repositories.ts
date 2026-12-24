import type { ContactMessage, LandingContent } from "./types";

export interface IContentRepository {
  getLandingContent(): Promise<LandingContent>;
}

export interface IContactRepository {
  /** Guarda el mensaje y devuelve su identificador. */
  save(message: ContactMessage): Promise<string>;
}
