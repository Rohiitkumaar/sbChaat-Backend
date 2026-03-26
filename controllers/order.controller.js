import Order from "../models/Order.model.js";
import User from "../models/User.model.js";
import AdminSetting from "../models/AdminSetting.model.js";

// export const placeOrder = async (req, res) => {
//   try {
//     const { userId, items, totalAmount, pincode , usedReward } = req.body;

//     const setting = await AdminSetting.findOne();

//     if (!setting.acceptOrders) {
//       return res.json({ message: "Orders are currently closed" });
//     }

//     if (!setting.deliveryPincodes.includes(pincode)) {
//       return res.json({ message: "Delivery is not available on this pincode" });
//     }

//     const orderNumber =
//       "ORD-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    
//     if (usedReward) {
//       await User.findByIdAndUpdate(userId, { $inc: { rewardPoints: -20 } });
//     }

//     const order = new Order({
//       orderNumber,
//       userId,
//       items,
//       totalAmount
//     });

//     await order.save();

//     const rewardPoints = Math.floor(totalAmount / 12);

//     await User.findByIdAndUpdate(
//       userId,
//       { $inc: { rewardPoints: rewardPoints } }
//     );

//     const updatedUser = await User.findById(userId);

//     res.json({
//       message: "Order placed successfully",
//       success: true,
//       rewardPointsEarned: rewardPoints,
//       user: updatedUser,
//       order
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       message: "Error in palceorder API",
//       success: false,
//       error: error.message,
//     });
    
//   }
// };


import Food from "../models/Food.model.js";

export const placeOrder = async (req, res) => {
  try {
    const { userId, items, pincode, usedReward, userAddress, isReward } =
      req.body;

    const setting = await AdminSetting.findOne();

    if (!setting.acceptOrders) {
      return res.status(500).json({ message: "Sorry, Orders are currently closed !!" });
    }

    if (!setting.deliveryPincodes.includes(pincode)) {
      return res.status(500).json({ message: "Delivery is not available on this pincode" });
    }

    const orderNumber =
      "ORD-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    let totalAmount = 0;
    let updatedItems = [];

    // 🔹 Calculate price from DB
    for (const item of items) {
      const food = await Food.findById(item.id);



      if (!food) {
        return res.status(404).json({
          success: false,
          message: "Food item not found",
        });
      }

      // const itemTotal = food.price * item.quantity;
      // totalAmount += itemTotal;

      let itemTotal = food.price;

      if (item.isReward) {
        itemTotal = 0;
      }

      totalAmount += itemTotal * item.quantity;

      // updatedItems.push({
      //   name: food.name,
      //   quantity: item.quantity,
      //   price: food.price,
      // });

      updatedItems.push({
        name: item.isReward ? `${food.name} 🎁 FREE` : food.name,
        quantity: item.quantity,
        price: item.isReward ? 0 : food.price,
        isReward: item.isReward || false,
      });
    }

    // 🔹 Deduct reward points
    if (usedReward) {
      await User.findByIdAndUpdate(userId, {
        $inc: { rewardPoints: -20 },
      });
    }

    const order = new Order({
      orderNumber,
      userId,
      userAddress,
      pincode,
      items: updatedItems,
      totalAmount,
    });
    
    await order.save();

    const populatedOrder = await order.populate("userId");

    global.io.emit("newOrder", populatedOrder);
    
    const rewardPoints = Math.floor(totalAmount / 12);
    
    await User.findByIdAndUpdate(userId, {
      $inc: { rewardPoints: rewardPoints },
    });
    
    const updatedUser = await User.findById(userId);
    
    res.json({
      message: "Order placed successfully",
      success: true,
      rewardPointsEarned: rewardPoints,
      user: updatedUser,
      order,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error in placeOrder API",
      success: false,
      error: error.message,
    });
  }
};



export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.params.userId
    }).sort({createdAt: -1});

    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch orders",
      error: error.message
    });
  }
};

export const getOrderDetail = async (req, res) => {
  try {
    const orderDetail = await Order.findOne({
      orderNumber: req.params.orderNumber
    })

    return res.status(200).json({
      success: true,
      message: "order details fetched successfully",
      orderDetail
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch order Detail",
      error: error.message
    })
  }

};

