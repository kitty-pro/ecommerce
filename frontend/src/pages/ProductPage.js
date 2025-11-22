import React, { useEffect, useState, useContext } from 'react';
import API from '../api/api';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const nav = useNavigate();

  useEffect(() => {
    let mounted = true;
    API.get(`/products/${id}`)
      .then((r) => {
        if (mounted) setProduct(r.data);
      })
      .catch((err) => {
        console.error(err);
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!product) return <Container>Loading...</Container>;

  return (
    <Container>
      <div className="row">
        <div className="col-md-6">
          <img src={product.image || 'https://via.placeholder.com/600x400'} alt={product.title} className="img-fluid" />
        </div>
        <div className="col-md-6">
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <h4>₱{product.price}</h4>
          <p>Stock: {product.countInStock ?? 'N/A'}</p>
          <Button
            className="me-2"
            onClick={() => {
              addToCart(product, 1);
              nav('/cart');
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </Container>
  );
}
