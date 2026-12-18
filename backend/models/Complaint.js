const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: [
        "electrical",
        "plumbing",
        "furniture",
        "cleanliness",
        "internet",
        "roommate_issue",
        "other",
      ],
      default: "other",
    },
    aiCategorized: { type: Boolean, default: false },
    priority: { type: String, enum: ["low", "medium", "high", "urgent"], default: "medium" },
    status: { type: String, enum: ["open", "in_progress", "resolved", "closed"], default: "open" },
    assignedTo: String,
    attachments: [String],
    resolvedAt: Date,
    feedback: {
      rating: Number,
      comment: String,
    },
  },
  { timestamps: true }
);

complaintSchema.index({ status: 1, category: 1 });
complaintSchema.index({ studentId: 1 });

module.exports = mongoose.model("Complaint", complaintSchema);
