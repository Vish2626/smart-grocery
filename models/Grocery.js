// Mongoose model: describes how a grocery item is stored in MongoDB
const mongoose = require("mongoose");

const grocerySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true, // removes extra spaces
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0.01, "Price must be greater than 0"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ["Fruits", "Vegetables", "Dairy", "Snacks", "Beverages", "Grains", "Other"],
        message: "Invalid category",
      },
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model("Grocery", grocerySchema);
