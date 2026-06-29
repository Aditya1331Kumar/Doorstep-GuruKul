"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-xl font-extrabold text-amber-500 tracking-tight">
              Doorstep <span className="text-white">Gurukul</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-medium text-slate-400 hover:text-amber-500 transition">
              Login
            </Link>
            
            <span className="text-slate-800">|</span>
            
            {/* Quick Links */}
            <Link href="/student/dashboard" className="text-xs font-semibold px-3 py-1.5 bg-blue-950/50 text-blue-400 border border-blue-900/50 rounded-md hover:bg-blue-900/50 transition">
              Student Panel
            </Link>
            <Link href="/tutor/opportunities" className="text-xs font-semibold px-3 py-1.5 bg-emerald-950/50 text-emerald-400 border border-emerald-900/50 rounded-md hover:bg-emerald-900/50 transition">
              Tutor Panel
            </Link>
            <Link href="/admin/verify-tutors" className="text-xs font-semibold px-3 py-1.5 bg-purple-950/50 text-purple-400 border border-purple-900/50 rounded-md hover:bg-purple-900/50 transition">
              Admin Panel
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
