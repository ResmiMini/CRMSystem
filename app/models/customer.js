
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact_info: { email: String, phone: String },
  status: { type: String, enum: ["lead", "active", "inactive"], default: "lead" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Customer", customerSchema);
