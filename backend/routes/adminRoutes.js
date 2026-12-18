const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/auth");

const { createHostel, createBlock } = require("../controllers/hostelController");
const {
  listApplications,
  reviewApplication,
} = require("../controllers/applicationController");
const { createAllocation, vacancyDashboard } = require("../controllers/allocationController");
const { listComplaints, updateComplaint } = require("../controllers/complaintController");
const { reviewVisitorPass } = require("../controllers/visitorController");
const { reviewLeave } = require("../controllers/leaveController");
const { createNotice } = require("../controllers/noticeController");

router.use(protect, authorize("warden", "admin"));

// Hostel / block management
router.post("/hostels", createHostel);
router.post("/blocks", createBlock);

// Applications
router.get("/applications", listApplications);
router.put("/applications/:id/approve", reviewApplication);

// Allocations
router.post("/allocations", createAllocation);
router.get("/vacancy-dashboard", vacancyDashboard);

// Complaints
router.get("/complaints", listComplaints);
router.put("/complaints/:id", updateComplaint);

// Visitors
router.put("/visitors/:id", reviewVisitorPass);

// Leave
router.put("/leave/:id", reviewLeave);

// Notices
router.post("/notices", createNotice);

module.exports = router;
