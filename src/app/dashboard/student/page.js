import { getServerSession } from "next-auth";
import { authOptions } from "../../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

// FIXED: Adjusted relative depth from 4 levels to 3 levels to find folders cleanly
import dbConnect from "../../../lib/db"; 
import User from "../../../models/User";
// FIXED: Adjusted relative depth from 2 levels to 3 levels to find your components folder
import SignOutButton from "../../../components/SignOutButton"; 


export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  // 1. Guard Rule: If not logged in, kick out to login
  if (!session) {
    redirect("/login");
  }

  // 2. Fetch fresh user data from your local MongoDB instance
  await dbConnect();
  const dbUser = await User.findOne({ email: session.user.email });

  if (!dbUser || dbUser.role !== "STUDENT") {
    redirect("/login");
  }

  // Extract the profile object variables cleanly
  const profile = dbUser.studentProfile;
  const tuition = profile.tuitionDetails || {
    assignedTeacherName: "No Teacher Assigned Yet",
    startDate: "N/A",
    billingCycle: "N/A",
    feesAmount: 0,
    isDemoConducted: false
  };

  // Get current text month layout dynamically
  const currentMonthStr = new Date().toLocaleString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="min-h-screen bg-black text-slate-100 flex flex-col antialiased">
      
      {/* TOP NAV BAR */}
      <header className="border-b border-zinc-900 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="text-lg sm:text-xl font-black tracking-tight text-white no-underline">
            Doorstep<span className="text-amber-500">Gurukul</span>
          </a>
          {/* Server-safe sign out control block */}
          <SignOutButton />
        </div>
      </header>

      {/* MAIN CONTAINER CONTENT WRAPPER */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Student Dashboard
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-xl">
            Welcome back, <span className="text-emerald-400 font-bold">{dbUser.name}</span>! Track your ongoing tuition parameters.
          </p>
        </div>

        {/* Part 2 will inject the dynamic database cards right here... */}
        {/* ========================================== */}
        {/* 3. ASSIGNED TUTOR & LIVE METRICS CARD     */}
        {/* ========================================== */}
        <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-900 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                Active Assignment
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white mt-1">Tuition Status Parameters</h2>
            </div>
            <div className="text-right">
              <p className="text-xs text-zinc-500">Current Cycle</p>
              <p className="text-sm font-bold text-amber-500">{currentMonthStr}</p>
            </div>
          </div>

          {/* Dynamic Grid Layout reading directly from your local MongoDB */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-zinc-900/50 border border-zinc-900 rounded-xl">
              <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider">Assigned Teacher</p>
              <p className="text-white font-bold text-base mt-1">{tuition.assignedTeacherName}</p>
            </div>

            <div className="p-4 bg-zinc-900/50 border border-zinc-900 rounded-xl">
              <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider">Start Date</p>
              <p className="text-white font-semibold text-base mt-1">{tuition.startDate}</p>
            </div>

            <div className="p-4 bg-zinc-900/50 border border-zinc-900 rounded-xl">
              <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider">Billing Cycle</p>
              <p className="text-white font-semibold text-base mt-1">{tuition.billingCycle}</p>
            </div>

            <div className="p-4 bg-zinc-900/50 border border-zinc-900 rounded-xl">
              <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-wider">Monthly Fees</p>
              <p className="text-amber-500 font-extrabold text-base mt-1">₹ {tuition.feesAmount.toLocaleString()} / mo</p>
            </div>
          </div>

          {/* Conditional Demo Banner reading live Boolean state from DB */}
          <div className="flex items-center justify-between p-4 bg-zinc-900/20 border border-zinc-900 rounded-xl">
            <span className="text-xs font-medium text-zinc-400">Interactive Trial Status:</span>
            <div className="flex items-center gap-1.5">
              {tuition.isDemoConducted ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-emerald-400">Demo Successfully Conducted</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-amber-400 font-medium">Demo Trial Class Pending Allocation</span>
                </>
              )}
            </div>
          </div>

          {/* Contact Administration Touch Layout Actions */}
          <div className="space-y-2 pt-2">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Contact Administration Desk:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              
              <a 
                href="tel:+919369626289"
                className="w-full min-h-[48px] py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-slate-200 font-bold rounded-xl flex items-center justify-center gap-2.5 transition active:scale-[0.99] text-sm sm:text-base no-underline text-center"
              >
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.622k0 10.442 4.442 14.884 14.884 14.884 21.75 17.378V19.5A2.25 2.25 0 0119.5 21.75a18.257 18.257 0 01-18-18A2.25 2.25 0 013.75 1.5h2.128c.759 0 1.38.53 1.51 1.272l.928 5.097a1.25 1.25 0 01-.645 1.305L6.75 9.75a14.94 14.94 0 006.75 6.75l1.621-1.31a1.25 1.25 0 011.305-.645l5.097.928c.742.13 1.272.75 1.272 1.51V19.5z" />
                </svg>
                Call Me
              </a>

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
                          {/* Change this button to redirect parents to your live tutor catalog */}
            <a 
              href="/tutor"
              className="w-full min-h-[46px] py-3 px-4 bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl transition active:scale-[0.99] text-center text-sm sm:text-base no-underline flex items-center justify-center cursor-pointer shadow-lg shadow-amber-500/10"
            >
              🔍 Browse Available Tutors
            </a>


            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* 4. OFFLINE DOORSTEP GURUKUL TUITION CENTER */}
        {/* ========================================== */}
        <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl shadow-xl space-y-6">
          <div className="border-b border-zinc-900 pb-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
              New Batch Launch
            </span>
            <h2 className="text-xl font-bold text-white mt-1">Offline Doorstep Gurukul Tuition Center</h2>
          </div>

          <div className="relative w-full h-48 sm:h-64 rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="text-center space-y-2 z-10 px-4">
              <span className="text-4xl">🏢</span>
              <h3 className="text-lg font-bold text-slate-200">Our Premium Hybrid Classrooms</h3>
              <p className="text-zinc-500 text-xs max-w-sm mx-auto">Smart boards, expert standard educators, and regular analytical performance assessments offline.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a 
              href="tel:+919369626289"
              className="w-full min-h-[46px] py-3 px-4 bg-amber-500 hover:bg-amber-600 text-black font-extrabold rounded-xl transition active:scale-[0.99] text-center text-sm sm:text-base no-underline flex items-center justify-center cursor-pointer shadow-lg"
            >
              🚀 Enroll Now
            </a>
            <a 
              href="tel:+919369626289"
              className="w-full min-h-[46px] py-3 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-slate-300 font-bold rounded-xl transition active:scale-[0.99] text-center text-sm sm:text-base no-underline flex items-center justify-center cursor-pointer"
            >
              ❓ Query / Ask Doubts
            </a>
          </div>
        </div>

      </main>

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
