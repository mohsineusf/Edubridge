import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaBars } from "react-icons/fa";

const Header = () => {
  return (
    <header id="header">
      <nav className="navbar">
        <a className="logo" href="#">
          EduBridge
        </a>
        <div
          className="bars"
          onClick={() => {
            (document.querySelector(".nav-links").classList.toggle("active"),
              document.querySelector(".account").classList.toggle("active"));
          }}
        >
          <FaBars />
        </div>
        <ul className="nav-links active">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Product</a>
          </li>
          <li>
            <a href="#">Pricing</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
        <div className="account active">
          <a href="#">Login</a>
          <a href="#" className="btn-join">
            <span>Join Us</span> <FaArrowRight />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
