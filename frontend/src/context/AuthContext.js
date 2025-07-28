import { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null); // Aquí guardaremos los datos del usuario

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const datos = JSON.parse(atob(token.split('.')[1])); // decodificamos el JWT
        setUsuario({
          nombre: datos.nombre,
          tipo_usuario: datos.tipo_usuario,
        });
      } catch (err) {
        console.error('Token inválido', err);
        setUsuario(null);
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ usuario }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
