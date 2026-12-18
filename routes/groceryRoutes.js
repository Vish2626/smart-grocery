// All REST API routes for grocery items (CRUD)
const express = require("express");
const router = express.Router();
const Grocery = require("../models/Grocery");

// Simple validation helper used by POST and PUT
function validateItem(body) {
  const { name, quantity, price, category } = body;
  if (!name || name.trim() === "") return "Item name cannot be empty";
  if (!quantity || isNaN(quantity) || Number(quantity) <= 0)
    return "Quantity must be a positive number";
  if (!price || isNaN(price) || Number(price) <= 0)
    return "Price must be a positive number";
  if (!category) return "Please select a category";
  return null; // null means no error
}

// GET /api/groceries  -> get all items (newest first)
router.get("/", async (req, res) => {
  try {
    const items = await Grocery.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Server error while fetching items" });
  }
});

// POST /api/groceries  -> add a new item
router.post("/", async (req, res) => {
  const error = validateItem(req.body);
  if (error) return res.status(400).json({ message: error });

  try {
    const newItem = await Grocery.create(req.body);
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/groceries/:id  -> update an item
router.put("/:id", async (req, res) => {
  const error = validateItem(req.body);
  if (error) return res.status(400).json({ message: error });

  try {
    const updated = await Grocery.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return the updated document
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Item not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/groceries/:id  -> delete an item
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Grocery.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Item not found" });
    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: "Invalid item id" });
  }
});

module.exports = router;
