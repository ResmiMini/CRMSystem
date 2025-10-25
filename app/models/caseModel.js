const mongoose = require('mongoose');

const caseSchema = mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  priority: { type: String, enum: ['low','medium','high'], default: 'medium' },
  status: { type: String, default: 'open' }
}, { timestamps: true });

module.exports = mongoose.model('Case', caseSchema);
