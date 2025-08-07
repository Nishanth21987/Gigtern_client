const express = require('express');
const Review = require('../models/Review');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth(['client']), async (req, res) => {
  try {
    const { gigId, rating, comment } = req.body;
    const review = new Review({
      gigId,
      userId: req.user.id,
      rating,
      comment
    });
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/:gigId', async (req, res) => {
  const reviews = await Review.find({ gigId: req.params.gigId }).populate('userId', 'username');
  res.json(reviews);
});

module.exports = router; 