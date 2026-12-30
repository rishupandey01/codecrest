import Image from "next/image";
import Link from "next/link";

const services = [
  ["Digital Marketing", "/services"],
  ["Business Website Development", "/services"],
  ["E-commerce Development", "/services"],
  ["Application Development", "/services"],
  ["Software Development", "/services"],
  ["Graphics Design", "/services"],
];

const information = [
  ["About Us", "/about"],
  ["Our Services", "/services"],
  ["Portfolio", "/portfolio"],
  ["Hire Developers", "/hire"],
  ["Contact Us", "/contact"],
];

export default function Footer() {
  return (
    <footer className="bg-[#101322] text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

        {/* BRAND */}
        <div>
          <Link href="/" className="inline-block">
            <Image
              src="/codecrest-logo.png"
              alt="Codecrest Software Solutions"
              width={190}
              height={75}
              className="h-auto w-48 object-contain"
            />
          </Link>

          <h3 className="mt-5 text-sm font-extrabold tracking-wide text-white">
            CODECREST SOFTWARE SOLUTIONS
          </h3>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            We build modern digital experiences and growth-focused technology
            solutions for businesses through creative ideas and innovative
            software.
          </p>

          <p className="mt-4 text-sm font-semibold text-orange-400">
            Technology for a smarter future.
          </p>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="space-y-3">
            {services.map(([name, href]) => (
              <li key={name}>
                <Link
                  href={href}
                  className="text-sm text-slate-300 transition hover:text-orange-400"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* INFORMATION */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Information
          </h3>
          <ul className="space-y-3">
            {information.map(([name, href]) => (
              <li key={name}>
                <Link
                  href={href}
                  className="text-sm text-slate-300 transition hover:text-orange-400"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-white">
            Contact Us
          </h3>

          <div className="space-y-4 text-sm text-slate-300">
            <div>
              <p className="mb-1 font-semibold text-white">Call Us</p>
              <a href="tel:+917766942151" className="block hover:text-orange-400">
                +91 77669 42151
              </a>
              <a href="tel:+917007498505" className="block hover:text-orange-400">
                +91 7007498505
              </a>
            </div>

            <div>
              <p className="mb-1 font-semibold text-white">Email Us</p>
              <a
                href="mailto:developercodecrest@gmail.com"
                className="break-all hover:text-orange-400"
              >
                developercodecrest@gmail.com
              </a>
            </div>

            <a
              href="https://wa.me/917766942151"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-lg bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Chat on WhatsApp ↗
            </a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 px-6 py-5">
        <p className="text-center text-xs leading-6 text-slate-400">
          Copyright © 2026 Codecrest Software Solutions.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}


