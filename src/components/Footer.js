import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5 border-top">
      <div className="container">
        <div className="row align-items-center text-center text-md-start">
          
          <div className="col-md-4 mb-3 mb-md-0">
            <h5 className="fw-bold">Hmara Portal</h5>
            <small>© 2025 Hmara Portal - It's learning platfrom</small>
          </div>

          <div className="col-md-4 mb-3 mb-md-0 d-flex justify-content-center">
            <ul className="list-unstyled d-flex gap-4 mb-0">
              <li><Link className="text-light text-decoration-none" to="/">Home</Link></li>
              <li><Link className="text-light text-decoration-none" to="/about">About</Link></li>
              <li><Link className="text-light text-decoration-none" to="/courses">Courses</Link></li>
              <li><Link className="text-light text-decoration-none" to="/contact">Contact</Link></li>
            </ul>
          </div>

          
          <div className="col-md-4 d-flex justify-content-center justify-content-md-end">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-light me-3 fs-5">
              <FaFacebookF />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-light me-3 fs-5">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-light me-3 fs-5">
              <FaInstagram />
            </a>
            <a href="mailto:support@edulearn.com" aria-label="Email" className="text-light fs-5">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
