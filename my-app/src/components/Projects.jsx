import React from "react";
import "./Projects.css";

function Projects() {
  const projectList = [
    {
      name: "Career Guidance Platform",
      description: "An AI-powered web app for career test & personalized suggestions.",
      link: "https://github.com/yourusername/career-guidance"
    },
    {
      name: "Crop Disease Prediction",
      description: "AI/ML-based Flutter app to detect crop diseases and suggest remedies.",
      link: "https://github.com/yourusername/crop-disease"
    }
  ];

  return (
    <section className="projects-section">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projectList.map((project, index) => (
          <a key={index} href={project.link} target="_blank" rel="noopener noreferrer" className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Projects;
