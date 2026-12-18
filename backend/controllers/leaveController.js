const asyncHandler = require("express-async-handler");
const LeaveRequest = require("../models/LeaveRequest");

// @desc    Submit a leave application
// @route   POST /api/v1/leave
const submitLeave = asyncHandler(async (req, res) => {
  const leave = await LeaveRequest.create({ ...req.body, studentId: req.user.id });
  res.status(201).json({ success: true, leave });
});

// @desc    Track own leave requests
// @route   GET /api/v1/leave/me
const getMyLeaves = asyncHandler(async (req, res) => {
  const leaves = await LeaveRequest.find({ studentId: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, leaves });
});

// @desc    Approve/reject a leave request (warden)
// @route   PUT /api/v1/admin/leave/:id
const reviewLeave = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const leave = await LeaveRequest.findByIdAndUpdate(
    req.params.id,
    { status, approvedBy: req.user.id },
    { new: true }
  );
  if (!leave) {
    res.status(404);
    throw new Error("Leave request not found");
  }
  res.json({ success: true, leave });
});

module.exports = { submitLeave, getMyLeaves, reviewLeave };
