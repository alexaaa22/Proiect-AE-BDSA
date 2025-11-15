const express = require("express");
const axios = require("axios");
const router = express.Router();

// Exemplu de integrare cu un serviciu extern legat de cosmetice
router.get("/fragrances", async (req, res) => {
  try {
    const response = await axios.get(
      "https://fakestoreapi.com/products/category/women's clothing"
    );

    // Mapezi produsele externe ca „parfumuri recomandate / cosmetice asociate”
    const mapped = response.data.map((item) => ({
      externalId: item.id,
      title: item.title,
      description: item.description,
      price: item.price,
      image: item.image,
      source: "FakeStoreAPI - external"
    }));

    res.json(mapped);
  } catch (err) {
    console.error("External API error:", err.message);
    res.status(500).json({ message: "Nu s-au putut încărca produsele externe." });
  }
});

module.exports = router;
