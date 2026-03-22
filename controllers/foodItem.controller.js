import Food from "../models/Food.model.js";

export const createFoodItem = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    //validation

    if (!name || !description || !price) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    await Food.create({
      name,
      description,
      price,
      category,
    });

    return res.status(200).json({
      success: true,
      message: "Food created successfully.",
    });
  } catch (error) {
    console.log("error in create food API");
    return res.status(500).json({
      success: false,
      message: "error in create food API",
    });
  }
};

export const getFoodItems = async (req, res) => {
  try {
    const foods = await Food.find();

    return res.status(200).json({
      success: true,
      message: "Food fetched successfully.",
      foodItems: foods,
    });
  } catch (error) {
    console.log("error in fetching food API");
    return res.status(500).json({
      success: false,
      message: "error in fetching food API",
    });
  }
};

export const getRewardItems = async (req, res) => {
  try {
    const items = await Food.find({
        name: { $regex: "Half Plate", $options: "i" },
    });

    res.status(200).json({
      success: true,
      message: "Reward Item are fetched successfully",
      items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};