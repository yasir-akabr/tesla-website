
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

/* ================= NAVIGATION LINKS ================= */

const links = [
  { name: "Home", href: "/" },
  { name: "Courses", href: "/courses", dropdown: true },
  { name: "Faculty", href: "/faculty" },
  { name: "Career", href: "/career" },
  { name: "Scholarship", href: "/scholarship" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

/* ================= COURSES ================= */

const programmes = [
  {
    name: "NEET Preparation",
    detail: "Year Long & Repeaters",
    courses: ["Year Long", "Repeaters"],
    href: "/courses/neet",
  },
  {
    name: "JEE Preparation",
    detail: "Mains & Advanced",
    courses: ["JEE Mains", "JEE Advanced"],
    href: "/courses/jee",
  },
  {
    name: "School & Integrated",
    detail: "Classes 8th to 12th",
    courses: [
      "11th - PCB | PCM | PCMB",
      "12th - PCB | PCM | PCMB",
      "Integrated - 11th, 12th & NEET",
      "Integrated - 11th & 12th",
      "Foundation - 8th, 9th & 10th",
    ],
    href: "/courses/school-integrated",
  },
];

const NAVY = "#134883";
const YELLOW = "#F2CF00";

/* ================= NAVBAR ================= */

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programmesOpen, setProgrammesOpen] = useState(false);

  const lastScrollY = useRef(0);
  const revealTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMenus = () => {
    setMobileOpen(false);
    setProgrammesOpen(false);
  };

  /* ================= SCROLL BEHAVIOUR ================= */

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const clearRevealTimer = () => {
      if (revealTimer.current) {
        clearTimeout(revealTimer.current);
        revealTimer.current = null;
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      const difference = currentY - lastScrollY.current;

      if (currentY < 80) {
        clearRevealTimer();
        setIsVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (mobileOpen) {
        clearRevealTimer();
        setIsVisible(true);
        lastScrollY.current = currentY;
        return;
      }

      if (difference > 0) {
        setIsVisible(false);
      }

      clearRevealTimer();

      revealTimer.current = setTimeout(() => {
        setIsVisible(true);
        revealTimer.current = null;
      }, 1300);

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearRevealTimer();
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.div
        initial={false}
        animate={{
          y: isVisible || mobileOpen ? "0%" : "-110%",
        }}
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ willChange: "transform" }}
        className="fixed inset-x-0 top-0 z-50 w-full"
      >
        {/* ================= MAIN HEADER ================= */}

        <header
          className="border-b border-slate-200 bg-white shadow-[0_4px_25px_rgba(19,72,131,0.12)] backdrop-blur-xl"
          style={{ borderTop: `3px solid ${YELLOW}` }}
        >
          <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:gap-5 lg:px-10 xl:px-12 2xl:px-14">

            {/* LOGO */}

            <Link
              href="/"
              onClick={closeMenus}
              aria-label="Tesla Medical and IIT Classes - Home"
              className="group flex shrink-0 items-center"
            >
              <div className="flex h-[76px] w-[180px] items-center justify-center bg-transparent transition duration-300 group-hover:scale-[1.02] sm:w-[200px]">
                <Image
                  src="/images/lolgooo.png"
                  alt="Tesla Medical & IIT Classes"
                  width={825}
                  height={552}
                  priority
                  className="h-full w-full scale-[1.12] object-contain"
                />
              </div>
            </Link>

            {/* ================= DESKTOP NAVIGATION ================= */}

            <nav className="hidden items-center gap-3 xl:flex 2xl:gap-4">
              {links.map((link) => (
                <div key={link.name} className="relative shrink-0">

                  {/* COURSES DROPDOWN */}

                  {link.dropdown ? (
                    <div
                      onMouseEnter={() => setProgrammesOpen(true)}
                      onMouseLeave={() => setProgrammesOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setProgrammesOpen(!programmesOpen)
                        }
                        aria-expanded={programmesOpen}
                        className="flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-3.5 text-[15px] font-bold text-[#134883] transition hover:text-[#B59600] 2xl:px-3.5"
                      >
                        {link.name}

                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${
                            programmesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {programmesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full z-50 w-[300px] pt-3"
                          >
                            <div className="rounded-xl border border-yellow-200 bg-white p-2 shadow-[0_18px_45px_rgba(19,72,131,0.20)]">
                              <p
                                className="px-3 pb-2 pt-3 text-[11px] font-extrabold uppercase tracking-[0.15em]"
                                style={{ color: NAVY }}
                              >
                                Our Academic Programmes
                              </p>

                              {programmes.map((item) => (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  onClick={() =>
                                    setProgrammesOpen(false)
                                  }
                                  className="group block rounded-lg px-3 py-3 transition hover:bg-yellow-50"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <p
                                      className="text-[14px] font-bold"
                                      style={{ color: NAVY }}
                                    >
                                      {item.name}
                                    </p>

                                    <ArrowUpRight
                                      size={15}
                                      className="text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#134883]"
                                    />
                                  </div>

                                  <p className="mt-1 text-[12px] text-slate-500">
                                    {item.detail}
                                  </p>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (

                    /* NORMAL NAVIGATION LINKS */

                    <Link
                      href={link.href}
                      className="whitespace-nowrap rounded-lg px-3 py-3.5 text-[15px] font-bold text-[#134883] transition hover:text-[#B59600] 2xl:px-3.5"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* ================= DESKTOP ACTION BUTTONS ================= */}

            <div className="hidden shrink-0 items-center gap-2 xl:flex 2xl:gap-3">

              {/* STUDENT LOGIN */}

              <Link
                href="/student-login"
                className="whitespace-nowrap rounded-lg border border-[#134883] px-3.5 py-3.5 text-[13px] font-bold text-[#134883] transition duration-300 hover:-translate-y-0.5 hover:bg-[#134883] hover:text-white 2xl:px-4 2xl:text-[14px]"
              >
                Student Login
              </Link>

              {/* APPLY NOW */}

              <Link
                href="/apply-now"
                className="group flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-3.5 text-[13px] font-bold text-[#134883] transition duration-300 hover:-translate-y-0.5 hover:shadow-lg 2xl:px-5 2xl:text-[14px]"
                style={{ backgroundColor: YELLOW }}
              >
                Apply Now
              </Link>
            </div>

            {/* ================= MOBILE MENU BUTTON ================= */}

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setIsVisible(true);
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#134883]/20 text-[#134883] transition hover:bg-blue-50 xl:hidden"
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>

          {/* ================= MOBILE NAVIGATION ================= */}

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-slate-200 bg-white xl:hidden"
              >
                <div className="max-h-[75vh] overflow-y-auto px-5 py-5 sm:px-8">

                  <nav className="flex flex-col gap-1">

                    {links.map((link) => (
                      <div key={link.name}>

                        {/* MOBILE COURSES */}

                        {link.dropdown ? (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setProgrammesOpen(!programmesOpen)
                              }
                              className="flex w-full items-center justify-between rounded-lg px-3 py-3.5 text-left text-[15px] font-semibold text-[#134883] transition hover:bg-blue-50 hover:text-[#B59600]"
                            >
                              {link.name}

                              <ChevronDown
                                size={17}
                                className={`transition-transform ${
                                  programmesOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>

                            <AnimatePresence>
                              {programmesOpen && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="ml-4 overflow-hidden border-l-2 border-[#F2CF00] pl-3"
                                >
                                  {programmes.map((item) => (
                                    <Link
                                      key={item.name}
                                      href={item.href}
                                      onClick={closeMenus}
                                      className="block rounded-lg px-3 py-3 transition hover:bg-blue-50"
                                    >
                                      <p className="text-[14px] font-semibold text-[#134883]">
                                        {item.name}
                                      </p>

                                      <p className="mt-1 text-[11px] text-slate-500">
                                        {item.detail}
                                      </p>
                                    </Link>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (

                          /* NORMAL MOBILE LINKS */

                          <Link
                            href={link.href}
                            onClick={closeMenus}
                            className="block rounded-lg px-3 py-3.5 text-[15px] font-semibold text-[#134883] transition hover:bg-blue-50 hover:text-[#B59600]"
                          >
                            {link.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </nav>

                  {/* MOBILE ACTION BUTTONS */}

                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">

                    <Link
                      href="/student-login"
                      onClick={closeMenus}
                      className="flex items-center justify-center whitespace-nowrap rounded-lg border border-[#134883] px-3 py-3.5 text-[13px] font-bold text-[#134883] transition hover:bg-[#134883] hover:text-white"
                    >
                      Student Login
                    </Link>

                    <Link
                      href="/apply-now"
                      onClick={closeMenus}
                      className="flex items-center justify-center whitespace-nowrap rounded-lg px-3 py-3.5 text-[13px] font-bold text-[#134883] transition hover:opacity-90"
                      style={{ backgroundColor: YELLOW }}
                    >
                      Apply Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </motion.div>

      {/* SPACE RESERVED FOR NAVBAR */}

      <div className="h-[82px]" />
    </>
  );
}
