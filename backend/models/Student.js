const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    phone: String,
    gender: { type: String, enum: ["male", "female", "other"] },
    course: String,
    year: Number,
    rollNumber: { type: String, required: true, unique: true },
    profilePhoto: String,
    emergencyContact: {
      name: String,
      relation: String,
      phone: String,
    },
    preferences: {
      roommatePreference: {
        sleepSchedule: { type: String, enum: ["early_riser", "night_owl", "flexible"] },
        studyTime: { type: String, enum: ["morning", "evening", "night", "flexible"] },
        cleanliness: { type: String, enum: ["very_tidy", "moderate", "relaxed"] },
        language: [String],
        smoking: Boolean,
        musicWhileStudy: Boolean,
        guestFrequency: { type: String, enum: ["rare", "occasional", "frequent"] },
      },
      roomTypePreference: { type: String, enum: ["single", "double", "triple", "dorm"] },
      floorPreference: Number,
      blockPreference: String,
    },
    digitalHostelId: {
      qrCode: String,
      issuedAt: Date,
      validTill: Date,
    },
    role: { type: String, default: "student" },
    status: {
      type: String,
      enum: ["pending_verification", "active", "suspended"],
      default: "pending_verification",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
