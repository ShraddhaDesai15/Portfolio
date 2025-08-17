import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section">
      <h2>Contact Me</h2>
      <div className="contact-icons">
        <a href="https://linkedin.com/in/yourlinkedin" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={50} color="#0077B5" />
        </a>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
          <FaGithub size={50} color="black" />
        </a>
      </div>
    </section>
  );
}

export default Contact;
