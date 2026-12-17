"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Users,
  FileText,
  Building2,
  Clock,
} from "lucide-react";

const containerClass = "mx-auto max-w-[1160px]";

const cultureHighlights = [
  "Freshers can apply",
  "Experienced candidates welcome",
  "Teaching positions",
  "Non-teaching positions",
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

export default function CareerPage() {
  const [selectedTrack, setSelectedTrack] = useState<
    "All" | "Teaching" | "Non-Teaching"
  >("All");

  const [form, setForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    address: "",
    email: "",
    phone: "",
    category: "",
    experience: "",
    message: "",
    agree: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  function updateField(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function handleSelectTrack(track: "Teaching" | "Non-Teaching") {
    setSelectedTrack(track);
    setForm((prev) => ({ ...prev, category: track }));
    setErrors((prev) => ({ ...prev, category: "" }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = "Please enter your first name.";
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = "Please enter your last name.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    }

    if (!form.category) {
      newErrors.category = "Please select an application category.";
    }

    if (!form.agree) {
      newErrors.agree = "Please accept the Terms and Conditions.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const subject = encodeURIComponent(
      `Career Application - ${form.firstName} ${form.lastName}`
    );

    const body = encodeURIComponent(
      `CAREER APPLICATION

Name: ${form.firstName} ${form.middleName} ${form.lastName}
Address: ${form.address}
Email: ${form.email}
Phone: ${form.phone}
Category: ${form.category}
Experience: ${form.experience || "Not specified"}

Additional Information:
${form.message || "Not provided"}

Terms and Conditions: Accepted`
    );

    window.location.href = `mailto:hr@teslananatnag.com?subject=${subject}&body=${body}`;
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#134883] outline-none transition placeholder:text-slate-400 focus:border-[#134883] focus:bg-white focus:ring-2 focus:ring-[#134883]/15";

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-white text-[#134883] selection:bg-[#F2CF00] selection:text-[#071F40]">
        {/* ================= HERO WITH 3D BENTO SHOWCASE ================= */}
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_#134883_0%,_#071F40_58%,_#04142b_100%)] text-white">
          <div className="pointer-events-none absolute -left-32 -top-32 h-[380px] w-[380px] rounded-full bg-[#2B659D]/30 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-32 right-10 h-[360px] w-[360px] rounded-full bg-[#F2CF00]/15 blur-[110px]" />

          <div
            className={`${containerClass} relative grid items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:py-20`}
          >
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F2CF00]/35 bg-white/[0.08] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2CF00] backdrop-blur-md">
                <Sparkles size={13} />
                CAREERS AT TESLA
              </div>

              <h1 className="max-w-[660px] text-[40px] font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-[58px]">
                Build Your Career.
                <span className="mt-2 block bg-gradient-to-r from-[#F2CF00] via-[#ffe047] to-[#e2be00] bg-clip-text text-transparent">
                  Inspire The Future.
                </span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[15px] leading-8 text-blue-100/80">
                Join a learning environment where knowledge, dedication and
                innovation come together. Explore opportunities to grow
                professionally and make a difference in education.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href="#application"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F2CF00] px-6 py-3.5 text-sm font-extrabold text-[#071F40] shadow-[0_14px_30px_-8px_rgba(242,207,0,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  Apply Your Interest
                  <ArrowRight size={17} />
                </a>

                <a
                  href="#openings"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#F2CF00] hover:text-[#F2CF00]"
                >
                  View Opportunities
                  <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-5">
                {["Freshers", "Experienced", "Teaching & Non-Teaching"].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-blue-100/85"
                    >
                      <CheckCircle2 size={15} className="text-[#F2CF00]" />
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* 3D BENTO GRID PANEL */}
            <div className="grid gap-4">
              <Tilt3DCard
                maxTilt={6}
                sheenColor="rgba(242, 207, 0, 0.25)"
                className="rounded-3xl"
              >
                <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/15 bg-gradient-to-r from-white/[0.12] to-white/[0.05] p-6 shadow-[0_24px_55px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2CF00]">
                      Your Next Chapter
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-white">
                      Shape Academic Excellence
                    </h2>
                    <p className="mt-1 text-xs text-blue-100/75">
                      Mentoring, curriculum delivery &amp; campus operations.
                    </p>
                  </div>
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-[0_12px_28px_rgba(242,207,0,0.35)]">
                    <BriefcaseBusiness size={32} strokeWidth={1.6} />
                  </div>
                </div>
              </Tilt3DCard>

              <div className="grid gap-4 sm:grid-cols-2">
                <Tilt3DCard maxTilt={8} className="rounded-2xl">
                  <a
                    href="#application"
                    onClick={() => handleSelectTrack("Teaching")}
                    className="block h-full rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md transition hover:border-[#F2CF00]/60 hover:bg-white/[0.11]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2CF00]/15 text-[#F2CF00]">
                      <GraduationCap size={21} />
                    </span>
                    <p className="mt-4 text-sm font-extrabold text-white">
                      Teaching Opportunities
                    </p>
                    <p className="mt-1 text-xs text-blue-100/70">
                      Subject faculty &amp; academic mentors
                    </p>
                  </a>
                </Tilt3DCard>

                <Tilt3DCard maxTilt={8} className="rounded-2xl">
                  <a
                    href="#application"
                    onClick={() => handleSelectTrack("Non-Teaching")}
                    className="block h-full rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md transition hover:border-[#F2CF00]/60 hover:bg-white/[0.11]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2CF00]/15 text-[#F2CF00]">
                      <Building2 size={21} />
                    </span>
                    <p className="mt-4 text-sm font-extrabold text-white">
                      Non-Teaching Opportunities
                    </p>
                    <p className="mt-1 text-xs text-blue-100/70">
                      Administration, support &amp; operations
                    </p>
                  </a>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ASYMMETRIC CULTURE STRIP ================= */}
        <section className="border-b border-slate-200/80 bg-[#F6F8FB] px-5 py-16 sm:px-8 lg:py-20">
          <div
            className={`${containerClass} grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]`}
          >
            <ScrollReveal>
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B59600]">
                  Work With Us
                </p>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#134883] sm:text-4xl">
                Be Part Of The TESLA Journey.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                We value commitment, subject knowledge, professionalism and a
                willingness to contribute to student development. Whether you
                are starting your career or bringing professional experience, you
                can share your interest with our team.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {cultureHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-[#B59600]"
                    />
                    <span className="text-xs font-bold text-[#134883]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={110}>
              <Tilt3DCard maxTilt={7} className="rounded-3xl">
                <div className="relative overflow-hidden rounded-3xl border border-[#134883]/15 bg-gradient-to-br from-[#134883] via-[#0d3563] to-[#071F40] p-8 text-white shadow-[0_24px_55px_-20px_rgba(7,31,64,0.5)] sm:p-10">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#F2CF00]/15 blur-2xl" />
                  <div className="relative">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2CF00] text-[#071F40] shadow-md">
                      <Users size={28} />
                    </span>

                    <h3 className="mt-6 text-2xl font-extrabold leading-snug">
                      Grow With Us. Make An Impact.
                    </h3>

                    <div className="mt-5 h-1 w-16 rounded-full bg-[#F2CF00]" />

                    <p className="mt-5 text-sm leading-7 text-blue-100/80">
                      We welcome individuals who are passionate about education,
                      teamwork and creating meaningful learning experiences.
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= CURRENT OPENINGS STATUS ================= */}
        <section id="openings" className="px-5 py-16 sm:px-8 lg:py-20">
          <div className={containerClass}>
            <ScrollReveal className="mx-auto max-w-[820px]">
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B59600]">
                      Current Opportunities
                    </p>
                  </div>
                  <h2 className="mt-2 text-3xl font-extrabold text-[#134883] sm:text-4xl">
                    Latest Job Openings
                  </h2>
                </div>

                {/* Track Filter Pills */}
                <div className="flex flex-wrap gap-2">
                  {(["All", "Teaching", "Non-Teaching"] as const).map((track) => (
                    <button
                      key={track}
                      type="button"
                      onClick={() => setSelectedTrack(track)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                        selectedTrack === track
                          ? "bg-[#134883] text-[#F2CF00] shadow-xs"
                          : "border border-slate-200 bg-[#F6F8FB] text-[#134883] hover:border-[#F2CF00]"
                      }`}
                    >
                      {track}
                    </button>
                  ))}
                </div>
              </div>

              <Tilt3DCard maxTilt={5} className="rounded-3xl">
                <div className="rounded-3xl border border-amber-200/90 bg-gradient-to-b from-white to-[#F6F8FB]/70 p-7 text-center shadow-[0_20px_48px_-24px_rgba(19,72,131,0.22)] sm:p-10">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-[#B59600] ring-1 ring-amber-200">
                    <Clock size={27} />
                  </div>

                  <span className="mt-4 inline-block rounded-full bg-[#134883]/[0.07] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#134883]">
                    {selectedTrack === "All"
                      ? "All Departments"
                      : `${selectedTrack} Track`}
                  </span>

                  <h3 className="mt-3 text-xl font-extrabold text-[#134883] sm:text-2xl">
                    No Positions Available At This Time.
                  </h3>

                  <p className="mx-auto mt-3 max-w-[560px] text-sm leading-7 text-slate-600">
                    Thank you for your interest in employment opportunities at
                    Tesla Institute Anantnag. Currently, we do not have any open
                    positions.
                  </p>

                  <p className="mt-4 text-sm font-semibold text-[#134883]">
                    You can still share your details through our career
                    application form.
                  </p>

                  <a
                    href="#application"
                    onClick={() => {
                      if (selectedTrack !== "All") {
                        updateField("category", selectedTrack);
                      }
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#134883] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#071F40]"
                  >
                    Submit Your Interest
                    <ArrowRight size={16} />
                  </a>
                </div>
              </Tilt3DCard>
            </ScrollReveal>
          </div>
        </section>

        {/* ================= APPLICATION & HR CONTACT ================= */}
        <section
          id="application"
          className="bg-[#F6F8FB] px-5 py-16 sm:px-8 lg:py-20"
        >
          <div className={containerClass}>
            <div className="grid items-start gap-9 lg:grid-cols-[0.78fr_1.22fr]">
              {/* LEFT HR DIRECTORY */}
              <ScrollReveal>
                <div className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B59600]">
                    Career Application
                  </p>
                </div>

                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#134883] sm:text-4xl">
                  Take The First Step Towards Your Future.
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Interested in working with TESLA? Complete the application form
                  with your details and share your interest with our HR team.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href="mailto:hr@teslananatnag.com"
                    className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#F2CF00] hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#134883] text-[#F2CF00]">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Email
                      </p>
                      <p className="text-sm font-extrabold text-[#134883]">
                        hr@teslananatnag.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+919103168387"
                    className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-[#F2CF00] hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#134883] text-[#F2CF00]">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Phone
                      </p>
                      <p className="text-sm font-extrabold text-[#134883]">
                        +91-9103168387
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#134883] text-[#F2CF00]">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Location
                      </p>
                      <p className="text-sm font-extrabold text-[#134883]">
                        Anantnag, Kashmir
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* APPLICATION FORM CARD */}
              <ScrollReveal delay={100}>
                <Tilt3DCard
                  maxTilt={3}
                  sheenColor="rgba(242, 207, 0, 0.14)"
                  className="rounded-3xl"
                >
                  <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_24px_60px_-28px_rgba(19,72,131,0.28)] sm:p-8">
                    <div className="mb-7 flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                      <div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#134883] text-[#F2CF00] shadow-sm">
                          <FileText size={23} />
                        </div>

                        <h3 className="mt-4 text-2xl font-extrabold text-[#134883]">
                          Submit Your Application
                        </h3>

                        <p className="mt-1.5 text-sm text-slate-500">
                          Fill in your information below.
                        </p>
                      </div>

                      <span className="rounded-full bg-[#F2CF00]/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#134883]">
                        Direct HR Mail
                      </span>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      {/* NAME */}
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-2 block text-xs font-bold text-[#134883]">
                            First Name *
                          </label>
                          <input
                            className={inputClass}
                            placeholder="First name"
                            value={form.firstName}
                            onChange={(e) =>
                              updateField("firstName", e.target.value)
                            }
                          />
                          {errors.firstName && (
                            <p className="mt-1 text-xs text-red-500">
                              {errors.firstName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-bold text-[#134883]">
                            Middle Name
                          </label>
                          <input
                            className={inputClass}
                            placeholder="Middle name"
                            value={form.middleName}
                            onChange={(e) =>
                              updateField("middleName", e.target.value)
                            }
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-bold text-[#134883]">
                            Last Name *
                          </label>
                          <input
                            className={inputClass}
                            placeholder="Last name"
                            value={form.lastName}
                            onChange={(e) =>
                              updateField("lastName", e.target.value)
                            }
                          />
                          {errors.lastName && (
                            <p className="mt-1 text-xs text-red-500">
                              {errors.lastName}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* ADDRESS */}
                      <div>
                        <label className="mb-2 block text-xs font-bold text-[#134883]">
                          Address
                        </label>
                        <input
                          className={inputClass}
                          placeholder="Enter your address"
                          value={form.address}
                          onChange={(e) =>
                            updateField("address", e.target.value)
                          }
                        />
                      </div>

                      {/* EMAIL AND PHONE */}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-bold text-[#134883]">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            className={inputClass}
                            placeholder="your@email.com"
                            value={form.email}
                            onChange={(e) =>
                              updateField("email", e.target.value)
                            }
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-500">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-bold text-[#134883]">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            className={inputClass}
                            placeholder="Enter phone number"
                            value={form.phone}
                            onChange={(e) =>
                              updateField("phone", e.target.value)
                            }
                          />
                          {errors.phone && (
                            <p className="mt-1 text-xs text-red-500">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* CATEGORY & EXPERIENCE */}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-bold text-[#134883]">
                            Application Category *
                          </label>

                          <div className="relative">
                            <select
                              className={`${inputClass} appearance-none pr-10`}
                              value={form.category}
                              onChange={(e) =>
                                updateField("category", e.target.value)
                              }
                            >
                              <option value="">Select Category</option>
                              <option value="Teaching">Teaching</option>
                              <option value="Non-Teaching">Non-Teaching</option>
                            </select>
                            <ChevronDown
                              size={17}
                              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#134883]"
                            />
                          </div>

                          {errors.category && (
                            <p className="mt-1 text-xs text-red-500">
                              {errors.category}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-bold text-[#134883]">
                            Experience
                          </label>

                          <div className="relative">
                            <select
                              className={`${inputClass} appearance-none pr-10`}
                              value={form.experience}
                              onChange={(e) =>
                                updateField("experience", e.target.value)
                              }
                            >
                              <option value="">Select Experience</option>
                              <option value="Fresher">Fresher</option>
                              <option value="1-2 Years">1–2 Years</option>
                              <option value="3-5 Years">3–5 Years</option>
                              <option value="5+ Years">5+ Years</option>
                            </select>
                            <ChevronDown
                              size={17}
                              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#134883]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* MESSAGE */}
                      <div>
                        <label className="mb-2 block text-xs font-bold text-[#134883]">
                          Additional Information
                        </label>
                        <textarea
                          rows={4}
                          className={`${inputClass} resize-y`}
                          placeholder="Tell us about your qualifications, skills or experience..."
                          value={form.message}
                          onChange={(e) =>
                            updateField("message", e.target.value)
                          }
                        />
                      </div>

                      {/* TERMS */}
                      <div>
                        <label className="flex cursor-pointer items-start gap-3">
                          <input
                            type="checkbox"
                            checked={form.agree}
                            onChange={(e) =>
                              updateField("agree", e.target.checked)
                            }
                            className="mt-1 h-4 w-4 accent-[#134883]"
                          />

                          <span className="text-xs leading-6 text-slate-600">
                            I have read and agree to the{" "}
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

                        {errors.agree && (
                          <p className="mt-1 text-xs text-red-500">
                            {errors.agree}
                          </p>
                        )}
                      </div>

                      {/* SUBMIT */}
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#134883] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(19,72,131,0.5)] transition hover:-translate-y-0.5 hover:bg-[#071F40]"
                      >
                        Submit Application
                        <Send size={17} />
                      </button>

                      <p className="text-center text-[11px] leading-5 text-slate-400">
                        Your email application will open in your default email
                        application for you to review and send.
                      </p>
                    </form>
                  </div>
                </Tilt3DCard>
              </ScrollReveal>
            </div>
          </div>
        </section>

       
      </main>

      <Footer />
    </>
  );
}