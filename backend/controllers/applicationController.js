const asyncHandler = require("express-async-handler");
const Application = require("../models/Application");

// @desc    Submit a hostel application
// @route   POST /api/v1/applications
const submitApplication = asyncHandler(async (req, res) => {
  const application = await Application.create({
    ...req.body,
    studentId: req.user.id,
  });
  res.status(201).json({ success: true, application });
});

// @desc    Track own application(s)
// @route   GET /api/v1/applications/me
const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ studentId: req.user.id }).populate(
    "hostelId",
    "name type"
  );
  res.json({ success: true, applications });
});

// @desc    List pending / all applications (warden)
// @route   GET /api/v1/admin/applications
const listApplications = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  const applications = await Application.find(filter)
    .populate("studentId", "fullName email rollNumber")
    .populate("hostelId", "name");
  res.json({ success: true, count: applications.length, applications });
});

// @desc    Approve or reject an application
// @route   PUT /api/v1/admin/applications/:id/approve
const reviewApplication = asyncHandler(async (req, res) => {
  const { status, reviewNotes } = req.body; // status: approved | rejected | waitlisted
  const application = await Application.findByIdAndUpdate(
    req.params.id,
    { status, reviewNotes, reviewedBy: req.user.id, reviewedAt: new Date() },
    { new: true }
  );

  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  const io = req.app.get("io");
  io?.to(`student:${application.studentId}`).emit("allocation:update", {
    applicationId: application._id,
    status: application.status,
  });

  res.json({ success: true, application });
});

module.exports = { submitApplication, getMyApplications, listApplications, reviewApplication };
