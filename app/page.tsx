
"use client";

import ConsultationSupport from "./ConsultationSupport";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";


import {
  FiChevronDown,
  FiCode,
  FiMenu,
  FiMonitor,
  FiShoppingCart,
  FiSmartphone,
  FiTrendingUp,
  FiX,
} from "react-icons/fi";

const orbitNodes = [
  { label: "BUSINESS WEBSITE", icon: FiMonitor, position: "top-0 left-1/2 -translate-x-1/2" },
  { label: "ECOMMERCE", icon: FiShoppingCart, position: "top-1/2 right-0 -translate-y-1/2" },
  { label: "MOBILE APP", icon: FiSmartphone, position: "bottom-0 right-[4%]" },
  { label: "DIGITAL MARKETING", icon: FiTrendingUp, position: "bottom-0 left-[4%]" },
  { label: "SOFTWARE", icon: FiCode, position: "top-1/2 left-0 -translate-y-1/2" },
];

const capabilityCards = [
  {
    title: "Digital Marketing",
    description: "Grow your business online with smart digital marketing strategies, campaigns, and lead generation.",
    icon: FiTrendingUp,
    accent: true,
  },
  {
    title: "App Development",
    description: "Powerful and user-friendly mobile applications designed for your business needs.",
    icon: FiSmartphone,
    accent: false,
  },
  {
    title: "E-commerce Development",
    description: "Build modern online stores with smooth shopping experiences and powerful e-commerce features.",
    icon: FiShoppingCart,
    accent: false,
  },
  {
    title: "Website Development",
    description: "Professional, responsive and modern websites to take your business to the next level.",
    icon: FiMonitor,
    accent: true,
  },
];

const serviceImages = [
  {
    no: "01",
    title: "Business Website Development",
    image: "/images/services/codecrest-main.webp",
    width: 750,
    height: 1125,
  },
  {
    no: "02",
    title: "eCommerce Development",
    image: "/images/ecommerce-development.png",
    width: 750,
    height: 938,
  },
  {
    no: "03",
    title: "Mobile App Development",
    image: "/images/services/mobile-app.webp",
    width: 333,
    height: 452,
  },
  {
    no: "04",
    title: "Bulk Message Service",
    image: "/images/services/bulk-message.webp",
    width: 333,
    height: 453,
  },
  {
    no: "05",
    title: "Digital Marketing",
    image: "/images/digital-marketing.png",
    width: 750,
    height: 1061,
  },
  {
    no: "06",
    title: "Festival Social Media Design",
    image: "/images/festival-social-media-design.png",
    width: 750,
    height: 938,
  },
];

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
};

type Ripple = {
  x: number;
  y: number;
  radius: number;
  alpha: number;
};

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const hero = canvas.parentElement;
    if (!hero) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;

    const mouse = { x: -1000, y: -1000 };
    let particles: Particle[] = [];
    let ripples: Ripple[] = [];

    const colors = [
      "rgba(34,211,238,0.95)",
      "rgba(37,99,235,0.95)",
      "rgba(168,85,247,0.95)",
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = hero.clientWidth;
      height = hero.clientHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((width * height) / 6500), 150);

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        radius: Math.random() * 1.8 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const onLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const onClick = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        radius: 0,
        alpha: 1,
      });
    };

    const animate = () => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.shadowBlur = 12;
        context.shadowColor = particle.color;
        context.fill();
        context.shadowBlur = 0;

        for (let next = index + 1; next < particles.length; next++) {
          const other = particles[next];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 135) {
            const opacity = (1 - distance / 135) * 0.45;

            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(37,99,235,${opacity})`;
            context.lineWidth = 0.8;
            context.stroke();
          }
        }

        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 180) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(mouse.x, mouse.y);
          context.strokeStyle = `rgba(34,211,238,${(1 - distance / 180) * 0.8})`;
          context.lineWidth = 1.2;
          context.stroke();
        }
      });

      ripples = ripples.filter((ripple) => ripple.alpha > 0);

      ripples.forEach((ripple) => {
        ripple.radius += 2.5;
        ripple.alpha -= 0.012;

        [1, 0.65, 0.3].forEach((scale) => {
          context.beginPath();
          context.arc(
            ripple.x,
            ripple.y,
            ripple.radius * scale,
            0,
            Math.PI * 2
          );

          context.strokeStyle = `rgba(34,211,238,${ripple.alpha * scale})`;
          context.lineWidth = 1.5;
          context.shadowBlur = 12;
          context.shadowColor = "#22d3ee";
          context.stroke();
          context.shadowBlur = 0;
        });
      });

      frame = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onClick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onClick);
    };
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">

      {/* HEADER */}
      <header className="main-header sticky top-0 z-50 border-b border-slate-100 bg-white shadow-sm">
        <div className="mx-auto flex h-[100px] max-w-[1180px] items-center justify-between px-5 xl:px-0">

          <Link href="/" aria-label="Codecrest home">
            <Image
              src="/codecrest-logo.png"
              alt="Codecrest Software Solutions"
              width={180}
              height={74}
              priority
              unoptimized
              className="h-[74px] w-[180px] object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-7 text-[14px] font-semibold text-slate-800 lg:flex">

            <a href="#home" className="transition hover:text-purple-700">
              Home
            </a>

            <Link href="/about" className="transition hover:text-purple-700">
              About Us
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((open) => !open)}
                className="flex items-center gap-1.5 transition hover:text-purple-700"
              >
                Service &amp; Projects
                <FiChevronDown className="h-3 w-3" />
              </button>

              {dropdownOpen && (
                <div className="absolute left-1/2 top-full w-[235px] -translate-x-1/2 pt-4">
                  <div className="rounded-xl border border-purple-100 bg-white py-2 shadow-2xl">
                    {serviceImages.map((item) => (
                      <a
                        key={item.no}
                        href="#services"
                        onClick={() => setDropdownOpen(false)}
                        className="block px-5 py-2.5 text-sm text-slate-700 transition hover:bg-purple-50 hover:text-purple-700"
                      >
                        {item.title}
                      </a>
                    ))}

                    <Link
                      href="/projects"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-5 py-2.5 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
                    >
                      Recent Projects
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/portfolio" className="transition hover:text-purple-700">
              Portfolio
            </Link>

            <Link href="/hire" className="transition hover:text-purple-700">
              Hire
            </Link>

            <Link href="/faq" className="transition hover:text-purple-700">
              FAQ
            </Link>
          </nav>

          {/* PROPOSAL BUTTON */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="rounded-full bg-gradient-to-r from-purple-700 to-violet-600 px-6 py-3 text-[13px] font-bold uppercase text-white shadow-md shadow-purple-200 transition hover:-translate-y-1"
            >
              Get A Proposal ↗
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-lg p-2 text-slate-800 hover:bg-purple-50 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <FiX className="h-6 w-6" />
            ) : (
              <FiMenu className="h-6 w-6" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <nav className="border-t border-slate-100 bg-white px-5 py-4 shadow-xl lg:hidden">
            <div className="mx-auto flex max-w-[1180px] flex-col space-y-1">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Services", "#services"],
                ["Recent Projects", "/projects"],
                ["Portfolio", "/portfolio"],
                ["Hire", "/hire"],
                ["FAQ", "/faq"],
                ["Get A Proposal", "/contact"],
              ].map(([name, href]) => (
                <a
                  key={name}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-semibold text-slate-800 hover:bg-purple-50"
                >
                  {name}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* HOME HERO */}
      <section
        id="home"
        className="relative min-h-[680px] overflow-hidden bg-[#030817] text-white"
      >
        <canvas
          ref={canvasRef}
          className="pointer-events-auto absolute inset-0 z-0 h-full w-full"
        />

        <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_80%_50%,rgba(37,99,235,0.13),transparent_40%),radial-gradient(circle_at_95%_80%,rgba(168,85,247,0.13),transparent_35%)]" />

        <div className="relative z-10 mx-auto grid min-h-[680px] max-w-[1180px] grid-cols-1 items-center gap-8 px-5 py-16 md:grid-cols-2 xl:px-0">

          <div className="relative z-10">

            <p className="mb-7 text-[14px] font-bold uppercase tracking-[0.19em] text-cyan-400">
              CODECREST SOFTWARE SOLUTIONS
            </p>

            <h1 className="max-w-[570px] text-[42px] font-extrabold leading-[1.16] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[62px]">
              We Build Brands
              <br />
              That Win in the
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Digital World.
              </span>
            </h1>

            <p className="mt-7 max-w-[610px] text-[15px] leading-7 text-slate-300 sm:text-[16px]">
              We help businesses grow with modern websites, mobile
              applications, software solutions and digital marketing.
              Let&apos;s turn your ideas into meaningful digital experiences.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Link
                href="/contact"
                className="rounded-full bg-cyan-500 px-7 py-4 text-[13px] font-bold uppercase text-white shadow-[0_0_25px_rgba(34,211,238,.22)] transition hover:bg-cyan-400"
              >
                Start Your Project →
              </Link>

              <a
                href="#services"
                className="rounded-full border border-purple-400/60 px-7 py-4 text-[13px] font-bold uppercase text-white transition hover:border-purple-300 hover:bg-purple-500/10"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-7 border-t border-white/15 pt-7 sm:gap-9">

              <div>
                <h3 className="text-[29px] font-extrabold text-cyan-400">
                  2024
                </h3>
                <p className="mt-1 text-[13px] text-slate-300">
                  Established
                </p>
              </div>

              <div className="border-l border-white/30 pl-7">
                <h3 className="text-[29px] font-extrabold text-cyan-400">
                  06
                </h3>
                <p className="mt-1 text-[13px] text-slate-300">
                  Services
                </p>
              </div>

              <div className="border-l border-white/30 pl-7">
                <h3 className="text-[29px] font-extrabold text-cyan-400">
                  100%
                </h3>
                <p className="mt-1 text-[13px] text-slate-300">
                  Client Satisfaction
                </p>
              </div>

            </div>
          </div>

          {/* SERVICE ORBIT */}
          <div className="relative flex min-h-[430px] items-center justify-center sm:min-h-[500px]">

            <div className="orbit-container relative flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]">

              <div className="orbit-lines absolute inset-[5%] rounded-full">
                <div className="absolute inset-0 rounded-full border-[2px] border-dashed border-cyan-400/60" />
                <div className="absolute inset-[9%] rounded-full border border-blue-500/40 border-dotted" />
                <div className="absolute inset-[19%] rounded-full border border-purple-500/30 border-dashed" />
                <div className="absolute inset-[29%] rounded-full border border-cyan-400/20 border-dotted" />
              </div>

              {orbitNodes.map((node) => {
                const Icon = node.icon;

                return (
                  <div
                    key={node.label}
                    className={`absolute z-20 flex h-[82px] w-[82px] items-center justify-center rounded-full border border-cyan-400/70 bg-[#07142c]/95 shadow-[0_0_20px_rgba(34,211,238,.25)] sm:h-[96px] sm:w-[96px] ${node.position}`}
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center px-1 text-center">
                      <Icon className="mb-1 h-5 w-5 text-cyan-300 sm:h-6 sm:w-6" />
                      <span className="text-[8px] font-extrabold leading-tight text-white sm:text-[9px]">
                        {node.label}
                      </span>
                    </div>
                  </div>
                );
              })}

              <div className="relative z-30 flex h-[130px] w-[130px] flex-col items-center justify-center rounded-full border-[3px] border-cyan-400 bg-[#07142c] text-center shadow-[0_0_30px_rgba(34,211,238,.45)] sm:h-[155px] sm:w-[155px]">
                <FiTrendingUp className="mb-2 h-9 w-9 text-cyan-300 sm:h-10 sm:w-10" />
                <span className="text-[19px] font-black text-white sm:text-[23px]">
                  100%
                </span>
                <span className="mt-1 px-2 text-[9px] font-extrabold tracking-wider text-cyan-300 sm:text-[10px]">
                  BUSINESS GROWTH
                </span>
              </div>

              <div className="pointer-events-none absolute inset-[2%] rounded-full border border-purple-500/30 shadow-[0_0_40px_rgba(168,85,247,.15)]" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        id="why-choose-us"
        className="bg-white py-20 text-slate-900 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-12 px-5 lg:grid-cols-12 xl:px-0">

          <div className="lg:sticky lg:top-32 lg:col-span-5">

            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-purple-600" />
              <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-slate-900">
                Why Choose Us
              </span>
            </div>

            <h2 className="mt-7 max-w-[520px] text-[38px] font-bold leading-[1.12] tracking-[-0.03em] text-[#14213d]">
              We Build Brands That Win in the{" "}
              <span className="text-purple-700">Digital World</span>
            </h2>

            <p className="mt-7 text-[15px] leading-7 text-slate-600">
              At{" "}
              <strong className="text-slate-900">
                Codecrest Software Solutions
              </strong>
              , we build strategies that work. Whether you&apos;re a startup
              or a growing brand, we help you stand out online with custom
              websites, digital marketing, apps, and more.
            </p>

            <p className="mt-5 text-[15px] leading-7 text-slate-600">
              We combine creativity, technology, and real market data to
              deliver results that matter - more traffic, better leads,
              and stronger growth.
            </p>

            <ul className="mt-8 space-y-4 text-[14px] font-medium text-slate-800">
              {[
                "100% Tailored Solutions",
                "Expert Team with Proven Results",
                "Transparent, Goal-Focused Approach",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="text-[16px] text-purple-600">&#10003;</span>
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-purple-700 px-6 py-3.5 text-[12px] font-bold uppercase text-white transition hover:bg-purple-800"
            >
              Contact Us
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">

            {capabilityCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.title}
                  className={`flex min-h-[245px] flex-col items-center justify-center rounded-[10px] p-7 text-center shadow-[0_12px_28px_rgba(91,33,182,.10)] ${
                    card.accent
                      ? "bg-gradient-to-br from-purple-700 to-violet-600 text-white"
                      : "border border-purple-100 bg-white text-slate-900"
                  } ${index === 1 ? "sm:translate-y-[10px]" : ""}`}
                >
                  <Icon
                    className={`mb-5 h-14 w-14 ${
                      card.accent ? "text-white" : "text-purple-700"
                    }`}
                    strokeWidth={1.5}
                  />

                  <h3 className="text-[20px] font-bold">{card.title}</h3>

                  <p
                    className={`mt-3 max-w-[250px] text-[14px] leading-6 ${
                      card.accent ? "text-white/95" : "text-slate-600"
                    }`}
                  >
                    {card.description}
                  </p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* OUR SERVICES - SIX ORIGINAL IMAGES */}
      <section
        id="services"
        className="relative overflow-hidden bg-gradient-to-b from-[#f8f4ff] via-white to-[#fbf9ff] px-5 py-16 sm:py-20 md:px-10"
      >

        <div className="pointer-events-none absolute -left-36 top-48 h-80 w-80 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-36 bottom-20 h-96 w-96 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-[1180px]">

          <div className="mb-14 text-center">
            <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-5 py-2 text-[11px] font-extrabold tracking-[3px] text-purple-700">
              WHAT WE OFFER
            </span>

            <h2 className="mt-5 text-[34px] font-extrabold leading-tight tracking-tight text-[#17152e] sm:text-[44px]">
              Our Digital{" "}
              <span className="bg-gradient-to-r from-purple-700 to-violet-500 bg-clip-text text-transparent">
                Services
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-[650px] text-[14px] leading-7 text-slate-600 sm:text-[16px]">
              Explore our creative digital services and discover the right
              technology solutions to grow your business.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

            {serviceImages.map((service) => (
              <Link
                key={service.no}
                href="/contact"
                className="group block overflow-hidden rounded-xl border border-purple-100 bg-white shadow-[0_8px_28px_rgba(91,33,182,0.10)] transition-all duration-500 hover:-translate-y-2 hover:border-purple-300 hover:shadow-[0_18px_42px_rgba(91,33,182,0.19)]"
              >
                <div className="w-full overflow-hidden bg-white">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={service.width}
                    height={service.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </div>

                <div className="flex min-h-[112px] items-center justify-center border-t border-purple-50 px-5 py-7 text-center">
                  <h3 className="max-w-[310px] text-[21px] font-extrabold leading-tight text-[#17152e] transition-colors duration-300 group-hover:text-purple-700 sm:text-[23px]">
                    {service.title}
                  </h3>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* RECENT PROJECTS SECTION */}
      <section
        id="recent-projects"
        className="bg-[#fff9ed] px-5 py-20 sm:py-24 md:px-10"
      >
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div>
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[2px] text-orange-500">
              Recent Project
            </p>

            <h2 className="mb-6 text-4xl font-extrabold leading-tight text-[#17152e] sm:text-5xl">
              Our latest case studies
            </h2>

            <p className="mb-9 max-w-lg text-[15px] leading-7 text-slate-600">
              We combine creativity, technology and innovation to
              deliver meaningful digital experiences. Explore our
              latest projects and discover how Codecrest Software
              Solutions helps businesses grow in the digital world.
            </p>

            {/* CATEGORY LABELS */}
            <div className="mb-9 flex flex-wrap gap-3">
              {["Development", "Designing", "UI/UX", "Graphics"].map(
                (item) => (
                  <span
                    key={item}
                    className="border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-orange-500 hover:bg-orange-500 hover:text-white"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-3 bg-orange-500 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-orange-600"
            >
              More Projects <span>→</span>
            </Link>
          </div>

          {/* RIGHT PROJECT BANNERS */}
          <div className="flex flex-col gap-5">

            <Link
              href="/projects"
              className="ml-auto block w-[92%] overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src="/projects/project-tech.webp"
                alt="Technology development project"
                width={900}
                height={500}
                className="h-auto w-full object-cover transition duration-500 hover:scale-105"
              />
            </Link>

            <Link
              href="/projects"
              className="block w-[92%] overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src="/projects/project-ecommerce.webp"
                alt="Ecommerce development project"
                width={900}
                height={500}
                className="h-auto w-full object-cover transition duration-500 hover:scale-105"
              />
            </Link>

            <Link
              href="/projects"
              className="ml-auto block w-[92%] overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src="/projects/project-food.webp"
                alt="Food business digital project"
                width={900}
                height={500}
                className="h-auto w-full object-cover transition duration-500 hover:scale-105"
              />
            </Link>

          </div>
        </div>
      </section>


      {/* PORTFOLIO SECTION */}
      <section
        id="portfolio"
        className="bg-white px-5 py-20 sm:py-24 md:px-10"
      >
        <div className="mx-auto max-w-[1180px]">

          {/* PORTFOLIO HEADING */}
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[4px] text-purple-600">
              OUR CREATIVE WORK
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl md:text-5xl">
              Explore Our Project Portfolio
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600">
              We have worked for various individuals and for businesses as well,
              here are some of our best designs.
            </p>
          </div>

          {/* THREE PORTFOLIO PROJECTS */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {[
              {
                title: "Haltn",
                category: "Website Design",
                image:
                  "https://www.webdesire.in/images/webdesire/portfolio/haltn1.jpg",
              },
              {
                title: "Opo Rooms",
                category: "Hotel Website",
                image:
                  "https://www.webdesire.in/images/webdesire/portfolio/oporooms1.jpg",
              },
              {
                title: "Magic Touch",
                category: "Creative Design",
                image:
                  "https://www.webdesire.in/images/webdesire/portfolio/magictouch1.jpg",
              },
            ].map((project) => (
              <div
                key={project.title}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden bg-gray-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-purple-600">
                    {project.category}
                  </p>

                  <h3 className="text-lg font-bold text-gray-900">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}

          </div>

          {/* VIEW MORE BUTTON */}
          <div className="mt-12 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-700 to-violet-600 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              VIEW MORE
              <span>ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â€</span>
            </Link>
          </div>

        </div>
      </section>

      {/* OUR CREATIVE LOGOS SECTION */}
<section
  id="creative-logos"
  className="relative overflow-hidden bg-gradient-to-b from-[#0d0a1a] via-[#150f2e] to-[#0b0816] py-20 sm:py-24"
>
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    <div className="absolute -bottom-24 right-1/4 h-[340px] w-[340px] rounded-full bg-purple-600/20 blur-[120px]" />
  </div>

  <div className="relative mx-auto mb-14 max-w-[1300px] px-5 text-center">
    <span className="inline-block rounded-full bg-gradient-to-r from-purple-600 to-violet-500 px-8 py-3 text-sm font-extrabold tracking-[3px] text-white shadow-lg shadow-purple-900/50">
      OUR CREATIVE LOGOS
    </span>

    <h2 className="mt-7 text-4xl font-black tracking-tight text-white sm:text-6xl">
      Our Logo Design <span className="text-purple-400">Portfolio</span>
    </h2>

    <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
      Explore a collection of creative logo concepts designed
      for businesses across different industries.
    </p>
  </div>

  {(() => {
    const rowOne = [
      "01_br_fincorp.png", "02_bharat_medicals.png", "03_nova_tech.png", "04_urban_nest.png", "05_greenleaf.png",
      "06_vista_travels.png", "07_pixel_studio.png", "08_royal_threads.png", "09_foodora.png", "10_autocraft.png",
    ];
    const rowTwo = [
      "11_educore.png", "12_aqua_pure.png", "13_skyline_properties.png", "14_careplus_clinic.png", "15_zesty_bites.png",
      "16_finedge.png", "17_bright_minds.png", "18_cloudnine.png", "19_lumina_beauty.png", "20_freshmart.png",
    ];

    const renderLogos = (logos: string[], direction: string) => (
      <div className="logo-marquee overflow-hidden py-3">
        <div className={`logo-track flex w-max gap-6 ${direction}`}>
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo}-${index}`}
              className="logo-card flex h-[155px] w-[300px] shrink-0 items-center justify-center overflow-hidden rounded-[22px] transition-all duration-300 hover:-translate-y-2 hover:border-amber-300/70 sm:h-[180px] sm:w-[360px]"
            >
              <Image
                src={`/logos/${logo}`}
                alt={logo.replace(/^\d+_/, "").replace(".png", "").replace(/_/g, " ")}
                width={720}
                height={360}
                unoptimized
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    );

    return (
      <div className="relative space-y-6">
        {renderLogos(rowOne, "logo-left")}
        {renderLogos(rowTwo, "logo-right")}
      </div>
    );
  })()}
</section>
      <ConsultationSupport />

      {/* HOMEPAGE FAQ SECTION */}
      <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Have Questions?
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Direct, factual answers about our project delivery, pricing, timelines, Next.js architecture and intellectual property ownership.
            </p>
          </div>

          <div className="space-y-3">
            {[
              {
                question: "Who is the best website development company in Indore, Vijay Nagar?",
                answer: "Codecrest Software Solutions provides modern website development and custom digital solutions for businesses.",
              },
              {
                question: "What is the cost of developing a custom web portal or CRM in India?",
                answer: "The cost depends on features, integrations, design and project requirements. Contact Codecrest for a custom quotation.",
              },
              {
                question: "What is the standard delivery timeline for an MVP mobile application?",
                answer: "The timeline depends on application complexity and features. We define project scope and delivery milestones before development.",
              },
              {
                question: "Does Codecrest sign an NDA and transfer 100% intellectual property (IP) rights upon project delivery?",
                answer: "NDA and intellectual property ownership terms can be agreed upon and documented in the project contract.",
              },
              {
                question: "Why choose Next.js for enterprise business applications?",
                answer: "Next.js offers performance, SEO-friendly rendering, scalability and modern development capabilities.",
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-4 open:border-orange-300 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-800">
                  {faq.question}
                  <span className="text-lg text-orange-500 transition group-open:rotate-180">
                    ↓
                  </span>
                </summary>
                <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-orange-100 bg-white p-6 text-center shadow-sm">
            <h3 className="text-xl font-bold text-slate-900">Still have questions?</h3>
            <p className="mt-2 text-sm text-slate-600">
              Our Codecrest experts are ready to help.
            </p>
            <a
              href="tel:+917766942151"
              className="mt-4 inline-flex items-center gap-2 font-bold text-orange-600 hover:text-orange-700"
            >
              Call Us: +91 77669 42151
            </a>
            <div>
              <a
                href="https://wa.me/917766942151"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-lg bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Chat on WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ORBIT ANIMATION STYLES */}
      <style jsx>{`
        .orbit-lines {
          animation: orbit-spin 28s linear infinite;
          transform-origin: center;
        }

        @keyframes orbit-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orbit-lines {
            animation: none;
          }
        }

        @media (max-width: 640px) {
          .orbit-container {
            transform: scale(0.88);
          }
        }
      
/* LOGO CAROUSEL CSS */

          .logo-track {
            display: flex;
            width: max-content;
            gap: 22px;
          }

          .logo-card {
            width: 280px;
          }

          .logo-left {
            animation: logo-left-scroll 42s linear infinite;
          }

          .logo-right {
            animation: logo-right-scroll 42s linear infinite;
          }

          .logo-marquee:hover .logo-track {
            animation-play-state: paused;
          }

          @keyframes logo-left-scroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          @keyframes logo-right-scroll {
            from {
              transform: translateX(-50%);
            }
            to {
              transform: translateX(0);
            }
          }

          @media (max-width: 640px) {
            .logo-card {
              width: 210px;
            }

            .logo-track {
              gap: 14px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .logo-track {
              animation: none !important;
            }
          }
        `}</style>

    </main>
  );
}









