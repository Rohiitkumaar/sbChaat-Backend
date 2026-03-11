import Order from "../models/Order.model.js";
import User from "../models/User.model.js";
import AdminSetting from "../models/AdminSetting.model.js";

export const placeOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    const order = new Order({
      userId,
      items,
      totalAmount
    });

    await order.save();

    const rewardPoints = Math.floor(totalAmount / 12);

    await User.findByIdAndUpdate(
      userId,
      { $inc: { rewardPoints: rewardPoints } }
    );

    res.json({
      message: "Order placed successfully",
      rewardPointsEarned: rewardPoints
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
    
  }
};


export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.params.userId
    }).sort({createdAt: -1});

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message
    });
  }
};