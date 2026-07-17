import React from 'react';
import { Home, Terminal, Code2, Briefcase, ArrowRight, Menu, X, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';

const Header = ({ activeSection, scrollTo, mobileMenuOpen, setMobileMenuOpen }) => {
  const navItems = [
    { id: 'home', label: 'SYS_HOME', icon: Home },
    { id: 'projects', label: 'PROJECTS', icon: Terminal },
    { id: 'skills', label: 'SKILLS', icon: Code2 },
    { id: 'experience', label: 'HISTORY', icon: Briefcase }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      <nav className={`mt-4 mx-4 md:mx-auto max-w-7xl ${theme.bg} ${theme.border} ${theme.shadow} pointer-events-auto transition-all duration-300`}>
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div 
              className="flex items-center gap-3 cursor-pointer" 
              onClick={() => scrollTo('home')}
            >
              <div className={`w-10 h-10 ${theme.accent} ${theme.border} flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_0px_#1b1b1b]`}>
                D_
              </div>
              <div className="hidden sm:block">
                <h1 className="font-black text-xl tracking-tighter uppercase leading-none">{portfolioData.personalInfo.alias}</h1>
                <p className="font-mono text-xs text-gray-600 font-bold mt-1">{portfolioData.personalInfo.role}</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-2 font-mono font-bold text-sm uppercase tracking-wider px-3 py-2 border-[2px] border-transparent transition-all
                    ${activeSection === item.id ? `bg-[#e8e8e8] border-[#1b1b1b] shadow-[2px_2px_0px_0px_#1b1b1b] -translate-y-[2px]` : `hover:bg-[#e8e8e8] hover:border-[#1b1b1b]`}
                  `}
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              ))}
              <a 
                href={`mailto:${portfolioData.personalInfo.email}`}
                className={`ml-4 ${theme.accent} ${theme.border} shadow-[3px_3px_0px_0px_#1b1b1b] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[5px_5px_0px_0px_#1b1b1b] active:translate-y-0 active:translate-x-0 active:shadow-none transition-all px-6 py-2 font-black uppercase text-sm flex items-center gap-2`}
              >
                HIRE_ME <ArrowRight size={16} />
              </a>
            </div>

            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 ${theme.accent} ${theme.border} shadow-[2px_2px_0px_0px_#1b1b1b] active:shadow-none active:translate-y-[2px]`}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`md:hidden ${theme.bg} border-t-[3px] border-[#1b1b1b] p-4 flex flex-col gap-4`}>
             {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`w-full text-left font-black uppercase text-lg p-3 border-[2px] border-[#1b1b1b] 
                    ${activeSection === item.id ? theme.accent : theme.surface}`}
                >
                  {item.label}
                </button>
              ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
