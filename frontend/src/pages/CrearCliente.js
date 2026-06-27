import axios from 'axios';
import { useEffect, useState } from "react";
import '../style/CrearCliente.css';

function CrearCliente () {
  const [id_usuarios, setId_Usuarios] = useState("");
  const [direccion, setDireccion] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mostrarcliente, setMostrar_Cliente] = useState([]); 

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    };

    const data = {
      id_usuarios: parseInt(id_usuarios),
      direccion,
      telefono: parseInt(telefono),
    };

    try {
      const responde = await axios.post("http://localhost:5000/clientes", data, config);
      console.log("Cliente Creado", responde.data);

      // Limpiar campos
      setId_Usuarios("");
      setDireccion("");
      setTelefono("");

      // ✅ actualizar lista después de crear
      obtenerCliente();

    } catch (error) {
      console.log("Error al crear al cliente");
    }
  };

  const obtenerCliente = async () => {
    try {
      const token = localStorage.getItem("token");

      const responde = await fetch("http://localhost:5000/clientes", {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!responde.ok) {
        throw new Error("Error al obtener los Clientes");
      }

      const data = await responde.json();
      setMostrar_Cliente(data);
      console.log("Clientes obtenidos", data);

    } catch (error) {
      console.error("Error en fetch:", error);
    }
  };

  // ✅ obtener los clientes al cargar el componente
  useEffect(() => {
    obtenerCliente();
  }, []);

  return (
    <div className="container-clientes">
      <h1>Clientes</h1>

      <form className="form-clientes" onSubmit={handleSubmit}>
        <input
          className="input-cliente"
          type="number"
          placeholder="Id Usuario"
          value={id_usuarios}
          onChange={(e) => setId_Usuarios(e.target.value)}
          required
        />
        <input
          className="input-cliente"
          type="text"
          placeholder="Dirección"
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
          required
        />
        <input
          className="input-cliente"
          type="number"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          required
        />
        <button type="submit" className="boton-crear-cliente">Crear Cliente</button>
      </form>

      <div className="lista-clientes">
        <ul className="header">
          <li>ID Cliente</li>
          <li>ID Usuario</li>
          <li>Dirección</li>
          <li>Teléfono</li>ñ
          <li>Opciones</li>
        </ul>

        {mostrarcliente.map((cliente) => (
          <ul key={cliente.id_clientes}>
            <li>{cliente[0]}</li>
            <li>{cliente[1]}</li>
            <li>{cliente[2]}</li>
            <li>{cliente[3]}</li>
            <li>
              <button className="boton-eliminar">Eliminar</button>
              <button className="boton-modificar">Modificar</button>
            </li>
          </ul>
        ))}
      </div>
    </div>

  );
}

export default CrearCliente;
