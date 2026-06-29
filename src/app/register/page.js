"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "STUDENT" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      // Redirect to login page upon success
      router.push("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-2xl max-w-md w-full shadow-2xl">
        <h2 className="text-2xl font-bold text-white text-center">Create Your Account</h2>
        <p className="text-zinc-400 text-sm text-center mt-2">Join Doorstep Gurukul today</p>

        {error && <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Role Selection Toggle */}
          <div>
            <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-2">I want to join as a:</label>
            <div className="grid grid-cols-2 gap-2 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
              <button type="button" onClick={() => setFormData({ ...formData, role: "STUDENT" })} className={`py-2 text-sm font-medium rounded-lg transition ${formData.role === "STUDENT" ? "bg-amber-500 text-black font-bold" : "text-zinc-400 hover:text-white"}`}>Student / Parent</button>
              <button type="button" onClick={() => setFormData({ ...formData, role: "TUTOR" })} className={`py-2 text-sm font-medium rounded-lg transition ${formData.role === "TUTOR" ? "bg-amber-500 text-black font-bold" : "text-zinc-400 hover:text-white"}`}>Home Tutor</button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-zinc-300 block mb-1">Full Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-amber-500 transition text-sm" placeholder="John Doe" />
          </div>

          <div>
            <label className="text-sm font-medium text-zinc-300 block mb-1">Email Address</label>
            <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-amber-500 transition text-sm" placeholder="you@example.com" />
          </div>

          <div>
            <label className="text-sm font-medium text-zinc-300 block mb-1">Password</label>
            <input type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-amber-500 transition text-sm" placeholder="••••••••" />
          </div>

          <button type="submit" disabled={loading} className="w-full py-3 mt-2 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl transition disabled:opacity-50 text-sm">
            {loading ? "Registering..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-xs text-zinc-500 mt-6">
          Already have an account? <Link href="/login" className="text-amber-500 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
