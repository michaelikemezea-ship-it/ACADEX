const express = require("express");
const router = express.Router();

const requireAdmin = require("../middleware/AdminAuth");

const {
  getAllStudents,
  getPendingStudents,
  approveStudent,
  rejectStudent,
} = require("../controllers/AdminControl");

// Get all registered students
router.get("/students", requireAdmin, getAllStudents);

// Get students awaiting approval
router.get("/pending-students", requireAdmin, getPendingStudents);

// Approve a student
router.patch("/approve/:id", requireAdmin, approveStudent);

// Reject a student
router.patch("/reject/:id", requireAdmin, rejectStudent);

module.exports = router;
