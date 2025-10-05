const express = require('express');
const { check } = require('express-validator');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const customerController = require('../controllers/customerController');

router.post(
  '/',
  [
    auth,
    check('name', 'Name required').notEmpty(),
    check('email', 'Valid email').isEmail(),
  ],
  customerController.createCustomer
);

router.get('/', auth, customerController.getCustomers);
router.get('/:id', auth, customerController.getCustomerById);
router.put('/:id', auth, customerController.updateCustomer);
router.delete('/:id', auth, customerController.deleteCustomer);

module.exports = router;
