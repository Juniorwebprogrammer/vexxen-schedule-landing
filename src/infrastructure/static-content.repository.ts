import type { IContentRepository } from "@/domain/repositories";
import { content } from "./data/content";

export class StaticContentRepository implements IContentRepository {
  async getLandingContent() {
    return content;
  }
}
