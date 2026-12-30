
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type HeaderProps = {
  services: {
    no: string;
    icon: string;
    title: string;
  }[];
  projects: {
    title: string;
  }[];
};

export default function Header({ services, projects }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const mobileLinks: [string, string][] = [
    ["Home", "/"],
    ["About Us", "/about"],
    ["Services", "/services"],
    ["Projects", "/projects"],
    ["Portfolio", "/portfolio"],
    ["Hire", "/hire"],
    ["Contact Us", "/contact"],
    ["FAQ", "/faq"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[90px] max-w-7xl items-center justify-between gap-3 px-4 lg:px-6">
        {/* LOGO */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/codecrest-logo.png"
            alt="Codecrest Software Solutions"
            width={220}
            height={90}
            priority
            unoptimized
            style={{
              width: "190px",
              height: "90px",
              objectFit: "contain",
            }}
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-3 text-sm font-semibold text-slate-700 lg:flex">
          <Link href="/" className="whitespace-nowrap transition-colors hover:text-blue-600">
            Home
          </Link>

          {/* ABOUT US */}
          <Link
            href="/about"
            onClick={() => setIsMenuOpen(false)}
            className="whitespace-nowrap transition-colors hover:text-blue-600"
          >
            About Us
          </Link>

          {/* SERVICES & PROJECTS DROPDOWN */}
          <div
            className="group relative"
            onMouseEnter={() => setIsMenuOpen(true)}
            onMouseLeave={() => setIsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              className="flex items-center gap-2 whitespace-nowrap transition-colors hover:text-blue-600"
            >
              Services &amp; Projects
              <span className="text-xs">â–¼</span>
            </button>

            {isMenuOpen && (
              <div className="absolute left-0 top-full z-[100] w-[340px] overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-2xl">
                <div className="max-h-[360px] overflow-y-auto">
                  <p className="px-5 py-2 text-xs font-extrabold uppercase text-blue-600">
                    Our Services
                  </p>

                  {services.map((service) => (
                    <Link
                      key={service.no}
                      href="/services"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex gap-3 px-5 py-2.5 text-sm hover:bg-blue-50"
                    >
                      <span>{service.icon}</span>
                      {service.title}
                    </Link>
                  ))}

                  <div className="my-2 border-t border-slate-200" />

                  <p className="px-5 py-2 text-xs font-extrabold uppercase text-blue-600">
                    Our Projects
                  </p>

                  {projects.map((project) => (
                    <Link
                      key={project.title}
                      href="/projects"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-5 py-2.5 text-sm hover:bg-blue-50"
                    >
                      {project.title}
                    </Link>
                  ))}

                  <Link
                    href="/portfolio"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-5 py-2.5 font-bold text-blue-700 hover:bg-blue-50"
                  >
                    Explore Full Portfolio â†’
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* PORTFOLIO */}
          <Link href="/portfolio" className="whitespace-nowrap transition-colors hover:text-blue-600">
            Portfolio
          </Link>

          {/* HIRE DROPDOWN */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2 whitespace-nowrap transition-colors hover:text-blue-600"
            >
              Hire
              <span className="text-xs">â–¼</span>
            </button>

            <div className="invisible absolute left-0 top-full z-[100] w-[300px] rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <Link
                href="/hire"
                className="block rounded-lg px-4 py-3 text-sm font-bold text-slate-800 hover:bg-blue-50"
              >
                Staff Augmentation
                <span className="mt-1 block text-xs font-normal text-slate-500">
                  Hire skilled developers for your team
                </span>
              </Link>
            </div>
          </div>

          {/* CONTACT US */}
          <Link
            href="/contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-blue-700 px-4 py-2 font-bold text-white shadow-sm transition-all hover:bg-blue-800"
          >
            Contact Us
          </Link>

          {/* FAQ */}
          <Link href="/faq" className="whitespace-nowrap transition-colors hover:text-blue-600">
            FAQ
          </Link>
        </nav>

        {/* GET A PROPOSAL BUTTON */}
        <Link
          href="/contact"
          className="shrink-0 whitespace-nowrap rounded-full bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800 sm:text-sm"
        >
          GET A PROPOSAL â†—
        </Link>
      </div>

      {/* MOBILE NAVIGATION */}
      <nav className="flex gap-6 overflow-x-auto border-t border-slate-100 px-5 py-3 text-xs font-semibold text-slate-600 lg:hidden">
        {mobileLinks.map(([name, href]) => (
          <Link
            key={name}
            href={href}
            onClick={() => setIsMenuOpen(false)}
            className={`shrink-0 whitespace-nowrap transition-colors hover:text-blue-600 ${
              name === "Contact Us" ? "font-extrabold text-blue-700" : ""
            }`}
          >
            {name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

