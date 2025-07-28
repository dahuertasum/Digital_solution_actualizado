// Importa React y el hook useState para manejar el estado del componente
import React, { useState } from 'react';
// Importa axios para realizar solicitudes HTTP a la API
import axios from 'axios';

// Declaración del componente Login que recibe una propiedad "onLogin"
// "onLogin" es una función que se llamará cuando el login sea exitoso (para pasar el token al componente padre)
function Login({ onLogin }) {
  // Definición de estados:
  // "email" almacena el correo electrónico que ingresa el usuario
  const [email, setEmail] = useState('');
  // "contraseña" almacena la contraseña que ingresa el usuario
  const [contraseña, setcontraseña] = useState('');
  // "error" se usa para almacenar y mostrar mensajes de error, por ejemplo, si las credenciales son inválidas
  const [error, setError] = useState('');

  const SITE_KEY = "6LdRPZArAAAAAA_D7fgb8NUzxzMH7EJnBECfqg-Y"; // tu clave del sitio de Google



  // Función que se ejecuta cuando se envía el formulario de login
 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  const SITE_KEY = "6LdRPZArAAAAAA_D7fgb8NUzxzMH7EJnBECfqg-Y"; // reemplazá si cambia

  if (!window.grecaptcha) {
    console.error("grecaptcha no está cargado");
    setError("Error al cargar CAPTCHA");
    setLoading(false);
    return;
  }

  try {
    // Esperar a que grecaptcha esté listo
    window.grecaptcha.ready(async () => {
      const token = await window.grecaptcha.execute(SITE_KEY, { action: "login" });
      console.log("captchan:", token);

      // Enviar datos al backend
      const response = await axios.post("http://127.0.0.1:5000/login", {
        correo,
        contraseña,
        token,
      });

      const data = response.data;
      if (data.message === "Inicio de sesión exitoso") {
        localStorage.setItem("token", data.token);
        setError("");
        navigate("/productos");
      } else {
        setError(data.message);
      }
      setLoading(false);
    });
  } catch (error) {
    console.error("Error en login:", error);
    setError("Error al iniciar sesión");
    setLoading(false);
  }
};

  // Retorna el JSX que se renderizará
  return (
    <div>
      <h2>Iniciar Sesión</h2>
      {/* Si hay algún error, se muestra en un párrafo en color rojo */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {/* Formulario de login. Al enviar se llama a handleSubmit */}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email: </label>
          {/* Campo de entrada para el email. Su valor es "email" y se actualiza con setEmail */}
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
        </div>
        <div>
          <label>Contraseña: </label>
          {/* Campo de entrada para la contraseña. Su valor es "contraseña" y se actualiza con setcontraseña */}
          <input 
            type="password" 
            value={contraseña} 
            onChange={(e) => setcontraseña(e.target.value)} 
            required 
          />
        </div>
        {/* Botón para enviar el formulario */}
        <button type="submit">Ingresar</button>
      </form>
    </div>
  );
}

// Exporta el componente para que pueda ser usado en otros archivos
export default Login;
