"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import {
  User, LogOut, PhoneCall, IndianRupee, Radio, ShieldCheck, Sparkles, Grid, X, CheckCircle,
  PlusCircle, BookOpen, Layers, ClipboardList, HelpCircle, GraduationCap, MapPin, Search, Filter,
  Landmark, Info, Smartphone, Eye, Award, MessageSquare, Phone, ShieldAlert, Trash2, CheckCircle2,
  ChevronRight, Save, UserCheck, UserPlus, FileText, AlertTriangle, Menu
} from 'lucide-react';

/**
 * ============================================================================
 * 🔑 ROOT ROUTER ENTRY ANCHOR OVERLAY
 * ============================================================================
 * Implements standard Next.js dynamic client boundary streaming fallbacks 
 * to handle compilation loops seamlessly during heavy multi-view hydrations.
 */
export default function AdminWorkspace() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center font-mono uppercase text-xs tracking-widest gap-2">
        <div className="w-10 h-10 rounded-xl border-2 border-amber-500 border-t-transparent animate-spin" />
        <p>Loading DoorStep GuruKuL HQ Systems...</p>
      </div>
    }>
      <AdminWorkspaceConsoleContent />
    </Suspense>
  );
}

function AdminWorkspaceConsoleContent() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // ============================================================================
  // ⚙️ CONTROL ROOM SYSTEM Master STATE CONFIGURATION MATRICES
  // ============================================================================
  const [allUsers, setAllUsers] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [panelError, setPanelError] = useState("");
  const [isActionLoading, setIsActionLoading] = useState(false);

  // 📑 SIDEBAR NAVIGATION ACTIVE NAVIGATION TRACKER KEY 
  // Strictly defaults directly to Section 1 (Awaiting Allocation) as your root view row
  const [activeTab, setActiveTab] = useState("SEC_1");

  // Reusable popup inspectors active data state nodes pointers
  const [activeInspectedTutor, setActiveInspectedTutor] = useState(null);
  const [activeInspectedStudent, setActiveInspectedStudent] = useState(null);

  // Re-Confirmation transactional action modal hooks triggers
  const [confirmModal, setConfirmModal] = useState({ show: false, title: "", desc: "", onConfirm: null });
  const [showSeedModal, setShowSeedModal] = useState(false);

  // ============================================================================
  // 📝 SECTION 10: MANUALLY INJECTED SHADOW STUDENT FORM HOOKS
  // ============================================================================
  const [seedName, setSeedName] = useState("");
  const [seedCalling, setSeedCalling] = useState("");
  const [seedWhatsapp, setSeedWhatsapp] = useState("");
  const [seedGrade, setSeedGrade] = useState("10");
  const [seedBoard, setSeedBoard] = useState("CBSE");
  const [seedSchool, setSeedSchool] = useState("");
  const [seedSubjects, setSeedSubjects] = useState("");
  const [seedBudget, setSeedBudget] = useState("");
  const [seedAddress, setSeedAddress] = useState("");
  const [seedLandmark, setSeedLandmark] = useState("");
  const [seedArea, setSeedArea] = useState("City 1");
  const [seedExtra, setSeedExtra] = useState("");
  const [seedOffline, setSeedIsOffline] = useState("true");

  // Standard lookup indexing rows arrays matching localized school zone parameters
  const regionalHubAreas = [
    "Gomti Nagar or Extension", "Jankipuram or Extension", "Kalyanpur", "Vikas Nagar", "Aminabad", "Near IIM Road", "Kaiserbagh", "Ashiyana", "TranspotNagar", "Amausi",
    "Aliganj", "TedhiPuliya", "Indranagar", "HazratGanj", "Khurram Nagar", "Telibagh", "CharBagh", "RajajiPuram", "Sushant Golf City", "Vrindavan Yojna",
    "Chinhat", "Kamta", "MahaNagar", "Kapurthala", "Nirala Nagar", "Chowk", "Aishbagh", "LDA Colony", "Patrakarpuram", "Thakurganj",
    "Eldeco Green", "HussainGanj", "Sarojini Nagar", "Kursi Road", "Shaheed Path", "Alambagh", "Kanpur Road", "BKT", "Vibhuti Khand ", "Vinay Khand",
    "Not found the city I live"
  ];

  const standardGradeOptions = ["LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "Other"];
  const institutionalBoards = ["CBSE", "ICSE", "UP Board", "Other"];
  // ============================================================================
  // 🗃️ SERVER DATA HYDRATION WORKERS: HARNESS RECOVERY MATRIX
  // ============================================================================
  const refreshAdminMasterDatabase = async () => {
    try {
      setPanelError("");
      const res = await fetch("/api/admin/actions");
      const payload = await res.json();

      if (payload && payload.success) {
        setAllUsers(payload.users || []);
      } else {
        throw new Error(payload.error || "Failed to extract master user registry databases.");
      }
    } catch (err) {
      setPanelError(err.message);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (session && session.user?.role !== "ADMIN") {
      router.push("/");
    }
    if (session && session.user?.role === "ADMIN") {
      refreshAdminMasterDatabase();
    }
  }, [session, status, router]);

  if (status === "loading" || loadingData) {
    return (
      <div className="min-h-screen bg-[#070b13] text-white flex flex-col items-center justify-center gap-4 antialiased select-none">
        <div className="w-12 h-12 rounded-2xl border-4 border-amber-500 border-t-transparent animate-spin" />
        <p className="text-xs font-mono tracking-widest text-slate-400 uppercase animate-pulse">Synchronizing Command Databases...</p>
      </div>
    );
  }

  if (panelError) {
    return (
      <div className="min-h-screen bg-[#070b13] text-rose-400 flex flex-col items-center justify-center text-sm p-4 font-bold select-none gap-2">
        <ShieldAlert className="w-8 h-8 text-rose-500" />
        <p>🔒 Command Security Fault: {panelError}</p>
        <button type="button" onClick={() => window.location.reload()} className="h-10 px-4 bg-slate-900 border border-slate-800 text-white rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer">Retry Core Handshake</button>
      </div>
    );
  }
  // ============================================================================
  // 📊 COMPREHENSIVE RE-ALIGNED FILTER ENGINE MATRICES (NO STATE COLLISIONS)
  // ============================================================================
  // ============================================================================
  // 📊 COMPREHENSIVE RE-ALIGNED FILTER ENGINE MATRICES (NO STATE COLLISIONS)
  // ============================================================================
  const totalStudentsCount = allUsers.filter(u => u.role === "STUDENT").length;
  const totalTeachersCount = allUsers.filter(u => u.role === "TUTOR").length;
  const tutorsList = allUsers.filter(u => u.role === "TUTOR");

  // ✅ FIXED SECTION 8: Safely captures any student with false, missing, or blank verification flags
  const section8UnverifiedParents = allUsers.filter(u =>
    u.role === "STUDENT" &&
    (!u.studentProfile ||
      u.studentProfile.isVerified === false ||
      u.studentProfile.isVerified === undefined ||
      !u.studentProfile.hasOwnProperty('isVerified'))
  );

  // ✅ FIXED SECTION 1: Uses deep defensive safe-guards to prevent undefined object property drops
  const section1UnallocatedStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;

    // Condition A: Parent must be verified by admin call checklist first
    const isVerifiedParent = u.studentProfile.isVerified === true;

    // Condition B: Safe fallback traversal tracking allocation teacher fields cleanly
    const td = u.studentProfile.tuitionDetails || {};
    const hasNoTeacher = !td.assignedTeacherName ||
      td.assignedTeacherName === "No Teacher Assigned Yet" ||
      td.assignedTeacherName.trim() === "";

    return isVerifiedParent && hasNoTeacher;
  });

  // ✅ SEC 2: Tutors who are waiting for credential badges clearance
  const section2UnverifiedTutors = tutorsList.filter(t => !t.tutorProfile?.isVerified);

  // ✅ SEC 3: Commission ledger only contains entries whose continuationStatus is explicitly CONTINUE
  const section3CommissionUnpaidStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    // ✅ FIXED: Removed commission check condition to filter strictly by CONTINUE status parameters only
    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "CONTINUE";
  });


  // ✅ SEC 4: Matched allocation sitting at exactly 0 trial hour ticks
  const section4ZeroDemoStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 0;
  });

  // ✅ SEC 5: Matched allocation sitting at exactly 1 trial hour tick
  const section5OneDemoStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 1;
  });

  // ✅ FIXED SEC 6: Driven strictly by 3 completed demo hours count AND continuationStatus is still PENDING
  const section6ThreeDemosDoneStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 3;
  });

  // ✅ SEC 9: Matched allocation sitting at exactly 2 trial hour ticks
  const section9TwoDemoStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 2;
  });

  // Alias maps satisfying tracking overlay components layout dependencies
  const zeroDemoStudents = section4ZeroDemoStudents;
  const oneDemoStudents = section5OneDemoStudents;
  const twoDemoStudents = section9TwoDemoStudents;
  const trialDoneThreeDemosStudents = section6ThreeDemosDoneStudents;
  const unverifiedTutorsCount = section2UnverifiedTutors.length;
  const unverifiedStudentsCount = section8UnverifiedParents.length;

  // Section 7 Pending booking lead apps metrics counter loop
  let totalPendingUnlockRequests = 0;
  tutorsList.forEach(t => {
    if (t.tutorProfile?.pendingTuitions) totalPendingUnlockRequests += t.tutorProfile.pendingTuitions.length;
  });

  function getInnerTutorDemoTicks(teacherName, targetStudentId) {
    const tutorDoc = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.fullName === teacherName);
    if (!tutorDoc) return 0;
    const matchingTuition = tutorDoc.tutorProfile?.activeTuitions?.find(t => t.studentId === String(targetStudentId));
    return matchingTuition ? (matchingTuition.demoDayCount || 0) : 0;
  }

  function getInnerTutorContinuationStatus(teacherName, targetStudentId) {
    const tutorDoc = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.fullName === teacherName);
    if (!tutorDoc) return "PENDING";
    const matchingTuition = tutorDoc.tutorProfile?.activeTuitions?.find(t => t.studentId === String(targetStudentId));
    return matchingTuition ? (matchingTuition.continuationStatus || "PENDING") : "PENDING";
  }

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans antialiased relative overflow-hidden select-none">

      {/* Top Main branding Header Strip Area */}
      <header className="w-full h-14 bg-slate-900 border-b border-slate-800 px-4 flex items-center justify-between shadow-md shrink-0 sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-1 no-underline">
          <span className="text-base font-black tracking-tight text-white font-sans uppercase">
            DoorStep<span className="text-amber-500">GuruKuL</span>
            <span className="ml-2.5 text-[8px] font-mono font-black uppercase text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded tracking-widest">HQ Admin Panel</span>
          </span>
        </Link>
        <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="h-8 px-3.5 bg-slate-950 border border-slate-800 text-slate-400 hover:text-rose-400 rounded-xl transition text-[10px] font-black uppercase tracking-wider cursor-pointer flex items-center gap-1 font-sans"><LogOut className="w-3 h-3 text-rose-400" /> Sign Out</button>
      </header>

      {/* ============================================================================
          💻 WIDESCREEN SIDEBAR PANEL MULTI-CORES HUB CORRIDORS LAYOUT
          ============================================================================ */}
      <div className="w-full flex flex-grow overflow-hidden relative">

        {/* ✅ EXTRA-WIDE LAPTOP SIDEBAR NAVIGATION PRECISELY ORDERED FROM 1 TO 10 */}
        <nav className="w-72 bg-slate-950 border-r-2 border-slate-850 p-3.5 shrink-0 flex flex-col justify-between overflow-y-auto hidden lg:flex select-none">
          <div className="space-y-1.5">
            <span className="text-[8px] font-mono font-black text-slate-500 block uppercase tracking-widest px-2 pb-1.5">Ordered Systems Registry:</span>

            {/* Tab 1 */}
            <button type="button" onClick={() => setActiveTab("SEC_1")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_1" ? "bg-rose-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Awaiting Allocation</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-rose-400">{section1UnallocatedStudents.length}</span>
            </button>

            {/* Tab 2 */}
            <button type="button" onClick={() => setActiveTab("SEC_2")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_2" ? "bg-purple-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Unverified Tutors</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-purple-400">{unverifiedTutorsCount}</span>
            </button>

            {/* Tab 3 */}
            <button type="button" onClick={() => setActiveTab("SEC_3")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_3" ? "bg-emerald-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Commission Ledgers</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-emerald-400">{section3CommissionUnpaidStudents.length}</span>
            </button>

            {/* Tab 4 */}
            <button type="button" onClick={() => setActiveTab("SEC_4")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_4" ? "bg-slate-800 text-white border-transparent shadow-md" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Demo 0 Logs</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-slate-300">{section4ZeroDemoStudents.length}</span>
            </button>

            {/* Tab 5 */}
            <button type="button" onClick={() => setActiveTab("SEC_5")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_5" ? "bg-slate-800 text-white border-transparent shadow-md" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Demo 1 Logs</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-slate-300">{section5OneDemoStudents.length}</span>
            </button>

            {/* Tab 6 */}
            <button type="button" onClick={() => setActiveTab("SEC_6")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_6" ? "bg-amber-500 text-slate-950 border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Demo 3 Completed</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-slate-400">{section6ThreeDemosDoneStudents.length}</span>
            </button>

            {/* Tab 7 */}
            <button type="button" onClick={() => setActiveTab("SEC_7")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_7" ? "bg-amber-600 text-slate-950 border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Tutor Paid Unlocks</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-amber-400">{totalPendingUnlockRequests}</span>
            </button>

            {/* Tab 8 */}
            <button type="button" onClick={() => setActiveTab("SEC_8")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_8" ? "bg-purple-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Parent Intro Calls</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-purple-400">{unverifiedStudentsCount}</span>
            </button>

            {/* Tab 9 */}
            <button type="button" onClick={() => setActiveTab("SEC_9")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_9" ? "bg-slate-800 text-white border-transparent shadow-md" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Demo 2 Logs</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-amber-500">{section9TwoDemoStudents.length}</span>
            </button>

            {/* Tab 10 */}
            <button type="button" onClick={() => setActiveTab("SEC_10")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_10" ? "bg-blue-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Manual Seed Desk</span>
              <span className="text-[10px] font-mono font-bold text-blue-400">Add+</span>
            </button>

          </div>

          <div className="border-t border-slate-900 pt-3 text-[10px] text-slate-600 font-mono tracking-wide leading-relaxed p-2 text-left">
            📊 Core Context metrics:<br />
            Students: <span className="text-white font-bold">{totalStudentsCount}</span><br />
            Teachers: <span className="text-white font-bold">{totalTeachersCount}</span>
          </div>
        </nav>

        {/* RIGHT FLANK MOUNTED ACTIVE SCREEN INTERFACE CONTAINER PANEL CANVAS */}
        <div className="flex-grow p-4 md:p-6 overflow-y-auto bg-[#070b13] relative">
          {/* ============================================================================
              ⏳ SECTION 1 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_1" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-rose-400 uppercase tracking-widest block">Dashboard View Layer Segment 1</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" /> Verified Backlogs - Awaiting Manual Tutor Allocation ({section1UnallocatedStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Displays client requirements cards that successfully cleared the call checklist but haven't been assigned an instructor yet. Use the sub-form console embedded inside the panels to search, match, and deploy teacher connections.
                </p>
              </div>

              {section1UnallocatedStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">All verified student demands have been assigned an educator.</div>
              ) : (
                <div className="grid grid-cols-1 gap-5">
                  {section1UnallocatedStudents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 shadow-xl flex flex-col justify-between">

                        <div className="space-y-3">
                          <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                            <div>
                              <span className="text-[9px] font-mono text-slate-500 block uppercase font-black">Allotment Index Card #{idx + 1}</span>
                              <h3 className="text-base font-black text-white uppercase tracking-tight pt-0.5">{student.name}</h3>
                            </div>
                            <span className="text-[9px] font-mono font-black bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-amber-400">Awaiting Tutor</span>
                          </div>

                          <div className="flex gap-2">
                            <button type="button" onClick={() => setActiveInspectedStudent(student)} className="h-8 px-4 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-emerald-400 rounded-xl cursor-pointer">👁️ Student Profile</button>
                          </div>
                          <p className="text-[9px] text-slate-500 italic leading-none font-medium">* Purpose of button: Launches detailed popup specs sheet inspect overlay.</p>
                        </div>

                        {/* FAST DIRECT MANUAL ALLOCATION CONSOLE SUB-FORM SLOT FIELDS */}
                        <div className="pt-4 border-t border-slate-800/80 space-y-2.5 font-sans mt-5">
                          <span className="text-[9px] font-mono font-black uppercase tracking-widest text-slate-500 block">Fast Manual Allocation Dispatch Console Fields:</span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="space-y-0.5">
                              <label className="text-[8px] font-mono text-slate-500 uppercase font-black block">Tutor Full Name (Exact Matrix Match) *</label>
                              <input type="text" placeholder="e.g. Vikram Malhotra" className="h-8.5 px-3 bg-slate-950 border border-slate-800 text-xs font-bold rounded-xl focus:outline-none text-white w-full" id={`teacher-${student._id}`} />
                            </div>
                            <div className="space-y-0.5">
                              <label className="text-[8px] font-mono text-slate-500 uppercase font-black block">Demo target Start Date *</label>
                              <input type="text" placeholder="e.g. 20 July" className="h-8.5 px-3 bg-slate-950 border border-slate-800 text-xs font-bold rounded-xl focus:outline-none text-white w-full" id={`demodate-${student._id}`} />
                            </div>
                            <div className="space-y-0.5">
                              <label className="text-[8px] font-mono text-slate-500 uppercase font-black block">Locked Settled monthly Fees *</label>
                              <input type="number" placeholder="₹ Pool Rate Amount" className="h-8.5 px-3 bg-slate-950 border border-slate-800 text-xs font-bold rounded-xl focus:outline-none text-white w-full" id={`fees-${student._id}`} />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 select-none">
                            <button
                              type="button"
                              onClick={() => {
                                const nameVal = document.getElementById(`teacher-${student._id}`).value;
                                const demoVal = document.getElementById(`demodate-${student._id}`).value;
                                const feesVal = document.getElementById(`fees-${student._id}`).value;
                                if (!nameVal.trim() || !demoVal.trim() || !feesVal.trim()) return alert("⚠️ Forms Incomplete: Input parameters required.");

                                setConfirmModal({
                                  show: true,
                                  title: "Deploy Manual Tutor Match Allocation?",
                                  desc: `Purpose of upload: Pairs teacher "${nameVal}" to student "${student.name}" with a locked flat fee of ₹${Number(feesVal)}/mo. This transfers details immediately into the tutor's live dashboard activeTuitions tracking matrix array with 0 trial log hours.`,
                                  onConfirm: async () => {
                                    const res = await fetch("/api/admin/actions?action=MANUAL_ALLOCATE", {
                                      method: "POST",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ studentId: student._id, assignedTeacherName: nameVal.trim(), demoStartDate: demoVal.trim(), settledFees: Number(feesVal) })
                                    });
                                    if (res.ok) window.location.reload();
                                  }
                                });
                              }}
                              className="h-10 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow flex items-center justify-center gap-1 hover:brightness-105"
                            >
                              <Save className="w-3.5 h-3.5" /> <span>Upload Assignment Match &amp; Deploy Demo 0</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setConfirmModal({
                                  show: true,
                                  title: "Delete Student Profile from Storage Completely?",
                                  desc: `Purpose of button: Deletes this parent academic request entry document completely from MongoDB collections. This cannot be undone.`,
                                  onConfirm: async () => {
                                    const res = await fetch(`/api/admin/actions?action=WIPE_STUDENT_COMPLETELY&studentId=${student._id}`, { method: "DELETE" });
                                    if (res.ok) window.location.reload();
                                  }
                                });
                              }}
                              className="h-10 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-600 hover:text-slate-950 text-rose-400 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center gap-1 transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> <span>Delete This Student completely</span>
                            </button>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              🛡️ SECTION 2 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_2" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-purple-400 uppercase tracking-widest block">Dashboard View Layer Segment 2</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" /> Educator Onboarding - Unverified Tutors Backlogs Queue ({unverifiedTutorsCount})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Displays newly registered teachers who require document validation. Click "Tutor Profile" to open credentials summary popup sheets.
                </p>
              </div>

              {unverifiedTutorsCount === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No unverified private educators currently active in system queues.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {allUsers.filter(u => u.role === "TUTOR" && !u.tutorProfile?.isVerified).map((tutor, idx) => {
                    const tp = tutor.tutorProfile || {};
                    return (
                      <div key={tutor._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 shadow-xl flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                            <div className="flex items-center gap-3">
                              <img src={tutor.image || "https://unsplash.com"} alt="avatar" className="w-9 h-9 rounded-xl object-cover border border-slate-800 bg-slate-950" />
                              <div>
                                <h3 className="font-black text-white text-sm uppercase tracking-tight leading-none">{tp.fullName || tutor.name}</h3>
                                <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold pt-1">Audit Status: Verification Pending</span>
                              </div>
                            </div>

                            <button type="button" onClick={() => setActiveInspectedTutor(tutor)} className="h-8 px-3.5 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-amber-500 rounded-xl hover:bg-slate-850 cursor-pointer shadow">👁️ Tutor Profile</button>
                          </div>
                          <p className="text-[9px] text-slate-500 italic leading-none font-medium">* Purpose of button: Launches secure specifications modal popup sheet analyzing qualification parameters context strings.</p>
                        </div>

                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() => {
                            setConfirmModal({
                              show: true,
                              title: "Approve Tutor Credentials Verification?",
                              desc: `Purpose of button: Flags teacher "${tp.fullName || tutor.name}" as verified, granting their profile account visibility live across the discover feeds. This deletes their record from this section backing grid instantly.`,
                              onConfirm: async () => {
                                const res = await fetch("/api/admin/actions?action=TOGGLE_VERIFY_TUTOR", {
                                  method: "POST",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ tutorEmail: tutor.email, currentStatus: false })
                                });
                                if (res.ok) await refreshAdminMasterDatabase();
                              }
                            });
                          }}
                          className="w-full h-11 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition shadow active:scale-98 mt-4"
                        >
                          🛡️ Verified and Delete From This Section
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              💵 SECTION 3 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_3" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-emerald-400 uppercase tracking-widest block">Dashboard View Layer Segment 3</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Revenue Ledger - Ongoing Classes &amp; Commission Pipeline ({section3CommissionUnpaidStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Tracks active monthly continuous contracts whose platform cut invoice has not been collected yet. This tab isolates rows whose continuationStatus equals CONTINUE.
                </p>
              </div>

              {section3CommissionUnpaidStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No outstanding uncollected commission invoices found inside this current billing lifecycle.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {section3CommissionUnpaidStudents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    const td = sp.tuitionDetails || {};
                    const platformCutAmount = Math.round(Number(td.feesAmount || sp.budgetPerHour || 0) * 0.33);

                    const matchedTutorUser = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.fullName === td.assignedTeacherName);
                    const tutorActiveTuitionId = matchedTutorUser?.tutorProfile?.activeTuitions?.find(t => t.studentId === student._id)?._id;

                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 flex flex-col justify-between shadow-2xl relative">
                        <div className="space-y-3">
                          <div className="border-b border-slate-800/60 pb-2.5 flex items-center justify-between gap-1 select-none">
                            <div>
                              <h4 className="text-base font-black text-white tracking-tight uppercase leading-none">{student.name}</h4>
                              <span className="text-[9px] font-mono text-amber-500 block pt-1.5 uppercase font-black">Connected Teacher: {td.assignedTeacherName}</span>
                            </div>

                            <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 px-3 py-1 rounded-xl text-center shrink-0">
                              <span className="text-[8px] font-mono font-black block uppercase leading-none">33% Outstanding Cut</span>
                              <span className="text-xs font-black block pt-0.5">₹{platformCutAmount.toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button type="button" onClick={() => setActiveInspectedStudent(student)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-emerald-400 rounded-xl hover:bg-slate-850 cursor-pointer">Student Profile</button>
                            {matchedTutorUser && (
                              <button type="button" onClick={() => setActiveInspectedTutor(matchedTutorUser)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-amber-400 rounded-xl cursor-pointer">Tutor Profile</button>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={isActionLoading}
                          onClick={() => {
                            setConfirmModal({
                              show: true,
                              title: "Confirm Commission Collection Paid Settlement?",
                              desc: `Purpose of button: Logs that teacher "${td.assignedTeacherName}" has cleared the platform cut invoice of ₹${platformCutAmount} for student "${student.name}". This permanently purges the student profile from storage completely along with cascading all matching inner tutor arrays.`,
                              onConfirm: async () => {
                                const res = await fetch("/api/admin/actions?action=MARK_COMMISSION_PAID", {
                                  method: "POST",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ studentId: student._id, tutorEmail: matchedTutorUser?.email || "", tuitionId: tutorActiveTuitionId || "" })
                                });
                                if (res.ok) {
                                  await fetch(`/api/admin/actions?action=WIPE_STUDENT_COMPLETELY&studentId=${student._id}`, { method: "DELETE" });
                                  await refreshAdminMasterDatabase();
                                }
                              }
                            });
                          }}
                          className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow mt-4 flex items-center justify-center gap-1"
                        >
                          <CheckCircle className="w-4 h-4" /> <span>Commission Paid and Delete Profile Completely</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              👨‍🏫 SECTION 4 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_4" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-slate-400 uppercase tracking-widest block">Dashboard View Layer Segment 4</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-500 animate-pulse" /> Trial Runs - Tutor Assigned &amp; 0 Demo Classes Completed ({section4ZeroDemoStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Tracks fresh allocations where zero trial attendance log marks have been posted by the private instructor yet. Monitor demo date slots to confirm execution.
                </p>
              </div>

              {section4ZeroDemoStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No matched allocations sitting at zero trial log status logs.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {section4ZeroDemoStudents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    const td = sp.tuitionDetails || {};
                    const matchedTutorUser = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.fullName === td.assignedTeacherName);
                    const tutorActiveTuitionId = matchedTutorUser?.tutorProfile?.activeTuitions?.find(t => t.studentId === student._id)?._id;

                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 flex flex-col justify-between shadow-xl">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                            <div>
                              <h4 className="font-black text-white text-base tracking-tight uppercase leading-none">{student.name}</h4>
                              <span className="text-[9px] font-mono text-slate-500 block pt-1.5 uppercase font-bold">Matched Teacher: {td.assignedTeacherName}</span>
                            </div>
                            <span className="text-[9px] font-mono font-black bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-rose-400 shrink-0">0 Demos Completed</span>
                          </div>

                          <div className="flex gap-1.5">
                            <button type="button" onClick={() => setActiveInspectedStudent(student)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-emerald-400 rounded-xl cursor-pointer">Student Profile</button>
                            {matchedTutorUser && (
                              <button type="button" onClick={() => setActiveInspectedTutor(matchedTutorUser)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-amber-400 rounded-xl cursor-pointer">Tutor Profile</button>
                            )}
                          </div>

                          <div className="text-xs space-y-1 text-slate-400 select-none bg-slate-950 p-3 border border-slate-800 rounded-xl font-mono">
                            <p><span className="text-slate-500 font-bold font-sans">🗓️ Target Demo Date:</span> {td.demoStartDate || "Coordinated"}</p>
                          </div>
                        </div>

                        {/* Cascade tracking drop buttons links */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-slate-800/60 font-sans mt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Student Profile from Storage Completely?",
                                desc: `Purpose of button: Completely purges client parent request record "${student.name}" from MongoDB clusters and pulls their elements out from any matching tutor documentation lists.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=WIPE_STUDENT_COMPLETELY&studentId=${student._id}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-600 hover:text-slate-950 text-rose-400 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> <span>Delete Student Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Tuition and Reset Row Defaults?",
                                desc: `Purpose of button: Disconnects teacher "${td.assignedTeacherName}" from this slot, resetting the student requirements file context back to default templates and pulling the entry out from the tutor arrays.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=RESET_TUITION_DETAILS&studentId=${student._id}&tutorEmail=${matchedTutorUser?.email || ""}&tuitionId=${tutorActiveTuitionId || ""}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition-all flex items-center justify-center"
                          >
                            ❌ Cancel Tuition Row
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              👨‍🏫 SECTION 5 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_5" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-amber-400 uppercase tracking-widest block">Dashboard View Layer Segment 5</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" /> Trial Runs - Tutor Assigned &amp; Given 1 Demo Class ({section5OneDemoStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Monitors active tuition lines where the private educator has successfully logged exactly 1 attendance trial class hour. Track customer feedback through communication lines.
                </p>
              </div>

              {section5OneDemoStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No matching allocations currently logged at exactly 1 demo hour.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {section5OneDemoStudents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    const td = sp.tuitionDetails || {};
                    const matchedTutorUser = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.fullName === td.assignedTeacherName);
                    const tutorActiveTuitionId = matchedTutorUser?.tutorProfile?.activeTuitions?.find(t => t.studentId === student._id)?._id;

                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 flex flex-col justify-between shadow-xl">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                            <div>
                              <h4 className="font-black text-white text-base tracking-tight uppercase leading-none">{student.name}</h4>
                              <span className="text-[9px] font-mono text-slate-500 block pt-1.5 uppercase font-bold">Assigned Teacher: {td.assignedTeacherName}</span>
                            </div>
                            <span className="text-[9px] font-mono font-black bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-amber-400 shrink-0">1 Demo Posted</span>
                          </div>

                          <div className="flex gap-1.5">
                            <button type="button" onClick={() => setActiveInspectedStudent(student)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-emerald-400 rounded-xl cursor-pointer">👁️ Student Profile</button>
                            {matchedTutorUser && (
                              <button type="button" onClick={() => setActiveInspectedTutor(matchedTutorUser)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-amber-400 rounded-xl cursor-pointer">👨‍🏫 Tutor Profile</button>
                            )}
                          </div>

                          <div className="text-xs space-y-1 text-slate-400 select-none bg-slate-950 p-3 border border-slate-800 rounded-xl font-mono">
                            <p><span className="text-slate-500 font-bold font-sans">🗓️ Trial Demo Start Date:</span> {td.demoStartDate || "N/A"}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-slate-800/60 font-sans mt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Student Profile from Storage Completely?",
                                desc: `Purpose of button: Wipes this student documentation profile entry completely from cloud memory tables along with running cascading deletion scripts on tutor arrays.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=WIPE_STUDENT_COMPLETELY&studentId=${student._id}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-600 hover:text-slate-950 text-rose-400 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> <span>Delete Student Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Tuition and Reset Row Defaults?",
                                desc: `Purpose of button: Disconnects teacher "${td.assignedTeacherName}" from this slot, resetting the student requirements file context back to default templates and pulling the entry out from the tutor arrays.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=RESET_TUITION_DETAILS&studentId=${student._id}&tutorEmail=${matchedTutorUser?.email || ""}&tuitionId=${tutorActiveTuitionId || ""}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition-all flex items-center justify-center"
                          >
                            ❌ Cancel Tuition Row
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              👨‍🏫 SECTION 9 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_9" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase tracking-widest block">Dashboard View Layer Segment 9</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" /> Trial Runs - Tutor Assigned &amp; Given 2 Demo Classes ({section9TwoDemoStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Monitors active tuition lines where exactly 2 trial demo session classes have been clocked. Almost ready for final monthly commitment choices.
                </p>
              </div>

              {section9TwoDemoStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No matching allocations currently logged at exactly 2 demo hours.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {section9TwoDemoStudents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    const td = sp.tuitionDetails || {};
                    const matchedTutorUser = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.fullName === td.assignedTeacherName);
                    const tutorActiveTuitionId = matchedTutorUser?.tutorProfile?.activeTuitions?.find(t => t.studentId === student._id)?._id;

                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 flex flex-col justify-between shadow-xl">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                            <div>
                              <h4 className="font-black text-white text-base tracking-tight uppercase leading-none">{student.name}</h4>
                              <span className="text-[9px] font-mono text-slate-500 block pt-1.5 uppercase font-bold">Assigned Teacher: {td.assignedTeacherName}</span>
                            </div>
                            <span className="text-[9px] font-mono font-black bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-amber-500 shrink-0">2 Demos Posted</span>
                          </div>

                          <div className="flex gap-1.5">
                            <button type="button" onClick={() => setActiveInspectedStudent(student)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-emerald-400 rounded-xl cursor-pointer">👁️ Student Profile</button>
                            {matchedTutorUser && (
                              <button type="button" onClick={() => setActiveInspectedTutor(matchedTutorUser)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-amber-400 rounded-xl cursor-pointer">👨‍🏫 Tutor Profile</button>
                            )}
                          </div>

                          <div className="text-xs space-y-1 text-slate-400 select-none bg-slate-950 p-3 border border-slate-800 rounded-xl font-mono">
                            <p><span className="text-slate-500 font-bold font-sans">🗓️ Trial Demo Start Date:</span> {td.demoStartDate || "N/A"}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-slate-800/60 font-sans mt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Student Profile from Storage Completely?",
                                desc: `Purpose of button: Wipes this student documentation profile entry completely from cloud memory tables along with running cascading deletion scripts on tutor arrays.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=WIPE_STUDENT_COMPLETELY&studentId=${student._id}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-600 hover:text-slate-950 text-rose-400 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> <span>Delete Student Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Tuition and Reset Row Defaults?",
                                desc: `Purpose of button: Disconnects teacher "${td.assignedTeacherName}" from this slot, resetting the student requirements file context back to default templates and pulling the entry out from the tutor arrays.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=RESET_TUITION_DETAILS&studentId=${student._id}&tutorEmail=${matchedTutorUser?.email || ""}&tuitionId=${tutorActiveTuitionId || ""}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition-all flex items-center justify-center"
                          >
                            ❌ Cancel Tuition Row
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              📣 SECTION 6 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_6" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase tracking-widest block">Dashboard View Layer Segment 6</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" /> Trial Runs - 3 Demos Completed Only ({section6ThreeDemosDoneStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Displays allocations driven strictly by the rule that exactly 3 demo days are finished, independent of whether the tutor selects continue or drop. This monitors the backlog state before formal submission logs.
                </p>
              </div>

              {section6ThreeDemosDoneStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No matched allocations sitting at exactly 3 trial completed logs.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {section6ThreeDemosDoneStudents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    const td = sp.tuitionDetails || {};
                    const matchedTutorUser = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.fullName === td.assignedTeacherName);
                    const tutorActiveTuitionId = matchedTutorUser?.tutorProfile?.activeTuitions?.find(t => t.studentId === student._id)?._id;

                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 flex flex-col justify-between shadow-xl">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start border-b border-slate-800 pb-2">
                            <div>
                              <h4 className="font-black text-white text-base tracking-tight uppercase leading-none">{student.name}</h4>
                              <span className="text-[9px] font-mono text-slate-500 block pt-1.5 uppercase font-bold">Assigned Teacher: {td.assignedTeacherName}</span>
                            </div>
                            <span className="text-[9px] font-mono font-black bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-amber-400 shrink-0">3 Demos Complete</span>
                          </div>

                          <div className="flex gap-1.5">
                            <button type="button" onClick={() => setActiveInspectedStudent(student)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-emerald-400 rounded-xl cursor-pointer">👁️ Student Profile</button>
                            {matchedTutorUser && (
                              <button type="button" onClick={() => setActiveInspectedTutor(matchedTutorUser)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-amber-400 rounded-xl cursor-pointer">👨‍🏫 Tutor Profile</button>
                            )}
                          </div>

                          <div className="text-xs space-y-1 text-slate-400 select-none bg-slate-950 p-3 border border-slate-800 rounded-xl font-mono">
                            <p><span className="text-slate-500 font-bold">🗓️ Trial Commencement Date:</span> {td.demoStartDate || "N/A"}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-slate-800/60 font-sans mt-4">
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Student Profile from Storage Completely?",
                                desc: `Purpose of button: Wipes this student documentation profile entry completely from cloud memory tables along with running cascading deletion scripts on tutor arrays.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=WIPE_STUDENT_COMPLETELY&studentId=${student._id}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-600 hover:text-slate-950 text-rose-400 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center transition-all"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> <span>Delete Student Profile</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Tuition and Reset Row Defaults?",
                                desc: `Purpose of button: Disconnects teacher "${td.assignedTeacherName}" from this slot, resetting the student requirements file context back to default templates and pulling the entry out from the tutor arrays.`,
                                onConfirm: async () => {
                                  const res = await fetch(`/api/admin/actions?action=RESET_TUITION_DETAILS&studentId=${student._id}&tutorEmail=${matchedTutorUser?.email || ""}&tuitionId=${tutorActiveTuitionId || ""}`, { method: "DELETE" });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition-all flex items-center justify-center"
                          >
                            ❌ Cancel Tuition Row
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              ⏳ SECTION 7 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_7" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase tracking-widest block">Dashboard View Layer Segment 7</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" /> Booking Applications - Paid Tutor Pending Requests ({totalPendingUnlockRequests})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Monitors premium tutor checkout actions where exactly ₹5 token fees were cleared. Approve to activate student dashboard profiles or reject to return leads back into discover marketplace lists.
                </p>
              </div>

              {totalPendingUnlockRequests === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No paid booking requests waiting in administrative filters.</div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {tutorsList.filter(t => t.tutorProfile?.pendingTuitions?.length > 0).map((tutor) => {
                    const tp = tutor.tutorProfile || {};
                    return tp.pendingTuitions.map((pendingItem, index) => {
                      const matchingStudentObjDoc = allUsers.find(u => u.role === "STUDENT" && u._id === pendingItem.studentId);

                      return (
                        <div key={pendingItem._id || index} className="bg-[#0b1320] border-2 border-amber-500/20 rounded-[22px] p-5 shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                          <div className="space-y-2 text-left">
                            <div className="flex flex-wrap items-center gap-2 select-none">
                              <span className="text-[8px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded border bg-amber-500/10 border-amber-500/30 text-amber-400">₹5 Token Verified</span>
                              <h4 className="text-sm font-black text-white uppercase tracking-tight">Tutor Full Name: {tp.fullName || tutor.name}</h4>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-700 hidden lg:block" />
                              <p className="text-xs font-bold text-slate-300">Target Parent: <span className="text-white uppercase font-black underline">{pendingItem.parentName}</span></p>
                            </div>

                            <div className="flex gap-2 pt-1 select-none">
                              <button type="button" onClick={() => setActiveInspectedTutor(tutor)} className="h-7 px-2.5 bg-slate-950 border border-slate-800 text-[9px] font-black uppercase text-amber-400 rounded-lg cursor-pointer">👁️ Tutor Profile</button>
                              {matchingStudentObjDoc && (
                                <button type="button" onClick={() => setActiveInspectedStudent(matchingStudentObjDoc)} className="h-7 px-2.5 bg-slate-950 border border-slate-800 text-[9px] font-black uppercase text-emerald-400 rounded-lg cursor-pointer">👁️ Student Profile</button>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2 font-sans shrink-0 w-full lg:w-auto">
                            <button
                              type="button"
                              disabled={isActionLoading}
                              onClick={() => {
                                setConfirmModal({
                                  show: true,
                                  title: "Approve Paid Booking Match Application?",
                                  desc: `Purpose of button: Formally assigns teacher "${tp.fullName}" to parent "${pendingItem.parentName}". This removes the record from pending rows and opens parent dashboard parameters context strings.`,
                                  onConfirm: async () => {
                                    try {
                                      setIsActionLoading(true);
                                      const res = await fetch("/api/admin/actions?action=APPROVE_PENDING_REQUEST", {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ tutorEmail: tutor.email, pendingItem: pendingItem })
                                      });
                                      if (res.ok) await refreshAdminMasterDatabase();
                                    } catch (e) { } finally { setIsActionLoading(false); }
                                  }
                                });
                              }}
                              className="h-11 px-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow cursor-pointer transition-all active:scale-95 text-center flex items-center"
                            >
                              Approve Match
                            </button>

                            <button
                              type="button"
                              disabled={isActionLoading}
                              onClick={() => {
                                setConfirmModal({
                                  show: true,
                                  title: "Reject Tutor Booking Application?",
                                  desc: `Purpose of button: Rejects request and returns student "${pendingItem.parentName}" back onto public marketplace discovery explorer feeds.`,
                                  onConfirm: async () => {
                                    try {
                                      setIsActionLoading(true);
                                      const res = await fetch("/api/admin/actions?action=REJECT_PENDING_REQUEST", {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ tutorEmail: tutor.email, pendingItemId: pendingItem._id, studentId: pendingItem.studentId })
                                      });
                                      if (res.ok) await refreshAdminMasterDatabase();
                                    } catch (e) { } finally { setIsActionLoading(false); }
                                  }
                                });
                              }}
                              className="h-11 px-4 bg-slate-950 border border-slate-800 text-rose-400 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer hover:bg-slate-850 transition-all active:scale-95 text-center flex items-center"
                            >
                              Reject Request
                            </button>
                          </div>
                        </div>
                      );
                    });
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              📞 SECTION 8 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_8" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-purple-400 uppercase tracking-widest block">Dashboard View Layer Segment 8</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" /> Parent Onboarding - Introductory Call Checklist Queue ({unverifiedStudentsCount})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Lists new parent registrations. Dial numbers to make them familiar with Doorstep Gurukul matching processes, then click verify to move them to Section 1 allocation rows.
                </p>
              </div>

              {section8UnverifiedParents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No unverified parent profiles sitting in current checklist queues.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {section8UnverifiedParents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-700 rounded-[22px] p-5 space-y-4 shadow-2xl flex flex-col justify-between">

                        <div className="space-y-3 text-left">
                          <div className="border-b border-slate-800/60 pb-2 flex justify-between items-start select-none">
                            <div>
                              <h4 className="font-black text-white text-base tracking-tight uppercase">{student.name}</h4>
                              <span className="text-[8px] font-mono text-slate-500 block pt-1 uppercase">Pending Introductory Call Setup</span>
                            </div>
                            <button type="button" onClick={() => setActiveInspectedStudent(student)} className="h-8 px-3 bg-slate-950 border border-slate-800 text-[10px] font-black uppercase text-emerald-400 rounded-xl hover:bg-slate-850 cursor-pointer shadow">👁️ Student Profile</button>
                          </div>
                          <p className="text-[9px] text-slate-500 italic leading-none select-none">* Purpose of button: Launches popup screen panel inspecting parent parameters context strings.</p>
                        </div>

                        {/* DIRECT ACTION PIPELINE CONTROLLERS WITH EXPLICIT PURPOSES */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-slate-800/60 font-sans select-none mt-2">

                          {/* 1. THE FIXED VERIFICATION BADGE TRIGGER */}
                          <button
                            type="button"
                            disabled={isActionLoading}
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Mark Student Profile Account Verified?",
                                desc: `Purpose of button: Confirms your introduction call is complete for parent "${sp.parentName || student.name}". This flags verify true, moves them over to Section 1 allocation boards, and refreshes the database views instantly.`,
                                // ✅ UPDATED ONCONFIRM HANDLER INSIDE THE SECTION 8 VERIFY BUTTON:
                                onConfirm: async () => {
                                  try {
                                    setIsActionLoading(true);

                                    // 📡 Targets the new separate dedicated API endpoint file route instead of the cluttered actions hub
                                    const res = await fetch("/api/admin/verify-student", {
                                      method: "POST",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ studentId: student._id })
                                    });

                                    if (res.ok) {
                                      // Re-hydrates your laptop dashboard arrays instantly when the server sends the 200 OK signal
                                      await refreshAdminMasterDatabase();
                                    } else {
                                      const errData = await res.json();
                                      alert(`Validation Failure: ${errData.error || "Check backend console."}`);
                                    }
                                  } catch (e) {
                                    console.error("Network error on dedicated dispatcher:", e);
                                  } finally {
                                    setIsActionLoading(false);
                                  }
                                }

                              });
                            }}
                            className="h-10 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition shadow flex items-center justify-center"
                          >
                            🛡️ Verify and Move to Section 1
                          </button>

                          {/* 2. THE STORAGE PURGE KILL-SWITCH ROUTINE */}
                          <button
                            type="button"
                            disabled={isActionLoading}
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Delete Student Profile from Storage Completely?",
                                desc: `Purpose of button: Permanently purges parent record document "${student.name}" from MongoDB Atlas cluster databases. This action completely deletes them from storage, runs cascade drops on tutor entries, and cannot be undone.`,
                                onConfirm: async () => {
                                  try {
                                    setIsActionLoading(true);
                                    const res = await fetch(`/api/admin/actions?action=WIPE_STUDENT_COMPLETELY&studentId=${student._id}`, {
                                      method: "DELETE"
                                    });
                                    if (res.ok) {
                                      await refreshAdminMasterDatabase();
                                    } else {
                                      alert("Failed to execute storage purge routine.");
                                    }
                                  } catch (e) { } finally { setIsActionLoading(false); }
                                }
                              });
                            }}
                            className="h-10 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-600 hover:text-slate-950 text-rose-400 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> <span>Delete Student Profile</span>
                          </button>

                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* ============================================================================
              🏡 SECTION 10 LAYOUT WORKSPACE VIEW CANVAS
              ============================================================================ */}
          {activeTab === "SEC_10" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-blue-400 uppercase tracking-widest block">Dashboard View Layer Segment 10</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> Manual Upload Registry Desk - Offline Client Backlog Stream
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Dedicated specifically for offline parents who are completely unable to navigate tech interfaces or register student credentials themselves. Tap the trigger action button below to spin up an interactive form container and seed raw data maps.
                </p>
              </div>

              <div className="p-10 bg-slate-950 border-2 border-dashed border-slate-850 rounded-[28px] flex flex-col items-center text-center space-y-4 shadow-xl">
                <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-amber-500 text-xl shadow">📁</div>
                <div className="space-y-1">
                  <p className="text-xs font-black text-white uppercase tracking-wider">Manual Student Shadow Enrollment Portal Launcher</p>
                  <p className="text-[11px] text-slate-500 max-w-sm mx-auto leading-relaxed">Inject parent demand records directly onto active teacher exploration registry feeds without requiring an external registration action from household clients.</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowSeedModal(true);
                  }}
                  className="h-11 px-5 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow-lg hover:brightness-105 transition"
                >
                  🚀 Add New Student Button
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
      {/* ============================================================================
          📝 SECTION 10 MODAL OVERLAY SHEET DESIGN CONTAINER
          ============================================================================ */}
      {showSeedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 overflow-y-auto max-h-[92vh] font-sans animate-in zoom-in-95 duration-200">

            <div className="flex items-center justify-between border-b border-slate-800 pb-3 gap-2">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono font-black text-slate-500 uppercase block tracking-wider leading-none">Section 10 Shadow Generation Console</span>
                <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5"><UserCheck className="w-4 h-4 text-amber-500" /> Add New Shadow Student Profile</h3>
              </div>
              <button type="button" onClick={() => setShowSeedModal(false)} className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-400 hover:text-white border border-slate-700 bg-slate-850 px-2.5 h-8 rounded-xl cursor-pointer transition shadow">Go to Dashboard</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Parent Full Name *</label><input type="text" value={seedName} onChange={(e) => setSeedName(e.target.value)} placeholder="e.g. Ramesh Kumar" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Calling Number *</label><input type="text" value={seedCalling} onChange={(e) => setSeedCalling(e.target.value)} placeholder="10-Digit Mobile String" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">WhatsApp Number (Optional)</label><input type="text" value={seedWhatsapp} onChange={(e) => setSeedWhatsapp(e.target.value)} placeholder="Blank defaults to calling" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Select Target Class *</label><select value={seedGrade} onChange={(e) => setSeedGrade(e.target.value)} className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer">{standardGradeOptions.map((o, k) => (<option key={k} value={o === 'LKG' ? -1 : o === 'UKG' ? 0 : o === 'Other' ? 99 : o}>Class {o}</option>))}</select></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Educational Board *</label><select value={seedBoard} onChange={(e) => setSeedBoard(e.target.value)} className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer">{institutionalBoards.map((b, k) => (<option key={k} value={b}>{b}</option>))}</select></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Current Registry School Name</label><input type="text" value={seedSchool} onChange={(e) => setSeedSchool(e.target.value)} placeholder="e.g. Kendriya Vidyalaya Academy" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Required Subjects (comma-separated) *</label><input type="text" value={seedSubjects} onChange={(e) => setSeedSubjects(e.target.value)} placeholder="e.g. Mathematics, Physics" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Monthly Budget Allocation (₹) *</label><input type="number" value={seedBudget} onChange={(e) => setSeedBudget(e.target.value)} placeholder="e.g. 5000" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Target Area Sector Hub *</label><select value={seedArea} onChange={(e) => setSeedArea(e.target.value)} className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer">{regionalHubAreas.map((a, k) => (<option key={k} value={a}>{a}</option>))}</select></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Complete Address Coordinates *</label><input type="text" value={seedAddress} onChange={(e) => setSeedAddress(e.target.value)} placeholder="Sector, House No" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Landmark Reference Point *</label><input type="text" value={seedLandmark} onChange={(e) => setSeedLandmark(e.target.value)} placeholder="Near Temple / Park" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Strategy Formats Mode *</label><select value={seedOffline} onChange={(e) => setSeedIsOffline(e.target.value)} className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-emerald-400 font-bold focus:outline-none cursor-pointer"><option value="true">🏡 PHYSICAL OFFLINE HOME TUITION</option><option value="false">💻 LIVE DIGITAL ONLINE SESSIONS</option></select></div>
              <div className="sm:col-span-2"><label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Extra Requirements / Timing Notes</label><input type="text" value={seedExtra} onChange={(e) => setSeedExtra(e.target.value)} placeholder="e.g. Classes after 5 PM" className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none" /></div>
            </div>

            <button
              type="button"
              disabled={isActionLoading || !seedName.trim() || !seedCalling.trim() || !seedAddress.trim()}
              onClick={async () => {
                try {
                  setIsActionLoading(true);
                  const uploadSeed = await fetch("/api/admin/actions?action=ADMIN_SEED_STUDENT", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ parentName: seedName, callingNumber: seedCalling, whatsappNumber: seedWhatsapp, grade: seedGrade, boardName: seedBoard, schoolName: seedSchool, subjectsRequired: seedSubjects, budgetPerHour: seedBudget, address: seedAddress, landmark: seedLandmark, area: seedArea, extraRequirement: seedExtra, isOffline: seedOffline === "true" })
                  });
                  if (uploadSeed.ok) {
                    setShowSeedModal(false);
                    setSeedName(""); setSeedCalling(""); setSeedAddress(""); setSeedSubjects(""); setSeedBudget(""); setSeedLandmark(""); setSeedSchool(""); setSeedExtra("");
                    await refreshAdminMasterDatabase();
                    alert("🎉 Success: Shadow student record generated and pushed live to explore feeds!");
                  } else {
                    const parsedErr = await uploadSeed.json();
                    alert(`⚠️ Seeding Failure: ${parsedErr.error || "Check validation constraints."}`);
                  }
                } catch (e) { } finally { setIsActionLoading(false); }
              }}
              className="w-full h-11 bg-gradient-to-r from-amber-500 to-orange-400 disabled:opacity-40 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl transition shadow active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4 stroke-[2.5]" />
              <span>{isActionLoading ? "Uploading parameters..." : "Upload Student to Section 10 Feed"}</span>
            </button>

          </div>
        </div>
      )}
      {/* ============================================================================
          ⚡ STABLE STANDALONE OVERLAY DATA INSPECTION POPUP WINDOWS
          ============================================================================ */}

      {/* REUSABLE SHEET A: DEEP DATA LOOKUPS FOR MAP-VETTED TUTOR REGISTER SHEETS */}
      {activeInspectedTutor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-md bg-slate-900 border-2 border-slate-700 p-5 rounded-3xl shadow-2xl relative space-y-4 overflow-y-auto max-h-[85vh] font-sans animate-in zoom-in-95">
            <button type="button" onClick={() => setActiveInspectedTutor(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white transition cursor-pointer"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5 shadow" /></button>
            <div className="border-b border-slate-800 pb-2"><h3 className="text-xs font-mono font-black text-amber-500 uppercase tracking-widest">👨‍🏫 Detailed Educator Profile Specifications</h3></div>

            <div className="space-y-2 text-xs text-slate-300 font-sans">
              <p><span className="text-slate-500 font-bold">Full Registry Name:</span> <span className="text-white font-black text-sm uppercase">{activeInspectedTutor.tutorProfile?.fullName || activeInspectedTutor.name}</span></p>
              <p>
                <span className="text-slate-500 font-bold">Is Verified Badged:</span>{" "}
                <span className={activeInspectedTutor.tutorProfile?.isVerified ? "text-purple-400 font-bold" : "text-slate-500 font-bold"}>
                  {activeInspectedTutor.tutorProfile?.isVerified ? "YES VERIFIED" : "PENDING AUDIT"}
                </span>
              </p>
              <p><span className="text-slate-500 font-bold">Gender Identity:</span> {activeInspectedTutor.tutorProfile?.gender || "MALE"}</p>
              <p><span className="text-slate-500 font-bold">Highest Qualification:</span> <span className="text-amber-400 font-bold">{activeInspectedTutor.tutorProfile?.highestQualification || "N/A"}</span></p>
              <p><span className="text-slate-500 font-bold">School Teaching Name:</span> {activeInspectedTutor.tutorProfile?.schoolTeachingName || "Private Practice"}</p>
              <p><span className="text-slate-500 font-bold">Class Range Scope:</span> Class {activeInspectedTutor.tutorProfile?.classRangeFrom || 0} to Class {activeInspectedTutor.tutorProfile?.classRangeTo || 0}</p>
              <p><span className="text-slate-500 font-bold">Subjects Competency:</span> {activeInspectedTutor.tutorProfile?.subjects?.join(", ") || "General Study"}</p>
              <p><span className="text-slate-500 font-bold">Preferred Hub Sectors:</span> {activeInspectedTutor.tutorProfile?.area} ({activeInspectedTutor.tutorProfile?.preferredAreas?.join(", ") || "All"})</p>
              <p><span className="text-slate-500 font-bold">Aadhaar Card Reference:</span> {activeInspectedTutor.tutorProfile?.aadhaarNumber || "Not Available"}</p>
              <p className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 font-medium leading-normal">&ldquo;{activeInspectedTutor.tutorProfile?.description || "No bio summary listed."}&rdquo;</p>

              {/* CV verification thumbnails loop hook checks */}
              {activeInspectedTutor.tutorProfile?.cvImageLinks && activeInspectedTutor.tutorProfile.cvImageLinks.length > 0 ? (
                <div className="space-y-1 pt-1">
                  <span className="text-slate-500 font-mono text-[8px] uppercase font-black block">Attached CV Scanned Pages Check: YES GIVEN</span>
                  <div className="flex flex-wrap gap-2">
                    {activeInspectedTutor.tutorProfile.cvImageLinks.map((url, i) => (
                      <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-lg overflow-hidden block relative group shadow"><img src={url} alt="cv scan" className="w-full h-full object-cover group-hover:opacity-30" /><div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 font-mono text-[8px] font-black text-white">VIEW</div></a>
                    ))}
                  </div>
                </div>
              ) : <span className="text-slate-600 font-mono text-[8px] uppercase font-black block pt-1">Attached CV Scanned Pages Check: NOT GIVEN</span>}

              {/* Required specific cross-dashboard aggregation parameters nodes counters */}
              <div className="grid grid-cols-2 gap-2 pt-2 text-[9px] font-mono font-black uppercase text-slate-400">
                <div className="bg-slate-950 p-2 border border-slate-800 rounded-xl">No. of Active Tuitions: {activeInspectedTutor.tutorProfile?.activeTuitions?.filter(t => getInnerTutorContinuationStatus(activeInspectedTutor.tutorProfile.fullName, t.studentId) === 'CONTINUE').length || 0}</div>
                <div className="bg-slate-950 p-2 border border-slate-800 rounded-xl">No. of Pending Tuitions: {activeInspectedTutor.tutorProfile?.pendingTuitions?.length || 0}</div>
                <div className="bg-slate-950 p-2 border border-slate-800 rounded-xl text-orange-400">Commission Unpaid: {activeInspectedTutor.tutorProfile?.activeTuitions?.filter(t => !t.isCommissionPaid).length || 0}</div>
                <div className="bg-slate-950 p-2 border border-slate-800 rounded-xl text-amber-500">Demo Period Count: {activeInspectedTutor.tutorProfile?.activeTuitions?.filter(t => getInnerTutorContinuationStatus(activeInspectedTutor.tutorProfile.fullName, t.studentId) === 'PENDING').length || 0}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1 font-sans select-none">
              <a href={`tel:${activeInspectedTutor.tutorProfile?.mobileNumber}`} className="h-10 bg-slate-950 border border-slate-800 hover:bg-slate-850 text-white font-black uppercase text-[11px] rounded-xl flex items-center justify-center gap-1.5 no-underline"><Phone className="w-3 h-3 text-amber-500" /> Direct Call Teacher</a>
              <a href={`https://wa.me{activeInspectedTutor.tutorProfile?.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="h-10 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 font-black uppercase text-[11px] rounded-xl flex items-center justify-center gap-1.5 no-underline"><MessageSquare className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp Message</a>
            </div>
          </div>
        </div>
      )}

      {/* REUSABLE SHEET B: DEEP DATA LOOKUPS FOR MAP-VETTED PARENT REGISTER REQUESTS */}
      {activeInspectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-md bg-slate-900 border-2 border-slate-700 p-5 rounded-3xl shadow-2xl relative space-y-4 overflow-y-auto max-h-[85vh] font-sans animate-in zoom-in-95">
            <button type="button" onClick={() => setActiveInspectedStudent(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white transition pointer-events-auto"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5 shadow" /></button>
            <div className="border-b border-slate-800 pb-2"><h3 className="text-xs font-mono font-black text-emerald-400 uppercase tracking-widest">🎒 Detailed Client Parent Request Specs</h3></div>

            <div className="space-y-2 text-xs text-slate-300 font-sans">
              <p><span className="text-slate-500 font-bold">Parent Full Name:</span> <span className="text-white font-black uppercase">{activeInspectedStudent.studentProfile?.parentName || activeInspectedStudent.name}</span></p>
              <p><span className="text-slate-500 font-bold">Onboarding Verification Status:</span> <span className={activeInspectedStudent.studentProfile?.isVerified ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>{activeInspectedStudent.studentProfile?.isVerified ? "VERIFIED ACCOUNT" : "UNVERIFIED NEW ACCOUNT"}</span></p>
              <p><span className="text-slate-500 font-bold">Target Grade Stream:</span> Class {activeInspectedStudent.studentProfile?.grade || 10} ({activeInspectedStudent.studentProfile?.boardName || "CBSE"})</p>
              <p><span className="text-slate-500 font-bold">Enrolled School Log:</span> {activeInspectedStudent.studentProfile?.schoolName || "Private Mode"}</p>
              <p><span className="text-slate-500 font-bold">Required Subjects List:</span> {Array.isArray(activeInspectedStudent.studentProfile?.subjectsRequired) ? activeInspectedStudent.studentProfile.subjectsRequired.join(", ") : "General Matrix"}</p>
              <p><span className="text-slate-500 font-bold">Preferred Mentor Gender:</span> {activeInspectedStudent.studentProfile?.preferredGender || "ANY"}</p>
              <p><span className="text-slate-500 font-bold">Class Format Strategy:</span> {activeInspectedStudent.studentProfile?.isOffline ? "🏡 PHYSICAL OFFLINE HOME CLASS" : "💻 LIVE ONLINE DIGITAL CLASS"}</p>
              <p><span className="text-slate-500 font-bold">Stated Monthly Budget:</span> ₹{(activeInspectedStudent.studentProfile?.budgetPerHour || 0).toLocaleString()}/mo</p>
              <p><span className="text-slate-500 font-bold">Core Sector Hub Location:</span> {activeInspectedStudent.studentProfile?.area || "City 1"}</p>
              <p><span className="text-slate-500 font-bold">Physical Address Coordinates:</span> {activeInspectedStudent.studentProfile?.address}</p>
              <p><span className="text-slate-500 font-bold">Landmark Reference Spot:</span> {activeInspectedStudent.studentProfile?.landmark || "N/A"}</p>
              {activeInspectedStudent.studentProfile?.extraRequirement && (
                <p className="p-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-400 font-medium leading-normal"><span className="text-amber-400 font-bold block text-[8px] font-mono uppercase leading-none mb-1">Extra Requirements Summary Note:</span>&ldquo;{activeInspectedStudent.studentProfile.extraRequirement}&rdquo;</p>
              )}
            </div>

            {/* DIRECT ACTION TELE-COMMUNICATION CALL PATH LINK CONTROLLERS */}
            <div className="grid grid-cols-2 gap-2.5 pt-1.5 font-sans select-none">
              <a href={`tel:${activeInspectedStudent.studentProfile?.callingNumber}`} className="h-10 bg-slate-950 border border-slate-800 hover:bg-slate-850 text-white font-black uppercase text-[11px] rounded-xl flex items-center justify-center gap-1.5 no-underline shadow-sm"><Phone className="w-3 h-3 text-emerald-400" /> Dial Parent</a>
              <a href={`https://wa.me{activeInspectedStudent.studentProfile?.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="h-10 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 font-black uppercase text-[11px] rounded-xl flex items-center justify-center gap-1.5 no-underline shadow-sm"><MessageSquare className="w-3.5 h-3.5 text-emerald-400" /> Send WhatsApp</a>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================================
          ⚡ Master SECURITY SAFETY ACTION CONSOLIDATED OVERLAY INTERCEPTOR MODAL
          ============================================================================ */}
      {confirmModal.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm select-none text-center animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border-2 border-slate-700 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans animate-in zoom-in-95">
            <div className="w-11 h-11 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl flex items-center justify-center mx-auto"><AlertTriangle className="w-5 h-5 animate-pulse" /></div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white uppercase tracking-wider block">{confirmModal.title}</h3>
              <p className="text-xs text-slate-400 leading-normal font-semibold p-1">{confirmModal.desc}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1 select-none">
              <button
                type="button"
                onClick={async () => {
                  setConfirmModal(prev => ({ ...prev, show: false }));
                  if (confirmModal.onConfirm) await confirmModal.onConfirm();
                }}
                className="h-11 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer transition shadow"
              >
                Yes, Execute Action
              </button>
              <button type="button" onClick={() => setConfirmModal(prev => ({ ...prev, show: false }))} className="h-11 bg-slate-800 text-white font-black text-xs uppercase tracking-wider rounded-xl border border-slate-700 hover:bg-slate-700 cursor-pointer">No, Cancel</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
