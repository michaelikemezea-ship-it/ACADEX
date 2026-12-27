const supabase = require("../config/supabase");

const requireApprovedStudent = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Please log in to access this resource.",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify the student's login token
    const { data: userData, error: authError } =
      await supabase.auth.getUser(token);

    if (authError || !userData.user) {
      return res.status(401).json({
        message: "Your login session is invalid or expired.",
      });
    }

    // Prevent administrators from using student-only access
    if (userData.user.app_metadata?.role === "admin") {
      return res.status(403).json({
        message: "Student access only.",
      });
    }

    // Retrieve the student's profile
    const { data: student, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, email, level, approval_status")
      .eq("id", userData.user.id)
      .single();

    if (profileError || !student) {
      return res.status(404).json({
        message: "Student profile not found.",
      });
    }

    // Check account approval
    if (student.approval_status !== "approved") {
      return res.status(403).json({
        message: "Your account has not been approved.",
        status: student.approval_status,
      });
    }

    req.user = userData.user;
    req.student = student;

    next();
  } catch (error) {
    console.error("Student authentication error:", error.message);

    return res.status(500).json({
      message: "Could not verify student access.",
    });
  }
};

module.exports = requireApprovedStudent;
