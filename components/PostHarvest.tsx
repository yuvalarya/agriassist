
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const PostHarvest: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    {
      title: t.harvest.drying,
      desc: t.harvest.dryingDesc,
      tips: ["Spread on mats", "Turn every hour", "Monitor moisture"],
      color: "bg-amber-50 border-amber-200"
    },
    {
      title: t.harvest.cleaning,
      desc: t.harvest.cleaningDesc,
      tips: ["Winnowing", "Sieving", "Gravity tables"],
      color: "bg-emerald-50 border-emerald-200"
    },
    {
      title: t.harvest.storage,
      desc: t.harvest.storageDesc,
      tips: ["Raised platforms", "Avoid walls", "Pest monitoring"],
      color: "bg-stone-100 border-stone-200"
    },
    {
      title: t.harvest.milling,
      desc: t.harvest.millingDesc,
      tips: ["Two-stage milling", "Check husks", "Polish carefully"],
      color: "bg-blue-50 border-blue-200"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mb-12">
        <h2 className="text-4xl font-bold font-display text-stone-900 mb-4">{t.harvest.title}</h2>
        <p className="text-lg text-stone-600">{t.harvest.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, idx) => (
          <div key={idx} className={`p-8 rounded-3xl border ${step.color} transition-transform hover:-translate-y-2`}>
            <span className="text-4xl mb-4 block">0{idx + 1}</span>
            <h3 className="text-xl font-bold text-stone-900 mb-3">{step.title}</h3>
            <p className="text-stone-600 text-sm mb-6 leading-relaxed">{step.desc}</p>
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">Best Tips:</h4>
              <ul className="text-sm font-medium text-stone-700">
                {step.tips.map((tip, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="w-1 h-1 bg-stone-400 rounded-full"></span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-emerald-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-3xl font-bold font-display mb-4">{t.harvest.guideTitle}</h3>
          <p className="text-emerald-100 mb-8 leading-relaxed">{t.harvest.guideSubtitle}</p>
          <button className="bg-white text-emerald-900 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
            {t.harvest.download}
          </button>
        </div>
        <div className="absolute top-0 right-0 opacity-10 scale-150">
            <svg width="400" height="400" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="20" />
            </svg>
        </div>
      </div>
    </div>
  );
};

export default PostHarvest;
