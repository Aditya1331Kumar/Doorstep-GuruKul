import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import TestBank from "@/models/TestBank";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
      return NextResponse.json({ success: false, error: "🔒 Unauthorized Profile Parameters Access" }, { status: 401 });
    }

    const rawStudentDoc = await User.findOne({ email: session.user.email }).lean();
    if (!rawStudentDoc || rawStudentDoc.role !== "STUDENT") {
      return NextResponse.json({ success: false, error: "Student registry files missing" }, { status: 404 });
    }

    const sp = rawStudentDoc.studentProfile || {};
    
    const activeTeacherDoc = await User.findOne({
      role: "TUTOR",
      "tutorProfile.activeTuitions.studentId": rawStudentDoc._id.toString()
    }).lean();

    let matchingAssignmentRow = {};
    let liveTutorProfile = null;
    let visibleTestsTimeline = [];

    if (activeTeacherDoc) {
      const targetTuition = activeTeacherDoc.tutorProfile?.activeTuitions?.find(
        (t) => t.studentId === rawStudentDoc._id.toString()
      ) || {};

      // ✅ SAFE PARSING: Read the real active contract details directly from the tuition subdocument
      const trueContractBoard = targetTuition.boardName || sp.boardName || "CBSE";
      const trueContractGrade = Number(targetTuition.grade || sp.grade || 10);

      matchingAssignmentRow = {
        ...targetTuition,
        _id: targetTuition._id?.toString(),
        billingMilestones: targetTuition.billingMilestones || []
      };

      liveTutorProfile = {
        _id: activeTeacherDoc._id?.toString(),
        name: activeTeacherDoc.name,
        fullName: activeTeacherDoc.tutorProfile?.fullName || activeTeacherDoc.name,
        isVerified: activeTeacherDoc.tutorProfile?.isVerified || false,
        mobileNumber: activeTeacherDoc.tutorProfile?.mobileNumber || "",
        whatsappNumber: activeTeacherDoc.tutorProfile?.whatsappNumber || "",
        gender: activeTeacherDoc.tutorProfile?.gender || "MALE",
        highestQualification: activeTeacherDoc.tutorProfile?.highestQualification || "",
        experienceYears: activeTeacherDoc.tutorProfile?.experienceYears || 0,
        schoolTeachingName: activeTeacherDoc.tutorProfile?.schoolTeachingName || "",
        subjects: activeTeacherDoc.tutorProfile?.subjects || [],
        area: activeTeacherDoc.tutorProfile?.area || "",
        description: activeTeacherDoc.tutorProfile?.description || "",
        cvImageLinks: activeTeacherDoc.tutorProfile?.cvImageLinks || []
      };

      // ============================================================================
      // 🛡️ UNRESTRICTED ASSESSMENT CROSS-LOOKUP ENGINE (REMOVED HIDDEN FILTERS)
      // ============================================================================
      const rawTestsList = targetTuition.onDemandTests || [];

      for (let testItem of rawTestsList) {
        // ✅ FIXED: Hard backend blocking condition removed completely!
        // All scheduled tests are now successfully forwarded straight to the frontend dashboard.

        let pdfUrlPointer = "";
        
        // Extract the absolute pure chapter index number from inputs (e.g. "5" or "Ch 5" -> 5)
        const chapterDigitMatch = String(testItem.chapterName).match(/\d+/);
        const parsedChapterNumber = chapterDigitMatch ? Number(chapterDigitMatch[0]) : 1;

        // ✅ FIXED LOOKUP: Queries the TestBank using the authentic contract board and grade parameters
        const testPaperRecord = await TestBank.findOne({
          boardName: String(trueContractBoard).trim(),
          grade: trueContractGrade,
          subjectName: testItem.subjectName,
          chapterNumber: parsedChapterNumber
        }).lean();

        if (testPaperRecord && testPaperRecord.cloudinaryPdfUrl) {
          pdfUrlPointer = testPaperRecord.cloudinaryPdfUrl;
        }

        visibleTestsTimeline.push({
          ...testItem,
          _id: testItem._id?.toString(),
          cloudinaryPdfUrl: pdfUrlPointer // Attaches matching public Cloudinary file pointer safely
        });
      }

      // Overwrites the frontend array payload with all tests, allowing frontend state filtering
      matchingAssignmentRow.onDemandTests = visibleTestsTimeline;
    }

    return NextResponse.json({
      success: true,
      userDoc: { ...rawStudentDoc, _id: rawStudentDoc._id.toString() },
      matchingAssignmentRow,
      liveTutorProfile
    });

  } catch (error) {
    console.error("💥 Time-Locked Student Sync Fault:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
