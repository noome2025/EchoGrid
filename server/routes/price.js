const express = require("express");
const router = express.Router();
const pricingService = require("../services/pricingService");
router.get("/current", (req, res) => {
  try {
    const pricingData = pricingService.calculatePrice();
    res.json({ success: true, data: pricingData });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});
module.exports = router;
