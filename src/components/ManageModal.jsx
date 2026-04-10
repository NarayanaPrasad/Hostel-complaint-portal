import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { STATUSES, STAFF_LIST } from '../data/seedData';

export default function ManageModal({ complaint, onClose }) {
  const { updateComplaint } = useApp();
  const [status, setStatus] = useState(complaint.status);
  const [remark, setRemark] = useState(complaint.remark);
  const [assignedTo, setAssignedTo] = useState(complaint.assignedTo);

  function save() {
    updateComplaint(complaint.id, { status, remark, assignedTo });
    onClose();
  }

  const urgencyClass = complaint.urgency.toLowerCase();
  const statusClass = complaint.status === 'In Progress' ? 'inprogress' : complaint.status.toLowerCase();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Manage complaint — {complaint.id}</h3>

        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 14, lineHeight: 1.7 }}>
          <strong style={{ color: '#1a1a2e' }}>{complaint.studentName}</strong> · {complaint.regNo}<br />
          Block {complaint.block}, Room {complaint.roomNo} · {complaint.category} ·{' '}
          <span className={`badge badge-${urgencyClass}`}>{complaint.urgency}</span>
        </div>

        <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, fontSize: 13, color: '#475569', marginBottom: 16, lineHeight: 1.5 }}>
          {complaint.description}
        </div>

        <div className="form-group">
          <label>Update status</label>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Assign to staff</label>
          <select value={assignedTo} onChange={e => setAssignedTo(e.target.value)}>
            <option value="">— Unassigned —</option>
            {STAFF_LIST.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Admin remark</label>
          <textarea
            value={remark}
            onChange={e => setRemark(e.target.value)}
            placeholder="Leave a note visible to the student..."
          />
        </div>

        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 14, marginTop: 4 }}>
          <p style={{ fontSize: 12, color: '#64748b', marginBottom: 8, fontWeight: 600 }}>Status timeline</p>
          {complaint.timeline.map((t, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" />
              <span style={{ fontWeight: 500 }}>{t.status}</span>
              <span style={{ color: '#94a3b8' }}>— {t.date}</span>
            </div>
          ))}
        </div>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={save}>Save changes</button>
        </div>
      </div>
    </div>
  );
}
