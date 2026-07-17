export const portfolioData = {
  personalInfo: {
    name: "Abdallah Ali",
    alias: "SOFTWARE_ENGINEER",
    version: "",
    role: "Software Engineer",
    tagline: "Building Scalable and Efficient Systems.",
    description:
      "Computer Science student with a strong background in algorithms, data structures, and mathematics. Experienced in mentoring, leadership, and competitive programming. Skilled in C++, Python, SQL, and building scalable data pipelines.",
    email: "abdallahrali@proton.me",
    phone: "+20 112 901 2900",
    location: "Cairo, Egypt",
    socials: {
      github: "https://github.com/abdallahrali",
      linkedin: "https://www.linkedin.com/in/abdallahrali/",
      leetcode: "https://leetcode.com/u/rodexx",
      codeforces: "https://codeforces.com/profile/Boody.",
    },
  },
  experience: [
    {
      id: "exp-1",
      title: "Data Engineer Intern",
      company: "DEPI Program",
      date: "June - Dec 2025",
      description:
        "Completed 6-month government-sponsored internship focusing on scalable data pipelines and big data processing. Designing and deploying ETL/ELT pipelines using Azure Data Factory, Apache Airflow, and PySpark, processing over 500,000 rows of data. Optimizing SQL queries in Azure Synapse Analytics and MySQL, improving performance by up to 65%.",
    },
  ],
  leadership: [
    {
      id: "lead-1",
      title: "Co-founder and Student Mentor",
      company: "Egypt2USA Discord Community",
      date: "June 2023 - September 2024",
      description:
        "Co-founded a supportive Discord community with over 2000 members to guide Egyptian students applying to U.S. and international universities. Led initiatives to share resources on applications, financial aid, and standardized test preparation.",
    },
    {
      id: "lead-2",
      title: "Calculus Instructor and Mentor",
      company: "Math and Physics Club – STEM High School",
      date: "January 2023 - September 2023",
      description:
        "Instructed 45 sophomore students in Calculus and Physics. Guided students to achieve top 3 national ranks in the Online Physics Brawl and top placements in international competitions like IPhR and BPhO.",
    },
  ],
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Computer Science",
      institution: "Helwan University",
      year: "Expected June 2028",
      details:
        "Relevant Coursework: Software Engineering, OOP, Data Structures & Algorithms, Operating Systems, Networks, Discrete Mathematics.",
    },
  ],
  skills: {
    languages: ["Python", "C++", "C", "SQL", "HTML/CSS", "JavaScript", "PHP", "Java"],
    technologies: [
      "Linux",
      "Docker",
      "CI/CD",
      "Pandas / NumPy",
      "Maven",
      "Node.js",
      "Streamlit",
    ],
    concepts: [
      "Data Structures & Algorithms (DSA)",
      "Problem Solving",
      "Object-Oriented Programming (OOP)",
      "Database Systems",
      "System Design",
      "Software Testing",
      "Deployment",
      "Web Scraping",
      "Competitive Programming",
    ],
    tools: ["Git & GitHub", "VS Code", "Azure", "Google Colab", "Apache", "Excel"],
  },
  projects: [
    {
      id: "hypermarket",
      title: "Hypermarket Management System",
      year: "2023",
      shortDesc:
        "A robust JavaFX desktop application for managing hypermarket operations and tracking KPIs.",
      tags: ["Java", "JavaFX", "Maven", "SQL"],
      repo: "https://github.com/mohammedrattia/hypermarket-management-system",
      link: "https://github.com/mohammedrattia/hypermarket-management-system/releases",
      details: {
        summary:
          "A comprehensive JavaFX desktop application tailored for hypermarket management. It acts as a centralized point for handling everything from inventory tracking and order processing to employee KPI monitoring.",
        whatItDoes: [
          "Manages product inventory and tracks stock levels.",
          "Generates and prints professional PDF receipts for orders.",
          "Provides an interactive sales analytics dashboard with charts.",
          "Monitors employee KPIs, roles, and performance metrics.",
        ],
        objective:
          "To streamline hypermarket operations and provide a centralized, efficient management tool for store administrators and sales clerks.",
        learningGoals:
          "Mastering JavaFX for complex UIs, applying MVC architecture in Java, integrating PDF generation, and handling data persistence.",
        features: [
          "Secure Admin & User Dashboards",
          "Inventory & Product Management System",
          "Sales & Order Tracking with interactive Bar/Pie charts",
          "PDF Receipt Generation via iText",
          "Employee Directory & KPI Tracking",
        ],
        technologies: {
          languages: "Java, CSS",
          frameworks: "JavaFX",
          tools: "Maven, iText (PDF), SceneBuilder",
        },
        results:
          "Successfully delivered a feature-rich, modular desktop application with a clean, responsive user interface.",
        performance:
          "Highly responsive UI with optimized data rendering for charts and tables.",
        workedWell:
          "JavaFX CSS styling allowed for a highly customized and modern look. The MVC separation kept the codebase maintainable.",
        toImprove:
          "Transitioning from file-based data storage to a robust relational database (e.g., PostgreSQL or MySQL) for larger datasets.",
        impact:
          "Empowers store managers to handle daily operations, track sales trends, and manage employees from a single secure application.",
      },
    },
    {
      id: "itinerary",
      title: "Itinerary Planner",
      year: "2024",
      shortDesc:
        "A comprehensive PHP MVC web application designed for seamless group travel coordination.",
      tags: ["PHP", "Tailwind", "Docker", "MySQL"],
      repo: "https://github.com/hanamabdelhamid/itinerary-planner",
      link: "https://github.com/hanamabdelhamid/itinerary-planner",
      details: {
        summary:
          "A powerful PHP-based web application designed to eliminate the hassle of group travel coordination. It centralizes trip details, shared expenses, polling, and itineraries into one platform.",
        whatItDoes: [
          "Tracks and splits shared group expenses automatically.",
          "Provides an activity polling system to decide on trip plans.",
          "Manages a centralized group inventory list.",
          "Stores secure emergency contact information for all travelers.",
        ],
        objective:
          "To solve the logistical nightmare of group travel by providing a single source of truth for expenses, schedules, and decisions.",
        learningGoals:
          "Building a custom PHP MVC framework from scratch, implementing containerized deployment with Docker, and integrating modern Tailwind CSS styling without frontend frameworks.",
        features: [
          "User Authentication & Profile Management",
          "Trip & Member Management",
          "Automated Expense Splitting & Settlement tracking",
          "Interactive Activity Polling System",
          "Group Inventory & Packing Lists",
        ],
        technologies: {
          languages: "PHP, JavaScript, HTML, CSS",
          frameworks: "Custom MVC Framework, Tailwind CSS",
          tools: "Docker, Docker Compose, MySQL, Composer",
        },
        results:
          "Created a fully functional, monolithic web app that effectively handles complex relational data like split expenses and votes.",
        performance:
          "Fast server-side rendering and efficient database queries using PDO.",
        workedWell:
          "The custom MVC architecture kept the business logic cleanly separated from the views. Docker Compose made local setup seamless.",
        toImprove:
          "Integrating a frontend framework like React or Vue for more dynamic UI interactions and real-time updates without page reloads.",
        impact:
          "Travelers can organize trips transparently, preventing disputes over shared expenses and missed schedules.",
      },
    },
    {
      id: "balancebounds",
      title: "Balance Bounds",
      year: "2024",
      shortDesc:
        "A modern financial accounting application built to automate journal entries and financial statement generation.",
      tags: ["Python", "Streamlit", "Pandas"],
      repo: "https://github.com/abdallahrali/balancebounds",
      link: "https://balancebounds.streamlit.app",
      details: {
        summary:
          "An interactive, web-based financial accounting application built with Python and Streamlit. It automates the generation of core financial statements from basic journal entries.",
        whatItDoes: [
          "Records and validates double-entry journal transactions.",
          "Automatically generates a real-time Trial Balance.",
          "Compiles automated Income Statements and Balance Sheets.",
          "Manages a dynamic Chart of Accounts.",
        ],
        objective:
          "To simplify the accounting cycle and financial reporting process for small businesses, freelancers, or accounting students.",
        learningGoals:
          "Advanced data manipulation with Pandas, building reactive web interfaces using Streamlit, and codifying accounting principles into programmable logic.",
        features: [
          "Interactive Financial Dashboard",
          "Automated Ledger & Journal Entry Validation",
          "Real-time Trial Balance Calculation",
          "Dynamic Income Statement & Balance Sheet Generation",
          "Data import/export via CSV and JSON",
        ],
        technologies: {
          languages: "Python",
          frameworks: "Streamlit",
          tools: "Pandas, JSON/CSV",
        },
        results:
          "Built a robust accounting engine that guarantees balanced entries and accurately flows data through the entire accounting cycle.",
        performance:
          "Instantly recalculates and renders complex financial statements upon new entries.",
        workedWell:
          "Streamlit's reactive data flow paired perfectly with Pandas for instantaneous financial reporting.",
        toImprove:
          "Adding support for multi-user authentication and migrating from local CSV/JSON storage to a secure cloud database.",
        impact:
          "Dramatically reduces manual accounting errors, saving hours of manual calculation during month-end closing procedures.",
      },
    },
    {
      id: "afkbot",
      title: "AFK Bot & Live Tracker",
      year: "2024",
      shortDesc:
        "A real-time Node.js application utilizing WebSockets for live chat, GPS location tracking, and bot control.",
      tags: ["Node.js", "Socket.io", "JS", "Maps API"],
      repo: "https://github.com/abdallahrali/afk-bot-1",
      link: "https://github.com/abdallahrali/afk-bot-1",
      details: {
        summary:
          "A dynamic real-time Node.js application that provides a centralized command center for monitoring and controlling an AFK bot, featuring live GPS tracking and bidirectional chat.",
        whatItDoes: [
          "Enables real-time remote control of a bot.",
          "Tracks and visualizes GPS location live on a map interface.",
          "Provides a live chat interface for real-time communication.",
          "Monitors bot status and connection health.",
        ],
        objective:
          "To build a low-latency remote control and tracking interface for an automated bot, ensuring constant visibility of its status and location.",
        learningGoals:
          "Mastering WebSocket communication, implementing real-time geolocation mapping, and building event-driven Node.js architectures.",
        features: [
          "Real-time Chat Application",
          "Live GPS Map Integration",
          "Remote Command & Control Panel",
          "Live Connection & Status Updates",
          "Event-driven Architecture",
        ],
        technologies: {
          languages: "JavaScript, HTML, CSS",
          frameworks: "Node.js, Express",
          tools: "Socket.io, Leaflet/Map APIs",
        },
        results:
          "Achieved reliable, low-latency bidirectional communication between the client interface and the server.",
        performance:
          "Maintains real-time updates with sub-100ms latency for chat and command execution.",
        workedWell:
          "Socket.io's event-based model made it extremely intuitive to handle real-time commands and location broadcasts.",
        toImprove:
          "Enhancing the UI design and adding more robust error handling and auto-reconnection logic for unstable networks.",
        impact:
          "Allows users to securely monitor and control physical or virtual bots remotely from any browser, ensuring safety and operational efficiency.",
      },
    },
  ],
};
