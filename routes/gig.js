const express = require('express');
const Gig = require('../models/Gig');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth(['freelancer']), async (req, res) => {
  try {
    const gig = new Gig({ ...req.body, userId: req.user.id });
    await gig.save();
    res.status(201).json(gig);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', async (req, res) => {
  const { category, search } = req.query;
  let filter = {};
  if (category) filter.category = category;
  if (search) filter.title = { $regex: search, $options: 'i' };
  const gigs = await Gig.find(filter).populate('userId', 'username');
  res.json(gigs);
});

router.get('/:id', async (req, res) => {
  const gig = await Gig.findById(req.params.id).populate('userId', 'username');
  if (!gig) return res.status(404).json({ error: 'Not found' });
  res.json(gig);
});

router.put('/:id', auth(['freelancer']), async (req, res) => {
  const gig = await Gig.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  if (!gig) return res.status(404).json({ error: 'Not found or unauthorized' });
  res.json(gig);
});

router.delete('/:id', auth(['freelancer']), async (req, res) => {
  const gig = await Gig.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!gig) return res.status(404).json({ error: 'Not found or unauthorized' });
  res.json({ message: 'Deleted' });
});

module.exports = router; 