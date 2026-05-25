/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Star, Sparkles, Send, Award, Users } from "lucide-react";

interface HeroProps {
  onCtaclick: (sectionId: string) => void;
}

export default function HeroSection({ onCtaclick }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      fadeSpeed: number;
    }> = [];

    // Initialize random network particles
    for (let i = 0; i < 65; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.6,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        color: Math.random() > 0.6 ? "#eab308" : "#3b82f6", // Yellow or blue nodes matching theme
        alpha: Math.random() * 0.6 + 0.1,
        fadeSpeed: 0.002 + Math.random() * 0.003,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Bounce borders
        if (p.x < 0 || p.x > width) p.speedX *= -1;
        if (p.y < 0 || p.y > height) p.speedY *= -1;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1.0;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center bg-slate-950 overflow-hidden py-16">
      {/* Background Interactive canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Core Typography Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-mono w-fit font-semibold"
            >
              <Sparkles className="h-3 w-3 animate-pulse" />
              <span>GLOBAL TRAINING & DEVELOPMENT</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black text-slate-100 tracking-tight leading-none"
            >
              APTITUDE, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">REASONING</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">FRONTEND</span> DEVELOPMENT
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              UAB Tech Innovations is a global training academy and workspace. We don't just teach theory; we build real-world products, mentor future leaders, deploy advanced solutions globally, and support placements.
            </motion.p>

            {/* Micro Slogan Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              {["Concept Clarity", "Beginner to Advanced", "Real-Time Deployments", "Personal Mentoring"].map((badge, idx) => (
                <span
                  key={idx}
                  className="bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono px-3 py-1.5 rounded-md flex items-center space-x-1.5"
                >
                  <Star className="h-3 w-3 text-amber-400" />
                  <span>{badge}</span>
                </span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={() => onCtaclick("join-community")}
                className="group flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-6 py-3.5 rounded-lg text-sm transition-all duration-200 shadow-lg shadow-amber-500/10 cursor-pointer"
              >
                <span>Join Our Training Workspace</span>
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => onCtaclick("roadmaps")}
                className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold px-6 py-3.5 rounded-lg text-sm transition-all duration-200 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>Explore Curriculums</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Stylized M Uday Kumar Trainer Info Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-full max-w-sm bg-slate-900/90 border border-slate-800 hover:border-amber-500/30 rounded-2xl p-6.5 shadow-2xl shadow-blue-500/5 overflow-hidden group transition-all duration-300"
            >
              {/* Decorative side accent lines mimicking the flyer border design */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/10 to-transparent pointer-events-none rounded-full" />
              <div className="absolute -left-12 -bottom-12 w-24 h-24 bg-gradient-to-tr from-blue-500/5 to-transparent pointer-events-none rounded-full" />
              
              {/* Creative Photo Frame (Dark theme styling with orange accent) */}
              <div className="relative mb-6">
                <div className="w-full h-64 bg-[linear-gradient(135deg,#020617_25%,#0f172a_100%)] rounded-xl border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
                  
                  {/* Outer floating node lines */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 to-transparent h-2/3 z-1" />
                  
                  {/* Professional Avatar Placeholder representing Trainer Uday */}
                  <div className="relative h-28 w-28 rounded-full bg-slate-900 p-1.5 border-4 border-amber-400 shadow-xl overflow-hidden z-10 flex items-center justify-center bg-gradient-to-tr from-slate-950 to-slate-900">
                    <span className="font-sans text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-yellow-500 text-4xl font-extrabold">
                      UK
                    </span>
                  </div>

                  {/* Slogan details overlay inside visual element */}
                  <div className="z-10 mt-4 text-center px-4">
                    <h3 className="text-xl font-sans font-extrabold text-slate-100 tracking-tight leading-none">
                      M UDAY KUMAR
                    </h3>
                    <p className="font-mono text-[10px] text-amber-400 font-semibold tracking-widest mt-1 uppercase">
                      TRAINER & TECH TEAM LEAD
                    </p>
                    <p className="font-sans text-xs text-slate-400 mt-2 italic">
                      "Your Focus Today, Your Success Tomorrow."
                    </p>
                  </div>

                  {/* Icon labels mimicking the flyer logo and placements representational layout */}
                  <div className="absolute top-3 left-3 flex items-center bg-slate-900/40 px-2 py-1 rounded border border-slate-800 text-[10px] font-mono text-cyan-400">
                    <Award className="h-3 w-3 text-cyan-400 mr-1" />
                    <span>L: LEARN</span>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center bg-slate-900/40 px-2 py-1 rounded border border-slate-800 text-[10px] font-mono text-yellow-500">
                    <StarsGroup />
                  </div>
                </div>
              </div>

              {/* Personal highlight stats */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="h-8 w-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mt-0.5 shrink-0">
                    <Award className="h-4 w-4 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-bold text-slate-200">Full-Stack Core Trainer</h4>
                    <p className="text-xs text-slate-400">Custom tailored guidance from absolute beginner basics to advanced live operations.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mt-0.5 shrink-0">
                    <Users className="h-4 w-4 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-bold text-slate-200">Community Builder</h4>
                    <p className="text-xs text-slate-400">Deploying state-of-the-art products globally. Build real products in collaboration.</p>
                  </div>
                </div>

                {/* Trainer contact triggers */}
                <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400 font-mono">
                  <span>Call: +91 7981422156</span>
                  <a href="mailto:uabtechinnovations@gmail.com" className="text-slate-200 hover:text-amber-400 transition-colors">
                    uabtechinnovations@gmail.com
                  </a>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

// Sparkle utility icon
function StarsGroup() {
  return (
    <span className="flex items-center space-x-0.5">
      <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
      <span>P: PRACTICE</span>
    </span>
  );
}
