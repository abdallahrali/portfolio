import React from 'react';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';
import { CodeforcesIcon, LeetCodeIcon } from './Icons';

const Hero = ({ scrollTo }) => {
  return (
    <section id="home" className="pt-10 md:pt-20 pb-10 border-b-[3px] border-[#1b1b1b] relative flex flex-col md:flex-row gap-12 items-center">
      {/* SOCIAL LINKS - TOP */}
      <div className="absolute top-0 right-0 hidden md:flex gap-4 p-4 items-center">
        <div className="flex items-center gap-4 mr-2 font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest">
          <div className="flex items-center gap-1"><MapPin size={12} className="text-[#1b1b1b]" /> {portfolioData.personalInfo.location}</div>
          <div className="flex items-center gap-1"><Phone size={12} className="text-[#1b1b1b]" /> {portfolioData.personalInfo.phone}</div>
        </div>
        <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#1b1b1b] text-white hover:text-[#ccff00] transition-colors border-2 border-[#1b1b1b] shadow-[4px_4px_0px_0px_#ccff00]">
          <Github size={20} />
        </a>
        <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#1b1b1b] text-white hover:text-[#ccff00] transition-colors border-2 border-[#1b1b1b] shadow-[4px_4px_0px_0px_#ccff00]">
          <Linkedin size={20} />
        </a>
        <a href={portfolioData.personalInfo.socials.leetcode} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#1b1b1b] text-white hover:text-[#ccff00] transition-colors border-2 border-[#1b1b1b] shadow-[4px_4px_0px_0px_#ccff00]">
          <LeetCodeIcon className="w-5 h-5" />
        </a>
        <a href={portfolioData.personalInfo.socials.codeforces} target="_blank" rel="noopener noreferrer" className="p-2 bg-[#1b1b1b] text-white hover:text-[#ccff00] transition-colors border-2 border-[#1b1b1b] shadow-[4px_4px_0px_0px_#ccff00]">
          <CodeforcesIcon className="w-5 h-5" />
        </a>
        <a href={`mailto:${portfolioData.personalInfo.email}`} className="p-2 bg-[#1b1b1b] text-white hover:text-[#ccff00] transition-colors border-2 border-[#1b1b1b] shadow-[4px_4px_0px_0px_#ccff00]">
          <Mail size={20} />
        </a>
      </div>

      <div className="flex-1 order-2 md:order-1">
        <div className="flex items-center gap-4 mb-6">
          <div className="inline-block p-3 bg-[#1b1b1b] text-[#ccff00] font-mono text-xs font-bold border-l-[3px] border-b-[3px] border-[#1b1b1b]">
            SYS_STATUS: ONLINE
          </div>
          
          {/* Mobile Socials & Info */}
          <div className="flex md:hidden flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-[#1b1b1b] text-white border border-[#1b1b1b]">
                <Github size={16} />
              </a>
            <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-[#1b1b1b] text-white border border-[#1b1b1b]">
              <Linkedin size={16} />
            </a>
            <a href={portfolioData.personalInfo.socials.leetcode} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-[#1b1b1b] text-white border border-[#1b1b1b]">
              <LeetCodeIcon className="w-4 h-4" />
            </a>
            <a href={portfolioData.personalInfo.socials.codeforces} target="_blank" rel="noopener noreferrer" className="p-1.5 bg-[#1b1b1b] text-white border border-[#1b1b1b]">
              <CodeforcesIcon className="w-4 h-4" />
            </a>
              <a href={`mailto:${portfolioData.personalInfo.email}`} className="p-1.5 bg-[#1b1b1b] text-white border border-[#1b1b1b]">
                <Mail size={16} />
              </a>
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-bold text-gray-500 uppercase">
              <span className="flex items-center gap-1"><MapPin size={10} /> {portfolioData.personalInfo.location}</span>
              <span className="flex items-center gap-1"><Phone size={10} /> {portfolioData.personalInfo.phone}</span>
            </div>
          </div>
        </div>
        
        <h2 className="text-5xl md:text-[80px] font-black uppercase max-w-5xl tracking-tighter leading-[0.9] mb-8">
          Building <span className={`inline-block ${theme.accent} px-2 border-[3px] border-[#1b1b1b] shadow-[6px_6px_0px_0px_#1b1b1b] transform -rotate-2 ml-2 mb-2 md:mb-0`}>Scalable</span> and <span className={`inline-block ${theme.accent} px-2 border-[3px] border-[#1b1b1b] shadow-[6px_6px_0px_0px_#1b1b1b] transform -rotate-2 ml-2 mb-2 md:mb-0`}>Efficient</span> Systems.
        </h2>
        
        <p className="text-xl md:text-2xl max-w-2xl text-[#474747] border-l-[4px] border-[#ccff00] pl-6 font-medium mb-12">
          I am <span className="font-bold text-[#1a1c1c]">{portfolioData.personalInfo.name}</span>. {portfolioData.personalInfo.description}
        </p>
        
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => scrollTo('projects')}
            className={`py-4 px-8 ${theme.dark} ${theme.darkText} ${theme.border} font-bold uppercase tracking-widest hover:bg-[#ccff00] hover:text-[#1b1b1b] transition-colors ${theme.shadow} ${theme.active}`}
          >
            View Systems
          </button>
          <button 
            onClick={() => scrollTo('skills')}
            className={`py-4 px-8 ${theme.surface} ${theme.text} ${theme.border} font-bold uppercase tracking-widest ${theme.shadow} hover:-translate-y-1 hover:-translate-x-1 ${theme.active} transition-transform`}
          >
            Tech Stack
          </button>
          <a 
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`py-4 px-8 ${theme.accent} ${theme.text} ${theme.border} font-bold uppercase tracking-widest ${theme.shadow} hover:-translate-y-1 hover:-translate-x-1 ${theme.active} transition-transform flex items-center justify-center`}
          >
            View CV
          </a>
        </div>
      </div>

      {/* IMAGE - APPEARS FIRST ON MOBILE */}
      <div className={`w-full md:w-[400px] aspect-square ${theme.surface} ${theme.border} ${theme.shadow} relative overflow-hidden group order-1 md:order-2`}>
        <div className="w-full h-full bg-gradient-to-br from-[#ccff00] to-white flex items-center justify-center">
           <img src="/profile.png" alt={portfolioData.personalInfo.name} className="w-full h-full object-cover" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-4 left-4 w-4 h-4 border-l-2 border-t-2 border-[#1b1b1b]"></div>
        <div className="absolute top-4 right-4 w-4 h-4 border-r-2 border-t-2 border-[#1b1b1b]"></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 border-l-2 border-b-2 border-[#1b1b1b]"></div>
        <div className="absolute bottom-4 right-4 w-4 h-4 border-r-2 border-b-2 border-[#1b1b1b]"></div>
      </div>
    </section>
  );
};

export default Hero;
