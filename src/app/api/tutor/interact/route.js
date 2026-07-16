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
      return NextResponse.json({ success: false, error: "🔒 Unauthorized Session context" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");

    // BRANCH 1: PROFILE DETAILS OVERLAY MODAL FORM UPLOADER DEPLOYMENTS
    if (action === "UPDATE_TUTOR_PROFILE") {
      const data = await req.json();
      
      const updatedTutor = await User.findOneAndUpdate(
        { email: session.user.email, role: "TUTOR" },
        {
          $set: {
            "tutorProfile.fullName": data.fullName?.trim(),
            "tutorProfile.mobileNumber": String(data.mobileNumber).trim(),
            "tutorProfile.whatsappNumber": String(data.whatsappNumber || data.mobileNumber).trim(),
            "tutorProfile.gender": data.gender || "MALE",
            "tutorProfile.experienceYears": Number(data.experienceYears || 0),
            "tutorProfile.schoolTeachingName": data.schoolTeachingName?.trim() || "",
            "tutorProfile.classRangeFrom": Number(data.classRangeFrom || 0),
            "tutorProfile.classRangeTo": Number(data.classRangeTo || 0),
            "tutorProfile.highestQualification": data.highestQualification?.trim() || "",
            "tutorProfile.subjects": Array.isArray(data.subjects) ? data.subjects : String(data.subjects).split(",").map(s => s.trim()).filter(Boolean),
            "tutorProfile.preferredAreas": Array.isArray(data.preferredAreas) ? data.preferredAreas : String(data.preferredAreas).split(",").map(a => a.trim()).filter(Boolean),
            "tutorProfile.area": data.area || "City 1",
            "tutorProfile.description": data.description?.trim() || "",
            "tutorProfile.aadhaarNumber": String(data.aadhaarNumber).trim()
          }
        },
        { new: true }
      );

      // Dynamically re-align baseline account authentication profile descriptors as well
      if (updatedTutor && data.fullName) {
        await User.updateOne({ email: session.user.email }, { $set: { name: data.fullName.trim() } });
      }

      return NextResponse.json({ success: true });
    }

    const tuitionId = searchParams.get("tuitionId");
    if (!tuitionId) return NextResponse.json({ success: false, error: "Missing parameter tuitionId" }, { status: 400 });

    // BRANCH 2: FREE TRIAL CLASSES DAY ATTENDANCE CHIP COUNT INCREMENTS
    if (action === "DEMO_STEP") {
      const user = await User.findOne({ email: session.user.email });
      const tuitionItem = user?.tutorProfile?.activeTuitions?.id(tuitionId);
      if (!tuitionItem) return NextResponse.json({ success: false, error: "Tuition slot not found" }, { status: 404 });

      let currentCount = tuitionItem.demoDayCount || 0;
      if (currentCount < 3) {
        currentCount += 1;
      }

      await User.updateOne(
        { email: session.user.email, "tutorProfile.activeTuitions._id": tuitionId },
        { $set: { "tutorProfile.activeTuitions.$.demoDayCount": currentCount } }
      );

      return NextResponse.json({ success: true, count: currentCount });
    }

    // BRANCH 3: FULL MONTHLY CONTRACT COMMITMENT LEVEL OPTIONS MARKS
    if (action === "CONTINUATION") {
      const { status: choice } = await req.json(); // Expected states: 'CONTINUE' or 'DROP'
      const todayString = new Date().toLocaleDateString('en-IN');

      const currentTutor = await User.findOne({ email: session.user.email });
      const tuitionItem = currentTutor?.tutorProfile?.activeTuitions?.id(tuitionId);
      if (!tuitionItem) return NextResponse.json({ success: false, error: "Tuition row context mismatch" }, { status: 404 });

      const targetStudentId = tuitionItem.studentId;

      await User.updateOne(
        { email: session.user.email, "tutorProfile.activeTuitions._id": tuitionId },
        {
          $set: {
            "tutorProfile.activeTuitions.$.continuationStatus": choice,
            "tutorProfile.activeTuitions.$.startDate": choice === "CONTINUE" ? todayString : "N/A"
          }
        }
      );

      // Mirror state changes atomically onto student profile collections maps
      if (targetStudentId) {
        if (choice === "CONTINUE") {
          await User.findByIdAndUpdate(targetStudentId, {
            $set: { "studentProfile.tuitionDetails.startDate": todayString }
          });
        } else if (choice === "DROP") {
          await User.findByIdAndUpdate(targetStudentId, {
            $set: {
              "studentProfile.isFeedDisplayActive": true,
              "studentProfile.tuitionDetails.assignedTeacherName": "No Teacher Assigned Yet",
              "studentProfile.tuitionDetails.startDate": "N/A"
            }
          });
        }
      }

      return NextResponse.json({ success: true, choice });
    }

    return NextResponse.json({ success: false, error: "Target action target unmapped" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) return NextResponse.json({ success: false }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const tuitionId = searchParams.get("tuitionId");
    const studentId = searchParams.get("studentId");

    await User.updateOne(
      { email: session.user.email },
      { $pull: { "tutorProfile.pendingTuitions": { _id: tuitionId } } }
    );

    if (studentId) {
      await User.updateOne(
        { _id: studentId },
        { $set: { "studentProfile.isFeedDisplayActive": true } }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
