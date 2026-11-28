"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";
import { getMediaUrl } from "@/utils/mediaUtils";
import { Github, Cpu, Database, FolderGit2, ArrowUpRight } from "lucide-react";

const filters = ["All", "Full-Stack", "AI & ML"];
const mlKeywords = [
  "yolov8",
  "scikit-learn",
  "opencv",
  "pyttsx3",
  "nlp",
  "spacy",
];

export default function ProjectsPage() {
  const { projects } = usePortfolio();
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredProjects = projects.filter((project) => {
    const stack = Array.isArray(project.techStack) ? project.techStack : [];
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Full-Stack") {
      return stack.some((tech) => {
        const lower = tech.toLowerCase();
        return (
          lower.includes("django") ||
          lower.includes("react") ||
          lower === "drf" ||
          lower.includes("fastapi")
        );
      });
    }
    if (selectedFilter === "AI & ML") {
      return stack.some((tech) => mlKeywords.includes(tech.toLowerCase()));
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col gap-10 w-full pt-6">
      {/* Header */}
      <div className="text-left flex flex-col gap-2.5">
        <span className="font-mono text-xs font-medium text-blue-700">
          Engineering &amp; Software
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950">
          Developer{" "}
          <span className="text-blue-700">
            Projects
          </span>
        </h1>
        <p className="text-zinc-600 text-sm md:text-base max-w-2xl leading-relaxed">
          Full-stack web applications, REST APIs, and computer-vision systems
          built with Python, Django, and React.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto pb-3 gap-2 border-b border-zinc-200">
        {filters.map((filter) => {
          const isActive = selectedFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`relative px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer z-10 ${
                isActive
                  ? "text-white"
                  : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
              }`}
            >
              {filter}
              {isActive && (
                <motion.span
                  layoutId="activeProjectIndicator"
                  className="absolute inset-0 bg-zinc-950 rounded-lg -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const stack = Array.isArray(project.techStack)
              ? project.techStack
              : [];
            const isML = stack.some((tech) =>
              mlKeywords.includes(tech.toLowerCase())
            );
            const Icon = isML ? Cpu : Database;

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="surface-card rounded-xl overflow-hidden transition-all duration-200 flex flex-col h-[470px] group"
              >
                {/* Preview Header */}
                <div className="h-44 relative bg-zinc-900 overflow-hidden flex items-center justify-center">
                  <img
                    src={getMediaUrl(project.thumbnail)}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

                  <div className="absolute bottom-3.5 left-3.5 w-9 h-9 rounded-lg bg-white/95 flex items-center justify-center text-zinc-950 shadow-sm">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/95 text-zinc-900 text-[11px] font-mono font-medium shadow-sm">
                    {isML ? "AI / ML" : "Web App"}
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col justify-between flex-grow text-left">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-zinc-950 text-base font-semibold group-hover:text-blue-700 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-zinc-600 text-xs leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {stack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-[11px] font-mono text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3.5 border-t border-zinc-100">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-zinc-950 hover:text-white hover:border-zinc-950 text-zinc-900 text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Github className="w-3.5 h-3.5" />
                        View code repository
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="bg-white border border-zinc-200 rounded-2xl py-20 px-6 text-center max-w-lg mx-auto w-full">
          <FolderGit2 className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
          <h3 className="font-display text-zinc-950 text-base font-semibold">
            No projects found
          </h3>
          <p className="text-zinc-500 text-xs mt-1">
            Switch filter tabs to explore other engineering builds.
          </p>
        </div>
      )}
    </div>
  );
}
