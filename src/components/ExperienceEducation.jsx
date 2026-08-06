// src/components/ExperienceEducation.jsx
"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Award,
} from "lucide-react";
import { experienceData, educationData } from "@/data/portfolioData";

export default function ExperienceEducation() {
  return (
    <section
      id="experience"
      className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 sm:space-y-24 relative overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-violet-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-emerald-600/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* ================= WORK EXPERIENCE SECTION ================= */}
      <div className="space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Career Journey
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-3">
            <Briefcase className="w-7 h-7 sm:w-9 sm:h-9 text-violet-400" />
            <span>
              Work{" "}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
                Experience
              </span>
            </span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-base max-w-xl mx-auto">
            My professional background and practical engineering roles in the industry.
          </p>
        </div>

        {/* Centered Responsive Flex Container */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 max-w-5xl mx-auto w-full">
          {experienceData?.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="w-full max-w-xl relative group p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-all duration-300 flex flex-col justify-between space-y-6 overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Inner Ambient Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-violet-300 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-violet-400 font-semibold text-sm sm:text-base mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono font-medium self-start shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Location */}
                {exp.location && (
                  <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.location}</span>
                  </div>
                )}

                {/* Bullet Points */}
                {exp.responsibilities && (
                  <ul className="space-y-2.5 pt-4 border-t border-slate-800/80">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li
                        key={rIdx}
                        className="text-slate-300 text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Card Bottom Accent */}
              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500 font-medium relative z-10">
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-400">Engineering Role</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ================= EDUCATIONAL QUALIFICATIONS SECTION ================= */}
      <div
        id="education"
        className="space-y-10 sm:space-y-12 pt-12 sm:pt-16 border-t border-slate-800/80"
      >
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" /> Academic History
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-3">
            <GraduationCap className="w-7 h-7 sm:w-9 sm:h-9 text-emerald-400" />
            <span>
              Educational{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
                Qualifications
              </span>
            </span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-base max-w-xl mx-auto">
            My academic degrees and institutional achievements.
          </p>
        </div>

        {/* Centered Education Flex Container */}
        <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 max-w-5xl mx-auto w-full">
          {educationData?.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="w-full max-w-xl relative group p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] transition-all duration-300 flex flex-col justify-between space-y-6 overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 opacity-50 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Inner Ambient Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.year}</span>
                  </div>
                  
                  <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-emerald-400">
                    <Award className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-lg sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors leading-snug">
                  {edu.degree}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm font-medium">
                  {edu.institution}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs sm:text-sm relative z-10">
                <span className="text-slate-400 font-medium">
                  Score / CGPA
                </span>
                <span className="text-emerald-400 font-bold font-mono px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs sm:text-sm shadow-sm">
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}