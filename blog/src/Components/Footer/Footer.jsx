import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from "react-icons/fa";
import logo from '../assets/Logo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src={logo} alt="Logo" className="logo" />
        <h4 className="brand-name">ACCS IN-TOUCH</h4>
        <p className="brand-tagline">One Stop for your Hair Accessories</p>
        <div className="icons">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaPinterestP /></a>
          <a href="#"><FaInstagram /></a>
        </div>
      </div>

      <div className="footer-right">
        <div className="footer-col">
          <h5>Categories</h5>
          <ul>
            <li><a href="#">Claw Clips</a></li>
            <li><a href="#">Earring</a></li>
            <li><a href="#">Scrunchies</a></li>
            <li><a href="#">Hair Bows</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>Quick links</h5>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Our Company</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
