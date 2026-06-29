import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import dbConnect from "../../../lib/db";
import User from "../../../models/User";
import SignOutButton from "../../../components/SignOutButton";

export default async function TutorDashboard() {
  const session = await getServerSession(authOptions);

  // 1. Security Gate: Boot out unauthenticated sessions
  if (!session) {
    redirect("/login");
  }

  // 2. Fetch tutor's real profile parameters from local MongoDB
  await dbConnect();
  const dbUser = await User.findOne({ email: session.user.email });

  if (!dbUser || dbUser.role !== "TUTOR") {
    redirect("/login");
  }

  const profile = dbUser.tutorProfile || {};
  // Fallback if no active tuitions are assigned yet
  const tuitionsList = profile.activeTuitions || [];

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col antialiased">
      
      {/* GLOBAL LOGO & LOGOUT BAR */}
      <header className="border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo on Left */}
          <a href="/" className="text-lg sm:text-xl font-black tracking-tight text-white hover:opacity-95 transition no-underline">
            Doorstep<span className="text-amber-500">Gurukul</span>
          </a>
          
          {/* Server-safe sign out control block on Right */}
          <SignOutButton />
        </div>
      </header>

      {/* TUTOR MAIN CONTAINER WORKSPACE */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        {/* DASHBOARD TITLE BLOCK */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tutor Headquarters
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-xl">
            Welcome, Educator <span className="text-amber-500 font-bold">{profile.fullName || dbUser.name}</span>! Track your active student home assignments and billing timelines below.
          </p>
        </div>

        {/* Part 2 will inject the Loop that renders up to 3 Active Student Tuition Assignment Cards here... */}
        {/* ========================================== */}
        {/* 3. ACTIVE STUDENT TUITIONS LOOP SECTION    */}
        {/* ========================================== */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <span>📋</span> Current Student Allocations
            </h2>
            <span className="text-xs text-zinc-500 font-medium">
              Limit: {tuitionsList.length} / 3 Max
            </span>
          </div>

          {/* Fallback Condition if Admin has not added any rows yet */}
          {tuitionsList.length === 0 ? (
            <div className="p-8 bg-zinc-950 border border-zinc-900 border-dashed rounded-2xl text-center space-y-2">
              <span className="text-2xl text-zinc-600 block">📚</span>
              <p className="text-zinc-400 text-sm font-semibold">No active student allocations assigned yet.</p>
              <p className="text-zinc-600 text-xs max-w-xs mx-auto">Once the Gurukul admin matches you with local parents, your billing and scheduling details will populate here automatically.</p>
            </div>
          ) : (
            /* Loop through up to 3 active jobs dynamically from MongoDB */
            <div className="space-y-4">
              {tuitionsList.slice(0, 3).map((tuition, index) => (
                <div 
                  key={tuition._id || index} 
                  className="p-5 bg-zinc-950 border border-zinc-900 rounded-2xl shadow-xl space-y-4 hover:border-zinc-800 transition"
                >
                  {/* Student Title Index bar */}
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center font-bold text-xs">
                        {index + 1}
                      </span>
                      <h3 className="font-bold text-white text-base">
                        {tuition.studentName || "Unnamed Student Slot"}
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-500 bg-amber-500/5 border border-amber-500/10 px-2 py-0.5 rounded-md">
                      Active Contract
                    </span>
                  </div>

                  {/* Sub-grid parameter metrics for current slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl">
                      <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider">Contact Number</p>
                      <p className="text-slate-200 font-semibold text-sm mt-1">
                        {tuition.studentPhone || "N/A"}
                      </p>
                    </div>

                    <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl">
                      <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider">Start Date</p>
                      <p className="text-slate-200 font-semibold text-sm mt-1">
                        {tuition.startDate || "N/A"}
                      </p>
                    </div>

                    <div className="p-3 bg-zinc-900/40 border border-zinc-900 rounded-xl">
                      <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider">Assigned Fees</p>
                      <p className="text-amber-500 font-bold text-sm mt-1">
                        ₹ {(tuition.feesAmount || 0).toLocaleString()} / mo
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

        {/* Part 3 will inject the Admin Support contact actions & Footer layout here... */}
        {/* ========================================== */}
        {/* 4. CONTACT DESK (Matches Student Layout)   */}
        {/* ========================================== */}
        <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl shadow-xl space-y-4">
          <div className="border-b border-zinc-900 pb-2">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Contact Administration Desk:</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            
            {/* Call Me Button */}
            <a 
              href="tel:+919369626289"
              className="w-full min-h-[48px] py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-slate-200 font-bold rounded-xl flex items-center justify-center gap-2.5 transition active:scale-[0.99] text-sm sm:text-base no-underline text-center"
            >
              <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.622k0 10.442 4.442 14.884 14.884 14.884 21.75 17.378V19.5A2.25 2.25 0 0119.5 21.75a18.257 18.257 0 01-18-18A2.25 2.25 0 013.75 1.5h2.128c.759 0 1.38.53 1.51 1.272l.928 5.097a1.25 1.25 0 01-.645 1.305L6.75 9.75a14.94 14.94 0 006.75 6.75l1.621-1.31a1.25 1.25 0 011.305-.645l5.097.928c.742.13 1.272.75 1.272 1.51V19.5z" />
              </svg>
              Call Me
            </a>

            {/* WhatsApp Button */}
            <a 
              href="https://wa.me."
              target="_blank"
              className="w-full min-h-[48px] py-3 px-4 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/20 text-emerald-400 font-bold rounded-xl flex items-center justify-center gap-2.5 transition active:scale-[0.99] text-sm sm:text-base no-underline text-center"
            >
              <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.83.496 3.59 1.388 5.138L2 22l4.994-1.314c1.492.813 3.176 1.318 4.954 1.318 5.523 0 10.003-4.48 10.003-10.004C21.95 6.48 17.524 2 12.004 2zm5.72 13.064c-.244-.122-1.44-.712-1.663-.794-.223-.08-.386-.122-.55.123-.162.245-.63.795-.772.957-.142.163-.284.183-.528.06-2.454-1.226-3.414-2.152-4.666-4.303-.122-.204.122-.19.347-.442.224-.253.224-.387.346-.632.122-.245.06-.462-.03-.643-.092-.182-.55-1.326-.753-1.816-.197-.475-.398-.412-.55-.42-.143-.008-.305-.01-.468-.01-.162 0-.427.06-.65.306-.224.245-.854.836-.854 2.04 0 1.203.875 2.366.997 2.528.122.163 1.72 2.627 4.168 3.684.582.25 1.036.4 1.392.513.585.186 1.117.16 1.538.098.469-.07 1.44-.588 1.644-1.155.203-.568.203-1.054.142-1.155-.06-.102-.223-.163-.467-.285z" clipRule="evenodd" />
              </svg>
              WhatsApp Direct
            </a>

          </div>
        </div>

      </main>

      {/* ========================================== */}
      {/* 5. DYNAMIC FOOTER COMPONENT                */}
      {/* ========================================== */}
      <footer className="border-t border-zinc-900 bg-zinc-950/20 py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-xs text-zinc-600 tracking-wide">
            © {new Date().getFullYear()} Doorstep Gurukul. All rights reserved. Designed completely from scratch for premium digital education.
          </p>
        </div>
      </footer>

    </div>
  );
}
