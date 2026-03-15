
import React from 'react';
import { Link } from 'react-router-dom';
import { ICONS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden pt-12 md:pt-20 lg:pt-32 pb-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left z-10">
          <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <ICONS.Check className="w-4 h-4" />
            <span>{t.hero.badge}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-display text-stone-900 leading-[1.1] mb-8">
            {t.hero.title1} <br />
            <span className="text-emerald-600">{t.hero.title2}</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-600 mb-10 leading-relaxed max-w-2xl">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link 
              to="/detect" 
              className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200 flex items-center justify-center space-x-2"
            >
              <ICONS.Camera className="w-6 h-6" />
              <span>{t.hero.ctaPrimary}</span>
            </Link>
            <Link 
              to="/market" 
              className="bg-white text-stone-900 border border-stone-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-stone-50 transition-all flex items-center justify-center space-x-2"
            >
              <span>{t.hero.ctaSecondary}</span>
            </Link>
          </div>
          
          <div className="mt-12 flex items-center justify-center lg:justify-start space-x-6 text-stone-500">
            <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                    <img key={i} src={`https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=100&h=100`} className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                ))}
            </div>
            <p className="text-sm font-medium">{t.hero.joined}</p>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="Lush green rice terrace" 
              className="w-full h-full object-cover aspect-[4/5]"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-100 rounded-full -z-0 blur-2xl"></div>
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-emerald-100 rounded-full -z-0 blur-3xl"></div>
          
          <div className="absolute bottom-10 -left-6 z-20 bg-white p-6 rounded-2xl shadow-xl border border-emerald-50 max-w-[200px] animate-bounce-slow">
            <div className="flex items-center space-x-2 mb-2">
                <div className="bg-emerald-500 w-3 h-3 rounded-full"></div>
                <span className="text-xs font-bold text-stone-800">Analysis Result</span>
            </div>
            <p className="text-[10px] text-stone-500">Early detection saves up to 40% of crop yield loss. Start today.</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
            animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;
