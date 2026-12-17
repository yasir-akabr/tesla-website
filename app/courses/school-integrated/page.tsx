"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  Lightbulb,
  Microscope,
  Rocket,
  School,
  Target,
  Trophy,
  Users,
  FlaskConical,
  Calculator,
  Atom,
  Sparkles,
} from "lucide-react";
const sectionClass = "px-5 py-10 sm:px-8 sm:py-12 lg:py-14";
const containerClass = "mx-auto max-w-[1160px]";

const programmes = [
  {
    number: "01",
    title: "Foundation Programme",
    classes: "Classes 8th, 9th & 10th",
    description:
      "Build strong academic fundamentals through concept-based learning, regular practice and structured academic guidance.",
    features: [
      "Strong fundamentals in core subjects",
      "Concept-based classroom learning",
      "Regular tests and assessments",
      "Preparation for higher classes",
    ],
    icon: Brain,
    accent: "bg-blue-50 text-[#134883] ring-1 ring-blue-100",
  },
  {
    number: "02",
    title: "Class 11th Programme",
    classes: "PCB | PCM | PCMB",
    description:
      "Develop a deeper understanding of subjects while building the academic foundation required for board examinations and competitive preparation.",
    features: [
      "Physics, Chemistry and Biology",
      "Physics, Chemistry and Mathematics",
      "PCMB subject combination",
      "Structured practice and revision",
    ],
    icon: BookOpen,
    accent: "bg-amber-50 text-[#A47B00] ring-1 ring-amber-200/70",
  },
  {
    number: "03",
    title: "Class 12th Programme",
    classes: "PCB | PCM | PCMB",
    description:
      "Strengthen subject knowledge, improve problem-solving skills and prepare systematically for board examinations.",
    features: [
      "Complete syllabus coverage",
      "Board-focused preparation",
      "Practice and doubt-solving sessions",
      "Regular assessments and revision",
    ],
    icon: GraduationCap,
    accent: "bg-blue-50 text-[#134883] ring-1 ring-blue-100",
  },
  {
    number: "04",
    title: "Integrated 11th & 12th",
    classes: "Two-Year Integrated Programme",
    description:
      "A structured two-year academic journey combining school-level learning with focused preparation for future academic goals.",
    features: [
      "Class 11th and 12th syllabus",
      "Strong conceptual foundation",
      "Continuous practice and testing",
      "Academic progress monitoring",
    ],
    icon: Rocket,
    accent: "bg-amber-50 text-[#A47B00] ring-1 ring-amber-200/70",
  },
  {
    number: "05",
    title: "Integrated 11th, 12th & NEET",
    classes: "Medical Entrance Preparation",
    description:
      "Combine Class 11th and 12th academic learning with focused NEET preparation through a planned and consistent learning approach.",
    features: [
      "Class 11th and 12th PCB syllabus",
      "NEET-oriented concept preparation",
      "MCQ practice and mock tests",
      "Regular revision and performance analysis",
    ],
    icon: Microscope,
    accent: "bg-blue-50 text-[#134883] ring-1 ring-blue-100",
  },
];

const subjects = [
  {
    title: "Physics",
    description:
      "Understand fundamental principles, concepts and numerical problem-solving.",
    icon: Atom,
  },
  {
    title: "Chemistry",
    description: "Build clarity in physical, organic and inorganic chemistry.",
    icon: FlaskConical,
  },
  {
    title: "Mathematics",
    description:
      "Develop logical thinking, mathematical concepts and problem-solving skills.",
    icon: Calculator,
  },
  {
    title: "Biology",
    description:
      "Explore biological concepts through systematic and detailed learning.",
    icon: Microscope,
  },
];

const learningSteps = [
  {
    number: "01",
    title: "Concept Learning",
    description:
      "Understand every topic through clear explanations and a strong academic foundation.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Practice & Application",
    description:
      "Apply concepts through questions, exercises and guided problem-solving.",
    icon: Brain,
  },
  {
    number: "03",
    title: "Regular Assessment",
    description:
      "Evaluate learning progress through tests and academic assessments.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Revision & Improvement",
    description:
      "Identify learning gaps, revise important topics and improve consistently.",
    icon: Target,
  },
];

const benefits = [
  {
    title: "Structured Learning",
    description:
      "A planned academic approach designed to support students at every learning stage.",
    icon: BookOpen,
  },
  {
    title: "Concept Clarity",
    description:
      "Focus on understanding concepts instead of relying only on memorisation.",
    icon: Lightbulb,
  },
  {
    title: "Academic Guidance",
    description:
      "Guidance to help students stay focused, organised and consistent.",
    icon: Users,
  },
  {
    title: "Performance Focus",
    description:
      "Regular assessments and revision to help students track their progress.",
    icon: Trophy,
  },
];

const faqs = [
  {
    question: "Which classes are covered in the School & Integrated programme?",
    answer:
      "The programmes cover Classes 8th, 9th, 10th, 11th and 12th, along with integrated learning options.",
  },
  {
    question: "What subject combinations are available for Class 11th and 12th?",
    answer:
      "Students can explore PCB, PCM and PCMB combinations, depending on their academic requirements.",
  },
  {
    question: "What is the Foundation Programme?",
    answer:
      "The Foundation Programme is designed for Classes 8th, 9th and 10th. It focuses on strengthening basic concepts and developing strong academic fundamentals.",
  },
  {
    question: "What is the Integrated 11th, 12th & NEET programme?",
    answer:
      "It combines Class 11th and 12th PCB learning with focused NEET preparation, helping students work towards both academic and medical entrance examination goals.",
  },
  {
    question: "Can I enquire about admission and programme details?",
    answer:
      "Yes. Contact the TESLA team to enquire about available programmes, admission details and the suitable learning option for you.",
  },
];

function TiltCard3D({
  children,
  className = "",
  maxTilt = 8,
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
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)",
    transition: "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
  });
  const [sheen, setSheen] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width;
    const yRatio = (e.clientY - rect.top) / rect.height;

    const rotateY = (xRatio - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - yRatio) * 2 * maxTilt;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0px, -5px, 14px)`,
      transition: "transform 85ms cubic-bezier(0.22, 1, 0.36, 1)",
    });
    setSheen({
      x: Math.round(xRatio * 100),
      y: Math.round(yRatio * 100),
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setStyle({
      transform:
        "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0px)",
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
          background: `radial-gradient(340px circle at ${sheen.x}% ${sheen.y}%, ${sheenColor}, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}

function ScrollReveal3D({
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
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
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
          ? "perspective(1100px) translate3d(0px, 0px, 0px) rotateX(0deg)"
          : "perspective(1100px) translate3d(0px, 26px, -20px) rotateX(5deg)",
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
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <ScrollReveal3D className="mb-6 max-w-[680px]">
      <div className="mb-3 inline-flex items-center gap-2.5">
        <span
          className={`h-1.5 w-1.5 rounded-full bg-[#F2CF00] ${
            light ? "shadow-[0_0_8px_#F2CF00]" : ""
          }`}
        />
        <p
          className={`text-[11px] font-bold uppercase tracking-[0.22em] ${
            light ? "text-[#F2CF00]" : "text-[#B59600]"
          }`}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className={`text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-[#134883]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[14px] leading-7 ${
            light ? "text-blue-100/80" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal3D>
  );
}

export default function SchoolIntegratedPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white selection:bg-[#F2CF00] selection:text-[#071F40]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_#134883_0%,_#071F40_58%,_#04142b_100%)] px-5 pb-8 pt-5 sm:px-8 sm:pt-7 lg:pb-10 lg:pt-8">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[460px] w-[460px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-12 -top-20 h-[330px] w-[330px] rounded-full border border-dashed border-[#F2CF00]/25" />
          <div className="pointer-events-none absolute bottom-[-180px] left-[30%] h-[360px] w-[360px] animate-pulse rounded-full bg-[#134883]/35 blur-3xl [animation-duration:6s]" />

          <div
            className={`${containerClass} relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]`}
          >
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F2CF00]/30 bg-white/[0.08] px-4 py-2 text-[11px] font-semibold tracking-wide text-white shadow-[0_10px_25px_-10px_rgba(0,0,0,0.4)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#F2CF00] shadow-[0_0_8px_#F2CF00]" />
                SCHOOL &amp; INTEGRATED PROGRAMMES
              </div>

              <h1 className="max-w-[680px] text-[40px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[58px]">
                Build Strong Foundations.
                <span className="mt-2 block bg-gradient-to-r from-[#F2CF00] via-[#ffe047] to-[#e0bc00] bg-clip-text text-transparent">
                  Achieve Greater Goals.
                </span>
              </h1>

              <p className="mt-6 max-w-[580px] text-[15px] leading-8 text-blue-100/80">
                From foundational learning to higher secondary education, develop
                strong concepts, academic confidence and the skills needed for
                your next step.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F2CF00] px-6 py-3.5 text-sm font-bold text-[#071F40] shadow-[0_14px_30px_-8px_rgba(242,207,0,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Enquire About Admission
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="#programmes"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#F2CF00] hover:text-[#F2CF00]"
                >
                  Explore Programmes
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-6">
                {[
                  "Classes 8th–10th",
                  "Classes 11th–12th",
                  "Integrated Learning",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-blue-100/85"
                  >
                    <CheckCircle2 size={15} className="text-[#F2CF00]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* HERO 3D VISUAL */}
            <div className="group relative mx-auto flex w-full max-w-[460px] items-center justify-center py-6 [perspective:1200px]">
              <div className="pointer-events-none absolute h-[310px] w-[310px] rounded-full border border-white/10 transition duration-500 group-hover:scale-105 sm:h-[390px] sm:w-[390px]" />
              <div className="pointer-events-none absolute h-[250px] w-[250px] animate-spin rounded-full border border-dashed border-[#F2CF00]/30 [animation-duration:38s] sm:h-[320px] sm:w-[320px]" />

              <TiltCard3D
                maxTilt={7}
                sheenColor="rgba(242, 207, 0, 0.22)"
                className="relative z-10 w-full max-w-[340px] rounded-[28px]"
              >
                <div className="w-full rounded-[28px] border border-white/15 bg-gradient-to-b from-white/[0.12] to-white/[0.05] p-7 shadow-[0_30px_75px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-100/75">
                      Your Learning Journey
                    </span>
                    <Sparkles className="text-[#F2CF00]" size={20} />
                  </div>

                  <div className="my-8 flex justify-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#F2CF00] to-[#e0bc00] shadow-[0_18px_45px_rgba(242,207,0,0.3)] transition duration-500 [transform:translateZ(24px)] group-hover:scale-105">
                      <School
                        size={58}
                        className="text-[#071F40]"
                        strokeWidth={1.5}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      ["Foundation", "Classes 8th–10th"],
                      ["Higher Secondary", "Classes 11th–12th"],
                      ["Integrated", "Academic + Entrance Preparation"],
                    ].map(([title, detail], index) => (
                      <div
                        key={title}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3 transition duration-300 hover:border-[#F2CF00]/40 hover:bg-white/[0.1]"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F2CF00]/15 text-[#F2CF00]">
                          {index === 0 ? (
                            <BookOpen size={18} />
                          ) : index === 1 ? (
                            <GraduationCap size={18} />
                          ) : (
                            <Rocket size={18} />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">{title}</p>
                          <p className="mt-0.5 text-[10px] text-blue-100/70">
                            {detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard3D>

              <div className="pointer-events-none absolute -right-1 top-12 hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#134883] to-[#071F40] px-4 py-3 shadow-[0_18px_35px_rgba(0,0,0,0.45)] transition duration-300 [transform:translateZ(30px)] group-hover:-translate-y-1 sm:block">
                <GraduationCap className="text-[#F2CF00]" size={25} />
              </div>
              <div className="pointer-events-none absolute -bottom-1 left-0 hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#134883] to-[#071F40] px-4 py-3 shadow-[0_18px_35px_rgba(0,0,0,0.45)] transition duration-300 [transform:translateZ(30px)] group-hover:translate-y-1 sm:block">
                <Trophy className="text-[#F2CF00]" size={24} />
              </div>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className={sectionClass}>
          <div
            className={`${containerClass} grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]`}
          >
            <ScrollReveal3D>
              <TiltCard3D maxTilt={7} className="rounded-3xl">
                <div className="relative overflow-hidden rounded-3xl border border-[#134883]/12 bg-gradient-to-br from-[#F1F5FA] via-[#F6F8FB] to-[#e6eef7] p-8 shadow-[0_22px_50px_-22px_rgba(19,72,131,0.22)] sm:p-10">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#F2CF00]/20 blur-2xl" />
                  <div className="relative">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#134883] to-[#071F40] text-[#F2CF00] shadow-md">
                      <GraduationCap size={28} />
                    </div>
                    <p className="text-2xl font-extrabold leading-snug text-[#134883]">
                      Every big achievement begins with a strong foundation.
                    </p>
                    <div className="mt-6 h-1 w-16 rounded-full bg-[#F2CF00]" />
                    <p className="mt-5 text-sm leading-7 text-slate-600">
                      Learn with clarity, practise with purpose and grow with
                      confidence.
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            </ScrollReveal3D>

            <ScrollReveal3D delay={110}>
              <SectionHeading
                eyebrow="About Our Programmes"
                title="Learning That Grows With You."
                description="TESLA School & Integrated Programmes are designed to support students across different academic stages. Whether you are strengthening your fundamentals or preparing for higher secondary examinations, our learning approach focuses on conceptual clarity, consistent practice and academic progress."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  "Strong academic fundamentals",
                  "Subject-focused learning",
                  "Regular practice and revision",
                  "A structured learning approach",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#F6F8FB]/70 p-3 transition hover:border-[#F2CF00]/60 hover:bg-white"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-[#B59600]"
                    />
                    <p className="text-sm font-semibold text-[#134883]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal3D>
          </div>
        </section>

        {/* PROGRAMMES */}
        <section id="programmes" className={`${sectionClass} bg-[#F6F8FB]`}>
          <div className={containerClass}>
            <SectionHeading
              eyebrow="Explore Our Courses"
              title="The Right Programme For Every Stage."
              description="Choose a learning path that matches your current class, subject combination and future academic goals."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {programmes.map((programme, index) => {
                const Icon = programme.icon;

                return (
                  <ScrollReveal3D
                    key={programme.number}
                    delay={index * 85}
                    className="h-full"
                  >
                    <TiltCard3D maxTilt={8} className="h-full rounded-3xl">
                      <div className="group flex h-full flex-col rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/60 p-6 shadow-[0_14px_34px_-20px_rgba(19,72,131,0.2)] transition-colors duration-300 hover:border-[#F2CF00] hover:shadow-[0_26px_52px_-18px_rgba(19,72,131,0.26)]">
                        <div className="mb-5 flex items-center justify-between">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold tracking-widest text-slate-500">
                            {programme.number}
                          </span>
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-xs transition duration-300 group-hover:scale-105 ${programme.accent}`}
                          >
                            <Icon size={24} />
                          </div>
                        </div>

                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#B59600]">
                          {programme.classes}
                        </p>

                        <h3 className="text-xl font-extrabold text-[#134883]">
                          {programme.title}
                        </h3>

                        <p className="mt-3 min-h-[76px] text-[13px] leading-6 text-slate-600">
                          {programme.description}
                        </p>

                        <div className="my-5 h-px bg-slate-200/80" />

                        <ul className="mb-6 space-y-3">
                          {programme.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-xs leading-5 text-slate-600"
                            >
                              <CheckCircle2
                                size={15}
                                className="mt-0.5 shrink-0 text-[#B59600]"
                              />
                              {feature}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto">
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#134883] transition duration-300 group-hover:gap-3 group-hover:text-[#B59600]"
                          >
                            Enquire Now
                            <ArrowRight size={16} />
                          </Link>
                        </div>
                      </div>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* SUBJECTS */}
        <section className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              eyebrow="Academic Subjects"
              title="Build Clarity Across Every Subject."
              description="Develop a deeper understanding of important academic subjects through systematic learning and consistent practice."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {subjects.map((subject, index) => {
                const Icon = subject.icon;

                return (
                  <ScrollReveal3D
                    key={subject.title}
                    delay={index * 80}
                    className="h-full"
                  >
                    <TiltCard3D maxTilt={8} className="h-full rounded-2xl">
                      <div className="group h-full rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-[#F6F8FB]/60 p-6 shadow-[0_12px_28px_-18px_rgba(19,72,131,0.18)] transition-colors duration-300 hover:border-[#F2CF00] hover:shadow-[0_22px_44px_-16px_rgba(19,72,131,0.24)]">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#134883]/[0.08] text-[#134883] shadow-inner transition duration-300 group-hover:scale-105 group-hover:bg-[#134883] group-hover:text-[#F2CF00]">
                          <Icon size={24} />
                        </div>
                        <h3 className="text-lg font-extrabold text-[#134883]">
                          {subject.title}
                        </h3>
                        <p className="mt-2 text-[13px] leading-6 text-slate-600">
                          {subject.description}
                        </p>
                      </div>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* LEARNING APPROACH */}
        <section
          className={`${sectionClass} relative overflow-hidden bg-[radial-gradient(circle_at_bottom_right,_#134883_0%,_#071F40_62%,_#04142b_100%)]`}
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#F2CF00]/10 blur-3xl" />

          <div className={`${containerClass} relative`}>
            <SectionHeading
              eyebrow="Our Learning Approach"
              title="A Clear Path Towards Academic Growth."
              description="A consistent learning process helps students understand concepts, apply knowledge and improve their performance."
              light
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {learningSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <ScrollReveal3D
                    key={step.number}
                    delay={index * 85}
                    className="h-full"
                  >
                    <TiltCard3D
                      maxTilt={8}
                      sheenColor="rgba(242, 207, 0, 0.25)"
                      className="h-full rounded-2xl"
                    >
                      <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.03] p-6 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors duration-300 hover:border-[#F2CF00]/60">
                        <div>
                          <div className="mb-6 flex items-center justify-between">
                            <span className="text-3xl font-extrabold text-white/15 transition group-hover:text-[#F2CF00]/35">
                              {step.number}
                            </span>
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-[0_12px_24px_-8px_rgba(242,207,0,0.45)] transition-transform duration-300 group-hover:scale-105">
                              <Icon size={22} />
                            </div>
                          </div>
                          <h3 className="text-lg font-bold text-white">
                            {step.title}
                          </h3>
                          <p className="mt-3 text-[13px] leading-6 text-blue-100/75">
                            {step.description}
                          </p>
                        </div>
                        <div className="mt-5 h-1 w-10 rounded-full bg-[#F2CF00] transition-all duration-300 group-hover:w-full" />
                      </div>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* WHY TESLA */}
        <section className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              eyebrow="Why Choose TESLA"
              title="More Than Just Classroom Learning."
              description="A focused academic environment that encourages students to understand, practise and progress with confidence."
            />

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <ScrollReveal3D
                    key={benefit.title}
                    delay={index * 80}
                    className="h-full"
                  >
                    <TiltCard3D maxTilt={8} className="h-full rounded-2xl">
                      <div className="group h-full rounded-2xl border border-slate-200/80 bg-gradient-to-b from-[#F6F8FB] to-white p-6 shadow-[0_12px_28px_-18px_rgba(19,72,131,0.18)] transition-colors duration-300 hover:border-[#F2CF00] hover:shadow-[0_22px_42px_-16px_rgba(19,72,131,0.22)]">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#134883] shadow-sm transition duration-300 group-hover:scale-105 group-hover:bg-[#F2CF00] group-hover:text-[#071F40]">
                          <Icon size={23} />
                        </div>
                        <h3 className="text-base font-extrabold text-[#134883]">
                          {benefit.title}
                        </h3>
                        <p className="mt-2 text-[13px] leading-6 text-slate-600">
                          {benefit.description}
                        </p>
                      </div>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className={`${sectionClass} bg-[#F6F8FB]`}>
          <div
            className={`${containerClass} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}
          >
            <ScrollReveal3D>
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="Have Questions?"
                description="Find answers to common questions about our School & Integrated programmes."
              />

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#134883] transition hover:gap-3 hover:text-[#B59600]"
              >
                Contact our team
                <ArrowUpRight size={17} />
              </Link>
            </ScrollReveal3D>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <ScrollReveal3D key={faq.question} delay={index * 70}>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[#134883]/25 bg-white shadow-[0_18px_38px_-18px_rgba(19,72,131,0.22)]"
                          : "border-slate-200/90 bg-white shadow-2xs hover:border-[#F2CF00]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm font-bold text-[#134883]">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                            isOpen
                              ? "rotate-180 bg-[#F2CF00] text-[#071F40] shadow-xs"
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
                          <div className="border-t border-slate-100 px-5 py-4">
                            <p className="text-[13px] leading-7 text-slate-600">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal3D>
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