import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  supplier_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Supplier",
    required: true,
  },
  product_name: { type: String, required: true },
  quantity: { type: Number, min: 0, required: true },
  price: { type: Number, min: 0.01, required: true },
}, { timestamps: true });

const Inventory = mongoose.models.Inventory || mongoose.model("Inventory", inventorySchema);

export default Inventory