import config from "../config/index.js";
import { User } from "../modules/user managment/User/user.model.js";

export const seedSuperAdmin = async () => {
  try {

    // Step 3: Check if Super Admin User exists
    const isSuperAdminExists = await User.findOne({ role: 'admin' });
    if (isSuperAdminExists) {
      return false;
    }

    // Step 4: Create Super Admin User
    const user = await User.create({
      id: "OGL-01",
      name: "Najmus Sakib",
      email: "nnsnajmussakib@gmail.com",
      phone: "01864742013",
      password: config.super_admin_password,
      needsPasswordChange: false,
      address: "Bangladesh",
      status: "in-progress",
      isDeleted: false,
      role: "admin"
    });

    if (!user) {
      console.error("Failed to create Super Admin!");
      return false;
    }
    console.log("Super Admin seeded successfully!");

    return true;
  } catch (error) {
    console.warn("Warning: Seeding Super Admin failed:", error);
    return false;
  }
};

