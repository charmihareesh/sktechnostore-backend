import Product from "../models/productModel.js";

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
};

// Add a product
export const addProduct = async (req, res) => {
  try {
    const { name, price, description, image, countInStock } = req.body;
    const product = new Product({ name, price, description, image, countInStock });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: "Error adding product" });
  }
};
