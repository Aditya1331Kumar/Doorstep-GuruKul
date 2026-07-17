"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { 
  User, LogOut, PhoneCall, IndianRupee, Radio, ShieldCheck, Sparkles, Grid, X, CheckCircle,
  PlusCircle, BookOpen, Layers, ClipboardList, HelpCircle, GraduationCap, MapPin, Search, Filter, 
  Truck, ShoppingCart, Landmark, Info, Smartphone, Eye, Award, MessageSquare, Phone
} from 'lucide-react';

function StudentTuitionDiscoveryFeedContent() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ========================================================
  // ⚙️ INTERFACE STORAGE & DISCOVERY FILTER MATRICES
  // ========================================================
  const [allTuitions, setAllTuitions] = useState([]);
  const [filteredTuitions, setFilteredTuitions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Modal popups visibility control switches
  const [showContactDesk, setShowContactDesk] = useState(false);
  const [customAlert, setCustomAlert] = useState({ show: false, message: "" });

  // Real-time search filters
  const [searchQuery, setSearchQuery] = useState("");
  const [modeFilter, setModeFilter] = useState("ALL"); // ALL, OFFLINE, ONLINE
  
  // ✅ ENHANCED: Dedicated Live Area Dropdown Filter State
  const [selectedAreaFilter, setSelectedAreaFilter] = useState("ALL");

    const regionalHubAreas = [
    "Gomti Nagar or Extension", "Jankipuram or Extension", "Kalyanpur", "Vikas Nagar", "Aminabad", "Near IIM Road", "Kaiserbagh", "Ashiyana", "TranspotNagar", "Amausi",
    "Aliganj", "TedhiPuliya", "Indranagar", "HazratGanj", "Khurram Nagar", "Telibagh", "CharBagh", "RajajiPuram", "Sushant Golf City", "Vrindavan Yojna",
    "Chinhat", "Kamta", "MahaNagar", "Kapurthala", "Nirala Nagar", "Chowk", "Aishbagh", "LDA Colony", "Patrakarpuram", "Thakurganj",
    "Eldeco Green", "HussainGanj", "Sarojini Nagar", "Kursi Road", "Shaheed Path", "Alambagh", "Kanpur Road", "BKT", "Vibhuti Khand ", "Vinay Khand",
    "Not found the city I live"
  ];

  const adminPhoneNo = "919369626289";
  const adminMsg = encodeURIComponent("Hello Doorstep Gurukul, I want to inquire about booking a premium home tuition demo.");
  const adminWhatsappUrl = `https://wa.me{adminPhoneNo}?text=${adminMsg}`;

    // ========================================================
  // 🗃️ LIFECYCLE RECOVERY: PUBLIC DISCOVERY AGGREGATION
  // ========================================================
  const fetchOpenTuitionRequests = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/student/explore/feed");
      const payload = await res.json();
      
      if (payload && payload.success) {
        setAllTuitions(payload.tuitions || []);
        setFilteredTuitions(payload.tuitions || []);
      }
    } catch (err) {
      console.error("💥 Failed to hydrate explore feeds:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchOpenTuitionRequests();
    }
  }, [status]);

  // ========================================================
  // 🔍 REAL-TIME ADVANCED CLIENT-SIDE MAPPING FILTER ENGINE
  // ========================================================
  useEffect(() => {
    let outputData = [...allTuitions];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      outputData = outputData.filter(item => 
        item.parentName.toLowerCase().includes(query) ||
        item.schoolName.toLowerCase().includes(query) ||
        item.subjectsRequired.some(s => s.toLowerCase().includes(query))
      );
    }

    if (modeFilter === "OFFLINE") {
      outputData = outputData.filter(item => item.isOffline === true);
    } else if (modeFilter === "ONLINE") {
      outputData = outputData.filter(item => item.isOffline === false);
    }

    // ✅ INSTANT REACTIVE AREA FILTER LOGIC
    if (selectedAreaFilter !== "ALL") {
      outputData = outputData.filter(item => item.area === selectedAreaFilter);
    }

    setFilteredTuitions(outputData);
  }, [searchQuery, modeFilter, selectedAreaFilter, allTuitions]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center gap-4 antialiased select-none">
        <div className="w-12 h-12 rounded-2xl border-4 border-amber-500 border-t-transparent animate-spin" />
        <p className="text-xs font-mono tracking-widest text-slate-400 uppercase animate-pulse">Synchronizing Tuition Demands...</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col p-3 sm:p-6 antialiased relative overflow-x-hidden font-sans">
      
      {/* Background Ambience Aura Glooms */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none select-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none select-none" />

      {/* ========================================================
          🌐 1. NAV BAR WITH EXACT BRAND COLORING COMPLIANCE
          ======================================================== */}
      <header className="w-full max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-3 sm:p-4 flex items-center justify-between shadow-xl mb-6 sticky top-0 z-40 transition-all select-none">
        <div className="flex items-center gap-1 cursor-pointer shrink-0" onClick={() => router.push("/")}>
          <span className="text-lg sm:text-xl font-black tracking-tight text-white">
            Doorstep<span className="text-amber-500">Gurukul</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button type="button" onClick={() => setShowContactDesk(true)} className="h-9 px-2.5 sm:px-3.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700/60 rounded-xl text-slate-300 hover:text-white transition text-xs font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-amber-500" /> <span className="hidden sm:inline">Contact Us</span></button>
          <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="h-9 px-2.5 sm:px-3.5 bg-slate-800/80 hover:bg-slate-600 border border-slate-700/60 text-slate-300 hover:text-rose-400 rounded-xl transition text-xs font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"><LogOut className="w-3.5 h-3.5 text-rose-400" /> <span className="hidden sm:inline">Sign Out</span></button>
        </div>
      </header>

      {/* ========================================================
          📦 BOX 0: USER PROFILE WELCOME JUMBOTRON & PORTAL LINK
          ======================================================== */}
      <section className="w-full max-w-4xl mx-auto mb-6 select-none text-left animate-in fade-in duration-200">
        <div className="bg-slate-900 border-2 border-slate-800 p-5 rounded-3xl flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xl relative overflow-hidden">
          <div className="space-y-1">
            <h1 className="text-xl font-black text-white uppercase tracking-tight">Available Tuition Feeds 🎒</h1>
            <p className="text-xs text-slate-400 max-w-xl">Welcome, Educator <span className="text-amber-500 font-black">{session?.user?.name || "Tutor Partner"}</span>! Review active parent requirement parameters and book opportunities live on-campus.</p>
          </div>
          <button type="button" onClick={() => router.push("/dashboard/tutor")} className="h-11 px-5 bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700/60 font-black text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5 shrink-0 shadow-md transition-all active:scale-95 cursor-pointer font-sans"><Layers className="w-4 h-4 text-amber-500" /> See Your Dashboard</button>
        </div>
      </section>
      {/* ========================================================
          🔍 INTERACTIVE SEARCH & REAL-TIME DYNAMIC FILTERS ROW
          ======================================================== */}
      <section className="w-full max-w-4xl mx-auto mb-6 text-left space-y-4 select-none animate-in slide-in-from-bottom-2 duration-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Real-Time Search Input Box */}
          <div className="sm:col-span-2 relative flex items-center">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 pointer-events-none" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across parent names, school logs, or subjects..." 
              className="w-full h-11 pl-11 pr-4 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-200 focus:outline-none focus:border-amber-500/50 transition-colors shadow-inner placeholder-slate-500"
            />
            {searchQuery && <X className="w-4 h-4 text-slate-400 absolute right-4 cursor-pointer hover:text-white" onClick={() => setSearchQuery("")} />}
          </div>

          {/* ✅ UPDATED: Responsive Area Filtering Dropdown Selector */}
          <div className="relative flex items-center">
            <Filter className="w-4 h-4 text-amber-500 absolute left-4 pointer-events-none" />
            <select
              value={selectedAreaFilter}
              onChange={(e) => setSelectedAreaFilter(e.target.value)}
              className="w-full h-11 pl-11 pr-4 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500/50 cursor-pointer appearance-none shadow-sm"
            >
              <option value="ALL">📍 Filter By Area: All Cities</option>
              {regionalHubAreas.map((zone, key) => (
                <option key={key} value={zone}>{zone}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 select-none">
          {[
            { tag: "ALL", text: "🎛️ SHOW ALL SESSIONS" },
            { tag: "OFFLINE", text: "🏡 PHYSICAL HOME CLASS" },
            { tag: "ONLINE", text: "💻 LIVE DIGITAL CLASS" }
          ].map((btn) => (
            <button
              key={btn.tag}
              type="button"
              onClick={() => setModeFilter(btn.tag)}
              className={`h-9 px-4 rounded-xl border text-[9px] font-black tracking-wider uppercase transition-all cursor-pointer ${
                modeFilter === btn.tag 
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 border-transparent text-slate-950 shadow-md transform scale-102" 
                  : "bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              {btn.text}
            </button>
          ))}
        </div>
      </section>
      {/* ========================================================
          📦 MASTER LIVE HIGH-FIDELITY PRODUCT FEEDS DECK GRID
          ======================================================== */}
      <main className="w-full max-w-4xl mx-auto space-y-5 flex-grow">
        <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] font-black uppercase tracking-widest border-b border-slate-800 pb-2 text-left"><ClipboardList className="w-4 h-4 text-amber-500" /> Active Open Tuition Contracts ({filteredTuitions.length})</div>

        {isLoading ? (
          <div className="w-full h-44 bg-slate-900 border border-slate-800 rounded-[24px] animate-pulse" />
        ) : filteredTuitions.length === 0 ? (
          <div className="bg-slate-900/30 border border-dashed border-slate-800 rounded-[24px] p-12 text-center text-slate-500 text-xs font-bold font-sans select-none animate-in fade-in">
            🚫 No student tuition demands matching criteria are active on networks right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 font-sans">
            {filteredTuitions.map((item, index) => {
              
              let displayedGrade = `Class ${item.grade}`;
              if (item.grade === -1) displayedGrade = "LKG Grade";
              if (item.grade === 0) displayedGrade = "UKG Grade";
              if (item.grade === 99) displayedGrade = "Other Grade";

              return (
                /* ✅ FIXED: High-Contrast Visible Border Applied (border-slate-700/90) */
                <div key={item.studentId || index} className="bg-[#090e18] border-2 border-slate-700/90 rounded-[24px] p-4 sm:p-5 flex flex-col shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-amber-500/40 text-left animate-in fade-in">
                  
                  {/* TOP BRAND INDICATOR BAR AND EMBEDDED SERIALS */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800/60 pb-3 mb-4 gap-2 sm:gap-0 select-none">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 fill-amber-500/10 flex items-center justify-center font-mono font-black text-xs shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-base font-black text-white uppercase tracking-tight truncate max-w-[220px]">
                        {item.parentName}
                      </h3>
                    </div>

                    {/* ✅ FIXED MOBILE OVERLAY STYLE: Clean flex wrapping layout prevents any cutoff on small screens */}
                    <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-xl select-none shrink-0 shadow-sm max-w-full">
                      <Award className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="text-[9px] font-mono font-black text-emerald-400 uppercase tracking-wider block whitespace-nowrap">Doorstep Gurukul Verified</span>
                    </div>
                  </div>
                  {/* TWO COLUMN GRID DISCOVERY METRIC MATRIX LAYOUT */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans">
                    
                    {/* LEFT COLUMN PANEL: RESIDENTIAL METADATA PARAMETERS SECTION */}
                    <div className="space-y-2.5 text-left border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-5">
                      <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-300">
                        <div className="p-2.5 bg-slate-950 border border-slate-800/60 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none">Class Level</span>{displayedGrade}</div>
                        <div className="p-2.5 bg-slate-950 border border-slate-800/60 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none">Target Board</span>{item.boardName || "Not Declared"}</div>
                        <div className="p-2.5 bg-slate-950 border border-slate-800/60 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none">Regional Area</span>{item.area || "City 1"}</div>
                        <div className="p-2.5 bg-slate-950 border border-slate-800/60 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none">Preferred Gender</span>{item.preferredGender === "ANY" ? "Any Teacher" : `${item.preferredGender} Only`}</div>
                      </div>

                      <div className="p-3 bg-slate-950 border border-slate-800/60 rounded-xl space-y-1">
                        <span className="text-[8px] font-mono text-slate-500 uppercase font-bold block leading-none">Current School Registry Name</span>
                        <p className="text-xs font-bold text-slate-200 truncate">{item.schoolName || "Private Education Mode"}</p>
                      </div>

                      <div className="p-3 bg-slate-950 border border-slate-800/60 rounded-xl space-y-1">
                        <span className="text-[8px] font-mono text-slate-500 uppercase font-bold block leading-none">Physical Home Address Coordinates</span>
                        <p className="text-xs font-semibold text-slate-300 tracking-tight leading-tight line-clamp-1">{item.address}</p>
                        <p className="text-[10px] font-medium text-slate-400 pt-0.5"><MapPin className="w-3 h-3 inline text-amber-500 mr-0.5 mb-0.5" /> Landmark: {item.landmark || "Not specified"}</p>
                      </div>
                    </div>
                    {/* RIGHT COLUMN PANEL: SUBJECT TASKS AND CHECKOUT TRIGGER SCHEDULING SECTION */}
                    <div className="flex flex-col justify-between space-y-4">
                      
                      <div className="space-y-3 text-left">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest block">Academic Subjects Pipeline</span>
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {item.subjectsRequired.map((subject, idx) => (
                              <span key={idx} className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-[10px] font-black text-slate-200 rounded-lg uppercase tracking-wide">✔ {subject}</span>
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 font-mono text-[9px] uppercase select-none">
                          <div className="bg-slate-950 p-2 border border-slate-800/60 rounded-xl"><span className="text-slate-500 block leading-none">Tuition Strategy</span><span className="text-slate-200 font-black block pt-1">{item.isOffline ? "🏡 OFFLINE HOME" : "💻 LIVE ONLINE"}</span></div>
                          <div className="bg-slate-950 p-2 border border-slate-800/60 rounded-xl"><span className="text-slate-500 block leading-none">Session Formats</span><span className="text-slate-200 font-black block pt-1">3 Days Free Demo</span></div>
                        </div>

                        {item.extraRequirement && (
                          <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl space-y-1">
                            <span className="text-[8px] font-mono text-amber-400 block uppercase font-bold leading-none">Extra Requirements / Timing Schedules</span>
                            <p className="text-[11px] font-medium text-slate-300 leading-normal line-clamp-2">{item.extraRequirement}</p>
                          </div>
                        )}
                      </div>

                      {/* ✅ FIXED: realigned cost parameters context from per-hour to total monthly fees (/ mo) */}
                      <div className="flex items-center justify-between border-t border-slate-800/60 pt-3.5 mt-auto">
                        <div className="inline-flex items-center gap-1 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl shadow-inner select-none">
                          <span className="text-base sm:text-lg font-black text-white flex items-center leading-none tracking-tight">
                            <IndianRupee className="w-4 h-4 text-orange-400 stroke-[3px]" />
                            {item.budgetPerHour || 0}
                            <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-tight pl-0.5">/ mo</span>
                          </span>
                        </div>

                        {/* CHECKOUT TRIGGER REDIRECTION CONTROLLER BUTTON */}
                        <button
                          type="button"
                          onClick={() => {
                            router.push(`/dashboard/tutor/payment?email=${encodeURIComponent(session?.user?.email || "")}&studentId=${item.studentId}&parentName=${encodeURIComponent(item.parentName)}&area=${encodeURIComponent(item.area)}&fees=${item.budgetPerHour}`); 
                          }}
                          className="h-11 px-4 sm:px-5 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 font-sans"
                        >
                          <span>Book It &amp; Give Demo</span>
                        </button>
                      </div>

                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}
      </main>
      {/* ========================================================
          ⚡ PLATFORM OVERLAY POPUP MODAL ARCHITECTURES
          ======================================================== */}

      {/* 🟢 POPUP B: RE-ENGINEERED DUAL INTERACT PHONE/WHATSAPP DIALOG SHEETS */}
      {showContactDesk && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm select-none text-left animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans animate-in zoom-in-95 duration-200">
            <button type="button" onClick={() => setShowContactDesk(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition cursor-pointer"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5 shadow-sm" /></button>
            <div className="space-y-1 text-center border-b border-slate-800 pb-2.5">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Let&apos;s Talk ⚡</h3>
              <p className="text-xs font-bold text-slate-500 max-w-[240px] mx-auto leading-normal">Connect directly with our centralized administration support desk channels.</p>
            </div>
            
            {/* Responsive dual buttons containing clean vector icons anchors */}
            <div className="grid grid-cols-1 gap-2.5 pt-1">
              <a 
                href={`tel:+${adminPhoneNo}`} 
                className="h-11 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition no-underline shadow-sm active:scale-95"
              >
                <Phone className="w-4 h-4 text-amber-500 stroke-[2.5]" /> 
                <span>Call Administration</span>
              </a>

              <a 
                href={adminWhatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="h-11 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition no-underline shadow-sm active:scale-95"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/10" /> 
                <span>WhatsApp Message</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PERSISTENT BRAND LEGAL FOOTER */}
      <footer className="w-full max-w-4xl mx-auto border-t border-slate-900 pt-5 pb-4 mt-auto flex flex-col sm:flex-row items-center justify-between text-slate-600 font-mono text-[9px] font-bold uppercase tracking-wider select-none gap-3 sm:gap-0 px-1">
        <p>&copy; {new Date().getFullYear()} Doorstep Gurukul Inc. All rights reserved. Secure Marketplace Network.</p>
        <div className="flex items-center gap-4"><a href="/policies/privacy" className="hover:text-amber-400 no-underline transition-colors">Privacy Directive</a><span className="text-slate-800">|</span><a href="/policies/terms" className="hover:text-amber-400 no-underline transition-colors">Terms of Protocol</a></div>
      </footer>

    </div>
  );
}

export default function StudentTuitionsMarketplaceDiscoveryExploreFeedDashboardMainTerminalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#070b13] text-white flex items-center justify-center animate-pulse font-mono uppercase text-xs tracking-widest"><p>Assembling Tuition Feeds...</p></div>}>
      <StudentTuitionDiscoveryFeedContent />
    </Suspense>
  );
}
