
import ContactForm from "../ContactForm";

export const metadata = {
  title: "Contact Us | Codecrest Software Solutions",
  description: "Contact Codecrest Software Solutions for your digital projects.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Breadcrumb */}
      <section className="border-b border-slate-100 px-5 py-3">
        <div className="mx-auto max-w-6xl text-xs text-slate-600">
          Home <span className="mx-2 text-orange-500">/</span> Contact Us
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-4 py-8 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[2fr_0.9fr]">

          {/* Enquiry Form */}
          <div className="w-full min-w-0 rounded-xl bg-white">
            <ContactForm />
          </div>

          {/* Compact Contact Information */}
          <div className="rounded-lg border border-orange-100 bg-white p-3 shadow-sm">

            <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500">
              Contact Information
            </p>

            <h2 className="mt-2 text-base font-extrabold text-slate-900">
              Let&apos;s Build Something Great Together.
            </h2>

            <p className="mt-1 text-xs leading-5 text-slate-600">
              Connect with Codecrest Software Solutions. We are ready to understand your requirements and help your business grow.
            </p>

            <div className="mt-3 space-y-3">

              {/* Address */}
              <div className="border-b border-slate-100 pb-2">
                <p className="text-[10px] font-bold uppercase text-orange-500">
                  Office Address
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-700">
                  972/9, Indira Nagar,
                  <br />
                  Lucknow, 226016
                </p>
              </div>

              {/* Phone */}
              <div className="border-b border-slate-100 pb-2">
                <p className="text-[10px] font-bold uppercase text-orange-500">
                  Phone
                </p>
                <a href="tel:+918102483533" className="mt-1 block text-xs text-slate-700 hover:text-orange-500">
                  +91 8102483533
                </a>
                <a href="tel:+917007498505" className="mt-1 block text-xs text-slate-700 hover:text-orange-500">
                  +91 7007498505
                </a>
              </div>

              {/* Email */}
              <div>
                <p className="text-[10px] font-bold uppercase text-orange-500">
                  Email
                </p>
                <a
                  href="mailto:developercodecrest@gmail.com"
                  className="mt-1 block break-all text-xs text-slate-700 hover:text-orange-500"
                >
                  developercodecrest@gmail.com
                </a>
              </div>

            </div>

            <a
              href="https://wa.me/918102483533"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex rounded-md bg-orange-500 px-3 py-2 text-[11px] font-bold text-white transition hover:bg-orange-600"
            >
              Chat on WhatsApp ↗
            </a>

          </div>
        </div>
      </section>
    </main>
  );
}
