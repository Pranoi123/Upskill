import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-primary/20 to-background/0 pointer-events-none" />
      <div className="absolute -top-[10%] -right-[10%] w-[600px] h-[600px] rounded-full bg-secondary/10 blur-[150px] pointer-events-none animate-pulse" />
      
      <main className="container mx-auto px-6 pt-32 pb-24 relative z-10 flex flex-col items-center text-center">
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
  );
}
