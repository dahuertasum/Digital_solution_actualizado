import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import '../style/AdminPage.css';
import CrearProducPage from "./CrearProductPage";
import ProductosPage from "./ProductosPage";
import CrearUsuarios from "./CrearUsuarios";
import CrearVentas from "./CrearVentas";
import CrearCliente from "./CrearCliente";
import CrearProve from "./CrearProve";
import DashboardGraficos from "../components/DashboardGraficos";



function AdminDashBoard(){
    const [seccionActiva, setSeccionActiva] = useState("inicio");
    const navigate = useNavigate();
 
   
  
    useEffect(() => {
        const tipo_usuario = localStorage.getItem("tipo_usuario");
        
       

       
        if (tipo_usuario && tipo_usuario.toLowerCase() !== "admin") {
            navigate("/loginPage");
        }
      
    },[navigate]);

    const nombreUsuario = localStorage.getItem('nombreUsuario');
  


    return (

        <div className="dashboard">

            <div className="sidebar">
                <h2  className="boton-admin"   onClick={() => setSeccionActiva("admin")}>Panel Admin</h2>
                <button onClick={() => setSeccionActiva("crearProducto")}>Crear Producto</button>
                <button onClick={() => setSeccionActiva("crearVenta")}>Crear Venta</button>
                <button onClick={() => setSeccionActiva("listProduct")}>Lista de Productos</button>
                <button onClick={() => setSeccionActiva("crearCliente")}>Clientes</button>
                <button onClick={() => setSeccionActiva("crearProve")}>Proveedores</button>
                <button onClick={() => setSeccionActiva("crearUsuario")}>Usuarios</button>
                <button onClick={() => navigate("/reportes")}>Reportes</button>
                <button onClick={() => navigate("/configuracion")}>Configuración</button>
                <div className="logout">
                    <button onClick={() => {
                        localStorage.clear();
                        navigate("/loginPage");
                    }}>Cerrar Sesión</button>
                </div>
            </div>

            <div className="main-content">
                <h1>¡Bienvenido,{nombreUsuario}! Eres el Mejor </h1>
                {seccionActiva === "admin" &&  <DashboardGraficos/>}
               

               
                {seccionActiva === "crearProducto" && <CrearProducPage />}
                {seccionActiva === "crearVenta" && <p>Aquí irá el formulario de crear venta</p>}
                {seccionActiva === "listProduct" && <ProductosPage />}
                {seccionActiva === "crearUsuario" && <CrearUsuarios />}
                {seccionActiva === "crearVenta" && <CrearVentas />}
                {seccionActiva === "crearProve" && <CrearProve />}
                {seccionActiva === "crearCliente" && <CrearCliente />}

               
                
                
                {/* Puedes añadir aquí tarjetas, gráficos o tablas */}
            </div>
        </div>
    )





} export default AdminDashBoard;