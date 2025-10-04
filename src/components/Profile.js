import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import courses from '../data/courses.json';

function getUser(){ try { return JSON.parse(localStorage.getItem('edu_user')); } catch { return null; } }

export default function Profile(){
  const user = getUser();
  const enrolledIds = JSON.parse(localStorage.getItem('edu_enrolled')||'[]');
  const enrolled = courses.filter(c => enrolledIds.includes(c.id));
  const [name, setName] = useState(user?.name || '');

  if(!user) return <div className="alert alert-warning">You are not logged in. <Link to="/login">Login</Link></div>;

  function save(){
    const u = {name, email: user.email};
    localStorage.setItem('edu_user', JSON.stringify(u));
    alert('Profile updated (local)');
    window.location.reload();
  }

  return (
    <div className="row">
      <div className="col-md-4">
        <div className="card p-3 shadow-sm text-center">
          <img src="/default-avatar.png" alt="avatar" className="rounded-circle mb-2" width="120" height="120" />
          <h5>{user.name}</h5>
          <p className="text-muted">{user.email}</p>
          <div className="mb-2">
            <input className="form-control" value={name} onChange={e=>setName(e.target.value)} />
            <button className="btn btn-primary btn-sm mt-2" onClick={save}>Save</button>
          </div>
        </div>
      </div>
      <div className="col-md-8">
        <h4>Your Enrolled Courses</h4>
        {enrolled.length===0 ? <p>No courses yet. Visit <Link to="/courses">Courses</Link></p> : (
          <div className="list-group">
            {enrolled.map(c => (
              <Link key={c.id} to={`/course/${c.id}`} className="list-group-item list-group-item-action">
                <div className="d-flex w-100 justify-content-between">
                  <h5 className="mb-1">{c.title}</h5>
                  <small>{c.videos.length} lectures</small>
                </div>
                <p className="mb-1 text-truncate">{c.short}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
