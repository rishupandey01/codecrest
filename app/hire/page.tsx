
import HireEnquiryForm from "../HireEnquiryForm";
import Link from "next/link";

import {
  FaCode,
  FaMobile,
  FaCloud,
  FaServer,
  FaDatabase,
  FaCogs,
  FaBug,
  FaRocket,
  FaLaptop,
  FaGlobe,
} from "react-icons/fa";

export const metadata = {
  title: "Hire Developers | Codecrest Software Solutions",
  description:
    "Hire skilled developers for web development, mobile apps, software development, and custom IT solutions with Codecrest Software Solutions.",
};

const expertise = [
  { name: "iOS", desc: "Mobile OS for Apple devices. Widely used across the world.", icon: <FaMobile />, color: "#000000" },
  { name: "Next.js", desc: "React-based framework. Used for fast web applications.", icon: <FaCode />, color: "#000000" },
  { name: "Java", desc: "Backend programming language. Runs on all platforms.", icon: <FaCode />, color: "#E76F00" },
  { name: "PHP", desc: "Server-side scripting language. Powers dynamic websites.", icon: <FaCode />, color: "#777BB4" },
  { name: "CI", desc: "CodeIgniter PHP framework for fast and lightweight web apps.", icon: <FaCogs />, color: "#EF4223" },
  { name: "JavaScript", desc: "Scripting language for web. Makes pages interactive.", icon: <FaCode />, color: "#F7DF1E" },
  { name: "Azure", desc: "Microsoft cloud platform for hosting and services.", icon: <FaCloud />, color: "#0078D4" },
  { name: "Node.js", desc: "JavaScript runtime for servers. Handles scalable applications.", icon: <FaServer />, color: "#339933" },
  { name: "Flutter", desc: "Google UI toolkit for mobile, web, and desktop apps.", icon: <FaMobile />, color: "#02569B" },
  { name: "React Native", desc: "Framework for mobile apps using JavaScript and React.", icon: <FaMobile />, color: "#61DAFB" },
  { name: "Python", desc: "Dynamic programming language for web, AI, and automation.", icon: <FaCode />, color: "#3776AB" },
  { name: "Laravel", desc: "PHP framework for modern web applications.", icon: <FaCogs />, color: "#FF2D20" },
  { name: ".NET", desc: "Microsoft framework for web, desktop, and cloud apps.", icon: <FaLaptop />, color: "#512BD4" },
  { name: "Angular", desc: "Google front-end framework for dynamic web applications.", icon: <FaGlobe />, color: "#DD0031" },
  { name: "Android", desc: "Mobile operating system used by billions of people.", icon: <FaMobile />, color: "#3DDC84" },
  { name: "MERN", desc: "Full-stack JavaScript stack: MongoDB, Express, React, and Node.", icon: <FaDatabase />, color: "#47A248" },
  { name: "AWS", desc: "Amazon cloud platform for hosting, storage, and computing.", icon: <FaCloud />, color: "#FF9900" },
  { name: "Docker", desc: "Platform for containerized apps and simplified deployment.", icon: <FaServer />, color: "#2496ED" },
  { name: "GCP", desc: "Google Cloud services for hosting, machine learning, and storage.", icon: <FaCloud />, color: "#4285F4" },
  { name: "Kubernetes", desc: "Automates container deployment, management, and scaling.", icon: <FaCogs />, color: "#326CE5" },
  { name: "API Testing", desc: "Validates API functionality and software integration.", icon: <FaBug />, color: "#FF6C37" },
  { name: "Load Testing", desc: "Measures application performance under heavy workloads.", icon: <FaRocket />, color: "#D22128" },
  { name: "QA Manual", desc: "Manual testing to ensure software quality.", icon: <FaBug />, color: "#43B02A" },
  { name: "QA Automation", desc: "Automated testing for faster and more accurate QA.", icon: <FaCogs />, color: "#43B02A" },
  { name: "Node + React", desc: "Combines React frontend with Node.js backend.", icon: <FaCode />, color: "#61DAFB" },
  { name: "React + Python", desc: "Uses React for UI and Python for backend development.", icon: <FaLaptop />, color: "#3776AB" },
  { name: "MEAN", desc: "Full-stack JavaScript stack: MongoDB, Express, Angular, and Node.", icon: <FaDatabase />, color: "#DD0031" },
  { name: "C#", desc: "Modern object-oriented language by Microsoft.", icon: <FaCode />, color: "#68217A" },
];

const industries = [
  ["🏦", "Banking & Finance", "Secure digital solutions for financial services and banking businesses."],
  ["🚗", "Automotive", "Technology solutions for automotive businesses and mobility services."],
  ["📡", "Telecommunication", "Modern digital systems for communication and connectivity."],
  ["🏭", "Manufacturing", "Software solutions to improve manufacturing workflows and operations."],
  ["🎓", "Education", "Digital platforms for schools, institutes and online learning."],
  ["🏥", "Healthcare", "Digital experiences for healthcare providers and service platforms."],
  ["🚚", "Transportation", "Smart technology solutions for logistics and transportation."],
  ["🚀", "Startups", "Flexible development support to turn startup ideas into products."],
  ["💻", "IT & Technology", "Scalable applications and digital platforms for technology companies."],
];

const engagement = [
  {
    icon: "⚡",
    title: "Short-Term Contract",
    desc: "Get skilled professionals for specific projects, temporary workloads and short-term technical requirements.",
    button: "Discuss Your Project",
  },
  {
    icon: "🤝",
    title: "Long-Term Collaboration",
    desc: "Build a lasting technology partnership with continuous development support and reliable collaboration.",
    button: "Start Collaboration",
  },
  {
    icon: "👨‍💻",
    title: "Dedicated Remote Teams",
    desc: "Extend your development capabilities with a dedicated remote team working towards your business goals.",
    button: "Build Your Team",
  },
];

const reasons = [
  ["💻", "Professional Development", "Modern websites and software built with the right technology."],
  ["📱", "Responsive Design", "Smooth experiences across mobile, tablet and desktop devices."],
  ["⭐", "Quality & Reliability", "Careful development focused on performance and usability."],
  ["🚀", "On-Time Delivery", "A clear process that keeps your project moving forward."],
];

const steps = [
  ["01", "💡", "Share Your Idea", "Tell us about your business, goals and project vision."],
  ["02", "💬", "Discuss Requirements", "We understand your needs and discuss the right solution."],
  ["03", "📋", "Project Planning", "We plan the features, timeline and development approach."],
  ["04", "🚀", "Development & Delivery", "We build, review and deliver your digital solution."],
];

export default function HirePage() {
  return (
    <main className="overflow-hidden bg-white text-[#242424]">

      {/* ENQUIRY FORM */}
      <HireEnquiryForm />

      {/* TECHNICAL EXPERTISE */}
      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Our Technical Expertise
            </p>
            <h2 className="text-4xl font-black sm:text-5xl">
              Expertise You Can <span className="text-orange-500">Hire</span>
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Hire skilled developers with expertise in modern technologies
              to build powerful and reliable digital solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.map((item) => (
              <div
                key={item.name}
                className="group rounded-2xl border border-gray-200 bg-white p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-orange-400 hover:shadow-xl"
              >
                <div className="mb-5 flex justify-center">
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-4xl transition group-hover:scale-110"
                    style={{ color: item.color }}
                  >
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-lg font-extrabold transition group-hover:text-orange-500">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.desc}
                </p>
                <div className="mx-auto mt-5 h-1 w-10 rounded-full bg-orange-500 transition-all group-hover:w-16" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-[#fff7f0] px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Our Industry Experience
            </p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Industries We <span className="text-orange-500">Serve</span>
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              We deliver modern technology solutions designed to support
              businesses across different industries.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(([icon, title, desc]) => (
              <div
                key={title}
                className="flex gap-5 rounded-2xl border border-orange-100 bg-white p-6 transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-3xl">
                  {icon}
                </div>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Flexible Engagement Models
            </p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              How Can You <span className="text-orange-500">Engage With Us?</span>
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Choose a flexible working model that matches your project needs
              and business goals.
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {engagement.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-4xl">
                  {item.icon}
                </div>
                <h3 className="mt-6 text-xl font-extrabold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-gray-600">{item.desc}</p>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  {item.button} ↗
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIRE CODECREST CTA */}
      <section className="relative overflow-hidden bg-[#171717] px-5 py-24 text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Hire Codecrest Software Solutions
          </p>
          <h2 className="mx-auto max-w-4xl text-4xl font-black sm:text-6xl">
            Hire Our Expert Team to Build Your{" "}
            <span className="text-orange-500">Digital Future</span>
          </h2>
          <p className="mx-auto mt-7 max-w-2xl leading-8 text-gray-300">
            From professional websites to powerful software solutions,
            we help businesses transform ideas into reality.
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-full bg-orange-500 px-8 py-4 font-bold text-white transition hover:bg-orange-600"
          >
            Hire Our Team ↗
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Work With Us
          </p>
          <h2 className="mt-4 text-4xl font-black sm:text-5xl">
            Your Trusted Digital <span className="text-orange-500">Development Partner</span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            We combine creativity, technology and practical solutions
            to help your business grow online.
          </p>
        </div>
      </section>

      {/* WHY HIRE CODECREST */}
      <section className="bg-[#f8f7f5] px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Why Choose Us
            </p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Why Hire <span className="text-orange-500">Codecrest?</span>
            </h2>
            <p className="mx-auto mt-5 leading-8 text-gray-600">
              We focus on quality, creativity and reliable digital solutions
              that help your business move forward.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(([icon, title, desc]) => (
              <div
                key={title}
                className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl"
              >
                <div className="text-4xl">{icon}</div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HIRING PROCESS */}
      <section className="relative overflow-hidden bg-[#171717] px-5 py-24 text-white">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              How We Work
            </p>
            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Our Simple <span className="text-orange-500">Hiring Process</span>
            </h2>
            <p className="mx-auto mt-5 leading-8 text-gray-300">
              From the first conversation to final delivery, our process
              keeps your project clear and organized.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([no, icon, title, desc]) => (
              <div
                key={no}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 transition hover:-translate-y-2 hover:border-orange-500/50 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{icon}</span>
                  <span className="text-4xl font-black text-orange-500/60">{no}</span>
                </div>
                <h3 className="mt-7 text-xl font-extrabold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-gray-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FASTER DELIVERY */}
      <section className="bg-[#fff7f0] px-5 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Efficient Development
            </p>
            <h2 className="text-4xl font-black leading-tight sm:text-6xl">
              Hire Developers for
              <span className="block text-orange-500">
                Faster Project Delivery
              </span>
            </h2>
            <p className="mt-7 max-w-2xl leading-8 text-gray-600">
              Our skilled developers focus on efficient project delivery
              without compromising on quality and innovation.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-flex rounded-full border-2 border-orange-500 px-8 py-4 font-bold text-orange-600 transition hover:bg-orange-500 hover:text-white"
            >
              Book A Call →
            </Link>
          </div>

          <div className="grid grid-cols-3 items-center gap-3 sm:gap-5">
            {[
              ["🚀", "Projects", "Launched"],
              ["2+", "Years", "Experience"],
              ["👥", "Satisfied", "Customers"],
            ].map(([icon, title, subtitle]) => (
              <div
                key={title}
                className="flex aspect-square flex-col items-center justify-center rounded-2xl bg-white p-2 text-center shadow-lg sm:rounded-full"
              >
                <span className="text-3xl font-black sm:text-5xl">{icon}</span>
                <span className="mt-2 text-xs font-black sm:text-base">{title}</span>
                <span className="text-xs font-bold text-gray-500 sm:text-sm">{subtitle}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#171717] px-7 py-16 text-center text-white sm:px-14 sm:py-20">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="relative">
            <div className="mb-7 text-5xl">🚀</div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Ready to Get Started?
            </p>
            <h2 className="mt-6 text-4xl font-black sm:text-6xl">
              Let&apos;s Build Something
              <span className="block text-orange-500">
                Amazing Together!
              </span>
            </h2>
            <p className="mx-auto mt-7 max-w-2xl leading-8 text-gray-300">
              Have a project in mind? Connect with Codecrest and let&apos;s turn
              your vision into a powerful digital solution.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">
              <Link
                href="/contact"
                className="rounded-full bg-orange-500 px-8 py-4 font-extrabold text-white transition hover:bg-orange-600"
              >
                Hire Codecrest Today ↗
              </Link>

              <a
                href="https://wa.me/917766942151"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 bg-white/10 px-8 py-4 font-bold text-white transition hover:bg-white/20"
              >
                Chat on WhatsApp ↗
              </a>
            </div>

            <p className="mt-9 text-sm text-gray-400">
              Let&apos;s discuss your next big idea.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
