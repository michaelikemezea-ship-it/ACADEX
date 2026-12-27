const express = require("express");
const router = express.Router();

const requireApprovedStudent = require("../middleware/StudentAuth");
const requireAdmin = require("../middleware/AdminAuth");
const upload = require("../middleware/Upload");

const {
  getCourseMaterials,
  uploadCourseMaterial,
  getCourseMaterialLink,
  deleteCourseMaterial,
} = require("../controllers/CourseController");

// Admin can view all uploaded course materials
router.get("/admin", requireAdmin, getCourseMaterials);
// Administrators can request secure PDF links
router.get("/admin/:id/link", requireAdmin, getCourseMaterialLink);

// Approved students can view course materials
router.get("/", requireApprovedStudent, getCourseMaterials);

// Administrators can upload course materials
router.post(
  "/upload",
  requireAdmin,
  (req, res, next) => {
    upload.single("file")(req, res, (error) => {
      if (error) {
        if (error.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            message: "PDF file must not exceed 20 MB.",
          });
        }

        return res.status(400).json({
          message: error.message || "File upload failed.",
        });
      }

      next();
    });
  },
  uploadCourseMaterial,
);

// Administrators can delete course materials
router.delete("/:id", requireAdmin, deleteCourseMaterial);

// Approved students can request secure PDF links
router.get("/:id/link", requireApprovedStudent, getCourseMaterialLink);

module.exports = router;
