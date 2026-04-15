"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-in-section").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0a0a0a] text-white">
      <style dangerouslySetInnerHTML={{ __html: `
        html {
          scroll-behavior: smooth;
        }
        @keyframes gradientBg {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .hero-gradient {
          background: linear-gradient(-45deg, rgba(124, 58, 237, 0.5), rgba(37, 99, 235, 0.4), #0a0a0a, #0a0a0a);
          background-size: 400% 400%;
          animation: gradientBg 8s ease infinite;
        }
        @keyframes float {
          0% { transform: translateY(0px); opacity: 0; }
          20% { opacity: 0.6; }
          80% { opacity: 0.6; }
          100% { transform: translateY(-100px); opacity: 0; }
        }
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background-color: rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          animation: float infinite linear;
        }
        .fade-in-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .fade-in-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}} />

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-[#7c3aed] font-bold text-xl tracking-tight">
            SkillUp LMS
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="hidden sm:block">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white border-0">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* SECTION 1: HERO */}
      <div className="relative pt-32 pb-24 hero-gradient text-center flex flex-col items-center">
        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(40)].map((_, i) => (
            <div 
              key={i} 
              className="particle" 
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 6 + 4}s`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
        
        <main className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center fade-in-section mt-10">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm text-primary mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
            The Future of Learning is Here
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Accelerate your career with <br />
            <span className="text-gradient">SkillUp LMS</span>
          </h1>
          
          <p className="max-w-2xl text-xl text-muted-foreground mb-12">
            Master new skills with interactive courses, real-world projects, and personalized learning paths designed for the modern workforce.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/auth/signup">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto h-14 text-lg">
                Get Started for Free
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="glass" size="lg" className="w-full sm:w-auto h-14 text-lg">
                Sign In to Dashboard
              </Button>
            </Link>
          </div>

          {/* Mockup / Dashboard Preview */}
          <div className="mt-20 w-full max-w-5xl rounded-xl border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl overflow-hidden glass">
            <div className="h-8 border-b border-white/10 bg-white/5 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="p-8 grid md:grid-cols-3 gap-6 opacity-60">
              <div className="h-40 rounded-lg bg-white/5 border border-white/5" />
              <div className="h-40 rounded-lg bg-white/5 border border-white/5" />
              <div className="h-40 rounded-lg bg-white/5 border border-white/5" />
              <div className="md:col-span-2 h-64 rounded-lg bg-white/5 border border-white/5" />
              <div className="h-64 rounded-lg bg-white/5 border border-white/5" />
            </div>
          </div>
        </main>
      </div>

      {/* SECTION 2: CAREER PATHS */}
      <section className="max-w-6xl mx-auto px-6 py-24 fade-in-section">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Career Path</h2>
          <p className="text-white/60 text-lg">Four in-demand fields. Structured learning. Real outcomes.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: "🧠", title: "AI & Machine Learning", color: "hover:border-[#7c3aed]" },
            { icon: "☁️", title: "Cloud Computing", color: "hover:border-[#2563eb]" },
            { icon: "🛡️", title: "Cyber Security", color: "hover:border-[#dc2626]" },
            { icon: "📊", title: "Data Analytics", color: "hover:border-[#16a34a]" }
          ].map((path, idx) => (
            <Link href="/auth/signup" key={idx}>
              <div className={`bg-white/5 border border-white/10 rounded-xl p-8 transition-all duration-300 hover:-translate-y-2 ${path.color} flex flex-col items-center text-center h-full`}>
                <div className="text-5xl mb-6">{path.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{path.title}</h3>
                <p className="text-white/50 text-sm mt-auto">4 courses · 20+ hours</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 3: HOW IT WORKS */}
      <section className="bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-24 fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Your path to job-ready in 4 steps</h2>
          </div>
          
          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-4">
            {/* Dashed line for desktop */}
            <div className="hidden md:block absolute top-[24px] left-[10%] right-[10%] border-t-2 border-dashed border-[#7c3aed]/50 -z-10" />
            
            {[
              { num: "1", icon: "🎯", title: "Choose your goal", desc: "Select a path that aligns with your ambition." },
              { num: "2", icon: "📚", title: "Complete courses", desc: "Learn from comprehensive, structured curriculum." },
              { num: "3", icon: "🏆", title: "Pass assessments", desc: "Prove your knowledge through practical exams." },
              { num: "4", icon: "📜", title: "Earn certificates", desc: "Get recognized and showcase your achievements." }
            ].map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center max-w-[220px] mx-auto group">
                <div className="w-12 h-12 rounded-full bg-[#7c3aed] flex items-center justify-center font-bold text-lg mb-6 shadow-[0_0_20px_rgba(124,58,237,0.4)] group-hover:scale-110 transition-transform">
                  {step.num}
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: STATS BAR */}
      <section className="border-y border-white/10 bg-black/40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-12 fade-in-section">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-white/10">
            {[
              { val: "16", label: "Courses" },
              { val: "4", label: "Career Paths" },
              { val: "500+", label: "Learners" },
              { val: "95%", label: "Pass Rate" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 mb-2">
                  {stat.val}
                </div>
                <div className="text-white/50 text-sm uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA FOOTER SECTION */}
      <section className="bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6 py-24 fade-in-section">
          <div className="text-center flex flex-col items-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to accelerate your career?</h2>
            <p className="text-xl text-white/60 mb-10 max-w-2xl">
              Join thousands of learners already on their path.
            </p>
            <Link href="/auth/signup">
              <Button className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-full h-16 px-12 text-xl font-semibold shadow-[0_0_30px_rgba(124,58,237,0.3)] hover:shadow-[0_0_40px_rgba(124,58,237,0.5)] transition-all hover:scale-105 border-0">
                Get Started for Free
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
