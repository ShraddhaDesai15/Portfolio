import "./Home.css";
import "./Projects.css";

function Projects({ darkMode }) {
  return (
    <div className={`page-container ${darkMode ? "dark" : ""}`}>
      <div className="Projects">
        <div className="bottom">
          <div className="card">
            <b>Virtual Banking System</b>
            <p>Technologies: Java, SQL</p>
          </div>
          <div className="card">
            <b>Career Guidance Website</b>
            <p>Technologies: HTML, CSS, Javascript</p>
          </div>
         
      
        </div>
      </div>
    </div>
  );
}

export default Projects;
