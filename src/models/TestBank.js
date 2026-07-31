import mongoose from 'mongoose';

/**
 * ============================================================================
 * 📝 DOORSTEP GURUKUL AUTOMATED PRE-STORED TEST BANK SCHEMA DIRECTORY
 * ============================================================================
 * Maps Class Grades, Subjects, and Chapters directly to their secure 
 * Cloudinary Question Paper PDF file URL pointers.
 */
const TestBankSchema = new mongoose.Schema({
  boardName: { 
    type: String, 
    required: true, 
    enum: ["CBSE", "ICSE", "UP Board", "Other"] 
  },
  grade: { 
    type: Number, 
    required: true 
  }, // e.g., 10 for Class 10, 9 for Class 9
  subjectName: { 
    type: String, 
    required: true,
    enum: ["Mathematics", "Science", "English", "Hindi", "History", "Geography", "Civics", "Economics"]
  }, 
  chapterNumber: { 
    type: Number, 
    required: true 
  }, // e.g., 1, 2, 3...
  chapterTitle: { 
    type: String, 
    required: true,
    default: "Chapter Examination Sheet" 
  }, // e.g., "Real Numbers", "Force & Laws of Motion"
  
  // Stores the direct, permanent, secure link generated from your Cloudinary folder library
  cloudinaryPdfUrl: { 
    type: String, 
    required: true,
    default: "" 
  }
}, { timestamps: true });

// Setup a compound indexing key to ensure lightning-fast findOne server lookups across cluster queries
TestBankSchema.index({ boardName: 1, grade: 1, subjectName: 1, chapterNumber: 1 }, { unique: true });

export default mongoose.models.TestBank || mongoose.model('TestBank', TestBankSchema);
