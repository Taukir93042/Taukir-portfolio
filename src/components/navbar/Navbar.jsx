import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.svg";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";

import AnchorLink from 'react-anchor-link-smooth-scroll'
const Navbar = () => {
  const [menu,setMenu] = useState("home");
  return (
    <div className="navbar">
      {/* <img src={logo} alt="" /> */}
      
      <h3>DevTaukir</h3>
      
      <ul className="nav-menu">
       
        <li> <AnchorLink className="anchor-link" href="#hero"><p>Home</p></AnchorLink> </li>
        <li> <AnchorLink className="anchor-link" href="#about"><p>About me</p></AnchorLink></li>
        {/* <li> <AnchorLink className="anchor-link"><p>Services</p></AnchorLink></li> */}
        <li> <AnchorLink className="anchor-link" href="#work"><p>Work</p></AnchorLink></li>
        <li><AnchorLink className="anchor-link" href="#contact"><p>Contact</p></AnchorLink></li>
      </ul>

      <div className="contact-with-us"><AnchorLink className="anchor-link" href="#contact">Contact With Us</AnchorLink></div>
    </div>
  );
};

export default Navbar;
