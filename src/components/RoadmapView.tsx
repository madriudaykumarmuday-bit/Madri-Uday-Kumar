/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Search, CheckCircle2, Circle, Calculator, Brain, CodeXml, ChevronRight, BookOpen, Clock, Server } from "lucide-react";
import { CURRICULUM_DATA, RoadmapSection } from "../types";

export default function RoadmapView() {
  const [selectedSection, setSelectedSection] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});

  const handleToggleTopic = (topicId: string) => {
    setCompletedTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  };

  // Helper to map icon identifier string to Lucide component
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Calculator":
        return <Calculator className="h-5 w-5 text-amber-400" />;
      case "Brain":
        return <Brain className="h-5 w-5 text-orange-400" />;
      case "CodeXml":
        return <CodeXml className="h-5 w-5 text-emerald-400" />;
      case "Server":
        return <Server className="h-5 w-5 text-indigo-400" />;
      default:
        return <BookOpen className="h-5 w-5" />;
    }
  };

  // Filtering contents
  const filteredSections = CURRICULUM_DATA.map((section) => {
    const updatedTopics = section.topics.filter((topic) =>
      topic.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...section,
      topics: updatedTopics,
    };
  }).filter((section) => {
    const filterKey = selectedSection.replace(/\s+/g, "").toLowerCase();
    const sectionKey = section.title.replace(/\s+/g, "").toLowerCase();
    const matchesSectionSelect = selectedSection === "all" || sectionKey.includes(filterKey);
    return matchesSectionSelect && section.topics.length > 0;
  });

  // Calculate overall metrics
  const totalAvailableTopics = CURRICULUM_DATA.reduce((sum, s) => sum + s.topics.length, 0);
  const totalCompletedCount = Object.values(completedTopics).filter(Boolean).length;
  const progressPercent = Math.round((totalCompletedCount / totalAvailableTopics) * 100);

  return (
    <section id="roadmaps" className="py-20 bg-slate-900/60 border-t border-b border-slate-900 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(234,179,8,0.02),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-sm font-mono text-amber-400 uppercase tracking-widest font-semibold">
            TRAINING ACCELERATOR CODES
          </h2>
          <p className="text-3xl sm:text-4xl font-sans font-black text-slate-100 tracking-tight mt-2">
            Structured Syllabus Roadmaps
          </p>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            Click on curriculum topics below to track your personalized learning milestones. Master logic concepts and dynamic frontend code step-by-step.
          </p>
        </div>

        {/* Global Progress Hub indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 mb-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center space-x-4">
            <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/30">
              <Clock className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-slate-200 text-sm">Learning Progress Sandbox</h3>
              <p className="text-xs text-slate-400">Interact with syllabus markers to simulate curriculum progression.</p>
            </div>
          </div>
          
          <div className="w-full md:w-2/3 flex items-center gap-4">
            <div className="flex-1 bg-slate-900 rounded-full h-3.5 border border-slate-800 overflow-hidden relative">
              <div 
                className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent || 0}%` }}
              />
            </div>
            <div className="text-right text-xs font-mono shrink-0">
              <span className="text-slate-100 font-bold">{totalCompletedCount}</span>
              <span className="text-slate-500"> / {totalAvailableTopics} Done</span>
              <span className="text-amber-400 ml-2 font-black">{progressPercent}%</span>
            </div>
          </div>
        </motion.div>

        {/* Controls bar: Target filter + Search Index */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-950/40 p-3 rounded-lg border border-slate-800/80 max-w-5xl mx-auto">
          {/* Section select togglers */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {["all", "Aptitude", "Reasoning", "Frontend", "Full Stack"].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedSection(filter)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-mono font-bold capitalize transition-all duration-200 cursor-pointer ${
                  selectedSection === filter
                    ? "bg-amber-500 text-slate-950"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-900"
                }`}
              >
                {filter === "all" ? "Show All Paths" : `${filter}`}
              </button>
            ))}
          </div>

          {/* Search text input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Filter topics (e.g. Percentage, DOM)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-amber-500 rounded-md py-2 pl-9 pr-4 text-xs font-sans text-slate-300 placeholder-slate-500 outline-none transition-all duration-200"
            />
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          </div>
        </div>

        {/* Syllabus Grid Rendering */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center max-w-7xl mx-auto">
          {filteredSections.map((section, sIdx) => {
            const completedInSection = section.topics.filter((t) => completedTopics[t.id]).length;
            const completionRate = Math.round((completedInSection / section.topics.length) * 100) || 0;

            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: sIdx * 0.1 }}
                className="bg-slate-950/80 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Visual Card Header */}
                <div className="p-6 border-b border-slate-800 relative bg-[linear-gradient(to_bottom,rgba(15,23,42,0.4),transparent)]">
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                      {getIcon(section.icon)}
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest bg-slate-900 border border-slate-800 px-2 py-1 rounded">
                      {section.topics.length} Modules
                    </span>
                  </div>

                  <h3 className="text-lg font-sans font-extrabold text-slate-100 tracking-tight leading-none">
                    {section.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed min-h-[32px]">
                    {section.description}
                  </p>

                  {/* Micro completion progress per card */}
                  <div className="mt-4 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-500">Mark Completed:</span>
                    <span className="text-amber-400 font-bold">{completionRate}% Done</span>
                  </div>
                  <div className="mt-2 bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full transition-all duration-300"
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                </div>

                {/* Syllabus Modules Topic List (as visually depicted in flyers) */}
                <div className="flex-1 p-5 space-y-2 overflow-y-auto max-h-[380px] bg-slate-950/50">
                  {section.topics.map((topic, index) => {
                    const isCompleted = !!completedTopics[topic.id];
                    const numString = String(index + 1).padStart(2, "0");
                    return (
                      <motion.div
                        key={topic.id}
                        layoutId={`topic-${topic.id}`}
                        whileHover={{ scale: 1.015, x: 4 }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        onClick={() => handleToggleTopic(topic.id)}
                        className={`flex items-center justify-between p-2.5 rounded-lg border text-xs font-sans transition-all duration-200 cursor-pointer ${
                          isCompleted
                            ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300 font-medium shadow-sm shadow-emerald-500/5"
                            : "bg-slate-900/50 border-slate-800/60 hover:border-slate-700/60 text-slate-300"
                        }`}
                      >
                        <div className="flex items-center space-x-3 truncate">
                          {/* Colored sequential index representing flyer numerical lists */}
                          <div className={`h-6 w-6 rounded-full font-mono text-[10px] font-bold flex items-center justify-center shrink-0 border transition-all duration-300 ${
                            isCompleted
                              ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                              : "bg-amber-400 text-slate-950 border-amber-500"
                          }`}>
                            {numString}
                          </div>
                          <span className="truncate">{topic.name}</span>
                        </div>

                        <div className="shrink-0 ml-2">
                          {isCompleted ? (
                            <motion.div
                              initial={{ scale: 0.7, rotate: 15 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: "spring", stiffness: 400, damping: 15 }}
                            >
                              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                            </motion.div>
                          ) : (
                            <Circle className="h-4 w-4 text-slate-600 hover:text-slate-400" />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
