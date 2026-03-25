import React from 'react';
import { Layers, Shield, Zap } from 'lucide-react';

export default function IntegrationLayer() {
  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900">
            We Don't Ask You to Change Your Tools
          </h2>
          <p className="text-xl text-slate-600 mb-16">
            Our agents sit on top of your existing infrastructure.
          </p>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <div className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-slate-100 text-left">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 md:mb-6">
                <Layers size={24} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">The AI Layer</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                We build an intelligent layer that interacts with your current software (Salesforce, SAP, custom databases) exactly like a human employee would.
              </p>
            </div>

            <div className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-slate-100 text-left">
              <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center mb-4 md:mb-6">
                <Shield size={24} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">Security First</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                No need to migrate data to new platforms. We bring the intelligence to where your data already lives securely.
              </p>
            </div>

            <div className="p-6 md:p-8 rounded-3xl bg-slate-50 border border-slate-100 text-left">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4 md:mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">Future-Ready</h3>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                As your underlying tools change, the agents adapt. The intelligence remains consistent regardless of the software stack.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
