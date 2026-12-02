'use client';

import { memo } from 'react';
import Link from 'next/link';
import FileTree from './FileTree';

// --- Componente Sidebar ---
// Este componente renderiza la barra lateral de la aplicación.
// Utiliza `memo` para evitar re-renderizados innecesarios si las props no cambian.

const Sidebar = memo(function Sidebar({ notesTree, closeSidebar, currentPath, searchQuery }) {
  // `notesTree`: Un objeto que representa la estructura de carpetas y archivos de las notas.
  // `closeSidebar`: Una función que se llama para cerrar la barra lateral (en vista móvil, por ejemplo).
  // `currentPath`: La ruta del apunte que se está viendo actualmente.

  return (
    // Contenedor principal de la barra lateral
    <aside className="sidebar">
      <Link className="brand-lockup" href="/">
        <span className="brand-icon" aria-hidden="true">▤</span>
        <span><strong>Apuntes</strong><small>de Desarrollo</small></span>
      </Link>
      <nav className="sidebar-nav" aria-label="Navegación de apuntes">
        <Link className={`sidebar-home ${currentPath === '/' ? 'active' : ''}`} href="/">
          <span aria-hidden="true">⌂</span> Inicio
        </Link>
        {notesTree && <FileTree node={notesTree} onFileClick={closeSidebar} currentPath={currentPath} searchQuery={searchQuery} />}
      </nav>
      <div className="sidebar-footer">
        <a href="https://alonsocuevas.github.io/dev/" target="_blank" rel="noreferrer"><span aria-hidden="true">↗</span> Mi portafolio</a>
        <span className="sidebar-version">APUNTES · 2026</span>
      </div>
    </aside>
  );
});

export default Sidebar;