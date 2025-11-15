const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const externalRoutes = require("./src/routes/externalRoutes");

const app = express();

// --- MIDDLEWARE ---
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// --- DB CONNECTION ---
mongoose.connect("mongodb://127.0.0.1:27017/smartshop")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));

// --- ROUTES ---
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/external", externalRoutes);


// --- START ---
const PORT = 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
