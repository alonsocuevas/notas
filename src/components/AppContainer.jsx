'use client';

import { useState, useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';
import IconChevronLeft from './icons/IconChevronLeft';
import IconChevronRight from './icons/IconChevronRight';

const subscribeToViewport = callback => {
  window.addEventListener('resize', callback);
  return () => window.removeEventListener('resize', callback);
};

const getIsMobileViewport = () => window.innerWidth <= 720;
const getServerIsMobileViewport = () => false;

// --- Componente AppContainer ---
// Este es el componente principal que estructura la disposición de la aplicación.
// Gestiona el estado de la barra lateral (abierta/cerrada) y la muestra junto con el contenido principal.

export default function AppContainer({ notesTree, children }) {
  // `notesTree`: La estructura de archivos de las notas, que se pasará al Sidebar.
  // `children`: El contenido de la página actual que se mostrará en el área principal.

  // --- Estado de la Barra Lateral ---
  // `isSidebarOpen` controla si la barra lateral está visible o no.
  // Por defecto, la barra lateral está abierta (`true`).
  const isMobileViewport = useSyncExternalStore(
    subscribeToViewport,
    getIsMobileViewport,
    getServerIsMobileViewport,
  );
  const [sidebarOverride, setSidebarOverride] = useState(null);
  const isSidebarOpen = sidebarOverride ?? !isMobileViewport;
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  // `pathname` obtiene la ruta actual de la URL (ej. "/notes/javascript/variables").
  // Se usa para saber qué página está activa.
  const pathname = usePathname();

  useEffect(() => {
    const focusSearch = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);

  // --- Función para Cerrar la Barra Lateral ---
  // `closeSidebar` es una función para cerrar la barra lateral.
  // `useCallback` la memoriza para que no se recree en cada renderizado, optimizando el rendimiento.
  // Se pasa al Sidebar para que pueda cerrarse desde dentro (ej. al hacer clic en un archivo en móvil).
  const closeSidebar = useCallback(() => {
    if (isMobileViewport) setSidebarOverride(false);
  }, [isMobileViewport]);

  return (
    // Contenedor principal que usa Flexbox para alinear la barra lateral y el contenido.
    <div className="app-shell">
      {/* Contenedor de la Barra Lateral */}
      {/* La clase `w-64` o `w-0` se aplica según `isSidebarOpen` para mostrar u ocultar la barra lateral. */}
      {/* `transition-width` y `duration-300` animan el cambio de ancho. */}
      <div className={`sidebar-wrap ${isSidebarOpen ? 'is-open' : 'is-closed'}`}>
        <Sidebar notesTree={notesTree} closeSidebar={closeSidebar} currentPath={pathname} searchQuery={searchQuery} />
      </div>
      {isSidebarOpen && <button className="sidebar-backdrop" onClick={closeSidebar} aria-label="Cerrar menú lateral" />}

      {/* Contenedor del Contenido Principal */}
      <main className="app-main">
        <header className="topbar">
          <button
            onClick={() => setSidebarOverride(!isSidebarOpen)}
            className="sidebar-toggle"
            aria-label={isSidebarOpen ? 'Cerrar menú lateral' : 'Abrir menú lateral'}
            title={isSidebarOpen ? 'Cerrar menú lateral' : 'Abrir menú lateral'}
          >
            {isSidebarOpen ? <IconChevronLeft /> : <IconChevronRight />}
          </button>
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              ref={searchInputRef}
              type="search"
              placeholder="Buscar apuntes..."
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              aria-label="Buscar apuntes"
            />
            <kbd>⌘ K</kbd>
          </label>
          {pathname !== '/' && (
            <nav className="breadcrumbs" aria-label="Ruta actual">
              <Link href="/">Inicio</Link><span>/</span><span>{pathname.split('/').filter(Boolean).slice(-2).join(' / ')}</span>
            </nav>
          )}
        </header>
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}