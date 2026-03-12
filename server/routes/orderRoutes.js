const crypto = require('crypto');
const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

router.post('/verify-and-save', async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      userId,
      products,
      totalAmount,
      shippingAddress,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !userId ||
      !Array.isArray(products) ||
      products.length === 0 ||
      !totalAmount ||
      !shippingAddress
    ) {
      return res.status(400).json({ message: 'Missing required fields.' });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: 'Payment signature verification failed.' });
    }

    const savedOrder = await Order.create({
      userId,
      products,
      totalAmount,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      paymentStatus: 'paid',
      shippingAddress,
      createdAt: new Date(),
    });

    return res.status(201).json({
      message: 'Order saved successfully.',
      order: savedOrder,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Unable to save order after payment.',
      error: error.message,
    });
  }
});

module.exports = router;
