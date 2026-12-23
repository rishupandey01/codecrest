
"use client";

import Link from "next/link";
import { useState } from "react";

export default function HirePage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center">
            <img
              src="/codecrest-logo-new.png"
              alt="Codecrest Software Solutions"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-semibold">
            <Link href="/" className="hover:text-purple-700">Home</Link>
            <Link href="/about" className="hover:text-purple-700">About Us</Link>
            <Link href="/services" className="hover:text-purple-700">Services</Link>
            <Link href="/portfolio" className="hover:text-purple-700">Portfolio</Link>
            <Link href="/hire" className="text-purple-700">Hire</Link>
            <Link href="/contact" className="hover:text-purple-700">Contact Us</Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-900 px-6 py-24 text-center text-white">
        <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-purple-300">
          Codecrest Software Solutions
        </p>

        <h1 className="text-4xl font-extrabold md:text-6xl">
          Hire Us for Your Next Project
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-purple-100">
          {"Let's build something amazing together. Tell us about your idea and our team will help bring it to life."}
        </p>

        <a
          href="#hire-form"
          className="mt-9 inline-block rounded-full bg-white px-8 py-4 font-bold text-purple-800 transition hover:bg-purple-100"
        >
          Hire Our Team →
        </a>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-purple-700">
            What We Do
          </p>

          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            Services You Can Hire Us For
          </h2>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {[
            {
              icon: "🌐",
              title: "Website Development",
              desc: "Modern, responsive and professional websites for your business.",
            },
            {
              icon: "🎨",
              title: "UI/UX Designing",
              desc: "Beautiful and user-friendly designs for web and mobile applications.",
            },
            {
              icon: "📱",
              title: "App Development",
              desc: "Smart application solutions designed around your business needs.",
            },
          ].map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-purple-100 bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-4xl">{service.icon}</div>
              <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Hire Us */}
      <section className="bg-purple-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-bold uppercase tracking-widest text-purple-700">
              Why Choose Us
            </p>

            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Why Hire Codecrest?
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["⚡", "Modern Solutions", "We focus on modern design and reliable development."],
              ["🤝", "Client Focused", "Your goals and requirements guide our work."],
              ["📈", "Business Growth", "We build digital experiences to support your growth."],
            ].map(([icon, title, desc]) => (
              <div key={title} className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hire Form */}
      <section id="hire-form" className="mx-auto max-w-3xl px-6 py-20">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-purple-700">
            {"Let's Work Together"}
          </p>

          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
            Tell Us About Your Project
          </h2>

          <p className="mt-4 text-slate-600">
            Share your requirements and we will get in touch with you.
          </p>
        </div>

        <form
          className="mt-10 space-y-5 rounded-3xl border border-purple-100 bg-white p-7 shadow-xl"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div>
            <label className="mb-2 block font-semibold">Your Name</label>
            <input
              required
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-600"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Email Address</label>
            <input
              required
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-600"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Phone Number</label>
            <input
              required
              type="tel"
              placeholder="Enter your phone number"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-600"
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Service Required</label>
            <select
              required
              defaultValue=""
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-600"
            >
              <option value="" disabled>Select a service</option>
              <option>Website Development</option>
              <option>UI/UX Designing</option>
              <option>App Development</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold">Project Details</label>
            <textarea
              required
              rows={5}
              placeholder="Tell us about your project..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-purple-600"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-purple-700 px-8 py-4 font-bold text-white transition hover:bg-purple-800"
          >
            Submit Hire Request →
          </button>

          {submitted && (
            <p className="text-center font-semibold text-green-700">
              Form submitted on this page. Connect a form service to receive requests.
            </p>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-8 text-center text-slate-300">
        <p>
          © 2026 Codecrest Software Solutions. All rights reserved.
        </p>

        <Link
          href="/"
          className="mt-3 inline-block text-purple-300 hover:text-white"
        >
          Back to Home
        </Link>
      </footer>

    </main>
  );
}
