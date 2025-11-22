import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Header() {
  const [user, setUser] = useState(null); // Stores the current logged-in user
  const navigate = useNavigate();

  // 🔄 Function to load user from localStorage
  const loadUser = () => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser)); // If user exists, save to state
      } else {
        setUser(null); // If not, clear state
      }
    } catch (err) {
      console.error('Error loading user:', err);
      setUser(null);
    }
  };

  // ✅ Run once when component mounts
  useEffect(() => {
    loadUser(); // Load user on first render

    // ✅ Listen for changes in localStorage (e.g. login/logout in another tab)
    window.addEventListener('storage', loadUser);

    // ✅ Custom event for login/register (same tab)
    window.addEventListener('userUpdated', loadUser);

    // Cleanup listeners on component unmount
    return () => {
      window.removeEventListener('storage', loadUser);
      window.removeEventListener('userUpdated', loadUser);
    };
  }, []);

  // 🚪 Logout handler
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    // Notify any open tabs (and this one) to refresh user info
    window.dispatchEvent(new Event('userUpdated'));
    navigate('/login');
  };

  // ------------------- RENDER NAVBAR -------------------
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        {/* Brand / Logo */}
        <Navbar.Brand
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer' }}
        >
          🛒 My E-Commerce
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          {/* LEFT SIDE LINKS */}
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate('/products')}>Products</Nav.Link>

            {/* Customer-only link */}
            {user && user.role === 'customer' && (
              <Nav.Link onClick={() => navigate('/orders')}>My Orders</Nav.Link>
            )}

            {/* Admin-only link */}
            {user && user.role === 'admin' && (
              <Nav.Link onClick={() => navigate('/admin')}>Admin Dashboard</Nav.Link>
            )}

            {/* Always visible */}
            <Nav.Link onClick={() => navigate('/cart')}>Cart</Nav.Link>
          </Nav>

          {/* RIGHT SIDE LINKS */}
          <Nav>
            {user ? (
              // ✅ Logged-in user dropdown
              <NavDropdown
                title={user.name || 'Account'}
                id="user-nav-dropdown"
                align="end"
              >
                <NavDropdown.Item disabled>
                  Role: {user.role ? user.role.toUpperCase() : 'N/A'}
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            ) : (
              // 👤 Show Login/Register for guests
              <>
                <Nav.Link onClick={() => navigate('/login')}>Login</Nav.Link>
                <Nav.Link onClick={() => navigate('/register')}>Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
