import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from 'react';

// ✅ import all components from "component" folder
import ViewPage from './component/ViewPage';
import BoardView from './component/BoardView';
import ListView from './component/ListView';
import CalendarView from './component/CalendarView';
import Login from './component/Login';
import Signup from './component/Signup';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
    setLoading(false);
  }, []);


  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };


  if (loading) return null;

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>

          {/*  Public Routes (Visible only if NOT logged in) */}
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/" />
              ) : (
                <Login onLogin={() => setIsAuthenticated(true)} />
              )
            }
          />
          <Route
            path="/signup"
            element={
              isAuthenticated ? (
                <Navigate to="/" />
              ) : (
                <Signup />
              )
            }
          />

          {/*  Protected Routes (Only visible when logged in) */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <ViewPage view={<ListView />} index={1} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/ListView"
            element={
              isAuthenticated ? (
                <ViewPage view={<ListView />} index={1} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/Board"
            element={
              isAuthenticated ? (
                <ViewPage view={<BoardView />} index={3} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route
            path="/Calendar"
            element={
              isAuthenticated ? (
                <ViewPage view={<CalendarView />} index={2} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/*  Default Route */}
          <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

