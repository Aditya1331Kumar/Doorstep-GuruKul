import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const dynamic = "force-dynamic";

// ============================================================================
// 📡 POST: DEDICATED API ENDPOINT TO SETTLE FIRST MONTH COMMISSION CUTS
// ============================================================================
export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // 🔒 1. Session Authorization Guard Check
    if (!session || !session.user?.email) {
      return NextResponse.json({ success: false, error: "🔒 Unauthorized: Active session missing." }, { status: 401 });
    }

    // 🛡️ 2. Administrative Role Gate Guard
    const adminChecker = await User.findOne({ email: session.user.email, role: "ADMIN" }).lean();
    if (!adminChecker) {
      return NextResponse.json({ success: false, error: "🔒 Forbidden: Access limited to administrative desk layers." }, { status: 403 });
    }

    // 📦 3. Parse Inbound Request Payload Stream Safely
    const body = await req.json().catch(() => ({}));
    const { tutorId, tuitionId } = body;

    if (!tutorId || !tuitionId) {
      return NextResponse.json({ 
        success: false, 
        error: "⚠️ Missing Parameters: Both tutorId and tuitionId reference tokens are required." 
      }, { status: 400 });
    }

    // 👨‍🏫 4. Fetch the Target Tutor Parent Document from Atlas Cluster
    const instructorProfileDoc = await User.findOne({ _id: tutorId, role: "TUTOR" });
    if (!instructorProfileDoc) {
      return NextResponse.json({ success: false, error: "Staff instructor account profile record missing from database." }, { status: 404 });
    }

    // 🔍 5. Locate the Exact Active Tuition Subdocument Row via Mongoose .id() helper
    const targetAssignmentRow = instructorProfileDoc.tutorProfile?.activeTuitions?.id(tuitionId);
    if (!targetAssignmentRow) {
      return NextResponse.json({ success: false, error: "Target active tuition deployment path row cell missing inside staff profile." }, { status: 404 });
    }

    // 🟢 6. THE ATOMIC OPERATION: Flip first month onboarding collection flag directly to true
    targetAssignmentRow.isFirstMonthCommissionPaid = true;

    // 💾 7. Force track deep subdocument nested array changes and commit save straight to Atlas
    instructorProfileDoc.markModified('tutorProfile.activeTuitions');
    await instructorProfileDoc.save();

    return NextResponse.json({ 
      success: true, 
      message: "🎉 Success! First month initial onboarding commission cut safely marked as paid on database ledger records." 
    });

  } catch (error) {
    console.error("💥 Standalone Onboarding Settlement API Router Master Failure:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
