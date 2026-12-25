"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ContactForm from "./ContactForm";

const services = [
  {
    title: "Business Website Development",
    desc: "Beautiful, responsive websites designed to help your business grow.",
    icon: "🌐",
    no: "01",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "eCommerce Development",
    desc: "Online stores with smooth shopping experiences and modern features.",
    icon: "🛒",
    no: "02",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Mobile App Development",
    desc: "User-friendly Android applications built around your requirements.",
    icon: "📱",
    no: "03",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Digital Marketing",
    desc: "Build your online presence and reach the right audience.",
    icon: "📈",
    no: "04",
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Graphics Design",
    desc: "Creative visuals and intuitive interfaces for your brand.",
    icon: "🎨",
    no: "05",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Software Development",
    desc: "Customized software and database solutions for your business.",
    icon: "⚙️",
    no: "06",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=90",
  },
];

const projects = [
  {
    title: "Fashion Store",
    category: "Development",
    desc: "A modern and responsive online fashion store designed for a smooth shopping experience.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Healthcare App",
    category: "UI/UX",
    desc: "A smart healthcare application interface designed to make digital healthcare easier.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Dream Home",
    category: "Development",
    desc: "A premium real estate website concept with an elegant property browsing experience.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Business Dashboard",
    category: "Designing",
    desc: "A powerful dashboard concept for business analytics and data management.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Brand Identity",
    category: "Graphics",
    desc: "A creative brand identity concept designed to build a memorable business presence.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Marketing Campaign",
    category: "Graphics",
    desc: "A creative digital marketing campaign concept for a stronger online presence.",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=90",
  },
];

const portfolioProjects = [
  {
    title: "Business Website Design",
    category: "WEB DEVELOPMENT",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "E-commerce Development",
    category: "ONLINE STORE",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=90",
  },
  {
    title: "Mobile App Design",
    category: "APP DEVELOPMENT",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=90",
  },
];

const faqs = [
  {
    q: "What services does Codecrest Software Solutions provide?",
    a: "We provide website development, e-commerce development, Android app development, software solutions, UI/UX design, graphics design and digital marketing.",
  },
  {
    q: "How can I start a project with Codecrest?",
    a: "You can contact us through the enquiry form, phone or WhatsApp. Share your requirements and our team can discuss the next steps with you.",
  },
  {
    q: "Will my website work on mobile devices?",
    a: "Yes. We aim to build responsive websites that adapt to desktop, tablet and mobile screen sizes.",
  },
  {
    q: "Can you create a website according to my business needs?",
    a: "Yes. We can discuss your business requirements and plan a suitable website or software solution.",
  },
  {
    q: "How can I get a project estimate?",
    a: "Send us your project details through the contact form. We can discuss the scope and provide an estimate after understanding your requirements.",
  },
];

const categories = ["All", "Development", "Designing", "UI/UX", "Graphics"];

const logoConcepts = [
  {
    name: "Creative Crest",
    initials: "CC",
    type: "Corporate Identity",
    style: "from-blue-500 to-indigo-800",
    image: "/codecrest-logo-assets/creative-crest.png",
  },
  {
    name: "Bright Roots",
    initials: "BR",
    type: "Business Branding",
    style: "from-orange-400 to-rose-700",
    image: "/codecrest-logo-assets/bright-roots.png",
  },
  {
    name: "Nexora",
    initials: "NX",
    type: "Technology Brand",
    style: "from-cyan-400 to-blue-800",
    image: "/codecrest-logo-assets/nexora.png.png",
  },
  {
    name: "Digi Vision",
    initials: "DV",
    type: "Digital Identity",
    style: "from-violet-500 to-purple-900",
    image: "/codecrest-logo-assets/digi-vision.png",
  },
  {
    name: "Markova",
    initials: "MK",
    type: "Modern Branding",
    style: "from-emerald-400 to-teal-800",
    image: "/codecrest-logo-assets/markova.png",
  },
  {
    name: "Studio Tech",
    initials: "ST",
    type: "Creative Studio",
    style: "from-pink-500 to-fuchsia-900",
    image: "/codecrest-logo-assets/studio-tech.png",
  },
  {
    name: "Urban Pixel",
    initials: "UP",
    type: "Creative Agency",
    style: "from-amber-400 to-orange-800",
    image: "/codecrest-logo-assets/urban-pixel.png",
  },
  {
    name: "Apex Digital",
    initials: "AX",
    type: "Digital Solutions",
    style: "from-sky-400 to-indigo-900",
    image: "/codecrest-logo-assets/apex-digital.png",
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [portfolioIndex, setPortfolioIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[90px] max-w-7xl items-center justify-between gap-3 px-4 lg:px-8">

          {/* LOGO */}
          <a href="#home" className="flex shrink-0 items-center">
            <Image
              src="/codecrest-logo-new.png"
              alt="Codecrest Software Solutions"
              width={220}
              height={90}
              priority
              unoptimized
              style={{
                width: "220px",
                height: "90px",
                objectFit: "contain",
              }}
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 lg:flex">
            <a href="#home" className="transition hover:text-blue-600">
              Home
            </a>

            {/* UPDATED ABOUT US LINK */}
            <Link href="/about" className="transition hover:text-blue-600">
              About Us
            </Link>

            <div
              className="group relative"
              onMouseEnter={() => setIsMenuOpen(true)}
              onMouseLeave={() => setIsMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-expanded={isMenuOpen}
                className="flex items-center gap-2 transition hover:text-blue-600"
              >
                Service &amp; Projects
                <span className="text-xs">▼</span>
              </button>

              {isMenuOpen && (
                <div className="absolute left-0 top-full z-[100] w-[340px] overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-2xl">
                  <div className="max-h-[360px] overflow-y-auto">
                    <p className="px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-blue-600">
                      Our Services
                    </p>

                    {services.map((service) => (
                      <a
                        key={service.no}
                        href="#services"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-3 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:pl-7 hover:text-blue-700"
                      >
                        <span>{service.icon}</span>
                        {service.title}
                      </a>
                    ))}

                    <div className="my-2 border-t border-slate-100" />

                    <p className="px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-blue-600">
                      Our Projects
                    </p>

                    {projects.map((project) => (
                      <a
                        key={project.title}
                        href="#projects"
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:pl-7 hover:text-blue-700"
                      >
                        {project.title}
                      </a>
                    ))}

                    <div className="my-2 border-t border-slate-100" />

                   <Link
  href="/portfolio"
  onClick={() => setIsMenuOpen(false)}
  className="block px-5 py-2.5 text-sm font-bold text-blue-700 hover:bg-blue-50"
>
  Explore Full Portfolio →
</Link>
                    
                  </div>
                </div>
              )}
            </div>

            <Link href="/portfolio" className="transition hover:text-orange-500">
  Portfolio
</Link>

            <a href="/hire" className="transition hover:text-blue-600">
              Hire
            </a>

            <a href="#faq" className="transition hover:text-blue-600">
              FAQ
            </a>
          </nav>

          {/* PROPOSAL BUTTON */}
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-blue-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-800 sm:text-sm"
          >
            GET A PROPOSAL ↗
          </a>
        </div>

        {/* MOBILE NAVIGATION */}
        <nav className="flex gap-6 overflow-x-auto border-t border-slate-100 px-5 py-3 text-xs font-semibold text-slate-600 lg:hidden">
          {[
            { name: "Home", href: "#home" },
            { name: "About Us", href: "/about" },
            { name: "Services", href: "#services" },
            { name: "Projects", href: "#projects" },
            { name: "Portfolio", href: "/portfolio" },
            { name: "Hire", href: "/hire" },
            { name: "FAQ", href: "#faq" },
            { name: "Contact", href: "#contact" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="shrink-0 hover:text-blue-600"
            >
              {item.name}
            </a>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#09142d] text-white"
      >
        <div className="absolute inset-0 -z-20">
          <Image
            src="/codecrest-banner.png"
            alt="Codecrest digital solutions"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08132b] via-[#0c1c3b]/95 to-[#102d55]/80" />

        <div className="mx-auto grid min-h-[590px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-300">
              Codecrest Software Solutions
            </p>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              We Build Brands That Win in the
              <span className="block text-cyan-300">Digital World.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
              We help businesses grow with modern websites, mobile applications,
              software solutions and digital marketing. Let&apos;s turn your ideas
              into meaningful digital experiences.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-cyan-400 px-7 py-4 text-sm font-extrabold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                START YOUR PROJECT ↗
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-slate-900"
              >
                EXPLORE SERVICES
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-10 border-t border-white/20 pt-7">
              <div>
                <p className="text-2xl font-extrabold text-cyan-300">2024</p>
                <p className="mt-1 text-xs text-slate-400">Established</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-cyan-300">06</p>
                <p className="mt-1 text-xs text-slate-400">Core Services</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-cyan-300">100%</p>
                <p className="mt-1 text-xs text-slate-400">Quality Focus</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-3xl bg-cyan-400/20 blur-3xl" />
            <div className="relative rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
                <Image
                  src="/codecrest-banner.png"
                  alt="Digital technology and creative solutions"
                  fill
                  sizes="(max-width: 768px) 100vw, 550px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07142c]/80 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">
                    Ideas Into Reality
                  </p>
                  <p className="mt-2 text-2xl font-extrabold">
                    Your Digital Growth Partner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section
        id="why-us"
        className="relative overflow-hidden bg-slate-50 px-5 py-20 sm:py-24"
      >
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl lg:px-8">

          {/* ABOUT INTRO */}
          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT IMAGE */}
            <div className="relative">
              <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border-4 border-white bg-slate-200 shadow-2xl">
                <Image
                  src="/about-team.png"
                  alt="Codecrest Software Solutions"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-6 right-4 rounded-2xl bg-blue-700 px-7 py-5 text-white shadow-xl sm:right-8">
                <p className="text-3xl font-extrabold">2024</p>
                <p className="mt-1 text-xs font-semibold text-blue-100">
                  Established
                </p>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="pt-4 lg:pt-0">
              <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-blue-700">
                About Codecrest
              </span>

              <h2 className="mt-5 text-xl font-extrabold leading-tight text-slate-900 sm:text-2xl lg:text-3xl">
                Your Trusted Partner for
                <span className="block text-blue-700">
                  Digital Success
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Welcome to Codecrest Software Solutions, a trusted name in website
                development and digital solutions. We help businesses of all sizes
                build a strong online presence through professional websites,
                innovative software, and customized digital services.
              </p>

              <Link
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-700 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                CONTACT US <span>↗</span>
              </Link>

              <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">
                Welcome to Codecrest Software Solutions, where creativity,
                technology and innovation come together to build meaningful
                digital experiences.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
                We help businesses establish a strong digital presence through
                professional website development, eCommerce solutions, mobile
                applications, graphics design and customized software.
              </p>

              <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">
                Our goal is to understand your business requirements and
                deliver practical, modern and user-friendly digital solutions
                that support your growth.
              </p>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-blue-700 px-8 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-800"
              >
                LET&apos;S WORK TOGETHER
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* WHY CHOOSE CODECREST */}
          <div className="mt-24 overflow-hidden rounded-3xl bg-[#091a3b] px-7 py-12 text-white shadow-xl sm:px-12 lg:px-16">
            <div className="grid items-center gap-10 lg:grid-cols-2">

              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-cyan-300">
                  Why Choose Us
                </p>

                <h3 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
                  Your Vision.
                  <span className="block text-cyan-300">
                    Our Technology.
                  </span>
                  Shared Success.
                </h3>

                <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">
                  We believe in building long-term relationships through
                  thoughtful planning, quality development and dependable
                  project communication.
                </p>

                <a
                  href="#contact"
                  className="mt-8 inline-flex rounded-full bg-cyan-400 px-8 py-4 text-sm font-extrabold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
                >
                  CONTACT OUR TEAM ↗
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-6">
                  <p className="text-3xl font-extrabold text-cyan-300">2024</p>
                  <p className="mt-2 text-sm font-semibold text-slate-200">
                    Established
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-6">
                  <p className="text-3xl font-extrabold text-cyan-300">06</p>
                  <p className="mt-2 text-sm font-semibold text-slate-200">
                    Core Services
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-6">
                  <p className="text-3xl font-extrabold text-cyan-300">100%</p>
                  <p className="mt-2 text-sm font-semibold text-slate-200">
                    Quality Focus
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-6">
                  <p className="text-3xl font-extrabold text-cyan-300">24/7</p>
                  <p className="mt-2 text-sm font-semibold text-slate-200">
                    Online Enquiry
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR DIGITAL SERVICES */}
      <section id="services" className="bg-[#f5f7fb] px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Our Digital Services
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
              Explore our creative, technical and digital solutions designed
              to help your business build a stronger online presence.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <a
                key={service.no}
                href="#contact"
                className="group overflow-hidden border border-slate-200 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 to-transparent" />
                </div>

                <div className="flex min-h-24 items-center justify-center px-5 py-6 text-center">
                  <h3 className="text-xl font-extrabold text-slate-900 transition group-hover:text-blue-700 sm:text-2xl">
                    {service.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* LOGO DESIGN PORTFOLIO */}
      <section
        id="logo-portfolio"
        className="relative overflow-hidden bg-[#08152f] px-5 py-24 text-white sm:py-28"
      >
        <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Creative Brand Identity
            </span>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Our Logo Design
              <span className="block text-cyan-300">Portfolio</span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">
              Every great brand starts with a powerful identity. Explore our
              creative logo concepts designed with simplicity, originality
              and a modern visual approach.
            </p>
          </div>

          <div className="logo-slider mt-16">
            <div className="logo-track">
              <div className="logo-group">
                {logoConcepts.map((logo, index) => (
                  <article
                    key={logo.initials}
                    className="logo-card group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-3 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-cyan-300/50 hover:bg-white/[0.10] sm:p-5"
                  >
                    <div
                      className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${logo.style}`}
                    >
                      <Image
                        src={logo.image}
                        alt={`${logo.name} logo`}
                        fill
                        unoptimized
                        className="object-contain bg-white p-3 sm:p-5 transition duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 80vw, 250px"
                      />
                      <span className="absolute bottom-2 right-3 z-10 rounded bg-black/70 px-2 py-1 text-[10px] font-bold text-white">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="px-1 pb-2 pt-5 text-center">
                      <h3 className="text-sm font-extrabold text-white sm:text-base">
                        {logo.name}
                      </h3>
                      <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 sm:text-xs">
                        {logo.type}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="logo-group" aria-hidden="true">
                {logoConcepts.map((logo, index) => (
                  <article
                    key={`duplicate-${logo.initials}`}
                    className="logo-card group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-3 shadow-lg sm:p-5"
                  >
                    <div
                      className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${logo.style}`}
                    >
                      <Image
                        src={logo.image}
                        alt=""
                        fill
                        unoptimized
                        className="object-contain bg-white p-3 sm:p-5"
                        sizes="250px"
                      />
                      <span className="absolute bottom-2 right-3 z-10 rounded bg-black/70 px-2 py-1 text-[10px] font-bold text-white">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="px-1 pb-2 pt-5 text-center">
                      <h3 className="text-sm font-extrabold text-white sm:text-base">
                        {logo.name}
                      </h3>
                      <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 sm:text-xs">
                        {logo.type}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 text-center">
            <p className="text-sm text-slate-300">
              Have an idea for your brand identity?
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex rounded-full bg-cyan-400 px-8 py-4 text-sm font-extrabold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              CREATE YOUR BRAND WITH US ↗
            </a>
          </div>
        </div>
      </section>

      {/* RECENT PROJECTS */}
      <section
        id="projects"
        className="relative overflow-hidden bg-[#f5f8ff] px-4 py-16 sm:px-5 sm:py-20 lg:py-24"
      >
        <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1600px]">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-blue-100 bg-white px-5 py-2.5 shadow-sm">
                <span className="h-3 w-3 rounded-full bg-blue-600" />
                <span className="text-sm font-extrabold text-blue-800">
                  Our Portfolio
                </span>
              </div>

              <h2 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-[#10234d] sm:text-5xl lg:text-6xl">
                Our Latest
                <span className="block text-blue-600">Case Studies</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                Explore examples of the digital experiences and creative
                solutions we can build for your business.
              </p>

              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                DISCUSS A PROJECT ↗
              </a>
            </div>

            <div className="relative mx-auto w-full max-w-2xl">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-200/60 to-cyan-200/60 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-xl sm:p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0b1b42]">
                  <Image
                    src="/codecrest-banner.png"
                    alt="Codecrest digital solutions portfolio"
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 700px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#071735]/90 via-[#071735]/40 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 sm:text-xs">
                      Codecrest Software Solutions
                    </span>
                    <h3 className="mt-3 max-w-sm text-2xl font-black text-white sm:text-3xl">
                      Innovative Digital Solutions
                    </h3>
                    <p className="mt-2 text-sm text-slate-200">
                      Build. Grow. Succeed.
                    </p>
                    <a
                      href="#contact"
                      className="mt-5 inline-flex rounded-full bg-blue-600 px-5 py-3 text-xs font-extrabold text-white transition hover:bg-cyan-500"
                    >
                      EXPLORE MORE ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mt-12 flex flex-wrap items-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-extrabold transition duration-300 sm:text-sm ${
                  activeCategory === category
                    ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "border-slate-200 bg-white text-slate-700 shadow-sm hover:-translate-y-1 hover:border-blue-400 hover:text-blue-700"
                }`}
              >
                {category === "All" && <span>✦</span>}
                {category === "Development" && <span>💻</span>}
                {category === "Designing" && <span>🎨</span>}
                {category === "UI/UX" && <span>📱</span>}
                {category === "Graphics" && <span>✒️</span>}
                {category}
              </button>
            ))}
          </div>

          {/* PROJECT CARDS */}
          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6 xl:gap-4">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <article
                  key={project.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white bg-white p-2 shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 16vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071735]/40 via-transparent to-transparent" />
                    <span className="absolute left-2 top-2 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-extrabold text-blue-800 sm:left-3 sm:top-3 sm:text-[10px]">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-2 pb-3 pt-3 sm:px-3 sm:pb-4">
                    <h3 className="text-sm font-extrabold leading-snug text-[#10234d] transition group-hover:text-blue-600 sm:text-base">
                      {project.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-5 text-slate-600 sm:text-sm">
                      {project.desc}
                    </p>
                    <a
                      href="#contact"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-blue-700 transition group-hover:gap-2 hover:text-orange-500 sm:text-sm"
                    >
                      VIEW PROJECT →
                    </a>
                  </div>
                </article>
              ))
            ) : (
              <p className="rounded-xl bg-white p-8 text-sm text-slate-600 sm:col-span-3 xl:col-span-6">
                Is category ke projects jald hi add kiye jayenge.
              </p>
            )}
          </div>

          <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-8">
            <div className="hidden h-px w-20 bg-blue-400 sm:block lg:w-32" />
            <a
              href="#portfolio"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-10 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              MORE PROJECTS →
            </a>
            <div className="hidden h-px w-20 bg-blue-400 sm:block lg:w-32" />
          </div>
        </div>
      </section>

      {/* CREATIVE WORK - PORTFOLIO */}
      <section id="portfolio" className="bg-white px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl lg:px-8">
          <div className="text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-orange-600">
              OUR CREATIVE WORK
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explore Our Project Portfolio
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Discover our creative projects, modern website designs and
              innovative digital experiences.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, position) => {
              const project =
                portfolioProjects[
                  (portfolioIndex + position) % portfolioProjects.length
                ];

              return (
                <article
                  key={project.title}
                  className="group overflow-hidden border border-slate-200 bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#f5f7fb] p-5 sm:p-7">
                    <div className="relative w-full max-w-md">
                      <div className="mx-auto w-[82%] overflow-hidden rounded-t-xl border-[5px] border-slate-800 bg-slate-800 p-1 shadow-xl">
                        <div className="flex h-5 items-center gap-1 bg-slate-100 px-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                          <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
                          <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                          <div className="ml-2 h-2 w-2/3 rounded-full bg-slate-300" />
                        </div>
                        <div className="relative aspect-[16/10] overflow-hidden bg-white">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            unoptimized
                            sizes="400px"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <div className="mx-auto h-2 w-[92%] rounded-b-full bg-gradient-to-b from-slate-400 to-slate-200" />

                      <div className="absolute -bottom-2 left-[1%] w-[20%] rounded-xl border-[4px] border-slate-800 bg-slate-800 p-1 shadow-xl">
                        <div className="relative aspect-[3/5] overflow-hidden rounded-md bg-white">
                          <Image
                            src={project.image}
                            alt={`${project.title} mobile preview`}
                            fill
                            unoptimized
                            sizes="100px"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <div className="absolute -bottom-2 right-0 w-[27%] rounded-lg border-[4px] border-slate-700 bg-slate-700 p-1 shadow-xl">
                        <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-white">
                          <Image
                            src={project.image}
                            alt={`${project.title} tablet preview`}
                            fill
                            unoptimized
                            sizes="120px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 px-5 py-6 text-center">
                    <p className="text-xs font-extrabold tracking-widest text-orange-600">
                      {project.category}
                    </p>
                    <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                      {project.title}
                    </h3>
                    <a
                      href="#contact"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-700 transition hover:text-orange-600"
                    >
                      DISCUSS A SIMILAR PROJECT ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-9 flex justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setPortfolioIndex(
                  (current) =>
                    (current - 1 + portfolioProjects.length) %
                    portfolioProjects.length
                )
              }
              aria-label="Previous projects"
              className="flex h-12 w-14 items-center justify-center bg-orange-500 text-2xl font-bold text-white transition hover:bg-orange-600"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() =>
                setPortfolioIndex(
                  (current) => (current + 1) % portfolioProjects.length
                )
              }
              aria-label="Next projects"
              className="flex h-12 w-14 items-center justify-center bg-orange-500 text-2xl font-bold text-white transition hover:bg-orange-600"
            >
              →
            </button>
          </div>

          <div className="mt-10 text-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center bg-orange-500 px-10 py-4 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-1 hover:bg-orange-600"
            >
              VIEW MORE ↗
            </a>
          </div>
        </div>
      </section>

      {/* CONSULTATION */}
      <section className="bg-[#f3f6fc] px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl bg-blue-700 p-8 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
              Free Consultation
            </p>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Schedule a Free Consultation With Our Team
            </h2>
            <p className="mt-4 text-sm leading-7 text-blue-100">
              Let&apos;s discuss your idea, understand your requirements and
              explore the right digital solution.
            </p>
            <a
              href="https://wa.me/917766942151"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-blue-800 hover:bg-cyan-100"
            >
              SCHEDULE NOW ↗
            </a>
          </div>

          <div className="rounded-2xl bg-[#101a35] p-8 text-white sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
              Request
            </p>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Begin Your Journey With Our Professionals
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Share your project requirements and take the first step towards
              your digital goals.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300"
            >
              SEND A REQUEST ↗
            </a>
          </div>
        </div>
      </section>

      {/* HELP DESK */}
      <section className="px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:flex-row sm:p-10 lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Help Desk
            </p>
            <h2 className="mt-3 text-2xl font-extrabold">
              Have Questions? We Are Here to Help.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Talk to our team for more information about your project.
            </p>
          </div>
          <a
            href="tel:+917766942151"
            className="shrink-0 rounded-full bg-blue-700 px-7 py-4 text-sm font-bold text-white hover:bg-blue-800"
          >
            CALL NOW: +91 7766942151
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#f4f7fc] px-5 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Have Questions?
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-5 text-sm leading-8 text-slate-600">
              Find answers to common questions about our services, project
              process and how to get started with Codecrest.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex rounded-full bg-blue-700 px-7 py-3.5 text-sm font-bold text-white hover:bg-blue-800"
            >
              STILL HAVE QUESTIONS? ↗
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-bold text-slate-800"
                >
                  {faq.q}
                  <span className="text-xl text-blue-700">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <p className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <div id="contact">
        <ContactForm />
      </div>

      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-[#020B20] px-5 pt-16 text-white">

        <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-blue-500/20 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-cyan-400/30 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

            {/* COMPANY LOGO */}
            <div>
              <Image
                src="/codecrest-logo-new.png"
                alt="Codecrest Software Solutions"
                width={220}
                height={90}
                unoptimized
                style={{
                  width: "220px",
                  height: "90px",
                  objectFit: "contain",
                }}
              />

              <p className="mt-5 max-w-xs text-sm leading-7 text-slate-300">
                We transform your ideas into powerful digital solutions.
              </p>

              <p className="mt-4 text-sm font-semibold text-cyan-300">
                Technology for a smarter future.
              </p>

              <div className="mt-6 flex gap-3">
                <a
                  href="https://www.facebook.com/share/1DYYN8FfYh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/60 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
                >
                  f
                </a>

                <a
                  href="https://www.instagram.com/rishab__ofc?evlk=bTRpNXd6NWMxYXQw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/60 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
                >
                  IG
                </a>
              </div>
            </div>

            {/* SERVICES */}
            <div>
              <h3 className="text-lg font-bold">
                <span className="mr-2 text-cyan-400">⚙</span>
                Our Services
              </h3>
              <div className="mt-2 h-1 w-14 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />

              <ul className="mt-6 space-y-4 text-sm text-slate-300">
                {services.map((service) => (
                  <li key={service.no}>
                    <a
                      href="#services"
                      className="group flex items-center gap-3 transition hover:translate-x-1 hover:text-cyan-300"
                    >
                      <span className="text-cyan-400">›</span>
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-lg font-bold">
                <span className="mr-2 text-cyan-400">⌁</span>
                Quick Links
              </h3>
              <div className="mt-2 h-1 w-14 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />

              <ul className="mt-6 space-y-4 text-sm text-slate-300">
                <li>
                  {/* UPDATED FOOTER ABOUT US LINK */}
                  <Link href="/about" className="transition hover:text-cyan-300">
                    ⌂　About Us
                  </Link>
                </li>
                <li>
                  <a href="#projects" className="transition hover:text-cyan-300">
                    ▣　Our Projects
                  </a>
                </li>
                <li>
                  <Link href="/portfolio" className="transition hover:text-cyan-300">
  ▧　Creative Portfolio
</Link>
                </li>
                <li>
                  <a href="#faq" className="transition hover:text-cyan-300">
                    ⓘ　FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition hover:text-cyan-300">
                    ✉　Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h3 className="text-lg font-bold">
                <span className="mr-2 text-cyan-400">➤</span>
                Contact Us
              </h3>
              <div className="mt-2 h-1 w-14 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />

              <div className="mt-6 space-y-5 text-sm leading-6 text-slate-300">
                <p>
                  <span className="mr-3 text-lg text-cyan-400">📍</span>
                  972/9, Indira Nagar,
                  <br />
                  Lucknow, 226016
                </p>

                <a
                  href="tel:+917766942151"
                  className="block transition hover:text-cyan-300"
                >
                  <span className="mr-3 text-cyan-400">☎</span>
                  +91 7766942151
                </a>

                <a
                  href="tel:+917007498505"
                  className="block transition hover:text-cyan-300"
                >
                  <span className="mr-3 text-cyan-400">☎</span>
                  +91 7007498505
                </a>

                <a
                  href="mailto:developercodecrest@gmail.com"
                  className="block break-all transition hover:text-cyan-300"
                >
                  <span className="mr-3 text-cyan-400">✉</span>
                  developercodecrest@gmail.com
                </a>

                <a
                  href="https://wa.me/917766942151"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-bold text-slate-950 shadow-[0_0_22px_rgba(34,211,238,0.35)] transition hover:scale-105"
                >
                  ☎ Chat on WhatsApp ↗
                </a>
              </div>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="flex flex-col items-center justify-between gap-4 py-7 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
            <p>
              © 2026 Codecrest Software Solutions. All Rights Reserved.
            </p>

            <p>
              Designed for a smarter digital future.
              <span className="ml-2 text-lg text-cyan-400">♡</span>
            </p>
          </div>
        </div>
      </footer>

      {/* LOGO SLIDER ANIMATION */}
      <style jsx>{`
        .logo-slider {
          overflow: hidden;
          width: 100%;
        }

        .logo-track {
          display: flex;
          width: max-content;
          animation: logoScroll 38s linear infinite;
        }

        .logo-group {
          display: flex;
          flex-shrink: 0;
          align-items: stretch;
          gap: 20px;
          padding-right: 20px;
        }

        .logo-card {
          width: 220px;
          flex-shrink: 0;
        }

        .logo-slider:hover .logo-track {
          animation-play-state: paused;
        }

        @keyframes logoScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .logo-card {
            width: 180px;
          }

          .logo-group {
            gap: 14px;
            padding-right: 14px;
          }

          .logo-track {
            animation-duration: 32s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-track {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
