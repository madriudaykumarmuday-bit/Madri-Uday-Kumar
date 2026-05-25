/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Menu, X, Phone, Globe, BookOpen } from "lucide-react";

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function MainHeader({ onNavClick, activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "hero", label: "Home", icon: Globe },
    { id: "roadmaps", label: "Curriculum Syllabus", icon: BookOpen },
    { id: "global-monitor", label: "Global Deployments", icon: Globe },
    { id: "ai-coach", label: "AI Guided Coach", icon: BookOpen },
    { id: "join-community", label: "Join Program", icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavClick("hero")}>
            <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-amber-500 via-yellow-400 to-blue-600 p-0.5 shadow-md shadow-blue-500/10">
              <div className="h-full w-full bg-slate-950 rounded-[6px] flex items-center justify-center">
                <span className="font-mono text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-400">
                  UAB
                </span>
              </div>
            </div>
            <div>
              <div className="font-sans font-bold text-slate-100 tracking-tight leading-none text-lg">
                UAB TECH INNOVATIONS
              </div>
              <div className="font-mono text-[10px] text-amber-400 font-medium tracking-widest mt-0.5">
                INNOVATE • INSPIRE • EXCEL
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavClick(item.id)}
                  className={`px-4 py-2 rounded-md font-sans text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Quick Connect CTA */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href="mailto:uabtechinnovations@gmail.com"
              className="text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors"
            >
              uabtechinnovations@gmail.com
            </a>
            <a
              href="tel:7981422156"
              className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 px-4 py-2 rounded-md font-sans text-xs font-semibold shadow-md shadow-amber-500/10 transition-all duration-200"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>+91 7981422156</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-100 hover:bg-slate-900 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 animate-slide-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavClick(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-md font-sans text-base font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-amber-500/15 text-amber-400 border-l-4 border-amber-500"
                      : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 pb-2 border-t border-slate-900 px-4 flex flex-col space-y-3">
              <a href="mailto:uabtechinnovations@gmail.com" className="text-sm font-mono text-slate-400">
                uabtechinnovations@gmail.com
              </a>
              <a
                href="tel:7981422156"
                className="flex items-center justify-center space-x-2 bg-amber-500 text-slate-950 py-3 rounded-md font-sans text-sm font-bold shadow-md"
              >
                <Phone className="h-4 w-4" />
                <span>Call +91 7981422156</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
