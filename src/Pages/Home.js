import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page text-center py-5 bg-light">
      <div className="container">
        <div className="mb-4">
          <h1 className="display-4 fw-bold">Welcome to the Ultimate Quiz Challenge!</h1>
          <p className="lead">Test your knowledge, challenge yourself, and track your results instantly.</p>
        </div>

        <img
          src="https://img.freepik.com/free-vector/quiz-time-neon-sign_1262-19629.jpg"
          alt="Quiz Banner"
          className="img-fluid rounded shadow mb-4"
          style={{ maxHeight: '300px' }}
        />

        <div>
          <Link to="/quiz" className="btn btn-primary btn-lg mx-2">
            Start Quiz
          </Link>
          <Link to="/login" className="btn btn-outline-secondary btn-lg mx-2">
            Admin Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
