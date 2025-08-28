import React from "react";
import "./Footer.css";

import user from "../../assets/user_icon.svg";
const Footer = () => {
  return (
    <div className="footer-container">
      <div className="footer-top">
        <div className="f-top-left">
          <h3>taukir</h3>
          <p>
           I am a Frontend Developer from Delhi, India, and a fresher eager to start my career by creating user-friendly and modern web experiences.
          </p>
        </div>
        <div className="f-top-right">
          <div className="input-container">
            <img src={user} alt="" />
            <input type="text" placeholder="Enter Your Email"/>
          </div>
          <button className="btn">Subscribe</button>
        </div>
        
      </div>
      <hr />
      <div className="f-bottom">
        <p>c 2023 Alex Bennett. All rights recived.</p>
        <ul>
          <li>Term & Services</li>
          <li>Privacy Policy</li>
          <li>Contact with me</li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;
