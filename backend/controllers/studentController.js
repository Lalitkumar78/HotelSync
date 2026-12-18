const asyncHandler = require("express-async-handler");
const Student = require("../models/Student");

// @desc    Get logged-in student's own profile
// @route   GET /api/v1/students/me
const getMe = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.user.id).select("-passwordHash");
  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }
  res.json({ success: true, student });
});

// @desc    Update own profile fields / preferences
// @route   PUT /api/v1/students/me
const updateMe = asyncHandler(async (req, res) => {
  const allowedFields = ["fullName", "phone", "profilePhoto", "emergencyContact", "preferences"];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const student = await Student.findByIdAndUpdate(req.user.id, updates, {
    new: true,
    runValidators: true,
  }).select("-passwordHash");

  res.json({ success: true, student });
});

// @desc    Set / update roommate preference block used by AI matching
// @route   POST /api/v1/students/me/roommate-preference
const setRoommatePreference = asyncHandler(async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.user.id,
    { "preferences.roommatePreference": req.body },
    { new: true, runValidators: true }
  ).select("-passwordHash");

  res.json({ success: true, preferences: student.preferences });
});

module.exports = { getMe, updateMe, setRoommatePreference };
