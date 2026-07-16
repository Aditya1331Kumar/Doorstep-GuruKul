import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

/**
 * ============================================================================
 * 📡 DEDICATED API ENDPOINT: REAL-TIME STUDENT VERIFICATION DISPATCHER
 * ============================================================================
 * Purpose: Provides a fast, separate pipeline specifically for Section 8.
 * It directly updates the verification flags and ensures an instant response.
 */
export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // 🔒 Admin Security Guard Gate
    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "🔒 Access Refused: Admin Token Missing." }, { status: 403 });
    }

    const { studentId } = await req.json();
    if (!studentId) {
      return NextResponse.json({ success: false, error: "Missing required studentId parameter." }, { status: 400 });
    }

    // 🔥 DEDICATED UPDATE ACTION
    // Finds the parent user document and safely updates their verification fields atomically
    const updatedUser = await User.findByIdAndUpdate(
      studentId,
      { 
        $set: { 
          "studentProfile.isVerified": true 
        } 
      },
      { new: true } // Returns the freshly mutated document structure to confirm success
    );

    if (!updatedUser) {
      return NextResponse.json({ success: false, error: "Target parent record document not found." }, { status: 404 });
    }

    // Sends a direct, lightweight success signal back to the frontend dashboard instantly
    return NextResponse.json({ success: true, message: "Parent successfully verified." });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
