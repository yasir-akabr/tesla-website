
"use client";

import { useState } from "react";
import { Trophy, Medal, Star } from "lucide-react";

const results = {
  "IIT JEE": {
    heading: "Solid Preparation. Outstanding Results",
    subheading: "JEE Advanced 2026",
    highlight: "27+",
    description: "Ranks in Top 1000 AIRs",
    students: [
      { name: "Aarav Sharma", rank: "AIR 18", detail: "JEE Advanced", initials: "AS" },
      { name: "Rohan Gupta", rank: "AIR 22", detail: "JEE Advanced", initials: "RG" },
      { name: "Aditya Singh", rank: "AIR 43", detail: "JEE Advanced", initials: "AS" },
    ],
  },
  NEET: {
    heading: "We Promised. We Delivered.",
    subheading: "Outstanding Results in NEET UG 2026",
    highlight: "1000+",
    description: "Students Cleared NEET UG",
    students: [
      { name: "Sarthak Kumar", rank: "AIR 10", detail: "NEET UG", initials: "SK" },
      { name: "Vishruth Rao", rank: "AIR 114", detail: "NEET UG", initials: "VR" },
      { name: "Avinash Kumar", rank: "AIR 426", detail: "NEET UG", initials: "AK" },
    ],
  },
  "10th Board": {
    heading: "Our Students Shine in",
    subheading: "Class 10 CBSE 2026",
    highlight: "690+",
    description: "Students Scored Above 90%",
    students: [
      { name: "Soumya Sharma", rank: "99.6%", detail: "Class 10", initials: "SS" },
      { name: "Aryan Gupta", rank: "99.4%", detail: "Class 10", initials: "AG" },
      { name: "Anvita Singh", rank: "99.4%", detail: "Class 10", initials: "AS" },
    ],
  },
  "12th Board": {
    heading: "Our Students Shine in",
    subheading: "Class 12 CBSE 2026",
    highlight: "110+",
    description: "Students Scored Above 90%",
    students: [
      { name: "Keerthana R", rank: "98.2%", detail: "Class 12", initials: "KR" },
      { name: "Soumya Singh", rank: "97.6%", detail: "Class 12", initials: "SS" },
      { name: "Harsh B", rank: "97.4%", detail: "Class 12", initials: "HB" },
    ],
  },
};

type ResultTab = keyof typeof results;

const tabs: ResultTab[] = [
  "IIT JEE",
  "NEET",
  "10th Board",
  "12th Board",
];

export default function ResultsSection() {
  const [activeTab, setActiveTab] = useState<ResultTab>("IIT JEE");

  const current = results[activeTab];

  return (
    <section
      id="results"
      className="w-full overflow-hidden bg-[#F8F9FC] pt-10 pb-1 text-[#013770] sm:pt-12"
    >
      {/* SAME WIDTH AS SCHOLARSHIP SECTION */}
      <div className="mx-auto w-full max-w-[1240px]">

        {/* TOP HEADER */}
        <div className="relative flex min-h-[225px] items-start justify-between gap-5">

          {/* LEFT CONTENT */}
          <div className="relative z-10 w-full pt-2 md:w-[65%]">

            <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-[#013770]">
              <Trophy size={18} className="text-[#FCC802]" />
              Our Achievements
            </p>

            {/* HEADING */}
            <h2 className="text-2xl font-extrabold tracking-tight text-[#013770] sm:text-3xl lg:text-[34px]">
              <span className="text-[#013770]">Inspired students.</span>{" "}
              <span className="relative inline-block text-[#FCC802]">
                Inspired results
                <span className="absolute -bottom-1 left-0 h-1 w-full -skew-x-[25deg] rounded-full bg-[#013770]" />
              </span>
            </h2>

            <p className="mt-4 max-w-[500px] text-sm leading-6 text-slate-600 sm:text-[15px]">
              Our results reflect the passion, hard work and efforts
              of our students and teachers.
            </p>

            {/* BUTTONS */}
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="#courses"
                className="rounded-xl bg-[#013770] px-6 py-3 text-sm font-bold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#002653]"
              >
                Explore courses
              </a>

              <a
                href="#results"
                className="rounded-xl border-2 border-[#013770]/20 bg-white px-6 py-3 text-sm font-bold text-[#013770] shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#FCC802] hover:bg-[#FCC802]/10"
              >
                View our results
              </a>
            </div>
          </div>

          {/* STUDENT IMAGE - OVERLAPPING RESULTS BANNER */}
         <div className="pointer-events-none absolute -bottom-[45px] right-0 z-30 hidden h-[290px] w-[380px] items-end justify-center md:flex lg:-bottom-[55px] lg:h-[320px] lg:w-[430px]">
            <img
              src="/images/student.png"
              alt="TESLA students"
              className="relative h-full w-full object-contain object-bottom"
            />
          </div>
        </div>

        {/* RESULT TABS */}
        <div className="relative z-20 mb-3 mt-2 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
              className={`rounded-lg border px-5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                activeTab === tab
                  ? "border-[#013770] bg-[#013770] text-white shadow-md"
                  : "border-[#013770]/20 bg-white text-[#013770] hover:border-[#FCC802] hover:bg-[#FCC802]/20"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* RESULTS BANNER */}
        <div
          key={activeTab}
          className="relative overflow-hidden bg-gradient-to-br from-[#013770] to-[#002653] px-5 py-9 shadow-sm transition-all duration-500 sm:px-8 sm:py-10 lg:px-11"
        >
          {/* DECORATIVE BACKGROUND */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49%,white_50%,transparent_51%)] bg-[length:90px_90px] opacity-[0.06]" />

            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[30px] border-[#FCC802]/15" />

            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-[#FCC802]" />
          </div>

          <div className="relative z-10 grid items-center gap-9 lg:grid-cols-[1.05fr_1.3fr]">

            {/* LEFT RESULT DETAILS */}
            <div>
              <h3 className="max-w-lg text-3xl font-black leading-[1.1] text-white sm:text-4xl lg:text-[42px]">
                {current.heading}
              </h3>

              <div className="mt-4 inline-block rounded-md bg-[#FCC802] px-3 py-2 text-sm font-extrabold text-[#013770] sm:text-base">
                {current.subheading}
              </div>

              {/* ACHIEVEMENT NUMBER */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <div className="text-5xl font-black text-[#FCC802] sm:text-6xl">
                  {current.highlight}
                </div>

                <div className="max-w-[190px] text-base font-bold leading-snug text-white sm:text-lg">
                  {current.description}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-white/80">
                <Star size={15} className="text-[#FCC802]" />
                Academic excellence and achievements
              </div>
            </div>

            {/* STUDENT RESULT CARDS */}
           
<div className="grid grid-cols-3 gap-3 sm:gap-5">
  {current.students.map((student, index) => (
    <div
      key={student.name}
      className="group relative flex min-w-0 flex-col items-center overflow-hidden rounded-[24px] border border-[#FCC802]/40 bg-white/[0.08] px-2 pb-5 pt-6 text-center shadow-[0_12px_30px_rgba(0,0,0,0.18)] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#FCC802] hover:bg-white/[0.14] hover:shadow-[0_18px_35px_rgba(252,200,2,0.18)] sm:px-3"
    >
      {/* TOP GOLD ACCENT */}
      <div className="absolute left-1/2 top-0 h-1 w-14 -translate-x-1/2 rounded-b-full bg-[#FCC802] transition-all duration-500 group-hover:w-24" />

      {/* CARD NUMBER */}
      <span className="absolute left-3 top-3 text-[10px] font-extrabold tracking-widest text-[#FCC802]/70">
        0{index + 1}
      </span>

      {/* STUDENT PROFILE */}
      <div className="relative mt-3">
        <div className="absolute -inset-2 rounded-full border border-dashed border-[#FCC802]/70 transition-transform duration-700 group-hover:rotate-45" />

        <div className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full border-[5px] border-[#FCC802] bg-white text-[#013770] shadow-lg transition-transform duration-500 group-hover:scale-105 sm:h-[105px] sm:w-[105px]">
          <span className="text-2xl font-black sm:text-3xl">
            {student.initials}
          </span>
        </div>

        {/* MEDAL BADGE */}
        <div className="absolute -right-3 -top-2 flex h-10 w-10 rotate-12 items-center justify-center rounded-xl border-2 border-[#013770] bg-[#FCC802] text-[#013770] shadow-lg transition-transform duration-300 group-hover:rotate-0 sm:h-12 sm:w-12">
          <Medal size={23} />
        </div>
      </div>

      {/* STUDENT NAME */}
      <div className="mt-5 w-full rounded-xl border border-[#FCC802]/60 bg-[#FCC802] px-1.5 py-2 text-[10px] font-extrabold text-[#013770] shadow-sm sm:text-xs">
        {student.name}
      </div>

      {/* RANK */}
      <div className="mt-3 rounded-full border border-[#FCC802]/50 bg-[#FCC802]/10 px-3 py-1">
        <p className="text-base font-black text-[#FCC802] sm:text-xl">
          {student.rank}
        </p>
      </div>

      {/* PROGRAM */}
      <p className="mt-2 text-[9px] font-semibold leading-4 text-white/85 sm:text-xs">
        {student.detail}
      </p>

      {/* BOTTOM ACCENT */}
      <div className="mt-3 h-1 w-8 rounded-full bg-[#FCC802] transition-all duration-500 group-hover:w-16" />
    </div>
  ))}
</div>

    </div>
  </div>

        {/* DISCLAIMER */}
        <p className="mt-2 pb-1 text-center text-[10px] text-slate-400">
          Student names and results are sample placeholders. Replace with verified TESLA results.
        </p>

      </div>
    </section>
  );
}
