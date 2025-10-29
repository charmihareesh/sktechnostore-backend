import mongoose from "mongoose";
import Product from "./models/Product.js";

mongoose
  .connect("mongodb://127.0.0.1:27017/sktechno", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ DB Connected"))
  .catch((err) => console.error(err));

const products = [
  {
    name: "Intel Core i5 10th Gen Processor",
    price: 15000,
    category: "Processor",
    stock: 10,
    description: "Powerful 10th Gen Intel CPU",
    image: "https://via.placeholder.com/200",
  },
  {
    name: "NVIDIA GTX 1660 Super",
    price: 25000,
    category: "Graphics Card",
    stock: 5,
    description: "6GB GDDR6 mid-range GPU",
    image: "https://via.placeholder.com/200",
  },
  {
    name: "ASUS TUF Gaming Motherboard",
    price: 12000,
    category: "Motherboard",
    stock: 7,
    description: "Supports Intel 10th Gen CPUs",
    image: "https://via.placeholder.com/200",
  },
];

async function seedDB() {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("✅ Sample Products Added!");
  mongoose.connection.close();
}

seedDB();
