import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Sparkles, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { InstagramIcon, LinkedInIcon, StravaIcon } from "./ui/Icons";

const THEME_STORAGE_KEY = "hot-theme";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const isDark = theme === "dark";
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0A0A0A" : "#F3FAF7");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Scroll spy to highlight active section as user scrolls on home page
  useEffect(() => {
    if (location.pathname !== "/") return;

    const sectionIds = ["home", "about", "domains", "events", "faq"];
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, [location.pathname]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);

    if (href.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate(`/${href}`);
      } else {
        const targetId = href.substring(1);
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    } else {
      navigate(href);
    }
  };

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Domains", href: "#domains" },
    { name: "Projects", href: "/projects", isRoute: true },
    { name: "Events", href: "#events" },
    { name: "Milestones", href: "/milestones", isRoute: true },
    { name: "Faculty", href: "/faculty", isRoute: true },
    { name: "Team", href: "/team", isRoute: true },
    { name: "FAQ", href: "#faq" },
  ];

  const isLinkActive = (link) => {
    if (link.isRoute) {
      return location.pathname === link.href;
    }
    if (location.pathname === "/") {
      return activeSection === link.href.substring(1);
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 lg:px-10 py-3">
      <nav
        className={`max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 py-2.5 nb-card transition-[background-color,box-shadow] duration-200 ${
          scrolled ? "bg-white" : "bg-white/95"
        }`}
      >
        {/* Brand Logo & Title */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-3 group transition-transform duration-150 active:translate-y-0.5 min-w-0"
        >
          <div className="relative shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-[#141414] p-1 bg-[var(--accent-mint)] shadow-[2px_2px_0px_#141414] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[1px_1px_0px_#141414] transition-[transform,box-shadow] duration-150">
              <img
                src="/logo.png"
                alt="Health-O-Tech Logo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="flex flex-col min-w-0">
            <span className="font-display font-extrabold text-sm sm:text-lg tracking-[-0.02em] text-[#141414] whitespace-nowrap">
              HEALTH<span className="text-[var(--accent-sky)]">-O-</span>TECH
            </span>
            <span className="font-sans-body text-[8px] sm:text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#141414] font-bold -mt-0.5 truncate">
              Health Informatics Club
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const active = isLinkActive(link);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-xs uppercase tracking-wider font-sans-body font-bold px-2.5 py-1.5 rounded-full border-2 cursor-pointer nb-interactive-sm ${
                  active
                    ? "bg-[var(--accent-mint)] text-[#141414] border-[#141414] shadow-[2px_2px_0px_#141414]"
                    : "bg-white text-[#141414] border-transparent hover:border-[#141414] hover:bg-[var(--surface-alt)] hover:shadow-[2px_2px_0px_#141414]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Action Controls: Theme Toggle, Instagram & LinkedIn & Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={isDark}
            title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
            className="theme-toggle-btn flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#141414] border-2 border-[#141414] text-white shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Instagram Link (desktop / tablet) */}
          <a
            href="https://www.instagram.com/healthtech_vitb/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Health-O-Tech Instagram"
            className="hidden sm:flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--accent-lavender)] border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
            title="Follow us on Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>

          {/* LinkedIn Link (desktop / tablet) */}
          <a
            href="https://www.linkedin.com/company/healthotech/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Health-O-Tech LinkedIn"
            className="hidden sm:flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--accent-sky)] border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
            title="Follow us on LinkedIn"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>

          {/* Strava Link (desktop / tablet) */}
          <a
            href="https://www.strava.com/clubs/healthotech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Health-O-Tech Strava"
            className="hidden sm:flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--accent-amber)] border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
            title="Join our Strava club"
          >
            <StravaIcon className="w-4 h-4" />
          </a>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex lg:hidden items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--accent-mint)] border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm focus:outline-none cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden max-w-7xl mx-auto mt-2 overflow-hidden"
          >
            <div className="p-3 nb-card bg-white flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const active = isLinkActive(link);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-full text-xs sm:text-sm font-sans-body font-bold border-2 cursor-pointer nb-interactive-sm ${
                      active
                        ? "bg-[var(--accent-mint)] text-[#141414] border-[#141414] shadow-[2px_2px_0px_#141414]"
                        : "bg-[var(--bg)] text-[#141414] border-[#141414] hover:bg-[var(--accent-lavender)]/40"
                    }`}
                  >
                    <span>{link.name}</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#141414]" />
                  </a>
                );
              })}

              {/* Social Links Row (shown in mobile drawer below sm:) */}
              <div className="sm:hidden flex items-center justify-center gap-3 pt-3 mt-1 border-t-2 border-[#141414]/15">
                <a
                  href="https://www.instagram.com/healthtech_vitb/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Health-O-Tech Instagram"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[var(--accent-lavender)] border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
                  title="Follow us on Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/healthotech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Health-O-Tech LinkedIn"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[var(--accent-sky)] border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
                  title="Follow us on LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.strava.com/clubs/healthotech"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Health-O-Tech Strava"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-9 h-9 rounded-full bg-[var(--accent-amber)] border-2 border-[#141414] text-[#141414] shadow-[2px_2px_0px_#141414] nb-interactive-sm cursor-pointer"
                  title="Join our Strava club"
                >
                  <StravaIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
