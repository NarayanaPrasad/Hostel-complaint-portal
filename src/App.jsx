import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import RoleSelect from './components/RoleSelect';
import StudentLogin from './components/StudentLogin';
import AdminLogin from './components/AdminLogin';
import Header from './components/Header';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import './index.css';

function AppInner() {
  const { user, role } = useApp();
  const [screen, setScreen] = useState('roleSelect'); // roleSelect | loginStudent | loginAdmin
  const [darkMode, setDarkMode] = useState(false);

  // Once logged in, role/user drives the view
  if (user && role === 'student') {
    return (
      <div className="app">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <StudentDashboard />
      </div>
    );
  }

  if (user && role === 'admin') {
    return (
      <div className="app">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        <AdminDashboard />
      </div>
    );
  }

  if (screen === 'loginStudent') {
    return <StudentLogin onBack={() => setScreen('roleSelect')} />;
  }

  if (screen === 'loginAdmin') {
    return <AdminLogin onBack={() => setScreen('roleSelect')} />;
  }

  return (
    <RoleSelect onSelect={role => setScreen(role === 'student' ? 'loginStudent' : 'loginAdmin')} />
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
