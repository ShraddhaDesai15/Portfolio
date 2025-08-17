import React from "react";
import "./About.css";
import { FaJava, FaPython } from "react-icons/fa";
import {
  SiC,
  SiMongodb,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
} from "react-icons/si";

function About({ darkMode }) {
  return (
    <div className={`page-container ${darkMode ? "dark" : ""}`} id="about">
      <div className="About">

        {/* Left Section */}
        <div className="about-left">
          {/* Skills Card */}
          <div className="card">
            <h2 className="section-title">🎯 Skills</h2>
            <ul className="skills-list">
              <li><SiMongodb className="icon mongo" /> MERN Stack</li>
              <li><SiReact className="icon react" /> React.js</li>
              <li><SiNodedotjs className="icon node" /> Node.js</li>
              <li><SiExpress className="icon express" /> Express.js</li>
              <li><SiJavascript className="icon js" /> DSA</li>
            </ul>
          </div>

          {/* Languages Card */}
          <div className="card">
            <h2 className="section-title">🖥️ Coding Languages</h2>
            <ul className="skills-list">
              <li><SiC className="icon c" /> C</li>
              <li><FaJava className="icon java" /> Java</li>
              <li><FaPython className="icon python" /> Python</li>
              <li><SiJavascript className="icon js" /> JavaScript</li>
            </ul>
          </div>
        </div>

        {/* Right Section */}
        <div className="about-right">
          {/* Hackathons Card */}
          <div className="card">
            <h2 className="section-title">🏆 Hackathons & Achievements</h2>
            <ul className="skills-list">
              <li>⚡ Smart India Hackathon Finalist</li>
              <li>🥇 Winner at XYZ Hackathon</li>
              <li>📜 Published IEEE Paper</li>
            </ul>
          </div>

          {/* Experiences Card */}
          <div className="card">
            <h2 className="section-title">💼 Experiences</h2>
            <ul className="skills-list">
              <li>👨‍💻 Web Development Intern @ ABC</li>
              <li>🚀 Project Intern @ DEF</li>
              <li>📊 Research Assistant @ College</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;
