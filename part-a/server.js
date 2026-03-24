//  Zeerostock Inventory Search API part A assignment
import fs from "fs";
import express from "express";
import path from "path";
const app = express();
const PORT = process.env.PORT || 3000; // Use env for privacy

const inventory = JSON.parse(fs.readFileSync("./data/inventory.json", "utf-8"));

app.use(express.json());
app.use(express.static("public"));

// Search end poient use to search data from inventory.json
app.get("/search", (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  // price validation
  const min =
    minPrice !== undefined && minPrice !== "" ? parseFloat(minPrice) : null;
  const max =
    maxPrice !== undefined && maxPrice !== "" ? parseFloat(maxPrice) : null;

  if (min !== null && isNaN(min)) {
    return res.status(400).json({ error: "minPrice must be a valid number" });
  }
  if (max !== null && isNaN(max)) {
    return res.status(400).json({ error: "maxPrice must be a valid number" });
  }
  if (min !== null && max !== null && min > max) {
    return res
      .status(400)
      .json({ error: "minPrice cannot be greater than maxPrice" });
  }

  let results = [...inventory];

  if (q && q.trim() !== "") {
    const keyword = q.trim().toLowerCase();
    results = results.filter((item) =>
      item.product_name.toLowerCase().includes(keyword),
    );
  }

  // exact category match
  if (category && category.trim() !== "") {
    const cat = category.trim().toLowerCase();
    results = results.filter((item) => item.category.toLowerCase() === cat);
  }

  // price range filters
  if (min !== null) {
    results = results.filter((item) => item.price >= min);
  }
  if (max !== null) {
    results = results.filter((item) => item.price <= max);
  }

  return res.json({
    count: results.length,
    results,
  });
});

// helper endpoint to get all category
app.get("/categories", (req, res) => {
  const cats = [...new Set(inventory.map((i) => i.category))].sort();
  res.json(cats);
});

// IF route not founda
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`\n  Zeerostock Search API`);
  console.log(`  Running Wesite index.html → http://localhost:${PORT}`);
  console.log(`  Check    → http://localhost:${PORT}/search?q=keyboard\n`);
});
