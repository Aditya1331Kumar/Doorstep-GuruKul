

"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
// ✅ FIXED: Centralized cascading syllabus dictionary repository imported unconditionally
import { MASTER_ACADEMIC_DICTIONARY } from "@/lib/academicDictionary";

import {
  User, LogOut, PhoneCall, IndianRupee, Radio, ShieldCheck, Sparkles, Grid, X, CheckCircle,
  PlusCircle, BookOpen, Layers, ClipboardList, HelpCircle, GraduationCap, MapPin, Search, Filter,
  Landmark, Info, Smartphone, Eye, Award, MessageSquare, Phone, ShieldAlert, Trash2, CheckCircle2,
  ChevronRight, Save, UserCheck, UserPlus, FileText, AlertTriangle, Menu, Clipboard, HelpCircle as HelpIcon
} from 'lucide-react';

/**
 * ============================================================================
 * 🔑 ROOT ROUTER ENTRY ANCHOR OVERLAY
 * ============================================================================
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
  // ⚙️ CONTROL ROOM SYSTEM MASTER STATE CONFIGURATION MATRICES
  // ============================================================================
  const [allUsers, setAllUsers] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [panelError, setPanelError] = useState("");
  const [isActionLoading, setIsActionLoading] = useState(false);

  // 📑 SIDEBAR NAVIGATION ACTIVE NAVIGATION TRACKER KEY 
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

  // ============================================================================
  // 📄 SECTION 16: AUTOMATED TEST PAPER DIRECTORY FORM STATES
  // ============================================================================
  const [paperBoard, setPaperBoard] = useState("CBSE");
  const [paperGrade, setPaperGrade] = useState("10");
  const [paperSubject, setPaperSubject] = useState("Mathematics");
  const [paperChapterNum, setPaperChapterNum] = useState("1");
  const [paperChapterTitle, setPaperChapterTitle] = useState("");
  const [paperCloudinaryUrl, setPaperCloudinaryUrl] = useState("");

  // ============================================================================
  // 📄 SECTION 16: MASTER TEST BANK DIRECTORY REAL-TIME STATE PARAMETERS
  // ============================================================================
  const [liveMasterTestBank, setLiveMasterTestBank] = useState([]);

    // ========================================================
  // 🔍 INVENTORY DECK: LEDGER VIEW FILTER TRACKING HOOKS
  // ========================================================
  const [viewFilterBoard, setViewFilterBoard] = useState("ALL");
  const [viewFilterGrade, setViewFilterGrade] = useState("ALL");
  const [viewFilterSubject, setViewFilterSubject] = useState("ALL");

    // ============================================================================
  // ⚡ ATOMIC FIX: HQ ACCOUNTING & PROFILE INSPECTION HOOK VARIABLES 
  // ============================================================================
  const [inspectedBillingTuition, setInspectedBillingTuition] = useState(null);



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

  // 📡 Real-time cluster re-hydration: Synchronizes master test papers directory rows
  const syncLiveTestBankDirectoryDesk = async () => {
    try {
      const res = await fetch("/api/admin/seed-tests");
      const payload = await res.json();
      if (payload && payload.success) {
        setLiveMasterTestBank(payload.data || []);
      }
    } catch (e) {
      console.error("💥 Failed to pull live master test bank directory ledger:", e);
    }
  };

  // ✅ VALID UNCONDITIONAL HOOK: Core administration authorization route check loops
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

  // ✅ VALID UNCONDITIONAL HOOK: Syncs live test bank repository array cleanly when Tab 16 unlocks
  useEffect(() => {
    if (activeTab === "SEC_16") {
      syncLiveTestBankDirectoryDesk();
    }
  }, [activeTab]);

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
  const totalStudentsCount = allUsers.filter(u => u.role === "STUDENT").length;
  const totalTeachersCount = allUsers.filter(u => u.role === "TUTOR").length;
  const tutorsList = allUsers.filter(u => u.role === "TUTOR");

  // ✅ FIXED SECTION 8: Filters strictly for parents whose validation flags remain unset
  const section8UnverifiedParents = allUsers.filter(u =>
    u.role === "STUDENT" &&
    (!u.studentProfile ||
      u.studentProfile.isVerified === false ||
      u.studentProfile.isVerified === undefined ||
      !u.studentProfile.hasOwnProperty('isVerified'))
  );

  // ✅ FIXED SECTION 1: Deep safety navigation avoids empty assignment dropouts
  const section1UnallocatedStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const isVerifiedParent = u.studentProfile.isVerified === true;
    const td = u.studentProfile.tuitionDetails || {};
    const hasNoTeacher = !td.assignedTeacherName ||
      td.assignedTeacherName === "No Teacher Assigned Yet" ||
      td.assignedTeacherName.trim() === "";

    return isVerifiedParent && hasNoTeacher;
  });

  // ✅ SEC 2: Tutors awaiting credential reviews
  const section2UnverifiedTutors = tutorsList.filter(t => !t.tutorProfile?.isVerified);

  // ✅ SEC 3: Tuition revenue ledger filters active CONTINUED rows
   // ✅ FIXED STATE FILTER: Monitors the true flag to make the card disappear cleanly
  const section3CommissionUnpaidStudents = allUsers.filter(u => {
    return u.role === "STUDENT" && u.studentProfile?.isVerified === true && allUsers.some(tutor => 
      tutor.role === "TUTOR" && tutor.tutorProfile?.activeTuitions?.some(t => 
        t.studentId === u._id.toString() && t.continuationStatus === "CONTINUE" && t.isFirstMonthCommissionPaid === false
      )
    );
  });


  // ✅ SEC 4: Active demo allocations sitting at exactly 0 class marks
  const section4ZeroDemoStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 0;
  });

  // ✅ SEC 5: Active demo allocations sitting at exactly 1 class mark
  const section5OneDemoStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 1;
  });

  // ✅ FIXED SEC 6: Filtered strictly for 3 trial ticks with a pending milestone confirmation flag
  const section6ThreeDemosDoneStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 3;
  });

  // ✅ SEC 9: Active demo allocations sitting at exactly 2 class marks
  const section9TwoDemoStudents = allUsers.filter(u => {
    if (u.role !== "STUDENT" || !u.studentProfile) return false;
    const td = u.studentProfile.tuitionDetails || {};
    if (!td.assignedTeacherName || td.assignedTeacherName === "No Teacher Assigned Yet") return false;

    return getInnerTutorContinuationStatus(td.assignedTeacherName, u._id) === "PENDING" &&
      getInnerTutorDemoTicks(td.assignedTeacherName, u._id) === 2;
  });

  // Alias layout mapping flags
  const zeroDemoStudents = section4ZeroDemoStudents;
  const oneDemoStudents = section5OneDemoStudents;
  const twoDemoStudents = section9TwoDemoStudents;
  const trialDoneThreeDemosStudents = section6ThreeDemosDoneStudents;
  const unverifiedTutorsCount = section2UnverifiedTutors.length;
  const unverifiedStudentsCount = section8UnverifiedParents.length;

  // Marketplace applications count accumulator
  let totalPendingUnlockRequests = 0;
  tutorsList.forEach(t => {
    if (t.tutorProfile?.pendingTuitions) totalPendingUnlockRequests += t.tutorProfile.pendingTuitions.length;
  });

  // ============================================================================
  // ⚡ FINANCIAL ANALYSIS DECK: REAL-TIME LEDGER CHECKS (ALIGNED TO NEW SCHEMAS)
  // ============================================================================
  
  // 1. One Month Fees Owed: Tutors tracking exactly 1 unpaid date-range billing cut
   // 💵 UPDATED ACTION FILTER: Catches ALL outstanding open arrears (1 or more months)
  const oneMonthFeesNotGiven = allUsers.filter(u => {
    if (u.role !== "TUTOR" || !u.tutorProfile?.activeTuitions) return false;
    return u.tutorProfile.activeTuitions.some(t => {
      if (t.continuationStatus !== "CONTINUE" || !t.billingMilestones) return false;
      const unpaidCount = t.billingMilestones.filter(m => m.isCommissionPaid === false).length;
      
      // ✅ CHANGED: Now matches any contract that has 1 or more unpaid months!
      return unpaidCount >= 1; 
    });
  });


  // 2. Multi-Month Arrears: Tutors tracking 2 or more subsequent unpaid statement cuts
  const twoMonthsFeesNotGiven = allUsers.filter(u => {
    if (u.role !== "TUTOR" || !u.tutorProfile?.activeTuitions) return false;
    return u.tutorProfile.activeTuitions.some(t => {
      if (t.continuationStatus !== "CONTINUE" || !t.billingMilestones) return false;
      const unpaidCount = t.billingMilestones.filter(m => m.isCommissionPaid === false).length;
      return unpaidCount >= 2;
    });
  });

  // 3. One Test Missing: Tutors tracking exactly 1 un-evaluated exam sheet record
  const oneMonthTestNotTaken = allUsers.filter(u => {
    if (u.role !== "TUTOR" || !u.tutorProfile?.activeTuitions) return false;
    return u.tutorProfile.activeTuitions.some(t => {
      if (t.continuationStatus !== "CONTINUE" || !t.onDemandTests) return false;
      const missingCount = t.onDemandTests.filter(m => m.isEvaluated === false).length;
      return missingCount === 1;
    });
  });

  // 4. Critical Exam Absence: Tutors tracking 2 or more concurrent un-evaluated papers
  const twoMonthsTestNotTaken = allUsers.filter(u => {
    if (u.role !== "TUTOR" || !u.tutorProfile?.activeTuitions) return false;
    return u.tutorProfile.activeTuitions.some(t => {
      if (t.continuationStatus !== "CONTINUE" || !t.onDemandTests) return false;
      const missingCount = t.onDemandTests.filter(m => m.isEvaluated === false).length;
      return missingCount >= 2;
    });
  });

  // 5. Empty Scorecard Review: Graded exams that recorded blank parameters
  const testTakenNoFilling = allUsers.filter(u => {
    if (u.role !== "TUTOR" || !u.tutorProfile?.activeTuitions) return false;
    return u.tutorProfile.activeTuitions.some(t => {
      if (t.continuationStatus !== "CONTINUE" || !t.onDemandTests) return false;
      return t.onDemandTests.some(m => m.isEvaluated === true && Number(m.obtainedMarks || 0) === 0);
    });
  });

  // 🛑 AUTOMATED DISCONTINUATION ROOM: Reviews tutor futureStatus DROP entries
  const dropTuitionDeskStudents = allUsers.filter(u => {
    if (u.role !== "TUTOR" || !u.tutorProfile?.activeTuitions) return false;
    return u.tutorProfile.activeTuitions.some(t => t.futureStatus === "DROP");
  });

const firstMonthFeesNotGiven = allUsers.filter(u => {
  if (u.role !== "TUTOR" || !u.tutorProfile?.activeTuitions) return false;
  return u.tutorProfile.activeTuitions.some(t => t.continuationStatus === "CONTINUE" && t.isFirstMonthCommissionPaid === false);
});


    function getInnerTutorDemoTicks(teacherName, targetStudentId) {
    if (!teacherName) return 0;
    const tutorDoc = allUsers.find(u => u.role === "TUTOR" && (u.tutorProfile?.fullName === teacherName || u.name === teacherName));
    if (!tutorDoc) return 0;
    const matchingTuition = tutorDoc.tutorProfile?.activeTuitions?.find(t => t.studentId === String(targetStudentId));
    return matchingTuition ? (matchingTuition.demoDayCount || 0) : 0;
  }

  function getInnerTutorContinuationStatus(teacherName, targetStudentId) {
    if (!teacherName) return "PENDING";
    const tutorDoc = allUsers.find(u => u.role === "TUTOR" && (u.tutorProfile?.fullName === teacherName || u.name === teacherName));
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
              <span>1st Month Fees</span>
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
                        {/* 💸 Tab 11: One Month Fees Not Given */}
            <button type="button" onClick={() => setActiveTab("SEC_11")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_11" ? "bg-amber-600 text-slate-950 border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Monthly fees </span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-amber-400">{oneMonthFeesNotGiven.length}</span>
            </button>

            {/* 🚨 Tab 12: Two Months Fees Not Given */}
            <button type="button" onClick={() => setActiveTab("SEC_12")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_12" ? "bg-rose-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>2+ Months Arrears</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-rose-400">{twoMonthsFeesNotGiven.length}</span>
            </button>

            {/* 📝 Tab 13: One Month Test Not Taken */}
            <button type="button" onClick={() => setActiveTab("SEC_13")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_13" ? "bg-blue-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>1 Month Test Missing</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-blue-400">{oneMonthTestNotTaken.length}</span>
            </button>

            {/* 🛑 Tab 14: Two Months Test Not Taken */}
            <button type="button" onClick={() => setActiveTab("SEC_14")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_14" ? "bg-red-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>2+ Months Test Neglect</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-red-400">{twoMonthsTestNotTaken.length}</span>
            </button>

            {/* ⚠️ Tab 15: Test Taken But No Dashboard Filling */}
            <button type="button" onClick={() => setActiveTab("SEC_15")} className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_15" ? "bg-yellow-600 text-slate-950 border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}>
              <span>Slacking Tutors Desk</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-yellow-400">{testTakenNoFilling.length}</span>
            </button>

            {/* 📄 Tab 16: Test Paper Directory Desk */}
            <button 
              type="button" 
              onClick={() => setActiveTab("SEC_16")} 
              className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "SEC_16" ? "bg-indigo-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}
            >
              <span>Test Paper Bank</span>
              <span className="text-[10px] font-mono font-black uppercase text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">Add+</span>
            </button>
                        {/* 🛑 New Drop Tuition Desk View Link Button */}
            <button 
              type="button" 
              onClick={() => setActiveTab("DROP_DESK")} 
              className={`w-full h-11 px-3.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer text-left flex items-center justify-between transition-all border ${activeTab === "DROP_DESK" ? "bg-rose-600 text-white border-transparent shadow-lg" : "bg-transparent text-slate-400 border-transparent hover:bg-slate-900"}`}
            >
              <span>Drop Tuition Desk</span>
              <span className="text-[10px] font-mono font-bold bg-slate-950/60 px-2 py-0.5 rounded-lg border border-slate-800 text-rose-400">
                {dropTuitionDeskStudents.length}
              </span>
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
                {/* ============================================================================
              📊 SECTION 3: REVENUE LEDGER - ONGOING CLASSES & FIRST MONTH PIPELINE
              ============================================================================ */}
          {activeTab === "SEC_3" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left font-sans pb-10">
              
              {/* Header Title Block */}
              <div className="border-b border-slate-800 pb-2.5 select-none">
                <span className="text-[8px] font-mono font-black text-emerald-400 uppercase tracking-widest block">HQ Master Revenue Desk Engine</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Revenue Ledger - Ongoing Classes &amp; Commission Pipeline ({section3CommissionUnpaidStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Tracks active monthly continuous contracts whose initial onboarding platform share cut invoice has not been collected yet. Settling moving the tuple out of this section keeps profiles safe.
                </p>
              </div>

              {/* Empty Data Ledger Conditional Fallback */}
              {section3CommissionUnpaidStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest font-mono">
                  No outstanding uncollected first month commission invoices found inside this current billing lifecycle.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {section3CommissionUnpaidStudents.map((student, idx) => {
                    const sp = student.studentProfile || {};
                    const td = sp.tuitionDetails || {};
                    const platformCutAmount = Math.round(Number(td.feesAmount || sp.budgetPerHour || 0) * 0.33);

                    // Cross-reference data tracking variables from global dataset matrices safely
                    const matchedTutorUser = allUsers.find(u => u.role === "TUTOR" && u.tutorProfile?.activeTuitions?.some(t => t.studentId === student._id));
                    const targetTuitionContract = matchedTutorUser?.tutorProfile?.activeTuitions?.find(t => t.studentId === student._id);
                    const tutorActiveTuitionId = targetTuitionContract?._id;

                    return (
                      <div key={student._id || idx} className="bg-[#090e18] border-2 border-slate-800 rounded-[24px] p-5 flex flex-col justify-between shadow-2xl relative transition-all duration-200 hover:border-slate-700">
                        <div className="space-y-3.5">
                          
                          {/* HEADERS TOP ROW LAYOUT BLOCK */}
                          <div className="border-b border-slate-800/60 pb-2.5 flex items-center justify-between gap-2 select-none">
                            <div className="min-w-0 text-left">
                              <h4 className="text-[15px] font-black text-white tracking-tight uppercase truncate max-w-[170px]">{student.name}</h4>
                              <span className="text-[9px] font-mono text-amber-400 block pt-1 uppercase font-black tracking-tight truncate max-w-[180px]">
                                Connected Teacher: {td.assignedTeacherName || matchedTutorUser?.tutorProfile?.fullName || "Assigned Mentor"}
                              </span>
                            </div>

                            <div className="bg-orange-500/10 border border-orange-500/20 text-orange-400 px-3 py-1.5 rounded-xl text-center shrink-0">
                              <span className="text-[8px] font-mono font-black block uppercase leading-none tracking-wide text-slate-500">33% Onboarding Cut</span>
                              <span className="text-[13px] font-mono font-black block pt-0.5">₹{platformCutAmount.toLocaleString('en-IN')}</span>
                            </div>
                          </div>

                          {/* HIGH-FIDELITY MOBILE RESPONSIVE 3-BUTTONS MATRIX STRIP */}
                          <div className="grid grid-cols-3 gap-2 text-center text-[10px] select-none font-sans font-black uppercase tracking-wider">
                            {/* BUTTON 1: SEE STUDENT SPECS OVERLAY */}
                            <button 
                              type="button" 
                              onClick={() => setActiveInspectedStudent(student)} 
                              className="h-8.5 bg-slate-950 border border-slate-850 hover:border-slate-750 text-emerald-400 hover:text-white rounded-xl shadow transition active:scale-95 cursor-pointer flex items-center justify-center"
                            >
                              🎒 Specs
                            </button>

                            {/* BUTTON 2: SEE TUTOR SPECS OVERLAY */}
                            {matchedTutorUser ? (
                              <button 
                                type="button" 
                                onClick={() => setActiveInspectedTutor(matchedTutorUser)} 
                                className="h-8.5 bg-slate-950 border border-slate-850 hover:border-slate-750 text-indigo-400 hover:text-white rounded-xl shadow transition active:scale-95 cursor-pointer flex items-center justify-center"
                              >
                                👨‍🏫 Tutor
                              </button>
                            ) : (
                              <div className="h-8.5 bg-slate-950/40 border border-slate-900 rounded-xl text-slate-700 flex items-center justify-center cursor-not-allowed">
                                🔒 Missing
                              </div>
                            )}

                            {/* BUTTON 3: SEE ISOLATED PAID STATEMENT HISTORIES LEDGER OVERLAY */}
                            <button 
                              type="button" 
                              onClick={() => {
                                const clearedPaidMilestones = (targetTuitionContract?.billingMilestones || []).filter(m => m.isCommissionPaid === true);
                                setConfirmModal({
                                  show: true,
                                  title: "💳 Cleared Payments Statement Ledger",
                                  desc: clearedPaidMilestones.length === 0 
                                    ? "No previously completed payment statements history processed for current deployment contract on database collections." 
                                    : clearedPaidMilestones.map((m, mIdx) => (
                                        `• Cycle Range Range: [ ${m.billingRange} ] | Cut Paid: ₹${m.commissionAmount} | Processed Date: ${m.markedPaidAt ? new Date(m.markedPaidAt).toLocaleDateString('en-IN') : "N/A"}`
                                      )).join("\n\n"),
                                  onConfirm: null
                                });
                              }} 
                              className="h-8.5 bg-slate-950 border border-slate-850 hover:border-slate-750 text-amber-400 hover:text-white rounded-xl shadow transition active:scale-95 cursor-pointer flex items-center justify-center"
                            >
                              📊 Ledger
                            </button>
                          </div>
                        </div>

                                               {/* MUTATION UPDATE DISPATCH ATOMIC SUBMITTER TRIGGER LINK BUTTON */}
                        <button
                          type="button"
                          disabled={isActionLoading || !matchedTutorUser || !tutorActiveTuitionId}
                          onClick={() => {
                            setConfirmModal({
                              show: true,
                              title: "Confirm First Month Commission Collection Paid Settlement? 💵",
                              desc: `Logs that teacher "${td.assignedTeacherName || matchedTutorUser?.tutorProfile?.fullName}" has cleared the first month platform cut onboarding invoice of ₹${platformCutAmount} for student "${student.name}". This keeps profiles active and removes them from this view grid safely.`,
                                                           onConfirm: async () => {
                                try {
                                  setIsActionLoading(true);
                                  
                                  // 📡 TARGETS THE NEW ISOLATED STANDALONE API ENDPOINT DIRECTLY
                                  const res = await fetch("/api/admin/clear-first-month", {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ 
                                      tutorId: matchedTutorUser?._id, 
                                      tuitionId: tutorActiveTuitionId 
                                    })
                                  });
                                  
                                  if (res.ok) {
                                    await refreshAdminMasterDatabase();
                                  } else {
                                    const errorDetails = await res.json();
                                    alert(`⚠️ Execution error: ${errorDetails.error}`);
                                  }
                                } catch (e) {
                                  console.error(e);
                                } finally {
                                  setIsActionLoading(false);
                                }
                              }

                            });
                          }}
                          className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl cursor-pointer shadow mt-4 flex items-center justify-center gap-1.5 transition active:scale-95 disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed font-sans"
                        >
                          <CheckCircle className="w-4 h-4" /> 
                          <span>{isActionLoading ? "Updating Database Records..." : "Settle Onboarding Commission Cut"}</span>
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
          
          {/* ============================================================================
              💸 SECTION 11: ONE MONTH FEES NOT GIVEN
              ============================================================================ */}
                  {/* ============================================================================
              📊 SECTION 11: ONE MONTH FEES REVENUE MONITORING DESK (STREAMLINED LEDGER)
              ============================================================================ */}
                {/* ============================================================================
              📊 SECTION 11: CONSOLIDATED REVENUE MONITORING DESK (HIGH-FIDELITY VIEWS)
              ============================================================================ */}
          {activeTab === "SEC_11" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left font-sans pb-10">
              
              {/* Central Title Header Row */}
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase tracking-widest block">HQ Master Revenue Desk Engine</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" /> One Month Fees Trailing Records ({oneMonthFeesNotGiven?.length || 0})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Tracks all live deployment contract rows holding outstanding uncollected platform cuts with zero hidden geographic filters.
                </p>
              </div>

              {/* Empty Array Fallback Banner */}
              {(!oneMonthFeesNotGiven || oneMonthFeesNotGiven.length === 0) ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest font-mono">
                  No tuition profiles currently trailing on outstanding package balance cuts.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {oneMonthFeesNotGiven.map((tutor, idx) => 
                    tutor.tutorProfile?.activeTuitions?.map((tuition, tIdx) => {
                      
                      const openUnpaidMilestonesList = (tuition.billingMilestones || []).filter(m => m.isCommissionPaid === false);
                      if (openUnpaidMilestonesList.length === 0) return null;

                      return (
                        <div key={`${tutor._id}-${tuition._id}-${idx}-${tIdx}`} className="bg-[#090e18] border-2 border-slate-800 rounded-[24px] p-4.5 flex flex-col justify-between gap-4 shadow-xl relative overflow-hidden transition-all duration-200 hover:border-slate-700">
                          
                          {/* CARD SECTION 1: IDENTITY LABELS GRID */}
                          <div className="space-y-1.5 text-left min-w-0">
                            <div className="flex justify-between items-start gap-2 border-b border-slate-900 pb-2">
                              <div>
                                <span className="text-white block font-black uppercase text-[13px] tracking-tight truncate max-w-[200px]">
                                  {tuition.parentName || "Premium Parent Requirement"}
                                </span>
                                <span className="text-[10px] text-slate-400 font-sans block pt-0.5">
                                  Instructor: <span className="text-amber-400 font-bold">{tutor.tutorProfile?.fullName || tutor.name}</span>
                                </span>
                              </div>
                              <span className="text-[9px] font-mono bg-slate-950 border border-slate-850 px-2 py-0.5 rounded text-indigo-400 font-black uppercase shrink-0">
                                Class {tuition.grade || 10} • {tuition.boardName || "CBSE"}
                              </span>
                            </div>
                          </div>

                          {/* CARD SECTION 2: MOBILE-RESPONSIVE 3-BUTTON UTILITY DESK */}
                          <div className="grid grid-cols-3 gap-2 select-none font-sans text-[11px]">
                            {/* BUTTON 1: DYNAMIC INJECTION FOR COMPLIANT STUDENT OVERLAY */}
                            <button
                              type="button"
                              onClick={() => {
                                // Maps 100% of your exact Schema keys dynamically to separate modal scopes safely
                                setActiveInspectedStudent({
                                  name: tuition.parentName || "Premium Parent",
                                  studentProfile: {
                                    parentName: tuition.parentName || "",
                                    callingNumber: tuition.studentPhone || "",
                                    whatsappNumber: tuition.whatsappNumber || tuition.studentPhone || "",
                                    grade: tuition.grade || 1,
                                    boardName: tuition.boardName || "",
                                    schoolName: tuition.schoolName || "Private Mode",
                                    subjectsRequired: tuition.subjectsRequired || tuition.contractSubjects || [],
                                    preferredGender: tuition.preferredGender || "ANY",
                                    budgetPerHour: tuition.budgetPerHour || 0,
                                    address: tuition.address || "",
                                    landmark: tuition.landmark || "N/A",
                                    area: tuition.area || "",
                                    extraRequirement: tuition.extraRequirement || "",
                                    isOffline: tuition.isOffline !== undefined ? tuition.isOffline : true,
                                    isVerified: tuition.isVerified || false
                                  }
                                });
                              }}
                              className="h-8.5 bg-slate-950 border border-slate-850 hover:border-slate-750 text-emerald-400 hover:text-white rounded-xl font-black uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1 shadow-inner active:scale-95"
                            >
                              🎒 Specs
                            </button>

                            {/* BUTTON 2: DYNAMIC INJECTION FOR COMPLIANT TUTOR OVERLAY */}
                            <button
                              type="button"
                              onClick={() => {
                                // Maps 100% of your exact Schema keys straight from the core parent object loops
                                setActiveInspectedTutor({
                                  fullName: tutor.tutorProfile?.fullName || tutor.name || "",
                                  isVerified: tutor.tutorProfile?.isVerified || false,
                                  mobileNumber: tutor.tutorProfile?.mobileNumber || "",
                                  whatsappNumber: tutor.tutorProfile?.whatsappNumber || "",
                                  gender: tutor.tutorProfile?.gender || "MALE",
                                  experienceYears: tutor.tutorProfile?.experienceYears || 0,
                                  schoolTeachingName: tutor.tutorProfile?.schoolTeachingName || "",
                                  classRangeFrom: tutor.tutorProfile?.classRangeFrom || 0,
                                  classRangeTo: tutor.tutorProfile?.classRangeTo || 0,
                                  highestQualification: tutor.tutorProfile?.highestQualification || "",
                                  subjects: tutor.tutorProfile?.subjects || [],
                                  preferredAreas: tutor.tutorProfile?.preferredAreas || [],
                                  area: tutor.tutorProfile?.area || "",
                                  description: tutor.tutorProfile?.description || "",
                                  cvImageLinks: tutor.tutorProfile?.cvImageLinks || [],
                                  aadhaarNumber: tutor.tutorProfile?.aadhaarNumber || ""
                                });
                              }}
                              className="h-8.5 bg-slate-950 border border-slate-850 hover:border-slate-750 text-indigo-400 hover:text-white rounded-xl font-black uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1 shadow-inner active:scale-95"
                            >
                              👨‍🏫 Tutor
                            </button>

                            {/* BUTTON 3: DYNAMIC INJECTION FOR MOBILE-RESPONSIVE PAID ONLY LEDGER POPUP */}
                            <button
                              type="button"
                              onClick={() => {
                                // Filter exclusively for successfully paid rows
                                const clearedPaidMilestones = (tuition.billingMilestones || []).filter(m => m.isCommissionPaid === true);
                                setInspectedBillingTuition({
                                  parentName: tuition.parentName || "Parent",
                                  teacherName: tutor.tutorProfile?.fullName || tutor.name,
                                  clearedPaidMilestones
                                });
                              }}
                              className="h-8.5 bg-slate-950 border border-slate-850 hover:border-slate-750 text-amber-400 hover:text-white rounded-xl font-black uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1 shadow-inner active:scale-95"
                            >
                              📊 Ledger
                            </button>
                          </div>
                          {/* CARD SECTION 3: OPEN UNPAID MILESTONES STACK (DIRECTLY VISIBLE TO ADMIN ROWS) */}
                          <div className="space-y-2 border-t border-slate-900 pt-2.5">
                            <span className="text-[9px] font-mono font-black uppercase tracking-wider text-rose-400 block text-left select-none">
                              🚨 Outstanding open Arrears Pending Settlement:
                            </span>

                            {openUnpaidMilestonesList.map((unpaidItem) => (
                              <div key={unpaidItem._id} className="p-3 bg-slate-950/60 border border-rose-950/40 rounded-xl flex items-center justify-between gap-3 text-[11px] font-sans">
                                <div className="space-y-0.5 text-left min-w-0">
                                  <span className="text-slate-100 font-bold font-mono block truncate max-w-[170px]">
                                    📆 Cycle: {unpaidItem.billingRange || "Rolling Contract"}
                                  </span>
                                  <span className="text-[10px] text-slate-500 font-mono tracking-tight block select-none">
                                    Status Check: <span className="text-rose-500 font-bold animate-pulse">Awaiting Clearance</span>
                                  </span>
                                </div>

                                <div className="text-right shrink-0 flex items-center gap-3">
                                  <span className="text-sm font-mono font-black text-emerald-400 block">
                                    ₹{unpaidItem.commissionAmount || 0}
                                  </span>
                                  
                                  {/* ATOMIC INVOICE UPDATE MUTATION TRIGGER BUTTON */}
                                  <button 
                                    type="button" 
                                    onClick={() => {
                                      setConfirmModal({
                                        show: true,
                                        title: "Settle Platform Commission Cut? 💵",
                                        desc: `Are you sure you want to mark the cycle statement [ ${unpaidItem.billingRange} ] as settled for Parent "${tuition.parentName}"? This commits invoice metrics straight onto MongoDB Atlas tracking collections.`,
                                        onConfirm: async () => {
                                          try {
                                            const res = await fetch(`/api/admin/actions?action=CLEAR_MONTHLY_COMMISSION&tutorId=${tutor._id}&tuitionId=${tuition._id}&milestoneId=${unpaidItem._id}`, { 
                                              method: "POST" 
                                            });
                                            if (res.ok && typeof refreshAdminMasterDatabase === "function") {
                                              await refreshAdminMasterDatabase();
                                            } else {
                                              alert("⚠️ Failed to update database parameters ledger sheets code.");
                                            }
                                          } catch(e) {
                                            console.error(e);
                                          }
                                        }
                                      });
                                    }}
                                    className="h-8 px-3 bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-105 text-slate-950 font-black text-[10px] uppercase tracking-wider rounded-xl cursor-pointer transition shadow active:scale-95 flex items-center justify-center font-sans"
                                  >
                                    Settle Cut
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          )}



















          {/* ============================================================================
              🚨 SECTION 12: TWO MONTHS FEES NOT GIVEN
              ============================================================================ */}
          {activeTab === "SEC_12" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-rose-500 uppercase tracking-widest block">Dashboard View Layer Segment 12</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" /> Critical Backlogs - Two Months Fees Arrears ({twoMonthsFeesNotGiven.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">Flags critical, urgent account structures where two or more consecutive rolling monthly cuts are overdue.</p>
              </div>

              {twoMonthsFeesNotGiven.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">Airtight financial tracks! No accounts sitting on 2+ arrears segments.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {twoMonthsFeesNotGiven.map((tutor, idx) => tutor.tutorProfile.activeTuitions.map((tuition, tIdx) => {
                    const unpaidMilestones = tuition.monthlyMilestones?.filter(m => m.isCommissionPaid === false) || [];
                    if (unpaidMilestones.length < 2) return null;
                    const totalDebt = unpaidMilestones.reduce((acc, m) => acc + (m.commissionAmount || 0), 0);
                    return (
                      <div key={`${idx}-${tIdx}`} className="bg-[#090e18] border-2 border-rose-500/30 rounded-2xl p-4 flex flex-col justify-between shadow-xl">
                        <div className="text-left space-y-1">
                          <span className="text-white block font-black uppercase text-sm">{tuition.parentName}</span>
                          <span className="text-[10px] text-rose-400 font-mono font-bold block">🚨 Dues Outstanding: {unpaidMilestones.map(m => m.monthName).join(", ")}</span>
                          <span className="text-[10px] text-slate-400 block pt-0.5">Tutor Name: {tutor.tutorProfile?.fullName}</span>
                        </div>
                        <div className="pt-3 border-t border-slate-800/80 mt-3 flex items-center justify-between select-none">
                          <span className="text-xs font-mono font-black text-rose-400 uppercase">Accumulated Debt: ₹{totalDebt}</span>
                          <a href={`tel:${tutor.tutorProfile?.mobileNumber}`} className="h-7 px-3 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-black text-slate-300 flex items-center uppercase tracking-wider no-underline">📞 Call Tutor</a>
                        </div>
                      </div>
                    );
                  }))}
                </div>
              )}
            </div>
          )}

          {/* ============================================================================
              📝 SECTION 13: ONE MONTH TEST NOT TAKEN
              ============================================================================ */}
          {activeTab === "SEC_13" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-blue-400 uppercase tracking-widest block">Dashboard View Layer Segment 13</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-blue-400" /> Academic Tracker - One Month Test Missing ({oneMonthTestNotTaken.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">Isolates accounts where the rolling month finished but the tutor never opened or triggered the examination script sheet.</p>
              </div>

              {oneMonthTestNotTaken.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">No 1-month missing test records discovered in system files.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {oneMonthTestNotTaken.map((tutor, idx) => tutor.tutorProfile.activeTuitions.map((t, ti) => {
                    const missingMilestone = t.monthlyMilestones?.find(m => m.isTestConducted === false);
                    if (!missingMilestone) return null;
                    return (
                      <div key={`${idx}-${ti}`} className="bg-[#090e18] border-2 border-slate-700 rounded-xl p-3 text-left space-y-1">
                        <span className="text-white block font-black uppercase text-xs truncate">{t.parentName}</span>
                        <span className="text-[10px] text-slate-400 block font-mono">Tutor: {tutor.tutorProfile?.fullName}</span>
                        <span className="text-[9px] text-blue-400 font-bold uppercase block tracking-wider pt-0.5">Missing: {missingMilestone.monthName} Exam</span>
                      </div>
                    );
                  }))}
                </div>
              )}
            </div>
          )}

              {/* ============================================================================
              ⚠️ SECTION 15: TEST TAKEN BUT NO DASHBOARD FILLING (SLACKING TUTORS DESK)
              ============================================================================ */}
          {activeTab === "SEC_15" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-yellow-500 uppercase tracking-widest block">Dashboard View Layer Segment 15</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-yellow-500" /> Slacking Tutors Desk - Unfilled Evaluation Marks Sheets ({testTakenNoFilling.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Flags instances where the online exam link was clicked and finished, but the tutor failed to complete the face-to-face scorecard grades on the dashboard.
                </p>
              </div>

              {testTakenNoFilling.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">
                  Excellent data compliance! All conducted tests possess complete marks metrics keys.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {testTakenNoFilling.map((tutor, idx) => tutor.tutorProfile.activeTuitions.map((t, ti) => {
                    const slackingMilestone = t.monthlyMilestones?.find(m => {
                      if (!m.isTestConducted) return false;
                      const hasNoScores = !m.subjectTestScores || m.subjectTestScores.length === 0 || m.subjectTestScores.every(s => s.obtainedMarks === 0);
                      return hasNoScores && (!m.teacherRemarks || m.teacherRemarks.trim() === "");
                    });
                    if (!slackingMilestone) return null;
                    return (
                      <div key={`${idx}-${ti}`} className="bg-[#090e18] border-2 border-yellow-500/20 rounded-xl p-4 text-left space-y-2 flex flex-col justify-between shadow-xl">
                        <div>
                          <span className="text-white block font-black uppercase text-sm">{t.parentName}</span>
                          <span className="text-[10px] text-amber-500 font-mono font-bold block uppercase tracking-wide pt-0.5">
                            ⚠️ Month: {slackingMilestone.monthName} — Exam Finished but Cards Empty
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 pt-1 leading-normal">
                          Teacher: <span className="text-white font-bold">{tutor.tutorProfile?.fullName}</span> requires direct administrative instruction to fill out student evaluation panels face-to-face.
                        </p>
                        <div className="pt-2.5 border-t border-slate-800/80 mt-2 text-right">
                          <a href={`https://wa.me{tutor.tutorProfile?.whatsappNumber || tutor.tutorProfile?.mobileNumber}`} target="_blank" rel="noopener noreferrer" className="h-7 px-3 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-[10px] font-black inline-flex items-center uppercase tracking-wider no-underline shadow-sm transition active:scale-95">
                            💬 Message Tutor
                          </a>
                        </div>
                      </div>
                    );
                  }))}
                </div>
              )}
            </div>
          )}
                    {/* ============================================================================
              📄 SECTION 16: AUTOMATED TEST PAPER DIRECTORY DESK (FORM CONSOLE BUILD)
              ============================================================================ */}
                 {/* ============================================================================
              📄 SECTION 16: AUTOMATED TEST PAPER DIRECTORY DESK (CASCADED DICTIONARY EDITION)
              ============================================================================ */}
          {activeTab === "SEC_16" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left font-sans">
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-indigo-400 uppercase tracking-widest block">HQ Master Inventory Control Room</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-400" /> Test Paper Bank - Document Directory Console
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Add, update, or overwrite chapter exam sheets by mapping educational grids directly to your secure Cloudinary PDF URL strings.
                </p>
              </div>

              <div className="bg-[#090e18] border-2 border-slate-800 rounded-3xl p-5 space-y-4 shadow-2xl">
                <span className="text-[9px] font-mono font-black uppercase tracking-widest text-slate-500 block">Create / Overwrite Question Paper Assignment Parameters:</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-sans">
                  
                  {/* 1. Cascading Selection: Board (Top Master Layer) */}
                  <div>
                    <label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Target Educational Board *</label>
                    <select 
                      value={paperBoard} 
                      onChange={(e) => {
                        const newBoard = e.target.value;
                        setPaperBoard(newBoard);
                        
                        // Cascade reset down the chain tree
                        const availableGrades = Object.keys(MASTER_ACADEMIC_DICTIONARY[newBoard] || {});
                        const defaultGrade = availableGrades[0] || "10";
                        setPaperGrade(defaultGrade);
                        
                        const availableSubjects = Object.keys(MASTER_ACADEMIC_DICTIONARY[newBoard]?.[defaultGrade] || {});
                        const defaultSubject = availableSubjects[0] || "Mathematics";
                        setPaperSubject(defaultSubject);
                        
                        setPaperChapterNum("");
                        setPaperChapterTitle("");
                      }} 
                      className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer"
                    >
                      {Object.keys(MASTER_ACADEMIC_DICTIONARY).map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>

                  {/* 2. Cascading Selection: Grade Level (Filters automatically by Board choices) */}
                  <div>
                    <label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Target Class Grade *</label>
                    <select 
                      value={paperGrade} 
                      onChange={(e) => {
                        const newGrade = e.target.value;
                        setPaperGrade(newGrade);
                        
                        // Cascade reset down the subject tree branch
                        const availableSubjects = Object.keys(MASTER_ACADEMIC_DICTIONARY[paperBoard]?.[newGrade] || {});
                        const defaultSubject = availableSubjects[0] || "Mathematics";
                        setPaperSubject(defaultSubject);
                        
                        setPaperChapterNum("");
                        setPaperChapterTitle("");
                      }} 
                      className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer"
                    >
                      {Object.keys(MASTER_ACADEMIC_DICTIONARY[paperBoard] || {}).map(g => (
                        <option key={g} value={g}>Class {g}</option>
                      ))}
                    </select>
                  </div>

                  {/* 3. Cascading Selection: Subject (Filters automatically by Grade choices) */}
                  <div>
                    <label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">Target Subject Pack *</label>
                    <select 
                      value={paperSubject} 
                      onChange={(e) => {
                        setPaperSubject(e.target.value);
                        setPaperChapterNum("");
                        setPaperChapterTitle("");
                      }} 
                      className="w-full h-9 px-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none cursor-pointer"
                    >
                      {Object.keys(MASTER_ACADEMIC_DICTIONARY[paperBoard]?.[paperGrade] || {}).map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* 4. Complete Dynamic Pre-populated Syllabus Chapter Selection Dropdown */}
                  <div className="sm:col-span-3">
                    <label className="text-[9px] font-mono font-black uppercase text-indigo-400 block mb-1">Select Target Chapter Paper *</label>
                    <select 
                      value={paperChapterNum} 
                      onChange={(e) => {
                        const chosenNum = e.target.value;
                        setPaperChapterNum(chosenNum);
                        
                        // Read textbook text labels matching the selected chapter map integer node
                        const chaptersList = MASTER_ACADEMIC_DICTIONARY[paperBoard]?.[paperGrade]?.[paperSubject] || [];
                        const matchedChapter = chaptersList.find(c => String(c.num) === String(chosenNum));
                        setPaperChapterTitle(matchedChapter ? matchedChapter.title : "");
                      }} 
                      className="w-full h-10 px-2 bg-slate-950 border-2 border-indigo-950 rounded-xl text-white font-bold focus:outline-none cursor-pointer font-sans"
                    >
                      <option value="">-- Choose Pre-mapped Chapter from Repository --</option>
                      {(MASTER_ACADEMIC_DICTIONARY[paperBoard]?.[paperGrade]?.[paperSubject] || []).map(ch => (
                        <option key={ch.num} value={ch.num}>
                          Chapter {ch.num}: {ch.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Cloudinary Public ID Input Box */}
                                   {/* Pasting Box Input Row */}
                  <div className="sm:col-span-3">
                    <label className="text-[9px] font-mono font-black uppercase text-slate-500 block mb-1">
                      Paste Direct Cloudinary PDF File URL Link *
                    </label>
                    <input 
                      type="text" 
                      value={paperCloudinaryUrl} 
                      onChange={(e) => setPaperCloudinaryUrl(e.target.value)} 
                      placeholder="e.g. https://cloudinary.com" 
                      className="w-full h-9 px-3 bg-slate-950 border border-slate-800 rounded-xl text-white font-bold focus:outline-none font-mono text-[11px]" 
                    />
                  </div>


                </div>

                {/* Upload Button Hook */}
                                {/* Upload Button Hook */}
                <button
                  type="button"
                  disabled={isActionLoading || !paperChapterNum || !paperCloudinaryUrl.trim()}
                  onClick={async () => {
                    try {
                      setIsActionLoading(true);
                      const res = await fetch("/api/admin/seed-tests", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          boardName: paperBoard,
                          grade: Number(paperGrade),
                          subjectName: paperSubject,
                          chapterNumber: Number(paperChapterNum),
                          chapterTitle: paperChapterTitle || `Chapter ${paperChapterNum} Examination Sheet`,
                          cloudinaryPdfUrl: paperCloudinaryUrl
                        })
                      });
                      if (res.ok) {
                        setPaperChapterNum("");
                        setPaperChapterTitle("");
                        setPaperCloudinaryUrl("");
                        // Instantly forces table data re-hydration overlay update logs
                        if (typeof syncLiveTestBankDirectoryDesk === "function") {
                          await syncLiveTestBankDirectoryDesk();
                        }
                        setConfirmModal({ 
                          show: true, 
                          title: "Paper Live! 🎉", 
                          desc: "Test paper record successfully mapped and linked inside MongoDB Atlas cluster lookup tables.", 
                          onConfirm: null 
                        });
                      } else {
                        const err = await res.json();
                        alert(`⚠️ Failed to register paper: ${err.error || "Check backend console."}`);
                      }
                    } catch(e) { 
                      console.error(e); 
                    } finally { 
                      setIsActionLoading(false); 
                    }
                  }}
                  className="w-full h-11 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-black text-xs uppercase tracking-widest rounded-xl transition shadow active:scale-98 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>{isActionLoading ? "Saving parameters..." : "Register Paper & Update Directory live"}</span>
                </button>

              </div>

                           {/* ============================================================================
                  👁️ UPGRADED LIVE TEST BANK INVENTORY PANEL (ORGANIZED GRID WITH FILTERS)
                  ============================================================================ */}
              <div className="space-y-4 pt-4 border-t border-slate-900 select-none">
                
                {/* 🎛️ FILTERS SELECTION CONTROL DASHBOARD STRIP */}
                <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl space-y-2.5 text-xs text-left">
                  <span className="text-[9px] font-mono font-black uppercase text-slate-500 tracking-wider block">
                    ⚡ Quick Search Directory Filters:
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans">
                    {/* Filter Board */}
                    <div>
                      <label className="text-[8px] font-mono font-black text-slate-500 block mb-0.5 uppercase">Filter Board</label>
                      <select 
                        value={viewFilterBoard} 
                        onChange={(e) => setViewFilterBoard(e.target.value)} 
                        className="w-full h-8 px-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-bold focus:outline-none cursor-pointer text-[11px]"
                      >
                        <option value="ALL">All Boards (Show Combined)</option>
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="UP Board">UP Board</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Filter Class */}
                    <div>
                      <label className="text-[8px] font-mono font-black text-slate-500 block mb-0.5 uppercase">Filter Class Grade</label>
                      <select 
                        value={viewFilterGrade} 
                        onChange={(e) => setViewFilterGrade(e.target.value)} 
                        className="w-full h-8 px-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-bold focus:outline-none cursor-pointer text-[11px]"
                      >
                        <option value="ALL">All Classes (Show Combined)</option>
                        {Array.from({ length: 10 }, (_, i) => i + 3).map(g => (
                          <option key={g} value={String(g)}>Class {g}</option>
                        ))}
                      </select>
                    </div>

                    {/* Filter Subject */}
                    <div>
                      <label className="text-[8px] font-mono font-black text-slate-500 block mb-0.5 uppercase">Filter Subject</label>
                      <select 
                        value={viewFilterSubject} 
                        onChange={(e) => setViewFilterSubject(e.target.value)} 
                        className="w-full h-8 px-2 bg-slate-900 border border-slate-800 rounded-lg text-white font-bold focus:outline-none cursor-pointer text-[11px]"
                      >
                        <option value="ALL">All Subjects (Show Combined)</option>
                        {["Mathematics", "Science", "English", "Hindi", "History", "Geography", "Civics", "Economics"].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* IN-MEMORY COMPUTED ARRAY PROCESSOR RUNTIME INGESTION */}
                {(() => {
                  const filteredPapers = (liveMasterTestBank || []).filter((paper) => {
                    const matchB = viewFilterBoard === "ALL" || paper.boardName === viewFilterBoard;
                    const matchG = viewFilterGrade === "ALL" || String(paper.grade) === viewFilterGrade;
                    const matchS = viewFilterSubject === "ALL" || paper.subjectName === viewFilterSubject;
                    return matchB && matchG && matchS;
                  });

                  return (
                    <div className="space-y-3">
                      {/* Dynamic Header Descriptor Counters */}
                      <span className="text-[10px] font-mono font-black uppercase text-indigo-400 tracking-wider block text-left">
                        📁 Showing {filteredPapers.length} of {liveMasterTestBank?.length || 0} Examination Documents Found:
                      </span>

                      {filteredPapers.length === 0 ? (
                        <div className="p-6 bg-slate-950 border border-dashed border-slate-850 rounded-2xl text-center text-xs font-bold text-slate-600 font-mono uppercase tracking-wider select-none">
                          No matching paper assets found for selected filters combination.
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {filteredPapers.map((paper, idx) => (
                            <div key={paper._id || idx} className="bg-slate-950 border border-slate-850 p-4 rounded-2xl flex flex-col justify-between gap-3 text-xs text-left group hover:border-slate-700 transition-all duration-200">
                              <div className="space-y-1">
                                <div className="flex justify-between items-start gap-2">
                                  <div>
                                    <h4 className="font-black text-white text-[13px] uppercase tracking-tight">{paper.subjectName}</h4>
                                    <span className="text-[9px] font-mono bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-indigo-400 font-bold uppercase mt-1 inline-block">
                                      {paper.boardName} • Class {paper.grade}
                                    </span>
                                  </div>
                                  <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800 font-black shrink-0">
                                    Ch #{paper.chapterNumber}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400 font-semibold truncate pt-0.5 font-sans">
                                  Title: <span className="text-slate-200 font-bold">{paper.chapterTitle}</span>
                                </p>
                              </div>

                              {/* Direct PDF Link Check Row */}
                              <div className="flex items-center justify-between border-t border-slate-900 pt-2 font-mono text-[10px] select-none mt-1">
                                <a 
                                  href={paper.cloudinaryPdfUrl} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="text-indigo-400 hover:text-white font-bold uppercase flex items-center gap-1 no-underline transition-colors"
                                >
                                  👁️ View PDF Link
                                </a>
                                
                                {/* Trash Delete Control Hook */}
                                <button 
                                  type="button" 
                                  onClick={() => {
                                    setConfirmModal({
                                      show: true,
                                      title: "Wipe Exam Paper Record?",
                                      desc: `Are you sure you want to permanently delete the document linking metadata for Chapter ${paper.chapterNumber} from MongoDB Atlas?`,
                                      onConfirm: async () => {
                                        const res = await fetch(`/api/admin/seed-tests?paperId=${paper._id}`, { method: "DELETE" });
                                        if (res.ok && typeof syncLiveTestBankDirectoryDesk === "function") {
                                          await syncLiveTestBankDirectoryDesk();
                                        }
                                      }
                                    });
                                  }}
                                  className="text-rose-500 hover:text-rose-400 font-bold uppercase cursor-pointer"
                                >
                                  Delete 🗑
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>


            </div>
          )}







          {/* ============================================================================
              🏡 DROP TUITION DESK WORKSPACE VIEWS CANVAS LAYER
              ============================================================================ */}
                   {/* ============================================================================
              🏡 DROP TUITION DESK WORKSPACE VIEWS CANVAS LAYER (SYNTAX ALIGNED)
              ============================================================================ */}
          {activeTab === "DROP_DESK" && (
            <div className="space-y-4 animate-in fade-in duration-100 text-left font-sans">
              
              {/* Header Titles Description Block */}
              <div className="border-b border-slate-800 pb-2.5">
                <span className="text-[8px] font-mono font-black text-rose-400 uppercase tracking-widest block">Platform Discontinuation Room</span>
                <h2 className="text-base font-black text-white uppercase tracking-tight pt-1 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" /> Contract Drop Tuition Desk Queue ({dropTuitionDeskStudents.length})
                </h2>
                <p className="text-[11px] text-slate-500 leading-normal pt-1 font-medium">
                  Purpose of section: Process structural contract drop or discontinuation requests generated by your private educators. Approve the request to reset client profile variables back into marketplace feeds, or reject to maintain active continuation tracking.
                </p>
              </div>

              {/* Data Grids Ingestion Checklist Core */}
              {dropTuitionDeskStudents.length === 0 ? (
                <div className="p-8 bg-slate-950 border border-slate-800 rounded-2xl text-center text-xs font-black text-slate-600 uppercase tracking-widest">
                  No active contract drop requests waiting in administrative review queues.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {dropTuitionDeskStudents.map((tutor) => {
                    // Extract the nested drop items matching the constraint parameter
                    const flaggedDropTuitions = tutor.tutorProfile?.activeTuitions?.filter(t => t.futureStatus === "DROP") || [];
                    
                    return flaggedDropTuitions.map((tuition, idx) => (
                      <div key={tuition._id || idx} className="bg-[#090e18] border-2 border-rose-500/20 rounded-[22px] p-5 flex flex-col justify-between shadow-xl animate-in face-in">
                        
                        <div className="space-y-2 text-left">
                          <div className="flex justify-between items-start border-b border-slate-800 pb-2 select-none">
                            <div>
                              <h4 className="font-black text-white text-base tracking-tight uppercase leading-none">
                                {tuition.parentName}
                              </h4>
                              <span className="text-[9px] font-mono text-slate-400 block pt-1.5 uppercase font-bold">
                                Assigned Instructor: <span className="text-amber-400">{tutor.tutorProfile?.fullName || tutor.name}</span>
                              </span>
                            </div>
                            <span className="text-[8px] font-mono font-black bg-rose-500/10 border border-rose-500/30 px-2 py-0.5 rounded text-rose-400 uppercase tracking-wider shrink-0 animate-pulse">
                              Drop Triggered
                            </span>
                          </div>

                          <div className="text-[11px] space-y-1 text-slate-400 font-mono select-none bg-slate-950 p-2.5 border border-slate-850 rounded-xl">
                            <p><span className="text-slate-500 font-bold font-sans">🗓️ Contract Commencement Date:</span> {tuition.startDate || "N/A"}</p>
                            <p><span className="text-slate-500 font-bold font-sans">💰 Package Flat Fees Amount:</span> ₹{(tuition.feesAmount || 0).toLocaleString()}/mo</p>
                            <p><span className="text-slate-500 font-bold font-sans">🏫 Target Class Grade:</span> Class {tuition.grade || 10} ({tuition.boardName || "CBSE"})</p>
                          </div>
                        </div>

                        {/* DOUBLE-ACTION CONTEXT CONTROLLER OVERRIDES INTERFACE FOR DISCONTINUATION DESK */}
                        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-800/60 font-sans mt-4 select-none">
                          
                          {/* Action Button 1: Reset Student Profile Back to Marketplace */}
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Execute Complete Dropout Reset Routine?",
                                desc: `Purpose: Rips out assignment rows from instructor dashboard tracking arrays, zeroes tuitionDetails parameters within the parent document, and returns "${tuition.parentName}" to the explorer discovery feeds as a brand new lead requirement.`,
                                onConfirm: async () => {
                                  const res = await fetch("/api/admin/actions?action=EXECUTE_DROPOUT_RESET", {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ 
                                      tutorId: tutor._id, 
                                      tuitionRowId: tuition._id, 
                                      studentId: tuition.studentId 
                                    })
                                  });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 bg-rose-600 hover:bg-rose-500 text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer flex items-center justify-center transition shadow shadow-rose-600/10 active:scale-98"
                          >
                            Reset Student Live
                          </button>
                          
                          {/* Action Button 2: Reject Drop Request and Abort */}
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmModal({
                                show: true,
                                title: "Reject Tutor Dropout Request?",
                                desc: `Purpose: Overrides the discontinuation handle, resetting the tutor's futureStatus string back to default PENDING matrices, maintaining the contract continuity state.`,
                                onConfirm: async () => {
                                  const res = await fetch("/api/admin/actions?action=REJECT_DROPOUT_REQUEST", {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ 
                                      tutorId: tutor._id, 
                                      tuitionRowId: tuition._id 
                                    })
                                  });
                                  if (res.ok) await refreshAdminMasterDatabase();
                                }
                              });
                            }}
                            className="h-10 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer transition flex items-center justify-center active:scale-98"
                          >
                            ❌ Reject Drop
                          </button>

                        </div>

                      </div>
                    ));
                  })}
                </div>
              )}
            </div>
          )}




        </div>
      </div>

      {/* POPUP A: UPGRADED MOBILE-RESPONSIVE PAID LEDGER POPUP OVERLAY */}
      {inspectedBillingTuition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4 font-sans animate-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono font-black text-amber-500 uppercase tracking-wider block">Financial Audit Desk Ledger</span>
                <h3 className="text-sm font-black text-white uppercase tracking-tight truncate max-w-[220px]">
                  📊 Clearance Statement History
                </h3>
              </div>
              <button type="button" onClick={() => setInspectedBillingTuition(null)} className="text-slate-500 hover:text-white border border-slate-700 bg-slate-800 rounded-lg p-1 transition cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
              <div className="bg-slate-950 border border-slate-850 p-2.5 rounded-xl font-mono text-[10px] text-slate-400 space-y-0.5">
                <p>Parent Account: <span className="text-white font-bold">{inspectedBillingTuition.parentName}</span></p>
                <p>Allocated Staff: <span className="text-amber-400 font-bold">{inspectedBillingTuition.teacherName}</span></p>
              </div>

              {!inspectedBillingTuition.clearedPaidMilestones || inspectedBillingTuition.clearedPaidMilestones.length === 0 ? (
                <div className="p-6 bg-slate-950/50 border border-dashed border-slate-850 text-center text-xs font-bold text-slate-600 rounded-2xl italic">
                  No successfully cleared payment statements logged on current deployment.
                </div>
              ) : (
                inspectedBillingTuition.clearedPaidMilestones.map((milestone, mIdx) => (
                  <div key={milestone._id || mIdx} className="p-3 bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-between gap-3 text-xs animate-in slide-in-from-bottom-2 duration-150">
                    <div className="space-y-0.5 text-left min-w-0">
                      <span className="font-mono font-bold block truncate max-w-[190px]">✔ Cycle: {milestone.billingRange}</span>
                      <span className="text-[9px] font-mono block text-slate-500 font-bold lowercase leading-none">
                        Received: {milestone.markedPaidAt ? new Date(milestone.markedPaidAt).toLocaleDateString('en-IN') : "N/A"}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-black bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-emerald-400 shrink-0">
                      ₹{milestone.commissionAmount || 0}
                    </span>
                  </div>
                ))
              )}
            </div>

            <button type="button" onClick={() => setInspectedBillingTuition(null)} className="w-full h-10 bg-slate-950 border border-slate-800 hover:bg-slate-900 rounded-xl text-xs font-black text-slate-400 hover:text-white uppercase tracking-wider cursor-pointer shadow active:scale-95 transition-transform">
              Close Ledger view
            </button>
          </div>
        </div>
      )}

      {/* POPUP B: HIGH-FIDELITY COMPLIANT STUDENT PROFILE INSPECTOR */}
      {activeInspectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-3.5 font-sans animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <button type="button" onClick={() => setActiveInspectedStudent(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition cursor-pointer"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5 shadow-sm" /></button>
            <div className="border-b border-slate-800 pb-2"><h3 className="text-xs font-mono font-black text-emerald-400 uppercase tracking-widest">🎒 Detailed Student Profile Specs</h3></div>
            
            {(() => {
              const sp = activeInspectedStudent.studentProfile || {};
              return (
                <div className="space-y-2 text-xs text-slate-300 font-sans leading-relaxed">
                  <p><span className="text-slate-500 font-bold font-sans">Parent Name:</span> <span className="text-white font-black uppercase text-sm">{sp.parentName || "N/A"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Calling Number:</span> <span className="text-slate-200 font-bold font-mono">{sp.callingNumber || "N/A"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">WhatsApp Number:</span> <span className="text-emerald-400 font-bold font-mono">{sp.whatsappNumber || "N/A"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Grade Stream:</span> Class {sp.grade || 1} ({sp.boardName || "CBSE"})</p>
                  <p><span className="text-slate-500 font-bold font-sans">School Log:</span> <span className="text-slate-200 font-semibold">{sp.schoolName || "Private Mode"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Syllabus Required:</span> <span className="text-indigo-400 font-bold">{Array.isArray(sp.subjectsRequired) ? sp.subjectsRequired.join(", ") : "General Pack"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Preferred Gender:</span> <span className="text-purple-400 font-bold uppercase font-mono">{sp.preferredGender || "ANY"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Budget Cap:</span> <span className="text-emerald-400 font-black font-mono">₹{(sp.budgetPerHour || 0).toLocaleString('en-IN')}/hr</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Address Sector:</span> {sp.address || "N/A"} ({sp.area || "City Node"})</p>
                  <p><span className="text-slate-500 font-bold font-sans">Landmark Hub:</span> <span className="text-amber-400 font-bold">{sp.landmark || "N/A"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Class Mode:</span> <span className="px-2 py-0.5 bg-slate-950 rounded border border-slate-800 text-[10px] font-mono font-bold text-slate-400">{sp.isOffline ? "🏠 Face-to-Face Offline" : "💻 Online Virtual"}</span></p>
                  <p><span className="text-slate-500 font-bold font-sans">Verification Vetting:</span> <span className={sp.isVerified ? "text-emerald-400 font-bold" : "text-amber-500 font-bold"}>{sp.isVerified ? "Vetted Badged ✔" : "Pending Vetting"}</span></p>
                  {sp.extraRequirement && <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl leading-normal text-[11px] text-slate-400 italic mt-2">&ldquo;{sp.extraRequirement}&rdquo;</div>}
                </div>
              );
            })()}
          </div>
        </div>
      )}

          {/* POPUP C: HIGH-FIDELITY COMPLIANT TUTOR PROFILE INSPECTOR WITH CERTIFICATE LINKS */}
      {activeInspectedTutor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/85 backdrop-blur-md text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-3.5 font-sans animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            <button type="button" onClick={() => setActiveInspectedTutor(null)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition cursor-pointer"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5 shadow-sm" /></button>
            <div className="border-b border-slate-800 pb-2"><h3 className="text-xs font-mono font-black text-indigo-400 uppercase tracking-widest">👨‍🏫 Detailed Tutor Profile Specs</h3></div>
            
            <div className="space-y-2 text-xs text-slate-300 font-sans leading-relaxed">
              <p><span className="text-slate-500 font-bold font-sans">Instructor Name:</span> <span className="text-white font-black uppercase text-sm">{activeInspectedTutor.fullName || "N/A"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Aadhaar Reference:</span> <span className="text-slate-200 font-bold font-mono">{activeInspectedTutor.aadhaarNumber || "N/A"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Calling Number:</span> <span className="text-slate-200 font-bold font-mono">{activeInspectedTutor.mobileNumber || "N/A"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">WhatsApp Number:</span> <span className="text-emerald-400 font-bold font-mono">{activeInspectedTutor.whatsappNumber || "N/A"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Gender Identity:</span> <span className="text-slate-200 font-bold uppercase font-mono">{activeInspectedTutor.gender || "MALE"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Experience Level:</span> <span className="text-amber-400 font-bold font-mono">{activeInspectedTutor.experienceYears || 0} Years</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Highest Degree:</span> <span className="text-slate-200 font-semibold">{activeInspectedTutor.highestQualification || "N/A"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Current School Log:</span> <span className="text-slate-400 font-medium">{activeInspectedTutor.schoolTeachingName || "Independent Freelance"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Class Range Node:</span> Class {activeInspectedTutor.classRangeFrom || 1} to Class {activeInspectedTutor.classRangeTo || 12}</p>
              <p><span className="text-slate-500 font-bold font-sans">Subjects Taught:</span> <span className="text-indigo-400 font-bold">{activeInspectedTutor.subjects?.join(", ") || "General Syllabus"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Operational Region:</span> {activeInspectedTutor.area || "N/A"}</p>
              <p><span className="text-slate-500 font-bold font-sans">Preferred Sectors:</span> <span className="text-slate-400 font-medium">{activeInspectedTutor.preferredAreas?.join(", ") || "City Hub"}</span></p>
              <p><span className="text-slate-500 font-bold font-sans">Verification Vetting:</span> <span className={activeInspectedTutor.isVerified ? "text-emerald-400 font-bold" : "text-amber-500 font-bold"}>{activeInspectedTutor.isVerified ? "Vetted Badged ✔" : "Awaiting Verification"}</span></p>
              {activeInspectedTutor.description && <div className="p-2.5 bg-slate-950 border border-slate-850 rounded-xl leading-normal text-[11px] text-slate-400 italic my-1">&ldquo;{activeInspectedTutor.description}&rdquo;</div>}
              
              {/* 📑 CLICKABLE CERTIFICATE MANAGER CLOUDINARY HANDLERS */}
              <div className="pt-1.5 space-y-1.5 border-t border-slate-900 mt-2 select-none">
                <span className="text-[9px] font-mono font-black uppercase text-slate-500 block leading-none">Vetted Credentials CV Scans ({activeInspectedTutor.cvImageLinks?.length || 0}):</span>
                {!activeInspectedTutor.cvImageLinks || activeInspectedTutor.cvImageLinks.length === 0 ? (
                  <p className="text-[10px] text-slate-600 font-bold italic pl-0.5">No digital image scan documents linked to this teacher file.</p>
                ) : (
                  <div className="grid grid-cols-1 gap-1.5 pt-0.5 font-mono text-[10px]">
                    {activeInspectedTutor.cvImageLinks.map((link, cIdx) => (
                      <a 
                        key={cIdx} 
                        href={link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-full h-8 bg-slate-950 border border-slate-850 hover:border-slate-750 text-slate-400 hover:text-white rounded-lg flex items-center justify-center gap-1.5 no-underline transition shadow active:scale-95 cursor-pointer uppercase font-black"
                      >
                        👁️ View Credential Scan Certificate #{cIdx + 1}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}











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
