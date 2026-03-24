import express from "express";
import Supplier from "../models/Supplier.js";


const router = express.Router();

// POST /supplier
router.post("/", async (req, res) => {
  const { name, city } = req.body;

  if (!name || !city) {
    return res.status(400).json({ error: "name and city required" });
  }

  const supplier = await Supplier.create({ name, city });
  res.status(201).json(supplier);
});

// GET /supplier
router.get("/", async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: 1 });
  res.json(suppliers);
});

export default router;