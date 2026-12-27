const isUUID = (id) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    id,
  );
const supabase = require("../config/supabase");

// Get and search course materials
const getCourseMaterials = async (req, res) => {
  try {
    const { level, semester, q } = req.query;

    const validLevels = ["100 Level", "200 Level", "300 Level", "400 Level"];
    const validSemesters = ["First Semester", "Second Semester"];

    if (level && !validLevels.includes(level)) {
      return res.status(400).json({ message: "Invalid level." });
    }

    if (semester && !validSemesters.includes(semester)) {
      return res.status(400).json({ message: "Invalid semester." });
    }

    if (q !== undefined && (typeof q !== "string" || q.trim().length > 100)) {
      return res.status(400).json({
        message: "Search must be 100 characters or fewer.",
      });
    }

    let query = supabase
      .from("course_materials")
      .select("id, title, course_code, level, semester, file_name, created_at")
      .order("created_at", { ascending: false });

    if (level) query = query.eq("level", level);
    if (semester) query = query.eq("semester", semester);

    // Search titles, course codes, and PDF filenames
    if (q && q.trim()) {
      const searchTerm = q.trim().replace(/[,%()]/g, "");

      if (searchTerm) {
        query = query.or(
          `title.ilike.%${searchTerm}%,course_code.ilike.%${searchTerm}%,file_name.ilike.%${searchTerm}%`,
        );
      }
    }

    const { data, error } = await query;

    if (error) throw error;

    return res.status(200).json({
      message: "Course materials retrieved successfully.",
      materials: data,
    });
  } catch (error) {
    console.error("Course materials error:", error.message);

    return res.status(500).json({
      message: "Could not retrieve course materials.",
    });
  }
};

// Upload a course material PDF
const uploadCourseMaterial = async (req, res) => {
  let uploadedFilePath = null;

  try {
    const { title, course_code, level, semester } = req.body;

    if (
      typeof title !== "string" ||
      typeof course_code !== "string" ||
      !title.trim() ||
      !course_code.trim() ||
      !level ||
      !semester
    ) {
      return res.status(400).json({
        message: "Please provide all course material details.",
      });
    }

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({
        message: "Please select a PDF file to upload.",
      });
    }

    const validLevels = ["100 Level", "200 Level", "300 Level", "400 Level"];
    const validSemesters = ["First Semester", "Second Semester"];

    if (!validLevels.includes(level) || !validSemesters.includes(semester)) {
      return res.status(400).json({
        message: "Invalid level or semester.",
      });
    }

    // Verify actual file contents
    const { fileTypeFromBuffer } = await import("file-type");
    const fileType = await fileTypeFromBuffer(req.file.buffer);

    if (
      !fileType ||
      fileType.mime !== "application/pdf" ||
      fileType.ext !== "pdf"
    ) {
      return res.status(400).json({
        message: "The uploaded file is not a valid PDF.",
      });
    }

    // Sanitize the original filename
    const originalName = req.file.originalname
      .replace(/\\/g, "/")
      .split("/")
      .pop()
      .replace(/[^a-zA-Z0-9._-]/g, "_")
      .slice(0, 150);

    if (!originalName || !originalName.toLowerCase().endsWith(".pdf")) {
      return res.status(400).json({
        message: "Please upload a PDF file with a valid filename.",
      });
    }

    const fileName = `${Date.now()}-${originalName}`;
    const filePath = `${level}/${semester}/${fileName}`;

    uploadedFilePath = filePath;

    const { error: uploadError } = await supabase.storage
      .from("course-materials")
      .upload(filePath, req.file.buffer, {
        contentType: "application/pdf",
        upsert: false,
      });

    if (uploadError) throw uploadError;

    const { data, error: databaseError } = await supabase
      .from("course_materials")
      .insert({
        title: title.trim(),
        course_code: course_code.trim(),
        level,
        semester,
        file_name: originalName,
        file_path: filePath,
      })
      .select()
      .single();

    if (databaseError) throw databaseError;

    uploadedFilePath = null;

    return res.status(201).json({
      message: "Course material uploaded successfully.",
      material: data,
    });
  } catch (error) {
    console.error("Upload controller error:", error.message);

    // Remove uploaded file if saving the database record failed
    if (uploadedFilePath) {
      const { error: cleanupError } = await supabase.storage
        .from("course-materials")
        .remove([uploadedFilePath]);

      if (cleanupError) {
        console.error("Upload cleanup error:", cleanupError.message);
      }
    }

    return res.status(500).json({
      message: "Something went wrong while uploading the course material.",
    });
  }
};

// Generate a secure PDF access link
const getCourseMaterialLink = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isUUID(id)) {
      return res.status(400).json({
        message: "Invalid course material ID.",
      });
    }

    const { data: material, error } = await supabase
      .from("course_materials")
      .select("id, file_path")
      .eq("id", id)
      .maybeSingle();

    if (error || !material) {
      return res.status(404).json({
        message: "Course material not found.",
      });
    }

    const { data, error: linkError } = await supabase.storage
      .from("course-materials")
      .createSignedUrl(material.file_path, 300);

    if (linkError) throw linkError;

    return res.status(200).json({
      message: "PDF access link generated successfully.",
      url: data.signedUrl,
    });
  } catch (error) {
    console.error("PDF access error:", error.message);

    return res.status(500).json({
      message: "Could not generate the PDF access link.",
    });
  }
};

// Delete a course material and its PDF file
const deleteCourseMaterial = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isUUID(id)) {
      return res.status(400).json({
        message: "Invalid course material ID.",
      });
    }

    const { data: material, error: findError } = await supabase
      .from("course_materials")
      .select("id, title, file_path")
      .eq("id", id)
      .maybeSingle();

    if (findError || !material) {
      return res.status(404).json({
        message: "Course material not found.",
      });
    }

    const { error: storageError } = await supabase.storage
      .from("course-materials")
      .remove([material.file_path]);

    if (storageError) {
      console.error("PDF deletion error:", storageError.message);

      return res.status(500).json({
        message: "Could not delete the PDF file.",
      });
    }

    const { error: databaseError } = await supabase
      .from("course_materials")
      .delete()
      .eq("id", id);

    if (databaseError) {
      console.error("Database deletion error:", databaseError.message);

      return res.status(500).json({
        message:
          "The PDF was removed, but its database record could not be deleted. Please contact support.",
      });
    }

    return res.status(200).json({
      message: "Course material deleted successfully.",
      deletedMaterial: material.title,
    });
  } catch (error) {
    console.error("Course material deletion error:", error.message);

    return res.status(500).json({
      message: "Something went wrong while deleting the course material.",
    });
  }
};

module.exports = {
  getCourseMaterials,
  uploadCourseMaterial,
  getCourseMaterialLink,
  deleteCourseMaterial,
};
