import axios from 'axios';
import { useState } from "react";
import "../style/CrearVentas.css";
import VentasPage from "./VentasPage";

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
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${token}`
            }
        };

        const data = {

            fecha_venta,
            id_clientes: parseInt(id_clientes),
            total: parseFloat(total),
            metodo_pago,
            id_usuarios: parseInt(id_usuarios)

        };

        try{

            await axios.post(
                "http://localhost:5000/ventas",
                data,
                config
            );

            alert("Venta creada correctamente");

            setFechaVenta("");
            setIdClientes("");
            setMetodoPago("");
            setTotal("");
            setIdUsuarios("");

        }catch(error){

            console.log(error);

            alert("Error al crear la venta");

        }

    }

    return(

        <div className="container-create-venta">

            <h1 className="titulo-venta">
                Crear Venta
            </h1>

            <form
                className="form-create-venta"
                onSubmit={handleSubmit}
            >

                <input
                    className="input-venta"
                    type="datetime-local"
                    value={fecha_venta}
                    onChange={(e)=>setFechaVenta(e.target.value)}
                    required
                />

                <input
                    className="input-venta"
                    type="number"
                    placeholder="Cliente (ID)"
                    value={id_clientes}
                    onChange={(e)=>setIdClientes(e.target.value)}
                    required
                />

                <input
                    className="input-venta"
                    type="number"
                    placeholder="Total"
                    value={total}
                    onChange={(e)=>setTotal(e.target.value)}
                    required
                />

                <input
                    className="input-venta"
                    type="text"
                    placeholder="Método de Pago"
                    value={metodo_pago}
                    onChange={(e)=>setMetodoPago(e.target.value)}
                    required
                />

                <input
                    className="input-venta"
                    type="number"
                    placeholder="Usuario (ID)"
                    value={id_usuarios}
                    onChange={(e)=>setIdUsuarios(e.target.value)}
                    required
                />

                <button
                    className="btn-crear-venta"
                    type="submit"
                >
                    Crear Venta
                </button>

            </form>

            <hr className="linea-venta"/>

            <div className="historial-ventas">

                <VentasPage/>

            </div>

        </div>

    );

}

export default CrearVentas;