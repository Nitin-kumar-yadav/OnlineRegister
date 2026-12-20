import bcryptjs from "bcryptjs";
import { User } from "../model/user.model.js";

// TODO: seedAdmin for MongoDB Database Connection setup and default admin user
export const seedAdmin = async () => {
  try {
    const adminUsername = (process.env.ADMIN_USERNAME || "admin").trim();
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    const adminQuestion = (
      process.env.ADMIN_FAVORITE_QUESTION || "What is your favorite aircraft?"
    ).trim();
    const adminAnswer = (process.env.ADMIN_FAVORITE_ANSWER || "tejas")
      .trim()
      .toLowerCase();

    const existing = await User.findOne({ username: adminUsername });
    if (!existing) {
      const hashPassword = await bcryptjs.hash(adminPassword, 10);
      const hashAnswer = await bcryptjs.hash(adminAnswer, 10);
      await User.create({
        username: adminUsername,
        password: hashPassword,
        role: "admin",
        favoriteQuestion: adminQuestion,
        favoriteAnswer: hashAnswer,
      });
      console.log(`Seeded default admin user: "${adminUsername}"`);
    } else {
      let modified = false;
      if (existing.role !== "admin") {
        existing.role = "admin";
        modified = true;
      }
      if (!existing.favoriteQuestion || !existing.favoriteAnswer) {
        existing.favoriteQuestion = adminQuestion;
        existing.favoriteAnswer = await bcryptjs.hash(adminAnswer, 10);
        modified = true;
      }
      if (modified) {
        await existing.save();
        console.log(`Updated admin user "${adminUsername}"`);
      }
    }
  } catch (error) {
    console.error("Failed to seed admin user:", error);
  }
};
