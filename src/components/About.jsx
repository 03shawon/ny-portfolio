// src/components/About.jsx
"use client";

import { motion } from "framer-motion";
import { User, Code2, Rocket, Target, Sparkles } from "lucide-react";
import { personalDetails } from "@/data/portfolioData";

export default function About() {
  const cards = [
    {
      icon: Rocket,
      title: "My Journey",
      text: personalDetails?.about?.journey || "I started my coding journey with a strong curiosity for web technologies, continuously learning and building scalable software solutions.",
      color: "from-violet-500 to-indigo-500",
      bgColor: "bg-violet-500/10",
      borderColor: "border-violet-500/20",
      textColor: "text-violet-400",
      glowColor: "bg-violet-500/15",
    },
    {
      icon: Code2,
      title: "What I Enjoy",
      text: personalDetails?.about?.workPreference || "I love crafting responsive frontends with React & Next.js, designing robust Node/Express APIs, and solving logical problems.",
      color: "from-indigo-500 to-sky-500",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/20",
      textColor: "text-indigo-400",
      glowColor: "bg-indigo-500/15",
    },
    {
      icon: Target,
      title: "Future Goals",
      text: personalDetails?.about?.futureGoals || "Aiming to deepen my knowledge in full-stack architecture, contribute to high-impact fintech and enterprise software applications.",
      color: "from-sky-500 to-emerald-400",
      bgColor: "bg-sky-500/10",
      borderColor: "border-sky-500/20",
      textColor: "text-sky-400",
      glowColor: "bg-sky-500/15",
    },
  ];

  return (
    <section id="about" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="text-center space-y-3 mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> Get To Know Me
        </div>
        
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight flex items-center justify-center gap-3">
          <User className="w-7 h-7 sm:w-9 sm:h-9 text-violet-400" />
          <span>
            About{" "}
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
              Me
            </span>
          </span>
        </h2>
        
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          Get to know more about my programming background, passions, and what drives me forward.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="relative group p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl hover:border-slate-700 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl"
            >
              {/* Top Gradient Accent Line */}
              <div className={`absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r ${card.color} opacity-40 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Background Glow inside Card */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${card.glowColor} rounded-full blur-3xl group-hover:scale-125 transition-transform duration-500 pointer-events-none`} />

              <div>
                {/* Icon Container */}
                <div className={`p-3.5 ${card.bgColor} border ${card.borderColor} w-fit rounded-2xl ${card.textColor} mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
                  {card.title}
                </h3>

                {/* Description Text */}
                <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
                  {card.text}
                </p>
              </div>

              {/* Bottom Subtle Accent */}
              <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>0{idx + 1}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-violet-400 transition-colors" />
              </div>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
}