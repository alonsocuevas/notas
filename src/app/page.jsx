import Image from 'next/image';

export default function Home() {
  const categories = [
    { name: 'JavaScript', icon: 'JS', description: 'Código y soluciones cotidianas', href: '/notes/JavaScript/Variables', color: 'yellow' },
    { name: 'Docker', icon: '🐳', description: 'Contenedores y configuración', href: '/notes/Docker/Comandos', color: 'blue' },
    { name: 'Linux', icon: '🐧', description: 'Comandos y herramientas', href: '/notes/Linux/Comandos', color: 'gold' },
    { name: 'PHP-Laravel', icon: '◆', description: 'Desarrollo web con Laravel', href: '/notes/PHP-Laravel/API_REST', color: 'violet' },
    { name: 'Python', icon: '🐍', description: 'Aprende y resuelve problemas', href: '/notes/Python/Introduccion', color: 'blue' },
    { name: 'SQL', icon: '▤', description: 'Consultas y bases de datos', href: '/notes/SQL/SELECT', color: 'cyan' },
  ];

  const recentNotes = [
    { category: 'JavaScript', title: 'Variables', href: '/notes/JavaScript/Variables', icon: 'JS' },
    { category: 'Docker', title: 'Comandos', href: '/notes/Docker/Comandos', icon: '🐳' },
    { category: 'Linux', title: 'Comandos', href: '/notes/Linux/Comandos', icon: '🐧' },
  ];

  return (
    <div className="dashboard">
      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> TU ESPACIO DE CONOCIMIENTO</span>
          <h1>Apuntes de <span>Desarrollo</span></h1>
          <p className="welcome-lead">Conocimiento práctico.</p>
          <p className="welcome-description">Una biblioteca personal de apuntes, soluciones y tips sobre desarrollo de software.</p>
        
        </div>
        <div className="welcome-art">
          <Image src="/img/dev2.webp" alt="" fill sizes="(max-width: 720px) 60vw, 46vw" unoptimized />
          <a
            className="art-tag"
            href="https://github.com/alonsocuevas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir el perfil de GitHub de Alonso Cuevas"
            title="GitHub de Alonso Cuevas"
          >
            <svg className="github-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M12 .296c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.111.82-.261.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.47-2.38 1.236-3.22-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.4 3.003-.405 1.02.005 2.047.14 3.006.405 2.29-1.552 3.296-1.23 3.296-1.23.655 1.652.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.806 5.625-5.48 5.92.43.37.823 1.102.823 2.222 0 1.606-.015 2.9-.015 3.293 0 .319.216.694.825.576C20.565 22.092 24 17.596 24 12.296c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
        </div>
        <div className="stats-row">
          <div className="stat-item"><span className="stat-icon stat-cyan">▤</span><strong>30</strong><span>Apuntes</span></div>
          <div className="stat-item"><span className="stat-icon stat-green">◇</span><strong>6</strong><span>Tecnologías</span></div>
          <div className="stat-item"><span className="stat-icon stat-blue">◷</span><strong>Siempre</strong><span>En crecimiento</span></div>
          <div className="stat-item"><span className="stat-icon stat-pink">⌘</span><strong>Personal</strong><span>Biblioteca abierta</span></div>
        </div>
      </section>

      <section className="category-section" id="explorar">
        <div className="section-heading">
          <div><span className="section-mark" /><h2>Explora por tecnología</h2></div>
          <span className="section-caption">6 colecciones</span>
        </div>
        <div className="category-grid">
          {categories.map(category => (
            <a className="category-card" href={category.href} key={category.name}>
              <span className={`category-icon ${category.color}`}>{category.icon}</span>
              <span className="category-text"><strong>{category.name}</strong><small>{category.description}</small></span>
              <span className="category-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
          <div className="category-note">
            <span className="note-bulb" aria-hidden="true">✦</span>
            <span><strong>Aprende, comparte y sigue explorando</strong><small>Cada apunte es una pieza de conocimiento útil.</small></span>
            <span className="category-arrow" aria-hidden="true">→</span>
          </div>
        </div>
      </section>

      <section className="lower-grid">
        <div className="feature-panel">
          <div className="section-heading compact"><div><span className="section-mark purple" /><h2>Características destacadas</h2></div></div>
          <div className="feature-grid">
            <div className="feature-item"><span className="feature-icon yellow">ϟ</span><strong>Diseño sencillo</strong><small>Lectura clara y sin distracciones</small></div>
            <div className="feature-item"><span className="feature-icon blue">⌕</span><strong>Búsqueda rápida</strong><small>Encuentra apuntes al instante</small></div>
            <div className="feature-item"><span className="feature-icon violet">&lt;/&gt;</span><strong>Código legible</strong><small>Bloques con resaltado de sintaxis</small></div>
            <div className="feature-item"><span className="feature-icon purple">☷</span><strong>Navegación por temas</strong><small>Todo organizado por categorías</small></div>
            <div className="feature-item"><span className="feature-icon green">▣</span><strong>Notas Markdown</strong><small>Contenido ligero y portátil</small></div>
            <div className="feature-item"><span className="feature-icon moon">☾</span><strong>Modo oscuro</strong><small>Contraste cómodo para leer</small></div>
          </div>
        </div>

        <blockquote className="quote-panel">
          <span className="quote-mark">“</span>
          <p>Un espacio para guardar<br />lo que aprendo y compartirlo<br />con otros.</p>
          <div className="quote-credit"><span aria-hidden="true">▤</span> Apuntes de Desarrollo</div>
        </blockquote>

        <div className="recent-panel">
          <div className="section-heading compact"><div><span className="recent-clock">◷</span><h2>Últimos apuntes</h2></div><a href="#explorar">Ver todos <span aria-hidden="true">→</span></a></div>
          <div className="recent-list">
            {recentNotes.map(note => (
              <a className="recent-item" href={note.href} key={note.href}>
                <span className="recent-icon">{note.icon}</span><span className="recent-title"><small>{note.category}</small><strong>{note.title}</strong></span><span className="recent-date">Abrir <span aria-hidden="true">↗</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}