import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  items: [
    {
      name: String,
      quantity: Number,
      price: Number,
    },
  ],

  totalAmount: {
    type: Number,
    required: true,
  },
  userAddress: {
    type: String,
    required: true,
  },
  pincode: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Order", orderSchema);

