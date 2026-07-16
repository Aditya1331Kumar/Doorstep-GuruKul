import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export async function GET(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    
    // Core parameters context passed via custom callbacks strings
    const role = searchParams.get("role");
    const email = searchParams.get("email");
    const roomId = searchParams.get("roomId"); // Holds the target student ID reference token
    const paymentId = searchParams.get("razorpay_payment_id");
    const paymentStatus = searchParams.get("razorpay_payment_link_status");

    // Safety fallback: Guard against failed or incomplete checkout states
    if (paymentStatus && paymentStatus !== "paid") {
      return NextResponse.redirect(new URL("/dashboard/tutor?payment_status=cancelled", req.url));
    }

    // ========================================================
    // 👨‍🏫 BRANCH E: TUTOR EXPLORE EXCLUSIVE DISCOVERY UNLOCK ROUTE
    // ✅ NEW PIPELINE: Process ₹5 checkout to pull student off feed and push to tutor's pending queue
    // ========================================================
    if (role === "TUTOR_EXPLORE") {
      console.log(`📡 Processing ₹5 Unlock Webhook for Tutor: ${email} targeting Student: ${roomId}`);
      
      if (!email || !roomId) {
        return NextResponse.redirect(new URL("/dashboard/student/explore?error=missing_parameters", req.url));
      }

      // 1. Pull the target student document cleanly from your cloud cluster
      const studentDoc = await User.findById(roomId);
      if (!studentDoc || studentDoc.role !== "STUDENT") {
        console.error("❌ Target student profile not found in cloud collections.");
        return NextResponse.redirect(new URL("/dashboard/student/explore?error=student_not_found", req.url));
      }

      const sProfile = studentDoc.studentProfile || {};

      // 2. Atomic Master Update: Push details to Tutor's pendingTuitions array pool
      const tutorMutationResult = await User.findOneAndUpdate(
        { email: decodeURIComponent(email) },
        {
          $push: {
            "tutorProfile.pendingTuitions": {
              studentId: roomId,
              parentName: sProfile.parentName || "Anonymous Parent",
              studentPhone: Number(sProfile.callingNumber || 0),
              whatsappNumber: Number(sProfile.whatsappNumber || 0),
              grade: Number(sProfile.grade || 10),
              boardName: sProfile.boardName || "CBSE",
              address: sProfile.address || "",
              area: sProfile.area || "City 1",
              feesAmount: Number(sProfile.budgetPerHour || 0)
            }
          }
        },
        { new: true }
      );

      if (!tutorMutationResult) {
        console.error("❌ Mutation Error: Failed to find or update tutor account record.");
        return NextResponse.redirect(new URL("/dashboard/student/explore?error=tutor_mutation_failed", req.url));
      }

      // 3. Turn off the student's marketplace discovery stream flag so other tutors can't see it
      await User.findByIdAndUpdate(roomId, {
        $set: { "studentProfile.isFeedDisplayActive": false }
      });

      console.log(`✅ Success: MongoDB synchronized! Student row locked inside tutor pending arrays.`);

      // Forward browser straight back to tutor dashboard layout pane with victory flags
      return NextResponse.redirect(new URL("/dashboard/tutor?payment_status=success_unlocked_pending", req.url));
    }

    // Default catch fallback routing for other legacy layout tracks
    return NextResponse.redirect(new URL("/", req.url));

  } catch (error) {
    console.error("💥 Critical Razorpay Webhook Trapped Crash:", error);
    return NextResponse.redirect(new URL("/?error=webhook_exception", req.url));
  }
}
