
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  User,
  Mail,
  Phone,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Sparkles,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#134883] focus:bg-white focus:ring-2 focus:ring-[#134883]/15";

const labelClass = "mb-1.5 block text-xs font-bold text-[#134883]";

/* ================= 3D TILT CARD ================= */

function Tilt3DCard({
  children,
  className = "",
  maxTilt = 6,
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

  const [sheen, setSheen] = useState({
    x: 50,
    y: 50,
    opacity: 0,
  });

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

/* ================= SCROLL REVEAL ================= */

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

/* ================= MAIN PAGE ================= */

export default function ApplyNowPage() {
  const [form, setForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    parentName: "",
    parentPhone: "",
    address: "",
    city: "",
    qualification: "",
    applyingFor: "",
    programme: "",
    message: "",
    agree: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const updateField = (
    field: keyof typeof form,
    value: string | boolean
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSubmitted(false);
  };

  /* ================= FORM SUBMISSION ================= */

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.applyingFor ||
      !form.programme
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, ""))) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!form.agree) {
      setError("Please accept the Terms and Privacy Policy.");
      return;
    }

    const fullName = form.firstName.trim();

    const subject = encodeURIComponent(
      `New Admission Application - ${fullName}`
    );

    const body = encodeURIComponent(`
NEW ADMISSION APPLICATION

STUDENT DETAILS
Name: ${fullName}
Email: ${form.email}
Phone: ${form.phone}

ACADEMIC DETAILS
Current Qualification: ${form.qualification}
Applying For: ${form.applyingFor}
Programme: ${form.programme}

ADDITIONAL INFORMATION
${form.message}
`);

    const mailto = `mailto:hr@teslananatnag.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
    window.location.href = mailto;
  };

  const completedFields = [
    Boolean(form.firstName.trim()),
    Boolean(form.email.trim()),
    Boolean(form.phone.trim()),
    Boolean(form.applyingFor && form.programme),
    Boolean(form.agree),
  ].filter(Boolean).length;

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#F7F9FC] text-[#134883] selection:bg-[#F2CF00] selection:text-[#071F40]">

        {/* ================= HERO ================= */}

        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_#134883_0%,_#071F40_58%,_#04142b_100%)] px-5 py-12 text-white sm:px-8 sm:py-16 lg:py-[68px]">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 animate-spin rounded-full border border-dashed border-[#F2CF00]/25 [animation-duration:38s]" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#2B659D]/25 blur-3xl" />

          <div className="relative mx-auto grid max-w-[1160px] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">

            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F2CF00]/35 bg-white/[0.08] px-4 py-2 text-xs font-bold tracking-wider text-[#F2CF00] shadow-sm backdrop-blur-md">
                <GraduationCap size={16} />
                ADMISSIONS OPEN
              </div>

              <h1 className="max-w-[650px] text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[58px]">
                Take The First Step
                <span className="mt-1.5 block bg-gradient-to-r from-[#F2CF00] via-[#ffe047] to-[#e2be00] bg-clip-text text-transparent">
                  Towards Your Future.
                </span>
              </h1>

              <p className="mt-5 max-w-[540px] text-sm leading-7 text-blue-100/80 sm:text-base">
                Begin your academic journey with TESLA. Complete our
                simple application form and take the next step towards
                your academic goals.
              </p>

              <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-blue-100/85">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#F2CF00]" />
                  Quick application
                </span>

                <span className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#F2CF00]" />
                  Admission enquiry
                </span>
              </div>
            </div>

            {/* 3D HERO CARD */}

            <div className="group mx-auto w-full max-w-[360px] [perspective:1200px] lg:ml-auto lg:mr-0">
              <Tilt3DCard
                maxTilt={7}
                sheenColor="rgba(242, 207, 0, 0.25)"
                className="rounded-3xl"
              >
                <div className="relative w-full rounded-3xl border border-white/15 bg-gradient-to-br from-[#174F83]/95 via-[#0f3966] to-[#0A2A50] p-8 shadow-[0_28px_70px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl">

                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-[0_12px_25px_rgba(242,207,0,0.35)] transition duration-300 [transform:translateZ(20px)] group-hover:scale-105">
                      <FileText size={28} />
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F2CF00]">
                      <Sparkles size={12} />
                      {completedFields}/5 Completed
                    </span>
                  </div>

                  <h2 className="mt-7 text-2xl font-extrabold text-white">
                    Your Journey
                    <span className="block text-[#F2CF00]">
                      Starts Here.
                    </span>
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-blue-100/80">
                    Share your basic details and let us help you explore
                    the right academic programme.
                  </p>

                  <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5">
                    <GraduationCap className="text-[#F2CF00]" size={24} />
                    <span className="text-sm font-semibold text-white">
                      Learn. Grow. Achieve.
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* ================= COMPACT APPLICATION FORM ================= */}

        <section className="px-5 py-9 sm:px-8 sm:py-12">
          <div className="mx-auto max-w-[850px]">

            <ScrollReveal className="mb-6 text-center">
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B59600]">
                  Application Form
                </p>
              </div>

              <h2 className="mt-2 text-3xl font-extrabold text-[#134883] sm:text-4xl">
                Apply For Admission
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Just a few details to get started.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_24px_65px_-30px_rgba(19,72,131,0.25)] sm:p-7"
              >
                {/* FORM HEADER */}

                <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#134883] text-[#F2CF00]">
                      <User size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-extrabold text-[#134883]">
                        Student Details
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Enter your basic information.
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-[#F6F8FB] px-3 py-1.5 text-[10px] font-bold text-[#134883]">
                    Step 01
                  </span>
                </div>

                {/* INPUT FIELDS */}

                <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">

                  {/* NAME */}

                  <div>
                    <label className={labelClass}>
                      Student Name *
                    </label>

                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        className={`${inputClass} pl-10`}
                        placeholder="Enter full name"
                        value={form.firstName}
                        onChange={(e) =>
                          updateField("firstName", e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>

                  {/* PHONE */}

                  <div>
                    <label className={labelClass}>
                      Mobile Number *
                    </label>

                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="tel"
                        className={`${inputClass} pl-10`}
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={(e) =>
                          updateField("phone", e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>

                  {/* EMAIL */}

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Email Address *
                    </label>

                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="email"
                        className={`${inputClass} pl-10`}
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) =>
                          updateField("email", e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>

                  {/* QUALIFICATION */}

                  <div>
                    <label className={labelClass}>
                      Current Class
                    </label>

                    <select
                      className={inputClass}
                      value={form.qualification}
                      onChange={(e) =>
                        updateField("qualification", e.target.value)
                      }
                    >
                      <option value="">Select class</option>
                      <option value="Class 8">Class 8</option>
                      <option value="Class 9">Class 9</option>
                      <option value="Class 10">Class 10</option>
                      <option value="Class 11">Class 11</option>
                      <option value="Class 12">Class 12</option>
                      <option value="12th Passed">12th Passed</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* CATEGORY */}

                  <div>
                    <label className={labelClass}>
                      Applying For *
                    </label>

                    <select
                      className={inputClass}
                      value={form.applyingFor}
                      onChange={(e) => {
                        updateField("applyingFor", e.target.value);
                        updateField("programme", "");
                      }}
                      required
                    >
                      <option value="">Select category</option>
                      <option value="NEET Preparation">
                        NEET Preparation
                      </option>
                      <option value="JEE Preparation">
                        JEE Preparation
                      </option>
                      <option value="School & Integrated">
                        School & Integrated
                      </option>
                    </select>
                  </div>

                  {/* PROGRAMME */}

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Select Programme *
                    </label>

                    <div className="relative">
                      <BookOpen
                        size={16}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <select
                        className={`${inputClass} pl-10`}
                        value={form.programme}
                        onChange={(e) =>
                          updateField("programme", e.target.value)
                        }
                        required
                        disabled={!form.applyingFor}
                      >
                        <option value="">
                          Select your programme
                        </option>

                        {form.applyingFor === "NEET Preparation" && (
                          <>
                            <option value="NEET Year Long">
                              NEET Year Long
                            </option>
                            <option value="NEET Repeaters">
                              NEET Repeaters
                            </option>
                          </>
                        )}

                        {form.applyingFor === "JEE Preparation" && (
                          <>
                            <option value="JEE Mains">
                              JEE Mains
                            </option>
                            <option value="JEE Advanced">
                              JEE Advanced
                            </option>
                          </>
                        )}

                        {form.applyingFor === "School & Integrated" && (
                          <>
                            <option value="Foundation - Classes 8th to 10th">
                              Foundation - Classes 8th to 10th
                            </option>

                            <option value="Class 11 - PCB / PCM / PCMB">
                              Class 11 - PCB / PCM / PCMB
                            </option>

                            <option value="Class 12 - PCB / PCM / PCMB">
                              Class 12 - PCB / PCM / PCMB
                            </option>

                            <option value="Integrated - Class 11 & 12">
                              Integrated - Class 11 & 12
                            </option>

                            <option value="Integrated - 11th, 12th & NEET">
                              Integrated - 11th, 12th & NEET
                            </option>
                          </>
                        )}
                      </select>
                    </div>
                  </div>
                </div>

                {/* TERMS */}

                <div className="mt-5 rounded-xl border border-slate-100 bg-[#F6F8FB] p-3.5">
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={form.agree}
                      onChange={(e) =>
                        updateField("agree", e.target.checked)
                      }
                      className="mt-1 h-4 w-4 accent-[#134883]"
                    />

                    <span className="text-xs leading-5 text-slate-600">
                      I agree to the{" "}
                      <Link
                        href="/terms"
                        className="font-bold text-[#134883] underline"
                      >
                        Terms and Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        className="font-bold text-[#134883] underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                </div>

                {/* ERROR MESSAGE */}

                {error && (
                  <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                {submitted && (
                  <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    Your email application is being opened. Please send
                    the email to complete your enquiry.
                  </p>
                )}

                {/* SUBMIT BUTTON */}

                <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                  <p className="text-[11px] text-slate-400">
                    * Required fields
                  </p>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#134883] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_28px_-10px_rgba(19,72,131,0.5)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#071F40] sm:w-auto"
                  >
                    Submit Application
                    <ArrowRight size={17} />
                  </button>
                </div>
              </form>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= HELP SECTION ================= */}

        <section className="px-5 pb-12 sm:px-8 sm:pb-14">
          <ScrollReveal>
            <Tilt3DCard
              maxTilt={4}
              sheenColor="rgba(242, 207, 0, 0.25)"
              className="mx-auto max-w-[850px] rounded-3xl"
            >
              <div className="relative flex flex-col items-center justify-between gap-5 overflow-hidden rounded-3xl bg-gradient-to-br from-[#134883] via-[#0c315c] to-[#071F40] p-6 text-center text-white shadow-[0_28px_65px_-20px_rgba(7,31,64,0.55)] sm:flex-row sm:p-8 sm:text-left">

                <div className="pointer-events-none absolute -right-14 -top-16 h-48 w-48 rounded-full border-[24px] border-white/[0.06]" />

                <div className="relative">
                  <h2 className="text-xl font-extrabold text-white">
                    Need Help With Your Application?
                  </h2>

                  <p className="mt-2 text-sm text-blue-100/80">
                    Contact our team for admission-related assistance.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="relative inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F2CF00] px-6 py-3 text-sm font-extrabold text-[#071F40] shadow-[0_12px_24px_-8px_rgba(242,207,0,0.45)] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Contact Us
                  <ArrowRight size={17} />
                </Link>
              </div>
            </Tilt3DCard>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
