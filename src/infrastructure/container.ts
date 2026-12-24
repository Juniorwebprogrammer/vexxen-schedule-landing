import { GetLandingContentUseCase } from "@/application/get-landing-content";
import { StaticContentRepository } from "./static-content.repository";

export const getLandingContentUseCase = new GetLandingContentUseCase(new StaticContentRepository());
