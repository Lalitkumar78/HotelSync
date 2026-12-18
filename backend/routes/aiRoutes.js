const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  roommateMatch,
  allocateOptimize,
  chatbot,
  vacancyPredict,
} = require("../controllers/aiController");

router.use(protect);
router.post("/roommate-match", roommateMatch);
router.post("/allocate-optimize", allocateOptimize);
router.post("/chatbot", chatbot);
router.get("/vacancy-predict", vacancyPredict);

module.exports = router;
