
"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setStatus("");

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

      setStatus("Message sent successfully!");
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
  }

  return (
    <section className="bg-slate-50 px-5 py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-indigo-600">
            Get In Touch
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Contact Us
          </h2>
          <p className="mt-4 text-slate-600">
            Have a project or question? Send us a message.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:grid-cols-2 sm:p-10"
        >
          <input name="name" type="text" placeholder="Your Name" aria-label="Your Name" required className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-indigo-500" />

          <input name="email" type="email" placeholder="Email Address" aria-label="Email Address" required className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-indigo-500" />

          <input name="phone" type="tel" placeholder="Phone Number" aria-label="Phone Number" className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-indigo-500" />

          <input name="subject" type="text" placeholder="Subject" aria-label="Subject" required className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-indigo-500" />

          <textarea name="message" placeholder="Your Message" aria-label="Your Message" required rows={5} className="rounded-xl border border-slate-200 px-4 py-4 outline-none focus:border-indigo-500 sm:col-span-2" />

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-indigo-600 px-6 py-4 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
          >
            {loading ? "Sending..." : "Send Message ↗"}
          </button>

          {status && (
            <p role="status" className="text-center text-sm sm:col-span-2">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
