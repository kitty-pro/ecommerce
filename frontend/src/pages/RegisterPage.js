import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import API, { setAuthToken } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // backend typically uses 'customer' and 'admin'
  const [role, setRole] = useState('customer');

  const nav = useNavigate();

  // ----------------- REGISTER HANDLER -----------------
  const handle = async (e) => {
    e.preventDefault(); // prevent page reload
    try {
      // 🔹 Send registration data to backend
      const res = await API.post('/auth/register', { name, email, password, role });

      // 🔹 Save user and token in localStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      // 🔹 Apply token to axios header
      setAuthToken(res.data.token);

      // ✅ NEW: Tell Header to refresh user state immediately
      window.dispatchEvent(new Event('userUpdated'));

      // 🔹 Redirect to homepage (or wherever you like)
      nav('/');
    } catch (err) {
      alert('Register failed: ' + (err.response?.data?.message || err.message));
    }
  };

  // ----------------- RENDER FORM -----------------
  return (
    <Container style={{ maxWidth: '500px' }}>
      <h2 className="mb-3">Register</h2>
      <Form onSubmit={handle}>
        <Form.Group className="mb-2">
          <Form.Label>Name</Form.Label>
          <Form.Control
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-2">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Account Type</Form.Label>
          <Form.Select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit" className="mt-1">
          Register
        </Button>
      </Form>
    </Container>
  );
}
