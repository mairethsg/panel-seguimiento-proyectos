# Panel de seguimiento de proyectos

Aplicación web académica desarrollada con React 19 y Vite para consultar y hacer seguimiento a proyectos.

## Requisitos
- Node.js y npm.

## Instalación y ejecución
1. Clonar o descargar este repositorio.
2. Abrir la carpeta en Visual Studio Code.
3. Ejecutar `npm install`.
4. Ejecutar `npm run dev`.
5. Abrir la dirección local que muestre Vite (normalmente `http://localhost:5173`).

## Tecnologías
- React 19 y Vite.
- Bootstrap 5 y Bootstrap Icons.
- JavaScript: `useState`, `useEffect`, `useMemo`, `fetch` y `async/await`.
- JSON servido desde `public/proyectos.json`.

## Funcionalidades
- Indicadores de proyectos.
- Tabla de proyectos con responsable, categoría, estado, avance y fecha.
- Búsqueda y filtro por estado.
- Vista de detalle.
- Estados de carga, error y lista vacía.

## Consumo asíncrono
El servicio `src/services/projectService.js` usa `fetch('/proyectos.json')`, comprueba `response.ok` y convierte la respuesta a JSON. `App.jsx` inicia la petición con `useEffect` y administra la información con estado React.

## Compilar
Ejecutar `npm run build`. La carpeta de salida es `dist`.

## Documentos de apoyo
El repositorio incluye el informe de habilitación, guía de ejecución y guion para la sustentación. Completa el informe con tus datos y pruebas reales antes de presentarlo.

Los proyectos del JSON son datos ficticios de demostración. El enlace de despliegue se añadirá cuando se publique la aplicación.