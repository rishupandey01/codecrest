"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setStatus("");
    setSuccess(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          subject: data.get("subject"),
          message: data.get("message"),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Message could not be sent.");
      }

      setSuccess(true);
      setStatus("Your message has been sent successfully!");
      form.reset();
    } catch (error) {
      setSuccess(false);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 hover:border-indigo-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100";

  return (
    <section className="relative isolate overflow-hidden bg-[#f5f7ff] px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-72 w-72 rounded-full bg-indigo-300/25 blur-[90px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-purple-300/25 blur-[90px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-11">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            Get In Touch
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[42px]">
  Let&apos;s Start a Conversation. 
</h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            Have a project, an idea or a question? Tell us what you need.
            Our team is ready to help you move forward.
          </p>
        </div>

        {/* Main Contact Card */}
        <div className="grid overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_20px_65px_rgba(30,41,90,0.10)] lg:grid-cols-5">

          {/* Left Contact Information */}
          <div className="relative overflow-hidden bg-[#101832] p-6 text-white sm:p-8 lg:col-span-2 lg:p-9">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-600/25 blur-[75px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-purple-600/20 blur-[75px]" />

            <div className="relative">
              <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-300">
                Contact Information
              </span>

              <h3 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">
                Let&apos;s Talk About Your Project.
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-300">
                Connect with Codecrest Software Solutions.
                We would love to hear about your ideas.
              </p>

              {/* Phone */}
              <div className="mt-8 space-y-7">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-lg text-indigo-300">
                    ☎
                  </span>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Call Us
                    </p>

                    <a
                      href="tel:+918102483533"
                      className="mt-1.5 block text-sm font-semibold transition hover:text-indigo-300"
                    >
                      +91 8102483533
                    </a>

                    <a
                      href="tel:+917007498505"
                      className="mt-1 block text-sm font-semibold transition hover:text-indigo-300"
                    >
                      +91 7007498505
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-lg text-indigo-300">
                    ✉
                  </span>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Email Us
                    </p>

                    <a
                      href="mailto:developercodecrest@gmail.com"
                      className="mt-1.5 block break-all text-sm font-semibold transition hover:text-indigo-300"
                    >
                      developercodecrest@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-lg text-indigo-300">
                    ⌖
                  </span>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Our Office
                    </p>

                    <p className="mt-1.5 text-sm leading-6 text-slate-200">
                      972/9, Indira Nagar,
                      <br />
                      Lucknow, 226016
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918102483533"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-4 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-indigo-500/30"
              >
                Chat With Us on WhatsApp
                <span>↗</span>
              </a>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-xs leading-6 text-slate-400">
                  Codecrest Software Solutions
                  <br />
                  Technology for a smarter future.
                </p>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="p-5 sm:p-8 lg:col-span-3 lg:p-10">
            <div className="mb-7">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-indigo-600">
                Send Us a Message
              </span>

              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-950">
                Tell Us About Your Project
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Fill in the details below and our team will get in touch.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid gap-x-5 gap-y-5 sm:grid-cols-2"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Your Name *
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  className={inputStyle}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className={inputStyle}
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  className={inputStyle}
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Subject *
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What is this about?"
                  required
                  className={inputStyle}
                />
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your project..."
                  required
                  rows={4}
                  className={`${inputStyle} min-h-28 resize-y`}
                />
              </div>

              {/* Submit */}
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-indigo-200/60 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-300/50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending Your Message..." : "Send Message"}

                  {!loading && (
                    <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  )}
                </button>
              </div>

              {/* Status */}
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl p-3 text-center text-sm font-semibold sm:col-span-2 ${
                    success
                      ? "border border-green-200 bg-green-50 text-green-700"
                      : "border border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {status}
                </p>
              )}
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-5 text-center">
              <span className="text-indigo-500">✓</span>
              <p className="text-xs leading-5 text-slate-400">
                Your information will only be used to respond to your enquiry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
