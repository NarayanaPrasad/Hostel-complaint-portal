import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AdminLogin({ onBack }) {
  const { login } = useApp();
  const [form, setForm] = useState({ name: '', empId: '' });
  const [error, setError] = useState('');

  function handle(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function submit() {
    if (!form.name.trim() || !form.empId.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    login('admin', { name: form.name.trim(), empId: form.empId.trim() });
  }

  return (
    <div className="center-screen">
      <div className="login-card">
        <h2>Admin / Warden login</h2>
        <p className="sub">Enter your credentials to continue</p>
        {error && <div className="error-msg">{error}</div>}
        <div className="form-group">
          <label>Full name</label>
          <input name="name" value={form.name} onChange={handle} placeholder="e.g. Dr. Suresh Kumar" />
        </div>
        <div className="form-group">
          <label>Employee ID</label>
          <input name="empId" value={form.empId} onChange={handle} placeholder="e.g. EMP10045" />
        </div>
        <button className="btn btn-primary btn-full" onClick={submit}>Continue</button>
        <span className="back-link" onClick={onBack}>← Back</span>
      </div>
    </div>
  );
}
