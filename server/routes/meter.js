const express = require("express");
const router = express.Router();
const meterService = require("../services/meterService");
router.get("/live", (req, res) => {
  res.json({ success: true, data: meterService.getLiveMeterData() });
});
module.exports = router;
