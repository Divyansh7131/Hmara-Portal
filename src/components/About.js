import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

const team = [
  {
    name: 'Rahul Sharma',
    role: 'Frontend Developer',
    bio: 'Final year CS student. Loves building fast, responsive interfaces with React.'
  },
  {
    name: 'Priya Verma',
    role: 'Content Creator',
    bio: 'Passionate about simplifying concepts through clear tutorials and real-world examples.'
  },
  {
    name: 'Aman Gupta',
    role: 'Project Lead',
    bio: 'Ensures smooth coordination, planning and execution of portal features and design.'
  },
];

export default function About() {
  return (
    <div className="container py-4">
      
      <div className="bg-light p-4 rounded shadow-sm mb-4">
        <h2 className="fw-bold">About <span className="text-primary">Hmara Portal</span></h2>
        <p className="mb-0">
          <strong>Hmara Portal</strong> is a demo educational portal developed as a Final Year Project. It showcases modern web development practices including course pages, video lectures, user dashboards, and a responsive UI — aimed at providing a realistic e-learning experience.
        </p>
      </div>

      <div className="row g-4">
        
        <div className="col-md-6">
          <div className="bg-white border rounded p-4 h-100 shadow-sm">
            <h4 className="fw-semibold mb-3">Our Mission</h4>
            <p>To make high-quality technical education accessible to all students through interactive and showcase-ready platforms.</p>

            <h4 className="fw-semibold mt-4 mb-3">Our Vision</h4>
            <p>Empower students to <strong>learn</strong>, <strong>build</strong>, and <strong>present</strong> their knowledge confidently during placements and real-world projects.</p>
          </div>
        </div>

        
        <div className="col-md-6">
          <div className="bg-white border rounded p-4 shadow-sm h-100">
            <h4 className="fw-semibold mb-3">Meet the Team</h4>
            {team.map((member, index) => (
              <div key={index} className="d-flex align-items-start mb-3">
                <FaUserCircle size={40} className="me-3 text-secondary" />
                <div>
                  <h6 className="mb-1 fw-bold">{member.name}</h6>
                  <small className="text-muted d-block mb-1">{member.role}</small>
                  <p className="mb-0">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
