import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Footer from './components/Footer';
import { theme, gridBackground } from './theme';
import { portfolioData } from './data/portfolio';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (selectedProject) return;
      
      const sections = ['home', 'projects', 'skills', 'experience'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedProject]);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    if (selectedProject) {
      setSelectedProject(null);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
      }, 100);
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 80, behavior: 'smooth' });
    }
  };

  if (selectedProject) {
    return <ProjectDetail project={selectedProject} setSelectedProject={setSelectedProject} />;
  }

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans`} style={gridBackground}>
      <Header 
        activeSection={activeSection} 
        scrollTo={scrollTo} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 flex flex-col gap-24">
        <Hero scrollTo={scrollTo} />
        <Projects setSelectedProject={setSelectedProject} />
        <Skills />
        <Experience />
        
        {/* Terminal Section */}
        {/* <section className={`bg-[#1b1b1b] ${theme.border} p-6 md:p-10 relative overflow-hidden mb-12 shadow-[8px_8px_0px_0px_#1b1b1b]`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ccff00] opacity-10 rounded-full blur-3xl"></div>
          
          <div className="flex items-center gap-2 mb-6 border-b border-gray-700 pb-4">
            <div className="w-3 h-3 rounded-full bg-red-500 border border-black"></div>
            <div className="w-3 h-3 rounded-full bg-[#ccff00] border border-black"></div>
            <div className="w-3 h-3 rounded-full bg-blue-400 border border-black"></div>
            <span className="font-mono text-xs text-gray-400 ml-4">init_connection.sh</span>
          </div> */}
          
          {/* <pre className="font-mono text-sm md:text-base text-[#ccff00] overflow-x-auto"><code>
<span className="text-red-400">const</span> <span className="text-blue-300">Developer</span> = {'{'}
  name: <span className="text-gray-300">"{portfolioData.personalInfo.name}"</span>,
  status: <span className="text-gray-300">"Available for new projects"</span>,
  focus: [<span className="text-gray-300">"System Architecture"</span>, <span className="text-gray-300">"Performance"</span>, <span className="text-gray-300">"UX"</span>],
  
  execute: <span className="text-red-400">function</span>() {'{'}
    <span className="text-blue-300">return</span> <span className="text-gray-300">"Building robust solutions..."</span>;
  {'}'}
{'}'};

Developer.execute();
          </code></pre> */}
        {/* </section> */}
      </main>

      <Footer />
    </div>
  );
};

export default App;
