import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';

const EditQuestion = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('quizQuestions')) || [];
    if (saved[id]) {
      setQuestion(saved[id].question);
      setOptions(saved[id].options);
      setAnswer(saved[id].answer);
      setCategory(saved[id].category);
      setDifficulty(saved[id].difficulty);
    }
  }, [id]);

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem('quizQuestions')) || [];
    saved[id] = { question, options, answer, category, difficulty };
    localStorage.setItem('quizQuestions', JSON.stringify(saved));
    navigate('/admin');
  };

  return (
    <Container className="my-5">
      <Card className="shadow p-4">
        <h2 className="text-primary mb-3">Edit Question</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Question</Form.Label>
            <Form.Control
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
            />
          </Form.Group>

          {options.map((opt, idx) => (
            <Form.Group className="mb-3" key={idx}>
              <Form.Label>Option {idx + 1}</Form.Label>
              <Form.Control
                type="text"
                value={opt}
                onChange={(e) => handleOptionChange(idx, e.target.value)}
                required
              />
            </Form.Group>
          ))}

          <Form.Group className="mb-3">
            <Form.Label>Answer</Form.Label>
            <Form.Control
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Difficulty</Form.Label>
            <Form.Select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </Form.Select>
          </Form.Group>

          <Button variant="warning" type="submit">
            ✏️ Update Question
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default EditQuestion;
