
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import BrandWordmark from "@/components/ui/BrandWordmark";
import { Menu, X, ArrowRight, ChevronDown, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HEADER_LINKS, type NavLink } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useTheme } from "@/lib/theme";

// BrandMint AI published articles
const blogArticles = [
  {"label":"AI Lead Generation for Small Businesses in Bangalore","href":"/ai-lead-generation-bangalore/","isExternal":true},
  {"label":"AI Marketing Automation for Small Businesses: A Practical Guide","href":"/ai-marketing-automation-small-business/","isExternal":true},
  { label: "How to Automate Meta Ads Lead Management with AI and CRM", href: "/meta-ads-lead-management-automation/", isExternal: true },
  { label: "WhatsApp Automation for Small Businesses in Bangalore: How to Stop Losing Leads", href: "/whatsapp-automation-for-small-businesses/", isExternal: true },
  {
    label: "AI Voice Agents for Small Businesses: Use Cases, Costs and Setup Checklist",
    href: "/ai-voice-agents-small-business/",
    isExternal: true,
  },
  {
    label: "AI Agents vs Workflow Automation: What Should a Small Business Choose?",
    href: "/ai-agents-vs-workflow-automation/",
    // Standalone HTML page: use a normal anchor so React Router does not intercept it.
    isExternal: true,
  },
  {
    label: "Small Business Automation Ideas",
    href: "/small-business-automation-ideas/",
  },
  {
    label: "WhatsApp Lead Follow-Up System",
    href: "/whatsapp-lead-follow-up-system/",
  },
  {
    label: "AI Business Automation FAQ",
    href: "/ai-business-faq/",
  },
  {
    label: "Connect Website Leads to CRM",
    href: "/connect-website-leads-to-crm/",
  },
];

// Add Blog without changing the existing constants file.
// Avoid duplicates if Blog already exists in HEADER_LINKS.
const navigationLinks: NavLink[] = [
  ...HEADER_LINKS.filter((link) => link.label !== "Blog"),
  {
    label: "Blog",
    href: "/blog",
    children: blogArticles,
  },
];

export default function Navbar() {
  const location = useLocation();
  const pathname = location.pathname;
  const { theme, toggleTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [overCinema, setOverCinema] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Hide the bar while scrolling down, bring it back as soon as the visitor scrolls up.
  const [navHidden, setNavHidden] = useState(false);
  const menuOpen = isOpen || openDropdown !== null;
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, dy = y - lastY;
      if (Math.abs(dy) < 6) return; // ignore tiny jitters
      setNavHidden(dy > 0 && y > 120);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setNavHidden(false); }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setOverCinema(theme === "dark");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, theme]);

  const menuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        when: "beforeChildren" as const,
        staggerChildren: 0.08,
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        when: "afterChildren" as const,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -10 },
  };

  return (
    <header
      className={cn(
        "brand-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full border-b",
        overCinema && "nav-cinematic",
        navHidden && !menuOpen && "nav-hidden",
        isScrolled
          ? "bg-white/95 border-[#DCE3EE]/70 shadow-xs py-3.5"
          : "bg-[#F5F7FB]/80 border-transparent py-4.5"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 2xl:px-10 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link
          to="/"
          onClick={scrollToTop}
          className="flex items-center gap-3 group shrink-0"
        >
          <BrandWordmark className="transition-transform group-hover:scale-[.97] duration-200" />
          <span className="sr-only">BrandMint AI home</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden min-[1280px]:flex flex-1 min-w-0 items-center justify-center gap-0.5 2xl:gap-1"
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === "/blog" &&
                blogArticles.some((article) => article.href === pathname));

            const isExternal =
              link.href.startsWith("http") || link.isExternal;

            const linkClasses = cn(
              "whitespace-nowrap px-2 2xl:px-3 py-2 text-xs font-semibold rounded-full transition-all duration-200",
              isActive
                ? "text-[#167958] bg-[#167958]/10 border border-[#167958]/25"
                : "text-[#596B82] hover:text-[#14233F] hover:bg-black/5"
            );

            if (link.children) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="flex items-center">

                    <Link
                      to={link.href}
                      onClick={scrollToTop}
                      className={linkClasses}
                    >
                      {link.label}
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === link.label
                            ? null
                            : link.label
                        )
                      }
                      className="-ml-1 mr-1 p-1 text-[#596B82] hover:text-[#167958]"
                      aria-label={`Open ${link.label} menu`}
                      aria-expanded={openDropdown === link.label}
                    >
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform",
                          openDropdown === link.label && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {openDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full mt-2 min-w-64 rounded-xl border border-[#DCE3EE] bg-white p-2 shadow-xl"
                      >
                        {link.children.map((child) => {
                          // isExternal = a page outside the React app (e.g. /meta-growth/): load it for real, same tab.
                          const childExternal =
                            child.href.startsWith("http") || child.isExternal;
                          const newTab = child.href.startsWith("http");

                          return childExternal ? (
                            <a
                              key={child.href}
                              href={child.href}
                              target={newTab ? "_blank" : undefined}
                              rel={newTab ? "noopener noreferrer" : undefined}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#596B82] transition-colors hover:bg-[#167958]/10 hover:text-[#105E43]"
                            >
                              {child.label}
                            </a>
                          ) : (
                            <Link
                              key={child.href}
                              to={child.href}
                              onClick={() => {
                                scrollToTop();
                                setOpenDropdown(null);
                              }}
                              className="block rounded-lg px-3 py-2 text-sm font-medium text-[#596B82] transition-colors hover:bg-[#167958]/10 hover:text-[#105E43]"
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (isExternal) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={linkClasses}
                >
                  {link.label}
                </a>
              );
            }

            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={scrollToTop}
                className={linkClasses}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Theme Toggle + CTA */}
        <div className="hidden min-[1280px]:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            style={{
              backgroundColor: theme === "light" ? "#F1F5FB" : "rgba(255,255,255,0.14)",
              borderColor: theme === "light" ? "rgba(20,35,63,0.16)" : "rgba(255,255,255,0.28)",
              color: theme === "light" ? "#14233F" : "#FFFFFF",
            }}
            className="bm-theme-toggle inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold transition-all border"
          >
            {theme === "light" ? (
              <>
                <Moon className="w-3.5 h-3.5" style={{ color: "#14233F" }} />
                <span style={{ color: "#14233F" }}>Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" style={{ color: "#2AF5B8" }} />
                <span style={{ color: "#FFFFFF" }}>Light</span>
              </>
            )}
          </button>
          <Link
            to="/contact"
            className="group relative flex items-center gap-1.5 px-5 py-2.5 rounded-full overflow-hidden text-sm font-semibold transition-all duration-300 bg-[#3423B8] hover:bg-[#4632D4] hover:shadow-[0_4px_16px_rgba(52,35,184,0.3)] hover:scale-102 text-white"
          >
            <span>Inquiry Portal</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Theme Toggle + Menu Toggle */}
        <div className="min-[1280px]:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            style={{
              backgroundColor: theme === "light" ? "#F1F5FB" : "rgba(255,255,255,0.14)",
              borderColor: theme === "light" ? "rgba(20,35,63,0.16)" : "rgba(255,255,255,0.28)",
              color: theme === "light" ? "#14233F" : "#FFFFFF",
            }}
            className="bm-theme-toggle min-h-10 min-w-10 p-2 rounded-lg border flex items-center justify-center"
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" style={{ color: "#14233F" }} />
            ) : (
              <Sun className="w-4 h-4" style={{ color: "#2AF5B8" }} />
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="min-h-10 min-w-10 p-2 rounded-lg text-[#14233F] hover:text-[#3423B8] bg-black/5 border border-[#DCE3EE]/70 flex items-center justify-center"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="min-[1280px]:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-xl border-b border-[#DCE3EE] shadow-xl overflow-hidden w-full"
          >
            <div className="px-6 py-8 flex flex-col gap-6 max-h-[calc(100vh-80px)] overflow-y-auto">
              <div className="flex flex-col gap-3">

                {navigationLinks.map((link) => {
                  const isActive = pathname === link.href;

                  const isExternal =
                    link.href.startsWith("http") || link.isExternal;

                  const mobileLinkClasses = cn(
                    "block py-2 text-base font-semibold font-display border-l-2 pl-3 transition-colors",
                    isActive
                      ? "text-[#167958] border-[#167958]"
                      : "text-[#596B82] border-transparent hover:text-[#14233F] hover:border-[#DCE3EE]"
                  );

                  if (link.children) {
                    const isExpanded =
                      openMobileDropdown === link.label;

                    return (
                      <motion.div
                        key={link.href}
                        variants={itemVariants}
                      >
                        <div className="flex items-center justify-between border-l-2 border-transparent pl-3">
                          <Link
                            to={link.href}
                            onClick={() => {
                              scrollToTop();
                              setIsOpen(false);
                            }}
                            className="py-2 text-base font-semibold font-display text-[#596B82] hover:text-[#14233F]"
                          >
                            {link.label}
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              setOpenMobileDropdown(
                                isExpanded ? null : link.label
                              )
                            }
                            className="p-2 text-[#596B82] hover:text-[#167958]"
                            aria-label={`Open ${link.label} menu`}
                            aria-expanded={isExpanded}
                          >
                            <ChevronDown
                              className={cn(
                                "w-4 h-4 transition-transform",
                                isExpanded && "rotate-180"
                              )}
                            />
                          </button>
                        </div>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-4 overflow-hidden border-l border-[#DCE3EE]"
                            >
                              {link.children.map((child) => {
                                // isExternal = a page outside the React app (e.g. /meta-growth/): load it for real, same tab.
                                const childExternal =
                                  child.href.startsWith("http") || child.isExternal;
                                const newTab = child.href.startsWith("http");

                                return childExternal ? (
                                  <a
                                    key={child.href}
                                    href={child.href}
                                    target={newTab ? "_blank" : undefined}
                                    rel={newTab ? "noopener noreferrer" : undefined}
                                    onClick={() => setIsOpen(false)}
                                    className="block py-2 pl-4 text-sm font-medium text-[#596B82] hover:text-[#167958]"
                                  >
                                    {child.label}
                                  </a>
                                ) : (
                                  <Link
                                    key={child.href}
                                    to={child.href}
                                    onClick={() => {
                                      scrollToTop();
                                      setIsOpen(false);
                                    }}
                                    className="block py-2 pl-4 text-sm font-medium text-[#596B82] hover:text-[#167958]"
                                  >
                                    {child.label}
                                  </Link>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={link.href}
                      variants={itemVariants}
                    >
                      {isExternal ? (
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          onClick={() => setIsOpen(false)}
                          className={mobileLinkClasses}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          onClick={() => {
                            scrollToTop();
                            setIsOpen(false);
                          }}
                          className={mobileLinkClasses}
                        >
                          {link.label}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile CTA */}
              <motion.div
                variants={itemVariants}
                className="pt-4 border-t border-[#DCE3EE]/40"
              >
                <Link
                  to="/contact"
                  onClick={() => {
                    scrollToTop();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#167958] hover:bg-[#105E43] text-white font-semibold text-sm shadow-sm hover:opacity-95"
                >
                  <span>Inquiry Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
