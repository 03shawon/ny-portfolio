// src/components/Projects.jsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, FolderGit2, AlertTriangle, Rocket, Sparkles, Eye, Code2 } from "lucide-react";
import { projectsData } from "@/data/portfolioData";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center space-y-3 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Portfolio Showcase
        </div>

        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-3">
          <FolderGit2 className="w-7 h-7 sm:w-9 sm:h-9 text-violet-400" />
          <span>
            Featured{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
              Projects
            </span>
          </span>
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          Some of my top full-stack web development projects built with modern web technologies.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {projectsData?.map((project, idx) => (
          <motion.div
            key={project.id || idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-slate-900/60 border border-slate-800/80 overflow-hidden flex flex-col backdrop-blur-xl hover:border-slate-700 transition-all duration-300 shadow-xl"
          >
            {/* Top Accent Gradient Border */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

            {/* Card Banner Image */}
            <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              
              {/* Floating Badge on Image */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/60 text-[10px] text-slate-300 font-semibold tracking-wide">
                Full-Stack
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-violet-400 font-medium">{project.subtitle}</p>
                <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Direct Tech Stack Preview Pills */}
                {project.techStack && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700/50 text-[10px] text-slate-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-1.5 py-0.5 text-[10px] text-slate-500 font-mono">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* View Details Button */}
              <button
                onClick={() => setSelectedProject(project)}
                className="w-full py-2.5 px-4 rounded-2xl bg-slate-800/80 hover:bg-gradient-to-r hover:from-violet-600 hover:to-indigo-600 text-slate-200 hover:text-white font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 group/btn border border-slate-700/60 hover:border-transparent shadow-sm"
              >
                <Eye className="w-4 h-4 text-violet-400 group-hover/btn:text-white transition-colors" />
                <span>View Project Details</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Compact & Responsive Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-white max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-30 p-2 rounded-full bg-slate-950/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Header Banner */}
              <div className="relative h-44 sm:h-56 w-full shrink-0">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="px-2.5 py-1 rounded-md bg-violet-500/20 border border-violet-500/30 text-violet-300 text-[10px] font-semibold tracking-wide uppercase mb-1.5 inline-block">
                    Full-Stack Application
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">{selectedProject.title}</h3>
                  <p className="text-xs sm:text-sm text-sky-400 font-medium mt-0.5">{selectedProject.subtitle}</p>
                </div>
              </div>

              {/* Scrollable Content Body */}
              <div className="p-5 sm:p-6 space-y-5 overflow-y-auto custom-scrollbar">
                
                {/* Tech Stack */}
                {selectedProject.techStack && (
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2.5 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-mono font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Overview Description */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1.5 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-violet-400" />
                    Overview
                  </h4>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Challenges Faced */}
                {selectedProject.challenges && (
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                    <h4 className="text-xs uppercase font-bold text-amber-400 mb-1 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Key Challenges & Solutions
                    </h4>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {selectedProject.challenges}
                    </p>
                  </div>
                )}

                {/* Future Plans */}
                {selectedProject.futurePlans && (
                  <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/20">
                    <h4 className="text-xs uppercase font-bold text-sky-400 mb-1 flex items-center gap-1.5">
                      <Rocket className="w-3.5 h-3.5" />
                      Future Improvements & Roadmap
                    </h4>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {selectedProject.futurePlans}
                    </p>
                  </div>
                )}

                {/* Modal Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3 border-t border-slate-800">
                  {/* Live Link */}
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 transition-all hover:scale-[1.02]"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {/* GitHub Link (Client/Combined) */}
                  {selectedProject.githubClient && (
                    <a
                      href={selectedProject.githubClient}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-slate-700 transition-all hover:scale-[1.02]"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      <span>{selectedProject.githubServer ? "Frontend Repo" : "GitHub Repo"}</span>
                    </a>
                  )}

                  {/* Server GitHub Link (If available) */}
                  {selectedProject.githubServer && (
                    <a
                      href={selectedProject.githubServer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-slate-700 transition-all hover:scale-[1.02]"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                      <span>Backend Repo</span>
                    </a>
                  )}
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}