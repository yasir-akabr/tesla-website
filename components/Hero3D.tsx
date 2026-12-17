
"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";

const FloatingScholarshipScene = dynamic(
  () => import("@/components/3d/FloatingScholarshipScene"),
  { ssr: false }
);

const features = [
  {
    icon: ShieldCheck,
    title: "Flexible Learning",
    description: "Online & offline classes",
  },
  {
    icon: BookOpen,
    title: "Expert Mentorship",
    description: "Guidance that matters",
  },
];

export default function Hero3D() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f8fbff]">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-48 top-10 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-sky-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-indigo-100/40 blur-[100px]" />

      <div className="relative mx-auto grid min-h-[720px] max-w-[1440px] items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-4 lg:px-12 lg:py-20 xl:px-16">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-20 mx-auto w-full max-w-[650px]"
        >
          {/* Eyebrow */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-md">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-700 text-white">
              <Sparkles size={14} />
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-slate-700 sm:text-xs">
              Admission & Scholarship Test
            </span>
            <span className="rounded-md bg-blue-700 px-2 py-1 text-[10px] font-extrabold tracking-wider text-white">
              ASAT
            </span>
          </div>

          {/* Main heading */}
          <h1 className="max-w-[680px] text-[42px] font-black leading-[1.08] tracking-[-0.045em] text-[#e75715] sm:text-5xl md:text-6xl xl:text-[70px]">
            Turn Your
            <span className="block">Ambition Into</span>
            <span className="relative mt-1 block bg-gradient-to-r from-[#155eef] via-[#c47010] to-[#36b5e9] bg-clip-text text-transparent">
              Achievement.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[540px] text-[15px] leading-[1.9] text-slate-600 sm:text-[17px]">
            Build strong concepts, learn from experienced educators and
            prepare with confidence. Discover the right academic pathway
            and scholarship opportunities through ASAT.
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#asat"
              className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-xl bg-[#155eef] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_30px_rgba(21,94,239,0.23)] transition duration-300 hover:-translate-y-1 hover:bg-[#104bc5] hover:shadow-[0_16px_35px_rgba(21,94,239,0.3)]"
            >
              Register for ASAT
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#courses"
              className="group inline-flex min-h-[56px] items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-[#17243b] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50"
            >
              Explore Courses
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Features */}
          <div className="mt-12 grid max-w-[520px] grid-cols-1 gap-5 border-t border-slate-200/80 pt-7 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white shadow-sm">
                    <Icon size={21} className="text-blue-700" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#17243b]">
                      {feature.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT: 3D VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[690px] lg:ml-auto"
        >
          {/* Soft glow */}
          <div className="pointer-events-none absolute inset-[12%] rounded-full bg-blue-300/30 blur-[90px]" />

          {/* Scene */}
          <div className="relative z-10 h-[420px] w-full sm:h-[540px] lg:h-[610px]">
            <FloatingScholarshipScene />
          </div>

          {/* Floating achievement card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-[17%] z-20 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-[0_18px_50px_rgba(15,35,70,0.13)] backdrop-blur-xl sm:left-[-12px] sm:p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                <Trophy size={21} className="text-blue-700" />
              </div>
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-slate-400">
                  Your Goal
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#17243b]">
                  Academic Success
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floating scholarship card */}
          <motion.div
            animate={{ y: [0, 11, 0] }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-[13%] right-0 z-20 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-[0_18px_50px_rgba(15,35,70,0.13)] backdrop-blur-xl sm:right-[-8px] sm:p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50">
                <Award size={22} className="text-amber-500" />
              </div>
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-slate-400">
                  Opportunity
                </p>
                <p className="mt-1 text-sm font-extrabold text-[#17243b]">
                  Scholarships
                </p>
              </div>
            </div>
          </motion.div>

          {/* Top status label */}
          <div className="absolute right-[5%] top-[7%] z-20 flex items-center gap-2 rounded-full border border-white bg-white/95 px-3.5 py-2.5 shadow-lg shadow-slate-200/60">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[9px] font-extrabold tracking-[0.12em] text-slate-600 sm:text-[10px]">
              LEARN · GROW · ACHIEVE
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom transition */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
    </section>
  );
}
