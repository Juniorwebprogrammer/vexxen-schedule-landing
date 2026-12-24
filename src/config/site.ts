export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "http://localhost:3004";

/** La app de Vexxen Schedule: se entra con Vexxen desde su login. */
export const APP_URL = "https://vexxen-schedule-app.vercel.app";
export const APP_LOGIN_URL = `${APP_URL}/login`;

/** Las cuentas se crean en Vexxen, que también gestiona la facturación, los términos y la privacidad. */
export const VEXXEN_URL = "https://vexxen-home.vercel.app";
export const REGISTER_URL = `${VEXXEN_URL}/`;
export const TERMS_URL = `${VEXXEN_URL}/legal/terms`;
export const PRIVACY_URL = `${VEXXEN_URL}/legal/privacy`;

export const SITE_NAME = "Vexxen Schedule";
export const SITE_TITLE = "Vexxen Schedule · Calendar, online booking and waiting room";
export const SITE_DESCRIPTION =
  "Your team's calendar, 24/7 online booking and the waiting room in one place. For hair salons, barbershops, beauty centres, clinics and practices.";
