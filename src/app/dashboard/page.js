import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function DashboardRouter() {
  const session = await getServerSession(authOptions);

  // 1. Guard Rule: Send unauthenticated users back to login
  if (!session) {
    redirect("/login");
  }

  // 2. Rule for Fresh Google users: send them to choose a path
  if (session.user.role === "NEW_USER") {
    redirect("/onboarding");
  }

  // 3. Rules for onboarded individuals
  if (session.user.role === "STUDENT") {
    redirect("/dashboard/student");
  }

  if (session.user.role === "TUTOR") {
    redirect("/dashboard/tutor");
  }
  // 4. Rule for Authorized System Admins
  if (session.user.role === "ADMIN") {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-zinc-500 text-sm">
      Routing session...
    </div>
  );
}
