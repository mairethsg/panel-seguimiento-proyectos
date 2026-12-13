// Servicio encargado de consultar los datos del archivo JSON.
export async function getProjects() {
  const response = await fetch('/proyectos.json')

  // fetch no considera error una respuesta HTTP como 404; por eso se valida.
  if (!response.ok) {
    throw new Error(`Error del servidor: ${response.status}`)
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    throw new Error('El formato de los datos no es válido.')
  }

  return data
}