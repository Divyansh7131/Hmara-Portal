import React, { useState } from 'react';

export default function Contact(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handle(e){
    e.preventDefault();
    const messages = JSON.parse(localStorage.getItem('edu_messages')||'[]');
    messages.push({name, email, message, date: new Date().toISOString()});
    localStorage.setItem('edu_messages', JSON.stringify(messages));
    alert('Message saved locally. Thank you!');
    setName(''); setEmail(''); setMessage('');
  }

  return (
    <div className="row">
      <div className="col-md-7">
        <div className="card p-3 shadow-sm">
          <h4>Contact Us</h4>
          <form onSubmit={handle}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input className="form-control" required value={name} onChange={e=>setName(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" required value={message} onChange={e=>setMessage(e.target.value)}></textarea>
            </div>
            <button className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
      <div className="col-md-5">
        <div className="p-3">
          <h5>Contact Info</h5>
          <p>Hmara Portal Campus (Demo)</p>
          <p>Phone: +91 98765 *****</p>
          <p>Email: support@hmportal.demo</p>
          <div className="mt-3">
            <h6>Location (demo)</h6>
            <div className="ratio ratio-16x9">
              <iframe title="map" src="https://maps.google.com/maps?q=delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
