const supabase = require("../config/supabase");

// Check a student's account approval status
const getStudentStatus = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication token is missing.",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify the student's login session
    const { data: userData, error: authError } =
      await supabase.auth.getUser(token);

    if (authError || !userData.user) {
      return res.status(401).json({
        message: "Invalid or expired login session.",
      });
    }

    // Retrieve this student's profile
    const { data: student, error } = await supabase
      .from("profiles")
      .select("full_name, email, level, approval_status, created_at")
      .eq("id", userData.user.id)
      .single();

    if (error || !student) {
      return res.status(404).json({
        message: "Student profile not found.",
      });
    }

    return res.status(200).json({
      message: "Account status retrieved successfully.",
      student,
    });
  } catch (error) {
    console.error("Student status error:", error.message);

    return res.status(500).json({
      message: "Could not retrieve account status.",
    });
  }
};

module.exports = { getStudentStatus };
