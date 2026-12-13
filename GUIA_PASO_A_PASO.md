# Guía para ejecutar, probar y explicar el proyecto

## A. Preparar el computador
1. Instala Node.js desde https://nodejs.org/ (elige la versión LTS).
2. Instala Visual Studio Code.
3. Clona o descarga el repositorio.
4. Abre Visual Studio Code y selecciona **Archivo > Abrir carpeta**. Escoge `panel-seguimiento-proyectos`.

## B. Ejecutar la aplicación
1. En VS Code abre **Terminal > Nueva terminal**.
2. Comprueba Node: `node -v`.
3. Comprueba npm: `npm -v`.
4. Instala las dependencias: `npm install`.
5. Inicia el servidor: `npm run dev`.
6. Abre en el navegador la dirección que aparece en la terminal, normalmente `http://localhost:5173`.
7. Para detener el servidor, vuelve a la terminal y presiona `Ctrl + C`.

## C. Probar los requisitos del profesor
1. **Datos asíncronos:** recarga la página. Durante la consulta debe aparecer “Cargando proyectos...” y después la tabla.
2. **Búsqueda:** escribe “inventario” en el buscador. La tabla debe mostrar el proyecto coincidente.
3. **Filtro:** selecciona “Completado”. Deben quedar únicamente los proyectos con ese estado.
4. **Estado vacío:** escribe una palabra que no exista. Debe aparecer “No hay proyectos para mostrar”.
5. **Limpiar filtros:** presiona el botón para volver a mostrar todos los proyectos.
6. **Detalle:** pulsa “Ver” en una fila. Debe abrirse una ventana con la información del proyecto.
7. **Error:** detén el servidor con `Ctrl + C` y recarga la página. La consulta debe fallar y aparecer el mensaje de error. Vuelve a iniciar el servidor después de esta prueba.

## D. Entender los archivos principales
- `src/main.jsx`: inicia React y carga Bootstrap y los estilos.
- `src/App.jsx`: controla la aplicación. `useState` guarda datos y filtros; `useEffect` inicia la consulta; `useMemo` calcula los resultados filtrados.
- `src/services/projectService.js`: contiene `getProjects`, que usa `fetch` y `async/await`.
- `public/proyectos.json`: contiene los datos que recibe la aplicación.
- `src/components/ProjectTable.jsx`: recorre el arreglo con `map` y muestra cada proyecto.
- `src/components/StatCard.jsx`: recibe información por `props` y presenta un indicador.
- `src/components/ProjectModal.jsx`: muestra los detalles del proyecto seleccionado.
- `src/styles.css`: define colores, tamaños y adaptación a pantallas pequeñas.

## E. Conceptos que debes poder explicar
- **Componente:** parte de la interfaz que se puede reutilizar.
- **Props:** datos que un componente recibe de otro componente.
- **Estado (`useState`):** información que puede cambiar y provocar que React actualice la pantalla.
- **`useEffect`:** hook que permite ejecutar una tarea cuando el componente se monta; aquí inicia la consulta.
- **`fetch`:** función del navegador para solicitar recursos.
- **Asincronía:** permite esperar una respuesta sin detener toda la interfaz.
- **`async/await`:** sintaxis para trabajar de forma más clara con promesas.
- **JSON:** formato de texto usado para representar datos estructurados.
- **Renderizado cíclico:** crear elementos de interfaz recorriendo una lista, aquí con `map`.
- **Renderizado condicional:** mostrar contenido según una condición, por ejemplo carga, error o lista vacía.
- **`filter`:** crea una lista nueva con los elementos que cumplen una condición.

## F. Antes de entregar
- Ejecuta `npm run build` y verifica que termine sin errores.
- Comprueba la aplicación en computador y celular.
- Mantén el repositorio actualizado con commits que describan cambios reales.
- Publica la aplicación en un servicio de despliegue, por ejemplo Vercel.
- Actualiza el informe con capturas reales de los estados de carga, error y vacío.
- Copia el código fuente, README, informe y enlaces en el CD rotulado, como indica la guía del profesor.
- Practica la sustentación de 8 a 10 minutos. No afirmes que hiciste pruebas que no hayas realizado.

## G. Guion de práctica para la sustentación
1. Presentación del problema y objetivo del panel.
2. Explicación breve de la interfaz y los indicadores.
3. Demostración del buscador, filtro y detalle de un proyecto.
4. Explicación del archivo JSON y del servicio `getProjects`.
5. Explicación de `useEffect`, `useState`, `async/await` y `fetch`.
6. Demostración de carga, error y lista vacía.
7. Explicación de cómo se organizaron los componentes y cierre con aprendizajes.

Este guion es una guía de estudio: debes adaptarlo a lo que realmente hayas ejecutado y comprendido.