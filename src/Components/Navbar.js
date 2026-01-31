import React from 'react';
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark-custom pt-3">
      <div className="container custom-nav-wrapper py-2 px-4">
        {/* Brand Logo */}
        <a className="navbar-brand d-flex align-items-center fw-bold" href="#">
          <span className="me-2 text-primary">✦</span> GenNova
        </a>

        {/* Toggle button for mobile */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav gap-3">
            <li className="nav-item">
              <a className="nav-link active fw-semibold" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#">Create</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#">Recents</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-semibold" href="#">Gallery</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;