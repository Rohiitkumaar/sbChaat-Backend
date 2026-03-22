import express from "express";

import {
  getAllOrders,
  updateOrderStatus,
  getOrderStats,
  toggleOrders,
  addPincode,
  removePincode,
  getAllPincodes,
  getOrderReceivingStatus
} from "../controllers/admin.controller.js";

const router = express.Router();

router.get("/orders", getAllOrders);

router.put("/order/:id/status", updateOrderStatus);

router.get("/stats", getOrderStats);

router.put("/toggle-orders", toggleOrders);

router.post("/add-pincode", addPincode);

router.post("/remove-pincode", removePincode);

router.get("/getpincodes", getAllPincodes);

router.get("/get-or-status", getOrderReceivingStatus);

export default router;