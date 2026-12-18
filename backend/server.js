require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const hostelRoutes = require("./routes/hostelRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const allocationRoutes = require("./routes/allocationRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const visitorRoutes = require("./routes/visitorRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
const noticeRoutes = require("./routes/noticeRoutes");
const adminRoutes = require("./routes/adminRoutes");
const aiRoutes = require("./routes/aiRoutes");

connectDB();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "*", credentials: true },
});

// Rooms: each connected client joins a room scoped to their student/hostel id
// so server-side emits (io.to(`student:${id}`)) reach only the intended user.
io.on("connection", (socket) => {
  socket.on("join", ({ studentId, hostelId }) => {
    if (studentId) socket.join(`student:${studentId}`);
    if (hostelId) socket.join(`hostel:${hostelId}`);
  });
});

app.set("io", io);

app.use(cors({ origin: process.env.CLIENT_URL || "*", credentials: true }));
app.use(express.json());
app.use(cookieParser());

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 50 });
const aiLimiter = rateLimit({ windowMs: 60 * 1000, max: 20 });
app.use("/api/v1/auth", authLimiter);
app.use("/api/v1/ai", aiLimiter);

app.get("/api/v1/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/students", studentRoutes);
app.use("/api/v1/hostels", hostelRoutes);
app.use("/api/v1/applications", applicationRoutes);
app.use("/api/v1/allocations", allocationRoutes);
app.use("/api/v1/complaints", complaintRoutes);
app.use("/api/v1/visitors", visitorRoutes);
app.use("/api/v1/leave", leaveRoutes);
app.use("/api/v1/notices", noticeRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/ai", aiRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`HostelSync backend running on port ${PORT}`));
