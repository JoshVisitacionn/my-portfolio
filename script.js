/* =========================================================
   Josh F. Visitacion — Portfolio scripts
   1) EDIT HERE: SITE_CONFIG, PROJECTS, CERTIFICATES, SKILLS, ACHIEVEMENT_GROUPS
   2) Behaviour: nav, reveal, filtering, dialog, form
   ========================================================= */

document.documentElement.classList.add("js");

/* ---------------------------------------------------------
   1A. SITE CONFIG — paste your real links here.
   Leave a value as "" and its button shows a "not added yet"
   message instead of linking to a made-up address.
   --------------------------------------------------------- */
const SITE_CONFIG = {
  pksPublicationUrl: "pks-publication.html",   // e.g. "https://your-pks-site.example/"  → "View Publication Page" button
  technicalHubUrl: "https://joshvisitacion-pks-publication-and.vercel.app/index.html#",     // e.g. "https://your-blog.example/"      → "Explore Technical Knowledge Hub" button
  email: "joshvisitacion3@gmail.com",               // e.g. "name@example.com"
  github: "",              // e.g. "https://github.com/your-username"
  linkedin: "",            // e.g. "https://www.linkedin.com/in/your-profile/"
  portraitImage: "images/portrait.jpg",   // e.g. "images/portrait.jpg"
  portraitAlt: "Portrait of Josh F. Visitacion",
  pksCoverImage: ""        // e.g. "images/pks-cover.jpg"
};

/* ---------------------------------------------------------
   1B. PROJECTS — add, remove or reorder freely.
   filters: any of "desktop" | "web" | "mobile" | "academic" | "management"
   links:   caseStudy / repo / live — leave "" until you have them.
            If caseStudy is set, the card button links there
            instead of opening the details dialog.
   image:   e.g. "images/vybora.png" (leave "" for a placeholder)
   Only details you provided are listed; "tech: []" shows a placeholder.
   --------------------------------------------------------- */
const PROJECTS = [
  {
    id: "vybora",
    name: "VyBora",
    category: "Desktop Application",
    filters: ["desktop"],
    icon: "fa-desktop",
    hue: 225,
    description: "A desktop media and entertainment application that brings media browsing, personal content organisation and interactive mini-games into one unified interface.",
    tech: ["Python", "PySide6", "SQLite"],
    features: ["Authentication", "Media Browsing", "Favorites Management", "Playlist Management", "Viewing and Playback History", "Interactive Mini-Games"],
    image: "images/projects/vybora/home.jpg",
    gallery: [
      { src: "images/projects/vybora/login.jpg", alt: "VyBora sign-in screen" },
      { src: "images/projects/vybora/game-library.jpg", alt: "VyBora game library" },
      { src: "images/projects/vybora/favorites.jpg", alt: "VyBora favorites" },
      { src: "images/projects/vybora/playlists.jpg", alt: "VyBora playlists" },
      { src: "images/projects/vybora/popular-games.jpg", alt: "VyBora popular games" }
    ],
    links: { caseStudy: "", repo: "", live: "" }
  },
  {
    id: "smart-class-scheduling",
    name: "Smart Class Scheduling System",
    category: "Web Application · Academic",
    filters: ["web", "academic"],
    icon: "fa-calendar-days",
    hue: 255,
    description: "A web-based academic scheduling system that helps build class timetables by weighing faculty availability, classroom assignments, section requirements and institutional constraints.",
    tech: ["React", "TypeScript", "Node.js", "Supabase", "PostgreSQL"],
    features: ["User Authentication and Role-Based Access", "Faculty Information Management", "Classroom Management", "Section Management", "Academic Scheduling Management", "Scheduling Constraint Management", "Timetable Organisation"],
    image: "images/projects/smart-class-scheduling/dashboard.png",
    gallery: [
      { src: "images/projects/smart-class-scheduling/class-schedule.png", alt: "Class schedule view" },
      { src: "images/projects/smart-class-scheduling/conflicts.png", alt: "Scheduling conflicts view" },
      { src: "images/projects/smart-class-scheduling/professor-availability.png", alt: "Professor availability view" },
      { src: "images/projects/smart-class-scheduling/rooms.png", alt: "Room management view" },
      { src: "images/projects/smart-class-scheduling/architecture-diagram.jpeg", alt: "System architecture diagram" }
    ],
    links: { caseStudy: "", repo: "", live: "" }
  },
  {
    id: "grabs-and-bites",
    name: "Grabs & Bites",
    category: "Mobile Application",
    filters: ["mobile"],
    icon: "fa-utensils",
    hue: 195,
    description: "A Flutter restaurant ordering app covering menu browsing, cart management, checkout and order handling, with admin tools for restaurant operations.",
    tech: ["Flutter", "Dart", "SQLite"],
    features: ["Menu Browsing", "Shopping Cart", "Checkout", "Pickup and Cash on Delivery options", "Admin Features"],
    image: "images/projects/grabs-and-bites/menu.jpg",
    gallery: [
      { src: "images/projects/grabs-and-bites/dashboard.jpg", alt: "Grabs & Bites dashboard" },
      { src: "images/projects/grabs-and-bites/cart.jpg", alt: "Grabs & Bites cart" },
      { src: "images/projects/grabs-and-bites/checkout.jpg", alt: "Grabs & Bites checkout" },
      { src: "images/projects/grabs-and-bites/track-order.jpg", alt: "Grabs & Bites order tracking" },
      { src: "images/projects/grabs-and-bites/order-placed.jpg", alt: "Grabs & Bites order placed confirmation" }
    ],
    links: { caseStudy: "", repo: "", live: "" }
  },
  {
    id: "hrms",
    name: "Human Resource Management System",
    category: "Management System",
    filters: ["management"],
    icon: "fa-users-gear",
    hue: 210,
    description: "A web-based HR system that centralises employee records, departments, recruitment, payroll and employee self-service, with role-based dashboards for Superadmin, Admin and Employee accounts.",
    tech: ["React", "JavaScript", "Tailwind CSS", "Supabase"],
    features: ["Dashboard and Analytics", "Employee Management with Activate and Deactivate", "Department and Position Management", "Recruitment with Resume Submission and Application Tracking", "Payroll with Deductions, Allowances and Payslips", "Employee Portal for Profile, Payroll and Announcements", "Role-Based Access for Superadmin, Admin and Employee"],
    image: "images/projects/hrms/dashboard.png",
    gallery: [
      { src: "images/projects/hrms/employee-management.png", alt: "Employee management screen" },
      { src: "images/projects/hrms/recruitment.png", alt: "Recruitment applications screen" },
      { src: "images/projects/hrms/departments.png", alt: "Departments screen" },
      { src: "images/projects/hrms/directory.png", alt: "Employee directory screen" }
    ],
    links: { caseStudy: "", repo: "", live: "" }
  },
  {
    id: "coffee-shop",
    name: "Online Booking Coffe Shop",
    category: "Web System",
    filters: ["management"],
    icon: "fa-users-gear",
    hue: 210,
    description: "An online coffee shop offering freshly brewed coffee, delicious drinks, and convenient ordering from anywhere.",
    tech: ["Figma"],
    features: ["Dashboard and Analytics", "Employee Management with Activate and Deactivate", "Department and Position Management", "Recruitment with Resume Submission and Application Tracking", "Payroll with Deductions, Allowances and Payslips", "Employee Portal for Profile, Payroll and Announcements", "Role-Based Access for Superadmin, Admin and Employee"],
    image: "images/certificates/coffee.png",
    gallery: [
      { src: "images/certificates/coffeess1.png", alt: "Employee management screen" },  
      { src: "images/certificates/coffeess2.png", alt: "Departments screen" },
      { src: "images/certificates/coffeess3.png", alt: "Employee directory screen" }
    ],
    links: { caseStudy: "", repo: "", live: "" }
  }
];

/* ---------------------------------------------------------
   1C. CERTIFICATES — to add one, copy an object and edit it.
   id:          short unique name (used by the Skills page links)
   categories:  any of the ids in CERT_CATEGORIES below
   date / iso:  leave "" if no date is known. "iso" (YYYY-MM-DD)
                is only used to sort the Achievements timeline.
   url:         link to the certificate ("" shows "Link pending")
   image:       preview image path, e.g. "images/certificates/nosql.png"
                ("" shows a neutral placeholder — no fake previews)
   --------------------------------------------------------- */
const CERT_CATEGORIES = [
  { id: "databases", label: "Databases" },
  { id: "web",       label: "Web Design & Development" },
  { id: "uiux",      label: "UI/UX Design" },
  { id: "data",      label: "Data Analytics" },
  { id: "ai",        label: "AI" }
];

const CERTIFICATES = [
  {
    id: "nosql-dbaas",
    title: "NoSQL and DBaaS 101",
    issuer: "IBM via Cognitive Class",
    date: "April 20, 2026", iso: "2026-04-20",
    categories: ["databases"],
    description: "Introduces NoSQL database concepts and database-as-a-service (DBaaS) cloud offerings.",
    url: "https://courses.cognitiveclass.ai/certificates/a77f70598e954c23a4413a114eaec38a",
    image: "images/certificates/IBM.png"
  },
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    issuer: "Mindluster",
    date: "November 23, 2025,", iso: "2025-11-23",
    categories: ["web"],
    description: "Covers building web pages that adapt to different screen sizes and devices.",
    url: "https://www.mindluster.com/student/certificate/76f8557a",
    image: "images/certificates/rwd.png"
  },
  {
    id: "web-design-high-level",
    title: "Web Design High Level",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["web"],
    description: "A higher-level look at web design principles and how websites are planned and designed.",
    url: "https://www.mindluster.com/student/certificate/3f9b5cec",
    image: "images/certificates/wdl.png"
  },
  {
    id: "data-analytics-ph",
    title: "Data Analytics Philippines",
    issuer: "",
    date: "November 29, 2025", iso: "2025-11-29",
    categories: ["data"],
    description: "Certificate in data analytics.",
    url: "https://drive.google.com/file/d/1rbKbE7j3qtEPKMPzwO2ITWhCgs78QU6j/view?usp=sharing",
    // Google Drive thumbnail of the shared file. It only appears if the file is shared as
    // "Anyone with the link"; otherwise the card falls back to the neutral placeholder.
    image: "https://drive.google.com/thumbnail?id=1rbKbE7j3qtEPKMPzwO2ITWhCgs78QU6j&sz=w800"
  },
  {
    id: "gemini-student",
    title: "Gemini Certified Student",
    issuer: "Google",
    date: "January 23, 2026", iso: "2026-01-23",
    categories: ["ai"],
    description: "Google credential for students on using Gemini AI tools for learning.",
    url: "https://edu.google.accredible.com/7491effb-87a3-4b45-a3e7-8d13ede8efd8#acc.KE0AJ3kt",
    image: "images/certificates/gemini.png"
  },
  {
    id: "ux-ui-design",
    title: "UX UI design outils et ressources",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["uiux"],
    description: "Introduces the fundamentals of user interface and user experience design.",
    url: "https://www.mindluster.com/student/certificate/47faadde",   
    image: "images/certificates/ux.png"
  },
  {
    id: "ux-web-devs",
    title: "UX Design for Web Developers",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["uiux", "web"],
    description: "Applies user experience design thinking to the way web developers build interfaces.",
    url: "https://www.mindluster.com/student/certificate/f9ab5e42",
    image: "images/certificates/uxd.png"
  },
  {
    id: "web-design-high-level",
    title: "Web Design high level",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["web"],
    description: "Covers advanced web design concepts and techniques for creating modern websites.",
    url: "https://www.mindluster.com/student/certificate/3f9b5cec",
    image: "images/certificates/web.png"
  },
  {
    id: "ux-design",
    title: "UX Design for Web Developers",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["uiux"],
    description: "Introduces UX principles for creating user-friendly and accessible websites.",
    url: "https://www.mindluster.com/student/certificate/f9ab5e42",
    image: "images/certificates/dwd.png"
  },
  {
    id: "web-design",
    title: "Web Design UI UX Fundamentals",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["uiux", "web"],
    description: "Covers the fundamentals of user interface and user experience design.",
    url: "https://www.mindluster.com/student/certificate/75f4d23e",
    image: "images/certificates/webd.png"
  },
  {
    id: "web-design-basics",
    title: "Web design basics",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["uiux", "web"],
    description: "Covers the basic principles of web design, including layout, colors, typography, and website structure.",
    url: "https://www.mindluster.com/student/certificate/a8be77c2",
    image: "images/certificates/wdb.png"
  },
  {
    id: "web-design-tech",
    title: "Web Design Techniques for Beginners",
    issuer: "Mindluster",
    date: "November 23, 2025", iso: "2025-11-23",
    categories: ["uiux", "web"],
    description: "Introduces beginner-friendly web design techniques for creating simple, attractive, and user-friendly websites.",
    url: "https://www.mindluster.com/student/certificate/2ec54ee4",
    image: "images/certificates/wdt.png"
  }
];

/* ---------------------------------------------------------
   1D. SKILLS — honest labels only.
   level:    "project"  → used in one of the projects listed above
             "academic" → studied through coursework (none claimed yet)
             "familiar" → learned or explored, no project claimed
   projects: ids from PROJECTS that actually use it
   mine:     one sentence about my own use (only where there is evidence)
   learning: certificate ids from CERTIFICATES that relate to it
   icon:     { dev: "devicon classes" } or { fa: "font-awesome classes", color: "#hex" }
   No percentages and no "expert" claims, on purpose.
   --------------------------------------------------------- */
const SKILL_LEVELS = {
  project:  { label: "Project Experience",  hint: "Used in one of the projects listed on this site." },
  academic: { label: "Academic Experience", hint: "Studied or practised through coursework." },
  familiar: { label: "Familiar With",       hint: "Learned or explored. No project is claimed for it on this site yet." }
};

const SKILL_CATEGORIES = [
  { id: "languages", label: "Programming Languages",                   short: "Languages",     icon: "fa-code",                 intro: "Languages used to write application logic, from desktop software to web and mobile apps." },
  { id: "webmobile", label: "Web & Mobile Development",                short: "Web & Mobile",  icon: "fa-mobile-screen-button", intro: "The technologies behind what users see (front end), the logic behind it (back end), and apps that run on phones (mobile)." },
  { id: "databases", label: "Database Management",                     short: "Databases",     icon: "fa-database",             intro: "Databases and data platforms that store application data, keep it organised and retrieve it when an app asks for it." },
  { id: "tools",     label: "Development Environments & Tools",        short: "Dev Tools",     icon: "fa-screwdriver-wrench",   intro: "Editors, IDEs and local server stacks used to write, run and test code." },
  { id: "design",    label: "Design, Productivity & Version Control",  short: "Design & Workflow", icon: "fa-pen-ruler",        intro: "Tools for interface design, system modeling, development workflow and source code management." }
];

const SKILLS = [
  /* A. Programming languages */
  { id: "java", name: "Java", category: "languages", mono: "Ja", icon: { dev: "devicon-java-plain colored" }, level: "familiar", projects: [], learning: [],
    desc: "A general-purpose, object-oriented language known for portability and a large ecosystem.",
    use: "Enterprise back ends, Android apps, desktop software and learning object-oriented programming." },
  { id: "javascript", name: "JavaScript", category: "languages", mono: "JS", icon: { dev: "devicon-javascript-plain colored" }, level: "project", projects: ["smart-class-scheduling"], learning: [],
    desc: "The scripting language of the web. It makes pages interactive and also runs on servers through Node.js.",
    use: "Interactive front ends, web applications and back-end services.",
    mine: "Part of the React, TypeScript and Node.js stack of the Smart Class Scheduling System." },
  { id: "python", name: "Python", category: "languages", mono: "Py", icon: { dev: "devicon-python-plain colored" }, level: "project", projects: ["vybora"], learning: [],
    desc: "A readable, versatile language with a rich library ecosystem.",
    use: "Desktop applications, scripting and automation, data analysis and AI.",
    mine: "Used with PySide6 and SQLite to build the VyBora desktop application." },
  { id: "cpp", name: "C++", category: "languages", mono: "C+", icon: { dev: "devicon-cplusplus-plain colored" }, level: "familiar", projects: [], learning: [],
    desc: "A compiled, high-performance language that gives close control over memory and hardware.",
    use: "System software, games and graphics, embedded and performance-critical applications." },
  { id: "typescript", name: "TypeScript", category: "languages", mono: "TS", icon: { dev: "devicon-typescript-plain colored" }, level: "project", projects: ["smart-class-scheduling"], learning: [],
    desc: "JavaScript with static types, so many mistakes are caught before the code runs.",
    use: "Larger web applications and Node.js services that need to stay maintainable.",
    mine: "Used in the Smart Class Scheduling System." },
  { id: "dart", name: "Dart", category: "languages", mono: "Da", icon: { dev: "devicon-dart-plain colored" }, level: "project", projects: ["grabs-and-bites"], learning: [],
    desc: "A client-optimised language from Google and the language behind Flutter.",
    use: "Cross-platform mobile apps built with Flutter.",
    mine: "Used with Flutter to build the Grabs & Bites ordering app." },

  /* B. Web & mobile development */
  { id: "html5", name: "HTML5", category: "webmobile", mono: "H5", icon: { dev: "devicon-html5-plain colored" }, level: "project", projects: ["smart-class-scheduling"], learning: ["responsive-web-design", "web-design-high-level"],
    desc: "The markup language that gives web pages their structure and meaning.",
    use: "Page structure, forms, semantic and accessible content: the front-end foundation.",
    mine: "The foundation of the web interfaces I build, including the Smart Class Scheduling System front end." },
  { id: "css3", name: "CSS3", category: "webmobile", mono: "C3", icon: { dev: "devicon-css3-plain colored" }, level: "project", projects: ["smart-class-scheduling"], learning: ["responsive-web-design", "web-design-high-level"],
    desc: "The styling language for layout, colour, typography and responsive behaviour.",
    use: "Visual design of websites and adapting layouts to different screen sizes.",
    mine: "Used to style the web interfaces I build, alongside HTML5." },
  { id: "react", name: "React", category: "webmobile", mono: "Re", icon: { dev: "devicon-react-original colored" }, level: "project", projects: ["smart-class-scheduling"], learning: [],
    desc: "A JavaScript library for building user interfaces out of reusable components.",
    use: "Front ends of single-page web applications and dashboards.",
    mine: "The front-end library of the Smart Class Scheduling System." },
  { id: "nodejs", name: "Node.js", category: "webmobile", mono: "No", icon: { dev: "devicon-nodejs-plain colored" }, level: "project", projects: ["smart-class-scheduling"], learning: [],
    desc: "A runtime that lets JavaScript run on a server.",
    use: "Back-end services, APIs and tooling for web applications.",
    mine: "The back-end runtime in the Smart Class Scheduling System." },
  { id: "flutter", name: "Flutter", category: "webmobile", mono: "Fl", icon: { dev: "devicon-flutter-plain colored" }, level: "project", projects: ["grabs-and-bites"], learning: [],
    desc: "Google’s UI toolkit for building mobile apps from a single Dart codebase.",
    use: "Cross-platform mobile applications for Android and iOS.",
    mine: "Used to build the Grabs & Bites mobile ordering app." },
  { id: "tailwind", name: "Tailwind CSS", category: "webmobile", mono: "Tw", icon: { dev: "devicon-tailwindcss-original colored" }, level: "familiar", projects: [], learning: [],
    desc: "A utility-first CSS framework for styling interfaces directly in the markup.",
    use: "Quickly building consistent, responsive front-end designs." },

  /* C. Database management */
  { id: "db2", name: "IBM DB2 Cloud", category: "databases", mono: "DB2", icon: { fa: "fa-solid fa-database", color: "#6ea6ff" }, level: "familiar", projects: [], learning: ["nosql-dbaas"],
    desc: "IBM’s relational database offered as a managed cloud service.",
    use: "Cloud-hosted relational data where the provider handles hosting and maintenance." },
  { id: "mongodb", name: "MongoDB", category: "databases", mono: "Mo", icon: { dev: "devicon-mongodb-plain colored" }, level: "familiar", projects: [], learning: ["nosql-dbaas"],
    desc: "A NoSQL document database that stores flexible, JSON-like records.",
    use: "Applications whose data does not fit neatly into fixed tables." },
  { id: "mysql", name: "MySQL", category: "databases", mono: "My", icon: { dev: "devicon-mysql-plain colored" }, level: "familiar", projects: [], learning: [],
    desc: "A widely used open-source relational database that organises data in tables.",
    use: "Web applications and management systems that rely on structured, related records." },
  { id: "sqlite", name: "SQLite", category: "databases", mono: "SQ", icon: { dev: "devicon-sqlite-plain colored" }, level: "project", projects: ["vybora", "grabs-and-bites"], learning: [],
    desc: "A lightweight relational database stored in a single local file.",
    use: "Local storage inside desktop and mobile apps, with no separate server needed.",
    mine: "The local database for VyBora and Grabs & Bites." },
  { id: "postgresql", name: "PostgreSQL", category: "databases", mono: "Pg", icon: { dev: "devicon-postgresql-plain colored" }, level: "project", projects: ["smart-class-scheduling"], learning: [],
    desc: "A powerful open-source relational database with strong support for complex queries.",
    use: "Data-heavy web applications that need reliable relationships and constraints.",
    mine: "Listed in the Smart Class Scheduling System’s data stack." },
  { id: "supabase", name: "Supabase", category: "databases", mono: "Su", icon: { dev: "devicon-supabase-plain colored" }, level: "project", projects: ["smart-class-scheduling"], learning: [],
    desc: "An open-source backend platform built on PostgreSQL, with authentication and ready-made APIs.",
    use: "Quickly giving web apps a hosted database and back-end services.",
    mine: "Part of the Smart Class Scheduling System’s stack." },
  { id: "firebase", name: "Firebase", category: "databases", mono: "Fb", icon: { dev: "devicon-firebase-plain colored" }, level: "familiar", projects: [], learning: [],
    desc: "Google’s app platform with a cloud database, authentication and hosting.",
    use: "Real-time data and user accounts for mobile and web apps." },

  /* D. Development environments & tools */
  { id: "laragon", name: "Laragon", category: "tools", mono: "La", icon: { fa: "fa-solid fa-bolt", color: "#7fb0ff" }, level: "familiar", projects: [], learning: [],
    desc: "A fast, portable local development environment for Windows.",
    use: "Running PHP-style web projects and local databases on a personal computer." },
  { id: "xampp", name: "XAMPP", category: "tools", mono: "Xa", icon: { fa: "fa-solid fa-server", color: "#ff9a5c" }, level: "familiar", projects: [], learning: [],
    desc: "A bundled local server stack with Apache, MariaDB/MySQL and PHP.",
    use: "Testing database-backed web projects locally before deployment." },
  { id: "eclipse", name: "Eclipse", category: "tools", mono: "Ec", icon: { dev: "devicon-eclipse-plain colored" }, level: "familiar", projects: [], learning: [],
    desc: "An open-source IDE long associated with Java development.",
    use: "Writing, running and debugging Java programs." },
  { id: "intellij", name: "IntelliJ IDEA", category: "tools", mono: "IJ", icon: { dev: "devicon-intellij-plain" }, level: "familiar", projects: [], learning: [],
    desc: "JetBrains’ IDE with strong code navigation and refactoring tools.",
    use: "Java and Kotlin development." },
  { id: "vscode", name: "Visual Studio Code", category: "tools", mono: "VS", icon: { dev: "devicon-vscode-plain colored" }, level: "familiar", projects: [], learning: [],
    desc: "A lightweight, extensible code editor from Microsoft.",
    use: "Editing web, JavaScript and Python projects with extensions such as Live Server.",
    mine: "The editor I use for building and previewing web projects." },
  { id: "pycharm", name: "PyCharm", category: "tools", mono: "PC", icon: { dev: "devicon-pycharm-plain" }, level: "familiar", projects: [], learning: [],
    desc: "JetBrains’ IDE built for Python development.",
    use: "Writing, running and debugging Python applications." },

  /* E. Design, productivity & version control */
  { id: "lucidchart", name: "Lucidchart", category: "design", mono: "Lu", icon: { fa: "fa-solid fa-diagram-project", color: "#ff8a4c" }, level: "familiar", projects: [], learning: [],
    desc: "A browser-based diagramming tool.",
    use: "System modeling: flowcharts, entity-relationship diagrams and other design diagrams." },
  { id: "figma", name: "Figma", category: "design", mono: "Fi", icon: { dev: "devicon-figma-plain colored" }, level: "familiar", projects: [], learning: ["ui-ux-intro", "ux-web-devs"],
    desc: "A collaborative design tool for interface layouts and prototypes.",
    use: "Interface design: wireframes, mockups and clickable prototypes before coding." },
  { id: "git", name: "Git", category: "design", mono: "Gt", icon: { dev: "devicon-git-plain colored" }, level: "familiar", projects: [], learning: [],
    desc: "A distributed version control system that tracks every change to a codebase.",
    use: "Development workflow: branching, committing and reviewing history." },
  { id: "github", name: "GitHub", category: "design", mono: "GH", icon: { fa: "fa-brands fa-github", color: "#ffffff" }, level: "familiar", projects: [], learning: [],
    desc: "A platform for hosting Git repositories and collaborating on code.",
    use: "Source code management, backups and sharing work with others." }
];

/* How the Web & Mobile technologies relate (skill ids). */
const STACK_LAYERS = [
  { id: "frontend", label: "Front end", icon: "fa-window-maximize", text: "What users see and interact with in the browser.", skills: ["html5", "css3", "javascript", "react", "tailwind", "figma"] },
  { id: "backend",  label: "Back end",  icon: "fa-server",          text: "Server-side logic that handles requests and talks to the database.", skills: ["nodejs", "javascript"] },
  { id: "mobile",   label: "Mobile",    icon: "fa-mobile-screen",   text: "Apps installed on phones, built from one codebase.", skills: ["flutter", "dart"] }
];

/* ---------------------------------------------------------
   1E. ACHIEVEMENTS — project accomplishments, learning
   milestones and credentials (not employment or contest awards).
   --------------------------------------------------------- */
const ACHIEVEMENT_GROUPS = [
  {
    id: "technical", title: "Technical Development", icon: "fa-laptop-code",
    intro: "Applications and systems I have built or worked on.",
    items: [
      { title: "VyBora", kind: "Desktop application", icon: "fa-desktop", project: "vybora",
        text: "Developed a desktop-based application using Python, PySide6 and SQLite." },
      { title: "Smart Class Scheduling System", kind: "Web application", icon: "fa-calendar-days", project: "smart-class-scheduling",
        text: "Worked on a scheduling system built with React, TypeScript, Node.js and Supabase." },
      { title: "Grabs & Bites", kind: "Mobile application", icon: "fa-utensils", project: "grabs-and-bites",
        text: "Developed a mobile restaurant ordering application using Flutter and Dart." },
      { title: "Academic management systems", kind: "Academic projects", icon: "fa-building-columns", projects: ["book-borrowing-scheduler", "hrms", "library-management"],
        text: "Worked on academic management systems, including book borrowing, human resource management and library management." }
    ]
  },
  {
    id: "learning", title: "Academic & Technical Learning", icon: "fa-graduation-cap",
    intro: "Courses, credentials and areas I have explored.",
    items: [
      { title: "Database management courses", kind: "Learning milestone", icon: "fa-database", cert: "nosql-dbaas",
        text: "Completed online courses in database management." },
      { title: "Web design & UI/UX learning", kind: "Certifications", icon: "fa-pen-ruler", cert: "responsive-web-design",
        text: "Earned certifications in responsive web design and UI/UX-related learning." },
      { title: "Data analytics & AI", kind: "Learning milestone", icon: "fa-chart-line", cert: "data-analytics-ai",
        text: "Explored data analytics and artificial intelligence." },
      { title: "Gemini Certified Student", kind: "Credential", icon: "fa-award", cert: "gemini-student",
        text: "Earned the Gemini Certified Student credential from Google." }
    ]
  },
  {
    id: "publication", title: "Academic Publication", icon: "fa-book-open",
    intro: "Documentation of what I have studied.",
    items: [
      { title: "PKS Publication", kind: "Publication", icon: "fa-book-open", href: "pks-publication.html",
        text: "Developed a structured PKS Publication showcasing organized technical knowledge, programming concepts, academic studies and technical documentation." }
    ]
  }
];

/* =========================================================
   2. BEHAVIOUR (no need to edit below for content changes)
   ========================================================= */

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/* ---------- Shared chrome for the inner pages ----------
   index.html keeps its own header and footer. Every other page gets the
   same navigation, footer, case-study dialog and toast from this list,
   so menu changes only need to be made here. */
const SITE_PAGES = [
  ["index.html", "home", "Home"],
  ["about.html", "about", "About Me"],
  ["skills.html", "skills", "Skills"],
  ["projects.html", "projects", "Portfolio"],
  ["pks-publication.html", "publication", "PKS Publication"],
  ["technical-blog.html", "blog", "Technical Blog"],
  ["education.html", "education", "Education"],
  ["experience.html", "experience", "Experience"],
  ["contact.html", "contact", "Contact"]
];

if (!document.querySelector("#site-header")) {
  const navItems = SITE_PAGES.map(([href, id, label]) => `<li><a href="${href}" data-nav="${id}">${label}</a></li>`).join("");
  const footerItems = SITE_PAGES.slice(1).map(([href, , label]) => `<li><a href="${href}">${label}</a></li>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="site-header" id="site-header">
      <nav class="nav glass" aria-label="Main navigation">
        <a class="brand" href="index.html" aria-label="Josh F. Visitacion, home">
          <span class="logo-mark">JV</span><span class="brand-text">My Portfolio</span>
        </a>
        <button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Open navigation menu"><span></span><span></span><span></span></button>
        <ul class="nav-links" id="nav-links">${navItems}</ul>
      </nav>
    </header>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid glass">
          <div class="footer-brand">
            <a class="brand" href="index.html" aria-label="Home"><span class="logo-mark">JV</span><span class="brand-text">My Portfolio</span></a>
            <p class="footer-name">Josh F. Visitacion</p>
            <p>BS Information Technology student building software, one project at a time.</p>
          </div>
          <nav class="footer-nav" aria-label="Footer navigation"><h2>Navigate</h2><ul>${footerItems}</ul></nav>
          <div class="footer-social">
            <h2>Social</h2>
            <ul class="social-list">
              <li><a href="#" data-config="github" data-external aria-label="GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i></a></li>
              <li><a href="#" data-config="linkedin" data-external aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a></li>
              <li><a href="#" data-config="email" aria-label="Email"><i class="fa-regular fa-envelope" aria-hidden="true"></i></a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>Copyright © 2026 Josh F. Visitacion</p>
          <a class="btn btn-glass btn-sm" href="#top" id="back-to-top"><i class="fa-solid fa-arrow-up" aria-hidden="true"></i> Back to Top</a>
        </div>
      </div>
    </footer>
    <dialog class="project-dialog glass glass-strong" id="project-dialog" aria-labelledby="dialog-title">
      <button class="dialog-close" type="button" id="dialog-close" aria-label="Close case study"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
      <div id="dialog-body"></div>
    </dialog>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
}

/* ---------- Toast ---------- */
const toastEl = $("#toast");
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3200);
}

/* ---------- Small DOM helper ---------- */
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key === "html") node.innerHTML = value; // only used with trusted, static strings
    else if (key in node && key !== "style") node[key] = value;
    else node.setAttribute(key, value);
  });
  [].concat(children).forEach(child => child && node.append(child));
  return node;
}

const icon = (classes) => el("i", { class: `fa-solid ${classes}`, "aria-hidden": "true" });

/* ---------- Configurable links ---------- */
const pendingMessages = {
  pksPublicationUrl: "The publication link hasn’t been added yet.",
  technicalHubUrl: "The Technical Knowledge Hub link hasn’t been added yet.",
  email: "An email address hasn’t been added yet.",
  github: "The GitHub link hasn’t been added yet.",
  linkedin: "The LinkedIn link hasn’t been added yet."
};

function applyConfigLinks() {
  $$("[data-config]").forEach(link => {
    const key = link.dataset.config;
    const value = (SITE_CONFIG[key] || "").trim();

    if (value) {
      link.href = key === "email" ? `mailto:${value}` : value;
      link.classList.remove("is-pending");
      link.removeAttribute("aria-disabled");
      if (link.hasAttribute("data-external")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      // Show the real value inside the contact list
      if (link.id === "contact-email") link.textContent = value;
      if (link.id === "contact-github") link.textContent = value.replace(/^https?:\/\//, "");
      if (link.id === "contact-linkedin") link.textContent = value.replace(/^https?:\/\//, "");
    } else {
      link.href = "#";
      link.classList.add("is-pending");
      link.setAttribute("aria-disabled", "true");
      link.addEventListener("click", event => {
        event.preventDefault();
        showToast(pendingMessages[key] || "This link hasn’t been added yet.");
      });
    }
  });
}

/* ---------- Portrait & PKS cover images ----------
   Only touches a container that exists on the current page. If the image
   file is missing, the original placeholder is put back. */
function applyImage(container, src, alt, attributes = {}) {
  if (!container || !src) return null;

  const placeholder = [...container.childNodes];
  const img = el("img", { src, alt, decoding: "async", ...attributes });
  img.addEventListener("error", () => {
    console.warn(`Image not found: ${src}`);
    container.replaceChildren(...placeholder);
  }, { once: true });

  container.replaceChildren(img);
  return img;
}

function applyImages() {
  applyImage($("#portrait"), SITE_CONFIG.portraitImage, SITE_CONFIG.portraitAlt, { width: 640, height: 800 });

  const cover = $("#pks-cover");
  const coverImg = applyImage(cover, SITE_CONFIG.pksCoverImage, "PKS publication cover", { loading: "lazy" });
  if (coverImg) {
    cover.removeAttribute("role");
    cover.removeAttribute("aria-label");
  }
}

/* ---------- Mobile menu ---------- */
const menuToggle = $("#menu-toggle");
const navLinks = $("#nav-links");

function setMenu(open) {
  navLinks.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
navLinks.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".nav")) setMenu(false);
});
window.matchMedia("(min-width: 1180px)").addEventListener("change", event => { if (event.matches) setMenu(false); });

/* ---------- Header state ---------- */
const header = $("#site-header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Active navigation indicator ---------- */
const navAnchors = $$(".nav-links a");
const trackedSections = $$("main section[data-nav]");

function setActive(navId) {
  navAnchors.forEach(anchor => {
    const active = anchor.dataset.nav === navId;
    anchor.classList.toggle("is-active", active);
    if (active) anchor.setAttribute("aria-current", "true");
    else anchor.removeAttribute("aria-current");
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.dataset.nav);
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  trackedSections.forEach(section => sectionObserver.observe(section));
}
setActive(document.body.dataset.page || "home");

/* ---------- Project cards ---------- */
const projectGrid = $("#project-grid") || document.createElement("div");
const dialog = $("#project-dialog");
const dialogBody = $("#dialog-body");

function projectMedia(project, large = false) {
  const media = el("div", { class: "project-media" });
  media.style.setProperty("--h", project.hue);
  if (project.image) {
    media.append(el("img", { src: project.image, alt: `${project.name} screenshot`, loading: "lazy", decoding: "async" }));
  } else {
    media.append(el("div", { class: "ph" }, [
      el("i", { class: `fa-solid ${project.icon}`, "aria-hidden": "true" }),
      el("span", { text: "Screenshot placeholder" })
    ]));
  }
  return media;
}

function techBadges(project) {
  const list = el("ul", { class: "badge-list", "aria-label": "Technology stack" });
  if (project.tech.length) {
    project.tech.forEach(name => list.append(el("li", { text: name })));
  } else {
    list.append(el("li", { class: "is-placeholder", text: "Tech stack to be added" }));
  }
  return list;
}

function renderProjects() {
  PROJECTS.forEach(project => {
    const card = el("article", { class: "project-card card glass hover-lift", id: project.id, "data-filters": project.filters.join(" ") });
    card.setAttribute("data-reveal", "");

    const action = project.links.caseStudy
      ? el("a", { class: "btn btn-glass btn-sm", href: project.links.caseStudy, target: "_blank", rel: "noopener noreferrer", "aria-label": `View case study: ${project.name}` }, [document.createTextNode("View Case Study "), icon("fa-arrow-up-right-from-square")])
      : el("button", { class: "btn btn-glass btn-sm", type: "button", "aria-label": `View case study: ${project.name}` }, [document.createTextNode("View Case Study "), icon("fa-arrow-right")]);

    if (action.tagName === "BUTTON") action.addEventListener("click", () => openDialog(project));

    card.append(
      projectMedia(project),
      el("div", { class: "project-body" }, [
        el("span", { class: "project-cat", text: project.category }),
        el("h3", { text: project.name }),
        el("p", { text: project.description }),
        techBadges(project),
        el("div", { class: "card-actions" }, [
          action,
          el("a", { class: "btn btn-glass btn-sm", href: `skills.html?project=${encodeURIComponent(project.id)}` }, [document.createTextNode("Skills used "), icon("fa-link")])
        ])
      ])
    );
    projectGrid.append(card);
  });
}

/* Filtering */
const filterButtons = $$(".chip-btn[data-filter]");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(b => {
      const active = b === button;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    $$(".project-card", projectGrid).forEach(card => {
      const show = filter === "all" || card.dataset.filters.split(" ").includes(filter);
      card.hidden = !show;
      card.classList.remove("is-entering");
      if (show) {
        card.classList.add("is-visible"); // keep revealed state
        void card.offsetWidth;            // restart the small entrance animation
        card.classList.add("is-entering");
      }
    });
  });
});

/* Case study dialog */
function galleryBlock(project) {
  if (!project.gallery || !project.gallery.length) return null;
  return el("div", {}, [
    el("h3", { text: "Screenshots" }),
    el("div", { class: "shot-grid" }, project.gallery.map(shot =>
      el("figure", { class: "shot" }, [el("img", { src: shot.src, alt: shot.alt, loading: "lazy", decoding: "async" })])
    ))
  ]);
}

/* Case study dialog */
function openDialog(project) {
  const hasLinks = project.links.repo || project.links.live;

  dialogBody.replaceChildren(
    el("div", { class: "dialog-content" }, [
      projectMedia(project, true),
      el("span", { class: "project-cat", text: project.category }),
      el("h2", { id: "dialog-title", text: project.name }),
      el("p", { text: project.description }),
      galleryBlock(project),
      el("h3", { text: "Technology stack" }),
      techBadges(project),
      project.features.length
        ? el("div", {}, [
            el("h3", { text: "Features" }),
            el("ul", { class: "feature-list" }, project.features.map(feature =>
              el("li", {}, [icon("fa-check"), el("span", { text: feature })])
            ))
          ])
        : el("p", { class: "dialog-note", text: "Placeholder: the full case study (features, screenshots and results) will be added here." }),
      el("div", { class: "dialog-links" }, [
        el("a", { class: "btn btn-glass btn-sm", href: `skills.html?project=${encodeURIComponent(project.id)}` }, [document.createTextNode("See skills used "), icon("fa-link")])
      ]),
      hasLinks
        ? el("div", { class: "dialog-links" }, [
            project.links.repo && el("a", { class: "btn btn-glass btn-sm", href: project.links.repo, target: "_blank", rel: "noopener noreferrer" }, [document.createTextNode("Source code "), icon("fa-arrow-up-right-from-square")]),
            project.links.live && el("a", { class: "btn btn-primary btn-sm", href: project.links.live, target: "_blank", rel: "noopener noreferrer" }, [document.createTextNode("Live demo "), icon("fa-arrow-up-right-from-square")])
          ])
        : el("p", { class: "dialog-note", text: "Placeholder: project links have not been added yet." })
    ])
  );

  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

$("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  // Click on the backdrop (the dialog element itself) closes it
  if (event.target === dialog) dialog.close();
});

/* ---------- Certificates ---------- */
const certGrid = $("#cert-grid") || document.createElement("div");

function certPreview(cert) {
  const preview = el("div", { class: "cert-preview" });
  const placeholder = () => {
    preview.classList.add("is-placeholder");
    preview.replaceChildren(
      el("i", { class: "fa-solid fa-award", "aria-hidden": "true" }),
      el("strong", { text: cert.issuer || "Certificate" }),
      el("span", { text: "Preview image not added yet" })
    );
  };
  if (cert.image) {
    const img = el("img", { src: cert.image, alt: `${cert.title} certificate preview`, loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
    img.addEventListener("error", placeholder, { once: true });
    preview.append(img);
  } else {
    placeholder();
  }
  return preview;
}

function renderCertificates() {
  const limit = parseInt(certGrid.dataset.limit || "0", 10);
  const compact = limit > 0;
  const list = limit ? CERTIFICATES.slice(0, limit) : CERTIFICATES;

  list.forEach(cert => {
    const view = cert.url
      ? el("a", { class: "btn btn-primary btn-sm", href: cert.url, target: "_blank", rel: "noopener noreferrer", "aria-label": `View certificate: ${cert.title} (opens in a new tab)` }, [document.createTextNode("View Certificate "), icon("fa-arrow-up-right-from-square")])
      : el("a", { class: "btn btn-glass btn-sm is-pending", href: "#", "aria-disabled": "true", "aria-label": `View certificate: ${cert.title} (link not added yet)` }, [document.createTextNode("Link pending "), icon("fa-hourglass-half")]);

    if (!cert.url) {
      view.addEventListener("click", event => {
        event.preventDefault();
        showToast("This certificate link hasn’t been added yet.");
      });
    }

    const labels = cert.categories.map(categoryLabel).filter(Boolean);
    const info = el("div", { class: "cert-info" });
    info.innerHTML = `
      ${compact ? "" : `<ul class="cert-tags">${labels.map(label => `<li>${esc(label)}</li>`).join("")}</ul>`}
      <h4>${esc(cert.title)}</h4>
      <p class="cert-issuer">${esc(cert.issuer || "Issuer to be added")}</p>
      ${cert.date ? `<p class="cert-date"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${esc(cert.date)}</p>` : ""}
      ${compact ? "" : `<p class="cert-desc">${esc(cert.description)}</p>`}`;
    info.append(el("div", { class: "cert-actions" }, [view]));

    const card = el("article", {
      class: "cert-card card glass hover-lift",
      "data-searchable": "",
      "data-cat": cert.categories.join(" ")
    }, [certPreview(cert), info]);
    card.setAttribute("data-reveal", "");
    certGrid.append(card);
  });
}

/* ---------- Escaping + small lookups for template strings ---------- */
const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch]));
const projectById = id => PROJECTS.find(project => project.id === id);
const skillById = id => SKILLS.find(skill => skill.id === id);
const certById = id => CERTIFICATES.find(cert => cert.id === id);
const categoryLabel = id => (CERT_CATEGORIES.find(category => category.id === id) || {}).label;

/* Counts printed in text, e.g. <span data-count="certificates"></span> */
function applyCounts() {
  const counts = {
    certificates: CERTIFICATES.length,
    projects: PROJECTS.length,
    skills: SKILLS.length
  };
  $$("[data-count]").forEach(node => {
    if (node.dataset.count in counts) node.textContent = counts[node.dataset.count];
  });
}

/* Technology badges inside static pages: <ul data-tech-for="vybora"></ul> */
function fillTechBadges() {
  $$("[data-tech-for]").forEach(list => {
    const project = projectById(list.dataset.techFor);
    if (!project) return;
    list.className = "badge-list";
    list.innerHTML = project.tech.length
      ? project.tech.map(name => `<li>${esc(name)}</li>`).join("")
      : `<li class="is-placeholder">Tech stack to be added</li>`;
  });
}

/* ---------- Skills page ---------- */
const skillsRoot = $("#skills-root");

function skillIcon(skill) {
  const icon = skill.icon || {};
  const glyph = icon.dev
    ? `<i class="dev ${esc(icon.dev)}"></i>`
    : `<i class="${esc(icon.fa)}" ${icon.color ? `style="color:${esc(icon.color)}"` : ""}></i>`;
  return `<span class="tile" data-mono="${esc(skill.mono || skill.name.slice(0, 2))}" aria-hidden="true">${glyph}</span>`;
}

function skillCard(skill) {
  const level = SKILL_LEVELS[skill.level];
  const projectChips = skill.projects.map(id => {
    const project = projectById(id);
    return project
      ? `<li><button type="button" class="proj-chip" data-project-chip="${esc(id)}" aria-pressed="false" title="Highlight skills used in ${esc(project.name)}"><i class="fa-solid fa-diagram-project" aria-hidden="true"></i> ${esc(project.name)}</button></li>`
      : "";
  }).join("");

  const learning = skill.learning.map(certById).filter(Boolean).map(cert =>
    `<li><a class="cert-chip" href="education.html?q=${encodeURIComponent(cert.title)}#certifications"><i class="fa-solid fa-certificate" aria-hidden="true"></i> ${esc(cert.title)}</a></li>`
  ).join("");

  const detailId = `sk-${skill.id}`;
  return `
    <article class="skill-card" id="skill-${esc(skill.id)}" data-searchable data-cat="${esc(skill.category)}" data-skill="${esc(skill.id)}" data-projects="${esc(skill.projects.join(" "))}">
      <button type="button" class="skill-head" aria-expanded="false" aria-controls="${detailId}">
        ${skillIcon(skill)}
        <span class="skill-title"><strong>${esc(skill.name)}</strong><span class="level-pill level-${esc(skill.level)}">${esc(level.label)}</span></span>
        <i class="fa-solid fa-chevron-down chev" aria-hidden="true"></i>
      </button>
      <p class="skill-desc">${esc(skill.desc)}</p>
      <p class="skill-use"><span>Used for</span> ${esc(skill.use)}</p>
      <div class="skill-more" id="${detailId}" hidden>
        <p><span class="more-label">${esc(level.label)}</span> ${esc(skill.mine || level.hint)}</p>
        ${learning ? `<div><span class="more-label">Related learning</span><ul class="chip-row">${learning}</ul></div>` : ""}
      </div>
      ${projectChips ? `<ul class="chip-row proj-chips" aria-label="Projects using ${esc(skill.name)}">${projectChips}</ul>` : ""}
    </article>`;
}

function stackMap() {
  const columns = STACK_LAYERS.map(layer => `
    <div class="layer">
      <h4><i class="fa-solid ${layer.icon}" aria-hidden="true"></i> ${esc(layer.label)}</h4>
      <p>${esc(layer.text)}</p>
      <ul class="chip-row">${layer.skills.map(id => {
        const skill = skillById(id);
        return skill ? `<li><button type="button" class="mini-chip" data-goto="${esc(id)}">${esc(skill.name)}</button></li>` : "";
      }).join("")}</ul>
    </div>`).join("");
  return `<div class="stack-map" aria-label="How web and mobile technologies relate">${columns}</div>`;
}

function dataFlow() {
  const steps = [
    ["fa-floppy-disk", "Store", "Keep application data (users, orders, schedules) safely on disk or in the cloud."],
    ["fa-sliders", "Manage", "Define structure, relationships and access rules so the data stays consistent."],
    ["fa-magnifying-glass", "Retrieve", "Answer the app’s requests quickly through queries and APIs."]
  ];
  return `<ol class="flow-strip" aria-label="Role of databases">${steps.map(([icon, title, text]) =>
    `<li><i class="fa-solid ${icon}" aria-hidden="true"></i><strong>${title}</strong><span>${text}</span></li>`).join("")}</ol>`;
}

function renderSkills() {
  if (!skillsRoot) return;
  skillsRoot.innerHTML = SKILL_CATEGORIES.map(category => {
    const skills = SKILLS.filter(skill => skill.category === category.id);
    const extra = category.id === "webmobile" ? stackMap() : category.id === "databases" ? dataFlow() : "";
    return `
      <section class="skill-cat glass" id="cat-${esc(category.id)}" data-cat-panel="${esc(category.id)}" data-reveal aria-labelledby="h-${esc(category.id)}">
        <header class="skill-cat-head">
          <span class="icon-badge"><i class="fa-solid ${category.icon}" aria-hidden="true"></i></span>
          <div><h2 id="h-${esc(category.id)}">${esc(category.label)}</h2><p>${esc(category.intro)}</p></div>
        </header>
        ${extra}
        <div class="skill-grid">${skills.map(skillCard).join("")}</div>
      </section>`;
  }).join("");

  // Filter chips come from the category list so they never drift out of sync
  const chipHost = $("#skill-chips");
  if (chipHost) {
    chipHost.innerHTML = `<button type="button" class="chip-btn is-active" data-filter-chip="all" aria-pressed="true">All</button>` +
      SKILL_CATEGORIES.map(category => `<button type="button" class="chip-btn" data-filter-chip="${esc(category.id)}" aria-pressed="false">${esc(category.short)}</button>`).join("");
  }

  // Legend only lists labels that are actually in use
  const legend = $("#skill-legend");
  if (legend) {
    const used = Object.keys(SKILL_LEVELS).filter(key => SKILLS.some(skill => skill.level === key));
    legend.innerHTML = used.map(key => `<li><span class="level-pill level-${key}">${esc(SKILL_LEVELS[key].label)}</span> ${esc(SKILL_LEVELS[key].hint)}</li>`).join("");
  }

  const summary = $("#skills-summary");
  if (summary) {
    const withProject = SKILLS.filter(skill => skill.level === "project").length;
    summary.textContent = `${SKILLS.length} technologies in ${SKILL_CATEGORIES.length} categories, ${withProject} of them used in my listed projects.`;
  }
}

/* Project-to-skill connections */
let activeProject = "";

function renderProjectConnector() {
  const host = $("#project-connect-chips");
  if (!host) return;
  const connected = PROJECTS.filter(project => SKILLS.some(skill => skill.projects.includes(project.id)));
  host.innerHTML = connected.map(project =>
    `<button type="button" class="chip-btn" data-project-chip="${esc(project.id)}" aria-pressed="false">${esc(project.name)}</button>`).join("");
}

function setActiveProject(id) {
  activeProject = id === activeProject ? "" : id;

  $$("[data-project-chip]").forEach(chip => {
    const on = !!activeProject && chip.dataset.projectChip === activeProject;
    chip.classList.toggle("is-active", on);
    chip.setAttribute("aria-pressed", String(on));
  });
  $$(".skill-card").forEach(card => {
    const linked = !!activeProject && card.dataset.projects.split(" ").includes(activeProject);
    card.classList.toggle("is-linked", linked);
    card.classList.toggle("is-dim", !!activeProject && !linked);
  });

  const result = $("#project-connect-result");
  if (!result) return;
  if (!activeProject) {
    result.innerHTML = `<p>Select a project to highlight the skills it used. Cards that were not part of it fade back.</p>`;
    return;
  }
  const project = projectById(activeProject);
  const used = SKILLS.filter(skill => skill.projects.includes(activeProject));
  const usedNames = used.map(skill => skill.name.toLowerCase());
  const others = project.tech.filter(name => !usedNames.includes(name.toLowerCase()));
  result.innerHTML = `
    <p><strong>${esc(project.name)}</strong> connects to ${used.length} skill${used.length === 1 ? "" : "s"}: ${used.map(skill => `<a class="inline-link" href="#skill-${esc(skill.id)}" data-goto="${esc(skill.id)}">${esc(skill.name)}</a>`).join(", ")}.
    ${others.length ? `It also uses ${esc(others.join(", "))}, which ${others.length === 1 ? "has" : "have"} no separate card here.` : ""}
    <a class="inline-link" href="projects.html#${esc(project.id)}">View project</a></p>`;
}

function goToSkill(id) {
  const card = $(`#skill-${id}`);
  if (!card) return;
  if (card.hidden) {
    // Reset filters so the target card is visible
    const all = $('[data-filter-chip="all"]');
    const search = $("[data-search]");
    if (search) { search.value = ""; search.dispatchEvent(new Event("input")); }
    if (all) all.click();
  }
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  card.scrollIntoView({ behavior, block: "center" });
  card.classList.add("is-flash");
  setTimeout(() => card.classList.remove("is-flash"), 1600);
}

function setupSkillsInteractions() {
  if (!skillsRoot) return;

  // Expand / collapse a card (anywhere on the card except links and chips)
  skillsRoot.addEventListener("click", event => {
    const goto = event.target.closest("[data-goto]");
    if (goto) { event.preventDefault(); goToSkill(goto.dataset.goto); return; }

    const chip = event.target.closest("[data-project-chip]");
    if (chip) { setActiveProject(chip.dataset.projectChip); return; }

    if (event.target.closest("a")) return;
    const card = event.target.closest(".skill-card");
    if (!card) return;
    const head = $(".skill-head", card);
    const open = head.getAttribute("aria-expanded") !== "true";
    head.setAttribute("aria-expanded", String(open));
    $(".skill-more", card).hidden = !open;
    card.classList.toggle("is-open", open);
  });

  const connector = $("#project-connect");
  if (connector) {
    connector.addEventListener("click", event => {
      const chip = event.target.closest("[data-project-chip]");
      if (chip) { setActiveProject(chip.dataset.projectChip); return; }
      const goto = event.target.closest("[data-goto]");
      if (goto) { event.preventDefault(); goToSkill(goto.dataset.goto); return; }
      if (event.target.closest("#project-connect-clear")) setActiveProject("");
    });
  }

  // search-filter.js reports how many cards are visible; hide empty category panels
  const scope = $("[data-filter-scope]");
  if (scope) {
    scope.addEventListener("filtered", () => {
      $$("[data-cat-panel]", skillsRoot).forEach(panel => {
        const anyVisible = $$(".skill-card", panel).some(card => !card.hidden);
        panel.hidden = !anyVisible;
      });
    });
  }

  // Deep link from another page: skills.html?project=vybora
  const wanted = new URLSearchParams(location.search).get("project");
  if (wanted && projectById(wanted)) setActiveProject(wanted);
  else setActiveProject("");
}

/* Detect whether the devicon stylesheet loaded; if not, tiles show initials instead */
function checkIconFont() {
  if (!skillsRoot) return;
  const probe = document.createElement("i");
  probe.className = "devicon-java-plain";
  probe.style.cssText = "position:absolute;left:-9999px";
  document.body.append(probe);
  const content = getComputedStyle(probe, "::before").content;
  probe.remove();
  const loaded = content && content !== "none" && content !== "normal" && content !== "\"\"";
  document.documentElement.classList.toggle("no-devicon", !loaded);
}

/* ---------- Home page: technology summary ---------- */
function renderStackSummary() {
  const host = $("#stack-summary");
  if (!host) return;
  host.innerHTML = SKILL_CATEGORIES.map(category => `
    <article class="card glass" data-reveal>
      <h3><i class="fa-solid ${category.icon}" aria-hidden="true"></i> ${esc(category.short)}</h3>
      <ul class="badge-list">${SKILLS.filter(skill => skill.category === category.id).map(skill => `<li>${esc(skill.name)}</li>`).join("")}</ul>
    </article>`).join("");
}

/* ---------- Achievements ---------- */
function achievementLink(item) {
  if (item.href) return `<a class="inline-link" href="${esc(item.href)}">Open <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
  if (item.project) return `<a class="inline-link" href="projects.html#${esc(item.project)}">View project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
  if (item.projects) return `<a class="inline-link" href="projects.html#achievements-projects">View projects <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
  if (item.cert) return `<a class="inline-link" href="education.html#certifications">View certifications <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>`;
  return "";
}

function achievementTech(item) {
  const ids = item.project ? [item.project] : item.projects || [];
  const tech = [...new Set(ids.map(projectById).filter(Boolean).flatMap(project => project.tech))];
  return tech.length ? `<ul class="badge-list">${tech.map(name => `<li>${esc(name)}</li>`).join("")}</ul>` : "";
}

function achievementStats() {
  const platforms = new Set(PROJECTS.flatMap(project => project.filters).filter(f => ["desktop", "web", "mobile"].includes(f)));
  const publications = ACHIEVEMENT_GROUPS.find(group => group.id === "publication").items.length;
  const stats = [
    [PROJECTS.length, "Projects", "Desktop, web, mobile and academic systems", "fa-laptop-code"],
    [CERTIFICATES.length, "Certificates", "Online learning credentials", "fa-certificate"],
    [publications, "Publication", "PKS Publication", "fa-book-open"],
    [platforms.size, "Platforms", "Desktop, web and mobile", "fa-layer-group"]
  ];
  return `<div class="stat-grid">${stats.map(([number, label, note, icon]) => `
    <article class="stat-card card glass" data-reveal>
      <i class="fa-solid ${icon}" aria-hidden="true"></i>
      <p class="stat-num">${number}</p>
      <h3>${label}</h3>
      <p>${note}</p>
    </article>`).join("")}</div>`;
}

function achievementGroups(compact) {
  return ACHIEVEMENT_GROUPS.map(group => `
    <section class="achv-group glass" data-reveal aria-labelledby="ag-${group.id}${compact ? "-c" : ""}">
      <header class="achv-head">
        <span class="icon-badge"><i class="fa-solid ${group.icon}" aria-hidden="true"></i></span>
        <div><h3 id="ag-${group.id}${compact ? "-c" : ""}">${esc(group.title)}</h3><p>${esc(group.intro)}</p></div>
      </header>
      ${compact
        ? `<ul class="achv-list">${group.items.map(item => `<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${esc(item.title)}</span></li>`).join("")}</ul>`
        : `<div class="achv-grid">${group.items.map(item => `
            <article class="achv-card">
              <div class="achv-top"><i class="fa-solid ${item.icon}" aria-hidden="true"></i><span class="kind-pill">${esc(item.kind)}</span></div>
              <h4>${esc(item.title)}</h4>
              <p>${esc(item.text)}</p>
              ${achievementTech(item)}
              ${achievementLink(item)}
            </article>`).join("")}</div>`}
    </section>`).join("");
}

/* Timeline: dated items only where a date is on file; everything else is grouped as "date not listed" */
function achievementTimeline() {
  const dated = {};
  CERTIFICATES.filter(cert => cert.iso).forEach(cert => { (dated[cert.iso] = dated[cert.iso] || { label: cert.date, certs: [] }).certs.push(cert); });
  const nodes = [`
    <li class="vt-item"><span class="vt-dot" aria-hidden="true"></span>
      <p class="vt-date">2024</p>
      <article class="vt-card card glass"><h4>Began BS Information Technology</h4><p>New Era University, Quezon City. The program runs from 2024 to the present.</p></article>
    </li>`];

  Object.keys(dated).sort().forEach(iso => {
    const entry = dated[iso];
    nodes.push(`
    <li class="vt-item" data-reveal><span class="vt-dot" aria-hidden="true"></span>
      <p class="vt-date">${esc(entry.label)}</p>
      <article class="vt-card card glass">
        <h4>${entry.certs.length > 1 ? "Certificates earned" : "Certificate earned"}</h4>
        <ul class="vt-list">${entry.certs.map(cert => `<li><strong>${esc(cert.title)}</strong> <span>${esc(cert.issuer)}</span></li>`).join("")}</ul>
      </article>
    </li>`);
  });

  const undatedCerts = CERTIFICATES.filter(cert => !cert.iso);
  nodes.push(`
    <li class="vt-item is-undated" data-reveal><span class="vt-dot" aria-hidden="true"></span>
      <p class="vt-date">Dates not listed</p>
      <article class="vt-card card glass">
        <h4>Additional credentials, projects and publication</h4>
        <ul class="vt-list">
          ${undatedCerts.map(cert => `<li><strong>${esc(cert.title)}</strong> <span>${esc(cert.issuer || "Certificate")}</span></li>`).join("")}
          ${PROJECTS.map(project => `<li><strong>${esc(project.name)}</strong> <span>${esc(project.category)}</span></li>`).join("")}
          <li><strong>PKS Publication</strong> <span>Academic publication</span></li>
        </ul>
      </article>
    </li>`);
  return `<ol class="vtimeline">${nodes.join("")}</ol>`;
}

function renderAchievements() {
  $$("[data-render='achievements']").forEach(root => {
    const mode = root.dataset.mode || "full";
    root.innerHTML = achievementStats() +
      `<div class="achv-groups ${mode === "compact" ? "is-compact" : ""}">${achievementGroups(mode === "compact")}</div>` +
      (mode === "full" ? `<h3 class="group-title" data-reveal>Milestone timeline</h3>${achievementTimeline()}` : "");
  });
  $$("[data-render='stats']").forEach(root => { root.innerHTML = achievementStats(); });
}

/* ---------- Education & Experience: project cards ---------- */
function renderProjectSummaries() {
  $$("[data-render='project-summaries']").forEach(root => {
    root.innerHTML = PROJECTS.map(project => `
      <article class="card glass hover-lift" data-reveal id="edu-${esc(project.id)}">
        <span class="icon-badge small"><i class="fa-solid ${esc(project.icon)}" aria-hidden="true"></i></span>
        <h3>${esc(project.name)}</h3>
        <p class="project-cat">${esc(project.category)}</p>
        ${project.tech.length ? `<ul class="badge-list">${project.tech.map(name => `<li>${esc(name)}</li>`).join("")}</ul>` : ""}
        <a class="inline-link" href="projects.html#${esc(project.id)}">View project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </article>`).join("");
  });
}

/* ---------- Floating back-to-top button ---------- */
function setupFloatingTopButton() {
  const button = el("button", { class: "to-top", type: "button", "aria-label": "Back to top" }, [icon("fa-arrow-up")]);
  document.body.append(button);
  const update = () => button.classList.toggle("is-visible", window.scrollY > 480);
  update();
  window.addEventListener("scroll", update, { passive: true });
  button.addEventListener("click", () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  });
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  const items = $$("[data-reveal]");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || prefersReduced) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }

  // Small stagger for siblings revealed together
  items.forEach(item => {
    const siblings = [...item.parentElement.children].filter(child => child.hasAttribute("data-reveal"));
    item.style.setProperty("--delay", `${Math.min(siblings.indexOf(item), 5) * 70}ms`);
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  items.forEach(item => revealObserver.observe(item));
}

/* ---------- Contact form ---------- */
const form = $("#contact-form") || document.createElement("form");
const status = $("#form-status") || document.createElement("p");

function setStatus(message, type) {
  status.textContent = message;
  status.className = `form-status${type ? ` is-${type}` : ""}`;
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const fields = $$("input, textarea", form);
  let firstInvalid = null;
  fields.forEach(field => {
    const invalid = !field.checkValidity();
    field.classList.toggle("is-invalid", invalid);
    field.setAttribute("aria-invalid", String(invalid));
    if (invalid && !firstInvalid) firstInvalid = field;
  });

  if (firstInvalid) {
    setStatus("Please fill in every field with a valid value.", "error");
    firstInvalid.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  if (SITE_CONFIG.email) {
    // Opens the visitor's email app with the message pre-filled.
    // To receive messages directly, connect a form service (e.g. Formspree) here instead.
    const body = `${data.message}\n\n— ${data.name} (${data.email})`;
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Opening your email app with the message ready to send.", "ok");
    form.reset();
  } else {
    setStatus("Message not sent: this form isn’t connected to an email address yet.", "error");
  }
});

form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid") && event.target.checkValidity()) {
    event.target.classList.remove("is-invalid");
    event.target.setAttribute("aria-invalid", "false");
  }
});

/* ---------- Back to top ---------- */
$("#back-to-top").addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- Init ----------
   Each step runs on its own. Before, one step that failed (for example, a
   missing element on a particular page) stopped every step after it, so
   scroll-reveal never ran and most of the page stayed invisible. */
function runStep(name, step) {
  try {
    step();
  } catch (err) {
    console.error(`${name} failed:`, err);
  }
}

runStep("renderProjects", renderProjects);
runStep("renderCertificates", renderCertificates);
runStep("renderSkills", renderSkills);
runStep("renderProjectConnector", renderProjectConnector);
runStep("renderStackSummary", renderStackSummary);
runStep("renderAchievements", renderAchievements);
runStep("renderProjectSummaries", renderProjectSummaries);
runStep("fillTechBadges", fillTechBadges);
runStep("applyCounts", applyCounts);
runStep("setupSkillsInteractions", setupSkillsInteractions);
runStep("applyConfigLinks", applyConfigLinks);
runStep("applyImages", applyImages);
runStep("setupFloatingTopButton", setupFloatingTopButton);
runStep("setupReveal", setupReveal);
window.addEventListener("load", checkIconFont);
