# Guion para la sustentación (8 a 10 minutos)

**Importante:** practica con la aplicación abierta y explica con tus propias palabras. No leas todo literalmente.

## 1. Presentación (1 minuto)
“Buenos días. Mi proyecto se llama Panel de seguimiento de proyectos. Lo desarrollé como una aplicación web usando React y Vite. La idea es mostrar información de proyectos de manera organizada y permitir buscar y filtrar sus registros.”

## 2. Mostrar la interfaz (1 minuto)
“En la parte superior aparece el resumen general: total de proyectos, proyectos en progreso, completados y pendientes. Más abajo está la tabla con el nombre, responsable, categoría, estado, avance y fecha de entrega.”

## 3. Explicar componentes (1 minuto)
“Separé la interfaz en componentes para que cada uno tenga una responsabilidad. Sidebar muestra la navegación; StatCard muestra indicadores; ProjectTable muestra la lista; ProjectModal muestra los detalles. App coordina la pantalla y projectService se encarga de solicitar los datos.”

## 4. Demostrar búsqueda y filtros (1 minuto)
“Puedo buscar por nombre del proyecto o por responsable. También puedo seleccionar un estado. React actualiza los resultados cuando cambia el texto o el filtro.” Haz una búsqueda y cambia el filtro delante del docente.

## 5. Explicar el JSON y la asincronía (2 minutos)
“Los datos están en public/proyectos.json. No están escritos directamente en la tabla. En projectService utilizo fetch para solicitar el archivo y response.json para convertir la respuesta. La función es asíncrona y usa async/await. En App, useEffect inicia la carga cuando se abre la página. Cuando llegan los datos, se guardan en useState y React vuelve a dibujar la interfaz.”

## 6. Demostrar estados (1 a 2 minutos)
- **Carga:** pulsa Actualizar y observa el indicador; si es demasiado rápido, explica que aparece mientras la petición está pendiente.
- **Vacío:** busca un texto que no exista y muestra el mensaje para limpiar filtros.
- **Error:** solo si ya lo probaste, renombra temporalmente proyectos.json, recarga para mostrar el error y restaura el nombre original.

## 7. Cierre (1 minuto)
“Con este proyecto practiqué React, componentes, estado, filtros, renderizado de listas y consumo asíncrono de un JSON. También aprendí a separar la consulta de datos de la parte visual. Muchas gracias.”

## Preguntas que podrían hacerte
**¿Qué hace fetch?** Realiza una solicitud para obtener un recurso, en este caso el archivo JSON.

**¿Por qué se usa async/await?** Para esperar el resultado de la operación asíncrona y manejarlo de una forma más clara.

**¿Qué hace useEffect?** Ejecuta una acción relacionada con el ciclo de vida; aquí inicia la carga al montar el componente.

**¿Qué hace useState?** Guarda valores que pueden cambiar y provocan que React actualice la interfaz.

**¿Qué hace map?** Recorre los proyectos para crear las filas de la tabla.

**¿Cómo se maneja el error?** Se captura con try/catch, se guarda el mensaje y se muestra una sección condicional.

**¿Por qué el JSON es local?** La guía permite una API pública, API simulada o archivo JSON servido. En este proyecto se eligió un JSON local servido por Vite para practicar el consumo asíncrono sin depender de un servicio externo.