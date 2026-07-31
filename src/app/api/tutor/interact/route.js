import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ============================================================================
// 📡 PUT: DISPATCH CORE MUTATORS GATE (PROFILE OVERLAYS, DEMO STEPS & CONTINUATION)
// ============================================================================
export async function PUT(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ success: false, error: "🔒 Unauthorized Session context" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");

    // ------------------------------------------------------------------------
    // BRANCH 1: PROFILE DETAILS OVERLAY MODAL FORM UPLOADER DEPLOYMENTS
    // ------------------------------------------------------------------------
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
            "tutorProfile.aadhaarNumber": String(data.aadhaarNumber).trim(),
            "tutorProfile.cvImageLinks": Array.isArray(data.cvImageLinks) ? data.cvImageLinks : []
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



    

    // ------------------------------------------------------------------------
    // BRANCH 2: FREE TRIAL CLASSES DAY ATTENDANCE CHIP COUNT INCREMENTS
    // ------------------------------------------------------------------------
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


  


    // ------------------------------------------------------------------------
    // BRANCH 3: FULL MONTHLY CONTRACT COMMITMENT PROTOCOLS (CONTINUE / DROP REFINEMENTS)
    // ------------------------------------------------------------------------
    if (action === "CONTINUATION") {
      const body = await req.json();
      const { status: choice, contractSubjects, initialChapters } = body; 
      
      const today = new Date();
      const todayString = today.toLocaleDateString('en-IN'); // Format: DD/MM/YYYY

      const currentTutor = await User.findOne({ email: session.user.email });
      const tuitionItem = currentTutor?.tutorProfile?.activeTuitions?.id(tuitionId);
      if (!tuitionItem) return NextResponse.json({ success: false, error: "Tuition row context mismatch" }, { status: 404 });

      const targetStudentId = tuitionItem.studentId;

      if (choice === "CONTINUE") {
        // Calculate the text range string for Step 5 (e.g. "15 Feb to 15 March")
        const nextMonthDate = new Date();
        nextMonthDate.setDate(today.getDate() + 30);
        
        const dayStart = today.getDate();
        const monthStartName = today.toLocaleString("en-IN", { month: "short" });
        const dayEnd = nextMonthDate.getDate();
        const monthEndName = nextMonthDate.toLocaleString("en-IN", { month: "short" });
        
        const currentStatementRangeText = `${dayStart} ${monthStartName} to ${dayEnd} ${monthEndName}`;

        await User.updateOne(
          { email: session.user.email, "tutorProfile.activeTuitions._id": tuitionId },
          {
            $set: {
              "tutorProfile.activeTuitions.$.continuationStatus": "CONTINUE",
              "tutorProfile.activeTuitions.$.startDate": todayString,
              "tutorProfile.activeTuitions.$.contractSubjects": contractSubjects || [],
              "tutorProfile.activeTuitions.$.monthlyMilestones": [
                {
                  monthName: currentStatementRangeText,
                  anniversaryDate: `${dayEnd} ${monthEndName}`,
                  isCommissionPaid: false,
                  commissionAmount: 0,
                  chapterSelections: initialChapters || [],
                  isTestUnlocked: false,
                  isTestConducted: false,
                  subjectTestScores: [],
                  teacherRemarks: "",
                  evaluatedAt: null
                }
              ]
            }
          }
        );

        if (targetStudentId) {
          await User.findByIdAndUpdate(targetStudentId, {
            $set: { 
              "studentProfile.tuitionDetails.startDate": todayString,
              "studentProfile.tuitionDetails.billingCycle": currentStatementRangeText
            }
          });
        }
      } else if (choice === "DROP") {
        // Tutor drops tuition instantly on Day 3 trial review step
        await User.updateOne(
          { email: session.user.email, "tutorProfile.activeTuitions._id": tuitionId },
          {
            $set: {
              "tutorProfile.activeTuitions.$.continuationStatus": "DROP",
              "tutorProfile.activeTuitions.$.startDate": "N/A"
            }
          }
        );

        if (targetStudentId) {
          await User.findByIdAndUpdate(targetStudentId, {
            $set: {
              "studentProfile.isFeedDisplayActive": true,
              "studentProfile.tuitionDetails.assignedTeacherName": "No Teacher Assigned Yet",
              "studentProfile.tuitionDetails.startDate": "N/A",
              "studentProfile.tuitionDetails.billingCycle": "N/A"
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

// ============================================================================
// 📡 POST: COMPLEX INTERACTIVE DATA UPDATERS (CHAPTER PLANS & MULTI-SCORECARDS)
// ============================================================================
export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ success: false, error: "🔒 Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const action = searchParams.get("action");
    const tuitionId = searchParams.get("tuitionId");

    if (!tuitionId) return NextResponse.json({ success: false, error: "Missing parameter tuitionId" }, { status: 400 });
    const body = await req.json();

         // ============================================================================
    // 📊 🔥 THE TRUE RESOLUTION: NESTED ARRAY LEVEL RE-ROUTING PULL CORE
    // ============================================================================
    if (action === "DELETE_SCHEDULED_TEST") {
      const { testId } = body;

      if (!testId) {
        return NextResponse.json({ success: false, error: "⚠️ Missing testId property handle inside body payload." }, { status: 400 });
      }

      try {
        const targetTestObjectId = new mongoose.Types.ObjectId(String(testId).trim());
        const targetTuitionObjectId = new mongoose.Types.ObjectId(String(tuitionId).trim());

        // ✅ FIXED: Uses deep compound filtering keys targeting specific nested subdocument ID coordinates
        const dbResult = await User.updateOne(
          {
            email: session.user.email,
            "tutorProfile.activeTuitions._id": targetTuitionObjectId
          },
          {
            // Explicit array filter options tell the update operator exactly which array cell to slice out
            $pull: {
              "tutorProfile.activeTuitions.$[tutionRow].onDemandTests": { _id: targetTestObjectId }
            }
          },
          {
            arrayFilters: [
              { "tutionRow._id": targetTuitionObjectId }
            ]
          }
        );

        // Instantly returns a valid production-grade JSON dataset payload block
        return NextResponse.json({ 
          success: true, 
          msg: "🎉 Test record vanished from database schema array ledger cleanly!",
          modifiedCount: dbResult.modifiedCount 
        });

      } catch (castErr) {
        console.error("💥 Severe Nested Array Parsing Fault:", castErr);
        return NextResponse.json({ success: false, error: "⚠️ Hex string parameter conversion crash." }, { status: 400 });
      }
    }

       // BRANCH 4: SUBMIT NEW TESTING CHAPTER TARGETS (DAY 21 TO DAY 25 SELECTION WINDOW)
    // ------------------------------------------------------------------------
    if (action === "SUBMIT_MONTHLY_CHAPTERS") {
      const { chapters } = body; // Array structured as [{ subjectName, chapterNumber }]

      await User.updateOne(
        { 
          email: session.user.email, 
          "tutorProfile.activeTuitions._id": tuitionId 
        },
        {
          $set: {
            "tutorProfile.activeTuitions.$[t].monthlyMilestones.$[m].chapterSelections": chapters,
            "tutorProfile.activeTuitions.$[t].monthlyMilestones.$[m].isTestUnlocked": true
          }
        },
        {
          arrayFilters: [
            { "t._id": tuitionId },
            { "m.isTestConducted": false } // Targets the active, un-evaluated cycle matrix
          ]
        }
      );
      return NextResponse.json({ success: true });
    }

        // ============================================================================
    // 📊 🔥 NEW FIXED BRANCH: SCHEDULES DYNAMIC TEST IRRESPECTIVE OF DATES
    // ============================================================================
    if (action === "SCHEDULE_ONDEMAND_TEST") {
      const { subjectName, chapterName, scheduledDate } = body;

      if (!subjectName || !chapterName || !scheduledDate) {
        return NextResponse.json({ success: false, error: "⚠️ Missing mandatory test parameters mapping keys." }, { status: 400 });
      }

      // Atomically pushes a fresh testing object into your new onDemandTests model collection array matrix
      await User.updateOne(
        { 
          email: session.user.email, 
          "tutorProfile.activeTuitions._id": tuitionId 
        },
        {
          $push: {
            "tutorProfile.activeTuitions.$.onDemandTests": {
              subjectName: subjectName.trim(),
              chapterName: chapterName.trim(),
              scheduledDate: scheduledDate,
              totalMarks: 50,
              obtainedMarks: 0,
              teacherRemarks: "",
              isEvaluated: false, // Keeps it active inside the card result uploader box view
              uploadedAt: null
            }
          }
        }
      );
      return NextResponse.json({ success: true });
    }

    // ============================================================================
    // 📊 🔥 NEW FIXED BRANCH: UPLOADS 6-ITEMS SCORECARD & CONCLUDES EXAM
    // ============================================================================
    if (action === "UPLOAD_ONDEMAND_SCORECARD") {
      const { testId, totalMarks, obtainedMarks, teacherRemarks } = body;

      if (!testId) {
        return NextResponse.json({ success: false, error: "Missing parameter testId reference token." }, { status: 400 });
      }

      // Dynamically updates scorecard nodes and flips isEvaluated to true to make the item disappear into history
      await User.updateOne(
        {
          email: session.user.email,
          "tutorProfile.activeTuitions._id": tuitionId
        },
        {
          $set: {
            "tutorProfile.activeTuitions.$[t].onDemandTests.$[o].totalMarks": Number(totalMarks || 50),
            "tutorProfile.activeTuitions.$[t].onDemandTests.$[o].obtainedMarks": Number(obtainedMarks || 0),
            "tutorProfile.activeTuitions.$[t].onDemandTests.$[o].teacherRemarks: ": teacherRemarks?.trim() || "Face-to-face reviewed.",
            "tutorProfile.activeTuitions.$[t].onDemandTests.$[o].isEvaluated": true,
            "tutorProfile.activeTuitions.$[t].onDemandTests.$[o].uploadedAt": new Date()
          }
        },
        {
          arrayFilters: [
            { "t._id": tuitionId },
            { "o._id": testId }
          ]
        }
      );
      return NextResponse.json({ success: true });
    }


    // ------------------------------------------------------------------------
    // BRANCH 5: UPLOAD SEPARATED INDEPENDENT SUBJECT TEST SCORES (DAY 26 TO DAY 30 WINDOW)
    // ------------------------------------------------------------------------
    if (action === "UPLOAD_SCORECARD") {
      const { scores } = body; // Array structured as [{ subjectName, obtainedMarks, totalMarks, remarks }]

      const individualSubjectScores = scores.map(s => ({
        subjectName: s.subjectName,
        obtainedMarks: Number(s.obtainedMarks || 0),
        totalMarks: Number(s.totalMarks || 50)
      }));

      const appendedRemarksText = scores.map(s => `${s.subjectName}: ${s.remarks}`).join(" | ");

      await User.updateOne(
        { 
          email: session.user.email, 
          "tutorProfile.activeTuitions._id": tuitionId 
        },
        {
          $set: {
            "tutorProfile.activeTuitions.$[t].monthlyMilestones.$[m].subjectTestScores": individualSubjectScores,
            "tutorProfile.activeTuitions.$[t].monthlyMilestones.$[m].teacherRemarks": appendedRemarksText,
            "tutorProfile.activeTuitions.$[t].monthlyMilestones.$[m].isTestConducted": true,
            "tutorProfile.activeTuitions.$[t].monthlyMilestones.$[m].evaluatedAt": new Date()
          }
        },
        {
          arrayFilters: [
            { "t._id": tuitionId },
            { "m.isTestConducted": false }
          ]
        }
      );
      return NextResponse.json({ success: true });
    }

    // ------------------------------------------------------------------------
    // BRANCH 6: VOLUNTARY CONTRACT DROPOUT DESK REQUEST HANDSHAKE (DAY 24-28 CALENDAR WINDOW)
    // ------------------------------------------------------------------------
    if (action === "TRIGGER_DROPOUT_REQUEST") {
      await User.updateOne(
        { email: session.user.email, "tutorProfile.activeTuitions._id": tuitionId },
        { $set: { "tutorProfile.activeTuitions.$.futureStatus": "DROP" } }
      );
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: "Action target unmapped" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// ============================================================================
// 📡 DELETE: DROP PENDING MATCH APPLICATIONS REMOVAL QUEUES
// ============================================================================
export async function DELETE(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) return NextResponse.json({ success: false }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const tuitionId = searchParams.get("tuitionId");
    const studentId = searchParams.get("studentId");
    const action = searchParams.get("action");

    if (action === "DROP_PENDING_LEAD" && tuitionId) {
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
    }

    return NextResponse.json({ success: false, error: "Invalid clear parameters" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
