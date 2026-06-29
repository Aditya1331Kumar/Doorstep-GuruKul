import dbConnect from "../../lib/db";
import User from "../../models/User";
import JobSearchInput from "../../components/JobSearchInput"; // We will create this sub-component next

export default async function TuitionJobBoard({ searchParams }) {
  // 1. Open a secure connection pool to your local database
  await dbConnect();

  // 2. Read the search keyword typed by the tutor from the URL parameters
  const queryLocation = searchParams?.location || "";

  // 3. Fetch students who have registered but don't have a teacher assigned yet
  const rawStudents = await User.find({
    role: "STUDENT",
    $or: [
      { "studentProfile.tuitionDetails.assignedTeacherName": "No Teacher Assigned Yet" },
      { "studentProfile.tuitionDetails.assignedTeacherName": "" },
      { "studentProfile.tuitionDetails": { $exists: false } }
    ]
  }).select("studentProfile").lean();

  // 4. Server-Side Filtering: Match student locations or landmarks with the tutor's search keyword
  const availableJobs = rawStudents.filter((student) => {
    const sp = student.studentProfile || {};
    if (!queryLocation) return true; // If no filter typed, show all open leads
    
    const searchTarget = `${sp.address} ${sp.landmark}`.toLowerCase();
    return searchTarget.includes(queryLocation.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col antialiased">
      
      {/* JOB BOARD MAIN CONTAINER */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Title and Stats counter bar layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-900 pb-6">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Tuition Requirements Board
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-md">
              Apply for physical home tutoring contracts near your comfortable areas across Lucknow.
            </p>
          </div>
          <div className="bg-zinc-950 border border-zinc-900 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-zinc-400 self-start md:self-auto">
            Open Job Leads: <span className="text-emerald-400 font-bold">{availableJobs.length} Available</span>
          </div>
        </div>

        {/* Dynamic Interactive Client Search Bar input field */}
        <JobSearchInput initialValue={queryLocation} />

        {/* Part 2 will inject the Loop that draws the Anonymous Parent requirement boxes next... */}
        {/* ========================================== */}
        {/* TUITION JOBS REQUIREMENTS GRID DISPLAY     */}
        {/* ========================================== */}
        {availableJobs.length === 0 ? (
          <div className="p-12 bg-zinc-950 border border-zinc-900 border-dashed rounded-3xl text-center space-y-3">
            <span className="text-4xl">🔍</span>
            <p className="text-zinc-400 font-bold text-base">No open tuition leads found for this area.</p>
            <p className="text-zinc-600 text-xs max-w-sm mx-auto">
              Try searching for a different neighborhood or leave the search box blank to view all active listings.
            </p>
          </div>
        ) : (
          /* Responsive Layout Grid: Stacks on mobile, splits into 3 columns on laptops */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableJobs.map((job) => {
              const sp = job.studentProfile || {};
              const encryptedJobId = job._id.toString().substring(18); // Generates a safe, anonymous short tracking code

              return (
                <div 
                  key={job._id} 
                  className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between space-y-5 hover:border-amber-500/30 transition shadow-xl border-t-4 border-t-amber-500"
                >
                  
                  {/* Card Section 1: Box Header Title */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                      <h3 className="text-amber-500 font-extrabold text-sm sm:text-base uppercase tracking-wider animate-pulse">
                        ⚠️ Urgent Tutor Requirement
                      </h3>
                      <span className="text-[9px] font-mono text-zinc-600 font-bold uppercase">
                        ID: #{encryptedJobId}
                      </span>
                    </div>

                    {/* Card Section 2: Safe Core Requirements Data Parameters */}
                    <div className="space-y-3 text-sm">
                      
                      {/* Class Grade & Board */}
                      <div className="flex items-center justify-between p-2.5 bg-zinc-900/40 rounded-xl border border-zinc-900">
                        <span className="text-zinc-500 text-xs">Target Class:</span>
                        <span className="text-white font-bold">{sp.grade || "N/A"} ({sp.boardName || "Any Board"})</span>
                      </div>

                      {/* Detailed Box Lists */}
                      <div className="space-y-2 px-1 text-xs text-zinc-400">
                        <p className="leading-relaxed">
                          <span className="text-zinc-600 font-bold uppercase text-[10px] tracking-wider block mb-0.5">📚 Subjects Needed:</span>
                          <span className="text-slate-200 font-medium">{sp.subjectsRequired ? sp.subjectsRequired.join(", ") : "N/A"}</span>
                        </p>

                        <p className="leading-relaxed">
                          <span className="text-zinc-600 font-bold uppercase text-[10px] tracking-wider block mb-0.5">⚧ Teacher Preference:</span>
                          <span className={`font-bold ${sp.preferredGender === 'FEMALE' ? 'text-purple-400' : sp.preferredGender === 'MALE' ? 'text-blue-400' : 'text-zinc-300'}`}>
                            {sp.preferredGender === "ANY" ? "No Gender Preference (Any Tutor)" : `${sp.preferredGender} Teacher Only`}
                          </span>
                        </p>

                        <p className="leading-relaxed">
                          <span className="text-zinc-600 font-bold uppercase text-[10px] tracking-wider block mb-0.5">📍 General Location Sector:</span>
                          <span className="text-slate-300 font-medium">{sp.address || "Lucknow"}</span>
                        </p>

                        <p className="leading-relaxed">
                          <span className="text-zinc-600 font-bold uppercase text-[10px] tracking-wider block mb-0.5">🏢 Landmark Reference:</span>
                          <span className="text-slate-300 italic font-medium">Near {sp.landmark || "N/A"}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Section 3: Pricing & Secure Administrative WhatsApp Redirection */}
                  <div className="border-t border-zinc-900 pt-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Parents' Budget</p>
                      <p className="text-emerald-400 font-black text-lg">
                        ₹ {sp.budgetPerHour || 0}
                        <span className="text-zinc-600 text-xs font-medium"> / hr</span>
                      </p>
                    </div>

                    {/* WhatsApp Application Trigger Deep Link Button */}
                    <a 
                      href={`https://wa.me{encryptedJobId}%20located%20near%20${encodeURIComponent(sp.address || "Lucknow")}.`}
                      target="_blank"
                      className="min-h-[42px] px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-amber-500 font-black rounded-xl transition text-xs sm:text-sm flex items-center justify-center no-underline cursor-pointer active:scale-[0.98]"
                    >
                      🤝 Ask For Demo
                    </a>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* FOOTER METRICS */}
      <footer className="border-t border-zinc-900 bg-zinc-950/20 py-6 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Doorstep Gurukul Placement Exchange Desk. Private operational directory.
          </p>
        </div>
      </footer>

    </div>
  );
}
