"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { CldUploadWidget } from "next-cloudinary";
import { 
  User, GraduationCap, MapPin, Phone, HelpCircle, ArrowRight, ArrowLeft, BookOpen, 
  AlertTriangle, UploadCloud, X, CheckCircle, Info, Landmark, Layers, Briefcase, FileText
} from 'lucide-react';

export default function Onboarding() {
  const router = useRouter();
  const { data: session, update } = useSession(); 
  
  const [role, setRole] = useState(""); // 'STUDENT' or 'TUTOR'
  const [studentStep, setStudentStep] = useState(1);
  const [tutorStep, setTutorStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ========================================================
  // ⚙️ GLOBAL PLATFORM CONFIGURATION OPTION MATRICES
  // ========================================================
  const regionalHubAreas = [
    "Gomti Nagar or Extension", "Jankipuram or Extension", "Kalyanpur", "Vikas Nagar", "Aminabad", "Near IIM Road", "Kaiserbagh", "Ashiyana", "TranspotNagar", "Amausi",
    "Aliganj", "TedhiPuliya", "Indranagar", "HazratGanj", "Khurram Nagar", "Telibagh", "CharBagh", "RajajiPuram", "Sushant Golf City", "Vrindavan Yojna",
    "Chinhat", "Kamta", "MahaNagar", "Kapurthala", "Nirala Nagar", "Chowk", "Aishbagh", "LDA Colony", "Patrakarpuram", "Thakurganj",
    "Eldeco Green", "HussainGanj", "Sarojini Nagar", "Kursi Road", "Shaheed Path", "Alambagh", "Kanpur Road", "BKT", "Vibhuti Khand ", "Vinay Khand",
    "Not found the city I live"
  ];

  const standardGradeOptions = ["LKG", "UKG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "Other"];
  const institutionalBoards = ["CBSE", "ICSE", "UP Board", "Other"];

  // ========================================================
  // 🎓 STUDENT INPUT FIELDS MATRICES
  // ========================================================
  const [parentName, setParentName] = useState("");
  const [studentCalling, setStudentCalling] = useState("");
  const [studentWhatsapp, setStudentWhatsapp] = useState("");
  const [grade, setGrade] = useState("10");
  const [boardName, setBoardName] = useState("CBSE");
  const [studentSchoolName, setStudentSchoolName] = useState("");
  const [subjectsRequired, setSubjectsRequired] = useState("");
  const [preferredGender, setPreferredGender] = useState("ANY");
  const [budgetPerHour, setBudgetPerHour] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [studentArea, setStudentArea] = useState("City 1");
  const [extraRequirement, setExtraRequirement] = useState("");
  const [isOffline, setIsOffline] = useState("true"); // String true/false for binding layout select nodes

  // ========================================================
  // 👨‍🏫 TUTOR INPUT FIELDS MATRICES
  // ========================================================
  const [tutorFullName, setTutorFullName] = useState("");
  const [tutorMobile, setTutorMobile] = useState("");
  const [tutorWhatsapp, setTutorWhatsapp] = useState("");
  const [tutorGender, setTutorGender] = useState("MALE");
  const [experienceYears, setExperienceYears] = useState("");
  const [schoolTeachingName, setSchoolTeachingName] = useState("");
  const [classRangeFrom, setClassRangeFrom] = useState("1");
  const [classRangeTo, setClassRangeTo] = useState("12");
  const [highestQualification, setHighestQualification] = useState("");
  const [tutorSubjects, setTutorSubjects] = useState("");
  const [preferredAreas, setPreferredAreas] = useState("");
  const [tutorArea, setTutorArea] = useState("City 1");
  const [tutorDescription, setTutorDescription] = useState("");
  const [tutorAadhaar, setTutorAadhaar] = useState("");
  const [localCVImages, setLocalCVImages] = useState([]); // Up to 2 pages images links strings array

    // ========================================================
  // 📸 NEXT-CLOUDINARY SUCCESS LINK LISTENER WIDGET (BED & BITE MATCH)
  // ========================================================
  const handleCVUploadSuccess = (result) => {
    if (result?.info?.secure_url) {
      if (localCVImages.length >= 2) {
        setError("⚠️ Document Boundary: Maximum 2 pages allowed for your tutor CV records.");
        return;
      }
      setLocalCVImages(prev => [...prev, result.info.secure_url]);
    }
  };

  // ========================================================
  // 📡 CENTRAL PROFILE ONBOARDING DISPATCH MUTATOR
  // ========================================================
    const handleSaveProfile = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let profileData = {};

      if (role === "TUTOR") {
        // Enforce fallback logic if whatsapp fields remain completely unentered
        const processedTutorWhatsapp = tutorWhatsapp.trim() ? Number(tutorWhatsapp) : Number(tutorMobile);

        profileData = {
          fullName: tutorFullName.trim(),
          mobileNumber: Number(tutorMobile),
          whatsappNumber: processedTutorWhatsapp,
          gender: tutorGender,
          experienceYears: Number(experienceYears),
          schoolTeachingName: schoolTeachingName.trim(),
          classRangeFrom: isNaN(Number(classRangeFrom)) ? 0 : Number(classRangeFrom),
          classRangeTo: isNaN(Number(classRangeTo)) ? 0 : Number(classRangeTo),
          highestQualification: highestQualification.trim(),
          subjects: tutorSubjects.split(",").map(s => s.trim()).filter(Boolean),
          preferredAreas: preferredAreas.split(",").map(a => a.trim()).filter(Boolean),
          area: tutorArea,
          description: tutorDescription.trim(),
          aadhaarNumber: tutorAadhaar.trim() ? Number(tutorAadhaar) : 0,
          cvImageLinks: localCVImages,
          activeTuitions: []
        };
      } else {
        // Enforce fallback logic if optional fields are empty strings parameters
        const processedStudentWhatsapp = studentWhatsapp.trim() ? Number(studentWhatsapp) : Number(studentCalling);
        const processedBudget = budgetPerHour.trim() ? Number(budgetPerHour) : 0;
        
        // Custom grade indexing parsing
        let integerGrade = 10;
        if (grade === "LKG") integerGrade = -1;
        else if (grade === "UKG") integerGrade = 0;
        else if (grade === "Other") integerGrade = 99;
        else integerGrade = Number(grade || 10);

        profileData = {
          parentName: parentName.trim(),
          callingNumber: Number(studentCalling),
          whatsappNumber: processedStudentWhatsapp,
          grade: integerGrade,
          boardName: boardName,
          schoolName: studentSchoolName.trim(),
          subjectsRequired: subjectsRequired.split(",").map(s => s.trim()).filter(Boolean),
          preferredGender: preferredGender,
          budgetPerHour: processedBudget,
          address: address.trim(),
          landmark: landmark.trim(),
          extraRequirement: extraRequirement.trim(),
          isOffline: isOffline === "true",
          area: studentArea
        };
      }

      const res = await fetch("/api/auth/onboard", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, profileData }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to commit onboarding data records.");

      // Updates NextAuth token states so user roles persist live across layout sessions
      await update({ role: role });

      // ✅ DYNAMIC ROLE REDIRECTION SYSTEM: Forwards users straight to their target landing pages
      if (role === "TUTOR") {
        console.log("🚀 Onboarding Success: Moving tutor to Tutor Opportunities Dashboard...");
        router.push("/dashboard/tutor");
      } else {
        console.log("🚀 Onboarding Success: Moving parent to Student Allocation Dashboard...");
        router.push("/dashboard/student");
      }

      router.refresh();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 sm:p-6 bg-[#070b13] text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-black relative">
      
      {/* Structural layout decorations bloom */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none select-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none select-none" />

      <div className="w-full max-w-md bg-slate-900 border border-slate-800/80 rounded-[28px] p-5 sm:p-7 shadow-2xl space-y-5 relative z-10 transition-all">
        
        <div className="text-center select-none space-y-1">
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">Complete Profile Setup</h2>
          <p className="text-xs text-slate-400">Sync account variables natively across Doorstep Gurukul cloud systems.</p>
        </div>

        {error && <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs font-bold leading-snug animate-in fade-in">{error}</div>}

        {/* ========================================================
            🏁 SECTION A: MASTER COMPLIANT ROLE SELECTION LAYOUT CARDS
            ======================================================== */}
        {!role ? (
          <div className="space-y-4 select-none">
            <label className="text-[10px] font-mono font-black uppercase tracking-wider text-slate-500 block text-center">Select profile roles *</label>
            <div className="grid grid-cols-1 gap-3">
              <button type="button" onClick={() => setRole("STUDENT")} className="w-full p-5 bg-slate-950/60 border border-slate-800/60 hover:border-emerald-500 rounded-2xl text-left cursor-pointer transition-all active:scale-[0.99] group">
                <h3 className="font-black text-emerald-400 text-sm uppercase tracking-wide flex items-center gap-1.5">🎒 Student / Parent  <span className="text-[9px] font-mono lowercase tracking-normal text-slate-500 font-normal opacity-0 group-hover:opacity-100 transition-opacity ml-auto">select &rarr;</span></h3>
                <p className="text-xs text-slate-400 mt-1 leading-normal">Onboard parameters to map vetting pipelines and book demo sessions.</p>
              </button>
              <button type="button" onClick={() => setRole("TUTOR")} className="w-full p-5 bg-slate-950/60 border border-slate-800/60 hover:border-amber-500 rounded-2xl text-left cursor-pointer transition-all active:scale-[0.99] group">
                <h3 className="font-black text-amber-500 text-sm uppercase tracking-wide flex items-center gap-1.5">👨‍🏫 Private Educator / Home tutor <span className="text-[9px] font-mono lowercase tracking-normal text-slate-500 font-normal opacity-0 group-hover:opacity-100 transition-opacity ml-auto">select &rarr;</span></h3>
                <p className="text-xs text-slate-400 mt-1 leading-normal">Submit certification documents, preferred micro-sectors, and active curriculum criteria lanes.</p>
              </button>
            </div>
          </div>
        ) : (
          /* ========================================================
             🏁 SECTION B: MULTI-STEP PROGRESSIVE SHEET DESK SYSTEM 
             ======================================================== */
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 select-none">
              <span className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest">
                Setup {role} Mode {role === "STUDENT" ? `(Step ${studentStep}/4)` : `(Step ${tutorStep}/4)`}
              </span>
              <button type="button" onClick={() => { setRole(""); setStudentStep(1); setTutorStep(1); }} className="text-xs font-bold text-amber-500 hover:text-amber-400 transition cursor-pointer">Change Role</button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); }} className="max-h-[62vh] overflow-y-auto pr-1 text-left font-sans">
              
              {/* ========================================================
                  🎓 TIER 1 FLOW: STUDENT / PARENT CONSOLE TRACK
                  ======================================================== */}
              {role === "STUDENT" && (
                <div className="space-y-4">
                  
                  {/* STUDENT STEP 1: INITIAL PARENT IDENTITY DATA KEYS */}
                  {studentStep === 1 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Parent / Guardian Full Name <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <input type="text" required value={parentName} onChange={(e) => setParentName(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition shadow-inner" placeholder="e.g. Rajesh Kumar" />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Primary Calling Number <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <div className="relative flex items-center">
                          <span className="absolute left-3 font-mono text-xs font-black text-slate-500 select-none pointer-events-none">+91</span>
                          <input type="number" required value={studentCalling} onChange={(e) => setStudentCalling(e.target.value)} className="w-full h-10 pl-11 pr-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition shadow-inner" placeholder="9876543210" />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">WhatsApp Number <span className="text-slate-500 text-[8px] font-mono font-bold">optional</span></label>
                        <div className="relative flex items-center">
                          <span className="absolute left-3 font-mono text-xs font-black text-slate-500 select-none pointer-events-none">+91</span>
                          <input type="number" value={studentWhatsapp} onChange={(e) => setStudentWhatsapp(e.target.value)} className="w-full h-10 pl-11 pr-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition shadow-inner" placeholder="Leave blank to use calling number" />
                        </div>
                      </div>

                      <button type="button" onClick={() => { if (parentName.trim() && studentCalling.trim()) { setError(""); setStudentStep(2); } else { setError("Please fill out parent name and calling number fields."); } }} className="w-full h-11 mt-4 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl bg-emerald-400 hover:bg-emerald-500 transition shadow active:scale-98 cursor-pointer flex items-center justify-center gap-1"><span>Next: Academic Grid</span> <ArrowRight className="w-3.5 h-3.5" /></button>
                    </div>
                  )}
                  {/* STUDENT STEP 2: RE-ENGINEERED SELECT DATA GRIDS */}
                  {studentStep === 2 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Target Class / Grade <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                          <select value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition cursor-pointer">
                            {standardGradeOptions.map((opt, k) => (
                              <option key={k} value={opt}>{opt === "Other" ? "Other Standard" : `Class ${opt}`}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Educational Board <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                          <select value={boardName} onChange={(e) => setBoardName(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition cursor-pointer">
                            {institutionalBoards.map((brd, k) => (
                              <option key={k} value={brd}>{brd}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Current Enrolled School Name <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <input type="text" required value={studentSchoolName} onChange={(e) => setStudentSchoolName(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition shadow-inner" placeholder="e.g. Delhi Public School" />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Subjects Required <span className="text-rose-500 text-[8px] font-mono font-bold">required (comma-separated)</span></label>
                        <input type="text" required value={subjectsRequired} onChange={(e) => setSubjectsRequired(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition shadow-inner" placeholder="e.g. Mathematics, Science, English" />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4 select-none">
                        <button type="button" onClick={() => setStudentStep(1)} className="w-full h-11 bg-slate-950 border border-slate-800 text-slate-400 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer transition hover:bg-slate-850">&larr; Back</button>
                        <button type="button" onClick={() => { if (studentSchoolName.trim() && subjectsRequired.trim()) { setError(""); setStudentStep(3); } else { setError("Please declare school association and necessary core subjects."); } }} className="w-full h-11 bg-emerald-400 hover:bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition shadow cursor-pointer flex items-center justify-center gap-1"><span>Next: Locality</span> &rarr;</button>
                      </div>
                    </div>
                  )}
                  {/* STUDENT STEP 3: HIGH CAPACITY LOCALITY HUB INTAKE */}
                  {studentStep === 3 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Select Home city <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <select value={studentArea} onChange={(e) => setStudentArea(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition cursor-pointer">
                          {regionalHubAreas.map((zone, k) => (
                            <option key={k} value={zone}>{zone}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1"> Home Physical Address <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition" placeholder="e.g. Do Not Give exact House / Flat Number " />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Any Reference Point <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <input type="text" required value={landmark} onChange={(e) => setLandmark(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition" placeholder="e.g. Near Hanuman Temple Complex" />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4 select-none">
                        <button type="button" onClick={() => setStudentStep(2)} className="w-full h-11 bg-slate-950 border border-slate-800 text-slate-400 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer hover:bg-slate-850">&larr; Back</button>
                        <button type="button" onClick={() => { if (address.trim() && landmark.trim()) { setError(""); setStudentStep(4); } else { setError("Please finalize detailed residential location specifications parameters."); } }} className="w-full h-11 bg-emerald-400 hover:bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition shadow cursor-pointer flex items-center justify-center gap-1"><span>Next: Budget</span> &rarr;</button>
                      </div>
                    </div>
                  )}

                  {/* STUDENT STEP 4: BUDGET MATRIX & ONLINE/OFFLINE STRATEGY CHANNELS */}
                  {studentStep === 4 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Preferred Budget (₹ / month) <span className="text-slate-500 text-[8px] font-mono font-bold">optional</span></label>
                        <input type="number" value={budgetPerHour} onChange={(e) => setBudgetPerHour(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition" placeholder="e.g. 400" />
                        {/* ✅ REQUIRED STRATEGIC VALUE NOTE SUB-LABEL PLACEMENT */}
                        <span className="text-[10px] text-amber-400/90 font-medium block pt-1 leading-normal pl-0.5"><Info className="w-3 h-3 inline mr-0.5 mb-0.5" /> Pro-tip: Increasing monthly budget attracts more premium verified tutors.</span>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Tuition Mode *</label>
                        <select value={isOffline} onChange={(e) => setIsOffline(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-emerald-400 focus:outline-none cursor-pointer">
                          <option value="true">🏡 OFFLINE HOME TUITION </option>
                          <option value="false">💻 ONLINE CLASS SESSIONS</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Extra Requirements / Timing Schedules <span className="text-slate-500 text-[8px] font-mono font-bold">optional</span></label>
                        <textarea value={extraRequirement} onChange={(e) => setExtraRequirement(e.target.value)} rows="2" className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-emerald-500 transition resize-none" placeholder="e.g. Prefer classes after 5 PM, need deep focus on Mathematics..." />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Tutor Gender Preferences *</label>
                        <select value={preferredGender} onChange={(e) => setPreferredGender(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none cursor-pointer"><option value="ANY">No Preference (Any Teacher)</option><option value="MALE">Male Mentor Allocation Only</option><option value="FEMALE">Female Mentor Allocation Only</option></select>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4 select-none">
                        <button type="button" disabled={loading} onClick={() => setStudentStep(3)} className="w-full h-11 bg-slate-950 border border-slate-800 text-slate-400 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer hover:bg-slate-850">← Back</button>
                        <button type="button" disabled={loading} onClick={handleSaveProfile} className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow transition cursor-pointer flex items-center justify-center">{loading ? "Committing Clusters..." : "Finish & Submit 🎉"}</button>
                      </div>
                    </div>
                  )}

                </div>
              )}
              {/* ========================================================
                  👨‍🏫 TIER 2 FLOW: TUTOR / PRIVATE MENTOR TRACK
                  ======================================================== */}
              {role === "TUTOR" && (
                <div className="space-y-4">
                  
                  {/* TUTOR STEP 1: PERSONAL INITIAL CONTRACT ANCHORS */}
                  {tutorStep === 1 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Full Legal Name <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <input type="text" required value={tutorFullName} onChange={(e) => setTutorFullName(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="e.g. Amit Kumar" />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Mobile Contact Number <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <div className="relative flex items-center">
                          <span className="absolute left-3 font-mono text-xs font-black text-slate-500 select-none pointer-events-none">+91</span>
                          <input type="number" required value={tutorMobile} onChange={(e) => setTutorMobile(e.target.value)} className="w-full h-10 pl-11 pr-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="9876543210" />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">WhatsApp Number <span className="text-slate-500 text-[8px] font-mono font-bold">optional</span></label>
                        <div className="relative flex items-center">
                          <span className="absolute left-3 font-mono text-xs font-black text-slate-500 select-none pointer-events-none">+91</span>
                          <input type="number" value={tutorWhatsapp} onChange={(e) => setTutorWhatsapp(e.target.value)} className="w-full h-10 pl-11 pr-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="Leave blank to sync mobile number" />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Gender *</label>
                        <select value={tutorGender} onChange={(e) => setTutorGender(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none cursor-pointer"><option value="MALE">Male Professional Tier</option><option value="FEMALE">Female Professional Tier</option></select>
                      </div>

                      <button type="button" onClick={() => { if (tutorFullName.trim() && tutorMobile.trim()) { setError(""); setTutorStep(2); } else { setError("Please map name parameters and mobile anchors."); } }} className="w-full h-11 mt-4 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl bg-amber-400 hover:bg-amber-500 transition shadow active:scale-98 cursor-pointer flex items-center justify-center gap-1"><span>Next: Credentials</span> <ArrowRight className="w-3.5 h-3.5" /></button>
                    </div>
                  )}

                  {/* TUTOR STEP 2: PROFESSIONAL ACADEMIC ATTAINMENTS SHEETS */}
                  {tutorStep === 2 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Total Experience (In Years) <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                          <input type="number" required value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="e.g. 6" />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Highest Qualification degree <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                          <input type="text" required value={highestQualification} onChange={(e) => setHighestQualification(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="e.g. M.Sc Mathematics" />
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Current Institutional/School Association <span className="text-slate-500 text-[8px] font-mono font-bold">optional</span></label>
                        <input type="text" value={schoolTeachingName} onChange={(e) => setSchoolTeachingName(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="e.g. St. Xavier's Academy (Leave blank if none)" />
                      </div>

                      <div>
                        {/* ✅ STRATEGIC ATTRACTIVE parental GUIDANCE NOTE RE-ENGINEERED */}
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Bio / Professional Pitch Summary <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <textarea value={tutorDescription} onChange={(e) => setTutorDescription(e.target.value)} rows="3" className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition resize-none" placeholder="Tell all about your degrees and high qualifications to attract more parents matching your expert curriculum segments..." />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4 select-none">
                        <button type="button" onClick={() => setTutorStep(1)} className="w-full h-11 bg-slate-950 border border-slate-800 text-slate-400 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer hover:bg-slate-850">&larr; Back</button>
                        <button type="button" onClick={() => { if (experienceYears.trim() && highestQualification.trim() && tutorDescription.trim()) { setError(""); setTutorStep(3); } else { setError("Please input qualifications metrics and complete your profile bio summary block."); } }} className="w-full h-11 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition shadow cursor-pointer flex items-center justify-center gap-1"><span>Next: Scope</span> &rarr;</button>
                      </div>
                    </div>
                  )}
                  {/* TUTOR STEP 3: LOGISTICAL MAPPING RADIAL SPHERES */}
                  {tutorStep === 3 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Select Your Home Location <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                        <select value={tutorArea} onChange={(e) => setTutorArea(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition cursor-pointer">
                          {regionalHubAreas.map((zone, k) => (
                            <option key={k} value={zone}>{zone}</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">You Teach From <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                          <select value={classRangeFrom} onChange={(e) => setClassRangeFrom(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none cursor-pointer">{standardGradeOptions.filter(g=>g!=="Other").map((g,k)=>(<option key={k} value={g==='LKG'?-1:g==='UKG'?0:g}>Class {g}</option>))}</select>
                        </div>
                        <div>
                          <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1"> To <span className="text-rose-500 text-[8px] font-mono font-bold">required</span></label>
                          <select value={classRangeTo} onChange={(e) => setClassRangeTo(e.target.value)} className="w-full h-10 px-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none cursor-pointer">{standardGradeOptions.filter(g=>g!=="Other").map((g,k)=>(<option key={k} value={g==='LKG'?-1:g==='UKG'?0:g}>Class {g}</option>))}</select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Subjects You Teach <span className="text-rose-500 text-[8px] font-mono font-bold">required (comma-separated)</span></label>
                        <input type="text" required value={tutorSubjects} onChange={(e) => setTutorSubjects(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="e.g. Physics, Chemistry, Calculus" />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Preferred Localities / Sectors <span className="text-rose-500 text-[8px] font-mono font-bold">required (comma-separated)</span></label>
                        <input type="text" required value={preferredAreas} onChange={(e) => setPreferredAreas(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="e.g. Hazratganj sector A, sector B...." />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4 select-none">
                        <button type="button" onClick={() => setTutorStep(2)} className="w-full h-11 bg-slate-950 border border-slate-800 text-slate-400 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer hover:bg-slate-850">&larr; Back</button>
                        <button type="button" onClick={() => { if (tutorSubjects.trim() && preferredAreas.trim()) { setError(""); setTutorStep(4); } else { setError("Please declare comfort subjects and targeted neighborhood localities parameters."); } }} className="w-full h-11 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition shadow cursor-pointer flex items-center justify-center gap-1"><span>Next: Assets</span> &rarr;</button>
                      </div>
                    </div>
                  )}

                  {/* TUTOR STEP 4: MANDATORY/OPTIONAL DOCS & CLOUDINARY UPLOAD MATRICES */}
                  {tutorStep === 4 && (
                    <div className="space-y-3.5 animate-in fade-in duration-100">
                      <div>
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">National Aadhaar Number <span className="text-amber-500 text-[10px] font-mono font-bold">( Its Optional)</span></label>
                        <input type="number" value={tutorAadhaar} onChange={(e) => setTutorAadhaar(e.target.value)} className="w-full h-10 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition" placeholder="12-Digit Numeric Card ID" />
                      </div>

                      {/* ✅ NEXT-CLOUDINARY IMAGE ATTACH WIDGET (BED & BITE ARCHITECTURE SHARED EXCLUSIVELY) */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono font-black uppercase text-slate-400 block mb-1">Attach Professional CV / Resume Sheets <span className="text-amber-500 text-[10px] font-mono font-bold"> / Its Optional (Max 2 Pages)</span></label>
                        <CldUploadWidget 
                          uploadPreset="bed_and_bite" 
                          onSuccess={handleCVUploadSuccess}
                          options={{ maxFiles: 2, multiple: true, sources: ["local", "camera"] }}
                        >
                          {({ open }) => (
                            <button
                              type="button"
                              onClick={() => open()}
                              className="w-full h-14 border border-dashed border-slate-800 hover:border-slate-700/80 rounded-xl relative flex items-center justify-center gap-2 bg-slate-950 transition cursor-pointer text-slate-400 text-[10px] font-bold uppercase tracking-wider shadow-inner"
                            >
                              <UploadCloud className="w-4 h-4 text-amber-500 shrink-0" />
                              <span>Launch Cloudinary Document Linker</span>
                            </button>
                          )}
                        </CldUploadWidget>

                        <div className="flex gap-2 pt-2 select-none">
                          {localCVImages.map((link, idx) => (
                            <div key={idx} className="w-14 h-14 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden group shadow-inner">
                              <img src={link} alt="cv thumbnail" className="w-full h-full object-cover" />
                              <button type="button" onClick={() => setLocalCVImages(prev => prev.filter((_, i) => i !== idx))} className="absolute inset-0 bg-rose-600/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl cursor-pointer"><X className="w-4 h-4" /></button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-4 select-none">
                        <button type="button" disabled={loading} onClick={() => setTutorStep(3)} className="w-full h-11 bg-slate-950 border border-slate-800 text-slate-400 font-bold rounded-xl text-xs uppercase tracking-wider cursor-pointer hover:bg-slate-850">← Back</button>
                        <button type="button" disabled={loading} onClick={handleSaveProfile} className="w-full h-11 bg-gradient-to-r from-amber-500 to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow transition cursor-pointer flex items-center justify-center">{loading ? "Committing Profiles..." : "Finish & Submit 🎉"}</button>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </form>
          </div>
        )}
      </div>
    </div>
  );
}
