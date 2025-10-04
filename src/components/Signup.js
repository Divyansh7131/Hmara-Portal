import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handle(e){
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('edu_users')||'[]');
    if(users.find(u=>u.email===email)){ alert('Email already registered'); return; }
    users.push({name, email, password});
    localStorage.setItem('edu_users', JSON.stringify(users));
    localStorage.setItem('edu_user', JSON.stringify({name, email}));
    alert('Signup successful');
    navigate('/profile');
    window.location.reload();
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4 shadow-sm">
          <h3>Signup</h3>
          <form onSubmit={handle}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input className="form-control" required value={name} onChange={e=>setName(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input className="form-control" type="password" required value={password} onChange={e=>setPassword(e.target.value)} />
            </div>
            <button className="btn btn-success">Create account</button>
          </form>
        </div>
      </div>
    </div>
  );
}
