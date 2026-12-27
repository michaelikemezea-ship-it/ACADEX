const supabase = require("../config/supabase");

const logoutStudent = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication token is missing.",
      });
    }

    const token = authHeader.split(" ")[1];

    const { data: userData, error: authError } =
      await supabase.auth.getUser(token);

    if (authError || !userData.user) {
      return res.status(401).json({
        message: "Invalid or expired login session.",
      });
    }

    const { error: logoutError } = await supabase.auth.admin.signOut(
      token,
      "global",
    );

    if (logoutError) {
      console.error("Logout error:", logoutError.message);

      return res.status(500).json({
        message: "Unable to end your session. Please try again.",
      });
    }

    return res.status(200).json({
      message: "Logout successful.",
    });
  } catch (error) {
    console.error("Logout controller error:", error.message);

    return res.status(500).json({
      message: "Something went wrong during logout.",
    });
  }
};

module.exports = { logoutStudent };
