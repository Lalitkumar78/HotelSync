const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema(
  {
    hostelId: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    title: { type: String, required: true },
    content: { type: String, required: true },
    category: {
      type: String,
      enum: ["general", "maintenance", "event", "urgent", "fee"],
      default: "general",
    },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Warden" },
    targetAudience: {
      type: String,
      enum: ["all", "specific_block", "specific_floor"],
      default: "all",
    },
    targetBlockId: { type: mongoose.Schema.Types.ObjectId, ref: "Block" },
    attachments: [String],
    expiresAt: Date,
  },
  { timestamps: true }
);

noticeSchema.index({ hostelId: 1, createdAt: -1 });

module.exports = mongoose.model("Notice", noticeSchema);
