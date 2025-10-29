import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      id: String,
      name: String,
      price: Number,
      image: String,
      quantity: Number,
    },
  ],
  customer: {
    name: String,
    email: String,
    address: String,
    city: String,
    zip: String,
  },
  paymentMethod: { type: String, default: "COD" },
  total: Number,
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order", orderSchema);
export default Order;
