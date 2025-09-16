
import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';

function MainPage() {
  React.useEffect(() => {
    const token = window.localStorage.getItem('authToken');
    if (!token) {
      window.location.href = '/login';
    }
  }, []);



  return (
    <>
      {/*Added main-bg and main-card for improved layout and style --- */}
      <div className="main-bg"> 
        <div className="main-card"> 
          <h1 style={{ marginBottom: 24, color: '#3f51b5', letterSpacing: 1 }}>Discussion Board</h1>
          <button className="main-btn" onClick={() => window.location.href = '/register'}>Register</button>
          <button className="main-btn" onClick={() => window.location.href = '/login'}>Login</button>
          <button className="main-btn" style={{ background: '#bbb', color: '#222' }} onClick={() => window.location.href = '/'}>Cancel</button>
          {/*Added button to open like/dislike demo page --- */}
          <button className="main-btn" style={{ background: '#388e3c', color: '#fff', marginTop: 16 }}
            onClick={() => window.open('http://localhost:5000/like-dislike.html', '_blank')}
          >React</button>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<MainPage />} />
      </Routes>
    </Router>
  );
}

export default App;
