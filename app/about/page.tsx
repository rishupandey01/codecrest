
import Link from "next/link";

export const metadata = {
  title: "About Us | Codecrest Software Solutions",
  description:
    "Learn about Codecrest Software Solutions, our team, vision and digital services.",
};



const services = [
  {
    title: "Website Development",
    desc: "Build powerful websites.",
    icon: "🌐",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    link: "/services",
  },
  {
    title: "eCommerce Development",
    desc: "Grow your online store.",
    icon: "🛒",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85",
    link: "/services",
  },
  {
    title: "Mobile App Development",
    desc: "Turn ideas into apps.",
    icon: "📱",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=900&q=85",
    link: "/services",
  },
  {
    title: "Digital Marketing",
    desc: "Reach more customers.",
    icon: "📈",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
    link: "/services",
  },
];

const values = [
  {
    icon: "💡",
    title: "Innovation",
    desc: "We embrace modern technologies and creative ideas to build meaningful digital solutions.",
  },
  {
    icon: "⭐",
    title: "Quality",
    desc: "We focus on reliable development and excellent user experiences.",
  },
  {
    icon: "🤝",
    title: "Commitment",
    desc: "We believe in transparent communication and long-term relationships.",
  },
  {
    icon: "🚀",
    title: "Growth",
    desc: "We help businesses grow through technology and creativity.",
  },
];

const strengths = [
  {
    icon: "🌐",
    title: "Modern Technology",
    desc: "Modern tools and technologies for powerful digital experiences.",
  },
  {
    icon: "🎨",
    title: "Creative Approach",
    desc: "Creative designs combined with smart technology.",
  },
  {
    icon: "📱",
    title: "Responsive Solutions",
    desc: "Solutions designed for mobile, tablet and desktop.",
  },
  {
    icon: "🤝",
    title: "Client Partnership",
    desc: "We understand your requirements and business goals.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* HERO BANNER */}
      <section className="relative isolate min-h-[520px] overflow-hidden bg-slate-950">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

        <div className="mx-auto flex min-h-[520px] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="max-w-2xl rounded-[2rem] bg-orange-500 px-7 py-10 text-white shadow-2xl sm:px-10 sm:py-12 md:rounded-r-[5rem]">
            <span className="inline-flex rounded-full border border-white/70 px-4 py-2 text-xs font-bold uppercase tracking-widest">
              About Us
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              We Are Codecrest
              <span className="mt-2 block text-slate-950">
                Software Solutions
              </span>
            </h1>

            <p className="mt-5 text-lg leading-8 text-white sm:text-xl">
              Building Digital Experiences That Matter.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-extrabold text-slate-950 transition hover:-translate-y-1 hover:bg-slate-950 hover:text-white"
            >
              Let&apos;s Work Together <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT CODECREST */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

          <div className="relative">
            <div className="absolute -left-4 top-10 h-32 w-16 rounded-l-2xl bg-orange-500 sm:-left-6 sm:w-24" />

            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-xl">
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-700 hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90')",
                }}
              />
            </div>

            <div className="absolute -bottom-5 right-4 rounded-2xl bg-orange-500 px-6 py-4 text-white shadow-xl sm:right-8">
              <p className="text-3xl font-black">2024</p>
              <p className="text-sm font-semibold">Established</p>
            </div>
          </div>

          <div>
            <span className="inline-flex rounded-full bg-orange-50 px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-orange-600">
              About Codecrest
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              Chemistry That
              <span className="block">
                Binds Us With{" "}
                <span className="text-orange-500">You.</span>
              </span>
            </h2>

            <p className="mt-7 leading-8 text-slate-600">
              Codecrest Software Solutions is a technology-focused company
              dedicated to helping businesses establish and grow their digital
              presence.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              We provide website development, mobile application development,
              custom software solutions and digital services designed around
              business needs.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Our approach combines creativity, technical knowledge and a
              commitment to delivering reliable solutions that create real
              value.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-slate-950"
            >
              Know More About Us <span>→</span>
            </Link>
          </div>
        </div>
      </section>


      {/* OUR BEST SERVICES */}
      <section className="relative overflow-hidden bg-slate-50 px-5 py-20 md:py-28">
        <div className="pointer-events-none absolute -left-10 top-20 h-32 w-32 rounded-full border-[20px] border-orange-100/70" />
        <div className="pointer-events-none absolute -right-16 bottom-10 h-56 w-56 rounded-full border-[30px] border-orange-100/60" />

        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden h-0.5 w-16 bg-orange-500 sm:block md:w-24" />
              <p className="text-xl font-black sm:text-2xl">
                Our Best Services
              </p>
              <span className="hidden h-0.5 w-16 bg-orange-500 sm:block md:w-24" />
            </div>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl md:text-5xl">
              Explore Our{" "}
              <span className="text-orange-500">Digital Services</span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
              From websites to marketing, we offer a complete range of digital
              services to grow your business.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${service.image}')`,
                    }}
                  />
                  <div className="absolute inset-0 bg-slate-950/10 transition group-hover:bg-slate-950/20" />
                </div>

                <div className="relative px-5 pb-6 text-center">
                  <div className="-mt-7 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-orange-500 text-2xl text-white shadow-lg">
                    {service.icon}
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {service.desc}
                  </p>

                  <Link
                    href={service.link}
                    className="mt-5 inline-flex items-center gap-2 font-bold text-orange-600 transition hover:gap-4"
                  >
                    Learn More <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-extrabold uppercase tracking-widest text-orange-600">
            Our Story
          </p>

          <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            A Journey Driven By
            <span className="mt-2 block text-orange-500">
              Technology & Vision
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl leading-8 text-slate-600">
            Every great digital solution begins with an idea. Codecrest was
            built with the vision of helping businesses transform those ideas
            into practical and powerful technology solutions.
          </p>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
            With a focus on continuous learning, innovation and customer
            satisfaction, we continue working towards creating digital
            experiences that make a difference.
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="px-5 pb-20 md:pb-24">
        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-xl md:p-12">
            <div className="text-5xl">🎯</div>

            <p className="mt-7 text-sm font-extrabold uppercase tracking-widest text-orange-400">
              Our Mission
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight">
              Making Technology Work For Everyone.
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Our mission is to provide creative, reliable and accessible
              digital solutions that help businesses improve their operations,
              strengthen their online presence and achieve their goals.
            </p>
          </div>

          <div className="rounded-3xl bg-orange-500 p-8 text-white shadow-xl md:p-12">
            <div className="text-5xl">🔭</div>

            <p className="mt-7 text-sm font-extrabold uppercase tracking-widest text-orange-100">
              Our Vision
            </p>

            <h2 className="mt-4 text-3xl font-black leading-tight">
              Creating A Smarter Digital Future.
            </h2>

            <p className="mt-6 leading-8 text-orange-50">
              Our vision is to become a trusted technology partner known for
              innovation, quality and meaningful digital solutions that
              empower businesses to grow.
            </p>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-slate-50 px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-extrabold uppercase tracking-widest text-orange-600">
              What We Believe In
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl md:text-5xl">
              Our Core Values
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
              The principles that guide our work, decisions and relationships.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-orange-400 hover:shadow-xl"
              >
                <div className="text-4xl">{item.icon}</div>

                <h3 className="mt-6 text-xl font-black transition group-hover:text-orange-600">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {item.desc}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-orange-500 transition-all group-hover:w-16" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CODECREST */}
      <section className="px-5 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-extrabold uppercase tracking-widest text-orange-600">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-black sm:text-4xl md:text-5xl">
              Why Businesses Choose Codecrest
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
              We focus on understanding your requirements and delivering
              digital solutions that support your growth.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-2 hover:border-orange-400 hover:shadow-xl"
              >
                <div className="text-4xl">{item.icon}</div>

                <h3 className="mt-5 text-lg font-extrabold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA - READY TO GROW ONLINE */}
      <section className="relative isolate overflow-hidden bg-slate-950 px-5 py-24 text-white">
        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-28 -left-28 -z-10 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="mx-auto max-w-5xl text-center">
          <p className="inline-flex rounded-full border border-orange-400/40 bg-orange-500/10 px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-orange-400">
            Let&apos;s Grow Together
          </p>

          <h2 className="mt-7 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            Ready to Grow
            <span className="mt-2 block text-orange-400">
              Online?
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Let&apos;s make your digital dream a reality. Connect with Codecrest
            today for a free consultation and a strategy tailored to your goals.
          </p>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-orange-500 px-9 py-4 font-extrabold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:bg-orange-600"
            >
              Get Started <span>↗</span>
            </Link>
          </div>
        </div>
      </section>


      {/* ORANGE BOTTOM ACCENT */}
      <div className="h-3 bg-orange-500" />
    </main>
  );
}
