"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { CldUploadWidget } from "next-cloudinary";
import { MASTER_ACADEMIC_DICTIONARY } from "@/lib/academicDictionary";

import {
  User, LogOut, PhoneCall, Radio, X, PlusCircle, Layers, ClipboardList, Trash2,
  AlertTriangle, Edit, Phone, MapPin, Calendar, Clock, Save, UploadCloud, FileText
} from 'lucide-react';

export default function DoorStepGurukulTutorManagementDashboardTerminalMainPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center font-mono uppercase text-xs tracking-widest gap-2">
        <div className="w-10 h-10 rounded-xl border-2 border-amber-500 border-t-transparent animate-spin" />
        <p>Assembling DoorStep GuruKuL Tutor Dashboard</p>
      </div>
    }>
      <TutorDashboardConsoleContent />
    </Suspense>
  );
}

function TutorDashboardConsoleContent() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ========================================================
  // ⚙️ SYSTEM RUNTIME DATA AND RECOVERY RECOGNITION STATES
  // ========================================================
  const [tutorProfile, setTutorProfile] = useState({});
  const [activeTuitions, setActiveTuitions] = useState([]);
  const [pendingTuitions, setPendingTuitions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionLoading, setIsActionLoading] = useState(false);

  // ========================================================
  // ⚡ DYNAMIC OVERLAY AND LOOKUP DETAILED SCREEN STATES
  // ========================================================
  const [showContactDesk, setShowContactDesk] = useState(false);
  const [showDropModal, setShowDropModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [targetedPendingItem, setTargetedPendingItem] = useState(null);

  // Clean custom replacement state hooks for popup windows
  const [activeInspectedStudent, setActiveInspectedStudent] = useState(null);
  const [inspectedBillingTuition, setInspectedBillingTuition] = useState(null);
  const [showTakeTestModal, setShowTakeTestModal] = useState(false);
  const [activeTuitionForTest, setActiveTuitionForTest] = useState(null);

  // Unified global custom confirmation sheet controller interceptor state
  const [confirmModal, setConfirmModal] = useState({ show: false, title: "", desc: "", onConfirm: null });

  // ========================================================
  // 📝 REGISTRY ONBOARDING PROFILE FORM INPUT FIELDS
  // ========================================================
  const [formFullName, setFormFullName] = useState("");
  const [formMobileNumber, setFormMobileNumber] = useState("");
  const [formWhatsappNumber, setFormWhatsappNumber] = useState("");
  const [formGender, setFormGender] = useState("MALE");
  const [formExperienceYears, setFormExperienceYears] = useState("0");
  const [formSchoolTeachingName, setFormSchoolTeachingName] = useState("");
  const [formClassRangeFrom, setFormClassRangeFrom] = useState("0");
  const [formClassRangeTo, setFormClassRangeTo] = useState("0");
  const [formHighestQualification, setFormHighestQualification] = useState("");
  const [formSubjects, setFormSubjects] = useState("");
  const [formPreferredAreas, setFormPreferredAreas] = useState("");
  const [formArea, setFormArea] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formAadhaarNumber, setFormAadhaarNumber] = useState("");
  const [formCvImageLinks, setFormCvImageLinks] = useState([]);

  // ========================================================
  // 📋 ON-DEMAND FORM MULTI-SUBJECT WORKSPACE REGISTRY HOOKS
  // ========================================================
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [chapterInputs, setChapterInputs] = useState({});
  const [testFormSubject, setTestFormSubject] = useState("Mathematics");
  const [testFormChapter, setTestFormChapter] = useState("");
  const [testFormDate, setTestFormDate] = useState("");

  // Face-to-Face 6-items tracking arrays capture parameters
  const [scoreInputs, setScoreInputs] = useState({});
  const [totalMarksInputs, setTotalMarksInputs] = useState({});
  const [remarksInputs, setRemarksInputs] = useState({});

  const adminPhoneNo = "919369626289";
  const adminWhatsappUrl = `https://wa.me{adminPhoneNo}?text=Inquiry`;

  // ========================================================
  // 🗃️ LIVE DATABASE STREAM RECOVERY FOR CONSOLE PROFILE
  // ========================================================
  const syncTutorDashboardDataMatrix = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/tutor/sync");
      const payload = await response.json();

      if (payload && payload.success) {
        const baseUserDoc = payload.userDoc || {};
        const tp = baseUserDoc.tutorProfile || {};

        setTutorProfile(tp);
        setActiveTuitions(tp.activeTuitions || []);
        setPendingTuitions(tp.pendingTuitions || []);

        setFormFullName(tp.fullName || baseUserDoc.name || "");
        setFormMobileNumber(tp.mobileNumber || "");
        setFormWhatsappNumber(tp.whatsappNumber || tp.mobileNumber || "");
        setFormGender(tp.gender || "MALE");
        setFormExperienceYears(String(tp.experienceYears || "0"));
        setFormSchoolTeachingName(tp.schoolTeachingName || "");
        setFormClassRangeFrom(String(tp.classRangeFrom || "0"));
        setFormClassRangeTo(String(tp.classRangeTo || "0"));
        setFormHighestQualification(tp.highestQualification || "");
        setFormSubjects(Array.isArray(tp.subjects) ? tp.subjects.join(", ") : "");
        setFormPreferredAreas(Array.isArray(tp.preferredAreas) ? tp.preferredAreas.join(", ") : "");
        setFormArea(tp.area || "City 1");
        setFormDescription(tp.description || "");
        setFormAadhaarNumber(tp.aadhaarNumber || "");
        setFormCvImageLinks(tp.cvImageLinks || []);
      }
    } catch (err) {
      console.error("💥 Dashboard Hydration Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") syncTutorDashboardDataMatrix();
  }, [status]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center gap-4 antialiased">
        <div className="w-12 h-12 rounded-2xl border-4 border-amber-500 border-t-transparent animate-spin" />
        <p className="text-xs font-mono tracking-widest text-slate-400 uppercase">Assembling Dashboard Environment...</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col p-3 sm:p-6 antialiased relative overflow-x-hidden font-sans pb-12">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none select-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none select-none" />

      {/* BRAND COMPLIANT HEAD HEADER STRIP */}
      <header className="w-full max-w-5xl mx-auto bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-3 sm:p-4 flex items-center justify-between shadow-xl mb-5 sticky top-2 z-40 select-none">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
          <div className="text-left font-sans">
            <span className="text-2xl font-black text-white tracking-tight block leading-tight">DoorStep<span className="text-amber-500">GuruKuL</span></span>
            <span className="text-[8px] font-mono font-black text-slate-500 uppercase tracking-widest block pt-0.5">Education Hub</span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={() => setShowContactDesk(true)} className="h-9 px-3 bg-slate-850 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-slate-300 hover:text-white transition text-[11px] font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-amber-500" /> <span>Contact Desk</span></button>
          <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="h-9 px-3 bg-slate-850 hover:bg-slate-700 border border-slate-700/60 text-slate-400 hover:text-rose-400 rounded-xl transition text-[11px] font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"><LogOut className="w-3.5 h-3.5 text-rose-500" /> <span className="hidden sm:inline">Logout</span></button>
        </div>
      </header>

      {/* CHANGING REGISTRY ONBOARD DETAIL TRIGGERS */}
      <section className="w-full max-w-5xl mx-auto mb-6 select-none text-left animate-in fade-in duration-200">
        <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow px-5">
          <div className="space-y-0.5">
            <span className="text-[9px] font-mono font-black text-amber-500 uppercase tracking-widest block">Profile Specifications Tracker</span>
            <h4 className="text-sm font-black text-white uppercase tracking-tight">Want To Change Your Onboarding Profile Details?</h4>
            <p className="text-[11px] text-slate-500 font-medium">Keep your teaching areas, qualifications, and mobile contact details up-to-date so parents lookups match perfectly.</p>
          </div>
          <button type="button" onClick={() => setShowEditProfileModal(true)} className="w-full sm:w-auto h-9 px-4 bg-slate-900 border border-slate-700 hover:border-slate-600 text-amber-400 hover:text-white rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5 shadow"><Edit className="w-3.5 h-3.5" /> <span>Edit Profile Details</span></button>
        </div>
      </section>

      {/* GREETINGS DESK SUB BANNER */}
      <section className="w-full max-w-5xl mx-auto mb-6 select-none text-left">
        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">Tutor Control Panel Hub <span className="text-xs bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 rounded uppercase tracking-wider font-mono">{tutorProfile.isVerified ? "Vetted Badged ✔" : "Awaiting Verification"}</span></h2>
            <p className="text-xs text-slate-400">Welcome, Tutor <span className="text-amber-400 font-black">{tutorProfile.fullName || session?.user?.name}</span>! Track trial demo sessions status codes and search open market tuition requirements cleanly.</p>
          </div>
          <button type="button" onClick={() => router.push("/dashboard/student/explore")} className="w-full md:w-auto h-11 px-5 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shrink-0 shadow hover:brightness-105 transition-all font-sans"><PlusCircle className="w-4 h-4" /> Discover New Tuitions</button>
        </div>
      </section>
      {/* ========================================================
          📋 ACTIVE STUDENT TUITIONS DECK
          ======================================================== */}
      <main className="w-full max-w-5xl mx-auto space-y-5 flex-grow">
        <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] font-black uppercase tracking-widest border-b border-slate-800 pb-2 text-left"><Layers className="w-4 h-4 text-amber-500" /> Active Tuition Assignments ({activeTuitions.length})</div>

        {isLoading ? (
          <div className="h-44 bg-slate-900 border rounded-3xl animate-pulse" />
        ) : activeTuitions.length === 0 ? (
          <div className="bg-slate-900/30 border border-dashed border-slate-800 rounded-3xl p-10 text-center text-slate-500 text-xs font-bold font-sans">No verified active tuition assignments found inside your current ledger.</div>
        ) : (
          <div className="grid grid-cols-1 gap-6 font-sans">
            {activeTuitions.map((tuition, index) => {
              const currentStep = tuition.demoDayCount || 0;
              return (
                <div key={tuition._id || index} className="bg-[#090e18] border-2 border-slate-700 rounded-[24px] p-4 sm:p-5 flex flex-col md:flex-row gap-5 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-slate-600 text-left">

                  {/* CARD LEFT PANEL BOX: COMPLETELY CLEAN - HOLDS INDEX, NAME, INSPECT BUTTON, AND BILLS BUTTON */}
                  <div className="w-full md:w-[45%] p-4 bg-slate-950/50 border border-slate-850 rounded-[20px] flex flex-col justify-between text-left">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 border-b border-slate-900/60 pb-2.5">
                        <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-black text-xs">{String(index + 1).padStart(2, '0')}</span>
                        <h3 className="text-sm font-black text-white uppercase tracking-tight truncate max-w-[160px]">{tuition.parentName || "Premium Parent"}</h3>
                      </div>

                      {/* BUTTON 1: SEE PROFILE DETAILS OVERLAY LAUNCHER */}
                      <button
                        type="button"
                        onClick={() => {
                          setActiveInspectedStudent({
                            name: tuition.parentName,
                            studentProfile: {
                              parentName: tuition.parentName,
                              grade: tuition.grade,
                              boardName: tuition.boardName,
                              schoolName: tuition.schoolName || "Private Mode",
                              subjectsRequired: tuition.subjectsRequired || [],
                              address: tuition.address || "N/A",
                              landmark: tuition.landmark || "N/A",
                              extraRequirement: tuition.extraRequirement || ""
                            }
                          });
                        }}
                        className="w-full h-10 bg-slate-900 border border-slate-800 hover:border-slate-700 text-emerald-400 hover:text-white rounded-xl text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition select-none shadow-sm"
                      >
                        👁️ See Student Profile Details
                      </button>

                      {/* BUTTON 2: SEE PAYMENTS HISTORY LEDGER LAUNCHER */}
                      <button
                        type="button"
                        onClick={() => {
                          setInspectedBillingTuition(tuition);
                        }}
                        className="w-full h-10 bg-slate-900 border border-slate-800 hover:border-slate-700 text-amber-400 hover:text-white rounded-xl text-[11px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition select-none shadow-sm"
                      >
                        💳 See Your Payments History
                      </button>
                    </div>

                    <p className="text-[9px] text-slate-500 font-mono tracking-tight pt-2 border-t border-slate-900/60 mt-3 select-none leading-normal">
                      * Security Lockdown: Client metadata address mapping rows are safely isolated inside popups boards screens.
                    </p>
                  </div>
                  {/* CARD RIGHT SIDE PANEL: ACTIONS CONTROLLERS MATRIX */}
                  <div className="w-full md:w-[55%] flex flex-col justify-between space-y-4 pt-1 md:pt-0">
                    <div className="space-y-2 text-left select-none">
                      <span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest block">3-Day Trial Attendance Progress Tracker Chips:</span>
                      <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3].map((day) => {
                          const isPastOrEqual = currentStep >= day;
                          return (
                            <button
                              key={day}
                              type="button"
                              disabled={isActionLoading || currentStep >= day || currentStep !== day - 1}
                              onClick={async () => {
                                try {
                                  setIsActionLoading(true);
                                  const trigger = await fetch(`/api/tutor/interact?tuitionId=${tuition._id}&action=DEMO_STEP`, { method: "PUT" });
                                  if (trigger.ok) await syncTutorDashboardDataMatrix();
                                } catch (e) { } finally { setIsActionLoading(false); }
                              }}
                              className={`h-10 rounded-xl border text-[10px] font-mono font-black uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${isPastOrEqual
                                  ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                                  : currentStep === day - 1
                                    ? "bg-slate-900 border-amber-500/40 text-amber-400 animate-pulse cursor-pointer hover:border-amber-500"
                                    : "bg-slate-950 border-slate-850 text-slate-600 opacity-30"
                                }`}
                            >
                              {isPastOrEqual ? "✔ Day " + day : "Day " + day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* DYNAMIC WINDOW: DAY 3 MUTATION COMMITMENT FORM SHELLS */}
                    <div className="space-y-2">
                      {currentStep === 3 ? (
                        <div className="space-y-2 text-left">
                          {tuition.continuationStatus === "PENDING" ? (
                            <div className="space-y-3 p-3.5 bg-slate-950 border border-slate-850 rounded-2xl animate-in slide-in-from-top-2">
                              <span className="text-[10px] font-mono font-black text-amber-500 uppercase tracking-widest block"><Radio className="w-3.5 h-3.5 inline text-emerald-400 mr-1" /> Select dynamic subjects agreement *</span>
                              <div className="grid grid-cols-2 gap-1.5">
                                {["Mathematics", "Science", "English", "Hindi", "History", "Geography", "Civics", "Economics"].map((sub) => {
                                  const isChecked = selectedSubjects.includes(sub);
                                  return (
                                    <label key={sub} className={`flex items-center gap-2 p-2 rounded-xl border text-[10px] font-bold uppercase cursor-pointer transition-all ${isChecked ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700"}`}>
                                      <input type="checkbox" checked={isChecked} onChange={() => { if (isChecked) { setSelectedSubjects(prev => prev.filter(x => x !== sub)); } else { if (selectedSubjects.length >= 3) return; setSelectedSubjects(prev => [...prev, sub]); } }} className="hidden" />
                                      <span>{sub}</span>
                                    </label>
                                  );
                                })}
                              </div>

                              <div className="grid grid-cols-2 gap-2 pt-1 font-sans">
                                <button type="button" disabled={selectedSubjects.length === 0} onClick={async () => { try { const commit = await fetch(`/api/tutor/interact?tuitionId=${tuition._id}&action=CONTINUATION`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "CONTINUE", contractSubjects: selectedSubjects }) }); if (commit.ok) { setSelectedSubjects([]); await syncTutorDashboardDataMatrix(); } } catch (e) { } }} className="h-10 bg-emerald-500 disabled:opacity-40 text-slate-950 font-black text-xs uppercase rounded-xl transition flex items-center justify-center shadow">Continue Month</button>
                                <button type="button" onClick={() => { setConfirmModal({ show: true, title: "Drop Tuition Assignment Lead?", desc: "Release records back onto explore discovery grids?", onConfirm: async () => { await fetch(`/api/tutor/interact?tuitionId=${tuition._id}&action=CONTINUATION`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "DROP" }) }); await syncTutorDashboardDataMatrix(); } }); }} className="h-10 bg-rose-600 text-white font-black text-xs uppercase rounded-xl transition flex items-center justify-center shadow">Drop Tuition</button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className={`p-2.5 rounded-xl border text-xs font-black uppercase text-center tracking-wider ${tuition.continuationStatus === "CONTINUE" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-rose-500/10 border-rose-500/20 text-rose-400"}`}>
                                {tuition.continuationStatus === "CONTINUE" ? `✔ Active Contract (Launch: ${tuition.startDate || "N/A"})` : "❌ Dropped Assignment Queue"}
                              </div>
                              {/* ============================================================================
                                  📊 🔥 ON-DEMAND EXAM CONSOLE MANAGEMENT LAYER PER REQ
                                  ============================================================================ */}
                              {tuition.continuationStatus === "CONTINUE" && (
                                <div className="space-y-3 text-left animate-in border-t border-slate-900 pt-3">

                                  {/* WIDGET 1: THE PERMANENT TAKE TEST TRIGGER BOX ASSEMBLY */}
                                  <div className="p-3 bg-slate-950 border border-slate-850 rounded-2xl flex items-center justify-between gap-3">
                                    <div className="space-y-0.5 min-w-0">
                                      <span className="text-[8px] font-mono font-black text-indigo-400 uppercase tracking-wider block">Independent Terminal</span>
                                      <p className="text-[11px] font-black text-white uppercase tracking-tight truncate">Initiate New Paper Verification</p>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActiveTuitionForTest(tuition);
                                        setTestFormSubject(tuition.contractSubjects && tuition.contractSubjects.length > 0 ? tuition.contractSubjects[0] : "Mathematics");
                                        setTestFormChapter("");
                                        setTestFormDate("");
                                        setShowTakeTestModal(true);
                                      }}
                                      className="h-9 px-4 bg-gradient-to-r from-indigo-600 to-purple-500 hover:brightness-105 text-white font-black text-[11px] uppercase tracking-wider rounded-xl transition flex items-center justify-center shrink-0 shadow"
                                    >
                                      Take Test
                                    </button>
                                  </div>

                                  {/* WIDGET 2: EVALUATION ROW SUB-GRIDS - DISPLAYS FOR EACH PENDING ENTRY */}
                                  {tuition.onDemandTests && tuition.onDemandTests.filter(t => t.isEvaluated === false).map((examItem) => {
                                    // 🗓️ Calculate if the test date is strictly in the future compared to today
                                    const todayMidnight = new Date();
                                    todayMidnight.setHours(0,0,0,0);
                                    const testDateMidnight = new Date(examItem.scheduledDate);
                                    testDateMidnight.setHours(0,0,0,0);
                                    
                                    const isBeforeTargetDate = todayMidnight < testDateMidnight;

                                    return (
                                      <div key={examItem._id} className="p-3.5 bg-slate-950 border-2 border-dashed border-slate-850 rounded-2xl space-y-3 animate-in fade-in">
                                        <div className="flex justify-between items-center border-b border-slate-900 pb-1.5 select-none font-mono text-[9px] font-bold text-slate-400">
                                          <span>📝 Pending Sheet Upload Segment</span>
                                          <span className="text-indigo-400">Target Date: {examItem.scheduledDate}</span>
                                        </div>

                                        {/* THE 6-ITEMS CONTROL MATRIX ENGINE */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                                          <div className="p-2 bg-slate-900 border border-slate-850 rounded-xl truncate"><span className="text-[8px] text-slate-500 block uppercase font-bold mb-0.5">1. Subject Taught</span><span className="text-white font-black uppercase text-[10px]">{examItem.subjectName}</span></div>
                                          <div className="p-2 bg-slate-900 border border-slate-850 rounded-xl truncate"><span className="text-[8px] text-slate-500 block uppercase font-bold mb-0.5">2. Chapter Coverage</span><span className="text-amber-400 font-bold uppercase text-[10px]">Chapter {examItem.chapterName}</span></div>

                                          <div>
                                            <label className="text-[8px] text-slate-500 uppercase block font-bold mb-0.5 ml-1">3. Total Marks *</label>
                                            <input type="number" value={totalMarksInputs[examItem._id] || "50"} onChange={(e) => setTotalMarksInputs(prev => ({ ...prev, [examItem._id]: e.target.value }))} className="w-full h-8 px-2 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono font-bold" />
                                          </div>
                                          <div>
                                            <label className="text-[8px] text-slate-500 uppercase block font-bold mb-0.5 ml-1">4. Marks Obtained *</label>
                                            <input type="number" placeholder="Enter Score" value={scoreInputs[examItem._id] || ""} onChange={(e) => setScoreInputs(prev => ({ ...prev, [examItem._id]: e.target.value }))} className="w-full h-8 px-2 bg-slate-900 border border-slate-800 rounded-xl text-white font-mono font-bold focus:outline-none" />
                                          </div>

                                          <div className="sm:col-span-2">
                                            <label className="text-[8px] text-slate-500 uppercase block font-bold mb-0.5 ml-1">5. Remarks Evaluation Line *</label>
                                            <input type="text" placeholder="Type conceptual summary statements here..." value={remarksInputs[examItem._id] || ""} onChange={(e) => setRemarksInputs(prev => ({ ...prev, [examItem._id]: e.target.value }))} className="w-full h-8 px-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-200 text-xs font-bold focus:outline-none" />
                                          </div>
                                        </div>

                                        {/* DUAL ACTION SYSTEM FOOTER BUTTON BLOCK */}
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-sans pt-1">
                                          
                                          {/* ITEM 6: DISPATCH SCORECARD SUBMITTER LINK ROUTE */}
                                          <button
                                            type="button"
                                            disabled={!scoreInputs[examItem._id]}
                                            onClick={() => {
                                              setConfirmModal({
                                                show: true,
                                                title: "Confirm Scorecard Submission? 📊",
                                                desc: `Upload grades for chapter "${examItem.chapterName}" and permanently lock entries? This cannot be undone.`,
                                                onConfirm: async () => {
                                                  try {
                                                    const res = await fetch(`/api/tutor/interact?tuitionId=${tuition._id}&action=UPLOAD_ONDEMAND_SCORECARD`, {
                                                      method: "POST",
                                                      headers: { "Content-Type": "application/json" },
                                                      body: JSON.stringify({
                                                        testId: examItem._id,
                                                        totalMarks: Number(totalMarksInputs[examItem._id] || 50),
                                                        obtainedMarks: Number(scoreInputs[examItem._id] || 0),
                                                        teacherRemarks: remarksInputs[examItem._id] || "Face-to-face evaluation done."
                                                      })
                                                    });
                                                    if (res.ok) await syncTutorDashboardDataMatrix();
                                                  } catch (e) { }
                                                }
                                              });
                                            }}
                                            className="w-full sm:col-span-2 h-9 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow cursor-pointer transition duration-150 active:scale-95 flex items-center justify-center font-sans"
                                          >
                                            Upload Test Result
                                          </button>

                                          {/* 🗑️ NEW SAFE TIME-LOCKED DELETE TEST BUTTON */}
                                          {isBeforeTargetDate ? (
                                                                                       <button
                                              type="button"
                                              onClick={() => {
                                                setConfirmModal({
                                                  show: true,
                                                  title: "Delete Scheduled Test? 🗑️",
                                                  desc: `Are you sure you want to delete the scheduled test for Chapter ${examItem.chapterName}? This will wipe it completely before the target date.`,
                                                  onConfirm: async () => {
                                                    try {
                                                      // Force clean string literals to pass over the wire stream safely
                                                      const stringifiedTuitionId = String(tuition._id);
                                                      const stringifiedTestId = String(examItem._id);

                                                      // 📡 TARGETS THE NEW ISOLATED ENDPOINT DIRECTLY
                                                      const res = await fetch("/api/tutor/delete-test", {
                                                        method: "POST",
                                                        headers: { "Content-Type": "application/json" },
                                                        body: JSON.stringify({ 
                                                          tuitionId: stringifiedTuitionId, 
                                                          testId: stringifiedTestId 
                                                        })
                                                      });
                                                      
                                                      if (res.ok) {
                                                        await syncTutorDashboardDataMatrix();
                                                      } else {
                                                        const errorPayload = await res.json();
                                                        console.error("Server execution rejected:", errorPayload.error);
                                                      }
                                                    } catch (e) { 
                                                      console.error("Network transaction crash:", e); 
                                                    }
                                                  }
                                                });
                                              }}
                                              className="w-full h-9 bg-rose-950/40 hover:bg-rose-900 border border-rose-500/20 text-rose-400 font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition active:scale-95 flex items-center justify-center font-sans"
                                            >
                                              Cancel Test
                                            </button>


                                          ) : (
                                            <div className="w-full h-9 bg-slate-900 border border-slate-850 text-slate-600 font-mono text-[9px] uppercase tracking-wider rounded-xl flex items-center justify-center select-none font-bold">
                                              🔒 Locked
                                            </div>
                                          )}

                                        </div>
                                      </div>
                                    );
                                  })}


                                  {/* ============================================================================
                                      🛑 RE-ENGINEERED PERMANENT FUTURE STATUS DROPOUT INTERCEPT SYSTEM
                                      ============================================================================ */}
                                  {tuition.futureStatus === "DROP" ? (
                                    <div className="w-full p-3 bg-rose-500/10 border border-dashed border-rose-500/20 text-rose-400 rounded-xl select-none font-sans text-xs font-black uppercase text-center tracking-wider flex items-center justify-center gap-1.5 shadow-inner">
                                      {/* ✅ FIXED: Uses an inline styling layer or ensuring standard spin elements toggle safely */}
                                      <span className="w-3.5 h-3.5 border-2 border-rose-400 border-t-transparent rounded-full animate-spin shrink-0" />
                                      <span>Admin will process it soon</span>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setConfirmModal({
                                          show: true,
                                          title: "Initiate Discontinuation Desk Token Request?",
                                          desc: "Are you sure you want to request a drop? This flags futureStatus parameter nodes to 'DROP' live into administrative reviewing grids.",
                                          onConfirm: async () => {
                                            try {
                                              // ✅ FIXED: Pushes an explicit header configuration along with a valid empty stringified object layout to satisfy req.json()
                                              const res = await fetch(`/api/tutor/interact?tuitionId=${tuition._id}&action=TRIGGER_DROPOUT_REQUEST`, {
                                                method: "POST",
                                                headers: { "Content-Type": "application/json" },
                                                body: JSON.stringify({})
                                              });
                                              if (res.ok) {
                                                await syncTutorDashboardDataMatrix();
                                              }
                                            } catch (e) {
                                              console.error("Dropout request submission crash:", e);
                                            }
                                          }
                                        });
                                      }}
                                      className="w-full h-10 bg-slate-950 hover:bg-slate-900 border-2 border-rose-500/20 text-rose-400 hover:text-white font-black text-xs uppercase tracking-widest rounded-xl cursor-pointer transition active:scale-95 shadow flex items-center justify-center gap-1 mt-1"
                                    >
                                      <X className="w-3.5 h-3.5 stroke-[2.5]" />
                                      <span>Request Contract Drop/Discontinuation</span>
                                    </button>
                                  )}


                                </div>
                              )}

                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-center font-mono text-[9px] uppercase tracking-wider text-slate-500 font-bold select-none">⌛ Complete 3 trial sessions to unlock contract continuation logs</div>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}
        {/* ========================================================
            📋 SECTION 3: PENDING APPROVAL QUEUES APPLICATIONS MATRICES
            ======================================================== */}
        <div className="space-y-4 pt-2 font-sans">
          <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] font-black uppercase tracking-widest border-b border-slate-800 pb-2 text-left"><ClipboardList className="w-4 h-4 text-amber-500" /> Booking Applications - Pending Administrative Approvals ({pendingTuitions.length})</div>

          {pendingTuitions.length === 0 ? (
            <div className="bg-slate-900/10 border border-dashed border-slate-800 rounded-3xl p-6 text-center text-slate-600 text-xs font-bold select-none">No application requests currently waiting for administrative token match clearance loops.</div>
          ) : (
            <div className="bg-[#090e18] border border-slate-800 p-4 rounded-[22px] shadow-xl"><div className="grid grid-cols-1 gap-4">
              {pendingTuitions.map((reqItem, key) => (
                <div key={reqItem._id || key} className="bg-slate-950 border border-slate-850 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left relative overflow-hidden animate-in fade-in">
                  <div className="space-y-1.5 min-w-0 w-full sm:w-auto">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping shrink-0" />
                      <h4 className="text-sm font-black text-white uppercase tracking-tight truncate max-w-[200px]">{reqItem.parentName || "Pending Parent Hub"}</h4>
                      <span className="text-[8px] font-mono font-black uppercase tracking-wider bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded">Token Locked</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400">Target allocation region sector: <span className="text-white font-bold">{reqItem.area}</span> hub node.</p>
                  </div>
                  <button type="button" onClick={() => { setTargetedPendingItem(reqItem); setShowDropModal(true); }} className="w-full sm:w-auto h-10 px-4 border border-rose-500/20 hover:border-transparent bg-rose-500/5 hover:bg-rose-600 text-rose-400 hover:text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm cursor-pointer shrink-0 active:scale-95 flex items-center justify-center gap-1"><Trash2 className="w-3.5 h-3.5" /> <span>Drop Assignment Request</span></button>
                </div>
              ))}
            </div></div>
          )}
        </div>

        {/* HELP DESK CONNECT BOARD SUMMARY FOOTER */}
        <div className="p-5 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 select-none mt-4">
          <div className="space-y-0.5 text-left"><span className="text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest block">Connect support panel corridors</span><p className="text-xs font-medium text-slate-400 leading-normal max-w-sm">Inquire regarding monthly trial allocations status codes or claim payout cycles safely via our centralized help desk channels.</p></div>
          <div className="flex gap-2 w-full sm:w-auto font-sans shrink-0"><a href={`tel:+${adminPhoneNo}`} className="w-1/2 sm:w-auto h-10 px-4 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 no-underline shadow-sm">&alpha; Call Admin</a><a href={adminWhatsappUrl} target="_blank" rel="noopener noreferrer" className="w-1/2 sm:w-auto h-10 px-4 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 no-underline shadow-sm">&beta; WhatsApp Desk</a></div>
        </div>
      </main>
      {/* ========================================================
          ⚡ HIGH-FIDELITY PROFILE DETAILS EDIT POPUP OVERLAY CANVAS
          ======================================================== */}
      {showEditProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 overflow-y-auto max-h-[92vh] font-sans animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase block tracking-wider leading-none">DoorStep GuruKuL Profile Editor</span>
                <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5"><User className="w-4 h-4 text-amber-500" /> Update Tutor Profile Details</h3>
              </div>
              <button type="button" onClick={() => setShowEditProfileModal(false)} className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 hover:text-white border border-slate-700 bg-slate-850 px-3 h-8 rounded-xl cursor-pointer transition">⬅ Back</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Tutor Full Name *</label><input type="text" value={formFullName} onChange={(e) => setFormFullName(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Aadhaar Card Reference *</label><input type="text" value={formAadhaarNumber} onChange={(e) => setFormAadhaarNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Calling Number *</label><input type="text" value={formMobileNumber} onChange={(e) => setFormMobileNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">WhatsApp Number</label><input type="text" value={formWhatsappNumber} onChange={(e) => setFormWhatsappNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Experience (Years) *</label><input type="number" value={formExperienceYears} onChange={(e) => setFormExperienceYears(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Highest Qualification *</label><input type="text" value={formHighestQualification} onChange={(e) => setFormHighestQualification(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Current Affiliated School Name</label><input type="text" value={formSchoolTeachingName} onChange={(e) => setFormSchoolTeachingName(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Class Range From *</label><input type="number" value={formClassRangeFrom} onChange={(e) => setFormClassRangeFrom(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Class Range To *</label><input type="number" value={formClassRangeTo} onChange={(e) => setFormClassRangeTo(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Subjects Taught (comma-separated) *</label><input type="text" value={formSubjects} onChange={(e) => setFormSubjects(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Preferred Areas *</label><input type="text" value={formPreferredAreas} onChange={(e) => setFormPreferredAreas(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>

              <div className="sm:col-span-2 space-y-2 font-sans bg-slate-950 p-3 border border-slate-800 rounded-2xl select-none text-left">
                <label className="text-[9px] font-mono font-black uppercase text-slate-400">Vetted Credentials CV Scans Manager (Image Certificates) *</label>
                <CldUploadWidget uploadPreset="bed_and_bite" onSuccess={(res) => { if (res?.info?.secure_url) setFormCvImageLinks(prev => [...prev, res.info.secure_url]); }} options={{ multiple: true, sources: ["local", "camera"] }}>
                  {({ open }) => (
                    <button type="button" onClick={() => open()} className="w-full h-14 border border-dashed border-slate-800 hover:border-slate-700 rounded-xl relative flex items-center justify-center gap-2 bg-slate-900/40 transition cursor-pointer text-slate-400 text-[10px] font-bold uppercase tracking-wider hover:bg-slate-900"><UploadCloud className="w-4 h-4 text-slate-500" /><span>Open Official Cloudinary File Widget</span></button>
                  )}
                </CldUploadWidget>
                {formCvImageLinks.length === 0 ? (<p className="text-[10px] text-slate-600 font-bold italic pt-1 pl-1">No credential certificates stored.</p>) : (
                  <div className="flex flex-wrap gap-1.5 pt-2 select-none">{formCvImageLinks.map((link, idx) => (<div key={idx} className="w-12 h-12 rounded-lg bg-slate-950 border border-slate-800 relative overflow-hidden"><img src={link} alt="thumb" className="w-full h-full object-cover" /><X className="w-3.5 h-3.5 text-white bg-rose-600 rounded-full p-0.5 absolute top-0.5 right-0.5 cursor-pointer hover:bg-rose-500" onClick={() => setFormCvImageLinks(prev => prev.filter((_, i) => i !== idx))} /></div>))}</div>
                )}
              </div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Short Profile Bio Description *</label><textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} rows={3} className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none font-sans resize-none" /></div>
            </div>
            <button type="button" disabled={isActionLoading || !formFullName.trim() || !formMobileNumber.trim()} onClick={async () => { try { setIsActionLoading(true); const mutator = await fetch("/api/tutor/profile/update", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName: formFullName, mobileNumber: formMobileNumber, whatsappNumber: formWhatsappNumber, gender: formGender, experienceYears: Number(formExperienceYears), schoolTeachingName: formSchoolTeachingName, classRangeFrom: Number(formClassRangeFrom), classRangeTo: Number(formClassRangeTo), highestQualification: formHighestQualification, subjects: formSubjects, preferredAreas: formPreferredAreas, area: formArea, description: formDescription, aadhaarNumber: formAadhaarNumber, cvImageLinks: formCvImageLinks }) }); if (mutator.ok) { setShowEditProfileModal(false); await syncTutorDashboardDataMatrix(); alert("🎉 Profile Details updated successfully!"); } } catch (e) { } finally { setIsActionLoading(false); } }} className="w-full h-11 bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-black text-xs uppercase tracking-widest rounded-xl transition shadow flex items-center justify-center gap-1.5"><Save className="w-4 h-4" /><span>Commit Profile Changes & Save</span></button>
          </div>
        </div>
      )}
        {/* ============================================================================
          📋 🔥 SCHEDULE EXAM CONSOLE POPUP SHEET MODAL LAYOUT (DICTIONARY INTEGRATED)
          ============================================================================ */}
      {showTakeTestModal && activeTuitionForTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans animate-in zoom-in-95 duration-200">

            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono font-black text-indigo-400 uppercase tracking-wider block">
                  On-Demand Examination Setup ({activeTuitionForTest.boardName || "CBSE"} • Class {activeTuitionForTest.grade || "10"})
                </span>
                <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-400" /> Schedule On-Demand Paper
                </h3>
              </div>
              <button 
                type="button" 
                onClick={() => { setShowTakeTestModal(false); setActiveTuitionForTest(null); }} 
                className="text-slate-500 hover:text-white border border-slate-700 bg-slate-800 rounded-lg p-0.5 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-left">
              {/* Subject Selection */}
              <div>
                <label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Select Taught Subject *</label>
                <select 
                  value={testFormSubject} 
                  onChange={(e) => {
                    setTestFormSubject(e.target.value);
                    setTestFormChapter(""); // Reset chapter selection upon changing subject
                  }} 
                  className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer"
                >
                  {(activeTuitionForTest.contractSubjects && activeTuitionForTest.contractSubjects.length > 0 ? activeTuitionForTest.contractSubjects : (activeTuitionForTest.subjectsRequired && activeTuitionForTest.subjectsRequired.length > 0 ? activeTuitionForTest.subjectsRequired : ["Mathematics", "Science"])).map(sub => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              {/* ✅ UPGRADED DYNAMIC DICTIONARY CHAPTER SELECTOR DROPDOWN */}
              <div>
                <label className="text-[9px] font-mono font-black uppercase text-indigo-400 block mb-1">
                  Select Target Chapter *
                </label>
                <select
                  value={testFormChapter}
                  onChange={(e) => setTestFormChapter(e.target.value)}
                  className="w-full h-10 px-2 bg-slate-950 border-2 border-indigo-950 rounded-xl text-white font-bold focus:outline-none cursor-pointer"
                >
                  <option value="">-- Choose Chapter from Syllabus --</option>
                  {(
                    MASTER_ACADEMIC_DICTIONARY[activeTuitionForTest.boardName || "CBSE"]?.[String(activeTuitionForTest.grade || "10")]?.[testFormSubject] || []
                  ).map((ch) => (
                    <option key={ch.num} value={ch.num}>
                      Chapter {ch.num}: {ch.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Assessment Target Date Input */}
              <div>
                <label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Target Assessment Date *</label>
                <input 
                  type="date" 
                  value={testFormDate} 
                  onChange={(e) => setTestFormDate(e.target.value)} 
                  className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none font-mono cursor-pointer" 
                />
              </div>
            </div>

            {/* INTERACTIVE "DONE" DISPATCHER ACTION LINK CLICKS */}
            <button
              type="button"
              disabled={isActionLoading || !testFormChapter || !testFormDate}
              onClick={async () => {
                try {
                  setIsActionLoading(true);
                  const res = await fetch(`/api/tutor/interact?tuitionId=${activeTuitionForTest._id}&action=SCHEDULE_ONDEMAND_TEST`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ 
                      subjectName: testFormSubject, 
                      chapterName: testFormChapter, // Transmits the clean numerical index matching backend lookups
                      scheduledDate: testFormDate 
                    })
                  });
                  if (res.ok) {
                    setShowTakeTestModal(false);
                    setActiveTuitionForTest(null);
                    setTestFormChapter("");
                    await syncTutorDashboardDataMatrix();
                  } else {
                    alert("⚠️ Server configuration error. Check console registries.");
                  }
                } catch (e) { } finally { setIsActionLoading(false); }
              }}
              className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow cursor-pointer transition flex items-center justify-center font-sans active:scale-95"
            >
              <span>{isActionLoading ? "Creating Core Exam..." : "Done ✔ Create Exam"}</span>
            </button>
          </div>
        </div>
      )}

      {/* ============================================================================
          ⚡ HIGH-FIDELITY PROFILE DETAILS EDIT POPUP OVERLAY CANVAS
          ============================================================================ */}
      {showEditProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 overflow-y-auto max-h-[92vh] font-sans animate-in zoom-in-95 duration-200">

            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase block tracking-wider leading-none">DoorStep GuruKuL Profile Editor</span>
                <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5"><User className="w-4 h-4 text-amber-500" /> Update Tutor Profile Details</h3>
              </div>
              <button type="button" onClick={() => setShowEditProfileModal(false)} className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 hover:text-white border border-slate-700 bg-slate-850 px-3 h-8 rounded-xl cursor-pointer transition">⬅ Back</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Tutor Full Name *</label><input type="text" value={formFullName} onChange={(e) => setFormFullName(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Aadhaar Card Reference *</label><input type="text" value={formAadhaarNumber} onChange={(e) => setFormAadhaarNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Calling Number *</label><input type="text" value={formMobileNumber} onChange={(e) => setFormMobileNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">WhatsApp Number</label><input type="text" value={formWhatsappNumber} onChange={(e) => setFormWhatsappNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Experience (Years) *</label><input type="number" value={formExperienceYears} onChange={(e) => setFormExperienceYears(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Highest Qualification *</label><input type="text" value={formHighestQualification} onChange={(e) => setFormHighestQualification(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Current Affiliated School Name</label><input type="text" value={formSchoolTeachingName} onChange={(e) => setFormSchoolTeachingName(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Class Range From (Grade No) *</label><input type="number" value={formClassRangeFrom} onChange={(e) => setFormClassRangeFrom(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Class Range To (Grade No) *</label><input type="number" value={formClassRangeTo} onChange={(e) => setFormClassRangeTo(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Subjects Taught (comma-separated) *</label><input type="text" value={formSubjects} onChange={(e) => setFormSubjects(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Preferred Areas (comma-separated) *</label><input type="text" value={formPreferredAreas} onChange={(e) => setFormPreferredAreas(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>

              <div className="sm:col-span-2 space-y-2 font-sans bg-slate-950 p-3 border border-slate-800 rounded-2xl select-none text-left">
                <label className="text-[9px] font-mono font-black uppercase text-slate-400">Vetted Credentials CV Scans Manager (Image Certificates) *</label>
                <CldUploadWidget uploadPreset="bed_and_bite" onSuccess={(res) => { if (res?.info?.secure_url) setFormCvImageLinks(prev => [...prev, res.info.secure_url]); }} options={{ multiple: true, sources: ["local", "camera"] }}>
                  {({ open }) => (
                    <button type="button" onClick={() => open()} className="w-full h-14 border border-dashed border-slate-800 hover:border-slate-700 rounded-xl relative flex items-center justify-center gap-2 bg-slate-900/40 transition cursor-pointer text-slate-400 text-[10px] font-bold uppercase tracking-wider hover:bg-slate-900"><UploadCloud className="w-4 h-4 text-slate-500" /><span>Open Official Cloudinary File Widget</span></button>
                  )}
                </CldUploadWidget>
                {formCvImageLinks.length === 0 ? (<p className="text-[10px] text-slate-600 font-bold italic pt-1 pl-1">No credential page certificates attached to profile registry files.</p>) : (
                  <div className="flex flex-wrap gap-1.5 pt-2 select-none">{formCvImageLinks.map((link, idx) => (<div key={idx} className="w-12 h-12 rounded-lg bg-slate-950 border border-slate-800 relative overflow-hidden"><img src={link} alt="thumb" className="w-full h-full object-cover" /><X className="w-3.5 h-3.5 text-white bg-rose-600 rounded-full p-0.5 absolute top-0.5 right-0.5 cursor-pointer hover:bg-rose-500" onClick={() => setFormCvImageLinks(prev => prev.filter((_, i) => i !== idx))} /></div>))}</div>
                )}
              </div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Short Profile Bio Description *</label><textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} rows={3} className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none font-sans resize-none" /></div>
            </div>

            <button type="button" disabled={isActionLoading || !formFullName.trim() || !formMobileNumber.trim() || !formHighestQualification.trim()} onClick={async () => { try { setIsActionLoading(true); const uploadProfile = await fetch("/api/tutor/interact?action=UPDATE_TUTOR_PROFILE", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fullName: formFullName, mobileNumber: formMobileNumber, whatsappNumber: formWhatsappNumber, gender: formGender, experienceYears: formExperienceYears, schoolTeachingName: formSchoolTeachingName, classRangeFrom: formClassRangeFrom, classRangeTo: formClassRangeTo, highestQualification: formHighestQualification, subjects: formSubjects, preferredAreas: formPreferredAreas, area: formArea, description: formDescription, aadhaarNumber: formAadhaarNumber, cvImageLinks: formCvImageLinks }) }); if (uploadProfile.ok) { setShowEditProfileModal(false); await syncTutorDashboardDataMatrix(); alert("🎉 Profile Details updated successfully!"); } } catch (e) { } finally { setIsActionLoading(false); } }} className="w-full h-11 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow cursor-pointer transition flex items-center justify-center gap-1.5"><Save className="w-4 h-4" /><span>{isActionLoading ? "Uploading parameters..." : "Upload & Save Changes"}</span></button>
          </div>
        </div>
      )}
      {/* POPUP B: PERSISTENT CALL SUPPORT INTERCEPT MODAL OVERLAY */}
      {showContactDesk && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm select-none text-center animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4">
            <button type="button" onClick={() => setShowContactDesk(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white transition cursor-pointer"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5" /></button>
            <div className="space-y-1.5 pt-2"><h3 className="text-base font-black text-white uppercase tracking-wider">Lets Talk ⚡</h3><p className="text-xs font-bold text-slate-500 max-w-[240px] mx-auto leading-normal">Connect with the DoorStep GuruKuL operations help lines center instantly.</p></div>
            <div className="grid grid-cols-1 pt-1 font-sans"><a href={`tel:+${adminPhoneNo}`} className="w-full h-11 border border-slate-700 bg-slate-800 text-white hover:bg-slate-700 font-black text-xs uppercase rounded-xl flex items-center justify-center gap-2 no-underline shadow-sm"><Phone className="w-3.5 h-3.5 text-amber-500" /> <span>Call Admin: {adminPhoneNo}</span></a></div>
          </div>
        </div>
      )}

      {/* RECOVERY POPUP OVERLAYS INSPECTORS */}
      {activeInspectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border-2 border-slate-700 p-5 rounded-3xl shadow-2xl relative space-y-3.5 font-sans animate-in zoom-in-95 duration-150">
            <button type="button" onClick={() => setActiveInspectedStudent(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition cursor-pointer"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5" /></button>
            <div className="border-b border-slate-800 pb-2"><h3 className="text-xs font-mono font-black text-emerald-400 uppercase tracking-widest">🎒 Detailed Student Profile Specs</h3></div>
            <div className="space-y-1.5 text-xs text-slate-300 font-sans">
              <p><span className="text-slate-500 font-bold">Parent Name:</span> <span className="text-white font-black uppercase text-sm">{activeInspectedStudent.name}</span></p>
              <p><span className="text-slate-500 font-bold">Grade Stream:</span> Class {activeInspectedStudent.studentProfile?.grade || "10th"} ({activeInspectedStudent.studentProfile?.boardName || "CBSE"})</p>
              <p><span className="text-slate-500 font-bold">School Log:</span> {activeInspectedStudent.studentProfile?.schoolName || "Private Mode"}</p>
              <p><span className="text-slate-500 font-bold">Demanded Test Subjects:</span> <span className="text-emerald-400 font-bold">{activeInspectedStudent.studentProfile?.subjectsRequired?.join(", ") || "General Pack"}</span></p>
              <p><span className="text-slate-500 font-bold">Address Sectors Node:</span> {activeInspectedStudent.studentProfile?.address} ({activeInspectedStudent.studentProfile?.area})</p>
              <p><span className="text-slate-500 font-bold">Landmark Reference Point:</span> <span className="text-amber-400 font-bold">{activeInspectedStudent.studentProfile?.landmark || "N/A"}</span></p>
              {activeInspectedStudent.studentProfile?.extraRequirement && <p className="p-2 bg-slate-950 border border-slate-850 rounded-xl leading-normal text-[11px] text-slate-400 italic">&ldquo;{activeInspectedStudent.studentProfile.extraRequirement}&rdquo;</p>}
            </div>
          </div>
        </div>
      )}

      {showDropModal && targetedPendingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm select-none text-center animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border-2 border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans">
            <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl flex items-center justify-center mx-auto shadow-sm"><AlertTriangle className="w-5 h-5 animate-pulse" /></div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Drop Allocation Request?</h3>
              <p className="text-xs text-slate-400 leading-normal">Wanna cancel claim application for parent <span className="text-white font-bold">{targetedPendingItem.parentName}</span>? This recycles the lead request back onto exploration feeds.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1 select-none">
              <button type="button" onClick={async () => { try { const purge = await fetch(`/api/tutor/interact?tuitionId=${targetedPendingItem._id}&studentId=${targetedPendingItem.studentId}&action=DROP_PENDING_LEAD`, { method: "DELETE" }); if (purge.ok) { setShowDropModal(false); setTargetedPendingItem(null); await syncTutorDashboardDataMatrix(); } } catch (e) { } }} className="h-11 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition shadow">Yes, Drop Request</button>
              <button type="button" onClick={() => { setShowDropModal(false); setTargetedPendingItem(null); }} className="h-11 bg-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl border border-slate-700 hover:bg-slate-700 cursor-pointer">No, Cancel</button>
            </div>
          </div>
        </div>
      )}
      {/* POPUP E: LIVE STATEMENT OVERIMPOSED HISTORY POPUP OVERLAY */}
      {inspectedBillingTuition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border-2 border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans animate-in zoom-in-95 duration-200">

            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase tracking-wider block">Financial Audit Desk Ledger</span>
                <h3 className="text-sm font-black text-white uppercase tracking-tight truncate max-w-[220px]">
                  💳 Payments Statement history
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedBillingTuition(null)}
                className="text-slate-500 hover:text-white border border-slate-700 bg-slate-800 rounded-lg p-0.5 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5 select-none max-h-[300px] overflow-y-auto pr-1">
              <p className="text-[10px] text-slate-500 font-mono pb-1 font-bold">
                Contract Start Anchor Date: {inspectedBillingTuition.startDate || "N/A"}
              </p>

              {!inspectedBillingTuition.billingMilestones || inspectedBillingTuition.billingMilestones.length === 0 ? (
                <div className="p-6 bg-slate-950 border border-slate-850 text-center text-xs font-bold text-slate-600 rounded-2xl italic">
                  No billing history statements currently generated on database lines.
                </div>
              ) : (
                inspectedBillingTuition.billingMilestones.map((milestone, mIdx) => (
                  <div
                    key={milestone._id || mIdx}
                    className={`p-3 rounded-xl border font-sans text-xs font-black uppercase tracking-wide flex items-center justify-between shadow-sm transition-all ${milestone.isCommissionPaid
                        ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400"
                        : "bg-rose-500/5 border-rose-500/20 text-rose-400"
                      }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${milestone.isCommissionPaid ? "bg-emerald-400 animate-pulse" : "bg-rose-400"}`} />
                      <span className="truncate max-w-[190px]">
                        {milestone.isCommissionPaid
                          ? `You paid from ${milestone.billingRange || "N/A"}`
                          : `Your fees from ${milestone.billingRange || "N/A"} is not paid`}
                      </span>
                    </div>
                    {milestone.isCommissionPaid && (
                      <span className="text-[9px] font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 text-emerald-400 shrink-0 uppercase tracking-wider font-black">
                        Paid ✔
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>

            <button
              type="button"
              onClick={() => setInspectedBillingTuition(null)}
              className="w-full h-10 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-xl text-xs font-black text-slate-400 hover:text-white uppercase tracking-wider cursor-pointer"
            >
              Close Ledger View
            </button>
          </div>
        </div>
      )}
      {/* POPUP F: SYSTEM CONFIRM MODAL REPLACEMENT WINDOW INTERCEPTOR */}
      {confirmModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm select-none text-center animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border-2 border-slate-800 p-5 rounded-3xl shadow-2xl space-y-4 font-sans animate-in zoom-in-95 duration-150">
            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner"><AlertTriangle className="w-6 h-6 text-amber-500 animate-pulse" /></div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white uppercase tracking-wider">{confirmModal.title}</h3>
              <p className="text-xs text-slate-400 leading-normal font-medium">{confirmModal.desc}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1 select-none text-xs">
              <button
                type="button"
                onClick={async () => {
                  setConfirmModal(prev => ({ ...prev, show: false }));
                  if (confirmModal.onConfirm) await confirmModal.onConfirm();
                }}
                className="h-11 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black uppercase tracking-wider rounded-xl cursor-pointer shadow active:scale-95 transition-all text-center flex items-center justify-center"
              >
                Yes, Confirm Action
              </button>
              <button type="button" onClick={() => setConfirmModal({ show: false, title: "", desc: "", onConfirm: null })} className="h-11 bg-slate-800 text-white font-black uppercase tracking-wider rounded-xl border border-slate-700 hover:bg-slate-700 cursor-pointer shadow active:scale-95 transition-all text-center flex items-center justify-center">No, Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* LAW COMPLIANT GLOBAL BRAND LEGAL FOOTER */}
      <footer className="w-full max-w-5xl mx-auto border-t border-slate-900 pt-5 pb-2 mt-auto flex flex-col sm:flex-row items-center justify-between text-slate-600 font-mono text-[9px] font-bold uppercase tracking-wider select-none gap-3 sm:gap-0 text-left">
        <p>&copy; {new Date().getFullYear()} Doorstep Gurukul Inc. All rights reserved. Cloud Security Protocol.</p>
        <div className="flex items-center gap-4"><a href="/policies/privacy" className="hover:text-amber-400 no-underline transition-colors">Privacy Directive</a><span className="text-slate-800">|</span><a href="/policies/terms" className="hover:text-amber-400 no-underline transition-colors">Terms of Protocol</a></div>
      </footer>

    </div>
  );
}
