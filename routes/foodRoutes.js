import { Router } from "express"
const foodRouter = Router();


import { createFoodItem, getFoodItems, getRewardItems } from "../controllers/foodItem.controller.js"


foodRouter.post("/create", createFoodItem);
foodRouter.get("/get", getFoodItems);
foodRouter.get("/reward-items", getRewardItems);

export default foodRouter;