import React from "react";
import "./Sidebar.css"
import { Link, NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <header className="sidebar">
      <div className="logo">
        <Link exact to="/">
          A
        </Link>
      </div>
      <nav className="main-nav">
        <ul className="nav-list">
          <li>
            <NavLink exact to="/">
              <i class="fal fa-home"></i>
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">
              <i class="fal fa-user-alt"></i>
              <span>About</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/work">
              <i class="fal fa-briefcase"></i>
              <span>Work</span>
            </NavLink>
          </li>
          <li>
            <Link to="/blog">
              <i class="far fa-money-check-edit"></i>
              <span>Blog</span>
            </Link>
          </li>
          <li>
            <NavLink to="/contact">
              <i class="fal fa-id-card"></i>
              <span>Contact</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Sidebar;
