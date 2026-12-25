
import Link from "next/link";

const projects = [
  { no: "01", name: "Business Website", type: "Web Development", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85" },
  { no: "02", name: "E-Commerce Website", type: "E-Commerce", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=85" },
  {
  no: "03",
  name: "Mobile Application",
  type: "App Development",
  image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1400&q=85"
},
  { no: "04", name: "Creative Dashboard", type: "UI / UX Design", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85" },
  { no: "05", name: "Digital Platform", type: "Software Development", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85" },
  { no: "06", name: "Creative Workspace", type: "Web Design", image: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1400&q=85" },
  { no: "07", name: "Business Solutions", type: "Digital Solutions", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=85" },
  { no: "08", name: "Modern Technology", type: "Development", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85" },
  { no: "09", name: "Marketing Website", type: "Digital Marketing", image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=1400&q=85" },
  { no: "10", name: "Online Store", type: "E-Commerce", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85" },
  { no: "11", name: "Agency Website", type: "Web Development", image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=85" },
  { no: "12", name: "App Interface", type: "UI / UX Design", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=85" },
  { no: "13", name: "Analytics Platform", type: "Dashboard Design", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85" },
  { no: "14", name: "Technology Website", type: "Web Design", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85" },
  { no: "15", name: "Creative Branding", type: "Brand Design", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1400&q=85" },
  { no: "16", name: "Corporate Platform", type: "Software Development", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" },
  { no: "17", name: "Modern Shopping", type: "E-Commerce", image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1400&q=85" },
  { no: "18", name: "Mobile Experience", type: "App Development", image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1400&q=85" },
  { no: "19", name: "Creative Agency", type: "Web Development", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85" },
  { no: "20", name: "Digital Experience", type: "Digital Solutions", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85" },
];

const faqs = [
  {
    question: "What types of projects does Codecrest develop?",
    answer: "We work on business websites, e-commerce platforms, mobile applications, UI/UX designs and custom software solutions.",
  },
  {
    question: "Can I get a website designed for my business?",
    answer: "Yes. We create customized websites according to your business needs and goals.",
  },
  {
    question: "Are your projects mobile responsive?",
    answer: "Yes. We design responsive digital experiences for mobile, tablet and desktop devices.",
  },
  {
    question: "How can I start a project with Codecrest?",
    answer: "Visit our Contact Us page and share your project requirements with our team.",
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* Banner */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-center sm:py-24">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-slate-950/70" />

        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
            Codecrest Software Solutions
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl">
            Our Portfolio
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-200 sm:text-base">
            Discover our creative work, digital experiences and innovative
            technology solutions.
          </p>

          <p className="mt-5 text-sm text-slate-300">
            <Link href="/" className="transition hover:text-orange-400">
              Home
            </Link>

            <span className="mx-3 text-orange-400">/</span>

            <span className="text-orange-400">Portfolio</span>
          </p>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
              Our Creative Work
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explore Our Project Portfolio
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              A selection of digital projects built with creativity,
              technology and attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.no} className="group min-w-0">

                <div className="relative overflow-hidden rounded-xl bg-slate-100">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-orange-300">
                        {project.type}
                      </p>

                      <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                        {project.name}
                      </h3>
                    </div>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">
                      ↗
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="text-xs font-semibold text-slate-700">
                    {project.name}
                  </span>

                  <span className="text-xs font-bold text-orange-500">
                    {project.no}
                  </span>
                </div>

              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-3xl">

          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Have Questions?
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-4 open:border-orange-300 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-slate-800">
                  {faq.question}

                  <span className="text-lg text-orange-500 transition group-open:rotate-180">
                    ↓
                  </span>
                </summary>

                <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-6 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-2xl bg-orange-500 px-6 py-10 text-center sm:px-10">

          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-orange-50">
            Let&apos;s work together to turn your ideas into a digital
            experience.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex rounded-lg bg-white px-6 py-3 text-sm font-bold text-orange-600 transition hover:bg-orange-50"
          >
            Discuss Your Project ↗
          </Link>

        </div>
      </section>

    </main>
  );
}