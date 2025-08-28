import React from 'react'
import theme from '../../assets/theme_pattern.svg'
import project1 from '../../assets/project_1.svg'
import project2 from '../../assets/project_2.svg'
import project3 from '../../assets/project_3.svg'
import project4 from '../../assets/project_4.svg'
import project5 from '../../assets/project_5.svg'
import project6 from '../../assets/project_6.svg'
import './Mywork.css'
const Mywork = () => {
  return (
    <div className='mywork' id='work'>
      <div className="mywork-title">
        <h2>My latest work</h2>
        <img src={theme} alt="" />
      </div>
      <div className="img-container">
        <img src={project1} alt="" />
        <img src={project2} alt="" />
        <img src={project3} alt="" />
        <img src={project4} alt="" />
        <img src={project5} alt="" />
        <img src={project6} alt="" />
       
      </div>
      
    </div>
  )
}

export default Mywork
