export interface Link {
  label: string;
  href: string;
}

export type FeatureId = "booking" | "emails" | "team" | "reception";

export interface Feature {
  id: FeatureId;
  title: string;
  description: string;
}

export type ViewId = "agenda" | "booking" | "waiting" | "clients";

export interface ProductView {
  id: ViewId;
  title: string;
  summary: string;
  description: string;
}

export interface Step {
  title: string;
  description: string;
}

export type PlanId = "trial" | "individual" | "team" | "business";

export interface Plan {
  id: PlanId;
  name: string;
  /** null = gratis. */
  monthlyPrice: number | null;
  audience: string;
}

export interface PlanLimit {
  label: string;
  /** true/false se pintan como "Sí"/"No". */
  values: Record<PlanId, number | boolean>;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface FooterColumn {
  title: string;
  links: Link[];
}

export interface LandingContent {
  navigation: Link[];
  audiences: string[];
  features: Feature[];
  views: ProductView[];
  steps: Step[];
  plans: Plan[];
  planLimits: PlanLimit[];
  faqs: Faq[];
  footer: FooterColumn[];
}

export interface ContactMessageInput {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface ContactMessage extends ContactMessageInput {
  userAgent?: string;
}

export type ContactField = keyof ContactMessageInput;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactSubmissionResult =
  | { ok: true }
  | { ok: false; reason: "validation" | "server"; error: string; fieldErrors?: ContactFieldErrors };
