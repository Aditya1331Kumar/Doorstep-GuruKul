import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // Security check: Only allow signed-in Admins
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const adminUser = await User.findOne({ email: session.user.email });
    if (!adminUser || adminUser.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { studentEmail, assignedTeacherName, feesAmount, startDate } = await req.json();

    // Inject assignment fields into student's tuitionDetails record block
    await User.findOneAndUpdate(
      { email: studentEmail },
      {
        $set: {
          "studentProfile.tuitionDetails": {
            assignedTeacherName,
            startDate,
            billingCycle: `Monthly (${new Date().getDate()}th to ${new Date().getDate()}th)`,
            feesAmount: Number(feesAmount),
            isDemoConducted: false
          }
        }
      }
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
