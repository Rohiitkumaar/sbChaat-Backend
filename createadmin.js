import mongoose from "mongoose";
import bcrypt from "bcrypt";
import User from "./models/User.model.js"; // adjust path

const createAdmin = async () => {
  try {
    await mongoose.connect("your_mongodb_url");

    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.updateOne(
      { phone: "999999" },
      { $set: { password: hashedPassword } },
    );

    console.log("✅ Admin password updated");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

createAdmin();
