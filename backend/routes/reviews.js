const router = require('express').Router();
let Review = require('../models/review.model');

router.route('/:technicianId').get((req, res) => {
  Review.find({ technicianId: req.params.technicianId })
    .then(reviews => res.json(reviews))
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;