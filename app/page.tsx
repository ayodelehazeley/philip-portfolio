// app/page.tsx

"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Cloud,
  Brain,
  Server,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "GTMS Liberia Platform",
    link: "https://gtmslib.com/",
    description:
      "IT transformation, cybersecurity architecture, maritime systems modernization, and compliance-focused digital infrastructure.",
  },
  {
    title: "Zala Petroleum",
    link: "https://zala-petroleum.vercel.app/",
    description:
      "Modern responsive petroleum sector digital platform with enterprise-focused frontend architecture.",
  },
  {
    title: "Quant Metals",
    link: "https://quantmetals.com/",
    description:
      "Mining and industrial digital infrastructure modernization and enterprise web systems.",
  },
  {
    title: "SOAR Petroleum",
    link: "https://soarpetroleum.com",
    description:
      "Corporate petroleum digital platform supporting enterprise operations and online visibility.",
  },
  {
    title: "GPS Fleet Management Platform",
    link: "#",
    description:
      "Real-time GPS vehicle tracking, fuel monitoring, fleet analytics, and logistics optimization systems.",
  },
  {
    title: "AI Sentiment Analysis with Talkwalker",
    link: "#",
    description:
      "AI-powered customer sentiment monitoring and NLP-based analytics for customer experience optimization.",
  },
];

const experience = [
  {
    role: "Operations Specialist",
    company: "Sand Technologies",
    period: "2025 - Present",
  },
  {
    role: "Technology Project Consultant",
    company: "GTMS Liberia",
    period: "2025",
  },
  {
    role: "Chief Information Security Officer",
    company: "First Bank Sierra Leone",
    period: "2024",
  },
  {
    role: "Digital, Retention & Loyalty Lead",
    company: "Orange Sierra Leone",
    period: "2023",
  },
  {
    role: "Digital Systems Analyst",
    company: "Project Last Mile",
    period: "2022",
  },
  {
    role: "National ICT Coordinator",
    company: "SOS Children’s Villages Sierra Leone",
    period: "2020",
  },
  {
    role: "Chief Technology Officer",
    company: "Track Your Build Africa",
    period: "2018 - 2020",
  },
];

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-full px-4 py-2 text-sm mb-8">
            <Shield size={16} />
            Cybersecurity • AI • Cloud • Digital Transformation
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Philip Ayodele Hazeley
          </h1>

          <p className="mt-8 text-zinc-400 text-lg max-w-3xl leading-relaxed">
            Digital Technology Expert, Cybersecurity Strategist, and Cloud &
            AI Solutions Architect with 8+ years of experience delivering
            scalable systems across banking, telecoms, fintech, health,
            humanitarian, and infrastructure sectors across Africa.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://linkedin.com/in/dele-hazeley"
              target="_blank"
              className="bg-white text-black px-6 py-3 rounded-2xl font-medium flex items-center gap-2 hover:scale-105 transition"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>

            <a
              href="mailto:ayodelehazeley@gmail.com"
              className="border border-zinc-700 px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-zinc-900 transition"
            >
              <Mail size={18} />
              Contact Me
            </a>

            <a
              href="#projects"
              className="border border-zinc-700 px-6 py-3 rounded-2xl hover:bg-zinc-900 transition"
            >
              View Projects
            </a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-zinc-900">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">About Me</h2>

            <p className="text-zinc-400 leading-relaxed">
              I specialize in cybersecurity, cloud infrastructure, AI-powered
              systems, DevSecOps, digital transformation, and enterprise
              technology strategy. I have led and contributed to projects
              across banking, telecoms, logistics, public health, fintech,
              and humanitarian sectors.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-zinc-900 p-6 rounded-3xl">
              <Cloud className="mb-4" />
              <h3 className="font-semibold mb-2">Cloud & DevOps</h3>
              <p className="text-zinc-400 text-sm">
                AWS, Azure, Docker, Terraform, Jenkins, CI/CD
              </p>
            </div>

            <div className="bg-zinc-900 p-6 rounded-3xl">
              <Shield className="mb-4" />
              <h3 className="font-semibold mb-2">Cybersecurity</h3>
              <p className="text-zinc-400 text-sm">
                SIEM, IAM, VAPT, ISO 27001, Threat Detection
              </p>
            </div>

            <div className="bg-zinc-900 p-6 rounded-3xl">
              <Brain className="mb-4" />
              <h3 className="font-semibold mb-2">AI & Data</h3>
              <p className="text-zinc-400 text-sm">
                GPT APIs, NLP, LangChain, HuggingFace, Analytics
              </p>
            </div>

            <div className="bg-zinc-900 p-6 rounded-3xl">
              <Server className="mb-4" />
              <h3 className="font-semibold mb-2">Infrastructure</h3>
              <p className="text-zinc-400 text-sm">
                VMware, Linux, Networking, Active Directory
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-zinc-900">
        <h2 className="text-3xl font-bold mb-12">Experience</h2>

        <div className="space-y-6">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.01 }}
              className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{item.role}</h3>
                  <p className="text-zinc-400 mt-1">{item.company}</p>
                </div>

                <span className="text-zinc-500 mt-3 md:mt-0">
                  {item.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-6 py-20 border-t border-zinc-900"
      >
        <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              target="_blank"
              whileHover={{ y: -6 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 block"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">{project.title}</h3>

                <ExternalLink size={20} />
              </div>

              <p className="text-zinc-400 mt-6 leading-relaxed">
                {project.description}
              </p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-zinc-900">
        <h2 className="text-3xl font-bold mb-12">Certifications</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "(ISC)² Certified in Cybersecurity (CC)",
            "Fortinet Certified Fundamentals",
            "Linux Foundation Cybersecurity Essentials",
            "Google Cloud Generative AI",
            "PMI Agile Project Management",
            "CompTIA A+",
          ].map((cert, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl"
            >
              {cert}
            </div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-zinc-900">
        <h2 className="text-3xl font-bold mb-12">
          Leadership & Community
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            "NASA Space Apps Challenge – Lead Organizer",
            "PAYAIG Fellow – French Cohort",
            "Africa Blockchain University – Technical Advisor",
            "HOT Board Member Nominee",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-semibold text-xl">
              Philip Ayodele Hazeley
            </h3>

            <p className="text-zinc-500 mt-2">
              Cybersecurity • Cloud • AI • Digital Transformation
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/"
              target="_blank"
              className="hover:text-zinc-400"
            >
              <Github />
            </a>

            <a
              href="https://linkedin.com/in/dele-hazeley"
              target="_blank"
              className="hover:text-zinc-400"
            >
              <Linkedin />
            </a>

            <a
              href="mailto:ayodelehazeley@gmail.com"
              className="hover:text-zinc-400"
            >
              <Mail />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}