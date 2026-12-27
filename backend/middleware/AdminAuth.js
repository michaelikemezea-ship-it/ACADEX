const supabase = require("../config/supabase");

const requireAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication token is missing.",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify the access token with Supabase
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      console.error("Token verification failed.");

      return res.status(401).json({
        message: "Invalid or expired login session.",
      });
    }

    // Check administrator role
    if (data.user.app_metadata?.role !== "admin") {
      return res.status(403).json({
        message: "Access denied. Administrators only.",
      });
    }

    req.user = data.user;

    return next();
  } catch (error) {
    console.error("Admin authentication error:", error.message);

    return res.status(500).json({
      message: "Could not verify administrator access.",
    });
  }
};

module.exports = requireAdmin;
