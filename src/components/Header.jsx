import React from 'react';
import { useApp } from '../context/AppContext';

export default function Header({ darkMode, setDarkMode }) {
  const { user, role, logout, complaints } = useApp();
  if (!user) return null;

  const pendingCount = complaints.filter(c => c.status === 'Pending').length;
  const isAdmin = role === 'admin';
  const sub = isAdmin
    ? `${user.name} · Employee ID: ${user.empId}`
    : `${user.name} · ${user.regNo}`;

  return (
    <div className="header">
      <div className="header-left">
        <h1> Hostel Complaint Portal</h1>
        <p>{isAdmin ? 'Admin view' : 'Student view'} — {sub}</p>
      </div>
      <div className="header-right">
        {isAdmin && pendingCount > 0 && (
          <span className="pending-badge">{pendingCount} pending</span>
        )}
        <button
          className="btn btn-sm"
          onClick={() => {
            setDarkMode(d => !d);
            document.body.classList.toggle('dark');
          }}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button className="logout-btn" onClick={logout}>Log out</button>
      </div>
    </div>
  );
}
