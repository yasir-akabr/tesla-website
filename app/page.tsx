
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroOrbit from "@/components/HeroOrbit";
import FreeDemoSection from "@/components/FreeDemoSection";
import ProgrammesSection from "@/components/ProgrammesSection";
import ResultsSection from "@/components/ResultsSection";
import "./globals.css";

import {
  Atom,
  HeartPulse,
  BookOpen,
  ArrowRight,
  ArrowUpRight,
  Target,
  Users,
  Trophy,
  GraduationCap,
  Lightbulb,
  ClipboardCheck,
  CheckCircle2,
  Award,
  Clock,
  ShieldCheck,
  Plus,
  Brain,
  MessageCircle,
  Compass,
  FileText,
  Rocket,
} from "lucide-react";

/* ============================ BRAND COLORS ============================ */

const NAVY = "#134883";
const ORANGE = "#F2CF00";
const LIGHT = "#F5F5F7";

const HERO_IMG = "/images/hero-students.jfif";

/* ============================ YOUR CONTENT ============================ */

const courses = [
  {
    title: "JEE Preparation",
    category: "Engineering",
    description:
      "Build strong concepts, sharpen analytical thinking and develop the problem-solving skills required for engineering entrance examinations.",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    icon: Atom,
  },
  {
    title: "NEET Preparation",
    category: "Medical",
    description:
      "Develop a deeper understanding of biology, physics and chemistry through structured learning and focused preparation.",
    subjects: ["Physics", "Chemistry", "Biology"],
    icon: HeartPulse,
  },
  {
    title: "Foundation Programme",
    category: "Early preparation",
    description:
      "Strengthen academic fundamentals, improve logical thinking and build the right habits for future competitive examinations.",
    subjects: ["Science", "Mathematics", "Logical thinking"],
    icon: BookOpen,
  },
];

const features = [
  {
    icon: Brain,
    title: "Concept-Driven Learning",
    description:
      "Understand the why behind every concept and develop knowledge that lasts beyond examinations.",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Get academic guidance and direction to help you make confident progress towards your goals.",
  },
  {
    icon: ClipboardCheck,
    title: "Continuous Assessment",
    description:
      "Identify strengths and learning gaps through regular practice and meaningful assessment.",
  },
  {
    icon: Lightbulb,
    title: "Personal Attention",
    description:
      "Create opportunities to ask questions, resolve doubts and improve your understanding.",
  },
];

const admissionSteps = [
  {
    icon: MessageCircle,
    title: "Connect With Us",
    text: "Ask about programmes and admission.",
  },
  {
    icon: Compass,
    title: "Explore Your Options",
    text: "Find the right programme for your goals.",
  },
  {
    icon: FileText,
    title: "Understand the Process",
    text: "Get information about eligibility and assessments.",
  },
  {
    icon: Rocket,
    title: "Begin Learning",
    text: "Take your next step towards your ambitions.",
  },
];

const development = [
  {
    icon: Target,
    title: "Set Clear Goals",
    description:
      "Understand your ambitions and create a direction for your academic journey.",
  },
  {
    icon: Clock,
    title: "Stay Consistent",
    description:
      "Develop disciplined study habits and make steady progress every day.",
  },
  {
    icon: Trophy,
    title: "Celebrate Progress",
    description:
      "Recognise improvement, effort and milestones along the learning journey.",
  },
];

const faqs = [
  {
    question: "What is ASAT?",
    answer:
      "ASAT stands for Admission and Scholarship Test. It gives students an opportunity to demonstrate their academic preparation and explore scholarship eligibility.",
  },
  {
    question: "Which programmes are available?",
    answer:
      "The programmes presented here include JEE preparation, NEET preparation and Foundation learning. Please contact the institute to confirm current batches.",
  },
  {
    question: "How can I apply for admission?",
    answer:
      "Use the Apply Now or Contact options to enquire about admission, available programmes and the application process.",
  },
  {
    question: "How can I learn about scholarships?",
    answer:
      "Contact the institute to ask about ASAT dates, eligibility, examination details and scholarship opportunities.",
  },
];

/* ============================== HELPERS =============================== */

const ring =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2CF00] focus-visible:ring-offset-2";

const sectionPad = "px-5 py-14 sm:px-10 sm:py-16 lg:py-20";

const h2 =
  "text-[28px] font-bold leading-[1.15] tracking-[-0.03em] sm:text-4xl lg:text-[40px]";

const gradText =
  "bg-gradient-to-r from-[#134883] via-[#2B659D] to-[#F2CF00] bg-clip-text text-transparent";

function Tag({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${dark
          ? "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur"
          : "bg-white text-[#134883] shadow-sm ring-1 ring-[#134883]/10"
        }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${dark ? "bg-[#F2CF00]" : "bg-[#F2CF00]"
          }`}
      />
      {children}
    </span>
  );
}

/* ================================ PAGE ================================ */

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#134883]">
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes floaty {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .floaty {
          animation: floaty 6s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .floaty { animation: none; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      <Navbar />

      {/* ============================ HERO ============================ */}

      <section className="relative overflow-hidden bg-[#F5F5F7]">
        <div className="relative mx-auto grid min-h-[560px] max-w-[1440px] items-center lg:grid-cols-[0.9fr_1.1fr]">

          {/* LEFT SIDE: TEXT */}

          <div className="relative z-10 px-5 py-7 sm:px-10 lg:py-8 lg:pl-16 xl:pl-24">
            <Tag>Admission &amp; Scholarship Test</Tag>

            <h1 className="mt-5 max-w-[600px] text-[36px] font-bold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-[50px] xl:text-[54px]">
              Education That Shapes Your{" "}
              <span className={gradText}>Tomorrow.</span>
            </h1>

            <p className="mt-5 max-w-[470px] text-[15px] leading-7 text-slate-600 sm:text-base">
              Discover a learning experience built around strong concepts,
              expert guidance and academic excellence. Your ambitions deserve
              the right direction.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#contact"
                className={`group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#134883] to-[#F2CF00] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#134883]/20 transition hover:-translate-y-0.5 hover:shadow-2xl ${ring}`}
              >
                Start Your Journey
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#courses"
                className={`inline-flex items-center gap-3 rounded-full border border-[#134883]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#134883] transition hover:border-[#F2CF00] hover:text-[#B59600] ${ring}`}
              >
                Explore Programmes
                <ArrowUpRight size={16} />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-200 pt-5">
              {[
                "Strong Concepts",
                "Expert Guidance",
                "Academic Growth",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-600"
                >
                  <CheckCircle2 size={16} className="text-[#F2CF00]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT SIDE: 3D ORBIT ANIMATION */}

          <div className="relative min-h-[420px] overflow-hidden sm:min-h-[500px] lg:min-h-[560px]">
            <div className="absolute inset-0">
              <HeroOrbit />
            </div>
          </div>
        </div>
      </section>

      {/* ============================ ABOUT ============================ */}

      <section id="about" className={`scroll-mt-24 ${sectionPad}`}>
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative pb-8 pr-5 sm:pr-8">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[32px] bg-gradient-to-br from-[#F2CF00]/15 to-[#134883]/10" />

            <img
              src={HERO_IMG}
              alt="Students learning together"
              className="relative h-[320px] w-full rounded-[32px] object-cover shadow-2xl shadow-[#134883]/15 sm:h-[400px]"
            />

            <div className="absolute bottom-0 right-0 max-w-[240px] rounded-3xl bg-gradient-to-br from-[#134883] to-[#0D3564] p-5 text-white shadow-2xl">
              <GraduationCap size={28} className="text-[#F2CF00]" />
              <p className="mt-3 text-lg font-bold">Think Beyond.</p>
              <p className="mt-1 text-[13px] leading-5 text-white/75">
                Learn with purpose. Grow with confidence.
              </p>
            </div>
          </div>

          <div>
            <Tag>About ASAT Academy</Tag>

            <h2 className={`${h2} mt-5`}>
              Building More Than{" "}
              <span className={gradText}>Academic Success.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-slate-600 sm:text-base">
              Every student&apos;s journey is different. A strong learning
              environment helps students develop understanding, discipline
              and the confidence to work towards their academic ambitions.
            </p>

            <p className="mt-3 text-[15px] leading-7 text-slate-500">
              Through structured preparation, academic guidance and
              continuous learning, students can build a foundation for the
              challenges ahead.
            </p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                "Structured preparation",
                "Academic guidance",
                "Continuous learning",
                "Strong foundations",
              ].map((t) => (
                <div
                  key={t}
                  className="flex items-center gap-3 rounded-xl bg-[#F5F5F7] px-4 py-3 text-sm font-semibold"
                >
                  <CheckCircle2 size={18} className="text-[#F2CF00]" />
                  {t}
                </div>
              ))}
            </div>

            <a
              href="#approach"
              className={`group mt-7 inline-flex items-center gap-3 rounded-full bg-[#134883] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#F2CF00] hover:text-[#134883] ${ring}`}
            >
              Discover Our Approach
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* ========================== PROGRAMMES ========================== */}


      {/* ========================== PROGRAMMES ========================== */}

      <section
        id="courses"
        className={`scroll-mt-24 bg-[#F5F5F7] ${sectionPad}`}
      >
        <div className="mx-auto max-w-[1240px]">

          {/* Section heading */}
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Tag>Academic Programmes</Tag>

              <h2 className={`${h2} mt-5 max-w-[620px]`}>
                Find Your Path.{" "}
                <span className={gradText}>Define Your Future.</span>
              </h2>
            </div>

            <p className="max-w-[380px] text-sm leading-7 text-slate-600">
              Explore programmes designed to support students at different
              stages of their academic and competitive examination journey.
            </p>
          </div>

          {/* Programme list */}
          <div className="border-t border-[#134883]/15">

            {courses.map((c, index) => {
              const Icon = c.icon;

              return (
                <article
                  key={c.title}
                  className="group relative grid gap-6 border-b border-[#134883]/15 py-9 transition-all duration-300 hover:bg-white/70 sm:py-11 lg:grid-cols-[100px_1fr_1.2fr_170px] lg:items-center lg:gap-8 lg:px-5"
                >

                  {/* Programme number */}
                  <div className="flex items-center gap-4 lg:block">
                    <span className="text-4xl font-extralight tracking-tighter text-[#134883]/20 transition-colors duration-300 group-hover:text-[#F2CF00] sm:text-5xl">
                      0{index + 1}
                    </span>

                    <span className="h-px w-10 bg-[#F2CF00] lg:hidden" />
                  </div>

                  {/* Programme title */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#2B659D]">
                      {c.category}
                    </span>

                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#134883] transition-colors duration-300 group-hover:text-[#2B659D] sm:text-3xl">
                      {c.title}
                    </h3>
                  </div>

                  {/* Description and subjects */}
                  <div>
                    <p className="max-w-[540px] text-sm leading-7 text-slate-600">
                      {c.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                      {c.subjects.map((subject) => (
                        <span
                          key={subject}
                          className="flex items-center gap-2 text-xs font-semibold text-[#134883]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Explore programme */}
                  <div className="flex items-center justify-between gap-4 lg:justify-end">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#134883]/15 bg-white text-[#134883] transition-all duration-300 group-hover:border-[#F2CF00] group-hover:bg-[#F2CF00] group-hover:text-[#134883] group-hover:shadow-lg">
                      <Icon size={25} strokeWidth={1.6} />
                    </span>

                    <a
                      href="#contact"
                      className={`inline-flex items-center gap-2 text-xs font-bold text-[#134883] transition-all duration-300 hover:gap-4 hover:text-[#2B659D] ${ring}`}
                    >
                      Explore Programme

                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#134883] text-white transition-all duration-300 group-hover:bg-[#F2CF00] group-hover:text-[#134883]">
                        <ArrowUpRight size={16} />
                      </span>
                    </a>
                  </div>

                </article>
              );
            })}

          </div>

          {/* Bottom note */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium text-slate-500">
              Building strong foundations for tomorrow's achievers.
            </p>

            <a
              href="#contact"
              className={`inline-flex items-center gap-2 text-xs font-bold text-[#134883] transition hover:text-[#2B659D] ${ring}`}
            >
              Talk to our academic team
              <ArrowUpRight size={15} />
            </a>
          </div>

        </div>
      </section>


      {/* ============================ APPROACH ============================ */}

      <section id="approach" className="scroll-mt-24 pt-12 pb-4 md:pt-16 md:pb-5">
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto max-w-[700px] text-center">
            <Tag>The ASAT Difference</Tag>

            <h2 className={`${h2} mt-5`}>
              The Right Environment.{" "}
              <span className={gradText}>The Right Direction.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-7 text-slate-600">
              An effective learning experience is about more than completing
              lessons. It is about understanding, practice and meaningful
              academic progress.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => {
              const Icon = f.icon;

              return (
                <div
                  key={f.title}
                  className="group rounded-[22px] border border-slate-200 bg-white p-6 transition duration-300 hover:border-[#134883] hover:bg-gradient-to-br hover:from-[#134883] hover:to-[#0D3564] hover:shadow-[0_30px_60px_-30px_rgba(19,72,131,0.5)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F2CF00]/20 text-[#B59600] transition group-hover:bg-[#F2CF00] group-hover:text-[#134883]">
                    <Icon size={24} />
                  </span>

                  <h3 className="mt-5 text-lg font-bold text-[#134883] transition group-hover:text-white">
                    {f.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600 transition group-hover:text-white/75">
                    {f.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <FreeDemoSection />
      {/* =========================== ADMISSIONS =========================== */}

      <section
        id="admissions"
        className="scroll-mt-24 bg-[#F5F5F7] px-5 pt-14 pb-4 sm:px-10 sm:pt-16 sm:pb-5 lg:pt-20 lg:pb-6"
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Tag>Admissions</Tag>

              <h2 className={`${h2} mt-5`}>
                Your Next Chapter{" "}
                <span className={gradText}>Starts Here.</span>
              </h2>

              <p className="mt-4 max-w-[560px] text-[15px] leading-7 text-slate-600">
                Discover the programmes, understand the admission process
                and take a confident first step towards your academic future.
              </p>
            </div>

            <a
              href="#contact"
              className={`group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-gradient-to-r from-[#134883] to-[#F2CF00] px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#134883]/20 transition hover:-translate-y-0.5 hover:shadow-2xl ${ring}`}
            >
              Enquire About Admission
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          <ol className="relative mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <span
              className="absolute left-[12%] right-[12%] top-[46px] hidden h-px border-t-2 border-dashed border-[#F2CF00]/60 lg:block"
              aria-hidden
            />

            {admissionSteps.map((s, i) => {
              const Icon = s.icon;

              return (
                <li
                  key={s.title}
                  className="relative rounded-[22px] border border-slate-200/80 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#F2CF00]/40 hover:shadow-xl hover:shadow-[#134883]/10"
                >
                  <span className="relative mx-auto flex h-[60px] w-[60px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#134883] to-[#F2CF00] text-white shadow-lg shadow-[#134883]/20 ring-[6px] ring-white">
                    <Icon size={26} />

                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#F2CF00] text-[11px] font-extrabold text-[#134883] ring-2 ring-white">
                      {i + 1}
                    </span>
                  </span>

                  <h3 className="mt-5 text-base font-bold text-[#134883]">
                    {s.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {s.text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <ProgrammesSection />
      {/* ======================= SCHOLARSHIP (ASAT) ======================= */}

      <section id="asat" className={`scroll-mt-24 ${sectionPad}`}>
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Tag>Scholarship Opportunities</Tag>

            <h2 className={`${h2} mt-5`}>
              Your Potential{" "}
              <span className={gradText}>Deserves a Chance.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-slate-600 sm:text-base">
              The Admission and Scholarship Test offers students an
              opportunity to demonstrate their academic preparation and
              enquire about available scholarship opportunities.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Ask about test eligibility",
                "Understand examination details",
                "Explore scholarship opportunities",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F2CF00]/20 text-[#B59600]">
                    <CheckCircle2 size={17} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`group mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#134883] to-[#F2CF00] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-[#134883]/20 transition hover:-translate-y-0.5 hover:shadow-2xl ${ring}`}
            >
              Enquire About ASAT
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-[40px] bg-gradient-to-br from-[#F2CF00]/20 via-[#134883]/10 to-transparent blur-2xl" />

            <div className="absolute inset-0 rotate-2 rounded-[28px] bg-[#134883]/10" />

            <div className="relative overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-30px_rgba(19,72,131,0.35)] ring-1 ring-slate-200">
              <div className="relative overflow-hidden bg-gradient-to-br from-[#134883] via-[#2B659D] to-[#F2CF00] p-7 text-white sm:p-8">
                <div className="absolute -right-14 -top-14 h-48 w-48 rounded-full border-[30px] border-white/[0.07]" />

                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white/75">
                      Admission &amp; Scholarship Test
                    </p>

                    <p className="mt-2 text-[28px] font-bold leading-tight tracking-tight">
                      Discover Your{" "}
                      <span className="block text-[#F8DE65]">
                        Opportunities.
                      </span>
                    </p>
                  </div>

                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#134883] shadow-lg">
                    <Award size={26} />
                  </span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-4 -top-4 h-8 w-8 rounded-full bg-white ring-1 ring-slate-200" />
                <div className="absolute -right-4 -top-4 h-8 w-8 rounded-full bg-white ring-1 ring-slate-200" />

                <div className="mx-7 border-t-2 border-dashed border-[#F2CF00]/60 sm:mx-8" />
              </div>

              <div className="p-7 sm:p-8">
                <p className="text-sm leading-7 text-slate-600">
                  Get in touch with the institute for information about ASAT
                  registration, test dates, eligibility and scholarship details.
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <ShieldCheck size={21} className="text-[#B59600]" />
                  <p className="text-sm font-semibold text-[#134883]">
                    Learn about available opportunities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= STUDENT DEVELOPMENT ======================= */}

      <section
        id="results"
        className={`scroll-mt-24 bg-[#F5F5F7] pt-16 pb-4`}
      >
        <div className="mx-auto max-w-[1240px]">
          <div className="mx-auto max-w-[680px] text-center">
            <Tag>Student Development</Tag>

            <h2 className={`${h2} mt-5`}>
              Small Steps.{" "}
              <span className={gradText}>Meaningful Progress.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-7 text-slate-600">
              Academic growth comes through consistency, practice,
              determination and the right guidance.
            </p>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {development.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-[24px] bg-white p-7 shadow-sm ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#134883]/10"
                >
                  <Icon
                    size={150}
                    strokeWidth={0.7}
                    className="absolute -bottom-6 -right-6 text-[#134883]/[0.06] transition-transform duration-700 group-hover:rotate-6"
                    aria-hidden
                  />

                  <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#134883] to-[#F2CF00] text-white shadow-lg shadow-[#134883]/20">
                    <Icon size={24} />
                  </span>

                  <h3 className="relative mt-5 text-xl font-bold tracking-tight text-[#134883]">
                    {item.title}
                  </h3>

                  <p className="relative mt-2 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <ResultsSection />
      {/* ============================== FAQ ============================== */}

      <section id="faq" className={`scroll-mt-24 ${sectionPad}`}>
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Tag>Frequently Asked Questions</Tag>

            <h2 className={`${h2} mt-5`}>
              Everything You{" "}
              <span className={gradText}>Need to Know.</span>
            </h2>

            <p className="mt-4 max-w-[380px] text-sm leading-7 text-slate-600">
              Find answers to common questions about programmes, admissions
              and scholarship opportunities.
            </p>

            <a
              href="#contact"
              className={`mt-6 inline-flex items-center gap-3 font-bold text-[#134883] transition hover:gap-5 hover:text-[#B59600] ${ring}`}
            >
              Still have questions?
              <ArrowRight size={17} />
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-slate-200 bg-white px-6 py-4 transition open:border-[#F2CF00]/40 open:shadow-[0_24px_50px_-30px_rgba(19,72,131,0.25)] sm:px-7"
              >
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-5 rounded-lg text-base font-bold text-[#134883] [&::-webkit-details-marker]:hidden ${ring}`}
                >
                  {faq.question}

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2CF00]/20 text-[#B59600] transition-all group-open:rotate-45 group-open:bg-[#F2CF00] group-open:text-[#134883]">
                    <Plus size={19} />
                  </span>
                </summary>

                <p className="mt-4 max-w-xl border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
