import mongoose from 'mongoose';

/**
 * ============================================================================
 * 🦾 DOORSTEP GURUKUL MASTER USER SYSTEM DATABASE SCHEMA
 * ============================================================================
 * Core Identity, Role Gates, and Consolidated Subdocument Pipelines Mapping.
 */
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  image: { type: String }, 
  role: { 
    type: String, 
    enum: ['STUDENT', 'ADMIN', 'TUTOR', 'NEW_USER'], 
    default: 'NEW_USER' 
  },

  // ============================================================================
  // 👨‍🏫 1. TUTOR SERVICE PROFILE PARAMETERS MATRIX
  // ============================================================================
  tutorProfile: {
    fullName: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    mobileNumber: { type: String, default: "" }, 
    whatsappNumber: { type: String, default: "" }, 
    gender: { type: String, default: "MALE" },
    experienceYears: { type: Number, default: 0 },
    schoolTeachingName: { type: String, default: "" },
    classRangeFrom: { type: Number, default: 0 },
    classRangeTo: { type: Number, default: 0 },
    highestQualification: { type: String, default: "" },
    subjects: { type: [String], default: [] },
    preferredAreas: { type: [String], default: [] },
    area: { type: String, default: "" }, 
    description: { type: String, default: "" },
    cvImageLinks: { type: [String], default: [] },
    aadhaarNumber: { type: String, default: "" }, 
    
    // 📑 NESTED ARRAY 1: INFINITE-SCALE ACTIVE DEPLOYMENTS
    activeTuitions: [
      {
        studentId: { type: String, default: "" },
        parentName: { type: String, default: "" },
        studentPhone: { type: String, default: "" }, 
        whatsappNumber: { type: String, default: "" }, 
        grade: { type: Number, default: 1 }, 
        boardName: { type: String, default: "" },
        address: { type: String, default: "" },
        area: { type: String, default: "" },
        startDate: { type: String, default: "" }, 
        feesAmount: { type: Number, default: 0 }, 

        // 📊 Live Pipeline Attendance Progress Tracker Ticks
        demoDayCount: { type: Number, default: 0 }, 
        continuationStatus: { type: String, enum: ['PENDING', 'CONTINUE', 'DROP'], default: 'PENDING' },
        demoStartDate: { type: String, default: "N/A" },

                // ============================================================================
        // 💵 platform CUT AUDITORS: FIRST MONTH INITIAL SHARE BALANCE TRACKING FLAGS
        // ============================================================================
        // 🔴 False (Default) = Uncollected, shows row card inside Section 11 Tracking Desk.
        // 🟢 True = Settled, removes row from First Month section and updates ledger records.
        isFirstMonthCommissionPaid: { type: Boolean, default: false },


        // ✅ FUTURE STATUS TRIGGER: Handles dropout handshakes from either side (Default: PENDING)
        futureStatus: { type: String, enum: ['PENDING', 'DROP'], default: 'PENDING' },

        // ✅ CONTRACT SUBJECTS MUTATOR: Holds selection array of taught subjects (Min 1, Max 3)
        contractSubjects: { type: [String], default: [] },

        // 💵 THE MONTH-BY-MONTH PLATFORM CUT HISTORICAL LEDGER
        billingMilestones: [
          {
            billingRange: { type: String, default: "" }, // e.g., "15 Jan to 15 Feb"
            commissionAmount: { type: Number, default: 0 }, // Your 10% platform cut
            isCommissionPaid: { type: Boolean, default: false }, // 🟢 True / 🔴 False
            markedPaidAt: { type: Date, default: null }
          }
        ],

        // ============================================================================
        // 📊 🔥 NEW: ON-DEMAND EXAM TRACKING ARRAY MATRIX (IRRESPECTIVE OF DATES)
        // ============================================================================
        onDemandTests: [
          {
            subjectName: { type: String, required: true },
            chapterName: { type: String, required: true },
            scheduledDate: { type: String, required: true }, // Format: YYYY-MM-DD from date input picker
            
            // 📊 FACE-TO-FACE UPLOADER DATA KEYS
            totalMarks: { type: Number, default: 50 },
            obtainedMarks: { type: Number, default: 0 },
            teacherRemarks: { type: String, default: "" },
            
            // ⚡ TEST LIFECYCLE CONTROLLERS
            isEvaluated: { type: Boolean, default: false }, // False = shows uploader, True = submitted/disappears
            uploadedAt: { type: Date, default: null }
          }
        ]
      }
    ],

    // 📑 NESTED ARRAY 2: PREMIUM BOOKING LEADS SECTOR QUEUES
    pendingTuitions: [
      {
        studentId: { type: String, default: "" },
        parentName: { type: String, default: "" },
        studentPhone: { type: String, default: "" }, 
        whatsappNumber: { type: String, default: "" }, 
        grade: { type: Number, default: 1 },
        boardName: { type: String, default: "" },
        address: { type: String, default: "" },
        area: { type: String, default: "" },
        feesAmount: { type: Number, default: 0 },
        createdAt: { type: Date, default: Date.now }
      }
    ]
  },

  // ============================================================================
  // 🎒 2. STUDENT/PARENT ACADEMIC PARAMETERS MATRIX
  // ============================================================================
  studentProfile: {
    parentName: { type: String, default: "" },
    callingNumber: { type: String, default: "" }, 
    whatsappNumber: { type: String, default: "" }, 
    grade: { type: Number, default: 1 }, 
    boardName: { type: String, default: "" }, 
    schoolName: { type: String, default: "" },
    subjectsRequired: { type: [String], default: [] },
    preferredGender: { type: String, default: "ANY" },
    budgetPerHour: { type: Number, default: 0 }, 
    address: { type: String, default: "" },
    landmark: { type: String, default: "" },
    area: { type: String, default: "" }, 
    extraRequirement: { type: String, default: "" },
    isOffline: { type: Boolean, default: true },
    isFeedDisplayActive: { type: Boolean, default: true }, 
    isVerified: { type: Boolean, default: false }, 
    
    // 📡 Live Dynamic Assignment Parameters Node Tracker
    tuitionDetails: {
      assignedTeacherName: { type: String, default: "No Teacher Assigned Yet" },
      assignedTutorCallingNumber: { type: String, default: "" }, 
      assignedTutorWhatsappNumber: { type: String, default: "" }, 
      startDate: { type: String, default: "N/A" }, 
      billingCycle: { type: String, default: "N/A" },
      feesAmount: { type: Number, default: 0 }, 
      demoStartDate: { type: String, default: "N/A" }, 
      settledFeesAmount: { type: Number, default: 0 } 
    }
  }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
