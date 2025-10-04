import React from 'react';
import { Link } from 'react-router-dom';
import courses from '../data/courses.json';

function Featured(){
  const top = courses.slice(0,3);
  return (
    <div className="row g-3">
      {top.map(c => (
        <div key={c.id} className="col-md-4">
          <div className="card h-100 shadow-sm">
            <img src={c.thumbnail} className="card-img-top" alt={c.title} />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">{c.title}</h5>
              <p className="card-text text-truncate">{c.short}</p>
              <div className="mt-auto">
                <Link to={`/course/${c.id}`} className="btn btn-primary btn-sm">View Course</Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home(){
  return (
    <div>
      <div className="hero rounded p-5 mb-4 text-center text-white">
        <h1 className="display-5 fw-bold">Learn. Code. Grow.</h1>
        <p className="lead">High-quality tutorials & video courses to prepare you for placements and real-world projects.</p>
        <Link to="/courses" className="btn btn-light btn-lg">Browse Courses</Link>
      </div>

      <section className="mb-4">
        <h3>Featured Courses</h3>
        <Featured />
      </section>

      <section className="row mt-4">
        <div className="col-md-8">
          <h4>Why EduLearn?</h4>
          <div className="row">
            <div className="col-sm-6 mb-3">
              <div className="p-3 border rounded bg-white h-100">
                <h5>Expert-curated</h5>
                <p>Quality curriculum designed for students and interviews.</p>
              </div>
            </div>
            <div className="col-sm-6 mb-3">
              <div className="p-3 border rounded bg-white h-100">
                <h5>Video-first</h5>
                <p>Every course contains clear, step-by-step video lectures.</p>
              </div>
            </div>
            <div className="col-sm-6 mb-3">
              <div className="p-3 border rounded bg-white h-100">
                <h5>Practice-oriented</h5>
                <p>Projects and examples that you can show during placements.</p>
              </div>
            </div>
            <div className="col-sm-6 mb-3">
              <div className="p-3 border rounded bg-white h-100">
                <h5>Free & Accessible</h5>
                <p>Frontend demo with open content to showcase your skills.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <h5>Categories</h5>
          <ul className="list-group">
            <li className="list-group-item">DSA</li>
            <li className="list-group-item">Web Development</li>
            <li className="list-group-item">Databases</li>
            <li className="list-group-item">AI / ML</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
