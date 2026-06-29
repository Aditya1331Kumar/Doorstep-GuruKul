import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Premium Home Tutoring <br />
          <span className="text-amber-500">Right At Your Doorstep</span>
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-xl mx-auto">
          Skip middleman agencies. Doorstep Gurukul helps parents find verified local educators and schedule interactive demo classes directly.
        </p>
        
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/login" className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl shadow-lg shadow-amber-500/20 transition text-center min-w-[180px]">
            Find a Tutor
          </Link>
          <Link href="/login" className="px-8 py-3 bg-zinc-900 border border-zinc-800 text-slate-300 font-medium rounded-xl hover:bg-zinc-800 hover:text-white transition text-center min-w-[180px]">
            Join as a Tutor
          </Link>
        </div>
      </div>

      {/* How it Works - Premium Dark Cards */}
      <div className="grid md:grid-cols-3 gap-8 mt-8 border-t border-zinc-900 pt-16">
        <div className="p-6 bg-zinc-950 rounded-2xl border border-zinc-900 hover:border-zinc-800 transition">
          <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center font-bold text-amber-500 mb-4 border border-amber-500/20">1</div>
          <h3 className="text-lg font-bold text-white mb-2">Post Requirements</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Parents post their child's grade, subject preferences, location coordinates, and hourly budgets directly on our dashboard system.</p>
        </div>

        <div className="p-6 bg-zinc-950 rounded-2xl border border-zinc-900 hover:border-zinc-800 transition">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center font-bold text-emerald-400 mb-4 border border-emerald-500/20">2</div>
          <h3 className="text-lg font-bold text-white mb-2">Tutors Apply (Max 4 Slots)</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Verified educators pick open positions near them. System parameters lock the position automatically after 4 applicant submissions.</p>
        </div>

        <div className="p-6 bg-zinc-950 rounded-2xl border border-zinc-900 hover:border-zinc-800 transition">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center font-bold text-blue-400 mb-4 border border-blue-500/20">3</div>
          <h3 className="text-lg font-bold text-white mb-2">Book Free Demo Sessions</h3>
          <p className="text-slate-400 text-sm leading-relaxed">Manage queues sequentially. Our administration panel facilitates trial setups, feedback logging, and clear final matching processes.</p>
        </div>
      </div>
    </div>
  );
}
