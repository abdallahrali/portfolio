import React from 'react';
import { Github, Linkedin, Mail, ArrowRight, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';
import { CodeforcesIcon, LeetCodeIcon } from './Icons';

const Footer = () => {
  return (
    <footer className={`${theme.dark} text-[#ffffff] border-t-[3px] border-[#1b1b1b] py-12 mt-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-12">
          <h3 className="text-3xl md:text-5xl font-black uppercase mb-8 tracking-tighter text-center">
            Ready to <span className="text-[#ccff00]">Collaborate</span> on Your Next Project?
          </h3>
          <a 
            href={`mailto:${portfolioData.personalInfo.email}`}
            className={`${theme.accent} text-[#1b1b1b] px-10 py-5 font-black uppercase text-xl md:text-2xl border-[3px] border-[#1b1b1b] shadow-[8px_8px_0px_0px_#ffffff] hover:shadow-[12px_12px_0px_0px_#ffffff] hover:-translate-y-1 hover:-translate-x-1 active:shadow-none active:translate-y-0 active:translate-x-0 transition-all flex items-center gap-4 group`}
          >
            CONTACT_ME <ArrowRight size={28} className="group-hover:translate-x-2 transition-transform" />
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/10">
          <div className="font-black text-2xl tracking-tighter uppercase text-[#ccff00]">
            {portfolioData.personalInfo.alias}
          </div>
          
          <div className="flex flex-col gap-6 items-center">
            <div className="flex gap-6 items-center font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <span className="flex items-center gap-1"><MapPin size={12} /> {portfolioData.personalInfo.location}</span>
              <span className="flex items-center gap-1"><Phone size={12} /> {portfolioData.personalInfo.phone}</span>
            </div>
            <div className="flex gap-8 items-center">
              <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
                <Github size={28} />
              </a>
              <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
                <Linkedin size={28} />
              </a>
              <a href={portfolioData.personalInfo.socials.leetcode} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
                <LeetCodeIcon className="w-7 h-7" />
              </a>
              <a href={portfolioData.personalInfo.socials.codeforces} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
                <CodeforcesIcon className="w-7 h-7" />
              </a>
              <a href={`mailto:${portfolioData.personalInfo.email}`} className="text-gray-400 hover:text-[#ccff00] transition-colors">
                <Mail size={28} />
              </a>
            </div>
          </div>
          
          <div className="font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center md:text-right">
            © {new Date().getFullYear()} {portfolioData.personalInfo.name.toUpperCase()}. ALL SYSTEMS NOMINAL.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
