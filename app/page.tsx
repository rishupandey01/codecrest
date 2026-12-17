
import Image from "next/image";
import ContactForm from "./ContactForm";

const stats = [
  { value: "2+", label: "Years of Experience" },
  { value: "06", label: "Core Services" },
  { value: "100%", label: "Quality Focus" },
  { value: "24/7", label: "Client Support" },
];

const reasons = [
  { number: "01", icon: "✦", title: "Expert Team", description: "Our skilled professionals bring creativity and technical expertise to every project." },
  { number: "02", icon: "◇", title: "Custom Solutions", description: "We build solutions around your unique business goals and requirements." },
  { number: "03", icon: "✓", title: "Quality First", description: "We focus on performance, reliability and quality at every stage." },
  { number: "04", icon: "◎", title: "Client Focus", description: "Your vision and satisfaction remain at the centre of our process." },
  { number: "05", icon: "↗", title: "On-Time Delivery", description: "A clear development process helps us deliver projects efficiently." },
  { number: "06", icon: "∞", title: "Future Ready", description: "We create scalable digital products that can grow with your business." },
];

const services = [
  { number: "01", icon: "⌘", title: "Software Development", description: "Custom software solutions designed to simplify workflows and improve business performance.", tag: "Custom Solutions" },
  { number: "02", icon: "▣", title: "Android App Development", description: "Modern Android applications with smooth experiences, useful features and reliable performance.", tag: "Mobile Apps" },
  { number: "03", icon: "🌐", title: "Web Development", description: "Fast, responsive and user-friendly websites that help your business grow online.", tag: "Web Experiences" },
  { number: "04", icon: "✧", title: "UI/UX Design", description: "Clean and engaging digital interfaces designed around the needs of your users.", tag: "Creative Design" },
  { number: "05", icon: "▤", title: "Database Management", description: "Organized, secure and optimized data solutions for your business applications.", tag: "Data Solutions" },
  { number: "06", icon: "↗", title: "Digital Marketing", description: "Digital strategies to improve your online visibility and connect with more customers.", tag: "Business Growth" },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* HEADER - SLIM & RESPONSIVE */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
        <div
          className="container flex items-center justify-between gap-3"
          style={{ height: "76px", minHeight: "76px" }}
        >
          <a href="#home" className="flex shrink-0 items-center">
            <Image
              src="/codecrest-logo.png"
              alt="Codecrest Software Solutions"
              width={180}
              height={65}
              priority
              style={{ height: "48px", width: "auto" }}
              className="object-contain"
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
            className="shrink-0 rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 sm:text-sm"
          >
            Get Started ↗
          </a>
        </div>

        <nav className="flex h-9 items-center justify-center gap-6 overflow-x-auto border-t border-slate-100 px-3 text-xs font-semibold text-slate-600 md:hidden">
          <a href="#home" className="whitespace-nowrap">Home</a>
          <a href="#about" className="whitespace-nowrap">About</a>
          <a href="#why-us" className="whitespace-nowrap">Why Us</a>
          <a href="#services" className="whitespace-nowrap">Services</a>
          <a href="#contact-form" className="whitespace-nowrap">Contact</a>
        </nav>
      </header>

      {/* HERO BANNER */}
      <section
        id="home"
        className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-slate-950 text-white sm:min-h-[600px] lg:min-h-[650px]"
      >
        <div className="absolute inset-0">
          <Image
            src="/codecrest-banner.png"
            alt="Codecrest technology workspace"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />

        <div className="container relative z-10 py-20">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-indigo-400/40 bg-indigo-500/20 px-4 py-2 text-xs font-semibold text-indigo-200 sm:text-sm">
              Welcome To Codecrest Software Solutions
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Top Software Company in Lucknow for{" "}
              <span className="text-indigo-400">
                Web, App &amp; Digital Solutions
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-200 sm:text-lg sm:leading-8">
              Codecrest Software Solutions delivers modern web development,
              mobile applications, digital marketing, eCommerce solutions,
              API integration and custom software. We help businesses grow
              with scalable, secure and reliable technology solutions.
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
          </div>
        </div>
      </section>

      {/* PREMIUM STATS */}
      <section className="relative z-20 mx-auto -mt-9 max-w-6xl px-4">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.12)] md:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={item.label}
              className={`px-4 py-7 text-center transition hover:bg-indigo-50/70 ${
                index < 3 ? "border-r border-slate-100" : ""
              } ${
                index < 2 ? "border-b border-slate-100 md:border-b-0" : ""
              }`}
            >
              <h3 className="text-3xl font-black tracking-tight text-indigo-600 sm:text-4xl">
                {item.value}
              </h3>
              <p className="mt-2 text-xs font-semibold text-slate-500 sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl" />

        <div className="container relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
              About Codecrest
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
              Turning Ideas Into
              <span className="block text-indigo-600">Digital Experiences.</span>
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Codecrest Software Solutions helps businesses build a strong
              digital presence through innovative technology and creative
              solutions. We focus on understanding your goals and delivering
              reliable, scalable and user-friendly digital products.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
                <span className="text-3xl text-indigo-600">◎</span>
                <h3 className="mt-3 font-bold text-slate-900">Our Mission</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Deliver quality digital products that help businesses grow.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">
                <span className="text-3xl text-indigo-600">✧</span>
                <h3 className="mt-3 font-bold text-slate-900">Our Vision</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Make technology accessible through smart solutions.
                </p>
              </div>
            </div>

            <a
              href="#contact-form"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
            >
              Work With Us <span>↗</span>
            </a>
          </div>

          <div className="relative">
            <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-purple-200/70 blur-3xl" />
            <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full bg-indigo-200/70 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-7 text-white shadow-2xl sm:p-10">
              <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-indigo-600/20 blur-3xl" />

              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
                  Technology &amp; Innovation
                </span>

                <h3 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">
                  Your Ideas. Our Technology. Better Results.
                </h3>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  We combine creativity, technical expertise and a
                  customer-focused approach to build digital solutions.
                </p>

                <div className="mt-9 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                    <p className="text-4xl font-black text-indigo-300">2+</p>
                    <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                      Years of Experience
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                    <p className="text-4xl font-black text-indigo-300">06</p>
                    <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                      Core Services
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-5">
                  <p className="font-bold">Our Commitment</p>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Quality, reliability and customer satisfaction in every project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why-us" className="relative overflow-hidden bg-[#080d20] py-20 text-white sm:py-28">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

        <div className="container relative">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
              Why Choose Codecrest
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
              Your Success Is Our
              <span className="block text-indigo-400">Priority.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
              We believe in building lasting relationships through quality,
              transparency and dependable technology.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason) => (
              <article
                key={reason.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-400/50 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-indigo-950/40"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-2xl text-indigo-300 transition group-hover:bg-indigo-600 group-hover:text-white">
                    {reason.icon}
                  </span>
                  <span className="text-sm font-bold tracking-widest text-slate-600">
                    {reason.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold">{reason.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {reason.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-indigo-500 transition-all duration-300 group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIUM SERVICES */}
      <section id="services" className="relative overflow-hidden bg-white py-20 sm:py-24">
        <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-indigo-100/70 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-purple-100/50 blur-3xl" />

        <div className="container relative">
          <div className="mb-12 grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-700">
                What We Do
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
                Smart Services for
                <span className="block text-indigo-600">Your Digital Growth.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
                From custom software to creative digital experiences, we provide
                technology solutions that help your business move forward.
              </p>
            </div>

            <a
              href="#contact-form"
              className="inline-flex w-fit items-center justify-center gap-3 rounded-full bg-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-1 hover:bg-indigo-700"
            >
              Discuss Your Project <span>↗</span>
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-100/70 sm:p-8"
              >
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-indigo-50 transition duration-500 group-hover:scale-150 group-hover:bg-indigo-100/80" />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl text-indigo-600 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                    {service.icon}
                  </div>

                  <span className="text-sm font-extrabold tracking-widest text-slate-300">
                    {service.number}
                  </span>
                </div>

                <div className="relative mt-7 flex flex-1 flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                    {service.tag}
                  </span>

                  <h3 className="mt-3 text-xl font-extrabold text-slate-950">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <a
                    href="#contact-form"
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-indigo-600 transition group-hover:gap-4"
                  >
                    Explore Service <span>→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PREMIUM CALL TO ACTION */}
      <section className="px-4 pb-20 pt-4 sm:px-5 sm:pb-24">
        <div className="container relative overflow-hidden rounded-[2rem] bg-[#0b1025] px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-24">
          <div className="absolute -left-20 -top-28 h-80 w-80 rounded-full bg-indigo-600/30 blur-3xl" />
          <div className="absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-purple-600/25 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
              Let&apos;s Build Something Great
            </span>

            <h2 className="mt-7 text-3xl font-black leading-tight sm:text-5xl">
              Have an Idea?
              <span className="block text-indigo-400">
                Let&apos;s Make It Happen.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
              Whether you need a website, mobile application or custom software,
              our team is ready to help turn your vision into reality.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-950/40 transition hover:-translate-y-1 hover:bg-indigo-500"
              >
                Start Your Project <span>↗</span>
              </a>

              <a
                href="mailto:developercodecrest@gmail.com"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Email Our Team
              </a>
            </div>

            <p className="mt-8 text-xs text-slate-400">
              Codecrest Software Solutions · Technology for a smarter future
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <div id="contact-form" className="scroll-mt-24">
        <ContactForm />
      </div>

      {/* FOOTER */}
      <footer className="bg-[#080d20] text-white">
        <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-16">
          <div>
            <Image
              src="/codecrest-logo.png"
              alt="Codecrest Software Solutions"
              width={180}
              height={65}
              className="h-11 w-auto rounded bg-white object-contain p-1"
            />

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Codecrest Software Solutions, established in 2024, provides
              digital solutions and software services to help businesses grow.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li><a className="transition hover:text-indigo-300" href="#services">Software Development</a></li>
              <li><a className="transition hover:text-indigo-300" href="#services">Web Development</a></li>
              <li><a className="transition hover:text-indigo-300" href="#services">Digital Marketing</a></li>
              <li><a className="transition hover:text-indigo-300" href="#services">Android Development</a></li>
              <li><a className="transition hover:text-indigo-300" href="#services">API Integration</a></li>
              <li><a className="transition hover:text-indigo-300" href="#services">Software Demos</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">Contact</h3>
            <div className="mt-5 space-y-4 text-sm leading-6 text-slate-400">
              <p>972/9,<br />Indira Nagar, Lucknow,<br />226016</p>
              <p><a className="hover:text-white" href="https://wa.me/918102483533">+91 8102483533</a></p>
              <p><a className="hover:text-white" href="https://wa.me/917007498505">+91 7007498505</a></p>
              <p><a className="break-all hover:text-white" href="mailto:developercodecrest@gmail.com">developercodecrest@gmail.com</a></p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold">Newsletter</h3>
            <p className="mt-5 text-sm leading-7 text-slate-400">
              Subscribe to our newsletter to get our latest updates and news.
            </p>

            <form className="mt-5 flex flex-col gap-3">
              <input
                type="email"
                placeholder="Email Address"
                aria-label="Email Address"
                className="min-w-0 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-indigo-400"
              />
              <button
                type="button"
                className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-indigo-500"
              >
                Subscribe
              </button>
            </form>

            <h4 className="mt-6 font-bold">Open Hours</h4>
            <p className="mt-2 text-sm text-slate-400">
              Mon - Sat: 10:00 am to 6:00 pm
            </p>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container flex flex-col justify-between gap-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:text-sm">
            <p>© Codecrest Software Solutions | All Rights Reserved</p>
            <div className="flex flex-wrap gap-5">
              <a className="hover:text-white" href="/terms-and-conditions">Terms &amp; Conditions</a>
              <a className="hover:text-white" href="/privacy-policy">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
