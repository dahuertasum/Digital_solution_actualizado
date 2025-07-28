// Importa axios para realizar solicitudes HTTP a la API
import axios from 'axios';

// Define la URL base de la API Flask. Aquí se asume que tu backend se está ejecutando en 127.0.0.1 en el puerto 5000.
const API_URL = 'http://127.0.0.1:5000'; 

// Exporta una función asíncrona para obtener los productos desde la API
export const getProductos = async () => {
  try {
    // Realiza una solicitud GET a la ruta /productos concatenada a la URL base de la API
    const response = await axios.get(`${API_URL}/productos`);
    // Retorna los datos obtenidos de la respuesta de la API (generalmente en formato JSON)
    return response.data;
  } catch (error) {
    // Si ocurre algún error, lo muestra en la consola
    console.error("Error al obtener productos:", error);
    // Y retorna un arreglo vacío para evitar que la aplicación se rompa
    return [];
  }
};
