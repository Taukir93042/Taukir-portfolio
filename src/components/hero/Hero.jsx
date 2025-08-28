import React from 'react'
import './Hero.css'
import profile from '../../assets/taukir_profile.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div className='hero' id='hero'>
      <img src={profile} alt="" className='profile_image' />
      <h1><span>I am Taukir Alam#</span>, frontend Developer from, India</h1>
      <p>And a fresher eager to start my career in web development. I am passionate about creating user-friendly and modern web experiences while continuously learning and growing in the field.</p>

      <div className="hero-btn">
        <div className="contact-with-me"><AnchorLink className="anchor-link" href="#contact">Contact with me</AnchorLink></div>
        <div className="my-resume">
          My resume
        </div>
      </div>
      
    </div>
  )
}

export default Hero

//I am frontend devloper from delhi, india with 10 years of experience in multiple companies like Microsoft , Tesla and Apple
