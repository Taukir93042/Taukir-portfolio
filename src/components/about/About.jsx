import React from "react";
import "./About.css";
import theme from "../../assets/theme_pattern.svg";
import about from "../../assets/about_profile.svg";
import about_png from "../../assets/taukir_profile.png";
// import logo from "../../assets/logo.svg";
const About = () => {
  return (
    <div className="about" id="about">
      <div className="about-header">
        <h2>About me</h2>
        <img src={theme} alt="" />
      </div>
      <div className="about-title-container">
        <div className="about-left">
          <img src={about_png} alt="" className="image" />
        </div>
        <div className="about-right">
          <div className="abou-profile">
            <p>
              I am a Frontend Developer from Delhi, specializing in building clean, responsive, and interactive user interfaces. Proficient in React, Redux, JavaScript, and Tailwind CSS
            </p>
           <p>
            I am passionate about continuous learning and problem-solving, with a strong focus on delivering efficient and user-friendly web solutions.

           </p>
          </div>
          <div className="about-skill-container">
            <div className="about-skill">
              <div className="cnt"><p>HTML & CSS</p></div>
              <hr style={{ width: "40%" }} />
            </div>
            <div className="about-skill">
              <div className="cnt"><p>Java Script</p></div>
              <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <div className="cnt react"><p>React.js,Redux</p></div>
              <hr style={{ width: "55%" }} />
            </div>
            <div className="about-skill">
              <div className="cnt"><p>C & C++</p></div>
              <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <div className="cnt"><p>Git, GitHub</p></div>
              <hr style={{ width: "60%" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-foot">
        <div className="about-achivement">
          <h2>0+</h2>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achivement">
          <h2>10+</h2>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achivement">
          <h2>0+</h2>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
