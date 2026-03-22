import bcrypt from "bcrypt";
import User from "../models/User.model.js"

export const registerUser = async (req, res) => {
  try {
    const { name, phone, email, password, address, pincode } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      phone,
      email,
      password: hashedPassword,
      address,
      pincode,
    });

    await user.save();

    res.json({
      message: "User registered successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message }); 
  }
};

export const loginUser = async (req, res) => {
  try {
    const { phone, password } = req.body;

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Password." });
    }

    res.json({
      message: "Login successfull",
      user,
    });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
  
};

export const getAllUsers = async (req, res) => {
  try {
    const allUsers = await User.find().sort({ createdAt: -1 });

    if (!allUsers || allUsers.length === 0) {
      return res.status(404).json({
        message: "No orders found",
      });
    }

    return res.status(200).json({
      message: "All users details fetched successfully.",
      allUsers,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch all Users detail",
      error: error.message,
    });
  }
};