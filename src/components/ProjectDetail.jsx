import React from 'react';
import { ArrowLeft, Github, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { theme, gridBackground } from '../theme';

const ProjectDetail = ({ project, setSelectedProject }) => {
  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans`} style={gridBackground}>
      <header className={`fixed top-0 w-full ${theme.bg} ${theme.border} z-50 px-4 md:px-8 py-4 flex justify-between items-center`}>
        <div className="font-black text-xl md:text-2xl tracking-tighter uppercase">{portfolioData.personalInfo.alias}</div>
        <button 
          onClick={() => setSelectedProject(null)}
          className={`${theme.accent} ${theme.border} ${theme.shadow} ${theme.hover} ${theme.active} px-4 py-2 font-bold uppercase text-sm flex items-center gap-2`}
        >
          <ArrowLeft size={18} /> BACK_TO_SYSTEM
        </button>
      </header>

      <main className="pt-32 pb-20 px-4 md:px-8 max-w-5xl mx-auto">
        <div className={`mb-12 ${theme.surface} ${theme.border} p-6 md:p-10 ${theme.shadow} relative overflow-hidden`}>
          <div className={`absolute top-0 right-0 w-32 h-32 ${theme.accent} border-l-[3px] border-b-[3px] border-[#1b1b1b] transform translate-x-16 -translate-y-16 rotate-45`}></div>
          
          <div className="flex justify-between items-start mb-6 border-b-[3px] border-[#1b1b1b] pb-6 relative z-10">
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter max-w-2xl leading-tight">
              {project.title}
            </h1>
            <span className={`${theme.dark} ${theme.darkText} px-3 py-1 font-mono text-sm font-bold ml-4 shrink-0`}>
              {project.year}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 mb-8 relative z-10">
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 px-5 py-3 ${theme.surface} ${theme.border} font-bold uppercase tracking-wider text-sm ${theme.hover}`}>
              <Github size={18} /> SOURCE_CODE
            </a>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 px-5 py-3 ${theme.accent} ${theme.border} font-bold uppercase tracking-wider text-sm ${theme.hover}`}>
                <ArrowUpRight size={18} /> DEPLOYMENT
              </a>
            )}
          </div>

          <div className="flex flex-wrap gap-2 relative z-10">
            {project.tags.map((tag, i) => (
              <span key={i} className={`font-mono text-xs font-bold ${theme.surface} border-[2px] border-[#1b1b1b] px-3 py-1 uppercase`}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
              <span className={`w-4 h-4 ${theme.accent} border-[2px] border-[#1b1b1b] inline-block`}></span>
              SUMMARY
            </h2>
            <div className={`${theme.surface} ${theme.border} p-6 text-lg leading-relaxed shadow-[4px_4px_0px_0px_#1b1b1b]`}>
              {project.details.summary}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
              <span className={`w-4 h-4 ${theme.dark} border-[2px] border-[#1b1b1b] inline-block`}></span>
              SYSTEM FUNCTIONS
            </h2>
            <div className={`${theme.surface} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b]`}>
              <ul className="space-y-3">
                {project.details.whatItDoes.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-lg">
                    <span className="text-[#ccff00] font-black text-xl mt-[-2px]">▹</span> 
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                <span className={`w-3 h-3 bg-red-500 border-[2px] border-[#1b1b1b] inline-block`}></span>
                CORE OBJECTIVE
              </h2>
              <div className={`${theme.surface} ${theme.border} p-6 h-full shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                <p className="text-lg">{project.details.objective}</p>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                <span className={`w-3 h-3 bg-blue-400 border-[2px] border-[#1b1b1b] inline-block`}></span>
                LEARNING GOALS
              </h2>
              <div className={`${theme.surface} ${theme.border} p-6 h-full shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                <p className="text-lg">{project.details.learningGoals}</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
              <span className={`w-4 h-4 ${theme.accent} border-[2px] border-[#1b1b1b] inline-block`}></span>
              ARCHITECTURE & FEATURES
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className={`${theme.surface} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                <h3 className="font-bold uppercase border-b-[2px] border-[#1b1b1b] pb-2 mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {project.details.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-bold mt-[-1px]">+</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`${theme.surface} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                <h3 className="font-bold uppercase border-b-[2px] border-[#1b1b1b] pb-2 mb-4">Stack Details</h3>
                <div className="space-y-4">
                  <div>
                    <span className="font-mono text-xs font-bold uppercase bg-gray-200 px-2 py-1 border border-[#1b1b1b] mr-2">Languages</span>
                    <span className="font-bold">{project.details.technologies.languages}</span>
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase bg-gray-200 px-2 py-1 border border-[#1b1b1b] mr-2">Frameworks</span>
                    <span className="font-bold">{project.details.technologies.frameworks}</span>
                  </div>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase bg-gray-200 px-2 py-1 border border-[#1b1b1b] mr-2">Tools</span>
                    <span className="font-bold">{project.details.technologies.tools}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
              <span className={`w-4 h-4 ${theme.dark} border-[2px] border-[#1b1b1b] inline-block`}></span>
              METRICS & IMPACT
            </h2>
            <div className={`${theme.dark} ${theme.darkText} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b] space-y-6`}>
              <div className="border-b border-gray-600 pb-4">
                <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>Performance Summary</h4>
                <p>{project.details.performance}</p>
              </div>
              <div className="border-b border-gray-600 pb-4">
                <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>What Worked Well</h4>
                <p>{project.details.workedWell}</p>
              </div>
              <div className="border-b border-gray-600 pb-4">
                <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>Areas for Improvement</h4>
                <p>{project.details.toImprove}</p>
              </div>
              <div>
                <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>Real-World Impact</h4>
                <p className="font-bold text-lg">{project.details.impact}</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;
