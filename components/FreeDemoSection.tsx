
"use client";

import Image from "next/image";
import { useState } from "react";
import BookDemoModal from "@/components/BookDemoModal";

export default function FreeDemoSection() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <section className="w-full bg-[#F8F9FC] py-0">
        <div className="mx-auto grid min-h-[360px] w-full items-center gap-6 px-6 md:grid-cols-2 md:gap-10 md:px-[55px]">

          {/* LEFT CONTENT */}
          <div className="mt-16 flex min-h-[320px] min-w-0 flex-col justify-center text-center md:mt-10 md:min-h-[360px] md:pl-24 md:text-left">
            <h2 className="whitespace-nowrap text-[clamp(21px,3.1vw,40px)] font-extrabold leading-tight tracking-tight text-[#003B80]">
              Book your{" "}
              <span className="relative inline-block text-[#FFC900]">
                Free Demo
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 14"
                  className="absolute -bottom-2 left-0 h-3 w-full overflow-visible"
                  fill="none"
                >
                  <path
                    d="M3 7.5C52 4 128 2.5 176 5.5"
                    stroke="#FFC900"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 11.5C72 9.5 124 9.5 162 11"
                    stroke="#FFC900"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              session
            </h2>

            <p className="mt-4 text-sm font-medium text-[#003B80] sm:text-base">
              Get a free academic counselling session
            </p>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="mt-5 inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-[#003B80] px-8 text-sm font-bold text-white shadow-sm transition-colors duration-300 hover:bg-[#002D63] sm:w-[300px] sm:text-base"
            >
              Book a free demo
            </button>
          </div>

          {/* RIGHT CIRCULAR IMAGE + ACCENTS */}
          <div className="relative mx-auto flex h-[320px] w-full max-w-[480px] items-center justify-center sm:h-[360px]">

            {/* NAVY BLUE OUTER RING */}
            <div className="pointer-events-none absolute h-[288px] w-[288px] rounded-full border-2 border-[#003B80]/25 sm:h-[346px] sm:w-[346px]" />

            {/* GOLDEN CIRCLE BACKDROP */}
            <div className="pointer-events-none absolute h-[264px] w-[264px] rounded-full bg-[#FFC900] sm:h-[320px] sm:w-[320px]" />

            {/* SUBTLE ACCENT MARKS */}
            <svg
              aria-hidden="true"
              viewBox="0 0 500 380"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              fill="none"
            >
              <path
                d="M104 68L88 54M124 54L118 34M92 90L72 92"
                stroke="#003B80"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M428 124C440 154 442 186 435 214"
                stroke="#FFC900"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M396 292L400 305L413 309L400 313L396 326L392 313L379 309L392 305L396 292Z"
                fill="#003B80"
              />
              <path
                d="M426 280L428 287L435 289L428 291L426 298L424 291L417 289L424 287L426 280Z"
                fill="#FFC900"
              />
            </svg>

            {/* CIRCULAR CROPPED IMAGE */}
            <div className="relative z-10 h-[256px] w-[256px] overflow-hidden rounded-full border-4 border-white shadow-lg sm:h-[312px] sm:w-[312px]">
              <Image
                src="/images/text image.jpg"
                alt="Students and teacher at TESLA Medical and IIT Classes"
                fill
                sizes="(max-width: 640px) 256px, 312px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* BOOK A DEMO MULTI-STEP FORM */}
      <BookDemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        onSubmit={(data) => {
          console.log("TESLA Demo Booking:", data);
        }}
      />
    </>
  );
}
