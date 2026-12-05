"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { personalInfo } from "@/data/personal";
import MobileDrawer from "./MobileDrawer";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setIsDark(current === "dark");
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const current =
      root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("dk-theme", next);
    } catch {}
    setIsDark(next === "dark");
  };

  return (
    <>
      <header className="topbar">
        <div className="wrap" style={{ padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-serif"
            style={{ fontWeight: 600, fontSize: 18, color: "var(--ink)", textDecoration: "none", letterSpacing: "-0.01em" }}
          >
            {personalInfo.name}
          </Link>

          <nav className="links hidden md:flex" style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <Link key={link.href} href={link.href} className={`nav-link hidden md:inline ${isActive ? "active" : ""}`}>
                  {link.label}
                </Link>
              );
            })}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {isDark ? "☀" : "◐"}
            </button>
          </nav>

          <button
            onClick={() => setDrawerOpen((v) => !v)}
            className="md:hidden flex flex-col gap-[5px] p-1.5"
            aria-label="Toggle menu"
          >
            <span className={`block w-[22px] h-[1.5px] bg-[var(--ink)] rounded-sm transition-all duration-300 ${drawerOpen ? "rotate-45 translate-y-[6.5px]" : ""}`} />
            <span className={`block w-[22px] h-[1.5px] bg-[var(--ink)] rounded-sm transition-all duration-300 ${drawerOpen ? "opacity-0" : ""}`} />
            <span className={`block w-[22px] h-[1.5px] bg-[var(--ink)] rounded-sm transition-all duration-300 ${drawerOpen ? "-rotate-45 -translate-y-[6.5px]" : ""}`} />
          </button>
        </div>
      </header>

      <MobileDrawer links={navLinks} open={drawerOpen} onClose={() => setDrawerOpen(false)} onToggleTheme={toggleTheme} isDark={isDark} />
    </>
  );
}
