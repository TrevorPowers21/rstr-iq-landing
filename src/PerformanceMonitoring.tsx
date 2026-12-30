import { ArrowRight, CheckCircle2, Dumbbell, HeartPulse, Mail, MapPin, MessageCircle, Phone, Salad } from "lucide-react";
import { Footer, Nav, TAP } from "./App";

// ─── Config ─────────────────────────────────────────────────────────────────
// Prices live on the sign-up page only. Don't repeat them here: two copies is
// how the site and the quotes drifted apart before.
const PLANS_URL = "https://player.rstriq.com/plans";
const LOGIN_URL = "https://player.rstriq.com/login";
const WILL = { email: "will.barker@rstriq.com", phone: "501-766-4367" };

const mailto = (subject: string, fields: string[]) =>
  `mailto:${WILL.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fields.map((f) => `${f}: `).join("\n\n"))}`;

const CONSULTATION_EMAIL = mailto("Performance Monitoring consultation", [
  "Athlete name and age",
  "Sport, position, and competitive level",
  "Location and performance goals",
  "Current wearable and training program",
  "Current injury or participation limitations",
  "Preferred 6-month or 12-month membership",
  "Remote or in-person onboarding",
  "Parent or guardian contact (athletes under 18)",
  "Typical availability and anything else",
]);

const TEAM_EMAIL = mailto("Performance Monitoring for a team or agency", [
  "Organization or agency",
  "Your name and role",
  "Number of athletes",
  "Sport and competitive level",
  "Location",
  "Desired start date",
  "Remote, on-site, or hybrid support",
  "Primary performance goals",
]);

// ─── Data ───────────────────────────────────────────────────────────────────
const SYSTEM = [
  {
    icon: Dumbbell,
    title: "Training",
    description: "Customized strength, conditioning, throwing, mobility, and recovery sessions, adjusted as training load changes.",
  },
  {
    icon: HeartPulse,
    title: "Readiness",
    description: "Sleep, wellness, workload, calorie expenditure, and workout data guide training load and recovery.",
  },
  {
    icon: Salad,
    title: "Nutrition",
    description: "Individual calorie and macronutrient targets, matched to training needs and end goals.",
  },
  {
    icon: MessageCircle,
    title: "Coaching",
    description: "Message about exercises, schedules, or program changes. Calls typically happen every week or every other week.",
  },
];

const APP_FEATURES = [
  "Daily view of readiness, recovery, calorie availability, and assigned training",
  "Weekly schedule for lifting, throwing, conditioning, mobility, and recovery",
  "Nutrition tracking with individual calorie and macronutrient targets",
  "Coach messaging for questions and program adjustments",
];

const ASSESSMENTS = [
  {
    title: "In person",
    description: "A two-hour baseline at the performance lab in North Little Rock. It may include:",
    items: [
      "DARI Motion functional movement screening",
      "Mobility and range of motion",
      "Conditioning and athleticism testing",
      "Pitching biomechanics and throwing motion",
      "Ground force technology",
      "TrackMan data capture",
    ],
  },
  {
    title: "Fully remote",
    description: "A guided process from wherever you train, at the same membership price:",
    items: [
      "Functional movement screening by phone camera",
      "Recorded throwing-motion review",
      "Nutrition and eating audit",
      "Wearable connection",
      "At least one hour of onboarding calls",
    ],
  },
];

const TEAM = [
  {
    name: "Will Barker, CSCS",
    initials: "WB",
    role: "Performance Director",
    bio: "Former collegiate pitcher, and former assistant strength and conditioning coach for LSU Baseball during its 2023 national championship season. Will oversees programming, training-load decisions, athlete communication, calls, and performance review.",
  },
  {
    name: "Dr. Andrew Usher",
    initials: "AU",
    role: "Exercise physiologist and performance nutritionist",
    bio: "Published NIRS researcher who partners with RSTR IQ on advanced player monitoring and research-backed performance methods for baseball. He guides monitoring methodology and nutrition, and consults on complex cases.",
  },
];

const FAQ = [
  {
    q: "Is this only for baseball players?",
    a: "No. Baseball is the primary focus, including high school, collegiate, and professional players, but assessment and programming can be set up for other sports.",
  },
  {
    q: "Can everything be completed remotely?",
    a: "Yes. Remote onboarding, delivery, monitoring, check-ins, messaging, and coaching are included at the same price.",
  },
  {
    q: "Is a wearable required?",
    a: "No, but it gives the best view of sleep, calorie expenditure, workload, and recovery. We integrate with Polar Loop, WHOOP, Oura Ring, and Garmin.",
  },
  {
    q: "How long is a membership?",
    a: "6 or 12 months, paid monthly. Athletes commit to the full term, and memberships may be paused for approved extenuating circumstances.",
  },
  {
    q: "What happens when the term ends?",
    a: "It does not renew automatically. You review progress with the team and decide whether to continue.",
  },
  {
    q: "How old do athletes need to be?",
    a: "14 or older. A parent or guardian completes enrollment for athletes under 18.",
  },
];

// ─── Page ───────────────────────────────────────────────────────────────────
const sub = { color: "var(--color-text-sub)" };
const muted = { color: "var(--color-text-muted)" };
const primaryButton =
  "inline-flex items-center justify-center gap-2 border-2 border-action bg-action text-action-text font-heading font-semibold text-xl px-8 py-4 rounded hover:bg-action-hover hover:border-action-hover transition-colors duration-200 tracking-wide";
const secondaryButton =
  "inline-flex items-center justify-center gap-2 border-2 border-action-border text-link font-heading font-semibold text-xl px-8 py-4 rounded hover:border-gold-hover hover:text-gold-hover transition-colors duration-200 tracking-wide";

function Check({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-base leading-relaxed" style={sub}>
      <CheckCircle2 size={18} className="mt-1 shrink-0" style={{ color: "var(--color-gold)" }} />
      {children}
    </li>
  );
}

export default function PerformanceMonitoring() {
  return (
    <div className="min-h-screen font-body theme-bg">
      <Nav cta={{ href: PLANS_URL, label: "See Plans" }} />
      <main>
        <section className="pt-40 pb-24 sm:pt-48 sm:pb-28">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-8">
              Performance Monitoring
              <br />
              <span className="gold-gradient">Built Around the Athlete</span>
            </h1>
            <p className="text-xl sm:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed text-balance" style={sub}>
              Training, readiness, nutrition, and direct coaching in one plan. At the RSTR IQ performance lab, fully remote, or a mix of both.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={PLANS_URL} className={primaryButton}>
                See plans and pricing <ArrowRight size={20} />
              </a>
              <a href="#consultation" className={secondaryButton}>
                Talk to a coach first
              </a>
            </div>
            <p className="mt-8 text-base" style={muted}>
              Already a member?{" "}
              <a href={LOGIN_URL} className={`${TAP} text-link underline underline-offset-2 hover:text-gold-hover transition-colors duration-200`}>
                Log in
              </a>
            </p>
          </div>
        </section>

        <section className="py-24 section-divider" style={{ background: "var(--color-bg-mid)" }}>
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-center mb-6">Four parts, adjusted every week</h2>
            <p className="text-xl text-center max-w-2xl mx-auto mb-14 text-balance" style={muted}>
              Your coach reviews current training and recovery information each week and updates the plan.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {SYSTEM.map((part) => (
                <div key={part.title} className="card-border rounded-lg p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded flex items-center justify-center" style={{ background: "var(--color-gold-tint)" }}>
                      <part.icon size={20} style={{ color: "var(--color-gold)" }} />
                    </div>
                    <h3 className="font-heading text-2xl font-semibold">{part.title}</h3>
                  </div>
                  <p className="text-base leading-relaxed" style={sub}>
                    {part.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 section-divider">
          <div className="max-w-6xl mx-auto px-6 grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            <div>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-6 text-balance">Your plan, in the player app</h2>
              <p className="text-xl leading-relaxed" style={sub}>
                A coach responds within one business day, Monday through Friday, excluding holidays. Support hours are 8:00 a.m. to 5:00 p.m. Central.
              </p>
            </div>
            <ul className="space-y-4">
              {APP_FEATURES.map((f) => (
                <Check key={f}>{f}</Check>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-24 section-divider" style={{ background: "var(--color-bg-mid)" }}>
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-center mb-6">Every membership starts with an assessment</h2>
            <p className="text-xl text-center max-w-3xl mx-auto mb-14 text-balance" style={muted}>
              A 12‑month membership includes 4 assessments and a 6‑month membership includes 2, counting your first. Unused assessments expire at the end of the term.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {ASSESSMENTS.map((a) => (
                <div key={a.title} className="card-border rounded-lg p-8">
                  <h3 className="font-heading text-2xl font-semibold mb-3">{a.title}</h3>
                  <p className="text-base leading-relaxed mb-5" style={sub}>
                    {a.description}
                  </p>
                  <ul className="space-y-2.5">
                    {a.items.map((item) => (
                      <Check key={item}>{item}</Check>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 section-divider">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-center mb-14">Your performance team</h2>
            <div className="grid gap-12 md:grid-cols-2">
              {TEAM.map((person) => (
                <div key={person.name} className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                    <span className="font-heading text-link font-bold text-lg">{person.initials}</span>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-semibold">{person.name}</h3>
                    <p className="text-base mb-3" style={muted}>
                      {person.role}
                    </p>
                    <p className="text-base leading-relaxed" style={sub}>
                      {person.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 section-divider" style={{ background: "var(--color-bg-mid)" }}>
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-center mb-14">Common questions</h2>
            <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
              {FAQ.map((item) => (
                <div key={item.q}>
                  <dt className="font-heading text-xl font-semibold mb-2">{item.q}</dt>
                  <dd className="text-base leading-relaxed" style={sub}>
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-24 section-divider scroll-mt-20" id="consultation">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-heading text-4xl sm:text-5xl font-bold text-center mb-14">Ready to start?</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="card-border rounded-lg p-8 flex flex-col">
                <h3 className="font-heading text-2xl font-semibold mb-3">Athletes and parents</h3>
                <p className="text-base leading-relaxed mb-6" style={sub}>
                  Sign up online, or email Will a few details to set up a call first. The email opens with the questions filled in.
                </p>
                <ul className="sm:space-y-3 text-base mb-8">
                  <li className="flex items-center gap-3">
                    <Mail size={18} className="shrink-0" style={{ color: "var(--color-gold)" }} />
                    <a href={CONSULTATION_EMAIL} className={`${TAP} text-link underline underline-offset-2 hover:text-gold-hover transition-colors duration-200`}>
                      {WILL.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone size={18} className="shrink-0" style={{ color: "var(--color-gold)" }} />
                    <a href={`tel:+1${WILL.phone.replace(/\D/g, "")}`} className={`${TAP} text-link underline underline-offset-2 hover:text-gold-hover transition-colors duration-200`}>
                      {WILL.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3" style={sub}>
                    <MapPin size={18} className="shrink-0" style={{ color: "var(--color-gold)" }} />
                    9648 Maumelle Blvd, North Little Rock, AR 72116
                  </li>
                </ul>
                <a href={PLANS_URL} className={`${primaryButton} mt-auto`}>
                  See plans and pricing <ArrowRight size={20} />
                </a>
              </div>
              <div className="card-border rounded-lg p-8 flex flex-col">
                <h3 className="font-heading text-2xl font-semibold mb-3">Teams, agents, and organizations</h3>
                <p className="text-base leading-relaxed mb-6" style={sub}>
                  Custom setups and pricing start with a separate conversation. Tell us about your group, where you are, when you'd like to start, and whether you want remote, on-site, or hybrid support.
                </p>
                <a href={TEAM_EMAIL} className={`${secondaryButton} mt-auto`}>
                  Email us about your group
                </a>
              </div>
            </div>
            <p className="mt-10 text-sm text-center max-w-3xl mx-auto" style={muted}>
              RSTR IQ Performance Monitoring is a nonmedical athletic performance service. It does not diagnose or treat injury or disease.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
