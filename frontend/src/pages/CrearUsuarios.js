import React, { useEffect, useState } from 'react';
import axios from "axios";
import '../style/CreateUser.css';

function CrearUsuarios() {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [tipo_usuario, setTipoUsuario] = useState("");
    const [id_rol, setIdRol] = useState("");
    const [mostrar_usuarios, setMostrar_Usuarios] = useState([]);
    
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [modoEdicion, setModoEdicion] = useState(false);
    const [usuarioEditando, setUsuarioEditando] = useState(null);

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
            nombre,
            email,
            contraseña,
            tipo_usuario,
            id_rol: parseInt(id_rol)
        };

        try {
            const response = await axios.post("http://localhost:5000/usuarios", data, config);
            console.log("Usuario creado:", response.data);

            // Limpiar campos
            setNombre("");
            setEmail("");
            setContraseña("");
            setTipoUsuario("");
            setIdRol("");

            // Refrescar la lista de usuarios
            obtenerUsuarios();
        } catch (error) {
            console.error("Error al crear usuario:", error);
        }
    };

    const obtenerUsuarios = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch("http://localhost:5000/usuarios", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!response.ok) {
                throw new Error("Error al obtener los Usuarios");
            }
            const data = await response.json();
            setMostrar_Usuarios(data);
            console.log("Usuarios obtenidos:", data);
        } catch (error) {
            console.error("Error en fetch:", error);
        }
    };


    const eliminarUsuario = async (id) => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`http://localhost:5000/usuarios/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error("Error al eliminar el Usuario");
            }

            const data = await response.json();
            console.log("Usuario eliminado:", data);

            // 🧼 Filtra el usuario eliminado del array actual
            setMostrar_Usuarios((prevUsuarios) =>
                prevUsuarios.filter((usuario) => usuario.id_usuarios !== id)
            );
        } catch (error) {
            console.error("Error en Fetch:", error);
        }
    };
    const iniciarEdicion = (usuario) => {
        setModoEdicion(true);
        setUsuarioEditando(usuario);

        setMostrarFormulario(true);

        // Llenar el formulario con los datos del usuario que se va a editar
        setNombre(usuario.nombre);
        setEmail(usuario.email);
        setContraseña(""); // Nunca mostramos la real
        setTipoUsuario(usuario.tipo_usuario);
        setIdRol(usuario.id_rol.toString());
    };

    const actualizarUsuario = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        const data = {
            nombre,
            email,
            contraseña,
            tipo_usuario,
            id_rol: parseInt(id_rol)
        };

        try {
            const response = await fetch(`http://localhost:5000/usuarios/${usuarioEditando.id_usuarios}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) throw new Error("No se pudo actualizar el usuario");

            const usuarioActualizado = await response.json();

            // Actualizar el usuario en la lista
            setMostrar_Usuarios((prev) =>
                prev.map((u) =>
                    u.id_usuarios === usuarioEditando.id_usuarios ? usuarioActualizado : u
                )
            );

            // Limpiar formulario
            setModoEdicion(false);
            setUsuarioEditando(null);
            setNombre("");
            setEmail("");
            setContraseña("");
            setTipoUsuario("");
            setIdRol("");

        } catch (error) {
            console.error("Error actualizando:", error);
        }
    };










    useEffect(() => {
        obtenerUsuarios();
    }, []);

    return (
        <div className="user-container">
            <div className="title-users">
                <h1>Usuarios</h1>
                <button className="button-user" onClick={() => setMostrarFormulario(!mostrarFormulario)}>
                    {mostrarFormulario ? "Cancelar" : "Añadir nuevo"}
                </button>
            </div>

            {mostrarFormulario && (
                <div className="container-creact-user">
                    <form className="form-user" onSubmit={modoEdicion ? actualizarUsuario : handleSubmit}>
                        <input className="create-user" type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                        <input className="create-user" type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        <input className="create-user" type="password" placeholder="Contraseña" value={contraseña} onChange={(e) => setContraseña(e.target.value)} required />
                        <input className="create-user" type="text" placeholder="Perfil" value={tipo_usuario} onChange={(e) => setTipoUsuario(e.target.value)} required />
                        <input className="create-user" type="number" placeholder="Id_Rol" value={id_rol} onChange={(e) => setIdRol(e.target.value)} required />
                        <button type="submit">
                            
                            {modoEdicion ? "Actualizar usuario" : "Crear usuario"}
                        </button>
                    </form>
                </div>
            )}

            <div className="container_lista">
                <ul className="info_lista">
                    <li>ID Usuario</li>
                    <li>Nombre</li>
                    <li>Email</li>
                    <li>Contraseña</li>
                    <li>Perfil</li>
                    <li>Rol</li>
                    <li>Opciones</li>
                </ul>

                {mostrar_usuarios.map((usuario) => (
                    <ul className='info_lista' key={usuario.id_usuarios}>
                        <li>{usuario.id_usuarios}</li>
                        <li>{usuario.nombre}</li>
                        <li>{usuario.email}</li>
                        <li>{'*************'}</li>
                        <li>{usuario.tipo_usuario}</li>
                        <li>{usuario.id_rol}</li>
                        <li><button onClick={() => eliminarUsuario(usuario.id_usuarios)}>Eliminar</button>

                        <button onClick={() => iniciarEdicion(usuario)}>Modificar</button>
                        
                        </li>
                    </ul>
                ))}
            </div>
        </div>
    );
}

export default CrearUsuarios;
