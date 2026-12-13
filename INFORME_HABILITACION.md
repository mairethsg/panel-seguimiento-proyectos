# Informe del proyecto: Panel de seguimiento de proyectos

## 1. Tema elegido
Se desarrolló un panel web para consultar y hacer seguimiento a proyectos. La aplicación presenta un resumen general y un listado con el nombre del proyecto, responsable, categoría, estado, porcentaje de avance y fecha de entrega. También permite buscar proyectos y filtrar los resultados según su estado.

## 2. API o JSON utilizado
Para esta versión se utiliza un archivo JSON local llamado `proyectos.json`, ubicado en la carpeta `public`. El archivo contiene seis registros ficticios con los campos necesarios para mostrar la información. El archivo se solicita desde el navegador mediante `fetch`, por lo que los datos no están escritos directamente dentro de los componentes de la interfaz.

## 3. Arquitectura de componentes
La aplicación está organizada en componentes para separar responsabilidades:
- `Sidebar`: presenta la navegación lateral.
- `StatCard`: muestra cada indicador del resumen.
- `ProjectTable`: construye la tabla mediante un recorrido de los proyectos.
- `ProjectModal`: muestra los detalles del proyecto seleccionado.
- `App`: administra los estados principales, consulta los datos y coordina los componentes.
- `projectService`: contiene la función encargada de solicitar y validar los datos.

## 4. Explicación del flujo asíncrono
Al iniciar la aplicación, `useEffect` ejecuta la función `loadProjects`. Esta función utiliza `async/await` para esperar la respuesta de `getProjects`. El servicio utiliza `fetch` para solicitar `/proyectos.json`, comprueba que la respuesta sea correcta y convierte el contenido a JSON. Mientras se espera la respuesta, la interfaz muestra “Cargando proyectos...”. Si ocurre un problema, se actualiza el estado de error y se muestra un mensaje con la opción de volver a intentar. Cuando los datos llegan correctamente, se guardan en el estado `projects` y React actualiza la interfaz.

## 5. Evidencias de estados de carga, error y vacío
- **Carga:** al consultar los datos se muestra un indicador giratorio y el texto “Cargando proyectos...”.
- **Error:** si la solicitud falla, se presenta un aviso y un botón para intentar nuevamente. Para comprobarlo durante una prueba, se puede cambiar temporalmente el nombre del archivo JSON y recargar la aplicación; después se debe restaurar el nombre original.
- **Vacío:** si no hay coincidencias con el texto buscado o el filtro seleccionado, aparece el mensaje “No hay proyectos para mostrar” y la opción de limpiar filtros.

## 6. Dificultades y aprendizajes
Durante el desarrollo se deben revisar la organización de los componentes, la ruta del archivo JSON y el manejo de los diferentes estados de la interfaz. El ejercicio permite practicar la creación de componentes, el uso de estados con React, la consulta asíncrona con `fetch` y `async/await`, la representación de listas con `map` y el filtrado de información. Antes de la entrega se debe ejecutar y probar la aplicación en el equipo donde se realizará la sustentación.

**Nota para la entrega:** reemplazar o complementar este texto con las pruebas que efectivamente se realicen y las dificultades reales encontradas durante el trabajo.