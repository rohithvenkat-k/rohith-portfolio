
import { useEffect } from "react";
import "./App.css";

function App() {

  // Scroll reveal animation
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div>

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>K Rohith Venkat.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="home">
        <div className="home-content">
          <h3>Hello, I'm Rohith</h3>
           <img
          src="/profile.jpg"
          alt="Rohith Profile"
          className="profile-image"
          />

          <h1>Rohith</h1>


          
          <h2>Aspiring Software Developer</h2>

          
          
           <p>
            I am a Computer Science student passionate
            about programming, technology and web development.
            I enjoy learning new skills and building creative
            projects.
          </p>

          <a href="#contact" className="btn">
            Contact Me
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section reveal">

        <h1>About Me</h1>

        <div className="about-container">

       

          <div className="about-text">
            <h2>Who Am I?</h2>

            <p>
              I am pursuing my undergraduate degree in
              Computer Science and Engineering with
              Artificial Intelligence and Machine Learning.

              I am interested in software development,
              web technologies and problem solving.

              My goal is to improve my technical skills
              and build useful real-world applications.
            </p>
          </div>

        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section reveal">

        <h1>My Skills</h1>

        <div className="skills-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Python</span>
          <span>Java</span>
          <span>C Programming</span>
          <span>GitHub</span>
        </div>

      </section>

      {/* Projects Section */}
      <section id="projects" className="section reveal">

        <h1>My Projects</h1>

        <div className="projects-container">

          <div className="project-card">
            <h2>Personal Portfolio Website</h2>

            <p>
              A personal portfolio website created to
              showcase my introduction, technical skills,
              projects and contact information.
            </p>

            <h4>Technologies: React, HTML, CSS, JavaScript</h4>
          </div>

          <div className="project-card">
            <h2>Bus Pass and Route Manager</h2>

            <p>
              A web-based application designed to manage
              student bus passes and provide route
              information in an organized way.
            </p>

            <h4>Technologies: HTML, CSS, JavaScript, Backend</h4>

            <p className="project-status">
              Status: In Progress
            </p>
          </div>

          <div className="project-card">
            <h2>Student Management System</h2>

            <p>
              An application designed to store,
              organize and manage student information
              efficiently.
            </p>

            <h4>Technologies: Python, Database</h4>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section reveal">

        <h1>Contact Me</h1>

        <p>
          Feel free to contact me for collaboration,
          learning opportunities and project discussions.
        </p>

        <div className="contact-details">
          <p>Email: your-email@example.com</p>
          <p>Location: Hyderabad, India</p>
        </div>

        <div className="social-links">

          <a
            href="https://www.linkedin.com/in/YOUR-LINKEDIN-USERNAME/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn linkedin"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/YOUR-GITHUB-USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn github"
          >
            GitHub
          </a>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Rohith. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
