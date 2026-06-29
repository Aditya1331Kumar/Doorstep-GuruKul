"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import SignOutButton from "../../components/SignOutButton";

export default function AdminWorkspace() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // State managers for async dashboard metrics loading loops
  const [allUsers, setAllUsers] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [panelError, setPanelError] = useState("");

  useEffect(() => {
    // 1. Session Protection Gateways
    if (status === "unauthenticated") {
      router.push("/login");
    }

    if (session && session.user.role !== "ADMIN") {
      router.push("/dashboard");
    }

    // 2. Client Side Secure Operational Pull Request
    if (session && session.user.role === "ADMIN") {
      fetch("/api/admin/data")
        .then((res) => {
          if (!res.ok) throw new Error("Restricted admin database network access error.");
          return res.json();
        })
        .then((data) => {
          setAllUsers(data.users || []);
          setLoadingData(false);
        })
        .catch((err) => {
          setPanelError(err.message);
          setLoadingData(false);
        });
    }
  }, [session, status, router]);

  if (status === "loading" || loadingData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-zinc-500 text-sm animate-pulse">
        Synchronizing HQ Admin Databases...
      </div>
    );
  }

  if (panelError) {
    return (
      <div className="min-h-screen bg-black text-red-400 flex items-center justify-center text-sm p-4">
        ❌ Error: {panelError}
      </div>
    );
  }

  // ==========================================
  // OPERATIONAL SEPARATION QUEUE FILTERS
  // ==========================================
  const totalAdmins = allUsers.filter(u => u.role === "ADMIN").length;
  const totalStudents = allUsers.filter(u => u.role === "STUDENT").length;
  const totalTutors = allUsers.filter(u => u.role === "TUTOR").length;
  
  const verifiedTutorsCount = allUsers.filter(u => u.role === "TUTOR" && u.tutorProfile?.isVerified).length;
  const unverifiedTutorsCount = totalTutors - verifiedTutorsCount;

  const unallocatedStudents = allUsers.filter(u => 
    u.role === "STUDENT" && 
    (!u.studentProfile?.tuitionDetails || u.studentProfile.tuitionDetails.assignedTeacherName === "No Teacher Assigned Yet" || u.studentProfile.tuitionDetails.assignedTeacherName === "")
  );

  const pendingDemoStudents = allUsers.filter(u => 
    u.role === "STUDENT" && 
    u.studentProfile?.tuitionDetails?.assignedTeacherName && 
    u.studentProfile.tuitionDetails.assignedTeacherName !== "No Teacher Assigned Yet" && 
    u.studentProfile.tuitionDetails.isDemoConducted === false
  );

  const activeOngoingStudents = allUsers.filter(u => 
    u.role === "STUDENT" && 
    u.studentProfile?.tuitionDetails?.isDemoConducted === true
  );

  const tutorsList = allUsers.filter(u => u.role === "TUTOR");

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col antialiased selection:bg-amber-500 selection:text-black">
      
      {/* GLOBAL LOGO NAV HEADER BAR */}
      <header className="border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="text-lg sm:text-xl font-black tracking-tight text-white no-underline">
            Doorstep<span className="text-amber-500">Gurukul</span>
            <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">HQ Admin</span>
          </a>
          <SignOutButton />
        </div>
      </header>

      {/* CORE DESK SHELL PANEL CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        <div className="space-y-1 border-b border-zinc-900 pb-4">
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Central Control Center</h1>
          <p className="text-zinc-500 text-xs sm:text-sm">Manage live localized onboarding queues, toggle verifications, and monitor ongoing classes.</p>
        </div>

        {/* 1. OPERATIONS OVERVIEW KPI COUTNER METRICS GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col justify-between shadow-xl">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Active Tuition 🟢</span>
            <p className="text-2xl sm:text-3xl font-black text-emerald-400 tracking-tight mt-4">{activeOngoingStudents.length}</p>
          </div>
          <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col justify-between shadow-xl">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">No Teacher ⏳</span>
            <p className="text-2xl sm:text-3xl font-black text-rose-400 tracking-tight mt-4">{unallocatedStudents.length}</p>
          </div>
          <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col justify-between shadow-xl">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Demo Pending 👨‍🏫</span>
            <p className="text-2xl sm:text-3xl font-black text-amber-500 tracking-tight mt-4">{pendingDemoStudents.length}</p>
          </div>
          <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col justify-between shadow-xl">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Tutors Pool 🛡️</span>
            <p className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-4">{verifiedTutorsCount}/{totalTutors}</p>
          </div>
          <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col justify-between shadow-xl">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Admins 🔑</span>
            <p className="text-2xl sm:text-3xl font-black text-purple-400 tracking-tight mt-4">{totalAdmins}</p>
          </div>
        </div>

        {/* Part 2 will inject your Awaiting Allocation and Trial Pending student dashboards directly next... */}
        {/* ========================================== */}
        {/* 2. PIPELINE A: ALLOTMENT QUEUE PANEL       */}
        {/* ========================================== */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-rose-400">⏳</span> Awaiting Tutor Allocation ({unallocatedStudents.length})
          </h2>
          {unallocatedStudents.length === 0 ? (
            <p className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl text-xs text-zinc-500">No matching backlogs open.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {unallocatedStudents.map((student) => {
                const sp = student.studentProfile || {};
                return (
                  <div key={student._id} className="p-5 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-4 shadow-xl">
                    <div className="border-b border-zinc-900 pb-2 flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-white">{student.name}</h3>
                        <p className="text-xs text-zinc-500">Parent: {sp.parentName || "N/A"}</p>
                      </div>
                      <span className="text-xs bg-zinc-900 px-2 py-0.5 rounded text-zinc-400">{sp.grade}</span>
                    </div>
                    <div className="text-xs space-y-1.5 text-zinc-400">
                      <p><span className="text-zinc-600">📚 Subjects:</span> {sp.subjectsRequired?.join(", ")}</p>
                      <p><span className="text-zinc-600">📍 Location:</span> {sp.address} (Near {sp.landmark})</p>
                      <p><span className="text-zinc-600">📞 Parent Phone:</span> <a href={`tel:${sp.callingNumber}`} className="text-emerald-400 hover:underline">{sp.callingNumber}</a></p>
                      <p><span className="text-zinc-600">💵 Budget:</span> <span className="text-amber-500 font-bold">₹{sp.budgetPerHour}/hr Max</span></p>
                    </div>
                    <div className="pt-2 border-t border-zinc-900 space-y-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Fast Allocation Console:</p>
                      <div className="grid grid-cols-2 gap-2">
                        <input type="text" placeholder="Teacher Name" className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-xs rounded-xl focus:outline-none text-white w-full" id={`teacher-${student._id}`} />
                        <input type="number" placeholder="Monthly Fees" className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-xs rounded-xl focus:outline-none text-white w-full" id={`fees-${student._id}`} />
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          const nameVal = document.getElementById(`teacher-${student._id}`).value;
                          const feesVal = document.getElementById(`fees-${student._id}`).value;
                          if (!nameVal || !feesVal) return alert("Please complete form entry parameters first.");
                          const res = await fetch("/api/admin/allocate", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              studentEmail: student.email,
                              assignedTeacherName: nameVal,
                              feesAmount: Number(feesVal),
                              startDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                            })
                          });
                          if (res.ok) { alert("Allocation locked successfully!"); window.location.reload(); }
                          else { alert("Error writing data package to database."); }
                        }}
                        className="w-full py-2 bg-emerald-500 text-black text-xs font-bold rounded-xl cursor-pointer hover:bg-emerald-600 transition"
                      >
                        ⚡ Lock Allocation & Connect Tutor
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ========================================== */}
        {/* 3. PIPELINE B: CROSS DIALLER TRIAL QUEUE   */}
        {/* ========================================== */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-amber-500">📣</span> Tutor Assigned - Demo Pending ({pendingDemoStudents.length})
          </h2>
          {pendingDemoStudents.length === 0 ? (
            <p className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl text-xs text-zinc-500">No trial runs currently pending clearance logs.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingDemoStudents.map((student) => {
                const sp = student.studentProfile || {};
                const td = sp.tuitionDetails || {};
                return (
                  <div key={student._id} className="p-5 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-4 border-l-4 border-l-amber-500 shadow-xl">
                    <div className="border-b border-zinc-900 pb-2 flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-white text-base">{student.name}</h3>
                        <p className="text-xs text-zinc-500">Grade: {sp.grade} ({sp.boardName})</p>
                      </div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">Demo Open</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
                        <p className="text-[10px] text-zinc-500 uppercase">📞 Step 1: Call Parent</p>
                        <p className="text-slate-200 font-bold">{sp.parentName || "Parent"}</p>
                        <a href={`tel:${sp.callingNumber}`} className="text-emerald-400 font-semibold block mt-1 hover:underline">{sp.callingNumber}</a>
                      </div>
                      <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl space-y-1">
                        <p className="text-[10px] text-zinc-500 uppercase">📞 Step 2: Call Tutor</p>
                        <p className="text-slate-200 font-bold truncate">{td.assignedTeacherName}</p>
                        <p className="text-zinc-500 text-[10px] italic mt-1">Check registry number below</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!confirm("Confirm that this parent and teacher have signed off and classes are officially active?")) return;
                        const res = await fetch("/api/admin/clear-demo", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ studentEmail: student.email })
                        });
                        if (res.ok) { alert("Demo success confirmed!"); window.location.reload(); }
                        else { alert("Error clearing log state."); }
                      }}
                      className="w-full py-2 bg-amber-500 text-black text-xs font-bold rounded-xl cursor-pointer hover:bg-amber-600 transition text-center"
                    >
                      ✅ Confirm Demo Success & Start Contract
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Part 3 will inject the Tutor verification lists and close up the global panel wrapper layout next... */}
        {/* ========================================== */}
        {/* 4. PIPELINE C: TUTOR REGISTRY VERIFICATION */}
        {/* ========================================== */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="text-purple-400">🛡️</span> Tutor Verification Management Desk ({tutorsList.length})
          </h2>
          {tutorsList.length === 0 ? (
            <p className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-xl text-xs text-zinc-500">No teachers found in registry indexes.</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {tutorsList.map((tutor) => {
                const tp = tutor.tutorProfile || {};
                const isVerified = tp.isVerified === true;
                return (
                  <div key={tutor._id} className={`p-5 bg-zinc-950 border rounded-2xl space-y-4 shadow-xl transition ${isVerified ? 'border-purple-500/20' : 'border-zinc-900'}`}>
                    <div className="flex justify-between items-start border-b border-zinc-900 pb-2">
                      <div className="flex items-center gap-3">
                        <img 
                          src={tutor.image || "https://unsplash.com"} 
                          alt={tp.fullName || tutor.name} 
                          className="w-10 h-10 rounded-xl object-cover border border-zinc-900"
                        />
                        <div>
                          <h3 className="font-bold text-white">{tp.fullName || tutor.name}</h3>
                          <p className="text-xs text-zinc-500">{tp.highestQualification || "Educator"}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded tracking-wide uppercase ${isVerified ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'}`}>
                        {isVerified ? "✓ Verified" : "Pending"}
                      </span>
                    </div>
                    <div className="text-xs space-y-1.5 text-zinc-400">
                      <p><span className="text-zinc-600 font-medium">📞 Phone Number:</span> <a href={`tel:${tp.mobileNumber}`} className="text-emerald-400 hover:underline">{tp.mobileNumber || "N/A"}</a></p>
                      <p><span className="text-zinc-600 font-medium">💬 WhatsApp Sync:</span> <a href={`https://wa.me{tp.whatsappNumber}`} target="_blank" className="text-emerald-400 hover:underline">{tp.whatsappNumber || "N/A"}</a></p>
                      <p><span className="text-zinc-600 font-medium">🎯 Local Sectors:</span> <span className="text-amber-500 font-medium">{tp.preferredAreas?.join(", ") || "N/A"}</span></p>
                      <p><span className="text-zinc-600 font-medium">💵 Expected Fee:</span> <span className="text-slate-200 font-bold">₹{tp.hourlyRate || 0}/hr</span></p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await fetch("/api/admin/toggle-verify", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ tutorEmail: tutor.email, currentStatus: isVerified })
                        });
                        if (res.ok) { 
                          alert(`Status updated for ${tp.fullName || tutor.name}!`); 
                          window.location.reload(); 
                        } else {
                          alert("Failed to change verification parameter.");
                        }
                      }}
                      className={`w-full py-2 text-xs font-bold rounded-xl cursor-pointer transition ${isVerified ? 'bg-zinc-900 text-purple-400 border border-zinc-800 hover:bg-zinc-900/60' : 'bg-purple-600 text-white hover:bg-purple-700'}`}
                    >
                      {isVerified ? "🔒 Revoke Verification Status" : "🛡️ Grant Verification Badge"}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </main>

      {/* SYSTEM ADMINISTRATIVE FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950/20 py-6 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-zinc-600 tracking-wide">
            © {new Date().getFullYear()} Doorstep Gurukul Command Headquarters. Encryption token verified live via local Node runtime infrastructure protocols.
          </p>
        </div>
      </footer>

    </div>
  );
}
