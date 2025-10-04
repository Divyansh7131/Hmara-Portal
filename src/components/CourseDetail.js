import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import courses from '../data/courses.json';

export default function CourseDetail(){
  const { id } = useParams();
  const course = courses.find(c => String(c.id) === String(id));
  const [current, setCurrent] = useState(0);
  if(!course) return <div><h3>Course not found</h3><Link to='/courses'>Back</Link></div>;

  return (
    <div className="row">
      <div className="col-md-8">
        <h2>{course.title}</h2>
        <p className="text-muted">{course.short}</p>
        <div className="ratio ratio-16x9 mb-3 shadow-sm">
          <iframe title="video-player" src={`https://www.youtube.com/embed/${course.videos[current].youtubeId}`} allowFullScreen></iframe>
        </div>
        <h5>Lecture: {course.videos[current].title}</h5>
        <p>{course.videos[current].description}</p>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h6>Course Playlist</h6>
            <ul className="list-group list-group-flush">
              {course.videos.map((v, idx) => (
                <li key={idx} className={`list-group-item d-flex justify-content-between align-items-start ${idx===current ? 'active text-white' : ''}`} style={{cursor:'pointer'}} onClick={()=>setCurrent(idx)}>
                  <div>
                    <div className="fw-bold">{v.title}</div>
                    <small className="text-muted">{v.duration}</small>
                  </div>
                  <div><small>{idx+1}</small></div>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <Link to="/courses" className="btn btn-outline-secondary btn-sm">Back to Courses</Link>
              <button className="btn btn-primary btn-sm ms-2" onClick={()=>{
                const enrolled = JSON.parse(localStorage.getItem('edu_enrolled')||'[]');
                if(!enrolled.includes(course.id)) enrolled.push(course.id);
                localStorage.setItem('edu_enrolled', JSON.stringify(enrolled));
                alert('Enrolled (local)');
              }}>Enroll</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
