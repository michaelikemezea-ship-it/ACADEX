const supabase = require("../config/supabase");

// Validate UUID without requiring the uuid package
const isUUID = (id) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    id,
  );

// Get all registered students
const getAllStudents = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, email, level, approval_status, created_at")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return res.status(200).json({
      message: "Students retrieved successfully.",
      students: data,
    });
  } catch (error) {
    console.error("Get students error:", error.message);
    return res.status(500).json({
      message: "Could not retrieve students.",
    });
  }
};

// Get students awaiting approval
const getPendingStudents = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, email, level, approval_status, created_at")
      .eq("approval_status", "pending")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return res.status(200).json({
      message: "Pending students retrieved successfully.",
      students: data,
    });
  } catch (error) {
    console.error("Get pending students error:", error.message);
    return res.status(500).json({
      message: "Could not retrieve students.",
    });
  }
};

// Validate student ID
const validateStudentId = (id, res) => {
  if (!id || !isUUID(id)) {
    res.status(400).json({
      message: "Invalid student ID.",
    });
    return false;
  }

  return true;
};

// Approve a student
const approveStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateStudentId(id, res)) return;

    const { data, error } = await supabase
      .from("profiles")
      .update({ approval_status: "approved" })
      .eq("id", id)
      .eq("approval_status", "pending")
      .select("id, full_name, email, level, approval_status")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        message: "Pending student not found.",
      });
    }

    return res.status(200).json({
      message: "Student approved successfully.",
      student: data,
    });
  } catch (error) {
    console.error("Approve student error:", error.message);
    return res.status(500).json({
      message: "Could not approve student.",
    });
  }
};

// Reject a student
const rejectStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (!validateStudentId(id, res)) return;

    const { data, error } = await supabase
      .from("profiles")
      .update({ approval_status: "rejected" })
      .eq("id", id)
      .eq("approval_status", "pending")
      .select("id, full_name, email, level, approval_status")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({
        message: "Pending student not found.",
      });
    }

    return res.status(200).json({
      message: "Student rejected successfully.",
      student: data,
    });
  } catch (error) {
    console.error("Reject student error:", error.message);
    return res.status(500).json({
      message: "Could not reject student.",
    });
  }
};

module.exports = {
  getAllStudents,
  getPendingStudents,
  approveStudent,
  rejectStudent,
};
