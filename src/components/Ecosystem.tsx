import React from 'react';
import { motion } from 'motion/react';
import { Network, MessageSquare, PhoneCall, UserCheck, Video } from 'lucide-react';
import GlowCard from './ui/GlowCard';

export default function Ecosystem() {
  const agents = [
    {
      icon: <Network className="w-10 h-10 text-blue-400" />,
      title: "CRM Integration Bridge",
      desc: "Headless agents using NVIDIA NemoClaw to navigate cloud platforms and auto-populate lead data.",
      tech: "NVIDIA NemoClaw",
      color: "from-blue-900/40 to-blue-800/10 border-blue-500/30"
    },
    {
      icon: <MessageSquare className="w-10 h-10 text-emerald-400" />,
      title: "Conversational Layers",
      desc: "Multimodal agents on WhatsApp & Instagram handling complex, non-linear customer queries 24/7.",
      tech: "WhatsApp, Instagram",
      color: "from-emerald-900/40 to-emerald-800/10 border-emerald-500/30"
    },
    {
      icon: <PhoneCall className="w-10 h-10 text-orange-400" />,
      title: "Voice Outreach Agents",
      desc: "Human-like AI performing outbound calls for birthdays, renewals, and re-engagement campaigns.",
      tech: "Relationship Mgmt",
      color: "from-orange-900/40 to-orange-800/10 border-orange-500/30"
    },
    {
      icon: <UserCheck className="w-10 h-10 text-purple-400" />,
      title: "Executive Assistant",
      desc: "Back-office automation triaging emails, drafting responses, and managing administrative schedules.",
      tech: "Leadership Strategy",
      color: "from-purple-900/40 to-purple-800/10 border-purple-500/30"
    },
    {
      icon: <Video className="w-10 h-10 text-pink-400" />,
      title: "Creative AI Engine",
      desc: "LoRA training and video AI (Veo 3/Kling) for consistent, cinematic marketing content.",
      tech: "Veo 3, Kling, LoRA",
      color: "from-pink-900/40 to-pink-800/10 border-pink-500/30"
    }
  ];

  return (
    <section id="ecosystem" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-xs md:text-sm font-bold text-teal-400 tracking-widest uppercase mb-2 md:mb-3">Service Suite</h2>
          <h3 className="text-3xl md:text-6xl font-extrabold text-white mb-4 md:mb-6">Digital Employee Suite</h3>
          <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto">
            Five specialized AI agents working as your intelligent workforce.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {agents.map((agent, idx) => (
            <GlowCard
              key={idx}
              delay={idx * 0.1}
              className={`p-8 bg-gradient-to-b ${agent.color} border flex flex-col h-full`}
            >
              <div className="mb-8 p-4 bg-slate-900/80 rounded-2xl inline-block w-fit shadow-inner">
                {agent.icon}
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">{agent.title}</h4>
              <p className="text-slate-300 text-base mb-8 flex-grow leading-relaxed">
                {agent.desc}
              </p>
              <div className="pt-6 border-t border-slate-700/50 mt-auto">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">Powered By / Focus</span>
                <span className="text-base font-bold text-slate-200">{agent.tech}</span>
              </div>
            </GlowCard>
          ))}
        </div>

        <div className="mt-12 md:mt-20 flex flex-wrap justify-center gap-6 md:gap-10 text-sm md:text-base font-bold text-slate-400">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            360° Automation Coverage
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            Seamless Integration
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
            Enterprise-Grade Security
          </div>
        </div>
      </div>
    </section>
  );
}
