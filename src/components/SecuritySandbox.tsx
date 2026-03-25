import React from 'react';
import { Shield, Lock, Server, CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';

export default function SecuritySandbox() {
  return (
    <section id="security" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-3">Competitive Advantage</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">The Security Sandbox</h3>
          <p className="text-lg text-slate-600">
            Why Enterprises Choose Our Architecture
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left Column - Comparison */}
          <div className="bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl text-white">
            <div className="flex justify-center mb-6 md:mb-8">
              <div className="bg-teal-500/10 border border-teal-500/20 text-teal-400 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <Shield size={16} />
                NVIDIA NemoClaw Infrastructure
              </div>
            </div>
            
            <div className="text-center mb-8 md:mb-10">
              <h4 className="text-xl md:text-2xl font-bold mb-2">Enterprise-Grade Security</h4>
              <p className="text-sm md:text-base text-slate-400">Professional architecture, not simple API wrappers</p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 md:p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                <div className="flex items-center gap-3 mb-2">
                  <Lock className="text-slate-400" size={20} />
                  <h5 className="font-bold text-slate-200">vs. Public AI Bots</h5>
                </div>
                <p className="text-sm text-slate-400">
                  Your data trains global models, lacks privacy controls, no audit trail.
                </p>
              </div>

              <div className="flex justify-center py-2">
                <svg className="w-6 h-6 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </div>

              <div className="bg-teal-900/20 border border-teal-500/30 rounded-2xl p-5 md:p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-teal-500"></div>
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="text-teal-400" size={20} />
                  <h5 className="font-bold text-teal-100">Our Sandboxed Claws</h5>
                </div>
                <p className="text-sm text-teal-200/70">
                  Isolated environments, data never leaves perimeter, full audit compliance.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-6">
            {/* Data Sovereignty */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-slate-900">Data Sovereignty</h4>
                  <p className="text-blue-600 font-medium text-xs md:text-sm">Your Data, Your Control</p>
                </div>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                Enterprise data stays within a <strong className="text-slate-900">secure, audited environment</strong> with complete control over storage, processing, and access permissions.
              </p>
              <div className="flex flex-wrap gap-2">
                {['SOC 2 Compliant', 'GDPR Ready', 'ISO 27001'].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Privacy Guarantee */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                  <Lock size={24} />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-slate-900">Privacy Guarantee</h4>
                  <p className="text-emerald-600 font-medium text-xs md:text-sm">Zero Data Leakage</p>
                </div>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                Unlike public bots, our <strong className="text-slate-900">"Claws" are sandboxed</strong>, meaning sensitive customer data is never used to train global AI models.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Isolated Training', 'No Model Sharing', 'Encrypted Pipelines'].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold border border-emerald-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Enterprise Reliability */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                  <Server size={24} />
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-slate-900">Enterprise Reliability</h4>
                  <p className="text-orange-600 font-medium text-xs md:text-sm">Professional Architecture</p>
                </div>
              </div>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                We provide <strong className="text-slate-900">professional, enterprise-grade architecture</strong> rather than simple API-wrappers that break under scale.
              </p>
              <div className="flex flex-wrap gap-2">
                {['99.9% Uptime', 'Auto-Scaling', 'Redundancy'].map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-xs font-semibold border border-orange-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
