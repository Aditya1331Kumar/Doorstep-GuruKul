"use server";

import Razorpay from "razorpay";
import dbConnect from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

/**
 * Generates an active Razorpay payment link for unlocking a targeted parent allocation contract.
 * @param {string} targetEmail - The email address of the selecting tutor.
 * @param {string} studentId - The unique Object ID tracking string of the student document.
 */
export const initiateTutorTuitionUnlockPayment = async (targetEmail, studentId) => {
  try {
    await dbConnect();

    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return { success: false, error: "🔒 Auth Security Failure: Session expired. Please log in again." };
    }

    if (!studentId) {
      return { success: false, error: "Configuration Alert: Target student requirement identifier token is missing." };
    }

    const tutorEmailPassed = targetEmail || session.user.email;

    // Direct environment variables configurations mapping
    const keyId = process.env.RAZORPAY_KEY_ID || "rzp_test_TCp6vYoFXsLJPx";
    const keySecret = process.env.RAZORPAY_KEY_SECRET || "1Volt8ANIAuQvr9y9Ukqtar9";

    const razorpayInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret
    });

    const uniqueSaltedReferenceId = `tut-${studentId.slice(-12)}-${Date.now()}`;

    const paymentLinkOptions = {
      amount: 500, // ✅ FIXED PACKAGE PARAMETER: Exactly ₹5 inside Paise subunits (5 * 100 paise)
      currency: "INR",
      accept_partial: false,
      reference_id: uniqueSaltedReferenceId,
      description: `Premium Home Tuition Assignment Unlock Pipeline Fee`,
      customer: {
        name: session.user.name || "Tutor Partner",
        email: tutorEmailPassed
      },
      notify: { sms: false, email: true },
      reminder_enable: false,
      
      // Points straight back to your unified role branching interceptor engine
      callback_url: `${process.env.NEXT_PUBLIC_URL || 'https://doorstep-gurukul.vercel.app'}/api/razorpay?role=TUTOR_EXPLORE&email=${encodeURIComponent(tutorEmailPassed)}&roomId=${studentId}`,
      callback_method: "get"
    };

    const linkPayload = await razorpayInstance.paymentLink.create(paymentLinkOptions);

    if (!linkPayload || !linkPayload.short_url) {
      return { success: false, error: "Failed to read a valid redirection URL from Razorpay servers." };
    }

    return { success: true, paymentUrl: linkPayload.short_url };

  } catch (error) {
    console.error("❌ Tutor Link API SDK Failure Stack Log:", error);
    return { success: false, error: error.message };
  }
};
