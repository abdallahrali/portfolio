import React from 'react';
import { Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';
import { CodeforcesIcon, LeetCodeIcon } from './Icons';

const Footer = () => {
  return (
    <footer className={`${theme.dark} text-[#ffffff] border-t-[3px] border-[#1b1b1b] py-8 mt-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-black text-xl tracking-tighter uppercase text-[#ccff00]">
          {portfolioData.personalInfo.alias}
        </div>
        
        <div className="flex gap-6 items-center">
          <a href={portfolioData.personalInfo.socials.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
            <Github size={24} />
          </a>
          <a href={portfolioData.personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
            <Linkedin size={24} />
          </a>
          <a href={portfolioData.personalInfo.socials.leetcode} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
            <LeetCodeIcon className="w-6 h-6" />
          </a>
          <a href={portfolioData.personalInfo.socials.codeforces} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#ccff00] transition-colors">
            <CodeforcesIcon className="w-6 h-6" />
          </a>
        </div>
        
        <div className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
          © {new Date().getFullYear()} SYSTEM_ERR. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
