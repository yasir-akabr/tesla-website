"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  Wallet,
  FileText,
  HelpCircle,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sectionClass = "px-5 py-14 sm:px-8 lg:py-18";
const containerClass = "mx-auto max-w-[1160px]";

const benefits = [
  {
    icon: Award,
    title: "Merit Recognition",
    description:
      "Get an opportunity to demonstrate your academic potential through a scholarship assessment.",
  },
  {
    icon: Wallet,
    title: "Financial Support",
    description:
      "Eligible students may receive scholarship benefits according to the institute's applicable criteria.",
  },
  {
    icon: Target,
    title: "Academic Motivation",
    description:
      "Set clear academic goals and take a confident step towards your future.",
  },
  {
    icon: GraduationCap,
    title: "Focused Preparation",
    description:
      "Explore academic programmes designed to support your preparation and learning journey.",
  },
];

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Register",
    description:
      "Get in touch with the institute and enquire about the Admission & Scholarship Test.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Take the Assessment",
    description:
      "Appear for the scholarship assessment according to the announced schedule and instructions.",
  },
  {
    number: "03",
    icon: Trophy,
    title: "Merit Evaluation",
    description:
      "Your performance will be evaluated according to the institute's scholarship criteria.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Complete Admission",
    description:
      "Contact the admission team to understand your result, scholarship eligibility and next steps.",
  },
];

const faqs = [
  {
    question: "What is the Admission & Scholarship Test?",
    answer:
      "It is an assessment opportunity for students seeking admission and scholarship consideration at TESLA. Contact the institute for the latest test details.",
  },
  {
    question: "Who can apply for the scholarship?",
    answer:
      "Eligibility depends on the programme and the institute's applicable scholarship criteria. Please contact the admission team for confirmation.",
  },
  {
    question: "How is scholarship eligibility decided?",
    answer:
      "Scholarship eligibility is determined according to the institute's announced assessment and scholarship criteria.",
  },
  {
    question: "How can I register?",
    answer:
      "You can contact the institute through the Contact page to enquire about registration, test dates and the application process.",
  },
];

function Tilt3DCard({
  children,
  className = "",
  maxTilt = 7,
  sheenColor = "rgba(242, 207, 0, 0.24)",
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  sheenColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform:
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)",
    transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
  });
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - py) * 2 * maxTilt;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -4px, 12px)`,
      transition: "transform 85ms cubic-bezier(0.22, 1, 0.36, 1)",
    });
    setSheen({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setStyle({
      transform:
        "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)",
      transition: "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
    });
    setSheen((prev) => ({ ...prev, opacity: 0 }));
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`relative [transform-style:preserve-3d] will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: sheen.opacity,
          background: `radial-gradient(320px circle at ${sheen.x}% ${sheen.y}%, ${sheenColor}, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}

function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "perspective(1000px) translate3d(0, 0, 0) rotateX(0deg)"
          : "perspective(1000px) translate3d(0, 22px, -16px) rotateX(4deg)",
        transition: `opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 750ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <ScrollReveal
      className={`${centered ? "mx-auto text-center" : ""} mb-8 max-w-[690px]`}
    >
      <div
        className={`mb-2.5 inline-flex items-center gap-2 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B59600]">
          {eyebrow}
        </p>
      </div>
      <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#134883] sm:text-3xl lg:text-[38px]">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-[15px]">
        {description}
      </p>
    </ScrollReveal>
  );
}

export default function ScholarshipPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white text-[#134883] selection:bg-[#F2CF00] selection:text-[#071F40]">
        {/* ================= HERO ================= */}
        <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_top_left,_#134883_0%,_#071F40_58%,_#04142b_100%)] px-5 pb-14 pt-14 text-white sm:px-8 lg:pb-20 lg:pt-18">
          <div className="pointer-events-none absolute -right-24 -top-28 -z-10 h-[380px] w-[380px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-[280px] w-[280px] animate-spin rounded-full border border-dashed border-[#F2CF00]/25 [animation-duration:40s]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-[320px] w-[320px] rounded-full bg-[#2B659D]/30 blur-3xl" />

          <div
            className={`${containerClass} relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]`}
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F2CF00]/35 bg-white/[0.08] px-4 py-2 text-xs font-semibold text-[#F2CF00] shadow-xs backdrop-blur-md">
                <Award size={15} />
                ADMISSION &amp; SCHOLARSHIP TEST
              </div>

              <h1 className="max-w-[650px] text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-[58px]">
                Your Talent Deserves
                <span className="mt-1.5 block bg-gradient-to-r from-[#F2CF00] via-[#ffe047] to-[#e2be00] bg-clip-text text-transparent">
                  The Right Opportunity.
                </span>
              </h1>

              <p className="mt-5 max-w-[550px] text-sm leading-7 text-blue-100/80 sm:text-base">
                Take the next step towards academic excellence. Explore
                scholarship opportunities and discover a learning experience
                designed to help you achieve your ambitions.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F2CF00] px-6 py-3.5 text-sm font-extrabold text-[#071F40] shadow-[0_14px_30px_-8px_rgba(242,207,0,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Enquire Now <ArrowRight size={17} />
                </Link>

                <a
                  href="#process"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#F2CF00] hover:text-[#F2CF00]"
                >
                  How It Works
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs text-blue-100/80">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#F2CF00]" />
                  Merit-based assessment
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#F2CF00]" />
                  Academic opportunities
                </span>
              </div>
            </div>

            {/* 3D HERO SHOWCASE CARD */}
            <div className="group relative mx-auto w-full max-w-[430px] [perspective:1200px]">
              <div className="pointer-events-none absolute inset-5 rounded-full bg-[#F2CF00]/15 blur-3xl" />

              <Tilt3DCard
                maxTilt={7}
                sheenColor="rgba(242, 207, 0, 0.25)"
                className="rounded-[28px]"
              >
                <div className="relative rounded-[28px] border border-white/15 bg-gradient-to-br from-[#174F83]/95 via-[#0f3966] to-[#0A2A50] p-7 shadow-[0_28px_70px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl sm:p-9">
                  <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-[0_10px_24px_rgba(242,207,0,0.4)] transition duration-300 [transform:translateZ(24px)] group-hover:scale-105">
                    <Trophy size={24} />
                  </div>

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#F2CF00]">
                    <GraduationCap size={36} />
                  </div>

                  <p className="mt-8 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F2CF00]">
                    <Sparkles size={13} />
                    Your Future Starts Here
                  </p>

                  <h2 className="mt-2.5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                    Learn. Perform.
                    <span className="block text-[#F2CF00]">Achieve.</span>
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-blue-100/80">
                    Take an important step towards your academic goals with
                    TESLA&apos;s admission and scholarship opportunities.
                  </p>

                  <div className="mt-7 border-t border-white/15 pt-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-[#F2CF00]/15 p-3 text-[#F2CF00]">
                        <ShieldCheck size={23} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          Discover Your Potential
                        </p>
                        <p className="mt-0.5 text-xs text-blue-100/70">
                          Take the first step towards your goals.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>

              <Tilt3DCard
                maxTilt={9}
                sheenColor="rgba(242, 207, 0, 0.22)"
                className="absolute -bottom-5 -left-3 z-20 rounded-2xl sm:-left-7"
              >
                <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_18px_38px_rgba(7,31,64,0.25)]">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#FFF8D8] p-2.5 text-[#B59600]">
                      <Lightbulb size={21} />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-[#134883]">
                        Think Bigger
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Work towards excellence
                      </p>
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* ================= INTRODUCTION ================= */}
        <section className={sectionClass}>
          <div
            className={`${containerClass} grid items-center gap-10 lg:grid-cols-2`}
          >
            <div>
              <SectionHeading
                eyebrow="Scholarship Programme"
                title="Education That Rewards Potential."
                description="At TESLA, we believe that every ambitious student deserves an opportunity to move forward. The Admission & Scholarship Test provides students with an opportunity to demonstrate their academic potential."
              />

              <ScrollReveal delay={80}>
                <p className="text-sm leading-7 text-slate-600">
                  Whether you are preparing for NEET, JEE or school-level
                  academics, take the opportunity to learn more about the
                  available scholarship options and admission process.
                </p>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#134883] transition hover:gap-3 hover:text-[#B59600]"
                >
                  Talk to our admission team <ArrowRight size={17} />
                </Link>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: BookOpen,
                  title: "Strong Concepts",
                  text: "Build a solid academic foundation.",
                },
                {
                  icon: Target,
                  title: "Clear Goals",
                  text: "Stay focused on your ambitions.",
                },
                {
                  icon: Users,
                  title: "Expert Guidance",
                  text: "Get guidance throughout your journey.",
                },
                {
                  icon: Trophy,
                  title: "Merit Focus",
                  text: "Get an opportunity to demonstrate your potential.",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal
                    key={item.title}
                    delay={index * 75}
                    className={index % 2 === 1 ? "translate-y-4" : ""}
                  >
                    <Tilt3DCard maxTilt={8} className="h-full rounded-2xl">
                      <div className="group h-full rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white p-5 shadow-2xs transition duration-300 hover:border-[#F2CF00] hover:shadow-lg">
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#134883]/10 text-[#134883] transition group-hover:bg-[#134883] group-hover:text-[#F2CF00]">
                          <Icon size={22} />
                        </div>
                        <h3 className="text-sm font-extrabold text-[#134883]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-6 text-slate-500">
                          {item.text}
                        </p>
                      </div>
                    </Tilt3DCard>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= BENEFITS ================= */}
        <section className={`${sectionClass} bg-[#F6F8FB]`}>
          <div className={containerClass}>
            <SectionHeading
              eyebrow="Why Explore Scholarships?"
              title="More Than Financial Support."
              description="A scholarship opportunity can be an important step in your academic journey."
              centered
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <ScrollReveal
                    key={benefit.title}
                    delay={index * 80}
                    className="h-full"
                  >
                    <Tilt3DCard maxTilt={8} className="h-full rounded-2xl">
                      <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition duration-300 hover:border-[#F2CF00] hover:shadow-xl">
                        <div>
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#134883]/10 text-[#134883] transition duration-300 group-hover:scale-105 group-hover:bg-[#F2CF00] group-hover:text-[#071F40]">
                            <Icon size={24} />
                          </div>
                          <h3 className="mt-5 text-base font-extrabold text-[#134883]">
                            {benefit.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {benefit.description}
                          </p>
                        </div>
                        <div className="mt-5 h-1 w-10 rounded-full bg-[#F2CF00] transition-all duration-300 group-hover:w-full" />
                      </div>
                    </Tilt3DCard>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section id="process" className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              eyebrow="Application Process"
              title="Your Journey Starts With Four Steps."
              description="Understand the general process for scholarship enquiries and admission."
              centered
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <ScrollReveal
                    key={step.number}
                    delay={index * 85}
                    className="relative h-full"
                  >
                    <Tilt3DCard maxTilt={8} className="h-full rounded-2xl">
                      <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-[#F6F8FB]/60 p-6 shadow-2xs transition duration-300 hover:border-[#F2CF00] hover:shadow-lg">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-3xl font-black text-[#134883]/15 transition group-hover:text-[#134883]/30">
                              {step.number}
                            </span>
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF8D8] text-[#A78B00] transition group-hover:bg-[#F2CF00] group-hover:text-[#071F40]">
                              <Icon size={22} />
                            </div>
                          </div>
                          <h3 className="mt-6 text-base font-extrabold text-[#134883]">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {step.description}
                          </p>
                        </div>
                        <div className="mt-5 h-1 w-10 rounded-full bg-[#F2CF00] transition-all duration-300 group-hover:w-full" />
                      </div>
                    </Tilt3DCard>
                    {index !== steps.length - 1 && (
                      <ArrowRight
                        className="pointer-events-none absolute -right-4 top-1/2 z-20 hidden -translate-y-1/2 text-[#B59600] lg:block"
                        size={20}
                      />
                    )}
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ELIGIBILITY ================= */}
        <section className={`${sectionClass} bg-[#F6F8FB]`}>
          <div
            className={`${containerClass} grid items-center gap-10 lg:grid-cols-[1fr_0.88fr]`}
          >
            <div>
              <SectionHeading
                eyebrow="Who Can Enquire?"
                title="Take The Next Step In Your Academic Journey."
                description="Students interested in academic programmes and scholarship opportunities at TESLA can contact the admission team to understand the applicable eligibility requirements."
              />

              <ScrollReveal delay={90} className="space-y-3">
                {[
                  "Students exploring NEET preparation.",
                  "Students interested in JEE preparation.",
                  "Students pursuing school and integrated programmes.",
                  "Students seeking information about scholarship eligibility.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white px-4 py-3 shadow-2xs transition hover:border-[#F2CF00]"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-[#B59600]"
                    />
                    <p className="text-sm leading-6 text-slate-600">{item}</p>
                  </div>
                ))}
              </ScrollReveal>
            </div>

            <ScrollReveal delay={120}>
              <Tilt3DCard
                maxTilt={6}
                sheenColor="rgba(242, 207, 0, 0.25)"
                className="rounded-3xl"
              >
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#134883] via-[#0c315c] to-[#071F40] p-7 text-white shadow-[0_24px_55px_-20px_rgba(7,31,64,0.5)] sm:p-9">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#F2CF00]/15 blur-2xl" />
                  <div className="relative">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-md">
                      <HelpCircle size={28} />
                    </div>
                    <h3 className="text-2xl font-extrabold">
                      Need More Information?
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-blue-100/80">
                      Get accurate information about eligibility, assessment
                      schedules, scholarship criteria and admission procedures
                      directly from our team.
                    </p>
                    <Link
                      href="/contact"
                      className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#F2CF00] px-6 py-3.5 text-sm font-bold text-[#071F40] shadow-[0_12px_26px_-8px_rgba(242,207,0,0.45)] transition hover:-translate-y-0.5 hover:bg-white"
                    >
                      Contact Us <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </Tilt3DCard>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className={sectionClass}>
          <div className="mx-auto max-w-[850px]">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Everything You Need To Know."
              description="Some common questions about the scholarship and admission process."
              centered
            />

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <ScrollReveal key={faq.question} delay={index * 70}>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[#134883]/25 bg-white shadow-[0_16px_36px_-18px_rgba(19,72,131,0.22)]"
                          : "border-slate-200/90 bg-white shadow-2xs hover:border-[#F2CF00]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left"
                      >
                        <span className="text-sm font-bold text-[#134883]">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                            isOpen
                              ? "rotate-180 bg-[#F2CF00] text-[#071F40] shadow-2xs"
                              : "bg-[#F1F5FA] text-[#B59600]"
                          }`}
                        >
                          <ChevronDown size={17} />
                        </span>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-sm leading-7 text-slate-600">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

      
      </main>

      <Footer />
    </>
  );
}