import React from 'react';
import { Search, Settings, Plug, LineChart } from 'lucide-react';

export default function Process() {
  const phases = [
    {
      id: "A",
      title: "Audit",
      icon: <Search size={24} />,
      desc: "Deep analysis of current manual bottlenecks, data flows, and operational inefficiencies to identify automation opportunities.",
      color: "blue",
      items: ["Process mapping", "Bottleneck identification", "ROI opportunity analysis"],
      timeline: "Week 1-2"
    },
    {
      id: "B",
      title: "Configuration",
      icon: <Settings size={24} />,
      desc: "Custom-training LLMs on client's specific policies, brand voice, industry knowledge, and compliance requirements.",
      color: "emerald",
      items: ["Brand voice training", "Policy integration", "Knowledge base setup"],
      timeline: "Week 3-4"
    },
    {
      id: "C",
      title: "Integration",
      icon: <Plug size={24} />,
      desc: "Building secure bridges between AI agents and client's existing software stack: CRM, Email, Social Media platforms.",
      color: "orange",
      items: ["API connections", "NemoClaw deployment", "Security validation"],
      timeline: "Week 5-6"
    },
    {
      id: "OP",
      title: "Management",
      icon: <LineChart size={24} />,
      desc: "Ongoing monitoring, security updates, and performance optimization ensuring agents evolve with your business.",
      color: "purple",
      items: ["Performance monitoring", "Security updates", "Continuous optimization"],
      timeline: "Ongoing"
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-900/20 border-blue-500/30 text-blue-400';
      case 'emerald': return 'bg-emerald-900/20 border-emerald-500/30 text-emerald-400';
      case 'orange': return 'bg-orange-900/20 border-orange-500/30 text-orange-400';
      case 'purple': return 'bg-purple-900/20 border-purple-500/30 text-purple-400';
      default: return 'bg-slate-800 border-slate-700 text-slate-400';
    }
  };

  const getIconClasses = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-500 text-white';
      case 'emerald': return 'bg-emerald-500 text-white';
      case 'orange': return 'bg-orange-500 text-white';
      case 'purple': return 'bg-purple-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  };

  return (
    <section id="process" className="py-16 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-orange-500 tracking-widest uppercase mb-3">Implementation</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">The ABCOP Process</h3>
          <p className="text-lg text-slate-400">
            Four-Phase Deployment Methodology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
          {phases.map((phase, i) => (
            <div key={i} className={`rounded-3xl p-6 md:p-8 border ${getColorClasses(phase.color)} flex flex-col h-full`}>
              <div className="flex justify-between items-start mb-6 md:mb-8">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${getIconClasses(phase.color)}`}>
                  {phase.icon}
                </div>
                <span className={`text-3xl md:text-4xl font-bold opacity-50 ${getColorClasses(phase.color).split(' ')[2]}`}>
                  {phase.id}
                </span>
              </div>
              
              <h4 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">{phase.title}</h4>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6 md:mb-8 flex-grow">
                {phase.desc}
              </p>
              
              <div className="space-y-3 mb-8 pt-6 border-t border-slate-700/50">
                {phase.items.map((item, j) => (
                  <div key={j} className="flex items-start gap-3 text-sm text-slate-300">
                    <svg className={`w-5 h-5 shrink-0 ${getColorClasses(phase.color).split(' ')[2]}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </div>
                ))}
              </div>
              
              <div className={`text-center font-bold text-sm mt-auto ${getColorClasses(phase.color).split(' ')[2]}`}>
                {phase.timeline}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm font-medium text-slate-300">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            6-Week Initial Deployment
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            Zero Business Disruption
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            Continuous Evolution
          </div>
        </div>
      </div>
    </section>
  );
}
