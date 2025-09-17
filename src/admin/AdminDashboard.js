import React, { useEffect, useState } from 'react';
import { Table, Button, Container, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [questions, setQuestions] = useState([]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('quizQuestions')) || [];
    setQuestions(saved);
  }, []);

  const handleDelete = (index) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;

    const updated = [...questions];
    updated.splice(index, 1);
    localStorage.setItem('quizQuestions', JSON.stringify(updated));
    setQuestions(updated);
    setMessage('Question deleted successfully.');
    setTimeout(() => setMessage(''), 2000);
  };

  return (
    <Container className="my-5">
      <Card className="shadow p-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="text-primary">Admin Dashboard</h2>
          <Button variant="success" onClick={() => navigate('/admin/add')}>
             Add Question
          </Button>
        </div>

        {message && <Alert variant="success">{message}</Alert>}

        {questions.length === 0 ? (
          <Alert variant="info">No questions added yet.</Alert>
        ) : (
          <div className="table-responsive">
            <Table striped bordered hover>
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Question</th>
                  <th>Options</th>
                  <th>Answer</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{q.question}</td>
                    <td>
                      <ul className="mb-0 ps-3">
                        {q.options.map((opt, idx) => (
                          <li key={idx}>{opt}</li>
                        ))}
                      </ul>
                    </td>
                    <td>{q.answer}</td>
                    <td>{q.category}</td>
                    <td>{q.difficulty}</td>
                    <td>
                      <Button
                        variant="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => navigate(`/admin/edit/${index}`)}
                      >
                        ✏️ Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(index)}
                      >
                        🗑 Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Card>
    </Container>
  );
};

export default AdminDashboard;
