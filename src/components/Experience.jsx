import React from 'react';
import { Briefcase, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-28">
       <div className="flex items-center justify-between border-b-[3px] border-[#1b1b1b] pb-4 mb-8">
        <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">System_History</h3>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Experience Col */}
        <div>
          <h4 className="text-2xl font-black uppercase tracking-tight mb-6 flex items-center gap-2">
            <Briefcase /> Experience Map
          </h4>
          <div className="space-y-6">
            {portfolioData.experience.map((job) => (
              <div key={job.id} className={`${theme.surface} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                  <h5 className="font-black text-xl uppercase">{job.title}</h5>
                  <span className="font-mono text-xs font-bold bg-[#e8e8e8] px-2 py-1 border border-[#1b1b1b]">
                    {job.date}
                  </span>
                </div>
                <div className={`font-mono text-sm font-bold text-[#474747] mb-4`}>@ {job.company}</div>
                <p className="text-md font-medium">{job.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Col */}
        <div>
          <h4 className="text-2xl font-black uppercase tracking-tight mb-6 flex items-center gap-2">
            <FileText /> Education Logs
          </h4>
          <div className="space-y-6">
            {portfolioData.education.map((edu) => (
              <div key={edu.id} className={`${theme.surface} ${theme.border} border-l-[8px] border-l-[#1b1b1b] p-6 shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                  <h5 className="font-black text-xl uppercase">{edu.degree}</h5>
                  <span className="font-mono text-xs font-bold bg-[#e8e8e8] px-2 py-1 border border-[#1b1b1b]">
                    {edu.year}
                  </span>
                </div>
                <div className={`font-mono text-sm font-bold mb-4 ${theme.accent} inline-block px-2 border border-[#1b1b1b]`}>
                  {edu.institution}
                </div>
                <p className="text-md font-medium">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
