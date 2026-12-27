const { createClient } = require("@supabase/supabase-js");

const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    // Validate email
    if (
      typeof email !== "string" ||
      !email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    // Validate password
    if (typeof password !== "string" || !password) {
      return res.status(400).json({
        message: "Please enter your password.",
      });
    }

    const authClient = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_PUBLISHABLE_KEY,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      },
    );

    const { data, error } = await authClient.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error || !data.user || !data.session) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    // Check whether the account belongs to an administrator
    if (data.user.app_metadata?.role === "admin") {
      return res.status(200).json({
        message: "Admin login successful!",
        role: "admin",
        session: data.session,
      });
    }

    // Retrieve student profile
    const { data: profile, error: profileError } = await authClient
      .from("profiles")
      .select("full_name, email, level, approval_status")
      .eq("id", data.user.id)
      .single();

    if (profileError || !profile) {
      return res.status(404).json({
        message: "Student profile not found.",
      });
    }

    // Check student approval status
    if (profile.approval_status === "rejected") {
      return res.status(403).json({
        message:
          "Your account registration was rejected. Please contact the administrator.",
      });
    }

    if (!["pending", "approved"].includes(profile.approval_status)) {
      return res.status(403).json({
        message: "Your account status is not recognized.",
      });
    }

    return res.status(200).json({
      message:
        profile.approval_status === "pending"
          ? "Your account is awaiting admin approval."
          : "Student login successful!",
      role: "student",
      approval_status: profile.approval_status,
      student: profile,
      session: data.session,
    });
  } catch (error) {
    console.error("Login controller error:", error.message);

    return res.status(500).json({
      message: "Something went wrong during login.",
    });
  }
};

module.exports = { loginStudent };
