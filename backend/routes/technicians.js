const router = require('express').Router();
let Technician = require('../models/technician.model');

router.route('/').get((req, res) => {
  Technician.find()
    .then(technicians => res.json(technicians))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').get((req, res) => {
  Technician.findById(req.params.id)
    .then(technician => res.json(technician))
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;