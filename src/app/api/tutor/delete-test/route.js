import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ============================================================================
// 📡 POST: DEDICATED ATOMIC DISPATCHER TO REMOVE SCHEDULED ON-DEMAND EXAMS
// ============================================================================
export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // 🔒 1. Session Authorization Guard Lock
    if (!session || !session.user?.email) {
      return NextResponse.json({ success: false, error: "🔒 Unauthorized: Active session token missing." }, { status: 401 });
    }

    // 📦 2. Parse Inbound Request Data Stream
    const body = await req.json().catch(() => ({}));
    const { tuitionId, testId } = body;

    if (!tuitionId || !testId) {
      return NextResponse.json({ 
        success: false, 
        error: "⚠️ Missing Parameters: Both tuitionId and testId are required to purge the array row." 
      }, { status: 400 });
    }

    // 🌐 3. Fetch Master Tutor Profile Document from MongoDB Atlas
    const tutorUserDoc = await User.findOne({ email: session.user.email, role: "TUTOR" });
    if (!tutorUserDoc) {
      return NextResponse.json({ success: false, error: "Staff instructor account profile record missing." }, { status: 404 });
    }

    // 🔍 4. Locate the Specific Tuition Slot Row via Mongoose .id() helper
    const targetedTuitionRow = tutorUserDoc.tutorProfile?.activeTuitions?.id(tuitionId);
    if (!targetedTuitionRow) {
      return NextResponse.json({ success: false, error: "Target active tuition deployment path cell missing." }, { status: 404 });
    }

    // ✂️ 5. Execute Atomic Subdocument Extraction
    targetedTuitionRow.onDemandTests.pull(String(testId).trim());

    // 💾 6. Commit and Save Changes Directly to the Cluster
    await tutorUserDoc.save();

    return NextResponse.json({ 
      success: true, 
      message: "🎉 Scheduled test record vanished from database schema array ledger cleanly!" 
    });

  } catch (error) {
    console.error("💥 Dedicated Test Deletion Router Master Failure:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
