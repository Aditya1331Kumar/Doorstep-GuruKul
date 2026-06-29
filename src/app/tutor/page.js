import dbConnect from "../../lib/db";
import User from "../../models/User";

export default async function TutorsMarketplace() {
  // 1. Establish database connection pool securely on the server
  await dbConnect();

  // 2. Fetch all users from your local MongoDB where role is strictly TUTOR
  const tutors = await User.find({ role: "TUTOR" }).select("name email image tutorProfile");

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col antialiased">
      
      {/* GLOBAL BANNER SEARCH CONTAINER */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Market Title and Counter metrics */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-950 pb-6">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Verified Home Tutors
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-md">
              Discover professional local educators matching your specific grade requirements and locations.
            </p>
          </div>
          <div className="bg-zinc-950 border border-zinc-900 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-zinc-400">
            Available Teachers: <span className="text-amber-500 font-bold">{tutors.length}</span>
          </div>
        </div>

        {/* Part 2 will inject the Loop rendering Tutor Cards dynamically right here... */}
        {/* ========================================== */}
        {/* TUTOR DIRECTORY CARD GRID DISPLAY BLOCK   */}
        {/* ========================================== */}
        {tutors.length === 0 ? (
          <div className="p-12 bg-zinc-950 border border-zinc-900 border-dashed rounded-3xl text-center space-y-3">
            <span className="text-4xl">👨‍🏫</span>
            <p className="text-zinc-400 font-bold text-base">No tutors registered yet.</p>
            <p className="text-zinc-600 text-xs max-w-sm mx-auto">
              The tutor marketplace is currently empty. Run an onboarding simulation as a Tutor to see cards populate here live!
            </p>
          </div>
        ) : (
          /* Laptop grid: 3-columns / Tablet: 2-columns / Mobile: 1-column stack */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tutors.map((tutor) => {
              const p = tutor.tutorProfile || {};
              return (
                <div 
                  key={tutor._id} 
                  className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between space-y-5 hover:border-amber-500/30 transition shadow-xl group"
                >
                  {/* Card Section 1: Header Meta Info */}
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        {/* Profile Avatar Image fetched directly from Google Auth */}
                        <img 
                          src={tutor.image || "https://unsplash.com"} 
                          alt={p.fullName || tutor.name}
                          className="w-12 h-12 rounded-xl object-cover border border-zinc-800"
                        />
                        <div>
                          <h3 className="font-extrabold text-white text-base tracking-tight group-hover:text-amber-500 transition">
                            {p.fullName || tutor.name}
                          </h3>
                          <p className="text-zinc-500 text-xs font-semibold">{p.highestQualification || "Educator"}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                        {p.experienceYears || 0} Yrs Exp
                      </span>
                    </div>

                    {/* Card Section 2: Core Badge Parameters */}
                    <div className="space-y-2">
                      {/* Class Targets Range */}
                      <p className="text-xs text-zinc-400">
                        <span className="text-zinc-600 font-bold">Classes:</span> {p.classRangeFrom || "Class 1"} to {p.classRangeTo || "Class 12"}
                      </p>
                      
                      {/* Subjects Array Loop */}
                      <div className="flex flex-wrap gap-1">
                        {p.subjects && p.subjects.map((sub, i) => (
                          <span key={i} className="text-[10px] font-medium bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-md text-zinc-300">
                            {sub}
                          </span>
                        ))}
                      </div>

                      {/* Local Service Sectors list */}
                      <div className="pt-1">
                        <p className="text-[11px] text-zinc-500 italic leading-normal">
                          📍 Comfort areas: {p.preferredAreas ? p.preferredAreas.join(", ") : "All over Lucknow"}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Section 3: Bottom Rate Pricing & Call-to-action */}
                  <div className="border-t border-zinc-900 pt-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Hourly Rate</p>
                      <p className="text-amber-500 font-black text-lg">₹ {p.hourlyRate || 0}<span className="text-zinc-500 text-xs font-medium">/hr</span></p>
                    </div>
                    
                    {/* Deep link direct trigger button */}
                    <a 
                      href={`https://wa.me{encodeURIComponent(p.fullName || tutor.name)}.`}
                      target="_blank"
                      className="min-h-[40px] px-4 bg-white hover:bg-amber-500 text-black font-extrabold rounded-xl transition text-xs sm:text-sm flex items-center justify-center no-underline cursor-pointer active:scale-[0.98]"
                    >
                      Book Free Demo
                    </a>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950/20 py-6 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Doorstep Gurukul Marketplace Index. Verified connection protocols.
          </p>
        </div>
      </footer>

    </div>
  );
}
