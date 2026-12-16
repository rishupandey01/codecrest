
import Image from "next/image";
import ContactForm from "./ContactForm";

const reasons = [
  {
    number: "01",
    title: "Expertise and Experience:",
    description:
      "Our skilled professionals have years of experience in delivering successful software projects.",
  },
  {
    number: "02",
    title: "Customized Solutions:",
    description:
      "We tailor our services to your specific needs, providing customized software solutions.",
  },
  {
    number: "03",
    title: "Quality Focus:",
    description:
      "Our rigorous quality assurance processes ensure high-quality deliverables.",
  },
  {
    number: "04",
    title: "Centric Approach:",
    description:
      "We prioritize your satisfaction, involving you throughout the development process.",
  },
  {
    number: "05",
    title: "Timely Delivery:",
    description:
      "Our efficient project management ensures on-time project completion.",
  },
  {
    number: "06",
    title: "Future-Readiness:",
    description:
      "Our solutions are designed to grow with your business and adapt to new technologies.",
  },
];

const services = [
  {
    number: "01",
    title: "Software Development",
    description:
      "Codecrest Software Solutions specializes in custom software development. Build powerful and scalable software solutions according to your business requirements.",
    icon: "⌘",
  },
  {
    number: "02",
    title: "Android App Development",
    description:
      "Codecrest Software Solutions specializes in Android app development, building powerful applications with modern features and smooth performance.",
    icon: "▣",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Choose Codecrest Software Solutions for top-notch web development services. We create modern, responsive and user-friendly websites to grow your business online.",
    icon: "⌘",
  },
  {
    number: "04",
    title: "UI/UX Design",
    description:
      "We create modern and user-friendly interfaces with attractive designs and smooth user experiences for websites and mobile applications.",
    icon: "✦",
  },
  {
    number: "05",
    title: "Database Management",
    description:
      "Manage your business data with secure, scalable and optimized database solutions.",
    icon: "⚙",
  },
  {
    number: "06",
    title: "Digital Marketing",
    description:
      "Grow your business online with SEO, social media marketing and digital marketing strategies.",
    icon: "↗",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="container flex min-h-[82px] items-center justify-between gap-5">
          <a href="#home" className="shrink-0">
            <Image
              src="/codecrest-logo.png"
              alt="Codecrest Software Solutions"
              width={180}
              height={65}
              priority
              className="h-12 w-auto object-contain"
            />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
            <a className="transition hover:text-indigo-600" href="#home">Home</a>
            <a className="transition hover:text-indigo-600" href="#about">About</a>
            <a className="transition hover:text-indigo-600" href="#why-us">Why Choose Us</a>
            <a className="transition hover:text-indigo-600" href="#services">Services</a>
            <a className="transition hover:text-indigo-600" href="#contact-form">Contact</a>
          </nav>

          <a
            href="#contact-form"
            className="rounded-full bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
          >
            Get Started <span aria-hidden="true">↗</span>
          </a>
        </div>

        <nav className="flex justify-center gap-5 overflow-x-auto border-t border-slate-100 px-4 py-3 text-xs font-semibold text-slate-600 md:hidden">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#why-us">Why Choose Us</a>
          <a href="#services">Services</a>
          <a href="#contact-form">Contact</a>
        </nav>
      </header>

      {/* Professional HD Hero Banner */}
      <section
        id="home"
        className="relative isolate min-h-[650px] overflow-hidden bg-slate-950 text-white md:min-h-[700px]"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/codecrest-banner.png"
            alt="Codecrest modern technology workspace"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/35" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />

        <div className="container relative z-20 flex min-h-[650px] items-center py-20 md:min-h-[700px]">
          <div className="max-w-3xl">
            <p className="mb-6 inline-flex rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-2 text-sm font-semibold text-indigo-200">
              Welcome To Codecrest Software Solutions
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Top Software Company in Lucknow for{" "}
              <span className="text-indigo-400">
                Web, App & Digital Solutions
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              Codecrest Software Solutions delivers modern web development,
              mobile applications, digital marketing, eCommerce solutions,
              API integration and custom software. We help businesses grow
              with scalable, secure and reliable technology solutions.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-indigo-500"
              >
                Get Started ↗
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Discover More
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-white/20 pt-7">
              <span className="text-4xl font-extrabold text-indigo-400">
                2+
              </span>
              <span className="text-sm leading-6 text-slate-200">
                Years of Experience
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section-padding">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              About Our Company
            </p>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Innovative Solutions For A Changing World
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              When in the field of software development in Lucknow, Codecrest
              Software Solutions stands out. We have a team of skilled
              professionals with experience in delivering custom-made
              solutions tailored to individual requirements. We put quality
              first and focus on reliable deliverables.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6">
                <span className="text-2xl text-indigo-600">◎</span>
                <h3 className="mt-3 text-xl font-bold">Mission</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Deliver scalable digital products and software solutions.
                </p>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-purple-50/70 p-6">
                <span className="text-2xl text-purple-600">✧</span>
                <h3 className="mt-3 text-xl font-bold">Vision</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Harness the power of digital technology to connect clients.
                </p>
              </div>
            </div>
          </div>

          <div className="relative rounded-[32px] bg-slate-950 p-8 text-white sm:p-12">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-widest text-indigo-300">
                About Codecrest
              </p>
              <h3 className="mt-5 text-3xl font-extrabold leading-snug">
                Technology that helps businesses move forward.
              </h3>
              <div className="mt-10 grid grid-cols-2 gap-4">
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

      {/* Why Choose Us */}
      <section id="why-us" className="section-padding bg-slate-50">
        <div className="container">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              How We Can Help You
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Excellent service and support for you
            </h2>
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
                <h3 className="mt-5 text-xl font-bold">{reason.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section-padding">
        <div className="container">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
                Services we&apos;re offering
              </p>
              <h2 className="max-w-xl text-3xl font-extrabold sm:text-4xl">
                Get the Most Out of Our Advanced Services
              </h2>
            </div>
            <a
              href="#contact-form"
              className="w-fit rounded-full border border-indigo-200 px-6 py-3 font-bold text-indigo-700 transition hover:bg-indigo-600 hover:text-white"
            >
              Contact Us ↗
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="card-hover group rounded-2xl border border-slate-200 bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl font-bold text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    {service.icon}
                  </span>
                  <span className="text-sm font-bold tracking-widest text-slate-300">
                    {service.number}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 min-h-28 leading-7 text-slate-600">
                  {service.description}
                </p>
                <a
                  href="#contact-form"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-indigo-600 transition group-hover:gap-3"
                >
                  Read More <span aria-hidden="true">»</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20">
        <div className="container overflow-hidden rounded-[32px] bg-indigo-600 px-7 py-14 text-center text-white sm:px-12 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-200">
            Codecrest Software Solutions
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold sm:text-5xl">
            Do you want to grow your business?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-indigo-100">
            Partner with Codecrest Software Solutions for your digital
            requirements and business growth.
          </p>
          <a
            href="#contact-form"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
          >
            Let&apos;s Talk ↗
          </a>
        </div>
      </section>

      {/* Contact Form */}
      <div id="contact-form">
        <ContactForm />
      </div>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 text-white">
        <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/codecrest-logo.png"
              alt="Codecrest Software Solutions"
              width={180}
              height={65}
              className="h-12 w-auto rounded bg-white object-contain p-1"
            />
            <p className="mt-6 leading-7 text-slate-400">
              Codecrest Software Solutions, established in 2024, provides
              digital solutions and software services to help businesses grow.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold">Explore</h3>
            <ul className="mt-6 space-y-3 text-slate-400">
              <li><a className="transition hover:text-white" href="#services">Software Development</a></li>
              <li><a className="transition hover:text-white" href="#services">Web Development</a></li>
              <li><a className="transition hover:text-white" href="#services">Digital Marketing</a></li>
              <li><a className="transition hover:text-white" href="#services">Android Development</a></li>
              <li><a className="transition hover:text-white" href="#services">API Integration</a></li>
              <li><a className="transition hover:text-white" href="#services">Software Demos</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Contact</h3>
            <div className="mt-6 space-y-4 text-slate-400">
              <p>972/9,<br />Indira Nagar, Lucknow,<br />226016</p>
              <p>
                <a className="hover:text-white" href="https://wa.me/918102483533">
                  +91 8102483533
                </a>
              </p>
              <p>
                <a className="hover:text-white" href="https://wa.me/917007498505">
                  +91 7007498505
                </a>
              </p>
              <p>
                <a className="break-all hover:text-white" href="mailto:developercodecrest@gmail.com">
                  developercodecrest@gmail.com
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold">Newsletter</h3>
            <p className="mt-6 leading-7 text-slate-400">
              Subscribe to our newsletter to get our latest updates and news.
            </p>
            <form className="mt-5 flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email Address"
                aria-label="Email Address"
                className="min-w-0 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-indigo-400"
              />
              <button
                type="button"
                className="rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white transition hover:bg-indigo-500"
              >
                Subscribe
              </button>
            </form>
            <h4 className="mt-7 font-bold">Open Hours</h4>
            <p className="mt-2 text-sm text-slate-400">
              Mon - Sat: 10:00 am to 6:00 pm
            </p>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container flex flex-col justify-between gap-4 py-6 text-sm text-slate-400 sm:flex-row sm:items-center">
            <p>© Codecrest Software Solutions | All Rights Reserved</p>
            <div className="flex gap-5">
              <a className="hover:text-white" href="/terms-and-conditions">Terms & Condition</a>
              <a className="hover:text-white" href="/privacy-policy">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
