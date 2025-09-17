import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const styles = {
    header: {
      backgroundColor: '#2c3e50',
      padding: '15px 30px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: '#fff',
    },
    logo: {
      fontSize: '24px',
      fontWeight: 'bold',
    },
    navList: {
      listStyle: 'none',
      display: 'flex',
      gap: '20px',
      margin: 0,
      padding: 0,
    },
    link: {
      color: '#fff',
      textDecoration: 'none',
      fontWeight: '500',
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.logo}>Quiz App</div>
      <nav>
        <ul style={styles.navList}>
          <li><Link to="/" style={styles.link}>Home</Link></li>
          <li><Link to="/quiz" style={styles.link}>Quiz</Link></li>
          <li><Link to="/results" style={styles.link}>Results</Link></li>
          <li><Link to="/login" style={styles.link}>Login</Link></li>
          <li><Link to="/admin" style={styles.link}>Admin</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
