
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ICONS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t.nav.home, path: '/', icon: <ICONS.Leaf className="w-5 h-5" /> },
    { label: t.nav.detect, path: '/detect', icon: <ICONS.Camera className="w-5 h-5" /> },
    { label: t.nav.harvest, path: '/harvest', icon: <ICONS.Tractor className="w-5 h-5" /> },
    { label: t.nav.market, path: '/market', icon: <ICONS.Market className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <ICONS.Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold font-display text-emerald-900 tracking-tight">AgriAssist</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                    location.pathname === item.path ? 'text-emerald-600 underline underline-offset-8' : 'text-stone-600'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              <div className="flex items-center bg-stone-100 rounded-full p-1 ml-4">
                <button 
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'en' ? 'bg-white text-emerald-700 shadow-sm' : 'text-stone-500 hover:text-stone-800'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setLanguage('hi')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'hi' ? 'bg-white text-emerald-700 shadow-sm' : 'text-stone-500 hover:text-stone-800'}`}
                >
                  हिं
                </button>
              </div>
            </div>

            {/* Mobile View Toggle */}
            <div className="md:hidden flex items-center space-x-4">
              <div className="flex bg-stone-100 rounded-full p-1">
                <button onClick={() => setLanguage('en')} className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${language === 'en' ? 'bg-white shadow-sm' : ''}`}>EN</button>
                <button onClick={() => setLanguage('hi')} className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${language === 'hi' ? 'bg-white shadow-sm' : ''}`}>हिं</button>
              </div>
            </div>
          </div>
          {/* Mobile Nav Button */}
          <div className="md:hidden flex space-x-2 overflow-x-auto py-2 border-t border-stone-100">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`p-2 rounded-full whitespace-nowrap flex items-center space-x-2 ${
                            location.pathname === item.path ? 'bg-emerald-100 text-emerald-700' : 'text-stone-500'
                        }`}
                    >
                        {item.icon}
                        <span className="text-xs font-medium">{item.label}</span>
                    </Link>
                ))}
            </div>
        </nav>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-stone-900 text-stone-300 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ICONS.Leaf className="w-6 h-6 text-emerald-500" />
                <span className="text-xl font-bold font-display text-white">AgriAssist</span>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed">
                {t.footer.desc}
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">{t.footer.support}</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/detect" className="hover:text-emerald-400">{t.nav.detect}</Link></li>
                <li><Link to="/harvest" className="hover:text-emerald-400">{t.nav.harvest}</Link></li>
                <li><Link to="/market" className="hover:text-emerald-400">{t.nav.market}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">{t.footer.support}</h3>
              <p className="text-stone-400 text-sm mb-4">{t.footer.supportDesc}</p>
              <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-500 transition-colors">
                {t.footer.contact}
              </button>
            </div>
          </div>
          <div className="border-t border-stone-800 mt-12 pt-8 text-center text-xs text-stone-500">
            © 2024 AgriAssist. Supporting farmers for a greener future.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
