const { validationResult } = require('express-validator');
const Customer = require('../models/Customer');

// Create customer
exports.createCustomer = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const newCustomer = new Customer({ ...req.body, owner: req.user.user.id });
    const customer = await newCustomer.save();
    res.json(customer);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Get all customers for user
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find({ owner: req.user.user.id }).sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Get single customer
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ msg: 'Not found' });
    if (customer.owner.toString() !== req.user.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    res.json(customer);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ msg: 'Not found' });
    if (customer.owner.toString() !== req.user.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    Object.assign(customer, req.body);
    await customer.save();
    res.json(customer);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

// Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ msg: 'Not found' });
    if (customer.owner.toString() !== req.user.user.id) return res.status(403).json({ msg: 'Unauthorized' });

    // Use deleteOne() instead of deprecated remove()
    await Customer.deleteOne({ _id: req.params.id });
    res.json({ msg: 'Customer removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};
