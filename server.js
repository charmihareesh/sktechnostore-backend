import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

// ----------------------
// Middleware Setup
// ----------------------
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5000", "https://sktechnostore.netlify.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ----------------------
// MongoDB Connection
// ----------------------
const mongoURI = process.env.MONGO_URI;

if (!mongoURI) {
  console.error("❌ MONGO_URI not found in .env file!");
  process.exit(1);
}

mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Atlas Connected Successfully"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1);
  });

// ----------------------
// Product Schema & Model
// ----------------------
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: String,
    image: String,
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

// ----------------------
// Order Schema & Model
// ----------------------
const orderSchema = new mongoose.Schema(
  {
    customer: {
      name: { type: String, required: true },
      email: { type: String, default: "" },
      address: { type: String, default: "" },
      phone: { type: String, default: "" },
    },
    items: [
      {
        name: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: String, default: "" },
        quantity: { type: Number, default: 1 },
      },
    ],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, default: "COD" },
    status: { type: String, default: "Pending" },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

// ----------------------
// Routes
// ----------------------

// Root route (Test)
app.get("/", (req, res) => {
  res.send("🚀 SK Techno Store API is running successfully...");
});

// ✅ Get all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
});

// ✅ Add a new product (Admin)
app.post("/api/products", async (req, res) => {
  try {
    const { name, price, description, image } = req.body;
    const newProduct = new Product({ name, price, description, image });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Failed to add product", error: error.message });
  }
});

// ✅ Place a new order
app.post("/api/orders", async (req, res) => {
  try {
    const { customer, items, totalAmount, paymentMethod } = req.body;

    if (!customer?.name || !items?.length || !totalAmount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const formattedItems = items.map((item) => ({
      name: item.name || "Unknown Product",
      price: item.price || 0,
      image: item.image || "",
      quantity: item.quantity || 1,
    }));

    const newOrder = new Order({
      customer,
      items: formattedItems,
      totalAmount,
      paymentMethod: paymentMethod || "COD",
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully!", order: newOrder });
  } catch (error) {
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
});

// ✅ Get all orders (Admin)
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
});

// ✅ Update order status (Admin)
app.put("/api/orders/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json({ message: "Order status updated successfully!", order: updatedOrder });
  } catch (error) {
    res.status(500).json({ message: "Failed to update order status", error: error.message });
  }
});

// ----------------------
// Start Server
// ----------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
