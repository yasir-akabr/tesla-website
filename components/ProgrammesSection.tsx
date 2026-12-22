
"use client";

import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  FileText,
  ClipboardList,
  NotebookPen,
  BookMarked,
  Library,
  Search,
  Atom,
  Stethoscope,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

// title, description, icon, link slug
type Item = [string, string, LucideIcon, string];

const neet: Item[] = [
  ["NCERT Books", "Physics, Chemistry & Biology", BookOpen, "ncert-books"],
  ["Previous Year Papers", "NEET question papers", FileText, "previous-papers"],
  ["Mock Tests", "Practice examination papers", ClipboardList, "mock-tests"],
  ["Revision Notes", "Quick revision material", NotebookPen, "revision-notes"],
  ["Important Questions", "Important exam topics", GraduationCap, "important-questions"],
];

const jee: Item[] = [
  ["NCERT Books", "Physics, Chemistry & Maths", BookOpen, "ncert-books"],
  ["JEE Main Papers", "Previous year papers", FileText, "main-papers"],
  ["JEE Advanced Papers", "Advanced practice papers", ClipboardList, "advanced-papers"],
  ["Mock Tests", "Practice test series", NotebookPen, "mock-tests"],
  ["Revision Notes", "Chapter-wise revision", GraduationCap, "revision-notes"],
];

const school: Item[] = [
  ["JKBOSE Books", "Official textbooks", BookOpen, "jkbose-books"],
  ["JKBOSE Syllabus", "Class-wise syllabus", ClipboardList, "jkbose-syllabus"],
  ["JKBOSE Solutions", "Chapter-wise solutions", NotebookPen, "jkbose-solutions"],
  ["NCERT Books", "NCERT textbooks", Library, "ncert-books"],
  ["NCERT Solutions", "Chapter-wise answers", BookMarked, "ncert-solutions"],
  ["Previous Year Papers", "Board examination papers", FileText, "previous-year-papers"],
  ["Sample Papers", "Practice question papers", ClipboardList, "sample-papers"],
  ["Important Questions", "Exam preparation questions", GraduationCap, "important-questions"],
  ["Revision Notes", "Quick chapter revision", NotebookPen, "revision-notes"],
  ["General Knowledge", "Additional learning resources", BookOpen, "general-knowledge"],
];

const exams = [
  ["NEET", Stethoscope],
  ["JEE", Atom],
] as const;

const classes = ["12", "11", "10", "9", "8"];

// TESLA logo colours
const covers = [
  "bg-gradient-to-br from-[#0a4f9e] to-[#032653] text-white",
  "bg-gradient-to-br from-[#ffd633] to-[#f2b900] text-[#053B7A]",
  "border border-[#053B7A]/20 bg-gradient-to-br from-white to-[#e8eff9] text-[#053B7A]",
];

export default function StudyMaterialsSection() {
  const [tab, setTab] = useState("Class 12");
  const [query, setQuery] = useState("");

  const list = tab === "NEET" ? neet : tab === "JEE" ? jee : school;

  const shown = list.filter(([title, description]) =>
    `${title} ${description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <section
      id="study-materials"
      className="w-full overflow-hidden bg-[#F8F9FC] py-10 text-[#053B7A]"
    >
      <style>{`
        .book {
          animation: book .5s cubic-bezier(.2,.8,.2,1) backwards;
          perspective: 900px;
        }

        @keyframes book {
          from {
            opacity: 0;
            transform: perspective(800px) rotateY(-60deg);
          }
          to {
            opacity: 1;
            transform: perspective(800px) rotateY(0deg);
          }
        }

        .book-cover {
          transform-origin: left center;
          transform-style: preserve-3d;
          transition: transform .5s cubic-bezier(.2,.8,.2,1);
        }

        .book:hover .book-cover {
          transform: rotateY(-22deg);
        }

        .book:hover .book-icon {
          transform: translateZ(15px) scale(1.08);
        }

        .book-icon {
          transition: transform .4s ease;
        }

        .book:hover .book-line {
          width: 100%;
        }

        .book-line {
          transition: width .5s ease;
        }

        @media (prefers-reduced-motion: reduce) {
          .book,
          .book-cover,
          .book-icon,
          .book-line {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      {/* SAME WEBSITE CONTENT WIDTH */}
      <div className="mx-auto w-full max-w-[1240px]">

        {/* HEADING AND SEARCH */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#053B7A] sm:text-5xl">
              Explore all our{" "}
              <span className="relative inline-block text-[#F0B900]">
                offerings
                <span className="absolute -bottom-2 left-0 h-1.5 w-full -skew-x-[30deg] rounded-full bg-[#FDC707]" />
              </span>
            </h2>

            <p className="mt-5 text-slate-600">
              Pick your class or exam, then explore your study materials.
            </p>
          </div>

          {/* SEARCH */}
          <label className="flex w-full items-center gap-2 rounded-full border-2 border-[#053B7A]/15 bg-white px-4 py-2.5 transition focus-within:border-[#FDC707] sm:w-72">
            <Search size={17} className="shrink-0 text-[#053B7A]" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search materials"
              aria-label="Search materials"
              className="w-full min-w-0 bg-transparent text-sm text-slate-800 outline-none"
            />
          </label>
        </div>

        {/* MAIN LAYOUT */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-8">

          {/* LEFT SIDEBAR */}
          <aside className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-b from-[#053B7A] to-[#032653] p-4 text-white shadow-[0_30px_50px_-25px_rgba(5,59,122,0.7)]">

            <span className="absolute inset-x-0 top-0 h-1.5 bg-[#FDC707]" />

            {/* ENTRANCE EXAMS */}
            <p className="mb-3 mt-2 text-sm font-semibold text-[#FDC707]">
              Entrance exams
            </p>

            <div className="grid grid-cols-2 gap-3">
              {exams.map(([name, Icon]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setTab(name)}
                  aria-pressed={tab === name}
                  className={`flex flex-col items-center gap-2 rounded-2xl py-4 text-sm font-bold transition ${
                    tab === name
                      ? "bg-[#FDC707] text-[#053B7A] shadow-lg"
                      : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  <Icon size={26} strokeWidth={1.7} />
                  {name}
                </button>
              ))}
            </div>

            {/* SCHOOL CLASSES */}
            <p className="mb-3 mt-6 text-sm font-semibold text-[#FDC707]">
              School classes
            </p>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-1">
              {classes.map((n) => {
                const name = `Class ${n}`;
                const active = tab === name;

                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setTab(name)}
                    aria-pressed={active}
                    className={`flex items-center gap-3 rounded-2xl p-2 text-left text-sm font-semibold transition ${
                      active
                        ? "bg-white text-[#053B7A] shadow-lg"
                        : "bg-white/5 hover:bg-white/15"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-extrabold ${
                        active
                          ? "bg-[#FDC707]"
                          : "bg-white/10"
                      }`}
                    >
                      {n}
                    </span>

                    <span className="flex-1 whitespace-nowrap">
                      {name}
                    </span>

                    {active && (
                      <ChevronRight
                        size={16}
                        className="hidden lg:block"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* RIGHT BOOK SECTION */}
          <div className="flex min-w-0 flex-col">

            {/* BOOK GRID */}
            <div className="grid flex-1 grid-cols-2 auto-rows-[214px] gap-x-5 gap-y-7 sm:grid-cols-3 xl:grid-cols-5">

              {shown.map(([title, description, Icon, slug], index) => (
                <div
                  key={`${tab}-${slug}`}
                  className="book group relative block min-w-0 cursor-default"
                  style={{ animationDelay: `${index * 60}ms` }}
                  aria-label={title}
                >
                  {/* BOOK BACK PAGES */}
                  <span className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-r-2xl rounded-l-md bg-[repeating-linear-gradient(to_right,#fff_0_2px,#cdd8e8_2px_3px)]" />

                  {/* BOOK COVER */}
                  <div
                    className={`book-cover absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-md p-4 pl-6 shadow-[0_22px_30px_-18px_rgba(5,59,122,0.6)] ${covers[index % 3]}`}
                  >
                    <span className="absolute inset-y-0 left-0 w-3 bg-black/15" />

                    <Icon
                      size={34}
                      strokeWidth={1.5}
                      className="book-icon relative z-10"
                    />

                    <div className="relative z-10">
                      <h3 className="block text-base font-bold leading-5">
                        {title}
                      </h3>

                      <span className="book-line mt-2 block h-1 w-8 -skew-x-[30deg] bg-current" />

                      <p className="mt-2 text-xs leading-4 opacity-85">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

            </div>

            {/* BOTTOM BRAND LINE */}
            <div className="mt-4 h-2.5 shrink-0 rounded-full bg-gradient-to-r from-[#053B7A] via-[#053B7A] to-[#FDC707]" />

            {/* EMPTY SEARCH RESULT */}
            {shown.length === 0 && (
              <p className="mt-6 text-center text-sm text-slate-600">
                Nothing matches "{query}" in {tab}. Try a shorter word or choose another class.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
