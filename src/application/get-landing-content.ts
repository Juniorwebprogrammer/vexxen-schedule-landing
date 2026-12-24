import type { IContentRepository } from "@/domain/repositories";

export class GetLandingContentUseCase {
  constructor(private readonly repository: IContentRepository) {}

  execute() {
    return this.repository.getLandingContent();
  }
}
