import React, { useContext, useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import API, { setAuthToken } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function CheckoutPage() {
  const { cart, clearCart } = useContext(CartContext);
  const [address, setAddress] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const total = cart.reduce((s, i) => {
    const price = i.price ?? i.product?.price ?? 0;
    const qty = i.qty ?? 1;
    return s + price * qty;
  }, 0);

  const handlePlace = async () => {
    try {
      if (!cart.length) return alert('Cart is empty.');
      setLoading(true);
      const token = localStorage.getItem('token');
      if (token) setAuthToken(token);
      // Normalize items to { product: id, qty, price }
      const items = cart.map((i) => {
        const productId = typeof i.product === 'string' ? i.product : i.product?._id;
        return { product: productId, qty: i.qty ?? 1, price: i.price ?? i.product?.price ?? 0 };
      });

      const payload = { items, total, shippingAddress: address };

      // Many backends expect `items` + `total` — adjust to your backend if different
      const res = await API.post('/orders', payload);

      clearCart();
      alert('Order placed (dummy). Order ID: ' + (res.data?._id || 'N/A'));
      nav('/'); // go home after placing
    } catch (err) {
      console.error(err);
      alert('Error placing order. Make sure you are logged in. ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <h2>Checkout</h2>
      <Form>
        <Form.Group className="mb-2">
          <Form.Label>Address</Form.Label>
          <Form.Control value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>City</Form.Label>
          <Form.Control value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Postal Code</Form.Label>
          <Form.Control value={address.postalCode} onChange={(e) => setAddress({ ...address, postalCode: e.target.value })} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Country</Form.Label>
          <Form.Control value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} />
        </Form.Group>

        <h4>Total: ₱{total.toFixed(2)}</h4>
        <Button onClick={handlePlace} disabled={cart.length === 0 || loading}>
          {loading ? 'Placing...' : 'Place Order (Dummy)'}
        </Button>
      </Form>
    </Container>
  );
}
