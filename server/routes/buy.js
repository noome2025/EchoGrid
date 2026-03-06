const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth");
const Listing = require("../models/Listing");
const Transaction = require("../models/Transaction");
const User = require("../models/User");
router.post("/", auth, async (req, res) => {
  try {
    const { listingId, amount, paymentMethod } = req.body;
    // Validate input
    if (!listingId || !amount || amount <= 0) {
      return res.status(400).json({ msg: "Invalid listing ID or amount" });
    }
    // Find listing
    const listing = await Listing.findById(listingId);
    if (!listing || listing.status !== "active") {
      return res
        .status(400)
        .json({ msg: "Listing not available or already sold" });
    }
    // Find buyer and seller
    const buyer = await User.findById(req.user.id);
    const seller = await User.findById(listing.sellerId);
    if (!buyer || !seller) {
      return res.status(404).json({ msg: "User not found" });
    }
    // Check if buyer is trying to buy from themselves

    if (buyer._id.toString() === seller._id.toString()) {
      return res.status(400).json({ msg: "Cannot buy from yourself" });
    }

    if (buyer.role !== "consumer") {
      return res
        .status(403)
        .json({ msg: "Only consumers can purchase energy" });
    }

    const purchaseAmount = parseFloat(amount);

    // Validate purchase amount

    if (purchaseAmount > listing.energyAmount) {
      return res.status(400).json({
        msg: `Requested amount exceeds available energy. Available: ${listing.energyAmount} kWh`,
      });
    }

    if (purchaseAmount < (listing.minOrderQuantity || 0.1)) {
      return res.status(400).json({
        msg: `Minimum order quantity is ${listing.minOrderQuantity} kWh`,
      });
    }

    const totalAmount = purchaseAmount * listing.pricePerUnit;

    // Check wallet balance

    if (buyer.walletBalance < totalAmount) {
      return res.status(400).json({
        msg: `Insufficient wallet balance. Required: ${totalAmount}, Available: ${buyer.walletBalance}`,
      });
    }

    // Create transaction

    const newTx = new Transaction({
      buyerId: buyer._id,

      sellerId: seller._id,

      listingId: listing._id,

      energyAmount: purchaseAmount,

      pricePerUnit: listing.pricePerUnit,

      totalAmount: totalAmount,

      status: "completed",

      paymentMethod: paymentMethod || "SIMULATION",

      buyerUPI: buyer.upiId,

      sellerUPI: seller.upiId,

      completedAt: new Date(),
    });

    await newTx.save();

    // Update listing

    listing.energyAmount -= purchaseAmount;

    listing.sales += 1;

    listing.totalRevenue += totalAmount;

    listing.buyerCount =
      buyer.totalEnergyBought > 0 ? listing.buyerCount : listing.buyerCount + 1;

    if (listing.energyAmount <= 0.01) {
      listing.status = "sold";

      listing.energyAmount = 0;
    }

    await listing.save();

    // Update buyer wallet and stats

    buyer.walletBalance -= totalAmount;

    buyer.totalEnergyBought += purchaseAmount;

    buyer.totalTransactions += 1;

    await buyer.save();

    // Update seller wallet and stats

    seller.walletBalance += totalAmount;

    seller.totalEnergySold += purchaseAmount;

    seller.totalTransactions += 1;

    await seller.save();

    // Populate transaction details

    await newTx.populate("buyerId", "name email");

    await newTx.populate("sellerId", "name email");

    res.status(201).json({
      success: true,

      transaction: newTx,

      msg: "Simulated UPI Payment Successful! Energy purchased successfully.",

      buyerWalletBalance: buyer.walletBalance,

      sellerWalletBalance: seller.walletBalance,
    });
  } catch (err) {
    console.error("Purchase error:", err);

    res.status(500).json({ msg: "Transaction failed. Please try again." });
  }
});

// Get purchase history
router.get("/history", auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ buyerId: req.user.id })

      .populate("sellerId", "name email rating")

      .populate("listingId", "energyAmount type")

      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (err) {
    console.error("Get purchase history error:", err);

    res.status(500).json({ msg: "Failed to fetch purchase history" });
  }
});

module.exports = router;
