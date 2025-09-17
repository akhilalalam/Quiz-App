import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './Pages/Home';
import Quiz from './Pages/Quiz';
import Results from './Pages/Results'; 
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Register from './Pages/Register';
import NotFound from './Pages/NotFound';

import AdminDashboard from './admin/AdminDashboard';
import AddQuestion from './admin/AddQuestion';
import EditQuestion from './admin/EditQuestion';

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/results" element={<Results />} /> 
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/register" element={<Register />} />

      {/* Admin routes */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/add" element={<AddQuestion />} />
      <Route path="/admin/edit/:id" element={<EditQuestion />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default Routing;
