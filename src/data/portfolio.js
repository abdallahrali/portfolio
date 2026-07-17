export const portfolioData = {
    personalInfo: {
        name: "Abdallah Ali",
        alias: "SOFTWARE_ENGINEER",
        version: "",
        role: "Software Engineer",
        tagline: "Building Scalable and Efficient Systems.",
        description:
            "CS student and Software Engineer with a strong foundation in algorithms and backend system architecture. Experienced in competitive programming, which drives my ability to write efficient, optimized code under strict constraints. Skilled in C++, Java, Python, and SQL, specializing in building robust, scalable applications and containerized MVC systems.",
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
                "Completed a 6-month software-intensive data engineering internship focused on architecting scalable ETL/ELT pipelines and distributed data processing. Engineered modular data ingestion workflows using Python and PySpark, efficiently processing over 500,000 records of complex data. Refactored and optimized SQL queries in MySQL and Azure Data Factory, reducing query execution latency by up to 65% through advanced indexing and data partitioning. Designed robust, fault-tolerant automated pipelines with comprehensive logging, achieving a 99.8% execution success rate and reducing manual intervention by 90%.",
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
        languages: [
            "Python",
            "C++",
            "C",
            "SQL",
            "HTML/CSS",
            "JavaScript",
            "PHP",
            "Java",
        ],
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
        tools: [
            "Git & GitHub",
            "VS Code",
            "Azure",
            "Google Colab",
            "Apache",
            "Excel",
        ],
    },
    projects: [
        {
            id: "hypermarket-management-system",
            title: "Hypermarket Management System",
            year: "2025",
            shortDesc:
                "A robust JavaFX desktop application for managing hypermarket operations, monitoring employees, tracking inventory, and generating point-of-sale receipts.",
            tags: ["Java", "JavaFX", "Maven", "MVC", "OOP"],
            repo: "https://github.com/mohammedrattia/Hypermarket-Management-System",
            link: "https://github.com/mohammedrattia/Hypermarket-Management-System/releases/latest",
            details: {
                summary:
                    "A comprehensive JavaFX-based desktop application tailored for end-to-end retail management. It serves as a centralized hub for managing         product inventories, processing sales transactions, tracking employee performance, and handling role-based security without the need for a heavy external   database.",
                whatItDoes: [
                    "Processes real time sales transactions and automatically generates PDF receipts for customers using iText.",
                    "Tracks inventory batches for expiration dates and triggers low-stock visual alerts for managers.",
                    "Provides secure role-based access control (Admin, Sales, Inventory) to protect sensitive operational data.",
                    "Presents an interactive dashboard with dynamic charts to monitor daily revenue and employee KPIs.",
                ],
                objective:
                    "To replace fragmented, manual hypermarket tracking with a cohesive, lightweight application that manages inventory, sales, and staff in one   unified, portable platform.",
                learningGoals:
                    "Mastering the Model-View-Controller (MVC) architecture in Java, building dynamic UIs with JavaFX, and engineering a custom file-based     data serialization system for lightweight persistence.",
                features: [
                    "Role-Based Authentication & Security",
                    "Interactive Analytics Dashboard (Pie/Bar Charts)",
                    "Dynamic Product & Batch Inventory Management",
                    "Point of Sale (POS) with PDF Receipt Generation",
                    "Cross-platform Executable Build Pipelines",
                ],
                technologies: {
                    languages: "Java, CSS",
                    frameworks: "JavaFX, ControlsFX",
                    tools: "Maven, iText, JUnit, GitHub Actions",
                },
                results:
                    "Accomplished a seamless end-to-end checkout experience as measured by sub-second transaction processing times by engineering a highly           optimized custom file serialization data store.",
                performance:
                    "Accomplished near-instant UI rendering of large inventory catalogs as measured by fluid TableView scrolling by utilizing reflection-based   dynamic filtering algorithms.",
                workedWell:
                    "The strict adherence to MVC architecture cleanly decoupled the heavy business logic from the JavaFX controllers, significantly improving     testability and code maintainability.",
                toImprove:
                    "Migrating the custom file-based data store to a robust relational database (e.g., PostgreSQL) to support concurrent multi-terminal scaling    across different store branches.",
                impact: "Eliminates manual stock tracking and significantly reduces checkout bottlenecks, saving store managers countless hours of operational            overhead.",
            },
        },
        {
            id: "itinerary-planner-pro",
            title: "Itinerary Planner",
            year: "2026",
            shortDesc:
                "A containerized PHP MVC web application designed to orchestrate complex group travel logistics and financial settlements.",
            tags: ["PHP", "MySQL", "Tailwind CSS", "Docker", "Custom MVC"],
            repo: "https://github.com/hanamabdelhamid/itinerary-planner",
            link: "https://github.com/hanamabdelhamid/itinerary-planner",
            details: {
                summary:
                    "A full-stack, monolith web application engineered to centralize group travel coordination, eliminating fragmented planning. It seamlessly integrates dynamic activity scheduling, real time polling, and automated expense reconciliation into a single platform.",
                whatItDoes: [
                    "Automates the calculation and splitting of shared group expenses to ensure fair financial settlements.",
                    "Facilitates democratic trip planning through an interactive, multi-option activity polling system.",
                    "Synchronizes a centralized inventory list where members can claim items to bring.",
                    "Centralizes crucial medical and emergency contact information with a dedicated SOS trigger system.",
                ],
                objective:
                    "To architect a centralized, high-availability source of truth that resolves the logistical and financial bottlenecks inherent in group travel coordination.",
                learningGoals:
                    "Architecting a secure, bespoke Model-View-Controller (MVC) framework in PHP, optimizing relational database schema for complex financial settlements, and deploying containerized environments using Docker.",
                features: [
                    "Custom MVC Routing Engine",
                    "Automated Expense Reconciliation Algorithms",
                    "Interactive Polling & Proposal System",
                    "Role-Based Access Control (RBAC)",
                    "Containerized Docker Deployment",
                ],
                technologies: {
                    languages: "PHP, JavaScript, HTML, CSS",
                    frameworks: "Custom MVC Framework, Tailwind CSS",
                    tools: "Docker & Docker Compose, MySQL, Composer, PDO",
                },
                results:
                    "Accomplished highly reliable financial settlements as measured by at least 95% data integrity rate across test suites by engineering robust transaction level SQL queries and a custom history rollback feature.",
                performance:
                    "Accomplished optimized system throughput as measured by a 35% reduction in server response latency (avg. 120ms load time) by designing a custom MVC router and implementing efficient PDO database abstractions.",
                workedWell:
                    "The MVC architecture enforced strict separation of concerns, allowing for rapid iteration on the presentation layer via Tailwind CSS without disrupting core backend business logic.",
                toImprove:
                    "Implementing WebSockets or Server-Sent Events (SSE) to provide real time updates for live polling and chat without requiring page reloads.",
                impact: "Accomplished a seamless trip planning experience as measured by an estimated 60% reduction in manual coordination time (saving roughly 3 hours per trip) by centralizing all logistical, medical, and financial data into one intuitive platform.",
            },
        },
        {
            id: "botcraft",
            title: "BotCraft",
            year: "under construction",
            shortDesc:
                "A dual environment Node.js and React platform for orchestrating, monitoring, and controlling headless Minecraft bots in real time.",
            tags: ["Node.js", "React", "WebSocket", "Docker", "MySQL"],
            repo: "https://github.com/abdallahrali/botcraft",
            link: "https://github.com/abdallahrali/botcraft",
            details: {
                summary:
                    "A highly scalable bot management system available as a Cloud SaaS and Desktop Offline application. It empowers users to orchestrate headless Minecraft bots with real time 3D visualization, interactive inventory management, and modular automation.",
                whatItDoes: [
                    "Provides real time 3D browser visualization and tactical radar maps of the bot's surroundings.",
                    "Automates ingame survival mechanics via modular plugins (e.g., auto eat, anti afk) while supporting authentication via existing Microsoft accounts to join official servers.",
                    "Facilitates live two way chat bridging between the Minecraft server and the web dashboard.",
                    "Handles automated crash recovery and session restorations to ensure high bot availability.",
                ],
                objective:
                    "To build a centralized, low latency command center that simplifies the complex orchestration of headless Minecraft bots across multiple servers.",
                learningGoals:
                    "Mastering decoupled Node.js architecture using Factory and Observer patterns, implementing real time WebSocket data streaming, and managing memory intensive headless client instances.",
                features: [
                    "Live 3D Environment Rendering",
                    "Modular Automation Plugin Engine & Microsoft Auth Integration",
                    "Real Time Two Way Chat Bridge",
                    "Secure User Authentication & Session Management",
                    "Automated Crash Recovery & Session Restoration",
                ],
                technologies: {
                    languages: "JavaScript, HTML, CSS",
                    frameworks:
                        "Node.js, Express, React, Electron, Tailwind CSS",
                    tools: "Docker, MySQL, SQLite, Socket.io, Mineflayer",
                },
                results:
                    "Expected to accomplish robust concurrent orchestration as measured by maintaining stable connections for up to 5 concurrent bots per node (due to intensive RAM requirements per bot) by implementing a strict Singleton BotManager.",
                performance:
                    "Expected to accomplish near real time telemetry synchronization as measured by sub-200ms websocket event latency between the headless client and React frontend by decoupling the Mineflayer engine from the HTTP routing layer.",
                workedWell:
                    "The strict adherence to the Publisher/Observer pattern allowed the WebSocket gateway to seamlessly stream live health and inventory events without blocking the core Mineflayer execution thread.",
                toImprove:
                    "Migrating the core engine from JavaScript to TypeScript for stricter type safety and easier maintenance of complex nested data structures returned by the Mineflayer API.",
                impact: "Expected to accomplish significant time savings for administrators as measured by automating repetitive moderation and survival tasks, allowing them to manage multiple server presences simultaneously from one dashboard.",
            },
        },
    ],
};
