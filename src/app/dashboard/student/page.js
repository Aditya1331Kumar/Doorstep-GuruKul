"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import {
  User, LogOut, PhoneCall, IndianRupee, Radio, ShieldCheck, Sparkles, Grid, X, CheckCircle,
  PlusCircle, BookOpen, Layers, ClipboardList, HelpCircle, GraduationCap, MapPin, Search, Filter,
  Landmark, Info, Smartphone, Eye, Award, MessageSquare, Phone, Edit3, Save, CheckCircle2, ChevronRight, AlertTriangle
} from 'lucide-react';

export default function DoorStepGurukulStudentDashboardMasterHub() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center font-mono uppercase text-xs tracking-widest gap-2">
        <div className="w-10 h-10 rounded-xl border-2 border-amber-500 border-t-transparent animate-spin" />
        <p>Syncing DoorStep GuruKuL Profile Network...</p>
      </div>
    }>
      <StudentDashboardMainContent />
    </Suspense>
  );
}

function StudentDashboardMainContent() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ========================================================
  // ⚙️ PLATFORM INTERFACE STATE PARAMETERS NODES
  // ========================================================
  const [studentProfile, setStudentProfile] = useState({});
  const [tuitionDetails, setTuitionDetails] = useState({});

  // ✅ FIX 2: Defaults loading to false so content blocks render with 0 loading delay latency
  const [isLoading, setIsLoading] = useState(false);

  // Overlay triggers states tracking flags
  const [showContactDesk, setShowContactDesk] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTutorModal, setShowTutorModal] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Target communication contacts configurations
  const adminPhoneNo = "919369626289";
  const adminMsg = encodeURIComponent("Hello DoorStep GuruKuL Support, I want to inquire about my child's assignment progress logs.");
  const adminWhatsappUrl = `https://wa.me{adminPhoneNo}?text=${adminMsg}`;

  // ========================================================
  // 📝 PRE-FILLED INTERACTIVE WORKSPACE SUB-FORM MODELS
  // ========================================================
  const [editParentName, setEditParentName] = useState("");
  const [editCallingNumber, setEditCallingNumber] = useState("");
  const [editWhatsappNumber, setEditWhatsappNumber] = useState("");
  const [editGrade, setEditGrade] = useState("");
  const [editBoardName, setEditBoardName] = useState("");
  const [editSchoolName, setEditSchoolName] = useState("");
  const [editSubjectsRequired, setEditSubjectsRequired] = useState("");
  const [editBudgetPerHour, setEditBudgetPerHour] = useState("");
  const [editAddress, setEditAddress] = useState("");
  const [editLandmark, setEditLandmark] = useState("");
  const [editArea, setEditArea] = useState("");
  const [editExtraRequirement, setEditExtraRequirement] = useState("");
  const [editIsOffline, setEditIsOffline] = useState("true");

  // Localized configuration tracking index maps arrays
   const regionalHubAreas = [
    "Gomti Nagar or Extension", "Jankipuram or Extension", "Kalyanpur", "Vikas Nagar", "Aminabad", "Near IIM Road", "Kaiserbagh", "Ashiyana", "TranspotNagar", "Amausi",
    "Aliganj", "TedhiPuliya", "Indranagar", "HazratGanj", "Khurram Nagar", "Telibagh", "CharBagh", "RajajiPuram", "Sushant Golf City", "Vrindavan Yojna",
    "Chinhat", "Kamta", "MahaNagar", "Kapurthala", "Nirala Nagar", "Chowk", "Aishbagh", "LDA Colony", "Patrakarpuram", "Thakurganj",
    "Eldeco Green", "HussainGanj", "Sarojini Nagar", "Kursi Road", "Shaheed Path", "Alambagh", "Kanpur Road", "BKT", "Vibhuti Khand ", "Vinay Khand",
    "Not found the city I live"
  ];

  // ✅ INTERNAL LOOKUP WORKER: Reads the active educator's trial class count properties
  const demoDayCount = tuitionDetails?.demoDayCount || 0;
  const continuationStatus = tuitionDetails?.continuationStatus || "PENDING";
  // ✅ REAL DATA STORAGE HOOK FOR LIVE MONGODB CORES
  const [liveTutorDbProfile, setLiveTutorDbProfile] = useState(null);

  const syncStudentDashboardMatrix = async () => {
    try {
      const response = await fetch("/api/student/sync");
      if (response.status === 404 || response.status === 401) {
        return signOut({ callbackUrl: "/login" });
      }

      const payload = await response.json();
      if (payload && payload.success) {
        const baseUserDoc = payload.userDoc || {};
        const sProfile = baseUserDoc.studentProfile || {};
        const matchingAssignmentRow = payload.matchingAssignmentRow || {};

        // ✅ MAP THE REAL INCOMING MONGODB TUTOR CORE TO LOCAL STATE HOOKS
        setLiveTutorDbProfile(payload.liveTutorProfile || null);

        const mergedDetails = {
          ...sProfile.tuitionDetails,
          demoDayCount: matchingAssignmentRow.demoDayCount || 0,
          continuationStatus: matchingAssignmentRow.continuationStatus || "PENDING"
        };

        setStudentProfile(sProfile);
        setTuitionDetails(mergedDetails);

        // Pre-hydrate text form edit states
        setEditParentName(sProfile.parentName || "");
        setEditCallingNumber(sProfile.callingNumber || "");
        setEditWhatsappNumber(sProfile.whatsappNumber || "");
        setEditGrade(String(sProfile.grade || "10"));
        setEditBoardName(sProfile.boardName || "CBSE");
        setEditSchoolName(sProfile.schoolName || "");
        setEditSubjectsRequired(Array.isArray(sProfile.subjectsRequired) ? sProfile.subjectsRequired.join(", ") : "");
        setEditBudgetPerHour(String(sProfile.budgetPerHour || "0"));
        setEditAddress(sProfile.address || "");
        setEditLandmark(sProfile.landmark || "");
        setEditArea(sProfile.area || "City 1");
        setEditExtraRequirement(sProfile.extraRequirement || "");
        setEditIsOffline(sProfile.isOffline === false ? "false" : "true");
      }
    } catch (err) {
      console.error(err);
    }
  };


  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") syncStudentDashboardMatrix();
  }, [status]);
  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col p-3 sm:p-6 antialiased relative overflow-x-hidden font-sans pb-12">

      {/* Background Ambience Layers */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none select-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none select-none" />

      {/* ========================================================
          🌐 1. FULLY FLUID RESPONSIVE NAVIGATION BAR HEADER
          ======================================================== */}
      <header className="w-full max-w-4xl mx-auto bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between shadow-xl mb-6 sticky top-2 z-40 gap-3 sm:gap-0 select-none">
        <div className="flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-between sm:justify-start" onClick={() => router.push("/")}>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center font-black text-slate-950 text-xs shadow">DG</div>
            <span className="text-base font-black tracking-tight text-white uppercase font-sans">DoorStep<span className="text-amber-500">GuruKuL</span></span>
          </div>
          <span className="sm:hidden text-[8px] font-mono font-black uppercase tracking-widest bg-slate-950 px-2 py-0.5 border border-slate-800 rounded text-amber-500">HQ Canvas</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 font-sans">
          <button type="button" onClick={() => setShowContactDesk(true)} className="w-1/2 sm:w-auto h-9 px-3.5 bg-slate-850 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-slate-300 hover:text-white transition text-[11px] font-black uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-amber-500" /> <span>Contact Desk</span></button>
          <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="w-1/2 sm:w-auto h-9 px-3.5 bg-slate-850 hover:bg-slate-800 border border-slate-700/60 text-slate-400 hover:text-rose-400 rounded-xl transition text-[11px] font-black uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5"><LogOut className="w-3.5 h-3.5 text-rose-500" /> <span>Sign Out</span></button>
        </div>
      </header>

      {/* ========================================================
          📦 BOX 0: GREETING CONSOLE BANNER WITH AUTONOMOUS FALLBACKS
          ======================================================== */}
      <section className="w-full max-w-4xl mx-auto mb-5 select-none text-left animate-in fade-in duration-200">
        <div className="bg-slate-900 border-2 border-slate-800 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl relative overflow-hidden">
          <div className="space-y-1">
            <h1 className="text-xl font-black text-white uppercase tracking-tight leading-none">Student Portal Dashboard 🎒</h1>
            <p className="text-xs font-medium text-slate-400 max-w-xl leading-normal pt-0.5">Welcome back, Parent Partner <span className="text-emerald-400 font-black uppercase underline">{studentProfile.parentName || session?.user?.name}</span>! Track trial demo metrics and monitor active deployments cleanly.</p>
          </div>

          <div className="flex flex-col items-stretch md:items-end gap-1.5 w-full md:w-auto shrink-0 font-sans">
            <button
              type="button"
              disabled={!tuitionDetails.assignedTutorCallingNumber || tuitionDetails.assignedTutorCallingNumber === ""}
              onClick={() => setShowTutorModal(true)}
              className="h-11 px-5 bg-gradient-to-r from-amber-500 to-orange-400 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow transition-all active:scale-95 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer w-full md:w-auto"
            >
              <User className="w-4 h-4" /> See Assigned Tutor Profile
            </button>
            {(!tuitionDetails.assignedTutorCallingNumber || tuitionDetails.assignedTutorCallingNumber === "") && (
              <span className="text-[9px] font-mono font-black text-rose-400 uppercase tracking-wider text-center md:text-right block w-full leading-none">⚠️ Awaiting admin mentor deployment matching tokens.</span>
            )}
          </div>
        </div>
      </section>
      {/* ========================================================
          📋 ✅ FIX 6 & 7: HIGH-DENSITY, EXTREMELY PREMIUM VISUAL LEDGER WORKSPACE BLOCK
          ======================================================== */}
      <main className="w-full max-w-4xl mx-auto space-y-6 flex-grow font-sans">
        <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] font-black uppercase tracking-widest border-b border-slate-800 pb-2 text-left"><Layers className="w-4 h-4 text-emerald-400" /> Active Assignment Ledger Streams</div>

        {/* ✅ FIX 2: ZERO LOADING TIMEOUT DELAY LATENCY DELIVERED VIA PRE-FETCH SNAPSHOT RENDERING BLOCKS */}
        {(!tuitionDetails.assignedTutorCallingNumber || tuitionDetails.assignedTutorCallingNumber === "") ? (
          <div className="bg-[#090e18] border-2 border-slate-700 rounded-[28px] p-5 sm:p-6 shadow-2xl text-left select-none space-y-3 animate-in fade-in duration-100">
            <div className="flex items-center gap-2 text-amber-400 font-black uppercase tracking-wider text-xs bg-amber-500/5 border border-amber-500/20 px-3 py-1.5 rounded-xl w-fit">
              <Info className="w-4 h-4 shrink-0 animate-pulse" /> <span>Awaiting Vetted Educator Allocation</span>
            </div>
            <p className="text-xs font-semibold text-slate-400 leading-relaxed max-w-2xl">
              Your requested profile parameters match tracks are completely active in our system backend. Our matching engine will assign a premium local teacher to your home coordinates shortly. If you have any urgent queries or schedule changes, kindly use our administration support desk links below.
            </p>
          </div>
        ) : (
          <div className="bg-[#090e18] border-2 border-slate-700 rounded-[28px] p-4 sm:p-6 flex flex-col md:flex-row gap-6 shadow-2xl relative overflow-hidden text-left animate-in duration-200">

            {/* LEFT COMPONENT COLUMN: DEEP METADATA PROPERTY VISIBILITY */}
            <div className="w-full md:w-[50%] space-y-3.5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800/80 pb-4 md:pb-0 md:pr-6 text-left">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="text-sm font-mono font-black text-white uppercase tracking-wider leading-none">Vetted Deployment Matrix</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-medium text-slate-300 font-sans">
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Class Level</span>Class {studentProfile.grade || "10th"} Grade</div>
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Regional Sector Hub</span>{studentProfile.area || "City 1"}</div>
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Instruction Mode</span>{studentProfile.isOffline ? "🏡 Offline Home class" : "💻 Live Online Session"}</div>
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl truncate font-bold text-amber-400"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Assigned Instructor</span>{tuitionDetails.assignedTeacherName || "Vetted Tutor"}</div>
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Dialing Contact</span>+91 {tuitionDetails.assignedTutorCallingNumber}</div>
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl truncate font-black text-emerald-400"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Monthly Settled Fees</span>₹{(tuitionDetails.feesAmount || studentProfile.budgetPerHour || 0).toLocaleString('en-IN')}/mo</div>
                </div>
              </div>

              <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl font-sans"><span className="text-[8px] font-mono text-slate-500 uppercase block font-black leading-none mb-1">Residential Coordinates Map Landmark</span><p className="text-xs font-semibold text-slate-200 line-clamp-1">{studentProfile.address} (Landmark: {studentProfile.landmark || "N/A"})</p></div>
            </div>

            {/* RIGHT COMPONENT COLUMN: LIVE TRIAL PROGRESS MONITOR & REMOVED CRASH SUBTITLES */}
            <div className="w-full md:w-[50%] flex flex-col justify-between space-y-4 font-sans text-left">

              {/* ✅ FIX 3 & 4: REFACTORED WORKSPACE CHIPS COMPLIANT SOLELY WITH ACTUAL DEMODAYCOUNT */}
              <div className="space-y-2 select-none">
                <span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest block">3-Day Trial Attendance Progress Tracker:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((day) => {
                    const isCompletedTick = demoDayCount >= day;
                    return (
                      <div
                        key={day}
                        className={`h-11 rounded-xl border-2 font-mono text-[10px] font-black uppercase tracking-wider flex flex-col items-center justify-center p-1 text-center leading-none ${isCompletedTick
                            ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                            : "bg-slate-950 border-slate-850 text-slate-600 opacity-40"
                          }`}
                      >
                        <span className="block font-black">Day {day}</span>
                        {/* ✅ FIX 4: ADDED THE INLINE SUB-LABEL EXPLAINING CLEAR MARKS STATUS CODES */}
                        <span className="text-[6.5px] font-sans block pt-0.5 font-bold uppercase tracking-tighter">
                          {isCompletedTick ? "Finished ✔" : "Pending ⌛"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* ✅ FIX 4 SUB-LABEL PROGRESS EXPLAINER CHIPS CHANNELS */}
                <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl select-none font-sans text-[10px] font-bold text-slate-400 flex items-center gap-1.5 mt-1.5 leading-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse shrink-0" />
                  <span>Current Progress Mark: </span>
                  <span className="text-white font-black underline">
                    {demoDayCount === 0 && "Zero Classes Attended Yet"}
                    {demoDayCount === 1 && "1st Day Demo Class Completed"}
                    {demoDayCount === 2 && "Two Days Demo Classes Completed"}
                    {demoDayCount === 3 && "All 3 Trials Sessions Vetted Complete"}
                  </span>
                </div>
              </div>

              {/* ✅ FIX 4 CONTINUATION CHIPS MARKS REMOVED STRANGE SUB-TEXT CONSTRAINTS LOGS */}
              <div className="mt-auto space-y-1.5 font-sans select-none text-left">
                <span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest block">Deployment Status Details Matrix:</span>

                {continuationStatus === "CONTINUE" ? (
                  <div className="p-3 rounded-xl border-2 bg-emerald-500/10 border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-wider space-y-0.5">
                    <p className="block">✔ Confirmed: Continued for the Month</p>
                    <p className="text-[9.5px] font-mono font-bold text-slate-400 tracking-tight normal-case pt-0.5">Deployment Start Date: <span className="text-white underline">{tuitionDetails.startDate || "N/A"}</span></p>
                  </div>
                ) : (
                  <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-xs font-bold text-slate-500 uppercase tracking-wider text-center">
                    {demoDayCount === 3 ? "⌛ Awaiting educator commitment response marks..." : "⚡ Trial demo sequence running actively..."}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}
        {/* ========================================================
            📝 PROFILE MODIFIER REDIRECT TRIGGER SECTION BLOCK PANEL
            ======================================================== */}
        <section className="bg-slate-900 border border-slate-800 p-5 rounded-[24px] shadow-xl text-left select-none space-y-4 animate-in fade-in">
          <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
            <div className="space-y-0.5">
              <span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest block">Information Management Desk</span>
              <h3 className="text-base font-black text-white uppercase tracking-tight">Want To Change Your Details?</h3>
            </div>

            {/* Clicking this sets errors to blank and presents the modal pre-filled instantly */}
            <button
              type="button"
              onClick={() => { setErrorMessage(""); setShowEditModal(true); }}
              className="w-full sm:w-auto h-10 px-4 bg-slate-950 border border-slate-800 text-amber-400 hover:text-white hover:border-slate-700 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition flex items-center justify-center gap-1.5 shadow"
            >
              <Edit3 className="w-3.5 h-3.5" /> Modify Profile Data
            </button>
          </div>
          <p className="text-xs font-semibold text-slate-400 leading-relaxed">Ensure your contact numbers and target school names remain perfectly updated so our background matching algorithm routes local teachers to your coordinates seamlessly.</p>
        </section>

        {/* ADMINISTRATIVE DOUBLE ACTION HELP DESK CHANNELS LINK ROW */}
        <section className="p-5 sm:p-6 bg-slate-900/60 border border-slate-800 rounded-3xl shadow-xl space-y-4 text-left select-none">
          <div className="space-y-0.5">
            <p className="text-xs font-mono font-black text-slate-500 uppercase tracking-widest">Contact Administration Desk</p>
            <p className="text-xs font-medium text-slate-400 leading-relaxed">Have questions about your matched instructor allocations, performance metrics trackers, or billing invoice cycles? Tap support direct lines below.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans">
            <a href={`tel:+${adminPhoneNo}`} className="h-11 px-4 bg-slate-950 border border-slate-800 text-slate-200 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition no-underline shadow-sm">
              <Phone className="w-3.5 h-3.5 text-amber-500 stroke-[2.5]" /> <span>Call Administration</span>
            </a>
            <a href={adminWhatsappUrl} target="_blank" rel="noopener noreferrer" className="h-11 px-4 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition no-underline shadow-sm">
              <MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/10" /> <span>WhatsApp Support</span>
            </a>
          </div>
        </section>

        {/* BATCH ANNOUNCEMENT COMING SOON BOX */}
        <section className="bg-slate-900 border border-slate-800 p-5 rounded-[24px] shadow-xl text-center select-none space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.04),transparent)] pointer-events-none" />
          <span className="text-[8px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded-md border bg-amber-500/10 border-amber-500/20 text-amber-400">New Batch Launch Tracks</span>
          <h2 className="text-base font-black text-white uppercase tracking-wide">Offline Hybrid Learning Centres: <span className="text-amber-400 animate-pulse font-extrabold">COMING SOON</span></h2>
          <p className="text-xs font-semibold text-slate-500 max-w-sm mx-auto leading-normal">Smart classroom systems, interactive presentation tools, and regular assessment reports coming soon across localized sectors.</p>
        </section>

      </main>
      {/* ========================================================
          ⚡ SLATE-DARK FULLY FLUID RESPONSIVE PRE-FILLED INTERACTIVE MODAL CANVAS
          ======================================================== */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-3xl shadow-2xl relative space-y-4 overflow-y-auto max-h-[92vh] font-sans animate-in zoom-in-95 duration-200">

            <div className="flex items-center justify-between border-b border-slate-800 pb-3 gap-2">
              <h3 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5"><Edit3 className="w-4 h-4 text-emerald-400" /> Profile Settings</h3>
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 hover:text-white border border-slate-700 bg-slate-850 px-2.5 h-8 rounded-xl cursor-pointer transition shadow"
              >
                Go to Dashboard
              </button>
            </div>

            {/* ✅ FIX 5: FORM LOADS FULLY PRE-FILLED WITH CURRENT BACKEND ATTRIBUTES AUTOMATICALLY */}
            <div className="space-y-3 font-sans text-xs max-h-[55vh] overflow-y-auto pr-1">
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Parent Full Name</label><input type="text" value={editParentName} onChange={(e) => setEditParentName(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Calling Number</label><input type="text" value={editCallingNumber} onChange={(e) => setEditCallingNumber(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">WhatsApp Number</label><input type="text" value={editWhatsappNumber} onChange={(e) => setEditWhatsappNumber(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Grade Level</label><input type="number" value={editGrade} onChange={(e) => setEditGrade(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Board Name</label><input type="text" value={editBoardName} onChange={(e) => setEditBoardName(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              </div>

              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Current Enrolled School</label><input type="text" value={editSchoolName} onChange={(e) => setEditSchoolName(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Core Required Subjects</label><input type="text" value={editSubjectsRequired} onChange={(e) => setEditSubjectsRequired(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Monthly Budget Pass (₹)</label><input type="number" value={editBudgetPerHour} onChange={(e) => setEditBudgetPerHour(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Select Active Area Hub</label><select value={editArea} onChange={(e) => setEditArea(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer">{regionalHubAreas.map((z, k) => (<option key={k} value={z}>{z}</option>))}</select></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Complete Address</label><input type="text" value={editAddress} onChange={(e) => setEditAddress(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
                <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Landmark Point</label><input type="text" value={editLandmark} onChange={(e) => setEditLandmark(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              </div>

              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Strategy Mode Allocation</label><select value={editIsOffline} onChange={(e) => setEditIsOffline(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-emerald-400 font-bold focus:outline-none cursor-pointer"><option value="true">🏡 PHYSICAL OFFLINE HOME CLASS</option><option value="false">💻 LIVE DIGITAL ONLINE CLASS</option></select></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Extra Requirements Summary Note</label><input type="text" value={editExtraRequirement} onChange={(e) => setEditExtraRequirement(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
            </div>

            {/* ACTION UPDATE ENGINE CONTROLLER FOR SAVING PROFILE */}
            <button
              type="button"
              disabled={isSubmitting || !editParentName.trim() || !editCallingNumber.trim()}
              onClick={async () => {
                try {
                  setIsSubmitting(true);
                  setErrorMessage("");
                  const mutator = await fetch("/api/student/profile/update", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ parentName: editParentName, callingNumber: editCallingNumber, whatsappNumber: editWhatsappNumber, grade: Number(editGrade), boardName: editBoardName, schoolName: editSchoolName, subjectsRequired: editSubjectsRequired, budgetPerHour: Number(editBudgetPerHour), address: editAddress, landmark: editLandmark, area: editArea, extraRequirement: editExtraRequirement, isOffline: editIsOffline === "true" })
                  });
                  if (mutator.ok) {
                    setShowEditModal(false);
                    setShowSuccessToast(true);
                    await syncStudentDashboardMatrix();
                  } else {
                    const errPayload = await mutator.json();
                    if (errPayload.forceLogout) return signOut({ callbackUrl: "/login" });
                    setErrorMessage(errPayload.error || "Failed to commit parameters data changes.");
                  }
                } catch (e) { setErrorMessage("Network error."); } finally { setIsSubmitting(false); }
              }}
              className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition shadow active:scale-98 cursor-pointer flex items-center justify-center gap-1"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? "Uploading variables matrices..." : "Upload Profile Changes & Save"}</span>
            </button>
            {errorMessage && <p className="text-[10px] text-rose-400 text-center font-mono font-bold bg-rose-500/10 p-2 rounded-xl border border-rose-500/20">{errorMessage}</p>}
          </div>
        </div>
      )}

      {/* POPUP C: DYNAMIC ASSIGNED TUTOR INFORMATION DISPLAY DETAILS MATRIX */}
      
            {/* ============================================================================
          ⚡ POPUP C: DETAILED EDUCATOR PROFILE SPECIFICATIONS (PURE MONGODB BINDING)
          ============================================================================ */}
      {showTutorModal && tuitionDetails.assignedTeacherName && liveTutorDbProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-[500px] bg-[#0b1320] border-2 border-slate-800 p-6 rounded-[28px] shadow-2xl relative space-y-4 overflow-y-auto max-h-[92vh] font-sans animate-in zoom-in-95 duration-150">
            
            {/* Top Branding Title Row Header */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="text-xs font-mono font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
                🪪 Detailed Educator Profile Specifications
              </h3>
              <button 
                type="button" 
                onClick={() => setShowTutorModal(false)} 
                className="text-slate-400 hover:text-white border border-slate-700 bg-slate-800 rounded-xl p-1 transition shadow cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Core Registry Parameters Attribute Lists Mapping Grid - Bound 100% to MongoDB */}
            <div className="space-y-2 text-xs font-medium text-slate-400 font-sans pt-1">
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Full Registry Name:</span> <span className="text-white font-black text-sm uppercase tracking-tight ml-1">{liveTutorDbProfile.fullName || tuitionDetails.assignedTeacherName}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Is Verified Badged:</span> <span className="text-purple-400 font-black tracking-wide ml-1">{liveTutorDbProfile.isVerified ? "YES VERIFIED" : "PENDING AUDIT"}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Gender Identity:</span> <span className="text-slate-200 uppercase font-semibold ml-1">{liveTutorDbProfile.gender || "MALE"}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Highest Qualification:</span> <span className="text-amber-400 font-black tracking-wide ml-1">{liveTutorDbProfile.highestQualification || "N/A"}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">School Teaching Name:</span> <span className="text-slate-200 font-semibold ml-1">{liveTutorDbProfile.schoolTeachingName || "Private Practice"}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Class Range Scope:</span> <span className="text-slate-200 font-semibold ml-1">Class {liveTutorDbProfile.classRangeFrom || 0} to Class {liveTutorDbProfile.classRangeTo || 0}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Subjects Competency:</span> <span className="text-slate-200 font-semibold ml-1">{Array.isArray(liveTutorDbProfile.subjects) ? liveTutorDbProfile.subjects.join(", ") : "General Matrix"}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Preferred Hub Sectors:</span> <span className="text-slate-200 font-semibold ml-1">{liveTutorDbProfile.area || "City 1"}</span></p>
              <p className="text-slate-300"><span className="text-slate-500 font-bold font-sans">Aadhaar Card Reference:</span> <span className="text-slate-200 font-semibold font-mono tracking-wider ml-1">{liveTutorDbProfile.aadhaarNumber || "N/A"}</span></p>
            </div>

            {/* Custom Description Text Bio summary Block Quote Segment */}
            <div className="w-full bg-[#070b13] border border-slate-800 rounded-2xl p-3 text-center text-xs font-semibold text-slate-300 italic select-all leading-normal">
              &ldquo;{liveTutorDbProfile.description || "No bio details configured yet."}&rdquo;
            </div>

            {/* Attached scanned papers loops hook from actual MongoDB cvImageLinks array columns */}
            <div className="space-y-1.5 text-left select-none pt-1">
              <span className="text-[8px] font-mono font-black text-slate-500 uppercase tracking-widest block">Attached CV Scanned Pages Check: {liveTutorDbProfile.cvImageLinks?.length > 0 ? "YES GIVEN" : "NOT GIVEN"}</span>
              <div className="flex flex-wrap gap-2.5">
                {liveTutorDbProfile.cvImageLinks && liveTutorDbProfile.cvImageLinks.map((url, i) => (
                  <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden relative group shadow block">
                    <img src={url} alt="cv layout scan thumb" className="w-full h-full object-cover group-hover:opacity-40" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 font-mono text-[8px] font-black text-white uppercase tracking-wider transition-all">
                      View
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Live Data Aggregation Counters from database schema maps arrays loops */}
            <div className="grid grid-cols-2 gap-2 text-[9px] font-mono font-black uppercase text-left select-none pt-2">
              <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-400">
                No. of Active Tuitions: <span className="text-white font-bold ml-0.5">{liveTutorDbProfile.activeTuitions?.filter(t => t.continuationStatus === 'CONTINUE').length || 0}</span>
              </div>
              <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-slate-400">
                No. of Pending Tuitions: <span className="text-white font-bold ml-0.5">{liveTutorDbProfile.pendingTuitions?.length || 0}</span>
              </div>
              <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-orange-400">
                Commission Unpaid: <span className="text-orange-400 font-bold ml-0.5">{liveTutorDbProfile.activeTuitions?.filter(t => !t.isCommissionPaid).length || 0}</span>
              </div>
              <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-amber-500">
                Demo Period Count: <span className="text-amber-400 font-bold ml-0.5">{liveTutorDbProfile.activeTuitions?.filter(t => t.continuationStatus === 'PENDING').length || 0}</span>
              </div>
            </div>

            {/* Core Action Call / Message Buttons Row Section - Linked cleanly with real phone columns */}
            <div className="grid grid-cols-2 gap-3 pt-2 font-sans select-none text-[11px]">
              <a 
                href={`tel:${liveTutorDbProfile.mobileNumber || tuitionDetails.assignedTutorCallingNumber}`} 
                className="h-11 bg-slate-950 border border-slate-800 text-white font-black uppercase rounded-xl flex items-center justify-center gap-1.5 no-underline shadow active:scale-95 transition-all hover:bg-slate-900"
              >
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>Direct Call Teacher</span>
              </a>
              <a 
                href={`https://wa.me{liveTutorDbProfile.whatsappNumber || liveTutorDbProfile.mobileNumber || tuitionDetails.assignedTutorCallingNumber}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="h-11 bg-[#10b981]/5 hover:bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] font-black uppercase rounded-xl flex items-center justify-center gap-1.5 no-underline shadow active:scale-95 transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#10b981]" />
                <span>WhatsApp Message</span>
              </a>
            </div>

          </div>
        </div>
      )}


      {/* POPUP D: SUCCESS CONFIRMATION MODAL TOAST NOTIFICATION */}
      {showSuccessToast && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm select-none text-center animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-slate-900 border-2 border-slate-800 p-6 rounded-3xl shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner"><CheckCircle2 className="w-6 h-6 text-emerald-400" /></div>
            <div className="space-y-1.5">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Yes, Data Changed Successfully!</h3>
              <p className="text-xs text-slate-400 leading-normal font-medium">Your updated student profile and residential localization variables have been securely uploaded and saved to MongoDB Atlas servers.</p>
            </div>
            <button type="button" onClick={() => setShowSuccessToast(false)} className="w-full h-11 bg-slate-950 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-widest border border-slate-800 rounded-xl shadow cursor-pointer transition-all active:scale-95">Back To Dashboard Layout</button>
          </div>
        </div>
      )}

      {/* POPUP E: ADMINISTRATIVE SUPPORT DIALOG BOX CHANNELS */}
      {showContactDesk && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm select-none text-left animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans animate-in zoom-in-95 duration-200">
            <button type="button" onClick={() => setShowContactDesk(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white transition cursor-pointer"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5 shadow-sm" /></button>
            <div className="space-y-1 text-center border-b border-slate-800 pb-2.5">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Let&apos;s Talk ⚡</h3>
              <p className="text-xs font-bold text-slate-500 max-w-[240px] mx-auto leading-normal">Connect directly with our centralized administration support desk channels.</p>
            </div>
            <div className="grid grid-cols-1 gap-2.5 pt-1">
              <a href={`tel:+${adminPhoneNo}`} className="h-11 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition no-underline shadow-sm active:scale-95"><Phone className="w-4 h-4 text-amber-500 stroke-[2.5]" /> <span>Call Administration</span></a>
              <a href={adminWhatsappUrl} target="_blank" rel="noopener noreferrer" className="h-11 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition no-underline shadow-sm active:scale-95"><MessageSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/10" /> <span>WhatsApp Message</span></a>
            </div>
          </div>
        </div>
      )}

      {/* PERSISTENT LEGAL COMPLIANT FOOTER */}
      <footer className="w-full max-w-4xl mx-auto border-t border-slate-900 pt-5 pb-4 mt-auto flex flex-col sm:flex-row items-center justify-between text-slate-600 font-mono text-[9px] font-bold uppercase tracking-wider select-none gap-3 sm:gap-0 px-1">
        <p>&copy; {new Date().getFullYear()} Doorstep Gurukul Inc. All rights reserved. Secure Cloud Academic Stack.</p>
        <div className="flex items-center gap-4"><a href="/policies/privacy" className="hover:text-amber-400 no-underline transition-colors">Privacy Directive</a><span className="text-slate-800">|</span><a href="/policies/terms" className="hover:text-amber-400 no-underline transition-colors">Terms of Protocol</a></div>
      </footer>

    </div>
  );
}
