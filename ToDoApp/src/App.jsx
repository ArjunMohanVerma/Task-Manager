import React from 'react'
import './App.css'
import Todo from './components/Todo'
import Login from './components/Login'
import Signup from './components/Signup' 
import ProtectedRoute from './ProtectedRoutes.jsx';
import PublicRoute from './PublicRoutes.jsx';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />       {/* default route → login */}
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} /> {/* signup route */}
        <Route path="/home" element={<ProtectedRoute><Todo /></ProtectedRoute>} />     
      </Routes>
    </Router>
  )
}

export default App