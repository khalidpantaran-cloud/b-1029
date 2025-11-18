const express = require('express')
const { createCheckout, getAllOrder, updateOrderStatus, getUserOrders } = require('../controller/order.controller')
const { authenticate, authorizeRoles } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/createCheckout', authenticate, createCheckout)
router.get('/orders', authenticate, authorizeRoles('Admin'), getAllOrder)
router.get('/my-orders', authenticate, getUserOrders) // User can get their own orders
// Admin can update order status
router.put('/:id', authenticate, authorizeRoles('Admin'), updateOrderStatus)

module.exports = router;