"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, BookOpen } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

const tools = [
  {
    name: "Python & Django",
    category: "Backend & APIs",
    percentage: 95,
    desc: "Django, DRF, FastAPI, JWT authentication, PostgreSQL, and REST API integration.",
  },
  {
    name: "React.js & Frontend",
    category: "Web Development",
    percentage: 85,
    desc: "React.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap, and responsive UI engineering.",
  },
  {
    name: "Digital Marketing",
    category: "Growth & Paid Ads",
    percentage: 92,
    desc: "Meta Ads, Google Ads, SEO, audience targeting, retargeting, and A/B testing.",
  },
  {
    name: "CapCut & DaVinci",
    category: "Video Editing",
    percentage: 95,
    desc: "Velocity pacing, foley sound mixing, reel editing, and color grading in DaVinci Resolve.",
  },
  {
    name: "Photoshop & Canva",
    category: "Creative Design",
    percentage: 85,
    desc: "Promotional poster design, brand visuals, and high-conversion social creatives.",
  },
];

export default function AboutPage() {
  const { milestones } = usePortfolio();

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col gap-20 w-full pt-6">
      {/* 1. Editorial Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <span className="font-mono text-xs font-medium text-blue-700">
            About Me
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.12]">
            A creative editor grounded in{" "}
            <span className="text-blue-700">
              clean engineering.
            </span>
          </h1>
          <p className="text-zinc-600 text-sm md:text-base leading-relaxed">
            I am a Python Developer and Digital Marketing professional with
            hands-on experience in web application development using Python,
            Django, React.js, REST APIs, and PostgreSQL—alongside paid
            advertising, SEO, and creative content strategy.
          </p>
          <p className="text-zinc-600 text-sm leading-relaxed">
            Combining AI-assisted software engineering with performance
            marketing, Meta Ads, and video production, I build both the
            technical systems and the creative campaigns that grow modern brands.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-zinc-200">
            {[
              {
                label: "Creative Editing",
                desc: "Velocity cuts, foley layers, and vertical pacing.",
              },
              {
                label: "Web Systems",
                desc: "Next.js interfaces backed by Django REST APIs.",
              },
            ].map((focus) => (
              <div key={focus.label} className="flex gap-2.5 items-start">
                <CheckCircle2 className="w-4 h-4 text-blue-700 mt-0.5 flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="font-display text-zinc-950 text-sm font-semibold">
                    {focus.label}
                  </span>
                  <span className="text-zinc-500 text-xs mt-0.5">
                    {focus.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Portrait */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-zinc-200 rounded-2xl p-3 shadow-sm">
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-zinc-100">
              <img
                src="/20250906_115852(0).jpg"
                alt="Anandu Ajithkumar — Creative Editor and Developer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="pt-3 px-1 flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-zinc-950">
                Anandu Ajithkumar
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                Ernakulam, Kerala
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Production Arsenal */}
      <section className="flex flex-col gap-8 w-full">
        <div className="flex flex-col gap-1.5 text-left">
          <span className="font-mono text-xs font-medium text-blue-700">
            Toolkit &amp; Stack
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-zinc-950">
            Production Arsenal
          </h2>
          <p className="text-zinc-600 text-sm max-w-xl">
            The editing suites, design tools, and software frameworks I rely on
            to deliver projects end to end.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {tools.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="surface-card p-5 rounded-xl flex flex-col justify-between min-h-[210px] transition-all duration-200"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] text-zinc-500">
                  {tool.category}
                </span>
                <h3 className="font-display text-zinc-950 font-semibold text-base">
                  {tool.name}
                </h3>
                <p className="text-zinc-600 text-xs leading-relaxed mt-1">
                  {tool.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-zinc-100">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-1.5">
                  <span>Proficiency</span>
                  <span className="text-zinc-950 font-semibold">
                    {tool.percentage}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-zinc-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tool.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="h-full bg-zinc-950 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Experience Timeline */}
      <section className="flex flex-col gap-8 w-full">
        <div className="text-left flex flex-col gap-1.5">
          <span className="font-mono text-xs font-medium text-blue-700">
            Experience
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-zinc-950">
            Milestones &amp; Roles
          </h2>
          <p className="text-zinc-600 text-sm max-w-lg">
            Key collaborations, client engagements, and engineering milestones
            along the way.
          </p>
        </div>

        <div className="relative max-w-3xl w-full flex flex-col gap-6 pl-7 border-l border-zinc-200">
          {milestones.map((milestone, idx) => (
            <motion.div
              key={milestone.id || idx}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative text-left"
            >
              <div className="absolute -left-[33px] top-6 w-3 h-3 rounded-full bg-zinc-950 ring-4 ring-[#FAFAFA]" />

              <div className="surface-card p-6 rounded-xl flex flex-col gap-1.5 transition-all duration-200">
                <span className="font-mono text-xs font-medium text-blue-700 inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {milestone.year}
                </span>

                <h3 className="font-display text-zinc-950 text-lg font-semibold">
                  {milestone.role}
                </h3>

                <span className="text-xs font-medium text-zinc-500">
                  {milestone.company}
                </span>

                <p className="text-zinc-600 text-xs md:text-sm leading-relaxed mt-2 pt-3 border-t border-zinc-100">
                  {milestone.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Continuous Learning */}
      <section className="bg-white border border-zinc-200 rounded-2xl p-7 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-xs font-medium text-blue-700 inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Continuous Learning
          </span>
          <h3 className="font-display text-zinc-950 text-xl md:text-2xl font-bold tracking-tight">
            Exploring computer-vision workflows and AI-assisted media tools.
          </h3>
          <p className="text-zinc-600 text-xs md:text-sm leading-relaxed">
            Currently connecting Python computer-vision pipelines with modern
            web interfaces to build practical, accessible creator tools.
          </p>
        </div>
      </section>
    </div>
  );
}
