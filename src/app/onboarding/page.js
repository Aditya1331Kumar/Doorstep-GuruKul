"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function Onboarding() {
  const router = useRouter();
  const { data: session, update } = useSession(); 
  
  const [role, setRole] = useState(""); // 'STUDENT' or 'TUTOR'
  const [studentStep, setStudentStep] = useState(1); // Tracks Student Steps (1, 2, 3)
  const [tutorStep, setTutorStep] = useState(1);     // Tracks Tutor Steps (1, 2, 3)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // STUDENT INPUT STATES
  // ==========================================
  const [parentName, setParentName] = useState("");
  const [studentCalling, setStudentCalling] = useState("");
  const [studentWhatsapp, setStudentWhatsapp] = useState("");
  const [grade, setGrade] = useState("");
  const [boardName, setBoardName] = useState("");
  const [studentSchoolName, setStudentSchoolName] = useState("");
  const [subjectsRequired, setSubjectsRequired] = useState("");
  const [preferredGender, setPreferredGender] = useState("ANY");
  const [budgetPerHour, setBudgetPerHour] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");

  // ==========================================
  // TUTOR INPUT STATES
  // ==========================================
  const [tutorFullName, setTutorFullName] = useState("");
  const [tutorMobile, setTutorMobile] = useState("");
  const [tutorWhatsapp, setTutorWhatsapp] = useState("");
  const [tutorGender, setTutorGender] = useState("MALE");
  const [experienceYears, setExperienceYears] = useState("");
  const [schoolTeachingName, setSchoolTeachingName] = useState("");
  const [classRangeFrom, setClassRangeFrom] = useState("");
  const [classRangeTo, setClassRangeTo] = useState("");
  const [highestQualification, setHighestQualification] = useState("");
  const [tutorSubjects, setTutorSubjects] = useState("");
  const [preferredAreas, setPreferredAreas] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");

  // ==========================================
  // CENTRAL DATABASE SUBMISSION ENGINE
  // ==========================================
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let profileData = {};

      if (role === "TUTOR") {
        profileData = {
          fullName: tutorFullName,
          mobileNumber: tutorMobile,
          whatsappNumber: tutorWhatsapp,
          gender: tutorGender,
          experienceYears: Number(experienceYears),
          schoolTeachingName,
          classRangeFrom,
          classRangeTo,
          highestQualification,
          subjects: tutorSubjects.split(",").map(s => s.trim()),
          preferredAreas: preferredAreas.split(",").map(a => a.trim()),
          hourlyRate: Number(hourlyRate)
        };
      } else {
        profileData = {
          parentName,
          callingNumber: studentCalling,
          whatsappNumber: studentWhatsapp,
          grade,
          boardName,
          schoolName: studentSchoolName,
          subjectsRequired: subjectsRequired.split(",").map(s => s.trim()),
          preferredGender,
          budgetPerHour: Number(budgetPerHour),
          address,
          landmark
        };
      }

      const res = await fetch("/api/auth/onboard", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, profileData }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save data");

      await update({ role: role });
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // We leave the template rendering configuration open for Part 2...
    return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-black text-white">
      <div className="w-full max-w-md bg-zinc-950 border border-zinc-900 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header Title Section */}
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold">Complete Your Profile</h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">Help Doorstep Gurukul configure your account features.</p>
        </div>

        {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs">{error}</div>}

        {/* SECTION A: ROLE SELECTION CARDS */}
        {!role ? (
          <div className="space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block text-center">Please select your account type:</label>
            <div className="grid grid-cols-1 gap-3">
              <button type="button" onClick={() => setRole("STUDENT")} className="w-full p-5 bg-zinc-900 border border-zinc-800 hover:border-emerald-500 rounded-xl text-left cursor-pointer transition active:scale-[0.99]">
                <h3 className="font-bold text-emerald-400 text-base">🎒 I am a Student / Parent</h3>
                <p className="text-xs text-zinc-400 mt-1">Find verified local home tutors matching your academic parameters.</p>
              </button>
              <button type="button" onClick={() => setRole("TUTOR")} className="w-full p-5 bg-zinc-900 border border-zinc-800 hover:border-amber-500 rounded-xl text-left cursor-pointer transition active:scale-[0.99]">
                <h3 className="font-bold text-amber-500 text-base">👨‍🏫 I am a Home Tutor</h3>
                <p className="text-xs text-zinc-400 mt-1">Offer private physical tutoring sessions across flexible localities.</p>
              </button>
            </div>
          </div>
        ) : (
          /* SECTION B: MULTI-STEP FORM PANEL WRAPPER */
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                Setup {role} Account {role === "STUDENT" ? `(Step ${studentStep}/3)` : `(Step ${tutorStep}/3)`}
              </span>
              <button type="button" onClick={() => { setRole(""); setStudentStep(1); setTutorStep(1); }} className="text-xs text-amber-500 hover:underline">Change Role</button>
            </div>

            {/* Active Form Tag Wrapper */}
            <form onSubmit={handleSaveProfile} className="max-h-[65vh] overflow-y-auto pr-1">
              
              {/* Part 3 will inject Student Steps here */}
                            {/* ========================================== */}
              {/* ROLE CONTENT: STUDENT FLOW */}
              {/* ========================================== */}
              {role === "STUDENT" && (
                <div className="space-y-4">
                  
                  {/* STUDENT STEP 1: IDENTITY & BASIC INFO */}
                  {studentStep === 1 && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Parent / Guardian Name</label>
                        <input type="text" required value={parentName} onChange={(e) => setParentName(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="Rajesh Kumar" />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Calling Number</label>
                          <input type="tel" required value={studentCalling} onChange={(e) => setStudentCalling(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="98765..." />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">WhatsApp Number</label>
                          <input type="tel" required value={studentWhatsapp} onChange={(e) => setStudentWhatsapp(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="98765..." />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-1">
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Class/Grade</label>
                          <input type="text" required value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="Class 10" />
                        </div>
                        <div className="col-span-2">
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Board Affiliation</label>
                          <input type="text" required value={boardName} onChange={(e) => setBoardName(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="CBSE / ICSE / UP Board" />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Current School Name</label>
                        <input type="text" required value={studentSchoolName} onChange={(e) => setStudentSchoolName(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="Delhi Public School" />
                      </div>

                      <button 
                        type="button" 
                        onClick={() => {
                          if (parentName && studentCalling && studentWhatsapp && grade && boardName && studentSchoolName) {
                            setError("");
                            setStudentStep(2);
                          } else {
                            setError("Please fill out all fields in Step 1 before moving forward.");
                          }
                        }} 
                        className="w-full py-3 mt-4 text-black font-bold rounded-xl bg-emerald-500 hover:bg-emerald-600 transition text-sm cursor-pointer"
                      >
                        Next: Academic Needs →
                      </button>
                    </div>
                  )}

                  {/* STUDENT STEP 2: ACADEMIC NEEDS */}
                  {studentStep === 2 && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Subjects Required (comma-separated)</label>
                        <input type="text" required value={subjectsRequired} onChange={(e) => setSubjectsRequired(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="Mathematics, Physics" />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Teacher Gender Preference</label>
                        <select value={preferredGender} onChange={(e) => setPreferredGender(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500">
                          <option value="ANY">No Preference (Any Teacher)</option>
                          <option value="MALE">Male Teacher Only</option>
                          <option value="FEMALE">Female Teacher Only</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Maximum Budget (₹ / hour)</label>
                        <input type="number" required value={budgetPerHour} onChange={(e) => setBudgetPerHour(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="400" />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4">
                        <button type="button" onClick={() => setStudentStep(1)} className="w-full py-3 bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold rounded-xl hover:bg-zinc-800 text-sm cursor-pointer">
                          ← Back
                        </button>
                        <button 
                          type="button" 
                          onClick={() => {
                            if (subjectsRequired && budgetPerHour) {
                              setError("");
                              setStudentStep(3);
                            } else {
                              setError("Please fill out all fields in Step 2 before moving forward.");
                            }
                          }} 
                          className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl transition text-sm cursor-pointer"
                        >
                          Next: Location →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* STUDENT STEP 3: LOCATION & SUBMIT */}
                  {studentStep === 3 && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Complete Home Address</label>
                        <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="Sector C, Aliganj, Lucknow" />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Landmark / Reference Point</label>
                        <input type="text" required value={landmark} onChange={(e) => setLandmark(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-emerald-500" placeholder="Near Hanuman Mandir" />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4">
                        <button type="button" disabled={loading} onClick={() => setStudentStep(2)} className="w-full py-3 bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold rounded-xl hover:bg-zinc-800 text-sm cursor-pointer disabled:opacity-50">
                          ← Back
                        </button>
                        <button type="submit" disabled={loading} className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl transition text-sm cursor-pointer disabled:opacity-50">
                          {loading ? "Saving..." : "Finish & Submit 🎉"}
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              )}


              {/* Part 4 will inject Tutor Steps here */}
                            {/* ========================================== */}
              {/* ROLE CONTENT: TUTOR FLOW */}
              {/* ========================================== */}
              {role === "TUTOR" && (
                <div className="space-y-4">
                  
                  {/* TUTOR STEP 1: IDENTITY & CONTACTS */}
                  {tutorStep === 1 && (
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Full Name</label>
                        <input type="text" required value={tutorFullName} onChange={(e) => setTutorFullName(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="Amit Kumar" />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Calling Number</label>
                          <input type="tel" required value={tutorMobile} onChange={(e) => setTutorMobile(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="98765..." />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">WhatsApp Number</label>
                          <input type="tel" required value={tutorWhatsapp} onChange={(e) => setTutorWhatsapp(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="98765..." />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Gender</label>
                        <select value={tutorGender} onChange={(e) => setTutorGender(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500">
                          <option value="MALE">Male</option>
                          <option value="FEMALE">Female</option>
                        </select>
                      </div>

                      <button 
                        type="button" 
                        onClick={() => {
                          if (tutorFullName && tutorMobile && tutorMobile) {
                            setError("");
                            setTutorStep(2);
                          } else {
                            setError("Please fill out all fields in Step 1 before moving forward.");
                          }
                        }} 
                        className="w-full py-3 mt-4 text-black font-bold rounded-xl bg-amber-500 hover:bg-amber-600 transition text-sm cursor-pointer"
                      >
                        Next: Credentials →
                      </button>
                    </div>
                  )}

                  {/* TUTOR STEP 2: CREDENTIALS & EXPERIENCE */}
                  {tutorStep === 2 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Experience (Years)</label>
                          <input type="number" required value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="3" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Highest Qualification</label>
                          <input type="text" required value={highestQualification} onChange={(e) => setHighestQualification(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="B.Tech / M.Sc" />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Current School Association (Optional)</label>
                        <input type="text" value={schoolTeachingName} onChange={(e) => setSchoolTeachingName(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="CMS / St. Pauls (Leave blank if none)" />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4">
                        <button type="button" onClick={() => setTutorStep(1)} className="w-full py-3 bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold rounded-xl hover:bg-zinc-800 text-sm cursor-pointer">
                          ← Back
                        </button>
                        <button 
                          type="button" 
                          onClick={() => {
                            if (experienceYears && highestQualification) {
                              setError("");
                              setTutorStep(3);
                            } else {
                              setError("Please complete your experience and qualifications fields.");
                            }
                          }} 
                          className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl transition text-sm cursor-pointer"
                        >
                          Next: Teaching Scope →
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TUTOR STEP 3: TEACHING SCOPE & SUBMIT */}
                  {tutorStep === 3 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Can Teach From</label>
                          <input type="text" required value={classRangeFrom} onChange={(e) => setClassRangeFrom(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="Class 1" />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-zinc-300 block mb-1">Can Teach To</label>
                          <input type="text" required value={classRangeTo} onChange={(e) => setClassRangeTo(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="Class 12" />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Subjects You Teach (comma-separated)</label>
                        <input type="text" required value={tutorSubjects} onChange={(e) => setTutorSubjects(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="Physics, Mathematics" />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Comfortable Areas (comma-separated)</label>
                        <input type="text" required value={preferredAreas} onChange={(e) => setPreferredAreas(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="Jankipuram, Aliganj" />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-zinc-300 block mb-1">Expected Hourly Fee (₹ / hour)</label>
                        <input type="number" required value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-amber-500" placeholder="500" />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mt-4">
                        <button type="button" disabled={loading} onClick={() => setTutorStep(2)} className="w-full py-3 bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold rounded-xl hover:bg-zinc-800 text-sm cursor-pointer disabled:opacity-50">
                          ← Back
                        </button>
                        <button type="submit" disabled={loading} className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl transition text-sm cursor-pointer disabled:opacity-50">
                          {loading ? "Saving..." : "Finish & Submit 🎉"}
                        </button>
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

