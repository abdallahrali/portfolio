import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Code2, 
  Briefcase, 
  Home, 
  ArrowRight, 
  Mail, 
  Github, 
  Linkedin, 
  ArrowUpRight,
  ArrowLeft,
  Menu,
  X,
  FileText
} from 'lucide-react';

const portfolioData = {
  personalInfo: {
    name: "[YOUR NAME]",
    alias: "DEV_ARCHITECT",
    version: "v2.0.24",
    role: "Senior Full-Stack Engineer",
    tagline: "Building Scalable Systems with Raw Power.",
    description: "Specializing in high-performance web applications, distributed systems, and uncompromising UI/UX architecture.",
    email: "[your.email@example.com]",
    location: "[Your City, Country]",
    socials: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      leetcode: "https://leetcode.com/u/yourusername",
      codeforces: "https://codeforces.com/profile/yourusername"
    }
  },
  experience: [
    {
      id: "exp-1",
      title: "[Latest Job Title]",
      company: "[Company Name]",
      date: "[Start Date] - Present",
      description: "[Describe your responsibilities and achievements here. E.g., Developed core features, improved performance by X%, led a team of Y developers.]"
    },
    {
      id: "exp-2",
      title: "[Previous Job Title]",
      company: "[Company Name]",
      date: "[Start Date] - [End Date]",
      description: "[Describe your responsibilities and achievements here. E.g., Built responsive web interfaces, designed database schemas.]"
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "[Your Degree/Major]",
      institution: "[Your University Name]",
      year: "[Graduation Year]",
      details: "[Optional: Add GPA, relevant coursework, honors, or thesis details here.]"
    }
  ],
  skills: {
    frontend: ["TypeScript / JavaScript", "React / Next.js", "Tailwind CSS", "HTML/CSS", "JavaFX", "Streamlit"],
    backend: ["Node.js / Express", "Python", "PHP / Custom MVC", "Java", "Socket.io"],
    databaseTools: ["MySQL", "PostgreSQL", "Docker & Docker Compose", "Git & GitHub", "Maven", "Pandas"]
  },
  projects: [
    {
      id: "hypermarket",
      title: "Hypermarket Management System",
      year: "2023",
      shortDesc: "A robust JavaFX desktop application for managing hypermarket operations and tracking KPIs.",
      tags: ["Java", "JavaFX", "Maven", "SQL"],
      repo: "https://github.com/mohammedrattia/hypermarket-management-system",
      link: "https://github.com/mohammedrattia/hypermarket-management-system/releases",
      details: {
        summary: "A comprehensive JavaFX desktop application tailored for hypermarket management. It acts as a centralized point for handling everything from inventory tracking and order processing to employee KPI monitoring.",
        whatItDoes: [
          "Manages product inventory and tracks stock levels.",
          "Generates and prints professional PDF receipts for orders.",
          "Provides an interactive sales analytics dashboard with charts.",
          "Monitors employee KPIs, roles, and performance metrics."
        ],
        objective: "To streamline hypermarket operations and provide a centralized, efficient management tool for store administrators and sales clerks.",
        learningGoals: "Mastering JavaFX for complex UIs, applying MVC architecture in Java, integrating PDF generation, and handling data persistence.",
        features: [
          "Secure Admin & User Dashboards",
          "Inventory & Product Management System",
          "Sales & Order Tracking with interactive Bar/Pie charts",
          "PDF Receipt Generation via iText",
          "Employee Directory & KPI Tracking"
        ],
        technologies: {
          languages: "Java, CSS",
          frameworks: "JavaFX",
          tools: "Maven, iText (PDF), SceneBuilder"
        },
        results: "Successfully delivered a feature-rich, modular desktop application with a clean, responsive user interface.",
        performance: "Highly responsive UI with optimized data rendering for charts and tables.",
        workedWell: "JavaFX CSS styling allowed for a highly customized and modern look. The MVC separation kept the codebase maintainable.",
        toImprove: "Transitioning from file-based data storage to a robust relational database (e.g., PostgreSQL or MySQL) for larger datasets.",
        impact: "Empowers store managers to handle daily operations, track sales trends, and manage employees from a single secure application."
      }
    },
    {
      id: "itinerary",
      title: "Itinerary Planner",
      year: "2024",
      shortDesc: "A comprehensive PHP MVC web application designed for seamless group travel coordination.",
      tags: ["PHP", "Tailwind", "Docker", "MySQL"],
      repo: "https://github.com/hanamabdelhamid/itinerary-planner",
      link: "https://github.com/hanamabdelhamid/itinerary-planner",
      details: {
        summary: "A powerful PHP-based web application designed to eliminate the hassle of group travel coordination. It centralizes trip details, shared expenses, polling, and itineraries into one platform.",
        whatItDoes: [
          "Tracks and splits shared group expenses automatically.",
          "Provides an activity polling system to decide on trip plans.",
          "Manages a centralized group inventory list.",
          "Stores secure emergency contact information for all travelers."
        ],
        objective: "To solve the logistical nightmare of group travel by providing a single source of truth for expenses, schedules, and decisions.",
        learningGoals: "Building a custom PHP MVC framework from scratch, implementing containerized deployment with Docker, and integrating modern Tailwind CSS styling without frontend frameworks.",
        features: [
          "User Authentication & Profile Management",
          "Trip & Member Management",
          "Automated Expense Splitting & Settlement tracking",
          "Interactive Activity Polling System",
          "Group Inventory & Packing Lists"
        ],
        technologies: {
          languages: "PHP, JavaScript, HTML, CSS",
          frameworks: "Custom MVC Framework, Tailwind CSS",
          tools: "Docker, Docker Compose, MySQL, Composer"
        },
        results: "Created a fully functional, monolithic web app that effectively handles complex relational data like split expenses and votes.",
        performance: "Fast server-side rendering and efficient database queries using PDO.",
        workedWell: "The custom MVC architecture kept the business logic cleanly separated from the views. Docker Compose made local setup seamless.",
        toImprove: "Integrating a frontend framework like React or Vue for more dynamic UI interactions and real-time updates without page reloads.",
        impact: "Travelers can organize trips transparently, preventing disputes over shared expenses and missed schedules."
      }
    },
    {
      id: "balancebounds",
      title: "Balance Bounds",
      year: "2024",
      shortDesc: "A modern financial accounting application built to automate journal entries and financial statement generation.",
      tags: ["Python", "Streamlit", "Pandas"],
      repo: "https://github.com/abdallahrali/balancebounds",
      link: "https://balancebounds.streamlit.app",
      details: {
        summary: "An interactive, web-based financial accounting application built with Python and Streamlit. It automates the generation of core financial statements from basic journal entries.",
        whatItDoes: [
          "Records and validates double-entry journal transactions.",
          "Automatically generates a real-time Trial Balance.",
          "Compiles automated Income Statements and Balance Sheets.",
          "Manages a dynamic Chart of Accounts."
        ],
        objective: "To simplify the accounting cycle and financial reporting process for small businesses, freelancers, or accounting students.",
        learningGoals: "Advanced data manipulation with Pandas, building reactive web interfaces using Streamlit, and codifying accounting principles into programmable logic.",
        features: [
          "Interactive Financial Dashboard",
          "Automated Ledger & Journal Entry Validation",
          "Real-time Trial Balance Calculation",
          "Dynamic Income Statement & Balance Sheet Generation",
          "Data import/export via CSV and JSON"
        ],
        technologies: {
          languages: "Python",
          frameworks: "Streamlit",
          tools: "Pandas, JSON/CSV"
        },
        results: "Built a robust accounting engine that guarantees balanced entries and accurately flows data through the entire accounting cycle.",
        performance: "Instantly recalculates and renders complex financial statements upon new entries.",
        workedWell: "Streamlit's reactive data flow paired perfectly with Pandas for instantaneous financial reporting.",
        toImprove: "Adding support for multi-user authentication and migrating from local CSV/JSON storage to a secure cloud database.",
        impact: "Dramatically reduces manual accounting errors, saving hours of manual calculation during month-end closing procedures."
      }
    },
    {
      id: "afkbot",
      title: "AFK Bot & Live Tracker",
      year: "2024",
      shortDesc: "A real-time Node.js application utilizing WebSockets for live chat, GPS location tracking, and bot control.",
      tags: ["Node.js", "Socket.io", "JS", "Maps API"],
      repo: "https://github.com/abdallahrali/afk-bot-1",
      link: "https://github.com/abdallahrali/afk-bot-1",
      details: {
        summary: "A dynamic real-time Node.js application that provides a centralized command center for monitoring and controlling an AFK bot, featuring live GPS tracking and bidirectional chat.",
        whatItDoes: [
          "Enables real-time remote control of a bot.",
          "Tracks and visualizes GPS location live on a map interface.",
          "Provides a live chat interface for real-time communication.",
          "Monitors bot status and connection health."
        ],
        objective: "To build a low-latency remote control and tracking interface for an automated bot, ensuring constant visibility of its status and location.",
        learningGoals: "Mastering WebSocket communication, implementing real-time geolocation mapping, and building event-driven Node.js architectures.",
        features: [
          "Real-time Chat Application",
          "Live GPS Map Integration",
          "Remote Command & Control Panel",
          "Live Connection & Status Updates",
          "Event-driven Architecture"
        ],
        technologies: {
          languages: "JavaScript, HTML, CSS",
          frameworks: "Node.js, Express",
          tools: "Socket.io, Leaflet/Map APIs"
        },
        results: "Achieved reliable, low-latency bidirectional communication between the client interface and the server.",
        performance: "Maintains real-time updates with sub-100ms latency for chat and command execution.",
        workedWell: "Socket.io's event-based model made it extremely intuitive to handle real-time commands and location broadcasts.",
        toImprove: "Enhancing the UI design and adding more robust error handling and auto-reconnection logic for unstable networks.",
        impact: "Allows users to securely monitor and control physical or virtual bots remotely from any browser, ensuring safety and operational efficiency."
      }
    }
  ]
};

const CodeforcesIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="14" width="4" height="7" rx="1" />
    <rect x="10" y="9" width="4" height="12" rx="1" />
    <rect x="17" y="3" width="4" height="18" rx="1" />
  </svg>
);

const LeetCodeIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 18l-4-4 4-4M8 6l-4 4 4 4" />
  </svg>
);

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Styling Constants (Brutalist Theme)
  const theme = {
    bg: "bg-[#f9f9f9]",
    text: "text-[#1a1c1c]",
    border: "border-[3px] border-[#1b1b1b]",
    accent: "bg-[#ccff00]",
    surface: "bg-[#ffffff]",
    dark: "bg-[#1b1b1b]",
    darkText: "text-[#ffffff]",
    shadow: "shadow-[6px_6px_0px_0px_#1b1b1b]",
    hover: "hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_0px_#1b1b1b] transition-all duration-200",
    active: "active:translate-y-0 active:translate-x-0 active:shadow-none"
  };

  const gridBackground = {
    backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)',
    backgroundSize: '24px 24px'
  };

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
      // Wait for DOM to update then scroll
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
    return (
      <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans`} style={gridBackground}>
        {/* Simplified Header for Project View */}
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
          {/* Project Header */}
          <div className={`mb-12 ${theme.surface} ${theme.border} p-6 md:p-10 ${theme.shadow} relative overflow-hidden`}>
            <div className={`absolute top-0 right-0 w-32 h-32 ${theme.accent} border-l-[3px] border-b-[3px] border-[#1b1b1b] transform translate-x-16 -translate-y-16 rotate-45`}></div>
            
            <div className="flex justify-between items-start mb-6 border-b-[3px] border-[#1b1b1b] pb-6 relative z-10">
              <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter max-w-2xl leading-tight">
                {selectedProject.title}
              </h1>
              <span className={`${theme.dark} ${theme.darkText} px-3 py-1 font-mono text-sm font-bold ml-4 shrink-0`}>
                {selectedProject.year}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 mb-8 relative z-10">
              <a href={selectedProject.repo} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 px-5 py-3 ${theme.surface} ${theme.border} font-bold uppercase tracking-wider text-sm ${theme.hover}`}>
                <Github size={18} /> SOURCE_CODE
              </a>
              {selectedProject.link && (
                <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 px-5 py-3 ${theme.accent} ${theme.border} font-bold uppercase tracking-wider text-sm ${theme.hover}`}>
                  <ArrowUpRight size={18} /> DEPLOYMENT
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-2 relative z-10">
              {selectedProject.tags.map((tag, i) => (
                <span key={i} className={`font-mono text-xs font-bold ${theme.surface} border-[2px] border-[#1b1b1b] px-3 py-1 uppercase`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Detailed Content Brutalist Sections */}
          <div className="space-y-12">
            
            {/* Summary */}
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                <span className={`w-4 h-4 ${theme.accent} border-[2px] border-[#1b1b1b] inline-block`}></span>
                SUMMARY
              </h2>
              <div className={`${theme.surface} ${theme.border} p-6 text-lg leading-relaxed shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                {selectedProject.details.summary}
              </div>
            </section>

            {/* What It Does */}
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                <span className={`w-4 h-4 ${theme.dark} border-[2px] border-[#1b1b1b] inline-block`}></span>
                SYSTEM FUNCTIONS
              </h2>
              <div className={`${theme.surface} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                <ul className="space-y-3">
                  {selectedProject.details.whatItDoes.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-lg">
                      <span className="text-[#ccff00] font-black text-xl mt-[-2px]">▹</span> 
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Objective & Goals */}
            <section className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                  <span className={`w-3 h-3 bg-red-500 border-[2px] border-[#1b1b1b] inline-block`}></span>
                  CORE OBJECTIVE
                </h2>
                <div className={`${theme.surface} ${theme.border} p-6 h-full shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                  <p className="text-lg">{selectedProject.details.objective}</p>
                </div>
              </div>
              <div>
                <h2 className="text-xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                  <span className={`w-3 h-3 bg-blue-400 border-[2px] border-[#1b1b1b] inline-block`}></span>
                  LEARNING GOALS
                </h2>
                <div className={`${theme.surface} ${theme.border} p-6 h-full shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                  <p className="text-lg">{selectedProject.details.learningGoals}</p>
                </div>
              </div>
            </section>

            {/* Features & Tech */}
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                <span className={`w-4 h-4 ${theme.accent} border-[2px] border-[#1b1b1b] inline-block`}></span>
                ARCHITECTURE & FEATURES
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className={`${theme.surface} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b]`}>
                  <h3 className="font-bold uppercase border-b-[2px] border-[#1b1b1b] pb-2 mb-4">Key Features</h3>
                  <ul className="space-y-2">
                    {selectedProject.details.features.map((feature, i) => (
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
                      <span className="font-bold">{selectedProject.details.technologies.languages}</span>
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold uppercase bg-gray-200 px-2 py-1 border border-[#1b1b1b] mr-2">Frameworks</span>
                      <span className="font-bold">{selectedProject.details.technologies.frameworks}</span>
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold uppercase bg-gray-200 px-2 py-1 border border-[#1b1b1b] mr-2">Tools</span>
                      <span className="font-bold">{selectedProject.details.technologies.tools}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Results & Impact */}
            <section>
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-4 flex items-center gap-3">
                <span className={`w-4 h-4 ${theme.dark} border-[2px] border-[#1b1b1b] inline-block`}></span>
                METRICS & IMPACT
              </h2>
              <div className={`${theme.dark} ${theme.darkText} ${theme.border} p-6 shadow-[4px_4px_0px_0px_#1b1b1b] space-y-6`}>
                <div className="border-b border-gray-600 pb-4">
                  <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>Performance Summary</h4>
                  <p>{selectedProject.details.performance}</p>
                </div>
                <div className="border-b border-gray-600 pb-4">
                  <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>What Worked Well</h4>
                  <p>{selectedProject.details.workedWell}</p>
                </div>
                <div className="border-b border-gray-600 pb-4">
                  <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>Areas for Improvement</h4>
                  <p>{selectedProject.details.toImprove}</p>
                </div>
                <div>
                  <h4 className={`text-[#ccff00] font-mono font-bold text-sm uppercase mb-2`}>Real-World Impact</h4>
                  <p className="font-bold text-lg">{selectedProject.details.impact}</p>
                </div>
              </div>
            </section>

          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans`} style={gridBackground}>
      
      {/* Top Navbar */}
      <nav className={`fixed top-0 w-full ${theme.bg} ${theme.border} z-50 shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer" 
              onClick={() => scrollTo('home')}
            >
              <div className={`w-10 h-10 ${theme.accent} ${theme.border} flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_0px_#1b1b1b]`}>
                D_
              </div>
              <div>
                <h1 className="font-black text-xl tracking-tighter uppercase leading-none">{portfolioData.personalInfo.alias}</h1>
                <p className="font-mono text-xs text-gray-600 font-bold mt-1">{portfolioData.personalInfo.version}</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {[
                { id: 'home', label: 'SYS_HOME', icon: Home },
                { id: 'projects', label: 'PROJECTS', icon: Terminal },
                { id: 'skills', label: 'ARSENAL', icon: Code2 },
                { id: 'experience', label: 'HISTORY', icon: Briefcase }
              ].map((item) => (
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
                className={`ml-4 ${theme.accent} ${theme.border} ${theme.shadow} ${theme.hover} ${theme.active} px-6 py-2 font-black uppercase text-sm flex items-center gap-2`}
              >
                HIRE_ME <ArrowRight size={16} />
              </a>
            </div>

            {/* Mobile Menu Button */}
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

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden ${theme.bg} border-t-[3px] border-[#1b1b1b] absolute w-full left-0 p-4 shadow-xl flex flex-col gap-4`}>
             {[
                { id: 'home', label: 'SYS_HOME' },
                { id: 'projects', label: 'PROJECTS' },
                { id: 'skills', label: 'ARSENAL' },
                { id: 'experience', label: 'HISTORY' }
              ].map((item) => (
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

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 flex flex-col gap-24">
        
        <section id="home" className="pt-10 md:pt-20 pb-10 border-b-[3px] border-[#1b1b1b] relative">
          <div className="absolute top-0 right-0 p-3 bg-[#1b1b1b] text-[#ccff00] font-mono text-xs font-bold border-l-[3px] border-b-[3px] border-[#1b1b1b] hidden md:block">
            SYS_STATUS: ONLINE
          </div>
          
          <h2 className="text-5xl md:text-[80px] font-black uppercase max-w-5xl tracking-tighter leading-[0.9] mb-8">
            Building <span className={`inline-block ${theme.accent} px-2 border-[3px] border-[#1b1b1b] shadow-[6px_6px_0px_0px_#1b1b1b] transform -rotate-2 ml-2 mb-2 md:mb-0`}>Scalable</span> Systems with Raw Power.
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
              Tech Arsenal
            </button>
          </div>
        </section>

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

        <section className={`bg-[#1b1b1b] ${theme.border} p-6 md:p-10 relative overflow-hidden mb-12 shadow-[8px_8px_0px_0px_#1b1b1b]`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ccff00] opacity-10 rounded-full blur-3xl"></div>
          
          <div className="flex items-center gap-2 mb-6 border-b border-gray-700 pb-4">
            <div className="w-3 h-3 rounded-full bg-red-500 border border-black"></div>
            <div className="w-3 h-3 rounded-full bg-[#ccff00] border border-black"></div>
            <div className="w-3 h-3 rounded-full bg-blue-400 border border-black"></div>
            <span className="font-mono text-xs text-gray-400 ml-4">init_connection.sh</span>
          </div>
          
          <pre className="font-mono text-sm md:text-base text-[#ccff00] overflow-x-auto"><code>
<span className="text-red-400">const</span> <span className="text-blue-300">Developer</span> = {'{'}
  name: <span className="text-gray-300">"{portfolioData.personalInfo.name}"</span>,
  status: <span className="text-gray-300">"Available for new projects"</span>,
  focus: [<span className="text-gray-300">"System Architecture"</span>, <span className="text-gray-300">"Performance"</span>, <span className="text-gray-300">"UX"</span>],
  
  execute: <span className="text-red-400">function</span>() {'{'}
    <span className="text-blue-300">return</span> <span className="text-gray-300">"Building robust solutions..."</span>;
  {'}'}
{'}'};

<span className="text-gray-500">// Initialize connection</span>
Developer.execute();
          </code></pre>
        </section>

      </main>

      <footer className={`${theme.dark} text-[#ffffff] border-t-[3px] border-[#1b1b1b] py-8`}>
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

    </div>
  );
};

export default Portfolio;
