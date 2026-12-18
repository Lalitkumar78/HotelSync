const mongoose = require("mongoose");

const feePaymentSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    allocationId: { type: mongoose.Schema.Types.ObjectId, ref: "Allocation" },
    amount: { type: Number, required: true },
    dueDate: Date,
    paidDate: Date,
    paymentMode: { type: String, enum: ["online", "offline"] },
    transactionId: String,
    status: { type: String, enum: ["paid", "pending", "overdue"], default: "pending" },
    receiptUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("FeePayment", feePaymentSchema);
