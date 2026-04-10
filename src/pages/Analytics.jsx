import React from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/seedData';

const STATUS_COLORS = {
  'Pending': '#f59e0b',
  'In Progress': '#3b82f6',
  'Resolved': '#22c55e',
};

const CAT_COLORS = ['#6366f1','#ec4899','#14b8a6','#f97316','#8b5cf6','#06b6d4'];

export default function Analytics() {
  const { complaints } = useApp();
  const total = complaints.length || 1;

  const byStatus = {
    'Pending': complaints.filter(c => c.status === 'Pending').length,
    'In Progress': complaints.filter(c => c.status === 'In Progress').length,
    'Resolved': complaints.filter(c => c.status === 'Resolved').length,
  };

  const byCategory = CATEGORIES.map(cat => ({
    label: cat,
    count: complaints.filter(c => c.category === cat).length,
  })).sort((a, b) => b.count - a.count);

  const maxCat = Math.max(...byCategory.map(c => c.count), 1);

  const byUrgency = ['High', 'Medium', 'Low'].map(u => ({
    label: u,
    count: complaints.filter(c => c.urgency === u).length,
  }));

  const maxUrg = Math.max(...byUrgency.map(u => u.count), 1);

  const urgColors = { High: '#ef4444', Medium: '#f59e0b', Low: '#22c55e' };

  return (
    <div>
      <p className="section-title">Analytics</p>

      <div className="analytics-grid">
        {/* Status donut (simple bar version) */}
        <div className="card">
          <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Complaints by status</p>
          <div className="bar-chart">
            {Object.entries(byStatus).map(([s, count]) => (
              <div key={s} className="bar-row">
                <div className="bar-label">{s}</div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(count / total) * 100}%`,
                      background: STATUS_COLORS[s],
                    }}
                  />
                </div>
                <div className="bar-count">{count}</div>
              </div>
            ))}
          </div>
          <div className="donut-legend" style={{ marginTop: 14 }}>
            {Object.entries(byStatus).map(([s, count]) => (
              <div key={s} className="legend-item">
                <div className="legend-dot" style={{ background: STATUS_COLORS[s] }} />
                <span style={{ fontSize: 13 }}>{s}</span>
                <span style={{ marginLeft: 'auto', fontSize: 13, color: '#64748b' }}>
                  {total > 0 ? Math.round((count / total) * 100) : 0}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* By urgency */}
        <div className="card">
          <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Complaints by urgency</p>
          <div className="bar-chart">
            {byUrgency.map(({ label, count }) => (
              <div key={label} className="bar-row">
                <div className="bar-label">{label}</div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(count / maxUrg) * 100}%`,
                      background: urgColors[label],
                    }}
                  />
                </div>
                <div className="bar-count">{count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* By category */}
      <div className="card">
        <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Complaints by category</p>
        <div className="bar-chart">
          {byCategory.map(({ label, count }, i) => (
            <div key={label} className="bar-row">
              <div className="bar-label">{label}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(count / maxCat) * 100}%`,
                    background: CAT_COLORS[i % CAT_COLORS.length],
                  }}
                />
              </div>
              <div className="bar-count">{count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolution rate */}
      <div className="card">
        <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 8 }}>Resolution rate</p>
        <p style={{ fontSize: 32, fontWeight: 700, color: '#16a34a' }}>
          {total > 0 ? Math.round((byStatus['Resolved'] / total) * 100) : 0}%
        </p>
        <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
          {byStatus['Resolved']} out of {total} complaints resolved
        </p>
      </div>
    </div>
  );
}
