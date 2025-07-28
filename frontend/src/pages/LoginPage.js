// Importa React y el hook useState para manejar el estado del componente
import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
// Importa axios para realizar solicitudes HTTP a la API
import axios from 'axios';
import '../style/Login.css';

// Declaración del componente Login que recibe una propiedad "onLogin"
// "onLogin" es una función que se llamará cuando el login sea exitoso (para pasar el token al componente padre)
function LoginPage({ onLogin }) {
  // Definición de estados:

  const navigate = useNavigate();
  // "email" almacena el correo electrónico que ingresa el usuario
  const [email, setEmail] = useState('');
  // "contraseña" almacena la contraseña que ingresa el usuario
  const [contraseña, setcontraseña] = useState('');
  // "error" se usa para almacenar y mostrar mensajes de error, por ejemplo, si las credenciales son inválidas
  const [error, setError] = useState('');

  // Función que se ejecuta cuando se envía el formulario de login
  const handleSubmit = async (e) => {
    e.preventDefault(); // Previene el comportamiento por defecto del formulario (que recargue la página)
    
    // Muestra en la consola los valores actuales de email y contraseña para depuración
    console.log("Email:", email);
    console.log("Contraseña:", contraseña);

    try {
      // Realiza una solicitud POST a la API para el login.
      // Se envía un objeto JSON con las propiedades "email" y "contraseña".
      // Es importante que el nombre de la propiedad coincida con lo que espera la API.
      const response = await axios.post('http://127.0.0.1:5000/login', { 
        email: email, 
        contraseña: contraseña 
      });
      
      // Extrae el token de la respuesta de la API
      const token = response.data.token;
      const tipo_usuario = response.data.tipo_usuario;
   
      
     
   
   
      
      // Guarda el token en el localStorage para que pueda usarse en peticiones futuras (persistencia)
      localStorage.setItem('token', token);
      localStorage.setItem("tipo_usuario",tipo_usuario)
      localStorage.setItem('nombreUsuario', response.data.nombre);
     
      navigate("/admin");
      
      // Llama a la ñfunción "onLogin" pasada como propiedad, enviando el token.
      // Esto permite que el componente padre sepa que el usuario ha iniciado sesión correctamente.
      onLogin(token);
    } catch (err) {
      // Si ocurre algún error (por ejemplo, credenciales inválidas), se captura aquí
      console.error(err);
      // Se actualiza el estado "error" para mostrar un mensaje en la interfaz
      setError('Credenciales inválidas');
    }
  };

  // Retorna el JSX que se renderizará
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Iniciar Sesión</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Contraseña:</label>
            <input 
              type="password" 
              value={contraseña} 
              onChange={(e) => setcontraseña(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="login-button">Ingresar</button>
        </form>
      </div>
  </div>
  );
}

// Exporta el componente para que pueda ser usado en otros archivos
export default LoginPage;
