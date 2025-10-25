
const Case = require('../models/caseModel');

exports.createCase = async (req, res, next) => {
  try {
    const newCase = await Case.create(req.body);
    res.status(201).json(newCase);
  } catch (err) {
    next(err);
  }
};

exports.updateCase = async (req, res, next) => {
  try {
    const updatedCase = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedCase);
  } catch (err) {
    next(err);
  }
};
