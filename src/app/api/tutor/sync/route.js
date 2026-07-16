import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json({ success: false, error: "🔒 Unauthorized Profile Parameters Access" }, { status: 401 });
    }

    const rawUserDoc = await User.findOne({ email: session.user.email }).lean();
    if (!rawUserDoc || rawUserDoc.role !== "TUTOR") {
      return NextResponse.json({ success: false, error: "Tutor documentation profile registry missing" }, { status: 404 });
    }

    const rawActiveTuitions = rawUserDoc.tutorProfile?.activeTuitions || [];
    const rawPendingTuitions = rawUserDoc.tutorProfile?.pendingTuitions || [];

    // ✅ AUTOMATED GHOST CARD PROTECTION SYSTEM
    // Hydrates deep student parameters dynamically and filters out missing profiles automatically
    const cleanedActiveTuitions = [];
    for (const tuition of rawActiveTuitions) {
      if (tuition.studentId) {
        const liveStudentExists = await User.findById(tuition.studentId).lean();
        if (liveStudentExists) {
          const sp = liveStudentExists.studentProfile || {};
          cleanedActiveTuitions.push({
            ...tuition,
            _id: tuition._id?.toString(),
            // Injecting extra requested student parameters live into the active memory array card stream
            whatsappNumber: sp.whatsappNumber || sp.callingNumber || "N/A",
            schoolName: sp.schoolName || "Private Mode",
            subjectsRequired: sp.subjectsRequired || [],
            landmark: sp.landmark || "Near Main Sector Point",
            extraRequirement: sp.extraRequirement || "None Specified"
          });
        }
      }
    }

    const serializedUserDoc = {
      ...rawUserDoc,
      _id: rawUserDoc._id.toString(),
      tutorProfile: {
        ...rawUserDoc.tutorProfile,
        activeTuitions: cleanedActiveTuitions,
        pendingTuitions: rawPendingTuitions.map(t => ({ ...t, _id: t._id?.toString() }))
      }
    };

    return NextResponse.json({ success: true, userDoc: serializedUserDoc });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
