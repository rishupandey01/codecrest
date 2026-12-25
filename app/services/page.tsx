
import Link from "next/link";

export const metadata = {
  title: "Our Digital Services | Codecrest Software Solutions",
  description:
    "Explore Codecrest digital services including software development, website development, Android apps, UI/UX design, database management and digital marketing.",
};

const services = [
  {
    no: "01",
    label: "Custom Solutions",
    title: "Software Development",
    description:
      "Custom software solutions designed to simplify business operations and support your growth.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "02",
    label: "Web Solutions",
    title: "Website Development",
    description:
      "Modern, responsive and user-friendly websites that create a strong online presence.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "03",
    label: "Mobile Solutions",
    title: "Android App Development",
    description:
      "Feature-rich Android applications built around your business requirements.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e9e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "04",
    label: "Creative Design",
    title: "UI/UX Design",
    description:
      "Beautiful interfaces and thoughtful user experiences that make digital products easier to use.",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "05",
    label: "Data Solutions",
    title: "Database Management",
    description:
      "Organized and reliable database solutions to manage your business information.",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    no: "06",
    label: "Brand Growth",
    title: "Digital Marketing",
    description:
      "Strategic digital marketing services to improve your online reach and brand visibility.",
    image:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1000&q=85",
  },
];

const process = [
  {
    no: "01",
    title: "Understand",
    description:
      "We understand your goals, requirements and business challenges.",
  },
  {
    no: "02",
    title: "Plan",
    description:
      "We create a clear strategy and select the right approach.",
  },
  {
    no: "03",
    title: "Develop",
    description:
      "Our focus is on quality design and reliable development.",
  },
  {
    no: "04",
    title: "Deliver",
    description:
      "We deliver your solution and help you move forward.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-white text-[#242424]">
      {/* HERO */}
      <section className="relative bg-[#171717] px-5 py-20 text-white sm:py-28 lg:py-32">
        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange-500/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
              <span className="h-[2px] w-10 bg-orange-500" />
              What We Do
            </p>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] sm:text-6xl lg:text-7xl">
              Our Digital
              <span className="block text-orange-500">Services</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
              Creative ideas, smart technology and meaningful digital
              solutions to help your business move forward.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Discuss Your Project ↗
              </Link>

              <Link
                href="#all-services"
                className="rounded-full border border-white/40 px-7 py-4 text-sm font-bold text-white transition hover:border-orange-500 hover:text-orange-400"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[28px]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=90"
                alt="Team collaborating on digital solutions"
                className="h-[340px] w-full object-cover sm:h-[440px]"
              />
            </div>

            <div className="absolute -bottom-6 left-5 rounded-2xl bg-orange-500 px-7 py-5 text-white shadow-xl sm:left-[-20px]">
              <p className="text-4xl font-black">06+</p>
              <p className="mt-1 text-sm font-semibold">Digital Services</p>
            </div>

            <div className="absolute -right-3 top-8 rounded-2xl bg-white px-5 py-4 text-[#242424] shadow-xl sm:-right-5">
              <p className="text-sm font-bold">Smart Ideas</p>
              <p className="mt-1 text-xs text-gray-500">
                Powerful Solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="px-5 py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=90"
              alt="Modern creative workspace"
              className="h-[350px] w-full rounded-[28px] object-cover sm:h-[480px]"
            />

            <div className="absolute -bottom-5 right-5 rounded-2xl bg-[#171717] px-6 py-5 text-white sm:right-[-20px]">
              <p className="text-sm font-semibold text-orange-400">
                Our Expertise
              </p>
              <p className="mt-1 text-xl font-bold">Creative Technology</p>
            </div>
          </div>

          <div>
            <p className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              <span className="h-[2px] w-9 bg-orange-500" />
              Our Expertise
            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Digital Solutions
              <span className="text-orange-500"> That Create Impact.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              At Codecrest Software Solutions, we combine technology,
              creativity and thoughtful planning to deliver digital services
              that support your business goals.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              From developing websites and mobile applications to designing
              user experiences and supporting your online presence, our
              services cover important parts of your digital journey.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#171717] px-7 py-4 text-sm font-bold text-white transition hover:bg-orange-500"
            >
              Know More About Us <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="all-services" className="bg-[#f8f7f5] px-5 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              What We Offer
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Our Best Digital <span className="text-orange-500">Services</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Discover our range of technology and creative services designed
              to turn your ideas into practical digital experiences.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.no}
                className="group overflow-hidden rounded-[22px] border border-gray-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-60 w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute right-4 top-4 rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-white">
                    {service.no}
                  </span>
                </div>

                <div className="p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-orange-500">
                    {service.label}
                  </p>

                  <h3 className="mt-3 text-2xl font-extrabold">
                    {service.title}
                  </h3>

                  <p className="mt-4 min-h-[76px] leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#242424] transition group-hover:text-orange-500"
                  >
                    Get Started <span>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING PROCESS */}
      <section className="px-5 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              How We Work
            </p>

            <h2 className="text-4xl font-black sm:text-5xl">
              Our Working <span className="text-orange-500">Process</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              A clear and collaborative approach helps us turn your
              requirements into meaningful digital solutions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div
                key={item.no}
                className="rounded-[22px] border border-gray-200 bg-white p-8 transition hover:border-orange-400 hover:shadow-xl"
              >
                <p className="text-5xl font-black text-orange-500/25">
                  {item.no}
                </p>

                <div className="my-6 h-[3px] w-12 bg-orange-500" />

                <h3 className="text-2xl font-extrabold">{item.title}</h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#171717] px-7 py-16 text-center text-white sm:px-14 sm:py-20">
          <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-orange-500/20 blur-[80px]" />
          <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-orange-500/20 blur-[80px]" />

          <div className="relative">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Have a Project in Mind?
            </p>

            <h2 className="mx-auto max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
              Let&apos;s Create Something
              <span className="text-orange-500"> Amazing Together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-300">
              Tell us about your idea. Let&apos;s explore how the right digital
              solution can support your next step.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex rounded-full bg-orange-500 px-8 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Start Your Project ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
