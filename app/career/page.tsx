import type { Metadata } from "next";
import {
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  MapPin,
  Mail,
  GraduationCap,
  Clock3,
  Target,
  ArrowRight,
  UserRoundCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities at Prosira Adtech Pvt. Ltd. and join our growing exhibition and event operations team.",
};

const RESPONSIBILITIES = [
  "Identify and generate new B2B sales opportunities and exhibitor leads.",
  "Manage enquiries, proposals, quotations, negotiations and client closures.",
  "Coordinate exhibition stalls, design approvals, fabrication and on-ground setup.",
  "Plan and execute exhibitions, corporate events and promotional activities.",
  "Manage vendors, budgets, BOQs, logistics and project timelines.",
  "Build strong client relationships and achieve monthly sales targets.",
];

const REQUIREMENTS = [
  "2–5 years of experience in exhibitions, events, advertising or B2B sales.",
  "Graduate or diploma holder in a relevant discipline.",
  "Strong communication and presentation skills.",
  "Knowledge of stall fabrication, event operations and vendor coordination.",
  "Ability to manage multiple projects, travel and solve problems on-site.",
];

const BENEFITS = [
  "Professional growth opportunities",
  "Exposure to large-scale exhibitions",
  "Diverse corporate projects",
  "Collaborative work culture",
];

export default function CareerPage() {
  return (
    <>
      <div className="pt-14">
        <PageHero
          eyebrow="Prosira Adtech Pvt. Ltd."
          title="Build Your Career with Prosira"
        />
      </div>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
            <article className="overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
              <div className="border-b border-border p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                      Open Position
                    </span>
                    <h2 className="mt-4 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
                      Business Development Manager
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-slate-500">
                      Exhibitions &amp; Event Operations
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                    Full-Time
                  </span>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <InfoItem icon={MapPin} label="Location" value="Pune, Maharashtra" />
                  <InfoItem icon={Clock3} label="Experience" value="2–5 Years" />
                  <InfoItem icon={Building2} label="Department" value="Business Development" />
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="font-heading text-xl font-bold text-slate-900">
                  About the Role
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  We are looking for a result-oriented professional to drive exhibition
                  sales, client acquisition, stall fabrication coordination and
                  end-to-end event execution.
                </p>

                <div className="mt-8">
                  <SectionTitle icon={Target} title="Key Responsibilities" />
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {RESPONSIBILITIES.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm leading-6 text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <SectionTitle icon={GraduationCap} title="Requirements" />
                  <ul className="mt-4 space-y-3">
                    {REQUIREMENTS.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-slate-600"
                      >
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      What We Offer
                    </p>
                    <ul className="mt-3 space-y-2">
                      {BENEFITS.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="size-4 text-emerald-600" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:border-l sm:border-slate-200 sm:pl-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Salary
                    </p>
                    <p className="mt-3 text-sm font-semibold text-slate-700">
                      As per experience and industry standards
                    </p>
                  </div>
                </div>
              </div>
            </article>

            <aside className="lg:sticky lg:top-24">
              <div className="brand-gradient-radial rounded-[28px] p-6 text-white shadow-xl sm:p-8">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                  <UserRoundCheck className="size-6" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold">
                  Interested in this role?
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Send your resume and mention the job title in the email subject.
                </p>
                <a
                  href="mailto:connect@prosira.in?subject=Application%20-%20Business%20Development%20Manager"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-gold-foreground transition hover:brightness-105"
                >
                  <Mail className="size-4" />
                  Apply via Email
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href="mailto:connect@prosira.in"
                  className="mt-3 block text-center text-sm font-semibold text-white/90 underline decoration-white/30 underline-offset-4"
                >
                  connect@prosira.in
                </a>
              </div>

              <div className="mt-5 rounded-2xl border border-border bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Application Checklist
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li>• Updated resume</li>
                  <li>• Relevant work experience</li>
                  <li>• Current and expected CTC</li>
                  <li>• Notice period</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        <p className="mt-0.5 truncate text-xs font-semibold text-slate-700">
          {value}
        </p>
      </div>
    </div>
  );
}

function SectionTitle({
  icon: Icon,
  title,
}: {
  icon: typeof BriefcaseBusiness;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="size-4 text-primary" />
      </div>
      <h3 className="font-heading text-lg font-bold text-slate-900">{title}</h3>
    </div>
  );
}
