import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    address: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true
    },
    rewardPoints: {
      type: Number,
      default : 0
    },
    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);

