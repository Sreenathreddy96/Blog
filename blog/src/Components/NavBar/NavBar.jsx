import React from "react";
import "./NavBar.css";
import { FiSearch, FiHeart, FiShoppingBag } from "react-icons/fi";
import logo from '../assets/Logo.png'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Logo" />
      </div>
      <ul className="navbar-links">
        <li className="active">Home</li>
        <li>Products</li>
        <li>Blog</li>
        <li>Contact Us</li>
        <li>About Us</li>
      </ul>

      <div className="navbar-right">
        <div className="search-box">
          <input type="text" placeholder="Search" />
          <FiSearch className="search-icon" />
        </div>
        <FiHeart className="icon" />
        <FiShoppingBag className="icon" />
        <div className="user-circle"></div>
      </div>
    </nav>
  );
}

export default Navbar;
