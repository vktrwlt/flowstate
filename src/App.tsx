/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Globe, 
  Layout, 
  Zap, 
  GitBranch, 
  MessageSquare, 
  ArrowRight, 
  Layers, 
  Monitor,
  CheckCircle2,
  XCircle,
  Sparkles,
  StickyNote,
  Menu,
  X
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main selection:bg-primary/30 selection:text-primary">
      {/* Global SVG Gradients */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <linearGradient id="bolt-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      </svg>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border bg-bg-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Zap 
              className="w-6 h-6" 
              style={{ fill: 'url(#bolt-gradient)', stroke: 'url(#bolt-gradient)', strokeWidth: '1.5px' }} 
            />
            <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">flowstate</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="bg-gradient-to-r from-primary to-secondary text-bg-dark px-5 py-2 rounded-md text-sm font-bold hover:opacity-90 transition-opacity active:scale-95 shadow-[0_0_20px_rgba(167,139,250,0.3)] cursor-pointer">
              Join Waitlist
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20">
        {/* Hero Section - Split Layout */}
        <section className="max-w-7xl mx-auto px-6 mb-32 grid lg:grid-cols-[500px_1fr] gap-16 items-center">
          <div className="hero-text">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-6"
            >
              <Zap className="w-3 h-3 fill-primary" /> The Agentic IDE
            </motion.div>
            
            <motion.h1 
              {...fadeIn}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.05]"
            >
              The Agentic IDE for the Visual Web.
            </motion.h1>

            <motion.p 
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="text-lg text-text-muted mb-8 leading-relaxed"
            >
              Flowstate brings your browser, terminal, and AI agents into one coordinated loop. Stop chasing windows and start shipping pixel-perfect UI at the speed of thought.
            </motion.p>

            <motion.ul 
              {...fadeIn}
              transition={{ delay: 0.3 }}
              className="space-y-4 mb-10"
            >
              {[
                "Native support for terminal-based agents",
                "Real-time browser preview & hot-reloading",
                "Parallel multi-session management",
                "AI-generated session summaries"
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  {text}
                </li>
              ))}
            </motion.ul>

            <motion.div 
              {...fadeIn}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <button className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary text-bg-dark px-8 py-4 rounded-md text-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-[0_0_30px_rgba(167,139,250,0.4)] cursor-pointer">
                Join the Waitlist <ArrowRight className="w-5 h-5" />
              </button>
              <div className="text-[10px] text-text-muted font-mono">Coming soon to macOS, Windows, and Linux</div>
            </motion.div>
          </div>

          {/* IDE Mockup Visual */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative rounded-xl border border-border bg-surface overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]"
          >
            {/* Window Header */}
            <div className="h-10 border-b border-border bg-[#202023] flex items-center px-4 justify-between">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-widest">flowstate : redesigning-hero</div>
              <div className="w-12" />
            </div>

            {/* IDE Content Layout */}
            <div className="flex h-[480px] bg-[#101012]">
              {/* Sidebar Area */}
              <div className="w-48 border-r border-border p-4 font-mono text-[11px] text-[#636366]">
                <div className="text-text-main font-bold mb-4">SESSIONS</div>
                <div className="text-primary mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  hero-redesign
                </div>
                <div className="mb-2 flex items-center gap-2 opacity-60">
                  <span className="w-1.5 h-1.5 border border-[#636366] rounded-full" />
                  auth-flow
                </div>
                <div className="mb-2 flex items-center gap-2 opacity-60">
                  <span className="w-1.5 h-1.5 border border-[#636366] rounded-full" />
                  api-refactor
                </div>

                <div className="text-text-main font-bold mt-10 mb-4">CHANGES</div>
                <div className="mb-1">Hero.tsx</div>
                <div className="mb-1">Theme.css</div>

                <div className="text-text-main font-bold mt-10 mb-4">SUMMARY</div>
                <div className="text-[10px] leading-relaxed text-text-muted italic">
                  "Refining hero section alignment and adding glow effects to primary CTAs."
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col">
                {/* Terminal Area */}
                <div className="flex-1 bg-black p-6 font-mono text-[13px] text-text-main overflow-hidden">
                  <div className="flex items-center gap-2 mb-4 border-b border-border/30 pb-2">
                    <Terminal className="w-3 h-3 text-text-muted" />
                    <span className="text-[10px] text-text-muted uppercase tracking-widest">Agent Terminal</span>
                  </div>
                  <div className="text-text-muted mb-1">$ claude</div>
                  <div className="text-primary mb-3"># Claude is ready. How can I help?</div>
                  <div className="flex gap-2 mb-3">
                    <span className="text-secondary opacity-50">&gt;</span>
                    <span>Fix the hero section alignment and make the CTA glow.</span>
                  </div>
                  <div className="text-text-muted mb-1"># I'll update Hero.tsx and Theme.css...</div>
                  <div className="flex items-center gap-2 text-green-400">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Changes applied. Refreshing preview.</span>
                  </div>
                  <div className="text-primary mt-4 animate-pulse">_</div>
                </div>

                {/* Browser Area */}
                <div className="h-48 border-t border-border bg-white relative">
                  <div className="h-8 border-b border-[#ddd] bg-[#f1f1f1] flex items-center px-3">
                    <div className="h-4.5 w-full bg-white border border-[#ccc] rounded-sm text-[9px] px-2 text-[#666] flex items-center">
                      your-app.com
                    </div>
                  </div>
                  <div className="flex-1 h-[calc(100%-32px)] flex flex-col items-center justify-center p-4">
                    <div className="w-4/5 h-4 bg-[#e0e0e0] mb-2" />
                    <div className="w-3/5 h-4 bg-[#e0e0e0]" />
                    
                    {/* Design Feedback Overlay */}
                    <div className="absolute top-12 left-20 w-32 h-16 border-2 border-primary bg-primary/10">
                      <div className="absolute -top-5 -left-[2px] bg-primary text-black text-[9px] font-bold px-1.5 py-0.5">
                        FIX THIS
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section id="features" className="max-w-7xl mx-auto px-6 mb-40">
          <div className="grid md:grid-cols-3 gap-12">
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center text-primary">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Multi-Session Flow</h3>
              <p className="text-text-muted leading-relaxed">
                Run multiple agentic sessions in parallel. Switch between features instantly without losing terminal state or browser context.
              </p>
            </motion.div>

            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">AI Session Memory</h3>
              <p className="text-text-muted leading-relaxed">
                Flowstate automatically generates summaries for every session, so you can jump back in and remember exactly what you were building.
              </p>
            </motion.div>

            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center text-primary">
                <StickyNote className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Session Context</h3>
              <p className="text-text-muted leading-relaxed">
                Attach notes and documentation to specific sessions. Flowstate keeps your intent clear across every parallel run.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Why Flowstate Section */}
        <section id="docs" className="max-w-4xl mx-auto px-6 mb-40 text-center">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-10 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Why Flowstate?</h2>
            <p className="text-xl md:text-2xl text-text-muted italic leading-relaxed mb-12">
              "Flowstate unifies your browser, terminal, and AI agents into one coordinated loop. <span className="text-text-main font-bold not-italic">Run multiple sessions in parallel, all in one app,</span> to ship complex features without ever breaking your flow."
            </p>
            
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-12 bg-border" />
              <span className="text-xs font-bold tracking-[0.3em] text-text-muted uppercase">Stay in the zone</span>
              <div className="h-px w-12 bg-border" />
            </div>
          </motion.div>
        </section>

        {/* Chaos vs. Flow Section */}
        <section id="workflow" className="max-w-7xl mx-auto px-6 mb-40">
          <div className="text-center mb-16">
            <motion.h2 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              <span className="bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent">Chaos</span> vs. <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Flow</span>
            </motion.h2>
            <motion.p 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-text-muted text-lg md:text-xl"
            >
              Stop juggling windows. Start shipping UI. The difference is in the focus.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* The Old Way */}
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -20 }}
              viewport={{ once: true }}
              className="bg-surface/30 border-2 border-border/50 rounded-2xl p-8 md:p-12 relative overflow-hidden group transition-all hover:border-red-500/30"
            >
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shrink-0">
                  <XCircle className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">The Old Way</h3>
              </div>
              
              <ul className="space-y-8 relative z-10">
                {[
                  "Juggling 10+ tabs and terminal windows.",
                  "Losing place during context switches.",
                  "Manual screenshots to explain bugs.",
                  "Fragmented loops that kill momentum."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-text-muted">
                    <div className="w-12 flex justify-center shrink-0">
                      <XCircle className="w-5 h-5 text-red-500/50 mt-1" />
                    </div>
                    <span className="text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                <Layout className="w-48 h-48 text-red-500" />
              </div>
            </motion.div>

            {/* The Flowstate Way */}
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 20 }}
              viewport={{ once: true }}
              className="bg-primary/5 border-2 border-primary/50 rounded-2xl p-8 md:p-12 relative overflow-hidden group transition-all hover:border-primary shadow-[0_0_40px_rgba(167,139,250,0.1)]"
            >
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold">The Flowstate Way</h3>
              </div>
              
              <ul className="space-y-8 relative z-10">
                {[
                  "One window. One workflow. One focus.",
                  "Real-time integrated browser previews.",
                  "Point-and-fix feedback on the live UI.",
                  "AI summaries for instant context recall."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-text-main font-medium">
                    <div className="w-12 flex justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                    </div>
                    <span className="text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="absolute -right-8 -bottom-8 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity">
                <Zap className="w-48 h-48 text-primary" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-6 text-center">
          <div className="py-20 border-t border-border">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to enter flow?</h2>
            <p className="text-zinc-400 mb-12 max-w-xl mx-auto">
              Join 2,000+ engineers using parallel agentic sessions to ship complex UI without breaking flow.
            </p>
            <button className="bg-gradient-to-r from-primary to-secondary text-bg-dark px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform active:scale-95 shadow-[0_0_50px_rgba(167,139,250,0.3)] cursor-pointer">
              Join the Waitlist
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 cursor-pointer">
            <Zap 
              className="w-6 h-6" 
              style={{ fill: 'url(#bolt-gradient)', stroke: 'url(#bolt-gradient)', strokeWidth: '1.5px' }} 
            />
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">flowstate</span>
          </div>
          <div className="text-sm text-zinc-600">
            © 2026 Flowstate Labs. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
