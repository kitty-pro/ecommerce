import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  orderItems: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      title: String,
      qty: Number,
      price: Number
    }
  ],
  shippingAddress: {
    address: String,
    city: String,
    postalCode: String,
    country: String
  },
  totalPrice: Number,
  isPaid: { type: Boolean, default: false },
  paidAt: Date
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
