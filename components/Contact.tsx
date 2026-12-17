
import Link from "next/link";

import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Send,
  MessageCircle,
} from "lucide-react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Location",
    value:
      "Near Hafiz Petrol Pump, Batengoo, Anantnag, Jammu & Kashmir, India - 192124",
  },
  {
    icon: Phone,
    title: "Phone Number",
    value: "+91-9103168387",
    href: "tel:+919103168387",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "info@teslaanantnag.com",
    href: "mailto:info@teslaanantnag.com",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/TeslaAnantnag",
    icon: faFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/TeslaAnantnag",
    icon: faInstagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@TeslaAnantnag",
    icon: faYoutube,
  },
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-[#FAFAFC] px-3.5 py-2.5 text-sm text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#F2CF00] focus:bg-white focus:ring-2 focus:ring-[#F2CF00]/10";

const labelClass =
  "mb-1.5 block text-xs font-semibold text-[#134883]";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F5F5F7] py-10 sm:py-14"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-80 w-80 rounded-full bg-[#F2CF00]/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#134883]/5 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">

        {/* Section heading */}
        <div className="mx-auto mb-8 max-w-2xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#F2CF00]/30 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#134883] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
            Contact Tesla
          </span>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#134883] sm:text-3xl lg:text-4xl">
            We'd love to hear from you
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-gray-600">
            Have questions about admissions, courses or scholarships?
            Our team is here to guide you towards your academic goals.
          </p>
        </div>

        {/* Main contact layout */}
        <div className="grid items-stretch gap-5 lg:grid-cols-[0.85fr_1.5fr]">

          {/* LEFT CONTACT INFORMATION */}
          <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

            {/* Soft decorative background */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#F2CF00]/5 blur-3xl" />

            <div className="relative">

              <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF9D9] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#134883]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2CF00]" />
                Get in touch
              </span>

              <h3 className="mt-4 text-2xl font-bold leading-tight text-[#134883] sm:text-3xl">
                Let's start a conversation.
              </h3>

              <p className="mt-2 text-xs leading-6 text-gray-500">
                Connect with Tesla SpeedLabs Medical and IIT Classes.
                We're here to help you choose the right learning path.
              </p>

              {/* Contact details */}
              <div className="mt-6 space-y-4">

                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3"
                    >

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF9D9] text-[#134883]">
                        <Icon size={17} />
                      </div>

                      <div className="min-w-0">

                        <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                          {item.title}
                        </p>

                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block break-words text-xs font-medium leading-5 text-[#134883] transition-colors hover:text-[#2B659D]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-0.5 text-xs font-medium leading-5 text-[#134883]">
                            {item.value}
                          </p>
                        )}

                      </div>
                    </div>
                  );
                })}

              </div>

              {/* Social links */}
              <div className="mt-6 border-t border-gray-100 pt-5">

                <p className="text-xs font-bold text-[#134883]">
                  Follow us on social media
                </p>

                <div className="mt-3 flex items-center gap-2">

                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-[#F8F8FA] text-[#134883] transition-all duration-300 hover:-translate-y-1 hover:border-[#F2CF00] hover:bg-[#F2CF00] hover:text-[#134883]"
                    >
                      <FontAwesomeIcon
                        icon={social.icon}
                        className="text-sm"
                      />
                    </a>
                  ))}

                </div>
              </div>

              {/* Response time */}
              <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#F2CF00]/25 bg-[#FFFBE8] p-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#134883] shadow-sm">
                  <MessageCircle size={17} />
                </div>

                <div>
                  <p className="text-xs font-bold text-[#134883]">
                    We're here to help
                  </p>

                  <p className="mt-0.5 text-[11px] text-gray-500">
                    Less than 12-hour response to your question.
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* RIGHT CONTACT FORM */}
          <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_10px_35px_rgba(19,72,131,0.05)] sm:p-7">

            {/* Form heading */}
            <div className="mb-5 flex items-center justify-between gap-3">

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2B659D]">
                  Get in touch
                </span>

                <h3 className="mt-1 text-xl font-bold text-[#134883]">
                  Send us a message
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Fill in your details and we'll get back to you.
                </p>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF9D9] text-[#134883]">
                <Send size={18} />
              </div>

            </div>

            <form className="space-y-4">

              {/* Personal information */}
              <div>

                <div className="mb-3 flex items-center gap-2">

                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#134883] text-[10px] font-bold text-white">
                    01
                  </span>

                  <h4 className="text-xs font-bold text-[#134883]">
                    Personal Information
                  </h4>

                  <div className="h-px flex-1 bg-gray-100" />

                </div>

                <div className="grid gap-3 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      First Name *
                    </label>

                    <input
                      name="firstName"
                      type="text"
                      placeholder="Enter first name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Last Name *
                    </label>

                    <input
                      name="lastName"
                      type="text"
                      placeholder="Enter last name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Email Address *
                    </label>

                    <input
                      name="email"
                      type="email"
                      placeholder="example@email.com"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Phone Number *
                    </label>

                    <input
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Subject *
                    </label>

                    <input
                      name="subject"
                      type="text"
                      placeholder="How can we help?"
                      className={inputClass}
                      required
                    />
                  </div>

                </div>
              </div>

              {/* Message */}
              <div>

                <div className="mb-3 flex items-center gap-2">

                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#134883] text-[10px] font-bold text-white">
                    02
                  </span>

                  <h4 className="text-xs font-bold text-[#134883]">
                    Your Message
                  </h4>

                  <div className="h-px flex-1 bg-gray-100" />

                </div>

                <label className={labelClass}>
                  How can we help you? *
                </label>

                <textarea
                  name="message"
                  rows={3}
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-y`}
                  required
                />

              </div>

              {/* Terms and conditions */}
              <div className="flex items-start gap-2">

                <input
                  id="contact-terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#F2CF00]"
                />

                <label
                  htmlFor="contact-terms"
                  className="text-[11px] leading-5 text-gray-500"
                >
                  I have read and agree to the{" "}

                  <Link
                    href="/terms-and-conditions"
                    className="font-semibold text-[#134883] underline decoration-[#F2CF00] underline-offset-2 hover:text-[#2B659D]"
                  >
                    Terms and Conditions
                  </Link>

                  {" "}and{" "}

                  <Link
                    href="/privacy"
                    className="font-semibold text-[#134883] underline decoration-[#F2CF00] underline-offset-2 hover:text-[#2B659D]"
                  >
                    Privacy Policy
                  </Link>.
                </label>

              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#134883] px-5 py-3 text-xs font-bold text-white shadow-md shadow-[#134883]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F2CF00] hover:text-[#134883] sm:w-auto sm:min-w-[180px]"
              >
                Send Message

                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

            </form>
          </div>

        </div>

        {/* Google Map */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 shadow-[0_8px_25px_rgba(19,72,131,0.05)]">

          <div className="flex items-center justify-between gap-3 px-3 py-2">

            <div>
              <h3 className="text-sm font-bold text-[#134883]">
                Find Tesla SpeedLabs
              </h3>

              <p className="mt-0.5 text-[11px] text-gray-500">
                Visit our institute in Anantnag, Jammu & Kashmir.
              </p>
            </div>

            <a
              href="https://maps.google.com/maps?q=Tesla%20SpeedLabs%20-%20Anantnag&t=m&z=16"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#F2CF00] hover:text-[#134883]"
            >
              Get Directions
              <ArrowUpRight size={14} />
            </a>

          </div>

          <iframe
            title="Tesla SpeedLabs Anantnag Location"
            src="https://maps.google.com/maps?q=Tesla%20SpeedLabs%20-%20Anantnag&t=m&z=16&output=embed&iwloc=near"
            width="100%"
            height="240"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-xl border-0"
          />

        </div>

      </div>
    </section>
  );
}
