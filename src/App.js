import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { DataProvider } from './contexts/DataContext';
import Users from './pages/Users';
import Products from './pages/Products';
import './App.css';

function App() {
  return (
    <Router>
      <DataProvider>
        <div className="App">
          <nav className="navbar">
            <div className="nav-container">
              <div className="nav-brand">Data Table App</div>
              <div className="nav-links">
                <Link to="/users" className="nav-link">Users</Link>
                <Link to="/products" className="nav-link">Products</Link>
              </div>
            </div>
          </nav>

          <div className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/users" replace />} />
              <Route path="/users" element={<Users />} />
              <Route path="/products" element={<Products />} />
            </Routes>
          </div>
        </div>
      </DataProvider>
    </Router>
  );
}

export default App;
