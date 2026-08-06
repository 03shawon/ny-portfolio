// src/components/ContactFooter.jsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MessageSquare, Send, Heart, Sparkles, User, CheckCircle2, ArrowUpRight } from "lucide-react";
import { personalDetails } from "@/data/portfolioData";

export default function ContactFooter() {
  const email = personalDetails?.email || "";
  const phone = personalDetails?.phone || "";
  const whatsapp = personalDetails?.whatsapp || personalDetails?.phone || "";
  const name = personalDetails?.name || "Md Shawon Ali";

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Construct mailto link
    const mailtoSubject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    
    window.location.href = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactCards = [
    {
      title: "Email Me",
      value: email,
      href: `mailto:${email}`,
      icon: Mail,
      color: "from-violet-500 to-indigo-500",
      bgColor: "bg-violet-500/10",
      borderColor: "border-violet-500/20",
      textColor: "text-violet-400",
    },
    {
      title: "Call Me",
      value: phone,
      href: `tel:${phone}`,
      icon: Phone,
      color: "from-indigo-500 to-sky-500",
      bgColor: "bg-indigo-500/10",
      borderColor: "border-indigo-500/20",
      textColor: "text-indigo-400",
    },
    {
      title: "WhatsApp",
      value: "Direct Chat",
      href: `https://wa.me/${whatsapp.toString().replace(/[^0-9]/g, "")}`,
      icon: MessageSquare,
      color: "from-emerald-500 to-teal-400",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/20",
      textColor: "text-emerald-400",
      isExternal: true,
    },
  ];

  return (
    <footer id="contact" className="relative pt-16 sm:pt-24 pb-8 sm:pb-12 bg-slate-950 border-t border-slate-800/80 text-white overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Contact Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Let's Connect
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight flex items-center justify-center gap-3">
            <Send className="w-7 h-7 sm:w-9 sm:h-9 text-violet-400" />
            <span>
              Get In{" "}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">
                Touch
              </span>
            </span>
          </h2>

          <p className="text-slate-400 text-xs sm:text-base max-w-xl mx-auto leading-relaxed">
            Have a project in mind, a job opportunity, or just want to say hi? Send me a message below!
          </p>
        </div>

        {/* Main Section Grid: Contact Cards + Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Side: Contact Info Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-violet-400" /> Direct Contact Info
            </h3>
            
            {contactCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.a
                  key={card.title}
                  href={card.href}
                  target={card.isExternal ? "_blank" : "_self"}
                  rel={card.isExternal ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                  className="relative group p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl hover:border-slate-700 transition-all duration-300 flex items-center justify-between overflow-hidden shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${card.bgColor} border ${card.borderColor} ${card.textColor} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">{card.title}</p>
                      <p className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5 group-hover:text-violet-300 transition-colors">
                        {card.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-violet-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </motion.a>
              );
            })}
          </div>

          {/* Right Side: Send Message Form Card (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-xl relative overflow-hidden shadow-xl"
          >
            {/* Top Accent Gradient Border */}
            <div className="absolute top-0 left-8 right-8 h-[1.5px] bg-gradient-to-r from-violet-500 via-indigo-500 to-sky-400" />

            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-violet-400" />
              Send Me a Message
            </h3>
            <p className="text-xs text-slate-400 mb-6">Fill out the form below and I'll get back to you as soon as possible.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-violet-400" /> Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs sm:text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-600"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-violet-400" /> Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs sm:text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Your Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hello Shawon, I would like to talk about a web project..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-xs sm:text-sm focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all placeholder:text-slate-600 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 hover:from-violet-500 hover:to-sky-400 text-white font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20 hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>

              {/* Success Notification */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Opening mail app with your message... Thank you!</span>
                </motion.div>
              )}
            </form>
          </motion.div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 sm:pt-10 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse inline" />
            <span>using Next.js & Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  );
}