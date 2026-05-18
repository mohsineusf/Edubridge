import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="footer">
      <div className="container">
        <div className="footer-row">
          <div className="col">
            <h2>Get In Touch</h2>
            <p>
              Contact us for any inquiries or support. We're here to help you
              with your needs.
            </p>
            <div className="social">
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaTiktok />
              </a>
            </div>
          </div>
          <div className="col">
            <h2>Company Info</h2>
            <ul>
              <li>
                <a href="#">About Us</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">We are hiring</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
            </ul>
          </div>
          <div className="col">
            <h2>Features</h2>
            <ul>
              <li>
                Business Marketing
              </li>
              <li>
               User Analytics
              </li>
              <li>
                Live Chat
              </li>
              <li>
                Unlimited Support
              </li>
            </ul>
          </div>
          <div className="col">
            <h2>Resources</h2>
           <ul>
            <li>IOS & Android Apps</li>
            <li>Watch a Demo</li>
            <li>Customers</li>
            <li>API</li>
           </ul>
            </div>
        </div>
        <div className="copyright">
          <p>&copy; 2026 Your Company | All rights reserved made by <a href="https://MohsineUsf.com" target="_blank"><strong className="text-name">Mohsine Usf</strong></a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
