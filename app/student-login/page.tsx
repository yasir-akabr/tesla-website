
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
  CheckCircle2,
  KeyRound,
  Sparkles,
} from "lucide-react";

const NAVY = "#134883";
const GOLD = "#F2CF00";

type LoginMethod = "password" | "otp";

export default function StudentLoginPage() {
  const [loginMethod, setLoginMethod] =
    useState<LoginMethod>("password");

  const [showPassword, setShowPassword] = useState(false);
  const [registrationId, setRegistrationId] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<
    "success" | "error" | "info"
  >("info");

  const showMessage = (
    text: string,
    type: "success" | "error" | "info" = "info"
  ) => {
    setMessage(text);
    setMessageType(type);
  };

  const switchMethod = (method: LoginMethod) => {
    setLoginMethod(method);
    setMessage("");
    setOtpRequested(false);
    setOtp("");
  };

  /* ================= PASSWORD LOGIN ================= */

  const handlePasswordLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!registrationId.trim() || !password.trim()) {
      showMessage("Please enter your Registration ID and password.", "error");
      return;
    }

    showMessage(
      "Your login form is ready. Connect your student authentication API to enable login.",
      "info"
    );
  };

  /* ================= OTP LOGIN ================= */

  const handleSendOtp = () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      showMessage("Please enter a valid 10-digit mobile number.", "error");
      return;
    }

    setOtpRequested(true);

    showMessage(
      "Connect your SMS/OTP service to send a verification code.",
      "info"
    );
  };

  const handleOtpLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      showMessage("Please enter a valid mobile number.", "error");
      return;
    }

    if (!otpRequested) {
      showMessage("Please request an OTP first.", "error");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      showMessage("Please enter a valid 6-digit OTP.", "error");
      return;
    }

    showMessage(
      "Connect your OTP verification API to complete student login.",
      "info"
    );
  };

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen overflow-hidden bg-[#F6F8FC]">

        {/* ================= BACKGROUND DECORATION ================= */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-blue-100/60 blur-[100px]" />
          <div className="absolute -right-40 bottom-10 h-[450px] w-[450px] rounded-full bg-yellow-100/60 blur-[110px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(#134883 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        {/* ================= LOGIN SECTION ================= */}

        <section className="relative z-10 mx-auto grid min-h-[calc(100vh-82px)] max-w-[1250px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-12 lg:py-16">

          {/* ================= LEFT CONTENT ================= */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-[540px]"
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-100 text-[#134883]">
                <GraduationCap size={17} />
              </span>

              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#134883]">
                Student Portal
              </span>
            </div>

            <h1 className="text-[38px] font-extrabold leading-[1.12] tracking-tight text-[#0D2D52] sm:text-[48px] lg:text-[54px]">
              Welcome Back,
              <span className="mt-2 block text-[#134883]">
                Future Achiever.
              </span>
            </h1>

            <div className="mt-5 h-1.5 w-20 rounded-full bg-[#F2CF00]" />

            <p className="mt-6 max-w-[470px] text-[15px] leading-8 text-slate-600 sm:text-[16px]">
              Your academic journey continues here. Sign in to access your
              student dashboard, learning resources, academic updates and
              important announcements.
            </p>

            {/* FEATURES */}

            <div className="mt-9 space-y-5">

              {[
                {
                  icon: BookOpen,
                  title: "Learning Resources",
                  detail: "Access your academic materials and study resources.",
                },
                {
                  icon: ShieldCheck,
                  title: "Secure Student Access",
                  detail: "Sign in using your registration details or mobile OTP.",
                },
                {
                  icon: GraduationCap,
                  title: "Academic Updates",
                  detail: "Stay connected with your academic journey.",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.12 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-white text-[#134883] shadow-sm">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="text-[14px] font-bold text-[#12375F]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-[13px] leading-6 text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* SUPPORT */}

            <div className="mt-10 flex flex-wrap items-center gap-2 text-[13px] text-slate-500">
              <span>Need assistance?</span>

              <Link
                href="/contact"
                className="font-bold text-[#134883] underline decoration-[#F2CF00] decoration-2 underline-offset-4 hover:text-[#B59600]"
              >
                Contact our team
              </Link>
            </div>
          </motion.div>

          {/* ================= RIGHT LOGIN CARD ================= */}

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[470px]"
          >
            {/* DECORATIVE BACK CARD */}

            <div className="absolute -right-3 -top-3 h-full w-full rounded-[26px] border border-yellow-200 bg-yellow-100/60" />

            <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_25px_80px_rgba(19,72,131,0.13)]">

              {/* CARD TOP */}

              <div
                className="relative overflow-hidden px-7 pb-8 pt-8 sm:px-9"
                style={{
                  background:
                    "linear-gradient(135deg, #0D3564 0%, #134883 65%, #28649C 100%)",
                }}
              >
                <div className="absolute -right-12 -top-20 h-56 w-56 rounded-full border-[35px] border-white/5" />
                <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full border-[30px] border-white/5" />

                <div className="relative z-10 flex items-center justify-between">
                  <div>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      <Sparkles size={12} />
                      Student Login
                    </div>

                    <h2 className="text-[25px] font-extrabold text-white">
                      Sign In
                    </h2>

                    <p className="mt-2 text-[13px] text-blue-100">
                      Access your TESLA student account.
                    </p>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#F2CF00] shadow-lg">
                    <GraduationCap size={30} />
                  </div>
                </div>
              </div>

              {/* LOGIN CONTENT */}

              <div className="px-6 py-7 sm:px-9 sm:py-8">

                {/* LOGIN METHOD SELECTOR */}

                <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1.5">

                  <button
                    type="button"
                    onClick={() => switchMethod("password")}
                    className={`flex items-center justify-center gap-2 rounded-lg px-2 py-3 text-[12px] font-bold transition-all duration-300 sm:text-[13px] ${
                      loginMethod === "password"
                        ? "bg-white text-[#134883] shadow-md"
                        : "text-slate-500 hover:text-[#134883]"
                    }`}
                  >
                    <LockKeyhole size={15} />
                    ID & Password
                  </button>

                  <button
                    type="button"
                    onClick={() => switchMethod("otp")}
                    className={`flex items-center justify-center gap-2 rounded-lg px-2 py-3 text-[12px] font-bold transition-all duration-300 sm:text-[13px] ${
                      loginMethod === "otp"
                        ? "bg-white text-[#134883] shadow-md"
                        : "text-slate-500 hover:text-[#134883]"
                    }`}
                  >
                    <Phone size={15} />
                    Mobile OTP
                  </button>
                </div>

                {/* MESSAGE */}

                <AnimatePresence mode="wait">
                  {message && (
                    <motion.div
                      key={message}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className={`mt-5 flex items-start gap-2 rounded-lg border p-3 text-[12px] leading-5 ${
                        messageType === "error"
                          ? "border-red-200 bg-red-50 text-red-700"
                          : messageType === "success"
                          ? "border-green-200 bg-green-50 text-green-700"
                          : "border-blue-200 bg-blue-50 text-blue-800"
                      }`}
                    >
                      {messageType === "success" ? (
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                      ) : (
                        <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                      )}

                      <span>{message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">

                  {/* ================= PASSWORD FORM ================= */}

                  {loginMethod === "password" && (
                    <motion.form
                      key="password-form"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handlePasswordLogin}
                      className="mt-6 space-y-5"
                    >
                      <div>
                        <label className="mb-2 block text-[12px] font-bold text-[#193B60]">
                          Registration ID
                        </label>

                        <div className="relative">
                          <UserRound
                            size={17}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type="text"
                            value={registrationId}
                            onChange={(e) =>
                              setRegistrationId(e.target.value)
                            }
                            placeholder="Enter your registration ID"
                            autoComplete="username"
                            className="h-[50px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-[13px] text-[#134883] outline-none transition placeholder:text-slate-400 focus:border-[#134883] focus:bg-white focus:ring-4 focus:ring-blue-100"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <label className="block text-[12px] font-bold text-[#193B60]">
                            Password
                          </label>

                          <button
                            type="button"
                            onClick={() =>
                              showMessage(
                                "Please contact the institute to reset your student password.",
                                "info"
                              )
                            }
                            className="text-[11px] font-bold text-[#134883] hover:text-[#B59600]"
                          >
                            Forgot Password?
                          </button>
                        </div>

                        <div className="relative">
                          <LockKeyhole
                            size={17}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className="h-[50px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-12 text-[13px] text-[#134883] outline-none transition placeholder:text-slate-400 focus:border-[#134883] focus:bg-white focus:ring-4 focus:ring-blue-100"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowPassword(!showPassword)
                            }
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#134883]"
                          >
                            {showPassword ? (
                              <EyeOff size={17} />
                            ) : (
                              <Eye size={17} />
                            )}
                          </button>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-xl text-[14px] font-extrabold text-[#12375F] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                        style={{ backgroundColor: GOLD }}
                      >
                        Sign In to Your Account

                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    </motion.form>
                  )}

                  {/* ================= OTP FORM ================= */}

                  {loginMethod === "otp" && (
                    <motion.form
                      key="otp-form"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleOtpLogin}
                      className="mt-6 space-y-5"
                    >
                      <div>
                        <label className="mb-2 block text-[12px] font-bold text-[#193B60]">
                          Registered Mobile Number
                        </label>

                        <div className="relative">
                          <Phone
                            size={17}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                          />

                          <span className="absolute left-11 top-1/2 -translate-y-1/2 border-r border-slate-200 pr-3 text-[13px] font-bold text-[#134883]">
                            +91
                          </span>

                          <input
                            type="tel"
                            value={mobile}
                            onChange={(e) => {
                              setMobile(
                                e.target.value.replace(/\D/g, "").slice(0, 10)
                              );
                              setOtpRequested(false);
                              setOtp("");
                            }}
                            placeholder="Enter 10-digit mobile number"
                            maxLength={10}
                            autoComplete="tel-national"
                            className="h-[50px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-[82px] pr-4 text-[13px] text-[#134883] outline-none transition placeholder:text-slate-400 focus:border-[#134883] focus:bg-white focus:ring-4 focus:ring-blue-100"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="flex h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#134883] text-[13px] font-bold text-[#134883] transition hover:bg-blue-50"
                      >
                        <Mail size={16} />
                        Send OTP
                      </button>

                      {otpRequested && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <label className="mb-2 block text-[12px] font-bold text-[#193B60]">
                            Enter 6-Digit OTP
                          </label>

                          <div className="relative">
                            <KeyRound
                              size={17}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                              type="text"
                              value={otp}
                              onChange={(e) =>
                                setOtp(
                                  e.target.value.replace(/\D/g, "").slice(0, 6)
                                )
                              }
                              placeholder="Enter verification code"
                              maxLength={6}
                              inputMode="numeric"
                              autoComplete="one-time-code"
                              className="h-[50px] w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-[14px] font-bold tracking-[0.25em] text-[#134883] outline-none transition placeholder:text-[12px] placeholder:font-normal placeholder:tracking-normal focus:border-[#134883] focus:bg-white focus:ring-4 focus:ring-blue-100"
                            />
                          </div>
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-xl text-[14px] font-extrabold text-[#12375F] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                        style={{ backgroundColor: GOLD }}
                      >
                        Verify & Sign In

                        <ArrowRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* BOTTOM NOTE */}

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                    <ShieldCheck size={15} className="text-green-600" />
                    Secure Student Portal
                  </div>

                  <p className="mt-3 text-center text-[12px] text-slate-500">
                    Not registered yet?{" "}
                    <Link
                      href="/apply-now"
                      className="font-extrabold text-[#134883] underline decoration-[#F2CF00] decoration-2 underline-offset-4 hover:text-[#B59600]"
                    >
                      Apply Now
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  );
}
