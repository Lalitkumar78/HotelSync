const asyncHandler = require("express-async-handler");
const Complaint = require("../models/Complaint");
const { categorizeComplaint } = require("./aiController");

// @desc    Raise a complaint (auto-categorized by AI)
// @route   POST /api/v1/complaints
const raiseComplaint = asyncHandler(async (req, res) => {
  const { title, description, roomId, attachments } = req.body;

  let category = "other";
  let priority = "medium";
  let aiCategorized = false;

  try {
    const aiResult = await categorizeComplaint(title, description);
    if (aiResult) {
      category = aiResult.category;
      priority = aiResult.priority;
      aiCategorized = true;
    }
  } catch {
    // AI categorization is best-effort; fall back to defaults silently
  }

  const complaint = await Complaint.create({
    studentId: req.user.id,
    roomId,
    title,
    description,
    attachments,
    category,
    priority,
    aiCategorized,
  });

  res.status(201).json({ success: true, complaint });
});

// @desc    List own complaints
// @route   GET /api/v1/complaints/me
const getMyComplaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find({ studentId: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, complaints });
});

// @desc    List all complaints (warden), filterable
// @route   GET /api/v1/admin/complaints
const listComplaints = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.priority) filter.priority = req.query.priority;

  const complaints = await Complaint.find(filter)
    .populate("studentId", "fullName rollNumber")
    .sort({ priority: -1, createdAt: -1 });

  res.json({ success: true, count: complaints.length, complaints });
});

// @desc    Update complaint status / assignment
// @route   PUT /api/v1/admin/complaints/:id
const updateComplaint = asyncHandler(async (req, res) => {
  const { status, assignedTo, priority } = req.body;
  const updates = {};
  if (status) updates.status = status;
  if (assignedTo) updates.assignedTo = assignedTo;
  if (priority) updates.priority = priority;
  if (status === "resolved") updates.resolvedAt = new Date();

  const complaint = await Complaint.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!complaint) {
    res.status(404);
    throw new Error("Complaint not found");
  }

  const io = req.app.get("io");
  io?.to(`student:${complaint.studentId}`).emit("complaint:update", { complaint });

  res.json({ success: true, complaint });
});

module.exports = { raiseComplaint, getMyComplaints, listComplaints, updateComplaint };
