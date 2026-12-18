const mongoose = require("mongoose");

const maintenanceRequestSchema = new mongoose.Schema(
  {
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room", required: true },
    raisedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    issueType: String,
    description: String,
    status: {
      type: String,
      enum: ["pending", "assigned", "in_progress", "completed"],
      default: "pending",
    },
    assignedStaff: String,
    scheduledDate: Date,
    completedDate: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("MaintenanceRequest", maintenanceRequestSchema);
