const express = require('express')
const { createCheckout, getAllOrder, updateOrderStatus } = require('../controller/order.controller')
const { authenticate, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/createCheckout', authenticate, createCheckout)
router.get('/orders', authenticate, authorizeRoles('Admin'), getAllOrder)
// Admin can update order status
router.put('/:id', authenticate, authorizeRoles('Admin'), updateOrderStatus)

module.exports = router;