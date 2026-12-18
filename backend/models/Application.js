const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    academicYear: String,
    documents: [{ name: String, url: String }],
    preferredRoomType: { type: String, enum: ["single", "double", "triple", "dorm"] },
    preferredRoommates: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    status: {
      type: String,
      enum: ["submitted", "under_review", "approved", "rejected", "waitlisted"],
      default: "submitted",
    },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Warden" },
    reviewNotes: String,
    reviewedAt: Date,
  },
  { timestamps: true }
);

applicationSchema.index({ studentId: 1, status: 1 });

module.exports = mongoose.model("Application", applicationSchema);
