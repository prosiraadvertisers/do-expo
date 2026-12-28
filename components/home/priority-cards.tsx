
"use client";

import { useState } from "react";
import {
  Store,
  Handshake,
  Ticket,
  GraduationCap,
  ArrowRight,
  X,
  Clock,
} from "lucide-react";
import {
  useRegistration,
  type RegistrationType,
} from "@/components/registration/registration-context";

const CARDS: {
  type: RegistrationType;
  icon: typeof Store;
  title: string;
  badge: string;
  accent: string;
  cardBg: string;
  cardBorder: string;
  iconBg: string;
  titleColor: string;
  hoverBorder: string;
  hoverShadow: string;
}[] = [
  {
    type: "exhibitor",
    icon: Store,
    title: "Exhibitor Registration",
    badge: "Exhibition Open",
    accent: "bg-purple-100 text-purple-700",
    cardBg: "bg-purple-100",
    cardBorder: "border-purple-300",
    iconBg: "from-purple-600 to-indigo-600",
    titleColor: "text-purple-950",
    hoverBorder: "hover:border-purple-300",
    hoverShadow: "hover:shadow-[0_20px_60px_rgba(147,51,234,0.18)]",
  },
  {
    type: "buyer-seller",
    icon: Handshake,
    title: "Buyer Seller Meet",
    badge: "Global Networking",
    accent: "bg-blue-100 text-blue-700",
    cardBg: "bg-blue-100",
    cardBorder: "border-blue-300",
    iconBg: "from-blue-600 to-cyan-500",
    titleColor: "text-blue-950",
    hoverBorder: "hover:border-blue-300",
    hoverShadow: "hover:shadow-[0_20px_60px_rgba(59,130,246,0.18)]",
  },
  {
    type: "visitor",
    icon: Ticket,
    title: "Visitor Registration",
    badge: "Exhibition Entry",
    accent: "bg-emerald-100 text-emerald-700",
    cardBg: "bg-emerald-100",
    cardBorder: "border-emerald-300",
    iconBg: "from-emerald-500 to-teal-500",
    titleColor: "text-emerald-950",
    hoverBorder: "hover:border-emerald-300",
    hoverShadow: "hover:shadow-[0_20px_60px_rgba(16,185,129,0.18)]",
  },
  {
    type: "seminar",
    icon: GraduationCap,
    title: "Seminar Registration",
    badge: "Knowledge Summit",
    accent: "bg-orange-100 text-orange-700",
    cardBg: "bg-orange-100",
    cardBorder: "border-orange-300",
    iconBg: "from-orange-500 to-amber-500",
    titleColor: "text-orange-950",
    hoverBorder: "hover:border-orange-300",
    hoverShadow: "hover:shadow-[0_20px_60px_rgba(249,115,22,0.18)]",
  },
];

export function PriorityCards() {
  const { open } = useRegistration();

  const [announcement, setAnnouncement] = useState<{
    title: string;
    date: string;
  } | null>(null);

  const handleCardClick = (type: RegistrationType) => {
    if (type === "exhibitor") {
      open(type);
      return;
    }

    if (type === "buyer-seller") {
      setAnnouncement({
        title: "Buyer Seller Meet",
        date: "1 April 2027",
      });
      return;
    }

    if (type === "visitor" || type === "seminar") {
      setAnnouncement({
        title:
          type === "visitor"
            ? "Visitor Registration"
            : "Seminar Registration",
        date: "1 September 2027",
      });
    }
  };

  return (
    <>
      <section className="relative z-20 mt-8 px-4 pb-0 sm:-mt-28 sm:px-6 sm:pb-0 lg:-mt-10 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {CARDS.map((c) => {
            const Icon = c.icon;

            return (
              <button
                key={c.type}
                type="button"
                onClick={() => handleCardClick(c.type)}
                className={`group relative flex flex-col items-start gap-3 overflow-hidden rounded-[28px] border p-5 text-left backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:bg-white sm:p-6 sm:gap-4 ${c.cardBg} ${c.cardBorder} ${c.hoverBorder} ${c.hoverShadow}`}
              >
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                  <div className="absolute -left-40 top-0 h-full w-20 -skew-x-12 bg-white/60 blur-xl transition-all duration-1000 group-hover:left-[130%]" />
                </div>

                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/35 to-transparent" />

                <span
                  className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold sm:px-3 sm:py-1.5 sm:text-xs ${c.accent}`}
                >
                  {c.badge}
                </span>

                <span
                  className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-14 sm:w-14 ${c.iconBg}`}
                >
                  <Icon className="size-5 sm:size-6" />
                </span>

                <h3
                  className={`relative z-10 font-heading text-xl font-bold sm:text-2xl ${c.titleColor}`}
                >
                  {c.title}
                </h3>

                <span className="relative z-10 mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#061AC9] sm:mt-3 sm:text-sm">
                  Register now
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-1 sm:size-4" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Opening Soon Announcement */}
      {announcement && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onClick={() => setAnnouncement(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="announcement-title"
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/20 bg-white p-8 text-center shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAnnouncement(null)}
              aria-label="Close announcement"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
            >
              <X className="size-5" />
            </button>

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
              <Clock className="size-8" />
            </div>

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              DOEXIM GLOBAL TRADE EXPO 2027
            </p>

            <h2
              id="announcement-title"
              className="font-heading text-3xl font-bold text-gray-950"
            >
              Opening Soon!
            </h2>

            <p className="mt-3 text-base text-gray-600">
              {announcement.title}
            </p>

            <div className="mt-6 rounded-2xl bg-blue-50 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Registration Opens
              </p>
              <p className="mt-2 text-2xl font-bold text-blue-950">
                {announcement.date}
              </p>
            </div>

            <p className="mt-5 text-sm text-gray-500">
              Stay tuned! We look forward to welcoming you.
            </p>

            <button
              type="button"
              onClick={() => setAnnouncement(null)}
              className="mt-7 w-full rounded-xl bg-[#061AC9] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
