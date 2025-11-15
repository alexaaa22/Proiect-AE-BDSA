const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const CartItem = require("../models/CartItem");
const auth = require("../middleware/authMiddleware");

// CREATE Order
router.post("/", auth, async (req, res) => {
  try {
    // 1. Coșul actual
    const cartItems = await CartItem.find({ userId: req.user.userId }).populate("productId");

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Coșul este gol." });
    }

    // 2. Convertim CartItem -> OrderItem
    const orderItems = cartItems.map(item => ({
      productId: item.productId._id,
      title: item.productId.title,
      price: item.productId.price,
      quantity: item.quantity,
      image: item.productId.image
    }));

    // 3. Calcul total
    const total = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

    // 4. Creare comandă
    const order = await Order.create({
      userId: req.user.userId,
      items: orderItems,
      total
    });

    // 5. Golire coș
    await CartItem.deleteMany({ userId: req.user.userId });

    res.json({ message: "Comanda a fost trimisă!", order });
  } catch (err) {
    res.status(500).json({ message: "Eroare la salvarea comenzii." });
  }
});

// GET Orders ale userului
router.get("/", auth, async (req, res) => {
  const orders = await Order.find({ userId: req.user.userId }).sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;
