import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardGraficos from "../components/DashboardGraficos";
import '../style/AdminPage.css';
import CrearCliente from "./CrearCliente";
import CrearProducPage from "./CrearProductPage";
import CrearProve from "./CrearProve";
import CrearUsuarios from "./CrearUsuarios";
import CrearVentas from "./CrearVentas";



function AdminDashBoard(){
    const [seccionActiva, setSeccionActiva] = useState("inicio");
    const navigate = useNavigate();
 
   
  
    useEffect(() => {
        const tipo_usuario = localStorage.getItem("tipo_usuario");

        // si NO existe → ir al login
        if (!tipo_usuario) {
            navigate("/loginpage");
            return;
        }

        // si existe pero NO es admin → ir al login
        if (tipo_usuario.toLowerCase() !== "admin") {
            navigate("/loginpage");
        }

    }, [navigate]);
    const nombreUsuario = localStorage.getItem('nombreUsuario');
  


    return (

        <div className="dashboard">

            <div className="sidebar">
                <h2  className="boton-admin"   onClick={() => setSeccionActiva("admin")}>Panel Admin</h2>
                <button onClick={() => setSeccionActiva("crearProducto")}>Productos</button>
                <button onClick={() => setSeccionActiva("crearVenta")}>Ventas</button>                
                <button onClick={() => setSeccionActiva("crearCliente")}>Clientes</button>
                <button onClick={() => setSeccionActiva("crearProve")}>Proveedores</button>
                <button onClick={() => setSeccionActiva("crearUsuario")}>Usuarios</button>
                <button onClick={() => navigate("/reportes")}>Reportes</button>
                <button onClick={() => navigate("/configuracion")}>Configuración</button>
                <div className="logout">
                    <button onClick={() => {
                        localStorage.clear();
                        navigate("/loginpage");
                    }}>Cerrar Sesión</button>
                </div>
            </div>

            <div className="main-content">

                <h1>¡Bienvenido, {nombreUsuario}! 👋</h1>

                {seccionActiva === "admin" && <DashboardGraficos />}

                {seccionActiva === "crearProducto" && <CrearProducPage />}

                {seccionActiva === "crearVenta" && <CrearVentas />}

                {seccionActiva === "crearCliente" && <CrearCliente />}

                {seccionActiva === "crearProve" && <CrearProve />}

                {seccionActiva === "crearUsuario" && <CrearUsuarios />}

            </div>
        </div>
    )





} export default AdminDashBoard;