export const CATEGORIES = ['Electricity', 'Plumbing', 'Cleanliness', 'Furniture', 'Internet', 'Other'];
export const URGENCIES = ['Low', 'Medium', 'High'];
export const STATUSES = ['Pending', 'In Progress', 'Resolved'];
export const BLOCKS = 'ABCDEFGHJKLMNPQRST'.split('');
export const STAFF_LIST = [
  'Electrician Ramu', 'Electrician Suresh',
  'Plumber Anand', 'Plumber Vikram',
  'Cleaner Murugan', 'Cleaner Selvam',
  'Carpenter Babu', 'IT Support Dinesh',
  'Warden Mr. Krishnan',
];

let _counter = 6;
export function genId() {
  return 'CMP' + String(_counter++).padStart(3, '0');
}
export function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export const initialComplaints = [
  {
    id: 'CMP001', studentName: 'Ravi Kumar', regNo: 'RA2011003010001',
    email: 'ravi@example.com', block: 'B', roomNo: '204',
    category: 'Plumbing', urgency: 'High',
    description: 'Tap has been leaking for 2 days. Floor is always wet.',
    status: 'In Progress', remark: 'Plumber scheduled for tomorrow.',
    assignedTo: 'Plumber Anand', date: '2026-04-08',
    timeline: [
      { status: 'Pending', date: '2026-04-08' },
      { status: 'In Progress', date: '2026-04-09' },
    ],
    rating: null, feedback: '',
  },
  {
    id: 'CMP002', studentName: 'Priya Nair', regNo: 'RA2011003010002',
    email: 'priya@example.com', block: 'A', roomNo: '110',
    category: 'Electricity', urgency: 'High',
    description: 'One plug point is sparking. Very dangerous.',
    status: 'Pending', remark: '', assignedTo: '', date: '2026-04-09',
    timeline: [{ status: 'Pending', date: '2026-04-09' }],
    rating: null, feedback: '',
  },
  {
    id: 'CMP003', studentName: 'Arjun Sharma', regNo: 'RA2011003010003',
    email: 'arjun@example.com', block: 'C', roomNo: '312',
    category: 'Internet', urgency: 'Medium',
    description: 'Wi-Fi is very slow in my room. Barely usable.',
    status: 'Resolved', remark: 'Router replaced. Issue fixed.',
    assignedTo: 'IT Support Dinesh', date: '2026-04-07',
    timeline: [
      { status: 'Pending', date: '2026-04-07' },
      { status: 'In Progress', date: '2026-04-08' },
      { status: 'Resolved', date: '2026-04-09' },
    ],
    rating: 4, feedback: 'Fixed quickly, thank you!',
  },
  {
    id: 'CMP004', studentName: 'Sneha Rao', regNo: 'RA2011003010004',
    email: 'sneha@example.com', block: 'B', roomNo: '205',
    category: 'Cleanliness', urgency: 'Low',
    description: 'Common bathroom not cleaned since 3 days.',
    status: 'Pending', remark: '', assignedTo: '', date: '2026-04-10',
    timeline: [{ status: 'Pending', date: '2026-04-10' }],
    rating: null, feedback: '',
  },
  {
    id: 'CMP005', studentName: 'Karthik M', regNo: 'RA2011003010005',
    email: 'karthik@example.com', block: 'D', roomNo: '101',
    category: 'Furniture', urgency: 'Medium',
    description: 'Study table leg is broken. Cannot use it properly.',
    status: 'Pending', remark: '', assignedTo: '', date: '2026-04-10',
    timeline: [{ status: 'Pending', date: '2026-04-10' }],
    rating: null, feedback: '',
  },
];
