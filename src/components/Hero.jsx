// // src/components/Hero.jsx
// "use client";

// import Image from "next/image";
// import { motion } from "framer-motion";
// import { Download, Mail, Sparkles, Terminal, ArrowUpRight } from "lucide-react";
// import { personalDetails } from "@/data/portfolioData";
// // import { personalDetails } from "@/data/portfolioData";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between overflow-hidden">
//       {/* Background Ambient Glow Effects */}
//       <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-blue-600/20 to-purple-600/20 blur-[120px] rounded-full pointer-events-none -z-10" />
//       <div className="absolute top-1/3 right-10 w-72 h-72 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

//       <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
//         {/* Left Column: Text & CTA */}
//         <motion.div
//           initial={{ opacity: 0, x: -30 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//           className="lg:col-span-7 space-y-8 text-center lg:text-left"
//         >
//           {/* Badge */}
//           <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700/60 backdrop-blur-md shadow-inner">
//             <span className="relative flex h-3 w-3">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
//             </span>
//             <span className="text-xs sm:text-sm font-medium text-slate-300 tracking-wide flex items-center gap-1.5">
//               Available for Hire{" "}
//               <Sparkles className="w-3.5 h-3.5 text-amber-400" />
//             </span>
//           </div>

//           {/* Heading */}
//           <div className="space-y-3">
//             <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-none">
//               Hello, I&apos;m <br />
//               <span className="bg-gradient-to-r from-blue-400 via-teal-300 to-indigo-500 bg-clip-text text-transparent">
//                 {personalDetails.name}
//               </span>
//             </h1>

//             <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 flex items-center justify-center lg:justify-start gap-2 pt-2">
//               <Terminal className="w-6 h-6 text-blue-400" />
//               <span>{personalDetails.designation}</span>
//             </h2>
//           </div>

//           {/* Description */}
//           <p className="text-slate-400 max-w-xl text-base sm:text-lg leading-relaxed mx-auto lg:mx-0">
//             {personalDetails.about.journey}
//           </p>

//           {/* Tech Badges Preview */}
//           <div className="flex flex-wrap justify-center lg:justify-start gap-2 pt-1">
//             {[
//               "Next.js 16",
//               "React",
//               "Node.js",
//               "Express",
//               "MongoDB",
//               "Tailwind CSS",
//             ].map((tech, idx) => (
//               <span
//                 key={idx}
//                 className="text-xs font-mono px-3 py-1.5 rounded-md bg-slate-900/90 border border-slate-800 text-slate-300"
//               >
//                 #{tech}
//               </span>
//             ))}
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
// {/* Primary Download Resume Button with Glow */}
// <a
//   href={personalDetails.resumeUrl}
//   target="_blank"
//   rel="noopener noreferrer"
//   download
//   className="relative group overflow-hidden rounded-xl p-[1px] focus:outline-none"
// >
//   <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-xl group-hover:opacity-100 transition-opacity duration-300 opacity-80" />
//   <div className="relative px-6 py-3.5 rounded-[11px] bg-slate-950 hover:bg-slate-900 transition-colors duration-200 flex items-center gap-2.5 text-white font-semibold text-sm">
//     <Download className="w-4 h-4 text-blue-400 group-hover:translate-y-0.5 transition-transform" />
//     <span>Download Resume</span>
//   </div>
// </a>

//             {/* Secondary Contact Link */}
//             <a
//               href="#contact"
//               className="px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold text-sm transition-all duration-200 flex items-center gap-2 hover:border-slate-700"
//             >
//               <span>Let&apos;s Talk</span>
//               <ArrowUpRight className="w-4 h-4 text-slate-400" />
//             </a>

//             {/* Social Icons Bar */}
//             <div className="flex items-center gap-2.5 pl-2">
//               {/* GitHub SVG */}
//               <a
//                 href={personalDetails.github}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="GitHub Profile"
//                 className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all duration-200 hover:scale-105"
//               >
//                 <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
//                   <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
//                 </svg>
//               </a>

//               {/* LinkedIn SVG */}
//               <a
//                 href={personalDetails.linkedin}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="LinkedIn Profile"
//                 className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-blue-400 border border-slate-800 hover:border-slate-700 transition-all duration-200 hover:scale-105"
//               >
//                 <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
//                   <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
//                 </svg>
//               </a>

//               {/* Email */}
//               <a
//                 href={`mailto:${personalDetails.email}`}
//                 aria-label="Send Email"
//                 className="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-emerald-400 border border-slate-800 hover:border-slate-700 transition-all duration-200 hover:scale-105"
//               >
//                 <Mail className="w-5 h-5" />
//               </a>
//             </div>
//           </div>
//         </motion.div>

//         {/* Right Column: Avatar & Floating Tech Cards */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
//           className="lg:col-span-5 flex justify-center relative"
//         >
//           {/* Glowing Ring Frame */}
//           <div className="relative w-72 h-72 sm:w-96 sm:h-96">
//             {/* Outer Spinning Ambient Border */}
//             <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 via-teal-400 to-indigo-600 rounded-3xl blur-xl opacity-50 animate-pulse" />

// {/* Image Container Card */}
// <div className="relative w-72 h-72 sm:w-96 sm:h-96">
//   {/* Ambient Background Glow matching portfolio theme */}
//   <div className="absolute -inset-2 bg-gradient-to-tr from-blue-600 via-cyan-400 to-indigo-600 rounded-3xl blur-2xl opacity-50 animate-pulse" />

//   {/* Card Container */}
//   <div className="relative w-full h-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-xl">
//     <Image
//       src="/profile.png" // Transparency PNG image
//       alt="Md Shawon Ali"
//       fill
//       className="object-cover object-top hover:scale-105 transition-transform duration-500"
//       priority
//     />
//   </div>
// </div>

// {/* Floating Glass Badges */}
// <motion.div
//   animate={{ y: [0, -10, 0] }}
//   transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
//   className="absolute -top-6 -left-6 bg-slate-900/90 border border-slate-700/80 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 hidden sm:flex"
// >
//   <div className="w-3 h-3 rounded-full bg-blue-500 animate-ping" />
//   <div className="text-xs">
//     <p className="text-slate-400 font-medium">Focus</p>
//     <p className="text-white font-bold">MERN & Next.js</p>
//   </div>
// </motion.div>

// <motion.div
//   animate={{ y: [0, 10, 0] }}
//   transition={{
//     repeat: Infinity,
//     duration: 5,
//     ease: "easeInOut",
//     delay: 1,
//   }}
//   className="absolute -bottom-6 -right-6 bg-slate-900/90 border border-slate-700/80 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 hidden sm:flex"
// >
//   <div className="text-xs">
//     <p className="text-slate-400 font-medium">Education</p>
//     <p className="text-emerald-400 font-bold">B.Sc. in CSE</p>
//   </div>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// src/components/Hero.jsx

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  Sparkles,
} from "lucide-react";
import { personalDetails } from "@/data/portfolioData";

/* ─── Fade-up animation helper ─── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center py-10 sm:py-16 lg:py-20">
      {/* ── Animated dot-grid background ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(99,102,241,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Ambient colour blobs ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-[320px] sm:w-[480px] h-[320px] sm:h-[480px] bg-violet-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-sky-500/15 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-20 items-center">
          {/* ═══════════════ LEFT COLUMN ═══════════════ */}
          <div className="flex flex-col">
            {/* Status badge */}
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs sm:text-sm font-medium tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for Hire
                <Sparkles size={14} />
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.1)}
              className="mt-5 sm:mt-6 font-black leading-[1.1] tracking-tight"
            >
              <span className="block text-slate-400 text-xs sm:text-sm font-bold tracking-widest uppercase mb-1">
                Hello, I am
              </span>
              <span className="block text-3xl sm:text-5xl md:text-6xl xl:text-7xl text-white">
                {personalDetails?.name}
              </span>
              <span
                aria-hidden
                className="mt-3 block h-[3px] w-20 sm:w-24 rounded-full bg-gradient-to-r from-violet-500 to-sky-400"
              />
            </motion.h1>

            {/* Animated role */}
            <motion.div
              {...fadeUp(0.2)}
              className="mt-4 sm:mt-5 text-base sm:text-xl font-semibold"
            >
              <TypeAnimation
                sequence={[
                  "Software Engineer",
                  2000,
                  "Full Stack Developer",
                  2000,
                  "Next.js Developer",
                  2000,
                  "MERN Stack Developer",
                  2000,
                ]}
                wrapper="span"
                speed={45}
                repeat={Infinity}
                className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent"
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              {...fadeUp(0.3)}
              className="mt-4 sm:mt-6 text-slate-400 text-xs sm:text-base leading-relaxed max-w-lg"
            >
              I build modern, scalable and user-focused web applications using{" "}
              <span className="text-slate-200 font-semibold">
                React, Next.js, Node.js &amp; Express.js
              </span>{" "}
              with <span className="text-slate-200 font-semibold">MongoDB</span>
              . Passionate about clean UI, secure APIs, and solving real-world
              problems.
            </motion.p>

            {/* Tech chips */}
            <motion.div {...fadeUp(0.35)} className="flex flex-wrap gap-2 mt-6">
              {[
                "React",
                "Next.js",
                "Node.js",
                "MongoDB",
                "Express",
                "Tailwind",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-xs sm:text-sm text-slate-300 border border-slate-700/80 bg-slate-900/60 hover:border-violet-500/60 hover:text-white transition-all duration-200 cursor-default select-none"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* CTA row */}
            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-7 sm:mt-8"
            >
           {/* Primary — Download Resume (Enhanced Eye-Catching Button) */}
<a
  href={personalDetails?.resumeUrl || "/resume.pdf"}
  target="_blank"
  rel="noopener noreferrer"
  download
  className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm text-white overflow-hidden transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-xl shadow-violet-500/25"
>
  {/* ১. Background Glowing Pulse Effect (চোখে পড়ার মূল রহস্য) */}
  <span className="absolute -inset-0.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 rounded-2xl blur-md opacity-75 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-pulse" />

  {/* ২. Main Gradient Fill */}
  <span className="absolute inset-0 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 transition-all duration-300" />

  {/* ৩. Hover Gradient Shift (হভার করলে কালার স্মুথলি চেঞ্জ হবে) */}
  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

  {/* ৪. Button Icon & Text */}
  <span className="relative z-10 flex items-center gap-2.5">
    <span className="p-1 rounded-lg bg-white/10 group-hover:bg-white/20 transition-colors">
      <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-200" />
    </span>
    <span className="tracking-wide">Download Resume</span>
  </span>

  {/* ৫. Mini Highlighting Badge */}
  <span className="relative z-10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-md bg-white/20 border border-white/20 text-white group-hover:bg-white/30 transition-colors">
    PDF
  </span>
</a>

              {/* Secondary — Projects */}
              <Link
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm text-slate-200 border border-slate-700 bg-slate-900/70 hover:border-violet-500/60 hover:bg-slate-800/80 hover:text-white transition-all duration-300 hover:scale-[1.02]"
              >
                View Projects
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </motion.div>

            {/* Social icons */}
            <motion.div
              {...fadeUp(0.45)}
              className="flex items-center gap-3 mt-6 sm:mt-7"
            >
              {/* GitHub */}
              <a
                href={personalDetails?.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group p-3 sm:p-3.5 rounded-xl border border-slate-800 bg-slate-900/70 hover:border-violet-500/60 hover:bg-slate-800 transition-all duration-300 hover:scale-110"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 fill-slate-400 group-hover:fill-white transition-colors"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={personalDetails?.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group p-3 sm:p-3.5 rounded-xl border border-slate-800 bg-slate-900/70 hover:border-sky-500/60 hover:bg-slate-800 transition-all duration-300 hover:scale-110"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 fill-slate-400 group-hover:fill-sky-400 transition-colors"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href={`mailto:${personalDetails?.email}`}
                aria-label="Email"
                className="group p-3 sm:p-3.5 rounded-xl border border-slate-800 bg-slate-900/70 hover:border-emerald-500/60 hover:bg-slate-800 transition-all duration-300 hover:scale-110"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-emerald-400 transition-colors" />
              </a>

              <span className="w-px h-6 sm:h-8 bg-slate-800 mx-1" />
              <span className="text-xs text-slate-500 tracking-wide">
                Let's connect
              </span>
            </motion.div>

            {/* Stats row */}
            <motion.div
              {...fadeUp(0.5)}
              className="mt-8 sm:mt-10 grid grid-cols-3 gap-2.5 sm:gap-4"
            >
              {[
                { value: "10+", label: "Projects", color: "text-white" },
                { value: "1+", label: "Yrs Exp", color: "text-violet-400" },
                { value: "B.Sc.", label: "in CSE", color: "text-sky-400" },
              ].map(({ value, label, color }) => (
                <div
                  key={label}
                  className="flex flex-col items-center sm:items-start px-3 py-3 sm:px-4 sm:py-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors duration-200"
                >
                  <span className={`text-xl sm:text-3xl font-black ${color}`}>
                    {value}
                  </span>
                  <span className="text-slate-500 text-[10px] sm:text-xs mt-0.5 leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ═══════════════ RIGHT COLUMN ═══════════════ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="relative flex items-center justify-center mt-6 lg:mt-0"
          >
            {/* Outer glow ring */}
            <div
              aria-hidden
              className="absolute w-[260px] h-[260px] sm:w-[380px] sm:h-[380px] rounded-full"
              style={{
                background:
                  "conic-gradient(from 180deg, rgba(139,92,246,0.3), rgba(56,189,248,0.2), rgba(139,92,246,0.3))",
                filter: "blur(50px)",
              }}
            />

            {/* Card wrapper */}
            <div className="relative w-full max-w-[280px] sm:max-w-[380px]">
              {/* Gradient border */}
              <div
                aria-hidden
                className="absolute -inset-[2px] rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-violet-500 via-indigo-500 to-sky-500 opacity-60 blur-sm"
              />

              {/* Image Container Card */}
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/90 shadow-2xl backdrop-blur-xl">
                <Image
                  src={personalDetails?.image || "/profile.png"}
                  alt={personalDetails?.name || "Md Shawon Ali"}
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  priority
                />

                {/* Bottom Overlay Badge (Card-এর ভেতরে নিচে অবস্থান করবে) */}
                <div className="absolute bottom-1 left-3 right-3 rounded-xl sm:rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-700/60 px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between z-10">
                  <div>
                    <p className="text-white text-xs sm:text-sm font-bold leading-tight">
                      {personalDetails?.name || "Md Shawon Ali"}
                    </p>
                    <p className="text-slate-400 text-[10px] sm:text-xs mt-0.5">
                      Full Stack Developer
                    </p>
                  </div>
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open
                  </span>
                </div>
              </div>

              {/* Floating Glass Badge 1 — Top Left */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-slate-900/90 border border-slate-700/80 backdrop-blur-md px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl shadow-xl flex items-center gap-3 z-20"
              >
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-blue-500 animate-ping" />
                <div className="text-xs">
                  <p className="text-slate-400 font-medium text-[10px] sm:text-xs">
                    Focus
                  </p>
                  <p className="text-white font-bold text-xs sm:text-sm">
                    MERN & Next.js
                  </p>
                </div>
              </motion.div>

              {/* Floating Glass Badge 2 — Bottom Right */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-slate-900/90 border border-slate-700/80 backdrop-blur-md px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl shadow-xl flex items-center gap-3 z-20"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="text-xs">
                  <p className="text-slate-400 font-medium text-[10px] sm:text-xs">
                    Location
                  </p>
                  <p className="text-white font-bold text-xs sm:text-sm">
                    📍 Dhaka, BD
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <Link
          href="#about"
          className="flex flex-col items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors duration-200"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
