const Case = require("../models/case");

exports.getAllCases = async (req, res) => {
  const cases = await Case.find().populate("customer_id assigned_to", "name username");
  res.json(cases);
};

exports.createCase = async (req, res) => {
  const newCase = await Case.create(req.body);
  res.status(201).json(newCase);
};

exports.updateCase = async (req, res) => {
  const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};
