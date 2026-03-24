# Zeerostock – Part A: Inventory Search API + UI

## API Reference

### `GET /search`

Search inventory with any combination of filters.

| Query Param | Type   | Description                             |
|-------------|--------|---------------------------------------  |
| `q`         | string | Product name (partial, case-insensitive)|
| `category`  | string | Exact category match (case-insensitive) |
| `minPrice`  | number | Minimum price (inclusive)               |
| `maxPrice`  | number | Maximum price (inclusive)               |

**Examples:**
```
GET /search                              → returns all 14 items
GET /search?q=keyboard                   → partial name match
GET /search?category=Electronics         → category filter
GET /search?minPrice=500&maxPrice=2000   → price range
GET /search?q=gloves&category=Industrial → combined filters
```


### `GET /categories`

Returns all distinct categories from inventory — used by the frontend dropdown.

---

## Search Logic Explained

1. **No filters** → returns entire inventory (all 14 records).
2. **`q` filter** → uses `String.includes()` after converting both sides to lowercase. Runs in O(n) over all records.
3. **`category`** → exact match after lowercasing both sides.
4. **Price filters** → numeric comparison after `parseFloat()`. Handles NaN gracefully.
5. **Combining filters** → each filter is applied sequentially on the same `results` array, so they AND together naturally.

---

## Edge Cases Handled

| Scenario | Behavior |
|---|---|
| Empty `q` (blank string) | Treated as "no filter" — returns all |
| `minPrice > maxPrice` | Returns 400 with clear error message |
| `minPrice = "abc"` | Returns 400: "must be a valid number" |
| No matches | Returns `{ count: 0, results: [] }` and UI shows "No results found" |
| Unknown routes | Returns 404 JSON |

---

## Data Source

Static JSON file at `data/inventory.json` — 14 surplus inventory records across 5 categories:
- Electronics, Furniture, Office Supplies, Industrial, Clothing


## Run Project

```bash
npm install
npm start