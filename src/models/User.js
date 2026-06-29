import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  image: { type: String }, 
  role: { 
    type: String, 
    enum: ['STUDENT', 'ADMIN', 'TUTOR', 'NEW_USER'], 
    default: 'NEW_USER' 
  },

  // Expanded Tutor Layout with Active Jobs Array
  tutorProfile: {
    fullName: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    mobileNumber: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
    gender: { type: String, default: "MALE" },
    experienceYears: { type: Number, default: 0 },
    schoolTeachingName: { type: String, default: "" },
    classRangeFrom: { type: String, default: "" },
    classRangeTo: { type: String, default: "" },
    highestQualification: { type: String, default: "" },
    subjects: { type: [String], default: [] },
    preferredAreas: { type: [String], default: [] },
    hourlyRate: { type: Number, default: 0 },
    
    // 🔥 HOLD UP TO 3 ACTIVE TUITIONS FOR EACH TUTOR
    activeTuitions: [
      {
        studentName: { type: String, default: "" },
        studentPhone: { type: String, default: "" },
        startDate: { type: String, default: "" },
        feesAmount: { type: Number, default: 0 }
      }
    ]
  },
  
  studentProfile: {
    parentName: { type: String, default: "" },
    callingNumber: { type: String, default: "" },
    whatsappNumber: { type: String, default: "" },
    grade: { type: String, default: "" },
    boardName: { type: String, default: "" }, 
    schoolName: { type: String, default: "" },
    subjectsRequired: { type: [String], default: [] },
    preferredGender: { type: String, default: "ANY" },
    budgetPerHour: { type: Number, default: 0 },
    address: { type: String, default: "" },
    landmark: { type: String, default: "" },
    tuitionDetails: {
      assignedTeacherName: { type: String, default: "No Teacher Assigned Yet" },
      startDate: { type: String, default: "N/A" },
      billingCycle: { type: String, default: "N/A" },
      feesAmount: { type: Number, default: 0 },
      isDemoConducted: { type: Boolean, default: false }
    }
  }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
