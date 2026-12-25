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
        headers: { "Content-Type": "application/json" },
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
    "w-full rounded-md border border-orange-200 bg-white px-2.5 py-2 text-xs text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-1 focus:ring-orange-100";

  return (
    <section id="contact" className="w-full bg-white px-2 py-2 sm:px-3">
      <div className="mb-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500">
          Get In Touch
        </p>

        <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
          Let&apos;s Discuss Your Project
        </h2>

        <p className="mt-1 text-xs leading-5 text-slate-600">
          Have an idea or a project in mind? Contact our team and let us
          help turn your vision into a digital solution.
        </p>
      </div>

      <div className="rounded-lg border border-orange-100 bg-white p-3 shadow-sm sm:p-4">
        <h3 className="mb-1 text-base font-bold text-slate-900">
          Tell Us About Your Project
        </h3>

        <p className="mb-3 text-[11px] text-slate-500">
          Fill in the form and our team will get back to you.
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-x-3 gap-y-2.5 sm:grid-cols-2"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1 block text-[11px] font-semibold text-slate-700"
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

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1 block text-[11px] font-semibold text-slate-700"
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

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1 block text-[11px] font-semibold text-slate-700"
            >
              Phone Number
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="Enter phone number"
              autoComplete="tel"
              className={inputStyle}
            />
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1 block text-[11px] font-semibold text-slate-700"
            >
              Subject *
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Project enquiry"
              required
              className={inputStyle}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="contact-message"
              className="mb-1 block text-[11px] font-semibold text-slate-700"
            >
              Your Message *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={2}
              placeholder="Tell us about your project..."
              required
              className={`${inputStyle} resize-y`}
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Submit Your Enquiry"}
              {!loading && <span>↗</span>}
            </button>
          </div>

          {status && (
            <p
              role="status"
              aria-live="polite"
              className={`rounded-md p-2 text-xs font-semibold sm:col-span-2 ${
                success
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
