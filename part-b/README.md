# Zeerostock – Inventory Database API

This project is a backend API for managing suppliers and their inventory.  
Suppliers can list products, and inventory is grouped and sorted based on total value.

---

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)

---

## Database Schema

### Supplier
- _id
- name (String, required)
- city (String, required)

### Inventory
- _id
- supplier_id (ObjectId → Supplier)
- product_name (String, required)
- quantity (Number, ≥ 0)
- price (Number, > 0)

### Relationship
- One Supplier → Many Inventory Items

---

## API Endpoints

### POST /supplier
Create a new supplier

### POST /inventory
Add inventory item (must belong to valid supplier)

### GET /inventory
Returns inventory grouped by supplier  
Sorted by total inventory value (quantity × price)

---

## Validation Rules
- supplier_id must be valid
- quantity ≥ 0
- price > 0

---

## Why MongoDB (NoSQL)
MongoDB is flexible and allows easy handling of relationships using ObjectId references.  
Aggregation pipeline makes it efficient to perform grouping and calculations like total inventory value.

---

## Optimization Suggestion
Add index on `supplier_id` in Inventory collection to improve query performance, especially for aggregation and lookups.

---

## Run Project

```bash
npm install
npm start