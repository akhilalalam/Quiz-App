import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { FaUser, FaLock } from 'react-icons/fa';

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    // Admin login check
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isLoggedIn', true);
      navigate('/admin'); // Must match Routing.js path
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{ background: 'linear-gradient(to right, #6a11cb, #2575fc)' }}
    >
      <Card className="p-4 rounded-4 shadow-lg glass text-white" style={{ maxWidth: '400px', width: '100%', backdropFilter: 'blur(10px)', backgroundColor: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255,255,255,0.2)' }}>
        <h2 className="text-center mb-4 fw-bold">Welcome Back 👋</h2>

        {error && <Alert variant="danger" className="text-center">{error}</Alert>}

        <Form onSubmit={handleLogin}>
          <Form.Group controlId="username" className="mb-3">
            <Form.Label className="fw-semibold">Username</Form.Label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-white text-white">
                <FaUser />
              </span>
              <Form.Control
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-transparent text-white border-white"
                required
              />
            </div>
          </Form.Group>

          <Form.Group controlId="password" className="mb-4">
            <Form.Label className="fw-semibold">Password</Form.Label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-white text-white">
                <FaLock />
              </span>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-transparent text-white border-white"
                required
              />
            </div>
          </Form.Group>

          <Button type="submit" className="w-100 fw-bold btn-light text-primary shadow-sm">
            Login
          </Button>
        </Form>

        <p className="text-center mt-3">
          <small>
            Don’t have an account?{' '}
            <span className="text-warning fw-semibold" role="button" onClick={() => navigate('/register')}>
              Register here
            </span>
          </small>
        </p>
      </Card>
    </div>
  );
};

export default Login;
