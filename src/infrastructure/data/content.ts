// Todo el texto de la landing (en inglés). Los datos salen de lo que hace la app (vexxen-schedule);
// si algo cambia allí, se cambia aquí.
import { APP_LOGIN_URL, PRIVACY_URL, REGISTER_URL, TERMS_URL, VEXXEN_URL } from "@/config/site";
import type { LandingContent } from "@/domain/types";

export const content: LandingContent = {
  navigation: [
    { label: "Product", href: "#product" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  audiences: ["Hair salons", "Barbershops", "Beauty centres", "Clinics and practices"],

  features: [
    {
      id: "booking",
      title: "Your business, open for bookings 24/7",
      description:
        "Share your own booking page. Your clients pick the service, the professional and a free slot within your opening hours.",
    },
    {
      id: "emails",
      title: "Fewer calls, fewer messages",
      description:
        "Send automatic confirmations and reminders by email. Every client can change or cancel their appointment from a link.",
    },
    {
      id: "team",
      title: "Your team, in sync",
      description: "See the whole team's calendar and manage each professional's working hours, holidays and time off.",
    },
    {
      id: "reception",
      title: "A front desk that knows who's next",
      description:
        "Check people in with a QR code, manage the queue and serve walk-ins too. The public screen calls by ticket number, not by name.",
    },
  ],

  views: [
    {
      id: "agenda",
      title: "Calendar",
      summary: "Your week, clear at a glance",
      description:
        "Week, day or list view. Assign appointments across the team, confirm or reschedule them and note what happened on each visit.",
    },
    {
      id: "booking",
      title: "Booking page",
      summary: "Your own page, open around the clock",
      description:
        "Clients choose service, professional, day and time. Set the price and length of each service and add your own questions to the form.",
    },
    {
      id: "waiting",
      title: "Waiting room",
      summary: "From arrival to turn, no names",
      description:
        "Get QR arrivals, add walk-ins and call people in turn. On the Business plan, the public screen shows ticket numbers, not names.",
    },
    {
      id: "clients",
      title: "Team and clients",
      summary: "Every visit on file",
      description:
        "Keep the history and notes of every visit. Separate owner, admin and staff access, with two-step verification and control of open sessions.",
    },
  ],

  steps: [
    {
      title: "Set your hours",
      description: "Choose who takes appointments and when. Add holidays and time off to keep availability accurate.",
    },
    {
      title: "Add your services",
      description: "Give each service a length and a price. Add your own questions to the booking form.",
    },
    {
      title: "Share your page",
      description: "Clients book at any time and get their confirmation and reminder by email.",
    },
  ],

  plans: [
    { id: "trial", name: "30-day trial", monthlyPrice: null, audience: "Try it with your own calendar" },
    { id: "individual", name: "Individual", monthlyPrice: 12, audience: "If you work on your own" },
    { id: "team", name: "Team", monthlyPrice: 29, audience: "Several professionals and a waiting room" },
    { id: "business", name: "Business", monthlyPrice: 59, audience: "Front desk with queue screens" },
  ],

  planLimits: [
    { label: "Professionals taking appointments", values: { trial: 1, individual: 1, team: 5, business: 15 } },
    { label: "User accounts (front desk included)", values: { trial: 2, individual: 2, team: 8, business: 25 } },
    { label: "Appointments per month", values: { trial: 100, individual: 300, team: 1500, business: 4500 } },
    { label: "Email reminders", values: { trial: true, individual: true, team: true, business: true } },
    { label: "Waiting room and QR", values: { trial: false, individual: false, team: true, business: true } },
    { label: "Queue screens", values: { trial: 0, individual: 0, team: 0, business: 3 } },
  ],

  faqs: [
    {
      question: "What does the 30-day trial include?",
      answer:
        "One professional taking appointments, 2 user accounts, up to 100 appointments a month and email reminders. The waiting room, QR check-in and queue screens are not included.",
    },
    {
      question: "Can my clients choose who they book with?",
      answer:
        "Yes, you decide whether the booking page lets them pick a professional. Anyone without a preference can book without choosing.",
    },
    {
      question: "Can they change or cancel their appointments?",
      answer: "Yes, from the link they get by email, up to the minimum notice you set for your business.",
    },
    {
      question: "Which plans include the waiting room and QR check-in?",
      answer: "Team and Business. Queue screens (up to 3) come with the Business plan.",
    },
    {
      question: "Which languages is it available in?",
      answer: "Vexxen Schedule is available in English and Spanish.",
    },
  ],

  footer: [
    {
      title: "Product",
      links: [
        { label: "Product tour", href: "#product" },
        { label: "How it works", href: "#how-it-works" },
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Contact", href: "#contact" },
        { label: "FAQ", href: "#faq" },
        { label: "Sign in", href: APP_LOGIN_URL },
        { label: "Sign up", href: REGISTER_URL },
        { label: "Vexxen account", href: VEXXEN_URL },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms of service", href: TERMS_URL },
        { label: "Privacy policy", href: PRIVACY_URL },
      ],
    },
  ],
};
