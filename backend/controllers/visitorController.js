const asyncHandler = require("express-async-handler");
const Visitor = require("../models/Visitor");
const { generateSignedQR } = require("../utils/qrCode");

// @desc    Request a visitor pass
// @route   POST /api/v1/visitors/request
const requestVisitorPass = asyncHandler(async (req, res) => {
  const visitor = await Visitor.create({ ...req.body, studentId: req.user.id });
  res.status(201).json({ success: true, visitor });
});

// @desc    List own visitor requests
// @route   GET /api/v1/visitors/me
const getMyVisitors = asyncHandler(async (req, res) => {
  const visitors = await Visitor.find({ studentId: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, visitors });
});

// @desc    Approve/reject a visitor pass; generates signed QR on approval
// @route   PUT /api/v1/admin/visitors/:id
const reviewVisitorPass = asyncHandler(async (req, res) => {
  const { status } = req.body; // approved | rejected
  const visitor = await Visitor.findById(req.params.id);
  if (!visitor) {
    res.status(404);
    throw new Error("Visitor request not found");
  }

  visitor.status = status;
  visitor.approvedBy = req.user.id;

  if (status === "approved") {
    const { code, qrDataUrl } = await generateSignedQR(
      { visitorId: visitor._id, studentId: visitor.studentId },
      process.env.JWT_SECRET
    );
    visitor.qrPassCode = code;
    visitor._qrDataUrl = qrDataUrl; // transient, returned in response only
  }

  await visitor.save();

  const io = req.app.get("io");
  io?.to(`student:${visitor.studentId}`).emit("visitor:status", { visitor });

  res.json({ success: true, visitor, qrDataUrl: visitor._qrDataUrl });
});

module.exports = { requestVisitorPass, getMyVisitors, reviewVisitorPass };
