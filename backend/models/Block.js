const mongoose = require("mongoose");

const blockSchema = new mongoose.Schema(
  {
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    blockName: { type: String, required: true },
    totalFloors: { type: Number, default: 1 },
    floors: [
      {
        floorNumber: Number,
        totalRooms: Number,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Block", blockSchema);
