const asyncHandler = require("express-async-handler");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Student = require("../models/Student");
const Room = require("../models/Room");
const Notice = require("../models/Notice");

const getModel = () => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
};

// Strips markdown code fences some models wrap JSON in, then parses safely.
const parseJsonSafely = (text) => {
  const cleaned = text.replace(/```json|```/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
};

// @desc    Score roommate compatibility between two or more students
// @route   POST /api/v1/ai/roommate-match
// body: { studentIds: [id1, id2, ...] }
const roommateMatch = asyncHandler(async (req, res) => {
  const { studentIds } = req.body;
  const students = await Student.find({ _id: { $in: studentIds } }).select(
    "fullName preferences.roommatePreference"
  );

  const prompt = `You are matching hostel roommates. Given these students' preferences as JSON,
return ONLY a JSON object: { "score": <0-100>, "reasoning": "<1-2 sentence explanation>" }.
Students:
${JSON.stringify(students, null, 2)}`;

  const model = getModel();
  const result = await model.generateContent(prompt);
  const parsed = parseJsonSafely(result.response.text());

  if (!parsed) {
    res.status(502);
    throw new Error("AI returned an unparseable response");
  }

  res.json({ success: true, ...parsed });
});

// @desc    Run allocation optimization across pending applications + available rooms.
//          IMPORTANT: this only proposes a plan; nothing is written to the DB here.
//          The warden must review and confirm via POST /admin/allocations for each entry.
// @route   POST /api/v1/ai/allocate-optimize
const allocateOptimize = asyncHandler(async (req, res) => {
  const { applications, availableRooms } = req.body;

  const prompt = `You are optimizing hostel room allocation. Given pending applications
(with student roommate preferences) and available rooms (with capacity), propose an
allocation plan that maximizes roommate compatibility while respecting room capacity.
Return ONLY a JSON array: [{ "studentId": "...", "roomId": "...", "reasoning": "..." }].

Applications:
${JSON.stringify(applications, null, 2)}

Available Rooms:
${JSON.stringify(availableRooms, null, 2)}`;

  const model = getModel();
  const result = await model.generateContent(prompt);
  const parsed = parseJsonSafely(result.response.text());

  if (!parsed) {
    res.status(502);
    throw new Error("AI returned an unparseable response");
  }

  res.json({
    success: true,
    plan: parsed,
    note: "This is a suggested plan only. Review and confirm each allocation before it is committed.",
  });
});

// Internal helper (not a route) - used by complaintController to auto-tag complaints
const categorizeComplaint = async (title, description) => {
  const prompt = `Classify this hostel complaint. Return ONLY JSON:
{ "category": "<electrical|plumbing|furniture|cleanliness|internet|roommate_issue|other>",
  "priority": "<low|medium|high|urgent>" }

Title: ${title}
Description: ${description}`;

  const model = getModel();
  const result = await model.generateContent(prompt);
  return parseJsonSafely(result.response.text());
};

// @desc    Student-facing chatbot, grounded with live notices + room data (basic RAG)
// @route   POST /api/v1/ai/chatbot
// body: { question, hostelId }
const chatbot = asyncHandler(async (req, res) => {
  const { question, hostelId } = req.body;

  const notices = await Notice.find({ hostelId }).sort({ createdAt: -1 }).limit(10);
  const availableRooms = await Room.find({ hostelId, status: "available" }).limit(20);

  const prompt = `You are the HostelSync assistant for students. Answer the question using
only the context below. If the context doesn't cover it, say you don't have that information
and suggest contacting the warden's office.

Recent notices:
${JSON.stringify(notices.map((n) => ({ title: n.title, content: n.content })))}

Available rooms:
${JSON.stringify(availableRooms.map((r) => ({ roomNumber: r.roomNumber, type: r.roomType })))}

Student question: ${question}`;

  const model = getModel();
  const result = await model.generateContent(prompt);

  res.json({ success: true, answer: result.response.text() });
});

// @desc    Predict upcoming vacancies over the next 30/60 days
// @route   GET /api/v1/ai/vacancy-predict
const vacancyPredict = asyncHandler(async (req, res) => {
  const Allocation = require("../models/Allocation");
  const upcomingCheckouts = await Allocation.find({
    status: "active",
    checkOutDate: { $exists: true, $ne: null },
  }).select("roomId checkOutDate");

  const prompt = `Given these scheduled hostel room checkouts, predict expected vacancies
for the next 30 and 60 days. Return ONLY JSON:
{ "next30Days": <number>, "next60Days": <number>, "notes": "<short explanation>" }

Checkouts:
${JSON.stringify(upcomingCheckouts)}`;

  const model = getModel();
  const result = await model.generateContent(prompt);
  const parsed = parseJsonSafely(result.response.text());

  res.json({ success: true, prediction: parsed || { raw: result.response.text() } });
});

module.exports = {
  roommateMatch,
  allocateOptimize,
  categorizeComplaint,
  chatbot,
  vacancyPredict,
};
