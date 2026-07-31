import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export const dynamic = "force-dynamic";

// ============================================================================
// 📡 GET: AUTOMATED INTELLIGENT ANNIVERSARY AUTO-BILLING DESK
// ============================================================================
export async function GET(req) {
  try {
    await dbConnect();

    // 🗓️ 1. Extract Current Today's Calendar Parameters based on Local Clock
    const today = new Date();
    const todayDayNumber = today.getDate(); // e.g., 30 for July 30th
    const currentMonthIndex = today.getMonth();
    const currentYear = today.getFullYear();

    // 🕵️ Check if the Admin passed an explicit force test flag in the query string (e.g. ?forceRun=true)
    const { searchParams } = new URL(req.url);
    const forceRun = searchParams.get("forceRun") === "true";

    const monthsShortArray = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Fetch all active instructors straight out from Atlas cluster
    const tutorsList = await User.find({ role: "TUTOR" });
    let totalInvoicedCyclesCount = 0;

    // 🌐 2. Loop Through All Registered Tutors
    for (let tutor of tutorsList) {
      if (!tutor.tutorProfile?.activeTuitions || tutor.tutorProfile.activeTuitions.length === 0) continue;

      let isDocModified = false;

      // 🎒 3. Loop Through Each Individual Active Tuition Subdocument Row
      for (let tuition of tutor.tutorProfile.activeTuitions) {
        if (tuition.continuationStatus !== "CONTINUE") continue;

        // Extract raw string date parameter layout safely
        const rawStartDateText = tuition.startDate || tuition.demoStartDate || "";
        
        // ✅ FIXED REGEX: Extracts the very first group of digits ANYWHERE inside the text string (e.g., "15 Jan" -> 15, "29/7" -> 29)
        const dayDigitExtractorMatch = String(rawStartDateText).match(/\d+/);
        const targetContractAnniversaryDay = dayDigitExtractorMatch ? Number(dayDigitExtractorMatch[0]) : 1;

        // 🔍 4. THE INTELLIGENT GATING CHECK: Skip if today is not the anniversary (Unless force testing)
        if (!forceRun && targetContractAnniversaryDay !== todayDayNumber) {
          continue; // ⏩ SKIP! Today is NOT this specific parent's true billing anniversary day.
        }

        // Initialize subdocument array safely if missing
        if (!tuition.billingMilestones) {
          tuition.billingMilestones = [];
        }

        // Use the matching anniversary day number to generate stable billing text windows
        const calculationDay = forceRun ? targetContractAnniversaryDay : todayDayNumber;
        
        // Calculate a clean 30-day future date envelope text statement
        const nextMonthDateAnchor = new Date(currentYear, currentMonthIndex, calculationDay + 30);
        const endDayNum = nextMonthDateAnchor.getDate();
        const endMonthString = monthsShortArray[nextMonthDateAnchor.getMonth()];

        // Assembles the production textual range: "30 Jul to 29 Aug"
        const dynamicCycleRangeString = `${calculationDay} ${monthsShortArray[currentMonthIndex]} to ${endDayNum} ${endMonthString}`;

        // 🛡️ 5. DUPLICATE CHECK: Prevent duplicate bills on the same day interval tracking runs
        const doesCycleAlreadyExist = tuition.billingMilestones.some(m => m.billingRange === dynamicCycleRangeString);
        if (doesCycleAlreadyExist) continue;

        // 💵 6. ✅ ATOMIC OPERATION: Push new unpaid platform cut slice directly into array lines
        tuition.billingMilestones.push({
          billingRange: dynamicCycleRangeString,
          commissionAmount: Math.round(Number(tuition.feesAmount || 1000) * 0.10), // Precise 10% platform share cut
          isCommissionPaid: false,
          markedPaidAt: null
        });

        isDocModified = true;
        totalInvoicedCyclesCount++;
      }

      // 💾 7. Commit changes straight back onto MongoDB Atlas database collections
      if (isDocModified) {
        tutor.markModified('tutorProfile.activeTuitions'); // Enforces tracking on deep nested arrays
        await tutor.save();
      }
    }

    return NextResponse.json({
      success: true,
      message: forceRun 
        ? `⚡ FORCE MASTER MODE RUN: Injected ${totalInvoicedCyclesCount} billing entries instantly by overruling calendar gates!` 
        : `⚡ Daily Anniversary Sweep Done! Successfully processed ${totalInvoicedCyclesCount} scheduled invoice cuts onto matching accounts.`,
      todayDayNumber,
      totalInvoicedCyclesCount,
      timestamp: today.toISOString()
    });

  } catch (error) {
    console.error("💥 Daily Intelligent Billing Router Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
