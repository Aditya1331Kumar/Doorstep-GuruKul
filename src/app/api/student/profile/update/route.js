import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function PUT(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json({ success: false, error: "🔒 Unauthorized Action" }, { status: 401 });
    }

    // Double-check file lifecycle existence
    const currentStudent = await User.findOne({ email: session.user.email });
    if (!currentStudent || currentStudent.role !== "STUDENT") {
      return NextResponse.json({ success: false, error: "DELETED_FROM_STORAGE", forceLogout: true }, { status: 404 });
    }

    const body = await req.json();
    const { 
      parentName, callingNumber, whatsappNumber, grade, boardName, 
      schoolName, subjectsRequired, budgetPerHour, address, landmark, area, extraRequirement, isOffline 
    } = body;

    // Direct string array parsing
    const processedSubjects = Array.isArray(subjectsRequired) 
      ? subjectsRequired 
      : String(subjectsRequired || "").split(",").map(s => s.trim()).filter(Boolean);

    const updatePayload = {
      "studentProfile.parentName": parentName?.trim() || "",
      "studentProfile.callingNumber": String(callingNumber || "").trim(),
      "studentProfile.whatsappNumber": whatsappNumber?.trim() ? String(whatsappNumber).trim() : String(callingNumber || "").trim(),
      "studentProfile.grade": Number(grade || 10),
      "studentProfile.boardName": boardName || "CBSE",
      "studentProfile.schoolName": schoolName?.trim() || "",
      "studentProfile.subjectsRequired": processedSubjects,
      "studentProfile.budgetPerHour": Number(budgetPerHour || 0),
      "studentProfile.address": address?.trim() || "",
      "studentProfile.landmark": landmark?.trim() || "",
      "studentProfile.area": area || "City 1",
      "studentProfile.extraRequirement": extraRequirement?.trim() || "",
      "studentProfile.isOffline": isOffline === true || isOffline === "true"
    };

    await User.updateOne({ email: session.user.email }, { $set: updatePayload });

    // Synchronize assignment fields dynamically across connected educator data logs arrays
    const teacherName = currentStudent.studentProfile?.tuitionDetails?.assignedTeacherName;
    const sIdStr = currentStudent._id.toString();

    if (teacherName && teacherName !== "No Teacher Assigned Yet" && teacherName.trim() !== "") {
      await User.updateOne(
        { role: "TUTOR", "tutorProfile.fullName": teacherName, "tutorProfile.activeTuitions.studentId": sIdStr },
        {
          $set: {
            "tutorProfile.activeTuitions.$.parentName": parentName?.trim() || "",
            "tutorProfile.activeTuitions.$.studentPhone": String(callingNumber || "").trim(),
            "tutorProfile.activeTuitions.$.whatsappNumber": whatsappNumber?.trim() ? String(whatsappNumber).trim() : String(callingNumber || "").trim(),
            "tutorProfile.activeTuitions.$.grade": Number(grade || 10),
            "tutorProfile.activeTuitions.$.boardName": boardName || "CBSE",
            "tutorProfile.activeTuitions.$.address": address?.trim() || "",
            "tutorProfile.activeTuitions.$.area": area || "City 1",
            "tutorProfile.activeTuitions.$.feesAmount": Number(budgetPerHour || 0)
          }
        }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
