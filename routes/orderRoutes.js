import express from "express";
import Order from "../models/OrderModel.js";

const router = express.Router();

// Create new order
router.post("/", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to place order", error });
  }
});

// Get all orders (for Admin panel)
router.get("/", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

export default router;
