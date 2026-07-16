"use client";

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { initiateTutorTuitionUnlockPayment } from "@/app/actions/tutoractions"; 
import { 
  CreditCard, ShieldCheck, ArrowLeft, PhoneCall, X, IndianRupee, 
  Info, Loader2, Zap, Sparkles, ShieldAlert, Award, Landmark, GraduationCap
} from 'lucide-react';

function TutorVisibilityCheckoutContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Extract tracking parameters context strings from routing parameters
  const targetEmail = searchParams.get("email");
  const studentId = searchParams.get("studentId");
  const parentName = searchParams.get("parentName");
  const areaZone = searchParams.get("area");
  const monthlyFees = searchParams.get("fees");

  const [isProcessing, setIsProcessing] = useState(false);
  const [showContactModal, setShowContactDesk] = useState(false);
  const [customAlert, setCustomAlert] = useState({ show: false, message: "" });

  useEffect(() => {
    if (status === "authenticated" && (!targetEmail || !studentId)) {
      setCustomAlert({ 
        show: true, 
        message: "⚠️ Configuration Alert: No parent contract identifier strings or tutor emails detected in request fields." 
      });
    }
  }, [targetEmail, studentId, status]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center font-black animate-pulse text-xs uppercase tracking-widest">
        Loading Secure Checkout Matrices...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6 antialiased relative overflow-hidden font-sans">
      
      {/* Background Ambience Layers */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none select-none" />

      {/* TOP FLOATING INTERACTION PANEL BAR */}
      <div className="w-full max-w-md flex items-center justify-between mb-4 z-10 select-none">
        <button
          type="button"
          onClick={() => router.push("/dashboard/student/explore")}
          className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Exit Ledger</span>
        </button>

        <button
          type="button"
          onClick={() => setShowContactDesk(true)}
          className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
          <span>Need Help?</span>
        </button>
      </div>

      {/* CENTRAL CARD BLUEPRINT AREA */}
      <main className="w-full max-w-md bg-slate-900 border-2 border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 z-10 text-left animate-in zoom-in-95 duration-200">
        
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-widest select-none">
            <CreditCard className="w-3.5 h-3.5" /> Secured Balance Pass Pipeline
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight leading-tight">
            Unlock Contract Assignment Live ⚡
          </h1>
          <p className="text-[10px] font-mono text-slate-500 uppercase select-none truncate block max-w-full">
            Target Tutor: <span className="text-slate-300 font-bold">{targetEmail || "Pending Authentication"}</span>
          </p>
        </div>

        {/* SECTION A: DETAILED SUBDOCUMENT RE-REVIEWS SUMMARY CARD */}
        <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl space-y-2">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 select-none">
            <GraduationCap className="w-3.5 h-3.5 text-amber-400" /> Targeted Tuition Summary
          </h2>
          <div className="text-xs space-y-1 font-sans text-slate-400">
            <p>Parent Name: <span className="text-white font-bold">{parentName || "Premium Parent Enclave"}</span></p>
            <p>Target Local Area Hub: <span className="text-white font-bold">{areaZone || "City 1"}</span></p>
            <p>Contract Assignment Revenue: <span className="text-amber-400 font-black">₹{Number(monthlyFees || 0).toLocaleString('en-IN')}/mo</span></p>
          </div>
        </div>

        {/* SECTION B: TRANSACTUAL OUTCOME ASSURANCES */}
        <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl space-y-2">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 select-none">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Post-Payment Process Assurances
          </h2>
          <ul className="space-y-1.5 text-[11px] font-semibold text-slate-400 select-none list-none pl-0">
            <li className="flex items-start gap-1.5 leading-snug"><span className="text-emerald-400 shrink-0">✔</span> <span>Pushes student parameters context cleanly into your **Pending Approvals Queue** list array automatically.</span></li>
            <li className="flex items-start gap-1.5 leading-snug"><span className="text-emerald-400 shrink-0">✔</span> <span>Flips marketplace visibility display switches to **false** instantly so no other tutors can intercept this assignment.</span></li>
          </ul>
        </div>

        {/* DYNAMIC ₹5 HIGH CONTRAST PRICING VALUE COST CONTAINER BOX */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex items-center justify-between shadow-inner select-none">
          <div className="space-y-0.5">
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Premium Rate Fee</span>
            <p className="text-xs font-bold text-slate-300">Tutor Lead Processing Pass</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black text-white flex items-center tracking-tight leading-none">
              <IndianRupee className="w-4 h-4 text-emerald-400 shrink-0 stroke-[2.5]" />5
            </span>
            <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-slate-500 mt-0.5 block">One-Time Unlock Fee</span>
          </div>
        </div>

        {/* SECURE SUBMIT DISPATCH TRANSACTION FRAME LAUNCHER BUTTON */}
        <div className="pt-1">
          <button
            type="button"
            disabled={isProcessing || !targetEmail || !studentId}
            onClick={async (e) => {
              e.preventDefault();
              if (!targetEmail || !studentId) return;

              try {
                setIsProcessing(true);
                const response = await initiateTutorTuitionUnlockPayment(targetEmail, studentId);
                
                if (response && response.success && response.paymentUrl) {
                  window.location.href = response.paymentUrl; 
                } else {
                  throw new Error(response?.error || "Razorpay API Server boundary timed out execution drops.");
                }
              } catch (err) {
                setCustomAlert({ show: true, message: `⚠️ Transaction Failure: ${err.message}` });
                setIsProcessing(false);
              }
            }}
            className="w-full h-13 bg-gradient-to-r from-amber-500 to-orange-400 disabled:opacity-40 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl shadow-xl transition-all hover:from-amber-400 hover:to-orange-300 active:scale-[0.99] cursor-pointer flex items-center justify-center gap-1.5"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                <span>Launching Razorpay Secure Frame...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 fill-slate-950 text-slate-950" />
                <span>Initialize Razorpay Payment Ledger</span>
              </>
            )}
          </button>
        </div>

      </main>

      {/* HELP MODAL WINDOW OVERLAY */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm text-left select-none animate-in fade-in duration-100">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-2xl relative space-y-4">
            <button type="button" onClick={() => setShowContactDesk(false)} className="absolute top-4 right-4 text-slate-500 hover:text-white transition"><X className="w-5 h-5 border border-slate-700 bg-slate-800 rounded-lg p-0.5" /></button>
            <div className="space-y-1 text-center"><h3 className="text-base font-black text-white uppercase tracking-wider">Need Assistance? ⚡</h3><p className="text-xs text-slate-500 leading-normal max-w-[240px] mx-auto">Connect directly with our support help centers.</p></div>
            <div className="grid grid-cols-1 font-sans"><a href="tel:+918809499019" className="w-full h-11 border border-slate-700 bg-slate-800 text-white font-black text-xs uppercase rounded-xl flex items-center justify-center gap-2 no-underline"><PhoneCall className="w-3.5 h-3.5 text-amber-500" /> <span>Call Admin Helpline</span></a></div>
          </div>
        </div>
      )}

      {/* LEGAL FOOTER OVERVIEWS CHANNELS */}
      {/* LEGAL FOOTER OVERVIEWS CHANNELS */}
      <footer className="w-full max-w-md border-t border-slate-900 pt-5 pb-4 mt-8 flex items-center justify-between text-slate-600 font-mono text-[9px] font-bold uppercase tracking-wider select-none">
        <p>&copy; {new Date().getFullYear()} Doorstep Gurukul. All rights reserved.</p>
        <p className="text-slate-700">Razorpay 256-Bit SSL Secured</p>
      </footer>

    </div>
  );
}

export default function TutorTuitionAssignmentCheckoutBillingConsolePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center text-xs font-mono uppercase tracking-widest animate-pulse"><p>Assembling Secure Billing Gateways...</p></div>}>
      <TutorVisibilityCheckoutContent />
    </Suspense>
  );
}
