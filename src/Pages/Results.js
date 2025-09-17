import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Results = () => {
  const location = useLocation();
  const { score = 0, total = 0 } = location.state || {};

  const percentage = Math.round((score / total) * 100);
  const message =
    percentage === 100
      ? " Perfect! You're a genius!"
      : percentage >= 70
      ? "Great job!"
      : percentage >= 40
      ? "Good effort! Keep practicing."
      : "Don't give up! Try again.";

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg text-center p-5" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 className="text-success fw-bold mb-3">Quiz Completed!</h2>

        <h4 className="mb-2">Your Score:</h4>
        <p className="display-4 fw-bold text-primary">{score} / {total}</p>

        <p className="lead mt-3">{message}</p>

        <div className="mt-4">
          <Link to="/" className="btn btn-outline-primary me-3"> Go Home</Link>
          <Link to="/quiz" className="btn btn-success"> Try Again</Link>
        </div>

      </div>
    </div>
  );
};

export default Results;
