import React from 'react';
import { Building2, Users, Database, Star, Users2, CheckCircle2 } from 'lucide-react';

export default function TargetAudience() {
  return (
    <section id="audience" className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-blue-400 tracking-widest uppercase mb-3">Market Focus</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">Target Customer Segment</h3>
          <p className="text-lg text-slate-400">
            Ideal Client Profile & Business Characteristics
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Main Card */}
          <div className="lg:col-span-1 bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-8">
                <Building2 size={32} />
              </div>
              <h4 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Established Businesses</h4>
              <p className="text-sm md:text-base text-slate-400 mb-6 md:mb-8">Franchises & Enterprise Organizations</p>
            </div>
            
            <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-5 md:p-6">
              <div className="flex items-center gap-3 mb-3">
                <Star className="text-orange-400 fill-orange-400" size={20} />
                <h5 className="font-bold text-white">Example: Slam RS Puram</h5>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Premium fitness franchise with multiple locations requiring consistent brand experience and scalable operations.
              </p>
            </div>
          </div>

          {/* Grid of 4 Cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 md:gap-6">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center">
                  <Users size={20} />
                </div>
                <h4 className="text-lg md:text-xl font-bold">High Lead Volumes</h4>
              </div>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                Businesses generating significant inbound inquiries that overwhelm manual response capabilities.
              </p>
              <div className="text-sm font-semibold text-blue-400">100+ leads/day</div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-teal-500/20 text-teal-400 rounded-xl flex items-center justify-center">
                  <Database size={20} />
                </div>
                <h4 className="text-lg md:text-xl font-bold">Existing CRM Systems</h4>
              </div>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                Organizations with established platforms requiring manual updating and data entry workflows.
              </p>
              <div className="text-sm font-semibold text-teal-400">Yoactiv, Salesforce, etc.</div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-purple-500/20 text-purple-400 rounded-xl flex items-center justify-center">
                  <Star size={20} />
                </div>
                <h4 className="text-lg md:text-xl font-bold">Premium Brand Need</h4>
              </div>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                Companies requiring consistent, high-quality brand representation across all customer touchpoints.
              </p>
              <div className="text-sm font-semibold text-purple-400">Luxury positioning</div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-orange-500/20 text-orange-400 rounded-xl flex items-center justify-center">
                  <Users2 size={20} />
                </div>
                <h4 className="text-lg md:text-xl font-bold">Large Customer Base</h4>
              </div>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                Organizations with extensive client lists requiring frequent, personalized follow-up communications.
              </p>
              <div className="text-sm font-semibold text-orange-400">10K+ customers</div>
            </div>
          </div>
        </div>

        {/* Bottom Tags */}
        <div className="mt-10 md:mt-12 max-w-6xl mx-auto bg-slate-800/30 border border-slate-700/30 rounded-3xl md:rounded-full py-4 px-6 md:px-8 flex flex-wrap justify-center gap-4 md:gap-8">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <CheckCircle2 className="text-teal-500" size={18} />
            Scalable Operations
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <CheckCircle2 className="text-teal-500" size={18} />
            Growth-Ready Infrastructure
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <CheckCircle2 className="text-teal-500" size={18} />
            Multi-Location Support
          </div>
        </div>
      </div>
    </section>
  );
}
