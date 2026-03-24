/**
 * Zeerostock – Inventory Database API
 * Part B Assignment
 * 
 * Endpoints:
 *   POST /supplier   → create supplier
 *   POST /inventory  → add inventory item 
 *   GET  /inventory  → grouped by supplier, sorted by total value
 */

import express from "express";
import connectDB from "./db/db.js"

import supplierRoutes from "./routes/suppliers.js";
import inventoryRoutes from "./routes/inventory.js";

const app = express();
const PORT = 4000;

app.use(express.json());

await connectDB();

app.use("/supplier", supplierRoutes);
app.use("/inventory", inventoryRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Zeerostock Mongo API running" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});