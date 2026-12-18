
import Image from "next/image";
import ContactForm from "./ContactForm";

const reasons = [
  {
    number: "01",
    title: "Expertise and Experience",
    description:
      "Our skilled professionals have experience in delivering successful software projects.",
  },
  {
    number: "02",
    title: "Customized Solutions",
    description:
      "We tailor our services to your specific needs and business requirements.",
  },
  {
    number: "03",
    title: "Quality Focus",
    description:
      "Our quality-focused approach ensures reliable and professional deliverables.",
  },
  {
    number: "04",
    title: "Client-Centric Approach",
    description:
      "We prioritize your satisfaction and involve you throughout the development process.",
  },
  {
    number: "05",
    title: "Timely Delivery",
    description:
      "Our efficient project management helps ensure timely project completion.",
  },
  {
    number: "06",
    title: "Future Readiness",
    description:
      "Our solutions are designed to grow with your business and adapt to new technologies.",
  },
];

const services = [
  {
    number: "01",
    title: "Software Development",
    description:
      "Custom software solutions designed around your business requirements.",
    icon: "⌘",
  },
  {
    number: "02",
    title: "Android App Development",
    description:
      "Modern Android applications with smooth performance and useful features.",
    icon: "▣",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Responsive, modern and user-friendly websites for your business.",
    icon: "◇",
  },
  {
    number: "04",
    title: "UI/UX Design",
    description:
      "Attractive interfaces and user experiences designed for your customers.",
    icon: "✦",
  },
  {
    number: "05",
    title: "Database Management",
    description:
      "Secure, scalable and optimized database management solutions.",
    icon: "⚙",
  },
  {
    number: "06",
    title: "Digital Marketing",
    description:
      "Digital marketing strategies to improve your online presence and reach.",
    icon: "↗",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="container flex min-h-[76px] items-center justify-between gap-4">
          <a href="#home" className="shrink-0">
            <Image
              src="/codecrest-logo.png"
              alt="Codecrest Software Solutions"
              width={160}
              height={60}
              priority
              className="h-11 w-auto object-contain"
            />
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#home" className="transition hover:text-indigo-600">Home</a>
            <a href="#about" className="transition hover:text-indigo-600">About</a>
            <a href="#why-us" className="transition hover:text-indigo-600">Why Choose Us</a>
            <a href="#services" className="transition hover:text-indigo-600">Services</a>
            <a href="#contact-form" className="transition hover:text-indigo-600">Contact</a>
          </nav>

          <a
            href="#contact-form"
            className="rounded-full bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
          >
            Get Started ↗
          </a>
        </div>

        <nav className="flex justify-center gap-5 overflow-x-auto border-t border-slate-100 px-4 py-3 text-xs font-semibold text-slate-600 md:hidden">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#why-us">Why Us</a>
          <a href="#services">Services</a>
          <a href="#contact-form">Contact</a>
        </nav>
      </header>

      {/* HERO BANNER */}
      <section
        id="home"
        className="relative isolate min-h-[520px] overflow-hidden bg-slate-950 text-white sm:min-h-[560px] lg:min-h-[600px]"
      >
        <div className="absolute inset-0">
          <Image
            src="/codecrest-banner.png"
            alt="Codecrest technology solutions"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />

        <div className="container relative z-10 flex min-h-[520px] items-center py-14 sm:min-h-[560px] lg:min-h-[600px]">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-200 sm:text-sm">
              Welcome To Codecrest Software Solutions
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[58px]">
              Top Software Company in Lucknow for{" "}
              <span className="text-indigo-400">
                Web, App &amp; Digital Solutions
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base sm:leading-8">
              We deliver modern web development, mobile applications,
              digital marketing and custom software solutions to help
              businesses grow with technology.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact-form"
                className="rounded-full bg-indigo-600 px-7 py-3.5 text-center text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-indigo-500"
              >
                Get Started ↗
              </a>

              <a
                href="#about"
                className="rounded-full border border-white/40 px-7 py-3.5 text-center text-sm font-bold text-white transition hover:bg-white/10"
              >
                Discover More
              </a>
            </div>

            <div className="mt-9 flex items-center gap-3 border-t border-white/20 pt-6">
              <span className="text-3xl font-extrabold text-indigo-400">2+</span>
              <span className="text-sm text-slate-200">Years of Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-padding">
        <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              About Our Company
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Innovative Solutions For A Changing World
            </h2>

            <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">
              Codecrest Software Solutions provides modern digital and
              software services for businesses. Our team focuses on
              understanding your requirements and creating reliable,
              customized technology solutions.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
                <h3 className="text-lg font-bold">Our Mission</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Deliver scalable digital products and useful software solutions.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
                <h3 className="text-lg font-bold">Our Vision</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Help businesses move forward with modern technology.
                </p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-indigo-600/30 blur-3xl" />

            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-widest text-indigo-300">
                Codecrest Software Solutions
              </p>

              <h3 className="mt-5 text-3xl font-extrabold leading-snug">
                Technology that helps your business grow.
              </h3>

              <div className="mt-9 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                  <p className="text-3xl font-extrabold text-indigo-300">2+</p>
                  <p className="mt-2 text-sm text-slate-300">Years of Experience</p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                  <p className="text-3xl font-extrabold text-indigo-300">06</p>
                  <p className="mt-2 text-sm text-slate-300">Core Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="section-padding bg-slate-50">
        <div className="container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Excellent Service and Support For You
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              We combine experience, creativity and technology to deliver
              solutions that support your business goals.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="card-hover rounded-2xl border border-slate-200 bg-white p-7"
              >
                <span className="text-sm font-extrabold tracking-widest text-indigo-600">
                  {reason.number}
                </span>

                <h3 className="mt-4 text-lg font-bold">{reason.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-padding">
        <div className="container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              Our Services
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Advanced Digital Services For Your Business
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Explore our services and find the right technology solution
              for your business.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="card-hover group rounded-2xl border border-slate-200 bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl font-bold text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    {service.icon}
                  </span>

                  <span className="text-sm font-bold text-slate-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold">{service.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <a
                  href="#contact-form"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 transition hover:gap-3"
                >
                  Enquire Now <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="container overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 to-violet-700 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-200 sm:text-sm">
            Let&apos;s Work Together
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Do You Want To Grow Your Business?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
            Get in touch with our team and let us help you find the right
            digital solution for your business.
          </p>

          <a
            href="#contact-form"
            className="mt-7 inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
          >
            Contact Our Team ↗
          </a>
        </div>
      </section>

      {/* CONTACT FORM */}
      <div id="contact-form">
        <ContactForm />
      </div>

      {/* PREMIUM FOOTER */}
      <footer className="relative isolate overflow-hidden bg-[#080d20] text-white">

        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-20 top-0 -z-10 h-64 w-64 rounded-full bg-indigo-700/20 blur-[100px]" />
        <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-purple-700/20 blur-[100px]" />

        {/* Gradient Top Border */}
        <div className="h-1.5 bg-gradient-to-r from-indigo-600 via-violet-500 to-purple-600" />

        {/* Footer Columns */}
        <div className="container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-14">

          {/* Company */}
          <div>
            <div className="relative flex h-[76px] w-[160px] items-center justify-center overflow-hidden rounded-xl bg-white p-2">
              <Image
                src="/codecrest-logo.png"
                alt="Codecrest Software Solutions"
                fill
                sizes="160px"
                className="object-contain p-2"
              />
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
              Codecrest Software Solutions, established in 2024, provides
              digital solutions and software services to help businesses grow.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-indigo-400" />
              Technology for a smarter future.
            </div>
          </div>

          {/* Explore */}
          <div className="border-t border-white/10 pt-7 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="text-lg font-extrabold">Explore</h3>
            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />

            <ul className="mt-6 space-y-3.5 text-sm text-slate-300">
              {[
                "Software Development",
                "Web Development",
                "Digital Marketing",
                "Android Development",
                "API Integration",
                "Software Demos",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="group flex items-center gap-2 transition hover:translate-x-1 hover:text-indigo-300"
                  >
                    <span className="text-lg text-violet-400">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="border-t border-white/10 pt-7 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="text-lg font-extrabold">Contact Us</h3>
            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />

            <div className="mt-6 space-y-5 text-sm text-slate-300">

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300">
                  ⌖
                </span>
                <p className="leading-6">
                  972/9, Indira Nagar,
                  <br />
                  Lucknow, 226016
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300">
                  ☎
                </span>
                <div className="space-y-2 pt-1">
                  <a href="tel:+918102483533" className="block transition hover:text-indigo-300">
                    +91 8102483533
                  </a>
                  <a href="tel:+917007498505" className="block transition hover:text-indigo-300">
                    +91 7007498505
                  </a>
                </div>
              </div>

              <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-indigo-300">
                  ✉
                </span>
                <a
                  href="mailto:developercodecrest@gmail.com"
                  className="min-w-0 break-all pt-2 text-xs leading-6 transition hover:text-indigo-300 sm:text-sm"
                >
                  developercodecrest@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="border-t border-white/10 pt-7 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="text-lg font-extrabold">Newsletter</h3>
            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500" />

            <p className="mt-6 text-sm leading-7 text-slate-300">
              Subscribe to our newsletter to get our latest updates and news.
            </p>

            <form className="mt-5 flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email Address"
                aria-label="Email Address"
                className="w-full min-w-0 rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10"
              />

              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-900/30 transition hover:-translate-y-0.5 hover:from-indigo-500 hover:to-purple-500"
              >
                Subscribe <span>↗</span>
              </button>
            </form>

            <div className="mt-7">
              <h4 className="text-sm font-bold text-white">Open Hours</h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Mon - Sat: 10:00 am to 6:00 pm
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/10 bg-[#060a18]/70">
          <div className="container flex flex-col items-center justify-between gap-4 py-5 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-6 text-slate-400 sm:text-sm">
              © 2024 Codecrest Software Solutions. All Rights Reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-5 text-xs text-slate-400 sm:text-sm">
              <a href="/terms-and-conditions" className="transition hover:text-indigo-300">
                Terms &amp; Conditions
              </a>
              <a href="/privacy-policy" className="transition hover:text-indigo-300">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
