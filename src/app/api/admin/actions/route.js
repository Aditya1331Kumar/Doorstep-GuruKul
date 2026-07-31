import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ============================================================================
// 📡 GET: MASTER USER DATABASE HYDRATION DESK WITH SERIALIZATION
// ============================================================================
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

// ============================================================================
// 📡 POST: DISPATCH CORE MUTATORS GATE (ALL BALANCES AND DROPOUT RESET QUEUES)
// ============================================================================
export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "🔒 Security Gate Exception Refusal" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");
    
    // Read optional query routing fallback markers
    const tutorIdParam = searchParams.get("tutorId");
    const tuitionIdParam = searchParams.get("tuitionId");
    const milestoneIdParam = searchParams.get("milestoneId");

    // Dynamic JSON parser guard checklist
    let body = {};
    if (req.headers.get("content-type")?.includes("application/json")) {
      body = await req.json();
    }

    // ============================================================================
    // ⚙️ ROUTE A: SHADOW STUDENT ENROLLMENT
    // ============================================================================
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
          tuitionDetails: {
            assignedTeacherName: "No Teacher Assigned Yet",
            assignedTutorCallingNumber: "",
            assignedTutorWhatsappNumber: "",
            startDate: "N/A",
            billingCycle: "N/A",
            feesAmount: 0,
            demoStartDate: "N/A",
            settledFeesAmount: 0
          }
        }
      });
      return NextResponse.json({ success: true });
    }
    // ============================================================================
    // ⚙️ ROUTE B: DIRECT MANUAL ALLOCATION DESK
    // ============================================================================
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
              continuationStatus: "PENDING",
              futureStatus: "PENDING",
              contractSubjects: [],
              demoStartDate: demoStartDate || "N/A",
              monthlyMilestones: []
            }
          }
        }
      );
      return NextResponse.json({ success: true });
    }


    // montghly fees k liye haii 

        // ============================================================================
    // 💵 PLATFORM REVENUE ENGINE: SETTLE OUTSTANDING 10% COMMISSION MILESTONE CUT
    // ============================================================================
    if (action === "CLEAR_MONTHLY_COMMISSION") {
      const { searchParams } = new URL(req.url);
      const tutorId = searchParams.get("tutorId");
      const tuitionId = searchParams.get("tuitionId");
      const milestoneId = searchParams.get("milestoneId");

      if (!tutorId || !tuitionId || !milestoneId) {
        return NextResponse.json({ success: false, error: "⚠️ Missing tracking tokens: tutorId, tuitionId, and milestoneId are required." }, { status: 400 });
      }

      // 1. Fetch the targeted tutor's parent account document from the cluster collection table
      const tutorParentDoc = await User.findOne({ _id: tutorId, role: "TUTOR" });
      if (!tutorParentDoc) {
        return NextResponse.json({ success: false, error: "Tutor account document registry missing." }, { status: 404 });
      }

      // 2. Isolate the exact active tuition row mapping segment
      const targetedTuitionRow = tutorParentDoc.tutorProfile?.activeTuitions?.id(tuitionId);
      if (!targetedTuitionRow) {
        return NextResponse.json({ success: false, error: "Target tuition deployment row missing inside staff profile." }, { status: 404 });
      }

      // 3. Isolate the exact billing milestone month row item cell inside the subdocument array
      const targetedMilestoneItem = targetedTuitionRow.billingMilestones?.id(milestoneId);
      if (!targetedMilestoneItem) {
        return NextResponse.json({ success: false, error: "Target overdue billing milestone month index reference missing." }, { status: 404 });
      }

      // 4. ✅ THE ATOMIC STATE MUTATION SWITCH: Flip verification status flags cleanly
      targetedMilestoneItem.isCommissionPaid = true;
      targetedMilestoneItem.markedPaidAt = new Date(); // Timestamps the transaction entry live

      // 5. Commit document changes and flush a clean save back down to MongoDB Atlas
      await tutorParentDoc.save();

      return NextResponse.json({ 
        success: true, 
        message: "🎉 Success! Milestone payment settled. The row entry moved inside your historical clearance ledger charts cleanly." 
      });
    }

    // ============================================================================
    // ⚙️ ROUTE C: TUTOR AND STUDENT IDENTITY SIGN-UP VERIFICATIONS
    // ============================================================================
    if (action === "TOGGLE_VERIFY_TUTOR") {
      const { tutorEmail, currentStatus } = body;
      await User.findOneAndUpdate({ email: tutorEmail, role: "TUTOR" }, { $set: { "tutorProfile.isVerified": !currentStatus } });
      return NextResponse.json({ success: true });
    }

    if (action === "TOGGLE_VERIFY_STUDENT") {
      const { studentId } = body;
      await User.findByIdAndUpdate(studentId, { $set: { "studentProfile.isVerified": true } });
      return NextResponse.json({ success: true });
    }
    // ============================================================================
    // ⚙️ ✅ NEW REVENUE ROUTE: CLEAR 10% ROLLING ANNIVERSARY BALANCE CUTS INVOICE
    // ============================================================================
    if (action === "CLEAR_MONTHLY_COMMISSION") {
      await User.updateOne(
        { 
          _id: tutorIdParam,
          "tutorProfile.activeTuitions._id": tuitionIdParam
        },
        {
          $set: {
            "tutorProfile.activeTuitions.$[t].monthlyMilestones.$[m].isCommissionPaid": true
          }
        },
        {
          arrayFilters: [
            { "t._id": tuitionIdParam },
            { "m._id": milestoneIdParam }
          ]
        }
      );
      return NextResponse.json({ success: true });
    }

    // ============================================================================
    // ⚙️ ✅ NEW DROPOUT ROUTE A: EXECUTE DROPOUT RESET (CLEARS TUTOR & MAKES STUDENT NEW USER)
    // ============================================================================
    if (action === "EXECUTE_DROPOUT_RESET") {
      const { tutorId, tuitionRowId, studentId } = body;

      // 1. Remove the active allocation completely out from the tutor arrays tracking rows list
      await User.updateOne(
        { _id: tutorId },
        { $pull: { "tutorProfile.activeTuitions": { _id: tuitionRowId } } }
      );

      // 2. Clear out subdocument details, turn parent into a brand new user, and make them active on explore feeds again
      await User.findByIdAndUpdate(studentId, {
        $set: {
          "studentProfile.isFeedDisplayActive": true,
          "studentProfile.isVerified": true, // Retains intro-call status to go straight to section 1
          "studentProfile.tuitionDetails": {
            assignedTeacherName: "No Teacher Assigned Yet",
            assignedTutorCallingNumber: "",
            assignedTutorWhatsappNumber: "",
            startDate: "N/A",
            billingCycle: "N/A",
            feesAmount: 0,
            demoStartDate: "N/A",
            settledFeesAmount: 0
          }
        }
      });

      return NextResponse.json({ success: true });
    }

    // ============================================================================
    // ⚙️ ✅ NEW DROPOUT ROUTE B: REJECT DROPOUT REQUEST (ABORTS CONTEXT & SETS BACK TO PENDING)
    // ============================================================================
    if (action === "REJECT_DROPOUT_REQUEST") {
      const { tutorId, tuitionRowId } = body;

      // Reset the futureStatus string parameter token straight back to default PENDING tracking matrices
      await User.updateOne(
        { _id: tutorId, "tutorProfile.activeTuitions._id": tuitionRowId },
        { $set: { "tutorProfile.activeTuitions.$.futureStatus": "PENDING" } }
      );

      return NextResponse.json({ success: true });
    }
    // ============================================================================
    // ⚙️ ROUTE D: PAID BOOKING APPLICATIONS APPROVAL HANDSHAKERS
    // ============================================================================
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
              continuationStatus: "PENDING",
              futureStatus: "PENDING",
              contractSubjects: [],
              demoStartDate: todayString,
              monthlyMilestones: []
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
// ============================================================================
// 📡 DELETE: HARD STORAGE CLUSTER PURGE REMOVAL CONTROLLERS
// ============================================================================
export async function DELETE(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session || session.user?.role !== "ADMIN") return NextResponse.json({ success: false }, { status: 403 });

    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");

    if (action === "WIPE_STUDENT_COMPLETELY") {
      const studentId = searchParams.get("studentId");
      
      await User.updateMany(
        { role: "TUTOR" },
        { 
          $pull: { 
            "tutorProfile.activeTuitions": { studentId: studentId },
            "tutorProfile.pendingTuitions": { studentId: studentId }
          } 
        }
      );
      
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
