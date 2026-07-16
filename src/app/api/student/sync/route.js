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
      return NextResponse.json({ success: false, error: "UNAUTHORIZED" }, { status: 401 });
    }

    const userDoc = await User.findOne({ email: session.user.email }).lean();
    if (!userDoc || userDoc.role !== "STUDENT") {
      return NextResponse.json({ success: false, error: "DELETED_FROM_STORAGE", forceLogout: true }, { status: 404 });
    }

    const serializedUserDoc = JSON.parse(JSON.stringify(userDoc));
    const sProfile = serializedUserDoc.studentProfile || {};
    const tDetails = sProfile.tuitionDetails || {};
    const studentIdStr = serializedUserDoc._id.toString();

    let liveTutorProfileData = null;
    let matchingAssignmentRow = {};

    if (tDetails.assignedTeacherName && tDetails.assignedTeacherName !== "No Teacher Assigned Yet" && tDetails.assignedTeacherName.trim() !== "") {
      // Find the actual tutor account document in the collection using the assigned name string
      const liveTutorDoc = await User.findOne({ 
        role: "TUTOR", 
        "tutorProfile.fullName": tDetails.assignedTeacherName 
      }).lean();

      if (!liveTutorDoc) {
        // Safe heal fallback if the admin has deleted the teacher completely
        serializedUserDoc.studentProfile.tuitionDetails = {
          assignedTeacherName: "No Teacher Assigned Yet",
          assignedTutorCallingNumber: "",
          assignedTutorWhatsappNumber: "",
          startDate: "N/A",
          billingCycle: "N/A",
          feesAmount: 0,
          demoStartDate: "N/A",
          settledFeesAmount: 0
        };
      } else {
        // ✅ CRUCIAL FIX: Extract the entire, real onboarding profile straight out from MongoDB database columns
        liveTutorProfileData = liveTutorDoc.tutorProfile || {};
        matchingAssignmentRow = liveTutorDoc.tutorProfile?.activeTuitions?.find(t => String(t.studentId) === studentIdStr) || {};
      }
    }

    return NextResponse.json({ 
      success: true, 
      userDoc: serializedUserDoc,
      matchingAssignmentRow: matchingAssignmentRow,
      // ✅ SEND THE RAW MONGODB TUTOR RECORDBASE TO FRONTEND
      liveTutorProfile: liveTutorProfileData
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
