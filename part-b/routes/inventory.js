import express from "express";
import Inventory from "../models/Inventory.js";
import Supplier from "../models/Supplier.js";

const router = express.Router();

// POST /inventory
router.post("/", async (req, res) => {
  const { supplier_id, product_name, quantity, price } = req.body;

  // validation
  if (!supplier_id) {
    return res.status(400).json({ error: "supplier_id required" });
  }

  const supplier = await Supplier.findById(supplier_id);
  if (!supplier) {
    return res.status(400).json({ error: "Invalid supplier" });
  }

  if (!product_name) {
    return res.status(400).json({ error: "product_name required" });
  }

  if (quantity < 0) {
    return res.status(400).json({ error: "quantity >= 0" });
  }

  if (price <= 0) {
    return res.status(400).json({ error: "price > 0" });
  }

  const item = await Inventory.create({
    supplier_id,
    product_name,
    quantity,
    price,
  });

  res.status(201).json(item);
});

// Get /inventory
router.get("/", async (req, res) => {
  try {
    const data = await Inventory.aggregate([
      {
        $lookup: {
          from: "suppliers",
          localField: "supplier_id",
          foreignField: "_id",
          as: "supplier",
        },
      },
      { $unwind: "$supplier" },

      {
        $addFields: {
          total_value: { $multiply: ["$quantity", "$price"] },
        },
      },

      {
        $group: {
          _id: "$supplier._id",
          supplier_name: { $first: "$supplier.name" },
          city: { $first: "$supplier.city" },
          total_value: { $sum: "$total_value" },
          items: { $push: "$$ROOT" },
        },
      },

      { $sort: { total_value: -1 } },
    ]);

    res.json({ count: data.length, data });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;