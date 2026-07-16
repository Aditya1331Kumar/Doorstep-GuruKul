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
  // 👨‍🏫 1. TUTOR SERVICE PROFILE SCHEMA PARAMETERS MATRICES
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
        
        // 🛡️ Admin Ledger Coordination Nodes
        demoStartDate: { type: String, default: "N/A" },
        isCommissionPaid: { type: Boolean, default: false }
      }
    ],

    // 📑 NESTED ARRAY 2: PREMIUM BOOKING applications SECTOR QUEUES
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
  // 🎒 2. STUDENT/PARENT ACADEMIC DEMANDS SCHEMA PARAMETERS MATRICES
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
    
    // 🛡️ Administrative Checklist Verification Hooks
    isVerified: { type: Boolean, default: false }, 
    isCommissionPaid: { type: Boolean, default: false }, 
    
    // 📡 Live Assignment Parameters Node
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

// Ensures smooth recompilation handles during Next.js Hot Module Replacement reloads
export default mongoose.models.User || mongoose.model('User', UserSchema);
