import React, { useState } from 'react';
import Results from './Results';
import Register from './Register';
import { Container, Card, Button, ProgressBar } from 'react-bootstrap';

const questions = [
  {
    question: "What is the capital of India?",
    options: ["Delhi", "Mumbai", "Hyderabad", "Kolkata"],
    answer: "Delhi",
  },
  {
    question: "Which language is used for web development?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: "HTML",
  },
  {
    question: "Who is the founder of Microsoft?",
    options: ["Elon Musk", "Steve Jobs", "Bill Gates", "Jeff Bezos"],
    answer: "Bill Gates",
  },
];

const Quiz = () => {
  const [currentQn, setCurrentQn] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState('');

  const handleOptionClick = (option) => {
    setSelected(option);
    if (option === questions[currentQn].answer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelected('');
    if (currentQn + 1 < questions.length) {
      setCurrentQn(currentQn + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <Container className="py-5">
      {!showResult ? (
        <Card className="p-4 shadow-lg">
          <h4 className="mb-3">Question {currentQn + 1} of {questions.length}</h4>
          <ProgressBar now={((currentQn + 1) / questions.length) * 100} className="mb-3" />
          <h5>{questions[currentQn].question}</h5>
          {questions[currentQn].options.map((option, idx) => (
            <Button
              key={idx}
              variant={selected === option ? "primary" : "outline-primary"}
              onClick={() => handleOptionClick(option)}
              className="d-block w-100 my-2"
              disabled={!!selected}
            >
              {option}
            </Button>
          ))}
          {selected && (
            <Button variant="success" onClick={handleNext} className="mt-3">
              Next
            </Button>
          )}
        </Card>
      ) : (
        <Card className="p-4 text-center shadow-lg">
          <h3 className="mb-3">Quiz Completed!</h3>
          <h4>Your Score: {score} / {questions.length}</h4>
          <Button variant="primary" className="mt-3" onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </Card>
      )}
    </Container>
  );
};

export default Quiz;
