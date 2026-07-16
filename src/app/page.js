"use client";

import React, { useState } from 'react';
import Link from "next/link";
import { 
  GraduationCap, ShieldCheck, Clock, Users, ArrowRight, BookOpen, 
  MapPin, CheckCircle, AlertTriangle, Phone, HelpCircle, LogIn, Menu, X, Landmark, Percent
} from 'lucide-react';

export default function Home() {
  // ========================================================
  // ⚙️ NAV EMBEDDED SYSTEM SYSTEM STATE MATRIX
  // ========================================================
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Core administrative routing contacts channels
  const phoneNo = "918809499019";
  const customMsg = encodeURIComponent("Hello Doorstep Gurukul, I want to inquire about booking a premium home tuition demo.");
  const whatsappUrl = `https://wa.me{phoneNo}?text=${customMsg}`;

    return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col antialiased relative overflow-x-hidden font-sans">
      
      {/* Background Ambience Layers */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none select-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none select-none" />

      {/* ========================================================
          🌐 1. CLEAN NAVIGATION BAR (CONTACT US & LOGIN ONLY)
          ======================================================== */}
      <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-zinc-900 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-1">
              <span className="text-xl font-extrabold text-amber-500 tracking-tight">
                Doorstep <span className="text-white">Gurukul</span>
              </span>
            </Link>

            {/* Navigation Links Right Area */}
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Action Buttons */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="text-xs font-black uppercase tracking-wider text-slate-300 hover:text-amber-500 transition cursor-pointer"
              >
                Contact Us
              </button>
              
              <Link 
                href="/login" 
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-black uppercase tracking-wider rounded-xl transition shadow-md shadow-amber-500/10"
              >
                Login
              </Link>
            </div>

          </div>
        </div>
      </nav>
      {/* ========================================================
          🚀 2. MASTER HERO CONTENT DISPATCH JUMBOTRON
          ======================================================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-left flex-grow">
        
        <div className="text-center max-w-3xl mx-auto mb-20 select-none space-y-6 animate-in fade-in duration-200">
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight">
            Premium Home Tutoring <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">Right At Your Doorstep</span>
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-slate-400 max-w-xl mx-auto leading-relaxed">
            Doorstep Gurukul is a fully monitored offline educational network. We filter local teachers, manage evaluation schedules, and secure household matching pipelines for seamless offline tutoring.
          </p>
          
          <div className="pt-4 flex flex-wrap justify-center gap-3.5 font-sans">
            <Link href="/login" className="px-8 h-12 bg-amber-500 hover:bg-amber-600 text-black font-black text-xs uppercase tracking-widest rounded-xl shadow-xl shadow-amber-500/10 transition-all flex items-center justify-center min-w-[180px]">
              Find a Tutor
            </Link>
            <Link href="/login" className="px-8 h-12 bg-slate-900 border border-slate-800 text-slate-300 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-slate-800 hover:text-white transition-all flex items-center justify-center min-w-[180px]">
              Join as a Tutor
            </Link>
          </div>
        </div>

        {/* ========================================================
            ⚙️ 3. HOW IT WORKS - THREE STRUCTURAL PIPELINES GRID (BOX 1)
            ======================================================== */}
        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 border-t border-slate-900 pt-16 select-none font-sans">
          
          {/* Card Step 1 */}
          <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800/80 hover:border-slate-700/80 transition-all duration-300 shadow-xl group">
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center font-mono font-black text-amber-500 mb-4 border border-amber-500/20 group-hover:scale-105 transition-transform">1</div>
            <h3 className="text-base font-black text-white mb-2 uppercase tracking-wide">Submit Requirements</h3>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed">Parents submit their location coordinates, student profile, structural grade parameters, and target timeline directly to our portal queues.</p>
          </div>

          {/* Card Step 2 */}
          <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800/80 hover:border-slate-700/80 transition-all duration-300 shadow-xl group">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center font-mono font-black text-emerald-400 mb-4 border border-emerald-500/20 group-hover:scale-105 transition-transform">2</div>
            <h3 className="text-base font-black text-white mb-2 uppercase tracking-wide">Vetted System Filter</h3>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed">Our background verification rules scan and check academic backgrounds, assigning only up to 4 premium matching candidates near your sector.</p>
          </div>

          {/* Card Step 3 */}
          <div className="p-6 bg-slate-900/60 rounded-2xl border border-slate-800/80 hover:border-slate-700/80 transition-all duration-300 shadow-xl group">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center font-mono font-black text-blue-400 mb-4 border border-blue-500/20 group-hover:scale-105 transition-transform">3</div>
            <h3 className="text-base font-black text-white mb-2 uppercase tracking-wide">3-Day Monitored Demos</h3>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed">Our administration coordinates 3 initial offline trial sessions before securing contract allocations to ensure total student alignment.</p>
          </div>

        </div>
        {/* ========================================================
            🛡️ 4. COMPREHENSIVE BRAND SAFETY GRID (NEW EXPANSIONS BOX 2)
            ======================================================== */}
        <div className="mt-24 select-none">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-1">
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">Engineered For Household Safety &amp; Success</h2>
            <p className="text-slate-400 text-xs sm:text-sm font-semibold">Why families trust Doorstep Gurukul with physical offline academic deployment.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
            
            {/* Trust Matrix Card 1 */}
            <div className="p-6 bg-[#090e18] border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-2xl hover:border-slate-700/60 transition-colors">
              <div className="space-y-2">
                <div className="text-emerald-400 text-sm font-black uppercase tracking-wide flex items-center gap-1">✔ Strict Vetting</div>
                <h4 className="text-white text-sm font-black uppercase tracking-tight">Physical KYC Verified</h4>
                <p className="text-slate-400 text-xs font-semibold leading-relaxed">Every educator undergoes strict national ID validation, qualification screening, and police checks before stepping into houses.</p>
              </div>
            </div>

            {/* Trust Matrix Card 2 */}
            <div className="p-6 bg-[#090e18] border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-2xl hover:border-slate-700/60 transition-colors">
              <div className="space-y-2">
                <div className="text-emerald-400 text-sm font-black uppercase tracking-wide flex items-center gap-1">✔ Zero Financial Risk</div>
                <h4 className="text-white text-sm font-black uppercase tracking-tight">Free Tutor Replacement</h4>
                <p className="text-slate-400 text-xs font-semibold leading-relaxed">If an assigned educator cancels services or slows down student advancement within the semester, our admin introduces updates instantly.</p>
              </div>
            </div>

            {/* Trust Matrix Card 3 */}
            <div className="p-6 bg-[#090e18] border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-2xl hover:border-slate-700/60 transition-colors">
              <div className="space-y-2">
                <div className="text-emerald-400 text-sm font-black uppercase tracking-wide flex items-center gap-1">✔ Offline Oversight</div>
                <h4 className="text-white text-sm font-black uppercase tracking-tight">Admin Escrow Cover</h4>
                <p className="text-slate-400 text-xs font-semibold leading-relaxed">Payments remain structurally protected by the main corporate hub, releasing funds safely to educators depending on verified monthly cycles.</p>
              </div>
            </div>

            {/* Trust Matrix Card 4 */}
            <div className="p-6 bg-[#090e18] border border-slate-800/80 rounded-2xl flex flex-col justify-between shadow-2xl hover:border-slate-700/60 transition-colors">
              <div className="space-y-2">
                <div className="text-emerald-400 text-sm font-black uppercase tracking-wide flex items-center gap-1">✔ Local Proximity</div>
                <h4 className="text-white text-sm font-black uppercase tracking-tight">Micro-Sector Matches</h4>
                <p className="text-slate-400 text-xs font-semibold leading-relaxed">System tracking maps tutors based on precise neighborhood parameters, minimizing transit fatigue so educators arrive on schedule.</p>
              </div>
            </div>

          </div>
        </div>
        {/* ========================================================
            🚨 5. REGULATORY LEGAL NOTICE / PARENT SECURITY BANNER
            ======================================================== */}
        <div className="mt-20 p-6 sm:p-10 bg-gradient-to-r from-slate-900 via-[#0a0f1d] to-slate-900 rounded-3xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 select-none font-sans">
          <div className="max-w-xl space-y-1.5 text-left">
            <h3 className="text-sm sm:text-base font-black uppercase tracking-wide text-white flex items-center gap-1.5"><AlertTriangle className="w-4 h-4 text-amber-500" /> Important Security Safeguard For Parents</h3>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed">
              All offline home trials remain linked to our administration channel registry. Direct personal contact agreements, cash trades outside invoice loops, or unauthorized schedule movements immediately nullify your safety protection, replacement support, and legal fraud defense coverage.
            </p>
          </div>
          <Link href="/login" className="h-12 px-6 bg-white text-black font-black text-xs uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition-all shrink-0 flex items-center justify-center shadow-md active:scale-95">
            Register Safe Booking
          </Link>
        </div>

      </main>

      {/* ========================================================
          ⚡ 6. PERSISTENT ADMINISTRATIVE OVERLAY DIALOG CHANNELS
          ======================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm select-none animate-in fade-in duration-100 text-left">
          <div className="absolute inset-0" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="relative bg-slate-900 border border-slate-800 w-full max-w-md p-6 sm:p-8 rounded-3xl shadow-2xl z-10 space-y-4 font-sans animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition w-7 h-7 flex items-center justify-center rounded-xl bg-slate-950 border border-slate-800 cursor-pointer"
            >
              ✕
            </button>

            <div className="space-y-1 text-center border-b border-slate-800 pb-2">
              <h3 className="text-lg font-black text-white uppercase tracking-wider">Let&apos;s Talk ⚡</h3>
              <p className="text-xs font-bold text-slate-500 max-w-[240px] mx-auto leading-normal">
                Have questions about your child&apos;s trial classes or onboarding a tutor? Connect directly with our administration support team.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-1.5 font-sans">
              <a 
                href={`tel:+${phoneNo}`}
                className="flex items-center justify-center h-12 bg-amber-500 hover:bg-amber-600 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg active:scale-95 shadow-amber-500/10"
              >
                Call Us Direct
              </a>

              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center h-12 bg-slate-950 hover:bg-slate-800 text-emerald-400 border border-slate-800/80 font-black text-xs uppercase tracking-widest rounded-xl transition-all active:scale-95 shadow"
              >
                WhatsApp Support
              </a>
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL BRAND PERSISTENT FOOTER */}
      <footer className="w-full max-w-7xl mx-auto border-t border-slate-900 pt-6 pb-4 mt-auto flex flex-col sm:flex-row items-center justify-between text-slate-600 font-mono text-[9px] font-bold uppercase tracking-wider select-none gap-3 sm:gap-0 px-4 sm:px-6 lg:px-8">
        <p>&copy; {new Date().getFullYear()} Doorstep Gurukul Inc. All rights reserved.</p>
        <div className="flex items-center gap-4"><a href="/policies/privacy" className="hover:text-amber-400 no-underline transition-colors">Privacy Directive</a><span className="text-slate-800">|</span><a href="/policies/terms" className="hover:text-amber-400 no-underline transition-colors">Terms of Protocol</a></div>
      </footer>

    </div>
  );
}
