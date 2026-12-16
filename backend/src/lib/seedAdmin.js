import bcryptjs from "bcryptjs";
import { User } from "../model/user.model.js";

// TODO: seedAdmin for MongoDB Database Connection setup and default admin user
export const seedAdmin = async () => {
  try {
    const adminUsername = (process.env.ADMIN_USERNAME || "admin").trim();
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

    const existing = await User.findOne({ username: adminUsername });
    if (!existing) {
      const hashPassword = await bcryptjs.hash(adminPassword, 10);
      await User.create({
        username: adminUsername,
        password: hashPassword,
        role: "admin",
      });
      console.log(`Seeded default admin user: "${adminUsername}"`);
    } else if (existing.role !== "admin") {
      existing.role = "admin";
      await existing.save();
      console.log(`Updated user "${adminUsername}" to admin role`);
    }
  } catch (error) {
    console.error("Failed to seed admin user:", error);
  }
};
