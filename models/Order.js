const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  gigId:    { type: mongoose.Schema.Types.ObjectId, ref: 'Gig', required: true },
  buyerId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status:   { type: String, enum: ['pending', 'in_progress', 'delivered', 'completed'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema); 