import React, { useEffect, useState } from 'react';
import axios from "axios";
import '../style/CrearProve.css'; // Asegúrate de crear este archivo

function CrearProve() {

  const [nombre_empresa, setNombre_Empresa] = useState("");
  const [contacto, setContacto] = useState("");
  const [email, setEmail] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [proveedores, setProveedores] = useState([]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    }

    const data = {
      nombre_empresa,
      contacto,
      email
    };

    try {
      const response = await axios.post("http://localhost:5000/proveedores", data, config);
      console.log("Proveedor Creado", response.data);

      setNombre_Empresa("");
      setEmail("");
      setContacto("");
      setMostrarFormulario(false);
      obtenerProveedores(); // Refrescar lista
    } catch (error) {
      console.log("Error al crear Proveedores", error);
    }
  };

  const obtenerProveedores = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/proveedores", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setProveedores(data);
      console.log("proveedores son:", data)
    } catch (error) {
      console.error("Error al obtener proveedores", error);
    }
  };

  const EliminarProveedor = async (id) =>{

    try{
      const token = localStorage.getItem("token");
      const responde = await fetch(`http://localhost:5000/proveedores/${id}`,{
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        }

      })
      if(!responde.ok){
        throw new  Error ("Error al eliminar al proveedor")
      }
      const data = await responde.json();
      setProveedores((prevProveedores) => 
        prevProveedores.filter((proveedor) => proveedor.id_proveedor !== id )
    
      );
      await obtenerProveedores();
      } catch(error){
        console.error("Error en Fetch:", error);
      }

  }

  useEffect(() => {
    obtenerProveedores();
  }, []);

  return (
    <div className='proveedor-container'>
      <div className='proveedor-header'>
        <h1>Proveedores</h1>
        <button className="button-toggle" onClick={() => setMostrarFormulario(!mostrarFormulario)}>
          {mostrarFormulario ? "Cancelar" : "Añadir nuevo"}
        </button>
      </div>

      {mostrarFormulario && (
        <div className="form-container">
          <form className="proveedor-form" onSubmit={handleSubmit}>
            <input className="input-proveedor" type="text" placeholder="Nombre Empresa" value={nombre_empresa} onChange={(e) => setNombre_Empresa(e.target.value)} required />
            <input className="input-proveedor" type="text" placeholder="Contacto" value={contacto} onChange={(e) => setContacto(e.target.value)} required />
            <input className="input-proveedor" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit">Crear proveedor</button>
          </form>
        </div>
      )}

      <div className="proveedor-lista">
        <ul className="proveedor-cabecera">
          <li>Empresa</li>
          <li>Contacto</li>
          <li>Email</li>
          <li>Opciones</li>
        </ul>
        {proveedores.map((prov) => (
          <ul className="proveedor-fila" key={prov[0]}>
            <li>{prov[1]}</li>
            <li>{prov[2]}</li>
            <li>{prov[3]}</li>
            <li><button onClick={() => EliminarProveedor(prov[0])}>Eliminar</button>
            <button>Modificar</button>
            </li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default CrearProve;
