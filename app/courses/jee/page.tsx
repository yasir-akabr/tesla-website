"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Brain,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  Sigma,
  Target,
  Trophy,
  Users,
  Zap,
  Calculator,
  Sparkles,
} from "lucide-react";

const programmes = [
  {
    number: "01",
    title: "JEE Main Preparation",
    subtitle: "Build a strong foundation for engineering entrance",
    description:
      "A structured programme focused on developing conceptual understanding, numerical accuracy and problem-solving skills for JEE Main.",
    features: [
      "Concept-based classroom learning",
      "Physics, Chemistry and Mathematics",
      "Regular question practice",
      "Tests and performance assessment",
    ],
  },
  {
    number: "02",
    title: "JEE Advanced Preparation",
    subtitle: "Develop deeper understanding and analytical thinking",
    description:
      "A focused learning pathway designed to strengthen advanced concepts, logical reasoning and the ability to approach challenging problems.",
    features: [
      "Advanced problem-solving practice",
      "In-depth concept development",
      "Multi-concept question practice",
      "Regular assessment and analysis",
    ],
  },
];

const subjects = [
  {
    icon: Atom,
    name: "Physics",
    description:
      "Understand the laws of nature and develop analytical and numerical problem-solving skills.",
    topics: [
      "Mechanics",
      "Electrodynamics",
      "Thermodynamics",
      "Modern Physics",
    ],
  },
  {
    icon: FlaskConical,
    name: "Chemistry",
    description:
      "Develop a strong understanding of chemical principles, reactions and their applications.",
    topics: [
      "Physical Chemistry",
      "Organic Chemistry",
      "Inorganic Chemistry",
    ],
  },
  {
    icon: Sigma,
    name: "Mathematics",
    description:
      "Strengthen mathematical reasoning, logical thinking and advanced problem-solving abilities.",
    topics: [
      "Calculus",
      "Algebra",
      "Coordinate Geometry",
      "Trigonometry",
    ],
  },
];

const learningSteps = [
  {
    icon: BookOpen,
    title: "Concept Development",
    description:
      "Understand fundamental principles and build a strong academic foundation.",
  },
  {
    icon: Brain,
    title: "Problem Solving",
    description:
      "Develop logical thinking and learn to approach different question patterns.",
  },
  {
    icon: ClipboardCheck,
    title: "Testing & Analysis",
    description:
      "Evaluate preparation and identify areas that require further attention.",
  },
  {
    icon: Target,
    title: "Revision & Improvement",
    description:
      "Strengthen concepts and improve accuracy through consistent revision.",
  },
];

const advantages = [
  {
    icon: Users,
    title: "Academic Guidance",
    description: "Structured guidance throughout your preparation.",
  },
  {
    icon: Lightbulb,
    title: "Concept Clarity",
    description: "Focus on understanding fundamental principles.",
  },
  {
    icon: Calculator,
    title: "Numerical Practice",
    description: "Improve accuracy and problem-solving techniques.",
  },
  {
    icon: Trophy,
    title: "Performance Focus",
    description: "Identify learning gaps and work towards improvement.",
  },
];

const faqs = [
  {
    question: "What is the difference between JEE Main and JEE Advanced?",
    answer:
      "JEE Main is an engineering entrance examination used for admission to NITs, IIITs and other participating institutions. JEE Advanced is the entrance examination for admission to IITs, subject to eligibility requirements.",
  },
  {
    question: "Which subjects are covered in JEE preparation?",
    answer:
      "The programme covers Physics, Chemistry and Mathematics, the three core subjects of JEE preparation.",
  },
  {
    question: "Can I prepare for both JEE Main and Advanced?",
    answer:
      "Yes. Students can build strong fundamentals and progressively develop the deeper problem-solving skills required for JEE Main and Advanced.",
  },
  {
    question: "How can I enquire about admission?",
    answer:
      "You can contact the TESLA academic team through the admission enquiry page to learn about programme details and admissions.",
  },
];

const sectionClass = "px-5 py-16 sm:px-8 lg:py-20";
const containerClass = "mx-auto max-w-[1160px]";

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
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <ScrollReveal3D className="mb-10 max-w-[680px]">
      <div className="inline-flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00] shadow-[0_0_8px_#F2CF00]" />
        <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-[#A98700]">
          {eyebrow}
        </p>
      </div>

      <h2 className="mt-3 text-[29px] font-extrabold leading-[1.14] tracking-tight text-[#134883] sm:text-[36px] lg:text-[42px]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-[620px] text-[14px] leading-7 text-slate-600">
          {description}
        </p>
      )}
    </ScrollReveal3D>
  );
}

export default function JEEPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white text-[#134883] selection:bg-[#F2CF00] selection:text-[#071F40]">
        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_#134883_0%,_#071F40_58%,_#04142b_100%)] text-white">
          <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] animate-pulse rounded-full bg-[#2B659D]/35 blur-[110px] [animation-duration:6s]" />
          <div className="pointer-events-none absolute -bottom-40 right-0 h-[420px] w-[420px] animate-pulse rounded-full bg-[#F2CF00]/15 blur-[110px] [animation-duration:7s]" />

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:px-12 lg:py-20">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F2CF00]/35 bg-[#F2CF00]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[#F2CF00] shadow-[0_10px_25px_-10px_rgba(242,207,0,0.35)] backdrop-blur-md">
                <Sparkles size={13} />
                JEE Preparation Programme
              </div>

              <h1 className="max-w-[700px] text-[38px] font-black leading-[1.07] tracking-tight sm:text-[48px] lg:text-[61px]">
                Think Beyond.
                <span className="block bg-gradient-to-r from-[#F2CF00] via-[#ffe047] to-[#e0bc00] bg-clip-text text-transparent">
                  Solve Smarter.
                </span>
                Engineer Your Future.
              </h1>

              <p className="mt-5 max-w-[550px] text-[14px] leading-7 text-blue-100/80 sm:text-[15px]">
                Build strong fundamentals, sharpen analytical thinking and
                develop the problem-solving skills required for your JEE
                journey with TESLA Medical &amp; IIT Classes.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F2CF00] px-6 py-3.5 text-[13px] font-extrabold text-[#071F40] shadow-[0_14px_30px_-8px_rgba(242,207,0,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Enquire for Admission
                  <ArrowUpRight size={17} />
                </Link>

                <a
                  href="#programmes"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-[13px] font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#F2CF00] hover:text-[#F2CF00]"
                >
                  Explore Programmes
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/15 pt-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F2CF00]/15 text-[#F2CF00]">
                    <GraduationCap size={18} />
                  </span>
                  <span className="text-xs font-semibold text-blue-100">
                    Academic Guidance
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F2CF00]/15 text-[#F2CF00]">
                    <Zap size={18} />
                  </span>
                  <span className="text-xs font-semibold text-blue-100">
                    Analytical Thinking
                  </span>
                </div>
              </div>
            </div>

            {/* Hero 3D Layered Visual */}
            <div className="group relative mx-auto flex w-full max-w-[430px] items-center justify-center py-5 [perspective:1200px]">
              <div className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-white/10 transition duration-500 group-hover:scale-105 sm:h-[360px] sm:w-[360px]" />
              <div className="pointer-events-none absolute h-[235px] w-[235px] animate-spin rounded-full border border-dashed border-[#F2CF00]/35 [animation-duration:36s] sm:h-[305px] sm:w-[305px]" />

              <div className="relative flex h-[235px] w-[235px] items-center justify-center rounded-full bg-gradient-to-br from-[#2B659D] via-[#134883] to-[#071F40] shadow-[0_30px_80px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(12deg)_rotateX(7deg)] sm:h-[290px] sm:w-[290px]">
                <div className="pointer-events-none absolute inset-5 rounded-full border border-white/10" />

                <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#F2CF00]/45 bg-[#F2CF00]/10 text-[#F2CF00] shadow-[0_0_65px_rgba(242,207,0,0.22)] transition duration-500 group-hover:scale-105 sm:h-40 sm:w-40">
                  <Atom
                    size={80}
                    strokeWidth={1.15}
                    className="transition-transform duration-700 group-hover:rotate-45"
                  />
                </div>

                <div className="absolute -right-3 top-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F2CF00]/35 bg-gradient-to-br from-[#134883] to-[#071F40] text-[#F2CF00] shadow-[0_16px_32px_rgba(0,0,0,0.45)] transition duration-300 [transform:translateZ(26px)] group-hover:-translate-y-1.5 sm:h-[68px] sm:w-[68px]">
                  <Sigma size={31} />
                </div>

                <div className="absolute -bottom-2 -left-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F2CF00]/35 bg-gradient-to-br from-[#134883] to-[#071F40] text-[#F2CF00] shadow-[0_16px_32px_rgba(0,0,0,0.45)] transition duration-300 [transform:translateZ(26px)] group-hover:translate-y-1.5 sm:h-[68px] sm:w-[68px]">
                  <Calculator size={30} />
                </div>
              </div>

              <TiltCard3D
                maxTilt={10}
                className="absolute left-0 top-3 rounded-xl"
              >
                <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 shadow-[0_18px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                  <Brain size={20} className="text-[#F2CF00]" />
                  <p className="mt-1.5 text-[10px] font-bold text-white">
                    Analytical Thinking
                  </p>
                </div>
              </TiltCard3D>

              <TiltCard3D
                maxTilt={10}
                className="absolute bottom-2 right-0 rounded-xl"
              >
                <div className="rounded-xl border border-white/15 bg-white/10 p-3.5 shadow-[0_18px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                  <GraduationCap size={20} className="text-[#F2CF00]" />
                  <p className="mt-1.5 text-[10px] font-bold text-white">
                    Engineering Aspirations
                  </p>
                </div>
              </TiltCard3D>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#F2CF00] to-transparent" />
        </section>

        {/* ================= INTRODUCTION ================= */}
        <section className={sectionClass}>
          <div
            className={`${containerClass} grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14`}
          >
            <ScrollReveal3D>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-[#A98700]">
                  About JEE Preparation
                </p>
              </div>

              <h2 className="mt-3 text-[30px] font-extrabold leading-[1.14] tracking-tight text-[#134883] sm:text-[38px]">
                Build the Mindset
                <span className="block text-[#2B659D]">of an Engineer.</span>
              </h2>

              <p className="mt-4 text-[14px] leading-7 text-slate-600">
                Preparing for JEE requires a strong understanding of fundamental
                concepts, logical reasoning, analytical thinking and consistent
                problem-solving practice.
              </p>

              <p className="mt-3 text-[14px] leading-7 text-slate-600">
                Our JEE preparation programmes focus on developing the academic
                foundation and problem-solving abilities required across Physics,
                Chemistry and Mathematics.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-[13px] font-extrabold text-[#134883] transition hover:gap-3.5 hover:text-[#2B659D]"
              >
                Talk to our academic team
                <ArrowUpRight size={17} />
              </Link>
            </ScrollReveal3D>

            <ScrollReveal3D delay={120}>
              <div className="relative overflow-hidden rounded-3xl border border-[#134883]/12 bg-gradient-to-br from-[#F0F5FA] via-[#F4F7FB] to-[#e6eef7] p-5 shadow-[0_24px_55px_-25px_rgba(19,72,131,0.24)] sm:p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F2CF00]/25 blur-3xl" />

                <div className="relative grid grid-cols-2 gap-4">
                  <TiltCard3D maxTilt={9} className="rounded-2xl">
                    <div className="h-full rounded-2xl border border-[#134883]/12 bg-white p-5 shadow-[0_14px_30px_-14px_rgba(19,72,131,0.2)] transition duration-300 hover:border-[#F2CF00]">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F5FA] text-[#134883] shadow-inner">
                        <Atom size={22} />
                      </span>
                      <h3 className="mt-4 text-[15px] font-extrabold text-[#134883]">
                        Physics
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-slate-500">
                        Principles and applications.
                      </p>
                    </div>
                  </TiltCard3D>

                  <TiltCard3D
                    maxTilt={9}
                    sheenColor="rgba(242, 207, 0, 0.3)"
                    className="mt-5 rounded-2xl"
                  >
                    <div className="h-full rounded-2xl border border-[#2B659D]/30 bg-gradient-to-br from-[#134883] to-[#071F40] p-5 text-white shadow-[0_18px_36px_-14px_rgba(7,31,64,0.55)] transition duration-300 hover:border-[#F2CF00]">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#F2CF00]">
                        <FlaskConical size={22} />
                      </span>
                      <h3 className="mt-4 text-[15px] font-extrabold">
                        Chemistry
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-blue-100/75">
                        Concepts and reactions.
                      </p>
                    </div>
                  </TiltCard3D>

                  <TiltCard3D
                    maxTilt={9}
                    sheenColor="rgba(255, 255, 255, 0.45)"
                    className="rounded-2xl"
                  >
                    <div className="h-full rounded-2xl border border-[#A98700]/25 bg-gradient-to-br from-[#F2CF00] to-[#e5c200] p-5 text-[#071F40] shadow-[0_16px_34px_-12px_rgba(242,207,0,0.48)]">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#071F40]/10 text-[#071F40]">
                        <Sigma size={22} />
                      </span>
                      <h3 className="mt-4 text-[15px] font-extrabold">
                        Mathematics
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-[#071F40]/75">
                        Logic and calculations.
                      </p>
                    </div>
                  </TiltCard3D>

                  <TiltCard3D maxTilt={9} className="mt-5 rounded-2xl">
                    <div className="h-full rounded-2xl border border-[#134883]/12 bg-white p-5 shadow-[0_14px_30px_-14px_rgba(19,72,131,0.2)] transition duration-300 hover:border-[#F2CF00]">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F5FA] text-[#134883] shadow-inner">
                        <Brain size={22} />
                      </span>
                      <h3 className="mt-4 text-[15px] font-extrabold text-[#134883]">
                        Reasoning
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-slate-500">
                        Analytical problem-solving.
                      </p>
                    </div>
                  </TiltCard3D>
                </div>
              </div>
            </ScrollReveal3D>
          </div>
        </section>

        {/* ================= PROGRAMMES ================= */}
        <section
          id="programmes"
          className="bg-[#F4F7FB] px-5 py-16 sm:px-8 lg:py-20"
        >
          <div className={containerClass}>
            <SectionHeading
              eyebrow="Choose Your Programme"
              title="Prepare for Every Level of JEE."
              description="Explore our JEE preparation pathways and build the skills needed for engineering entrance examinations."
            />

            <div className="grid gap-6 lg:grid-cols-2">
              {programmes.map((programme, index) => {
                const isPrimary = index === 0;

                return (
                  <ScrollReveal3D
                    key={programme.number}
                    delay={index * 110}
                    className="h-full"
                  >
                    <TiltCard3D
                      maxTilt={6}
                      sheenColor="rgba(242, 207, 0, 0.25)"
                      className="h-full rounded-3xl"
                    >
                      <article
                        className={`group relative h-full overflow-hidden rounded-3xl border p-6 transition-colors duration-300 sm:p-8 ${
                          isPrimary
                            ? "border-[#134883]/15 bg-gradient-to-b from-white via-white to-[#F0F5FA]/70 shadow-[0_20px_45px_-22px_rgba(19,72,131,0.24)] hover:border-[#F2CF00]"
                            : "border-[#2B659D]/45 bg-gradient-to-br from-[#134883] via-[#0d3563] to-[#071F40] text-white shadow-[0_26px_60px_-20px_rgba(7,31,64,0.6)] hover:border-[#F2CF00]"
                        }`}
                      >
                        <span
                          className={`pointer-events-none absolute -right-2 -top-8 select-none text-[125px] font-black leading-none transition-transform duration-500 group-hover:scale-105 ${
                            isPrimary
                              ? "text-[#134883]/[0.055]"
                              : "text-white/[0.065]"
                          }`}
                        >
                          {programme.number}
                        </span>

                        <div className="relative">
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-105 ${
                                isPrimary
                                  ? "bg-[#F2CF00]/25 text-[#134883] ring-1 ring-[#F2CF00]/40"
                                  : "bg-[#F2CF00] text-[#071F40]"
                              }`}
                            >
                              {isPrimary ? (
                                <GraduationCap size={24} />
                              ) : (
                                <Trophy size={23} />
                              )}
                            </span>

                            <span
                              className={`rounded-full px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] ${
                                isPrimary
                                  ? "bg-[#F0F5FA] text-[#2B659D] ring-1 ring-[#134883]/10"
                                  : "bg-white/10 text-[#F2CF00] ring-1 ring-white/10"
                              }`}
                            >
                              Programme {programme.number}
                            </span>
                          </div>

                          <p
                            className={`mt-5 text-[11px] font-bold uppercase tracking-[0.12em] ${
                              isPrimary ? "text-[#2B659D]" : "text-[#F2CF00]"
                            }`}
                          >
                            {programme.subtitle}
                          </p>

                          <h3 className="mt-2 text-[23px] font-extrabold tracking-tight sm:text-[27px]">
                            {programme.title}
                          </h3>

                          <p
                            className={`mt-3 text-[13px] leading-6 ${
                              isPrimary ? "text-slate-600" : "text-blue-100/80"
                            }`}
                          >
                            {programme.description}
                          </p>

                          <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {programme.features.map((feature) => (
                              <div
                                key={feature}
                                className={`flex items-start gap-2 rounded-xl px-2.5 py-1.5 transition ${
                                  isPrimary
                                    ? "bg-[#F4F7FB]/75 hover:bg-[#F0F5FA]"
                                    : "bg-white/[0.04] hover:bg-white/[0.08]"
                                }`}
                              >
                                <CheckCircle2
                                  size={16}
                                  className="mt-0.5 shrink-0 text-[#C6A000]"
                                />
                                <span
                                  className={`text-xs leading-5 ${
                                    isPrimary
                                      ? "text-slate-700"
                                      : "text-blue-50"
                                  }`}
                                >
                                  {feature}
                                </span>
                              </div>
                            ))}
                          </div>

                          <Link
                            href="/contact"
                            className={`mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold transition duration-300 hover:gap-3.5 ${
                              isPrimary
                                ? "bg-[#134883] text-white shadow-[0_12px_24px_-8px_rgba(19,72,131,0.45)] hover:bg-[#071F40]"
                                : "bg-[#F2CF00] text-[#071F40] shadow-[0_12px_26px_-8px_rgba(242,207,0,0.5)] hover:bg-white"
                            }`}
                          >
                            Enquire Now
                            <ArrowUpRight size={16} />
                          </Link>
                        </div>
                      </article>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SUBJECTS ================= */}
        <section className={sectionClass}>
          <div className={containerClass}>
            <SectionHeading
              eyebrow="Subjects Covered"
              title="Master the Three Core Subjects."
              description="Build your knowledge and problem-solving ability across the three essential subjects of JEE preparation."
            />

            <div className="grid gap-6 md:grid-cols-3">
              {subjects.map((subject, index) => {
                const Icon = subject.icon;

                return (
                  <ScrollReveal3D
                    key={subject.name}
                    delay={index * 95}
                    className="h-full"
                  >
                    <TiltCard3D maxTilt={8} className="h-full rounded-3xl">
                      <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#134883]/15 bg-gradient-to-b from-white via-white to-[#F4F7FB]/75 p-6 shadow-[0_16px_36px_-20px_rgba(19,72,131,0.22)] transition-colors duration-300 hover:border-[#F2CF00] hover:shadow-[0_26px_52px_-18px_rgba(19,72,131,0.28)]">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#134883] to-[#071F40] text-[#F2CF00] shadow-md transition duration-300 group-hover:scale-105 group-hover:from-[#F2CF00] group-hover:to-[#e5c200] group-hover:text-[#071F40]">
                              <Icon size={24} />
                            </span>

                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F7FB] text-slate-400 transition duration-300 group-hover:bg-[#F2CF00]/20 group-hover:text-[#134883]">
                              <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              />
                            </span>
                          </div>

                          <h3 className="mt-5 text-[21px] font-extrabold text-[#134883]">
                            {subject.name}
                          </h3>

                          <p className="mt-2 text-[13px] leading-6 text-slate-600">
                            {subject.description}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-slate-200/80 pt-4">
                          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#2B659D]">
                            Key areas
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {subject.topics.map((topic) => (
                              <span
                                key={topic}
                                className="rounded-lg border border-[#134883]/10 bg-[#F0F5FA] px-2.5 py-1.5 text-[10px] font-semibold text-[#134883] shadow-2xs transition group-hover:border-[#F2CF00]/70 group-hover:bg-white"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      </article>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= LEARNING METHOD ================= */}
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_bottom_right,_#134883_0%,_#071F40_60%,_#04142b_100%)] px-5 py-16 text-white sm:px-8 lg:py-20">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#F2CF00]/10 blur-3xl" />

          <div className={`${containerClass} relative`}>
            <ScrollReveal3D className="mb-10 max-w-[650px]">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-[#F2CF00]">
                  Our Learning Approach
                </p>
              </div>

              <h2 className="mt-3 text-[30px] font-extrabold leading-tight tracking-tight sm:text-[38px]">
                Think Clearly. Practise Consistently. Improve Continuously.
              </h2>

              <p className="mt-3 text-[13px] leading-7 text-blue-100/75">
                A structured learning process helps students understand concepts,
                solve problems, assess their progress and improve throughout
                their preparation.
              </p>
            </ScrollReveal3D>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {learningSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <ScrollReveal3D
                    key={step.title}
                    delay={index * 85}
                    className="h-full"
                  >
                    <TiltCard3D
                      maxTilt={8}
                      sheenColor="rgba(242, 207, 0, 0.25)"
                      className="h-full rounded-2xl"
                    >
                      <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] backdrop-blur-md transition-colors duration-300 hover:border-[#F2CF00]/60">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-[0_12px_24px_-8px_rgba(242,207,0,0.5)] transition-transform duration-300 group-hover:scale-105">
                              <Icon size={23} />
                            </span>

                            <span className="text-4xl font-black text-white/15 transition duration-300 group-hover:text-[#F2CF00]/35">
                              0{index + 1}
                            </span>
                          </div>

                          <h3 className="mt-5 text-[16px] font-extrabold">
                            {step.title}
                          </h3>

                          <p className="mt-2 text-[13px] leading-6 text-blue-100/70">
                            {step.description}
                          </p>
                        </div>

                        <div className="mt-5 h-1 w-10 rounded-full bg-[#F2CF00] transition-all duration-300 group-hover:w-full" />
                      </article>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE TESLA ================= */}
        <section className="bg-[#F4F7FB] px-5 py-16 sm:px-8 lg:py-20">
          <div
            className={`${containerClass} grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14`}
          >
            <ScrollReveal3D>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-[#A98700]">
                  The TESLA Learning Experience
                </p>
              </div>

              <h2 className="mt-3 text-[30px] font-extrabold leading-[1.14] tracking-tight text-[#134883] sm:text-[38px]">
                Think Beyond Limits.
                <span className="block text-[#2B659D]">Build Your Future.</span>
              </h2>

              <p className="mt-4 text-[14px] leading-7 text-slate-600">
                A meaningful preparation journey needs a clear academic
                direction, regular practice and the right learning environment.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#134883] px-6 py-3.5 text-xs font-bold text-white shadow-[0_14px_28px_-10px_rgba(19,72,131,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#071F40]"
              >
                Connect With TESLA
                <ArrowUpRight size={16} />
              </Link>
            </ScrollReveal3D>

            <div className="grid gap-4 sm:grid-cols-2">
              {advantages.map((item, index) => {
                const Icon = item.icon;

                return (
                  <ScrollReveal3D
                    key={item.title}
                    delay={index * 80}
                    className="h-full"
                  >
                    <TiltCard3D maxTilt={8} className="h-full rounded-2xl">
                      <article className="group h-full rounded-2xl border border-[#134883]/15 bg-white p-5 shadow-[0_14px_30px_-18px_rgba(19,72,131,0.22)] transition-colors duration-300 hover:border-[#F2CF00] hover:shadow-[0_22px_42px_-16px_rgba(19,72,131,0.25)]">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F5FA] text-[#B58F00] shadow-inner transition duration-300 group-hover:scale-105 group-hover:bg-[#F2CF00] group-hover:text-[#071F40]">
                          <Icon size={22} />
                        </span>

                        <h3 className="mt-4 text-[14px] font-extrabold text-[#134883]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-slate-600">
                          {item.description}
                        </p>
                      </article>
                    </TiltCard3D>
                  </ScrollReveal3D>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className={sectionClass}>
          <div className="mx-auto max-w-[850px]">
            <ScrollReveal3D className="mb-8 text-center">
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.19em] text-[#A98700]">
                  Frequently Asked Questions
                </p>
              </div>

              <h2 className="mt-3 text-[29px] font-extrabold tracking-tight text-[#134883] sm:text-[36px]">
                Questions About JEE Preparation?
              </h2>
            </ScrollReveal3D>

            <div className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <ScrollReveal3D key={faq.question} delay={index * 70}>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[#134883]/25 bg-white shadow-[0_18px_38px_-18px_rgba(19,72,131,0.24)]"
                          : "border-[#134883]/12 bg-white shadow-2xs hover:border-[#F2CF00]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left sm:px-6"
                        aria-expanded={isOpen}
                      >
                        <span className="text-[13px] font-bold text-[#134883] sm:text-[14px]">
                          {faq.question}
                        </span>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 ${
                            isOpen
                              ? "rotate-180 bg-[#F2CF00] text-[#071F40] shadow-xs"
                              : "bg-[#F0F5FA] text-[#A98700]"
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
                          <p className="border-t border-slate-100 px-5 pb-5 pt-3.5 text-[13px] leading-7 text-slate-600 sm:px-6">
                            {faq.answer}
                          </p>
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