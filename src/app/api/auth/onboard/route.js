import { getServerSession } from "next-auth";
// Using explicit relative lookup paths for Turbopack stability
import dbConnect from "../../../../lib/db"; 
import User from "../../../../models/User";
import { authOptions } from "../[...nextauth]/route";
import { NextResponse } from "next/server";

export async function PUT(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // 1. Guard Rule: Block unauthenticated traffic
    if (!session) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const { role, profileData } = await req.json();
    if (!role || !['STUDENT', 'TUTOR'].includes(role)) {
      return NextResponse.json({ error: "Invalid role specified" }, { status: 400 });
    }

    // 2. Build the query fields dynamically based on selection
    const updateFields = { role: role };
    if (role === "TUTOR") {
      updateFields.tutorProfile = profileData;
    } else {
      updateFields.studentProfile = profileData;
    }

    // 3. Update the user document inside your local MongoDB database
    await User.findOneAndUpdate({ email: session.user.email }, updateFields);

    return NextResponse.json({ success: true, message: "Profile saved successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
