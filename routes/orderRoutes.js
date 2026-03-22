import express from "express"
import { placeOrder, getUserOrders, getOrderDetail } from "../controllers/order.controller.js";

const router = express.Router();

router.post("/place-order", placeOrder);

router.get("/user/:userId", getUserOrders);
router.get("/:orderNumber", getOrderDetail);

export default router;
