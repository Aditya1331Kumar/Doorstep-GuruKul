import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import dbConnect from "../../../../lib/db";
import User from "../../../../models/User";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // Guard Gate: Secure this route from non-admins
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const currentUser = await User.findOne({ email: session.user.email });
    if (!currentUser || currentUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Fetch master user logs registry data package
    const allUsers = await User.find({}).lean();

    // Map Mongo Objects to strings so they pass clean over the network wire
    const serializedUsers = allUsers.map(u => ({
      ...u,
      _id: u._id.toString(),
      createdAt: u.createdAt?.toString(),
      updatedAt: u.updatedAt?.toString()
    }));

    return NextResponse.json({ users: serializedUsers });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
