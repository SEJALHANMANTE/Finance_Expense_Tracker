import express from "express";
import Transaction from "./transactionModel.js";
import { verifyToken } from "./middleware.js";

const router = express.Router();

// Get all transactions for logged-in user
router.get("/", verifyToken, async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new transaction
router.post("/", verifyToken, async (req, res) => {
  try {
    const newTransaction = new Transaction({ ...req.body, userId: req.user.id });
    await newTransaction.save();
    res.json(newTransaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a transaction
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ message: "Transaction deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// ✅ Update an existing transaction
router.put("/:id", async (req, res) => {
  try {
    const updated = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Transaction not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
export default router;
