"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { CldUploadWidget } from "next-cloudinary";
import { 
  User, LogOut, PhoneCall, IndianRupee, Radio, ShieldCheck, Sparkles, Grid, X, CheckCircle,
  PlusCircle, BookOpen, Layers, ClipboardList, HelpCircle, Trash2, Check, AlertTriangle, Search,
  Edit, Smartphone, MessageSquare, Phone, MapPin, Landmark, Calendar, Award, GraduationCap, Clock, Save, UploadCloud
} from 'lucide-react';

export default function DoorStepGurukulTutorManagementDashboardTerminalMainPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center font-mono uppercase text-xs tracking-widest gap-2">
        <div className="w-10 h-10 rounded-xl border-2 border-amber-500 border-t-transparent animate-spin" />
        <p>Assembling DoorStep GuruKuL Tutor HQ...</p>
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
  // ⚙️ SYSTEM APPLICATION RUNTIME STATES MATRIX
  // ========================================================
  const [tutorProfile, setTutorProfile] = useState({});
  const [activeTuitions, setActiveTuitions] = useState([]);
  const [pendingTuitions, setPendingTuitions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Modal Overlays state tracking handles
  const [showContactDesk, setShowContactDesk] = useState(false);
  const [showDropModal, setShowDropModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [targetedPendingItem, setTargetedPendingItem] = useState(null);
  const [isActionLoading, setIsActionLoading] = useState(false);

  // Administrative contact constants channels
  const adminPhoneNo = "918809499019";
  const adminMsg = encodeURIComponent("Hello Doorstep Gurukul, I want to inquire about my tutor account parameters.");
  const adminWhatsappUrl = `https://wa.me{adminPhoneNo}?text=${adminMsg}`;

    // ========================================================
  // 📝 REGISTRY FORM INPUT INTAKE SUB-FORMS PROPERTIES HOOKS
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
  
  // Local array variable tracking scan state matches cleanly
  const [formCvImageLinks, setFormCvImageLinks] = useState([]);

  // ========================================================
  // 🗃️ DYNAMIC SERVER SYNCHRONIZER: CLUSTER RECOVERY LOOPS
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

        // Pre-populate input variables fields natively to support background updates layers cleanly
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
      console.error("💥 Dashboard Data Hydration Refusal:", err);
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
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center gap-4 antialiased select-none">
        <div className="w-12 h-12 rounded-2xl border-4 border-amber-500 border-t-transparent animate-spin" />
        <p className="text-xs font-mono tracking-widest text-slate-400 uppercase animate-pulse">Assembling DoorStep GuruKuL Command Deck...</p>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col p-3 sm:p-6 antialiased relative overflow-x-hidden font-sans pb-12">
      
      {/* Background Ambience Glooms Layer */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none select-none" />
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none select-none" />

      {/* ========================================================
          🌐 1. CORRECT DOORSTEP GURUKUL BRAND COMPLIANT NAVIGATION STRIP
          ======================================================== */}
      <header className="w-full max-w-5xl mx-auto bg-slate-900/80 backdrop-blur-md border border-slate-800 rounded-2xl p-3 sm:p-4 flex items-center justify-between shadow-xl mb-5 sticky top-2 z-40 select-none">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center font-black text-slate-950 text-xs tracking-tighter uppercase shadow">DG</div>
          <div className="text-left font-sans">
            <span className="text-sm font-black text-white tracking-tight block leading-tight">DoorStep<span className="text-amber-500">GuruKuL</span></span>
            <span className="text-[8px] font-mono font-black text-slate-500 uppercase tracking-widest block pt-0.5">Education Hub</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={() => setShowContactDesk(true)} className="h-9 px-3 bg-slate-850 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-slate-300 hover:text-white transition text-[11px] font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-amber-500" /> <span className="hidden xs:inline">Contact Desk</span></button>
          <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="h-9 px-3 bg-slate-850 hover:bg-slate-700 border border-slate-700/60 text-slate-400 hover:text-rose-400 rounded-xl transition text-[11px] font-black uppercase tracking-wider cursor-pointer flex items-center gap-1.5"><LogOut className="w-3.5 h-3.5 text-rose-500" /> <span className="hidden sm:inline">Logout</span></button>
        </div>
      </header>

      {/* ========================================================
          📝 MASTER HEADER: WANNA CHANGE PROFILE DETAILS ACTION CHANNEL
          ======================================================== */}
      <section className="w-full max-w-5xl mx-auto mb-6 select-none text-left animate-in fade-in duration-200">
        <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 shadow px-5">
          <div className="space-y-0.5">
            <span className="text-[9px] font-mono font-black text-amber-500 uppercase tracking-widest block">Profile Specifications Tracker</span>
            <h4 className="text-sm font-black text-white uppercase tracking-tight">Wanna Change Your Onboarding Profile Details?</h4>
            <p className="text-[11px] text-slate-500 font-medium">Keep your teaching areas, qualifications, and mobile contact channels synchronized so parents lookups match perfectly.</p>
          </div>
          <button 
            type="button" 
            onClick={() => setShowEditProfileModal(true)} 
            className="w-full sm:w-auto h-9 px-4 bg-slate-900 border border-slate-700 hover:border-slate-600 text-amber-400 hover:text-white rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5 shadow"
          >
            <Edit className="w-3.5 h-3.5" /> <span>Edit Profile Details</span>
          </button>
        </div>
      </section>

      {/* GREETING DESK SUB-BANNER */}
      <section className="w-full max-w-5xl mx-auto mb-6 select-none text-left">
        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">Tutor Control Panel Hub <span className="text-xs bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2.5 py-0.5 rounded uppercase tracking-wider font-mono">{tutorProfile.isVerified ? "Vetted Badged ✔" : "Awaiting Verification"}</span></h2>
            <p className="text-xs text-slate-400">Welcome, Professor <span className="text-amber-400 font-black">{tutorProfile.fullName || session?.user?.name}</span>! Track trial demo sessions status codes and search open market requirements registries cleanly.</p>
          </div>
          <button type="button" onClick={() => router.push("/dashboard/student/explore")} className="w-full md:w-auto h-11 px-5 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shrink-0 shadow shadow-amber-500/10 hover:brightness-105 transition-all cursor-pointer font-sans"><BookOpen className="w-4 h-4" /> Discover New Tuitions</button>
        </div>
      </section>
      {/* ========================================================
          📋 SECTION 2: COMPREHENSIVE ACTIVE STUDENT TUITIONS DECK
          ======================================================== */}
      <main className="w-full max-w-5xl mx-auto space-y-5 flex-grow">
        <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px] font-black uppercase tracking-widest border-b border-slate-800 pb-2 text-left"><Layers className="w-4 h-4 text-amber-500" /> Active Tuition Assignments ({activeTuitions.length})</div>

        {isLoading ? (
          <div className="h-44 bg-slate-900 border rounded-3xl animate-pulse" />
        ) : activeTuitions.length === 0 ? (
          <div className="bg-slate-900/30 border border-dashed border-slate-800 rounded-3xl p-10 text-center text-slate-500 text-xs font-bold font-sans">No verified active tuition assignments found inside your current ledger parameters.</div>
        ) : (
          <div className="grid grid-cols-1 gap-6 font-sans">
            {activeTuitions.map((tuition, index) => {
              const currentStep = tuition.demoDayCount || 0;
              return (
                /* ✅ IMPLEMENTED 2PX THICK RE-ENFORCED SEPARATOR BORDER PER REQUEST (border-2 border-slate-700) */
                <div key={tuition._id || index} className="bg-[#090e18] border-2 border-slate-700 rounded-[24px] p-4 sm:p-5 flex flex-col md:flex-row gap-5 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-slate-600 text-left animate-in fade-in">
                  
                  {/* CARD LEFT PANEL: SUB-STRINGS PROFILE PROPERTY TRAVERSALS INTAKE WRAPPERS */}
                  <div className="w-full md:w-[55%] space-y-3 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-mono font-black text-xs">{String(index + 1).padStart(2, '0')}</span>
                        <h3 className="text-base font-black text-white uppercase tracking-tight truncate max-w-[220px]">{tuition.parentName || "Premium Parent Requirement"}</h3>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-300">
                        <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Class Stream</span>Class {tuition.grade || "10th"} Grade</div>
                        <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Affiliated Board</span>{tuition.boardName || "CBSE"}</div>
                        <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between group"><div className="truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Primary Calling</span>{tuition.studentPhone || "N/A"}</div>{tuition.studentPhone && <a href={`tel:${tuition.studentPhone}`} className="text-emerald-400 hover:text-white ml-1 shrink-0">📞</a>}</div>
                        
                        {/* ✅ EXTRA DETAIL LABELS ADDED: whatsappNumber, schoolName, subjectsRequired blocks context */}
                        <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between group"><div className="truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">WhatsApp Channel</span>{tuition.whatsappNumber || "N/A"}</div>{tuition.whatsappNumber && <a href={`https://wa.me{tuition.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-white ml-1 shrink-0">💬</a>}</div>
                        <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl col-span-2 truncate"><span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none mb-0.5">Enrolled School Name Log</span>🏫 {tuition.schoolName || "Private Strategy Level"}</div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl font-sans"><span className="text-[8px] font-mono text-slate-400 uppercase font-black block leading-none mb-1">Subjects Demanded Matrices:</span><div className="flex flex-wrap gap-1">{Array.isArray(tuition.subjectsRequired) ? tuition.subjectsRequired.map((s,i)=>(<span key={i} className="text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-200 px-1.5 py-0.5 rounded">{s}</span>)) : <span className="text-xs font-semibold text-slate-300">General Core</span>}</div></div>
                      <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl text-xs space-y-0.5 text-slate-300 font-sans"><p className="line-clamp-1"><span className="text-slate-500 font-bold">📍 Address:</span> {tuition.address || "Registry Area Address"}</p><p className="line-clamp-1"><span className="text-slate-500 font-bold">🧭 Landmark Point:</span> <span className="text-amber-400">{tuition.landmark || "N/A"}</span> ({tuition.area})</p>{tuition.extraRequirement && <p className="line-clamp-1 text-[11px] text-slate-400 italic pt-0.5"><span className="text-slate-500 font-bold uppercase font-mono text-[9px] not-italic">Notes:</span> &ldquo;{tuition.extraRequirement}&rdquo;</p>}</div>
                    </div>
                  </div>
                  {/* CARD RIGHT SIDE PANEL: INCREMENTAL 3-DAY TRIAL CLICK CHIPS CONTROLLERS */}
                  <div className="w-full md:w-[45%] flex flex-col justify-between space-y-4 pt-2 md:pt-0">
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
                                } catch(e){} finally { setIsActionLoading(false); }
                              }}
                              className={`h-10 rounded-xl border text-[10px] font-mono font-black uppercase tracking-wider flex items-center justify-center gap-1 transition-all ${
                                isPastOrEqual 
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

                    {/* ✅ MONTHLY COMMITMENT SYSTEM: UNLOCKS AUTONOMOUSLY WHEN DEMO_DAY_COUNT EQUALS 3 */}
                    <div className="mt-auto space-y-2">
                      {currentStep === 3 ? (
                        <div className="space-y-2 animate-in slide-in-from-top-2 duration-150 text-left">
                          <span className="text-[9px] font-mono font-black text-slate-400 uppercase tracking-widest block"><Radio className="w-3.5 h-3.5 inline text-emerald-400" /> Select monthly contract assignment commitment *</span>
                          
                          {tuition.continuationStatus === "PENDING" ? (
                            <div className="grid grid-cols-2 gap-2 font-sans select-none">
                              <button
                                type="button"
                                onClick={async () => {
                                  try {
                                    const commit = await fetch(`/api/tutor/interact?tuitionId=${tuition._id}&action=CONTINUATION`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "CONTINUE" }) });
                                    if (commit.ok) await syncTutorDashboardDataMatrix();
                                  } catch(e){}
                                }}
                                className="h-10 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition cursor-pointer flex items-center justify-center shadow"
                              >
                                Continue Month
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  try {
                                    const drop = await fetch(`/api/tutor/interact?tuitionId=${tuition._id}&action=CONTINUATION`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "DROP" }) });
                                    if (drop.ok) await syncTutorDashboardDataMatrix();
                                  } catch(e){}
                                }}
                                className="h-10 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-xl transition cursor-pointer flex items-center justify-center shadow"
                              >
                                Drop Tuition
                              </button>
                            </div>
                          ) : (
                            <div className={`p-2.5 rounded-xl border font-sans text-xs font-black uppercase text-center tracking-wider shadow-inner ${
                              tuition.continuationStatus === "CONTINUE" 
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                                : "bg-rose-500/10 border-rose-500/20 text-rose-400"
                            }`}>
                              {tuition.continuationStatus === "CONTINUE" 
                                ? `✔ Active Contract (Launch: ${tuition.startDate || "N/A"})` 
                                : "❌ Status Logged: Discontinued by Educator"}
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
            <div className="grid grid-cols-1 gap-4">
              {pendingTuitions.map((reqItem, key) => (
                <div key={reqItem._id || key} className="bg-slate-900/60 border border-slate-800 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left relative overflow-hidden animate-in fade-in">
                  <div className="space-y-1.5 min-w-0 w-full sm:w-auto">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                      <h4 className="text-sm font-black text-white uppercase tracking-tight truncate max-w-[200px]">{reqItem.parentName || "Pending Parent Hub"}</h4>
                      <span className="text-[8px] font-mono font-black uppercase tracking-wider bg-slate-950 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded">Token Locked</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-400">Target allocation region sector: <span className="text-white font-bold">{reqItem.area}</span> hub node.</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setTargetedPendingItem(reqItem);
                      setShowDropModal(true);
                    }}
                    className="w-full sm:w-auto h-10 px-4 border border-rose-500/20 hover:border-transparent bg-rose-500/5 hover:bg-rose-600 text-rose-400 hover:text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm cursor-pointer shrink-0 active:scale-95 flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Drop Assignment Request</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ADMINISTRATIVE UTILITY HELP DESK BANNER MODULE */}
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

            {/* HIGH-FIDELITY PRE-FILLED INPUT MATRIX CONTROLLERS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-left">
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Tutor Full Name *</label><input type="text" value={formFullName} onChange={(e)=>setFormFullName(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Aadhaar Card Reference *</label><input type="text" value={formAadhaarNumber} onChange={(e)=>setFormAadhaarNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Calling Number *</label><input type="text" value={formMobileNumber} onChange={(e)=>setFormMobileNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">WhatsApp Number</label><input type="text" value={formWhatsappNumber} onChange={(e)=>setFormWhatsappNumber(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Experience (Years) *</label><input type="number" value={formExperienceYears} onChange={(e)=>setFormExperienceYears(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Highest Qualification *</label><input type="text" value={formHighestQualification} onChange={(e)=>setFormHighestQualification(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Current Affiliated School/Coaching Name</label><input type="text" value={formSchoolTeachingName} onChange={(e)=>setFormSchoolTeachingName(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Class Range From (Grade No) *</label><input type="number" value={formClassRangeFrom} onChange={(e)=>setFormClassRangeFrom(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Class Range To (Grade No) *</label><input type="number" value={formClassRangeTo} onChange={(e)=>setFormClassRangeTo(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Subjects Taught (comma-separated) *</label><input type="text" value={formSubjects} onChange={(e)=>setFormSubjects(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Preferred Areas (comma-separated) *</label><input type="text" value={formPreferredAreas} onChange={(e)=>setFormPreferredAreas(e.target.value)} className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              
              {/* ✅ INTEGRATED CLOUDINARY ATTACHMENT MANAGER ENGINE INTEGRATED VIA NEXT-CLOUDINARY NATIVE WIDGET COMPONENT */}
              <div className="sm:col-span-2 space-y-2 font-sans bg-slate-950 p-3 border border-slate-800 rounded-2xl select-none text-left">
                <label className="text-[9px] font-mono font-black uppercase text-slate-400">Vetted Credentials CV Scans Manager (Image Certificates) *</label>
                
                <CldUploadWidget 
                  uploadPreset="bed_and_bite" // Maps directly into your active asset delivery settings pipeline
                  onSuccess={(result) => {
                    // Safe execution loop capturing the secure link url out of cloud responses arrays cleanly
                    if (result?.info?.secure_url) {
                      setFormCvImageLinks(prev => [...prev, result.info.secure_url]);
                    }
                  }}
                  options={{ multiple: true, sources: ["local", "camera"] }}
                >
                  {({ open }) => (
                    <button
                      type="button"
                      onClick={() => open()}
                      className="w-full h-14 border border-dashed border-slate-800 hover:border-slate-700 rounded-xl relative flex items-center justify-center gap-2 bg-slate-900/40 transition cursor-pointer text-slate-400 text-[10px] font-bold uppercase tracking-wider hover:bg-slate-900"
                    >
                      <UploadCloud className="w-4 h-4 text-slate-500" />
                      <span>Open Official Cloudinary File Widget</span>
                    </button>
                  )}
                </CldUploadWidget>

                                {/* Live Certificates Render Thumbnails Matrix Rows with Instant Delete Cross Handles */}
                {formCvImageLinks.length === 0 ? (
                  <p className="text-[10px] text-slate-600 font-bold italic pt-1 pl-1">No credential page certificates attached to profile registry files.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5 pt-2 select-none">
                    {formCvImageLinks.map((link, idx) => (
                      <div key={idx} className="w-12 h-12 rounded-lg bg-slate-950 border border-slate-800 relative overflow-hidden">
                        <img src={link} alt="cv tracking thumb" className="w-full h-full object-cover" />
                        <X 
                          className="w-3.5 h-3.5 text-white bg-rose-600 rounded-full p-0.5 absolute top-0.5 right-0.5 cursor-pointer hover:bg-rose-500 transition-colors" 
                          onClick={() => setFormCvImageLinks(prev => prev.filter((_, i) => i !== idx))} 
                        />
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-[8px] text-slate-500 font-medium tracking-normal leading-normal select-none pt-1">* Purpose: Launch the secure uploader asset widget above to map documents into your account profile, or click the cross marker to drop outdated sheets instantly.</p>
              </div>

              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Short Profile Bio Description *</label><textarea value={formDescription} onChange={(e)=>setFormDescription(e.target.value)} rows={3} className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none font-sans resize-none" /></div>
            </div>

            <button
              type="button"
              disabled={isActionLoading || !formFullName.trim() || !formMobileNumber.trim() || !formHighestQualification.trim()}
              onClick={async () => {
                try {
                  setIsActionLoading(true);
                  const uploadProfile = await fetch("/api/tutor/interact?action=UPDATE_TUTOR_PROFILE", {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ fullName: formFullName, mobileNumber: formMobileNumber, whatsappNumber: formWhatsappNumber, gender: formGender, experienceYears: formExperienceYears, schoolTeachingName: formSchoolTeachingName, classRangeFrom: formClassRangeFrom, classRangeTo: formClassRangeTo, highestQualification: formHighestQualification, subjects: formSubjects, preferredAreas: formPreferredAreas, area: formArea, description: formDescription, aadhaarNumber: formAadhaarNumber, cvImageLinks: formCvImageLinks })
                  });
                  if (uploadProfile.ok) {
                    setShowEditProfileModal(false);
                    await syncTutorDashboardDataMatrix();
                    alert("🎉 Profile Details updated successfully across DoorStep GuruKuL database networks!");
                  }
                } catch(e){} finally { setIsActionLoading(false); }
              }}
              className="w-full h-11 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow cursor-pointer transition flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>{isActionLoading ? "Uploading parameters..." : "Upload & Save Changes"}</span>
            </button>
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

      {/* RECONFIRMATION PURGES WARNING OVERLAYS */}
      {showDropModal && targetedPendingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm select-none text-center animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans">
            <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-2xl flex items-center justify-center mx-auto shadow-sm"><AlertTriangle className="w-5 h-5 animate-pulse" /></div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white uppercase tracking-wider">Drop Allocation Request?</h3>
              <p className="text-xs text-slate-400 leading-normal">Wanna cancel claim application for parent <span className="text-white font-bold">{targetedPendingItem.parentName}</span>? This recycles the lead request back onto exploration feeds.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1 select-none">
              <button
                type="button"
                onClick={async () => {
                  try {
                    const purge = await fetch(`/api/tutor/interact?tuitionId=${targetedPendingItem._id}&studentId=${targetedPendingItem.studentId}`, { method: "DELETE" });
                    if (purge.ok) { setShowDropModal(false); await syncTutorDashboardDataMatrix(); }
                  } catch(e){}
                }}
                className="h-11 bg-rose-500 hover:bg-rose-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition cursor-pointer"
              >
                Yes, Drop Request
              </button>
              <button type="button" onClick={() => setShowDropModal(false)} className="h-11 bg-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl border border-slate-700 hover:bg-slate-700 cursor-pointer">No, Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC LAW COMPLIANT BRANDING LEGAL FOOTER MATRIX REQUIRED */}
      <footer className="w-full max-w-5xl mx-auto border-t border-slate-900 pt-5 pb-2 mt-auto flex flex-col sm:flex-row items-center justify-between text-slate-600 font-mono text-[9px] font-bold uppercase tracking-wider select-none gap-3 sm:gap-0">
        <p>&copy; {new Date().getFullYear()} DoorStep GuruKuL Inc. All rights reserved. Cloud Security Protocol.</p>
        <div className="flex items-center gap-4"><a href="/policies/privacy" className="hover:text-amber-400 no-underline">Privacy Directive</a><span className="text-slate-800">|</span><a href="/policies/terms" className="hover:text-amber-400 no-underline">Terms of Protocol</a></div>
      </footer>

    </div>
  );
}
