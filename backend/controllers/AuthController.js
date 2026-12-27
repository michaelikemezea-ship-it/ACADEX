const supabase = require("../config/supabase");

// Register a new student
const registerStudent = async (req, res) => {
  try {
    const { full_name, email, password, level } = req.body;

    if (!full_name || !email || !password || !level) {
      return res.status(400).json({
        message: "Please fill in all required fields.",
      });
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email: email.trim(),
      password,
      email_confirm: true,
      user_metadata: {
        full_name,
        level,
      },
    });

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const { error: profileError } = await supabase.from("profiles").insert([
      {
        id: data.user.id,
        full_name,
        email: email.trim(),
        level,
        approval_status: "pending",
      },
    ]);

    if (profileError) {
      await supabase.auth.admin.deleteUser(data.user.id);

      return res.status(500).json({
        message: "Unable to create student profile.",
      });
    }

    return res.status(201).json({
      message: "Registration successful. Your account is pending approval.",
    });
  } catch (error) {
    console.error("Registration error:", error.message);
    return res.status(500).json({
      message: "Something went wrong during registration.",
    });
  }
};

// Send password recovery email
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        message: "Please provide your email address.",
      });
    }

    const frontendUrl = process.env.FRONTEND_URL;

    const options = frontendUrl
      ? { redirectTo: `${frontendUrl}/reset-password` }
      : {};

    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      options,
    );

    if (error) {
      console.error("Password recovery error:", error.message);

      return res.status(500).json({
        message: "Unable to process your request. Please try again later.",
      });
    }

    return res.status(200).json({
      message:
        "If an account exists with that email, a password recovery link will be sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error.message);

    return res.status(500).json({
      message: "Something went wrong. Please try again later.",
    });
  }
};

module.exports = {
  registerStudent,
  forgotPassword,
};
