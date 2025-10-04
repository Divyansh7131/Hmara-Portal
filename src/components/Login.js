import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function handle(e){
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('edu_users')||'[]');
    const found = users.find(u => u.email === email && u.password === password);
    if(found){
      localStorage.setItem('edu_user', JSON.stringify({name: found.name, email: found.email}));
      alert('Login successful');
      navigate('/profile');
      window.location.reload();
    } else {
      alert('Invalid credentials. Try signing up.');
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card p-4 shadow-sm">
          <h3>Login</h3>
          <form onSubmit={handle}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" required value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" required value={password} onChange={e=>setPassword(e.target.value)} />
            </div>
            <button className="btn btn-primary">Login</button>
            <Link className="btn btn-link" to="/signup">Signup</Link>
          </form>
        </div>
      </div>
    </div>
  );
}
