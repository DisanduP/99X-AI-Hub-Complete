'use client';

import Link from 'next/link';
import { ArrowRight, Bot, Activity, BarChart3, Shield, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navbar */}
      <nav className="border-b border-border/40 backdrop-blur-sm fixed w-full z-50 bg-background/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-xl">99x AI Hub</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hidden md:block text-sm font-medium hover:text-primary transition-colors">Features</Link>
            <Link href="#" className="hidden md:block text-sm font-medium hover:text-primary transition-colors">Documentation</Link>
            <Link href="/dashboard" className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
              Launch Console
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center space-y-8 py-20">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              Now in Public Beta
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
              Enterprise AI Observability & Management Platform
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl">
              Monitor, manage, and scale your AI agents with confidence. Get real-time insights into performance, costs, and reliability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard" className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/25">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="#" className="px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg hover:bg-secondary/80 transition-all flex items-center justify-center">
                View Demo
              </Link>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-24">
              <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
                  <Bot className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Agent Management</h3>
                <p className="text-muted-foreground">Centralized registry for all your AI agents. Track versions, status, and health in one place.</p>
              </div>
              
              <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-green-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Performance Metrics</h3>
                <p className="text-muted-foreground">Real-time analytics on latency, token usage, costs, and success rates across all models.</p>
              </div>
              
              <div className="p-6 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Governance & Security</h3>
                <p className="text-muted-foreground">Role-based access control, audit logs, and compliance monitoring for enterprise safety.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/40">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-muted-foreground" />
              <span className="font-semibold text-muted-foreground">99x AI Hub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 99x. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
