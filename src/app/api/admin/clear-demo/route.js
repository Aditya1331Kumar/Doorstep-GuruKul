import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const adminUser = await User.findOne({ email: session.user.email });
    if (!adminUser || adminUser.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { studentEmail } = await req.json();

    // Flip the trial block status parameter to true in local MongoDB documents
    await User.findOneAndUpdate(
      { email: studentEmail },
      { $set: { "studentProfile.tuitionDetails.isDemoConducted": true } }
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
