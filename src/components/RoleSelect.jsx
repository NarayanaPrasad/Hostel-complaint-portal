import React from 'react';

export default function RoleSelect({ onSelect }) {
  return (
    <div className="center-screen">
      <div>
        <h2>Hostel Complaint Portal</h2>
        <p>Select your role to continue</p>
      </div>
      <div className="role-cards">
        <div className="role-card" onClick={() => onSelect('student')}>
          <div className="icon">🎓</div>
          <h3>Student</h3>
          <p>Submit &amp; track complaints</p>
        </div>
        <div className="role-card" onClick={() => onSelect('admin')}>
          <div className="icon">🛠️</div>
          <h3>Admin / Warden</h3>
          <p>Manage all complaints</p>
        </div>
      </div>
    </div>
  );
}
