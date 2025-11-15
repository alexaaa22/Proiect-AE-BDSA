const express = require("express");
const CartItem = require("../models/CartItem");
const { auth } = require("../middleware/authMiddleware");

const router = express.Router();

// GET cart items for current user
router.get("/", auth, async (req, res) => {
  const items = await CartItem.find({ userId: req.user.id }).populate("productId");
  res.json(items);
});

// ADD item
router.post("/", auth, async (req, res) => {
  const { productId, quantity } = req.body;

  // dacă există deja în coș, doar actualizăm cantitatea
  let item = await CartItem.findOne({ userId: req.user.id, productId });
  if (item) {
    item.quantity += quantity || 1;
    await item.save();
  } else {
    item = await CartItem.create({
      userId: req.user.id,
      productId,
      quantity: quantity || 1
    });
  }

  res.json(item);
});

// UPDATE quantity
router.put("/:id", auth, async (req, res) => {
  const { quantity } = req.body;
  const item = await CartItem.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    { quantity },
    { new: true }
  );
  res.json(item);
});

// DELETE item
router.delete("/:id", auth, async (req, res) => {
  await CartItem.deleteOne({ _id: req.params.id, userId: req.user.id });
  res.json({ message: "Removed from cart" });
});

module.exports = router;
