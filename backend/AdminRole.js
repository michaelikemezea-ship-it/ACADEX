require("dotenv").config();

const supabase = require("./config/supabase");

const setAdminRole = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;

    if (!adminEmail) {
      throw new Error("ADMIN_EMAIL is missing from your .env file.");
    }

    // Find the administrator account
    const { data, error } = await supabase.auth.admin.listUsers({
      page: 1,
      perPage: 100,
    });

    if (error) {
      throw error;
    }

    const adminUser = data.users.find(
      (user) => user.email?.toLowerCase() === adminEmail.toLowerCase(),
    );

    if (!adminUser) {
      throw new Error("Admin account not found. Check ADMIN_EMAIL.");
    }

    // Assign the admin role in protected app metadata
    const { data: updatedData, error: updateError } =
      await supabase.auth.admin.updateUserById(adminUser.id, {
        app_metadata: {
          ...adminUser.app_metadata,
          role: "admin",
        },
      });

    if (updateError) {
      throw updateError;
    }

    console.log("Admin role assigned successfully!");
    console.log("Admin email:", updatedData.user.email);
    console.log("Role:", updatedData.user.app_metadata.role);
  } catch (error) {
    console.error("Admin role assignment failed:", error.message);
  }
};

setAdminRole();
