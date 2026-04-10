import React, { createContext, useContext, useState } from 'react';
import { initialComplaints, genId, todayStr } from '../data/seedData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [complaints, setComplaints] = useState(initialComplaints);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  function login(roleType, userInfo) {
    setRole(roleType);
    setUser(userInfo);
  }

  function logout() {
    setRole(null);
    setUser(null);
  }

  function addComplaint(data) {
    const newC = {
      id: genId(),
      studentName: user.name,
      regNo: user.regNo,
      email: user.email,
      block: data.block,
      roomNo: data.roomNo,
      category: data.category,
      urgency: data.urgency,
      description: data.description,
      status: 'Pending',
      remark: '',
      assignedTo: '',
      date: todayStr(),
      timeline: [{ status: 'Pending', date: todayStr() }],
      rating: null,
      feedback: '',
    };
    setComplaints(prev => [...prev, newC]);
    return newC.id;
  }

  function updateComplaint(id, changes) {
    setComplaints(prev => prev.map(c => {
      if (c.id !== id) return c;
      const updated = { ...c, ...changes };
      if (changes.status && changes.status !== c.status) {
        updated.timeline = [...c.timeline, { status: changes.status, date: todayStr() }];
      }
      return updated;
    }));
  }

  function deleteComplaint(id) {
    setComplaints(prev => prev.filter(c => c.id !== id));
  }

  function submitFeedback(id, rating, feedback) {
    setComplaints(prev => prev.map(c =>
      c.id === id ? { ...c, rating, feedback } : c
    ));
  }

  return (
    <AppContext.Provider value={{
      complaints, user, role,
      login, logout,
      addComplaint, updateComplaint, deleteComplaint, submitFeedback,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
