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
  GraduationCap,
  Lightbulb,
  Microscope,
  Target,
  Users,
  Atom,
  FlaskConical,
  Calculator,
  Sparkles,
  Trophy,
  ClipboardCheck,
} from "lucide-react";

const containerClass = "mx-auto max-w-[1160px]";

const subjects = [
  {
    name: "Physics",
    subtitle: "Understand the principles of science",
    description:
      "Develop conceptual clarity through explanations of fundamental principles, practical applications and numerical problem-solving.",
    icon: Atom,
    color: "bg-blue-50 text-[#134883] ring-1 ring-blue-100",
    focusNote: "Mechanics, laws of motion, fields, waves & applied labs",
  },
  {
    name: "Chemistry",
    subtitle: "Learn concepts with clarity",
    description:
      "Explore physical, organic and inorganic chemistry through systematic learning and regular practice.",
    icon: FlaskConical,
    color: "bg-amber-50 text-[#A47B00] ring-1 ring-amber-200/70",
    focusNote: "Atomic structure, bonding, reactions & quantitative analysis",
  },
  {
    name: "Mathematics",
    subtitle: "Build logical thinking",
    description:
      "Strengthen mathematical understanding, analytical thinking and problem-solving abilities.",
    icon: Calculator,
    color: "bg-blue-50 text-[#134883] ring-1 ring-blue-100",
    focusNote: "Algebraic proof, calculus intuition, geometry & modeling",
  },
  {
    name: "Biology",
    subtitle: "Explore the science of life",
    description:
      "Understand biological systems, important concepts and subject fundamentals through structured learning.",
    icon: Microscope,
    color: "bg-amber-50 text-[#A47B00] ring-1 ring-amber-200/70",
    focusNote: "Cell biology, physiology, genetics & ecological systems",
  },
];

const teachingPoints = [
  {
    number: "01",
    title: "Concept-Based Teaching",
    description:
      "Focus on understanding the fundamentals of every topic before moving towards advanced concepts.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Interactive Learning",
    description:
      "Encourage students to participate, ask questions and develop a deeper understanding.",
    icon: Brain,
  },
  {
    number: "03",
    title: "Regular Assessment",
    description:
      "Use practice and assessments to identify learning gaps and evaluate academic progress.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Individual Guidance",
    description:
      "Support students with academic guidance, doubt-solving and a focused learning approach.",
    icon: Users,
  },
];

const benefits = [
  {
    title: "Strong Fundamentals",
    description:
      "Build a solid foundation in important academic concepts and subjects.",
    icon: BookOpen,
  },
  {
    title: "Focused Preparation",
    description:
      "Follow a structured learning approach for school and competitive examinations.",
    icon: Target,
  },
  {
    title: "Continuous Improvement",
    description:
      "Improve understanding through practice, revision and performance evaluation.",
    icon: Trophy,
  },
];

function Tilt3DPanel({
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

export default function FacultyPage() {
  const [activeSubjectIndex, setActiveSubjectIndex] = useState(0);
  const featuredSubject = subjects[activeSubjectIndex];
  const FeaturedIcon = featuredSubject.icon;

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white text-[#134883] selection:bg-[#F2CF00] selection:text-[#071F40]">
        {/* ================= SPLIT EDITORIAL HERO ================= */}
        <section className="relative overflow-hidden bg-[linear-gradient(125deg,#071F40_0%,#0c305e_52%,#134883_100%)] text-white">
          <div className="pointer-events-none absolute -right-28 top-10 h-[440px] w-[440px] rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 left-1/4 h-[340px] w-[340px] rounded-full bg-[#F2CF00]/10 blur-3xl" />

          <div
            className={`${containerClass} relative grid items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:py-20`}
          >
            <div>
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#F2CF00]/35 bg-white/[0.08] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2CF00] backdrop-blur-md">
                <Sparkles size={13} />
                OUR FACULTY
              </div>

              <h1 className="max-w-[660px] text-[40px] font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[58px]">
                Great Teaching.
                <span className="mt-2 block bg-gradient-to-r from-[#F2CF00] via-[#ffe047] to-[#e2be00] bg-clip-text text-transparent">
                  Stronger Futures.
                </span>
              </h1>

              <p className="mt-6 max-w-[560px] text-[15px] leading-8 text-blue-100/80">
                Every student&apos;s journey towards success begins with the right
                guidance. Discover our academic approach, subject expertise and
                commitment to meaningful learning.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F2CF00] px-6 py-3.5 text-sm font-extrabold text-[#071F40] shadow-[0_14px_30px_-8px_rgba(242,207,0,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Connect With Us
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="#teaching"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#F2CF00] hover:text-[#F2CF00]"
                >
                  Our Teaching Approach
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6">
                {[
                  "Concept Clarity",
                  "Academic Guidance",
                  "Student Development",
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

            {/* 3D FLOATING SPECIMEN CARD */}
            <div className="relative mx-auto w-full max-w-[430px] py-4">
              <div className="pointer-events-none absolute -inset-3 rounded-[34px] border border-dashed border-[#F2CF00]/25" />

              <Tilt3DPanel
                maxTilt={7}
                sheenColor="rgba(242, 207, 0, 0.24)"
                className="rounded-[28px]"
              >
                <div className="rounded-[28px] border border-white/15 bg-gradient-to-b from-white/[0.12] to-white/[0.04] p-6 shadow-[0_32px_75px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl sm:p-7">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2CF00]">
                        Academic Pillars
                      </p>
                      <p className="mt-1 text-base font-extrabold text-white">
                        Core Faculty Disciplines
                      </p>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-md">
                      <GraduationCap size={22} />
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {subjects.map((subj) => {
                      const SubjIcon = subj.icon;
                      return (
                        <div
                          key={subj.name}
                          className="group/item rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 transition duration-300 hover:border-[#F2CF00]/50 hover:bg-white/[0.1]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2CF00]/15 text-[#F2CF00] transition group-hover/item:scale-105">
                              <SubjIcon size={18} />
                            </span>
                            <CheckCircle2
                              size={14}
                              className="text-[#F2CF00]/80"
                            />
                          </div>
                          <p className="mt-3 text-sm font-bold text-white">
                            {subj.name}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[10px] text-blue-100/65">
                            {subj.subtitle}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#F2CF00]/25 bg-[#F2CF00]/10 px-4 py-3 text-xs text-blue-100">
                    <span className="font-semibold">
                      Structured mentoring &amp; concept clarity
                    </span>
                    <Sparkles size={15} className="shrink-0 text-[#F2CF00]" />
                  </div>
                </div>
              </Tilt3DPanel>
            </div>
          </div>
        </section>

        {/* ================= PHILOSOPHY BAND (HORIZONTAL FLOW) ================= */}
        <section className="border-b border-slate-200/80 bg-[#F6F8FB] px-5 py-16 sm:px-8 lg:py-20">
          <div
            className={`${containerClass} grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]`}
          >
            <ScrollReveal>
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B59600]">
                  Our Academic Philosophy
                </p>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#134883] sm:text-4xl">
                Teaching That Makes A Difference.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                At TESLA, we believe that effective teaching goes beyond
                completing a syllabus. It is about helping students understand
                concepts, develop curiosity, improve problem-solving skills and
                build confidence in their academic journey.
              </p>

              <Tilt3DPanel maxTilt={6} className="mt-6 rounded-2xl">
                <div className="rounded-2xl border border-[#134883]/12 bg-white p-6 shadow-[0_14px_34px_-18px_rgba(19,72,131,0.2)]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#134883] text-[#F2CF00]">
                      <BookOpen size={21} />
                    </span>
                    <h3 className="text-lg font-extrabold text-[#134883]">
                      Inspiring Students Through Knowledge And Guidance.
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-6 text-slate-600">
                    Quality education is built on clear concepts, effective
                    teaching and a supportive academic environment.
                  </p>
                </div>
              </Tilt3DPanel>
            </ScrollReveal>

            <ScrollReveal delay={110} className="grid gap-3.5 sm:grid-cols-2">
              {[
                "Concept-focused learning",
                "Subject-wise understanding",
                "Regular practice and revision",
                "Academic mentoring",
              ].map((item, idx) => (
                <Tilt3DPanel key={item} maxTilt={7} className="rounded-2xl">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-[#F2CF00]">
                    <span className="text-xs font-black tracking-widest text-[#B59600]">
                      0{idx + 1}
                    </span>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#134883]">
                        {item}
                      </span>
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-[#B59600]"
                      />
                    </div>
                  </div>
                </Tilt3DPanel>
              ))}
            </ScrollReveal>
          </div>
        </section>

        {/* ================= INTERACTIVE SUBJECT SPOTLIGHT + CARDS ================= */}
        <section className="px-5 py-16 sm:px-8 lg:py-20">
          <div className={containerClass}>
            <ScrollReveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-[640px]">
                <div className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B59600]">
                    Subject Expertise
                  </p>
                </div>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#134883] sm:text-4xl">
                  Knowledge Across Every Core Subject.
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Explore the major academic subjects that form the foundation
                  of school education and competitive examination preparation.
                </p>
              </div>

              {/* Interactive Subject Selector Tabs */}
              <div className="flex flex-wrap gap-2">
                {subjects.map((subj, idx) => {
                  const selected = idx === activeSubjectIndex;
                  return (
                    <button
                      key={subj.name}
                      type="button"
                      onClick={() => setActiveSubjectIndex(idx)}
                      className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                        selected
                          ? "bg-[#134883] text-[#F2CF00] shadow-md"
                          : "border border-slate-200 bg-[#F6F8FB] text-[#134883] hover:border-[#F2CF00]"
                      }`}
                    >
                      {subj.name}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Featured Subject Spotlight Banner */}
            <ScrollReveal className="mb-8">
              <Tilt3DPanel maxTilt={5} className="rounded-3xl">
                <div className="grid items-center gap-6 rounded-3xl border border-[#134883]/15 bg-gradient-to-r from-[#F1F5FA] via-white to-[#F6F8FB] p-6 shadow-[0_18px_42px_-22px_rgba(19,72,131,0.22)] md:grid-cols-[auto_1fr_auto] md:p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#134883] text-[#F2CF00] shadow-md">
                    <FeaturedIcon size={32} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-2xl font-extrabold text-[#134883]">
                        {featuredSubject.name}
                      </h3>
                      <span className="rounded-full bg-[#F2CF00]/25 px-3 py-0.5 text-[11px] font-bold text-[#134883]">
                        {featuredSubject.subtitle}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {featuredSubject.description}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[#2B659D]">
                      Focus: {featuredSubject.focusNote}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 self-start rounded-xl bg-[#134883] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#071F40] md:self-center"
                  >
                    Enquire Now
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </Tilt3DPanel>
            </ScrollReveal>

            {/* 4 Subject Cards Grid */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {subjects.map((subject, index) => {
                const Icon = subject.icon;
                const isSelected = index === activeSubjectIndex;

                return (
                  <ScrollReveal
                    key={subject.name}
                    delay={index * 75}
                    className="h-full"
                  >
                    <Tilt3DPanel maxTilt={8} className="h-full rounded-3xl">
                      <div
                        onClick={() => setActiveSubjectIndex(index)}
                        className={`group flex h-full cursor-pointer flex-col justify-between rounded-3xl border p-6 transition duration-300 ${
                          isSelected
                            ? "border-[#F2CF00] bg-white shadow-[0_22px_45px_-18px_rgba(19,72,131,0.25)]"
                            : "border-slate-200/90 bg-white shadow-xs hover:border-[#F2CF00]"
                        }`}
                      >
                        <div>
                          <div
                            className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${subject.color} transition duration-300 group-hover:scale-105`}
                          >
                            <Icon size={24} />
                          </div>

                          <h3 className="text-lg font-extrabold text-[#134883]">
                            {subject.name}
                          </h3>

                          <p className="mt-1 text-xs font-semibold text-[#B59600]">
                            {subject.subtitle}
                          </p>

                          <p className="mt-3 text-[13px] leading-6 text-slate-600">
                            {subject.description}
                          </p>
                        </div>

                        <div className="mt-5 h-1 w-10 rounded-full bg-[#F2CF00] transition-all duration-300 group-hover:w-full" />
                      </div>
                    </Tilt3DPanel>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= TEACHING APPROACH (NUMBERED RAIL LAYOUT) ================= */}
        <section
          id="teaching"
          className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_#134883_0%,_#071F40_62%,_#04142b_100%)] px-5 py-16 text-white sm:px-8 lg:py-20"
        >
          <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#F2CF00]/10 blur-3xl" />

          <div className={`${containerClass} relative`}>
            <ScrollReveal className="mb-10 max-w-[680px]">
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F2CF00]">
                  Our Teaching Approach
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Creating An Environment For Better Learning.
              </h2>
              <p className="mt-3 text-sm leading-7 text-blue-100/80">
                A student-focused approach that encourages curiosity,
                understanding, consistent practice and academic improvement.
              </p>
            </ScrollReveal>

            <div className="grid gap-5 md:grid-cols-2">
              {teachingPoints.map((point, index) => {
                const Icon = point.icon;

                return (
                  <ScrollReveal
                    key={point.number}
                    delay={index * 80}
                    className="h-full"
                  >
                    <Tilt3DPanel
                      maxTilt={6}
                      sheenColor="rgba(242, 207, 0, 0.24)"
                      className="h-full rounded-2xl"
                    >
                      <div className="group flex h-full items-start gap-5 rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md transition duration-300 hover:border-[#F2CF00]/60">
                        <div className="flex shrink-0 flex-col items-center gap-2">
                          <span className="text-xs font-black tracking-widest text-[#F2CF00]">
                            {point.number}
                          </span>
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-md transition duration-300 group-hover:scale-105">
                            <Icon size={22} />
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-bold text-white">
                            {point.title}
                          </h3>
                          <p className="mt-2 text-[13px] leading-6 text-blue-100/75">
                            {point.description}
                          </p>
                        </div>
                      </div>
                    </Tilt3DPanel>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= STUDENT DEVELOPMENT ================= */}
        <section className="px-5 py-16 sm:px-8 lg:py-20">
          <div className={containerClass}>
            <ScrollReveal className="mb-10 max-w-[680px]">
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B59600]">
                  Student Development
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#134883] sm:text-4xl">
                Helping Students Move Forward With Confidence.
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                A strong academic environment should help students develop
                knowledge, discipline and the confidence to work towards their
                goals.
              </p>
            </ScrollReveal>

            <div className="grid gap-6 md:grid-cols-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <ScrollReveal
                    key={benefit.title}
                    delay={index * 90}
                    className="h-full"
                  >
                    <Tilt3DPanel maxTilt={8} className="h-full rounded-3xl">
                      <div className="group h-full rounded-3xl border border-slate-200/90 bg-gradient-to-b from-[#F6F8FB] to-white p-7 shadow-[0_14px_34px_-20px_rgba(19,72,131,0.2)] transition duration-300 hover:border-[#F2CF00]">
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#134883] shadow-sm transition duration-300 group-hover:scale-105 group-hover:bg-[#F2CF00] group-hover:text-[#071F40]">
                          <Icon size={23} />
                        </div>

                        <h3 className="text-lg font-extrabold text-[#134883]">
                          {benefit.title}
                        </h3>

                        <p className="mt-3 text-[13px] leading-6 text-slate-600">
                          {benefit.description}
                        </p>
                      </div>
                    </Tilt3DPanel>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= CTA BANNER ================= */}
       
      </main>

      <Footer />
    </>
  );
}