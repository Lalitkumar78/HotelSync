const asyncHandler = require("express-async-handler");
const Hostel = require("../models/Hostel");
const Block = require("../models/Block");
const Room = require("../models/Room");

// @desc    List all hostels
// @route   GET /api/v1/hostels
const listHostels = asyncHandler(async (req, res) => {
  const hostels = await Hostel.find().populate("wardenId", "fullName email");
  res.json({ success: true, count: hostels.length, hostels });
});

// @desc    Create a hostel (admin/warden)
// @route   POST /api/v1/admin/hostels
const createHostel = asyncHandler(async (req, res) => {
  const hostel = await Hostel.create(req.body);
  res.status(201).json({ success: true, hostel });
});

// @desc    Add a block (+ floors) to a hostel
// @route   POST /api/v1/admin/blocks
const createBlock = asyncHandler(async (req, res) => {
  const block = await Block.create(req.body);
  await Hostel.findByIdAndUpdate(block.hostelId, { $inc: { totalBlocks: 1 } });
  res.status(201).json({ success: true, block });
});

// @desc    Live room availability for a hostel
// @route   GET /api/v1/hostels/:id/rooms/available
const getAvailableRooms = asyncHandler(async (req, res) => {
  const { roomType } = req.query;
  const filter = { hostelId: req.params.id, status: "available" };
  if (roomType) filter.roomType = roomType;

  const rooms = await Room.find(filter).populate("blockId", "blockName");
  res.json({ success: true, count: rooms.length, rooms });
});

module.exports = { listHostels, createHostel, createBlock, getAvailableRooms };
