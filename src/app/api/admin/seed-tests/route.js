import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import TestBank from "@/models/TestBank";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ============================================================================
// 📡 GET: FETCH ALL REGISTERED PAPERS FOR ADMIN INVENTORY DECK
// ============================================================================
export async function GET(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    // 🔒 Security wall checkpoint gate
    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "🔒 Access Refused: Session credentials missing." }, { status: 403 });
    }

    // Query entries from your master collection repository table
    const storedPapersList = await TestBank.find({}).sort({ createdAt: -1 }).lean();

    // ✅ FIXED: Returns a fully validated, structural JSON dictionary back to client hooks
    return NextResponse.json({ 
      success: true, 
      data: storedPapersList || [] 
    });

  } catch (err) {
    console.error("💥 Admin Test Bank GET Router Fault:", err);
    return NextResponse.json({ success: false, data: [], error: err.message }, { status: 500 });
  }
}

// ============================================================================
// 📡 POST: HQ MASTER INVENTORY UPLOADER DESK (PUBLIC ID AUTO-ASSEMBLY)
// ============================================================================
// ============================================================================
// 📡 POST: HQ MASTER INVENTORY UPLOADER DESK (DIRECT LINK EDITION)
// ============================================================================
export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "🔒 Access Refused: Admin Token Parameters Missing." }, { status: 403 });
    }

    const body = await req.json();
    const { boardName, grade, subjectName, chapterNumber, chapterTitle, cloudinaryPdfUrl } = body;

    if (!boardName || !grade || !subjectName || !chapterNumber || !cloudinaryPdfUrl) {
      return NextResponse.json({ success: false, error: "⚠️ Incomplete Parameters: Input properties required." }, { status: 400 });
    }

    // ✅ FIXED: Takes your pasted link directly, removes trailing slashes, and trims spaces
    const directPastelink = String(cloudinaryPdfUrl).trim().replace(/\/+$/, "");

    const paperRecord = await TestBank.findOneAndUpdate(
      { 
        boardName: String(boardName).trim(), 
        grade: Number(grade), 
        subjectName: String(subjectName).trim(), 
        chapterNumber: Number(chapterNumber) 
      },
      { 
        $set: { 
          chapterTitle: chapterTitle?.trim() || `Chapter ${chapterNumber} Examination Sheet`, 
          cloudinaryPdfUrl: directPastelink // Saves your exact pasted link string directly
        } 
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, data: paperRecord });

  } catch (err) {
    console.error("💥 Admin Test Bank POST Router Fault:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}


// ============================================================================
// 📡 DELETE: DISCARD FAULTY PAPERS INSTANTLY OUT FROM THE REPOSITORY
// ============================================================================
export async function DELETE(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session || session.user?.role !== "ADMIN") {
      return NextResponse.json({ success: false, error: "🔒 Access Refused: Admin Token Parameters Missing." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const paperId = searchParams.get("paperId");

    if (!paperId) {
      return NextResponse.json({ success: false, error: "Missing paper ID token parameter reference." }, { status: 400 });
    }

    await TestBank.findByIdAndDelete(paperId);
    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("💥 Admin Test Bank DELETE Router Fault:", err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
