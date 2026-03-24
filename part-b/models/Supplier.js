import mongoose from "mongoose";

const supplierSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
}, { timestamps: true });

const Supplier = mongoose.models.Supplier ||  mongoose.model("Supplier", supplierSchema);

export default Supplier