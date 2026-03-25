import React from 'react';
import { motion } from 'motion/react';
import { Database, MessageCircle, Mic, Mail, Video, ShieldCheck, CheckCircle2 } from 'lucide-react';
import GlowCard from './ui/GlowCard';
import AnimatedCounter from './ui/AnimatedCounter';

export default function Features() {
  return (
    <div className="bg-slate-950">
      {/* Feature 1: CRM Bridge */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs md:text-sm font-bold text-blue-400 tracking-widest uppercase mb-2 md:mb-3">Digital Employee #1</h2>
              <h3 className="text-3xl md:text-6xl font-extrabold text-white mb-4 md:mb-6">CRM Integration Bridge</h3>
              <p className="text-xl md:text-2xl text-slate-400 mb-8 md:mb-10">Powered by NVIDIA NemoClaw Framework</p>

              <div className="space-y-6 md:space-y-8">
                {[
                  { title: "Headless Operation", desc: "Agents act as 'headless' operators, logging into cloud platforms autonomously." },
                  { title: "UI Navigation", desc: "Intelligently navigate complex CRM interfaces like Yoactiv without API access." },
                  { title: "Automated Data Entry", desc: "Input lead data automatically, ensuring sales funnel is always populated." },
                  { title: "Zero Manual Labor", desc: "Eliminate tedious data entry tasks, freeing staff for high-value activities." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 md:gap-5">
                    <div className="shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-lg md:text-xl shadow-inner border border-blue-500/30">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-lg md:text-xl font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-base md:text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                <div className="p-4 md:p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-center shadow-inner">
                  <div className="text-3xl md:text-4xl font-extrabold text-blue-400 mb-1 md:mb-2">
                    <AnimatedCounter value={100} suffix="%" />
                  </div>
                  <div className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest">Funnel Coverage</div>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-center shadow-inner">
                  <div className="text-3xl md:text-4xl font-extrabold text-teal-400 mb-1 md:mb-2">
                    <AnimatedCounter value={24} suffix="/7" />
                  </div>
                  <div className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest">Operation</div>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-center shadow-inner">
                  <div className="text-3xl md:text-4xl font-extrabold text-orange-400 mb-1 md:mb-2">
                    <AnimatedCounter value={0} />
                  </div>
                  <div className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest">Manual Input</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <GlowCard className="p-6 md:p-10 shadow-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-center gap-2 md:gap-3 mb-8 md:mb-10 px-4 md:px-6 py-2 md:py-3 bg-blue-500/10 text-blue-400 rounded-full w-fit mx-auto border border-blue-500/20 shadow-inner">
                  <Database className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="text-sm md:text-base font-bold tracking-wide">The Bridge Architecture</span>
                </div>

                <div className="space-y-2">
                  <div className="p-4 md:p-6 rounded-2xl border border-slate-700 bg-slate-800/80 text-center shadow-inner">
                    <h5 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">Cloud Platforms</h5>
                    <p className="text-sm md:text-base text-slate-400">Yoactiv, Salesforce, HubSpot, Custom CRMs</p>
                  </div>
                  
                  <div className="flex justify-center text-blue-400 py-4">
                    <svg className="w-8 h-16" viewBox="0 0 24 64" fill="none">
                      <motion.path 
                        d="M12 0 L12 64 M6 54 L12 64 L18 54 M6 10 L12 0 L18 10" 
                        stroke="currentColor" 
                        strokeWidth="3" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                      />
                    </svg>
                  </div>

                  <div className="p-5 md:p-8 rounded-2xl border-2 border-blue-500/50 bg-blue-900/30 text-center shadow-[0_0_40px_rgba(59,130,246,0.2)]">
                    <h5 className="text-xl md:text-2xl font-bold text-blue-300 mb-2 md:mb-3">NemoClaw Bridge</h5>
                    <p className="text-sm md:text-base text-blue-200/80">Intelligent automation layer with secure sandboxing</p>
                  </div>

                  <div className="flex justify-center text-blue-400 py-4">
                    <svg className="w-8 h-16" viewBox="0 0 24 64" fill="none">
                      <motion.path 
                        d="M12 0 L12 64 M6 54 L12 64 L18 54 M6 10 L12 0 L18 10" 
                        stroke="currentColor" 
                        strokeWidth="3" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                      />
                    </svg>
                  </div>

                  <div className="p-4 md:p-6 rounded-2xl border border-slate-700 bg-slate-800/80 text-center shadow-inner">
                    <h5 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">Lead Sources</h5>
                    <p className="text-sm md:text-base text-slate-400">Website forms, Social media, Email campaigns</p>
                  </div>
                </div>
              </GlowCard>

              <div className="mt-6 md:mt-8 p-4 md:p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex gap-4 md:gap-5 items-start shadow-lg">
                <ShieldCheck className="w-6 h-6 md:w-8 md:h-8 text-emerald-400 shrink-0" />
                <div>
                  <h5 className="text-base md:text-lg font-bold text-emerald-400 mb-1 md:mb-2">Security First</h5>
                  <p className="text-sm md:text-base text-slate-300 leading-relaxed">All operations occur within <strong className="text-white">audited, sandboxed environments</strong> ensuring data never leaves your secure perimeter.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature 2 & 3: Conversational & Voice */}
      <section id="digital-employees-2-3" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-xs md:text-sm font-bold text-teal-400 tracking-widest uppercase mb-2 md:mb-3">Digital Employees #2 & #3</h2>
            <h3 className="text-3xl md:text-6xl font-extrabold text-white mb-4 md:mb-6">Conversational & Voice Agents</h3>
            <p className="text-lg md:text-2xl text-slate-400">24/7 Customer Engagement & Human-Like Outreach</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-10">
            {/* Conversational */}
            <GlowCard className="p-6 md:p-10 bg-gradient-to-br from-emerald-900/20 to-slate-800 border border-emerald-500/30">
              <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-10">
                <div className="p-3 md:p-5 rounded-2xl bg-emerald-500/20 shadow-inner">
                  <MessageCircle className="w-8 h-8 md:w-10 md:h-10 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-bold text-white mb-1">Multimodal Conversational</h4>
                  <p className="text-lg md:text-xl text-emerald-400 font-medium">Intelligent Chat Agents</p>
                </div>
              </div>

              <div className="space-y-4 md:space-y-6">
                <div className="p-4 md:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-inner">
                  <h5 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-500" /> WhatsApp Integration
                  </h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Handle complex, non-linear customer queries with contextual understanding and brand-consistent responses.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-inner">
                  <h5 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-500" /> Instagram DM Automation
                  </h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Engage prospects through social channels with personalized, timely responses that convert.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-inner">
                  <h5 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-emerald-500" /> Contextual Intelligence
                  </h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Agents remember conversation history, understand intent, and provide relevant solutions without human intervention.</p>
                </div>
              </div>

              <div className="mt-8 md:mt-10 flex justify-between items-center pt-6 md:pt-8 border-t border-slate-800">
                <span className="text-base md:text-lg font-medium text-slate-400">Response Time</span>
                <span className="text-xl md:text-2xl font-extrabold text-emerald-400">&lt; <AnimatedCounter value={1} /> Second</span>
              </div>
            </GlowCard>

            {/* Voice */}
            <GlowCard delay={0.2} className="p-6 md:p-10 bg-gradient-to-br from-orange-900/20 to-slate-800 border border-orange-500/30">
              <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-10">
                <div className="p-3 md:p-5 rounded-2xl bg-orange-500/20 shadow-inner">
                  <Mic className="w-8 h-8 md:w-10 md:h-10 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-bold text-white mb-1">Voice Outreach Agents</h4>
                  <p className="text-lg md:text-xl text-orange-400 font-medium">Human-Like AI Calling</p>
                </div>
              </div>

              <div className="space-y-4 md:space-y-6">
                <div className="p-4 md:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-inner">
                  <h5 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-orange-500" /> Birthday & Anniversary Calls
                  </h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Proactive relationship management with personalized well-wishes that strengthen customer loyalty.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-inner">
                  <h5 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-orange-500" /> Membership Renewals
                  </h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Automated renewal campaigns with persuasive, natural-sounding conversations that maximize retention.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-inner">
                  <h5 className="text-base md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2 md:gap-3">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-orange-500" /> Re-engagement Campaigns
                  </h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Win back inactive clients with empathetic, value-driven conversations that address their concerns.</p>
                </div>
              </div>

              <div className="mt-8 md:mt-10 flex justify-between items-center pt-6 md:pt-8 border-t border-slate-800">
                <span className="text-base md:text-lg font-medium text-slate-400">Voice Naturalness</span>
                <span className="text-xl md:text-2xl font-extrabold text-orange-400"><AnimatedCounter value={98} />% Human-Like</span>
              </div>
            </GlowCard>
          </div>
        </div>
      </section>

      {/* Feature 4 & 5: Exec & Creative */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-xs md:text-sm font-bold text-purple-400 tracking-widest uppercase mb-2 md:mb-3">Digital Employees #4 & #5</h2>
            <h3 className="text-3xl md:text-6xl font-extrabold text-white mb-4 md:mb-6">Executive Assistant & Creative Engine</h3>
            <p className="text-lg md:text-2xl text-slate-400">Back-Office Automation & Cinematic Content Production</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-10">
            {/* Exec Assistant */}
            <GlowCard className="p-6 md:p-10 bg-white text-slate-900 border-none">
              <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-10">
                <div className="p-3 md:p-5 rounded-2xl bg-purple-100 shadow-inner">
                  <Mail className="w-8 h-8 md:w-10 md:h-10 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-bold">AI Executive Assistant</h4>
                  <p className="text-lg md:text-xl text-purple-600 font-bold">Leadership Force Multiplier</p>
                </div>
              </div>

              <div className="space-y-4 md:space-y-6">
                <div className="p-4 md:p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
                  <h5 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Email Triage & Management</h5>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed">Intelligent sorting, prioritization, and categorization of incoming communications based on urgency and relevance.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
                  <h5 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Response Drafting</h5>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed">Generate professional, contextually appropriate email responses in your brand voice for rapid review and send.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm">
                  <h5 className="text-lg md:text-xl font-bold mb-2 md:mb-3">Schedule Management</h5>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed">Automated scheduling, meeting coordination, and calendar optimization to maximize leadership productivity.</p>
                </div>
              </div>

              <div className="mt-8 md:mt-10 flex justify-between items-center pt-6 md:pt-8 border-t border-slate-200">
                <span className="text-base md:text-lg font-bold text-slate-500">Time Saved Weekly</span>
                <span className="text-xl md:text-3xl font-extrabold text-purple-600"><AnimatedCounter value={15} />-<AnimatedCounter value={20} /> Hours</span>
              </div>
            </GlowCard>

            {/* Creative Engine */}
            <GlowCard delay={0.2} className="p-6 md:p-10 bg-slate-900 border border-slate-800">
              <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-10">
                <div className="p-3 md:p-5 rounded-2xl bg-pink-500/20 shadow-inner">
                  <Video className="w-8 h-8 md:w-10 md:h-10 text-pink-400" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-bold text-white mb-1">Creative AI Engine</h4>
                  <p className="text-lg md:text-xl text-pink-400 font-medium">Cinematic Content at Scale</p>
                </div>
              </div>

              <div className="space-y-4 md:space-y-6">
                <div className="p-4 md:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
                  <h5 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">LoRA Training</h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Custom-trained models that understand your brand aesthetics, ensuring visual consistency across all content.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
                  <h5 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">Video AI (Veo 3 / Kling)</h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Generate high-end, cinematic marketing videos without expensive production crews or recurring photoshoots.</p>
                </div>
                <div className="p-4 md:p-6 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
                  <h5 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">Visual Asset Library</h5>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed">Unlimited on-brand imagery for campaigns, social media, and marketing materials with zero additional cost.</p>
                </div>
              </div>

              <div className="mt-8 md:mt-10 flex justify-between items-center pt-6 md:pt-8 border-t border-slate-800">
                <span className="text-base md:text-lg font-medium text-slate-400">Cost Reduction</span>
                <span className="text-xl md:text-3xl font-extrabold text-pink-400"><AnimatedCounter value={90} prefix="80-" suffix="%" /></span>
              </div>
            </GlowCard>
          </div>
        </div>
      </section>
    </div>
  );
}
