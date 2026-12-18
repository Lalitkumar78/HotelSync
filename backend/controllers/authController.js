const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const Student = require("../models/Student");
const Warden = require("../models/Warden");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateTokens");

// @desc    Register a new student
// @route   POST /api/v1/auth/register
// @access  Public
const registerStudent = asyncHandler(async (req, res) => {
  const { fullName, email, password, phone, rollNumber, course, year, gender } = req.body;

  if (!fullName || !email || !password || !rollNumber) {
    res.status(400);
    throw new Error("fullName, email, password and rollNumber are required");
  }

  const existing = await Student.findOne({ $or: [{ email }, { rollNumber }] });
  if (existing) {
    res.status(409);
    throw new Error("A student with this email or roll number already exists");
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  const student = await Student.create({
    fullName,
    email,
    passwordHash,
    phone,
    rollNumber,
    course,
    year,
    gender,
  });

  res.status(201).json({
    success: true,
    message: "Registration successful. Await verification.",
    student: { id: student._id, fullName: student.fullName, email: student.email },
  });
});

// @desc    Login (student or warden/admin)
// @route   POST /api/v1/auth/login
// @access  Public
const login = asyncHandler(async (req, res) => {
  const { email, password, userType } = req.body; // userType: "student" | "warden"

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required");
  }

  const Model = userType === "warden" ? Warden : Student;
  const user = await Model.findOne({ email });

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = generateRefreshToken(user._id, user.role);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({
    success: true,
    accessToken,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
});

// @desc    Refresh access token using refresh token cookie
// @route   POST /api/v1/auth/refresh
// @access  Public (requires valid refresh cookie)
const refresh = asyncHandler(async (req, res) => {
  const jwt = require("jsonwebtoken");
  const token = req.cookies?.refreshToken;

  if (!token) {
    res.status(401);
    throw new Error("No refresh token provided");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const accessToken = generateAccessToken(decoded.id, decoded.role);
    res.json({ success: true, accessToken });
  } catch {
    res.status(401);
    throw new Error("Refresh token invalid or expired");
  }
});

// @desc    Logout - clears refresh token cookie
// @route   POST /api/v1/auth/logout
const logout = asyncHandler(async (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ success: true, message: "Logged out" });
});

module.exports = { registerStudent, login, refresh, logout };
