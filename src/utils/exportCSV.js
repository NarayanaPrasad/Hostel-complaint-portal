export function exportToCSV(complaints) {
  const headers = [
    'ID', 'Student Name', 'Reg No', 'Email',
    'Block', 'Room No', 'Category', 'Urgency',
    'Status', 'Assigned To', 'Description', 'Remark', 'Date',
  ];

  const rows = complaints.map(c => [
    c.id, c.studentName, c.regNo, c.email,
    `Block ${c.block}`, c.roomNo, c.category, c.urgency,
    c.status, c.assignedTo || 'Unassigned',
    `"${c.description.replace(/"/g, '""')}"`,
    `"${c.remark.replace(/"/g, '""')}"`,
    c.date,
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `hostel_complaints_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
