const asyncHandler = require("express-async-handler");
const Allocation = require("../models/Allocation");
const Room = require("../models/Room");
const Application = require("../models/Application");

// @desc    Manually allocate a room to a student
// @route   POST /api/v1/admin/allocations
const createAllocation = asyncHandler(async (req, res) => {
  const { applicationId, studentId, roomId, roommates } = req.body;

  const room = await Room.findById(roomId);
  if (!room) {
    res.status(404);
    throw new Error("Room not found");
  }
  if (room.currentOccupancy >= room.capacity) {
    res.status(400);
    throw new Error("Room is already at full capacity");
  }

  const allocation = await Allocation.create({
    applicationId,
    studentId,
    roomId,
    roommates,
  });

  room.occupants.push(studentId);
  room.currentOccupancy += 1;
  if (room.currentOccupancy >= room.capacity) room.status = "full";
  await room.save();

  if (applicationId) {
    await Application.findByIdAndUpdate(applicationId, { status: "approved" });
  }

  const io = req.app.get("io");
  io?.to(`student:${studentId}`).emit("allocation:update", { allocation });
  io?.emit("vacancy:update", { roomId, currentOccupancy: room.currentOccupancy });

  res.status(201).json({ success: true, allocation });
});

// @desc    Get own allocation + roommate info
// @route   GET /api/v1/allocations/me
const getMyAllocation = asyncHandler(async (req, res) => {
  const allocation = await Allocation.findOne({ studentId: req.user.id, status: "active" })
    .populate("roomId")
    .populate("roommates", "fullName rollNumber");

  res.json({ success: true, allocation: allocation || null });
});

// @desc    Vacancy dashboard - occupancy per hostel/room-type
// @route   GET /api/v1/admin/vacancy-dashboard
const vacancyDashboard = asyncHandler(async (req, res) => {
  const stats = await Room.aggregate([
    {
      $group: {
        _id: { hostelId: "$hostelId", roomType: "$roomType" },
        totalRooms: { $sum: 1 },
        totalCapacity: { $sum: "$capacity" },
        totalOccupied: { $sum: "$currentOccupancy" },
      },
    },
  ]);
  res.json({ success: true, stats });
});

module.exports = { createAllocation, getMyAllocation, vacancyDashboard };
