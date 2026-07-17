import React from 'react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';

const Skills = () => {
  const categories = [
    { key: 'languages', label: 'Languages' },
    { key: 'technologies', label: 'Technologies & Libraries' },
    { key: 'concepts', label: 'Concepts & Skills' },
    { key: 'tools', label: 'Tools & Infrastructure' }
  ];

  return (
    <section id="skills" className="scroll-mt-28">
      <div className="flex items-center justify-between border-b-[3px] border-[#1b1b1b] pb-4 mb-8">
        <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Tech_Stack</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {categories.map((cat, idx) => (
          <div key={cat.key} className={`${theme.border} ${theme.surface} p-6 ${theme.shadow} ${idx % 2 !== 0 ? 'md:translate-y-4' : ''}`}>
            <h4 className="font-black uppercase text-xl mb-6 bg-[#1b1b1b] text-white inline-block px-4 py-1">
              {cat.label}
            </h4>
            <div className="flex flex-wrap gap-2">
              {portfolioData.skills[cat.key].map((skill, i) => (
                <span 
                  key={i} 
                  className="font-mono text-xs font-bold px-3 py-1.5 bg-[#e8e8e8] border-2 border-[#1b1b1b] shadow-[2px_2px_0px_0px_#1b1b1b] hover:bg-[#ccff00] transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
