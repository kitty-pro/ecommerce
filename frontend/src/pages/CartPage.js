import React, { useContext } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const nav = useNavigate();

  // support two shapes:
  // 1) { product: 'id', title, price, qty }
  // 2) { product: { _id, title, ... }, price, qty }
  const total = cart.reduce((s, i) => {
    const price = i.price ?? (i.product?.price ?? 0);
    const qty = i.qty ?? 1;
    return s + price * qty;
  }, 0);

  return (
    <Container>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>No items</p>
      ) : (
        <>
          <Table bordered responsive>
            <thead>
              <tr>
                <th>Title</th>
                <th>Qty</th>
                <th>Price</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((i) => {
                const productId = typeof i.product === 'string' ? i.product : i.product?._id;
                const title = i.title ?? i.product?.title ?? 'Product';
                const price = i.price ?? i.product?.price ?? 0;
                return (
                  <tr key={productId || Math.random()}>
                    <td>{title}</td>
                    <td>{i.qty}</td>
                    <td>₱{(price * 1).toFixed(2)}</td>
                    <td>
                      <Button size="sm" variant="danger" onClick={() => removeFromCart(productId)}>
                        Remove
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>

          <h4>Total: ₱{total.toFixed(2)}</h4>
          <Button onClick={() => nav('/checkout')} className="me-2">
            Proceed to Checkout
          </Button>
          <Button variant="secondary" onClick={() => clearCart()}>
            Clear
          </Button>
        </>
      )}
    </Container>
  );
}
