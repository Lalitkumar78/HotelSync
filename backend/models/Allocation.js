const mongoose = require("mongoose");

const allocationSchema = new mongoose.Schema(
  {
    applicationId: { type: mongoose.Schema.Types.ObjectId, ref: "Application", required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room", required: true },
    roommates: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    aiMatchScore: Number,
    aiMatchReasoning: String,
    allocationDate: { type: Date, default: Date.now },
    checkInStatus: {
      type: String,
      enum: ["pending", "checked_in", "checked_out"],
      default: "pending",
    },
    checkInDate: Date,
    checkOutDate: Date,
    status: { type: String, enum: ["active", "vacated", "transferred"], default: "active" },
  },
  { timestamps: true }
);

allocationSchema.index({ studentId: 1 });
allocationSchema.index({ roomId: 1 });

module.exports = mongoose.model("Allocation", allocationSchema);
