// Importa React y el hook useState para manejar el estado de este componente
import React, { useState } from 'react';
// Importa axios para realizar solicitudes HTTP a la API
import axios from 'axios';
import { useAuth } from '../context/AuthContext';


// Componente funcional para crear un producto.
// Recibe la propiedad "onProductCreated" que es una función que se llamará después de crear un producto exitosamente, para refrescar la lista en el componente padre.
function CreateProduct({ onProductCreated }) {
  // Estados para cada campo del formulario
  const [nombre_producto, setNombreProducto] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [id_proveedor, setIdProveedor] = useState('');
  // Estado para almacenar y mostrar mensajes de error si la creación falla
  const [error, setError] = useState('');
  const { user } = useAuth();

  // Función que se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que el formulario recargue la página al enviar
    setError(''); // Limpia cualquier mensaje de error previo

    try {
      // Obtiene el token de autenticación almacenado en localStorage
      const token = localStorage.getItem('token');
      
      // Configura los headers de la solicitud, incluyendo el Content-Type y el Authorization con el token JWT
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      };

      // Prepara los datos a enviar en la solicitud POST
      // Se convierte el precio a número de punto flotante y el stock e id_proveedor a enteros para asegurarse de que tengan el tipo correcto
      const data = {
        nombre_producto,
        descripcion,
        precio: parseFloat(precio),
        stock: parseInt(stock),
        id_proveedor: parseInt(id_proveedor)
      };

      // Envía la solicitud POST a la API en la ruta /productos con los datos y la configuración de headers
      const response = await axios.post('http://127.0.0.1:5000/productos', data, config);
      console.log("Producto creado:", response.data);
      
      // Si la creación es exitosa, llama a la función onProductCreated para refrescar la lista de productos en el componente padre
      onProductCreated();
      
      // Limpia el formulario, reiniciando los valores de los estados
      setNombreProducto('');
      setDescripcion('');
      setPrecio('');
      setStock('');
      setIdProveedor('');
    } catch (err) {
      // Si ocurre algún error, se muestra en la consola y se actualiza el estado de error para notificar al usuario
      console.error(err);
      setError('No se pudo crear el producto');
    }
  };
  if (user?.tipo_usuario !== 'admin') {
    return <p>No tienes permisos para crear productos</p>;
  }

  // Renderizado del componente: muestra el formulario para crear un producto y un mensaje de error en caso de existir
  return (
    <div>
      <h2>Crear Producto</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {/* Formulario para crear un producto; al enviarse se llama a handleSubmit */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre del producto:</label>
          <input 
            type="text"
            value={nombre_producto}
            onChange={(e) => setNombreProducto(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Descripción:</label>
          <input 
            type="text"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Precio:</label>
          <input 
            type="number"
            step="0.01" // Permite decimales
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Stock:</label>
          <input 
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </div>
        <div>
          <label>ID Proveedor:</label>
          <input 
            type="number"
            value={id_proveedor}
            onChange={(e) => setIdProveedor(e.target.value)}
            required
          />
        </div>
        {/* Botón para enviar el formulario y crear el producto */}
        <button type="submit">Crear Producto</button>
      </form>
    </div>
  );
}

// Exporta el componente para poder importarlo en otros archivos
export default CreateProduct;
