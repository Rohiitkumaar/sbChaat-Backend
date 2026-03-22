import Order from "../models/Order.model.js";
import AppSetting from "../models/AdminSetting.model.js";

export const getAllOrders = async (req, res) => {
  try{
    const allOrders = await Order.find().populate("userId").sort({ createdAt: -1 });

    if (!allOrders || allOrders.length === 0) {
      return res.json({
        allOrders: [],
        stats: {
          totalOrders: 0,
          pendingOrders: 0
        }
      });
    }

    

    return res.status(200).json({
      message: "All orders details fetched successfully.",
      allOrders,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch all orders detail",
      error: error.message,
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  const { orderId,status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true },
  );

  res.status(200).json({
    success: true,
    message: "Order updated successfully",
    order
  });
};

export const getOrderStats = async (req, res) => {
  const totalOrders = await Order.countDocuments();

  const pendingOrders = await Order.countDocuments({
    status: "pending",
  });

  res.json({
    totalOrders,
    pendingOrders,
  });
};

export const toggleOrders = async (req, res) => {
  const settings = await AppSetting.findOne();
  settings.acceptOrders = !settings.acceptOrders;
  
  await settings.save();

  global.io.emit("orderStatusChanged", {
    acceptOrders: settings.acceptOrders,
  });

  res.status(200).json({
    success: true,
    message: "Button toggled successfully.",
    settings
  });
};

export const getOrderReceivingStatus = async (req,res) => {
  const settings = await AppSetting.findOne();

  if (!settings) {
    settings = await AppSetting.create({
      acceptOrders: true,
      deliveryPincodes: [],
    });

    
    res.status(500).json({
      message: "Settings not found so initialized.",
      OrStatus: true,
    });
  }
  
  const OrStatus = settings.acceptOrders;
  return res.status(200).json({
    message: "Order Recieving status :",
    OrStatus
  })


}

export const getAllPincodes = async (req, res) => {
  try {
    let settings = await AppSetting.findOne();

    let data = settings.deliveryPincodes;

    res.status(200).json({
      success: true,
      message: "Pincodes retrieve successfully.",
      data
    })
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error in Pincodes retrieve.",
    });
  }


}

export const addPincode = async (req, res) => {
  try {
    const {  pincode } = req.body;

    let settings = await AppSetting.findOne();

    if (!settings) {
      settings = await AppSetting.create({
        acceptOrders: true,
        deliveryPincodes: [],
      });
    }

    if (settings.deliveryPincodes.includes(pincode)) {
      return res.json({ message: "Pincode already exists" });
    }

    settings.deliveryPincodes.push(pincode);

    await settings.save();

    res.status(200).json({
      success: true,
      message: "Pincode added successfully",
      deliveryPincodes: settings.deliveryPincodes,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const removePincode = async (req, res) => {
  const { pincode } = req.body;
  const settings = await AppSetting.findOne();
  settings.deliveryPincodes = settings.deliveryPincodes.filter(p => p !== pincode);

  await settings.save()

  res.status(200).json({
    success: true,
    message: "Pincode removed successfully",
    deliveryPincodes: settings.deliveryPincodes,
  });
}

