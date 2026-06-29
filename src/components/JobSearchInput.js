"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JobSearchInput({ initialValue }) {
  const [text, setText] = useState(initialValue);
  const router = useRouter();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (text) {
      router.push(`/jobs?location=${encodeURIComponent(text.trim())}`);
    } else {
      router.push("/jobs"); // Clear search filters if box emptied
    }
  };

  return (
    <form onSubmit={handleSearchSubmit} className="max-w-md w-full flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a location (e.g., Jankipuram, Aliganj)..."
        className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded-xl text-sm focus:outline-none focus:border-amber-500 text-white placeholder-zinc-600"
      />
      <button
        type="submit"
        className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs sm:text-sm font-bold rounded-xl text-white transition active:scale-[0.98] cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}
