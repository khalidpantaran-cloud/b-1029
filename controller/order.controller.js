const Order = require('../models/order.model')

const createCheckout = async (req, res) => {
    const { name, email, phone, address, total, items } = req.body;

    try{
        if (!name || typeof total === "undefined") {
            return res.status(400).json({ error: "Missing required fields: name and total" });
        }

        const newOrder = new Order({ name, email, phone, address, total, items });
        const saved = await newOrder.save();

        res.status(201).json({
            status: 'success',
            saved
        })

    }
    catch(err){
         console.error("Error saving order:", err);
        return res.status(500).json({ status: 'failed', error: "Failed to save order" });
    }
}

const getAllOrder = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        console.error("Error fetching orders:", err);
        res.status(500).json({ error: "Failed to fetch orders" });
    }
}

// Add: update order status (Admin only)
const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'Missing status in request body' });
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    order.status = status;
    await order.save();
    res.json({ success: true, order });
  } catch (err) {
    console.error('Error updating order status:', err);
    res.status(500).json({ error: 'Failed to update order status' });
  }
}

// Get orders for the authenticated user
const getUserOrders = async (req, res) => {
  try {
    const userEmail = req.user.email; // Get email from authenticated user
    const orders = await Order.find({ email: userEmail }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Error fetching user orders:', err);
    res.status(500).json({ error: 'Failed to fetch user orders' });
  }
}

module.exports = {
    createCheckout,
    getAllOrder,
    updateOrderStatus,
    getUserOrders
}