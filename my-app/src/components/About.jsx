import React from "react";
import "./About.css";  
import "./Home.css";
import Lang from '../assets/Lang.webp'; 
import Skills from '../assets/Skills.webp'; 

function About({ darkMode }) {
  console.log("About Page Dark Mode:", darkMode); // Debugging

  return (
    <div className={`page-container ${darkMode ? "dark" : ""}`}>
      <div className="About" id="about">
        <div className="left1">  
          <div className="container">
            <div className="left3">
              <h2 className="h2">🎯Skills</h2>
              <ol className="list1">
                <li>DSA</li>
                <li>MERN</li>
              </ol>
            </div>
            <div className="right3"> 
              <img src={Skills} alt="" className='mypic1' />
            </div>
          </div>

          <div className="container">
            <div className="left3">
              <h2 className="h2">🖥️Coding Languages</h2>
              <ol className="list1">
                <li>C</li>
                <li>Java</li>
                <li>Python</li>
              </ol>
            </div>
            <div className="right3"> 
              <img src={Lang} alt="" className='mypic1' />
            </div>
          </div>
        </div>

        <div className="right1"> 
          <h2>Hackathons & Achievements🏆</h2>
        </div>
      </div>
    </div>
  );
}

export default About;
