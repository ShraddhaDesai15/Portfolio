import "./Home.css";
import myphoto from "../assets/myphoto.jpg";

function Home({ darkMode }) {
  return (
    <div className={`page-container ${darkMode ? "dark" : ""}`}>
      <div className="left">
        <div className="h1">
          <h1>
            I'm <span>Shraddha</span>
          </h1>
        </div>
        <div className="stack">
          <h1>Full Stack Web Developer</h1>
        </div>
        <div className="para">
          I am an enthusiastic coder. I like to solve real-time problems. 
          Currently pursuing a degree from Don Bosco Institute of Technology.
        </div>
      </div>
      <div className="right">
        <div className="container5">
        <img src={myphoto} alt="Profile" className="mypic" />
        </div>
        </div>
      </div>
   
  );
}

export default Home;
