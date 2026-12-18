const mongoose = require("mongoose");

const hostelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["boys", "girls", "co-ed"], required: true },
    address: String,
    wardenId: { type: mongoose.Schema.Types.ObjectId, ref: "Warden" },
    totalBlocks: { type: Number, default: 0 },
    amenities: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hostel", hostelSchema);
