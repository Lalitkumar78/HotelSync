const mongoose = require("mongoose");

const roomChangeRequestSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    currentRoomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    requestedRoomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    reason: String,
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Warden" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RoomChangeRequest", roomChangeRequestSchema);
