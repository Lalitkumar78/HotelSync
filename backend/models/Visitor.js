const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    visitorName: { type: String, required: true },
    visitorPhone: String,
    relation: String,
    purpose: String,
    requestedEntryDate: Date,
    requestedEntryTime: String,
    qrPassCode: String,
    status: {
      type: String,
      enum: ["requested", "approved", "rejected", "checked_in", "checked_out"],
      default: "requested",
    },
    approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Warden" },
    checkInTime: Date,
    checkOutTime: Date,
  },
  { timestamps: true }
);

visitorSchema.index({ qrPassCode: 1 });

module.exports = mongoose.model("Visitor", visitorSchema);
