import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, URGENCIES, BLOCKS } from '../data/seedData';
import ConfirmDialog from '../components/ConfirmDialog';
import PrintSlip from '../components/PrintSlip';

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(n => (
        <span
          key={n}
          className={`star ${n <= (hover || value) ? 'filled' : ''}`}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(n)}
        >★</span>
      ))}
    </div>
  );
}

function FeedbackForm({ complaint, onSubmit, onCancel }) {
  const [rating, setRating] = useState(complaint.rating || 0);
  const [feedback, setFeedback] = useState(complaint.feedback || '');

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Rate this resolution — {complaint.id}</h3>
        <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>
          How satisfied are you with how your complaint was handled?
        </p>
        <StarRating value={rating} onChange={setRating} />
        <div className="form-group" style={{ marginTop: 12 }}>
          <label>Feedback (optional)</label>
          <textarea
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            placeholder="Tell us how we can improve..."
          />
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onCancel}>Cancel</button>
          <button
            className="btn btn-primary"
            onClick={() => rating > 0 && onSubmit(rating, feedback)}
            disabled={rating === 0}
          >
            Submit feedback
          </button>
        </div>
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  const { complaints, user, addComplaint, deleteComplaint, submitFeedback } = useApp();
  const [tab, setTab] = useState('submit');
  const [form, setForm] = useState({ block: 'A', roomNo: '', category: 'Electricity', urgency: 'Low', description: '' });
  const [successMsg, setSuccessMsg] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [printing, setPrinting] = useState(null);
  const [search, setSearch] = useState('');

  const mine = complaints.filter(c => c.regNo === user.regNo);
  const filtered = mine.filter(c =>
    search === '' ||
    c.id.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase())
  );

  function handle(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function submit() {
    if (!form.roomNo.trim() || !form.description.trim()) {
      alert('Please fill in Room Number and Description.');
      return;
    }
    const id = addComplaint(form);
    setSuccessMsg(`Complaint ${id} submitted successfully!`);
    setForm({ block: 'A', roomNo: '', category: 'Electricity', urgency: 'Low', description: '' });
    setTab('history');
    setTimeout(() => setSuccessMsg(''), 4000);
  }

  function statusClass(s) {
    if (s === 'In Progress') return 'inprogress';
    return s.toLowerCase();
  }

  return (
    <div className="main">
      {successMsg && <div className="success-banner">{successMsg}</div>}

      <div className="tabs">
        <button className={`tab ${tab === 'submit' ? 'active' : ''}`} onClick={() => setTab('submit')}>
          Submit complaint
        </button>
        <button className={`tab ${tab === 'history' ? 'active' : ''}`} onClick={() => setTab('history')}>
          My complaints ({mine.length})
        </button>
      </div>

      {tab === 'submit' && (
        <div className="card">
          <p className="section-title">New complaint</p>
          <div className="form-row">
            <div className="form-group">
              <label>Block</label>
              <select name="block" value={form.block} onChange={handle}>
                {BLOCKS.map(b => <option key={b} value={b}>Block {b}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Room number</label>
              <input name="roomNo" value={form.roomNo} onChange={handle} placeholder="e.g. 204" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handle}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Urgency</label>
              <select name="urgency" value={form.urgency} onChange={handle}>
                {URGENCIES.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handle}
              placeholder="Describe the issue in detail..."
            />
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" onClick={submit}>Submit complaint</button>
          </div>
        </div>
      )}

      {tab === 'history' && (
        <>
          <div className="filters" style={{ marginBottom: 16 }}>
            <input
              placeholder="Search by ID or keyword..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ minWidth: 240 }}
            />
          </div>

          {filtered.length === 0 ? (
            <div className="empty">No complaints found.</div>
          ) : (
            filtered.slice().reverse().map(c => (
              <div key={c.id} className="complaint-card">
                <div className="complaint-card-header">
                  <div className="complaint-card-header-left">
                    <strong style={{ fontSize: 14 }}>{c.category}</strong>
                    <span className={`badge badge-${c.urgency.toLowerCase()}`}>{c.urgency}</span>
                  </div>
                  <span className={`badge badge-${statusClass(c.status)}`}>{c.status}</span>
                </div>

                <div className="complaint-desc">{c.description}</div>

                <div className="complaint-meta">
                  <span>Block {c.block}, Room {c.roomNo}</span>
                  <span>{c.id}</span>
                  <span>{c.date}</span>
                </div>

                {c.assignedTo && (
                  <div className="complaint-assigned">👷 Assigned to: {c.assignedTo}</div>
                )}

                {c.remark && (
                  <div className="complaint-remark">Admin note: {c.remark}</div>
                )}

                {/* Timeline */}
                {c.timeline.length > 0 && (
                  <div className="timeline" style={{ marginTop: 10 }}>
                    {c.timeline.map((t, i) => (
                      <div key={i} className="timeline-item">
                        <div className="timeline-dot" />
                        <span style={{ fontWeight: 500, fontSize: 12 }}>{t.status}</span>
                        <span style={{ color: '#94a3b8', fontSize: 12 }}>— {t.date}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Rating (if resolved) */}
                {c.status === 'Resolved' && (
                  <div style={{ marginTop: 10 }}>
                    {c.rating ? (
                      <div style={{ fontSize: 13, color: '#64748b' }}>
                        Your rating: {'★'.repeat(c.rating)}{'☆'.repeat(5 - c.rating)} — {c.feedback || 'No comment'}
                      </div>
                    ) : (
                      <button className="btn btn-sm" onClick={() => setFeedback(c)}>
                        ⭐ Rate this resolution
                      </button>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button className="btn btn-sm" onClick={() => setPrinting(c)}> Print slip</button>
                  {c.status === 'Pending' && (
                    <button className="btn btn-sm btn-danger" onClick={() => setDeleting(c.id)}>
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </>
      )}

      {deleting && (
        <ConfirmDialog
          message="Are you sure you want to delete this complaint? This cannot be undone."
          onConfirm={() => { deleteComplaint(deleting); setDeleting(null); }}
          onCancel={() => setDeleting(null)}
        />
      )}

      {feedback && (
        <FeedbackForm
          complaint={feedback}
          onSubmit={(rating, fb) => { submitFeedback(feedback.id, rating, fb); setFeedback(null); }}
          onCancel={() => setFeedback(null)}
        />
      )}

      {printing && (
        <PrintSlip complaint={printing} onClose={() => setPrinting(null)} />
      )}
    </div>
  );
}
