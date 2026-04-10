import React from 'react';

export default function PrintSlip({ complaint, onClose }) {
  function handlePrint() {
    window.print();
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Complaint slip — {complaint.id}</h3>
        <div className="print-slip">
          <h4> Hostel Complaint Portal — Complaint Slip</h4>
          <div><strong>Complaint ID:</strong> {complaint.id}</div>
          <div><strong>Date:</strong> {complaint.date}</div>
          <div><strong>Student Name:</strong> {complaint.studentName}</div>
          <div><strong>Reg No:</strong> {complaint.regNo}</div>
          <div><strong>Email:</strong> {complaint.email}</div>
          <div><strong>Location:</strong> Block {complaint.block}, Room {complaint.roomNo}</div>
          <div><strong>Category:</strong> {complaint.category}</div>
          <div><strong>Urgency:</strong> {complaint.urgency}</div>
          <div><strong>Status:</strong> {complaint.status}</div>
          {complaint.assignedTo && <div><strong>Assigned To:</strong> {complaint.assignedTo}</div>}
          <div style={{ marginTop: 10 }}><strong>Description:</strong><br />{complaint.description}</div>
          {complaint.remark && <div style={{ marginTop: 8 }}><strong>Admin Remark:</strong><br />{complaint.remark}</div>}
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={handlePrint}> Print</button>
        </div>
      </div>
    </div>
  );
}
