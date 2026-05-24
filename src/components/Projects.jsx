import React from 'react';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { theme } from '../theme';

const Projects = ({ setSelectedProject }) => {
  return (
    <section id="projects" className="scroll-mt-28">
      <div className="flex items-center justify-between border-b-[3px] border-[#1b1b1b] pb-4 mb-8">
        <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Projects_Deployed</h3>
        <span className="font-mono text-sm font-bold bg-[#e8e8e8] px-3 py-1 border-[2px] border-[#1b1b1b]">
          COUNT: {portfolioData.projects.length}
        </span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-12">
        {portfolioData.projects.map((project, index) => (
          <article 
            key={project.id}
            className={`${theme.surface} ${theme.border} p-6 md:p-8 flex flex-col gap-4 ${theme.shadow} ${theme.hover} group relative overflow-hidden cursor-pointer min-h-[300px]`}
            onClick={() => setSelectedProject(project)}
          >
            {/* Decorative Elements */}
            <div className={`absolute top-0 right-0 w-24 h-24 ${index % 2 === 0 ? theme.accent : 'bg-blue-300'} border-l-[3px] border-b-[3px] border-[#1b1b1b] transform translate-x-12 -translate-y-12 rotate-45 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-300 z-0`}></div>
            
            <div className="z-10 flex justify-between items-start mb-4 border-b-[2px] border-[#1b1b1b] pb-4">
              <h4 className="text-2xl md:text-3xl font-black uppercase tracking-tight pr-12">{project.title}</h4>
              <span className="font-mono text-xs font-bold px-2 py-1 bg-[#1b1b1b] text-white shrink-0">
                {project.year}
              </span>
            </div>
            
            <p className="text-lg text-[#474747] z-10 font-medium mb-8">
              {project.shortDesc}
            </p>
            
            <div className="mt-auto z-10 pt-4">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span key={i} className="font-mono text-xs font-bold border-[2px] border-[#1b1b1b] px-3 py-1 bg-[#f9f9f9] uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className={`absolute bottom-6 right-6 w-12 h-12 ${theme.accent} border-[3px] border-[#1b1b1b] flex items-center justify-center group-hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_#1b1b1b] z-10`}>
              <ArrowRight className="font-bold" strokeWidth={3} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
