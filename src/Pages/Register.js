import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registered, setRegistered] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const user = { username, email, password };
    localStorage.setItem('user', JSON.stringify(user));
    setRegistered(true);
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-gradient" style={{
      background: 'linear-gradient(120deg, #1D3557, #457B9D, #A8DADC)',
    }}>
      <Card
        className="p-4 px-5 rounded-5 shadow-lg border-0"
        style={{
          maxWidth: '500px',
          width: '100%',
          backgroundColor: '#F1FAEE',
        }}
      >
        <h2 className="text-center fw-bold mb-3" style={{ color: '#1D3557' }}>
          Create Account ✨
        </h2>

        {registered && <Alert variant="success" className="text-center">Registered successfully! Redirecting...</Alert>}

        <Form onSubmit={handleRegister}>
          <Form.Group controlId="username" className="mb-3">
            <Form.Label className="fw-semibold text-dark">Username</Form.Label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0"><FaUser /></span>
              <Form.Control
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border-start-0"
                required
              />
            </div>
          </Form.Group>

          <Form.Group controlId="email" className="mb-3">
            <Form.Label className="fw-semibold text-dark">Email</Form.Label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0"><FaEnvelope /></span>
              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-start-0"
                required
              />
            </div>
          </Form.Group>

          <Form.Group controlId="password" className="mb-4">
            <Form.Label className="fw-semibold text-dark">Password</Form.Label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0"><FaLock /></span>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-start-0"
                required
              />
            </div>
          </Form.Group>

          <Button
            type="submit"
            className="w-100 fw-bold py-2"
            style={{ backgroundColor: '#1D3557', borderColor: '#1D3557' }}
          >
            Register
          </Button>
        </Form>

        <p className="text-center mt-3 text-secondary">
          Already have an account?{' '}
          <span
            className="text-primary fw-semibold"
            role="button"
            onClick={() => navigate('/login')}
          >
            Login here
          </span>
        </p>
      </Card>
    </div>
  );
};

export default Register;

