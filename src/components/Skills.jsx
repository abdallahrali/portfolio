import React from 'react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-28">
      <div className="flex items-center justify-between border-b-[3px] border-[#1b1b1b] pb-4 mb-8">
        <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Tech_Arsenal</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Frontend */}
        <div className={`${theme.border} ${theme.surface} p-6 ${theme.shadow}`}>
          <h4 className="font-bold uppercase text-lg mb-6 bg-[#1b1b1b] text-white inline-block px-4 py-1">Frontend</h4>
          <ul className="font-mono text-sm font-bold flex flex-col gap-2">
            {portfolioData.skills.frontend.map((skill, i) => (
              <li key={i} className="flex items-center gap-3 border-b-[2px] border-gray-200 pb-2 mb-1 last:border-0">
                <span className="text-[#99cc00] text-lg leading-none">▹</span> {skill}
              </li>
            ))}
          </ul>
        </div>

        {/* Backend */}
        <div className={`${theme.border} ${theme.surface} p-6 ${theme.shadow} lg:translate-y-4`}>
          <h4 className="font-bold uppercase text-lg mb-6 bg-[#1b1b1b] text-white inline-block px-4 py-1">Backend Core</h4>
          <ul className="font-mono text-sm font-bold flex flex-col gap-2">
            {portfolioData.skills.backend.map((skill, i) => (
              <li key={i} className="flex items-center gap-3 border-b-[2px] border-gray-200 pb-2 mb-1 last:border-0">
                <span className="text-[#99cc00] text-lg leading-none">▹</span> {skill}
              </li>
            ))}
          </ul>
        </div>

        {/* Tools/DB */}
        <div className={`${theme.border} ${theme.surface} p-6 ${theme.shadow}`}>
          <h4 className="font-bold uppercase text-lg mb-6 bg-[#1b1b1b] text-white inline-block px-4 py-1">Data & DevOps</h4>
          <ul className="font-mono text-sm font-bold flex flex-col gap-2">
            {portfolioData.skills.databaseTools.map((skill, i) => (
              <li key={i} className="flex items-center gap-3 border-b-[2px] border-gray-200 pb-2 mb-1 last:border-0">
                <span className="text-[#99cc00] text-lg leading-none">▹</span> {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
