import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "🔒 Access Refused: Admin Token Missing." }, { status: 403 });
    }

    const rawUsersList = await User.find({}).lean();
    const serializedRegistry = rawUsersList.map(u => ({
      ...u,
      _id: u._id.toString(),
      createdAt: u.createdAt?.toString() || null,
      updatedAt: u.updatedAt?.toString() || null
    }));

    return NextResponse.json({ success: true, users: serializedRegistry });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "🔒 Security Gate Exception Refusal" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");
    const body = await req.json();

    if (action === "ADMIN_SEED_STUDENT") {
      const { 
        parentName, callingNumber, whatsappNumber, grade, boardName, schoolName,
        subjectsRequired, budgetPerHour, address, landmark, area, extraRequirement, isOffline 
      } = body;

      const sanitizedPhone = String(callingNumber).trim().replace(/\s+/g, '');
      const shadowEmail = `shadow.parent.${sanitizedPhone || Date.now()}@doorstepgurukul.com`;

      const existingUser = await User.findOne({ email: shadowEmail });
      if (existingUser) return NextResponse.json({ success: false, error: "Record exists for this phone number." }, { status: 400 });

      await User.create({
        name: parentName.trim(),
        email: shadowEmail,
        image: "https://unsplash.com",
        role: "STUDENT",
        studentProfile: {
          parentName: parentName.trim(),
          callingNumber: String(callingNumber).trim(),
          whatsappNumber: whatsappNumber?.trim() ? String(whatsappNumber).trim() : String(callingNumber).trim(),
          grade: Number(grade || 10),
          boardName: boardName || "CBSE",
          schoolName: schoolName?.trim() || "Private Mode",
          subjectsRequired: Array.isArray(subjectsRequired) ? subjectsRequired : String(subjectsRequired).split(",").map(s => s.trim()).filter(Boolean),
          preferredGender: "ANY",
          budgetPerHour: Number(budgetPerHour || 0),
          address: address.trim(),
          landmark: landmark.trim(),
          area: area || "City 1",
          extraRequirement: extraRequirement?.trim() || "",
          isOffline: isOffline === true || isOffline === "true",
          isFeedDisplayActive: true,
          isVerified: false,
          isCommissionPaid: false,
          tuitionDetails: {
            assignedTeacherName: "No Teacher Assigned Yet",
            assignedTutorCallingNumber: "",
            assignedTutorWhatsappNumber: "",
            startDate: "N/A",
            billingCycle: "N/A",
            feesAmount: 0,
            isDemoConducted: false,
            isOngoing: false,
            demoStartDate: "N/A",
            settledFeesAmount: 0
          }
        }
      });
      return NextResponse.json({ success: true });
    }

    if (action === "MANUAL_ALLOCATE") {
      const { studentId, assignedTeacherName, demoStartDate, settledFees } = body;

      const targetStudent = await User.findById(studentId);
      if (!targetStudent) return NextResponse.json({ success: false, error: "Student not found" }, { status: 404 });

      const tutorDoc = await User.findOne({ role: "TUTOR", "tutorProfile.fullName": assignedTeacherName.trim() });
      const tutorPhone = tutorDoc?.tutorProfile?.mobileNumber || "";
      const tutorWhatsapp = tutorDoc?.tutorProfile?.whatsappNumber || tutorPhone;

      const sp = targetStudent.studentProfile || {};

      await User.findByIdAndUpdate(studentId, {
        $set: {
          "studentProfile.tuitionDetails": {
            assignedTeacherName: assignedTeacherName.trim(),
            assignedTutorCallingNumber: String(tutorPhone).trim(),
            assignedTutorWhatsappNumber: String(tutorWhatsapp).trim(),
            startDate: "N/A",
            billingCycle: "Awaiting Trials Verification",
            feesAmount: Number(settledFees),
            isDemoConducted: false,
            isOngoing: false,
            demoStartDate: demoStartDate || "Coordinated",
            settledFeesAmount: Number(settledFees)
          }
        }
      });

      await User.findOneAndUpdate(
        { role: "TUTOR", "tutorProfile.fullName": assignedTeacherName.trim() },
        {
          $push: {
            "tutorProfile.activeTuitions": {
              studentId: studentId,
              parentName: sp.parentName || "Anonymous Parent",
              studentPhone: String(sp.callingNumber || ""),
              whatsappNumber: String(sp.whatsappNumber || ""),
              grade: Number(sp.grade || 10),
              boardName: sp.boardName || "CBSE",
              address: sp.address || "",
              area: sp.area || "City 1",
              startDate: "Awaiting Trials Completion",
              feesAmount: Number(settledFees),
              demoDayCount: 0,
              isDemoDone: false,
              isOngoing: true,
              continuationStatus: "PENDING",
              demoStartDate: demoStartDate || "N/A",
              isCommissionPaid: false
            }
          }
        }
      );
      return NextResponse.json({ success: true });
    }

    if (action === "TOGGLE_VERIFY_TUTOR") {
      const { tutorEmail, currentStatus } = body;
      await User.findOneAndUpdate({ email: tutorEmail, role: "TUTOR" }, { $set: { "tutorProfile.isVerified": !currentStatus } });
      return NextResponse.json({ success: true });
    }

    if (action === "TOGGLE_VERIFY_STUDENT") {
      const { studentId } = body;
      // ✅ ATOMIC FIX: Pushes verification badge straight through the subdocument node mapping smoothly
      await User.findByIdAndUpdate(studentId, { $set: { "studentProfile.isVerified": true } });
      return NextResponse.json({ success: true });
    }

    if (action === "MARK_COMMISSION_PAID") {
      const { studentId, tutorEmail, tuitionId } = body;
      await User.findByIdAndUpdate(studentId, { $set: { "studentProfile.isCommissionPaid": true } });
      await User.findOneAndUpdate(
        { email: tutorEmail, "tutorProfile.activeTuitions._id": tuitionId },
        { $set: { "tutorProfile.activeTuitions.$.isCommissionPaid": true } }
      );
      return NextResponse.json({ success: true });
    }

    if (action === "APPROVE_PENDING_REQUEST") {
      const { tutorEmail, pendingItem } = body;
      const todayString = new Date().toLocaleDateString('en-IN');
      const matchedTeacher = await User.findOne({ email: tutorEmail });

      await User.findOneAndUpdate(
        { email: tutorEmail },
        {
          $pull: { "tutorProfile.pendingTuitions": { _id: pendingItem._id } },
          $push: {
            "tutorProfile.activeTuitions": {
              studentId: pendingItem.studentId,
              parentName: pendingItem.parentName,
              studentPhone: String(pendingItem.studentPhone),
              whatsappNumber: String(pendingItem.whatsappNumber),
              grade: Number(pendingItem.grade),
              boardName: pendingItem.boardName,
              address: pendingItem.address,
              area: pendingItem.area,
              startDate: "Awaiting Trials Completion",
              feesAmount: Number(pendingItem.feesAmount),
              demoDayCount: 0,
              isDemoDone: false,
              isOngoing: true,
              continuationStatus: "PENDING",
              demoStartDate: todayString,
              isCommissionPaid: false
            }
          }
        }
      );

      await User.findByIdAndUpdate(pendingItem.studentId, {
        $set: {
          "studentProfile.tuitionDetails": {
            assignedTeacherName: matchedTeacher?.tutorProfile?.fullName || matchedTeacher?.name || "Verified Tutor",
            assignedTutorCallingNumber: String(matchedTeacher?.tutorProfile?.mobileNumber || ""),
            assignedTutorWhatsappNumber: String(matchedTeacher?.tutorProfile?.whatsappNumber || ""),
            startDate: "N/A",
            billingCycle: "Awaiting Trials",
            feesAmount: Number(pendingItem.feesAmount),
            isDemoConducted: false,
            isOngoing: false,
            demoStartDate: todayString,
            settledFeesAmount: Number(pendingItem.feesAmount)
          }
        }
      });
      return NextResponse.json({ success: true });
    }

    if (action === "REJECT_PENDING_REQUEST") {
      const { tutorEmail, pendingItemId, studentId } = body;
      await User.findOneAndUpdate({ email: tutorEmail }, { $pull: { "tutorProfile.pendingTuitions": { _id: pendingItemId } } });
      await User.findByIdAndUpdate(studentId, { $set: { "studentProfile.isFeedDisplayActive": true } });
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: "Action target unmapped" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
export async function DELETE(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== "ADMIN") return NextResponse.json({ success: false }, { status: 403 });

    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");

    if (action === "WIPE_STUDENT_COMPLETELY") {
      const studentId = searchParams.get("studentId");
      
      // ✅ CASCADING PURGE ENHANCEMENT: Completely rips the studentId parameter out from EVERY tutor document active or pending list array
      await User.updateMany(
        { role: "TUTOR" },
        { 
          $pull: { 
            "tutorProfile.activeTuitions": { studentId: studentId },
            "tutorProfile.pendingTuitions": { studentId: studentId }
          } 
        }
      );
      
      // Permanently drop root document from cloud core storage
      await User.findByIdAndDelete(studentId);
      return NextResponse.json({ success: true });
    }

    if (action === "RESET_TUITION_DETAILS") {
      const studentId = searchParams.get("studentId");
      const tutorEmail = searchParams.get("tutorEmail");
      const tuitionId = searchParams.get("tuitionId");

      await User.findByIdAndUpdate(studentId, {
        $set: {
          "studentProfile.isFeedDisplayActive": true,
          "studentProfile.tuitionDetails": {
            assignedTeacherName: "No Teacher Assigned Yet",
            assignedTutorCallingNumber: "",
            assignedTutorWhatsappNumber: "",
            startDate: "N/A",
            billingCycle: "N/A",
            feesAmount: 0,
            isDemoConducted: false,
            isOngoing: false,
            demoStartDate: "N/A",
            settledFeesAmount: 0
          }
        }
      });

      if (tutorEmail && tuitionId) {
        await User.findOneAndUpdate({ email: tutorEmail }, { $pull: { "tutorProfile.activeTuitions": { _id: tuitionId } } });
      }
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
