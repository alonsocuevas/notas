'use client';

import { useState, memo, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { displayNameFromPath } from '@/lib/notes-utils';

// --- Componente FileTree ---
// Este componente renderiza de forma recursiva la estructura de archivos y carpetas (el "árbol").
// Utiliza `memo` para optimizar el rendimiento, evitando re-renderizados si sus props no cambian.

const FileTree = memo(function FileTree({ node, onFileClick, currentPath, searchQuery = '' }) {
  // `node`: Objeto que representa un archivo o carpeta en el árbol.
  // `onFileClick`: Función que se ejecuta cuando se hace clic en un archivo.

  const isValid = node && typeof node.name !== 'undefined' && typeof node.path !== 'undefined';
  const isDirectory = Boolean(isValid && node.children);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isDirectory && currentPath?.startsWith(`/notes${node.path}/`)) {
      setIsOpen(true);
    }
  }, [currentPath, isDirectory, node?.path]);

  const query = searchQuery.trim().toLocaleLowerCase();
  const nodeMatches = candidate => {
    if (!query || candidate.name.toLocaleLowerCase().includes(query)) return true;
    return candidate.children?.some(nodeMatches) || false;
  };
  const visibleChildren = node?.children?.filter(nodeMatches);

  // --- Función para Expandir/Contraer ---
  // `handleToggle` cambia el estado `isOpen` cuando se hace clic en una carpeta.
  // `useCallback` memoriza la función para que no se recree en cada renderizado, mejorando el rendimiento.
  const handleToggle = useCallback(() => {
    if (isDirectory) {
      setIsOpen(!isOpen);
    }
  }, [isDirectory, isOpen]);

  if (!isValid) return null;

  // --- Renderizado del Nodo Raíz (sin nombre) ---
  // Si el nodo no tiene nombre, se asume que es el nodo raíz del árbol.
  // Renderiza directamente a sus hijos sin mostrar nada para sí mismo.
  if (node.name === '') {
    return (
      <ul className="file-tree">
        {visibleChildren?.map(child => (
          <li key={child.path}>
            <FileTree node={child} onFileClick={onFileClick} currentPath={currentPath} searchQuery={searchQuery} />
          </li>
        ))}
      </ul>
    );
  }

  // --- Renderizado de un Archivo ---
  // Si el nodo no es una carpeta, se renderiza como un enlace.
  if (!isDirectory) {
    // Limpia el nombre del archivo para mostrar (ej: "MiNota.md" -> "MiNota").
    const displayName = node.name ? node.name.replace(/\.md$/i, '') : displayNameFromPath(node.path);
    return (
      // `Link` de Next.js para una navegación rápida del lado del cliente.
      <Link href={`/notes${node.path}`}>
        <div
          className={`file-link ${currentPath === `/notes${node.path}` ? 'active' : ''}`}
          onClick={onFileClick} // Cierra el sidebar en móvil al hacer clic.
        >
          <span className="ml-2">{displayName}</span>
        </div>
      </Link>
    );
  }

  // --- Renderizado de una Carpeta ---
  // Si el nodo es una carpeta con nombre, se renderiza como un elemento desplegable.
  return (
    <div className="my-1">
      {/* El `div` que actúa como botón para expandir/contraer */}
      <button type="button" onClick={handleToggle} className="folder-toggle" aria-expanded={isOpen || Boolean(query)}>
        {/* Muestra una flecha diferente dependiendo de si está abierto o cerrado */}
        <span className="folder-caret">{isOpen || query ? '⌄' : '›'}</span>
        <span className="folder-name">{node.name}</span>
      </button>

      {/* Si la carpeta está abierta (`isOpen` es true), renderiza a sus hijos */}
      {(isOpen || query) && (
        <ul className="folder-children">
          {visibleChildren?.map(child => (
            <li key={child.path}>
              {/* Llamada recursiva: `FileTree` se llama a sí mismo para cada hijo */}
              <FileTree node={child} onFileClick={onFileClick} currentPath={currentPath} searchQuery={searchQuery} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});

export default FileTree;
