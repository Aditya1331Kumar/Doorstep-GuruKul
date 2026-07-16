import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ========================================================
// 📡 GET: AGGREGATES ALL OPEN STUDENT TUITION REQUESTS
// ========================================================
export async function GET(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // ========================================================
    // 🦾 FIXED EXPLORE QUERY MATRIX: DUAL LOGIC GATES ENFORCED
    // ========================================================
    // Now explicitly requires "isVerified: true" so students must clear 
    // the Section 8 calling checklist first before tutors can discover them.
    const users = await User.find({ 
      role: "STUDENT",
      "studentProfile.parentName": { $exists: true, $ne: "" },
      "studentProfile.isVerified": true, // 🔥 FIXED: Restricts feed strictly to vetted accounts!
      $or: [
        { "studentProfile.isFeedDisplayActive": { $exists: false } },
        { "studentProfile.isFeedDisplayActive": true }
      ]
    }).lean();

    let openTuitionRequests = [];

    users.forEach(studentDoc => {
      // 🔒 SAFETY GATE FILTER: Prevent tutors from seeing their own student profiles if testing single accounts
      if (session?.user?.email && studentDoc.email === session.user.email) {
        return;
      }

      const profile = studentDoc.studentProfile || {};
      openTuitionRequests.push({
        studentId: studentDoc._id.toString(),
        parentName: profile.parentName || "Anonymous Parent",
        callingNumber: profile.callingNumber || 0,
        whatsappNumber: profile.whatsappNumber || 0,
        grade: profile.grade || 10,
        boardName: profile.boardName || "CBSE",
        schoolName: profile.schoolName || "N/A",
        subjectsRequired: profile.subjectsRequired || [],
        preferredGender: profile.preferredGender || "ANY",
        budgetPerHour: profile.budgetPerHour || 0,
        address: profile.address || "",
        landmark: profile.landmark || "",
        area: profile.area || "City 1", 
        extraRequirement: profile.extraRequirement || "",
        isOffline: profile.isOffline !== false
      });
    });

    return NextResponse.json({ success: true, tuitions: openTuitionRequests });
  } catch (error) {
    console.error("💥 Explore Feed Aggregator API Crash:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
