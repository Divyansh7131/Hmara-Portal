import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import courses from '../data/courses.json';

export default function Courses(){
  const [q, setQ] = useState('');
  const filtered = courses.filter(c => c.title.toLowerCase().includes(q.toLowerCase()) || c.tags.join(' ').includes(q.toLowerCase()));
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>All Courses</h2>
        <input className="form-control w-50" placeholder="Search courses by title or tag..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <div className="row g-3">
        {filtered.map(c => (
          <div className="col-md-4" key={c.id}>
            <div className="card h-100 shadow-sm">
              <img src={c.thumbnail} className="card-img-top" alt={c.title} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{c.title}</h5>
                <p className="card-text text-truncate">{c.short}</p>
                <p className="mb-1"><small>Category: {c.category} • {c.videos.length} lectures</small></p>
                <div className="mt-auto d-flex justify-content-between">
                  <Link to={`/course/${c.id}`} className="btn btn-primary btn-sm">Open</Link>
                  <button className="btn btn-outline-secondary btn-sm" onClick={()=>{
                    const enrolled = JSON.parse(localStorage.getItem('edu_enrolled')||'[]');
                    if(!enrolled.includes(c.id)) enrolled.push(c.id);
                    localStorage.setItem('edu_enrolled', JSON.stringify(enrolled));
                    alert('Course added to your enrolled list (local)');
                  }}>Enroll</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
