import express from 'express';
import Order from '../models/Order.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
  const { orderItems, shippingAddress, totalPrice } = req.body;
  if (!orderItems || orderItems.length === 0) return res.status(400).json({ message: 'No items' });
  const order = new Order({ user: req.user._id, orderItems, shippingAddress, totalPrice });
  await order.save();
  res.status(201).json(order);
});

router.get('/myorders', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('orderItems.product', 'title');
  res.json(orders);
});

router.get('/', protect, admin, async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email');
  res.json(orders);
});

export default router;
