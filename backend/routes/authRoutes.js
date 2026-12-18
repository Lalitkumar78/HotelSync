const express = require("express");
const router = express.Router();
const { registerStudent, login, refresh, logout } = require("../controllers/authController");

router.post("/register", registerStudent);
router.post("/login", login);
router.post("/refresh", refresh);
router.post("/logout", logout);

module.exports = router;
