const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    blockId: { type: mongoose.Schema.Types.ObjectId, ref: "Block", required: true },
    floorNumber: Number,
    roomNumber: { type: String, required: true },
    roomType: { type: String, enum: ["single", "double", "triple", "dorm"], required: true },
    capacity: { type: Number, required: true },
    currentOccupancy: { type: Number, default: 0 },
    occupants: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    amenities: [String],
    status: {
      type: String,
      enum: ["available", "full", "maintenance", "reserved"],
      default: "available",
    },
    qrVerificationCode: String,
    rent: Number,
  },
  { timestamps: true }
);

roomSchema.index({ hostelId: 1, blockId: 1, status: 1 });

module.exports = mongoose.model("Room", roomSchema);
