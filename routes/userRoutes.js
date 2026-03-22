import express from "express";
import { registerUser, loginUser, getAllUsers } from "../controllers/user.controller.js";
import bcrypt from "bcrypt"
import User from "../models/User.model.js"

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/alluser/details", getAllUsers);


router.get("/create-admin", async (req, res) => {
  const hashedPassword = await bcrypt.hash("123456", 10);

  await User.create({
    name: "Admin",
    phone: "999999",
    email: "admin@gmail.com",
    address: "home",
    pincode: "121002",
    password: hashedPassword,
    isAdmin: true,
  });

  res.send("Admin password updated");
});

export default router;
