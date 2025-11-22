import React, { useEffect, useState } from 'react';
import API, { setAuthToken } from '../api/api';
import { Container, Table, Button, Form, Modal } from 'react-bootstrap';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    price: 0,
    image: '',
    brand: '',
    stock: 0,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setAuthToken(token);
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/products');
      setProducts(res.data || []);
    } catch (err) {
      alert('Unable to load products.');
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      const payload = {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        brand: form.brand,
        stock: Number(form.stock),
        images: [form.image],
      };

      if (editing) {
        await API.put(`/products/${editing._id}`, payload);
      } else {
        await API.post('/products', payload);
      }

      setShow(false);
      setEditing(null);

      setForm({
        title: '',
        description: '',
        price: 0,
        image: '',
        brand: '',
        stock: 0,
      });

      fetchProducts();
    } catch (err) {
      alert('Save failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (p) => {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description,
      price: p.price,
      image: p.images ? p.images[0] : '',
      brand: p.brand,
      stock: p.stock,
    });
    setShow(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    await API.delete(`/products/${id}`);
    fetchProducts();
  };

  return (
    <Container>
      <h2>Admin Dashboard</h2>

      <Button className="mb-3" onClick={() => {
        setEditing(null);
        setForm({ title: '', description: '', price: 0, image: '', brand: '', stock: 0 });
        setShow(true);
      }}>
        Add Product
      </Button>

      <Table bordered>
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Stock</th>
            <th width={180}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id}>
              <td>{p.title}</td>
              <td>₱{p.price}</td>
              <td>{p.stock}</td>
              <td>
                <Button size="sm" onClick={() => handleEdit(p)} className="me-2">Edit</Button>
                <Button size="sm" variant="danger" onClick={() => handleDelete(p._id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editing ? 'Edit Product' : 'Add Product'}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className='mb-2'>
              <Form.Label>Title</Form.Label>
              <Form.Control value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})}/>
            </Form.Group>

            <Form.Group className='mb-2'>
              <Form.Label>Description</Form.Label>
              <Form.Control value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})}/>
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" value={form.price} onChange={(e)=>setForm({...form,price:e.target.value})}/>
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Image URL</Form.Label>
              <Form.Control value={form.image} onChange={(e)=>setForm({...form,image:e.target.value})}/>
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Brand</Form.Label>
              <Form.Control value={form.brand} onChange={(e)=>setForm({...form,brand:e.target.value})}/>
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Stock</Form.Label>
              <Form.Control type="number" value={form.stock} onChange={(e)=>setForm({...form,stock:e.target.value})}/>
            </Form.Group>

          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Cancel</Button>
          <Button onClick={handleSave} disabled={loading}>{editing ? 'Save' : 'Create'}</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
