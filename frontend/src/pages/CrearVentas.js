import { useState } from "react";
import axios from 'axios';

function CrearVentas(){
    const [fecha_venta, setFechaVenta] = useState("");
    const [id_clientes, setIdClientes] = useState("");
    const [total, setTotal] = useState("");
    const [metodo_pago, setMetodoPago] = useState("");
    const [id_usuarios, setIdUsuarios] = useState("");

    const handleSubmit = async(e) =>{
        e.preventDefault();

        const token = localStorage.getItem("token"); 
        const config = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        }
        const data ={
            fecha_venta,
            id_clientes: parseInt(id_clientes) ,
            total: parseFloat(total),
            metodo_pago,
            id_usuarios: parseInt(id_usuarios)

        }

        const response =  await axios.post("http://localhost:5000/ventas", data, config);

        setFechaVenta("");
        setIdClientes("");
        setMetodoPago("");
        setTotal("");
        setIdUsuarios("");

    }
    return(
        <div className="container-create-product">
            <h1>Crear Ventas</h1>
            <form className="form-create" onSubmit={handleSubmit}>
                <input className="create-input"
                type="datetime-local"
                placeholder="Fecha de la Venta"
                value={fecha_venta}
                onChange={(e) => setFechaVenta(e.target.value)}
                required
                />
                <input className="create-input"
                type="number"
                placeholder="Cliente (ID)"
                value={id_clientes}
                onChange={(e) => setIdClientes(e.target.value)}
                required
                />
                <input className="create-input"
                type="number"
                placeholder="Total de la Venta"
                value={total}
                onChange={(e) => setTotal(e.target.value)}
                required
                />
                <input className="create-input"
                type="text"
                placeholder="Metodo de Pago 💵 "
                value={metodo_pago}
                onChange={(e) => setMetodoPago(e.target.value)}
                required
                />
                 <input className="create-input"
                type="number"
                placeholder="Usuario (ID)"
                value={id_usuarios}
                onChange={(e) => setIdUsuarios(e.target.value)}
                required
                />
                
                <button className="boton-create" type="submit">Crear</button>
            </form>
        </div>

        
    )
    














}export default CrearVentas;