// src/App.jsx
import React, { useState } from "react";

/* Datos de ejemplo — cambiá título, descripción y links por los tuyos */
const projects = [
  {
    id: 1,
    title: "Proyecto 1",
    description: "Juego tipo Mario bros hecho con Wollok (POO)",
    demo: "#",
    repo: "https://github.com/aguiita/gamemario.git",
  },
  {
    id: 2,
    title: "Proyecto 2",
    description: "Reconstruccion 3d de imagenes tomadas con osciloscopio, con python ",
    demo: "#",
    repo: "https://github.com/aguiita/laboratorio2.git",
  },
  {
    id: 3,
    title: "Proyecto 3",
    description: "Pagina web de un Homebanking con front y back.",
    demo: "https://itbank-nextjs.moveup.digital/login",
    repo: "https://github.com/aguiita/itbahomebanking8c.git",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="site">
      {/* HEADER / NAV */}
      <header className="site-header">
        <div className="brand" onClick={() => scrollTo("top")} role="button" tabIndex={0}>
          <div className="avatar">AM</div>
          <div>
            <h1 className="name">Agustina Mendez</h1>
            <p className="tag">Programadora • Estudiante de ing en sistemas • </p>
          </div>
        </div>

        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo("about"); }}>Sobre mí</a>
          <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo("projects"); }}>Proyectos</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}>Contacto</a>
        </nav>

        <div className="actions">
          <a className="btn btn-primary" href="#projects" onClick={(e)=>{ e.preventDefault(); scrollTo("projects"); }}>
            Ver Proyectos
          </a>

          <button
            className={`hamburger ${menuOpen ? "is-active" : ""}`}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((s) => !s)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* HERO / SOBRE */}
      <main id="top">
        <section id="about" className="hero">
          <div className="hero-left">
            <h2>Hola, soy Agustina!</h2>
            <p className="lead">
              Estudiante de Ingeniería en Sistemas y desarrolladora junior. Actualmente estoy 
              trabajando en el laboratorio de optica de mi facultad. Me interesa construir
              herramientas útiles y aprender de cada proyecto. Busco siempre nuevos desafíos y
              oportunidades para crecer profesionalmente. 
            </p>

            <div className="hero-ctas">
              <a className="btn btn-primary" href="mailto:agustina@email.com">
                Contactame
              </a>
              <a className="btn btn-ghost" href="/cv.pdf" target="_blank" rel="noreferrer">
                Descargar CV
              </a>
            </div>
          </div>

          <aside className="hero-right">
            {/* placeholder para foto; reemplazá con <img src="/mi-foto.jpg" alt="Agustina" /> si querés */}
            <div className="profile-card">
              <div className="profile-image" aria-hidden>AM</div>
              <h3>Agustina Méndez</h3>
              <p className="muted">Frontend • Backend • Curiosa por diseño</p>
              <div className="socials">
                <a href="#" aria-label="LinkedIn">LinkedIn</a>
                <a href="#" aria-label="GitHub">GitHub</a>
              </div>
            </div>
          </aside>
        </section>

        {/* PROYECTOS */}
        <section id="projects" className="section">
          <h2 className="section-title">Proyectos</h2>

          <div className="projects-grid">
            {projects.map((p) => (
              <article className="card" key={p.id}>
                <div className="card-head">
                  <h3>{p.title}</h3>
                </div>
                <p className="card-desc">{p.description}</p>
                <div className="card-actions">
                  <a className="btn btn-outline" href={p.demo} target="_blank" rel="noreferrer">Ver demo</a>
                  <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noreferrer">Repo</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contact" className="section">
          <h2 className="section-title">Contacto</h2>
          <p>Mi mail y mis redes:</p>

          <div className="contact-grid">
            <div className="contact-card">
              <strong>Email</strong>
              <a href="mailto:agustina@email.com">agustina.menddezz@gmail.com</a>
            </div>
            <div className="contact-card">
              <strong>LinkedIn</strong>
              <a href="#">https://www.linkedin.com/in/agustina-belen-mendez-b42957261/</a>
            </div>
            <div className="contact-card">
              <strong>GitHub</strong>
              <a href="#">https://github.com/aguiita</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <small>© {new Date().getFullYear()} Agustina Mendez ♥</small>
      </footer>
    </div>
  );
}
