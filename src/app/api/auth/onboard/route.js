import { getServerSession } from "next-auth";
import dbConnect from "../../../../lib/db"; 
import User from "../../../../models/User";
import { authOptions } from "../[...nextauth]/route";
import { NextResponse } from "next/server";

// ========================================================
// 📡 PUT: COMMITS SANITIZED STUDENT/TUTOR ONBOARDING PROFILES
// ========================================================
export async function PUT(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "🔒 Unauthorized access" }, { status: 401 });
    }

    const { role, profileData } = await req.json();
    if (!role || !['STUDENT', 'TUTOR'].includes(role)) {
      return NextResponse.json({ error: "Invalid registration role specified" }, { status: 400 });
    }

    const updateFields = { role: role };

    // --------------------------------------------------------
    // 💼 BRANCH A: TUTOR DATA SANITIZATION & STRING MAPPING
    // --------------------------------------------------------
    if (role === "TUTOR") {
      updateFields.tutorProfile = {
        fullName: profileData.fullName || "",
        isVerified: false,
        mobileNumber: String(profileData.mobileNumber || "").trim(), // 🔐 SAFE STRING CONVERSION
        whatsappNumber: String(profileData.whatsappNumber || "").trim(), // 🔐 SAFE STRING CONVERSION
        gender: profileData.gender || "MALE",
        experienceYears: Number(profileData.experienceYears || 0), // Keeps pure numeric type for arithmetic sorting ranges
        schoolTeachingName: profileData.schoolTeachingName || "",
        classRangeFrom: Number(profileData.classRangeFrom || 0), 
        classRangeTo: Number(profileData.classRangeTo || 0), 
        highestQualification: profileData.highestQualification || "",
        subjects: Array.isArray(profileData.subjects) ? profileData.subjects : [],
        preferredAreas: Array.isArray(profileData.preferredAreas) ? profileData.preferredAreas : [],
        area: profileData.area || "", 
        description: profileData.description || "", 
        cvImageLinks: Array.isArray(profileData.cvImageLinks) ? profileData.cvImageLinks : [], 
        aadhaarNumber: String(profileData.aadhaarNumber || "").trim(), // 🔐 SAFE STRING CONVERSION
        activeTuitions: [],
        pendingTuitions: []
      };
    } 
    // --------------------------------------------------------
    // 🎓 BRANCH B: STUDENT DATA SANITIZATION & STRING MAPPING
    // --------------------------------------------------------
    else {
      updateFields.studentProfile = {
        parentName: profileData.parentName || "",
        callingNumber: String(profileData.callingNumber || "").trim(), // 🔐 SAFE STRING CONVERSION
        whatsappNumber: String(profileData.whatsappNumber || "").trim(), // 🔐 SAFE STRING CONVERSION
        grade: Number(profileData.grade || 1), 
        boardName: profileData.boardName || "",
        schoolName: profileData.schoolName || "",
        subjectsRequired: Array.isArray(profileData.subjectsRequired) ? profileData.subjectsRequired : [],
        preferredGender: profileData.preferredGender || "ANY",
        budgetPerHour: Number(profileData.budgetPerHour || 0), // Keeps numeric data type for accurate budget logic
        address: profileData.address || "",
        landmark: profileData.landmark || "",
        extraRequirement: profileData.extraRequirement || "",
        area: profileData.area || "", 
        isFeedDisplayActive: true, 
        isVerified:  false , 
        tuitionDetails: {
          assignedTeacherName: "No Teacher Assigned Yet",
          assignedTutorCallingNumber: "", // 🔐 SAFE STRING CONVERSION
          assignedTutorWhatsappNumber: "", // 🔐 SAFE STRING CONVERSION
          startDate: "N/A",
          billingCycle: "N/A",
          feesAmount: 0,
          isDemoConducted: false,
          isOngoing: false
        }
      };
    }

    // Atomically find the active user and update their role-specific dataset profile parameters
    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email }, 
      { $set: updateFields },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ error: "User context drop error" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Profile saved successfully" });
  } catch (error) {
    console.error("💥 Onboarding Endpoint Exception:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
