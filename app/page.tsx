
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
      "Codecrest Software Solutions specializes in custom software development, Build powerful and scalable software solutions according to your business requirements.",
    icon: "⌘",
  },
  {
    number: "02",
    title: "Android App Development",
    description:
      "Codecrest Software Solutions specializes in Android app development, Developed powerful Android and OS applications with modern features and smooth performance.",
    icon: "▣",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Choose Codecrest Software solutions for top-notch web development services. We create modern, responsive and user-friendly websites to grow your business online.",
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

      {/* Hero */}
      <section id="home" className="relative isolate bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,91,255,0.35),_transparent_55%)]" />
        <div className="container grid min-h-[590px] items-center gap-12 py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-6 inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm font-semibold text-indigo-200">
              Welcome To Codecrest Software Solutions
            </p>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Top Software Company in Lucknow for{" "}
              <span className="text-indigo-400">Web, App & Digital Solutions</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Codecrest Software Solutions is a leader in software development
              out of Lucknow which we present to you as a player in web
              development, mobile app development, digital marketing, eCommerce
              solutions, API integration, and custom software for startups,
              businesses and enterprises. We help brands grow their digital
              presence with scalable, secure and results oriented technology
              solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact-form"
                className="rounded-full bg-indigo-600 px-7 py-4 font-bold text-white transition hover:bg-indigo-500"
              >
                Get Started <span aria-hidden="true">↗</span>
              </a>
              <a
                href="#about"
                className="rounded-full border border-white/25 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Discover More
              </a>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-white/15 pt-7">
              <span className="text-4xl font-extrabold text-indigo-400">2+</span>
              <span className="text-sm leading-6 text-slate-300">
                Years of Experience
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[40px] bg-indigo-500/20 blur-3xl" />
            <div className="relative rounded-[32px] border border-white/15 bg-white/[0.07] p-5 shadow-2xl backdrop-blur sm:p-8">
              <div className="rounded-2xl bg-white p-6 text-slate-900 sm:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs font-semibold text-slate-400">CODECREST</span>
                </div>

                <div className="mb-6 rounded-2xl bg-indigo-50 p-6">
                  <p className="text-sm font-semibold text-indigo-600">Codecrest Software Solutions</p>
                  <h2 className="mt-3 text-2xl font-extrabold leading-tight">
                    Innovative digital solutions for your business.
                  </h2>
                  <div className="mt-5 h-2 w-3/4 rounded-full bg-indigo-200" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-slate-200" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <span className="text-2xl text-indigo-600">⌘</span>
                    <p className="mt-2 text-sm font-bold">Software</p>
                    <p className="text-xs text-slate-500">Development</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4">
                    <span className="text-2xl text-indigo-600">▣</span>
                    <p className="mt-2 text-sm font-bold">Web & Apps</p>
                    <p className="text-xs text-slate-500">Digital Solutions</p>
                  </div>
                  <div className="col-span-2 rounded-xl bg-slate-950 p-5 text-white">
                    <p className="text-xs text-indigo-300">OUR APPROACH</p>
                    <p className="mt-2 text-lg font-bold">Build. Improve. Grow.</p>
                    <div className="mt-4 h-1.5 rounded-full bg-white/15">
                      <div className="h-1.5 w-3/4 rounded-full bg-indigo-400" />
                    </div>
                  </div>
                </div>
              </div>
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
              When in the field of software development in Lucknnow codecrest
              Software Solutions stands out as the best. We have a team of very
              skilled professionals with many years of experience what makes us
              unique is our focus on custom made solutions that we tailor to
              your individual requirements. We put quality first and our
              deliverables go through extensive.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6">
                <span className="text-2xl text-indigo-600">◎</span>
                <h3 className="mt-3 text-xl font-bold">Mission</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Deliver scalable digital products and software solutions
                </p>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-purple-50/70 p-6">
                <span className="text-2xl text-purple-600">✧</span>
                <h3 className="mt-3 text-xl font-bold">Vision</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Harness the power of digital for connecting clients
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
              We Codecrest Software Solutions, Established in 2024, we have
              been providing quality training solutions and digital marketing
              services for over 2 years.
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
              Subscribe our newsletter to get our latest update & news.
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
