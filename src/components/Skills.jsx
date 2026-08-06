// src/components/Skills.jsx
"use client";

import { motion } from "framer-motion";
import { Cpu, Layout, Server, Wrench, Sparkles } from "lucide-react";
import { skillsData } from "@/data/portfolioData";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Layout,
      skills: skillsData?.frontend || [],
      color: "from-violet-500 to-indigo-500",
      bgColor: "bg-violet-500/10",
      borderColor: "border-violet-500/20",
      textColor: "text-violet-400",
      hoverBorder: "hover:border-violet-500/50 hover:text-violet-300",
      glowColor: "bg-violet-500/10",
    },
    {
      title: "Backend & Database",
      icon: Server,
      skills: skillsData?.backend || [],
      color: "from-indigo-500 to-sky-500",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/20",
      textColor: "text-indigo-400",
      hoverBorder: "hover:border-indigo-500/50 hover:text-indigo-300",
      glowColor: "bg-indigo-500/10",
    },
    {
      title: "Tools & Ecosystem",
      icon: Wrench,
      skills: skillsData?.toolsAndAuth || [],
      color: "from-sky-500 to-emerald-400",
      bgColor: "bg-sky-500/10",
      borderColor: "border-sky-500/20",
      textColor: "text-sky-400",
      hoverBorder: "hover:border-sky-500/50 hover:text-sky-300",
      glowColor: "bg-sky-500/10",
    },
  ];

  return (
    <section id="skills" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center space-y-3 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Tech Stack
        </div>

        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-3">
          <Cpu className="w-7 h-7 sm:w-9 sm:h-9 text-violet-400" />
          <span>
            Technical{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
              Skills
            </span>
          </span>
        </h2>

        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          A visual breakdown of technologies, frameworks, and tools I use daily to build software.
        </p>
      </div>

      {/* Categorized Skill Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {skillCategories.map((category, idx) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="relative group p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl hover:border-slate-700 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl"
            >
              {/* Top Gradient Line */}
              <div className={`absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r ${category.color} opacity-40 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Background Ambient Glow Inside Card */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${category.glowColor} rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500 pointer-events-none`} />

              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-slate-800/80 pb-5 mb-6">
                  <div className={`p-3 rounded-2xl ${category.bgColor} border ${category.borderColor} ${category.textColor} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-slate-200 transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Badges Container */}
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-slate-900/90 text-slate-300 text-xs sm:text-sm font-medium border border-slate-800/90 ${category.hoverBorder} hover:scale-105 transition-all duration-200 cursor-default select-none shadow-sm`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Card Footer Accent */}
              <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>{category.skills.length} Technologies</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-violet-400 transition-colors" />
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}