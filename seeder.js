import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Gaming Laptop",
    description: "High-performance laptop for gaming and development.",
    price: 75000,
    stock: 10,
    image: "https://via.placeholder.com/300",
    category: "Laptops",
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB backlit keyboard with blue switches.",
    price: 4500,
    stock: 25,
    image: "https://via.placeholder.com/300",
    category: "Accessories",
  },
];

const importData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Sample Products Inserted!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
