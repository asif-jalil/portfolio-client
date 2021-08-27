import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const [navIsActive, setNavIsActive] = useState(false);
  const [headerIsActive, setHeaderIsActive] = useState(false);

  const handleToggle = () => {
    setNavIsActive(!navIsActive);
  };

  document.addEventListener('click', event => {
    setNavIsActive(false);
  })

  const handleClickPrevent = (event) => {
    event.stopPropagation()
  }

  useEffect(() => {
    window.addEventListener("scroll", () => {
      let position = window.pageYOffset;
      if (position > 500) {
        setHeaderIsActive(true);
      } else {
        setHeaderIsActive(false);
      }
    });
  }, []);

  return (
    <header onClick={handleClickPrevent} className={`sidebar ${headerIsActive ? "active" : ''}`}>
      <div className={`logo ${navIsActive ? "active" : ''}`}>
        <Link exact="true" to="/">
          A
        </Link>
      </div>
      <div onClick={handleToggle} className="menu-toggle d-block d-lg-none">
        {!navIsActive ? <i className="far fa-bars"></i> : <i className="far fa-times"></i>}
      </div>
      <nav className={`main-nav ${navIsActive ? "active" : ''}`}>
        <ul className="nav-list">
          <li>
            <NavLink exact to="/">
              <i className="fal fa-home"></i>
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about">
              <i className="fal fa-user-alt"></i>
              <span>About</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/work">
              <i className="fal fa-briefcase"></i>
              <span>Work</span>
            </NavLink>
          </li>
          <li>
            <Link to="/blog">
              <i className="far fa-money-check-edit"></i>
              <span>Blog</span>
            </Link>
          </li>
          <li>
            <NavLink to="/contact">
              <i className="fal fa-id-card"></i>
              <span>Contact</span>
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Sidebar;
