
"use client";

import { useState } from "react";

export default function HireEnquiryForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const country = String(formData.get("country") || "");
    const phone = String(formData.get("phone") || "");
    const description = String(formData.get("description") || "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          subject: "Hire / Staff Augmentation Enquiry",
          message: `Country: ${country}
Phone: ${phone || "Not provided"}

Project Description:
${description}`,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit enquiry.");
      }

      setStatus("Thank you! Your enquiry has been submitted successfully.");
      form.reset();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="hire-enquiry"
      className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-indigo-950 to-purple-950 px-4 py-6 md:py-8"
    >
      <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 lg:grid-cols-2">

        {/* LEFT HERO CONTENT */}
        <div className="text-white">
          <p className="mb-3 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-300">
            Codecrest Software Solutions
          </p>

          <h1 className="text-3xl font-black leading-tight md:text-5xl">
            Hire Skilled
            <span className="block text-cyan-400">
              Developers
            </span>
            For Your Business
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-200 md:text-base">
            Build your dream team with skilled developers.
            Get reliable development support, flexible engagement
            models and quality technology solutions for your business.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Skilled Developers",
              "Flexible Hiring",
              "Reliable Support",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
              >
                ✓ {item}
              </span>
            ))}
          </div>

          <a
            href="#hire-enquiry-form"
            className="mt-5 inline-flex rounded-lg border-2 border-cyan-400 px-5 py-2.5 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-blue-950"
          >
            Book A Call ↗
          </a>
        </div>

        {/* RIGHT ENQUIRY FORM */}
        <div
          id="hire-enquiry-form"
          className="rounded-2xl border border-white/30 bg-white p-4 shadow-xl"
        >
          <div className="text-center">
            <h2 className="text-xl font-extrabold text-slate-900">
              Start with Our Company
            </h2>

            <p className="mt-1 text-sm font-bold text-blue-600">
              Contact Us
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-3 space-y-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Full Name*
              </label>
              <input
                name="name"
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Email Address*
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="Enter your email address"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Country*
                </label>
                <input
                  name="country"
                  type="text"
                  required
                  placeholder="e.g. India"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Phone (Optional)
                </label>
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Description of Project*
              </label>
              <textarea
                name="description"
                required
                rows={2}
                placeholder="Describe your project and requirements..."
                className="w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-700 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Enquire Now ↗"}
              </button>

              <a
                href="/contact"
                className="flex w-full items-center justify-center rounded-lg border-2 border-blue-700 px-3 py-2.5 text-center text-sm font-bold text-blue-700 transition hover:bg-blue-700 hover:text-white"
              >
                Book A Call ↗
              </a>
            </div>

            {status && (
              <p
                role="status"
                className="text-center text-xs font-semibold text-slate-700"
              >
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
