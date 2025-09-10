import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ReportLostPerson from './components/ReportLostPerson';
import ReportFoundPerson from './components/ReportFoundPerson'; // ✅ NEW
import ReportLostItem from './components/ReportLostItem';
import ReportFoundItem from './components/ReportFoundItem';
import SearchResults from './components/SearchResults';
import AdminPanel from './components/AdminPanel';
import MapNavigation from './components/MapNavigation';
import Chatbot from './components/Chatbot';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import './index.css';

function AppContent() {
  const { user } = useAuth();
  
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/report-person" 
          element={user ? <ReportLostPerson /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/report-found-person"   // ✅ New route for found person
          element={user ? <ReportFoundPerson /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/report-found-item"   // ✅ New route for found item
          element={user ? <ReportFoundItem /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/report-item" 
          element={user ? <ReportLostItem /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/search" 
          element={user ? <SearchResults /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/admin" 
          element={user?.role === 'admin' ? <AdminPanel /> : <Navigate to="/dashboard" />} 
        />
        <Route 
          path="/map" 
          element={user ? <MapNavigation /> : <Navigate to="/login" />} 
        />
      </Routes>
      <Chatbot />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
            <AppContent />
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
