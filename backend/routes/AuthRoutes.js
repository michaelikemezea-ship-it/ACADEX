const express = require("express");
const router = express.Router();

const {
  registerStudent,
  forgotPassword,
} = require("../controllers/AuthController");

const { loginStudent } = require("../controllers/LoginController");
const { getStudentStatus } = require("../controllers/StudentStatus");
const { logoutStudent } = require("../controllers/LogoutController");

router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/forgot-password", forgotPassword);
router.get("/status", getStudentStatus);
router.post("/logout", logoutStudent);

module.exports = router;
