
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faDirections,
} from "@fortawesome/free-solid-svg-icons";

import {
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const usefulLinks = [
  ["About Us", "#about"],
  ["Contact Us", "#contact"],
  ["T&C", "/terms-and-conditions"],
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: faFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: faInstagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: faYoutube,
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full bg-[#F5F5F5] text-black"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">

        {/* UPPER FOOTER SECTION */}
        <div
          className="
            grid gap-10
            py-14
            sm:grid-cols-2
            lg:grid-cols-[1.15fr_1.1fr_1fr_1fr]
            lg:gap-8
          "
        >

          {/* BRAND COLUMN */}
          <div className="lg:pr-7">

            <Link href="/" className="inline-flex flex-col">
              <Image
                src="/images/lolgooo.png"
                alt="TESLA SpeedLabs Medical and IIT Classes"
                width={200}
                height={76}
                className="h-[76px] w-[200px] object-contain object-left"
                priority
              />

              <span className="mt-2 text-[9px] font-bold uppercase tracking-[0.16em] text-gray-600">
                SpeedLabs Medical & IIT Classes
              </span>
            </Link>

            <p className="mt-6 max-w-[300px] text-[13px] leading-[22px] text-gray-700">
              <strong className="font-semibold text-[#134883]">
                Tesla SpeedLabs Medical and IIT Classes
              </strong>{" "}
              envisions pioneering excellence in medical and engineering
              education by fostering a dynamic learning environment.
              Committed to nurturing the brightest minds, we strive to
              create a platform that complies with the national benchmarks
              where innovation, integrity, and inclusivity thrive.
            </p>

          </div>

          {/* ADDRESS COLUMN */}
          <div className="lg:border-l lg:border-gray-300 lg:pl-8">

            <h3 className="mb-6 text-[14px] font-bold uppercase tracking-wide text-[#134883]">
              Address List
            </h3>

            <div className="space-y-4">

              <div className="flex items-start gap-3">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mt-1 w-4 shrink-0 text-[16px] text-[#F2CF00]"
                />

                <p className="text-[13px] leading-[21px] text-gray-700">
                  Near Hafiz Petrol Pump, Batengoo, Anantnag,
                  Jammu & Kashmir, India - 192124
                </p>
              </div>

              <a
                href="tel:+919103168387"
                className="flex items-center gap-3 text-[13px] text-gray-700 transition hover:text-[#134883]"
              >
                <FontAwesomeIcon
                  icon={faPhone}
                  className="w-4 shrink-0 text-[15px] text-[#F2CF00]"
                />
                +91-9103168387
              </a>

              <a
                href="tel:+919103168386"
                className="flex items-center gap-3 text-[13px] text-gray-700 transition hover:text-[#134883]"
              >
                <FontAwesomeIcon
                  icon={faPhone}
                  className="w-4 shrink-0 text-[15px] text-[#F2CF00]"
                />
                +91-9103168386
              </a>

              <a
                href="mailto:info@teslaclassesanantnag.com"
                className="flex items-start gap-3 text-[13px] text-gray-700 transition hover:text-[#134883]"
              >
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="mt-1 w-4 shrink-0 text-[15px] text-[#F2CF00]"
                />
                <span className="break-all">
                  info@teslaclassesanantnag.com
                </span>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Tesla+SpeedLabs+Medical+and+IIT+Classes+Anantnag"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[13px] text-gray-700 transition hover:text-[#134883]"
              >
                <FontAwesomeIcon
                  icon={faDirections}
                  className="w-4 shrink-0 text-[16px] text-[#F2CF00]"
                />
                Get Direction
              </a>

            </div>
          </div>

          {/* USEFUL LINKS COLUMN */}
          <div className="lg:border-l lg:border-gray-300 lg:pl-8">

            <h3 className="mb-6 text-[14px] font-bold uppercase tracking-wide text-[#134883]">
              Useful Links
            </h3>

            <ul className="space-y-4">
              {usefulLinks.map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-[13px] text-gray-700 transition-colors duration-200 hover:text-[#F2CF00]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* SOCIAL NETWORKS COLUMN */}
          <div className="lg:border-l lg:border-gray-300 lg:pl-8">

            <h3 className="mb-6 text-[14px] font-bold uppercase tracking-wide text-[#134883]">
              Social Networks
            </h3>

            <div className="flex items-center gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-full border border-gray-300
                    text-[#134883]
                    transition-all duration-300
                    hover:border-[#F2CF00]
                    hover:bg-[#F2CF00]
                    hover:text-[#134883]
                  "
                >
                  <FontAwesomeIcon
                    icon={social.icon}
                    className="text-[14px]"
                  />
                </a>
              ))}
            </div>

          </div>

        </div>

        {/* HORIZONTAL SEPARATOR */}
        <div className="h-px w-full bg-gray-300" />

        {/* BOTTOM FOOTER SECTION */}
        <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">

          <p className="text-[10px] font-semibold uppercase leading-[16px] tracking-[0.8px] text-[#134883]">
            © 2024 TESLA SPEEDLABS MEDICAL AND IIT CLASSES
            <br />
            DESIGNED BY BUCKET DIGITAL AGENCY
          </p>

          <div className="flex flex-wrap items-center gap-6 text-[12px] text-gray-600">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#F2CF00]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#F2CF00]"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
