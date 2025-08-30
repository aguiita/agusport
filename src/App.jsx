import React, { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="App">
      {/* Navbar */}
      <header className="navbar">
        <div className="container">
          <div className="logo">Mi Portafolio</div>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="main-content">
        <section id="sobre-mi" className="section">
          <h1>Hola, soy Agustina</h1>
          <p>Diseñadora y desarrolladora minimalista.</p>
        </section>

        <section id="proyectos" className="section">
          <h2>Proyectos</h2>
          <div className="projects-grid">
            <div className="project-card">Proyecto 1</div>
            <div className="project-card">Proyecto 2</div>
            <div className="project-card">Proyecto 3</div>
          </div>
        </section>

        <section id="contacto" className="section">
          <h2>Contacto</h2>
          <p>Email: agustina@example.com</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Agustina Mendez</p>
      </footer>
    </div>
  );
}

export default App;
