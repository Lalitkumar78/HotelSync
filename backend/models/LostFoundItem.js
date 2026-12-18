const mongoose = require("mongoose");

const lostFoundItemSchema = new mongoose.Schema(
  {
    reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    type: { type: String, enum: ["lost", "found"], required: true },
    itemName: { type: String, required: true },
    description: String,
    location: String,
    imageUrl: String,
    status: { type: String, enum: ["open", "claimed", "resolved"], default: "open" },
    claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LostFoundItem", lostFoundItemSchema);
