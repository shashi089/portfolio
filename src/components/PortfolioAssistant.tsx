"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Bot, Sparkles, Minimize2, X } from 'lucide-react';

interface Message {
    id: string;
    type: 'bot' | 'user';
    text: string;
    timestamp: Date;
}

// ── Static data (outside component — not re-created on every render) ───────────

const experienceData = [
    {
        company: "Cymbeline Innovation",
        role: "Software Engineer II",
        period: "Feb 2025 - Present",
        aliases: ["software engineer ii", "cymbeline", "wms lead", "frontend lead"],
        points: [
            "Currently serving as Frontend Lead on an enterprise Warehouse Management System (WMS).",
            "Own WMS frontend delivery using React.js, JavaScript, and Material UI.",
            "Develop a smart manufacturing application, including Quality Gate, with SvelteKit, TypeScript, Node.js, and Express.js.",
            "Build QR and laser-scanner workflows for receiving, picking, verification, and issuance.",
            "Deliver configurable QR label generation, printing, and quantity splitting for inventory, storage, and kit bins.",
            "Develop quality inspection flows with accept, reject, and hold quantities, plus bulk uploads for items, storage, and docks.",
            "Build smart factory screens for parameter analytics, machine thresholds, and workflow configuration.",
            "Lead feature planning and execution within sprint timelines, assign tasks to junior developers, and resolve blockers.",
            "Collaborate with business stakeholders to gather requirements and refine workflows.",
            "Implement role-based access control (RBAC) at the UI level.",
            "Integrate frontend modules with backend REST APIs for inventory, storage, reporting, and dashboards."
        ]
    },
    {
        company: "Cymbeline Innovation",
        role: "Software Engineer I",
        period: "Feb 2024 - Jan 2025",
        aliases: ["software engineer i", "se1"],
        points: [
            "Contributed as Software Engineer I on Stock Automation and early-phase WMS feature development.",
            "Developed frontend modules using React.js, TypeScript, and Material UI.",
            "Implemented UI flows for automated stock trading and monitoring dashboards.",
            "Built and integrated frontend components with backend REST APIs (Node.js, Express, MongoDB, Python, PostgreSQL).",
            "Demonstrated strong ownership and consistency, leading to promotion to Software Engineer II."
        ]
    },
    {
        company: "Flyers Soft",
        role: "Software Developer",
        period: "Jan 2023 - Jan 2024",
        aliases: ["flyers", "flyers soft"],
        points: [
            "Delivered frontend-heavy features using React.js, Nuxt.js, Vuetify, and Bootstrap.",
            "Developed REST APIs using Node.js, Express.js, and TypeScript.",
            "Implemented pixel-perfect UI from Figma, Zeplin, and Adobe XD designs.",
            "Mentored interns and junior developers on JavaScript, Git, and development best practices.",
            "Assisted with deployment and production support on DigitalOcean."
        ]
    },
    {
        company: "Triofi Technologies",
        role: "Software Developer",
        period: "Dec 2021 - Dec 2022",
        aliases: ["triofi"],
        points: [
            "Developed reusable React components and frontend modules.",
            "Built backend CRUD APIs using Node.js, Express, and TypeScript.",
            "Proposed and implemented UI/UX improvements.",
            "Collaborated with QA and business teams for feature releases.",
            "Joined as Intern (Dec 2021 – Feb 2022); converted to Full-Time Developer based on performance."
        ]
    },
    {
        company: "Vindhya e-infomedia",
        role: "Assistant Team Lead",
        period: "Jan 2019 - Dec 2020",
        aliases: ["vindhya", "team lead", "assistant team lead"],
        points: [
            "Coordinated with Level 1 technical support engineers to handle escalated issues.",
            "Provided real-time guidance during complex troubleshooting scenarios.",
            "Onboarded, mentored, and trained junior technical support engineers, improving team readiness."
        ]
    },
    {
        company: "Microsys",
        role: "Technical Support Engineer",
        period: "Oct 2017 - Dec 2018",
        aliases: ["microsys", "technical support"],
        points: [
            "Delivered first-level technical support for application installation, configuration, and basic networking.",
            "Conducted end-user training sessions on a mechanical-industry billing application.",
            "This role marked the beginning of his professional journey before transitioning to software development."
        ]
    }
];

const projectData = [
    {
        title: "Warehouse Management System (WMS)",
        aliases: ["wms", "warehouse", "logistics", "inventory", "qr tracking"],
        desc: "an enterprise-grade IIoT solution that manages inventory, storage IN/OUT, quality inspection, and BOM modules.",
        tech: "React.js, JavaScript, Material UI, integrated with IIoT hardware and REST APIs",
        highlights: [
            "Led frontend delivery for Inventory, Storage IN/OUT, Quality Inspection, and BOM modules.",
            "Implemented QR-based tracking and CSV bulk upload workflows.",
            "Built real-time dashboards for multi-warehouse inventory visibility.",
            "Implemented role-based access control (RBAC) at the UI level."
        ]
    },
    {
        title: "Stock Automation Platform",
        aliases: ["stock", "trading", "automation", "finance", "cron"],
        desc: "a high-frequency automated trading system featuring real-time buy/sell execution and Cron-based background jobs.",
        tech: "MERN Stack (MongoDB, Express, React, Node.js), Python, PostgreSQL, Socket.io for real-time updates",
        highlights: [
            "Developed automated stock trading workflows integrated with broker APIs.",
            "Implemented real-time buy/sell automation and Cron-based background jobs.",
            "Built comprehensive monitoring dashboards for trading activity."
        ]
    },
    {
        title: "IIoT Monitoring Dashboard",
        aliases: ["iiot", "monitoring", "dashboard", "analytics", "machine health", "production"],
        desc: "a comprehensive data visualization platform for tracking machine health, production metrics, and shift management in real-time, with Role-Based Access Control (RBAC).",
        tech: "Vue.js, Node.js, charting libraries (MEVN Stack)",
        highlights: [
            "Developed data visualization dashboard for machine health and performance trends.",
            "Implemented User Management with role-based access control (RBAC).",
            "Developed Shift Management and Production Planning modules."
        ]
    },
    {
        title: "QR Layout Designer & Libraries",
        aliases: ["qr", "qrlayout", "qrlayout-core", "qrlayout-ui", "npm library", "open source project", "layout designer"],
        desc: "an open-source suite of NPM tools for designing and printing QR labels. Includes qrlayout-core (logic library) and qrlayout-ui (framework-agnostic UI components).",
        tech: "TypeScript, JavaScript, React, framework-agnostic design",
        highlights: [
            "Published qrlayout-core to NPM: https://www.npmjs.com/package/qrlayout-core",
            "Published qrlayout-ui to NPM: https://www.npmjs.com/package/qrlayout-ui",
            "Built a comprehensive demo app: https://qr-layout-designer.netlify.app/"
        ]
    },
    {
        title: "E-Commerce Application",
        aliases: ["ecommerce", "e-commerce", "shopping", "cart", "product"],
        desc: "a responsive e-commerce platform with product catalog, filtering, and shopping cart functionality.",
        tech: "React.js, Bootstrap, JavaScript",
        highlights: [
            "Built responsive UI using Bootstrap and custom CSS.",
            "Implemented product filtering, search, and cart functionality.",
            "Optimized for performance and mobile devices."
        ]
    },
    {
        title: "HR Management System (HRMS)",
        aliases: ["hrms", "hr", "human resource", "payroll", "attendance", "employee management"],
        desc: "a comprehensive HR solution for employee management, payroll processing, and attendance tracking with secure authentication.",
        tech: "React.js, Bootstrap, Node.js, Express, MongoDB",
        highlights: [
            "Developed comprehensive employee management modules.",
            "Built backend for payroll processing and attendance tracking.",
            "Implemented secure authentication and role-based access."
        ]
    },
    {
        title: "Data Viz Charts",
        aliases: ["data viz", "data-viz", "charts", "csv", "excel"],
        desc: "an open-source app that turns CSV and Excel files into interactive charts, processed entirely in the browser.",
        tech: "SvelteKit, Svelte 5, TypeScript, Tailwind CSS, ApexCharts",
        highlights: [
            "Supports 12 chart types with export to SVG, PNG, and PDF.",
            "Live app: https://data-viz-charts.netlify.app/"
        ]
    }
];

const openSourceData = [
    {
        name: "qrlayout-core",
        aliases: ["qrlayout-core", "core library", "qr core"],
        desc: "A powerful core logic library for QR layout generation, handling complex calculations for sizing and positioning.",
        url: "https://www.npmjs.com/package/qrlayout-core",
        stats: "6,200+ downloads"
    },
    {
        name: "qrlayout-ui",
        aliases: ["qrlayout-ui", "ui library", "qr ui"],
        desc: "A framework-agnostic UI component library for qrlayout-core. Works seamlessly with React, Vue, Angular, or Vanilla JS.",
        url: "https://www.npmjs.com/package/qrlayout-ui",
        stats: "4,700+ downloads"
    },
    {
        name: "env-drift-check",
        aliases: ["env-drift-check", "envwise", "env cli", "dotenv check", "environment check"],
        desc: "A CLI tool to detect drift between .env.example / .env.template and your actual .env files, ensuring environment consistency across teams.",
        url: "https://www.npmjs.com/package/env-drift-check",
        stats: "3,600+ downloads"
    }
];

const skillsData = {
    frontend: ["React.js", "Next.js", "Vue.js", "Nuxt.js", "Svelte", "SvelteKit", "TypeScript", "JavaScript (ES6+)", "HTML5/CSS3", "Tailwind CSS", "Material UI", "Vuetify", "Bootstrap"],
    backend: ["Node.js", "Express.js", "Python (FastAPI)", "RESTful APIs"],
    database: ["MongoDB", "PostgreSQL", "Cron Jobs", "Deployment", "DevOps Basics"],
    tools: ["Git/GitHub", "Postman", "VS Code", "Performance Optimization", "Scalable Architecture", "RBAC"]
};

const educationData = [
    {
        degree: "B.E. in Electronics and Communication Engineering",
        school: "BLDEA's College of Engineering and Technology, Bijapur",
        year: "2017"
    },
    {
        degree: "PUC (Higher Secondary Education)",
        school: "SNJPNM'S PU Science College, Nidasoshi",
        year: "2013"
    },
    {
        degree: "SSLC (Secondary Education)",
        school: "Rani Channamma High School, Hukkeri",
        year: "2011"
    }
];

// ── Unique ID generator ────────────────────────────────────────────────────────
let msgIdCounter = 0;
const nextMsgId = () => (++msgIdCounter).toString();

// ── Inline markdown renderer ───────────────────────────────────────────────────
function renderMarkdown(text: string) {
    const parts: React.ReactNode[] = [];
    const regex = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
    let lastIndex = 0;
    let key = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push(text.slice(lastIndex, match.index));
        }
        if (match[1] !== undefined) {
            parts.push(<strong key={key++} className="font-semibold text-white">{match[1]}</strong>);
        } else if (match[2] !== undefined) {
            parts.push(<em key={key++}>{match[2]}</em>);
        } else if (match[3] !== undefined) {
            parts.push(
                <a key={key++} href={match[4]} target="_blank" rel="noopener noreferrer"
                   className="text-violet-400 underline hover:text-violet-300">
                    {match[3]}
                </a>
            );
        }
        lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }
    return parts;
}

// ── Response generator helpers ────────────────────────────────────────────────

const CONTACT_EMAIL = "shashidharnaik8@gmail.com";

/** True if any term appears in q as a whole word or phrase (simple plurals allowed), so "hr" does not match "three". */
function has(q: string, ...terms: string[]): boolean {
    return terms.some(term => {
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(?<![a-z0-9])${escaped}(?:s|es)?(?![a-z0-9])`).test(q);
    });
}

function matchAssistantQuestion(q: string): string | null {
    if (/^(hi|hello|hey|greetings|howdy|sup|yo)[\s!?.]*$/.test(q))
        return "Hello! Great to have you here. I can tell you about Shashidhar's WMS expertise, his open-source packages, or his full work history. What would you like to know?";

    if (has(q, 'who are you', 'your name'))
        return "I'm Shashidhar's Portfolio Assistant! I have ready answers about his 5+ years of professional experience, technical skills, projects, open-source contributions, and education. Try asking: 'What is your tech stack?', 'Tell me about WMS', or 'What open source packages have you built?'";

    return null;
}

// Common recruiter questions. Runs before the topic matchers because words like "hire" and "work" appear in both.
function matchRecruiterQuestion(q: string): string | null {
    if (/\bwhy\b.*\bhire\b/.test(q) || has(q, 'why you', 'strength', 'best at'))
        return "You should hire Shashidhar because he brings a rare blend of **architectural vision** and hands-on execution. He doesn't just write code — he builds scalable, maintainable systems that drive business value, from leading enterprise WMS projects to publishing open-source tools used by the community. He's also a strong team player and mentor.";

    if (has(q, 'salary', 'salaries', 'ctc', 'compensation', 'notice period', 'remote', 'remotely', 'relocate', 'relocation', 'when can you join', 'when can you start'))
        return `That's best discussed with Shashidhar directly. Please email him at ${CONTACT_EMAIL}.`;

    if (has(q, 'location', 'located', 'bangalore', 'bengaluru') || /\bwhere\b.*\b(based|live|from)\b/.test(q))
        return "Shashidhar is based in **Bangalore, Karnataka, India**.";

    if (/\b(current|currently|present|latest)\b.*\b(role|job|company|position|employer|work|working)\b/.test(q) || /\b(where|which company)\b.*\b(work|working)\b/.test(q))
        return "Shashidhar is currently a **Software Engineer II** at **Cymbeline Innovation Pvt. Ltd**, since February 2025. He is the Frontend Lead on an enterprise Warehouse Management System (WMS) built with React, and also works on a smart manufacturing application built with SvelteKit, TypeScript, Node.js, and Express.js.";

    return null;
}

function matchOpenSource(q: string): string | null {
    if (!has(q, 'open source', 'open-source', 'opensource', 'npm', 'package', 'library', 'libraries', 'publish', 'published')) return null;
    const pkg = openSourceData.find(p => has(q, ...p.aliases));
    if (pkg) return `**${pkg.name}**: ${pkg.desc} It has ${pkg.stats}. You can find it at: ${pkg.url}`;
    const pkgList = openSourceData.map(p => `**${p.name}** (${p.stats})`).join(', ');
    return `Shashidhar has published ${openSourceData.length} open-source NPM packages: ${pkgList}. Ask about any one of them to learn more!`;
}

function matchSpecificEntity(q: string): string | null {
    const pkg = openSourceData.find(p => has(q, ...p.aliases));
    if (pkg) return `**${pkg.name}**: ${pkg.desc} It has ${pkg.stats}. Check it out at: ${pkg.url}`;

    const exp = experienceData.find(e => has(q, ...e.aliases));
    if (exp) return `At **${exp.company}** as *${exp.role}* (${exp.period}): ${exp.points.join(" ")}`;

    const proj = projectData.find(p => has(q, ...p.aliases));
    if (proj) return `**${proj.title}** is ${proj.desc} Built using: ${proj.tech}. Key highlights: ${proj.highlights.join(" | ")}`;

    return null;
}

function matchSpecificSkill(q: string): string | null {
    if (has(q, 'react', 'reactjs')) return "Shashidhar has **5+ years** of React.js experience, building enterprise WMS modules, trading dashboards, and e-commerce platforms. He uses TypeScript and Material UI for type-safe, scalable interfaces.";
    if (has(q, 'sveltekit', 'svelte', 'sveltejs')) return "Shashidhar uses **SvelteKit** with TypeScript, Node.js, and Express.js on a smart manufacturing application in his current role. He also builds open-source apps with **Svelte 5**: his **Data Viz Charts** app turns CSV and Excel files into interactive charts: https://data-viz-charts.netlify.app/";
    if (has(q, 'tailwind', 'tailwindcss')) return "Shashidhar uses **Tailwind CSS** for rapid, utility-first styling — including in his personal projects and this very portfolio.";
    if (has(q, 'vue', 'vuejs', 'nuxt', 'nuxtjs')) return "Shashidhar has worked with **Vue.js** (for the IIoT Monitoring Dashboard) and **Nuxt.js** (at Flyers Soft for SSR web applications). He also used Vuetify as a UI library.";
    if (has(q, 'python', 'fastapi')) return "Shashidhar works with **Python** and FastAPI for backend development, used in the Stock Automation Platform alongside Node.js and PostgreSQL.";
    if (has(q, 'node', 'nodejs', 'express', 'expressjs')) return "Shashidhar builds REST APIs with **Node.js** and **Express.js**, used across WMS, Stock Automation, HRMS, and other projects. He is comfortable with both JavaScript and TypeScript in the backend.";
    if (has(q, 'mongodb', 'mongo', 'database', 'postgresql', 'postgres')) return "Shashidhar works with **MongoDB** (used in WMS, Stock, HRMS projects) and **PostgreSQL** (used in the Stock Automation Platform). He designs schemas and integrates REST APIs with databases.";
    if (has(q, 'typescript')) return "**TypeScript** is one of Shashidhar's primary languages. He uses it for type-safe frontend development (React + MUI) and backend APIs (Node.js + Express), ensuring maintainable, scalable code.";
    if (has(q, "next.js", "nextjs")) return "Shashidhar works with **Next.js**. This portfolio is built with Next.js, TypeScript, and Tailwind CSS.";
    if (has(q, "javascript")) return "**JavaScript (ES6+)** is one of Shashidhar's core languages, alongside TypeScript. He uses it across React and Vue frontends and Node.js backends.";
    return null;
}

// Order matters: narrower topics first, since "work" and "experience" show up in many questions.
function matchBroadTopic(q: string): string | null {
    if (has(q, 'how many years', 'how long', 'years of experience', 'total experience'))
        return "Shashidhar has **5+ years** of software development experience, since December 2021. Before that, he worked about 3 years in technical support.";

    if (has(q, 'resume', 'cv', 'download'))
        return "You can download Shashidhar's resume with the **Download CV** button at the top of this page.";

    if (has(q, 'contact', 'email', 'hire', 'hiring', 'reach', 'call', 'phone', 'available', 'availability'))
        return "Shashidhar is open to new opportunities! You can reach him at shashidharnaik8@gmail.com or via the Contact section on this page, connect on LinkedIn: linkedin.com/in/shashidhar-naik-aab5b512a, or check his GitHub: github.com/shashi089";

    if (has(q, 'github', 'linkedin', 'npmjs', 'social', 'profile'))
        return "Find Shashidhar online: **GitHub** → github.com/shashi089 | **LinkedIn** → linkedin.com/in/shashidhar-naik-aab5b512a | **NPM** → npmjs.com/~shashidharlbs";

    if (has(q, 'education', 'educational', 'degree', 'college', 'university', 'study', 'studied', 'qualification')) {
        const eduList = educationData.map(e => `**${e.degree}** from ${e.school} (${e.year})`).join(' | ');
        return `Shashidhar's education: ${eduList}. His engineering background in Electronics & Communication laid the foundation for his transition into software development.`;
    }

    if (has(q, 'project', 'built', 'portfolio', 'case study', 'case studies', 'work sample'))
        return "Shashidhar has built 7 major projects: 1) **Warehouse Management System (WMS)** – enterprise IIoT solution, 2) **Stock Automation Platform** – real-time trading system, 3) **IIoT Monitoring Dashboard** – machine health analytics, 4) **QR Layout Designer & Libraries** – open-source NPM tools, 5) **E-Commerce Application** – responsive shopping platform, 6) **HR Management System (HRMS)** – employee & payroll management, 7) **Data Viz Charts** – SvelteKit app for charting CSV/Excel files. Which one would you like to explore?";

    if (has(q, 'skill', 'tech', 'technology', 'technologies', 'stack', 'language', 'framework', 'tool'))
        return `Shashidhar's full tech stack: **Frontend**: ${skillsData.frontend.join(', ')} | **Backend & APIs**: ${skillsData.backend.join(', ')} | **Database & Cloud**: ${skillsData.database.join(', ')} | **Tools & Concepts**: ${skillsData.tools.join(', ')}`;

    if (has(q, 'experience', 'history', 'career', 'work', 'worked', 'working', 'job', 'background'))
        return "Shashidhar has **5+ years** in software development. His career: **Software Engineer II** at Cymbeline Innovation (Feb 2025–Present) → **Software Engineer I** at Cymbeline (Feb 2024–Jan 2025) → **Software Developer** at Flyers Soft (2023–2024) → **Software Developer** at Triofi Technologies (2021–2022). Before that, he was an **Assistant Team Lead** at Vindhya e-infomedia (2019–2020) and a **Technical Support Engineer** at Microsys (2017–2018).";

    return null;
}

// Runs last, so "tell me about your projects" reaches the projects answer instead of this one.
function matchBio(q: string): string | null {
    if (!has(q, 'yourself', 'introduce', 'introduction', 'intro', 'bio', 'shashi', 'shashidhar') && !/\babout (you|him)\b/.test(q)) return null;
    return "Shashidhar is a **Software Engineer II** with 5+ years of experience building scalable, enterprise-grade web applications. He currently leads frontend delivery for an enterprise WMS. His journey began in technical support before transitioning into full-stack development. He is also an active open-source contributor, having published **qrlayout-core**, **qrlayout-ui**, and **env-drift-check** on NPM.";
}

// ── Response generator (outside component — uses only module-level data) ───────
function generateResponse(input: string): string {
    const q = input.toLowerCase();
    return (
        matchAssistantQuestion(q) ??
        matchRecruiterQuestion(q) ??
        matchOpenSource(q) ??
        matchSpecificEntity(q) ??
        matchSpecificSkill(q) ??
        matchBroadTopic(q) ??
        matchBio(q) ??
        `I don't have an answer for that. I can answer questions about: **experience**, **projects**, **skills**, **open source**, **education**, **location**, and **contact details**. For anything else, email Shashidhar at ${CONTACT_EMAIL}.`
    );
}

// ── Component ──────────────────────────────────────────────────────────────────

const PortfolioAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showGreeting, setShowGreeting] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!isOpen) setShowGreeting(true);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isOpen) setShowGreeting(false);
    }, [isOpen]);

    const [messages, setMessages] = useState<Message[]>([
        {
            id: nextMsgId(),
            type: 'bot',
            text: "Hi there! I'm Shashidhar's Portfolio Assistant. Ask me about his WMS expertise, React/Next.js skills, open-source packages, or professional background!",
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
        };
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, isOpen]);

    const sendMessage = (text: string) => {
        if (!text.trim() || isTyping) return;

        setMessages(prev => [...prev, {
            id: nextMsgId(),
            type: 'user',
            text,
            timestamp: new Date()
        }]);
        setIsTyping(true);

        typingTimerRef.current = setTimeout(() => {
            setMessages(prev => [...prev, {
                id: nextMsgId(),
                type: 'bot',
                text: generateResponse(text),
                timestamp: new Date()
            }]);
            setIsTyping(false);
            typingTimerRef.current = null;
        }, 1000);
    };

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        sendMessage(inputValue);
        setInputValue('');
    };

    const quickAsks = ["Experience", "Projects", "Skills", "Open Source", "Contact"];

    return (
        <>
            {/* Greeting Bubble */}
            <AnimatePresence>
                {!isOpen && showGreeting && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed bottom-24 right-6 z-50 max-w-[280px]"
                    >
                        <div className="bg-slate-800 text-slate-200 px-4 py-3 rounded-2xl rounded-br-sm shadow-xl border border-slate-700/50 flex items-start gap-3 relative before:content-[''] before:absolute before:bottom-[-6px] before:right-6 before:w-3 before:h-3 before:bg-slate-800 before:border-r before:border-b before:border-slate-700/50 before:rotate-45">
                            <div className="flex-1">
                                <p className="text-sm font-medium">👋 Hi there! I can help you explore my projects and experience.</p>
                            </div>
                            <button
                                onClick={() => setShowGreeting(false)}
                                className="p-1 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            <motion.button
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all duration-300 ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'bg-violet-600 text-white'
                    }`}
            >
                <MessageSquare className="w-6 h-6" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="fixed bottom-6 right-6 w-[90vw] md:w-[380px] h-[600px] max-h-[85vh] bg-slate-900 border border-slate-700/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 backdrop-blur-xl"
                        style={{ boxShadow: '0 0 50px -12px rgba(0,0,0,0.5)' }}
                    >
                        <div className="p-4 border-b border-slate-700/50 bg-slate-800/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center relative">
                                    <Bot className="w-6 h-6 text-white" />
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-100">Portfolio Assistant</h3>
                                    <p className="text-xs text-violet-400 flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" /> Online
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white"
                            >
                                <Minimize2 className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id}
                                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl shadow-sm ${msg.type === 'user'
                                            ? 'bg-violet-600 text-white rounded-tr-sm'
                                            : 'bg-slate-800 text-slate-200 border border-slate-700/50 rounded-tl-sm'
                                            }`}
                                    >
                                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                            {msg.type === 'bot' ? renderMarkdown(msg.text) : msg.text}
                                        </p>
                                        <span className="text-[10px] opacity-50 mt-1 block px-1">
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-slate-800 border border-slate-700/50 p-3 rounded-2xl rounded-tl-sm flex gap-2 items-center">
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce"></span>
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce delay-75"></span>
                                        <span className="w-2 h-2 bg-violet-500/50 rounded-full animate-bounce delay-150"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {messages.length < 4 && !isTyping && (
                            <div className="px-4 pb-2">
                                <p className="text-xs text-slate-500 mb-2 pl-1">Suggested topics:</p>
                                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                                    {quickAsks.map(qa => (
                                        <button
                                            key={qa}
                                            onClick={() => sendMessage(qa)}
                                            className="whitespace-nowrap px-3 py-1.5 bg-slate-800/50 border border-slate-700 hover:border-violet-500/50 hover:bg-violet-500/10 rounded-full text-xs text-slate-300 transition-colors"
                                        >
                                            {qa}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-700/50 bg-slate-800/30">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Ask about skills, projects..."
                                    className="flex-1 bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-violet-500/50 transition-colors placeholder:text-slate-600"
                                />
                                <button
                                    type="submit"
                                    disabled={!inputValue.trim() || isTyping}
                                    className="bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-colors shadow-lg shadow-violet-600/20"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default PortfolioAssistant;
