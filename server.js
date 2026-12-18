// Entry point of the backend: starts Express and connects to MongoDB
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // loads values from the .env file

const groceryRoutes = require("./routes/groceryRoutes");

const app = express();

// Middlewares
app.use(cors());          // allows React (port 5173) to call this API (port 5000)
app.use(express.json());  // lets Express read JSON sent in request body

// Routes
app.use("/api/groceries", groceryRoutes);

// Test route
app.get("/", (req, res) => res.send("Grocery API is running..."));

// Connect to MongoDB, then start the server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.log("MongoDB connection error:", err.message));
