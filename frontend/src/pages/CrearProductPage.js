import axios from 'axios';
import { useState } from "react";

import "../style/CreateProduct.css";
import ProductosPage from "./ProductosPage";

function CrearProducPage() {
  
  const [nombre_producto, setNombreProducto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [id_proveedor, setIdProveedor] = useState("");
 
 
  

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
      nombre_producto,
      descripcion,
      precio: parseInt(precio),
      stock: parseInt(stock),
      id_proveedor: parseInt(id_proveedor)
    };

    const response = await axios.post("http://localhost:5000/productos", data, config);

    setNombreProducto('');
    setDescripcion('');
    setPrecio('');
    setStock('');
    setIdProveedor('');
  
  };
  

  return (

    <div className="container-create-product">

        <h1 className="titulo-seccion">
            Crear Producto
        </h1>

        <form
            className="form-create"
            onSubmit={handleSubmit}
        >

            <input
                className="create-input"
                type="text"
                placeholder="Nombre"
                value={nombre_producto}
                onChange={(e)=>setNombreProducto(e.target.value)}
                required
            />

            <input
                className="create-input"
                type="text"
                placeholder="Descripción"
                value={descripcion}
                onChange={(e)=>setDescripcion(e.target.value)}
                required
            />

            <input
                className="create-input"
                type="number"
                placeholder="Precio"
                value={precio}
                onChange={(e)=>setPrecio(e.target.value)}
                required
            />

            <input
                className="create-input"
                type="number"
                placeholder="Stock"
                value={stock}
                onChange={(e)=>setStock(e.target.value)}
                required
            />

            <input
                className="create-input"
                type="number"
                placeholder="ID Proveedor"
                value={id_proveedor}
                onChange={(e)=>setIdProveedor(e.target.value)}
                required
            />

            <button
                className="boton-create"
                type="submit"
            >
                Crear Producto
            </button>

        </form>

        <hr className="linea"/>

        <div className="listado-container">

            <h2 className="title-list">
                
            </h2>

            <ProductosPage/>

        </div>

    </div>

  );
}

export default CrearProducPage;
