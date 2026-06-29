"use client";
import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="min-h-[38px] text-xs sm:text-sm px-4 py-2 bg-zinc-900 border border-zinc-800 text-red-400 hover:bg-zinc-800 hover:text-red-300 font-bold rounded-xl transition active:scale-[0.98] cursor-pointer"
    >
      Sign Out
    </button>
  );
}
