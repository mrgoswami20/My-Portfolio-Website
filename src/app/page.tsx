"use client";

import React, { useState, useEffect } from "react";
import {
  Mail,
  FileDown,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Cpu,
  Database,
  Search,
  CheckCircle2,
  Menu,
  X,
  Sparkles,
  Clipboard,
  Check,
  Sun,
  Moon,
  Phone,
  MapPin,
  Clock,
  Send,
  ArrowUp
} from "lucide-react";

export default function Home() {
  // Interactive State
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [skillsCategory, setSkillsCategory] = useState("all");
  const [emailCopied, setEmailCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [theme, setTheme] = useState("dark"); // Default is dark

  // Search & Command Palette Modal state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Contact Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Initialize and apply theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  };

  // Smooth scroll handler
  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Keyboard shortcut listener for Ctrl+K Search Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Copy email to clipboard
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("rohitrajgoswami12@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  // Copy phone to clipboard
  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+916206309485");
    setPhoneCopied(true);
    setTimeout(() => setPhoneCopied(false), 2000);
  };

  // Form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Mocks Form Submit
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "summary", "skills", "experience", "projects", "education", "certifications", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Search Index for the command modal
  const searchIndex = [
    { type: "Skill", title: "LLMs (ChatGPT, Gemini, Claude)", section: "skills" },
    { type: "Skill", title: "LangChain & LlamaIndex", section: "skills" },
    { type: "Skill", title: "Prompt Engineering & Chaining", section: "skills" },
    { type: "Skill", title: "Structured Outputs (JSON, Schemas)", section: "skills" },
    { type: "Skill", title: "Python (Data Analysis & ML)", section: "skills" },
    { type: "Skill", title: "SQL & Relational Databases", section: "skills" },
    { type: "Experience", title: "Process Associate at Genpact", section: "experience" },
    { type: "Experience", title: "Data Analyst Intern at TechSaksham", section: "experience" },
    { type: "Project", title: "Wyee App (React, FastAPI, Web Sockets)", section: "projects" },
    { type: "Project", title: "Self-Operational AI Framework for Moderation", section: "projects" },
    { type: "Project", title: "Twitter Sentiment Analysis (NLP)", section: "projects" },
    { type: "Project", title: "Retail Sales & Customer Behavior Analysis Dashboard (Power BI)", section: "projects" },
    { type: "Project", title: "Full-Stack Calculator Platform (Freelance React Project)", section: "projects" },
    { type: "Achievement", title: "Gen AI Academy & Vertex AI", section: "certifications" },
    { type: "Achievement", title: "Machine Learning Certification", section: "certifications" },
    { type: "Education", title: "IIT Patna M.Tech (AI & Data Science)", section: "education" },
    { type: "Education", title: "Chandigarh University B.E. (Computer Science)", section: "education" },
  ];

  const filteredSearchIndex = searchQuery.trim() === ""
    ? []
    : searchIndex.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.type.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleSearchSelect = (item: { section: string }) => {
    setSearchOpen(false);
    setSearchQuery("");
    
    // Scroll to section
    handleScrollTo(item.section);
    
    // Highlight flash element
    setTimeout(() => {
      const el = document.getElementById(item.section);
      if (el) {
        el.classList.add("ring-2", "ring-blue-500", "ring-offset-4", "dark:ring-offset-zinc-950", "transition-all", "duration-500");
        setTimeout(() => {
          el.classList.remove("ring-2", "ring-blue-500", "ring-offset-4", "dark:ring-offset-zinc-950");
        }, 2000);
      }
    }, 500);
  };

  // Skills structure
  const skillsData = [
    {
      name: "LLMs (ChatGPT, Gemini, Claude)",
      category: "ai",
      level: "Expert"
    },
    {
      name: "LangChain & LlamaIndex",
      category: "ai",
      level: "Advanced"
    },
    {
      name: "Prompt Chaining & Prompt Engineering",
      category: "ai",
      level: "Expert"
    },
    {
      name: "Few-Shot / Zero-Shot Prompting",
      category: "ai",
      level: "Expert"
    },
    {
      name: "Structured Outputs (JSON, Schemas)",
      category: "data",
      level: "Expert"
    },
    {
      name: "OCR Document Processing",
      category: "data",
      level: "Advanced"
    },
    {
      name: "Python (Data Analysis & ML Libraries)",
      category: "data",
      level: "Expert"
    },
    {
      name: "SQL & Relational Databases",
      category: "data",
      level: "Advanced"
    },
    {
      name: "Context & Vector Management",
      category: "data",
      level: "Advanced"
    },
    {
      name: "ML Evaluation Metrics (Accuracy, Precision, F1)",
      category: "debug",
      level: "Advanced"
    },
    {
      name: "Error Analysis & Quality Debugging",
      category: "debug",
      level: "Expert"
    },
    {
      name: "Edge Case Handling in Unstructured Data",
      category: "debug",
      level: "Expert"
    },
    {
      name: "RLAIF (Feedback Learning Principles)",
      category: "debug",
      level: "Intermediate"
    },
    {
      name: "Agentic Development Kit (ADK)",
      category: "tools",
      level: "Advanced"
    },
    {
      name: "AI-Assisted Refactoring & Debugging",
      category: "tools",
      level: "Expert"
    },
    {
      name: "Workflow Automation",
      category: "tools",
      level: "Expert"
    },
    {
      name: "Git & Version Control",
      category: "tools",
      level: "Expert"
    },
    {
      name: "VS Code & Modern IDE Environments",
      category: "tools",
      level: "Expert"
    }
  ];

  const filteredSkills = skillsCategory === "all" 
    ? skillsData 
    : skillsData.filter(s => s.category === skillsCategory);

  return (
    <div className="min-h-screen grid-pattern text-zinc-900 dark:text-zinc-100 relative font-sans transition-colors duration-300 w-full overflow-x-hidden">
      
      {/* Background glow orbs - Static hardware-accelerated nodes for Lighthouse 100 */}
      <div className="absolute top-0 left-0 right-0 h-[1000px] radial-glow pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-[800px] radial-glow-footer pointer-events-none z-0" />
      
      {/* Premium ambient static glow particle rings */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute top-[50%] right-[5%] w-80 h-80 bg-cyan-500/5 dark:bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] left-[15%] w-96 h-96 bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Header & Sticky Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => handleScrollTo("hero")}>
            <div className="relative w-10 h-10 select-none">
              {/* Radiating buzz animation layers */}
              <div className="logo-ripple-ring logo-ripple-1 bg-blue-500/5 dark:bg-blue-500/10" />
              <div className="logo-ripple-ring logo-ripple-2 bg-blue-500/5 dark:bg-blue-500/10" />
              <div className="logo-ripple-ring logo-ripple-3 bg-blue-500/5 dark:bg-blue-500/10" />
              
              {/* Main initials logo element */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-lg text-white shadow-md shadow-blue-500/20 transform group-hover:scale-105 transition-all z-10">
                RG
              </div>
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-800 to-zinc-950 dark:from-white dark:to-zinc-300">
              Rohit Goswami
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { id: "hero", label: "Home" },
              { id: "skills", label: "Skills" },
              { id: "experience", label: "Experience" },
              { id: "projects", label: "Projects" },
              { id: "certifications", label: "Achievements" },
              { id: "contact", label: "Contact" }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`text-sm font-semibold tracking-wide transition-colors duration-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer ${
                  activeSection === item.id 
                    ? "text-blue-600 dark:text-blue-400 font-extrabold" 
                    : "text-zinc-600 dark:text-zinc-400"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {/* Search Input Mock Bar (Ctrl+K palette launcher) */}
            <button
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200 transition-all shadow-sm"
              title="Search Portfolio"
              aria-label="Open search command palette"
            >
              <Search size={14} />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-[10px] font-mono leading-none">
                Ctrl K
              </kbd>
            </button>

            {/* Theme Toggle Button - Audited with aria-label for Lighthouse 100 */}
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/80 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-sm"
              title={theme === "dark" ? "Toggle Light Mode" : "Toggle Dark Mode"}
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex md:hidden items-center gap-1.5">
            {/* Mobile Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors"
              aria-label="Search items"
            >
              <Search size={20} />
            </button>

            {/* Theme Toggle Mobile - Audited with aria-label for Lighthouse 100 */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors"
              title="Toggle Theme"
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Menu Button - Audited with aria-label for Lighthouse 100 */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 transition-colors"
              aria-label={mobileMenuOpen ? "Close main navigation menu" : "Open main navigation menu"}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel border-b border-zinc-200/80 dark:border-zinc-800/80 px-4 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-5 duration-200 bg-white dark:bg-zinc-950">
            {[
              { id: "hero", label: "Home" },
              { id: "skills", label: "Skills" },
              { id: "experience", label: "Experience" },
              { id: "projects", label: "Projects" },
              { id: "certifications", label: "Achievements" },
              { id: "contact", label: "Contact" }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`text-left text-base py-2 transition-colors ${
                  activeSection === item.id 
                    ? "text-blue-600 dark:text-blue-400 font-bold" 
                    : "text-zinc-700 dark:text-zinc-300"
                }`}
              >
                {item.label}
              </button>
            ))}
            <hr className="border-zinc-200 dark:border-zinc-800 my-1" />
            <a
              href="/Rohit_Goswami_Resume_AI_Engineer.pdf"
              download="Rohit_Goswami_Resume_AI_Engineer.pdf"
              className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-bold transition-all"
            >
              <FileDown size={18} />
              Download Resume
            </a>
          </div>
        )}
      </header>

      {/* Ctrl+K Search Overlay Modal */}
      {searchOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/75 backdrop-blur-sm transition-all duration-300"
          onClick={() => setSearchOpen(false)}
        >
          <div 
            className="w-full max-w-xl rounded-2xl glass-panel bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 p-4 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-3 py-2.5 bg-zinc-100 dark:bg-zinc-900/60 rounded-xl border border-zinc-200 dark:border-zinc-800 focus-within:border-blue-500/50 transition-colors">
              <Search size={18} className="text-zinc-500 dark:text-zinc-500" />
              <input
                type="text"
                placeholder="Search skills, projects, experience..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:outline-none"
                autoFocus
              />
              <button 
                onClick={() => setSearchOpen(false)}
                className="text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 px-2 py-1 rounded bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 font-semibold"
              >
                ESC
              </button>
            </div>

            {/* Results Display */}
            <div className="mt-4 max-h-[300px] overflow-y-auto space-y-1.5 pr-1">
              {searchQuery.trim() === "" ? (
                <div className="text-center py-6 text-zinc-500 dark:text-zinc-400">
                  <p className="text-sm font-medium">Search command palette</p>
                  <p className="text-xs mt-1">Type to search across technical skills, timeline, education, and achievements.</p>
                </div>
              ) : filteredSearchIndex.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center py-6">
                  No matching results found for &quot;{searchQuery}&quot;
                </p>
              ) : (
                filteredSearchIndex.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSearchSelect(item)}
                    className="w-full text-left flex items-center justify-between p-3 rounded-xl hover:bg-blue-500/5 dark:hover:bg-blue-500/10 border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-blue-500/20 group-hover:text-blue-500 dark:group-hover:text-blue-400">
                        {item.type}
                      </span>
                      <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <ExternalLink size={14} className="text-zinc-400 dark:text-zinc-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-28 pb-16">
        
        {/* HERO SECTION */}
        <section id="hero" className="py-12 md:py-24 flex flex-col items-center justify-center text-center">
          {/* Pulsing Active Status Bar Widget */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-semibold tracking-wide uppercase mb-6 shadow-inner">
            <Sparkles size={12} className="text-blue-600 dark:text-blue-400 animate-pulse" />
            Available for New Projects
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-6">
            <span className="block text-zinc-800 dark:text-zinc-100 mb-2">I&apos;m Rohit Kumar Goswami</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 dark:from-blue-400 dark:via-cyan-400 dark:to-indigo-400 drop-shadow-sm font-black">
              Data Analyst & AI Specialist
            </span>
          </h1>

          <p className="max-w-2xl text-zinc-700 dark:text-zinc-400 text-base sm:text-lg md:text-xl leading-relaxed mb-10 font-medium">
            M.Tech graduate from <span className="text-zinc-950 dark:text-white font-bold">IIT Patna</span> (9.0 GPA) specializing in Generative AI, schema-driven data extraction workflows, context management, and workflow automation. Leveraging modern LLMs and agentic architectures to convert unstructured chaos into intelligent data.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 w-full sm:w-auto">
            <a
              href="/Rohit_Goswami_Resume_AI_Engineer.pdf"
              download="Rohit_Goswami_Resume_AI_Engineer.pdf"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-blue-500/10 hover:shadow-blue-500/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer w-full sm:w-auto justify-center"
            >
              <FileDown size={18} />
              Download Resume
            </a>
            
            <button
              onClick={() => handleScrollTo("contact")}
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white dark:bg-zinc-900/80 hover:bg-zinc-100 dark:hover:bg-zinc-800/90 text-zinc-800 dark:text-zinc-100 font-semibold border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer w-full sm:w-auto"
            >
              Get in Touch
            </button>
          </div>

          {/* Social Icons Row Widget */}
          <div className="flex flex-wrap items-center justify-center gap-4 p-3.5 rounded-2xl glass-panel border-zinc-200 dark:border-zinc-800 bg-white/20 dark:bg-zinc-900/20 mx-auto w-fit max-w-full">
            <a
              href="https://github.com/mrgoswami20"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Portfolio"
              className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 hover:border-blue-500/30 hover:bg-zinc-100 dark:hover:bg-zinc-800/85 hover:scale-105 transition-all shadow-sm"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/in/mrgoswami20/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 hover:border-blue-500/30 hover:bg-zinc-100 dark:hover:bg-zinc-800/85 hover:scale-105 transition-all shadow-sm"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
              </svg>
            </a>

            <a
              href="https://leetcode.com/u/rohitrajgoswami12/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 hover:border-blue-500/30 hover:bg-zinc-100 dark:hover:bg-zinc-800/85 hover:scale-105 transition-all shadow-sm"
              title="LeetCode Profile"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.102 17.93l-2.69 2.607c-.466.467-1.111.662-1.744.53a1.595 1.595 0 0 1-.724-.341L6.39 16.174a3.178 3.178 0 0 1-.943-2.227 3.156 3.156 0 0 1 .943-2.228l7.19-7.15c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.672l-7.19 7.15a1.193 1.193 0 0 0-.362.853c0 .321.127.63.362.854l4.554 4.523a.193.193 0 0 0 .146.06c.054 0 .108-.021.146-.06l2.72-2.636a1.21 1.21 0 0 1 1.7 0 1.196 1.196 0 0 1 0 1.697zm-6.22-4.148L17.07 6.643c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.672l-7.19 7.15c-.466.463-1.217.463-1.684 0a1.196 1.196 0 0 1 0-1.684zm-3.49-3.46l7.19-7.15c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.673l-7.19 7.15c-.466.463-1.217.463-1.684 0a1.196 1.196 0 0 1 0-1.683z" />
              </svg>
            </a>
            
            <div className="relative">
              <button
                onClick={handleCopyEmail}
                className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 hover:border-blue-500/30 hover:bg-zinc-100 dark:hover:bg-zinc-800/85 hover:scale-105 transition-all shadow-sm cursor-pointer"
                title="Copy Email to Clipboard"
                aria-label="Copy email address to clipboard"
              >
                {emailCopied ? <Check size={20} className="text-blue-600 dark:text-blue-400" /> : <Mail size={22} />}
              </button>
              {emailCopied && (
                <span className="absolute bottom-14 left-1/2 transform -translate-x-1/2 text-xs bg-blue-500 text-white px-2 py-1 rounded font-semibold whitespace-nowrap animate-bounce shadow-md">
                  Copied!
                </span>
              )}
            </div>
          </div>
        </section>

        {/* SUMMARY SPOTLIGHT */}
        <section id="summary" className="py-12 border-t border-zinc-200/50 dark:border-zinc-900/50">
          <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 rounded-3xl p-8 md:p-12 relative overflow-hidden bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:via-zinc-900/30 dark:to-zinc-900/10 shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Cpu size={18} />
              </span>
              Professional Profile
            </h2>
            
            <p className="text-zinc-800 dark:text-zinc-300 text-base sm:text-lg leading-relaxed mb-6 font-medium">
              Innovative AI Engineer and Data Science specialist with hands-on experience in Generative AI, Large Language Models (LLMs), and prompt engineering. Adept at designing schema-driven extraction workflows, optimizing structured outputs (JSON), and integrating feedback loops to enhance model accuracy.
            </p>
            <p className="text-zinc-800 dark:text-zinc-300 text-base sm:text-lg leading-relaxed font-medium">
              Strong analytical problem-solver capable of debugging edge cases in unstructured data, utilizing modern AI frameworks, and collaborating with cross-functional teams to build scalable, AI-driven document intelligence solutions.
            </p>
          </div>
        </section>

        {/* TECHNICAL SKILLS MATRIX */}
        <section id="skills" className="py-16 border-t border-zinc-200/50 dark:border-zinc-900/50">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-800 to-zinc-950 dark:from-white dark:to-zinc-300">
              Technical Skill Matrix
            </h2>
            <p className="max-w-md mx-auto text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-3 font-medium">
              Categorized directory of core technical competencies, systems, and debugging methodologies.
            </p>
          </div>

          {/* Interactive Filtering Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { id: "all", label: "All Skills" },
              { id: "ai", label: "AI & Prompting" },
              { id: "data", label: "Data & Extraction" },
              { id: "debug", label: "Evaluation & Debugging" },
              { id: "tools", label: "Tools & Methods" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSkillsCategory(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-sm ${
                  skillsCategory === tab.id
                    ? "bg-zinc-950 text-white dark:bg-blue-500 dark:text-zinc-950 shadow-md"
                    : "bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill, idx) => (
              <div
                key={idx}
                className="glass-panel border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-5 hover:border-blue-500/30 hover:bg-white dark:hover:bg-zinc-900/40 transition-all duration-300 flex items-center justify-between group shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-zinc-800 dark:text-zinc-300 text-sm font-semibold leading-tight">{skill.name}</span>
                </div>
                <span className={`text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-md ${
                  skill.level === "Expert" 
                    ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20" 
                    : skill.level === "Advanced"
                    ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                    : "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20"
                }`}>
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* WORK EXPERIENCE timeline */}
        <section id="experience" className="py-16 border-t border-zinc-200/50 dark:border-zinc-900/50">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-800 to-zinc-950 dark:from-white dark:to-zinc-300">
              Professional Journey
            </h2>
            <p className="max-w-md mx-auto text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-3 font-medium">
              Chronological snapshot of technical roles, project ownership, and corporate contributions.
            </p>
          </div>

          <div className="max-w-3xl mx-auto relative pl-8 sm:pl-10 border-l border-zinc-200 dark:border-zinc-800">
            {/* Timeline Item 1 - Genpact */}
            <div className="relative mb-12 group">
              <div className="absolute -left-[45px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-zinc-950 border-4 border-blue-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform" />
              
              <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 hover:border-blue-500/30 transition-all duration-300 shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight">Process Associate</h3>
                    <p className="text-base text-blue-600 dark:text-blue-400 font-extrabold mt-0.5">Genpact</p>
                  </div>
                  <div className="inline-flex px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-400 font-bold w-fit shadow-inner">
                    Jan 2025 – May 2026
                  </div>
                </div>

                <ul className="space-y-3.5 text-zinc-800 dark:text-zinc-300 text-sm sm:text-base leading-relaxed font-medium">
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0 mt-1.5">•</span>
                    <span>Supported development teams utilizing SDLC framework and logic, with a core focus on high-quality frontend implementation.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0 mt-1.5">•</span>
                    <span>Analyzed complex datasets and operational outputs, identifying failure patterns, edge cases, and data inconsistencies to improve automated workflow accuracy.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0 mt-1.5">•</span>
                    <span>Collaborated with domain experts and cross-functional teams to translate ambiguous business contexts into highly structured logic and schema validations.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0 mt-1.5">•</span>
                    <span>Supported data extraction, QA, and validation processes, documenting key processing strategies and ensuring reliable, high-quality downstream analytics.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Timeline Item 2 - TechSaksham */}
            <div className="relative group">
              <div className="absolute -left-[45px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-zinc-950 border-4 border-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform" />
              
              <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 sm:p-8 hover:border-cyan-500/30 transition-all duration-300 shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight">Data Analyst Intern</h3>
                    <p className="text-base text-cyan-600 dark:text-cyan-400 font-extrabold mt-0.5">TechSaksham (Edunet Foundation)</p>
                  </div>
                  <div className="inline-flex px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-400 font-bold w-fit shadow-inner">
                    2-Month Intensive Internship
                  </div>
                </div>

                <ul className="space-y-3.5 text-zinc-800 dark:text-zinc-300 text-sm sm:text-base leading-relaxed font-medium">
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-500 shrink-0 mt-1.5">•</span>
                    <span>Executed comprehensive data validation pipelines, testing structured data outputs, and managing dataset nuances to refine underlying data models.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-500 shrink-0 mt-1.5">•</span>
                    <span>Contributed to building data quality checks and improving confidence calibration within analytical environments to increase extraction reliability.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* KEY PROJECTS SECTION */}
        <section id="projects" className="py-16 border-t border-zinc-200/50 dark:border-zinc-900/50">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-800 to-zinc-950 dark:from-white dark:to-zinc-300">
              Featured Technical Projects
            </h2>
            <p className="max-w-md mx-auto text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-3 font-medium">
              Showcase of engineered web platforms, modular AI systems, and natural language pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Project 1: Wyee App */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:to-zinc-900/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/5 transition-all group lg:col-span-1 shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-bold uppercase tracking-wider">
                    Featured Project
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Code2 size={16} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-zinc-950 dark:text-white mb-2 tracking-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  Wyee App
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold mb-4 tracking-wide">
                  React • FastAPI • PostgreSQL • Web Sockets
                </p>

                <p className="text-zinc-800 dark:text-zinc-300 text-sm leading-relaxed mb-6 font-medium">
                  A high-concurrency student discussion platform designed to enable instant, real-time communication, resource sharing, and question answering. Integrated web sockets for instantaneous messaging and a robust relational schema for high data consistency.
                </p>
              </div>

              <div>
                <a
                  href="https://github.com/mrgoswami20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 transition-all shadow-sm group/btn cursor-pointer"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span>View Repository</span>
                  <ExternalLink size={12} className="opacity-60 group-hover/btn:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* Project 2: Self-Operational AI Framework */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:to-zinc-900/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500/20 transition-all group lg:col-span-1 shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider">
                    AI & NLP
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Cpu size={16} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-2 tracking-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  Self-Operational AI Framework for Content Moderation
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold mb-4 tracking-wide">
                  Generative AI • Python • LLMs • Feedback Learning (RLAIF)
                </p>

                <ul className="space-y-2.5 text-zinc-800 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0">•</span>
                    <span>Researched and built a feedback learning-based AI framework leveraging human-in-the-loop and RLAIF principles.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0">•</span>
                    <span>Designed strategic prompt structures and schema validation rules to moderates complex text outputs.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0">•</span>
                    <span>Evaluated extraction outputs to guarantee high precision, recall, and structured consistency.</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://github.com/mrgoswami20/ai-moderation-thesis-project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 transition-all shadow-sm group/btn cursor-pointer"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span>View Repository</span>
                  <ExternalLink size={12} className="opacity-60 group-hover/btn:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* Project 3: Twitter Sentiment Analysis */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:to-zinc-900/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500/20 transition-all group lg:col-span-1 shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
                    Data Analytics
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <Database size={16} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-2 tracking-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  Twitter Sentiment Analysis
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold mb-4 tracking-wide">
                  Python • Natural Language Processing • Data Extraction
                </p>

                <ul className="space-y-2.5 text-zinc-800 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-400 shrink-0">•</span>
                    <span>Created an NLP pipeline targeting text processing, cleaning, tokenization, and vector embedding.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-400 shrink-0">•</span>
                    <span>Extracted large volumes of raw unstructured text datasets from social feeds via API endpoints.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-400 shrink-0">•</span>
                    <span>Debugged classification matrices using standard ML metrics including Accuracy, F1-Score, and Precision.</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://github.com/mrgoswami20/Data-Analysis-with-Python"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/30 transition-all shadow-sm group/btn cursor-pointer"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span>View Repository</span>
                  <ExternalLink size={12} className="opacity-60 group-hover/btn:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* Project 4: Retail Sales & Customer Behavior Analysis */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:to-zinc-900/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500/20 transition-all group lg:col-span-1 shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
                    Data Analytics
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <Database size={16} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-2 tracking-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  Retail Sales & Customer Behavior Analysis Dashboard
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold mb-4 tracking-wide">
                  Python • SQL • Power BI • Advanced Excel
                </p>

                <ul className="space-y-2.5 text-zinc-800 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-400 shrink-0">•</span>
                    <span>Built end-to-end data pipelines to extract, clean, and transform large datasets, ensuring high data quality and performing robust data reconciliation.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-400 shrink-0">•</span>
                    <span>Applied advanced analytical techniques using Python (Pandas) and SQL to uncover trends, detect anomalies, and develop logical data models.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-500 dark:text-cyan-400 shrink-0">•</span>
                    <span>Designed interactive dashboards in Power BI for regular and ad-hoc stakeholder needs, enabling data-driven decision-making and performance tracking.</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://github.com/mrgoswami20/Identifying-Shopping-Trends-using-Data-Analysis-AICTE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/30 transition-all shadow-sm group/btn cursor-pointer"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                  <span>View Repository</span>
                  <ExternalLink size={12} className="opacity-60 group-hover/btn:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* Project 5: Full-Stack Calculator Platform */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:to-zinc-900/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500/20 transition-all group lg:col-span-1 shadow-sm">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-bold uppercase tracking-wider">
                    Freelance Project
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Code2 size={16} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mb-2 tracking-tight group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                  Full-Stack Calculator Platform
                </h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold mb-4 tracking-wide">
                  React • JavaScript • Tailwind • Redux
                </p>

                <ul className="space-y-2.5 text-zinc-800 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0">•</span>
                    <span>Designed and developed scalable application features, structuring reusable components for dynamic user requirements.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0">•</span>
                    <span>Executed complete SDLC including requirement analysis, architecture planning, testing, and deployment.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 shrink-0">•</span>
                    <span>Implemented business logic validation and optimized application performance by refactoring redundant code.</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://github.com/mrgoswami20/omni-calculator-clone"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/30 transition-all shadow-sm group/btn cursor-pointer"
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span>View Repository</span>
                  <ExternalLink size={12} className="opacity-60 group-hover/btn:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* ACHIEVEMENTS & CERTIFICATIONS SECTION */}
        <section id="certifications" className="py-16 border-t border-zinc-200/50 dark:border-zinc-900/50">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-800 to-zinc-950 dark:from-white dark:to-zinc-300">
              Honors, Badges & Certifications
            </h2>
            <p className="max-w-md mx-auto text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-3 font-medium">
              Milestones in continuous training, hackathons, and global technology skill badges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Card 1: Generative & Agentic AI */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-white/20 dark:bg-zinc-900/10 p-6 sm:p-8 rounded-2xl flex gap-4 hover:border-blue-500/20 hover:bg-white/80 dark:hover:bg-zinc-900/20 transition-all duration-300 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-inner">
                <Award size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-2">Generative & Agentic AI</h3>
                <ul className="space-y-2.5 text-zinc-800 dark:text-zinc-300 text-sm leading-relaxed font-medium">
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 mt-1 shrink-0">•</span>
                    <span>Completed standard <strong className="font-bold text-zinc-950 dark:text-white">Gen AI Academy</strong> intensive program.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 mt-1 shrink-0">•</span>
                    <span>Earned professional skill badges in <strong className="font-bold text-zinc-950 dark:text-white">Vertex AI</strong> and <strong className="font-bold text-zinc-950 dark:text-white">Imagen</strong>.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 mt-1 shrink-0">•</span>
                    <span>Participated in the <strong className="font-bold text-zinc-950 dark:text-white">Gen AI Exchange Hackathon</strong>.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500 dark:text-blue-400 mt-1 shrink-0">•</span>
                    <span>Intermediate Agentic AI, Generative AI, and Beginner Critical Thinking (Genome BITS, Genpact).</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Core Engineering & Analytics */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-white/20 dark:bg-zinc-900/10 p-6 sm:p-8 rounded-2xl flex gap-4 hover:border-indigo-500/20 hover:bg-white/80 dark:hover:bg-zinc-900/20 transition-all duration-300 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 shadow-inner">
                <Award size={22} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-2">Core Engineering & Analytics</h3>
                <ul className="space-y-2.5 text-zinc-800 dark:text-zinc-300 text-sm leading-relaxed font-medium">
                  <li className="flex gap-2">
                    <span className="text-indigo-500 dark:text-indigo-400 mt-1 shrink-0">•</span>
                    <span>Completed virtual internships & masterclasses in <strong className="font-bold text-zinc-950 dark:text-white">Python, SQL, & Cybersecurity</strong> via <strong className="font-bold text-zinc-950 dark:text-white">Infosys Springboard</strong>.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-500 dark:text-indigo-400 mt-1 shrink-0">•</span>
                    <span>Earned <strong className="font-bold text-zinc-950 dark:text-white">Machine Learning Certification</strong> (Coursera).</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-500 dark:text-indigo-400 mt-1 shrink-0">•</span>
                    <span>Recognized as <strong className="font-bold text-zinc-950 dark:text-white">Top Learner</strong> at Google Cloud Skills Boost.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-indigo-500 dark:text-indigo-400 mt-1 shrink-0">•</span>
                    <span>Solved <strong className="font-bold text-zinc-950 dark:text-white">350+ logic programming problems</strong> on LeetCode; proficient in Agentic Development Kit (ADK).</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ACADEMIC CREDENTIALS */}
        <section id="education" className="py-16 border-t border-zinc-200/50 dark:border-zinc-900/50">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-zinc-800 to-zinc-950 dark:from-white dark:to-zinc-300">
              Academic Credentials
            </h2>
            <p className="max-w-md mx-auto text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-3 font-medium">
              Details of academic training, institutions, and cumulative performance grades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* IIT Patna */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:to-zinc-900/10 rounded-2xl p-6 sm:p-8 flex gap-5 hover:border-blue-500/20 hover:bg-white/80 dark:hover:bg-zinc-900/30 transition-all duration-300 shadow-md">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 font-black text-lg shrink-0">
                IITP
              </div>
              <div>
                <span className="text-zinc-600 dark:text-zinc-400 text-xs font-extrabold uppercase tracking-wider bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 shadow-sm">
                  Post Graduation
                </span>
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mt-3 mb-1">
                  Indian Institute of Technology (IIT) Patna
                </h3>
                <p className="text-zinc-800 dark:text-zinc-300 text-sm leading-relaxed mb-4 font-semibold">
                  Executive M.Tech in Artificial Intelligence & Data Science Engineering
                </p>
                <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  <span>Aug 2024 – May 2026</span>
                  <span className="text-blue-600 dark:text-blue-400 font-black text-sm bg-blue-500/5 px-2.5 py-1 rounded-lg border border-blue-500/10">
                    GPA: 9.0
                  </span>
                </div>
              </div>
            </div>

            {/* Chandigarh University */}
            <div className="glass-panel border-zinc-200 dark:border-zinc-800/80 bg-gradient-to-br from-white/30 to-white/10 dark:from-zinc-900/20 dark:to-zinc-900/10 rounded-2xl p-6 sm:p-8 flex gap-5 hover:border-cyan-500/20 hover:bg-white/80 dark:hover:bg-zinc-900/30 transition-all duration-300 shadow-md">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-black text-lg shrink-0">
                CU
              </div>
              <div>
                <span className="text-zinc-600 dark:text-zinc-400 text-xs font-extrabold uppercase tracking-wider bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-800 shadow-sm">
                  Under Graduation
                </span>
                <h3 className="text-xl font-bold text-zinc-950 dark:text-white mt-3 mb-1">
                  Chandigarh University
                </h3>
                <p className="text-zinc-800 dark:text-zinc-300 text-sm leading-relaxed mb-4 font-semibold">
                  Bachelor of Engineering in Computer Science
                </p>
                <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  <span>Aug 2021 – Jun 2024</span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-black text-sm bg-cyan-500/5 px-2.5 py-1 rounded-lg border border-cyan-500/10">
                    CGPA: 7.5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT / LET'S WORK TOGETHER */}
        <section id="contact" className="py-16 border-t border-zinc-200/50 dark:border-zinc-900/50">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 dark:from-blue-400 dark:via-cyan-400 dark:to-indigo-400">
              Let&apos;s Work Together
            </h2>
            <p className="max-w-xl mx-auto text-zinc-700 dark:text-zinc-400 text-base sm:text-lg mt-4 font-medium leading-relaxed">
              Have a project in mind? I&apos;d love to hear about it. Let&apos;s discuss how we can bring your ideas to life.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12 max-w-5xl mx-auto">
            
            {/* Left Column: Get in Touch */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <h3 className="text-2xl font-bold text-zinc-950 dark:text-white mb-2">Get in Touch</h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-semibold">
                  I&apos;m always open to discussing new opportunities, creative projects, or potential collaborations. Feel free to reach out!
                </p>
              </div>

              {/* 4-Card Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Card 1: Email */}
                <div 
                  onClick={handleCopyEmail}
                  className="glass-panel border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 p-4 rounded-2xl flex gap-3 cursor-pointer hover:border-blue-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all relative group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Email</p>
                    <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate mt-0.5">
                      rohitrajgoswami12@gmail.com
                    </p>
                  </div>
                  {emailCopied && (
                    <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-[10px] bg-blue-500 text-white px-2 py-0.5 rounded font-extrabold whitespace-nowrap animate-bounce shadow-md">
                      Copied!
                    </span>
                  )}
                </div>

                {/* Card 2: Phone */}
                <div 
                  onClick={handleCopyPhone}
                  className="glass-panel border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 p-4 rounded-2xl flex gap-3 cursor-pointer hover:border-blue-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all relative group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Phone</p>
                    <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate mt-0.5">
                      +91 62063 09485
                    </p>
                  </div>
                  {phoneCopied && (
                    <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-[10px] bg-blue-500 text-white px-2 py-0.5 rounded font-extrabold whitespace-nowrap animate-bounce shadow-md">
                      Copied!
                    </span>
                  )}
                </div>

                {/* Card 3: Location */}
                <div className="glass-panel border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 p-4 rounded-2xl flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Location</p>
                    <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate mt-0.5">
                      Patna, India
                    </p>
                  </div>
                </div>

                {/* Card 4: Timezone */}
                <div className="glass-panel border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 p-4 rounded-2xl flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <Clock size={18} />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-wider">Timezone</p>
                    <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate mt-0.5">
                      IST (UTC+5:30)
                    </p>
                  </div>
                </div>

              </div>

              {/* Social row */}
              <div className="flex flex-col gap-3">
                <p className="text-sm font-bold text-zinc-800 dark:text-zinc-300">Connect with me</p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/in/mrgoswami20/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-blue-600 dark:text-blue-400 hover:scale-105 active:scale-95 transition-all shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
                    </svg>
                  </a>
                  <a
                    href="https://github.com/mrgoswami20"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:scale-105 active:scale-95 transition-all shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                  </a>
                  <a
                    href="https://leetcode.com/u/rohitrajgoswami12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LeetCode"
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-yellow-600 dark:text-yellow-500 hover:scale-105 active:scale-95 transition-all shadow-sm"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16.102 17.93l-2.69 2.607c-.466.467-1.111.662-1.744.53a1.595 1.595 0 0 1-.724-.341L6.39 16.174a3.178 3.178 0 0 1-.943-2.227 3.156 3.156 0 0 1 .943-2.228l7.19-7.15c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.672l-7.19 7.15a1.193 1.193 0 0 0-.362.853c0 .321.127.63.362.854l4.554 4.523a.193.193 0 0 0 .146.06c.054 0 .108-.021.146-.06l2.72-2.636a1.21 1.21 0 0 1 1.7 0 1.196 1.196 0 0 1 0 1.697zm-6.22-4.148L17.07 6.643c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.672l-7.19 7.15c-.466.463-1.217.463-1.684 0a1.196 1.196 0 0 1 0-1.684zm-3.49-3.46l7.19-7.15c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.673l-7.19 7.15c-.466.463-1.217.463-1.684 0a1.196 1.196 0 0 1 0-1.683z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Glowing project availability widget */}
              <div className="glass-panel border-emerald-500/25 dark:border-emerald-500/10 bg-emerald-500/[0.03] dark:bg-emerald-500/[0.02] p-5 rounded-2xl shadow-inner mt-2 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse-dot" />
                  Available for new projects
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm font-semibold leading-relaxed">
                  I&apos;m currently accepting new client work and interesting project collaborations.
                </p>
              </div>
            </div>

            {/* Right Column: Send me a message form card */}
            <div className="lg:col-span-7 glass-panel border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-6 sm:p-8 rounded-3xl shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <Send size={18} className="text-blue-600 dark:text-blue-400" />
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">Send me a message</h3>
              </div>

              {formSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4 animate-bounce">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-xl font-bold text-zinc-950 dark:text-white">Thank You, {formData.name || "there"}!</h4>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1 font-semibold max-w-sm">
                    Your message has been delivered successfully. I will review it and get back to you shortly!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  {/* Row 1: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-name" className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Name *</label>
                      <input
                        type="text"
                        id="form-name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="Your name"
                        className="px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500/60 transition-all font-semibold"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="form-email" className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Email *</label>
                      <input
                        type="email"
                        id="form-email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="your@email.com"
                        className="px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500/60 transition-all font-semibold"
                      />
                    </div>
                  </div>

                  {/* Row 2: Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-subject" className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Subject *</label>
                    <input
                      type="text"
                      id="form-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      placeholder="Project inquiry, collaboration, etc."
                      className="px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500/60 transition-all font-semibold w-full"
                    />
                  </div>

                  {/* Row 3: Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-message" className="text-xs font-bold text-zinc-600 dark:text-zinc-400">Message *</label>
                    <textarea
                      id="form-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Tell me about your project, timeline, budget, and any specific requirements..."
                      className="px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500/60 transition-all font-semibold w-full resize-none"
                    />
                  </div>

                  {/* Send Button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-sm bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all shadow-md cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </div>

          </div>
        </section>

      </main>

      {/* 4-COLUMN PREMIUM FOOTER */}
      <footer className="border-t border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950/80 backdrop-blur-md relative z-10 pt-16 pb-12 w-full overflow-hidden">
        
        {/* Upper Grid Layout */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Column 1: Bio & Branding */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollTo("hero")}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-sm text-white shadow-sm">
                RG
              </div>
              <span className="font-bold text-lg text-zinc-800 dark:text-white tracking-tight">
                Rohit Kumar Goswami
              </span>
            </div>
            
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-semibold max-w-sm">
              Data Analyst & AI Specialist passionate about creating innovative digital experiences that make a difference. Specialize in structured prompt flows, workflow automation, and agentic networks.
            </p>

            {/* Minor social row */}
            <div className="flex items-center gap-3.5 mt-2">
              <a href="https://github.com/mrgoswami20" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-blue-500 dark:text-zinc-500 dark:hover:text-blue-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/mrgoswami20/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-blue-500 dark:text-zinc-500 dark:hover:text-blue-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
                </svg>
              </a>
              <a href="https://leetcode.com/u/rohitrajgoswami12/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-blue-500 dark:text-zinc-500 dark:hover:text-blue-400 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.102 17.93l-2.69 2.607c-.466.467-1.111.662-1.744.53a1.595 1.595 0 0 1-.724-.341L6.39 16.174a3.178 3.178 0 0 1-.943-2.227 3.156 3.156 0 0 1 .943-2.228l7.19-7.15c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.672l-7.19 7.15a1.193 1.193 0 0 0-.362.853c0 .321.127.63.362.854l4.554 4.523a.193.193 0 0 0 .146.06c.054 0 .108-.021.146-.06l2.72-2.636a1.21 1.21 0 0 1 1.7 0 1.196 1.196 0 0 1 0 1.697zm-6.22-4.148L17.07 6.643c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.672l-7.19 7.15c-.466.463-1.217.463-1.684 0a1.196 1.196 0 0 1 0-1.684zm-3.49-3.46l7.19-7.15c.467-.463 1.218-.463 1.685 0 .467.463.467 1.21 0 1.673l-7.19 7.15c-.466.463-1.217.463-1.684 0a1.196 1.196 0 0 1 0-1.683z" />
                </svg>
              </a>
              <a href="mailto:rohitrajgoswami12@gmail.com" className="text-zinc-500 hover:text-blue-500 dark:text-zinc-500 dark:hover:text-blue-400 transition-colors">
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <p className="text-zinc-950 dark:text-white font-bold text-sm uppercase tracking-wider">Navigation</p>
            <ul className="flex flex-col gap-2.5 text-zinc-600 dark:text-zinc-400 text-sm font-semibold">
              <li><button onClick={() => handleScrollTo("hero")} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">Home</button></li>
              <li><button onClick={() => handleScrollTo("skills")} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">Skills</button></li>
              <li><button onClick={() => handleScrollTo("experience")} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">Experience</button></li>
              <li><button onClick={() => handleScrollTo("projects")} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">Projects</button></li>
              <li><button onClick={() => handleScrollTo("contact")} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">Contact</button></li>
            </ul>
          </div>

          {/* Column 3: Services Mapped */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <p className="text-zinc-950 dark:text-white font-bold text-sm uppercase tracking-wider">Services</p>
            <ul className="flex flex-col gap-2.5 text-zinc-600 dark:text-zinc-400 text-sm font-semibold">
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">AI Integration</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">Data Extraction</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">Analytics Dashboards</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">Prompt Engineering</span></li>
              <li><span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">Frontend Development</span></li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <p className="text-zinc-950 dark:text-white font-bold text-sm uppercase tracking-wider">Resources</p>
            <ul className="flex flex-col gap-2.5 text-zinc-600 dark:text-zinc-400 text-sm font-semibold">
              <li><a href="https://leetcode.com/u/rohitrajgoswami12/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">LeetCode Profile</a></li>
              <li><a href="https://github.com/mrgoswami20" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">GitHub Profile</a></li>
              <li><button onClick={() => handleScrollTo("skills")} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">Tech Stack</button></li>
              <li><a href="/Rohit_Goswami_Resume_AI_Engineer.pdf" download="Rohit_Goswami_Resume_AI_Engineer.pdf" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1"><FileDown size={14} /> Resume PDF</a></li>
              <li><button onClick={() => handleScrollTo("contact")} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left">Let&apos;s Work Together</button></li>
            </ul>
          </div>

        </div>

        {/* Lower Bar Row */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm font-bold text-center sm:text-left">
            © {new Date().getFullYear()} Rohit Kumar Goswami. Made with ❤️ in Patna.
          </p>

          <div className="flex items-center gap-4">
            {/* Built-with Badge */}
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <span>Built with Next.js & Tailwind CSS</span>
            </div>

            {/* Scroll-to-Top circular button */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:scale-105 active:scale-95 transition-all shadow-sm"
              title="Scroll to top"
              aria-label="Scroll to top of the page"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Center Pill Passion Badge */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center mt-6">
          <span className="text-xs text-zinc-500 dark:text-zinc-450 font-bold select-none tracking-wide">
            🚀 This website is powered by 87% coffee and 42% passion
          </span>
        </div>

      </footer>
    </div>
  );
}
