import React, { useEffect, useState, useContext } from 'react';
import API from '../api/api';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import { CartContext } from '../context/CartContext';

export default function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    let mounted = true;
    API.get('/products')
      .then((res) => {
        if (mounted) setProducts(res.data || []);
      })
      .catch(console.error);
    return () => (mounted = false);
  }, []);

  return (
    <Container>
      <h2>Technology Products</h2>
      <Row className="g-3 mt-2">
        {products.map((p) => (
          <Col key={p._id} sm={6} md={4} lg={3}>
            <ProductCard product={p} onAdd={(prod) => addToCart(prod, 1)} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
