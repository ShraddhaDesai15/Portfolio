
import "./Home.css";
import myphoto from "../assets/myphoto.jpg";
import { FaLaptopCode } from "react-icons/fa";
import { MdOutlineSchool } from "react-icons/md";
import { TypeAnimation } from 'react-type-animation';

function Home({ darkMode }) {
  return (
    <div className={`page-container ${darkMode ? "dark" : ""}`}>
      <div className="Home">
        <img src={myphoto} alt="Shraddha Desai" className="mypic" />

        <h1 className="intro-heading">
          <TypeAnimation
            sequence={["Hi, I’m Shraddha 👋", 2000, "MERN Developer 💻", 2000, "AI/ML Explorer 🤖", 2000, "DSA Practitioner 🧠", 2000]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </h1>

        <h2 className="stack-title">
          <FaLaptopCode className="icon" /> Full Stack Web Developer
        </h2>

        <p className="home-para">
          <MdOutlineSchool className="icon" /> I’m currently pursuing a Bachelor’s degree in Computer Engineering at Don Bosco Institute of Technology (DBIT). I’m passionate about full-stack web development, Artificial Intelligence & Machine Learning (AI/ML), and Data Science. I actively build projects using the MERN stack, explore AI/ML concepts, and consistently practice Data Structures and Algorithms (DSA). I have a strong foundation in Java, hands-on experience in Python, and continuously strive to expand my skills across emerging technologies.
        </p>

        <a href="/resume.pdf" className="resume-button" download>
          📄 Download Resume
        </a>
      </div>
    </div>
  );
}

export default Home;
