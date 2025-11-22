import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import API, { setAuthToken } from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');       // Store email input
  const [password, setPassword] = useState(''); // Store password input
  const nav = useNavigate();                    // For page navigation
  const [loading, setLoading] = useState(false);// Loading state during login

  // ----------------- LOGIN HANDLER -----------------
  const handle = async (e) => {
    e.preventDefault(); // Prevents page reload
    try {
      setLoading(true); // Show loading state

      // 🔹 Send login credentials to backend
      const res = await API.post('/auth/login', { email, password });

      // 🔹 Save token and user info locally
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      // 🔹 Apply the token globally to axios
      setAuthToken(res.data.token);

      // ✅ NEW: Trigger the Header to refresh immediately (show Logout, etc.)
      window.dispatchEvent(new Event('userUpdated'));

      // 🔹 Navigate to home page
      nav('/');
    } catch (err) {
      alert('Login failed: ' + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  // ----------------- RENDER FORM -----------------
  return (
    <Container style={{ maxWidth: '500px' }}>
      <h2>Login</h2>
      <Form onSubmit={handle}>
        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control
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

        <Button type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Login'}
        </Button>
      </Form>
    </Container>
  );
}
