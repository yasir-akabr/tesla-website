
"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  FilePenLine,
  Trophy,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Register for ASAT",
    description:
      "Enter your details in the registration form and complete your application.",
    icon: ClipboardCheck,
    color: "#0875D1",
    tag: "GET STARTED",
  },
  {
    number: "02",
    title: "Appear for the Test",
    description:
      "Take your ASAT examination online or at your selected examination centre.",
    icon: FilePenLine,
    color: "#7B61D1",
    tag: "SHOW YOUR SKILLS",
  },
  {
    number: "03",
    title: "Get Your Result & Scholarship",
    description:
      "Check your performance and discover the scholarship opportunities you qualify for.",
    icon: Trophy,
    color: "#E7A526",
    tag: "ACHIEVE MORE",
  },
];

export default function HowItWorks3D() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F7FAFF] py-24 px-5 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            SIMPLE. SMART. SUCCESSFUL.
          </span>

          <h2 className="mt-6 text-3xl md:text-5xl font-bold tracking-tight text-slate-900">
            Your ASAT Journey in{" "}
            <span className="text-blue-600">
              3 Simple Steps
            </span>
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-slate-500 text-base md:text-lg">
            Three simple steps to unlock your potential
            and move closer to your academic goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 45 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -9 }}
                className="group relative rounded-3xl border border-blue-100 bg-white p-8 shadow-[0_10px_40px_rgba(30,80,150,0.05)] hover:shadow-[0_20px_50px_rgba(30,80,150,0.12)] transition-shadow duration-300"
              >
                <div className="flex items-center justify-between mb-8">

                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg"
                    style={{ backgroundColor: step.color }}
                  >
                    <Icon size={30} strokeWidth={1.8} />
                  </div>

                  <span className="text-5xl font-black text-slate-100 group-hover:text-blue-100 transition-colors">
                    {step.number}
                  </span>
                </div>

                <span
                  className="text-xs font-bold tracking-widest"
                  style={{ color: step.color }}
                >
                  {step.tag}
                </span>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="text-sm font-semibold text-slate-400">
                    STEP {index + 1}
                  </span>

                  <ArrowRight
                    size={20}
                    className="text-blue-600 transition-transform group-hover:translate-x-2"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
