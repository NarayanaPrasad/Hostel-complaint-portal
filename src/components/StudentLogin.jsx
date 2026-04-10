import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function StudentLogin({ onBack }) {
  const { login } = useApp();
  const [form, setForm] = useState({ name: '', regNo: '', email: '' });
  const [error, setError] = useState('');

  function handle(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function submit() {
    if (!form.name.trim() || !form.regNo.trim() || !form.email.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (!form.email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    login('student', { name: form.name.trim(), regNo: form.regNo.trim(), email: form.email.trim() });
  }

  return (
    <div className="center-screen">
      <div className="login-card">
        <h2>Student login</h2>
        <p className="sub">Enter your details to continue</p>
        {error && <div className="error-msg">{error}</div>}
        <div className="form-group">
          <label>Full name</label>
          <input name="name" value={form.name} onChange={handle} placeholder="e.g. Ravi Kumar" />
        </div>
        <div className="form-group">
          <label>Registration number</label>
          <input name="regNo" value={form.regNo} onChange={handle} placeholder="e.g. RA2011003010001" />
        </div>
        <div className="form-group">
          <label>Email address</label>
          <input name="email" type="email" value={form.email} onChange={handle} placeholder="e.g. ravi@srmist.edu.in" />
        </div>
        <button className="btn btn-primary btn-full" onClick={submit}>Continue</button>
        <span className="back-link" onClick={onBack}>← Back</span>
      </div>
    </div>
  );
}
