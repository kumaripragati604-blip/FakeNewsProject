import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// --- PAGE 1: HOME PAGE (to check news) ---
function HomePage() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const checkNews = () => {
    if (text === '') {
      alert('Please enter text');
      return;
    }

    axios.post('http://localhost:5000/api/analyze', { text: text })
      .then((res) => {
        setResult(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert('Server is not running');
      });
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '700px' }}>
      <div className="card p-4 shadow-sm mb-4">
        <h4>Check News Content</h4>
        <textarea
          className="form-control mb-3"
          rows="5"
          placeholder="Paste news text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        <button className="btn btn-primary w-100" onClick={checkNews}>
          Verify
        </button>
      </div>

      {result != null ? (
        <div className="card p-4 shadow-sm border-primary">
          <h4>Result: {result.status}</h4>
          <p className="mb-1"><strong>Score:</strong> {result.final_score} / 100</p>
          <p className="mb-1"><strong>Details:</strong></p>
          <ul>
            {result.analysis_details.length > 0 ? (
              result.analysis_details.map((item, index) => (
                <li key={index} className="text-danger">{item}</li>
              ))
            ) : (
              <li className="text-success">No bad words found</li>
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

// --- PAGE 2: HISTORY PAGE ( for Database ) ---
function HistoryPage() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/history')
      .then((res) => {
        setHistory(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container mt-4" style={{ maxWidth: '700px' }}>
      <h3 className="mb-4">Past Verifications</h3>
      <div className="card p-4 shadow-sm">
        {history.length === 0 ? <p>No history found.</p> : null}
        
        {history.map((item, index) => (
          <div key={index} className="border-bottom p-2 mb-2 bg-light">
            <p className="mb-1"><strong>Text:</strong> {item.text}</p>
            <p className="mb-0">
              <strong>Status:</strong> {item.status} | <strong>Score:</strong> {item.score}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- PAGE 3: ABOUT PAGE (to explain project) ---
function AboutPage() {
  return (
    <div className="container mt-4" style={{ maxWidth: '700px' }}>
      <div className="card p-4 shadow-sm">
        <h3>About This Project</h3>
        <hr />
        <p>This is a rule-based Fake News Verification System built using the MERN Stack (React.js, Node.js, Express, MongoDB).</p>
        <h5>How it works:</h5>
        <ul>
          <li><strong>Text Length:</strong> Short text without context loses score.</li>
          <li><strong>Keyword Matching:</strong> Words like "shocking", "viral", and "fake" reduce credibility.</li>
          <li><strong>Punctuation:</strong> Too many exclamation marks (!!) indicate sensationalism.</li>
        </ul>
        <p className="mt-3 text-muted">Developed for Major Project submission.</p>
      </div>
    </div>
  );
}

// --- MAIN APP COMPONENT (Navbar aur Routing set karne ke liye) ---
function App() {
  return (
    <Router>
      <div>
        {/* Simple Navigation Bar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container">
            <Link className="navbar-brand" to="/">Fake News Verifier</Link>
            <div className="navbar-nav">
              <Link className="nav-link" to="/">Home</Link>
              <Link className="nav-link" to="/history">History</Link>
              <Link className="nav-link" to="/about">About</Link>
            </div>
          </div>
        </nav>

        {/*here pages will change */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;