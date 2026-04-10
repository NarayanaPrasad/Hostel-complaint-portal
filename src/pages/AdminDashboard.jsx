import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, URGENCIES, STATUSES, BLOCKS } from '../data/seedData';
import { exportToCSV } from '../utils/exportCSV';
import ManageModal from '../components/ManageModal';
import ConfirmDialog from '../components/ConfirmDialog';
import Analytics from './Analytics';

export default function AdminDashboard() {
  const { complaints, deleteComplaint } = useApp();
  const [tab, setTab] = useState('complaints');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterUrgency, setFilterUrgency] = useState('All');
  const [filterBlock, setFilterBlock] = useState('All');
  const [sortUrgency, setSortUrgency] = useState(false);
  const [managing, setManaging] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [search, setSearch] = useState('');

  const pending   = complaints.filter(c => c.status === 'Pending').length;
  const inprog    = complaints.filter(c => c.status === 'In Progress').length;
  const resolved  = complaints.filter(c => c.status === 'Resolved').length;

  const URGENCY_ORDER = { High: 0, Medium: 1, Low: 2 };

  let filtered = complaints.filter(c =>
    (filterStatus === 'All' || c.status === filterStatus) &&
    (filterCategory === 'All' || c.category === filterCategory) &&
    (filterUrgency === 'All' || c.urgency === filterUrgency) &&
    (filterBlock === 'All' || c.block === filterBlock) &&
    (search === '' ||
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.studentName.toLowerCase().includes(search.toLowerCase()) ||
      c.regNo.toLowerCase().includes(search.toLowerCase()))
  );

  if (sortUrgency) {
    filtered = [...filtered].sort((a, b) => URGENCY_ORDER[a.urgency] - URGENCY_ORDER[b.urgency]);
  }

  function statusClass(s) {
    if (s === 'In Progress') return 'inprogress';
    return s.toLowerCase();
  }

  return (
    <div className="main">
      <div className="stats-bar">
        <div className="stat-card">
          <div className="label">Total</div>
          <div className="value">{complaints.length}</div>
        </div>
        <div className="stat-card pending">
          <div className="label">Pending</div>
          <div className="value">{pending}</div>
        </div>
        <div className="stat-card inprog">
          <div className="label">In Progress</div>
          <div className="value">{inprog}</div>
        </div>
        <div className="stat-card resolved">
          <div className="label">Resolved</div>
          <div className="value">{resolved}</div>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'complaints' ? 'active' : ''}`} onClick={() => setTab('complaints')}>
          Complaints
        </button>
        <button className={`tab ${tab === 'analytics' ? 'active' : ''}`} onClick={() => setTab('analytics')}>
          Analytics
        </button>
      </div>

      {tab === 'analytics' && <Analytics />}

      {tab === 'complaints' && (
        <>
          <div className="filters">
            <input
              placeholder="Search by ID, name, reg no..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ minWidth: 220 }}
            />
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="All">All statuses</option>
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
              <option value="All">All categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={filterUrgency} onChange={e => setFilterUrgency(e.target.value)}>
              <option value="All">All urgencies</option>
              {URGENCIES.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
            <select value={filterBlock} onChange={e => setFilterBlock(e.target.value)}>
              <option value="All">All blocks</option>
              {BLOCKS.map(b => <option key={b} value={b}>Block {b}</option>)}
            </select>
            <div className="filters-right">
              <button
                className={`btn btn-sm ${sortUrgency ? 'btn-primary' : ''}`}
                onClick={() => setSortUrgency(s => !s)}
              >
                {sortUrgency ? '↑ Urgency on' : '↑ Sort by urgency'}
              </button>
              <button
                className="btn btn-sm btn-success"
                onClick={() => exportToCSV(filtered)}
              >
                ⬇ Export CSV
              </button>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style={{ width: 75 }}>ID</th>
                  <th style={{ width: 120 }}>Student</th>
                  <th style={{ width: 90 }}>Location</th>
                  <th style={{ width: 95 }}>Category</th>
                  <th style={{ width: 70 }}>Urgency</th>
                  <th style={{ width: 95 }}>Status</th>
                  <th style={{ width: 130 }}>Assigned to</th>
                  <th style={{ width: 80 }}>Date</th>
                  <th style={{ width: 110 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={9} className="empty">No complaints match your filters</td></tr>
                ) : filtered.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontSize: 11, color: '#94a3b8' }}>{c.id}</td>
                    <td>{c.studentName}</td>
                    <td>Blk {c.block}-{c.roomNo}</td>
                    <td>{c.category}</td>
                    <td><span className={`badge badge-${c.urgency.toLowerCase()}`}>{c.urgency}</span></td>
                    <td><span className={`badge badge-${statusClass(c.status)}`}>{c.status}</span></td>
                    <td style={{ fontSize: 12, color: '#64748b' }}>{c.assignedTo || '—'}</td>
                    <td style={{ fontSize: 12, color: '#94a3b8' }}>{c.date}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-sm" onClick={() => setManaging(c)}>Manage</button>
                        <button className="btn btn-sm btn-danger" onClick={() => setDeleting(c.id)}>✕</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {managing && (
        <ManageModal complaint={managing} onClose={() => setManaging(null)} />
      )}

      {deleting && (
        <ConfirmDialog
          message="This will permanently delete the complaint. This action cannot be undone."
          onConfirm={() => { deleteComplaint(deleting); setDeleting(null); }}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
