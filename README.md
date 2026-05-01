# Notas
Aplicación de notas técnicas con interfaz tipo IDE...

## ❗ Problema
Las herramientas como Notion o editores genéricos:
- mezclan demasiadas funciones
- no están optimizadas para lectura técnica
- dificultan la navegación rápida entre notas de código

## 💡 Solución
Aplicación enfocada en:
- lectura rápida de notas técnicas
- interfaz tipo IDE
- contenido basado en Markdown estructurado

## 🚀 Diferenciación
- Interfaz tipo IDE (pensada para desarrolladores)
- Carga directa desde archivos Markdown (control total con Git)
- Sin dependencias de bases de datos ni plataformas externas

## 🆚 Comparación
| Herramienta | Enfoque |
|------------|--------|
| Notion     | generalista, muchas funciones |
| Obsidian   | personal, basado en archivos |
| Este proyecto | lectura técnica estructurada tipo IDE |

## 🚀 Demo
### [Link a proyecto "Notas" desplegado](https://notas-dun.vercel.app/)

## 📸 Preview

![texto](readme-img/captura01.png)
![texto](readme-img/captura02.png)
![texto](readme-img/captura03.png)

## 🧠 Descripción

Aplicación web para gestión y visualización de notas técnicas en formato Markdown,
diseñada para desarrolladores que requieren una interfaz limpia tipo IDE y acceso rápido a contenido estructurado.

Actualmente el contenido se gestiona vía archivos Markdown en el repositorio.
Esto responde a una decisión de simplicidad en esta etapa inicial.

## ⚙️ Tecnologías

- Next.js (SSR / routing)
- React (UI)
- Tailwind CSS (estilos)
- Markdown como fuente de datos
 
**Procesamiento de Markdown:**
react-markdown, remark-gfm, rehype-highlight

## 🔑 Funcionalidades
- Renderizado de notas Markdown
- Navegación estructurada por archivos
- Resaltado de sintaxis
- Interfaz tipo IDE con paneles ajustables

## 🏗️ Arquitectura
Arquitectura orientada a simplicidad y lectura rápida, evitando complejidad innecesaria.

- Next.js como framework principal
- Separación en UI, lógica y datos
- Markdown como fuente de datos estática

### Capas del sistema

### 1. Presentación (UI)
* `components/`
* Renderiza la interfaz (sidebar, visor, layout tipo IDE)
***
### 2. Enrutamiento y renderizado
* `app/`
* Controla qué se muestra según la URL
* Maneja el ciclo de render (SSR/SSG propio de Next.js)
***
### 3. Lógica de aplicación
* `lib/`
* Lee archivos Markdown
* Procesa contenido (parseo, metadatos, etc.)
***
### 4. Fuente de datos
* `notes/`
* Archivos `.md`
* No hay base de datos, todo viene del sistema de archivos
***
## Flujo real de la aplicación
```
Usuario → Ruta (app/) → Componentes → Lógica (lib/) → Archivos Markdown (notes/)
```

## 🧪 Cómo ejecutarlo
1. git clone https://github.com/alonsocuevas/notas.git
2. cd notas
3. npm install
4. npm run dev
5. abrir http://localhost:3000

## 📌 Decisiones técnicas

### Framework principal — Next.js
Se eligió para simplificar el enrutamiento y el renderizado sin configurar un backend separado. 

**Beneficio:** menos complejidad, mejor organización y despliegue directo.
***
### Librería de interfaz — React
Se utiliza para construir componentes reutilizables y mantener una UI modular.

**Beneficio:** separación clara de la interfaz y facilidad para escalar componentes.
***
### Estilos — Tailwind CSS
Se eligió para construir rápidamente una interfaz tipo IDE sin escribir CSS complejo.

**Beneficio:** desarrollo rápido y consistencia visual.
***
### Renderizado de Markdown — react-markdown
Permite convertir archivos Markdown a HTML dentro de la app.

**Beneficio:** reduce complejidad y mantiene enfoque en la UI.
***
### Plugins de Markdown
* remark-gfm → soporte extendido (tablas, listas)
* rehype-highlight → resaltado de código
* rehype-raw → permite HTML embebido

**Beneficio:** mejora la lectura técnica sin complejidad adicional.
***
### Manejo de contenido — gray-matter
Se usa para extraer metadatos desde los archivos Markdown.

**Beneficio:** permite estructurar contenido sin base de datos.
***
### Fuente de datos 
Se optó por usar archivos Markdown en lugar de una base de datos.

**Por qué:** el proyecto por ahora está orientado a lectura, no a edición.

**Beneficio**
 simplicidad, control total del contenido y uso de Git como sistema de versionado.
***
### UI avanzada — react-resizable-panels
Se utiliza para replicar una experiencia tipo IDE con paneles ajustables.

**Beneficio:** mejora la usabilidad y diferencia visual del proyecto.
***
## 📈 Mejoras futuras

### Editor integrado
Permitir crear/editar notas desde la UI.
* Mantienes Markdown
* Eliminás dependencia de Git manual
***
### Búsqueda de notas
* Por título y contenido
* Filtro en tiempo real
***
### Persistencia de datos
* Migrar a DB (ej:Postgres)
***
### API interna
* Endpoints para:
  * obtener notas
  * crear/editar
***
### Autenticación
* Solo tú editas, otros leen
***
### Vista tipo “live preview”
* Vista previa en tiempo real de Markdown, permitiendo visualizar el contenido renderizado mientras se escribe.
