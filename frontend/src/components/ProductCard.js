import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAdd }) {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={product.image || 'https://via.placeholder.com/300x200?text=Tech'} style={{objectFit: 'cover', height: 180}}/>
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.title}</Card.Title>
        <Card.Text className="flex-grow-1">{product.description?.substring(0, 80)}</Card.Text>
        <div className="d-flex justify-content-between align-items-center">
          <div className="fs-5">₱{product.price}</div>
          <div>
            <Button as={Link} to={`/product/${product._id}`} variant="outline-primary" size="sm" className="me-2">View</Button>
            <Button variant="primary" size="sm" onClick={() => onAdd(product)}>Add</Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
