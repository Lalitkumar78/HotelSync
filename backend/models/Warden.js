const mongoose = require("mongoose");

const wardenSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    phone: String,
    hostelsManaged: [{ type: mongoose.Schema.Types.ObjectId, ref: "Hostel" }],
    role: { type: String, enum: ["warden", "admin"], default: "warden" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Warden", wardenSchema);
