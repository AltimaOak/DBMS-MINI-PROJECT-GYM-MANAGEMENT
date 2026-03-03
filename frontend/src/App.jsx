import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [view, setView] = useState('dashboard');
  const [members, setMembers] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [editingMember, setEditingMember] = useState(null);
  const [showAddForm, setShowAddForm] = useState(null); // 'member', 'trainer', 'payment'
  const [newMember, setNewMember] = useState({ name: '', age: '', phone: '', DOB: '' });
  const [newTrainer, setNewTrainer] = useState({ name: '', specialization: '', experience: '' });
  const [newPayment, setNewPayment] = useState({ member_id: '', amount: '', payment_date: '', payment_mode: 'Cash', upi_id: '', receipt_no: '' });
  const [workoutPlans, setWorkoutPlans] = useState([]);
  const [newWorkoutPlan, setNewWorkoutPlan] = useState({ plan_name: '', difficulty_level: 'Easy' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const memRes = await fetch('http://localhost:5000/api/members');
      const membersData = await memRes.json();
      setMembers(membersData);

      const trainRes = await fetch('http://localhost:5000/api/trainers');
      const trainersData = await trainRes.json();
      setTrainers(trainersData);

      const payRes = await fetch('http://localhost:5000/api/payments');
      const paymentsData = await payRes.json();
      setPayments(paymentsData);

      const planRes = await fetch('http://localhost:5000/api/workout_plans');
      const plansData = await planRes.json();
      setWorkoutPlans(plansData);
    } catch (err) {
      console.error("Failed to fetch data", err);
    }
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMember)
      });
      setNewMember({ name: '', age: '', phone: '', DOB: '' });
      setShowAddForm(null);
      fetchData();
    } catch (err) {
      console.error("Failed to add member", err);
    }
  };

  const handleAddTrainer = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/trainers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTrainer)
      });
      setNewTrainer({ name: '', specialization: '', experience: '' });
      setShowAddForm(null);
      fetchData();
    } catch (err) {
      console.error("Failed to add trainer", err);
    }
  };

  const handleAddPayment = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPayment)
      });
      setNewPayment({ member_id: '', amount: '', payment_date: '', payment_mode: 'Cash', upi_id: '', receipt_no: '' });
      setShowAddForm(null);
      fetchData();
    } catch (err) {
      console.error("Failed to add payment", err);
    }
  };

  const handleAddWorkoutPlan = async (e) => {
    e.preventDefault();
    try {
      await fetch('http://localhost:5000/api/workout_plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newWorkoutPlan)
      });
      setNewWorkoutPlan({ plan_name: '', difficulty_level: 'Easy' });
      setShowAddForm(null);
      fetchData();
    } catch (err) {
      console.error("Failed to add workout plan", err);
    }
  };

  const handleDeleteMember = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await fetch(`http://localhost:5000/api/members/${id}`, { method: 'DELETE' });
        fetchData();
      } catch (err) {
        console.error("Failed to delete member", err);
      }
    }
  };

  const handleDeleteTrainer = async (id) => {
    if (window.confirm('Are you sure you want to delete this trainer?')) {
      try {
        await fetch(`http://localhost:5000/api/trainers/${id}`, { method: 'DELETE' });
        fetchData();
      } catch (err) {
        console.error("Failed to delete trainer", err);
      }
    }
  };

  const handleDeletePayment = async (id) => {
    if (window.confirm('Are you sure you want to delete this payment record?')) {
      try {
        await fetch(`http://localhost:5000/api/payments/${id}`, { method: 'DELETE' });
        fetchData();
      } catch (err) {
        console.error("Failed to delete payment", err);
      }
    }
  };

  const handleDeleteWorkoutPlan = async (id) => {
    if (window.confirm('Are you sure you want to delete this workout plan?')) {
      try {
        await fetch(`http://localhost:5000/api/workout_plans/${id}`, { method: 'DELETE' });
        fetchData();
      } catch (err) {
        console.error("Failed to delete workout plan", err);
      }
    }
  };

  const handleUpdateMember = async (e) => {
    e.preventDefault();
    try {
      await fetch(`http://localhost:5000/api/members/${editingMember.member_id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingMember)
      });
      setEditingMember(null);
      fetchData();
    } catch (err) {
      console.error("Failed to update member", err);
    }
  };

  return (
    <div className="App">
      <nav>
        <h1>GYM MANAGEMENT SYSTEM</h1>
        <div className="nav-links">
          <a href="#" className={view === 'dashboard' ? 'active' : ''} onClick={() => setView('dashboard')}>Dashboard</a>
          <a href="#" className={view === 'members' ? 'active' : ''} onClick={() => setView('members')}>Members</a>
          <a href="#" className={view === 'trainers' ? 'active' : ''} onClick={() => setView('trainers')}>Trainers</a>
          <a href="#" className={view === 'payments' ? 'active' : ''} onClick={() => setView('payments')}>Payments</a>
          <a href="#" className={view === 'workout_plans' ? 'active' : ''} onClick={() => setView('workout_plans')}>Workout Plans</a>
        </div>
      </nav>

      <main>
        {view === 'dashboard' && (
          <div className="dashboard-grid">
            <div className="card">
              <h3>Total Members</h3>
              <p style={{ fontSize: '2rem', color: '#007bff' }}>{members.length}</p>
            </div>
            <div className="card">
              <h3>Active Trainers</h3>
              <p style={{ fontSize: '2rem', color: '#6c757d' }}>{trainers.length}</p>
            </div>
            <div className="card">
              <h3>Total Revenue</h3>
              <p style={{ fontSize: '2rem', color: '#28a745' }}>₹{payments.reduce((acc, p) => acc + parseFloat(p.amount), 0).toFixed(2)}</p>
            </div>
          </div>
        )}

        {view === 'members' && (
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Member Directory</h2>
              <button className="btn btn-primary" onClick={() => setShowAddForm('member')}>Add New Member</button>
            </div>

            {showAddForm === 'member' && (
              <div className="card" style={{ marginBottom: '20px' }}>
                <h3>Add New Member</h3>
                <form onSubmit={handleAddMember}>
                  <input type="text" value={newMember.name} onChange={e => setNewMember({ ...newMember, name: e.target.value })} placeholder="Name" required />
                  <input type="number" value={newMember.age} onChange={e => setNewMember({ ...newMember, age: e.target.value })} placeholder="Age" required />
                  <input type="text" value={newMember.phone} onChange={e => setNewMember({ ...newMember, phone: e.target.value })} placeholder="Phone" required />
                  <input type="text" value={newMember.DOB} onChange={e => setNewMember({ ...newMember, DOB: e.target.value })} placeholder="DOB (YYYY-MM-DD)" required />
                  <button type="submit" className="btn btn-primary">Save Member</button>
                  <button type="button" onClick={() => setShowAddForm(null)} className="btn">Cancel</button>
                </form>
              </div>
            )}

            {editingMember && (
              <div className="card" style={{ marginBottom: '20px' }}>
                <h3>Edit Member</h3>
                <form onSubmit={handleUpdateMember}>
                  <input type="text" value={editingMember.name} onChange={e => setEditingMember({ ...editingMember, name: e.target.value })} placeholder="Name" required />
                  <input type="number" value={editingMember.age} onChange={e => setEditingMember({ ...editingMember, age: e.target.value })} placeholder="Age" required />
                  <input type="text" value={editingMember.phone} onChange={e => setEditingMember({ ...editingMember, phone: e.target.value })} placeholder="Phone" required />
                  <button type="submit" className="btn btn-primary">Update</button>
                  <button type="button" onClick={() => setEditingMember(null)} className="btn">Cancel</button>
                </form>
              </div>
            )}

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Phone</th>
                  <th>DOB</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map(m => (
                  <tr key={m.member_id}>
                    <td>{m.name}</td>
                    <td>{m.age}</td>
                    <td>{m.phone}</td>
                    <td>{m.DOB}</td>
                    <td>
                      <button className="btn btn-edit" onClick={() => setEditingMember(m)}>Edit</button>
                      <button className="btn btn-delete" onClick={() => handleDeleteMember(m.member_id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === 'trainers' && (
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Trainers</h2>
              <button className="btn btn-primary" onClick={() => setShowAddForm('trainer')}>Add New Trainer</button>
            </div>

            {showAddForm === 'trainer' && (
              <div className="card" style={{ marginBottom: '20px' }}>
                <h3>Add New Trainer</h3>
                <form onSubmit={handleAddTrainer}>
                  <input type="text" value={newTrainer.name} onChange={e => setNewTrainer({ ...newTrainer, name: e.target.value })} placeholder="Name" required />
                  <input type="text" value={newTrainer.specialization} onChange={e => setNewTrainer({ ...newTrainer, specialization: e.target.value })} placeholder="Specialization" required />
                  <input type="number" value={newTrainer.experience} onChange={e => setNewTrainer({ ...newTrainer, experience: e.target.value })} placeholder="Experience (years)" required />
                  <button type="submit" className="btn btn-primary">Save Trainer</button>
                  <button type="button" onClick={() => setShowAddForm(null)} className="btn">Cancel</button>
                </form>
              </div>
            )}

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Experience (yrs)</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {trainers.map(t => (
                  <tr key={t.trainer_id}>
                    <td>{t.name}</td>
                    <td>{t.specialization}</td>
                    <td>{t.experience}</td>
                    <td>
                      <button className="btn btn-delete" onClick={() => handleDeleteTrainer(t.trainer_id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === 'payments' && (
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Payments</h2>
              <button className="btn btn-primary" onClick={() => setShowAddForm('payment')}>Add New Payment</button>
            </div>

            {showAddForm === 'payment' && (
              <div className="card" style={{ marginBottom: '20px' }}>
                <h3>Add New Payment</h3>
                <form onSubmit={handleAddPayment}>
                  <select value={newPayment.member_id} onChange={e => setNewPayment({ ...newPayment, member_id: e.target.value })} required>
                    <option value="">Select Member</option>
                    {members.map(m => (
                      <option key={m.member_id} value={m.member_id}>{m.name}</option>
                    ))}
                  </select>
                  <input type="number" value={newPayment.amount} onChange={e => setNewPayment({ ...newPayment, amount: e.target.value })} placeholder="Amount (₹)" required />
                  <input type="date" value={newPayment.payment_date} onChange={e => setNewPayment({ ...newPayment, payment_date: e.target.value })} required />
                  <select value={newPayment.payment_mode} onChange={e => setNewPayment({ ...newPayment, payment_mode: e.target.value })} required>
                    <option value="Cash">Cash</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                  </select>
                  {newPayment.payment_mode === 'Online' && (
                    <input type="text" value={newPayment.upi_id} onChange={e => setNewPayment({ ...newPayment, upi_id: e.target.value })} placeholder="UPI ID" required />
                  )}
                  {newPayment.payment_mode === 'Offline' && (
                    <input type="text" value={newPayment.receipt_no} onChange={e => setNewPayment({ ...newPayment, receipt_no: e.target.value })} placeholder="Receipt No" required />
                  )}
                  <button type="submit" className="btn btn-primary">Save Payment</button>
                  <button type="button" onClick={() => setShowAddForm(null)} className="btn">Cancel</button>
                </form>
              </div>
            )}

            <table>
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Mode</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.payment_id}>
                    <td>{p.member_name}</td>
                    <td>₹{parseFloat(p.amount).toFixed(2)}</td>
                    <td>{p.payment_date}</td>
                    <td>{p.payment_mode}</td>
                    <td>
                      <button className="btn btn-delete" onClick={() => handleDeletePayment(p.payment_id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {view === 'workout_plans' && (
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Workout Plans</h2>
              <button className="btn btn-primary" onClick={() => setShowAddForm('workout_plan')}>Add New Plan</button>
            </div>

            {showAddForm === 'workout_plan' && (
              <div className="card" style={{ marginBottom: '20px' }}>
                <h3>Add New Workout Plan</h3>
                <form onSubmit={handleAddWorkoutPlan}>
                  <input type="text" value={newWorkoutPlan.plan_name} onChange={e => setNewWorkoutPlan({ ...newWorkoutPlan, plan_name: e.target.value })} placeholder="Plan Name" required />
                  <select value={newWorkoutPlan.difficulty_level} onChange={e => setNewWorkoutPlan({ ...newWorkoutPlan, difficulty_level: e.target.value })} required>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                  <button type="submit" className="btn btn-primary">Save Plan</button>
                  <button type="button" onClick={() => setShowAddForm(null)} className="btn">Cancel</button>
                </form>
              </div>
            )}

            <table>
              <thead>
                <tr>
                  <th>Plan Name</th>
                  <th>Difficulty</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {workoutPlans.map(p => (
                  <tr key={p.plan_id}>
                    <td>{p.plan_name}</td>
                    <td>{p.difficulty_level}</td>
                    <td>
                      <button className="btn btn-delete" onClick={() => handleDeleteWorkoutPlan(p.plan_id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
