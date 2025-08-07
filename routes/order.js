const express = require('express');
const Order = require('../models/Order');
const Gig = require('../models/Gig');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth(['client']), async (req, res) => {
  try {
    const { gigId } = req.body;
    const gig = await Gig.findById(gigId);
    if (!gig) return res.status(404).json({ error: 'Gig not found' });
    const order = new Order({
      gigId,
      buyerId: req.user.id,
      sellerId: gig.userId,
      status: 'pending'
    });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', auth(), async (req, res) => {
  let filter = {};
  if (req.user.role === 'client') filter.buyerId = req.user.id;
  if (req.user.role === 'freelancer') filter.sellerId = req.user.id;
  const orders = await Order.find(filter).populate('gigId');
  res.json(orders);
});

router.put('/:id/status', auth(['freelancer']), async (req, res) => {
  const { status } = req.body;
  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, sellerId: req.user.id },
    { status },
    { new: true }
  );
  if (!order) return res.status(404).json({ error: 'Not found or unauthorized' });
  res.json(order);
});

module.exports = router; 